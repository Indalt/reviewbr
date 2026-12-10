/**
 * Linha 28 da FILA — ressalvas das tools de protocolo e estado (feita em 10/12/2026, pedido do Vicente desse dia).
 * Cada item conferido no código antes do conserto:
 *  - plan_research_protocol gravava no SQLite antes de o initializeWorkspace recusar: a linha ficava no banco;
 *  - replanejar no caminho de um projeto em RASCUNHO reescrevia o protocol.md e zerava as decisões;
 *  - o esqueleto vinha com valores que o pesquisador não deu ("Sem restrição", "Global", lista de fontes);
 *  - esqueleto e auditor citavam itens do PRISMA 2020 (8, 24a) em método que declara só o PRISMA-ScR;
 *  - a submit_protocol_for_approval travava com [TBD] fora das seções exigidas, sem dizer;
 *  - o `topic` do project_state.json ficava com o tema da criação depois de o protocolo travar outro objetivo.
 */
import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { ProjectInitService } from "../src/services/project_init.js";
import { ProtocolDesignAuditor } from "../src/services/protocol_auditor.js";

const MCP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const index = fs.readFileSync(path.join(MCP, "src", "index.ts"), "utf-8");

function dbFalso(tipo: string) {
    return {
        getProjectById: async () => ({ id: 1, project_name: "teste", user_id: "u", project_type: tipo, topic: "tema dado", status: "DRAFT_DESIGN" }),
        activateProject: async () => {},
    } as any;
}

describe("criação do projeto", () => {
    it("caminho com projeto em rascunho é recusado sem tocar em nada", () => {
        const p = fs.mkdtempSync(path.join(os.tmpdir(), "plano-"));
        try {
            fs.writeFileSync(path.join(p, "protocol.md"), "# Protocolo\n**Status**: [DRAFT]\n\n## Objetivo\nO que o pesquisador escreveu.\n");
            const antes = fs.readFileSync(path.join(p, "protocol.md"), "utf-8");
            expect(() => ProjectInitService.conferirAntesDeCriar(p, "scoping_review")).toThrow(/rascunho/);
            expect(fs.readFileSync(path.join(p, "protocol.md"), "utf-8")).toBe(antes);
        } finally { fs.rmSync(p, { recursive: true, force: true }); }
    });

    it("o plan_research_protocol confere antes de gravar no banco", () => {
        const i = index.indexOf('"plan_research_protocol",');
        const corpo = index.slice(i, index.indexOf("\nserver.tool(", i + 1));
        expect(corpo.indexOf("conferirAntesDeCriar(")).toBeGreaterThan(0);
        expect(corpo.indexOf("conferirAntesDeCriar(")).toBeLessThan(corpo.indexOf(".register("));
    });

    it("o esqueleto não traz valor que ninguém deu, e cita a norma do método", async () => {
        const p = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "plano-")), "proj");
        try {
            await new ProjectInitService().initializeWorkspace(1, p, dbFalso("scoping_review"));
            const prot = fs.readFileSync(path.join(p, "protocol.md"), "utf-8");
            expect(prot).not.toMatch(/Sem restrição temporal|Idiomas aceitos:\*\* Sem restrição|Global \(todas as fontes/);
            expect(prot).toMatch(/Escopo geográfico:\*\* \[PREENCHIMENTO OBRIGATÓRIO/);
            expect(prot).toMatch(/as fontes escolhidas para esta pesquisa/);
            expect(prot).toContain("PRISMA-ScR, item 5");
            expect(prot).not.toContain("PRISMA 2020, item 24a");
        } finally { fs.rmSync(path.dirname(p), { recursive: true, force: true }); }
    });
});

describe("auditoria e trava", () => {
    const auditor = new ProtocolDesignAuditor();

    it("em método só de PRISMA-ScR, o auditor cita o item da ScR", () => {
        const r = auditor.auditContent("**PRISMA aplicável:** PRISMA-ScR (22 itens)\n\n## Processo de Seleção\nnada\n\n## Registro de Protocolo\n");
        const texto = r.errors.join("\n");
        expect(texto).toContain("PRISMA-ScR, item 9");
        expect(texto).toContain("PRISMA-ScR, item 5");
        expect(texto).not.toMatch(/PRISMA 2020,? item (8|24a)/);
    });

    it("em método com PRISMA 2020, segue citando o PRISMA 2020", () => {
        const r = auditor.auditContent("**PRISMA aplicável:** PRISMA 2020 (27 itens) + PRISMA-S\n\n## Registro de Protocolo\n");
        expect(r.errors.join("\n")).toContain("PRISMA 2020, item 24a");
    });

    it("os campos que travariam em aberto são listados; a citação em bloco (>) não conta", () => {
        const c = "- **Autores da revisão** [F0.1.6]: [TBD]\n- **Financiamento** [F0.1.8]: [TBD]\n> Preencha as seções com [PREENCHIMENTO OBRIGATÓRIO]\n- **Instituição**: UFC\n";
        expect(auditor.camposEmAberto(c)).toEqual(["- **Autores da revisão** [F0.1.6]: [TBD]", "- **Financiamento** [F0.1.8]: [TBD]"]);
    });

    it("o objetivo vem do F1.1.1 do modelo do método ou da seção Objetivo", () => {
        expect(auditor.objetivoDeclarado("- **Questão principal** [F1.1.1]: Que termos descrevem a cajuína?\n")).toBe("Que termos descrevem a cajuína?");
        expect(auditor.objetivoDeclarado("## Objetivo\n\nMapear X.\n\nOutro parágrafo.\n## Justificativa\n")).toBe("Mapear X.");
        expect(auditor.objetivoDeclarado("- **Questão principal** [F1.1.1]: [TBD]\n")).toBe("");
    });

    it("a submit_protocol_for_approval grava os abertos e troca o tema pelo objetivo travado", () => {
        const i = index.indexOf('"submit_protocol_for_approval",');
        const corpo = index.slice(i, index.indexOf("\nserver.tool(", i + 1));
        expect(corpo).toContain("abertos_na_trava");
        expect(corpo).toContain("topic_na_criacao");
        expect(corpo).toContain("${notaAbertos}");
    });
});
