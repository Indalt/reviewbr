# Roda de aromas no Ceará — registro do projeto

Aberto em 12/11/2026. Primeiro teste do ReviewBR depois da manutenção.

## Regras deste projeto

- **Começa do zero.** Por decisão do Vicente (12/11/2026), nada da pasta `reviewbr/projects/roda_de_aromas/` nem de
  pesquisas anteriores sobre o tema entra aqui. Se algo de lá for reaproveitado, isso é uma decisão nova e fica
  registrada abaixo.
- **Do começo ao fim com o ReviewBR.** Primeiro a busca exploratória (agente `scout`, sem protocolo); depois, se o
  Vicente decidir, um projeto formal (agente `designer` em diante).
- **Cada passo:** o assistente propõe as perguntas possíveis, o Vicente escolhe, a escolha e o resultado ficam
  registrados aqui com a data.
- **Ferramenta do ReviewBR quebrada:** para o passo, registra na seção "Falhas do ReviewBR" e não se contorna aqui.
- **Busca com zero resultado** só vale com uma busca de controle positivo na mesma base.

## O que o Vicente declarou como meta (12/11/2026)

- **Artigo 1, sobre a falta:** a ausência de roda sensorial ou de descritores sensoriais da cajuína cearense. Pode
  sair antes do artigo 2.
- **Artigo 2, resultados e métodos da pesquisa da bolsa** (Escola de Gastronomia Social Ivens Dias Branco).
  Pesquisa exploratória, com visitas de campo que não seguem uma metodologia particular, por falta de pesquisas
  anteriores. Ainda em coleta. Prazo: "tem de sair" até o fim de janeiro de 2027.
- Em aberto: o que "sair" quer dizer (submetido, preprint ou publicado); a pasta da coleta; a questão de ética.
  Respondido em 12/11/2026, ver as decisões.

## Passos

| # | data | etapa | pergunta escolhida | resultado (arquivo) | estado |
|---|---|---|---|---|---|
| 1 | 12/11/2026 | exploratória (agente `scout`) | O que já existe: há roda de aromas, léxico sensorial ou descrição de aroma publicados para algum produto cearense? | `exploratoria/01_o_que_existe.md` (log: `01_buscas_log.md`, 43 execuções) | feito, **parcial**: repositórios do CE só alcançados via BDTD; SciELO inutilizável; só títulos, sem resumo. Aguarda decisão do Vicente |
| 2 | 12/11/2026 | artigo 1, F0/F1, protocolo (agente `designer`) | revisão de escopo (PCC): descritores sensoriais e compostos de aroma da cajuína e das bebidas do pedúnculo de caju, em geral, com o Ceará destacado | `protocol.md` v0.1 (DRAFT); `project_state.json` (projeto 3, estrito); `protocolo_falhas_reviewbr.md` (P1 a P8) | **feito: protocolo v1.0 travado em 15/11/2026**; condição `avaliacao_critica` = "não" gravada; busca bloqueada até o conserto de F7 e F8 |
| 3 | 19/11/2026 | artigo 1, F2, busca (agente `librarian` + Vicente na CAPES) | strings do `protocol.md` | `01_raw/manual/` (RIS e `ANOTACOES_busca_manual.md`, fora do git) | **parte manual feita em 19/11/2026**: Scopus 23, Web of Science 17, FSTA 14 (2 patentes), todos com resumo e controle positivo. O resto espera a linha 12 da FILA e a decisão sobre UECE, Alice e Infoteca-e. **Importação parada em 19/11/2026, antes de rodar:** a tool deduplicaria entre as bases (falha F9). **Importação refeita em 20/11/2026, depois do conserto de F9, F10 e F11:** `01_raw/database_records.json` com 54 registros (Scopus 23, Web of Science 17, FSTA 14), nenhum sem resumo nem sem título; ver "Importação dos RIS, 20/11/2026" abaixo |

### Importação dos RIS, 20/11/2026 (passo C, primeira parte, refeita)

- **Teste antes:** `import_dataset_ris` sem `projectPath`, só com o registro de Porto-Luz et al. 2020 do Web of
  Science: o resumo voltou com as 5 partes (falha F10 consertada). Nada foi gravado no projeto nem no registro da
  busca.
- **Apagado** o `01_raw/database_records.json` de 20/11 (40 registros: Scopus 23 e WoS 17, feitos com a tool
  defeituosa), conforme a decisão do Vicente de 20/11.
- **Importado** com `projectPath` e `sourceName` ("Scopus", "Web of Science", "FSTA"), uma chamada por base:
  23 de 23, 17 de 17 e 14 de 14; total 54, sem exclusão nem deduplicação. A FSTA entrou com os dois registros do DOI
  10.1016/j.fbio.2025.107482 (F11 consertada). O registro da busca (`logs/search_log_prisma_s.csv`) tem as três
  linhas novas (06:37, 06:38 e 06:40 UTC) além das duas de 20/11 feitas com a tool defeituosa, que ficam como
  histórico; o relato da F2 usa as três novas.
- **Como o texto foi passado à tool:** a tool recebe o conteúdo do RIS, não o caminho do arquivo. Os fins de linha
  foram normalizados (o WoS usa CR sozinho) e foram passadas só as linhas das tags que o `importRis` lê (TY, TI, AU,
  PY/Y1, UR, DO, AB, T2/JO, KW, DB, ER, com as linhas de continuação delas); as demais (AD, N1, SN, PB etc.) a tool
  descarta, e os registros gravados são os mesmos. Os RIS completos continuam em `01_raw/manual/`.
- **Conferência** dos 54 registros gravados contra os três RIS originais (título, resumo e DOI, lidos por fora com
  as mesmas regras): iguais, salvo dois resumos em que o espaço não separável (U+00A0) entre número e unidade virou
  espaço comum na transcrição (Scopus, Solon-Júnior et al. 2025; FSTA, segundo registro de Fonteles et al. 2025).
  Nenhuma palavra muda. Sem DOI, como no RIS: 5 registros (1 da Scopus e 4 da FSTA, entre eles as 2 patentes).

### Passo C, segunda parte: parada em 22/11/2026, antes de buscar (BDTD sem busca)

- Conferência pedida pela decisão de 21/11 (as 12 fontes rodam juntas, só com a BDTD e a Oasisbr respondendo),
  22/11/2026, ~18:40 (horário de Brasília):
  - a página de entrada das duas responde (HTTP 200; o DNS do `ibict.br` voltou);
  - **a busca da BDTD não responde:** a API do VuFind (`bdtd.ibict.br/vufind/api/v1/search`, a rota congelada) devolve
    HTTP 400, "Problem connecting to Solr.", para qualquer consulta (testado com `*` e `agua`, quatro vezes entre
    ~18:30 e ~18:43);
  - a Oasisbr busca normalmente (API do VuFind, HTTP 200).
- **Nada foi buscado.** Nenhuma consulta com `cajuína` ou `cajuina`, nenhuma tool de busca chamada; o
  `logs/search_log_prisma_s.csv` e o `01_raw/` não mudaram. As consultas de teste acima foram feitas por fora das
  tools, só para conferir a disponibilidade, e não são busca da revisão.
- Próximo: repetir a conferência em outro dia; com a busca da BDTD respondendo, rodar as 9 fontes abertas.

### Passo C, segunda parte: 23/11/2026, parado na Oasisbr (teto de 1000 registros)

- **Conferência:** 23/11/2026, 12:06 (Brasília). As APIs da BDTD e da Oasisbr devolvem `"status":"OK"` a uma
  consulta (`agua`: 93.513 e 261.508), duas vezes cada.
- **Período de cobertura**, lido na API de cada fonte (consulta `*`, ordenada por ano), em 23/11/2026, antes das buscas:

  | fonte | acervo | datas indexadas (mais antiga → mais recente) |
  |---|---|---|
  | BDTD | 1.165.561 | 0000 → 2121 (extremos inválidos) |
  | Oasisbr | 6.635.673 | 0000 → 3016 (extremos inválidos) |
  | Alice (Oasisbr, rede EMBR) | 136.242 | 1938 → 2026 |
  | Infoteca-e (Oasisbr, rede EMBRAPA-9) | 13.922 | 1940 → 2026 |
  | UFC (Oasisbr, rede UFC-7) | 82.492 | 1905 → 2026 |
  | UECE (Oasisbr, rede UECE-0) | 62.521 | 0983 → 2025 (extremo inválido) |
  | UFPI (DSpace REST) | 4.220 itens | 2014-11-25 → 2026-11-18 (`dc.date.issued`) |
  | OpenAlex | 295.331.757 | 1827 → 2026 (o agrupamento da API mostra só os 200 anos com mais registros) |
  | SciELO (OpenAlex, DOI 10.1590) | 510.714 | 1900 → 2027 |

- **Buscas feitas** (tool com `projectPath`; linhas no `logs/search_log_prisma_s.csv`):

  | fonte | texto | declarado | recuperado | novos no arquivo | controle positivo |
  |---|---|---|---|---|---|
  | BDTD | `cajuína` | 25 | 25 | 25 | **passou**: > 0; traz riufc/78207 (nº 4) e riufc/67712 (nº 5) |
  | BDTD | `cajuina` | 25 | 25 | 0 (os mesmos 25) | **passou**: os mesmos dois |
  | Oasisbr | `cajuína` | 2997 | **1000** | 1000 | > 0; traz riufc/78207 e riufc/67712 |
  | Oasisbr | `cajuína` (repetida, `maxResults` 5000) | 2997 | **1000** | 0 | idem |

- **Parado aqui (regra 5); retomado no mesmo dia por ordem do Vicente** ("siga sem comentar ou perguntar. a busca é de escopo, nao deve ter teto!"). A Oasisbr declara 2997 e a tool traz no máximo 1000, mesmo com `maxResults` 5000; a
  resposta não diz que há teto (o log marca "truncada"). O protocolo pede recuperar tudo o que a fonte informa.
  Anotado no "Visto de passagem" da FILA (23/11/2026). Visto também: entre os 1000 há registros sem relação aparente
  com o termo (ex.: nº 51, "O Comitê Gestor do IBS"); não avaliado.
- **Não buscadas:** Oasisbr `cajuina`, Alice, Infoteca-e, UFC, UECE, UFPI, OpenAlex, SciELO.
- `01_raw/database_records.json`: 1079 registros (54 da CAPES + 25 BDTD + 1000 Oasisbr).
- **Continuação, 23/11/2026** (mesmas leituras de cobertura da tabela acima; `maxResults` 5000):

  | fonte | texto | declarado | recuperado | novos no arquivo | controle positivo |
  |---|---|---|---|---|---|
  | Oasisbr | `cajuina` | 2997 | **1000** (teto) | 0 | > 0 |
  | Alice (Oasisbr, EMBR) | `cajuína` / `cajuina` | 11 / 11 | 11 / 11 | 11 / 0 | passou (> 0) |
  | Infoteca-e (Oasisbr, EMBRAPA-9) | `cajuína` / `cajuina` | 6 / 6 | 6 / 6 | 6 / 0 | passou (> 0; traz doc/110278, "Cajuína.") |
  | UFC (Oasisbr, UFC-7) | `cajuína` / `cajuina` | 11 / 11 | 11 / 11 | 11 / 0 | passou (> 0; traz riufc/78207 e riufc/67712) |
  | UECE (Oasisbr, UECE-0) | `cajuína` / `cajuina` | 3 / 3 | 3 / 3 | 3 / 0 | passou (> 0) |
  | UFPI (DSpace REST) | `cajuína` / `cajuina` | 41 / 41 | 41 / 41 | 41 / 0 | passou (> 0) |
  | OpenAlex | `cajuína OR cajuina` | 2639 | **200** (teto) | arquivo próprio `01_raw/dataset_openalex_*.json` | passou (traz Abreu e Souza 2004) |
  | SciELO (OpenAlex, 10.1590) | `cajuína OR cajuina` | 79 | 79 | arquivo próprio | passou (> 0) |

- **Teto consertado no ReviewBR no mesmo dia** (ordem do Vicente; FILA, "Visto de passagem", 23/11; gate
  CORRECAO): a API do VuFind não pagina além de 1000 e o OpenAlex só trazia a primeira página. Conferido no código
  novo, fora do projeto: Oasisbr `cajuína` 2997 de 2997, OpenAlex 2639 de 2639.
- **Refeitas com o servidor novo, 23/11/2026** (depois de o Vicente reconectar o `reviewbr`; mesmo texto, sem filtro):

  | fonte | texto | declarado | recuperado | controle positivo | linha do log (UTC) |
  |---|---|---|---|---|---|
  | OpenAlex | `cajuína OR cajuina` | 2639 | 2639 | passou (traz Abreu e Souza 2004) | 16:03:18 |
  | Oasisbr | `cajuína` | 2997 | 2997 | passou (traz riufc/78207 e riufc/67712) | 16:05:30 |
  | Oasisbr | `cajuina` | 2997 | 2997 | passou (os mesmos) | a seguinte à de 16:07:01 |

  A execução de 16:07:01 (Oasisbr `cajuina`) parou por HTTP 503 da Oasisbr no meio da cobertura e ficou no log com
  o erro; repetida logo depois, completa. **No log ficam todas as execuções** (PRISMA-S); o relato da F2 usa as
  completas, e as cortadas (1000 e 200) e a interrompida ficam como histórico, com o motivo na coluna `Errors`.
- `01_raw/database_records.json`: 3148 registros (CAPES 54 + repositórios); OpenAlex e SciELO gravam em arquivo
  próprio (`01_raw/dataset_openalex_*.json`, `dataset_scielo_*.json`), que a F3 junta. **F2 das fontes abertas
  completa.**

### Passo D, F3 (deduplicação): 23/11/2026

Log da pesquisa. A F3 seguiu o protocolo (F1.3.2.5: deduplicação com `deduplicate_dataset`, com relatório, sobre os
registros da F2). A tool tem um problema que não impede a execução nem muda o resultado; ele está abaixo, com o que
se fez para que a execução cortada do OpenAlex não entrasse. **A tool será consertada na manutenção** (item no
"Visto de passagem" da FILA, 23/11/2026).

- **Entradas pedidas:** `01_raw/database_records.json` (3148), `01_raw/dataset_openalex_2026-11-23_16-03-18-636Z.json`
  (2639) e `01_raw/dataset_scielo_2026-11-23_15-21-55-819Z.json` (79). Não entra a execução cortada
  `dataset_openalex_2026-11-23_15-21-53-903Z.json` (200).
- **Como a tool recebe as entradas** (lido no código, `deduplicate_dataset` e `consolidateRaw`): com `projectPath`,
  soma **todo** `01_raw/*.json`, sem escolha de arquivo; entre arquivos, descarta o registro já visto da mesma fonte
  com a mesma chave (DOI, identificador, endereço ou título); depois reescreve `01_raw/database_records.json` com o
  consolidado. Sem `projectPath`, pede o conjunto inteiro como texto JSON e não grava relatório.
- **Conferido fora da tool, só leitura, simulando a consolidação:** 3148 + 200 (arquivo cortado) + 2439 (arquivo
  completo) + 79 = 5866. O total é o das três entradas (3148 + 2639 + 79), porque os 200 estão todos no arquivo
  completo; mas esses 200 entrariam pela execução cortada, com o `audit` dela (`extractionDate` 15:21:53), e não pela
  completa. Isso contraria "não entra". Visto também: o OpenAlex completo tem duas chaves repetidas dentro do arquivo
  (DOI `10.59289/0n920b43` e `10.11606/d.27.2020.tde-04032021-223440`), e a CAPES uma (FSTA, já sabida). Dentro do
  arquivo a consolidação mantém o repetido; a remoção é da F3.
- Primeiro, parado sem rodar, e o item foi para o "Visto de passagem" da FILA. Depois, retomado no mesmo dia:
  o problema não impede a execução.
- **Contorno, 23/11/2026, 13:49:** criada `01_raw/fora_da_f3/`, que a tool não lê (só lê os `.json` de `01_raw/`).
  - **Movido** para lá o arquivo da execução cortada, `dataset_openalex_2026-11-23_15-21-53-903Z.json` (200;
    sha256 `09f65e2c…8299`). Ele segue guardado como histórico da F2, e a linha dele segue no log da busca.
  - **Copiado** para lá o `01_raw/database_records.json` da F2, como
    `database_records_F2_3148_2026-11-23.json` (3148; sha256 `b8d5a0de…3182`, igual ao original). A cópia existe
    porque a tool reescreve esse arquivo com o consolidado e ele está fora do git.
- **Execução:** `deduplicate_dataset` com `projectPath`, 23/11/2026, 16:52 UTC. Resposta da tool:
  - consolidados de `01_raw`: **5866** (3148 + 2639 + 79, conferido);
  - **5866 → 5446 únicos, 420 duplicatas removidas**;
  - **36 pares sinalizados** (título ≥ 0,90 parecido, mesmo ano), **não removidos**: a decisão é do Vicente
    (RV-04);
  - gravados `02_deduplicated/dataset.json` (5446, conferido), `dedupe_report.json` e `dedupe_pairs.json` (420
    pares, cada um com o mantido, o removido, o critério e as fontes);
  - `01_raw/database_records.json` passou a ter os 5866;
  - aviso RV-04: a F4 só abre com a decisão do Vicente sobre a F3. Não gravada por esta sessão.
- **Critérios dos 420 pares:** DOI 124, título + ano 295, handle 1. Nenhum par por título + 1º autor nem por
  endereço.
- **Pares por fontes, os maiores:** Oasisbr × OpenAlex 188; OpenAlex × SciELO 68; BDTD × Oasisbr 27; Scopus ×
  OpenAlex 22; Oasisbr × Oasisbr 18; Scopus × Web of Science 17; Alice × Oasisbr 12; Scopus × FSTA 9. A lista
  completa está em `dedupe_pairs.json`.
- **Conferência "relatos diferentes do mesmo estudo não são duplicatas"**, feita fora da tool, só leitura: tipo de
  documento do mantido e do removido em cada par. Na Oasisbr e na BDTD o tipo está em `degreeType`; o `type` vem
  sempre como "thesis/dissertation".
  - **Não há par tese × artigo.**
  - Há seis pares com tipos diferentes, todos com o mesmo título, o mesmo ano e o mesmo autor:
    - dois são artigo × editorial: "NOVA ERA: reflexões…" (2023) e "Apresentação" (Battestin, 2022);
    - um é livro × artigo: "Doce de umbu." (2020, os dois no OpenAlex);
    - um é conferência × artigo, pelo mesmo DOI ("Vinho de caju", 2026);
    - um é dissertação × artigo, pelo mesmo DOI e o mesmo endereço da USP ("A muitas vozes", 2020): é o mesmo
      documento duas vezes no OpenAlex;
    - um é artigo × capítulo: "A transição escolar no ensino fundamental…" (Cruz, 2026), artigo na Oasisbr e
      capítulo no OpenAlex. **Não sei se é o mesmo relato.** Fica para o Vicente.
  - Três pares UFC × Alice são mestrado × doutorado ("Efeito da adição de suco clarificado de caju…", Freitas,
    2022): mesmo título, ano e autora. Parece a mesma dissertação depositada na Alice com outro rótulo; não decidi.
- **Visto, sem avaliar:** muitos registros da Oasisbr vêm da revista *Cadernos Cajuína*
  (`cadernoscajuina.pro.br`), o que explica parte dos resultados sem relação aparente com a bebida. Fica para a
  triagem.

### Passo D, F4, camada mecânica por palavras: 23/11/2026

Log da pesquisa. Feita como manda o "Processo de Seleção" do protocolo (F4.1.2, camada 1), sobre os 5446 registros
de `02_deduplicated/dataset.json`. Sem leitura humana e sem triagem por IA. Nenhum contorno.

- **1. `complete_record_keywords`** (23/11/2026, 20:38 UTC). Completa as palavras-chave pela fonte; o
  `dataset.json` não mudou (sha256 `4853c529…8e77`, data de gravação 13:52, a da F3). Relatório em
  `02_deduplicated/palavras_chave_relatorio.json`:
  - já tinham palavras-chave: 50 (BDTD 23, Scopus 22, FSTA 5);
  - Oasisbr e os repositórios vistos por ela (Alice, Infoteca-e, UFC): 2941 consultados, 2807 com palavras-chave,
    134 sem na fonte, nenhuma falha;
  - UFPI (DSpace): 41 consultados, 40 com, 1 sem, nenhuma falha;
  - sem consulta: 2413 do OpenAlex (não traz as palavras-chave do autor) e 1 da Scopus (o registro do RIS veio sem
    elas: "Cashew (Anacardium occidentale L.) breeding: A global perspective");
  - soma: 50 + 2941 + 41 + 2413 + 1 = 5446.
- **2. `batch_keyword_screen`** com `projectPath`, sem `pdfDir` (23/11/2026, 20:40 UTC). Termos copiados do
  protocolo, sem mudança: `aroma*`, `sabor*`, `gosto`, `flavor`, `flavour`, `taste`, `sensor*`, `descritor*`,
  `descriptor*`, `léxico`, `lexicon`, `roda`, `wheel`, `volát*`, `volatil*`, `odor*`, `olor`, `olfat*`, `olfact*`,
  `perfil`, `profile`. Regra da tool: título, resumo ou palavras-chave; sem diferença de maiúscula nem de acento
  (decisão do Vicente, 23/11/2026); `*` aceita qualquer terminação; termo sem `*` é a palavra inteira; registro sem
  resumo passa sempre.
  - **Passam para a leitura humana: 743** (533 por termo, entre eles 10 sem resumo; 210 só por não ter resumo).
  - **Excluídos: 4703** (2143 deles sem palavras-chave para ler, quase todos do OpenAlex).
  - **Conferência: 743 + 4703 = 5446.** ✅
  - Por fonte (entrada / passam / excluídos): Scopus 23/4/19; FSTA 5/2/3; BDTD 23/9/14; Oasisbr 2928/339/2589; Alice
    7/1/6; Infoteca-e 4/1/3; UFC 2/1/1; UFPI 41/7/34; OpenAlex 2413/379/2034.
  - Gravados `03_screening/passed_keywords.json`, `excluded_keywords.json` e `keywords_report.json`; registro da
    execução em `logs/lote/2026-11-23T20-40-45-716Z_batch_keyword_screen.json`.
- **Conferência fora da tool, só leitura:** a regra aplicada de novo, à parte, sobre o `dataset.json` e o
  `palavras_chave.json` deu os mesmos 743, registro por registro (0 divergências); nenhum registro está nos dois
  arquivos; a união é 5446; os 220 registros sem resumo estão todos entre os que passam.
- **Próximo:** a camada humana (dois revisores, 743 registros) espera a manutenção da linha 13 (planilha dos
  revisores). Depois da triagem, nova deduplicação dos pares sinalizados (decisão de 23/11/2026).

### Passo D, F4, planilhas da leitura humana (título e resumo): 24/11/2026

Log da pesquisa. Feitas a conferência de procedência dos links e a geração das planilhas oficiais dos dois revisores
sobre os 743 registros de `03_screening/passed_keywords.json`, pelo servidor MCP `reviewbr` conectado nativamente no
Antigravity (autorizado pelo Vicente em 24/11/2026). Nenhum contorno.

- **1. `verify_record_links`** (`estagio: "ta"`, concluída em 24/11/2026, 13:41 UTC; a 1ª chamada bateu no teto de 3 min da interface aos 720 registros e a 2ª retomou e concluiu os 23 restantes). Relatório em `03_screening/procedencia_relatorio.json`:
  - insumo: 743 registros conferidos (329 pelo DOI, 414 pela página);
  - **confere: 679** · **não confere: 18** · **fora do ar: 46** (**64 pendentes** em `03_screening/revisores/falhas_procedencia.json`; `679 + 64 = 743`);
  - gravados `03_screening/procedencia.json`, `03_screening/procedencia_relatorio.json`, `03_screening/revisores/falhas_procedencia.json` e o registro da execução em `logs/lote/2026-11-24T13-41-38-985Z_verify_record_links.json`;
  - lista das 64 entradas levada ao "Visto de passagem" de `.claude/maintenance/FILA.md` (vale a ordem do Vicente de 23/11/2026: verificar cada uma antes de tratá-la como falha do ReviewBR).
- **2. `record_screening_decisions`** (`acao: "formulario"`, `estagio: "ta"`, `revisores: ["pesquisador", "estagiario"]`, as quatro perguntas copiadas letra por letra do `protocol.md` — `(a)`, `(b)` e `(c)` nos dois estágios, `(d)` em `fulltext` — e `perguntaIdiomaTipo: "c"`, 24/11/2026, 14:00 UTC):
  - **na planilha (lote 1): 679 registros**; fora por procedência pendente: 64;
  - geradas `03_screening/revisores/ta_pesquisador.xlsx` e `03_screening/revisores/ta_estagiario.xlsx` (mesmos 679 registros, ordenados por revista/site e com os pares sinalizados na F3 juntos) e o manifesto `03_screening/revisores/ta_formularios.json`;
  - registro da execução em `logs/lote/2026-11-24T14-00-14-591Z_record_screening_decisions.json`.
- **Próximo:** leitura independente pelos dois revisores nas planilhas `.xlsx` e importação com `record_screening_decisions` (`acao: "importar"`), além da verificação na manutenção das 64 entradas de `falhas_procedencia.json` (o que passar a conferir entra em lote novo com `pendentes: true`).

### Passo D1, importação do lote 1 (título e resumo): parada em 29/11/2026

- Planilhas devolvidas conferidas em `03_screening/revisores/`: `ta_pesquisador.xlsx` (29/11, 10:42) e
  `ta_estagiario.xlsx` (29/11, 10:46).
- Gravada nas "Decisões" a decisão de 26/11/2026 sobre a procedência.
- `record_screening_decisions` (`acao: "importar"`, `arquivo: 03_screening/revisores/ta_pesquisador.xlsx`):
  **RECUSADO pela trava 1 da linha 24** (não a trava 3). Texto da tool: "falta(m) 3 decisão(ões) que o método exige
  antes desta etapa, e o protocolo travado não as tem": `quem_decide_triagem` ("revisores humanos, por planilha" ou
  "modelo de linguagem"), `revisores_por_registro` ("dois ou mais" ou "um") e `camada_por_palavras` ("sim" ou "não").
  Caminho que ela dá: emenda (`record_protocol_amendment`, tipo "emenda", respostas em `decisoes`), proposta e
  aprovada pelo pesquisador.
- O `protocol.md` travado já responde às três em texto: F4.1.2 (duplo, dois revisores humanos; camada mecânica por
  palavras) e F4.1.3 (decisões dos revisores gravadas no projeto, nenhuma outra ferramenta). A trava nasceu em
  27/11, depois da trava do protocolo (15/11).
- **Nada foi importado.** A planilha do estagiário não foi tentada. Nenhuma emenda proposta nem aprovada. Item
  anotado no "Visto de passagem" da FILA. Espera decisão do Vicente.
- Mesmo dia: o Vicente escolheu a emenda que só copia o protocolo; **emenda 3 aprovada** (protocolo 1.2 → 1.3; ver
  "Decisões").
- `record_screening_decisions` (`importar`, `ta_pesquisador.xlsx`), de novo: **RECUSADO, nada gravado.** Motivo
  dado pela tool: "linha 358 (nº 332, id https://openalex.org/W7165828829): há "dúvida" e a observação está em branco
  (obrigatória na dúvida)". É a regra decidida em 23/11. A planilha não foi corrigida pela sessão (é do revisor), e a
  do estagiário não foi tentada.
- O Vicente preencheu a observação. **Pesquisador importado** (Vicente Monteiro; leitura de 24 a 29/11/2026; 679
  registros): **excluir 652 · segue 27 (4 com dúvida)**; link marcado como "não abriu o documento certo": 5,
  registrados em `falhas_procedencia.json` como limitação. Gravado em `03_screening/revisores/decisoes_ta.json`;
  cópia em `recebidos/ta_pesquisador_lote1_2026-11-29T15-05-47-720Z.xlsx` (sha256 80958c93672f…); log
  `logs/lote/2026-11-29T15-05-47-741Z_record_screening_decisions.json`.
- **Estagiário: RECUSADO, nada gravado**, 42 problemas (a tool mostrou 40): 5 linhas com pergunta em branco e 35 com
  "dúvida" sem observação. Lista em `03_screening/revisores/pendencias_ta_estagiario_2026-11-29.md`. A recusa não
  vai ao log da execução. Planilha não corrigida pela sessão.
- O estagiário completou e o Vicente substituiu o arquivo. **Estagiário importado** (Michel Cavalcante; leitura de
  25 a 26/11/2026; 679 registros): **excluir 670 · segue 9 (1 com dúvida)**; link marcado como "não abriu o
  documento certo": 9, registrados em `falhas_procedencia.json` como limitação. Gravado em `decisoes_ta.json`; cópia
  em `recebidos/ta_estagiario_lote1_2026-11-29T17-18-05-356Z.xlsx` (sha256 df005732b263…); log
  `logs/lote/2026-11-29T17-18-05-404Z_record_screening_decisions.json`.
- **Lote 1 importado pelos dois revisores. Passo D1 feito.**
- Mesmo dia: o Vicente decidiu que os 64 não vão a lote 2 (desvio 2, em "Decisões"). `record_screening_decisions`
  (`consenso`, `ta`): **20 divergências**, 659 concordâncias, nenhum revisor faltando (20 + 659 = 679). Gerada
  `03_screening/revisores/ta_consenso_1.xlsx`; log `logs/lote/2026-11-29T17-20-48-222Z_record_screening_decisions.json`.
- Consenso preenchido pelos revisores; `importar` `ta_consenso_1.xlsx`: **RECUSADO, nada gravado**, 23 problemas.
  No topo: revisores que participaram, data do consenso e nome do pesquisador em branco (este último faz 16 linhas
  "decidido pelo pesquisador" serem recusadas). Linhas 18 (`USP-2_11d744219d94be4cc3c6253f6b948407`) e 29
  (`https://openalex.org/W4245211148`): resultado, motivo e "decidido por" em branco. Planilha não corrigida pela
  sessão.
- Preenchida pelo Vicente; **consenso importado** (participaram Michel e Vicente, 29/11/2026; sem consenso decidiu
  Vicente): **excluir (pesquisador) 17 · segue (consenso) 3**. Cópia em
  `recebidos/ta_consenso_1_2026-11-29T18-18-40-178Z.xlsx`; log
  `logs/lote/2026-11-29T18-18-40-185Z_record_screening_decisions.json`.
- `gerar` (`ta`): **RECUSADO, nada gravado**: "64 registro(s) do insumo em nenhuma planilha (gere o lote com
  'pendentes')". A tool não tem caminho para declarar os 64 como inacessíveis (desvio-2). Parado sem contorno; item no
  "Visto de passagem" da FILA.
- Pedido do Vicente no mesmo dia: "gere a planilha com os 64 que vou analisar se vai pra revisao por pares".
  `record_screening_decisions` (`formulario`, `ta`, `pendentes: true`, mesmas perguntas e revisores do lote 1):
  **lote 2 com os 64**, todos com o motivo na coluna "conferência do link". Geradas
  `03_screening/revisores/ta_pesquisador_lote2.xlsx` e `ta_estagiario_lote2.xlsx`; manifesto `ta_formularios.json`;
  log `logs/lote/2026-11-29T18-21-19-395Z_record_screening_decisions.json`. O lote 1 ficou como estava.
  **Em aberto, do Vicente:** depois de analisar, se os 64 vão à revisão pelos dois (o desvio-2 muda ou sai) ou ficam
  como inacessíveis (o `gerar` segue precisando da manutenção).
- Lote 2 preenchido pelos dois. **Pesquisador importado** (Vicente Monteiro; leitura declarada de 19 a 29/11/2026;
  64 registros): **excluir 64**; link marcado como "não abriu o documento certo": 47 (limitação). Cópia em
  `recebidos/ta_pesquisador_lote2_2026-11-29T19-19-56-386Z.xlsx` (sha256 f1093f9b2662…); log
  `logs/lote/2026-11-29T19-19-56-403Z_record_screening_decisions.json`. Observação: a data de início declarada (19/11)
  é anterior à geração da planilha (29/11).
- **Estagiário, lote 2: RECUSADO, nada gravado**: "identificação: a data de fim é anterior à de início".
- O Vicente corrigiu as datas da planilha dele e o papel do Michel (no lote 2 estava "pesquisador") e autorizou a
  reimportação: "os dois detalhes foram correçoes feitas por mim. consertei agora" (texto gravado como
  `substituicao`; as importações anteriores estão em `03_screening/revisores/substituidas/`). **Lote 2 importado
  dos dois** (leitura em 29/11/2026): pesquisador excluir 64; estagiário (Michel Cavalcante, estagiário) excluir 64;
  47 links marcados como "não abriu" por cada um. `consenso`: nenhuma divergência.

### Passo D5, título e resumo fechado: 29/11/2026

- `record_screening_decisions` (`gerar`, `ta`), log `logs/lote/2026-11-29T19-25-00-146Z_record_screening_decisions.json`:
  - insumo `03_screening/passed_keywords.json`, 743; **seguem para o texto completo: 11 (2 com dúvida)**;
    **excluídos: 732**; **743 = 743**;
  - como se decidiu: concordância 723, consenso 3, pesquisador 17;
  - motivos (perguntas com "não"): (a)(b) 692 · (a) 24 · (b) 2 · (a)(b)(c) 13 · (a)(c) 1;
  - procedência (limitação registrada): 64 não confirmados pela conferência (18 não conferem; 21 `robots.txt`
    inalcançável; 7 Sucupira e 2 EBSCO com `robots.txt` que proíbe; 5 HTTP 404; 3 HTTP 403; 3 DOI sem título;
    2 DOI sem registro; 3 páginas sem título); 60 com link que não abriu para algum revisor;
  - gravados `03_screening/included_ta.json`, `03_screening/excluded_ta.json`, `03_screening/revisores/relatorio_ta.json`.
- A tool lembra a RV-04: sob controle estrito, a fase seguinte à F4 só abre com a decisão do pesquisador
  registrada (o que avaliou e o que decidiu, nas palavras dele). Cabe no fim da F4, depois do texto completo.
- **O desvio-2 não se cumpriu:** os 64 foram lidos pelos dois revisores (lote 2). Registrado como **desvio-3** no
  `change_log.md` (ver "Decisões", 29/11/2026).

### Passo D7, texto completo, planilhas dos revisores: 30/11/2026

- **Recuperação por acesso aberto (F1.3.2.6): não feita, por falha da tool (limitação registrada).**
  - `retrieve_fulltexts` com `datasetPath` = `03_screening/included_ta.json`: recusado pela trava 2 da linha 24
    ("insumo que não saiu da etapa anterior não entra"; chame só com `projectPath`).
  - Só com `projectPath`: "Dataset não encontrado: `03_screening/audit_dataset_f4.json`", arquivo que nenhuma tool
    grava. A tool não tem caminho para ler os 11.
  - Lido no código, sem rodar: a tool regravaria o arquivo de entrada com `pdfPath`; manda o DOI ao Unpaywall com o
    prefixo `https://doi.org/` (6 dos 11 têm DOI assim); para os 4 da Embrapa (Infoteca-e e Alice, sem DOI nem
    `repositoryId`) não procura nada.
  - `included_ta.json` não mudou (sha256 `b3601cff…058b9`, antes e depois).
  - Levado ao "Visto de passagem" da FILA (linha 29, a fazer), sem contorno. Pela decisão de 26/11 (limitação
    registrada, sem impedir a pesquisa), a sessão seguiu.
  - **Para o fechamento do estágio (D8):** a F1.3.2.6 exclui como "texto completo indisponível" só depois das
    tentativas por acesso aberto e pelo Portal CAPES. Enquanto a tool não roda, a tentativa por acesso aberto não
    tem registro; o que fazer com isso no D8, se algum texto não for obtido, é decisão do Vicente.
  - Os 11 foram listados ao Vicente para a tentativa pelo Portal CAPES.
- **Planilhas:** `record_screening_decisions` (`formulario`, `fulltext`, revisores `pesquisador` e `estagiario`,
  perguntas (a) a (d) copiadas do `protocol.md`, (d) só no texto completo, `perguntaIdiomaTipo` "c",
  `criterioNaoRecuperado` = a linha "Texto completo indisponível" [F1.3.2.6] inteira), log
  `logs/lote/2026-11-30T04-22-24-926Z_record_screening_decisions.json`:
  - insumo `03_screening/included_ta.json`, 11; na planilha 11; a tool declara todos com a procedência confirmada;
  - `03_screening/revisores/fulltext_pesquisador.xlsx`, `03_screening/revisores/fulltext_estagiario.xlsx`, manifesto
    `03_screening/revisores/fulltext_formularios.json`.
- Nada importado; o estágio não foi fechado.
- **Portal CAPES, 30/11/2026, pelo Vicente:** não encontrou o item 10 da lista dada no chat (nº 3 na planilha do texto completo), "POLIFENÓIS, ATIVIDADE ANTIOXIDANTE
  E INFORMAÇÃO NUTRICIONAL DE CAJUÍNAS PRODUZIDAS NO ESTADO DO PIAUÍ-BRASIL" (`https://doi.org/10.22533/at.ed.6021911031`,
  capítulo de livro). No título e resumo (`decisoes_ta.json`), o pesquisador marcou "não" em "o link abriu o
  documento certo?" e escreveu "doi nao abre e link no openalex nao leva ao capitulo"; o estagiário marcou "sim"
  nessa coluna e escreveu na observação "link não abre".
- **Cópia arquivada do estagiário alterada depois da importação (conferido em 30/11/2026).** A planilha importada
  (`ta_estagiario.xlsx`, sha256 `df0057…c6ee98`, o hash gravado na importação de 29/11 17:18 UTC) tem "sim" na
  coluna do link da linha 108 (nº 82, o item 10 acima). A cópia em
  `recebidos/ta_estagiario_lote1_2026-11-29T17-18-05-356Z.xlsx` foi salva de novo em 30/11 às 01:39 e tem "não"
  nessa célula; o hash dela passou a `5f1dfd…bc`, que não confere com o da importação. A decisão gravada não muda (a
  coluna do link não decide). O que fazer com a cópia e com a resposta do estagiário espera o Vicente.
  - **Depois, no mesmo dia:** `ta_estagiario.xlsx` também foi salva de novo (30/11, 01:45), com "não" na célula; as
    duas planilhas ficaram iguais célula a célula (sha256 da original agora `20eecc…6416`). Nenhuma das duas confere
    mais com o hash da importação; o `decisoes_ta.json` e o `included_ta.json` seguem com o "sim" importado em 29/11.
    Vicente: "pronto". Não reimportado (regra desta sessão). Pendente: reimportar a planilha do estagiário (lote 1)
    com `substituicao`, nas palavras do Vicente, e refazer o `gerar` do título e resumo, ou deixar a importação de
    29/11 como está e declarar a alteração dos arquivos; decisão do Vicente.
  - **Vicente escolheu reimportar ("a").** Não executado nesta sessão. Consequência lida no código
    (`decisoes_revisores.ts`, importar e gerar conferem o hash do insumo): o `gerar` do `ta` com `substituicao`
    regrava `included_ta.json`; o hash muda, e as planilhas do texto completo geradas hoje deixam de importar ("o
    insumo mudou"). Teriam de ser geradas de novo antes de ir aos revisores. Levado ao Vicente antes de rodar, junto
    com o texto da autorização de substituição nas palavras dele.
  - **Vicente trocou para (b), no mesmo dia:** a importação de 29/11 fica como está; nada é reimportado. Ver
    "Decisões", 30/11/2026. Origem: "o 10 nao encontrei e
  havia sido marcado como doi nao abre". É registro da tentativa, não decisão: o "não recuperado" sai da planilha
  ("conseguiu ler o texto completo?" = "não") e a exclusão pela F1.3.2.6 fica para o D8, com a falta da tentativa
  por acesso aberto (acima) levada ao Vicente.

### Passo D8, texto completo, importação e consenso: 03/12/2026 (parado na planilha de consenso)

- As duas planilhas do texto completo chegaram a `03_screening/revisores/`: a do pesquisador salva em 01/12 (17:06),
  a do estagiário em 03/12 (14:12). Lidas nesta sessão antes de qualquer alteração.
- Às 15:09 de 03/12 as duas foram salvas de novo: data da leitura do estagiário corrigida (o Excel gravara 12/01 e
  12/02 no lugar de 01/12 e 02/12) e o acordo da conversa entre os revisores escrito nas planilhas individuais. Essas
  versões estão guardadas em `recebidos/fulltext_*_editada_2026-12-03T15-09.xlsx`.
- Por decisão do Vicente (abaixo), as respostas voltaram às originais, célula a célula, pelo assistente: pesquisador
  nº 7 (a) "não"→"sim"; estagiário nº 2 "conseguiu ler?" "sim"→"não" e (d) "sim"→vazio, nº 9 (b) e nº 10 (b)
  "não"→"sim". A data corrigida ficou.
- **Estagiário nº 7, (d):** no original estava em branco; a tool recusa pergunta em branco com o link "sim". Ficou
  "não", a resposta que ele deu depois da conversa com o Vicente ("na D ele mandou marcar nao"). Não muda a decisão:
  a (a) dele já era "não" (excluir). Declarar no relato.
- Importadas (`importar`): pesquisador — excluir 5, incluir 5, não recuperado 1 (cópia
  `recebidos/fulltext_pesquisador_lote1_2026-12-03T18-12-44-201Z.xlsx`, sha256 `85fb4f00ff47…`); estagiário —
  excluir 3, incluir 6, não recuperado 2 (cópia `recebidos/fulltext_estagiario_lote1_2026-12-03T18-12-59-639Z.xlsx`,
  sha256 `0ee855d08a97…`).
- `consenso` (rodada 1): **5 divergências, 6 concordâncias**; `03_screening/revisores/fulltext_consenso_1.xlsx`. A
  numeração da planilha de consenso é dela: 1 = nº 9, 2 = nº 7, 3 = nº 10, 4 = nº 6, 5 = nº 2 da planilha do texto
  completo. O nº 3 ("Polifenóis…") não diverge: os dois marcaram "não" em "conseguiu ler?" (não recuperado).
- **Consenso preenchido pelo Vicente (03/12, 15:32) e importado:** excluir 4 (nº 9, 7, 10, 6), incluir 1 (nº 2), todos
  por consenso; cópia `recebidos/fulltext_consenso_1_2026-12-03T18-33-36-549Z.xlsx`. As linhas 15 e 16 (nº 9 e 7)
  vieram sem "decidido por"; o assistente pôs "consenso", como o Vicente dissera ("conversei com ele e entramos em
  acordo"). A versão dele, antes disso, está em `recebidos/fulltext_consenso_1_vicente_2026-12-03T15-32.xlsx`.
- **`gerar` (`fulltext`), 03/12:** incluídos 4, excluídos 6, não recuperado 1; **11 = 11**; concordância 6, consenso 5,
  pesquisador 0. Motivos: (b) 4; (a) (b) (d) 1; (a) 1. Gravados `03_screening/included.json`,
  `excluded_fulltext.json`, `fulltext_not_retrieved.json`, `revisores/relatorio_fulltext.json`.
- **Nº 3 ("Polifenóis…") não recuperado, com o "sim" do Vicente (03/12) à limitação:** a tentativa automática por
  acesso aberto não foi feita (`retrieve_fulltexts` não roda; FILA linha 29); tentativas feitas: o Vicente pelo
  Portal CAPES, o estagiário pelo OpenAlex. Declarar no relato.
- **RV-04:** a fase F4 não tem decisão do pesquisador registrada; a F5 só abre com a contribuição dele, nas palavras
  dele (`record_researcher_decision`). **Feito em 03/12** ("Decisões", 03/12, F4 fechada); a F4 está em
  `etapas_fechadas` do `project_state.json` (`included.json`). **Próximo:** E1 (F5 e F5.5).
  Antes de excluir o nº 3 como indisponível, a falta da tentativa automática por acesso aberto (FILA, linha 29) vai
  ao Vicente; as tentativas feitas foram a dele pelo Portal CAPES e a do estagiário pelo OpenAlex.

### Passo E1 (F5 e F5.5): parado em 03/12/2026, antes de extrair

- **Insumo:** `03_screening/included.json` (4 incluídos: nº 2, 4, 5 e 8 da planilha do texto completo);
  PDFs em `03_screening/pdfs/2.pdf`, `4.pdf`, `5.pdf`, `8.pdf`. `04_extraction/fulltext/` vazio.
- **Obstáculo:** nenhuma tool do ReviewBR extrai, com a página, um PDF que já está no disco. Lido no código
  (`reviewbr-mcp/src`), sem chamar as tools: o `rag_index_corpus` só indexa `.txt`/`.md`; o
  `download_and_extract_pdfs` só aceita URL e baixa por `fetchBuffer` (sem caminho local); a extração com página
  (`extrairTextoComPaginas`, `pdf_extractor.ts`) só roda depois de um download ou no `retrieve_fulltext_byos`
  (Sci-Hub, só para DOI em `fulltext_not_retrieved.json`); `batch_llm_extract` e `translate_document` não gravam o
  texto com página.
- **Feito:** nada extraído, nenhum script próprio. Uma linha no "Visto de passagem" da FILA (03/12). Levado ao
  Vicente com as saídas e a consequência de cada uma. **Falta:** a decisão dele; depois, E1 inteiro.
- **Depois, no mesmo dia (pergunta do Vicente: "existem os links nas planilhas de seleção e voce nao pode acessar?"):**
  os 4 incluídos têm link no `included.json` (nº 5: DOI 10.5380/cep.v6i1.15110; nº 8: Infoteca-e, handle
  doc/426102; nº 2 e 4: DOI 10.51205/lestu.978-65-85729-14-7/cap.19 e 10.17648/cics-2025-213469). O
  `download_and_extract_pdfs` aceita esses links e grava o texto com página em `04_extraction/fulltext/`: é o
  caminho do próprio sistema, sem emenda nem desvio, porque a inclusão não muda. A chamada (ids `link_2`, `link_4`,
  `link_5`, `link_8`, para a tool não regravar nem apagar os PDFs dos revisores) foi **recusada pela trava 3**: o
  projeto está com outra sessão do Claude (`.posse_sessao.json`: Alquimista:31288, aberta às 18:12 UTC, processo
  vivo). Nada gravado. Cuidados para a próxima: conferir que o texto baixado é a mesma versão do PDF lido pelos
  revisores; texto marcado `[MASKED HTML EXTRACTED]` (página de entrada sem PDF) não conta como texto completo.
- **Depois ("pode encerrar", Vicente):** o processo 31288 foi encerrado; a tool retomou a posse (gravada no
  `project_state.json`, `posses_retomadas`). A chamada seguinte (nº 2 = DOI 10.17648/cics-2025-213469 e nº 4 = DOI
  10.51205/lestu…/cap.19, pela ordem do lote em `revisores/fulltext_formularios.json`) foi **recusada pela trava 2**:
  a tool conta como F4, a F4 está fechada, e o sistema pede emenda com `reabrir: "F4"`. Nada gravado; linha no
  "Visto de passagem". Levado ao Vicente.
- **Resolvido no mesmo dia** ("Decisões", 03/12, E1): tool `extract_included_pdfs` (F5). Falta recarregar o servidor
  `reviewbr` e rodar o E1.
- **Servidor recarregado, 03/12.** A trava 3 pediu a decisão de seguir na versão nova; gravada por
  `record_protocol_amendment` (`migracao: true`), contribuição "sigo na versao nova do reviewbr" (Vicente); não é
  emenda, fora do `change_log.md`; conferência em `logs/conferencia_atualizacoes_do_sistema.md`.
- **`extract_included_pdfs`, 03/12:** 2.pdf → `04_extraction/fulltext/2.txt` (14 p.), 4.pdf → `4.txt` (20 p.), 8.pdf →
  `8.txt` (35 p.), cada um com `.meta.json` (identifier, fonte, URL, sha256). **5.pdf recusado:** 0 caracteres,
  digitalizado sem texto embutido (exige OCR); nenhum `.txt` gravado. A página marcada é a do arquivo PDF, não a
  impressa. Pela skill `evidence-reading`, a etapa para aqui e leva ao Vicente o caminho do nº 5.
- **Nº 5, 03/12 ("leia as paginas e transcreve", Vicente):** **desvio-4** registrado (`record_protocol_amendment`,
  `change_log.md`): o assistente leu as imagens das 5 páginas (o `Read` não renderiza o PDF; as imagens embutidas
  foram tiradas com `pypdf` para a pasta temporária, só para ver) e transcreveu em `04_extraction/fulltext/5.txt`, com
  `[[p. N]]` e a página impressa; letras perdidas na emenda das duas metades de cada página vão entre colchetes;
  `5.meta.json` com o sha256 do PDF.
- **F5 proposta, 03/12:** `04_extraction/study_characteristics_table.csv` (cabeçalho do template; 3 estudos: S001 =
  nº 2 e 4, S002 = nº 5, S003 = nº 8) e `04_extraction/charting_F5.md` (os campos da extração do protocol.md, com as
  palavras da fonte e a página). Nenhuma roda, léxico ou composto volátil nos três; descritores de aroma, sabor e cor
  em termos gerais; só o S003 (Embrapa, Ceará) liga descritor a composto, e a compostos não voláteis.
- **F5.5 parada pela tool:** `rag_index_corpus` recusou (RV-04): a F5 só fecha com a conferência dos revisores e a
  decisão do Vicente nas palavras dele (`record_researcher_decision`, etapa F5). `evidence_synthesis.md` não foi
  escrito.
- **F5 fechada, 03/12:** conferência do Vicente gravada por `record_researcher_decision` (etapa F5), nas palavras
  dele: "s001 e s002 nao tem no texto / ok pode passar se tem erro de digitacao / ok, talvez na data nao tivesse a
  exigencia de conflito de interesse. / s003 nao é uma roda de aromas ou uma pesquisa de coleta de descritores
  sensoriais." Anotada em `charting_F5.md`. O assistente editou o CSV depois do fechamento; o `rag_index_corpus`
  recusou pelo hash, e o CSV voltou ao conteúdo do fechamento (hash 4a184fa0e3cb conferido).
- **F5.5, 03/12:** `rag_index_corpus` (116 trechos, 4 relatos, todos com origem e página; o `5.txt` precisou da marca
  de página em parágrafo próprio); `rag_query` em 5 subperguntas; `04_extraction/evidence_synthesis.md` escrito.
  Resultado: nenhuma roda, léxico ou composto volátil nos incluídos; descritores de aroma poucos e gerais; o S003
  liga sabor e cor a compostos não voláteis; Ceará só pela Embrapa, sem amostra de cajuína do Ceará.
- **Transcrição do nº 5 conferida de novo, 03/12:** o Vicente leu o `5.txt` e viu palavras "mal lidas ou escritas"
  (escolheu: erro de leitura do assistente). Conferência linha a linha contra a imagem das 5 páginas, ampliada 3 vezes.
  Corrigido: (1) os 24 colchetes nas letras da emenda das metades (ex.: "pre[s]o", "Ba[nh]o-Maria") saíram, porque a
  letra está legível em parte na imagem; o cabeçalho do `5.txt` diz isso; (2) "sobre [a] estabilidade" (ref. 3): o "a"
  não está no original e saiu; (3) "Químico, MSc." passou a "Químico,MSc.", como impresso; (4) faltava o rodapé da
  p. 4 ("11 B.CEPPA, Curitiba, 6(1)jan./jun.1988", apagado, lido em parte). Tabela 1 conferida número a número: sem
  erro. Nenhuma citação do `charting_F5.md`, do `evidence_synthesis.md` ou do CSV muda. `rag_index_corpus` refeito
  (116 trechos, sem `missingProvenance` nem `semPagina`).

### Passo E2 (comentários propostos): 03/12/2026

- Feito por: Claude Opus 5.5, sessão do projeto. Entrada: `04_extraction/evidence_synthesis.md` e
  `04_extraction/charting_F5.md`; nenhuma tool do ReviewBR chamada, nenhuma busca, nenhum agente.
- Saída: `05_synthesis/comentarios_propostos.md`, 8 comentários, cada um com o dado e a página (`[nº X, p. Y]`):
  C1 nenhuma roda, léxico ou perfil descritivo ("perfil" do S002 é físico-químico); C2 aroma só "característico";
  C3 odor de cola como único descritor de aroma específico, ligação com a cola de carpinteiro não testada pelas
  fontes (entra como pergunta); C4 vocabulário de sabor vem do guia de produção (S003), ligado a compostos não
  voláteis; C5 nenhum volátil; C6 os métodos sensoriais não informam avaliadores; C7 cajuína × suco clarificado pelo
  tratamento térmico (o comentário pedido no travamento de 15/11); C8 nenhuma cajuína do Ceará analisada.
  Lista do que não tem comentário (físico-química, inconsistências transcritas, dois relatos do S001, campos não
  informados).
- Literatura de fora: nenhuma citada nem conferida; os lugares onde cabe contexto estão marcados
  `[contexto: referência a escolher e conferir]` (protocol.md, "Síntese, F7").
- A contribuição do Vicente não foi escrita; o arquivo só aponta onde as notas de 15/11 tocam os comentários.
- Lido pelo Vicente no mesmo dia: "ok sobre 05_synthesis comentarios, nada a incluir no momento." Decisão sobre a
  citação no artigo nas "Decisões", 03/12, E2.

### Passo E3 (F7 e F8, rascunho do manuscrito): 03/12/2026

- Feito por: Claude Opus 5.5, sessão do projeto, com a skill `synthesis-manuscript` (F6 não se aplica). Nenhum
  agente, nenhuma busca, nenhuma literatura de fora citada. Nada exportado nem publicado.
- **Gates da F8, todos verdes:**
  - `compute_flow_counts` (`write: true`): identificados 5866; outros métodos 0 (`01_raw/other_records.json`
    ausente, "assumido 0 (verificar — RV-03)"); duplicatas 420; triados 5446; excluídos antes do texto completo 5435
    (4703 da camada por palavras + 732 do título e resumo); texto completo 11; não recuperado 1; avaliados 10;
    excluídos 6; incluídos 4 (= `included.json`); `valid: true`, sem edição manual. `prisma_flow.json` gravado.
  - `validate_prisma_flow` com esses números: `valid: true`.
  - `check_standard_coverage` (`projectPath`): PRISMA-ScR **13/20** (itens 12 e 16 fora pela condição
    `avaliacao_critica`; 3, 6, 10, 11, 13, 14 e 22 `[NÃO COBERTO]` parcial pela trilha), `valid: true`; PRISMA-S
    **9/16** (S2, S7, S9 a S12 e S14 `[NÃO COBERTO]` pela trilha), `valid: true`. É a cobertura da trilha do sistema,
    não do manuscrito: as listas preenchidas dizem onde cada item está no texto.
  - Origem (RV-08): os 4 relatos têm DOI ou handle e o PDF com sha256 em `04_extraction/fulltext/*.meta.json`.
- **Saídas em `05_synthesis/`:**
  - `sintese_F7.md` (trabalho, não se publica): contagens da síntese, conversão rótulo → citação, ancoragem de cada
    citação direta com a página do PDF e a impressa, o que não foi encontrado, pendências;
  - `manuscript.md` (rascunho): seções do PRISMA-ScR, Quadro 1 (características), Quadros S1 (busca por fonte) e S2
    (excluídos no texto completo e não recuperado), números do funil copiados do `prisma_flow.json`;
  - `prisma_scr_checklist_filled.md` e `prisma_s_checklist_filled.md` (onde cada item está; o que está pendente).
- **Citação (ressalva):** autor, ano e página impressa. Todas as citações diretas (43 trechos) foram conferidas por busca literal no
  texto de `04_extraction/fulltext/`, página a página (todas, não amostra); a conversão de página foi conferida nas
  marcas impressas (nº 4: p. 6 do PDF = 270; nº 5: "(p. impressa X)"; nº 8: numeração das p. 10-34 igual à do
  arquivo). Seis páginas do `charting_F5.md` eram intervalos e ficaram exatas no manuscrito (lista em
  `sintese_F7.md`, item 3); nenhum dado muda. **Busca de rótulos** (`S00`, `nº `, `study_id`, `W7`, `W1`, `W2`) no
  manuscrito e nas duas listas: nenhum.
- **Discussão:** nenhum comentário de `comentarios_propostos.md` usado; o lugar está marcado. A contribuição do
  Vicente não foi escrita; autoria, instituição, financiamento e conflito de interesses em branco. Limitações e
  desvios escritos só com o que está registrado ("Coisas a declarar no relato" do `PASSAGEM_GEMINI.md` e
  `change_log.md`).
- **Achados desta sessão, para o Vicente (não resolvidos):**
  1. o protocolo prevê "outros métodos" (conferência das listas de referências dos incluídos, PRISMA-S S5); não há
     registro de que tenha sido feita, e o funil dá 0 com o arquivo ausente;
  2. o protocolo (F1.3.2.1) manda contar e anotar, para a discussão, os produtos que usam o nome "cajuína" sem ser a
     bebida; não há contagem registrada;
  3. marcas `[[PENDENTE]]` no manuscrito: referências da introdução e do método (PRISMA-ScR, PRISMA-S, ReviewBR) a
     conferir na fonte; Figura 1 a desenhar; abstract; discussão; implicações; declaração de uso de IA; repositório
     dos dados; referências do Quadro S2 (dados do registro, a conferir).
- Nenhuma trava recusou até aqui; depois, a trava 3 recusou uma vez (ver "Decisões", 03/12, "outros métodos").
- **Depois, mesmo dia:** referências do Quadro S2 conferidas nos PDFs de `03_screening/pdfs/` (1, 6, 7, 9, 10, 11; o 6
  é digitalizado e foi lido na imagem: B.CEPPA 5(2):71-75, 1987); a do não recuperado fica com os dados do registro.
  PRISMA-ScR e PRISMA-S conferidos no PubMed (DOI 10.7326/M18-0850; 10.1186/s13643-020-01542-z) e postos nas
  referências. **Uso do nome "cajuína" por outros produtos:** as observações dos revisores não separam esse motivo
  (18 de 732 excluídos no título e resumo têm observação, nenhuma sobre isso); busca mecânica nos 5446 (título e
  resumo com "cajuína" e refrigerante, soft drink, gaseificado, carbonatado, São Geraldo ou isotônico): 20 registros,
  levados ao Vicente para decidir o que conta. Nada gravado no manuscrito antes da decisão.
- **Referências dos 6 excluídos no texto completo, a pedido do Vicente** ("a pergunta era sobre se nas referencias dos
  exclusidos tem trabalhos sobre roda de aromas ou descritores sensoriais de cajuina cearense"); fora do protocolo,
  que só pede as dos incluídos. Lidas nos PDFs de `03_screening/pdfs/` (o 6 na imagem). Nenhum título trata de roda de
  aromas nem de descritores sensoriais da cajuína, do Ceará ou de outro lugar. Mais perto do tema, sem ser cajuína:
  Garruti et al., 2003 (voláteis do suco de caju por cromatografia/olfatometria) e Kaprasob et al., 2018 (voláteis
  de suco de caju fermentado). Sobre cajuína, sem ser sensorial: Damasceno et al., 2008 (escurecimento no tratamento
  térmico; não está na busca); Waddington, 2009, IPHAN (produção artesanal e práticas socioculturais; não está na
  busca); a IN MAPA nº 1/2000, citada pelos dois documentos da Embrapa como definição do suco de caju clarificado.
  Nada levado à triagem; nada mudou no manuscrito.

### Passo E3, parte 2 (2.2, Figura 1, pendências): 03/12/2026

- Feito por: Claude Opus 5.5, sessão do projeto, skill `synthesis-manuscript`. Agentes: 3 `web-fetch` (modelo
  `sonnet`) para ler páginas oficiais. Nada exportado nem publicado; discussão e contribuição do Vicente não escritas.
  Nenhuma trava recusou.
- **IPHAN, conferido na certidão oficial** (`logs/conferencia_IPHAN_MAPA_2026-12-03.md`): bem "Produção tradicional e
  práticas socioculturais associadas à cajuína no Piauí", Livro de Registro dos Saberes, v. 1, f. 37, registro nº 10,
  15/05/2014, 75ª reunião do Conselho Consultivo. Marca tirada; referência IPHAN (2014) posta.
- **MAPA, conferido no DOU: a IN nº 1/2000 está revogada** pelo art. 28 da IN MAPA nº 49/2018 (DOU 27/09/2018, s. 1,
  p. 4-5). A norma vigente do produto é a IN SDA/MAPA nº 37/2018, anexo I, item 20, "cajuína ou suco de caju
  clarificado", "obtido do pseudofruto, parte comestível do caju [...] por meio de processo tecnológico adequado";
  cor "do incolor ao amarelado translúcido"; vedada a adição de açúcar, gás carbônico ou corante caramelo (DOU
  08/10/2018, s. 1, p. 23-24). **Microfiltração:** não aparece em nenhuma das três normas; nenhuma descreve o processo
  além de "processo tecnológico adequado" (a revogada, só em cópia não oficial, pedia "processo físico de
  clarificação"). O DOU de 10/01/2000 não foi achado na página que as fontes secundárias dão; o art. 18 do Decreto
  6.871/2009 não foi conferido (planalto.gov.br não respondeu).
- **Consequência no manuscrito (2.2):** a frase que citava a IN 1/2000 "como a norma brasileira" passou a citar a
  norma vigente (Brasil, 2018b) e a revogação (Brasil, 2018a); a posição dos autores foi escrita como tal ("Os autores
  sustentam que a norma, sozinha, não define a cajuína [...]"; "atende aos critérios das duas instituições"), pela
  decisão de 03/12. A troca de norma é correção de fato, não decisão nova; o Vicente confere (a decisão de 03/12
  nomeava a IN 1/2000). Referências em ordem alfabética.
- **Figura 1:** `compute_flow_counts` (`write: true`) rodado antes: `valid: true`, sem edição manual, os mesmos
  números (5866, 0, 420, 5446, 5435, 11, 1, 10, 6, 4). Figura gerada por `05_synthesis/figura1/gerar_figura1.py`, que
  lê o `prisma_flow.json`, conta `excluded_keywords.json` (4703) e `excluded_ta.json` (732) e a tabela de
  características (3 estudos) e para se as contas não fecham; saída `figura1_prisma_scr.svg` (e prévia `.png`).
  Motivos do texto completo remetidos ao Quadro S2 (não estão em campo estruturado). Item 14 da lista PRISMA-ScR
  passou a "atendido".
- **Busca de rótulos** (`S00`, `nº `, `study_id`, `W7`, `W1`, `W2`) no manuscrito, nas duas listas e na figura:
  nenhum rótulo do sistema; os três "nº " achados são números de instruções normativas.
- **Marcas `[[PENDENTE]]` que restam:** 13 no manuscrito e 1 em cada lista (relação no `RETOMAR.md`, "Estado").
- **Depois, mesmo chat: os 8 comentários propostos entram no manuscrito em vermelho**, a pedido do Vicente ("incluir
  os comentario no manuscrito com cor vermelha para que eu possa identificar melhor e nao ter de abrir 2 documentos
  comparando onde colocar"). Seção 4, num bloco `<div style="color:red">`, cada um com a seção de resultados a que se
  liga; citação passada para autor, ano e página impressa, com as páginas novas conferidas no texto de
  `04_extraction/fulltext/` (corrigidas três: o suco clarificado da Embrapa é p. 21, não 17; em Vieira et al. "suco
  clarificado" é p. 1 e 9 e "suco de caju clarificado" é p. 3, não 4). Não é escolha: o Vicente escolhe o que fica.
  Acréscimo desta sessão, marcado: no comentário 7, o contraste entre a cor da norma vigente ("incolor ao amarelado
  translúcido", sem corante caramelo) e a cor âmbar da caramelização. Dias (1996) aparece citado no comentário 5 e
  não está nas referências (entra só se o comentário ficar). Busca de rótulos de novo: nenhum.
- **Anotado a pedido do Vicente, sem avaliar** ("anotar em manuscrito para refletir"): a insegurança dele com
  algumas afirmações e a lembrança de que o mentor dele pode ter participado de painel de cajuína, sem saber se
  gerou artigo sobre descritores. Marca [[PENDENTE]] no início da seção 4 do manuscrito, com a frase dele.

### Âncoras e conferência protocolo × manuscrito: 04/12/2026

- Pedido do Vicente: "preciso saber se tudo o que a metodologia e o protocolo travado pede está inscrito. o artigo foi
  construido de muitos fatos que nao tenho como lembrar. precisaria de ancoragens para poder realizar os meus
  comentários e usar as sugestoes de comentarios para os determinados locais sem ficar trocando de tela".
- Feito no próprio manuscrito, em azul (sai antes da submissão): 56 âncoras (⚓: item do protocolo, decisão do
  `REGISTRO.md` com a data, emenda ou desvio, arquivo de log) e 10 avisos no lugar (⚠); quadro no topo com o que está
  no texto e os 12 pontos que faltam ou divergem; em cada seção de resultados, o comentário proposto que se liga a ela
  (→). Nenhuma frase do texto mudou (conferido: tirando o azul, o arquivo é igual ao anterior). Conferido contra o
  `protocol.md` v1.0, o `change_log.md` (emendas 1–3, desvios 1–4) e o método (`scoping-prisma-scr`: spec, manifest
  com os suplementos exigidos).
- Pontos novos levados ao Vicente, sem decidir: a lista final como decisão do pesquisador não está dita; a
  conferência da F5 foi só dele, e o protocolo diz "os revisores"; as duas decisões de 03/12 sobre IPHAN e MAPA
  (contexto × critério); revisões anteriores sem resultado dito; relevância para os interessados; campos de extração
  fora do Quadro 1; 3.9 sem remeter aos controles; suplementos do método não gerados; `change_log.md` com duas seções
  de 20/11 sem decisão (substituídas no mesmo dia); palavras-chave sem decisão. Busca de rótulos: nenhum.

### Propostas de redação no manuscrito: 04/12/2026

- Pedido do Vicente: "ok, escreva", sobre a proposta de levar a reflexão dele ao manuscrito (itens 1 a 3 redigidos
  como proposta; itens 4 e 5 como roteiro da discussão, sem redigir por ele).
- Feito em `05_synthesis/manuscript.md`, em vermelho, marcado "PROPOSTA 04/12" ao lado do texto atual, sem apagar
  nada (conferido: tirando o inserido, o arquivo é igual ao anterior):
  - objetivo em três lugares (Resumo, "Objetivo e perguntas", Conclusão): rodas de aroma e léxicos (elicitação de
    termos de aroma e sabor) em primeiro plano; descritores, voláteis e métodos como o que sustenta a resposta; todos
    os elementos do objetivo travado continuam, então é redação, sem emenda;
  - 2.2 Produto: a revisão não define a cajuína, segue o termo; IPHAN e norma como referência do que o nome designa;
    o estudo do suco microfiltrado sai porque a fonte não chama o produto de cajuína; as frases que definem ficam
    indicadas para a discussão. 2.2 Conceito: frase sobre os critérios mais largos que a pergunta, de propósito;
  - 3.8: voláteis em dois níveis (nenhum nos 3 incluídos; entre os 11 que chegaram ao texto completo, o único com
    voláteis é o do suco microfiltrado, Andrade et al., 2018, conferido no PDF: GC-MS e teste de diferença do
    controle). 3.9: parágrafo que remete aos controles do Quadro S1 e aos termos da camada (responde ao ⚠ 8);
  - Quadro S2, Andrade: motivo redigido como "a fonte não chama o seu produto de cajuína", com a nota de que o
    registro dos revisores (pergunta (a)) não muda;
  - seção 4: roteiro com o ponto A (a ausência e a rede larga; comentários 1 e 5) e o ponto B (terminologia:
    Pontes, 1996; por que IPHAN e MAPA; a diferença entre os dois; o caso do microfiltrado; comentário 7), sem texto.
- Conferido para o roteiro: Pontes (1996), página impressa no PDF: verbete CAJUÍNA na p. 116; "suco (de caju)
  clarificado", verbete sem definição, na p. 135; "suco fresco clarificado" e "suco límpido de caju" remetendo a
  CAJUÍNA na p. 136. A nota do verbete traz "Torna-se bebida alcoólica obtida pela desnatagem do suco [...]",
  marcada para ler no contexto. Na certidão do IPHAN não há cor ("âmbar" foi dito no chat de 04/12 e não está no
  texto): o roteiro diz só "até que seus açúcares sejam caramelizados".
- **Achado: erro de contagem das fontes no rascunho de 03/12.** O Resumo ("12 fontes abertas e em Scopus, Web of
  Science e FSTA"), a 2.3 ("Doze fontes abertas") e a Conclusão ("15 bases e repositórios") somam 15; o
  `plano_busca.json` e o Quadro S1 têm 12 (9 abertas e 3 por assinatura). Marcado com ⚠ azul nos três lugares e
  como ponto 13 do quadro do topo; o texto não foi corrigido, para o Vicente ver. As propostas usam 12.
- Busca de rótulos: nenhum.

### Versão .docx para o orientador: 04/12/2026

- Pedido do Vicente: "formatar esse manuscrito para mandar pro meu orientador como arquivo .doc ou docx". Escolhas
  dele (perguntadas): texto limpo, sem o azul; o vermelho vira comentário do Word na margem; PENDENTE destacado;
  contagem das fontes corrigida para 12 na cópia.
- Feito: `05_synthesis/para_orientador/manuscrito_cajuina_para_orientador_2026-12-04.docx` (17 páginas, 18
  comentários), gerado por `gerar_docx.js` a partir do `manuscript.md`, que não muda com isso; Figura 1 em
  `figura1_300.png` (do SVG). Na cópia: 9 abertas + 3 = 12 fontes (Resumo, 2.3, Conclusão); comentário proposto 7 sem
  atribuir cor ao IPHAN; rótulos dirigidos ao Vicente ("se você aprovar", "a redação é sua") reescritos; caminho de
  arquivo interno tirado de uma marca PENDENTE. Conferido abrindo no Word e exportando em PDF.
- Achado no caminho: o comentário proposto 7 dizia que o registro do IPHAN atribui a cor âmbar à caramelização; a
  certidão não fala de cor. Marcado com ⚠ azul no `manuscript.md`.

## Decisões

- **12/11/2026, passo 1, pergunta.** Opções apresentadas: (a) o que já existe; (b) que produto escolher; (c) como se
  constrói uma roda; (d) as três em sequência. Escolhida: **(a)**. Alcance: a busca mapeia o que foi publicado, não
  escolhe produto nem método. Consequência: (b) e (c) ficam como candidatas aos próximos passos.
- **12/11/2026, passo 1, fontes.** Opções: bases + repositórios brasileiros; só bases internacionais; também web
  aberta. Escolhida: **bases abertas (OpenAlex e afins) + repositórios brasileiros (UFC, UECE, Embrapa, BDTD)**.
  Alcance: material não acadêmico (web aberta) fica de fora deste passo.
- **12/11/2026, artigo 1, tipo.** Opções: (a) cajuína e bebidas do pedúnculo de caju; (b) só cajuína; (c) rodas e
  léxicos de alimentos tradicionais do Nordeste. Escolhida: **(a), revisão de escopo (PRISMA-ScR)**. Alcance: é a
  cajuína em geral, com o Ceará destacado, e o artigo comenta se houver roda sensorial da cajuína do Piauí ou de
  outro estado produtor. Consequência: o artigo 1 roda pela trilha `scoping-prisma-scr` do ReviewBR, neste projeto.
- **12/11/2026, artigo 1, registro.** O protocolo **não** será registrado no OSF. No escopo o registro é opcional;
  o protocolo declara "não registrado" e o motivo.
- **12/11/2026, artigo 1, bases.** As que o método pede.
- **12/11/2026, artigo 1, triagem, extração e síntese.** O Vicente autoriza a IA a fazê-las se o método permitir;
  onde não permitir, a IA sugere e ele escolhe. O que o método diz: a IA pode propor em todas as etapas, mas a
  inclusão, a saturação e a lista final são decisões dele (RV-04), e o número de revisores (individual ou duplo)
  é declarado no relato.
- **12/11/2026, artigo 2.** Vai para outra sessão; a entrada dela é `artigo2/ABRIR_SESSAO.md`. Preprint serve, não
  é exigência da bolsa. A coleta termina em novembro e os dados ficam tratados até meados de dezembro de 2026. Há
  aprovação do Comitê de Ética.
- **12/11/2026, artigo 1, produto.** Opções: bebidas + pedúnculo; só bebidas; só bebidas não alcoólicas.
  Escolhida: **cajuína, todas as bebidas do pedúnculo de caju (suco, néctar, polpa, fermentados, vinho) e o
  pedúnculo in natura**.
- **12/11/2026, artigo 1, limites.** Opções: amplo; só artigos e teses; de 2000 em diante. Escolhido: **amplo**.
  Sem limite de período; português, inglês e espanhol; artigos, teses, dissertações, anais e documentos técnicos.
- **12/11/2026, artigo 1, condição `avaliacao_critica`.** Resposta: **não**. Os itens 12 e 16 do PRISMA-ScR saem do
  denominador. O Vicente pediu que a falta de lugar para registrar essa avaliação na trilha vá para a manutenção:
  foi para o "Visto de passagem" da FILA.
- **12/11/2026, artigo 1, nível de controle.** **Estrito.**
- **12/11/2026, artigo 1, bases do Portal CAPES.** O Vicente tem acesso, mas a senha não entra no sistema. Ele
  roda as buscas à mão (Scopus, Web of Science e FSTA, se disponíveis) com as strings aprovadas e exporta os
  resultados; o ReviewBR importa os arquivos (`import_dataset_ris`).
- **12/11/2026, falhas do ReviewBR.** Opções: "Visto de passagem" da FILA; achado no backlog. Escolhido: **"Visto de
  passagem"**. As 8 falhas e a limitação da avaliação crítica foram registradas lá.
- **12/11/2026, F7 e F8 na busca formal.** Opções: esperar o conserto; declarar e seguir. Escolhido: **esperar o
  conserto**. O protocolo é escrito agora, e a busca da F2 só começa depois que a manutenção consertar F7 e F8.
- **12/11/2026, artigo 1, autoria.** Vicente e outros. Faltam os nomes, a instituição e o financiamento.
- **15/11/2026, publicação.** Meta dos dois artigos: preprint no ar; publicação em revista é desejável, não
  obrigatória.
- **15/11/2026, artigo 1, autoria.** O protocolo deixa os campos de autoria em branco, para preencher depois. Não se
  sabe se haverá ORCID. Consequência: os campos F0.1.6 a F0.1.9 seguem como espaço a preencher, e o assistente não
  pergunta de novo.
- **15/11/2026, artigo 1, critérios de exclusão.** Ficam de fora: (a) produtos em que o caju é ingrediente de outro
  produto (cerveja, kombucha, néctar misto); (b) coprodutos do processamento (fibra, essências, *water phase*).
- **15/11/2026, artigo 1, conceito.** Só entram as fontes que tratam **expressamente** de aroma e sabor. Frase dele:
  "apenas os artigos que expressamente falam de aromas e sabores entram. a revisao é de rodas de aroma para a
  cajuina".
- **15/11/2026, artigo 1, PENDENTE: o produto.** A frase acima e "produtos que nao sao cajuina e coprodutos nao
  entram" admitem duas leituras, e o assistente não escolheu: (i) saem só os casos de fronteira, e continuam
  dentro o suco, o néctar, a polpa, os fermentados e o pedúnculo in natura (decisão de 12/11); (ii) só a cajuína
  entra, e a decisão de 12/11 é trocada. O protocolo não foi alterado nesse ponto.
- **15/11/2026, artigo 1, PENDENTE: tipo de documento e fontes.** O Vicente pediu análise de duas ideias antes de
  decidir: deixar de fora capítulos de livro e resumos de congresso (quem fizesse uma roda publicaria artigo); e
  escolher as fontes por relevância para a pergunta. A análise foi dada no chat em 15/11; a decisão é dele.
- **15/11/2026, artigo 1, PENDENTE: segundo revisor humano.** O Vicente perguntou o que ele faria. Respondido no
  chat; a decisão é dele.
- **15/11/2026, artigo 1, o produto: RESOLVIDO.** Frase dele: "só a cajuina". Só a cajuína entra na revisão. Troca
  a decisão de 12/11 (bebidas do pedúnculo e pedúnculo in natura). Consequência: o resultado esperado é pouco ou
  nada, e ele declarou "nao encontrar é um resultado". A literatura do caju só pode aparecer na discussão, como
  contexto.
- **15/11/2026, artigo 1, fontes: RESOLVIDO.** "fontes por relevancia ganha, pode retirar a baixas". Ficam Scopus,
  Web of Science, FSTA, SciELO, BDTD, Embrapa, repositórios da UFC, UECE e UFPI, e OpenAlex. Saem PubMed, Europe
  PMC, CORE, Semantic Scholar e Crossref.
- **15/11/2026, artigo 1, revisores: RESOLVIDO em parte.** Até dois revisores humanos: o Vicente e um estagiário,
  que entra como coautor (no protocolo, "estagiário" no lugar do nome). O que cada um revisa fica para o
  travamento; ele levantou se as buscas feitas pela máquina precisam ser refeitas pelos humanos. Resposta dada:
  não; o método pede o registro da busca, não a repetição.
- **15/11/2026, artigo 1, triagem e extração.** Ideias dele: a triagem "sobre os boleanos que poderiam encontrar
  roda de aroma da cajuina"; a extração como descrição de cada fonte; cabem comentários sobre o debate científico
  do aroma e do sabor da cajuína. Viraram proposta no `DESENHO_artigo1.md`, seções 5, 6 e 8.
- **15/11/2026, artigo 1, declaração.** O artigo declara que a parte mecânica da condução foi feita com o
  ReviewBR. Com essa condição ele não vê objeção aos critérios ("sobre os criterios nao vejo objecao se for
  declarado..."); o assistente leu isso como aceite de restringir pelo conteúdo e não pelo tipo de documento, a
  confirmar no travamento.
- **15/11/2026, condução daqui em diante.** Os agentes rodam em Opus ou em modelo mais barato, depois de revistos
  os supostos problemas do ReviewBR. O Fable deixa de estar disponível; restam cerca de 10% dos tokens da semana.
  Tudo o que falta está em `RETOMAR.md` (passos A a E) e em `DESENHO_artigo1.md`.
- **15/11/2026, artigo 1, respostas ao travamento.** Compostos voláteis da cajuína entram, sem condição. Título e
  questões secundárias aprovados. A busca exploratória fica como parcial e como motivação da revisão. A conferência
  de 20% foi recusada. Os humanos não refazem as buscas, com a condição de provar que o ReviewBR usa o que um
  humano usaria.
- **15/11/2026, artigo 1, suco de caju clarificado.** "suco clarificado sem cozimento e sem o uso do termo cajuina
  saem por criterio de busca". O assistente aplicou assim: a string é só `cajuína OR cajuina`; o produto é
  definido pelo termo. Consequência: fonte que não usa a palavra "cajuína" não é encontrada; fica declarado como
  limite no protocolo.
- **15/11/2026, artigo 1, uso do nome.** Produtos que usam o nome "cajuína" sem ser a bebida (refrigerante) ficam
  fora, contados e anotados para a discussão. Resumos de congresso entram, como literatura cinzenta.
- **15/11/2026, artigo 1, revisão humana.** Haverá revisão pelos dois humanos dos registros que passarem pela
  camada de palavras. Ele pediu que seja agilizada fora do ReviewBR, "com ferramentas que a ciencia legitima e que
  as revistas mais importantes aceitam". Proposta do assistente no protocolo: Rayyan. Não decidido.
- **15/11/2026, pergunta dele fora da trava.** "o que podemos decidir quando a decisao aconteceu nos criterios de
  busca?" Respondida no chat; não entra no protocolo.
- **15/11/2026, textos para o artigo.** Ficam como estão em `notas_para_o_artigo.md`.
- **15/11/2026, protocolo v0.2.** Escrito pelo assistente a partir das decisões acima.
- **15/11/2026, PROTOCOLO TRAVADO (v1.0).** Frases dele: "como aplicou o ponto 1 tudo bem, mas vale deixar como
  comentario a ciencia das bebidas clirificadas"; "se o desenho agiliza nao precisa de ferramenta alem do
  reviewbr"; "basta descrever o criterio do que fica para os revisores humanos e seguir"; "aprovo os ponto
  menores"; "li e aprovo o registro"; "li e aprovo o protocolo". Os três ajustes pedidos entraram antes da trava:
  o comentário sobre as bebidas clarificadas; nenhuma ferramenta além do ReviewBR (o Rayyan saiu); o critério do
  que fica para os revisores humanos (todo registro que passa pela camada de palavras e todo registro sem resumo,
  com quatro perguntas). As decisões de F0 e F1 foram gravadas com `record_researcher_decision`, e a
  `submit_protocol_for_approval` aprovou (3/3). Estado: LOCKED, fase F2. Consequência: mudar o protocolo exige
  emenda registrada; a busca espera o conserto de F7 e F8.
- **15/11/2026, falhas do ReviewBR.** Ficam com a manutenção (já estão no "Visto de passagem").
- **19/11/2026, manutenção antes da busca.** Frase dele: "se precisa realizar a fila para a roda de aromas ser
  feita apropriadamente vamos executar." Os consertos confirmados na conferência do passo A viraram as linhas 11 a
  13 da FILA. As linhas 11 e 12 vêm antes do passo C; a 13, antes do passo D. A busca dele no Portal CAPES não
  espera. Consequência: o projeto para até essas linhas.
- **19/11/2026, linha 11 feita** (commit `4936c59`, sessão de manutenção). BDTD, UFC e UFPI buscam pela interface
  da própria fonte e mostram o total que ela declara. UECE, Alice e Infoteca-e ficaram marcadas como não
  pesquisáveis pela ferramenta (HTTP 403; o `robots.txt` proíbe busca por robô), e a tool diz isso em vez de dar
  zero.
- **19/11/2026, PENDENTE: UECE, Alice e Infoteca-e.** As três estão no protocolo travado como fontes buscadas pela
  ferramenta. Mudar a forma de busca ou tirar a fonte é emenda ao protocolo. Opções levadas ao Vicente: (a) busca
  manual no site, feita por ele como na CAPES; (b) fonte declarada como não alcançada, com a cobertura parcial que
  a BDTD dá. Não decidido.
- **19/11/2026, UECE, Alice e Infoteca-e: resposta.** Nem (a) nem (b) por ora. Frases dele: "se tres fontes = sobre
  linha 11 - tentar estrategias"; "ciencia aberta deve ser ciencia aberta e estrategias para a minha compreensao nao
  sao burlar etica. ver isso em juridico antes de fazer algo. mas havia tb um healer. veja isso." Consequência: a
  manutenção, depois do reset da janela de 5 h, confere primeiro o lado jurídico e ético e o `heal_repositories`, e
  só então tenta estratégias de acesso para as três fontes. O protocolo não muda até lá.
- **19/11/2026, sessão do projeto: só o que está travado.** Frase dele: "nao fazer diferente do que foi travado. se
  travado= importar arquivos ok". A próxima sessão do projeto importa os três RIS da CAPES; não muda fonte, string
  nem critério.
- **20/11/2026, passo C, reimportação dos RIS.** Opções: (a) importar só a FSTA e deixar cortado, anotado, o resumo
  de Porto-Luz et al. 2020 no Web of Science (falha F10); (b) apagar o `01_raw/database_records.json` de 20/11 (só os
  40 registros da Scopus e do WoS) e importar as três bases de novo com a tool consertada. Escolhida: **(b)**
  ("pode apagar e importar tudo novamente"). Alcance: só `01_raw/database_records.json`; os RIS em `01_raw/manual/`
  ficam. Consequência: o registro da busca (`logs/search_log_prisma_s.csv`) mantém as duas importações de 20/11
  feitas com a tool defeituosa e ganha as três novas; o relato da F2 usa as três novas.
- **20/11/2026, PENDENTE: de volta ao protocolo.** Frases dele: "nao deveria ter acontecido isso com protocolo
  travado. o problema é mais embaixo. voltemos ao protocolo e vamos seguir com a revisao de escopo." A F2 foi
  conferida contra o `protocol.md`. O que ficou fora dele está no `change_log.md`:
  - emenda 1 (proposta): o caminho de busca de SciELO, Alice, Infoteca-e, UFC e UECE, pela decisão de 19/11 da
    linha 14;
  - desvio 1: o período de cobertura das três bases da CAPES, não anotado em 19/11.

  Consequência: a segunda parte do passo C espera a decisão sobre a emenda 1. Nas três bases da CAPES, o pedido dos
  nomes das edições do Web of Science foi retirado, porque nem o protocolo nem o PRISMA-S o fazem.
- **20/11/2026, o sistema antes da pesquisa.** O projeto para até a manutenção do ReviewBR resolver por que a
  execução da F2 se afastou do protocolo travado sem que o sistema parasse. O alcance é a pesquisa inteira, a
  partir da segunda parte do passo C. A emenda 1 e o desvio 1 do `change_log.md` ficam pendentes até essa sessão.
  Consequências:
  - a próxima sessão é de manutenção, em chat novo, com o prompt do `RETOMAR.md`;
  - depois dela a pesquisa volta pelo protocolo.

  Origem: "isso nao deveria ter acontecido com o protocolo travado. isso é mais importante que a pesquisa neste
  momento. depois de resolver voltamos para a pesquisa de acordo com o protocolo".
- **20/11/2026, emenda 1 APROVADA (protocolo 1.0 → 1.1).** Entra o plano de busca (`plano_busca.json`, 11 fontes,
  tirado das tabelas "Fontes de Busca" e de sintaxe do `protocol.md`), congelado no `project_state.json` com a rota de
  hoje de cada fonte. SciELO pelo OpenAlex (DOI 10.1590); Alice, Infoteca-e, UFC e UECE pela Oasisbr, filtradas pela
  rede; UFPI = `BR-FED-0014`. Toda busca registra o período de cobertura e o controle positivo; as feitas à mão,
  também plataforma, data, filtros e total. Gravada por `record_protocol_amendment`. Alcance: toda a F2; o que o
  plano não traz, a busca recusa. Consequência: emenda nova só se for impossível seguir sem ela. Origem: "sobre
  emenda1 ok e espero que nao seja necessarias novas, apenas se impossivel continuar sem emendas".
- **20/11/2026, desvio 1: DECIDIDO.** Nas três bases da CAPES o relato declara o que foi visto: todas as datas
  marcadas (sem recorte) e registros de 2003 a 2026 (`logs/anos_dos_registros_CAPES_2026-11-20.md`), no lugar do
  período que a base cobre, que não foi lido. Gravado como desvio-1 por `record_protocol_amendment`. Alcance: Scopus,
  Web of Science e FSTA. Consequência: o que a plataforma disponibiliza é anotado, não perguntado ao Vicente. Origem:
  "em todas as buscas foi marcado todas as datas. (…) isso nao precisaria ser perguntado. apenas anotado. (…)
  declarar o que foi visto me parece o suficiente."
- **21/11/2026, emenda 2 APROVADA (protocolo 1.1 → 1.2).** Entra a Oasisbr (IBICT) inteira como fonte própria
  (`BR-AGG-0006`, sem filtro de rede); a BDTD segue como `BR-AGG-0001`. Frase dele: "separar bdtd e oasisbr e
  colocar a oasisbr inteira para nao sair uma pesquisa de escopo que nao faz um scopo. especialmente um nacional,
  mas como existe producao de cajuina em outros paises, talvez nao com esse nome, mas se em um artigo do exterior
  tiver o termo cajuina ele vai vir. faça a emenda aqui mesmo para nao baguncar a sessao da pesquisa". Alcance: a
  busca da F2 passa a ter 12 fontes; strings, critérios e controles não mudam. Consequência: a cobertura nacional
  vem da Oasisbr; a do exterior, das bases internacionais do protocolo (OpenAlex, Scopus, Web of Science, FSTA).
- **21/11/2026, a busca espera o IBICT.** O domínio `ibict.br` não responde desde algum momento entre 19/11 e
  21/11/2026 (servidores de endereço do IBICT mudos; sem aviso no gov.br). Decisão: a busca da F2 só começa com a
  BDTD e a Oasisbr no ar; nenhuma fonte é buscada antes. Frase dele: "nao acho que disparar a pesquisa sem estes
  pode ser considerada uma nusca de scopu".
- **19/11/2026, linha 13.** Ele não sabia se vinha antes das buscas. Resposta dada: não; ela grava as decisões dos
  dois revisores, que só existem na triagem (passo D). A ordem de 19/11 fica: linha 13 antes do passo D.
- **16/11/2026, só o Claude.** O Vicente perguntou se outro assistente (Gemini) poderia tocar parte do trabalho e
  decidiu que não: "decidi continuar apenas com o claude". A seção do `RETOMAR.md` com as regras para assistente
  fora do Claude Code foi retirada. Consequência: os passos A, C, D e E rodam no Claude Code, em Opus ou modelo
  mais barato, quando os tokens renovarem.
- **15/11/2026, artigo 2.** A pasta da coleta é `G:\Meu Drive\roda_de_aromas`, e o Vicente quer organizá-la. Há
  conversas gravadas, algumas já transcritas; as transcrições são feitas por uma ferramenta a que o bolsista tem
  acesso, não pelo assistente. O Comitê de Ética cobre o projeto, com numeração: **não perguntar mais sobre isso**.
  Houve um trabalho exploratório anterior ao edital, sem protocolo nem metodologia; importa pouco.
- **23/11/2026, F3: pares sinalizados resolvidos depois da triagem.**
  - **O quê:** os 36 pares que a tool sinalizou (título ≥ 0,90 parecido, mesmo ano; lista e links em
    `F3_pares_em_duvida.md`) ficam no conjunto, sem remoção. Uma nova deduplicação, depois da triagem, resolve
    os pares entre os registros que passarem.
  - **Alcance:** a F3 fecha com 5446 registros, e a triagem (F4) começa sobre eles.
  - **Por que cabe no protocolo:** a F1.3.2.5 manda remover na F3 o mesmo registro de várias fontes. O par
    sinalizado não foi dado como duplicata pela tool, e a decisão sobre ele é do pesquisador (RV-04).
  - **Consequências para o relato:**
    - o fluxograma declara quantas duplicatas saíram na F3 (420) e quantas saíram depois da triagem;
    - o par Cruz 2026 (artigo × capítulo, removido pela tool) fica como a tool decidiu: o artigo segue para a
      triagem;
    - a extração segue sendo uma por estudo.
  - **Base da decisão:** o Vicente abriu os 10 primeiros pares, e nenhum trata do tema do artigo 1.
  - **Origem:** "abri os 10 primeiros estudos e entendi que é melhor deduplicar novamente apos a triagem. nenhum
    deles se refere ao tema do artigo 1. se o protocolo permitir, seguimos e pode anotar a decisao".
  - **Gravada também** por `record_researcher_decision` (etapa F3), com as palavras dele; o `project_state.json`
    passou para a fase F3.
- **23/11/2026, F4, leitura humana: como será feita.**
  - **O quê:**
    - a triagem segue dupla, como o protocolo manda: os dois revisores leem os 743 registros que passaram pela camada
      por palavras, cada um no seu arquivo;
    - na leitura por título e resumo, cada pergunta admite "sim", "não" ou "dúvida". Um "não" exclui. Sem "não" e com
      alguma "dúvida", o registro segue para o texto completo;
    - nenhuma IA propõe nem decide;
    - antes da leitura, a ferramenta confere que o link de cada registro leva ao documento com aquele título;
    - o link da planilha é o DOI, aberto a qualquer leitor.
  - **Alcance:** as duas fases da camada humana (F4.1.2, camada 2). Detalhe da planilha na FILA da manutenção, seção
    "Pedido do Vicente de 23/11/2026", decisão sobre a planilha da linha 13.
  - **Por que cabe no protocolo:** a triagem dupla e as quatro perguntas são as do protocolo. Ele não diz o que fazer
    quando o resumo não permite responder; a "dúvida" preenche essa lacuna sem excluir ninguém. Sem emenda.
  - **Consequência:**
    - a manutenção da linha 13 constrói a planilha com essas colunas;
    - o relato declara a conferência dos links (data e contagens) e que a decisão foi só humana.
  - **Identificação do revisor (decidida no mesmo dia):** no topo de cada planilha, nome, papel (pesquisador ou
    estagiário), data de início e data de fim da leitura. Sem instituição (é dado da autoria, em branco no protocolo)
    e sem data por linha (a ferramenta grava a data e o hash do arquivo quando ele volta). A planilha sem esses campos
    não é importada.
  - **Observação na "dúvida" (decidida no mesmo dia):** obrigatória; a linha com "dúvida" e sem observação não é
    importada. Nas outras linhas a observação é livre. Motivo: na leitura do texto completo, saber o que gerou a
    dúvida.
  - **Link que não confere ou não abre (decidido no mesmo dia):** o registro vira registro de falha do sistema e vai
    para a manutenção; não é excluído nem decidido pelos revisores enquanto isso; depois do conserto, volta para a
    revisão. Motivo: sem procedência confirmada, perde a legitimidade. Origem: "quando nao confere entra como registro
    de falha da IA e isso fica pra manutencao resolver para depois voltar a ser revisado porque perde a legitimidade";
    "se o link nao abrir nada marca que nao abriu e isso tb volta pra manutencao".
  - **Sem download (decidido no mesmo dia):** os revisores leem pelo link DOI, na internet. Planilha em `.xlsx`.
    Origem: "nao precisa ter o texto completo, tanto o estagiario quanto o pesquisador tenha acesso a internet e podem
    clicar no link doi".
  - **Origem:** "ok, entao deve ter a coluna de duvida para preencher"; "tudo bem ser triagem dupla sem emenadas"; "nao
    vamos usar ia para substituir a triagem"; "ainda cabe a duvida sobre todos os artigos nao serem mockup de ia e de os
    links levarem a artigos que nao sao os que se diz"; sobre a identificação e a observação: "concordo. gravar como
    decisoes minhas."
  - **Não gravada por `record_researcher_decision`:** a tool é a aprovação que destrava a etapa no controle estrito. A
    F4 não está pronta para isso.
- **24/11/2026, execução pelo Antigravity com o MCP nativo do ReviewBR.**
  - **O quê:** conectar o servidor `reviewbr` (`reviewbr/reviewbr-mcp/dist/index.js`) como MCP nativo no Antigravity e rodar por ele as duas tools da linha 13 no projeto (`verify_record_links` e `record_screening_decisions` com `acao: "formulario"`, `estagio: "ta"`).
  - **Alcance:** altera a decisão de 16/11/2026 ("só o Claude") para permitir a condução das etapas pelo Antigravity usando o mesmo servidor MCP oficial do ReviewBR, mantendo todas as regras do `RETOMAR.md` e do protocolo travado.
  - **Consequência:** o servidor fica configurado em `~/.gemini/config/mcp_config.json` com `cwd: "c:/reviewbr"`, gravando nos mesmos artefatos do projeto, `logs/lote/` e `data/system.db`.
  - **Origem:** "conectar o mcp nativo no antigravity"; "reconectar o mcp. autorizo as duas rodas".
- **26/11/2026, F4, procedência que a conferência não confirma: limitação registrada** (gravada aqui em 29/11/2026;
  decidida na sessão de manutenção, `.claude/maintenance/FILA.md`, seção "Pedido do Vicente de 25/11/2026", segunda
  resposta de 26/11, ponto 3; construída na linha 23 da FILA, commit `6125977`).
  - **O quê:** quando o ReviewBR não consegue conferir a procedência de um registro (a fonte recusa robô, a página não
    abre, o DOI não tem registro, o título lido não confere), ele registra a limitação (o registro, o motivo e a data)
    e a pesquisa segue. O registro vai aos revisores como os outros, com a situação da conferência à vista na coluna
    "conferência do link". O "não" do revisor em "o link abriu o documento certo?" também fica registrado e não tira o
    registro da leitura. Nada disso impede fechar o estágio, e o relatório do estágio traz as contagens da limitação.
  - **Alcance:** as duas fases da camada humana da F4 (título e resumo e texto completo). Neste projeto, os **64
    registros** deixados fora das planilhas em 24/11/2026 (`03_screening/revisores/falhas_procedencia.json`: 18 "não
    confere", 46 "fora do ar") vão aos dois revisores no **lote 2** (`record_screening_decisions`, `formulario`,
    `pendentes: true`). As planilhas do lote 1 (679) seguem como estão.
  - **Substitui**, nesse ponto, a decisão de 23/11/2026 ("Link que não confere ou não abre", acima): o registro não
    confirmado não vai mais à manutenção nem espera conserto para voltar à revisão. As outras partes da decisão de
    23/11 (triagem dupla, "dúvida" com observação, identificação, sem IA, sem download) continuam.
  - **Consequência para o relato:** declara a conferência dos links (data e contagens) e, como limitação, os
    registros cuja procedência não se confirmou, por motivo, tirados do relatório do estágio. Conferir se alguma das
    64 é defeito de leitura do ReviewBR fica com a manutenção, como problema menor, e não trava a pesquisa.
  - **Na planilha** (escolha da manutenção mostrada ao Vicente em 26/11): no título e resumo, pergunta em branco ao
    lado do link que não abriu conta como dúvida, e o registro segue para o texto completo; no texto completo, sem
    "conseguiu ler?", o registro é não recuperado.
  - **Origem** (copiada da FILA): "na minha interpretacao é caso de se registrar a limitacao do sistema quando ele nao
    consegue algo e isso seria o suficiente. o que eu pedi foi para tentar consertar o reviewbr enquanto fazemos uma
    pesquisa real e isso nao deveria impedir a pesquisa"; "vamos seguir nos 3 juntos da melhor forma possivel".
- **29/11/2026, emenda 3 APROVADA (protocolo 1.2 → 1.3).**
  - **O quê:** ficam registradas, uma a uma, as três decisões da F4 que o protocolo já tomava no texto (F4.1.2 e
    F4.1.3): quem decide a triagem = "revisores humanos, por planilha"; revisores por registro = "dois ou mais";
    camada por palavras = "sim".
  - **Alcance:** a F4. Nada muda no método nem no plano de busca; a triagem por IA e pelo banco fica recusada neste
    projeto, como já decidido em 23/11 ("nao vamos usar ia para substituir a triagem").
  - **Por que houve emenda:** a condução passou a exigir, desde 27/11, essas decisões registradas antes da etapa, e o
    protocolo, travado em 15/11, as tinha só no texto. Opções levadas ao Vicente: (a) emenda que copia o protocolo;
    (b) esperar a manutenção aceitar o protocolo travado antes de 27/11. Escolhida: **(a)**.
  - **Consequência:** a importação das planilhas dos revisores pode rodar; o `change_log.md` registra a emenda 3.
  - **Origem:** "A"; "Aprovo a emenda 3. Ela não muda a essência do protocolo travado." Gravada por
    `record_protocol_amendment` com essas palavras.
- **29/11/2026, F4, os 64 de procedência não confirmada: inacessíveis, sem lote 2 (desvio 2).**
  - **O quê:** os 64 registros de `03_screening/revisores/falhas_procedencia.json` (conferência de 24/11: 18 com o
    link levando a documento de outro título, 46 com a página fora do ar) não vão à leitura dos revisores. São
    marcados e declarados como inacessíveis, contados à parte, sem decisão de inclusão nem de exclusão.
  - **Alcance:** a triagem por título e resumo; o lote 2 não é gerado (os passos D2 e D3 saem da sequência).
  - **Substitui**, nesse ponto, a decisão de 26/11 ("os 64 vão aos revisores no lote 2"); o resto dela (limitação
    registrada, sem impedir a pesquisa) continua.
  - **Consequência para o relato:** é desvio do F4.1.2 (os dois revisores leem todo registro que passa pela camada
    por palavras), gravado como **desvio-2** no `change_log.md` por `record_protocol_amendment`, com as palavras dele.
    O fluxograma mostra os 64 à parte. Os 5 + 9 links marcados como "não abriu" pelos revisores no lote 1 seguem a
    regra de 26/11 (foram lidos e decididos).
  - **Em aberto (só a ferramenta):** como o `gerar` trata os 64 sem decisão de revisor; se recusar, vai ao "Visto de
    passagem", sem contorno.
  - **Origem:** "os 64 serão marcados e declarados como inacessiveis. vamos seguir para o consenso".
- **29/11/2026, F4, os 64 lidos pela descrição (desvio-3; o desvio-2 não se aplica).**
  - **O quê:** os 64 de procedência não confirmada foram lidos pelos dois revisores no lote 2, pela triagem de
    título e resumo, julgando pela descrição da planilha, porque os links não abriram o documento. Os dois
    excluíram os 64.
  - **Alcance:** substitui a decisão do desvio-2 (64 inacessíveis, sem decisão); os 64 entram no funil como
    excluídos na triagem por título e resumo.
  - **Consequência para o relato:** limitação registrada: procedência não confirmada e decisão baseada só na
    descrição do registro, com as contagens por motivo do `relatorio_ta.json`. Gravado como **desvio-3** por
    `record_protocol_amendment`, com as palavras dele.
  - **Origem:** "gere a planilha com os 64 que vou analisar se vai pra revisao por pares"; "os links nao abriram
    julgamos pela descricao na planilha".
- **29/11/2026, D6, nova deduplicação depois do título e resumo: dois relatos do mesmo estudo.**
  - **O quê:** dos 11 que seguem para o texto completo, "Análise físico-química e sensorial de cajuínas artesanais"
    aparece duas vezes: nos anais de congresso de 2025 (`https://doi.org/10.17648/cics-2025-213469`) e em capítulo de
    livro de 2026 (`https://doi.org/10.51205/lestu.978-65-85729-14-7/cap.19`). São o mesmo texto; pela F1.3.2.5, relatos
    diferentes do mesmo estudo não são duplicatas: ficam ligados a um estudo, e a extração é feita uma vez.
  - **Alcance:** os dois seguem para o texto completo; se o estudo entrar, conta como **um estudo com dois relatos**
    na extração e no relato. Nenhum dos 36 pares da F3 (`F3_pares_em_duvida.md`) está entre os 11, e não há outro par
    entre eles: o D6 fecha assim, sem rodar a deduplicação (cujo conserto, item 6 da linha 27 da FILA, segue pendente
    sem travar a pesquisa).
  - **Consequência para o fluxograma:** os 11 registros seguem como 11; o número de estudos sai depois do texto completo.
  - **Não gravada por `record_researcher_decision`:** como em 23/11, essa tool é a aprovação que destrava a etapa no
    controle estrito, e a F4 só fecha depois do texto completo.
  - **Origem:** "desculpa, errei. são os mesmo textos um em capitulo de livro e outro em congresso".
- **30/11/2026, F4, planilha do estagiário alterada depois da importação: fica a importação, declara-se a alteração.**
  - **O quê:** a importação de 29/11 da planilha do estagiário (título e resumo, lote 1; hash `df0057…c6ee98`) fica
    como está, com "sim" na coluna "o link abriu o documento certo?" do item "Polifenóis…" (DOI
    10.22533/at.ed.6021911031; observação dele: "link não abre"). Nada é reimportado e o `gerar` do `ta` não é
    refeito.
  - **Alcance:** só essa célula; o `decisoes_ta.json`, o `included_ta.json` e as planilhas do texto completo geradas
    em 30/11 seguem válidos.
  - **Consequência para o relato:** declara que, depois da importação, a planilha do estagiário e a cópia arquivada
    em `recebidos/` foram salvas de novo em 30/11 (01:39 e 01:45) com "não" nessa célula, e que o funil usa o que foi
    importado. A decisão do registro não muda: a coluna do link não decide.
  - **Origem:** "(b) Deixar a importação como está e declarar no relato que os arquivos foram alterados depois dela."
    (antes escolhera "a"; trocou depois de saber que a reimportação invalidaria as planilhas do texto completo).
- **30/11/2026, F4 e F5: os revisores leem o texto completo; depois, o assistente mapeia os incluídos contra o
  objetivo e ajuda a comentar.**
  - **O quê:** (1) a leitura do texto completo dos 11 segue pelos dois revisores, como o protocolo manda, nas
    planilhas de 30/11; (2) depois do fechamento (D8), o assistente identifica, nas fontes incluídas, o que existe
    sobre o objetivo [F0.3.4] e as questões [F1.1.1, F1.1.2] (rodas, léxicos, descritores de aroma e sabor, voláteis,
    métodos, estado e instituição), com a origem de cada dado (fonte e página); (3) o assistente propõe os
    comentários do artigo a partir desse mapeamento; o Vicente comenta depois de ler e pode acrescentar o que já foi
    dito sobre o tema e algo mais.
  - **Alcance:** F5 (extração, "charting") e F5.5 (leitura orientada ao objetivo); comentário só onde houver o que
    comentar ("nao faremos comentarios se nao tiver o que comentar"). Cabe na decisão de 12/11 (a IA propõe; inclusão,
    saturação e lista final são do Vicente).
  - **Consequência:** o assistente precisa dos textos lidos. Como o `retrieve_fulltexts` não roda (ver "Passo D7"),
    os PDFs que os revisores abrirem vão para `03_screening/pdfs/` (pasta que o `rag_index_corpus` lê), um por
    registro.
  - **Origem:** "nao, nos vamos ler. porem precisamos que voce identifique o que existe no que triamos sobre esse
    objetivo depois da nossa leitura. nao faremos comentarios se nao tiver o que comentar. posso depois de ler falar
    algo sobre como o que ja foi falado e algo mais para o artigo, mas precisamos de voce para ajudar a comentar".

- **03/12/2026, F4 (texto completo): as planilhas individuais voltam às respostas originais; o acordo vai pela
  planilha de consenso.**
  - **O quê:** as células alteradas depois da conversa entre os revisores (5 respostas, listadas no "Passo D8")
    voltaram ao que cada revisor marcou na leitura independente antes da importação; a data corrigida da leitura do
    estagiário fica; o acordo entre eles é lançado na planilha de consenso.
  - **Alcance:** só as planilhas do texto completo, lote 1. As versões editadas ficam guardadas em `recebidos/`.
  - **Consequência:** a concordância entre revisores registrada é a da leitura independente (6 de 11); o relato
    declara a exceção do nº 7 (d) do estagiário (no "Passo D8").
  - **Origem:** "retornar as respostas originais das planilhas e criar a de divergencia".

- **03/12/2026, F4 fechada: triagem por texto completo aceita.**
  - **O quê:** os 4 incluídos (nº 2, 4, 5 e 8 da planilha do texto completo) são o conjunto que segue para a F5; o
    nº 3 ("Polifenóis, atividade antioxidante e informação nutricional de cajuínas produzidas no estado do
    Piauí-Brasil") fica fora como não recuperado.
  - **Alcance:** fecha a F4 (título e resumo e texto completo); gravado também por `record_researcher_decision`
    (etapa F4).
  - **Consequência:** a F5 (extração) e a F5.5 (leitura orientada ao objetivo) trabalham sobre os 4; o relato
    declara o nº 3 como não recuperado, com a limitação do "Passo D8".
  - **Origem:** "A listagem final foi construída por dois pesquisadores envolvidos com a pesquisa. Ela ancora a
    possibilidade do reviewbr fazer triagem automatizada apoiada por decisões humanas. Decidimos deixar de fora o
    número 3 (colocar o nome do artigo) por não ter recuperado e pelo próprio sistema não conseguir acessar ou
    extrair diretamente. Consideramos um funil exigente e eficiente. Conferi o resultado do Michel e aceitos os
    incluídos (essa parte voce encaixa melhor no texto acima)." Gravada na tool com o nome do artigo no lugar do
    parêntese e a última frase no começo, como ele pediu.

- **03/12/2026, E1: converter o PDF dos incluídos em texto não reabre a F4; o conserto do ReviewBR é feito nesta
  sessão, sem sessão de manutenção.**
  - **O quê:** obter o texto completo é da F4 (feito: PDFs em `03_screening/pdfs/`, nº 3 não recuperado);
    convertê-lo em texto com página é apoio à leitura da F5 e da F5.5. Não há emenda nem reabertura da F4. O
    ReviewBR ganhou a tool `extract_included_pdfs` (F5), que só converte PDF de registro do `included.json`.
  - **Alcance:** só esta mudança do sistema, feita na sessão do projeto, por exceção à regra 5 ("não edite o código
    do ReviewBR a partir deste projeto"); gate `validate_system_change` (CORRECAO) aprovado; registro na FILA.
  - **Consequência:** o E1 segue sem emenda no relato. A tool só aparece depois de recarregar o servidor `reviewbr`;
    a trava 3 (versão do sistema) deve pedir, então, o registro da decisão de seguir na versão nova
    (`record_protocol_amendment`, `migracao: true`, com as palavras do Vicente), que não vai ao `change_log.md`.
  - **Origem:** "pq a f4 fechou se nao poderia?"; "depois de consertar nem precisa reabrir?"; "mas a extracao nao
    deve ser da f4?"; "ok ,entao resolver so isso sem levar para manutencao".

- **03/12/2026, E2: os comentários propostos ficam sem acréscimo; o artigo não cita pela nomenclatura do sistema.**
  - **O quê:** (1) nada a incluir em `05_synthesis/comentarios_propostos.md` por ora; (2) o texto publicado cita as
    fontes por autor, ano e página impressa, nunca pelos rótulos que o ReviewBR ou outro sistema dá (`S001`,
    `[nº X, p. Y]`, `study_id`, página do arquivo PDF), nem mesmo com apêndice ou tabela que os resolva.
  - **Alcance:** o manuscrito e os suplementos publicados (E3, F7/F8). Os arquivos de trabalho (`charting_F5.md`,
    `evidence_synthesis.md`, `comentarios_propostos.md`) seguem com os rótulos, que servem à conferência.
  - **Consequência:** no E3, cada citação passa do rótulo à referência da fonte, com a página impressa (nº 4: p. do
    PDF + 264; nº 5: + 7; nº 2 e 8: igual). Como a trilha do sistema não tem essa regra (a `evidence-reading` cita
    `[study_id, p.X]` e a `synthesis-manuscript` não converte), o item foi ao "Visto de passagem" da FILA, como ele
    indicou.
  - **Origem:** "ok sobre 05_synthesis comentarios, nada a incluir no momento. eu só acho que nao se publica artigo
    fazendo referencias a nomenclaturas que o reviewbr ou qualquer sistema da a um determinado artigo. mesmo que essa
    referencia pudesse ser localizada em um apendice ou corpo de texto de outra parte do artigo com trechos do texto
    ou texto completo. isso iria para manutencao se fosse o caso".
  - **Depois, mesmo dia: a ressalva entra como log do sistema.** O Vicente pediu conferir tudo e gravar a ressalva
    para citar corretamente antes da manutenção; travas que impeçam se decidem com ele. Feito:
    `logs/ressalva_citacao_manuscrito.md` (o que o sistema faz, o que PRISMA-ScR 15 e 17 e a ABNT NBR 10520:2023
    pedem, a regra para o E3 e a conversão de página). Nenhuma trava exige o rótulo; a ABNT foi vista em guias de
    bibliotecas, não na norma. Origem: "entao se deve conferir tudo. nos vamos publicar esse artigo [...] a ressalva
    deve entrar como informacao e log do sistema para poder seguir citando corretamente ainda nao se tenha feito
    manutencao. caso travas nos impecam, vamos entender como seguir".

- **03/12/2026, E3: o uso do nome "cajuína" por outros produtos é contado e anotado, como o protocolo manda.**
  - **O quê:** contar e anotar os registros excluídos por serem produto com o nome "cajuína" que não é a bebida
    (refrigerante e semelhantes), como manda o protocolo (F1.3.2.1).
  - **Alcance:** só os registros lidos pelos revisores (743, título e resumo; 11, texto completo), a partir do que
    eles marcaram e escreveram; os 4703 da camada por palavras não foram lidos por ninguém e ficam fora da contagem.
    Onde a observação não disser que produto é, decide o Vicente.
  - **Consequência:** passo próprio, antes de fechar o manuscrito; onde o número entra no artigo (seleção ou
    discussão) fica para o Vicente, que perguntou "para que discussao?".
  - **Origem:** "deve-se contar e anotar sim. mas para que discussao?"

- **03/12/2026, E3: "outros métodos" feito pelas listas de referências; nenhuma referência vai à triagem.**
  - **O quê:** as listas de referências dos três estudos incluídos (42 referências: 22 de Vieira et al., pela versão
    dos anais; 5 de Diniz e Rocha; 15 de Abreu e Souza; além delas, 2 obras citadas no texto de Vieira et al. sem
    entrada na lista; a lista mostrada no chat numerou 25 e 16 por engano, corrigido no mesmo dia) foram mostradas ao Vicente; nenhum título trata de
    roda de aromas nem de descritores sensoriais da cajuína; nenhuma referência é levada à triagem; "outros métodos"
    = 0 registros.
  - **Alcance:** cumpre a seção "Outros métodos" do protocolo (PRISMA-S S5). Julgamento pelo título, sem ler as
    obras citadas. A lista do capítulo (Vieira et al., 2025b) não saiu inteira na conversão; usou-se a dos anais.
  - **Consequência:** o manuscrito declara a conferência (frase aprovada). O funil segue com 0 e o aviso "assumido 0
    (verificar)", porque só o `expand_search_snowball` grava `01_raw/other_records.json`, e só com candidatos
    aceitos; nada foi gravado à mão (linha no "Visto de passagem" da FILA). Gravada também por
    `record_researcher_decision` (etapa F2), depois de a trava 3 recusar a primeira chamada (posse da sessão
    Alquimista:29948, outro processo `claude.exe`, aberto às 15:57; encerrado com a autorização do Vicente: "se o
    processo 29948 nao for esse mesmo pode encerrar e repetir"); posse retomada, registrada no `project_state.json`.
  - **Origem:** "podemos declarar que nenhum titulo faz referencia a roda de aromas ou descritores sensoriais de
    cajuina?"; depois da redação proposta: "aprovo. vamos seguir".

- **03/12/2026, E3: uso do nome "cajuína" contado = 1 (refrigerante Cajuína São Geraldo); IPHAN e norma do MAPA
  entram como contexto, não como critério.**
  - **O quê:** (1) pela definição do protocolo (só a cajuína; refrigerante com o nome à parte; ingrediente é outra
    exclusão), o uso do nome por outro produto é 1 registro, em 20 achados por busca mecânica no título e resumo dos
    5446; os 7 isotônicos com cajuína são ingrediente; a frase vai à seção 3.1 do manuscrito, com o limite da busca;
    (2) o registro do IPHAN (2014) e a Instrução Normativa nº 1/2000 do MAPA entram no método como contexto do que o
    nome designa, sem mudar o critério (que é o nome).
  - **Alcance:** só o texto do manuscrito; nada muda na triagem. IPHAN e IN ficam marcados para conferir no documento
    oficial (vistos em 03/12 só por busca na web e pela citação dos documentos da Embrapa; a vigência do trecho do
    caju na IN não foi confirmada).
  - **Consequência:** IPHAN e MAPA como critério não entram: não estavam escritos no protocolo, e pô-los depois da
    triagem seria emenda feita depois de ver os dados.
  - **Origem:** "deve-se excluir o suco clarificado que nao se nomeia cajuina ou que tem processos que nao sao o que o
    mapa e iphan dizem o que é. esses sao os lastros para a pesquisa e eu acho que siso tb ja estava definido";
    depois: "se no texto como contexto nao enfraquecer, pode usar. pode usar 3.1".

- **03/12/2026, E3: posição do artigo sobre o produto: cajuína é o que atende às duas instituições (IPHAN e MAPA).**
  - **O quê:** o Vicente leu o documento do IPHAN e a norma do MAPA; a defesa do artigo é que a cajuína tem de atender
    aos critérios das duas. O motivo não é a norma equiparar cajuína a suco de caju clarificado, e sim a norma,
    sozinha, não definir a cajuína: ela é feita por produtores rurais, e foi assim que a bebida se construiu na
    história (o registro do IPHAN trata dessa produção tradicional). Suco de caju microfiltrado não é cajuína: é critério,
    não brecha a fechar. Se o texto da norma fala ou não de microfiltração fica para conferir no texto oficial
    (próxima sessão).
  - **Alcance:** texto do manuscrito (contexto na 2.2 e discussão); não muda o critério de elegibilidade nem a triagem.
  - **Feito em 03/12, na mesma sessão:** posição escrita na 2.2 do manuscrito (a pedido do Vicente: "nao acredito
    que voce colocou no texto as minhas correcoes"); a frase anterior "não são critério de elegibilidade" saiu.
  - **Consequência:** a sessão seguinte escreve isso na 2.2 como posição dos autores e confere as duas referências
    (título, data, vigência) no documento oficial.
  - **Origem:** "ja li os dois e so tem a ressalva do mapa que equipararia cajuina com suco clarificadod e caju que
    poderia ser o microfiltrado, mas a nossa defesa é que tem de entrar nos criterios das 2 instituicoes"; correção
    do motivo: "nao é porque o mapa equipara, é porque ele sozinho nao define. especialmente por ser um produto que é
    feito por produtores rurais e é assim que a bebida foi construída na história"; e: "tb nao é brecha para microfiltrado, é criterio. microfiltrado nao é cajuina".

- **04/12/2026, objetivo do artigo: reflexão do Vicente em curso (não é decisão).**
  - Ponto dele: o objetivo é mapear as rodas de aroma e os trabalhos de elicitação de termos de aroma e sabor da
    cajuína; a amplitude decidida em 12/11 e 15/11 (toda fonte que trate expressamente de aroma ou sabor; voláteis sem
    condição) é critério, largo para que nenhum estudo do tema deixasse de ser visto, e não objetivo nem corte para
    favorecer resultado.
  - O assistente tratou o ponto como decisão e propôs emenda; o Vicente corrigiu: "nao se trata de aprovar ou nao. se
    trata de refletir sobre o que estou falando". Nada mudou no protocolo nem no manuscrito. Leitura do assistente,
    para a reflexão: o protocolo travado já termina o objetivo (F0.3.4) com "dizer se há base publicada para uma roda
    de aromas" e pergunta "com que métodos foram obtidos" (F1.1.1); a diferença pode ser de redação no manuscrito, e
    não de protocolo. Fica com o Vicente.
  - Origem: "o objetivo nao é exatamente esse. o objetivo era mapear as rodas de aroma e os trabalhos sobre
    elicitacao de termos que se referem a aromas e sabor"; "falei sobre estes pontos dos travamentos do dia 15 e dia 12
    para que nenhum estudo que pudesse falar deixasse de ser visto. isso é criterio e nao exatamente objetivo ou corte
    de texto para favorecer resultado."
  - Continuação da reflexão (04/12): sem emenda se só mudar a redação e o texto disser o mesmo que o protocolo
    (ênfase no alvo; critérios largos de propósito). Ponto dele: ênfase de que a ausência de voláteis diz respeito aos
    trabalhos lidos na íntegra ("que nos interessava ler para verificar se dentro deles não havia sido feito este
    trabalho"). Leitura do assistente: a ausência vale em dois níveis — nenhum estudo de voláteis da cajuína passou na
    triagem (camada com `volát*`, `volatil*`, `odor*` e pergunta (b)), e nos três lidos não há dado de voláteis; a rede
    pegou estudo de voláteis (Andrade et al., 2018, suco microfiltrado, excluído só por não ser cajuína). O comentário
    proposto 5 já diz parte disso. Fica com o Vicente.
  - Mais um ponto dele (04/12): não dizer simplesmente que o suco microfiltrado não é cajuína, e sim que não é o tipo de
    cajuína escolhido ("nao acho que podemos dizer simplesmente que as microfiltradas nao sao cajuinas. acho que devemos
    dizer que nao sao o tipo de cajuina que escolhemos"). Revê a frase de 03/12 ("microfiltrado nao é cajuina"); fica
    como reflexão. Conferido para ela: o texto de Andrade et al. (2018) (`03_screening/pdfs/1.pdf`) não usa a palavra
    "cajuína" para o produto estudado (uma ocorrência, só no título de uma referência, Damasceno et al., 2008; o produto é "clarified juice" por microfiltração, sem cozimento); a norma vigente define
    "cajuína ou suco de caju clarificado" por "processo tecnológico adequado", sem nomear processo; a observação do
    Vicente na planilha diz "nao cajuina tradicional ou feita pelo método patrimonializado pelo Iphan".
  - E (04/12): "o meu problema é no nosso trabalho definir o que é cajuina. nosso trabalho nao é esse. bem, acho que
    estes pontos entram apra discussao". Reflexão, não decisão. Leitura do assistente: o critério travado já não
    define a cajuína (segue o termo que a fonte usa); "para a nossa seleção, cajuína é o que os dois órgãos dizem"
    descreveria a seleção de outro modo do que foi feito (os revisores responderam à pergunta (a), não conferiram
    IPHAN e MAPA); a 2.2 hoje traz frases que definem ("os autores sustentam…", "cajuína é o produto que atende…"),
    candidatas a ir para a discussão junto com a diferença entre o registro do IPHAN e a norma. Manuscrito não mudou.
  - E (04/12): usar "o trabalho de terminologia do Antonio" para mostrar que escolher as normas não é arbitrário: entre
    os regimes de reconhecimento, os autores escolhem o que as instituições dizem para usar a terminologia
    corretamente ("nao substituir as ideias, vamos comentando"). Reflexão. Visto para ela (supondo que seja Antonio
    Luciano Pontes, tese "Os termos da cultura e industrialização do caju", UNESP/Assis, 1996, em
    `G:/Meu Drive/roda_de_aromas/_fontes/area/`): verbete CAJUÍNA ("Bebida de sabor doce obtida do suco de caju, que se
    caracteriza por ser um líquido transparente, sem turvação e sem a adstringência característica do tanino"), com
    "SUCO FRESCO CLARIFICADO (DE CAJU)" e "SUCO LÍMPIDO DE CAJU" remetendo a ele; "SUCO (DE CAJU) CLARIFICADO" é
    verbete à parte. Página impressa não conferida (lido no .txt). Fora do recorte: só discussão, como contexto.

- **24/12/2026, onde os artigos são feitos e publicados.** Os dois artigos desta pesquisa continuam no ReviewBR e serão
  publicados. É exceção ao aviso de 17/12/2026 (`ESPACO_LIVRE.md`: o que sai do ReviewBR não é publicável). Alcance: só o
  artigo 1 e o artigo 2 desta pasta, por ora. Consequência: a pesquisa não passa para o Lastro nem é refeita; o
  protocolo, os logs e os metadados seguem aqui; a marca "não publicável", quando existir na exportação, não entra
  nestes dois. Origem: "os artigos da pesquisa roda de aromas precisa avancar sem se perder e serao sim publicados,
  especialmente poque ja foi iniciado no reviewbr e precisamos dos logs metadados e etc. so essas excecoes por hora".

- **24/12/2026, cópia dos dados que o repositório público não leva.** São 41 arquivos (65.128.469 bytes): `01_raw/`,
  `02_deduplicated/`, `03_screening/pdfs/`, `rag/` e os PDF de `logs/fontes_oficiais/`. Duas cópias, conferidas arquivo
  a arquivo: (a) `G:/Meu Drive/roda_de_aromas/copia_artigo1_2026-12-24/`; (b) repositório **privado**
  `github.com/Indalt/roda_aromas_ceara_dados`, commit `f7397ec`. Não foram para o `Indalt/reviewbr`, que é público, por
  terem PDF de editoras e exportações da Scopus, Web of Science e FSTA. São o retrato desta data: se algum desses
  arquivos mudar, a cópia não muda sozinha. Isto não decide o repositório dos dados da publicação, que segue pendente.
  Origem: "gravar no github e no meu drive da pesquisa".

- **24/12/2026, um arquivo só para as ideias do artigo 1.** Notas, comentários propostos, roteiros e reflexões do artigo 1
  ficam em `notas_para_o_artigo.md`; o texto, em `05_synthesis/manuscript.md`. Alcance: artigo 1. Consequência: saíram
  `05_synthesis/comentarios_propostos.md` e `reflexao_ausencia_garruti.md` (raiz do repositório) e o roteiro da seção 4 do
  manuscrito; tudo está nas notas, e as versões antigas, no commit `0b13545`. Menções a esses arquivos nos registros
  anteriores a esta data ficam como estão. Origem: "nao se pode criar varios arquivos com pedaços soltos"; "pode se bem
  organizado".
- **24/12/2026, o que muda no artigo 1 a partir de agora.** O Vicente vai ler e pontuar o artigo inteiro; só o que ele
  marcar e anotar vira mudança no texto. Consequência: as propostas em vermelho e os comentários das notas não entram por
  iniciativa do assistente. O registro dessas mudanças para revisores só se faz se o sistema já previr; conferido em
  24/12: não prevê (o `change_log.md` é das emendas e desvios do protocolo). Fica o histórico do git; nada foi criado.
  Origem: "eu vou ler e pontuar o artigo todo, e apenas isso e as anotações vao entrar como mudanças no artigo que sao
  rastreaveis para revisores. apenas se isso estava previsto no sistema".
- **24/12/2026, conteúdo da introdução.** O tema e a sua importância; a importância da cajuína; a história, com Aloísio
  Magalhães e o caju. Roteiro e fontes em `notas_para_o_artigo.md`, parte B; nada escrito no manuscrito.

## Falhas do ReviewBR encontradas

Detalhe e reprodução de cada uma em `exploratoria/01_falhas_reviewbr.md`. Nenhuma foi contornada. Foram levadas ao
"Visto de passagem" de `.claude/maintenance/FILA.md` em 12/11/2026.

| id | tool | o que falha | conferido pelo coordenador |
|---|---|---|---|
| F1 | search_openalex | campo URL vem "undefined"; item sem DOI fica sem link | — |
| F2 | search_openalex | mostra 10 e diz que o resto foi salvo em JSON, mas sem projectPath nada é gravado | — |
| F3 | search_openalex, search_repository | nenhuma devolve resumo | — |
| F4 | search_repository sem `repositories` | 1800 s sem resposta, abortada | — |
| F5 | search_papers_optimized | UFPI, Unifesp e UFCG devolvem registros sem relação com a busca; contagem não corresponde | — |
| F6 | search_repository (BDTD) | URLs da USP com espaço no meio | — |
| F7 | search_repository (UFC, UECE, Alice, IFCE) | zero até para "caju", sem aviso; a BDTD mostra que existem | **sim**, 12/11/2026: UFC (BR-FED-0004) + "caju" → 0 |
| F8 | search_scielo | zero para "queijo coalho"; 15 registros quase todos sem relação para "caju" | — |
| F9 | import_dataset_ris | com `projectPath`, descarta o registro cujo DOI (ou URL, ou título) já está em `01_raw/database_records.json`: deduplica entre bases na importação, sem relatório. Nos três RIS, o Web of Science entraria com 0 de 17 e o arquivo ficaria com cerca de 29 de 54. Lido no código (`project_artifacts.ts:82`), não executado. Levada ao "Visto de passagem" em 19/11/2026 | **sim**, 19/11/2026, pela leitura do código e pela contagem dos DOIs nos RIS |
| F10 | import_dataset_ris | ignora a linha de continuação de um campo (linha sem tag): o resumo de Porto-Luz et al. 2020 no Web of Science (10.2174/1573401315666190206124545), em 5 linhas no RIS, entrou só com a primeira. O RIS do WoS também usa CR sozinho como fim de linha em 34 lugares, que o `importRis` não reconhece (nesta importação o texto foi passado com as quebras normalizadas). Levada ao "Visto de passagem" em 20/11/2026 | **sim**, 20/11/2026, na importação do WoS; consertada pela linha 16 da FILA, 20/11/2026 |
| F11 | import_dataset_ris | descarta o segundo registro da mesma base com o mesmo DOI. Na FSTA há dois registros distintos (AN `2026-06-0700081` e `2026-02-Hr0946`) com o DOI 10.1016/j.fbio.2025.107482: entraria com 13 de 14. Lido no código (`project_artifacts.ts:97`), não executado; a FSTA não foi importada. Levada ao "Visto de passagem" em 20/11/2026 | **sim**, 20/11/2026, pela leitura do código e do RIS; consertada pela linha 16 da FILA, 20/11/2026 |
