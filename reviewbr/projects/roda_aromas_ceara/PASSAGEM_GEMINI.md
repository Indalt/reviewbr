# Passagem para o Gemini — roda_aromas_ceara (01/12/2026)

Escrito para o modelo que continua a pesquisa no Antigravity (Gemini), com o servidor MCP `reviewbr` conectado
nativamente (já usado assim em 24/11/2026). A **manutenção do ReviewBR não passa**: fica com o Claude.

## 1. O que é a pesquisa

Uma pesquisa em dois tempos, dois artigos:

| | Artigo 1 | Artigo 2 |
|---|---|---|
| O quê | Revisão de escopo (PRISMA-ScR, método `scoping-prisma-scr`, controle estrito) sobre rodas de aroma e descritores sensoriais **da cajuína** | Resultados e métodos da pesquisa de campo da bolsa (exploratória, com visitas, conversas gravadas) |
| Papel | Dá a introdução e a lacuna do artigo 2 | Usa o artigo 1 |
| Onde | esta pasta | `artigo2/ABRIR_SESSAO.md` (entrada); dados em `G:\Meu Drive\roda_de_aromas` |
| Prazo | passos B a D até meados de dezembro de 2026 | dados tratados até meados de dezembro; preprint até 31/01/2027 |

Publicação: preprint; revista é desejável, não exigência.

## 2. Estado do artigo 1 (fase F4, texto completo, passo D7 feito)

Feito e gravado (detalhe no `REGISTRO.md`):

- Protocolo v1.0 travado em 15/11; emendas 1, 2 e 3 aprovadas (protocolo 1.3); desvios 1 a 3 no `change_log.md`.
- F2, busca em 12 fontes + Scopus, Web of Science e FSTA pelo Portal CAPES: completa (23/11).
- F3: 5866 → **5446** únicos (420 duplicatas; 36 pares sinalizados, resolvidos depois da triagem).
- F4, camada por palavras: **743** à leitura humana, 4703 excluídos.
- F4, título e resumo, dois revisores (pesquisador = Vicente; estagiário) + consenso: **11 seguem, 732 excluídos,
  743 = 743** (`03_screening/included_ta.json`). D6: nenhum par duplicado; os nº 2 e 4 abaixo são **um estudo com
  dois relatos** e os dois seguem.
- D7 (30/11): planilhas do texto completo geradas: `03_screening/revisores/fulltext_pesquisador.xlsx` e
  `fulltext_estagiario.xlsx` (11 registros, perguntas (a) a (d), critério F1.3.2.6 no topo).

Os 11 (nº = coluna A da planilha do texto completo):

1. Changes in Cashew Apple Juice Flavor after Tangential Microfiltration Process
2. Análise físico-química e sensorial de cajuínas artesanais (um dos dois relatos; ver nº 4)
3. **Polifenóis, atividade antioxidante e informação nutricional de cajuínas produzidas no estado do Piauí** —
   **não obtido** (DOI 10.22533/at.ed.6021911031 não abre; o Portal CAPES não tem, conferido pelo Vicente em 30/11)
4. Análise físico-química e sensorial de cajuínas artesanais (o outro relato; anais 2025 e capítulo 2026)
5. Contribuição ao estudo das características bromatológicas e tecnológicas da cajuína artesanal
6. Estudo preliminar sobre a concentração de cola na produção de cajuína
7. De Caju em Caju... até a Cajuína
8. Cajuína: como produzir com qualidade
9. Cajuína.
10. Processamento do pedúnculo do caju: cajuína.
11. Cajuína from Piauí (Brazil): Implications of a cultural beverage with nutraceutical potential

Dois seguem "com dúvida" do título e resumo ("Cajuína." e o "Polifenóis…").

Não use a ordem do `included_ta.json` como numeração: a numeração que vale é a da coluna A da planilha.

**O que falta, na ordem:**

| # | passo | quem |
|---|---|---|
| H1 | Abrir os textos completos e salvar em `03_screening/pdfs/` como `1.pdf` … `11.pdf` (nº da coluna A) | Vicente / estagiário |
| H2 | Os dois revisores preenchem, cada um, a sua planilha do texto completo | humanos |
| D8 | Importar as duas planilhas (`record_screening_decisions`, `acao: "importar"`, `estagio: "fulltext"`); planilha de consenso se houver divergência; importar o consenso; `gerar` (`fulltext`); conferir que fecha em 11. **Antes de excluir o nº 3 como "texto completo indisponível":** levar ao Vicente que a tentativa por acesso aberto não foi feita (o `retrieve_fulltexts` não roda; FILA linha 29). Saturação e lista final: **decisão do Vicente** | modelo + Vicente |
| E1 | F5 (extração/charting) e F5.5 (leitura orientada ao objetivo): nos incluídos, o que existe sobre o objetivo [F0.3.4] e as questões [F1.1.1, F1.1.2] — rodas, léxicos, descritores de aroma e sabor, voláteis, métodos, estado e instituição — **cada dado com fonte e página**. `rag_index_corpus` lê `03_screening/pdfs/`. | modelo |
| E2 | Propor os comentários do artigo a partir do mapeamento, **só onde houver o que comentar**; o Vicente comenta depois de ler | modelo, depois Vicente |
| E3 | F7/F8: síntese, manuscrito, lista PRISMA-ScR, `validate_prisma_flow`, exportação; preprint | modelo + Vicente |

Procedimentos de cada fase (texto que o Claude carrega como skill; leia como procedimento):
`.claude/skills/screening-rules/`, `extraction-form/`, `evidence-reading/`, `synthesis-manuscript/`,
`prisma-rigor-gates/`, `conduct-review/` (o arquivo `SKILL.md` de cada pasta).

Coisas a declarar no relato (já decididas; não reabrir):
- a planilha do estagiário (título e resumo) e a cópia em `recebidos/` foram salvas de novo em 30/11 depois da
  importação; o funil usa o importado (decisão (b), 30/11);
- os 64 registros de procedência não confirmada foram lidos pela descrição da planilha (desvio-3);
- `retrieve_fulltexts` não rodou (limitação registrada, FILA linha 29).

## 3. Estado do artigo 2

**Nenhuma sessão rodou ainda.** O único arquivo é `artigo2/ABRIR_SESSAO.md`. O primeiro passo é o **inventário** de
`G:\Meu Drive\roda_de_aromas` (listar e contar, sem interpretar, em `artigo2/inventario.md`; nada se move nem se apaga
sem aprovação do Vicente). A pasta já tem arquivos de estado próprios (`AGORA.md`, de 20/09/2026; `REGRAS.md`;
`DEFINICAO_DA_PESQUISA.md`; `formacao/` com a formação de 18/09/2026, ~70 pessoas, áudio, coberta pelo Comitê de
Ética). Leia-os no inventário; não os substitua.

Divergência a **perguntar ao Vicente, não resolver**: o `ABRIR_SESSAO.md` fala em bolsa da "Escola de Gastronomia
Social Ivens Dias Branco"; o `AGORA.md` fala em residência no "Instituto Dragão do Mar".

## 4. Regras (as do `RETOMAR.md`, que valem para qualquer modelo)

1. Entrada de toda sessão: `RETOMAR.md`, as "Decisões" do `REGISTRO.md` e esta página. Não leia outras pastas de
   `reviewbr/projects/`.
2. **Uma sessão, um passo**, e para.
3. Não reabra o decidido. Não pergunte sobre Comitê de Ética, autoria (campos em branco) nem tipo de publicação.
   Escreva sempre "Comitê de Ética", nunca a sigla.
4. Decisão nova do Vicente: grave no `REGISTRO.md` em forma precisa (**o quê, alcance, consequência**), com a frase
   dele como "Origem". Decisão de etapa do método: também por `record_researcher_decision`, com as palavras dele.
   Nunca escreva a contribuição por ele.
5. **Leitura e decisão de inclusão são dos revisores humanos.** O modelo não lê no lugar deles, não pré-classifica e
   não prevê o que vão decidir; dica e correção, sim.
6. Tool do ReviewBR falhou ou devolveu algo incoerente: pare o passo, anote uma linha no "Visto de passagem" de
   `.claude/maintenance/FILA.md` e avise. **Não contorne** (script, busca web, outra ferramenta) e **não edite o
   código do ReviewBR**. Exceção decidida em 26/11: limitação menor se registra e a pesquisa segue.
7. Zero resultado só vale com controle positivo na mesma fonte.
8. Termine com `REGISTRO.md` e `RETOMAR.md` (seção "Estado") atualizados, e commit.
9. **Não rode sessão do Gemini e do Claude neste projeto ao mesmo tempo.** As tools gravam a posse em
   `.posse_sessao.json`; posse parada há mais de 2 h é retomada e registrada no `project_state.json`.
10. Números do funil emergem das tools; nunca os escreva de cabeça. O que vale é o `protocol.md`.

## 5. Prompt para abrir a próxima sessão (D8, depois de H1 e H2)

> Projeto `reviewbr/projects/roda_aromas_ceara`. Leia `PASSAGEM_GEMINI.md`, `RETOMAR.md` e as "Decisões" do
> `REGISTRO.md`. Faça só o passo D8: importe as planilhas do texto completo dos dois revisores
> (`03_screening/revisores/fulltext_pesquisador.xlsx` e `fulltext_estagiario.xlsx`) com
> `record_screening_decisions` (`importar`, `fulltext`); se houver divergência, gere a planilha de consenso e pare.
> Sem divergência, antes do `gerar`, me apresente o nº 3 (não obtido) e a falta da tentativa por acesso aberto para
> eu decidir. Grave tudo no `REGISTRO.md` e no `RETOMAR.md` e faça commit.

Artigo 2, em chat separado: o prompt está no fim de `artigo2/ABRIR_SESSAO.md`; leia esta página antes.
