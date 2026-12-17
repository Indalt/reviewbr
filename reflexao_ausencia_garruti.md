# Reflexão metodológica — Ausência aparente de trabalhos de Garruti na busca e na triagem (`roda_aromas_ceara`)

**Data:** 01/12/2026  
**Base da análise:** exclusivamente o protocolo travado (`protocol.md`, v1.3), `PASSAGEM_GEMINI.md`, `RETOMAR.md` e `REGISTRO.md` (sem inspeção adicional das pastas de dados).

---

## O que a ausência (ou não visualização) de trabalhos da autora pode significar

### 1. Efeito direto do recorte terminológico da busca (`cajuína OR cajuina`)
- No protocolo travado (`F1.2` e `F1.4`), o produto foi definido **pelo uso expresso do termo**: todas as 12 fontes foram buscadas apenas com `cajuína` / `cajuina` (sem termos como *cashew apple juice*, *clarified cashew apple juice* ou *Anacardium occidentale*).
- Parte expressiva da produção brasileira em ciência de alimentos publicada em inglês estuda **pedúnculo de caju, suco integral ou suco de caju clarificado (por membranas/microfiltração, sem cozimento)** usando *cashew apple juice*, sem empregar a palavra portuguesa *"cajuína"* no título, no resumo ou nas palavras-chave indexadas.
- Se os estudos clássicos de aroma, olfatometria e voláteis da autora estiverem indexados sob *cashew apple juice* (suco/clarificado) sem o termo *"cajuína"*, eles ficaram fora **por desenho deliberado do protocolo**, e não por erro operacional — exatamente o limite declarado na seção *"Comentário sobre as bebidas clarificadas"* do `protocol.md`.

### 2. Coautoria ainda não visível apenas pelos títulos dos 11 pré-selecionados
- A lista operacional dos 11 registros que passaram para leitura de texto completo (`PASSAGEM_GEMINI.md`) exibe apenas os **títulos** (e, em planilhas resumidas, costuma-se notar sobretudo o primeiro autor, enquanto pesquisadoras seniores frequentemente assinam como última autora/orientadora).
- Entre os 11 títulos que chegaram ao texto completo há trabalhos diretamente ligados ao perfil de pesquisa da Embrapa Agroindústria Tropical (por exemplo, o nº 1, *"Changes in Cashew Apple Juice Flavor after Tangential Microfiltration Process"*, e comunicados/documentos técnicos sobre cajuína como os nº 8, 9 e 10). Portanto, a autora pode **já constar como coautora** em um ou mais dos 11 registros, o que aparecerá na extração completa de autoria (etapa F5).

### 3. Limite de cobertura indireta de `Alice` e `Infoteca-e` via agregador (Emenda 1)
- Como `Embrapa — Alice` e `Embrapa — Infoteca-e` bloquearam coleta automatizada direta (`robots.txt` / HTTP 403), a Emenda 1 congelou a rota de ambas via agregador **Oasisbr** filtrado por rede (`EMBR`: 11 registros; `EMBRAPA-9`: 6 registros; além da Oasisbr inteira na Emenda 2, com 2997 registros).
- Conforme o limite declarado na própria Emenda 1, documentos técnicos, boletins de pesquisa, capítulos de livro ou anais depositados na Embrapa que **não estejam agregados na Oasisbr** (ou cujos metadados na Oasisbr tragam apenas título curto sem o termo ou sem resumo completo) não entram por essa rota, salvo se indexados em Scopus, Web of Science, FSTA, SciELO (`10.1590`) ou OpenAlex.

### 4. Exclusão correta pelos critérios estritos da triagem (F4)
Mesmo quando um trabalho da autora contém *"cajuína"* e entra nos 5446 registros únicos da F3, há três filtros legítimos do protocolo que podem tê-lo retido:
1. **Camada mecânica por palavras (`5446 → 743`, 4703 excluídos):** se o registro possuía resumo indexado, mas tratava de processamento, estabilidade ou físico-química sem nenhum dos 21 termos sensoriais/voláteis do protocolo (`aroma*`, `sabor*`, `sensor*`, `volát*`, `descritor*`, `perfil`, etc.), saiu antes da leitura humana (registros sem resumo — 210 casos — não saíram aqui).
2. **Critério de produto ou de conceito na leitura humana (`743 → 11`, 732 excluídos):** o protocolo (`F1.3.2.1`) exclui tanto **outros produtos do caju** (suco, néctar, polpa, fermentados, pedúnculo *in natura*) quanto estudos de cajuína restritos a **aceitação hedônica / preferência**, sem descritores de aroma/sabor nem compostos voláteis.
3. **Lote dos 64 de procedência não confirmada (`desvio-3`):** nos 64 registros cujo link não abriu ou não conferiu, o julgamento dos dois revisores teve de se apoiar apenas na descrição da planilha; se algum registro tinha metadados incompletos na origem, a evidência sensorial pode não ter aparecido ali.

### 5. Significado científico principal: confirmação da própria lacuna do estudo
- Se uma das maiores especialistas em análise sensorial e compostos voláteis de caju do país concentrou seus estudos descritivos/voláteis em **pedúnculo, suco de caju integral, clones ou suco clarificado**, sem publicar uma **roda de aromas ou léxico descritivo específico da cajuína tradicional (cozida/caramelizada)** — ou restringindo a cajuína a testes afetivos/aceitação —, essa ausência **não enfraquece a revisão: ela é o próprio resultado empírico central do Artigo 1**.
- Demonstra que o conhecimento sensorial avançado do caju desenvolveu-se ao redor do pedúnculo e dos sucos clarificados/industriais, permanecendo aberta a lacuna de um instrumento descritivo próprio para a cajuína artesanal/tradicional (tese de abertura do Artigo 2).

---

## Consequência prática dentro das regras do protocolo travado

1. **Não alterar nem reabrir a busca por nome de autora:** buscar por autor violaria o protocolo travado (`RV-01` / `RV-07`).
2. **Checar coautoria nos incluídos (passo `E1a` / F5):** ao extrair `referencia_completa` e `instituicao_origem` dos estudos incluídos, verificar se a autora já figura entre os coautores.
3. **Usar a via já prevista em "Outros métodos" (`protocol.md`, PRISMA-S S5):** o protocolo travado prevê expressamente a **conferência das listas de referências das fontes incluídas**. Se houver estudo elegível de cajuína da autora citado pelos incluídos que tenha escapado à indexação, essa é a porta metodológica legítima para identificá-lo.
4. **Tratar na Discussão como contexto (`passo E2` / `E3a`):** caso as publicações de descritores e voláteis da autora sejam sobre *suco de caju / suco clarificado / pedúnculo* (fora do critério de inclusão de produto), elas entram exatamente onde o protocolo determinou em 15/11/2026: na **Discussão, como contexto do debate científico**, contrastando a maturidade sensorial da literatura do suco de caju com a lacuna específica da cajuína.