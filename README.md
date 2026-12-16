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
