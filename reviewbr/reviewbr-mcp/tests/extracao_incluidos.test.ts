import { describe, it, expect, beforeEach } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { conferirPedido } from "../src/services/extracao_incluidos.js";

/**
 * extract_included_pdfs (F5, 03/12/2026): só converte PDF de 03_screening/pdfs/ de estudo INCLUÍDO.
 * Estudo excluído não pode entrar no corpus da F5.5; a recusa é da chamada inteira.
 */
describe("extract_included_pdfs — só estudo incluído, só PDF da pasta da triagem", () => {
    let dir: string;
    beforeEach(() => {
        dir = fs.mkdtempSync(path.join(os.tmpdir(), "extr-incl-"));
        fs.mkdirSync(path.join(dir, "03_screening", "pdfs"), { recursive: true });
        fs.writeFileSync(path.join(dir, "03_screening", "pdfs", "2.pdf"), "%PDF-1.4");
        fs.writeFileSync(path.join(dir, "03_screening", "pdfs", "6.pdf"), "%PDF-1.4");
        fs.writeFileSync(path.join(dir, "03_screening", "included.json"),
            JSON.stringify([{ record: { identifier: "W2", repositoryName: "OpenAlex", url: "u" } }]));
    });

    it("aceita PDF existente de registro incluído", () => {
        expect(conferirPedido(dir, [{ arquivo: "2.pdf", identifier: "W2" }])).toBeNull();
    });

    it("recusa registro que não está entre os incluídos, e a chamada inteira", () => {
        const r = conferirPedido(dir, [{ arquivo: "2.pdf", identifier: "W2" }, { arquivo: "6.pdf", identifier: "W6" }]);
        expect(r).toMatch(/Nada foi convertido/);
        expect(r).toMatch(/W6/);
    });

    it("recusa caminho com pasta, arquivo ausente e pedido repetido", () => {
        expect(conferirPedido(dir, [{ arquivo: "../x.pdf", identifier: "W2" }])).toMatch(/sem pasta/);
        expect(conferirPedido(dir, [{ arquivo: "9.pdf", identifier: "W2" }])).toMatch(/não existe/);
        expect(conferirPedido(dir, [{ arquivo: "2.pdf", identifier: "W2" }, { arquivo: "2.pdf", identifier: "W2" }])).toMatch(/mais de uma vez/);
    });

    it("recusa sem included.json", () => {
        fs.rmSync(path.join(dir, "03_screening", "included.json"));
        expect(conferirPedido(dir, [{ arquivo: "2.pdf", identifier: "W2" }])).toMatch(/included\.json/);
    });
});
