/**
 * Recuperação do texto completo por acesso aberto (F4.3), linha 29 da FILA (10/12/2026).
 *
 * Conferido no código antes do conserto (`index.ts`, `retrieve_fulltexts`):
 *  - sem `datasetPath`, lia `03_screening/audit_dataset_f4.json`, que nenhuma tool grava; com ele, a trava 2 recusa.
 *    Agora o insumo é o do estágio (`insumoDoEstagio(..., "fulltext")`, os incluídos do título e resumo);
 *  - regravava o arquivo de entrada com `pdfPath`. Agora o insumo só é lido, e o resultado vai para
 *    `03_screening/recuperacao_texto_completo.json`;
 *  - não registrava as falhas: cada registro passa a ter o seu resultado e o motivo;
 *  - mandava ao Unpaywall o DOI com o prefixo `https://doi.org/`;
 *  - registro sem DOI nem repositório não era procurado e não aparecia em lugar nenhum;
 *  - sem `identifier`, o nome do arquivo quebrava.
 *
 * O resultado NÃO é o `fulltext_not_retrieved.json` do funil: não achar em acesso aberto não quer dizer que o texto
 * não pode ser obtido (o pesquisador ainda pode conseguir por outro caminho). Quem grava os não recuperados é o
 * `gerar` das decisões dos revisores.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { normalizarDoiDedup } from "./dedupe.js";

export const RESULTADO_RECUPERACAO = "03_screening/recuperacao_texto_completo.json";

export type Situacao = "baixado" | "sem_pdf_aberto" | "falha_download" | "nao_procurado";

export interface ResultadoRegistro {
    id: string;
    doi: string | null;
    situacao: Situacao;
    motivo: string;
    pdfUrl?: string;
    pdfPath?: string;
}

export interface Dependencias {
    fetchFn?: typeof fetch;
    /** URL do PDF no repositório do registro (strategy.findPdfUrl), quando há `repositoryId`. */
    pdfNoRepositorio?: (r: any) => Promise<string | null>;
    emailUnpaywall?: string;
}

/** Nome de arquivo seguro: identificador, senão DOI, senão a posição. */
export function nomeDoArquivo(r: any, posicao: number): string {
    const base = String(r?.identifier ?? "") || normalizarDoiDedup(r?.doi) || `registro_${posicao + 1}`;
    return `${base.replace(/[^a-zA-Z0-9]/g, "_").slice(0, 150)}.pdf`;
}

export async function recuperarTextosAbertos(projectDir: string, insumo: string, deps: Dependencias = {}): Promise<{
    resultados: ResultadoRegistro[];
    arquivo: string;
    contagem: Record<Situacao, number>;
}> {
    const fetchFn = deps.fetchFn ?? fetch;
    const caminho = path.isAbsolute(insumo) ? insumo : path.join(projectDir, insumo);
    const bruto = JSON.parse(fs.readFileSync(caminho, "utf-8"));
    const registros: any[] = Array.isArray(bruto) ? bruto : Array.isArray(bruto?.included) ? bruto.included : [];
    const pdfDir = path.join(projectDir, "03_screening", "pdfs");
    fs.mkdirSync(pdfDir, { recursive: true });

    const resultados: ResultadoRegistro[] = [];
    for (let i = 0; i < registros.length; i++) {
        const r = registros[i]?.record ?? registros[i];
        const doi = normalizarDoiDedup(r?.doi) || null;
        const id = String(r?.identifier ?? doi ?? `registro_${i + 1}`);
        let pdfUrl: string | null = r?.pdfUrl ?? null;
        let motivo = "";

        if (!pdfUrl && doi) {
            try {
                const res = await fetchFn(`https://api.unpaywall.org/v2/${encodeURIComponent(doi)}?email=${encodeURIComponent(deps.emailUnpaywall ?? "reviewbr@prismaid.com")}`);
                if (res.ok) {
                    const j: any = await res.json();
                    pdfUrl = j?.best_oa_location?.url_for_pdf ?? null;
                    if (!pdfUrl) motivo = j?.is_oa ? "Unpaywall: acesso aberto sem PDF direto" : "Unpaywall: sem versão em acesso aberto";
                } else motivo = `Unpaywall respondeu HTTP ${res.status}`;
            } catch (e: any) { motivo = `Unpaywall inalcançável: ${e?.message ?? e}`; }
        }
        if (!pdfUrl && r?.repositoryId && deps.pdfNoRepositorio) {
            try {
                pdfUrl = await deps.pdfNoRepositorio(r);
                if (!pdfUrl) motivo = (motivo ? motivo + "; " : "") + `repositório ${r.repositoryId}: sem PDF na página do registro`;
            } catch (e: any) { motivo = (motivo ? motivo + "; " : "") + `repositório ${r.repositoryId}: ${e?.message ?? e}`; }
        }
        if (!pdfUrl) {
            const procurado = !!doi || !!r?.repositoryId;
            resultados.push({
                id, doi, situacao: procurado ? "sem_pdf_aberto" : "nao_procurado",
                motivo: procurado ? motivo || "sem PDF aberto" : "sem DOI nem repositório: não há onde procurar em acesso aberto",
            });
            continue;
        }
        try {
            const res = await fetchFn(pdfUrl);
            if (!res.ok) { resultados.push({ id, doi, situacao: "falha_download", motivo: `HTTP ${res.status}`, pdfUrl }); continue; }
            const buf = Buffer.from(await res.arrayBuffer());
            if (buf.subarray(0, 5).toString("latin1") !== "%PDF-") {
                resultados.push({ id, doi, situacao: "falha_download", motivo: "o endereço não devolveu um PDF (página de acesso ou bloqueio)", pdfUrl });
                continue;
            }
            const pdfPath = path.join(pdfDir, nomeDoArquivo(r, i));
            fs.writeFileSync(pdfPath, buf);
            resultados.push({ id, doi, situacao: "baixado", motivo: "acesso aberto", pdfUrl, pdfPath: path.relative(projectDir, pdfPath).replace(/\\/g, "/") });
        } catch (e: any) {
            resultados.push({ id, doi, situacao: "falha_download", motivo: String(e?.message ?? e), pdfUrl });
        }
    }

    const contagem = { baixado: 0, sem_pdf_aberto: 0, falha_download: 0, nao_procurado: 0 } as Record<Situacao, number>;
    for (const x of resultados) contagem[x.situacao]++;
    const arquivo = path.join(projectDir, RESULTADO_RECUPERACAO);
    fs.mkdirSync(path.dirname(arquivo), { recursive: true });
    fs.writeFileSync(arquivo, JSON.stringify({ insumo: path.relative(projectDir, caminho).replace(/\\/g, "/"), gerado: new Date().toISOString(), contagem, resultados }, null, 2));
    return { resultados, arquivo, contagem };
}
