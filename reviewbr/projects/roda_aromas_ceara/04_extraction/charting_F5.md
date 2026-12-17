# F5 — Extração (charting) dos incluídos, campos do protocolo

Proposta da extração pelo assistente (Claude Opus 5.5), 03/12/2026, para a conferência dos revisores (protocol.md,
"Extração (charting), F5": "A IA propõe a extração; os revisores conferem (RV-04)"). Nada aqui julga a qualidade das
fontes. Lacuna é `[TBD]` ou "não relata".

**Como ler as citações.** `[nº X, p. Y]`: X é o número da coluna A da planilha do texto completo; Y é a página do
arquivo PDF em `03_screening/pdfs/X.pdf` (marca `[[p. Y]]` do texto em `04_extraction/fulltext/X.txt`). Página
impressa, quando difere: nº 4 (livro), p. impressa = p. do PDF + 264 (p. 12 do PDF = p. 276 do livro); nº 5,
p. impressa = p. do PDF + 7 (p. 1 = p. 8 do B.CEPPA). Nos nº 2 e 8 a página do PDF é a impressa.
O texto do nº 5 é transcrição das imagens das páginas (desvio-4, `change_log.md`).

**Estudos.** Relatos diferentes do mesmo estudo são extraídos uma vez (protocol.md, F1.3.2.5; decisão de 29/11).

| study_id | relatos (nº da planilha) | identifier |
|---|---|---|
| S001 | nº 2 (anais, 2025) e nº 4 (capítulo, 2025) | openalex W7115910548; W7140043851 |
| S002 | nº 5 (artigo, 1988) | openalex W1987215602 |
| S003 | nº 8 (documento técnico, 2004) | openalex W2275464354 |

## Campos por estudo

### S001 — Vieira et al., "Análise físico-química e sensorial de cajuínas artesanais" (nº 2 e nº 4)

| campo | dado (palavras da fonte entre aspas) | origem |
|---|---|---|
| Referência e tipo | trabalho completo nos Anais do 2º CICS 2025 (nº 2) e o mesmo texto como capítulo em livro de trabalhos premiados (nº 4), Teresina: UNIFSA/Lestu, 2025 | [nº 2, p. 1]; [nº 4, p. 4-5] |
| Estado e instituição | Piauí; UNIFSA e UNINASSAU; ensaios "no laboratório de Ciências Farmacêuticas da UNINASSAU", Teresina-PI | [nº 2, p. 1; p. 4] |
| Origem da cajuína | "cajuínas artesanais produzidas no Piauí e comercializadas na capital"; seis garrafas de 500 mL de produtores distintos, compradas em mercados públicos de Teresina em julho de 2021 | [nº 2, p. 4] |
| Termo para o produto | "cajuína"; "suco clarificado"; "suco de caju clarificado" | [nº 2, p. 4] |
| Método | sensorial: "avaliou-se cor, aspecto e aroma", amostras "observadas em recipientes de vidro transparente, sob luz natural", a 22 °C (IAL, 2008); número e treino de avaliadores: não relata. Instrumental: pH, densidade, sólidos solúveis, acidez total (IAL, 2008) e fenóis totais (Folin-Ciocalteu) | [nº 2, p. 4-6] |
| Descritores de aroma e sabor | "aroma característico da bebida, com leve odor da fruta"; aparência: "límpidas, sem fragmentos", "tons de amarelo claro ao amarelo âmbar", amostra 4 com "coloração mais intensa e traços de turbidez", amostra 2 "mais transparente". Sabor: não avaliado | [nº 2, p. 6-7] |
| Descritores citados de outra literatura (não são resultado do estudo) | pedúnculo com "sabor ácido e tânico" (De Paiva et al., 2016; Lima; Sá; Carvalho, 2015); "Temperaturas acima de 85 - 90°C causam perda de sabor, enquanto a caramelização [...] define o aroma e o aspecto visual" (Silva Neto et al., 2018) | [nº 2, p. 2; p. 7] |
| Compostos voláteis | não relata. Relata fenóis totais (não voláteis): 2,22 a 11,88 µg/mL na Tabela 2; o texto da p. 9 dá 0,255 µg/mL para a amostra 3 | [nº 2, p. 9-10] |
| Roda ou léxico | não | — |
| Liga descritor a composto | não, nos resultados; só a frase citada de Silva Neto et al. (caramelização e aroma) | [nº 2, p. 7] |
| Onde está | proceedings.science/p/213469; DOI 10.17648/cics-2025-213469 (nº 2); DOI 10.51205/lestu.978-65-85729-14-7/cap.19 (nº 4); OpenAlex | [nº 2, p. 1]; [nº 4, p. 4] |

Diferenças entre os relatos (para conferência): no nº 4 as subseções 3.2.4 (fenóis) e 3.2.5 (sólidos solúveis)
estão em ordem trocada, e as Tabelas 1 e 2 e o Quadro 1 não vêm como texto [nº 4, p. 10-16]. O texto da análise
sensorial é o mesmo [nº 4, p. 9; p. 11-12].

### S002 — Diniz e Rocha, 1988, B.CEPPA 6(1):8-12 (nº 5)

| campo | dado (palavras da fonte entre aspas) | origem |
|---|---|---|
| Referência e tipo | artigo em periódico, B.CEPPA, Curitiba, v. 6, n. 1, p. 8-12, jan./jun. 1988 | [nº 5, p. 1] |
| Estado e instituição | Piauí; Universidade Federal do Piauí, Centro de Ciências Agrárias, Departamento de Fitotecnia (primeiro autor); segundo autor, aluno de Agronomia | [nº 5, p. 1] |
| Origem da cajuína | "quinze amostras de cajuína adquiridas nos principais municípios produtores do Estado do Piauí", "tanto de uso doméstico como de uso comercial", processadas "durante a safra de setembro a dezembro de 1984" | [nº 5, p. 1-2] |
| Termo para o produto | "cajuína artesanal"; "cajuína" | [nº 5, p. 1] |
| Método | sensorial: "critérios subjetivos de avaliação através de equipe de provadores treinados"; número de provadores e atributos avaliados: não relata. Instrumental: pH, sólidos solúveis, acidez total titulável, açúcares, vitamina C, densidade relativa (Ranganna). Processo: acompanhamento da fabricação artesanal (extração, "colagem" com "cola de carpinteiro", filtração em flanela ou brim, engarrafamento, banho-maria de 60 minutos) | [nº 5, p. 2] |
| Descritores de aroma e sabor | "forte odor característico da cola"; "algumas amostras apresentaram odor característico da cola"; "a cajuína é considerada um suco pouco ácido"; aparência: "partículas sólidas em suspensão", "coloração amarelo-escuro" | [nº 5, p. 1; p. 3; p. 5] |
| Compostos voláteis | não relata | — |
| Roda ou léxico | não | — |
| Liga descritor a composto | não a composto de aroma. Liga a "coloração amarelo-escuro" ao "elevado teor de sólidos solúveis (Brix)" e o "pouco ácido" à acidez (0,289%) | [nº 5, p. 5] |
| Onde está | DOI 10.5380/cep.v6i1.15110; OpenAlex | [nº 5, p. 1] |

### S003 — Abreu e Souza, 2004, Embrapa Agroindústria Tropical, Documentos 95 (nº 8)

| campo | dado (palavras da fonte entre aspas) | origem |
|---|---|---|
| Referência e tipo | documento técnico, série Documentos 95, 34 p. | [nº 8, p. 3-4] |
| Estado e instituição | Ceará; Embrapa Agroindústria Tropical, Fortaleza-CE. A apresentação cita trabalho anterior "implementado pelo Sebrae, direcionado para o Estado do Piauí" | [nº 8, p. 3; p. 5-6] |
| Origem da cajuína | não estuda amostras: guia de produção para o pequeno produtor; cita Ceará, Piauí e Rio Grande do Norte como regiões onde a cajuína "é um produto bastante apreciado pelo seu sabor característico" | [nº 8, p. 9; p. 11] |
| Termo para o produto | "cajuína"; o suco clarificado antes do tratamento térmico é chamado "água-colada" nas regiões produtoras | [nº 8, p. 21] |
| Método | não há avaliação sensorial nem análise; descrição técnica das etapas e dos defeitos | [nº 8, p. 14-26] |
| Descritores de sabor | "sabor característico"; "coloração âmbar e um sabor característico"; prensagem rigorosa gera "suco mais adstringente ou 'travoso'"; "sabor 'travoso'"; "travo do caju", com "sensação de enrugamento" da boca e "sensação 'arenosa' na garganta"; cajuína "bastante doce", "bastante ácida" ou com "sabor bem agradável, nem muito doce nem muito ácida"; "sabor ácido ou 'azedo'"; "sabor de cloro" (defeito por resíduo de cloro); "Cajuína sem gosto de caju" (defeito) | [nº 8, p. 9-13; p. 16; p. 25] |
| Descritores de aroma | "O sabor e o aroma característicos do caju [...] não sofrem influência dos pigmentos da película"; no pré-aquecimento, evitar "perdas de vapor e aromas" | [nº 8, p. 11; p. 22] |
| Descritores de cor e aparência | suco clarificado "límpido e sem coloração", "levemente amarelado", "coloração de vinho branco"; cajuína "âmbar ou marrom transparente"; defeitos: "turvação", sedimentos "coriáceos", cajuínas "pálidas", "coloração preto-azulada" por contato com ferro | [nº 8, p. 17; p. 21; p. 24-25] |
| Compostos voláteis | não relata. Nas referências há um título sobre "compostos voláteis majoritários em vinho de caju" (Dias, 1996), sem uso no texto | [nº 8, p. 31] |
| Roda ou léxico | não | — |
| Liga descritor a composto | sim, a compostos não voláteis: taninos ("compostos fenólicos", "ácido tânico") → "travo"/"adstringência"; frutose, glicose e sacarose → doçura; ácidos orgânicos e vitamina C → sabor ácido; caramelização dos açúcares no tratamento térmico → cor âmbar e "sabor característicos"; relação °Brix/acidez → "sensação do sabor" | [nº 8, p. 11-13; p. 22-23; p. 25-26] |
| Onde está | Infoteca-e, handle doc/426102; OpenAlex | — |

## Conferência (Vicente, 03/12/2026; `record_researcher_decision`, etapa F5)

Nas palavras dele: "s001 e s002 nao tem no texto"; "ok pode passar se tem erro de digitacao"; "ok, talvez na data nao
tivesse a exigencia de conflito de interesse."; "s003 nao é uma roda de aromas ou uma pesquisa de coleta de descritores
sensoriais." Consequência na extração: o número de avaliadores do S001 e do S002 fica "não informado na fonte"; as
inconsistências abaixo ficam como impressas; o S003 entra no mapeamento como documento técnico de produção, não como
roda de aromas nem como pesquisa de coleta de descritores sensoriais.

## Pendências levadas à conferência

- S001 e S002: número de avaliadores na análise sensorial: `[TBD]` (as fontes não informam).
- S001: fenóis da amostra 3, 0,255 µg/mL no texto e 2,22 µg/mL na Tabela 2 [nº 2, p. 9-10]: transcrito como está.
- S002: Tabela 1, amostra 4, açúcares redutores + não redutores (9,68) não somam os totais impressos (9,22)
  [nº 5, p. 4]: transcrito como está.
- Campos de financiamento, conflito de interesses e disponibilidade de dados: `[TBD]` nos três (não informados).
