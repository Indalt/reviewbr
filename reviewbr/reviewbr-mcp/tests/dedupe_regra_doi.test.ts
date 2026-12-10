/**
 * Deduplicação pela regra de 10/12/2026 (decisão do Vicente, FILA, "Pedido do Vicente de 10/12/2026"), no lugar dos
 * quatro níveis do DEBT-025 (arquivo antigo: dedupe_niveis.test.ts, até o commit 091f336):
 *   - duplicata é o mesmo DOI; o mantido leva `encontrado_tambem_em`;
 *   - sem DOI, só o registro idêntico em todas as palavras (título, autores, data, resumo);
 *   - título ou texto parecido não marca nada; a F3 não regrava 01_raw/.
 */
import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { DeduplicationService } from "../src/services/dedupe.js";
import { consolidateRaw } from "../src/services/project_artifacts.js";
import { FlowComputer } from "../src/services/flow_computer.js";

const svc = new DeduplicationService();
const reg = (o: any) => ({ url: `u-${o.identifier}`, creators: [], ...o });

describe("duplicata é o mesmo DOI", () => {
    it("DOI cru e DOI com resolvedor são o mesmo; o mantido diz onde mais apareceu, e a entrada não muda", () => {
        const a = reg({ identifier: "a", title: "Cajuina no Piaui", date: "2020", doi: "10.1590/abc", repositoryName: "SciELO" });
        const b = reg({ identifier: "b", title: "Cajuína no Piauí (versão da base)", date: "2020", doi: "https://doi.org/10.1590/ABC", repositoryName: "OpenAlex" });
        const r = svc.deduplicate([a, b]);
        expect(r.stats).toMatchObject({ total: 2, unique: 1, duplicates: 1, por_criterio: { doi: 1, texto_identico: 0 } });
        expect(r.pairs).toEqual([{ mantido: "a", removido: "b", criterio: "doi", fontes: ["SciELO", "OpenAlex"] }]);
        expect((r.unique[0] as any).encontrado_tambem_em).toEqual([{ fonte: "OpenAlex", identificador: "b", criterio: "doi" }]);
        expect((a as any).encontrado_tambem_em).toBeUndefined();
    });

    it("o mesmo título no mesmo ano, sem DOI e com outro texto, não é duplicata", () => {
        const r = svc.deduplicate([
            reg({ identifier: "a", title: "Cajuína no Piauí", date: "2020", creators: ["Silva, J."] }),
            reg({ identifier: "b", title: "Cajuína no Piauí", date: "2020", creators: ["Souza, M."] }),
        ]);
        expect(r.stats.duplicates).toBe(0);
    });

    it("título com DOI e o mesmo título sem DOI não se juntam se o resto do texto difere", () => {
        const r = svc.deduplicate([
            reg({ identifier: "a", title: "Cajuína artesanal", date: "2018", doi: "10.1/x", description: "Resumo A" }),
            reg({ identifier: "b", title: "Cajuina artesanal", date: "2018" }),
        ]);
        expect(r.stats.duplicates).toBe(0);
    });

    it("título muito parecido não é sinalizado nem removido", () => {
        const r = svc.deduplicate([
            reg({ identifier: "a", title: "Consumo de cajuina no estado do Piaui entre 2010 e 2020", date: "2021" }),
            reg({ identifier: "b", title: "Consumo da cajuina no estado do Piaui entre 2010 e 2020", date: "2021" }),
        ]);
        expect(r.stats.duplicates).toBe(0);
        expect(r.sinalizados).toEqual([]);
    });

    it("mesmo Handle ou mesma URL, com textos diferentes, não é duplicata", () => {
        const r = svc.deduplicate([
            reg({ identifier: "a", title: "Um", url: "http://hdl.handle.net/123/456" }),
            reg({ identifier: "b", title: "Outro título", url: "http://hdl.handle.net/123/456" }),
        ]);
        expect(r.stats.duplicates).toBe(0);
    });
});

describe("sem DOI: só o idêntico em todas as palavras", () => {
    it("idêntico ignorando maiúscula, acento, pontuação e espaço é duplicata", () => {
        const r = svc.deduplicate([
            reg({ identifier: "a", title: "Cajuína: tradição", date: "2019", creators: ["Silva, João"], description: "Estudo de caso.", repositoryName: "UFC" }),
            reg({ identifier: "b", title: "CAJUINA  tradicao", date: "2019", creators: ["silva joao"], description: "estudo de caso", repositoryName: "BDTD" }),
        ]);
        expect(r.pairs).toEqual([{ mantido: "a", removido: "b", criterio: "texto_identico", fontes: ["UFC", "BDTD"] }]);
        expect((r.unique[0] as any).encontrado_tambem_em[0]).toMatchObject({ fonte: "BDTD", criterio: "texto_identico" });
    });

    it("uma palavra a mais no resumo basta para não ser duplicata", () => {
        const r = svc.deduplicate([
            reg({ identifier: "a", title: "Cajuína", date: "2019", description: "Estudo de caso" }),
            reg({ identifier: "b", title: "Cajuína", date: "2019", description: "Estudo de caso único" }),
        ]);
        expect(r.stats.duplicates).toBe(0);
    });

    it("dois DOIs diferentes nunca se juntam, nem com o texto idêntico", () => {
        const r = svc.deduplicate([
            reg({ identifier: "a", title: "Editorial", date: "2020", doi: "10.1/x" }),
            reg({ identifier: "b", title: "Editorial", date: "2020", doi: "10.1/y" }),
        ]);
        expect(r.stats.duplicates).toBe(0);
    });

    it("registro sem título nunca é duplicata pelo texto", () => {
        const r = svc.deduplicate([reg({ identifier: "a", url: "x" }), reg({ identifier: "b", url: "x" })]);
        expect(r.stats.duplicates).toBe(0);
    });
});

describe("a F3 não regrava 01_raw/, e o funil dá o mesmo número", () => {
    it("consolidateRaw só lê; o funil conta os brutos consolidados em memória", () => {
        const p = fs.mkdtempSync(path.join(os.tmpdir(), "dedup-raw-"));
        try {
            fs.mkdirSync(path.join(p, "01_raw"));
            const openalex = [reg({ identifier: "o1", title: "A", doi: "10.1/a", repositoryName: "OpenAlex" })];
            const scielo = [reg({ identifier: "s1", title: "A", doi: "10.1/a", repositoryName: "SciELO" }), reg({ identifier: "s2", title: "B", repositoryName: "SciELO" })];
            fs.writeFileSync(path.join(p, "01_raw", "openalex.json"), JSON.stringify(openalex));
            fs.writeFileSync(path.join(p, "01_raw", "scielo.json"), JSON.stringify(scielo));
            const antes = fs.readdirSync(path.join(p, "01_raw")).sort();

            const { database } = consolidateRaw(p);
            expect(database).toHaveLength(3);
            expect(fs.readdirSync(path.join(p, "01_raw")).sort()).toEqual(antes);   // nada gravado

            const flow = new FlowComputer().compute(p);
            expect(flow.computed.identified_db).toBe(3);
            expect(flow.provenance.identified_db).toMatch(/consolidado de 01_raw/);
        } finally { fs.rmSync(p, { recursive: true, force: true }); }
    });

    it("01_raw já consolidado por uma F3 antiga conta o mesmo que antes", () => {
        const p = fs.mkdtempSync(path.join(os.tmpdir(), "dedup-raw-"));
        try {
            fs.mkdirSync(path.join(p, "01_raw"));
            const porFonte = [reg({ identifier: "o1", title: "A", repositoryName: "OpenAlex" }), reg({ identifier: "o2", title: "B", repositoryName: "OpenAlex" })];
            fs.writeFileSync(path.join(p, "01_raw", "openalex.json"), JSON.stringify(porFonte));
            fs.writeFileSync(path.join(p, "01_raw", "database_records.json"), JSON.stringify(porFonte)); // o que a F3 antiga regravava
            expect(new FlowComputer().compute(p).computed.identified_db).toBe(2);
        } finally { fs.rmSync(p, { recursive: true, force: true }); }
    });
});
