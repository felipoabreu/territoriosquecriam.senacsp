# Painel Territórios Criativos SENAC SP · versão Delta

Painel de dados do Programa Territórios que Criam (Senac SP · Senac Sorocaba), **versão Delta** (dezembro de 2026). A versão Delta abre por padrão; o visual clássico fica disponível pelo botão no rodapé.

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
