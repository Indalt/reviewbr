/**
 * Linha 30 da FILA — ressalvas das tools de método e IA (10/12/2026, pedido do Vicente desse dia). Antes:
 *  - screen_candidates e batch_db_screen respondiam com a categoria do RAISE 3 (C3, linha T21), classificação que o
 *    Vicente mandou tirar do código em 12/11/2026 (P6), e a tentativa de usar automação não declarada não ficava
 *    registrada (o teste de ai_use.test.ts cobre o bloqueio e o registro);
 *  - a sugestão de metodologia do assess_research_design não ficava gravada;
 *  - o query_methodology_catalog não mostrava a fonte nem a data de leitura no resumo;
 *  - a absorb_methodology não dizia que não remove entrada nem grava passos.
 */
import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { registrarSugestaoDeMetodo } from "../src/services/sugestao_metodo.js";

const MCP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const index = fs.readFileSync(path.join(MCP, "src", "index.ts"), "utf-8");
const corpoDa = (tool: string) => {
    const i = index.indexOf(`"${tool}",`);
    return index.slice(i, index.indexOf("\nserver.tool(", i + 1));
};

describe("sugestão de metodologia gravada", () => {
    it("com projeto, vai ao logs/ do projeto; sem projeto, ao registro exploratório do sistema", () => {
        const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "raiz-"));
        const proj = fs.mkdtempSync(path.join(os.tmpdir(), "proj-"));
        try {
            registrarSugestaoDeMetodo(raiz, proj, { tipo: "scoping_review", metodos: ["scoping-prisma-scr"] });
            registrarSugestaoDeMetodo(raiz, undefined, { tipo: "exploratory" });
            expect(fs.readFileSync(path.join(proj, "logs", "sugestao_metodo.jsonl"), "utf-8")).toMatch(/scoping-prisma-scr/);
            expect(fs.readFileSync(path.join(raiz, "logs", "sugestoes_exploratorias.jsonl"), "utf-8")).toMatch(/exploratory/);
        } finally { fs.rmSync(raiz, { recursive: true, force: true }); fs.rmSync(proj, { recursive: true, force: true }); }
    });

    it("o assess_research_design aceita projectPath e grava a sugestão", () => {
        const c = corpoDa("assess_research_design");
        expect(c).toContain("projectPath: z.string().optional()");
        expect(c).toContain("registrarSugestaoDeMetodo(");
    });
});

describe("catálogo e IA", () => {
    it("o query_methodology_catalog mostra a fonte, a data de leitura e o que fazer sem data", () => {
        const c = corpoDa("query_methodology_catalog");
        expect(c).toContain("read_at: e.read_at");
        expect(c).toContain("leitura_da_fonte");
    });

    it("a absorb_methodology declara que não remove entrada nem grava passos", () => {
        expect(corpoDa("absorb_methodology")).toMatch(/Não remove entrada nem grava os passos/);
    });

    it("screen_candidates e batch_db_screen não falam mais em categoria do RAISE 3", () => {
        for (const t of ["screen_candidates", "batch_db_screen"]) expect(corpoDa(t)).not.toMatch(/RAISE 3|T21|\bC3\b/);
        const ai = fs.readFileSync(path.join(MCP, "src", "registry", "ai_use.ts"), "utf-8");
        expect(ai).not.toMatch(/category:|raise_row:/);
    });
});
