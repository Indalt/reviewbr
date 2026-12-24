# F7 — Síntese descritiva (arquivo de trabalho, não se publica)

Feita pelo assistente (Claude Opus 5.5) em 03/12/2026, passo E3, a partir de `04_extraction/charting_F5.md` (F5,
conferida pelo Vicente) e `04_extraction/evidence_synthesis.md` (F5.5). Tipo de síntese: **descritiva, por
mapeamento**, sem meta-análise (protocol.md, "Síntese, F7"; spec do método: F7.3, certeza da evidência, não se
aplica). Nenhuma avaliação crítica das fontes (condição `avaliacao_critica` = "não").

Este arquivo guarda a ancoragem de cada afirmação do manuscrito: rótulo de trabalho → citação publicada → página
impressa. Mantém os rótulos (regra 4 de `logs/ressalva_citacao_manuscrito.md`); o manuscrito não os tem.

## 1. Conversão rótulo → citação (ressalva, regra 3)

| rótulo de trabalho | citação no manuscrito | página impressa |
|---|---|---|
| S001, nº 2 (anais) | Vieira et al. (2025a) | = página do PDF |
| S001, nº 4 (capítulo) | Vieira et al. (2025b) | página do PDF + 264 (capítulo nas p. 269-282) |
| S002, nº 5 | Diniz e Rocha (1988) | página do PDF + 7 (artigo nas p. 8-12) |
| S003, nº 8 | Abreu e Souza (2004) | = página do PDF (conferido: a numeração impressa das p. 10-34 coincide com a do arquivo) |

## 2. Contagens da síntese (todas dos arquivos da F5, nenhuma do funil)

| dimensão | resultado | fontes |
|---|---|---|
| estudos / relatos incluídos | 3 estudos, 4 relatos | funil: `compute_flow_counts` (included = 4 relatos); estudos pela decisão de 29/11 (nº 2 e 4 = um estudo) |
| tipo de documento | 1 trabalho completo em anais + o mesmo texto como capítulo (S001); 1 artigo em periódico (S002); 1 documento técnico (S003) | CSV, coluna `tipo_documento` |
| ano | 1988, 2004, 2025 | CSV |
| estado | Piauí 2 (S001, S002); Ceará 1 (S003) | charting, "Estado e instituição" |
| instituição | UNIFSA e UNINASSAU (S001); UFPI (S002); Embrapa Agroindústria Tropical (S003) | idem |
| origem das amostras | Piauí nos dois com amostras: 6 (S001, 2021) e 15 (S002, safra 1984); S003 sem amostras | charting, "Origem da cajuína" |
| método sensorial | observação de cor, aspecto e aroma pelo Instituto Adolfo Lutz, sem avaliadores informados (S001); equipe de provadores treinados, número não informado (S002); nenhum (S003) | charting, "Método" |
| roda ou léxico | 0 de 3 | charting |
| compostos voláteis | 0 de 3 | charting; `rag_query` de 03/12 |
| descritor ligado a composto de aroma | 0 de 3; ligação a compostos não voláteis só no S003 (e cor ↔ Brix no S002) | charting |

## 3. Ancoragem de cada citação direta do manuscrito

Todas conferidas no texto de `04_extraction/fulltext/` em 03/12/2026 por script de busca literal, página a página
(espaços e quebras normalizados); a coluna "PDF" é a página onde o trecho está.

| trecho | rótulo | PDF | citação publicada |
|---|---|---|---|
| "avaliou-se cor, aspecto e aroma" | nº 2 | 4 | Vieira et al., 2025a, p. 4 |
| "observadas em recipientes de vidro transparente, sob luz natural" | nº 2 | 4 | 2025a, p. 4 |
| "cajuínas artesanais produzidas no Piauí e comercializadas na capital" | nº 2 | 4 | 2025a, p. 4 |
| "suco de caju clarificado" | nº 2 | 3 e 4 | 2025a, p. 4 |
| "límpidas, sem fragmentos"; "tons de amarelo claro ao amarelo âmbar" | nº 2 | 6 | 2025a, p. 6 |
| "aroma característico da bebida, com leve odor da fruta" | nº 2 / nº 4 | 7 / 12 | 2025a, p. 7 / 2025b, p. 276 |
| "foi criada em 1930 pelo farmacêutico cearense Rodolfo Teófilo" | nº 2 | 3 | 2025a, p. 3 |
| "sabor ácido e tânico" | nº 2 | 2 | 2025a, p. 2 |
| "causam perda de sabor"; "define o aroma e o aspecto visual" | nº 2 | 7 | 2025a, p. 7 |
| "forte odor característico da cola" | nº 5 | 1 | Diniz e Rocha, 1988, p. 8 |
| "quinze amostras de cajuína adquiridas nos principais municípios produtores do Estado do Piauí" | nº 5 | 1 | 1988, p. 8 |
| "critérios subjetivos de avaliação através de equipe de provadores treinados" | nº 5 | 2 | 1988, p. 9 |
| "cola de carpinteiro" | nº 5 | 2 | 1988, p. 9 |
| "estabeleceu-se o perfil da cajuína" | nº 5 | 3 | 1988, p. 10 |
| "algumas amostras apresentaram odor característico da cola" | nº 5 | 5 | 1988, p. 12 |
| "a cajuína é considerada um suco pouco ácido"; "coloração amarelo-escuro"; "partículas sólidas em suspensão" | nº 5 | 5 | 1988, p. 12 |
| "direcionado para o Estado do Piauí" | nº 8 | 6 | Abreu e Souza, 2004, p. 6 |
| "é um produto bastante apreciado pelo seu sabor característico" | nº 8 | 9 | 2004, p. 9 |
| "coloração âmbar e um sabor característico"; "adstringente ou 'travoso'" | nº 8 | 10 | 2004, p. 10 |
| "o sabor e o aroma característicos do caju" | nº 8 | 11 | 2004, p. 11 |
| "travo do caju"; "sensação de enrugamento"; "sensação 'arenosa' na garganta"; "bastante doce"; "bastante ácida" | nº 8 | 12 | 2004, p. 12 |
| "sabor bem agradável, nem muito doce nem muito ácida"; "sabor ácido ou 'azedo'" | nº 8 | 13 | 2004, p. 13 |
| "sabor de cloro" | nº 8 | 16 | 2004, p. 16 |
| "atitude inescrupulosa"; "água-colada"; "coloração de vinho branco" | nº 8 | 21 | 2004, p. 21 |
| "uma leve caramelização de açúcares e mudanças de sabor"; "perdas de vapor e aromas" | nº 8 | 22 | 2004, p. 22 |
| "o aparecimento de uma coloração e sabor característicos" | nº 8 | 23 | 2004, p. 23 |
| "âmbar ou marrom transparente"; "Cajuína sem gosto de caju" | nº 8 | 25 | 2004, p. 25 |

Correções de página em relação aos arquivos da F5 (que dão intervalos): "travo do caju", "sensação de
enrugamento" e "arenosa" estão na p. 12 (o charting dá "p. 10-12"); "sabor bem agradável…" na p. 13; "âmbar ou
marrom transparente" na p. 25; "atitude inescrupulosa" na p. 21; "coloração âmbar e um sabor característico" na
p. 10. Nenhum dado muda.

## 4. O que a síntese não encontrou, com os controles

- Roda de aromas, léxico ou perfil descritivo sensorial: nenhum nos 3 estudos. Controle: cada fonte da busca teve
  controle positivo registrado (`logs/search_log_prisma_s.csv`, coluna `Filter`, campo "controle positivo"); a
  camada por palavras usou `roda`, `wheel`, `léxico`, `lexicon`, `descritor*`, `descriptor*`, `perfil`, `profile`.
- Compostos voláteis: nenhum; `rag_query` "compostos voláteis cromatografia" (03/12) sem trecho sobre voláteis da
  cajuína.
- Cajuína do Ceará analisada: nenhuma.
- Fora da síntese por não recuperado: 1 relato (Holanda et al., 2019, dados do registro); nada se supõe sobre ele.

## 5. Pendências que a síntese não resolve (para o Vicente)

1. **"Outros métodos" do protocolo não executado:** o protocolo manda conferir as listas de referências das fontes
   incluídas, registradas como "outros métodos" no fluxograma (PRISMA-S S5). O funil da tool dá `identified_other`
   = 0 com `01_raw/other_records.json` ausente ("verificar — RV-03"). Não há registro dessa conferência no
   `REGISTRO.md`. Fazer (passo próprio) ou declarar como desvio: decisão do Vicente.
2. **Contagem do uso do nome "cajuína" por outros produtos** (protocolo, F1.3.2.1: "contados e anotados como uso do
   termo, para a discussão"): não há contagem registrada; as planilhas só guardam "não" na pergunta (a), que junta
   refrigerante, ingrediente e outros. Fazer ou declarar: decisão do Vicente.
3. Comentários da discussão (`notas_para_o_artigo.md`, parte C): nenhum escolhido; o lugar está marcado no manuscrito.
