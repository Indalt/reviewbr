import * as crypto from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { PdfExtractorService, extrairTextoComPaginas } from "./pdf_extractor.js";

/**
 * Texto dos estudos INCLUÍDOS, a partir do PDF que já está no disco (F5; Visto de passagem de 03/12/2026).
 *
 * A F4 obtém o texto completo; converter o PDF em texto com a página é apoio técnico à leitura da F5 e da
 * F5.5, não etapa do método. Até aqui só o `download_and_extract_pdfs` (step tool da F4, só por URL)
 * convertia, e com a F4 fechada ele recusa. Esta conversão:
 *  - lê só PDFs de `03_screening/pdfs/` e só para registros de `03_screening/included.json` (estudo excluído
 *    não entra no corpus);
 *  - grava em `04_extraction/fulltext/<nome>.txt`, com a marca de página (`extrairTextoComPaginas`), e um
 *    `<nome>.meta.json` com o identifier do registro, a fonte, a URL e o sha256 do PDF (RV-08);
 *  - aplica a guarda de qualidade (DEBT-102): PDF sem texto embutido não gera .txt;
 *  - não regrava texto já extraído do mesmo PDF; não toca em nada da F4.
 * Nenhuma decisão de conteúdo: só converte o que o pesquisador incluiu e apontou.
 */

export interface ArquivoIncluido { arquivo: string; identifier: string }

export interface ResultadoArquivo {
    arquivo: string; identifier: string; ok: boolean;
    texto?: string; paginas?: number; erro?: string; ja_extraido?: boolean;
}

interface RegistroIncluido { identifier: string; fonte: string; url: string; title: string }

function lerIncluidos(projectDir: string): Map<string, RegistroIncluido> {
    const p = path.join(projectDir, "03_screening", "included.json");
    if (!fs.existsSync(p)) throw new Error("03_screening/included.json não existe: a F4 não fechou com incluídos.");
    const arr = JSON.parse(fs.readFileSync(p, "utf-8"));
    const lista = Array.isArray(arr) ? arr : arr?.included ?? [];
    const m = new Map<string, RegistroIncluido>();
    for (const item of lista) {
        const r = item?.record ?? item;
        const id = r?.identifier ?? r?.study_id ?? r?.id;
        if (!id) continue;
        m.set(String(id), {
            identifier: String(id),
            fonte: r?.repositoryName ?? r?.fonte_repositorio ?? "[TBD]",
            url: r?.url ?? r?.url_hospedagem ?? "[TBD]",
            title: r?.title ?? "",
        });
    }
    return m;
}

/** Confere a chamada inteira antes de converter qualquer arquivo. Devolve o motivo da recusa, ou null. */
export function conferirPedido(projectDir: string, arquivos: ArquivoIncluido[]): string | null {
    if (!arquivos.length) return "Nenhum arquivo pedido.";
    let incluidos: Map<string, RegistroIncluido>;
    try { incluidos = lerIncluidos(projectDir); } catch (e: any) { return e.message; }
    const pdfDir = path.join(projectDir, "03_screening", "pdfs");
    const problemas: string[] = [];
    const vistosArq = new Set<string>(), vistosId = new Set<string>();
    for (const a of arquivos) {
        const nome = a.arquivo ?? "";
        if (path.basename(nome) !== nome || !/\.pdf$/i.test(nome)) {
            problemas.push(`'${nome}': dê só o nome de um .pdf de 03_screening/pdfs/, sem pasta.`);
        } else if (!fs.existsSync(path.join(pdfDir, nome))) {
            problemas.push(`'${nome}': não existe em 03_screening/pdfs/.`);
        }
        if (!incluidos.has(a.identifier)) {
            problemas.push(`'${nome}' → '${a.identifier}': o registro não está em 03_screening/included.json (só estudo incluído entra no corpus).`);
        }
        if (vistosArq.has(nome)) problemas.push(`'${nome}' pedido mais de uma vez.`);
        if (vistosId.has(a.identifier)) problemas.push(`'${a.identifier}' pedido para mais de um arquivo.`);
        vistosArq.add(nome); vistosId.add(a.identifier);
    }
    return problemas.length ? `Nada foi convertido:\n- ${problemas.join("\n- ")}` : null;
}

export async function extrairIncluidos(projectDir: string, arquivos: ArquivoIncluido[]): Promise<ResultadoArquivo[]> {
    const incluidos = lerIncluidos(projectDir);
    const pdfDir = path.join(projectDir, "03_screening", "pdfs");
    const textDir = path.join(projectDir, "04_extraction", "fulltext");
    fs.mkdirSync(textDir, { recursive: true });
    const out: ResultadoArquivo[] = [];
    for (const a of arquivos) {
        const reg = incluidos.get(a.identifier)!;
        const pdfPath = path.join(pdfDir, a.arquivo);
        const base = a.arquivo.replace(/\.pdf$/i, "");
        const textPath = path.join(textDir, `${base}.txt`);
        const metaPath = path.join(textDir, `${base}.meta.json`);
        const buf = fs.readFileSync(pdfPath);
        const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
        const rel = (p: string) => path.relative(projectDir, p).replace(/\\/g, "/");
        if (fs.existsSync(textPath) && fs.existsSync(metaPath)) {
            try {
                const m = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
                if (m.sha256_pdf === sha256 && m.study_id === a.identifier) {
                    out.push({ arquivo: a.arquivo, identifier: a.identifier, ok: true, texto: rel(textPath), paginas: m.paginas, ja_extraido: true });
                    continue;
                }
            } catch { /* regrava abaixo */ }
        }
        try {
            const data = await extrairTextoComPaginas(buf);
            const falha = PdfExtractorService.avaliarExtracao(data.textoPlano, data.numpages);
            if (falha) { out.push({ arquivo: a.arquivo, identifier: a.identifier, ok: false, erro: falha }); continue; }
            fs.writeFileSync(textPath,
                `[NATIVE PDF EXTRACTED]\nDocument ID: ${a.identifier}\nArquivo: 03_screening/pdfs/${a.arquivo}\nURL: ${reg.url}\nPages: ${data.numpages}\n\n${data.texto}`);
            fs.writeFileSync(metaPath, JSON.stringify({
                study_id: a.identifier, titulo: reg.title, fonte_repositorio: reg.fonte, url_hospedagem: reg.url,
                arquivo_pdf: `03_screening/pdfs/${a.arquivo}`, sha256_pdf: sha256, paginas: data.numpages,
                extraido_em: new Date().toISOString(), ferramenta: "extract_included_pdfs (pdf-parse, texto embutido, sem OCR)",
            }, null, 2));
            out.push({ arquivo: a.arquivo, identifier: a.identifier, ok: true, texto: rel(textPath), paginas: data.numpages });
        } catch (e: any) {
            out.push({ arquivo: a.arquivo, identifier: a.identifier, ok: false, erro: `Falha na extração: ${e.message}` });
        }
    }
    return out;
}
