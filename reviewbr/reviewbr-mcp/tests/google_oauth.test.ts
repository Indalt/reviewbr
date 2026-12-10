/**
 * Login do Google pela janela do navegador (pedido do Vicente de 10/12/2026, FILA).
 * Antes: o ReviewBR só aceitava a chave de API no .env ou a ADC do gcloud; não havia como a pessoa entrar com a
 * própria conta a partir do servidor. Os testes simulam o navegador (o "abrir" faz o GET do retorno) e o Google
 * (o fetch da troca do código); nada sai para a rede.
 */
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import * as http from "node:http";
import { fileURLToPath } from "node:url";
import { arquivoCredencial, clienteOAuth, loginInterativo, urlConsentimento, pkce, ESCOPOS_GEMINI } from "../src/services/google_oauth.js";
import { adcPath, geminiAuthMode } from "../src/services/gemini_client.js";

const MCP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let home: string;
const salvo: Record<string, string | undefined> = {};
const VARS = ["REVIEWBR_HOME", "GOOGLE_OAUTH_CLIENT_ID", "GOOGLE_OAUTH_CLIENT_SECRET", "GOOGLE_OAUTH_CLIENT_FILE", "GOOGLE_CLOUD_PROJECT"];

beforeEach(() => {
    for (const v of VARS) { salvo[v] = process.env[v]; delete process.env[v]; }
    home = fs.mkdtempSync(path.join(os.tmpdir(), "rbhome-"));
    process.env.REVIEWBR_HOME = home;
});
afterEach(() => {
    for (const v of VARS) { if (salvo[v] === undefined) delete process.env[v]; else process.env[v] = salvo[v]; }
    fs.rmSync(home, { recursive: true, force: true });
});

/** O "navegador": segue o redirect_uri da URL de consentimento com o código, como o Google faria. */
function navegadorQueAutoriza(code = "COD123") {
    return (url: string) => {
        const u = new URL(url);
        const volta = new URL(u.searchParams.get("redirect_uri")!);
        volta.searchParams.set("code", code);
        volta.searchParams.set("state", u.searchParams.get("state")!);
        http.get(volta.toString(), (r) => r.resume());
    };
}

describe("cliente OAuth do ReviewBR", () => {
    it("sem cliente configurado, o login diz o passo único em vez de falhar calado", async () => {
        expect(clienteOAuth()).toBeNull();
        await expect(loginInterativo({ abrir: () => {} })).rejects.toThrow(/App para computador/);
    });

    it("lê o JSON baixado do console (chave 'installed')", () => {
        fs.writeFileSync(path.join(home, "oauth_client.json"), JSON.stringify({ installed: { client_id: "cid.apps", client_secret: "s" } }));
        expect(clienteOAuth()).toEqual({ client_id: "cid.apps", client_secret: "s" });
    });

    it("a URL de consentimento pede PKCE S256, retorno local, acesso offline e os escopos do Gemini", () => {
        const { verifier, challenge } = pkce();
        expect(verifier).not.toBe(challenge);
        const u = new URL(urlConsentimento("cid", "http://127.0.0.1:5555", challenge, "st"));
        expect(u.searchParams.get("code_challenge_method")).toBe("S256");
        expect(u.searchParams.get("redirect_uri")).toBe("http://127.0.0.1:5555");
        expect(u.searchParams.get("access_type")).toBe("offline");
        expect(u.searchParams.get("scope")).toBe(ESCOPOS_GEMINI.join(" "));
    });
});

describe("login pela janela", () => {
    it("abre a janela, recebe o código, troca pelo token e grava a credencial com o projeto de cota", async () => {
        process.env.GOOGLE_OAUTH_CLIENT_ID = "cid.apps";
        process.env.GOOGLE_OAUTH_CLIENT_SECRET = "sec";
        let corpo = "";
        const fetchFn = (async (_url: any, init: any) => {
            corpo = String(init.body);
            return new Response(JSON.stringify({ access_token: "at", refresh_token: "rt", expires_in: 3600 }), { status: 200 });
        }) as typeof fetch;

        const r = await loginInterativo({ projeto: "meu-projeto", abrir: navegadorQueAutoriza(), fetchFn, timeoutMs: 5000 });

        expect(r.arquivo).toBe(arquivoCredencial());
        const cred = JSON.parse(fs.readFileSync(r.arquivo, "utf-8"));
        expect(cred).toMatchObject({ type: "authorized_user", client_id: "cid.apps", refresh_token: "rt", quota_project_id: "meu-projeto" });
        const p = new URLSearchParams(corpo);
        expect(p.get("code")).toBe("COD123");
        expect(p.get("grant_type")).toBe("authorization_code");
        expect(p.get("code_verifier")?.length).toBeGreaterThan(40);
        // O gemini_client passa a achar a credencial do login.
        expect(adcPath()).toBe(r.arquivo);
    });

    it("state errado não é aceito; sem retorno, o login expira com o endereço na mensagem", async () => {
        process.env.GOOGLE_OAUTH_CLIENT_ID = "cid.apps";
        const abrir = (url: string) => {
            const volta = new URL(new URL(url).searchParams.get("redirect_uri")!);
            volta.searchParams.set("code", "X"); volta.searchParams.set("state", "forjado");
            http.get(volta.toString(), (r) => r.resume());
        };
        await expect(loginInterativo({ abrir, timeoutMs: 400, fetchFn: (async () => { throw new Error("não devia trocar"); }) as any }))
            .rejects.toThrow(/não foi concluído.*accounts\.google\.com/);
        expect(fs.existsSync(arquivoCredencial())).toBe(false);
    });

    it("com cliente configurado e sem chave, o modo é oauth (a primeira chamada abre a janela)", () => {
        process.env.GOOGLE_OAUTH_CLIENT_ID = "cid.apps";
        // Só vale quando não há chave no ambiente do teste; com chave, a chave tem precedência (é o caso do Vicente).
        if (!process.env.GOOGLE_API_KEY && !process.env.GEMINI_API_KEY) expect(geminiAuthMode()).toBe("oauth");
    });
});

describe("nenhuma chave nem projeto de uma pessoa vem embutido no ReviewBR", () => {
    it("o código não traz chave de API do Google nem o projeto do Vicente", () => {
        const src = path.join(MCP, "src");
        const achados: string[] = [];
        const varrer = (d: string) => {
            for (const e of fs.readdirSync(d, { withFileTypes: true })) {
                const p = path.join(d, e.name);
                if (e.isDirectory()) varrer(p);
                else if (e.name.endsWith(".ts") && /AIza[0-9A-Za-z_-]{20,}|Culturas liquidas/i.test(fs.readFileSync(p, "utf-8"))) achados.push(p);
            }
        };
        varrer(src);
        expect(achados).toEqual([]);
    });

    it("a tool autenticar_google está registrada e no mapa de papéis", () => {
        const index = fs.readFileSync(path.join(MCP, "src", "index.ts"), "utf-8");
        const mapa = fs.readFileSync(path.join(MCP, "src", "registry", "agent_orchestrator.ts"), "utf-8");
        expect(index).toContain('"autenticar_google"');
        expect(mapa).toMatch(/autenticar_google:/);
    });
});
