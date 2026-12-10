/**
 * Linha 29 da FILA — ressalvas das tools de texto completo (10/12/2026, pedido do Vicente desse dia).
 * Antes: o retrieve_fulltexts lia um arquivo que nenhuma tool grava, regravava o insumo, não registrava falha,
 * mandava o DOI com o resolvedor ao Unpaywall e quebrava sem `identifier`; o BYOS punha o DOI numa linha de
 * shell e o recuperado seguia contado como não recuperado no funil.
 */
import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { recuperarTextosAbertos, nomeDoArquivo, RESULTADO_RECUPERACAO } from "../src/services/texto_completo.js";
import { doiAceitavel, RECUPERADOS_BYOS } from "../src/services/scihub_bridge.js";
import { FlowComputer } from "../src/services/flow_computer.js";

const MCP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PDF = Buffer.from("%PDF-1.4\n%%EOF");

function projeto(registros: any[]): string {
    const p = fs.mkdtempSync(path.join(os.tmpdir(), "tc-"));
    fs.mkdirSync(path.join(p, "03_screening"), { recursive: true });
    fs.writeFileSync(path.join(p, "03_screening", "included_ta.json"), JSON.stringify(registros));
    return p;
}

describe("retrieve_fulltexts", () => {
    it("lê o insumo do estágio, não o regrava, registra cada resultado com o motivo e normaliza o DOI", async () => {
        const p = projeto([
            { identifier: "a", doi: "https://doi.org/10.1/AAA" },
            { identifier: "b", doi: "10.1/bbb" },
            { identifier: "c", title: "sem DOI nem repositório" },
            { doi: "10.1/ddd" },   // sem identifier
        ]);
        const antes = fs.readFileSync(path.join(p, "03_screening", "included_ta.json"), "utf-8");
        const pedidos: string[] = [];
        const fetchFn = (async (url: any) => {
            const u = String(url); pedidos.push(u);
            if (u.includes("api.unpaywall.org/v2/10.1%2Faaa")) return new Response(JSON.stringify({ best_oa_location: { url_for_pdf: "https://x/a.pdf" } }));
            if (u.includes("api.unpaywall.org/v2/10.1%2Fddd")) return new Response(JSON.stringify({ best_oa_location: { url_for_pdf: "https://x/d.pdf" } }));
            if (u.includes("api.unpaywall.org")) return new Response(JSON.stringify({ is_oa: false }));
            if (u === "https://x/a.pdf") return new Response(PDF);
            if (u === "https://x/d.pdf") return new Response("<html>login</html>");
            return new Response("", { status: 404 });
        }) as typeof fetch;
        try {
            const r = await recuperarTextosAbertos(p, "03_screening/included_ta.json", { fetchFn });
            expect(fs.readFileSync(path.join(p, "03_screening", "included_ta.json"), "utf-8")).toBe(antes);
            expect(pedidos.some((u) => u.includes("doi.org"))).toBe(false);
            expect(r.resultados.map((x) => [x.id, x.situacao])).toEqual([
                ["a", "baixado"], ["b", "sem_pdf_aberto"], ["c", "nao_procurado"], ["10.1/ddd", "falha_download"],
            ]);
            expect(r.resultados[1].motivo).toMatch(/sem versão em acesso aberto/);
            expect(r.resultados[3].motivo).toMatch(/não devolveu um PDF/);
            const gravado = JSON.parse(fs.readFileSync(path.join(p, RESULTADO_RECUPERACAO), "utf-8"));
            expect(gravado.contagem).toEqual({ baixado: 1, sem_pdf_aberto: 1, falha_download: 1, nao_procurado: 1 });
            expect(fs.existsSync(path.join(p, "03_screening", "pdfs", "a.pdf"))).toBe(true);
        } finally { fs.rmSync(p, { recursive: true, force: true }); }
    });

    it("nome do arquivo sem identifier usa o DOI ou a posição", () => {
        expect(nomeDoArquivo({ doi: "10.1/x y" }, 0)).toBe("10_1_x_y.pdf");
        expect(nomeDoArquivo({}, 4)).toBe("registro_5.pdf");
    });

    it("a tool não lê mais o audit_dataset_f4.json e usa o insumo do estágio", () => {
        const index = fs.readFileSync(path.join(MCP, "src", "index.ts"), "utf-8");
        const i = index.indexOf('"retrieve_fulltexts",');
        const corpo = index.slice(i, index.indexOf("\nserver.tool(", i + 1));
        expect(corpo).not.toContain("audit_dataset_f4.json");
        expect(corpo).toContain('insumoDoEstagio(projectDir, "fulltext")');
        expect(corpo).not.toContain("r.pdfPath =");
    });
});

describe("retrieve_fulltext_byos", () => {
    it("DOI com caractere de shell não vai ao plugin, e o plugin não roda por shell", () => {
        expect(doiAceitavel("10.1590/abc-123")).toBe(true);
        expect(doiAceitavel('10.1/x" & calc & "')).toBe(false);
        expect(doiAceitavel("10.1/x;rm -rf")).toBe(false);
        const src = fs.readFileSync(path.join(MCP, "src", "services", "scihub_bridge.ts"), "utf-8");
        expect(src).not.toMatch(/\bexec\(|execAsync\(/);
        expect(src).toContain("execFileAsync(\"python\", [");
    });

    it("o recuperado pelo BYOS deixa de contar como não recuperado no funil", () => {
        const p = projeto([]);
        try {
            fs.writeFileSync(path.join(p, "03_screening", "fulltext_not_retrieved.json"), JSON.stringify([{ doi: "10.1/a" }, { doi: "10.1/b" }]));
            expect(new FlowComputer().compute(p).computed.fulltext_not_retrieved).toBe(2);
            fs.writeFileSync(path.join(p, RECUPERADOS_BYOS), JSON.stringify([{ doi: "10.1/A" }]));
            const f = new FlowComputer().compute(p);
            expect(f.computed.fulltext_not_retrieved).toBe(1);
            expect(f.provenance.fulltext_not_retrieved).toMatch(/BYOS/);
        } finally { fs.rmSync(p, { recursive: true, force: true }); }
    });
});
