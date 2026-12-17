# RETOMAR.duet — ReviewBR

Escrito em 17/12/2026 para o Vicente continuar no Antigravity sem precisar das conversas do Duet. Tudo o que está abaixo foi conferido nos arquivos e no GitHub na data acima. O Lastro, sistema oficial que nasceu desta frente, tem um RETOMAR próprio em `/mnt/project-files/retomar/lastro/` e só é citado aqui.

## 0. Passo zero, antes de qualquer outra tarefa deste arquivo

Este passo é para a IA que continuar o trabalho no computador do Vicente (Antigravity ou outra). Pode haver trabalho do ReviewBR que existe só no computador e nunca foi para o GitHub. Isso já aconteceu na história do projeto: entre setembro e 29/10/2026, a manutenção inteira ficou só na máquina dele. Os dados do artigo 1 (revisores, extração) e a coleta do artigo 2 também não estão no GitHub. Faça as três partes abaixo nesta ordem, e só depois siga para as seções 1 a 5.

**Parte A: conferir a cópia local.**
1. Ache a pasta do ReviewBR no computador. É a pasta que tem um `.git` cujo `git remote -v` aponta para `github.com/Indalt/reviewbr`. Se houver mais de uma, confira todas.
2. Em cada uma, rode `git status` e anote tudo o que aparecer como modificado ou não rastreado. Não descarte nada, não rode `git reset`, `git checkout -- .`, `git clean` nem `git stash drop`.
3. Rode `git fetch origin --prune` e `git branch -a -vv` para ver todos os ramos, locais e do GitHub. No GitHub, em 17/12/2026, havia: `main` (com este arquivo), `reorg/agentic-layer` em `b55552c` e `claude/project-thread-j4w82d` em `b55552c`.
4. Se a pasta tiver mudanças não gravadas, crie primeiro um ramo de guarda (por exemplo `guarda/computador-AAAA-MM-DD`) e grave nele tudo o que estava pendente, num commit só, antes de trocar de ramo. Assim nada se perde.
5. Ponha o `main` local igual ao `main` do GitHub (`git checkout main` e `git pull --ff-only`). Se o `pull` recusar por divergência, pare e liste os commits que só existem no `main` local (`git log origin/main..main`). Não force nada.

**Parte B: comparar o computador com o GitHub e listar as diferenças.**
1. Para cada ramo local, liste os commits que existem só no computador: `git log --oneline origin/RAMO..RAMO`. Para ramos que só existem no computador, liste todos os commits deles que não estão em nenhum ramo do GitHub: `git log --oneline RAMO --not --remotes`.
2. Liste os commits que existem só no GitHub e ainda não estão no computador: `git log --oneline RAMO..origin/RAMO`, para `main`, `reorg/agentic-layer` e os outros ramos.
3. Procure arquivos do ReviewBR fora do git no computador: pastas de pesquisa (por exemplo, a dos artigos 1 e 2 e a `roda_aromas_ceara`), cópias antigas do projeto, pastas sincronizadas com o Drive e conversas exportadas do Gemini ou do Antigravity. Para cada uma, compare com o que está no `reorg/agentic-layer` (por nome de arquivo e por conteúdo, com `sha256` ou `diff`).
4. Escreva o resultado num único arquivo de memória do projeto, no lugar onde o projeto já guarda a sua memória (o `FILA.md` ou a pasta de registro que o próprio ReviewBR usa), com três listas: o que existe só no computador, o que existe só no GitHub e o que existe nos dois com conteúdo diferente. Para cada item, diga caminho, ramo, data e tamanho. Não crie arquivos soltos de lembrete em outras pastas.

**Parte C: integrar o que existe só no computador.**
1. Trabalhe sempre num ramo novo criado a partir do `reorg/agentic-layer`, que é onde está o sistema atual. O `main` só muda com a palavra do Vicente.
2. Para cada item da lista "só no computador", antes de trazê-lo, escreva ou rode o teste que mostra que ele funciona junto com o sistema. Veja o teste falhar sem o item e passar com ele. Se o item for dado de pesquisa e não código, confira que ele bate com o que o projeto registra sobre ele.
3. Traga os itens um de cada vez, ou em grupos pequenos, rodando a suíte inteira depois de cada um (`reviewbr/reviewbr-mcp`; a marca a comparar é 808 de 809 passando, registrada em 10/12/2026). Não acumule muitos itens sem testar integrado.
4. Não apague nada, nem no computador nem no GitHub. O que parecer duplicado ou velho fica como está e vai para a lista com a observação.
5. Dado pessoal de terceiros, segredos (`.env`, chaves) e material com direito autoral de outros não vão para o GitHub. Registre que existem e onde estão, sem copiar o conteúdo.
6. Quando terminar, atualize as seções 1 e 4 deste arquivo com o estado novo (ramos, commits, testes) e mostre ao Vicente o que entrou e o que ficou de fora, com o motivo.

## 1. Estado exato hoje

Repositório `github.com/Indalt/reviewbr` (lido por `git ls-remote` em 17/12/2026):

| ramo | commit | o que é |
|---|---|---|
| `main` (padrão do GitHub) | `f946fb5` + este arquivo | versão de 03/07/2026, merge do pull request nº 1. Em 17/12/2026 só recebeu este RETOMAR.duet.md, a pedido do Vicente ("Direto no principal de cada projeto"); o sistema continua o de julho. |
| `reorg/agentic-layer` | `b55552c` | o ReviewBR de hoje: `f5f5e0e` (10/12/2026) mais o aviso de espaço livre de 17/12. |
| `claude/project-thread-j4w82d` | `b55552c` | ramo de trabalho do aviso; igual ao `reorg/agentic-layer`, pode ser apagado quando quiser. |

Testes do `reorg/agentic-layer` (medidos numa cópia em 15/12, sem gravar no repositório): 736 de 802 passam no Linux. 13 arquivos de teste montam caminhos só do jeito do Windows. Com essa linha trocada na cópia, passam 808 de 809. O que falha é `build_frescor.test.ts`, porque o `.mcp.json` aponta para `c:/reviewbr/...`. No Windows dele, a `FILA.md` registra os mesmos 808 de 809 em 10/12.

Documentos produzidos no Duet, todos em `/mnt/project-files/reviewbr/` (nenhum está no GitHub):

| pasta ou arquivo | conteúdo |
|---|---|
| `DIAGNOSTICO.md`, `PROPOSTA.md`, `relatorio.json`, `.foto.json` | diagnóstico e proposta versão 1 (14/12), guardados para comparação |
| `v2/DIAGNOSTICO.md`, `v2/PROPOSTA.md`, `v2/relatorio.json`, `v2/sonda/` | diagnóstico e proposta versão 2 (15/12), a que vale |
| `portaria-capes-494/` | transcrição da portaria, regras, conferência ferramenta por ferramenta, script e testes (17/12) |
| `proposta-integridade/` | `PROPOSTA.md`, `SEPARACAO.md`, `INTEGRACOES.md`, `GOVERNO.md`, `EDITAIS.md`, `PLANO.md` (17/12) |
| `prova-habilidade/` | prova "o ReviewBR ainda precisa do sistema rígido?" (15/12, pausada) |
| `habilidade/reviewbr/` | cópia de trabalho da habilidade reviewbr |

## 2. O que foi feito, em ordem

**14/12/2026 — Diagnóstico e proposta versão 1.** Pedido dele: "use a habilidade de destravar projetos primeiro para ler este projeto e depois para propor o que se pode fazer para destravar sem criar ainda um repositorio, apenas um .md de diagnostico e outro de proposta". A leitura viu que o sistema real está no `reorg/agentic-layer` e o `main` parou em julho, 266 commits atrás. Também viu que a pesquisa `roda_aromas_ceara` estava parada desde 04/12 e que os dados do artigo 1 não estão no GitHub. A proposta era uma folha de fechamento do artigo 1.

**15/12/2026 — Correção dele e versão 2.** Ele julgou a leitura rasa: "o que comentei foi de memória e existe toda uma história de desenvolvimento que não pode ser ignorada". A v2 leu os 300 commits e os documentos de direção. A história tem seis fases: o motor PRISMA (fev–mar), a camada de agentes (jul), a manutenção aberta pela pesquisa da cajuína (set–out), a direção "ferramenta que veste métodos" (04/10 e 08/10), a pesquisa real como teste (15/11–04/12) e a passagem para o Gemini. A causa do travamento: a fase de testes só foi provada com pesquisa PRISMA-ScR, e o guia de metodologia, que é o posicionamento novo, não tem teste nem linha na fila. Além disso, as decisões de 12/11 ficaram paradas. O passo 1 proposto é um teste de aceite do guia, com 9 propostas de pesquisa e as 7 decisões de 12/11, mais o critério de saída da linha 10 da `FILA.md`.

**15/12/2026 — Prova da habilidade (frente paralela, pausada).** A pergunta é se o sistema rígido ainda é necessário ou se uma habilidade basta. A etapa 1 foi feita: a habilidade ganhou do ReviewBR nas 5 propostas, mas o ReviewBR antigo parou no rascunho do protocolo. Ele observou que assim "os testes não provam nada". O que importa são as travas metodológicas. Decisão dele (14:46): "Seguimos como você falou o fable 5.2 como a outra ia que conduz o reviewbr". A etapa 2 está pausada e salva em `prova-habilidade/etapa2/ESTADO.md`: só rodou a vez 1 da proposta 1, e o braço C foi cortado pelo limite semanal. O conserto da habilidade está no `Indalt/habilidades.duet`, ramo `claude/project-thread-hjp6oj` (`d6342fc`). O `main` desse repositório continua em `8f8bac9`.

**17/12/2026 (madrugada) — Conferência com a Portaria CAPES 494/2026.** Pedido dele: "acabou de sair uma portaria do CAPES que eu preciso que você consulte e inclua de uma forma integral no Review BR". A portaria foi publicada no DOU nº 234 de 14/12/2026 (S1, p. 59–61). O texto foi transcrito à mão do fac-símile, com a procedência no topo da transcrição. Dos 43 artigos, 16 valem para o ReviewBR e viraram 13 regras (`regras.json`). Oito delas são conferidas por script (`conferir_conformidade.py`). São 29 testes, primeiro vermelhos e depois verdes. Das 52 ferramentas, 44 ficam como estão e 8 se ajustam. Das 10 habilidades, 8 se ajustam, e os 2 agentes também. Só deixa de fazer sentido a parte em que o agente redige interpretação, discussão e conclusões do manuscrito, que passam a ser do pesquisador.

**17/12/2026 (madrugada) — Proposta de integridade das fontes e ferramenta de adequação.** A proposta confere retratações em 4 fontes abertas (Crossref, OpenAlex, PubMed e o CSV do Retraction Watch). Inclui uma ferramenta de adequação com dois usos: guiar o pesquisador até ficar conforme e dar um laudo item a item a orientador ou banca, sem IA externa (art. 18). A régua dele (03:21): "Meu desejo é que o reviewbr seja uma ferramenta que o capes poderia aceitar como oficial mesmo que não consigamos isso." Estão em `proposta-integridade/PROPOSTA.md`, com os graus de prova provado, indicado e não dá.

**17/12/2026 03:32–03:46 — Decisão pelos dois sistemas.** Palavras dele (03:32): "o reviewbr, se quiser ser oficial, deve manter o rigor como um todo. Porém, poderia haver o uso do que construímos como parte de um playground ou coisa parecida que não gera trabalho publicavel". Às 03:38 ele perguntou se o novo carrega as inovações do ReviewBR. A resposta é sim, quase tudo que deixa rastro auditável. Às 03:42 pediu conexões ("Capes que eu quis dizer era CAFe"), e elas estão em `INTEGRACOES.md`. Às 03:46: "ORCID opcional" e "Dois sistemas". Resultado: o sistema oficial é novo e tem rigor inteiro; o ReviewBR atual vira o espaço livre, não publicável (`SEPARACAO.md`).

**17/12/2026 03:58–04:18 — Nasce o Lastro.** 03:58: "Lastro é um bom nome. Pode ser esse mesmo que seja temporário. O repositório novo pode ser criado privado." Ele pediu também o registro de origem de tudo e a investigação do método do próprio governo. O resultado está em `GOVERNO.md`: não há verificação por máquina, e o método oficial é declaração, julgamento humano e apuração por denúncia com prova. 04:15: "Se comum não significar dependência pode seguir com a construção sem que na construção ou no código seja mencionado nada sobre projetos." Pediu também a investigação de editais, que está em `EDITAIS.md`: nenhuma chamada aberta, com duas aberturas, o ciclo anual de GT da RNP e o art. 37 da portaria. 04:18: "Pode seguir como foi feito. Não precisa ser um ramo." O Lastro foi criado privado em `Indalt/lastro` e segue no RETOMAR dele.

**17/12/2026 11:27–11:47 — Aviso de espaço livre no ReviewBR.** 11:27: "Pode pôr". Entraram o arquivo `ESPACO_LIVRE.md` e um aviso no topo do `GUIA.md` e do `reviewbr/README.md`. Eles dizem que o ReviewBR é agora o espaço livre, que o que sai dele não é trabalho publicável nem conforme à Portaria 494, que o publicável vai para o sistema oficial e de onde veio a decisão. Nenhum código mudou: a marca visível nos arquivos exportados ainda não existe, e o aviso diz isso. Commit `b55552c` no ramo `claude/project-thread-j4w82d`. 11:47: "Levar". O `reorg/agentic-layer` foi para `b55552c`. O `main` não foi tocado.

## 3. Decisões dele que valem para o ReviewBR

- 15/12: a história do desenvolvimento não pode ser ignorada; o ReviewBR é a ferramenta que, diante de uma proposta de pesquisa, indica a metodologia adequada e guia o pesquisador, e não um aplicador de PRISMA.
- 17/12 03:32 e 03:46: dois sistemas; rigor inteiro sempre no oficial; o ReviewBR atual é o espaço livre, não publicável; ORCID opcional; login federado pela CAFe.
- 17/12 03:58: antes de propor ferramenta oficial, investigar se o órgão já tem método; tudo o que se constrói registra de onde vem.
- 17/12 04:15: o que for comum entre ReviewBR e Lastro é copiado, nunca dependência; código sem nomes de projetos ou instituições.
- 17/12 11:27 e 11:47: aviso de espaço livre posto e levado ao `reorg/agentic-layer`; o `main` só muda com a palavra dele.
- Regras gerais dele que valem aqui: testes antes de construir; não acumular trabalho sem testar integrado ao sistema; nada de "pontos de memória" espalhados no código (memória organizada num lugar só por projeto); nada de regra feita de fato de teste ou mockup; nunca fazer o que ele não autorizou.

## 4. Pendências não feitas

1. **Marca visível nos arquivos exportados** (art. 15 da portaria): ainda não está no código do ReviewBR. Precisa de teste antes.
2. **O `reorg/agentic-layer` ainda não está no `main`:** o `main` do GitHub continua na versão de julho (mais este arquivo), e quem abre o repositório vê a versão antiga. Levar o `reorg/agentic-layer` ao `main` é decisão dele.
3. **Teste de aceite do guia de metodologia** (passo 1 da `v2/PROPOSTA.md`) e as 4 decisões de 12/11 ainda sem resposta. A conferência da portaria já respondeu 3 das 7: registro sempre, declaração e revisão item a item.
4. **Ajustes da portaria no ReviewBR** (`portaria-capes-494/CONFORMIDADE.md`): 8 ferramentas e 8 habilidades a ajustar, se o espaço livre ainda quiser ficar próximo da norma. Ele decidiu que o rigor inteiro fica no Lastro, então isso é opcional no ReviewBR.
5. **Testes que só passam no Windows:** 13 arquivos e o `.mcp.json` com `c:/reviewbr`. A troca foi feita só numa cópia, nada foi gravado.
6. **Prova da habilidade:** etapa 2 pausada (ver `prova-habilidade/etapa2/ESTADO.md`). O conserto `d6342fc` do `habilidades.duet` espera a palavra dele para ir ao `main`.
7. **Pesquisa `roda_aromas_ceara`:** parada desde 04/12 à espera dele, com 17 pendências marcadas. O artigo 2 tem prazo em 31/01/2027 e ainda não tem inventário.
8. **Limpeza de lembretes no ReviewBR:** ainda não foi feita. A regra dele, de 17/12/2026 (12:14 a 12:23), proíbe "pontos de memória" espalhados no código e no sistema, como comentários do tipo "Vicente disse X" ou "o sistema faz Y", e arquivos soltos de lembrete. Também proíbe regra ou código feito de fato de teste, de mockup ou efêmero. A memória do projeto fica num lugar só, organizado. Ele pediu que a limpeza alcance o ReviewBR "se bem sucedido sem quebrar o projeto". Isso inclui limpar os testes do mesmo hábito. Faça a limpeza num ramo a partir do `reorg/agentic-layer`, com a suíte rodando antes e depois.
9. **Duas tarefas prontas para ele marcar como feitas:** o diagnóstico e a proposta do ReviewBR (v2, 15/12/2026) e o aviso de espaço livre (posto em 17/12/2026, `b55552c`). O trabalho das duas está entregue; falta só ele marcar.

## 5. Como continuar no Antigravity

1. Clone `github.com/Indalt/reviewbr` e use o ramo `reorg/agentic-layer` (`b55552c`). Confira que o topo do `GUIA.md` tem o aviso de espaço livre.
2. Rode a suíte de testes do servidor em `reviewbr/reviewbr-mcp` e compare com os 808 de 809 registrados em 10/12.
3. Leia, nesta ordem: `v2/DIAGNOSTICO.md`, `v2/PROPOSTA.md` e `portaria-capes-494/CONFORMIDADE.md`. Eles estão na pasta do Duet `/mnt/project-files/reviewbr/` e não no repositório; se for continuar fora do Duet, copie essa pasta para o lugar que escolher.
4. Para qualquer construção nova, escreva os testes antes e grave num ramo de trabalho. O `main` só muda com a palavra dele.
5. Para o trabalho publicável, use o Lastro (`Indalt/lastro`, privado) pelo RETOMAR dele, e não o ReviewBR.
