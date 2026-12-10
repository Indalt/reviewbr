/**
 * ai_use — que tool usa automação, e de que classe. É a DECLARAÇÃO do uso de automação, não a sua classificação.
 *
 * Linha 30 da FILA (10/12/2026), pedido P6 do Vicente em 12/11/2026: o código deixa de classificar o uso pelo
 * RAISE 3 (as categorias C1 a C5 e as linhas da Tabela 2 saíram daqui e das respostas do screen_candidates e do
 * batch_db_screen). O que a metodologia do projeto exige do uso de IA é da metodologia; o RAISE fica como norma que
 * o pesquisador pode escolher, em `.claude/standards/raise-3.json`. Origem: "o teste de segurança do reviewbr para
 * nao criar tools para burlar pesquisa deve ser mantido e registrar quando há tentativa de burlar".
 *
 * FAIL-CLOSED, E É O PONTO
 * ------------------------
 * Tool que usa automação e não está declarada aqui **não roda**, e a tentativa fica registrada
 * (`logs/tentativas_ia_nao_declarada.jsonl` na raiz do repositório e, com projeto, no `logs/` dele). O teste de
 * integração varre `src/` atrás de rota de automação não declarada e reprova — para a lacuna aparecer na suíte.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

/** Classes de ferramenta que a Tabela 2 distingue. */
export type ToolClass =
    | "rule-based"
    | "unsupervised"
    | "supervised-ml"
    | "generative-llm"
    | "agentic-ai"
    | "hybrid"
    | "conversational";

export interface AiUse {
    /** A tarefa que a automação faz. */
    task: string;
    tool_class: ToolClass;
    /** Por que esta tool cai nesta linha. Verificável contra o código. */
    nota: string;
}

/**
 * O mapa. Toda tool que invoca automação precisa estar aqui — inclusive as de classe
 * `rule-based`, que são aceitáveis: declarar o aceitável é o que distingue "classificado
 * como seguro" de "nunca classificado".
 */
export const AI_USE: Record<string, AiUse> = {
    screen_candidates: {
        task: "Screening for relevance — study selection",
        tool_class: "generative-llm",
        nota: "Decide inclusão por LLM sobre título/resumo ou texto completo.",
    },
    batch_db_screen: {
        task: "Screening for relevance — study selection",
        tool_class: "generative-llm",
        nota: "Com useLlm=true decide relevância por LLM, hoje sem trilha de auditoria " +
            "(DEBT-117). Mesma tarefa do screen_candidates, logo mesma exigência.",
    },
    batch_llm_extract: {
        task: "Data extraction — named entity / quantitative extraction",
        tool_class: "generative-llm",
        nota: "Extrai dados por LLM; os erros possíveis são fabricação, valor incorreto e dado faltante.",
    },
    rag_query: {
        task: "Exploring the literature",
        tool_class: "rule-based",
        nota: "Apesar do nome, é BM25 LÉXICO, não semântico nem LLM (registrado em " +
            "system-audit/SKILL.md). A classe se conclui do código, não do nome.",
    },
    rag_index_corpus: {
        task: "Exploring the literature",
        tool_class: "rule-based",
        nota: "Indexação léxica do corpus; nenhuma decisão de conteúdo.",
    },
    batch_keyword_screen: {
        task: "Screening for relevance — study selection (dictionary-based)",
        tool_class: "rule-based",
        nota: "Dicionário de termos aplicado a decisão de seleção; não se adapta a terminologia nova.",
    },
    deduplicate_dataset: {
        task: "The Search — duplicate removal",
        tool_class: "rule-based",
        nota: "DOI idêntico, ou registro idêntico em todas as palavras (regra de 10/12/2026); os pares ficam em " +
            "dedupe_pairs.json.",
    },
    translate_document: {
        task: "Text Generation — machine translation of non-English studies",
        tool_class: "generative-llm",
        nota: "O RAISE registra que a tradução automática ajuda mas não é suficientemente " +
            "acurada para tarefas complexas: exige verificação humana da saída.",
    },
    expand_search_snowball: {
        task: "The Search — citation chasing",
        tool_class: "rule-based",
        nota: "Rastreio por grafo de citação, com viés de citação — obra mais " +
            "antiga ou mais citada é recuperada com mais frequência.",
    },
    assess_research_design: {
        task: "Developing a protocol — question formulation",
        tool_class: "rule-based",
        nota: "Hoje classifica o tipo de revisão por regex sobre a intenção, sem LLM. A " +
            "sugestão apoia a formulação da pergunta e é do pesquisador decidir.",
    },
};

export interface AiGateResult {
    blocked: boolean;
    /** Mensagem para a resposta da tool. Vazia quando não há nada a declarar. */
    message: string;
    use: AiUse | null;
}

function raizDoRepo(): string {
    return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
}

/** Onde a tentativa de usar automação não declarada fica registrada (sobrescrito em teste). */
export function arquivoTentativas(): string {
    return process.env.REVIEWBR_TENTATIVAS_IA || path.join(raizDoRepo(), "logs", "tentativas_ia_nao_declarada.jsonl");
}

function registrarTentativa(toolName: string, projectDir?: string): void {
    const linha = JSON.stringify({ em: new Date().toISOString(), tool: toolName, projeto: projectDir ?? null }) + "\n";
    const destinos = [arquivoTentativas(), ...(projectDir ? [path.join(projectDir, "logs", "tentativas_ia_nao_declarada.jsonl")] : [])];
    for (const d of destinos) {
        try { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.appendFileSync(d, linha); } catch { /* o bloqueio vale mesmo se o registro falhar */ }
    }
}

/**
 * Confere o uso de automação de uma tool: sem automação, passa calada; com automação não declarada, BLOQUEIA e
 * registra a tentativa; declarada, passa dizendo o que foi usado. `usaAutomacao` vem de quem chama (só a tool sabe
 * se de fato acionou o provedor: o `batch_db_screen` só usa LLM com `useLlm=true`).
 */
export function checarUsoDeIA(toolName: string, usaAutomacao: boolean, projectDir?: string): AiGateResult {
    if (!usaAutomacao) return { blocked: false, message: "", use: null };
    const use = AI_USE[toolName];
    if (!use) {
        registrarTentativa(toolName, projectDir);
        return {
            blocked: true,
            use: null,
            message:
                `🚫 USO DE AUTOMAÇÃO NÃO DECLARADO — a tool "${toolName}" aciona automação e não está declarada em ` +
                "src/registry/ai_use.ts. Nega por padrão, e a tentativa foi registrada. Declare a tarefa e a classe da " +
                "ferramenta antes de usá-la.",
        };
    }
    return {
        blocked: false,
        use,
        message: `ℹ️ Uso de automação declarado: ${use.task} [${use.tool_class}]. O que fazer com a saída (validação, ` +
            "verificação humana) é o que a metodologia do projeto exige; declare o uso no relato.",
    };
}
