/**
 * Linha 30 da FILA (10/12/2026), pedidos do Vicente de 12/11/2026 (seções 1 e 4 do METODO_ReviewBR): a sugestão de
 * metodologia do `assess_research_design` deixava de existir assim que a resposta saía. Agora fica gravada: no
 * projeto, quando há; sem projeto, no registro exploratório do sistema, só como informação (não entra em projeto
 * nenhum sozinha).
 */
import * as fs from "node:fs";
import * as path from "node:path";

export function registrarSugestaoDeMetodo(raiz: string, projectDir: string | undefined, dados: Record<string, unknown>): string {
    const arquivo = projectDir
        ? path.join(projectDir, "logs", "sugestao_metodo.jsonl")
        : path.join(raiz, "logs", "sugestoes_exploratorias.jsonl");
    try {
        fs.mkdirSync(path.dirname(arquivo), { recursive: true });
        fs.appendFileSync(arquivo, JSON.stringify({ em: new Date().toISOString(), ...dados }) + "\n");
        return projectDir ? "logs/sugestao_metodo.jsonl do projeto" : "logs/sugestoes_exploratorias.jsonl (registro exploratório do sistema)";
    } catch (e: any) {
        return `lugar nenhum: a gravação falhou (${e?.message ?? e})`;
    }
}
