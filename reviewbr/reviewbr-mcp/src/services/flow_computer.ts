import * as fs from "node:fs";
import * as path from "node:path";
import { PrismaFlowValidator, PrismaFlowData } from "./prisma_validator.js";
import { EXCLUIDOS_PALAVRAS, consolidateRaw, readArray } from "./project_artifacts.js";
import { RECUPERADOS_BYOS, normalizarDoi } from "./scihub_bridge.js";

/**
 * FlowComputer — deriva o Fluxograma PRISMA (F8.1) a partir dos ARTEFATOS reais
 * do projeto, nunca de números digitados (Regra RV-02: "os números emergem do processo").
 *
 * Alguns campos são CONTADOS de arquivos canônicos; os demais são COMPUTADOS pelas
 * identidades PRISMA (F8.1.4/6/8/10). O campo `included` é computado E cruzado com
 * `included.json` como verificação independente. O resultado é validado pelo
 * PrismaFlowValidator (RV-05) antes de ser gravado.
 *
 * Schema canônico de artefatos (relativo à raiz do projeto):
 *   01_raw/*.json, consolidados em memória -> identified_db (bases) e identified_other (arquivos snowball/other),
 *                                            como a F3 os lê (desde 10/12/2026 a F3 não regrava 01_raw/)
 *   02_deduplicated/dataset.json          -> após dedup         (=> duplicates_removed, screened)
 *   03_screening/excluded_keywords.json   -> + title_abstract_excluded (camada por palavras, opcional)
 *   03_screening/excluded_ta.json         -> title_abstract_excluded
 *   03_screening/fulltext_not_retrieved.json -> fulltext_not_retrieved (opcional)
 *   03_screening/excluded_fulltext.json   -> fulltext_excluded
 *   03_screening/included.json            -> checagem cruzada de `included`
 */

export interface FlowComputationResult {
    computed: PrismaFlowData;
    /** Como cada número foi obtido (arquivo contado ou identidade calculada). */
    provenance: Record<keyof PrismaFlowData, string>;
    /** Arquivos canônicos ausentes (contam como 0, mas ficam sinalizados — RV-03). */
    missing: string[];
    /** Validação matemática RV-05. */
    validation: { valid: boolean; errors: string[] };
    /** Divergências entre o prisma_flow.json existente e o recomputado (sinal de edição manual — RV-02). */
    manualEditWarnings: string[];
    /** Checagem cruzada: included calculado vs. tamanho de included.json. */
    includedCrossCheck: { computed: number; countedInFile: number | null; matches: boolean | null };
}

/** Conta o comprimento de um array JSON. Aceita array puro ou {records|included|excluded|items:[...]}. */
function countArray(filePath: string): number | null {
    if (!fs.existsSync(filePath)) return null;
    try {
        const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        if (Array.isArray(parsed)) return parsed.length;
        for (const key of ["records", "included", "excluded", "items", "results", "data"]) {
            if (Array.isArray(parsed?.[key])) return parsed[key].length;
        }
        return null;
    } catch {
        return null;
    }
}

export class FlowComputer {
    private validator = new PrismaFlowValidator();

    public compute(projectDir: string): FlowComputationResult {
        const missing: string[] = [];
        const provenance = {} as Record<keyof PrismaFlowData, string>;

        const countOrZero = (rel: string, label: string): number => {
            const n = countArray(path.join(projectDir, rel));
            if (n === null) {
                missing.push(rel);
                provenance[label as keyof PrismaFlowData] = `${rel} ausente → assumido 0 (verificar — RV-03)`;
                return 0;
            }
            provenance[label as keyof PrismaFlowData] = `contado de ${rel} (${n})`;
            return n;
        };

        // Campos CONTADOS de arquivos
        // Os brutos contam como a F3 os lê: todos os 01_raw/*.json consolidados em memória (consolidateRaw, só
        // leitura). Com 01_raw/ já consolidado por uma F3 antiga, o número é o mesmo de antes.
        const temRaw = fs.existsSync(path.join(projectDir, "01_raw"));
        const brutos = temRaw ? consolidateRaw(projectDir) : { database: [], other: [] };
        const contarBrutos = (n: number, label: "identified_db" | "identified_other", qual: string): number => {
            if (!temRaw || (label === "identified_db" && n === 0)) {
                missing.push(label === "identified_db" ? "01_raw/database_records.json" : "01_raw/other_records.json");
                provenance[label] = `01_raw/ sem registros de ${qual} → assumido 0 (verificar — RV-03)`;
                return 0;
            }
            provenance[label] = `consolidado de 01_raw/*.json (${qual}: ${n})`;
            return n;
        };
        const identified_db = contarBrutos(brutos.database.length, "identified_db", "bases");
        const identified_other = brutos.other.length > 0
            ? contarBrutos(brutos.other.length, "identified_other", "outras fontes")
            : countOrZero("01_raw/other_records.json", "identified_other");
        const afterDedup = countArray(path.join(projectDir, "02_deduplicated/dataset.json"));
        // Camada por palavras (23/11/2026): faz parte da triagem (F4.1.2 do protocolo que a usa), então o que
        // ela exclui soma aos excluídos na leitura por título e resumo, com as duas parcelas na origem do número.
        const excluidosPalavras = countArray(path.join(projectDir, EXCLUIDOS_PALAVRAS));
        const excluidosLeitura = countOrZero("03_screening/excluded_ta.json", "title_abstract_excluded");
        const title_abstract_excluded = excluidosLeitura + (excluidosPalavras ?? 0);
        if (excluidosPalavras !== null) {
            provenance.title_abstract_excluded =
                `soma: ${EXCLUIDOS_PALAVRAS} (${excluidosPalavras}, camada por palavras) + leitura por título e resumo: ` +
                `${provenance.title_abstract_excluded} = ${title_abstract_excluded}`;
        }
        let fulltext_not_retrieved = countOrZero("03_screening/fulltext_not_retrieved.json", "fulltext_not_retrieved");
        // Linha 29: o que o BYOS recuperou depois (com o consentimento do pesquisador) deixa de contar como não recuperado.
        const recuperados = new Set(readArray(path.join(projectDir, RECUPERADOS_BYOS)).map((x: any) => normalizarDoi(x?.doi)).filter(Boolean));
        if (recuperados.size && fulltext_not_retrieved > 0) {
            const ainda = readArray(path.join(projectDir, "03_screening/fulltext_not_retrieved.json"))
                .filter((x: any) => !recuperados.has(normalizarDoi((x?.record ?? x)?.doi))).length;
            if (ainda !== fulltext_not_retrieved) {
                provenance.fulltext_not_retrieved += `; menos ${fulltext_not_retrieved - ainda} recuperado(s) depois pelo BYOS (${RECUPERADOS_BYOS}) = ${ainda}`;
                fulltext_not_retrieved = ainda;
            }
        }
        const fulltext_excluded = countOrZero("03_screening/excluded_fulltext.json", "fulltext_excluded");

        // Campos COMPUTADOS por identidade PRISMA (F8.1). O Math.max(0, …) impede número negativo no
        // fluxograma, mas identidade negativa é artefato que não fecha: ela vai para `negativas` e
        // reprova a validação (DEBT-071), em vez de sumir no zero.
        const negativas: string[] = [];
        const naoNegativo = (campo: string, v: number, conta: string): number => {
            if (v < 0) negativas.push(`${campo} daria ${v} (${conta}): os artefatos não fecham — o Math.max escondia isso como 0.`);
            return Math.max(0, v);
        };
        const rawTotal = identified_db + identified_other;
        const screened = afterDedup ?? rawTotal;
        if (afterDedup === null) missing.push("02_deduplicated/dataset.json");
        const duplicates_removed = naoNegativo("duplicates_removed", rawTotal - screened, `${rawTotal} brutos − ${screened} após a dedup`);
        provenance.duplicates_removed = `calculado: (identified_db + identified_other) − após_dedup = ${rawTotal} − ${screened}`;
        provenance.screened = afterDedup !== null
            ? `contado de 02_deduplicated/dataset.json (${screened})`
            : `sem dataset dedup → assumido = bruto (${screened})`;

        const retrieved_fulltext = naoNegativo("retrieved_fulltext", screened - title_abstract_excluded, `${screened} triados − ${title_abstract_excluded} excluídos na TA`);
        provenance.retrieved_fulltext = `calculado (F8.1.6): screened − title_abstract_excluded = ${screened} − ${title_abstract_excluded}`;

        const fulltext_assessed = naoNegativo("fulltext_assessed", retrieved_fulltext - fulltext_not_retrieved, `${retrieved_fulltext} recuperados − ${fulltext_not_retrieved} não recuperados`);
        provenance.fulltext_assessed = `calculado (F8.1.8): retrieved_fulltext − fulltext_not_retrieved = ${retrieved_fulltext} − ${fulltext_not_retrieved}`;

        const included = naoNegativo("included", fulltext_assessed - fulltext_excluded, `${fulltext_assessed} avaliados − ${fulltext_excluded} excluídos no texto completo`);
        provenance.included = `calculado (F8.1.10): fulltext_assessed − fulltext_excluded = ${fulltext_assessed} − ${fulltext_excluded}`;

        const computed: PrismaFlowData = {
            identified_db,
            identified_other,
            duplicates_removed,
            screened,
            title_abstract_excluded,
            retrieved_fulltext,
            fulltext_not_retrieved,
            fulltext_assessed,
            fulltext_excluded,
            included,
        };

        // Checagem cruzada independente de `included`
        const countedIncluded = countArray(path.join(projectDir, "03_screening/included.json"));
        const includedCrossCheck = {
            computed: included,
            countedInFile: countedIncluded,
            matches: countedIncluded === null ? null : countedIncluded === included,
        };

        // Sinal de edição manual (RV-02): comparar com prisma_flow.json existente
        const manualEditWarnings: string[] = [];
        const existingPath = path.join(projectDir, "prisma_flow.json");
        if (fs.existsSync(existingPath)) {
            try {
                const prev = JSON.parse(fs.readFileSync(existingPath, "utf-8"));
                for (const k of Object.keys(computed) as (keyof PrismaFlowData)[]) {
                    if (typeof prev[k] === "number" && prev[k] !== computed[k]) {
                        manualEditWarnings.push(`${k}: arquivo=${prev[k]} vs. calculado=${computed[k]}`);
                    }
                }
            } catch { /* ignore parse errors */ }
        }

        // DEBT-071 — a aritmética conferida aqui é a mesma que produziu os números: sozinha, sempre
        // verde. O que torna a validação independente são as duas conferências que não saem das
        // identidades: o included.json contado contra o included calculado, e as identidades que
        // dariam negativo. As duas reprovam.
        const aritmetica = this.validator.validate(computed);
        const errors = [...aritmetica.errors, ...negativas];
        if (includedCrossCheck.matches === false) {
            errors.push(`included calculado (${included}) ≠ registros em 03_screening/included.json (${countedIncluded}): os artefatos do funil discordam entre si.`);
        }
        const validation = { valid: errors.length === 0, errors };
        return { computed, provenance, missing, validation, manualEditWarnings, includedCrossCheck };
    }

    /**
     * DEBT-138 — gate do export (decisão de 29/10/2026: o export recalcula o funil e bloqueia
     * divergência). Antes, o export só conferia a aritmética do prisma_flow.json: um arquivo
     * digitado à mão que fechasse passava. Agora: (1) o arquivo, se existir, precisa ser legível e
     * fechar (PrismaFlowValidator, RV-05); (2) o funil recalculado dos artefatos precisa fechar
     * (DEBT-071); (3) o arquivo, se existir, precisa ser igual ao recalculado (RV-02).
     */
    public checkExportGate(projectDir: string): { blocked: boolean; reason?: string; errors: string[] } {
        const doArquivo = this.validator.checkExportGate(projectDir);
        if (doArquivo.blocked) return doArquivo;
        const r = this.compute(projectDir);
        if (!r.validation.valid) {
            return {
                blocked: true,
                reason: "O funil recalculado dos artefatos não fecha (RV-02/RV-05). Corrija os artefatos de 01_raw a 03_screening e rode 'compute_flow_counts'.",
                errors: r.validation.errors,
            };
        }
        if (r.manualEditWarnings.length > 0) {
            return {
                blocked: true,
                reason: "prisma_flow.json diverge do funil recalculado dos artefatos (RV-02: as contagens emergem do processo). " +
                    "Edição à mão ou artefato mudado depois do cálculo: rode 'compute_flow_counts'.",
                errors: r.manualEditWarnings,
            };
        }
        return { blocked: false, errors: [] };
    }

    /** Grava o prisma_flow.json recomputado (somente os 10 campos canônicos). */
    public writeFlow(projectDir: string, data: PrismaFlowData): void {
        fs.writeFileSync(path.join(projectDir, "prisma_flow.json"), JSON.stringify(data, null, 4) + "\n");
    }
}
