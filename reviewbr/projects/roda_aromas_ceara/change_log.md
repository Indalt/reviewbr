# Emendas e desvios do protocolo — roda_aromas_ceara

O `protocol.md` v1.0, travado em 15/11/2026, não se edita. Pela RV-01, o que muda nele entra aqui como **emenda**,
com a aprovação do Vicente. O que a execução fez diferente do protocolo entra como **desvio**, e o relato declara os
dois.

## Emenda 1 — PROPOSTA em 20/11/2026, aguarda aprovação do Vicente

**O quê.** Muda o caminho de busca de cinco fontes da tabela "Fontes de Busca". Não entra nem sai nenhuma fonte, e
não mudam as strings, os critérios nem os controles positivos.

| Fonte | Protocolo v1.0 | Com a emenda |
|---|---|---|
| SciELO | `search_scielo`, na base SciELO | `search_scielo`, que busca no OpenAlex os registros com prefixo de DOI 10.1590 (SciELO Brasil). O total relatado é o do OpenAlex com esse filtro, não o da base SciELO |
| Embrapa — Alice | `search_repository` (`BR-RES-0001`), na busca do site | `search_repository`, que alcança a fonte pela Oasisbr (IBICT), filtrada pela rede da fonte. O total relatado é o da Oasisbr |
| Embrapa — Infoteca-e | `search_repository` (`BR-RES-0004`), na busca do site | idem |
| Repositório da UFC | `search_repository` (`BR-FED-0004`), na busca do site | idem |
| Repositório da UECE | `search_repository` (`BR-EST-0006`), na busca do site | idem |

**Por quê.** Lido em 19/11/2026 (`.claude/maintenance/CONFERENCIA_acesso_2026-11-19.md`):
- o `robots.txt` da busca do SciELO proíbe robôs;
- Alice, Infoteca-e e UECE recusam o acesso automatizado (HTTP 403), e o `robots.txt` delas proíbe a busca;
- o `robots.txt` da UFC proíbe a página de busca.

A regra que se aplica é a decisão do Vicente de 19/11/2026 (FILA, linha 14). A fonte que o ReviewBR não alcança
diretamente é alcançada pela plataforma de ciência aberta que a agrega, sempre declarando onde se viu. Origem: "sem
busca a mao para o que deve ser automatizado. (…) bastando declarar o que foi visto e onde se conseguiu".

**O que muda no protocolo com a emenda:**
1. **"Como se busca"**, na tabela de fontes: passa a ser o caminho acima para as cinco fontes.
2. **Prova de que "os humanos não refazem as buscas"**, em "Processo de Seleção". Hoje a prova é que qualquer pessoa
   pode repetir a busca no site da fonte e comparar. Para essas cinco fontes, a busca se repete onde foi vista: na
   Oasisbr, com o filtro da rede, ou no OpenAlex, com o prefixo 10.1590.
3. **Limite declarado novo.** O que a fonte tem e a plataforma não agrega não é encontrado. No SciELO, também não é
   encontrado o registro sem DOI ou com outro prefixo.
4. **Pendência 2 do protocolo** ("conserto das falhas F7 e F8 antes da F2"). Ela se resolve por esta emenda: as
   falhas não foram consertadas na fonte, mas trocadas pelos caminhos acima.

**Aprovação:** —

## Desvio 1 — período de cobertura das bases da CAPES (registrado em 20/11/2026)

O protocolo diz, em "Fontes de Busca": "O período que cada fonte cobre é lido na própria fonte no dia da busca e
fica no registro". Na busca de 19/11/2026 da Scopus, do Web of Science e da FSTA, esse período não foi lido nem
anotado (`01_raw/manual/ANOTACOES_busca_manual.md`). Falta a decisão do Vicente entre duas opções:
- (a) ler o período agora, com o registro dizendo a data da leitura;
- (b) declarar no relato que o período não foi anotado.

**Decisão:** —

## emenda-1 — PROPOSTA em 2026-11-20 (registrada pela tool `record_protocol_amendment`)
**O quê.** Entra no protocolo travado o plano de busca (plano_busca.json), escrito a partir das tabelas "Fontes de Busca" e "Estratégia de Busca (Sintaxe)" do protocol.md v1.0: as 11 fontes, a tool e o id do catálogo de cada uma, os textos exatos, nenhum filtro e o que o protocolo manda registrar em cada busca. Aprovado, o plano é congelado com a rota de hoje de cada fonte; cinco delas (SciELO, Embrapa — Alice, Embrapa — Infoteca-e, UFC e UECE) têm hoje rota diferente da que o protocolo descreve. A UFPI, sem id no protocolo, entra com BR-FED-0014 (Repositório Institucional da UFPI). Não entra nem sai fonte; não mudam strings, critérios nem controles positivos.

**Antes.** Protocolo travado em 15/11/2026 sem plano de busca congelado. Na tabela "Fontes de Busca", SciELO por search_scielo na base SciELO; Alice (BR-RES-0001), Infoteca-e (BR-RES-0004), UFC (BR-FED-0004) e UECE (BR-EST-0006) por search_repository na busca do próprio site; UFPI por search_repository, sem id.

**Depois.** Plano de busca congelado (11 fontes). SciELO: search_scielo, que busca no OpenAlex com o filtro doi_starts_with:10.1590 (SciELO Brasil); o total relatado é o do OpenAlex com esse filtro. Alice, Infoteca-e, UFC e UECE: search_repository, que as alcança pela Oasisbr (IBICT), API do VuFind, filtrada pela rede de cada uma (EMBR, EMBRAPA-9, UFC-7, UECE-0); o total relatado é o da Oasisbr. UFPI: BR-FED-0014, DSpace REST. Registrar em todas: período de cobertura e controle positivo; nas feitas à mão (Scopus, Web of Science, FSTA), também plataforma, data, filtros e total. Consequências no texto do protocolo: a prova de que "os humanos não refazem as buscas" passa a ser repetir a busca onde foi vista (Oasisbr com o filtro da rede, ou OpenAlex com o prefixo 10.1590); limite novo declarado (o que a fonte tem e a plataforma não agrega não é encontrado; no SciELO, também o registro sem DOI ou com outro prefixo); a pendência 2 (conserto de F7 e F8) se resolve por esta troca de caminho, não por conserto na fonte.
**Por quê.** O projeto foi travado antes de 20/11/2026, quando a trava passou a congelar o plano de busca; sem plano, nenhuma busca roda (linha 17 da FILA). As cinco rotas mudaram em 19/11/2026 sem emenda: o robots.txt da busca do SciELO proíbe robôs; Alice, Infoteca-e e UECE recusam acesso automatizado (HTTP 403) e o robots.txt delas proíbe a busca; o robots.txt da UFC proíbe a página de busca (.claude/maintenance/CONFERENCIA_acesso_2026-11-19.md). Regra aplicada: decisão do Vicente de 19/11/2026 (FILA, linha 14), fonte que o ReviewBR não alcança diretamente é alcançada pela plataforma de ciência aberta que a agrega, declarando onde se viu; origem: "sem busca a mao para o que deve ser automatizado. (…) bastando declarar o que foi visto e onde se conseguiu". Substitui a emenda 1 escrita à mão no change_log.md em 20/11/2026.

**Plano de busca da emenda** (é o que a busca vai seguir, se aprovada):
- Scopus (scopus): à mão, import_dataset_ris; textos `TITLE-ABS-KEY ( cajuína OR cajuina )`
- Web of Science (wos): à mão, import_dataset_ris; textos `TS=(cajuína OR cajuina)`
- FSTA (fsta): à mão, import_dataset_ris; textos `TI ( cajuína OR cajuina ) OR AB ( cajuína OR cajuina ) OR SU ( cajuína OR cajuina )` · `TS=(cajuína OR cajuina)`
- SciELO (scielo): por tool, search_scielo; textos `cajuína OR cajuina`
- BDTD (IBICT) (bdtd): por tool, search_repository BR-AGG-0001; textos `cajuína` · `cajuina`
- Embrapa — Alice (alice): por tool, search_repository BR-RES-0001; textos `cajuína` · `cajuina`
- Embrapa — Infoteca-e (infoteca): por tool, search_repository BR-RES-0004; textos `cajuína` · `cajuina`
- Repositório da UFC (ufc): por tool, search_repository BR-FED-0004; textos `cajuína` · `cajuina`
- Repositório da UECE (uece): por tool, search_repository BR-EST-0006; textos `cajuína` · `cajuina`
- Repositório da UFPI (ufpi): por tool, search_repository BR-FED-0014; textos `cajuína` · `cajuina`
- OpenAlex (openalex): por tool, search_openalex; textos `cajuína OR cajuina`
**Aprovação:** — (só com a decisão do pesquisador, nas palavras dele)

### emenda-1 — APROVADA em 2026-11-20

Decisão do pesquisador: ""sobre emenda1 ok e espero que nao seja necessarias novas, apenas se impossivel continuar sem emendas" (Vicente, 20/11/2026, depois de ver o plano de busca com a rota de hoje de cada fonte e a explicação do que a emenda 1 muda)". Versão do protocolo: 1.0 → 1.1. O plano de busca da emenda foi congelado, com as rotas de hoje.

## desvio-1 — registrado em 2026-11-20 por agente (tool `record_protocol_amendment`)

**O quê.** Na busca à mão de 19/11/2026 na Scopus, no Web of Science e na FSTA (fontes do plano scopus, wos, fsta), o período que cada base cobre não foi lido nem anotado, como pede o protocolo em "Fontes de Busca". Foi anotado o que se viu: em todas as buscas foram marcadas todas as datas (sem recorte, como o protocolo decide), e os registros recuperados vão de 2003 a 2026 nas três bases (Scopus 23, Web of Science 17, FSTA 14; anos por base em logs/anos_dos_registros_CAPES_2026-11-20.md, lidos em 20/11/2026). O relato declara isso no lugar do período de cobertura da base.

**Por quê.** A busca foi feita antes de existir o roteiro da busca à mão (linha 17 da FILA) e o item não estava na anotação da busca. Para o pesquisador, a disponibilidade de cada plataforma é dela; basta declarar o que foi visto.

**Decisão do pesquisador:** ""em todas as buscas foi marcado todas as datas. se voce ve problema as plataformas escolhem datas isso nao precisaria ser perguntado. apenas anotado. as plataformas nao disponibilizam todos os artigos por essa e aquela razao que a plataforma deve ter disponivel. declarar o que foi visto me parece o suficiente." (Vicente, 20/11/2026, ao decidir o desvio 1)"

## emenda-2 — PROPOSTA em 2026-11-21 (registrada pela tool `record_protocol_amendment`)
**O quê.** Entra uma fonte na tabela "Fontes de Busca": a Oasisbr (IBICT) inteira, por search_repository (BR-AGG-0006), sem filtro de rede, com as duas consultas simples `cajuína` e `cajuina` e o controle positivo, como os outros repositórios. A Oasisbr agrega os repositórios brasileiros de acesso aberto; com ela, a busca nacional deixa de depender de escolher instituição por instituição. As outras 11 fontes ficam; não mudam strings, critérios nem controles positivos. A BDTD (BR-AGG-0001) continua como fonte própria. As rotas de Alice, Infoteca-e, UFC e UECE seguem pela Oasisbr filtrada pela rede de cada uma; muda só o id do agregador no catálogo (BR-AGG-0001 → BR-AGG-0006), e o plano é congelado de novo com as rotas de hoje.

**Antes.** Protocolo 1.1: 11 fontes. Os repositórios brasileiros são buscados um a um (BDTD, Alice, Infoteca-e, UFC, UECE, UFPI). O protocolo diz que o catálogo do ReviewBR chama a BDTD de "Oasisbr": o BR-AGG-0001 tinha o nome Oasisbr e buscava na BDTD, e a Oasisbr inteira não era buscável.

**Depois.** Protocolo 1.2: 12 fontes. Entra "Oasisbr (IBICT), inteira" (id do plano `oasisbr`, BR-AGG-0006, rota "Oasisbr (IBICT), API do VuFind, sem filtro de rede"). O total relatado é o que a Oasisbr declara. Registros que ela traz e que outras fontes também trazem são duplicatas, removidas na F3 com relatório. Limite declarado: a Oasisbr cobre o que os repositórios brasileiros de acesso aberto enviam a ela; a produção do exterior que use o termo "cajuína" vem pelas bases internacionais do protocolo (OpenAlex, Scopus, Web of Science, FSTA).
**Por quê.** Pergunta do Vicente em 21/11/2026: o ReviewBR tinha dezenas de fontes e a pesquisa ficou com poucas. Visto na manutenção (FILA, Visto de passagem, commit 1573fc8): o catálogo chamava a BDTD de Oasisbr, a Oasisbr inteira nunca foi buscável, e as opções de fontes de 12/11 e 15/11 não traziam um agregador nacional. A manutenção separou as duas fontes no mesmo dia (gate validate_system_change: CORRECAO). Sem a Oasisbr inteira, a revisão de escopo não cobre a produção nacional.

**Plano de busca da emenda** (é o que a busca vai seguir, se aprovada):
- Scopus (scopus): à mão, import_dataset_ris; textos `TITLE-ABS-KEY ( cajuína OR cajuina )`
- Web of Science (wos): à mão, import_dataset_ris; textos `TS=(cajuína OR cajuina)`
- FSTA (fsta): à mão, import_dataset_ris; textos `TI ( cajuína OR cajuina ) OR AB ( cajuína OR cajuina ) OR SU ( cajuína OR cajuina )` · `TS=(cajuína OR cajuina)`
- SciELO (scielo): por tool, search_scielo; textos `cajuína OR cajuina`
- BDTD (IBICT) (bdtd): por tool, search_repository BR-AGG-0001; textos `cajuína` · `cajuina`
- Oasisbr (IBICT), inteira (oasisbr): por tool, search_repository BR-AGG-0006; textos `cajuína` · `cajuina`
- Embrapa — Alice (alice): por tool, search_repository BR-RES-0001; textos `cajuína` · `cajuina`
- Embrapa — Infoteca-e (infoteca): por tool, search_repository BR-RES-0004; textos `cajuína` · `cajuina`
- Repositório da UFC (ufc): por tool, search_repository BR-FED-0004; textos `cajuína` · `cajuina`
- Repositório da UECE (uece): por tool, search_repository BR-EST-0006; textos `cajuína` · `cajuina`
- Repositório da UFPI (ufpi): por tool, search_repository BR-FED-0014; textos `cajuína` · `cajuina`
- OpenAlex (openalex): por tool, search_openalex; textos `cajuína OR cajuina`
**Aprovação:** — (só com a decisão do pesquisador, nas palavras dele)

### emenda-2 — APROVADA em 2026-11-21

Decisão do pesquisador: ""separar bdtd e oasisbr e colocar a oasisbr inteira para nao sair uma pesquisa de escopo que nao faz um scopo. especialmente um nacional, mas como existe producao de cajuina em outros paises, talvez nao com esse nome, mas se em um artigo do exterior tiver o termo cajuina ele vai vir. faça a emenda aqui mesmo para nao baguncar a sessao da pesquisa" (Vicente, 21/11/2026, depois de saber que o catálogo chamava a BDTD de Oasisbr e que a Oasisbr inteira nunca foi buscável)". Versão do protocolo: 1.1 → 1.2. O plano de busca da emenda foi congelado, com as rotas de hoje.

## emenda-3 — PROPOSTA em 2026-11-29
**O quê.** Registro explícito de três decisões da triagem (F4) que o protocolo já toma no texto: quem decide cada registro, quantos revisores decidem cada registro e se há a camada mecânica por palavras antes da leitura de título e resumo.

**Antes.** F4.1.2: triagem dupla, por dois revisores humanos (o pesquisador e um estagiário), em duas camadas: primeiro a camada mecânica por palavras (21 termos de aroma e sabor no título, resumo ou palavras-chave; registro sem resumo passa), depois a leitura humana de título e resumo e de texto completo. F4.1.3: as decisões dos dois revisores são gravadas no próprio projeto, com o nome de quem decidiu. As três decisões estão no texto, sem registro próprio de cada uma.

**Depois.** O mesmo texto, com as três decisões registradas uma a uma: quem decide a triagem: revisores humanos, por planilha; revisores por registro: dois ou mais; camada por palavras: sim.
**Por quê.** Nada muda no método: as três respostas são as que o protocolo travado em 15/11/2026 já dá (F4.1.2 e F4.1.3) e que a triagem seguiu até aqui (camada por palavras em 23/11/2026; planilhas dos dois revisores em 24/11/2026). A emenda só registra cada decisão em separado, como a condução da etapa passou a exigir.

**Decisões de etapa da emenda:** Quem decide, registro a registro, a triagem por título e resumo e por texto completo? — "revisores humanos, por planilha"; Quantos revisores decidem cada registro, cada um sem ver a decisão do outro? — "dois ou mais"; Antes da leitura de título e resumo, os registros passam pela camada mecânica por palavras, com os termos escritos no protocolo? — "sim"
**Aprovação:** — (só com a decisão do pesquisador, nas palavras dele)

### emenda-3 — APROVADA em 2026-11-29

Decisão do pesquisador: "Aprovo a emenda 3. Ela não muda a essência do protocolo travado.". Versão do protocolo: 1.2 → 1.3. O plano de busca não muda. As decisões de etapa da emenda passam a valer.

## desvio-2 — registrado em 2026-11-29 por agente

**O quê.** Na triagem por título e resumo, 64 dos 743 registros que passaram pela camada por palavras não foram lidos pelos dois revisores. São os registros cuja procedência a conferência dos links de 24/11/2026 não confirmou: em 18 o link leva a um documento com outro título; em 46 a página não abriu. Eles são marcados e declarados como inacessíveis, contados à parte no fluxograma, sem decisão de inclusão ou exclusão. Os 679 restantes foram lidos pelos dois revisores.

**Por quê.** O protocolo (F4.1.2) manda os dois revisores lerem todo registro que passa pela camada por palavras. Para estes 64 não houve como confirmar que o endereço leva ao documento descrito, e o pesquisador decidiu declará-los como inacessíveis em vez de levá-los à leitura.

**Decisão do pesquisador:** "os 64 serão marcados e declarados como inacessiveis. vamos seguir para o consenso"

## desvio-3 — registrado em 2026-11-29 por agente

**O quê.** Correção do desvio-2: os 64 registros de procedência não confirmada não ficaram sem leitura. Em 29/11/2026 os dois revisores os leram em lote próprio, pela mesma triagem de título e resumo dos demais, julgando pela descrição da planilha (título, resumo, palavras-chave, ano, tipo, idioma, fonte), porque os links não abriram o documento. Os dois excluíram os 64. O desvio-2 (64 declarados inacessíveis, sem decisão) não se aplica; fica, como limitação registrada, que a procedência desses 64 não foi confirmada e que a decisão sobre eles se baseou só na descrição.

**Por quê.** O pesquisador gerou e analisou a planilha dos 64 e decidiu levá-los à leitura dos dois revisores, como o F4.1.2 manda para todo registro que passa pela camada por palavras. Sem o documento acessível pelo link, o julgamento ficou na descrição do registro.

**Decisão do pesquisador:** "os links nao abriram julgamos pela descricao na planilha"

## desvio-4 — registrado em 2026-12-03 por agente

**O quê.** O texto completo do estudo nº 5 da planilha do texto completo ("Contribuição ao estudo das características bromatológicas e tecnológicas da cajuína artesanal do estado do Piauí", DOI 10.5380/cep.v6i1.15110), incluído na triagem, foi transcrito pelo assistente a partir das imagens das páginas do PDF obtido pelos revisores, página a página, para a extração e a leitura orientada ao objetivo. Os demais incluídos tiveram o texto convertido diretamente do PDF.

**Por quê.** O PDF disponível é uma digitalização sem camada de texto; sem a transcrição, o estudo ficaria fora do mapeamento dos dados, embora incluído pelos revisores.

**Decisão do pesquisador:** "leia as paginas e transcreve"
