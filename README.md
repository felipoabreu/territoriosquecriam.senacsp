# Painel Territórios Criativos SENAC SP · versão Echo

Painel de dados do Programa Territórios que Criam (Senac SP · Senac Sorocaba), **versão Echo** (dezembro de 2026). A versão Echo abre por padrão; o visual clássico fica disponível pelo botão no rodapé.

## Atualização de 16/12/2026 (primeira atualização do painel)
- INEP: IDEB 2025, indicadores de rendimento, AFD e ATU 2025 e Censo Escolar 2025 (versão 2). As matrículas de ensino médio no Estado caem 13,6% entre 2024 e 2025 nos dados oficiais; o número foi publicado como saiu, sem ajuste.
- Siconfi/DCA 2025 (prefeituras e Governo do Estado); série histórica em R$ de 2025 (IPCA médio anual).
- IBGE: estimativas de população 2026.
- PNAB Ciclo 2: novo cartão "Execução do objeto: editais vinculados ao PAR" (tabela do painel da PNAB, atualizada em 11/12/2026), com o novo arquivo par_exec.json.
- RAIS 2025 (vínculos ativos em 31/12/2025, via Base dos Dados): intensidade criativa por setor e território (intens_setor_mun.json) e ponte PNAD–RAIS (intens_ponte.json); a comparação passa a ser com 2024. Os valores de 2024 da nova extração conferem exatamente com os publicados antes.
- CNPJ (Receita Federal): conferido, sem mudança. O retrato mais recente aberto na Base dos Dados reproduz exatamente o de 11/01/2026 já usado no painel; os retratos posteriores são restritos ao plano pago.
- Mantidos nesta rodada: IDPEC (edição vigente), CEMPRE 2024, PIB 2023, Lei Rouanet (API do SALIC fora do ar na coleta).

- Novo box "#ParaSaber" no topo das abas Dados Territoriais, Ecossistema Criativo, Economia da Cultura e Dados Educacionais: mostra, para o território escolhido, o que subiu, caiu ou se manteve nesta atualização.

- Dados Territoriais: nova seção "Quem empreende no território" (donos de negócio, mulheres, pessoas negras, CNPJ e sinal da cultura), com dados do Censo 2022 (SIDRA 10261 e 10262), em empreend.js e empreend.json.

## Como substituir a versão publicada no GitHub
1. No repositório, clique em **Add file → Upload files**.
2. Selecione **todos os arquivos desta pasta** (sem subpastas: todos ficam soltos na raiz) e arraste para a página.
3. Clique em **Commit changes**. Os arquivos com o mesmo nome são substituídos.
4. Se o repositório tiver o arquivo `charlie.html` (protótipo anterior), apague-o: abra o arquivo, clique no ícone da lixeira e confirme.
5. Aguarde de 1 a 3 minutos e recarregue a página com Ctrl+F5.

O site no GitHub Pages é público: qualquer pessoa com o endereço abre o painel e pode baixar os arquivos de dados.

## Atualização de 17/12/2026 — bases do SNIIC (Cultura em Números 2026)

- Novo conjunto `sniic.json` (757 territórios) e novo script `sniic.js` (carregado depois de `empreend.js`).
- Economia da Cultura: SNC em perspectiva nacional; esforço orçamentário (% da RCL, faixas do SNIIC) e origem dos recursos (MSC: próprios, PNAB, LPG, demais); equipamentos e redes (museus, bibliotecas públicas, Pontos de Cultura, bens tombados); escolas públicas (materiais e profissionais, docentes de Artes).
- Ecossistema Criativo: formação superior presencial em artes, design e arquitetura (Censo da Educação Superior 2025) e nota de contexto sobre informalidade.
- O cadastro aberto do SNC continua o de fev/2026 (o arquivo publicado em mai/2026 tem a mesma data de atualização); o SNIIC usou a plataforma interna até ago/2026.
- Salas de cinema (OCA/Ancine) não entraram: o portal de dados abertos da Ancine recusou o acesso automatizado (HTTP 403).

- Formação técnica e tecnológica nas áreas criativas (`formtec.json`, `formtec.js`): cursos técnicos (Censo Escolar 2025) e tecnólogos presenciais (Censo da Educação Superior 2025) nos 13 segmentos da Firjan, ofertantes (Senac, Etec, Senai, IFSP, demais) e matrículas por 100 empregos formais do núcleo (CEMPRE 2024). TIC, Gastronomia, Marketing e Eventos incluídos, conforme decisão de 17/12/2026.

- 17/12/2026: bloco "Quem oferta" ganhou a lista nominal dos cursos técnicos criativos por instituição (formtec_cursos.json, Censo Escolar 2025, título do Catálogo Nacional de Cursos Técnicos). Totais por instituição conferidos com formtec.json.
- 17/12/2026: aba Dados Educacionais reorganizada (edu-org.js) e movida para depois de Dados Territoriais. Recebe a formação técnica e tecnológica e a formação superior (antes no Ecossistema Criativo) e o cartão de materiais e docentes de Artes nas escolas (antes na Economia da Cultura). Sequência: Panorama › Educação básica › Escola e cultura › Formação técnica › Formação superior › Da formação ao trabalho criativo (leitura integrada com indicadores do Ecossistema Criativo e da Economia da Cultura). As abas de origem mantêm uma nota com link para a nova localização.
- 18/12/2026: lista de cursos do bloco "Quem oferta" passou a mostrar, sob cada curso, as escolas que o oferecem (formtec_escolas.json: município, instituição, escola, curso, matrículas; Censo Escolar 2025, 1.065 escolas). Nome da escola conforme o cadastro do Censo (sem acentos na origem). Somas por curso e território conferidas com formtec_cursos.json (0 divergências).
- 18/12/2026: "Matrículas técnicas por núcleo e segmento criativo" passa a mostrar só cursos técnicos, com a parte do Senac destacada; tecnólogos foram para "Para quem quer conferir". A lista de instituições, cursos e escolas ganhou card próprio ("Instituições e cursos técnicos criativos ofertados"), abaixo dos dois cards.
- 18/12/2026: card "Instituições e cursos técnicos criativos ofertados" reorganizado em camadas: cartões por instituição (matrículas, participação, cursos, escolas, barra por núcleo, principal área), mapa de calor área criativa × instituição com detalhe ao clicar (cursos e escolas) e lista completa em "Para quem quer conferir".
- 18/12/2026: "Matrículas técnicas por núcleo e segmento" redesenhado em quatro painéis (um por núcleo Firjan), com total, peso no território e parte do Senac; barras por segmento dentro do núcleo; segmentos sem oferta aparecem em cinza. Os cards de núcleo e "Quem oferta" passam a ocupar a largura inteira.
- 18/12/2026: detalhe do cruzamento área × instituição passa a ficar recolhido em "Para quem quer conferir" (abre ao clicar numa célula).
- 18/12/2026: títulos dos indicadores ajustados (Matrículas em cursos técnicos de áreas criativas; Graduações tecnológicas em áreas criativas; % de participação do Senac na oferta formativa em setores criativos).
- 18/12/2026: indicadores "Matrículas fora da TI" e "Cursos técnicos em áreas criativas" com títulos e descrições reescritos.
- 18/12/2026: revisão dos textos automáticos das abas segundo o prompt do assistente (lacunas descritas como oportunidades de desenvolver competências; sem nomes de cursos; fonte e unidade de medida explícitas quando empresas e empregos aparecem juntos; comparação do município com região imediata e GO na leitura integrada da aba Educacional).
- 18/12/2026: leitura-ref.js — linha "Comparação do recorte" nas sínteses de Ecossistema, Cultura e Educação (município × região imediata, GO e Estado; unidade × GO e Estado; Estado × diferenças entre GOs); boletins ganham ficha de referência (aba, recorte, comparação, período, atualização, fontes) e página de limitações dos dados e indicadores para acompanhamento. beta.js expõe BOL_RTREG.
- 18/12/2026: boletins (Ecossistema, Cultura, Região Turística) no formato do prompt: título analítico específico, ficha de referência, síntese executiva, página de articulação entre dimensões com grau de evidência (antes dos caminhos para o Senac), limitações dos dados e indicadores para acompanhamento.
- 18/12/2026: boletins reorganizados em cinco partes numeradas e iguais nas três modalidades (1 Síntese executiva, 2 Leitura dos dados, 3 Articulação entre dimensões, 4 Perspectiva para o Senac, 5 Limites e acompanhamento), com renumeração das seções e dos fólios, indicadores-chave com barra território × Estado, cartões de articulação com selo de grau de evidência e fontes reunidas na última página.
- 18/12/2026: boletim Economia da Cultura — "Quem compõe o recorte" passou para a página da PNAB Ciclo 2 (diagramação compacta; listas de segmentos e territórios com os 5 principais); o boletim fica com uma página a menos.

## Dez/2026 — Canva de recomendações para composição de ofertas
- Novo arquivo `canva.js` (carregado pelo `index.html` depois de `leitura-ref.js`). Na aba Boletim estratégico, botão "Canva de ofertas" (`?bmod=canva`) e seletor de formato A4 (bolso) / A3 (oficina) (`&cvf=a3`).
- Uma página, 10 quadros em 4 grupos: leitura do território (1–4), proposta e capacidade (5–6), condições de realização (7–9), decisão (10); cabeçalho com recorte, GO, unidades e cobertura, bases, atualização, objetivo e selo; resumo executivo (abaixo no A4, coluna lateral no A3); rodapé com fontes.
- Paleta do boletim Economia da Cultura: território #004587, Estado/referência #F39200, grupos em #004587, #F39200, #5FB4E5 e #002E5D.
- Itens sem dado aparecem como "não informado" ou "a validar" (escutas, catálogo, capacidade instalada). Sem nomes de cursos; competências no formato "a oportunidade está em desenvolver competências em [área] orientadas a [necessidade]"; confiança alto/médio/baixo.
- Ajuste automático de página: se o conteúdo não couber, retira primeiro os itens de menor prioridade e devolve o que couber; a fonte nunca é reduzida (corpo ≥8 pt no A4 e ≥10 pt no A3).
- `beta.js`: aceita o modo `canva` no seletor de boletins. PDF: botão de impressão gera `Canva_Ofertas_<território>_<A4|A3>_<data>`.

## Dez/2026 — Aba "Oferta em Perspectiva" (Canva na horizontal)
- O Canva sai do Boletim estratégico e ganha aba própria, "Oferta em Perspectiva", ao lado do Boletim (`#oferta`). Links antigos com `?bmod=canva` abrem a nova aba.
- Recorte: o mesmo seletor do Boletim no eixo Ecossistema Criativo (Unidade Senac / Municípios atendidos pela unidade / Cidade). É um único controle que acompanha a aba aberta, então a escolha vale nas duas abas.
- Formato horizontal: A4 (297 × 210 mm, bolso) e A3 (420 × 297 mm, oficina). Faixa superior com os quadros 1–4; abaixo, três colunas: proposta e capacidade (5–6), condições de realização (7–9) e decisão (10) com o resumo executivo. PDF em página paisagem.
- Arquivos alterados: `index.html` (aba e painel), `canva.js`, `beta.js` (Boletim volta a ter três modalidades).

## Dez/2026 — Canva ajustado à tela do painel
- Na aba Oferta em Perspectiva, a página do Canva é reduzida proporcionalmente para caber inteira na largura e na altura da tela, sem rolagem. O ajuste é refeito ao trocar recorte, formato ou tamanho da janela.
- O PDF e a impressão seguem em tamanho real (A4 ou A3 horizontal). Arquivo alterado: `canva.js`.

- Correção: na impressão/PDF a página do Canva começa na margem esquerda (antes podia sair deslocada e cortada).

## Dez/2026 — Novo título: Canvas | Conexões Criativas
- Título do documento: "Canvas | Conexões Criativas"; subtítulo: recorte + "instrumento estratégico para pensar ofertas formativas e oportunidades locais". Título maior na horizontal (18 pt no A4, 26 pt no A3).
- Aba Oferta em Perspectiva: apresentação e rótulos atualizados; nome sugerido do PDF passa a Canvas_Conexoes_Criativas_<recorte>_<A4|A3>_<data>.pdf.
- Arquivos alterados: `canva.js`, `index.html`.

## Dez/2026 — Canvas: nova rodada analítica
- Cabeçalho sem selo; subtítulo "Análise preliminar para pensar ofertas formativas e oportunidades locais"; selos de Recorte (com o município selecionado), Unidade que atende, GO, Comparação e Atualização; bases no rodapé.
- Quadro 2: matrículas vigentes e abandono no ensino médio (dataset educacao) e hipótese sobre esse público potencial. Quadro 3: áreas de maior potencial com intensidade (QL), hipótese e oportunidade. Quadro 4: inferências, hipótese de trilha e oportunidade (escuta e documentação). Quadro 5: "Sugestão preliminar de oferta" com nota (*) sobre o catálogo. Quadro 6: participação do Senac nas matrículas e nos títulos técnicos criativos (formtec_cursos). Quadros 7 a 9: hipótese, oportunidade e documentação da demanda; quadro 8 renomeado "Acesso e desafios". Quadro 10: três perguntas e validação. Resumo executivo refeito.
- Etiquetas com cores por tipo (hipótese, oportunidade, documentação, inferência). Arquivos: `canva.js`, `index.html`.

## Dez/2026 — Capas dos boletins no padrão de Economia da Cultura
- Ecossistema Criativo: fundo sólido, selo e título nas mesmas medidas, nome do recorte no mesmo formato ("Área do Senac Sorocaba") e linha de fontes no lugar do subtítulo e do lema.
- Regiões Turísticas: título em duas linhas (30 pt), sem cortar o nome da região e as fontes.
- Arquivos: `leitura-ref.js`, `index.html`.

## Dez/2026 — Versão Echo (substitui a Delta)
- Tipografia institucional Senac: painel em Verdana (textos) e Arial (títulos e números de destaque); boletins e Canvas em Arial, com Verdana como alternativa. Barlow, Inter e Source Serif deixam de ser usadas. Arquivos: `base.css`, `beta.css`, `boletim.css`, `canva.js`, `leitura-ref.js`.
- Capa do boletim da Região Turística: título "Economia criativa na região turística" menor, como chamada, e nome da região em destaque (opção A).
- Pacote completo: Painel-Territorios-Criativos-SENAC-SP_Echo.zip, com todos os arquivos do site; substitui o pacote Delta.

## Dez/2026 — Echo: título e logo
- Título do painel em Arial Bold, numa linha só, com tamanho que acompanha a largura da tela.
- Logo do Senac embutido em `leitura-ref.js`: a marca aparece mesmo onde o arquivo `logo-senac.svg` não é servido (painel no Claude). Arquivos: `beta.css`, `index.html`, `leitura-ref.js`.

- Aba Oferta em Perspectiva: retirada a frase "Recomendação analítica: não aprova cursos, vagas ou investimentos" da apresentação. Arquivo: `index.html`.

- Canvas: retirado o aviso "não aprova cursos, vagas ou investimentos" dos rodapés A4 e A3. Ficha técnica: versão Echo (Beta, em teste). Arquivos: `canva.js`, `index.html`.

- Ficha técnica: versão "Echo · dezembro de 2026", sem "(Beta, em teste)", e apresentação da versão reescrita sem a menção à Beta. Arquivo: `index.html`.

- Retrato do território (abertura): frase sem data ("…em 318.504 estabelecimentos."). Arquivo: `app.js`.

- Ficha técnica: textos de bases e licença em 9 pt, com a mesma largura do quadro acima. Arquivo: `index.html`.

- Capas dos três boletins: título em branco em 26 pt. Arquivo: `leitura-ref.js`.

- Capas dos boletins: linha de fontes e nome do recorte limitados à área escura da capa, com quebra de linha equilibrada. Arquivos: `leitura-ref.js`, `index.html`.

- Capa da Região Turística: título branco e nome da região 20% menores (20,8 pt e 30,4 pt). Arquivo: `leitura-ref.js`.
