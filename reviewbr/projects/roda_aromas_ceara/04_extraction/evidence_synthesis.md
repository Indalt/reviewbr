# F5.5 — Leitura orientada ao objetivo: o que os incluídos trazem sobre aroma e sabor da cajuína

Mapeamento do assistente (Claude Opus 5.5), 03/12/2026, sobre os 4 relatos incluídos na F4 (3 estudos). Só registra
o que as fontes dizem, com fonte e página; não avalia qualidade nem propõe os comentários do artigo (passo E2).
Lacuna é `[TBD]` ou "não encontrado nos incluídos".

**Corpus.** `04_extraction/fulltext/` indexado por `rag_index_corpus` (116 trechos, 4 relatos, todos com origem e
página); trechos recuperados por `rag_query` e conferidos na leitura integral dos quatro textos.

| study_id | relato (nº da planilha) | identifier | texto |
|---|---|---|---|
| S001 | nº 2 (anais) e nº 4 (capítulo), Vieira et al., 2025 | W7115910548; W7140043851 | convertido do PDF |
| S002 | nº 5, Diniz e Rocha, 1988 | W1987215602 | transcrito de PDF digitalizado (desvio-4) |
| S003 | nº 8, Abreu e Souza, 2004 (Embrapa) | W2275464354 | convertido do PDF |

`[nº X, p. Y]` = página Y do arquivo `03_screening/pdfs/X.pdf`. Página impressa: nº 4, + 264; nº 5, + 7; nº 2 e 8,
igual. Extração por campo, conferida pelo Vicente: `charting_F5.md` e `study_characteristics_table.csv`.

## 1. Questão principal [F1.1.1]: rodas, léxicos, descritores e métodos

**Roda de aromas ou léxico: não encontrado nos incluídos.** Nenhum dos três estudos organiza descritores em roda,
léxico ou perfil descritivo sensorial. O "perfil" que o S002 diz estabelecer é o dos índices físico-químicos e do
processamento ("estabeleceu-se o perfil da cajuína [...] mediante as determinações dos seus principais índices,
assim como do seu processamento") [nº 5, p. 3]. O S003 não é roda de aromas nem pesquisa de coleta de descritores
sensoriais (conferência do Vicente, 03/12).

**Descritores relatados, com as palavras das fontes.**

| tipo | descritor | estudo e origem | como foi obtido |
|---|---|---|---|
| aroma | "aroma característico da bebida, com leve odor da fruta" | S001 [nº 2, p. 7; nº 4, p. 12] | resultado da avaliação de cor, aspecto e aroma |
| aroma | "forte odor característico da cola"; "algumas amostras apresentaram odor característico da cola" | S002 [nº 5, p. 1; p. 5] | resultado da avaliação sensorial |
| aroma | "O sabor e o aroma característicos do caju [...] altamente característicos do caju, até inconfundíveis" | S003 [nº 8, p. 11] | texto técnico |
| aroma | evitar evaporação "com perdas de vapor e aromas" no pré-aquecimento | S003 [nº 8, p. 22] | texto técnico |
| sabor | "sabor característico"; "coloração âmbar e um sabor característico" | S003 [nº 8, p. 9-10] | texto técnico |
| sabor | "adstringente ou 'travoso'"; "sabor 'travoso'"; "travo do caju", "sensação de enrugamento", "sensação 'arenosa' na garganta" | S003 [nº 8, p. 10-12] | texto técnico |
| sabor | "bastante doce", "bastante ácida", "sabor bem agradável, nem muito doce nem muito ácida"; "sabor ácido ou 'azedo'" | S003 [nº 8, p. 12-13] | texto técnico |
| sabor (defeito) | "sabor de cloro"; "Cajuína sem gosto de caju" | S003 [nº 8, p. 16; p. 25] | texto técnico |
| sabor | "a cajuína é considerada um suco pouco ácido" | S002 [nº 5, p. 5] | conclusão a partir da acidez (0,289%) |
| cor e aparência | "límpidas, sem fragmentos", "tons de amarelo claro ao amarelo âmbar", "traços de turbidez", "mais transparente" | S001 [nº 2, p. 6-7] | resultado da avaliação |
| cor e aparência | "partículas sólidas em suspensão"; "coloração amarelo-escuro" | S002 [nº 5, p. 5] | resultado da avaliação |
| cor e aparência | "âmbar ou marrom transparente"; "coloração de vinho branco" (suco clarificado); defeitos "turvação", sedimentos "coriáceos", cajuínas "pálidas", "coloração preto-azulada" | S003 [nº 8, p. 17; p. 21; p. 24-25] | texto técnico |

O S001 cita de outra literatura, sem ser resultado dele: pedúnculo com "sabor ácido e tânico" (De Paiva et al.,
2016; Lima; Sá; Carvalho, 2015) [nº 2, p. 2]; temperaturas acima de 85-90 °C "causam perda de sabor", e a
caramelização "define o aroma e o aspecto visual" (Silva Neto et al., 2018) [nº 2, p. 7].

**Métodos.**
- S001: "avaliou-se cor, aspecto e aroma", com as amostras "observadas em recipientes de vidro transparente, sob
  luz natural", a 22 °C, conforme o Instituto Adolfo Lutz (2008) [nº 2, p. 4]. Número e treino dos avaliadores não
  estão no texto (conferido pelo Vicente). Sabor não avaliado. Instrumental: pH, densidade, sólidos solúveis,
  acidez total e fenóis totais [nº 2, p. 4-6].
- S002: "critérios subjetivos de avaliação através de equipe de provadores treinados" [nº 5, p. 2]; número de
  provadores e atributos não estão no texto (conferido pelo Vicente). Instrumental: pH, sólidos solúveis, acidez,
  açúcares, vitamina C, densidade [nº 5, p. 2].
- S003: sem avaliação sensorial nem análise; os descritores vêm do texto técnico sobre a fabricação e os defeitos
  [nº 8, p. 9-26].
- Painel de consumidores, análise descritiva quantitativa ou outro método de levantamento de descritores: não
  encontrado nos incluídos.

## 2. Questões secundárias [F1.1.2]

**2.1 Estados e instituições.**
- Piauí, dois estudos: S001, UNIFSA e UNINASSAU, Teresina [nº 2, p. 1; p. 4]; S002, Universidade Federal do Piauí,
  Centro de Ciências Agrárias [nº 5, p. 1].
- Ceará, um estudo: S003, Embrapa Agroindústria Tropical, Fortaleza [nº 8, p. 3; p. 5]. É o único do Ceará; trata
  da cajuína do Nordeste, citando Ceará, Piauí e Rio Grande do Norte como regiões onde ela é apreciada "pelo seu
  sabor característico" [nº 8, p. 9], e registra que o trabalho já fora implementado pelo Sebrae "direcionado para o
  Estado do Piauí" [nº 8, p. 6].
- Origem da cajuína estudada: Piauí nos dois estudos com amostras (S001, 6 artesanais compradas em Teresina em
  2021 [nº 2, p. 4]; S002, 15 dos principais municípios produtores, safra de 1984 [nº 5, p. 1-2]). Nenhuma amostra de
  cajuína do Ceará foi analisada nos incluídos.
- O S001 cita que a cajuína "foi criada em 1930 pelo farmacêutico cearense Rodolfo Teófilo" (Silva Neto; Abreu;
  Paiva, 2009, citado) [nº 2, p. 3].

**2.2 Métodos de obtenção dos descritores.** Ver item 1: equipe de provadores treinados sem número informado (S002);
observação de cor, aspecto e aroma pelo método do Instituto Adolfo Lutz, sem avaliadores informados (S001); texto
técnico, sem avaliação (S003). Análise instrumental de aroma: não encontrada nos incluídos.

**2.3 Descritor ligado a composto de aroma.** **Não encontrado nos incluídos.** Nenhum estudo identifica compostos
voláteis. O que há:
- S003 liga descritores de sabor e cor a compostos não voláteis: taninos ("compostos fenólicos", "ácido tânico") ao
  "travo"/"adstringência" [nº 8, p. 11-12]; frutose, glicose e sacarose ao "sabor adocicado" [nº 8, p. 13]; ácidos
  orgânicos ao "sabor ácido ou 'azedo'" [nº 8, p. 13]; caramelização dos açúcares no tratamento térmico à
  "coloração e sabor característicos" e ao âmbar [nº 8, p. 23; p. 25]; relação °Brix/acidez à "sensação do sabor"
  [nº 8, p. 26].
- S002 liga a "coloração amarelo-escuro" ao "elevado teor de sólidos solúveis (Brix)" [nº 5, p. 5]; não liga o odor
  de cola a composto.
- S001 mede fenóis totais (2,22 a 11,88 µg/mL na Tabela 2 [nº 2, p. 10]) sem relacioná-los aos descritores.

## 3. Compostos voláteis relatados

**Não encontrado nos incluídos.** A única menção é um título nas referências do S003: Dias (1996), "compostos
voláteis majoritários em vinho de caju", sem uso no texto [nº 8, p. 31]. Consulta `rag_query` "compostos voláteis
cromatografia" (03/12): nenhum trecho sobre voláteis da cajuína.

## 4. Processo e aroma, como as fontes descrevem

- Clarificação: o S002 descreve a "colagem" com "cola de carpinteiro" [nº 5, p. 2] e relata "odor característico da
  cola" [nº 5, p. 1; p. 5]. O S003 recomenda gelatina alimentícia e chama o uso de cola de "atitude inescrupulosa"
  [nº 8, p. 17; p. 21]; diz que a cola originou o termo "colagem" e o nome "água-colada" [nº 8, p. 21]. As fontes não
  ligam uma coisa à outra; a ligação não é feita aqui.
- Tratamento térmico: o S003 atribui ao pré-aquecimento (80-90 °C, 30 min) "uma leve caramelização de açúcares e
  mudanças de sabor" [nº 8, p. 22] e ao banho-maria "o aparecimento de uma coloração e sabor característicos"
  [nº 8, p. 23]; o S002 descreve banho-maria de 60 minutos [nº 5, p. 2].
- Prensagem: prensagem rigorosa gera suco "mais adstringente ou 'travoso'" [nº 8, p. 10].

## 5. Mapa de cobertura do objetivo [F0.3.4]

| item do objetivo | resposta nos incluídos | estudos |
|---|---|---|
| rodas de aroma | não encontrado | — |
| léxicos ou perfis descritivos sensoriais | não encontrado | — |
| descritores de aroma | poucos e gerais: "aroma característico", "leve odor da fruta", "odor característico da cola" | S001, S002, S003 |
| descritores de sabor | vocabulário técnico: travoso, adstringente, doce, ácido/azedo, "sem gosto de caju" | S003 (S002: "pouco ácido") |
| compostos voláteis | não encontrado | — |
| métodos | observação pelo Instituto Adolfo Lutz; equipe de provadores treinados (número não informado); texto técnico | S001, S002, S003 |
| estado e instituição | Piauí (UNIFSA, UNINASSAU, UFPI); Ceará (Embrapa Agroindústria Tropical) | todos |
| Ceará destacado | uma fonte, técnica, sem amostras; nenhuma cajuína do Ceará analisada | S003 |
| descritor ligado a composto de aroma | não encontrado; só a compostos não voláteis | S003 |

Estudos mais citados neste mapeamento: S003 (vocabulário de sabor e ligação a compostos), depois S001 e S002
(avaliações sensoriais).
