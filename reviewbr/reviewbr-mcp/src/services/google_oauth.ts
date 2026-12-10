/**
 * Login do Google pela janela do navegador (OAuth 2.0 para app instalado, com PKCE e retorno local).
 *
 * Pedido do Vicente de 10/12/2026 (FILA, seção do dia): qualquer pessoa que use o ReviewBR autentica com a
 * própria conta Google e usa a própria cota ou API paga, em qualquer cliente de IA em que o servidor MCP esteja
 * instalado. Por isso quem abre a janela é o próprio servidor, não o cliente: ele sobe um endereço local
 * (127.0.0.1, porta livre), abre o navegador na tela de consentimento do Google, recebe o código, troca pelo
 * token e grava a credencial na máquina da pessoa (~/.reviewbr/google_oauth.json, no formato authorized_user
 * que o gemini_client já lê).
 *
 * O que o servidor precisa: um cliente OAuth do tipo "App para computador" (Desktop), de um projeto do Google
 * Cloud com a Generative Language API ativa. Ele vem de GOOGLE_OAUTH_CLIENT_ID/GOOGLE_OAUTH_CLIENT_SECRET, de
 * GOOGLE_OAUTH_CLIENT_FILE ou de ~/.reviewbr/oauth_client.json (o JSON baixado do console). Num cliente desse
 * tipo o "secret" não é segredo (documentação do Google para apps instalados).
 *
 * De quem é a cota: do projeto gravado em quota_project_id (o `projeto` do login, ou GOOGLE_CLOUD_PROJECT),
 * enviado em x-goog-user-project. Sem projeto, o Google cobra do projeto do cliente OAuth.
 */

import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as http from "node:http";
import * as os from "node:os";
import * as path from "node:path";
import { spawn } from "node:child_process";

export const ESCOPOS_GEMINI = [
    "https://www.googleapis.com/auth/cloud-platform",
    "https://www.googleapis.com/auth/generative-language.retriever",
];

const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

export function pastaReviewbr(): string {
    return process.env.REVIEWBR_HOME || path.join(os.homedir(), ".reviewbr");
}

/** Onde o login grava a credencial da pessoa. */
export function arquivoCredencial(): string {
    return path.join(pastaReviewbr(), "google_oauth.json");
}

export interface ClienteOAuth { client_id: string; client_secret: string }

/** O cliente OAuth do ReviewBR, ou null se não houver nenhum configurado. */
export function clienteOAuth(): ClienteOAuth | null {
    const id = process.env.GOOGLE_OAUTH_CLIENT_ID;
    if (id) return { client_id: id, client_secret: process.env.GOOGLE_OAUTH_CLIENT_SECRET ?? "" };
    const arquivos = [process.env.GOOGLE_OAUTH_CLIENT_FILE ?? "", path.join(pastaReviewbr(), "oauth_client.json")].filter(Boolean);
    for (const a of arquivos) {
        if (!fs.existsSync(a)) continue;
        const j = JSON.parse(fs.readFileSync(a, "utf-8"));
        const c = j.installed ?? j.web ?? j;
        if (c?.client_id) return { client_id: c.client_id, client_secret: c.client_secret ?? "" };
    }
    return null;
}

export function pkce(): { verifier: string; challenge: string } {
    const verifier = crypto.randomBytes(48).toString("base64url");
    const challenge = crypto.createHash("sha256").update(verifier).digest("base64url");
    return { verifier, challenge };
}

export function urlConsentimento(clientId: string, redirect: string, challenge: string, state: string): string {
    const q = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirect,
        response_type: "code",
        scope: ESCOPOS_GEMINI.join(" "),
        code_challenge: challenge,
        code_challenge_method: "S256",
        state,
        access_type: "offline",   // traz o refresh_token: o login vale até a pessoa revogar
        prompt: "consent",
    });
    return `${AUTH_URL}?${q.toString()}`;
}

/** Abre o endereço no navegador padrão do sistema. */
export function abrirNavegador(url: string): void {
    const [cmd, args] = process.platform === "win32" ? ["rundll32", ["url.dll,FileProtocolHandler", url]]
        : process.platform === "darwin" ? ["open", [url]]
        : ["xdg-open", [url]];
    const p = spawn(cmd, args as string[], { detached: true, stdio: "ignore" });
    p.on("error", () => { /* sem navegador: a mensagem da tool traz o endereço */ });
    p.unref();
}

export interface ResultadoLogin { arquivo: string; projeto: string; url: string }

/**
 * Faz o login: sobe o retorno local, abre a janela, espera o consentimento (até `timeoutMs`), troca o código pelo
 * token e grava a credencial. `abrir` e `fetchFn` existem para o teste.
 */
export async function loginInterativo(opts: {
    projeto?: string;
    timeoutMs?: number;
    abrir?: (url: string) => void;
    fetchFn?: typeof fetch;
    aoGerarUrl?: (url: string) => void;
} = {}): Promise<ResultadoLogin> {
    const cliente = clienteOAuth();
    if (!cliente) throw new Error(semClienteMensagem());
    const fetchFn = opts.fetchFn ?? fetch;
    const { verifier, challenge } = pkce();
    const state = crypto.randomBytes(16).toString("hex");

    let resolver!: (code: string) => void, rejeitar!: (e: Error) => void;
    const codigo = new Promise<string>((res, rej) => { resolver = res; rejeitar = rej; });
    const servidor = http.createServer((req, res) => {
        const u = new URL(req.url ?? "/", "http://127.0.0.1");
        if (u.pathname !== "/") { res.writeHead(404).end(); return; }
        const erro = u.searchParams.get("error");
        if (u.searchParams.get("state") !== state) { res.writeHead(400).end("state inválido"); return; }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        if (erro) { res.end("<p>Login recusado. Pode fechar esta janela.</p>"); rejeitar(new Error(`OAuth: o Google devolveu '${erro}'.`)); return; }
        res.end("<p>Login feito. O ReviewBR já pode usar a sua conta Google. Pode fechar esta janela.</p>");
        resolver(u.searchParams.get("code") ?? "");
    });
    await new Promise<void>((r) => servidor.listen(0, "127.0.0.1", () => r()));
    const porta = (servidor.address() as any).port as number;
    const redirect = `http://127.0.0.1:${porta}`;
    const url = urlConsentimento(cliente.client_id, redirect, challenge, state);
    opts.aoGerarUrl?.(url);

    const relogio = setTimeout(() => rejeitar(new Error(`OAuth: o login não foi concluído em ${Math.round((opts.timeoutMs ?? 300_000) / 1000)} s. Endereço: ${url}`)), opts.timeoutMs ?? 300_000);
    try {
        (opts.abrir ?? abrirNavegador)(url);
        const code = await codigo;
        const res = await fetchFn(TOKEN_URL, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                grant_type: "authorization_code",
                code,
                code_verifier: verifier,
                redirect_uri: redirect,
                client_id: cliente.client_id,
                client_secret: cliente.client_secret,
            }),
        });
        if (!res.ok) throw new Error(`OAuth: a troca do código falhou [${res.status}] ${await res.text()}`);
        const tok: any = await res.json();
        if (!tok.refresh_token) throw new Error("OAuth: o Google não devolveu refresh_token; refaça o login.");
        const projeto = opts.projeto ?? process.env.GOOGLE_CLOUD_PROJECT ?? "";
        const arquivo = arquivoCredencial();
        fs.mkdirSync(path.dirname(arquivo), { recursive: true });
        fs.writeFileSync(arquivo, JSON.stringify({
            type: "authorized_user",
            client_id: cliente.client_id,
            client_secret: cliente.client_secret,
            refresh_token: tok.refresh_token,
            quota_project_id: projeto,
            criado_em: new Date().toISOString(),
        }, null, 2), { mode: 0o600 });
        return { arquivo, projeto, url };
    } finally {
        clearTimeout(relogio);
        servidor.close();
    }
}

export function semClienteMensagem(): string {
    return "OAuth: o ReviewBR não tem cliente OAuth do Google configurado. Uma vez por instalação: no Google Cloud, " +
        "crie um ID do cliente OAuth do tipo \"App para computador\" num projeto com a Generative Language API ativa, " +
        "baixe o JSON e grave em ~/.reviewbr/oauth_client.json (ou informe GOOGLE_OAUTH_CLIENT_ID e " +
        "GOOGLE_OAUTH_CLIENT_SECRET). Depois, a tool `autenticar_google` abre a janela do login.";
}

/** O servidor pode abrir a janela sozinho na primeira chamada? Não em teste nem com REVIEWBR_OAUTH_AUTO=0. */
export function loginAutomaticoPermitido(): boolean {
    return process.env.REVIEWBR_OAUTH_AUTO !== "0" && !process.env.VITEST;
}
