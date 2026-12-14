# Painel Territórios Criativos SENAC SP

Painel de dados do **Programa Territórios que Criam** (Senac SP · Senac Sorocaba), versão **Beta** (dezembro de 2026). Reúne indicadores de economia criativa, território, regiões turísticas e educação para os 645 municípios paulistas, organizados pelo recorte territorial do Senac SP.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `painel-territorios-criativos`).
2. Envie **todo o conteúdo desta pasta** para a raiz do repositório (botão *Add file → Upload files*, arrastando os arquivos e as pastas `dados/` e `motor/`). Deixe `index.html` na raiz.
3. No repositório, abra *Settings → Pages*. Em *Build and deployment*, escolha *Deploy from a branch*, a branch `main` e a pasta `/ (root)`. Salve.
4. Em um ou dois minutos o endereço aparece no topo da mesma página (algo como `https://<usuario>.github.io/painel-territorios-criativos/`).

**Atenção:** no GitHub Pages o site é **público**: qualquer pessoa com o endereço consegue abrir o painel e baixar os arquivos de dados. Mesmo com o repositório privado, o site publicado continua aberto (em contas comuns do GitHub). Os dados do painel são de bases públicas e oficiais.

## Como está organizado

| Pasta / arquivo | O que é |
|---|---|
| `index.html` | A página do painel |
| `app.js`, `beta.js`, `boletim.js`, `boletim-dados.js` | Gráficos, tabelas, sínteses e boletim estratégico |
| `beta.css`, `boletim.css` | Visual do painel e do boletim |
| `dados/` | Os 39 conjuntos de dados (JSON) e o logotipo |
| `motor/` | O motor que carrega os dados e desenha o painel fora do Claude (d3 v7 incluído, sem dependência de internet externa) |

## Atualizar os dados

Basta trocar o arquivo correspondente em `dados/` mantendo o mesmo nome e a mesma estrutura de colunas. A lista de fontes e o filtro inicial estão em `motor/config.js`.

## Testar no computador

O painel precisa ser aberto por um servidor (abrir o `index.html` com dois cliques não carrega os dados). Com Python instalado: `python -m http.server` dentro desta pasta e, no navegador, `http://localhost:8000`.

## Créditos

Desenvolvimento: Senac Sorocaba · Gerente: Rodrigo Buzin Siqueira do Amaral · Técnico responsável: Felipo Abreu · Docentes mediadores: Giovanna Tegani e Filipe Lea Plaza · Apoios de área: Michelle Santos e Simone Gonçalves.

Licença: Creative Commons CC BY-NC-SA 4.0. Biblioteca d3 (ISC License, Mike Bostock).
