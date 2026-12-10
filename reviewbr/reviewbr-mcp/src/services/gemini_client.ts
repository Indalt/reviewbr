/**
 * Cliente Gemini com dois modos de autenticação:
 *  - apikey: chave em GOOGLE_API_KEY/GEMINI_API_KEY, pelo SDK @google/generative-ai (como antes);
 *  - oauth: a conta Google da própria pessoa. A credencial vem, nesta ordem, de GOOGLE_APPLICATION_CREDENTIALS, do
 *    login do ReviewBR pela janela do navegador (google_oauth.ts, tool `autenticar_google`, grava
 *    ~/.reviewbr/google_oauth.json) ou da ADC do gcloud (`gcloud auth application-default login` com os escopos de
 *    ESCOPOS_GEMINI). Sem credencial e com cliente OAuth configurado, a primeira chamada abre a janela sozinha.
 *    O token de acesso é renovado pelo refresh_token, por REST, sem dependência nova.
 *
 * Escolha do modo: GOOGLE_AUTH_MODE=oauth|apikey. Sem ela, usa a chave se houver (é o caso de quem a pôs no próprio
 * .env); senão, a conta Google. Nenhuma chave vem embutida no ReviewBR: o padrão de quem instala é o login.
 * Modelo padrão: GEMINI_MODEL (senão "gemini-2.5-flash-lite").
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { config } from "../config.js";
import { arquivoCredencial, clienteOAuth, loginAutomaticoPermitido, loginInterativo, semClienteMensagem } from "./google_oauth.js";

export interface GeminiModel {
    generateContent(prompt: string): Promise<{ response: { text(): string; usageMetadata?: any } }>;
}

export function defaultGeminiModel(): string {
    return config.geminiModel;
}

/** "padrao" | "revisao" | "economico" (papéis do .env) ou o nome exato de um modelo. */
export function resolveGeminiModel(papelOuNome?: string): string {
    switch (papelOuNome) {
        case undefined: case "": case "padrao": return config.geminiModel;
        case "revisao": return config.geminiModelRevisao;
        case "economico": return config.geminiModelEconomico;
        default: return papelOuNome;
    }
}


/** Nível de raciocínio por modelo (thinkingLevel): GEMINI_THINKING="gemini-3.6-flash=low,gemini-3.8-flash=low". Raciocínio cobra como token de saída. */
function nivelRaciocinio(model: string): string | undefined {
    for (const par of (process.env.GEMINI_THINKING ?? "").split(",")) {
        const [m, v] = par.split("="); if (m?.trim() === model && v?.trim()) return v.trim();
    }
    return undefined;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Repete em 429/500/502/503/504 com espera crescente (2, 5, 12, 25, 45 s). */
async function comRepeticao<T>(fn: () => Promise<T>): Promise<T> {
    const esperas = [2000, 5000, 12000, 25000, 45000];
    for (let i = 0; ; i++) {
        try { return await fn(); } catch (e: any) {
            const msg = String(e?.message ?? e);
            const transitorio = !/per day|PerDay/i.test(msg) && (/\[(429|500|502|503|504)[\] ]/.test(msg) || /"code": (429|503)/.test(msg));
            if (!transitorio || i >= esperas.length) throw e;
            await sleep(esperas[i] + Math.floor(Math.random() * 1000));
        }
    }
}

/** Caminho da credencial padrão (ADC), ou "" se não houver arquivo. */
export function adcPath(): string {
    const candidates = [
        config.googleApplicationCredentials,
        arquivoCredencial(),
        process.platform === "win32" && process.env.APPDATA
            ? path.join(process.env.APPDATA, "gcloud", "application_default_credentials.json") : "",
        path.join(os.homedir(), ".config", "gcloud", "application_default_credentials.json"),
    ].filter(Boolean) as string[];
    return candidates.find((p) => fs.existsSync(p)) ?? "";
}

export function geminiAuthMode(): "apikey" | "oauth" | "none" {
    const forced = config.googleAuthMode;
    if (forced === "oauth" || forced === "apikey") return forced;
    if (config.googleApiKey) return "apikey";
    if (adcPath() || clienteOAuth()) return "oauth";   // sem credencial ainda: o login abre a janela
    return "none";
}

// ─── OAuth (ADC authorized_user) ─────────────────────────────

let cached: { token: string; exp: number } | undefined;
let loginEmCurso: Promise<unknown> | undefined;

async function accessToken(): Promise<{ token: string; quotaProject: string }> {
    let p = adcPath();
    if (!p) {
        if (!clienteOAuth()) throw new Error(semClienteMensagem());
        if (!loginAutomaticoPermitido()) {
            throw new Error("OAuth: sem login do Google. Rode a tool `autenticar_google`: ela abre a janela do navegador.");
        }
        loginEmCurso ??= loginInterativo().finally(() => { loginEmCurso = undefined; });
        await loginEmCurso;
        p = adcPath();
        if (!p) throw new Error("OAuth: o login terminou sem gravar a credencial.");
    }
    const adc = JSON.parse(fs.readFileSync(p, "utf-8"));
    if (adc.type !== "authorized_user") {
        throw new Error(`OAuth: tipo de credencial '${adc.type}' não suportado (só authorized_user, de gcloud auth application-default login).`);
    }
    const quotaProject = config.googleCloudProject || adc.quota_project_id || "";
    if (cached && cached.exp > Date.now() + 60_000) return { token: cached.token, quotaProject };
    const res = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            grant_type: "refresh_token",
            client_id: adc.client_id,
            client_secret: adc.client_secret,
            refresh_token: adc.refresh_token,
        }),
    });
    if (!res.ok) throw new Error(`OAuth: renovação do token falhou [${res.status}] ${await res.text()}`);
    const j: any = await res.json();
    cached = { token: j.access_token, exp: Date.now() + (j.expires_in ?? 3600) * 1000 };
    return { token: cached.token, quotaProject };
}

class OAuthGeminiModel implements GeminiModel {
    constructor(private model: string, private temperature: number) {}

    async generateContent(prompt: string) {
        const { token, quotaProject } = await accessToken();
        const headers: Record<string, string> = {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        };
        if (quotaProject) headers["x-goog-user-project"] = quotaProject;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent`;
        const res = await fetch(url, {
            method: "POST",
            headers,
            body: JSON.stringify({
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                generationConfig: { temperature: this.temperature, maxOutputTokens: Number(process.env.GEMINI_MAX_SAIDA ?? "4096"), ...(nivelRaciocinio(this.model) ? { thinkingConfig: { thinkingLevel: nivelRaciocinio(this.model) } } : {}) },
            }),
        });
        if (!res.ok) throw new Error(`Gemini (OAuth) [${res.status}] ${await res.text()}`);
        const j: any = await res.json();
        const text = (j.candidates?.[0]?.content?.parts ?? []).map((pt: any) => pt.text ?? "").join("");
        return { response: { text: () => text, usageMetadata: j.usageMetadata } };
    }
}


// ─── Teto de gasto (fecha em falha: sem preço conhecido ou sem saldo, a chamada é recusada) ──
// USD por 1 M de tokens, tabela Standard paga (aistudio.google.com/docs/pricing, lida em 04/12/2026;
// gemini-3.8-flash até 31/12/2026). Sobrescreve com GEMINI_PRECOS="modelo=in:out,modelo2=in:out".
const PRECOS: Record<string, [number, number]> = {
    "gemini-3.8-flash": [0.75, 3.75],
    "gemini-3.5-flash-lite": [0.30, 2.50],
    "gemini-4-hydrogen": [1.50, 7.50],
};
function preco(model: string): [number, number] {
    for (const par of (process.env.GEMINI_PRECOS ?? "").split(",")) {
        const [m, v] = par.split("="); if (m?.trim() === model && v) { const [a, b] = v.split(":").map(Number); if (a >= 0 && b >= 0) return [a, b]; }
    }
    const p = PRECOS[model];
    if (!p) throw new Error(`Orçamento: preço do modelo '${model}' desconhecido; recusado. Informe em GEMINI_PRECOS.`);
    return p;
}
const LIMITE_BRL = Number(process.env.GEMINI_LIMITE_BRL ?? "27");   // teto padrão de gasto acumulado; cada um ajusta o seu
const CAMBIO = Number(process.env.GEMINI_CAMBIO_BRL ?? "6.5");        // conservador
const MAX_SAIDA = Number(process.env.GEMINI_MAX_SAIDA ?? "4096");
const LEDGER = path.join(os.homedir(), ".reviewbr", "gasto_gemini.json");
let emVoo = 0; // BRL reservado por chamadas em andamento
export function gastoBRL(): number {
    try { return JSON.parse(fs.readFileSync(LEDGER, "utf-8")).brl ?? 0; } catch { return 0; }
}
function registrar(model: string, tin: number, tout: number, brl: number) {
    const d = (() => { try { return JSON.parse(fs.readFileSync(LEDGER, "utf-8")); } catch { return { brl: 0, chamadas: 0, porModelo: {} }; } })();
    d.brl = (d.brl ?? 0) + brl; d.chamadas = (d.chamadas ?? 0) + 1;
    const m = (d.porModelo[model] ??= { in: 0, out: 0, brl: 0 }); m.in += tin; m.out += tout; m.brl += brl;
    d.atualizado = new Date().toISOString();
    fs.mkdirSync(path.dirname(LEDGER), { recursive: true });
    fs.writeFileSync(LEDGER, JSON.stringify(d, null, 2));
}
function comTeto(model: string, base: GeminiModel): GeminiModel {
    return {
        async generateContent(prompt: string) {
            const [pin, pout] = preco(model);
            const pior = ((prompt.length / 2.5) * pin + MAX_SAIDA * pout) / 1e6 * CAMBIO; // pior caso desta chamada
            if (gastoBRL() + emVoo + pior > LIMITE_BRL) {
                throw new Error(`ORCAMENTO_ESGOTADO: gasto R$ ${gastoBRL().toFixed(2)} + reserva R$ ${(emVoo + pior).toFixed(2)} passaria do teto R$ ${LIMITE_BRL.toFixed(2)}. Chamada recusada.`);
            }
            emVoo += pior;
            try {
                const r = await base.generateContent(prompt);
                const u = r.response.usageMetadata;
                const tin = u?.promptTokenCount ?? Math.ceil(prompt.length / 2.5);
                const tout = (u?.candidatesTokenCount ?? 0) + (u?.thoughtsTokenCount ?? 0) || MAX_SAIDA;
                registrar(model, tin, tout, (tin * pin + tout * pout) / 1e6 * CAMBIO);
                return r;
            } finally { emVoo -= pior; }
        },
    };
}

/** Modelo Gemini no modo de autenticação vigente. */
export function createGeminiModel(apiKey: string, model: string, temperature: number): GeminiModel {
    const base: GeminiModel = geminiAuthMode() === "oauth"
        ? new OAuthGeminiModel(model, temperature)
        : new GoogleGenerativeAI(apiKey).getGenerativeModel({ model, generationConfig: { temperature, maxOutputTokens: MAX_SAIDA, ...(nivelRaciocinio(model) ? { thinkingConfig: { thinkingLevel: nivelRaciocinio(model) } } : {}) } as any });
    const guardado = comTeto(model, base);
    return { generateContent: (prompt: string) => comRepeticao(() => guardado.generateContent(prompt)) };
}
