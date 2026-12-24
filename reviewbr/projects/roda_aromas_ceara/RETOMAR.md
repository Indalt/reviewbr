# Retomar — roda_aromas_ceara (página única de entrada)

**Não substitua esta página.** Sessão que precisar gravar onde parou atualiza a seção "Estado" e a tabela de passos.

Atualizado em 24/11/2026. Escrito para ser seguido por qualquer modelo (Opus ou mais barato).

## Regras para qualquer sessão

1. Leia esta página e as "Decisões" do `REGISTRO.md`. Não leia outras pastas de `reviewbr/projects/`.
2. Uma sessão faz **um** passo da tabela abaixo e para.
3. Não reabra o que o `REGISTRO.md` ou o `DESENHO_artigo1.md` marcam como decidido. Não pergunte de novo sobre
   Comitê de Ética, autoria (os campos ficam em branco) nem tipo de publicação (preprint; revista é desejável).
4. Decisão nova do Vicente: grave no `REGISTRO.md` em forma precisa (o quê, alcance, consequência), com a frase
   dele como origem. Decisão sobre etapa do método: também pela tool `record_researcher_decision`, com as palavras
   dele. Nunca escreva a contribuição por ele.
5. Tool do ReviewBR falhou ou devolveu algo incoerente: pare o passo, anote uma linha no "Visto de passagem" de
   `.claude/maintenance/FILA.md` e avise. Não contorne com script, WebSearch nem outra ferramenta. Não edite o
   código do ReviewBR a partir deste projeto.
6. Antes de disparar agente, diga quantos são e quanto devem gastar. Dispare sempre com o modelo declarado (`opus` ou mais barato): nenhum agente do ReviewBR fixa modelo, e sem isso ele herda o da sessão. Medida de 12/11: cada agente desta pasta
   custou cerca de 0,5% da semana (estimativa).
7. Zero resultado só vale com controle positivo na mesma fonte.
8. Termine com: `REGISTRO.md` e esta página atualizados, e commit.

## Estado

- **24/12/2026: ideias do artigo 1 num arquivo só,** `notas_para_o_artigo.md` (partes A a E). O manuscrito ficou só com o
  texto e as marcas. **Próximo:** o Vicente lê e pontua o artigo inteiro, e só isso vira mudança; e aprova a ordem da
  introdução (parte B) e do fechamento (parte D). Falta dele: o texto inscrito no edital e a data. Falta obter: *E
  Triunfo?* (Magalhães, 1985). Ver `REGISTRO.md`, "Decisões".
- **24/12/2026: dados fora do git público copiados** (41 arquivos) para `G:/Meu Drive/roda_de_aromas/copia_artigo1_2026-12-24/`
  e para o repositório privado `Indalt/roda_aromas_ceara_dados`. Se `01_raw/`, `02_deduplicated/`, `03_screening/pdfs/`,
  `rag/` ou `logs/fontes_oficiais/` mudarem, copiar de novo. Ver `REGISTRO.md`, "Decisões".
- **24/12/2026: os dois artigos continuam no ReviewBR e serão publicados** (exceção ao aviso de 17/12; `REGISTRO.md`,
  "Decisões"). O texto não mudou. **Próximo, artigo 1:** o Vicente decide frase a frase as propostas em vermelho e
  escolhe os comentários da discussão; depois, discussão e exportação. **Próximo, artigo 2:** o inventário está feito
  (`artigo2/inventario.md`); falta o Vicente escolher o formato do artigo (passo 2 do `ABRIR_SESSAO.md`).
- **04/12/2026: versão .docx para o orientador** em `05_synthesis/para_orientador/` (texto limpo, propostas como
  comentários do Word, 12 fontes corrigidas na cópia). Para regerar depois de mudar o `manuscript.md`:
  `node gerar_docx.js` na pasta (precisa do pacote npm `docx`). Não é a exportação final.
- **04/12/2026: propostas de redação no manuscrito, em vermelho ("PROPOSTA 04/12"), ao lado do texto, nada
  apagado:** objetivo (3 lugares), 2.2 Produto e Conceito, 3.8, 3.9, Quadro S2; roteiro da discussão (pontos A e B)
  na seção 4. Achado: o rascunho conta 15 fontes, são 12 (⚠ azul no Resumo, 2.3 e Conclusão). Ver `REGISTRO.md`,
  "Propostas de redação no manuscrito: 04/12/2026". **Próximo:** o Vicente decide frase a frase; o que ele aprovar
  substitui o texto, o resto sai. Não exportar.
- **04/12/2026: âncoras no manuscrito.** Em azul: ⚓ de onde vem cada fato, ⚠ o que o protocolo ou o método pede e
  falta ou diverge (12 pontos, quadro no topo), → comentário proposto de cada seção de resultados. Texto não mudou.
  **Próximo:** o Vicente lê com as âncoras, comenta e escolhe os comentários; depois discussão e exportação.
- **04/12/2026: em reflexão (do Vicente, não decisão):** o objetivo é rodas de aroma e elicitação de termos; a
  amplitude de 12/11 e 15/11 é critério. Ver `REGISTRO.md`, "Decisões", 04/12. Não propor emenda nem mexer no
  objetivo antes de ele concluir.
- **03/12/2026, E3 parte 2 feita.** (1) 2.2: IPHAN conferido na certidão (registro nº 10, Livro de Registro dos
  Saberes, 15/05/2014); **a IN MAPA nº 1/2000 está revogada** (art. 28 da IN 49/2018); a 2.2 cita agora a norma
  vigente, IN SDA/MAPA nº 37/2018, anexo I, item 20 ("cajuína ou suco de caju clarificado"), e a posição dos autores
  está escrita como tal; nenhuma das normas fala de microfiltração (`logs/conferencia_IPHAN_MAPA_2026-12-03.md`).
  (2) Figura 1 gerada do `prisma_flow.json` (`05_synthesis/figura1/`). (3) Busca de rótulos sem achado. Detalhe no
  `REGISTRO.md`, "Passo E3, parte 2". Nada exportado.
  **Marcas `[[PENDENTE]]` que restam (13 no manuscrito, 1 em cada lista), e de quem dependem:**
  - do Vicente, escrita ou escolha dele: frase final do resumo (depois da discussão); contexto da introdução a partir
    das notas de 15/11; discussão (escolha dos comentários de `notas_para_o_artigo.md`, parte C); outras limitações;
    implicações e pesquisa futura; redação da declaração de uso de IA e norma da revista ou servidor de preprint;
    repositório dos dados e o que entra; como citar o ReviewBR (2 marcas: 2.5 e referências);
  - do Vicente, conferência: passar as duas listas (PRISMA-ScR e PRISMA-S) ao formulário oficial (2 marcas);
  - de conferência na fonte (sessão, com o Vicente aprovando a fonte): referência de que a cajuína é feita no Ceará,
    no Piauí e em outros estados; referência da roda de aromas como instrumento técnico (afirmação das notas dele);
    data de acesso de Abreu e Souza (2004);
  - da tradução, por último: abstract.
  O Vicente confere também a troca da IN 1/2000 pela norma vigente na 2.2 (correção de fato; a decisão de 03/12
  nomeava a IN 1/2000). Os 8 comentários propostos estão na seção 4 do manuscrito, em vermelho, para o Vicente
  escolher no lugar. Anotada no início da seção 4 a reflexão do Vicente (insegurança com algumas afirmações; o
  mentor dele pode ter participado de painel de cajuína). **Próximo:** respostas do Vicente às pendências dele; depois discussão e exportação
  (`export_dataset`), em chat novo.
- **03/12/2026, E3 continuado (mesmo chat).** Feito: "outros métodos" (42 referências dos incluídos, nenhuma à
  triagem; decisão gravada também por `record_researcher_decision`, F2); referências dos excluídos olhadas (nenhuma
  sobre roda ou descritores); Quadro S2 e PRISMA-ScR/PRISMA-S conferidos na fonte; uso do nome "cajuína" = 1
  (refrigerante) na 3.1; posição "atende às duas instituições" (a norma sozinha não define o processo;
  microfiltrado não é cajuína) já escrita na 2.2 (`REGISTRO.md`, "Decisões", 03/12). **Próximo:** E3 parte 2 (feita, acima).

- **03/12/2026, E3 feito até o rascunho (F7 e F8).** Gates verdes: `compute_flow_counts` e `validate_prisma_flow`
  (5866 → 420 → 5446 → 11 → 1 não recuperado → 10 → 6 excluídos → 4 relatos, 3 estudos); `check_standard_coverage`
  PRISMA-ScR 13/20 e PRISMA-S 9/16, `valid: true`. Em `05_synthesis/`: `manuscript.md` (rascunho, citação por autor,
  ano e página impressa; busca de rótulos sem achado), `prisma_scr_checklist_filled.md`,
  `prisma_s_checklist_filled.md` e `sintese_F7.md` (trabalho: ancoragem de cada citação). Nada exportado nem
  publicado. Detalhe no `REGISTRO.md`, "Passo E3". **Próximo, com o Vicente:** (1) escolher os comentários da
  discussão, hoje em `notas_para_o_artigo.md`, parte C (o lugar está marcado no manuscrito); (2) "outros métodos" feito (42 referências pelo título, nenhuma à triagem; decisão gravada em 03/12) e contagem
  do uso do nome "cajuína" por outros produtos decidida (a fazer); (3) as marcas `[[PENDENTE]]` do manuscrito (referências
  a conferir na fonte, Figura 1, abstract, implicações, uso de IA, repositório dos dados). Depois: discussão e
  exportação (`export_dataset`), em chat novo.
- **03/12/2026, E2 feito.** Comentários propostos em `05_synthesis/comentarios_propostos.md` (8, cada um com o dado
  e a página; literatura de fora só marcada como lugar de contexto, sem referência; detalhe no `REGISTRO.md`, "Passo
  E2"). Lido pelo Vicente: nada a incluir por ora. **Decidido:** o artigo cita por autor, ano e página impressa,
  nunca por `S001`/`[nº X, p. Y]` (`REGISTRO.md`, "Decisões", 03/12, E2; item no "Visto de passagem" da FILA).
  **Próximo:** E3 (F7/F8: síntese, manuscrito, lista PRISMA-ScR, `validate_prisma_flow`, exportação), em chat novo,
  citando pela regra de `logs/ressalva_citacao_manuscrito.md` (vale até a manutenção).
- **03/12/2026, depois: E1 parado antes de extrair.** Nenhuma tool do ReviewBR extrai, com a página, os 4 PDFs
  locais (2, 4, 5 e 8) para `04_extraction/fulltext/` (detalhe no `REGISTRO.md`, "Passo E1"; linha no "Visto de
  passagem" da FILA). Nada extraído. **Próximo:** a decisão do Vicente entre (1) manutenção: dar à tool a extração
  de PDF local, e o E1 segue sem mudar o método; (2) emenda que reabre a F4.3 (recuperar pelos links, pela tool);
  (3) desvio declarado (texto extraído fora do ReviewBR). **Atualizado no mesmo dia:** o caminho é o
  `download_and_extract_pdfs` pelos links do `included.json` (sem emenda); recusado porque outra sessão do Claude
  tem a posse do projeto (`.posse_sessao.json`). Posse retomada (sessão 31288 encerrada com o "pode encerrar" do
  Vicente); a tool então recusou pela trava 2 (F4 fechada). **Próximo:** decisão do Vicente entre a manutenção
  (a tool serve à F5 para os incluídos) e a emenda com `reabrir: "F4"` (`REGISTRO.md`, "Passo E1"). **Decidido:**
  conserto feito nesta sessão, sem reabrir a F4 (`REGISTRO.md`, "Decisões", 03/12, E1): tool `extract_included_pdfs`.
  **Próximo:** recarregar o servidor `reviewbr` (ou abrir chat novo); se a trava 3 pedir, registrar a decisão do Vicente
  de seguir na versão nova (`migracao: true`); depois `extract_included_pdfs` com 2.pdf→W7115910548,
  4.pdf→W7140043851, 5.pdf→W1987215602, 8.pdf→W2275464354 (ids `https://openalex.org/...`; ordem do lote em
  `03_screening/revisores/fulltext_formularios.json`), `rag_index_corpus` e o E1 do prompt de 03/12.
  **Feito, mesmo dia:** versão nova aceita ("sigo na versao nova do reviewbr"); 2, 4 e 8 convertidos; **5.pdf é
  digitalizado (sem texto, exige OCR)**. **Próximo:** decisão do Vicente sobre o nº 5; depois `rag_index_corpus` e o E1.
  **Depois:** nº 5 transcrito (desvio-4); **F5 proposta** em `04_extraction/study_characteristics_table.csv` e
  `04_extraction/charting_F5.md`. **Próximo:** os revisores conferem a F5 e o Vicente grava a decisão da F5 nas palavras
  dele (`record_researcher_decision`); depois `rag_index_corpus` (`corpusDir: 04_extraction/fulltext`), `rag_query` e
  `04_extraction/evidence_synthesis.md` (F5.5).
  **Feito, mesmo dia: E1 concluído.** F5 fechada com a conferência do Vicente; `evidence_synthesis.md` escrito.
  **Próximo:** E2 (propor os comentários do artigo a partir do mapeamento, só onde houver o que comentar), em chat
  novo; o Vicente lê `04_extraction/evidence_synthesis.md` antes.
  **Depois, mesmo dia:** transcrição do nº 5 conferida de novo contra a imagem (colchetes da emenda retirados, um "a"
  acrescentado por engano retirado, rodapé da p. 4 incluído; `REGISTRO.md`, "Passo E1"); índice refeito. O próximo
  segue o E2.
- **03/12/2026: D8 feito e F4 fechada (sessão do Claude).** As duas planilhas do texto completo
  importadas com as respostas originais (decisão do Vicente, `REGISTRO.md`); 5 divergências em
  `03_screening/revisores/fulltext_consenso_1.xlsx` (a numeração dela é própria; mapa no "Passo D8"). Consenso importado; `gerar` feito: **4 incluídos, 6 excluídos, 1 não recuperado (11 = 11)**. F4 fechada com a
  decisão do Vicente (`REGISTRO.md`, 03/12). **Próximo:** E1, F5 e F5.5 sobre os 4 incluídos, no Claude (decisão do Vicente, 03/12: "pode
  fazer aqui"); prompt em "Prompts prontos".
- **01/12/2026: a pesquisa passa ao Gemini (Antigravity).** Entrada: `PASSAGEM_GEMINI.md` (estado dos dois
  artigos, os 11 do texto completo numerados como na planilha, passos H1, H2, D8, E1 a E3, regras e prompt do D8).
  A manutenção do ReviewBR fica com o Claude. **Próximo:** H1 e H2 (humanos), depois o D8.
- **30/11/2026: D7 feito até as planilhas.** `retrieve_fulltexts` não leu os 11 (com `datasetPath` a trava 2
  recusa; sem ele procura `audit_dataset_f4.json`, que não existe): nenhuma tentativa por acesso aberto; limitação no
  `REGISTRO.md` ("Passo D7") e no "Visto de passagem" da FILA (linha 29). Planilhas do texto completo geradas:
  `03_screening/revisores/fulltext_pesquisador.xlsx` e `fulltext_estagiario.xlsx` (11 registros, perguntas (a) a
  (d), critério da F1.3.2.6 no topo). **Próximo:** o Vicente tenta pelo Portal CAPES os textos que não abrirem pelo
  link; os dois revisores leem; depois, D8 (importar, consenso se houver, `gerar` do `fulltext`). No D8, se algum
  texto não for obtido, a falta da tentativa por acesso aberto vai ao Vicente antes de excluir como indisponível.
  **30/11, depois:** pelo Portal CAPES o Vicente não encontrou o "Polifenóis…" (nº 3 na planilha do texto completo, DOI
  10.22533/at.ed.6021911031), já marcado no título e resumo como "doi não abre" (`REGISTRO.md`, "Passo D7").
  A planilha do estagiário (título e resumo, lote 1) e a cópia em `recebidos/` foram salvas de novo em 30/11 com
  "não" no link do "Polifenóis…"; **decidido (b)**: fica a importação de 29/11, e o relato declara a alteração
  (`REGISTRO.md`, "Decisões", 30/11). As planilhas do texto completo seguem válidas.
  **Decidido em 30/11:** os dois revisores leem os 11; os PDFs abertos vão para `03_screening/pdfs/`, nomeados pelo nº da coluna A da planilha do texto completo (1 a 11), um por
  registro. Depois do D8, o assistente mapeia nos incluídos o que existe sobre o objetivo (F5 e F5.5, com fonte e
  página) e propõe os comentários do artigo; o Vicente comenta depois (`REGISTRO.md`, "Decisões", 30/11).
- **29/11/2026: título e resumo FECHADO (passo D5).** Lote 1 (679) e lote 2 (os 64, lidos pelos dois) importados;
  consenso do lote 1 importado (20 divergências: 17 excluídas pelo pesquisador, 3 seguem); lote 2 sem divergência.
  `gerar` (`ta`): **11 seguem para o texto completo (2 com dúvida), 732 excluídos, 743 = 743**;
  `03_screening/included_ta.json`. Detalhe no `REGISTRO.md`, "Passo D5". O desvio-2 não se aplica: os 64 foram
  lidos pela descrição da planilha (links não abriram), gravado como **desvio-3**. **D6 feito** (decisão do
  Vicente, `REGISTRO.md`): nenhum par da F3 entre os 11; "Análise físico-química e sensorial de cajuínas artesanais"
  (anais 2025 e capítulo 2026) é um estudo com dois relatos, os dois seguem. **Próximo: D7, texto completo dos 11
  (prompt pronto abaixo).**
- **29/11/2026: passo D1 feito.** A decisão de 26/11 sobre a procedência está nas "Decisões" do `REGISTRO.md`;
  **emenda 3** aprovada (protocolo 1.3; registra as três decisões da F4 que o protocolo já tomava). Lote 1 (679)
  importado dos dois revisores em `03_screening/revisores/decisoes_ta.json`: **pesquisador** excluir 652, segue 27
  (4 com dúvida); **estagiário** excluir 670, segue 9 (1 com dúvida); links marcados como "não abriu": 5 e 9,
  registrados como limitação. **Depois, no mesmo dia:** os 64 de 24/11 ficam declarados como inacessíveis, sem lote
  2 (decisão do Vicente; **desvio-2** no `change_log.md`): D2 e D3 saem. **D4 feito:** planilha de consenso
  `03_screening/revisores/ta_consenso_1.xlsx`, **20 divergências** (659 concordâncias). **Consenso importado**
  (excluir 17 pelo pesquisador, segue 3 por consenso). **O `gerar` recusou:** os 64 não estão em planilha nenhuma, e
  a tool só oferece o lote com `pendentes`; não há caminho para declará-los inacessíveis. Parado sem contorno, item no
  "Visto de passagem" da FILA. **Próximo: a manutenção dá ao `gerar` o caminho do desvio-2 (os 64 contados à parte
  como inacessíveis); depois, em chat do projeto, `gerar` (`ta`) e conferir 743 = 679 + 64.** **Atualização, mesmo
  dia:** a pedido do Vicente, gerado o lote 2 com os 64 (`ta_pesquisador_lote2.xlsx`, `ta_estagiario_lote2.xlsx`).
  **Próximo: o Vicente analisa os 64 e decide: (a) vão aos dois revisores: leitura, `importar` das duas planilhas do
  lote 2, `consenso` das divergências, `gerar` (743), e o desvio-2 é revisto; (b) ficam inacessíveis: manutenção do
  `gerar`, como acima.**
- **29/11/2026: planilhas do lote 1 (título e resumo) devolvidas pelos dois revisores.** `ta_pesquisador.xlsx` e
  `ta_estagiario.xlsx` em `03_screening/revisores/` (gravadas em 29/11, sobre as geradas em 24/11, com o mesmo
  nome). A pasta passou de 28 a 29/11 em `C:\roda_aromas_ceara`, fora do ReviewBR, durante a manutenção, e voltou
  em 29/11 sem mudança nos arquivos rastreados. **Pendente de registro:** a decisão do Vicente de 26/11/2026 sobre
  a procedência (FILA, seção "Linha 23") ainda não está no `REGISTRO.md`; ela substitui, nesse ponto, a de 23/11
  ("link que não confere volta para a manutenção"): o registro não confirmado vai à planilha com a situação à vista,
  conta como limitação registrada, e os 64 de 24/11 vão aos revisores no lote 2. **Próximo: passo D1 da sequência
  abaixo ("Sequência da F4"), com o prompt pronto em "Prompts prontos".**
- **24/11/2026: F4, planilhas oficiais da leitura humana (título e resumo) geradas.** Executado pelo servidor MCP
  `reviewbr` conectado nativamente no Antigravity (decisão do Vicente de 24/11/2026): (1) `verify_record_links`
  (`estagio: "ta"`) conferiu os 743 registros de `03_screening/passed_keywords.json` — **679 conferem**, **18 não
  conferem** e **46 fora do ar** (**64 pendentes** em `03_screening/revisores/falhas_procedencia.json`, levadas ao
  "Visto de passagem" da FILA com a ordem de 23/11 de verificar antes de tratar como falha do ReviewBR); (2)
  `record_screening_decisions` (`acao: "formulario"`, `estagio: "ta"`, `revisores: ["pesquisador", "estagiario"]`,
  as 4 perguntas copiadas do protocolo e `perguntaIdiomaTipo: "c"`) gerou
  `03_screening/revisores/ta_pesquisador.xlsx` e `03_screening/revisores/ta_estagiario.xlsx` (**679 registros** em
  cada, lote 1) e `03_screening/revisores/ta_formularios.json`. Detalhe no `REGISTRO.md`. **Próximo:** (a) leitura
  independente dos dois revisores nas planilhas `.xlsx` e devolução para `acao: "importar"` (seguida de `consenso`
  se houver divergência e `gerar`); (b) em chat de manutenção, verificar as 64 entradas de `falhas_procedencia.json`
  conforme a ordem de 23/11 (o que voltar a conferir gera o lote 2 com `pendentes: true`).
- **23/11/2026: F4, camada mecânica por palavras, feita.** `complete_record_keywords` completou as palavras-chave
  de 2847 registros pela fonte (dataset sem mudança); `batch_keyword_screen` com os 21 termos do protocolo:
  **743 passam para a leitura humana (533 por termo, 210 só por não ter resumo), 4703 excluídos; 743 + 4703 = 5446**,
  conferido também fora da tool. Detalhe no `REGISTRO.md`, "Passo D, F4, camada mecânica por palavras". **Próximo: a
  manutenção da linha 13 (planilha dos revisores), em chat de manutenção (prompt abaixo); depois, a camada humana
  sobre os 743.** Decidido em seguida (`REGISTRO.md`, "Decisões", 23/11/2026): triagem dupla sem emenda, coluna de
  "dúvida" (segue para o texto completo), nenhuma IA, conferência dos links por título antes da leitura;
  no topo da planilha, nome, papel e datas de início e de fim; observação obrigatória na "dúvida". A planilha está
  toda decidida: o próximo passo é a manutenção da linha 13.
- Artigo 1: revisão de escopo (`scoping-prisma-scr`), controle estrito. **Protocolo v1.0 TRAVADO em 15/11/2026**
  (`project_state.json`: LOCKED, fase F2). Mudar o protocolo agora exige emenda registrada.
- **Emenda 2 APROVADA em 21/11/2026 (protocolo 1.1 → 1.2), feita na sessão de manutenção a pedido do Vicente.**
  Entra a **Oasisbr (IBICT) inteira** (fonte `oasisbr` do plano, `search_repository` `BR-AGG-0006`, sem filtro de
  rede, consultas `cajuína` e `cajuina`, com controle positivo): agora são 12 fontes. Motivo: o catálogo chamava a
  BDTD de "Oasisbr" e a Oasisbr inteira nunca foi buscável; a manutenção separou as duas no mesmo dia. A BDTD segue
  como `BR-AGG-0001`. Ver `change_log.md` (emenda-2) e `REGISTRO.md`. Em 21/11/2026 o DNS do `ibict.br` não
  respondia (BDTD e Oasisbr fora do ar).
- **A busca da F2 (passo C, segunda parte) só começa com a BDTD e a Oasisbr respondendo (Vicente, 21/11/2026).**
  Alcance: nenhuma fonte do plano é buscada antes disso, para as 12 rodarem juntas. Consequência: com o IBICT fora,
  a sessão confere se `bdtd.ibict.br` e `oasisbr.ibict.br` respondem e, se não, para sem buscar. Origem: "nao acho
  que disparar a pesquisa sem estes pode ser considerada uma busca de scopo".
- **22/11/2026: conferido de novo, parado sem buscar.** As páginas da BDTD e da Oasisbr respondem, mas a **busca da
  BDTD não**: a API devolve HTTP 400, "Problem connecting to Solr.", para qualquer consulta. A Oasisbr busca
  normalmente. Nada foi buscado (detalhe no `REGISTRO.md`, "Passo C, segunda parte: parada em 22/11/2026"). A
  conferência tem de testar uma **consulta na API** (`/vufind/api/v1/search?lookfor=agua&limit=0` devolvendo
  `"status":"OK"`), não só a página de entrada.
- **23/11/2026: F3 feita, com contorno anotado.**
  - O problema: o `deduplicate_dataset` soma todo `01_raw/*.json` e levaria junto a execução cortada do OpenAlex.
  - O que se fez: esse arquivo foi para `01_raw/fora_da_f3/`, com uma cópia dos 3148 da F2.
    O problema e o contorno estão no log da pesquisa, e a tool será consertada na manutenção (item no "Visto de
    passagem" da FILA).
  - O resultado: **5866 → 5446 únicos, 420 duplicatas removidas, 36 pares sinalizados e não removidos.** Não há
    par tese × artigo. Um par artigo × capítulo ficou em dúvida.
  - Detalhe no `REGISTRO.md`, "Passo D, F3".

  **Decisão do Vicente sobre a F3 gravada (23/11/2026):** os 36 pares sinalizados ficam e são resolvidos por
  nova deduplicação depois da triagem (`REGISTRO.md`, "Decisões"; `F3_pares_em_duvida.md`). **A F4 espera a
  manutenção:** nenhuma tool faz a camada por palavras como o protocolo manda (o `batch_keyword_screen` lê PDFs; o
  `batch_db_screen` lê o banco, sem curinga nem a regra do registro sem resumo). Item no "Visto de passagem" da
  FILA, 23/11/2026. A linha 13 (decisões dos revisores) teve o alcance decidido pelo Vicente em 23/11/2026: itens 1
  a 3; o item 4 sai. **Próximo: a sessão de manutenção, depois a F4 (prompts abaixo).**
- **23/11/2026: manutenção da camada por palavras feita** (FILA, seção "Pedido do Vicente de 23/11/2026"). O
  `batch_keyword_screen` roda a camada sobre os registros do projeto; antes dela, o `complete_record_keywords`
  completa as palavras-chave pela fonte (só 50 dos 5446 registros as tinham; a Oasisbr as guarda num campo que a busca
  não lia). Decidido pelo Vicente no mesmo dia: a camada segue sem diferença de acento, e as decisões dos revisores
  entram por planilha que o ReviewBR gera e importa (FILA, seção "Pedido do Vicente de 23/11/2026"). **Próximo: (1) a
  F4, camada por palavras, em chat novo; (2) depois, a manutenção da linha 13 (planilha dos revisores), em outro chat
  novo. Os dois prompts estão abaixo, nessa ordem; não rodar os dois ao mesmo tempo.**
- **23/11/2026: F2 completa.** Oasisbr (2997 + 2997) e OpenAlex (2639) refeitos com o servidor novo, tudo o que
  a fonte declarou. Próximo: linha 13 da FILA (decisões dos dois revisores) e depois o passo D (F3/F4).
- **23/11/2026, depois: busca seguida e teto consertado.** Feitas as 9 fontes abertas; com teto só a Oasisbr (1000
  de 2997) e o OpenAlex (200 de 2639). Teto consertado no ReviewBR (gate CORRECAO). **Próximo, em chat novo (ou
  depois de reconectar `reviewbr` no `/mcp`): refazer Oasisbr `cajuína`, Oasisbr `cajuina` e OpenAlex, com o
  mesmo `registroDaBusca` do `REGISTRO.md`, conferir declarado = recuperado, e fechar a F2.**
- **23/11/2026: busca começada e parada na Oasisbr.** BDTD feita (25, controle positivo passou). Oasisbr `cajuína`:
  declara 2997, a tool traz no máximo 1000 (teto não dito na resposta) → regra 5, parado, item no "Visto de
  passagem" da FILA. As outras fontes não foram buscadas. Detalhe, cobertura lida de cada fonte e tabela no
  `REGISTRO.md` ("Passo C, segunda parte: 23/11/2026"). Próximo: manutenção do teto, em chat de manutenção.
- O que vale é o `protocol.md`. O `DESENHO_artigo1.md` é o histórico de como se chegou a ele; onde os dois
  divergirem (a string, a conferência de 20%, o Rayyan), vale o protocolo.
- A parte do Vicente no passo C foi feita em 19/11/2026: Scopus 23, Web of Science 17 e FSTA 14 registros, todos com
  resumo e com controle positivo. Os RIS e as anotações (`ANOTACOES_busca_manual.md`) estão em `01_raw/manual/`,
  fora do git. A importação (`import_dataset_ris`) fica para o passo C.
- **Ordem combinada (Vicente, 19/11/2026):** as linhas 11 e 12 da `.claude/maintenance/FILA.md` vêm antes do passo C;
  a linha 13 vem antes do passo D.
  - Linha 11 (repositórios): **feita em 19/11/2026**, commit `4936c59`. BDTD, UFC e UFPI buscam e mostram o total da
    fonte. UECE, Alice e Infoteca-e ficaram marcadas como **não pesquisáveis pela ferramenta** (HTTP 403; o
    `robots.txt` proíbe a busca por robô), e a tool diz isso em vez de dar zero.
  - Linha 12 (OpenAlex e SciELO): **feita em 19/11/2026**, commits `f290ac9` e `ba21610`. O OpenAlex traz resumo e
    endereço; o SciELO é alcançado pelo OpenAlex com o prefixo de DOI 10.1590 (SciELO Brasil), por decisão do
    Vicente, e o registro da busca declara isso.
  - Linha 13 (decisões dos dois revisores): a fazer, antes do passo D.
  - Linha 14 (acesso por robô, conferência jurídica e ética): **feita em 19/11/2026**, mesmos commits; conferência em
    `.claude/maintenance/CONFERENCIA_acesso_2026-11-19.md`. O ReviewBR se identifica (User-Agent) e respeita o
    `robots.txt`. Decisão do Vicente (19/11/2026): fonte que o ReviewBR não alcança diretamente é alcançada pela
    plataforma de ciência aberta que a agrega, **sempre declarando onde se viu**; o total relatado é o da
    plataforma. **UECE, Alice, Infoteca-e e UFC agora são alcançadas pela Oasisbr; o SciELO, pelo OpenAlex com o
    prefixo 10.1590.** Se a tabela de fontes do protocolo precisar dizer isso, é emenda (`change_log.md` nesta
    pasta, `REGISTRO.md` e decisão dele na F2); esta sessão não a fez.
  - Linha 15 (falha F9): **feita em 19/11/2026**, mesmos commits. O `import_dataset_ris` só descarta o registro
    repetido da mesma fonte; o mesmo DOI de duas bases fica nas duas, e a remoção entre bases é da F3, com
    relatório. A importação grava a base declarada (`sourceName`) e usa o DOI como endereço quando falta `UR`.
- **Sessão do projeto:** só o que está travado ("nao fazer diferente do que foi travado. se travado= importar
  arquivos ok"). A próxima importa os três RIS da CAPES e para.
- **Ordem depois do reset de 19/11:** primeiro a importação dos RIS (passo C, primeira parte, curta), depois o chat de
  manutenção; nunca os dois ao mesmo tempo. Se a importação falhar, a falha vai ao "Visto de passagem" e entra nessa
  mesma manutenção (item 3 do prompt dela).
- **Importação dos RIS parada em 19/11/2026, antes de rodar (falha F9 no `REGISTRO.md`).** O `import_dataset_ris`
  com `projectPath` descarta o registro cujo DOI já está em `01_raw/database_records.json`; importar as três bases
  seria deduplicar entre elas sem relatório (o Web of Science entraria com 0 de 17; o arquivo ficaria com cerca de
  29 de 54). Nada foi importado. Consertado pela linha 15 da FILA (19/11/2026).
- **Importação dos RIS em 20/11/2026: Scopus 23 de 23 e Web of Science 17 de 17 importados** (`sourceName` com o
  nome da base; `01_raw/database_records.json` com 40; o registro da busca em `logs/search_log_prisma_s.csv`).
  **A FSTA não foi importada:** a tool descartaria um dos dois registros da FSTA com o mesmo DOI (falha F11) e
  entraria com 13 de 14. No WoS, um resumo entrou cortado (falha F10, Porto-Luz et al. 2020). As duas estão no
  "Visto de passagem" da FILA.
- **F10 e F11 consertadas em 20/11/2026** (linha 16 da FILA). Conferido com os três RIS, fora do projeto: 23 + 17 +
  14 = 54, nenhum sem resumo. Reimportar o WoS **não** recompõe o resumo cortado: o registro já gravado da mesma base
  é descartado, não substituído. **Decidido pelo Vicente (20/11/2026, `REGISTRO.md`):** apagar o
  `01_raw/database_records.json` de hoje (só os 40 importados) e importar as três de novo. Em chat novo: o servidor
  deste chat ainda era o anterior ao conserto (conferido: devolveu o resumo cortado). Prompt pronto abaixo.
- **Passo C, primeira parte, feita em 20/11/2026.** Teste sem `projectPath`: o resumo de Porto-Luz et al. 2020
  voltou inteiro. O `01_raw/database_records.json` antigo foi apagado e as três bases importadas de novo:
  **Scopus 23, Web of Science 17, FSTA 14; total 54, nenhum sem resumo**. Detalhe e conferência no `REGISTRO.md`
  ("Importação dos RIS, 20/11/2026"). Próximo: passo C, segunda parte (fontes abertas), em chat novo.
- **De volta ao protocolo (Vicente, 20/11/2026: "voltemos ao protocolo e vamos seguir com a revisão de escopo").**
  Conferida a F2 contra o `protocol.md` travado, item por item:
  - a busca de 19/11 cumpre o que o protocolo pede da busca feita à mão, menos o período de cobertura;
  - cinco fontes (SciELO, Alice, Infoteca-e, UFC e UECE) mudaram de caminho em 19/11 sem emenda.

  As duas coisas estão no **`change_log.md`**: a emenda 1 (proposta) e o desvio 1. **Pendente do Vicente:**
  - aprovar ou não a emenda 1;
  - escolher (a) ou (b) no desvio 1;
  - dizer onde ficam as anotações da busca, hoje fora do git: (a) cópia versionada na pasta do projeto, sem os RIS,
    ou (b) ficam onde estão e ele guarda uma cópia.

  Os nomes das edições do Web of Science não são pedidos, nem pelo protocolo nem pelo PRISMA-S (S1 e S2 lidos no
  texto oficial). **A segunda parte do passo C só roda depois da decisão sobre a emenda 1.**
- **PROJETO PARADO (Vicente, 20/11/2026) até a manutenção resolver por que a execução se afastou do protocolo
  travado sem o sistema parar.** Frase dele: "isso é mais importante que a pesquisa neste momento. depois de resolver
  voltamos para a pesquisa de acordo com o protocolo". A próxima sessão é de manutenção, em chat novo, depois do
  reset da janela de 5 h (prompt em "Prompts prontos"). A emenda 1 e o desvio 1 do `change_log.md` esperam essa
  sessão: o conserto pode mudar o modo de registrar e aprovar a emenda. Depois, a pesquisa volta pelo protocolo:
  primeiro a decisão sobre a emenda 1 e o desvio 1, depois a segunda parte do passo C.
- **Manutenção da linha 17 feita em 20/11/2026** (FILA): a busca, por tool ou à mão, segue só o plano de busca congelado,
  e o que muda é emenda aprovada pelo pesquisador. A pesquisa volta pela emenda 1 e pelo desvio 1 do `change_log.md`,
  agora gravados pela tool nova `record_protocol_amendment`: travado antes do conserto, o projeto não busca até o Vicente
  aprovar a emenda que traz o plano de busca. Em chat novo, para carregar o servidor novo.
- **Emenda 1 APROVADA em 20/11/2026** (protocolo 1.1): o plano de busca está congelado no `project_state.json`
  (`get_search_plan` mostra o roteiro de cada fonte). Emenda nova só se for impossível seguir sem ela (Vicente).
  **Desvio 1 decidido e gravado em 20/11/2026** (declara-se o que foi visto: todas as datas, registros de 2003 a
  2026). Na segunda parte do passo C, o período de cobertura de cada fonte aberta é **anotado** (o que a fonte mostra
  no dia), não perguntado ao Vicente. **Próximo: segunda parte do passo C**, em chat novo, pelo `get_search_plan`
  (prompt "Passo C, segunda parte" abaixo; a emenda 1 já tem decisão).
- **Servidor novo:** a linha 11 mudou o código. O passo C roda em chat novo, aberto depois do último build da
  manutenção, para carregar o servidor atualizado. Não rodar passo do projeto enquanto uma sessão de manutenção
  estiver mudando o servidor.
- Artigo 2: sessão própria; entrada em `artigo2/ABRIR_SESSAO.md`.

## Passos, na ordem

| # | passo | quem | pronto quando | para se |
|---|---|---|---|---|
| A | Conferir os problemas que tocam este projeto: F7 e F8 (fontes), F3 (resumos), Infoteca-e inativa e UFPI (F5), como se gravam as decisões de dois revisores humanos, e se a trilha aceita uma revisão com zero estudos incluídos | sessão de **manutenção**, por ordem do Vicente (a sessão de projeto não cria linha na FILA) | cada um está confirmado ou descartado, e o que foi confirmado tem conserto ou decisão do Vicente | **conferido em 19/11/2026** (FILA, "Visto de passagem", bloco de 19/11): são reais F7 na UECE, na Alice e no IFCE (a UFC voltou a funcionar), F8, F3, a Infoteca-e e a UFPI, e falta onde gravar os dois revisores; zero incluídos funciona. Os consertos esperam decisão do Vicente |
| B | Protocolo escrito, lido e aprovado pelo Vicente, e travado | — | **feito em 15/11/2026** | — |
| C | Busca (F2): o agente `librarian` roda as fontes abertas com as strings do `protocol.md` e os controles positivos; o Vicente roda Scopus, Web of Science e FSTA no Portal CAPES e salva os arquivos RIS em `01_raw/manual/`; importar com `import_dataset_ris` | 1 agente + o Vicente | `01_raw/` e o registro da busca preenchidos, com o controle de cada fonte | fonte com falha não consertada: não buscar nela, anotar |
| D | Deduplicação e triagem (F3/F4): camada mecânica por palavras, depois a leitura dos dois revisores humanos | agente `screener` + Vicente + estagiário | lista final de incluídos decidida pelo Vicente | — |
| E | Extração, leitura e manuscrito (F5 a F8); conferir a lista do PRISMA-ScR; publicar o preprint | agentes `extractor`, `reader`, `analyst` + Vicente | manuscrito aprovado pelo Vicente | a exportação barrar as contas do funil |

O passo C tem duas partes. A primeira (importar os RIS da CAPES) não depende de nada. A segunda (fontes abertas)
depende da linha 12 da FILA e do item de UECE, Alice e Infoteca-e. A parte do Vicente (Scopus, Web of Science e
FSTA) já foi feita em 19/11/2026.

### Sequência da F4 (gravada em 29/11/2026)

Pelo protocolo (F4.1.2: triagem dupla, título e resumo e depois texto completo; discordância por consenso, sem
consenso decide o pesquisador; F1.3.2.6: texto completo por acesso aberto e Portal CAPES). Uma sessão por passo,
em chat novo.

| # | passo | modelo, esforço |
|---|---|---|
| D1 | Gravar no `REGISTRO.md` a decisão de 26/11 (procedência); importar o lote 1 dos dois revisores (`record_screening_decisions`, `importar`, `ta`); trava 3, se aparecer, vai ao Vicente | Opus, medium |
| D2 | Gerar o lote 2 (os 64, `pendentes: true`) para os dois revisores | Sonnet, medium |
| — | Os dois revisores leem o lote 2 | humanos |
| D3 | Importar o lote 2 dos dois revisores | Sonnet, medium |
| D4 | Planilha de consenso (só as divergências) | Sonnet, medium |
| — | Conversa dos revisores até o consenso; sem consenso, decide o pesquisador | humanos |
| D5 | Importar o consenso e fechar o título e resumo (`gerar`); conferir que fecha em 743 | Opus, medium |
| D6 | Nova deduplicação dos pares entre os que passaram (decisão de 23/11). **Espera a resposta do Vicente ao item 6 da linha 27 da FILA** | Opus, medium |
| D7 | Texto completo: acesso aberto e Portal CAPES pelo Vicente; planilha com "conseguiu ler?" (linha 29 da FILA ainda a fazer: falha de tool se registra e a pesquisa segue) — **feito em 30/11 (planilhas geradas; acesso aberto não rodou)** | Opus, medium |
| — | Leitura do texto completo pelos dois revisores e consenso | humanos |
| D8 | Fechar o texto completo; saturação e lista final: decisão do Vicente | Opus, medium |

## Prompts prontos

### E3 — F7/F8, síntese e manuscrito (gravado em 03/12/2026), em chat novo, `/model opus`, esforço medium

> Projeto roda_aromas_ceara (artigo 1), em reviewbr/projects/roda_aromas_ceara. Sessão do projeto, não de manutenção.
> 1. Leia o RETOMAR.md, a seção "Decisões" do REGISTRO.md (30/11, F4 e F5; 03/12, F4, E1 e E2), o PASSAGEM_GEMINI.md
>    (passo E3 e "Coisas a declarar no relato"), o protocol.md ("Síntese, F7") e logs/ressalva_citacao_manuscrito.md.
>    Siga as "Regras para qualquer sessão" e carregue a skill synthesis-manuscript (F6 não se aplica: avaliação
>    crítica "não" no protocolo).
> 2. Faça só o E3: F7 (síntese descritiva, a partir de 04_extraction/charting_F5.md e evidence_synthesis.md) e F8
>    (manuscrito e lista PRISMA-ScR preenchida), em 05_synthesis/. Números do funil só pelas tools
>    (validate_prisma_flow, compute_flow_counts); nunca de cabeça. A discussão usa os comentários de
>    05_synthesis/comentarios_propostos.md só se o Vicente os escolher; sem escolha dele, deixe o lugar marcado.
>    Não escreva a contribuição do Vicente; autoria, instituição, financiamento e conflito de interesses em branco.
> 3. Citação: pela ressalva (autor, ano e página impressa; nenhum rótulo do sistema no texto, tabelas ou
>    suplementos); antes de fechar, faça a busca de rótulos que ela manda.
> 4. Literatura de fora dos incluídos: só na discussão, como contexto, e só referência conferida na fonte; o que não
>    for conferido fica marcado para o Vicente.
> 5. Trava que recusar: mostre-me o texto da recusa e pare. Não exporte nem publique o preprint nesta sessão.
> 6. Feche com REGISTRO.md, RETOMAR.md ("Estado") e commit.

### E2 — propor os comentários do artigo (gravado em 03/12/2026)

> Projeto roda_aromas_ceara (artigo 1), em reviewbr/projects/roda_aromas_ceara. Sessão do projeto, não de manutenção.
> 1. Leia o RETOMAR.md, a seção "Decisões" do REGISTRO.md (30/11, F4 e F5; 03/12, E1) e o PASSAGEM_GEMINI.md, passo
>    E2. Siga as "Regras para qualquer sessão".
> 2. Faça só o E2: a partir de 04_extraction/evidence_synthesis.md e 04_extraction/charting_F5.md, proponha os
>    comentários do artigo, só onde houver o que comentar (decisão de 30/11). Cada comentário aponta o dado em que se
>    apoia ([nº X, p. Y]); o que vem de fora dos incluídos só como contexto da discussão, nunca como resultado
>    (protocol.md, "Síntese, F7"). Não escreva a contribuição do Vicente: ele comenta depois de ler.
> 3. Saída: 05_synthesis/comentarios_propostos.md. Não comece a F7/F8 (é o E3).
> 4. Feche com REGISTRO.md, RETOMAR.md ("Estado") e commit.

**Passo E1, F5 e F5.5 sobre os 4 incluídos (03/12/2026), em chat novo do Claude, `/model opus`, esforço medium.**
O Vicente decidiu em 03/12 que o E1 roda no Claude ("pode fazer aqui"), não no Gemini.

```
Projeto roda_aromas_ceara (artigo 1), em reviewbr/projects/roda_aromas_ceara. Sessão do projeto, não de manutenção.

1. Leia o RETOMAR.md, a seção "Decisões" do REGISTRO.md (a de 30/11 sobre F4 e F5 e a de 03/12 que fecha a F4) e o
   PASSAGEM_GEMINI.md, passo E1. Siga as "Regras para qualquer sessão".
2. A F4 está fechada: 4 incluídos em 03_screening/included.json — nº 2, 4, 5 e 8 da planilha do texto completo
   (nº 2 e 4 são um estudo com dois relatos, decisão de 29/11). Os PDFs estão em 03_screening/pdfs/ como 1.pdf a
   11.pdf; só 2, 4, 5 e 8 entram. Os outros são excluídos e não podem entrar no índice.
3. Faça só o E1: F5 (extração, skill extraction-form) e F5.5 (leitura orientada ao objetivo, skill
   evidence-reading), sobre o objetivo [F0.3.4] e as questões [F1.1.1, F1.1.2] do protocol.md: rodas, léxicos,
   descritores de aroma e sabor, voláteis, métodos, estado e instituição. Cada dado com fonte e página; lacuna é
   [TBD]. A leitura e a inclusão são dos revisores; você mapeia e não opina sobre a qualidade.
4. Primeiro obstáculo conhecido: o rag_index_corpus só lê .txt/.md, e a extração de texto da F4.3
   (download_and_extract_pdfs) pede URL, não arquivo local. Confira se alguma tool do ReviewBR extrai os 4 PDFs
   locais, com página, para 04_extraction/fulltext/. Se nenhuma extrair: pare, anote no "Visto de passagem" da FILA
   e leve ao Vicente, em até 5 linhas, as saídas que o método oferece (emenda com reabrir "F4", desvio declarado),
   com a consequência de cada uma. Não extraia por script próprio.
5. Saída: 04_extraction/evidence_synthesis.md (e a tabela de características da F5). Não proponha ainda os
   comentários do artigo (é o E2).
6. Feche com REGISTRO.md, RETOMAR.md ("Estado") e commit.
```

**Passo D7, texto completo (29/11/2026), em chat novo, `/model opus`, esforço medium.** O D6 já está decidido (um
estudo com dois relatos; `REGISTRO.md`, "Decisões", 29/11).

```
Projeto roda_aromas_ceara (artigo 1), em reviewbr/projects/roda_aromas_ceara. Sessão do projeto, não de manutenção.

1. Leia o RETOMAR.md e a seção "Decisões" do REGISTRO.md. Siga as "Regras para qualquer sessão".
2. O título e resumo está fechado: 11 registros em 03_screening/included_ta.json. Faça só a F4, fase 2 (texto
   completo), até as planilhas dos revisores.
3. Recuperação pelo protocolo (F1.3.2.6): primeiro retrieve_fulltexts (acesso aberto) sobre os 11, com projectPath.
   Liste para mim, com título e DOI ou endereço, os que não vieram: eu tento pelo Portal CAPES. Sem contato com
   autores e sem Sci-Hub.
4. Gere as planilhas com record_screening_decisions, acao "formulario", estagio "fulltext", revisores
   ["pesquisador", "estagiario"], as quatro perguntas (a) a (d) copiadas do protocol.md e criterioNaoRecuperado
   copiado letra por letra da linha "Texto completo indisponível" [F1.3.2.6].
5. Tool que falhar ou devolver algo incoerente: a linha 29 da FILA (texto completo) ainda não foi feita. Registre a
   limitação no REGISTRO.md e uma linha no "Visto de passagem" da FILA, e siga se o protocolo permitir; se não,
   pare. Não contorne com script.
6. Trava (1 ou 3) que pedir emenda: mostre-me o texto e pare. Não aprove nada por mim.
7. Não importe planilha nem feche o estágio nesta sessão.
8. Feche com o REGISTRO.md e o RETOMAR.md atualizados e um commit.
```

**Passo D1 (29/11/2026), em chat novo, `/model opus`, esforço medium.**

```
Projeto roda_aromas_ceara (artigo 1), em reviewbr/projects/roda_aromas_ceara. Sessão do projeto, não de manutenção.

1. Leia o RETOMAR.md e a seção "Decisões" do REGISTRO.md. Siga as "Regras para qualquer sessão".
2. Grave no REGISTRO.md ("Decisões"), em forma precisa, a decisão do Vicente de 26/11/2026 sobre a procedência,
   tal como está na seção "Linha 23" de .claude/maintenance/FILA.md: o registro cuja procedência a conferência não
   confirma vai à planilha com a situação à vista e conta como limitação registrada, sem impedir a pesquisa; os 64
   deixados fora em 24/11 vão aos revisores no lote 2. A decisão de 23/11 sobre o link que não confere fica
   substituída nesse ponto. Origem copiada da FILA; não invente frase dele.
3. As planilhas devolvidas pelo pesquisador e pelo estagiário (lote 1, título e resumo, 679 registros) estão em
   03_screening/revisores/. Rode record_screening_decisions com acao "importar", estagio "ta", uma por revisor.
4. Se a trava 3 parar a tool (atualização do sistema), mostre ao Vicente o que ela diz e pare. Não aprove emenda
   por ele.
5. Se a importação recusar (identificação, id, dúvida sem observação), diga a linha e o motivo e pare. Não corrija
   a planilha do revisor.
6. Não gere o lote 2 nem o consenso nesta sessão.
7. Feche com o REGISTRO.md e o RETOMAR.md atualizados (estado e próximo passo: D2) e um commit.
```

**Manutenção para a F4 (23/11/2026), em chat de manutenção, depois da virada da semana.** A primeira linha é para
o seletor; apague-a antes de enviar.

> Fable 5.2 · high
>
> Rotina de manutenção. Depois, só o que trava a F4 do projeto `roda_aromas_ceara`, nesta ordem:
> (1) o item do "Visto de passagem" de 23/11/2026 sobre a camada mecânica da triagem: uma tool que leia
> `02_deduplicated/dataset.json`, passe o registro cujo título, resumo ou palavras-chave tragam ao menos um dos
> termos do protocolo (com curinga), passe todo registro sem resumo e grave o resultado e os excluídos como
> artefatos do funil;
> (2) a linha 13 da FILA, com o alcance decidido pelo Vicente em 23/11/2026 (itens 1 a 3; o item 4 sai).
> Diagnostique e mostre-me antes de consertar. Nenhum subagente nem workflow.

**F4 — triagem, camada por palavras (23/11/2026), em chat novo, depois do build da manutenção acima.** A primeira
linha é para o seletor; apague-a antes de enviar.

> Opus 5.5 · medium
>
> Projeto `reviewbr/projects/roda_aromas_ceara`. Leia `RETOMAR.md`, o `protocol.md` (travado, versão 1.2) e, no
> `REGISTRO.md`, as "Decisões" e a seção "Passo D, F3". A F3 está fechada (5446 registros em
> `02_deduplicated/dataset.json`; os 36 pares sinalizados ficam para nova deduplicação depois da triagem). Faça só a
> camada mecânica da F4, como o "Processo de Seleção" do protocolo manda. Primeiro, `complete_record_keywords` (completa
> as palavras-chave pela fonte, sem mudar o dataset; leia o relatório). Depois, `batch_keyword_screen` com `projectPath`
> e sem `pdfDir`: passe os registros cujo título, resumo ou palavras-chave trazem ao menos um dos termos do protocolo,
> copiados dele sem mudar nada, e passe todo registro sem resumo. Confira que passados + excluídos = 5446. Não faça a leitura
> humana nem triagem por IA. Se a tool não existir ou devolver algo incoerente, pare e anote no "Visto de passagem"
> da FILA. Termine com `REGISTRO.md` e `RETOMAR.md` atualizados e commit.

**Manutenção da linha 13 — planilha dos revisores (23/11/2026), em chat de manutenção, depois da F4 acima.** A
primeira linha é para o seletor; apague-a antes de enviar.

> Fable 5.2 · high
>
> Rotina de manutenção. Depois, só a linha 13 da FILA (decisões dos revisores), pela proposta (2) da seção "Pedido do
> Vicente de 23/11/2026" e pelas minhas decisões gravadas no fim dela (alcance itens 1 a 3; uma planilha `.xlsx` por
> revisor, os dois com todo o insumo; "sim / não / dúvida" com observação obrigatória na dúvida; identificação no topo;
> conferência de procedência dos links por título antes de gerar, com DOI no lugar da página da Scopus; link que não
> confere ou não abre vira falha do sistema e volta à revisão depois do conserto; planilha do texto completo com
> "conseguiu ler o texto completo?" e o registro dos não recuperados no funil). Não há pergunta aberta: não me pergunte
> de novo o que está decidido. Antes de construir, confira com a fonte oficial a minha pergunta gravada ali ("situacoes
> assim sao comuns em outras pesquisas?") e mostre-me o diagnóstico e o plano. Teste com uma cópia dos dados do
> `roda_aromas_ceara`, sem gravar na pasta do projeto. Nenhum subagente nem workflow.

**F3 — deduplicação (23/11/2026), em chat novo.** A primeira linha é para o seletor; apague-a antes de enviar.

> Opus 5.5 · medium
>
> Projeto `reviewbr/projects/roda_aromas_ceara`. Leia `RETOMAR.md`, o `protocol.md` (travado, versão 1.2 pela
> emenda 2) e, no `REGISTRO.md`, as "Decisões" e a seção "Passo C, segunda parte: 23/11/2026". A F2 está completa.
> Faça só a F3 do protocolo: deduplique com `deduplicate_dataset` todos os registros da F2, com relatório. As
> entradas são `01_raw/database_records.json` (CAPES e repositórios, 3148), `01_raw/dataset_openalex_2026-11-23_16-03-18-636Z.json`
> (OpenAlex completo, 2639) e `01_raw/dataset_scielo_2026-11-23_15-21-55-819Z.json` (SciELO, 79). O
> `dataset_openalex_2026-11-23_15-21-53-903Z.json` é a execução cortada em 200 e não entra. Relatos diferentes do
> mesmo estudo (tese e artigo dela) não são duplicatas. Antes de rodar, confira na tool como ela recebe as entradas;
> se não aceitar as três, ou devolver algo incoerente, pare e anote no "Visto de passagem" da FILA. Não faça a
> triagem. Termine com `REGISTRO.md` e `RETOMAR.md` atualizados e commit.

**Volta à pesquisa depois da linha 17 (20/11/2026): plano de busca e emenda 1, em chat novo** (o servidor novo só carrega
em chat novo). A primeira linha é para o seletor; apague-a antes de enviar.

> Opus 5.5 · medium
>
> Projeto `reviewbr/projects/roda_aromas_ceara`. Leia `RETOMAR.md`, as "Decisões" do `REGISTRO.md`, o `protocol.md`
> (travado) e o `change_log.md`. O projeto foi travado antes da linha 17 da FILA e não tem plano de busca. (1) Escreva
> `plano_busca.json` a partir do protocolo travado, item por item: as fontes da tabela "Fontes de Busca", a tool e o id
> do catálogo de cada uma, os textos exatos da tabela de sintaxe, os filtros (o protocolo não dá nenhum) e o que o
> protocolo manda registrar em cada busca (o período de cobertura em todas; nas feitas à mão, também plataforma, data,
> filtros e total; o controle positivo). A UFPI não tem id no protocolo: diga qual id do catálogo o plano usa. Nada que o
> protocolo não peça. (2) Proponha a emenda 1 com `record_protocol_amendment` (tipo emenda, com o plano). (3) Mostre-me o
> plano, com a rota de hoje de cada fonte, e pare para a minha decisão. Não busque. Depois da minha decisão, grave-a pela
> mesma tool, com as minhas palavras, e registre o desvio 1 com a opção que eu escolher.

**Manutenção — protocolo travado (pedido do Vicente de 20/11/2026), em chat novo, depois do reset da janela de 5 h.**
A primeira linha é para o seletor; apague-a antes de enviar.

> Fable 5.2 · high
>
> Modelo e esforço desta sessão: Fable 5.2, high. Rotina de manutenção. Depois, faça o pedido do Vicente de
> 20/11/2026, que vem antes da pesquisa: "isso nao deveria ter acontecido com o protocolo travado. isso é mais
> importante que a pesquisa neste momento". O pedido junta três itens do "Visto de passagem": o de 19/11 sobre a
> RV-01 (nenhuma tool cria ou confere a emenda) e os dois de 20/11 (a execução da F2 do `roda_aromas_ceara` se
> afastou do protocolo travado; o roteiro da busca feita à mão). Faça deles a linha 17 da FILA e tire os três do
> "Visto de passagem". O caso real está em `reviewbr/projects/roda_aromas_ceara/change_log.md`.
>
> Primeiro diagnostique, sem consertar:
> (1) Por que a trilha deixou a execução se afastar do protocolo travado sem parar. Diga o que cada tool, skill e
> agente da F2 lê do protocolo, e o que a manutenção pode mudar que um protocolo travado usa, como o caminho de busca
> no catálogo.
> (2) O conserto mínimo, dito como FAZER ou DECLARAR, para que a busca, à mão ou por tool, siga só o que o protocolo
> travado pede, e para que o que mudar passe por emenda aprovada pelo pesquisador.
>
> Mostre-me antes de consertar. Nenhum subagente nem workflow.

Passo A, no chat de manutenção:

> Rotina de manutenção. Depois dela, confira só estes itens do "Visto de passagem" que tocam o projeto
> `roda_aromas_ceara`: F7, F8, F3, a Infoteca-e inativa, a UFPI (F5), onde se gravam as decisões de dois
> revisores humanos, e a pergunta "a trilha do escopo aceita uma revisão com zero estudos incluídos?". Para cada
> um: reproduza, diga se é real e o que o conserto exige. Não conserte sem me mostrar.

Manutenção, depois do reset da janela de 5 h:

> Rotina de manutenção. Depois: (1) o item do "Visto de passagem" de 19/11 sobre UECE, Alice e Infoteca-e, o
> `heal_repositories` e o User-Agent de navegador, começando pela conferência jurídica e ética, com fonte, antes de
> qualquer estratégia de acesso; (2) a linha 12 da FILA (J — OpenAlex e SciELO); (3) se a importação dos RIS do
> projeto `roda_aromas_ceara` deixou falha no "Visto de passagem", ela também.

Passo C, primeira parte, em chat novo — **Scopus e WoS importados em 20/11/2026; parada antes da FSTA pelas falhas
F10 e F11; o resto roda depois do conserto e do build da manutenção** (não rode enquanto um chat de manutenção
estiver trabalhando). Prompt original, de 19/11:

> Projeto `reviewbr/projects/roda_aromas_ceara`. Leia `RETOMAR.md` e o `protocol.md` (travado). Importe com
> `import_dataset_ris` os três RIS de `01_raw/manual/` (Scopus, Web of Science, FSTA), todos os registros, sem
> excluir nem deduplicar nada, conferindo os totais com `ANOTACOES_busca_manual.md`, e pare. Não precisa de agente.
> Não busque, não mude nada do protocolo.

Passo C, primeira parte, refeita (decisão de 20/11), em chat novo aberto depois do build da linha 16 — **feito em
20/11/2026** (54 registros):

> Projeto `reviewbr/projects/roda_aromas_ceara`. Leia `RETOMAR.md` e o `protocol.md` (travado). Confira com uma
> importação de teste, sem `projectPath`, que o `import_dataset_ris` junta a linha de continuação do resumo; se não
> juntar, pare. Apague `01_raw/database_records.json` e importe os três RIS de `01_raw/manual/` com `sourceName`
> (Scopus, Web of Science, FSTA), todos os registros, sem excluir nem deduplicar; confira 23, 17 e 14 (total 54) e
> que nenhum ficou sem resumo. Atualize `RETOMAR.md` e `REGISTRO.md`, commit, e pare. Não busque.

Passo C, segunda parte, em chat novo, **depois da decisão do Vicente sobre a emenda 1 do `change_log.md`**
(reescrito em 20/11/2026 para seguir o protocolo item por item):

> Projeto `reviewbr/projects/roda_aromas_ceara`. Leia `RETOMAR.md`, o `protocol.md` (travado) e o `change_log.md`.
> Se a emenda 1 não tiver decisão, pare. Confira que os três RIS da CAPES já foram importados (se não foram, pare).
> Rode a busca da F2 nas fontes abertas da tabela "Fontes de Busca", com o caminho que o protocolo e o
> `change_log.md` dão a cada uma. Antes de buscar, faça com o protocolo a lista de conferência de cada fonte e
> preencha-a: texto exato, data, total informado e total recuperado, **período que a fonte cobre, lido na própria
> fonte no dia da busca**, controle positivo, e onde o registro foi visto. Item do protocolo que não puder ser
> cumprido: não contorne; anote como desvio no `change_log.md` e avise. Fonte que a manutenção deixou fora: não
> busque, anote. Use um agente `librarian` com modelo `opus`, e passe a ele essa lista de conferência.

Passo B, em chat novo:

> Projeto `reviewbr/projects/roda_aromas_ceara`. Leia `RETOMAR.md`, as "Decisões" do `REGISTRO.md` e o
> `DESENHO_artigo1.md`. Faça o passo B: atualize o `protocol.md` para a v0.2 e me mostre as decisões do
> travamento, uma por vez.

Artigo 2: o prompt está no fim de `artigo2/ABRIR_SESSAO.md`.

## Prazos

- Artigo 2: coleta até o fim de novembro de 2026; dados tratados até meados de dezembro; preprint até 31/01/2027.
- Artigo 1: pode sair antes. Para servir de introdução ao artigo 2, os passos B a D precisam estar feitos até
  meados de dezembro.
