import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import * as os from "node:os";
import { AI_USE, checarUsoDeIA, arquivoTentativas } from "../src/registry/ai_use.js";

const MCP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO = path.resolve(MCP, "..", "..");

/**
 * DEBT-131 — o sistema usa IA e precisa declarar sob que norma.
 *
 * O RAISE 3 classifica por tarefa E POR CLASSE DE FERRAMENTA: rule-based, unsupervised,
 * supervised ML, generative LLM, agentic AI, hybrid, conversational. Não é norma de LLM —
 * é norma de automação, e o ReviewBR usa pelo menos quatro modos.
 */
describe("uso de automação: declarado, e o não declarado não roda e fica registrado (linha 30, 10/12/2026)", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tentativas-"));
    process.env.REVIEWBR_TENTATIVAS_IA = path.join(tmp, "tentativas.jsonl");

    it("tool sem automação passa sem ruído", () => {
        const r = checarUsoDeIA("compute_flow_counts", false);
        expect(r.blocked).toBe(false);
        expect(r.message).toBe("");
    });

    it("FAIL-CLOSED: automação não declarada BLOQUEIA e a tentativa é registrada, no sistema e no projeto", () => {
        const proj = fs.mkdtempSync(path.join(os.tmpdir(), "proj-"));
        const r = checarUsoDeIA("tool_que_ninguem_declarou", true, proj);
        expect(r.blocked).toBe(true);
        expect(r.message).toMatch(/NÃO DECLARADO/);
        expect(fs.readFileSync(arquivoTentativas(), "utf-8")).toMatch(/"tool":"tool_que_ninguem_declarou"/);
        expect(fs.readFileSync(path.join(proj, "logs", "tentativas_ia_nao_declarada.jsonl"), "utf-8")).toMatch(/tool_que_ninguem_declarou/);
    });

    it("automação declarada passa dizendo o que foi usado, sem categoria do RAISE 3", () => {
        const r = checarUsoDeIA("screen_candidates", true);
        expect(r.blocked).toBe(false);
        expect(r.message).toMatch(/Uso de automação declarado/);
        expect(r.message).not.toMatch(/RAISE|\bC[1-5]\b|T\d\d/);
        expect(Object.values(AI_USE).some((u: any) => "category" in u || "raise_row" in u)).toBe(false);
    });

    it("a classe se conclui do CÓDIGO, não do nome: rag_query é BM25 léxico, não LLM", () => {
        expect(checarUsoDeIA("rag_query", true).use?.tool_class).toBe("rule-based");
    });
});

/**
 * A varredura. Sem ela o mapa depende de alguém lembrar de cadastrar — e é exatamente a
 * classe de falha que o sistema registra de si desde o começo.
 */
describe("varredura — nenhuma rota de automação fica fora do mapa", () => {
    function arquivos(dir: string): string[] {
        const out: string[] = [];
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
            const p = path.join(dir, e.name);
            if (e.isDirectory()) out.push(...arquivos(p));
            else if (e.name.endsWith(".ts")) out.push(p);
        }
        return out;
    }

    it("todo arquivo que aciona provedor de LLM tem tool mapeada", () => {
        const SRC = path.join(MCP, "src");
        const comLlm = arquivos(SRC).filter((f) => {
            const t = fs.readFileSync(f, "utf-8");
            return /createDefaultProvider|LLMProvider|generateContent/.test(t);
        }).map((f) => path.relative(SRC, f).replace(/\\/g, "/"));

        // Controle positivo: a varredura tem de ACHAR as rotas conhecidas. Se o regex
        // quebrar e devolver zero, o teste passaria sem verificar nada.
        expect(comLlm.length).toBeGreaterThan(0);
        expect(comLlm).toContain("services/llm_provider.ts");

        // Cada arquivo com LLM precisa ter ao menos uma tool sua no mapa. A ligação é por
        // serviço, não por arquivo, então a conferência é de COBERTURA: há entrada de
        // categoria generative-llm no mapa para cada serviço que aciona o provedor.
        const porServico: Record<string, string[]> = {
            "services/screen.ts": ["screen_candidates"],
            "services/batch_processor.ts": ["batch_db_screen", "batch_llm_extract"],
            "services/llm_provider.ts": [], // a fábrica em si não é tool
            "services/gemini_client.ts": [], // cliente do Gemini por baixo da fábrica e do screen.ts: as tools são as deles
        };
        const semMapa = comLlm.filter((f) => {
            const tools = porServico[f];
            if (tools === undefined) return true;            // serviço novo, não previsto
            return tools.some((t) => !AI_USE[t]);            // tool prevista e não mapeada
        });
        expect(semMapa, `Serviço aciona LLM e não tem tool declarada em ai_use.ts: ${semMapa.join(", ")}`).toEqual([]);
    });

    it("toda entrada do mapa declara tarefa, classe e justificativa", () => {
        const incompletas = Object.entries(AI_USE)
            .filter(([, u]) => !u.task.trim() || !u.tool_class || !u.nota.trim())
            .map(([t]) => t);
        expect(incompletas).toEqual([]);
    });
});
