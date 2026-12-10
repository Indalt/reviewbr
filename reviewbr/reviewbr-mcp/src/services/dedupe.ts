
import { SearchResult } from "../types.js";

/** Rastro de uma duplicata removida: quem ficou, quem saiu, por que critério e de que fontes. */
export interface DedupePair {
    mantido: string;
    removido: string;
    criterio: "doi" | "texto_identico";
    fontes: string[];
}

/** Mantido no tipo para quem lê relatórios antigos (o nível 4 de antes de 10/12/2026); hoje sempre vazio. */
export interface DedupeSinalizado {
    a: string;
    b: string;
    similaridade: number;
    ano: string;
    titulos: [string, string];
}

/** Onde mais o registro mantido apareceu: a fonte e o identificador do registro que não foi regravado. */
export interface OutraFonte { fonte: string; identificador: string; criterio: DedupePair["criterio"] }

/**
 * Regra da F3 decidida pelo Vicente em 10/12/2026 (FILA, "Pedido do Vicente de 10/12/2026"), no lugar da
 * hierarquia de quatro níveis (DEBT-025, 12/11) e da sinalização por título (decisão 025, 29/10):
 *   1. duplicata é o mesmo DOI, normalizado (sem resolvedor, sem "doi:", sem caixa). O registro que chega depois
 *      não é regravado; o mantido recebe `encontrado_tambem_em`, com a fonte e o identificador do outro;
 *   2. registro sem DOI só é duplicata quando é o mesmo em todas as palavras: título, autores, data e resumo
 *      idênticos, ignorando só maiúscula, acento, pontuação e espaço (e com título). Dois DOIs diferentes nunca.
 * Título parecido, título igual com outro texto, Handle e URL não marcam duplicata.
 */
export const REGRA_DEDUP = "DOI idêntico (normalizado); sem DOI, só o registro idêntico em todas as palavras (título, autores, data, resumo); título e texto parecidos não contam";

const semAcento = (s: string): string => s.normalize("NFD").replace(/\p{M}/gu, "");

export function normalizarDoiDedup(doi: unknown): string {
    return String(doi ?? "").trim().toLowerCase()
        .replace(/^https?:\/\/(dx\.)?doi\.org\//, "").replace(/^doi:\s*/, "").trim();
}

/** Chave do título: transliterado, minúsculo, só letras e dígitos. */
export function tituloChave(t: unknown): string {
    return semAcento(String(t ?? "")).toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Texto do campo para a comparação "em todas as palavras": transliterado, minúsculo, só letras e dígitos separados por um espaço. */
function palavras(v: unknown): string {
    const s = Array.isArray(v) ? v.map((x) => String(x ?? "")).join(" ; ") : String(v ?? "");
    return semAcento(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/** Chave do registro inteiro: só existe com título; todos os campos de texto entram. */
export function chaveTextoIntegral(r: any): string {
    const titulo = palavras(r?.title);
    if (!titulo) return "";
    return [titulo, palavras(r?.creators), palavras(r?.date), palavras(r?.description ?? r?.abstract)].join(" | ");
}

const rotulo = (r: any): string => r?.identifier ?? r?.title ?? r?.url ?? "[TBD]";

export class DeduplicationService {

    deduplicate(records: SearchResult[]): {
        unique: SearchResult[];
        duplicates: SearchResult[];
        pairs: DedupePair[];
        sinalizados: DedupeSinalizado[];
        stats: any;
    } {
        const unique: SearchResult[] = [];
        const duplicates: SearchResult[] = [];
        const pairs: DedupePair[] = [];
        const outras = new Map<SearchResult, OutraFonte[]>();
        const doiDe = new Map<SearchResult, string>();
        const porDoi = new Map<string, SearchResult>();
        const porTexto = new Map<string, SearchResult[]>();

        for (const record of records) {
            const doi = normalizarDoiDedup((record as any)?.doi);
            const texto = chaveTextoIntegral(record);
            let kept: SearchResult | undefined;
            let criterio: DedupePair["criterio"] = "doi";
            if (doi && porDoi.has(doi)) kept = porDoi.get(doi);
            else if (texto) {
                // Em todas as palavras, e sem dois DOIs diferentes (DOIs diferentes declaram obras diferentes).
                kept = (porTexto.get(texto) ?? []).find((k) => !doi || !doiDe.get(k));
                criterio = "texto_identico";
            }
            if (kept) {
                duplicates.push(record);
                pairs.push({
                    mantido: rotulo(kept),
                    removido: rotulo(record),
                    criterio,
                    fontes: [kept.repositoryName, record.repositoryName].filter((s): s is string => !!s),
                });
                const l = outras.get(kept) ?? [];
                l.push({ fonte: record.repositoryName ?? "não informada", identificador: rotulo(record), criterio });
                outras.set(kept, l);
                continue;
            }
            unique.push(record);
            doiDe.set(record, doi);
            if (doi) porDoi.set(doi, record);
            if (texto) { const l = porTexto.get(texto); if (l) l.push(record); else porTexto.set(texto, [record]); }
        }

        // A indicação vai numa cópia do registro mantido: o objeto de entrada (e o 01_raw) não muda.
        const comIndicacao = unique.map((r) => outras.has(r)
            ? ({ ...r, encontrado_tambem_em: outras.get(r) } as SearchResult)
            : r);

        return {
            unique: comIndicacao,
            duplicates,
            pairs,
            sinalizados: [],
            stats: {
                total: records.length,
                unique: unique.length,
                duplicates: duplicates.length,
                por_criterio: {
                    doi: pairs.filter((p) => p.criterio === "doi").length,
                    texto_identico: pairs.filter((p) => p.criterio === "texto_identico").length,
                },
                sinalizados: 0,
            },
        };
    }
}
