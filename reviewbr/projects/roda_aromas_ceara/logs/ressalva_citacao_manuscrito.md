# Ressalva do sistema: citação no manuscrito (vale até a manutenção)

Gravada em 03/12/2026, a pedido do Vicente: "mesmo que a manutencao nao seja feita por completo, a ressalva deve
entrar como informacao e log do sistema para poder seguir citando corretamente ainda nao se tenha feito
manutencao. caso travas nos impecam, vamos entender como seguir".

É limitação do sistema, não mudança do método: não vai ao `change_log.md` nem ao relato. Decisão em `REGISTRO.md`,
"Decisões", 03/12, E2; item no "Visto de passagem" de `.claude/maintenance/FILA.md`.

## O que o sistema faz hoje (conferido em 03/12/2026)

- A leitura (F5.5, skill `evidence-reading`) cita `[study_id, p.X]`, com X = página do arquivo PDF.
- A spec do método põe `study_id` ("Gerado pelo sistema") na tabela de características publicada (F8.2.1), e a
  conformidade do escopo conta essa coluna na cobertura do PRISMA-ScR, item 15.
- Nenhuma tool escreve o manuscrito nem converte rótulo em citação. Nenhuma trava exige `study_id` no texto: as
  travas da F8 conferem o funil (`validate_prisma_flow`) e a origem (`export_dataset`), não o formato da citação.
  Portanto nada impede citar corretamente; o risco é o rótulo passar por descuido.

## O que as normas pedem (conferido em 03/12/2026)

| norma | o que diz | onde se viu |
|---|---|---|
| PRISMA-ScR 2018, item 15 | "For each source of evidence, present characteristics for which data were charted and provide the citations." Pede a citação; não proíbe rótulo, mas rótulo não é citação | `.claude/standards/prisma-scr.json` (texto oficial, conferido contra o checklist oficial) |
| PRISMA-ScR 2018, item 17 | "For each included source of evidence, present the relevant data that were charted…" | idem |
| ABNT NBR 10520:2023 (citações) | sistema autor-data; na citação direta, página (ou localização) obrigatória; na indireta, opcional; autor em minúsculas, exceto sigla: "(Silva, 2007, p. 30)" | **guias de bibliotecas universitárias, não a norma** (a NBR é paga): UnB (BCE, fev. 2025), USP (FZEA, 2023), UFGD (2023), UFC (2025). Conferir no texto da norma ou no guia da revista escolhida |

A revista ainda não foi escolhida (preprint; revista é desejável). Se a revista tiver norma própria (Vancouver,
APA), ela prevalece sobre a ABNT; a regra abaixo continua valendo.

## Regra para o E3 (F7/F8) enquanto não houver manutenção

1. Nada do que o sistema nomeia entra no texto publicado, nas tabelas nem nos suplementos: `S001`–`S003`,
   `[nº X, p. Y]`, `study_id`, ids `W…` do OpenAlex como rótulo, "nº da planilha". Decisão do Vicente, 03/12: nem
   com apêndice que os resolva.
2. Cada fonte é citada por autor e ano no texto, com a referência completa na lista de referências; a tabela de
   características (PRISMA-ScR 15) traz a citação, não o rótulo.
3. Citação direta (palavras da fonte entre aspas) leva a **página impressa**. Conversão a partir da página do
   arquivo usada nos arquivos de trabalho:

   | rótulo de trabalho | fonte | página impressa |
   |---|---|---|
   | S001, nº 2 | Vieira et al., 2025, anais do 2º CICS | = página do PDF |
   | S001, nº 4 | Vieira et al., 2025, capítulo (Lestu) | página do PDF + 264 |
   | S002, nº 5 | Diniz e Rocha, 1988, B.CEPPA 6(1) | página do PDF + 7 |
   | S003, nº 8 | Abreu e Souza, 2004, Embrapa, Documentos 95 | = página do PDF |

   Os dois relatos do S001 são um estudo (decisão de 29/11): o texto cita o relato de onde a frase foi tirada.
4. Os arquivos de trabalho (`charting_F5.md`, `evidence_synthesis.md`, `comentarios_propostos.md`, desde 24/12 no histórico do git) mantêm os
   rótulos; servem à conferência e não são publicados.
5. Antes de fechar o manuscrito: buscar no texto final `S00`, `nº `, `study_id`, `W7`, `W1`, `W2` e conferir que
   não sobrou nenhum; conferir por amostra que cada página impressa bate com o original.
6. Se alguma trava recusar um passo por causa do formato da citação: parar, mostrar ao Vicente o texto da recusa e
   decidir com ele como seguir (frase dele acima). Nada se contorna.
