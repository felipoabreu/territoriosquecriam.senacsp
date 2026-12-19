(() => {
  // ===== Rastreabilidade e regras de comparação do prompt do assistente =====
  // 1) linha "Comparação do recorte" abaixo das sínteses das abas (município × região imediata, GO e Estado; unidade × GO e Estado; GO × Estado e demais GOs)
  // 2) boletins: ficha de referência (aba, recorte, comparação, período, atualização, fontes) e página de limitações e indicadores para acompanhamento
  if (!window.dash || document.getElementById('lr-css')) return;
  document.head.insertAdjacentHTML('beforeend', '<style id="lr-css">'
    + '.lr-cmp{margin:.35rem 0 .2rem;padding:.45rem .75rem;border-left:3px solid var(--senac-azul,#005594);background:#f3f7fb;border-radius:0 6px 6px 0;font-size:var(--cds-font-size-caption,.86rem);line-height:1.5;max-width:62rem}'
    + '.lr-cmp b{font-variant-numeric:tabular-nums}.lr-cmp .k{font-weight:700;color:var(--senac-azul,#005594);margin-right:.3rem}'
    + '.lr-ficha{width:100%;border-collapse:collapse;font-size:9pt;margin:2mm 0 4mm}.lr-ficha th{width:34%;text-align:left;vertical-align:top;padding:1.6mm 2mm;color:#0b3d6e;background:#f2f6fb;border-bottom:1px solid #dde5ee}'
    + '.lr-ficha td{padding:1.6mm 2mm;border-bottom:1px solid #e6ebf1;vertical-align:top;line-height:1.4}.lr-fontes{margin:0;padding-left:4mm;font-size:8.2pt;line-height:1.4}.lr-fontes li{margin:.4mm 0}'
    + '.lr-lim{margin:0 0 3mm;padding-left:4mm;font-size:9pt;line-height:1.45}.lr-lim li{margin:1mm 0}.lr-ind{width:100%;border-collapse:collapse;font-size:8.8pt}.lr-ind th,.lr-ind td{padding:1.4mm 2mm;border-bottom:1px solid #e6ebf1;text-align:left;vertical-align:top}'
    + '.lr-ind th{color:#0b3d6e;background:#f2f6fb}.lr-ind td.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.lr-nota{font-size:8pt;color:#5a6472;margin-top:2mm}'
    + '.lr-tit{font-size:16pt;line-height:1.2;color:#0b3d6e;margin:0 0 2.5mm;max-width:170mm;font-weight:800}.lr-sint{margin:1mm 0 0;padding-left:4mm;font-size:9.4pt;line-height:1.48}.lr-sint li{margin:1.4mm 0}.lr-art{display:grid;gap:3mm;margin-top:2mm}.lr-art-i{border-left:3px solid #0b3d6e;padding:1mm 0 1mm 3mm}.lr-art-i h4{margin:0 0 1mm;font-size:10pt;color:#0b3d6e}.lr-art-i p{margin:0;font-size:9.2pt;line-height:1.45}.lr-art-i p.g{margin-top:1mm;font-size:8.2pt;color:#5a6472;font-style:italic}'
    + '.lr-num{font-family:var(--bol-cond,Arial,sans-serif);font-weight:800;font-size:9pt;letter-spacing:.06em;text-transform:uppercase;color:var(--lj,#e8771e);margin:0 0 1.2mm}'
    + '.lr-kick{font-size:8.6pt;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--az-vivo,#1f78c1);margin:0 0 1.5mm}.lr-chips{display:flex;flex-wrap:wrap;gap:1.6mm;margin:0 0 4mm}.lr-chips span{font-size:7.8pt;background:#eaf1f8;border-radius:3mm;padding:.8mm 2.6mm;color:#23364d}.lr-chips b{color:#0b3d6e}'
    + '.lr-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin:0 0 4mm}.lr-kpi{background:#fff;border-top:3px solid #0b3d6e;border-radius:1.5mm;padding:2.4mm 2.6mm;box-shadow:0 .3mm 1mm rgba(0,0,0,.06)}.lr-kpi .l{font-size:7.8pt;font-weight:700;color:#0b3d6e;text-transform:uppercase;letter-spacing:.03em}.lr-kpi .v{font-size:17pt;font-weight:800;color:#0b3d6e;line-height:1.1;margin:1mm 0 .4mm;font-variant-numeric:tabular-nums}.lr-kpi .s{font-size:7pt;color:#5a6472;min-height:6mm;line-height:1.25}'
    + '.lr-kpi .b{height:1.6mm;background:#eef1f5;border-radius:1mm;margin-top:1.2mm;overflow:hidden}.lr-kpi .b i{display:block;height:100%;background:#0b3d6e}.lr-kpi .b.e i{background:#e8771e}.lr-kpi .r{font-size:7pt;color:#b45f13;margin-top:.6mm}'
    + '.lr-h4{font-family:var(--bol-cond,Arial,sans-serif);font-weight:800;font-size:10.5pt;text-transform:uppercase;letter-spacing:.03em;color:#0b3d6e;margin:3.5mm 0 1.5mm;border-bottom:1.5px solid #d5e0eb;padding-bottom:.8mm}.lr-porque{margin-top:3mm;background:#0b3d6e;color:#fff;border-radius:2mm;padding:2.6mm 3.4mm;font-size:9.2pt;line-height:1.45}.lr-porque b{color:#ffb672;margin-right:1.2mm;text-transform:uppercase;font-size:8.2pt;letter-spacing:.04em}'
    + '.lr-intro{font-size:9pt;color:#3d4a5a;margin:0 0 3mm}.lr-art{grid-template-columns:1fr 1fr}.lr-art-i{background:#fff;border-left:0;border-top:3px solid #0b3d6e;border-radius:1.5mm;padding:2.6mm 3mm;box-shadow:0 .3mm 1mm rgba(0,0,0,.06)}.lr-art-i.assoc{border-top-color:#e8771e}.lr-art-i.hip{border-top-color:#8a94a3}.lr-badge{display:inline-block;font-size:6.8pt;font-weight:800;text-transform:uppercase;letter-spacing:.05em;padding:.4mm 1.8mm;border-radius:2mm;margin-bottom:1.2mm;background:#e3edf8;color:#0b3d6e}.lr-badge.assoc{background:#fde9d8;color:#b45f13}.lr-badge.hip{background:#eceff3;color:#4d5867}'
    + '.lr-fp{font-size:7.6pt;line-height:1.4;color:#4d5867;margin:0}'
    + '.bol-page.lr-vazia{display:none!important}.lr-merge .rt-sec{margin-bottom:2.5mm}.lr-merge .rt-tab th,.lr-merge .rt-tab td{padding-top:1.1mm!important;padding-bottom:1.1mm!important}.lr-merge .rt-cards{margin:2.5mm 0}.lr-merge .rt-card{padding:2.6mm 3mm!important}.lr-merge .rt-num{font-size:19pt!important;line-height:1.05!important;margin:.6mm 0!important}.lr-merge .rt-txt{font-size:7.8pt!important}.lr-merge .rt-nota{display:none}.lr-merge .rt-h4{margin:2.5mm 0 1.5mm!important;font-size:11pt!important}'
    + '.lr-merge .rt-dupla{gap:3mm!important}.lr-merge .rt-dupla tbody tr:nth-child(n+6){display:none}.lr-merge .rt-dupla td{font-size:8pt!important}.lr-merge .rt-cap{margin:1mm 0 0!important;font-size:6.8pt!important}'
    + '.lr-sec-mini{margin:6mm 0 2mm!important;gap:2.5mm!important}.lr-sec-mini .rt-ic{width:7mm!important;height:6.5mm!important;font-size:9pt!important}.lr-sec-mini h3{font-size:13pt!important}.lr-sec-mini .rt-sub2{font-size:8pt!important}.lr-merge [data-draw="bolc-tab4"] td,.lr-merge [data-draw="bolc-tab4"] th{font-size:7.8pt!important;padding-top:.9mm!important;padding-bottom:.9mm!important}.lr-merge [data-draw="bolc-tab4"] td:first-child{white-space:nowrap}.lr-merge [data-draw="bolc-tab4"] .rt-bar,.lr-merge [data-draw="bolc-tab4"] i{margin-top:.4mm}'
    + '.lr-merge .lr-inl .rt-bcel{display:flex;align-items:center;gap:2mm}.lr-merge .lr-inl .rt-bcel .rt-bv{flex:none;min-width:17mm}.lr-merge .lr-inl .rt-bcel .rt-tr{flex:1;margin:0!important;display:block}.lr-merge .rt-tab td{line-height:1.2!important}.lr-merge .rt-num{font-size:16pt!important}.lr-merge .rt-rot{margin-bottom:.4mm!important}.lr-merge .rt-selo{margin-top:1.2mm!important}'
    + '#bol-p1 .hero.rt-hero{background:var(--bz-esc,#002E5D)!important;height:112mm!important}#bol-p1 .rt-hero .rt-pill{margin-top:14mm!important}#bol-p1 .rt-hero .rt-h1,#bolc-p1 .rt-hero .rt-h1{font-size:26pt!important;margin:3mm 0 2.5mm!important}'
    + '#bol-p1 .rt-reg{font-size:21pt!important;text-transform:none!important}#bol-p1 .rt-reg[data-tam="m"]{font-size:17pt!important}#bol-p1 .rt-reg[data-tam="p"]{font-size:14pt!important}#bol-p1 .rt-sub{display:none!important}#bol-p1 .rt-src{margin-top:1.2mm!important;font-size:7pt!important;max-width:122mm!important}'
    + '.rt-capa .rt-hero .rt-src,#bol-p1 .rt-hero .rt-src{max-width:96mm!important;text-wrap:balance;line-height:1.4!important}.rt-capa .rt-hero .rt-reg,#bol-p1 .rt-hero .rt-reg{max-width:104mm!important;text-wrap:balance}'
    + '#bolrt-p1 .rt-hero .rt-h1{font-size:20.8pt!important;color:#fff!important;letter-spacing:.04em;line-height:1.1!important;margin:3mm 0 1.5mm!important;max-width:125mm!important}#bolrt-p1 .rt-hero .rt-reg{font-size:30.4pt!important;font-weight:800!important;color:var(--ac,#5FB4E5)!important;text-transform:none!important;line-height:1.02!important;max-width:120mm!important}#bolrt-p1 .rt-hero .rt-reg[data-tam="m"]{font-size:25.6pt!important}#bolrt-p1 .rt-hero .rt-reg[data-tam="p"]{font-size:21.6pt!important}'
    + '</style>');

  // logo do Senac embutido: garante a marca mesmo onde o arquivo logo-senac.svg não é servido (painel no Claude)
  const LOGO_SENAC = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgdmlld0JveD0iMCAwIDY1Mi44ODMzNiAzODIuNzU0NyIgd2lkdGg9IjY1Mi44ODMzNiIgaGVpZ2h0PSIzODIuNzU0NyIgaWQ9InN2ZzIiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC01Ni40MTU0NTgsLTI4My44NDE5OCkiIGlkPSJsYXllcjEiPjxnIHRyYW5zZm9ybT0ibWF0cml4KDMuNTQzMzA3LDAsMCwzLjU0MzMwNywyMi44OTc5LC0zNy41MDAxMzcpIiBpZD0iZzMwMTQiIHN0eWxlPSJmaWxsLXJ1bGU6ZXZlbm9kZCI+PGcgaWQ9IkxheWVyX3gwMDIwXzEiPjxwYXRoIGQ9Im0gMTQ0LjgxOSwxODAuOTAzIGMgMi4wNDc2LC0wLjIwNTYgNC4wNDExLC0wLjE5NTMgNi4wOTM3LC0wLjA3NTMgMi42MzczLDAuMTU0IDMuNzg3NCwtMC4zNzE2IDMuMTU4NywyLjg5MDMgLTAuNjE5NSwzLjIxNDEgLTMuMzYxNyw1LjE5NDIgLTYuNDIxNCw1Ljg0MzEgLTkuNTU5LDIuMDI3MyAtMTQuMDI4NSwtNy41MzQgLTIuODMxLC04LjY1ODEgeiBNIDY4LjMyMTIsMTY3LjUzNTggYyA4LjUyODIsLTEuNDM1MiAxMS41NzgzLDcuNDg4NiA5Ljg0OTgsNy42NTg0IC0wLjk2NjksMC4wOTUgLTEwLjkzOTksLTAuMDIxNSAtMTIuODg4NiwtMC4wMjE1IC00LjQ5MTcsLTFlLTQgLTQuNTIxOSwwLjQyNzEgLTMuNzg3NSwtMS42NjY3IDEuMTUwMiwtMy4yNzg4IDMuMzU2MiwtNS4zODY0IDYuODI2MywtNS45NzAyIHogbSA0Ny4yNTUyLDkuMTAxOSAwLjAwOSwxOS44NDU2IDExLjc5MDQsMC4wMTUyIDAuMTMwOSwtNy44Mzk0IDAuMjMwNCwwLjYyMzQgYyAyLjUwMDYsOC40ODM0IDE2LjU2MjIsOS42OTg5IDIzLjQyNjksNS4zNjAxIGwgMi44MTQ1LC0xLjg3NzIgMC4wNTQsMy43MjA3IGMgMy4zNzUzLC0wLjA0OSA3Ljg5MzksMC4wNzM4IDExLjM5MzIsMC4xMDggbCAwLjA4ODYsLTE0LjgxNDQgYyAwLjEwMzgsLTAuMDg5MyAxLjQxODksNy4xNDUxIDEwLjA4ODUsMTIuMzUwOSA1LjI0MzYsMy4xNDg1IDEyLjAyNjIsNC42OTU0IDE4LjExNDgsNC4zNTc4IGwgMCwtOC43ODg2IGMgLTIxLjU1ODYsLTAuMDI4OCAtMjAuMjE3LC0yNy4xODU5IDAsLTI2LjQ3NTcgbCAwLC04LjgwOTYgYyAtOC45OTAzLC0wLjA5NDEgLTE4LjgwNzcsMi40ODI0IC0yNC41OTQ3LDkuODc4NCAtMi4yODY1LDIuOTIyMyAtMi41MzkzLDQuMTk3OSAtMy44NjAxLDcuNTc5MiAtMC44NTU1LC0yLjM2NDggLTAuNTUzNCwtMy41NTU5IC0yLjE4NzcsLTYuMDMyOSAtMS4xNjM0LC0xLjc2MzQgLTIuNTAxMSwtMy4wOTE2IC00LjM3MjIsLTQuMTEyMSAtNC45ODc3LC0yLjgxMDcgLTguOTMwMSwtMi4zMTA3IC0xNC41NjkxLC0yLjI2NjQgbCAtMC4wMSw4LjYyNTEgYyAyLjQ4NTUsMC4wODkxIDQuNzY2OCwtMC4wNDMyIDYuOTQzNiwxLjI4MzYgMi4xMDMxLDEuMjgxOCAyLjk5MzcsMy4xMDk4IDIuODYyOSw1LjEyOTkgLTAuMzg3OCwwLjE1MjQgLTYuOTc5MSwtMC40NDY4IC04LjExMTIsLTAuNDY4OCAtMi44ODc3LC0wLjA1NjMgLTUuNDU2NSwwLjIxOSAtOC4zMzY0LDAuNTgyNCAtNC44NjUyLDAuNjEzOCAtOC4xMDYzLDMuMTEyIC05LjkxNzcsNy44MDYzIC0wLjY4MzMsLTAuNTExIDMuNjY0NiwtMjAuMDE1MyAtMTQuOTk4OCwtMjIuNzQ2NyAtNS4yMTcsLTAuNzYzNiAtMTEuMzQzNywtMC4yMjI0IC0xNS43OTkyLDIuNzY0MyAtMy41Nzc2LDIuMzk4MSAtNi4wOTc1LDYuMTYwMyAtNy4xMzA4LDExLjc5MzIgLTAuMjQ5LC0wLjE1ODQgLTAuODY5MiwtMy4xODE5IC0xLjA2NDMsLTMuNjg0MiAtMy40NDc3LC04Ljg4MDEgLTEyLjIyNzMsLTEyLjU0NDUgLTIxLjUwOTMsLTExLjM4NjYgLTguNjg4OCwxLjA4NCAtMTUuOTYxNSw3LjE2ODggLTE3LjI5ODksMTUuNjM0OCBsIC0wLjUzNjksMy43MzQ1IGMgLTAuODk4MywtMC43MzE1IC0xLjA3MTksLTEuNzM3MiAtMy44NTQsLTMuMzcxNiAtMS42MDEsLTAuOTQwNyAtMy4zNDQ5LC0xLjY1MjMgLTUuMTAwNiwtMi4yNTExIC0zLjg1NzksLTEuMzE2IC03LjkyMTUsLTEuODk5NiAtMTEuODQzNiwtMi45ODc1IC0xLjUxNjUsLTAuNDIwNiAtMy45MTA3LC0xLjE1MiAtNC43ODE4LC0yLjU1MjEgLTEuMTA5MSwtMS43ODI4IC0wLjMwNSwtNC4wMjkzIDEuNDEyOSwtNC45OTMyIDMuODAyMSwtMi4xMzMgOC41ODk2LC0wLjU4MDkgMTIuNTU3MSwwLjIwNjQgbCAtMC4wMjM5LC05LjI5NTIgQyAxMC44NCwxNDkuMDA0OSA4LjA3OSwxNjcuMDY3MyAxMy44MzcsMTczLjQ5MjkgYyA1Ljc0OTUsNi40MTYyIDE5Ljg3NTEsNS45NzExIDI0LjEzMzIsOS4zNTI0IDEuNzkzMiwxLjQyMzkgMS40Nzk1LDQuMjk1NiAtMC4zMzE1LDUuNjUwNyAtMS44MDIzLDEuMzQ4NSAtNC44MDgxLDEuNTI5MyAtNi45Nzg3LDEuNDc4MSAtNC45MjYzLC0wLjExNjQgLTguNDc5MiwtMS42NDA0IC0xMi41NjcyLC00LjIxNDEgLTIuMDczNywtMS4zMDU2IC0xLjMwMjgsLTEuOTAxMyAtNC41OTcyLDEuNDg2NSBsIC00LjAzNjIsNC4yOTM4IGMgMC40NDY1LDEuMzQzIDguMjg5NSw0LjgxMTIgOS45MzYxLDUuMzU3MyA4LjgxLDIuOTIxOCAyNC4zNDM3LDMuMTMzMiAyOS43OTQzLC01LjYxMjYgMS4xNzI4LC0xLjg4MTcgMS4zNTUxLC0zLjI1ODcgMS44NjI1LC01LjM1MyAyLjQ1MzksMy40ODQ3IDIuNzUsNS41OTc3IDguMTE5LDguNDg3MyAxLjk3MTEsMS4wNjA5IDMuODk1MSwxLjg0MjggNi4wOTY3LDIuMjQ2MiAyLjY2MjEsMC40ODc5IDUuMjk3MiwwLjU3ODEgNy44NDA5LDAuNDQ4IGwgLTAuMDg0NywtOC4yMDU5IGMgLTAuNjU4OCwwLjA0ODMgLTMuMTE2NCwtMC4wMTc5IC00LjQxNTUsLTAuMjY2MSAtMS4yODAxLC0wLjI0NDcgLTIuMzQ0OCwtMC42NjQzIC0zLjQ2NiwtMS4zMjY4IC0yLjE0NjUsLTEuMjY4MiAtMy4yNjIsLTMuMjM4IC0zLjg0NTQsLTUuNTk2NyBsIDI4LjIzMTIsMC4wMzUzIDAuMTEwNCwxNC44NjAxIDExLjk0NjUsLTAuMDE2OSAwLjAwNSwtMjAuMTkyMSBjIDRlLTQsLTEuNjg5MyAwLjM0NywtMy4wNyAwLjY5OSwtMy45MjkxIDIuOTUyNywtNS45MDYgMTAuMjg1MSwtNS4wOTczIDEyLjM2MSwtMC41NTI1IDAuODY3NywxLjg5OTUgMC45MjUsMi43MDQ4IDAuOTI1OSw0LjcxNDkgeiIgaWQ9InBhdGgyOTkzIiBzdHlsZT0iZmlsbDpub25lIj48L3BhdGg+PHBhdGggZD0ibSAxMDUuNDU1LDEwOS43MTEgYyAtMS4xODAzLDIuMjQ0OCAtMy40NDQ1LDUuMTI4OCAtNC44NzM3LDcuNTM1IC0xLjYzOTcsMi43NjA2IC0yLjgwNTMsNS4zODU0IC00LjE4OCw4LjI0MzYgLTAuODc2LDEuODExMiAwLjM5OTUsMi4yODE1IDEuNzg3NiwzLjUyNTMgMi4xMTU0LDEuODk1NiA4LjM2OCw3LjYzMiAxMC4zNTU2LDguMjY5MiAxMC4yMjc5LC02LjkwNzYgMTguNjM3NCwtMTEuODk3OSAzMC40MjMzLC0xNS45OTE5IDguODE1MSwtMy4wNjIxIDE5LjUwNDIsLTUuNDY0NyAyOC45MDE4LC01Ljk5ODkgbCAxMS4xNDAxLC0wLjQ5NiBjIDAuMDUxMiwtMC42NTMxIC0xNC42NzIsLTUuMTE3IC0xNi4xNTc0LC01LjQ5OTQgLTE3LjgyOTcsLTQuNTg5NyAtMzkuODQxOSwtNC43MTIxIC01Ny4zODkzLDAuNDEzMSB6IiBpZD0icGF0aDI5OTUiIHN0eWxlPSJmaWxsOm5vbmUiPjwvcGF0aD48cGF0aCBkPSJtIDEwOC41MzcsMTM3LjI4NCBjIC0xLjk4NzYsLTAuNjM3MiAtOC4yNDAyLC02LjM3MzYgLTEwLjM1NTYsLTguMjY5MiAtMC45OTEzLC0wLjg4ODMgLTEuOTI1MiwtMS4zODIxIC0yLjA1OSwtMi4yNTE1IC0wLjA1MzYsLTAuMzQ3OSAwLjAyMSwtMC43NTYxIDAuMjcxNCwtMS4yNzM4IDEuMzgyNywtMi44NTgyIDIuNTQ4MywtNS40ODMgNC4xODgsLTguMjQzNiAxLjQyOTIsLTIuNDA2MiAzLjY5MzQsLTUuMjkwMiA0Ljg3MzcsLTcuNTM1IC01LjQzOTYsMS4wMjAzIC0xMy40MTc1LDQuNTY2IC0xOC42NzkzLDYuNzQ4OCAwLjUxMjUsMS4zNzIxIDQuNjIzNCw1Ljg1NjcgNS44NDkzLDcuMDkyNyAxLjg2MDIsMS44NzU1IDIuMjYyMiwyLjQ4MDUgMi45MTY0LDMuMjgwNCAtMy4wNzY4LDcuOTc0OSAtNS4wNDU5LDE1Ljc2MzYgLTUuMTA2NiwyNy4xNzY1IDAuMzExNSwwLjIxMzggMy41NDIxLC0zLjg2MjggNC4xNjc5LC00LjQ2NTggMS40ODYzLC0xLjQzMjcgMi44NzQ3LC0yLjk1OTMgNC40MjUzLC00LjMzMyAxLjUzNzUsLTEuMzYyMSAzLjAyMDMsLTIuNjk2NSA0LjU4NzgsLTQuMDI3MiAxLjUyMDUsLTEuMjkwNyAzLjUzNTYsLTIuNTk5MSA0LjkyMDcsLTMuODk5MyB6IiBpZD0icGF0aDI5OTciIHN0eWxlPSJmaWxsOm5vbmUiPjwvcGF0aD48cGF0aCBkPSJtIDExMi4zNzEsMTAxLjU3MiBjIDQuODkwNywtMC4zOTUxIDkuMzg2NSwtMS4wNjc0IDE0LjM3MzgsLTEuMTQ2OCA1LjAzOTMsLTAuMDgwMiA5LjkzNTEsMC4wMzkyIDE0LjkzNTMsMC42NzA0IDIuMTgxOSwwLjI3NTUgMTUuNjU4MSwxLjcxOCAyNS40NjE2LDUuODAyNyAwLjUwMzIsLTAuNDI5MyAtMTEuOTI5NiwtNi45NTE1IC0xMi45Njc5LC03LjQ0NzcgLTQuNjQ0OCwtMi4yMTk0IC05LjkyNzcsLTQuMTkyNCAtMTQuODcyMywtNS42MjI3IC00LjM2MTcsLTEuMjYxNiAtNy45NjUsLTIuMDM3MiAtMTIuMzUwMywtMi44OTcyIC0yLjE1OSwtMC40MjM0IC0yLjIzNjUsLTAuMzg2NyAtMy44NzMzLDAuOTE4OSAtMy40NDA5LDIuNzQ0NyAtNy45NDUxLDYuMzQ1NyAtMTAuNzA2OSw5LjcyMjQgeiIgaWQ9InBhdGgyOTk5IiBzdHlsZT0iZmlsbDpub25lIj48L3BhdGg+PHBhdGggZD0ibSAxMDguNTM3LDEzNy4yODQgYyAxMC4yMjc5LC02LjkwNzYgMTguNjM3NCwtMTEuODk3OSAzMC40MjMzLC0xNS45OTE5IDguODE1MSwtMy4wNjIxIDE5LjUwNDIsLTUuNDY0NyAyOC45MDE4LC01Ljk5OSBsIDExLjE0MDEsLTAuNDk1OSBjIDAuMDUxMiwtMC42NTMxIC0xNC42NzIsLTUuMTE3IC0xNi4xNTc1LC01LjQ5OTQgLTE3LjgyOTUsLTQuNTg5NyAtMzkuODQxOCwtNC43MTIxIC01Ny4zODkyLDAuNDEzMSAtMS4xODAzLDIuMjQ0NyAtMy40NDQ1LDUuMTI4OCAtNC44NzM3LDcuNTM1IC0xLjYzOTcsMi43NjA2IC0yLjgwNTMsNS4zODU0IC00LjE4OCw4LjI0MzUgLTAuMjUwNCwwLjUxNzcgLTAuMzI1LDAuOTI1OSAtMC4yNzE1LDEuMjczOSAwLjEzMzksMC44Njk0IDEuMDY3OCwxLjM2MzIgMi4wNTkxLDIuMjUxNSAyLjExNTQsMS44OTU2IDguMzY4LDcuNjMyIDEwLjM1NTYsOC4yNjkyIHoiIGlkPSJwYXRoMzAwMSIgc3R5bGU9ImZpbGw6I2ZmZmZmZiI+PC9wYXRoPjxwYXRoIGQ9Im0gMTI2Ljc0NSwxMDAuNDI2IGMgNS4wMzkzLC0wLjA4MDIgOS45MzUxLDAuMDM5MiAxNC45MzUzLDAuNjcwNCAyLjE4MTksMC4yNzU1IDE1LjY1ODEsMS43MTc5IDI1LjQ2MTYsNS44MDI3IDAuNTAzMiwtMC40Mjk0IC0xMS45Mjk2LC02Ljk1MTUgLTEyLjk2NzksLTcuNDQ3OCAtNC42NDQ4LC0yLjIxOTMgLTkuOTI3NywtNC4xOTIzIC0xNC44NzIzLC01LjYyMjYgLTQuMzYxNywtMS4yNjE2IC03Ljk2NTEsLTIuMDM3MiAtMTIuMzUwMywtMi44OTcyIC0yLjE1ODksLTAuNDIzNCAtMi4yMzY1LC0wLjM4NjcgLTMuODczMywwLjkxODggLTMuNDQwOSwyLjc0NDggLTcuOTQ1MSw2LjM0NTggLTEwLjcwNjksOS43MjI1IDQuODkwNywtMC4zOTUxIDkuMzg2NSwtMS4wNjc0IDE0LjM3MzgsLTEuMTQ2OCB6IiBpZD0icGF0aDMwMDMiIHN0eWxlPSJmaWxsOiNmZmZmZmYiPjwvcGF0aD48cGF0aCBkPSJtIDEyNy41NjUsMTgyLjQxOSBjIC0wLjY4MzMsLTAuNTExIDMuNjY0NSwtMjAuMDE1NCAtMTQuOTk4OCwtMjIuNzQ2NyAtNS4yMTcsLTAuNzYzNyAtMTEuMzQzNywtMC4yMjI0IC0xNS43OTkyLDIuNzY0MiAtMy41Nzc2LDIuMzk4MyAtNi4wOTc1LDYuMTYwNCAtNy4xMzA4LDExLjc5MzMgLTAuMjQ5LC0wLjE1ODQgLTAuODY5MiwtMy4xODIgLTEuMDY0MywtMy42ODQyIC0zLjQ0NzcsLTguODgwMSAtMTIuMjI3MywtMTIuNTQ0NiAtMjEuNTA5MywtMTEuMzg2NiAtOC42ODg4LDEuMDg0IC0xNS45NjE1LDcuMTY4OCAtMTcuMjk4OSwxNS42MzQ4IGwgLTAuNTM2OSwzLjczNDUgYyAtMC44OTgzLC0wLjczMTUgLTEuMDcxOSwtMS43MzcyIC0zLjg1NCwtMy4zNzE3IC0xLjYwMSwtMC45NDA2IC0zLjM0NDksLTEuNjUyMiAtNS4xMDA2LC0yLjI1MSAtMy44NTc5LC0xLjMxNjEgLTcuOTIxNSwtMS44OTk3IC0xMS44NDM2LC0yLjk4NzYgLTEuNTE2NSwtMC40MjA2IC0zLjkxMDcsLTEuMTUxOSAtNC43ODE4LC0yLjU1MiAtMS4xMDkxLC0xLjc4MjggLTAuMzA1LC00LjAyOTMgMS40MTI5LC00Ljk5MzIgMy44MDIxLC0yLjEzMyA4LjU4OTYsLTAuNTgwOSAxMi41NTcxLDAuMjA2NCBMIDM3LjU5MywxNTMuMjg0IGMgLTI2Ljc1MywtNC4yNzkzIC0yOS41MTQsMTMuNzgzMSAtMjMuNzU2LDIwLjIwODcgNS43NDk1LDYuNDE2MiAxOS44NzUxLDUuOTcxMSAyNC4xMzMyLDkuMzUyNCAxLjc5MzIsMS40MjM5IDEuNDc5NSw0LjI5NTYgLTAuMzMxNiw1LjY1MDcgLTEuODAyMiwxLjM0ODQgLTQuODA4LDEuNTI5MyAtNi45Nzg2LDEuNDc4MSAtNC45MjYzLC0wLjExNjQgLTguNDc5MiwtMS42NDA1IC0xMi41NjcyLC00LjIxNDEgLTIuMDczNywtMS4zMDU2IC0xLjMwMjgsLTEuOTAxMyAtNC41OTcyLDEuNDg2NSBsIC00LjAzNjIsNC4yOTM4IGMgMC40NDY1LDEuMzQzIDguMjg5NSw0LjgxMTIgOS45MzYxLDUuMzU3MiA4LjgxLDIuOTIxOSAyNC4zNDM3LDMuMTMzMyAyOS43OTQ0LC01LjYxMjUgMS4xNzI3LC0xLjg4MTggMS4zNTUsLTMuMjU4NyAxLjg2MjQsLTUuMzUzIDIuNDUzOSwzLjQ4NDYgMi43NSw1LjU5NzcgOC4xMTksOC40ODczIDEuOTcxMSwxLjA2MDkgMy44OTUxLDEuODQyOCA2LjA5NjcsMi4yNDYyIDIuNjYyMSwwLjQ4NzkgNS4yOTcyLDAuNTc4MSA3Ljg0MDksMC40NDggbCAtMC4wODQ3LC04LjIwNTkgYyAtMC42NTg4LDAuMDQ4MiAtMy4xMTY0LC0wLjAxNzkgLTQuNDE1NSwtMC4yNjYyIC0xLjI4MDEsLTAuMjQ0NyAtMi4zNDQ4LC0wLjY2NDIgLTMuNDY2LC0xLjMyNjcgLTIuMTQ2NCwtMS4yNjgyIC0zLjI2MiwtMy4yMzggLTMuODQ1NCwtNS41OTY3IGwgMjguMjMxMiwwLjAzNTMgMC4xMTA0LDE0Ljg2MDEgMTEuOTQ2NSwtMC4wMTY4IDAuMDA1LC0yMC4xOTIyIGMgNWUtNCwtMS42ODkyIDAuMzQ3LC0zLjA3MDEgMC42OTksLTMuOTI5MSAyLjk1MjcsLTUuOTA2IDEwLjI4NSwtNS4wOTczIDEyLjM2MTEsLTAuNTUyNSAwLjg2NzYsMS44OTk1IDAuOTI0OSwyLjcwNDggMC45MjU4LDQuNzE0OSBsIDAuMDA5LDE5Ljg0NTYgMTEuNzkwNCwwLjAxNTIgMC4xMzEsLTcuODM5NCAwLjIzMDMsMC42MjM0IGMgMi41MDA3LDguNDgzNCAxNi41NjIxLDkuNjk4OSAyMy40MjY5LDUuMzYwMSBsIDIuODE0NSwtMS44NzcyIDAuMDU0MSwzLjcyMDcgYyAzLjM3NTIsLTAuMDQ5IDcuODkzOCwwLjA3MzggMTEuMzkzMSwwLjEwOCBsIDAuMDg4NiwtMTQuODE0NCBjIDAuMTAzOCwtMC4wODkzIDEuNDE4OSw3LjE0NTEgMTAuMDg4NSwxMi4zNTA5IDUuMjQzNiwzLjE0ODUgMTIuMDI2Miw0LjY5NTMgMTguMTE0OCw0LjM1NzggbCAwLC04Ljc4ODcgYyAtMjEuNTU4NiwtMC4wMjg3IC0yMC4yMTcsLTI3LjE4NTkgMCwtMjYuNDc1NiBsIDAsLTguODA5NiBjIC04Ljk5MDMsLTAuMDk0MiAtMTguODA3NywyLjQ4MjQgLTI0LjU5NDcsOS44Nzg0IC0yLjI4NjUsMi45MjIyIC0yLjUzOTMsNC4xOTc4IC0zLjg2MDEsNy41NzkyIC0wLjg1NTUsLTIuMzY0OCAtMC41NTM0LC0zLjU1NTkgLTIuMTg3NywtNi4wMzI5IC0xLjE2MzQsLTEuNzYzNCAtMi41MDExLC0zLjA5MTYgLTQuMzcyMiwtNC4xMTIxIC00Ljk4NzgsLTIuODEwNyAtOC45MzAxLC0yLjMxMDcgLTE0LjU2OTEsLTIuMjY2NCBsIC0wLjAxLDguNjI1MSBjIDIuNDg1NSwwLjA4OTEgNC43NjY5LC0wLjA0MzIgNi45NDM2LDEuMjgzNiAyLjEwMzEsMS4yODE4IDIuOTkzOCwzLjEwOTggMi44NjMsNS4xMjk5IC0wLjM4NzksMC4xNTI0IC02Ljk3OTIsLTAuNDQ2OCAtOC4xMTEzLC0wLjQ2ODggLTIuODg3NywtMC4wNTYzIC01LjQ1NjUsMC4yMTkgLTguMzM2NCwwLjU4MjMgLTQuODY1MiwwLjYxNCAtOC4xMDYzLDMuMTEyMSAtOS45MTc3LDcuODA2NCB6IG0gMTcuMjUzOSwtMS41MTYyIGMgMi4wNDc2LC0wLjIwNTYgNC4wNDExLC0wLjE5NTMgNi4wOTM3LC0wLjA3NTQgMi42MzczLDAuMTU0MSAzLjc4NzQsLTAuMzcxNSAzLjE1ODcsMi44OTA0IC0wLjYxOTUsMy4yMTQxIC0zLjM2MTcsNS4xOTQyIC02LjQyMTQsNS44NDMxIC05LjU1OSwyLjAyNzMgLTE0LjAyODUsLTcuNTM0IC0yLjgzMSwtOC42NTgxIHogTSA2OC4zMjExLDE2Ny41MzU1IGMgOC41MjgyLC0xLjQzNTEgMTEuNTc4Myw3LjQ4ODYgOS44NDk4LDcuNjU4NCAtMC45NjcsMC4wOTUgLTEwLjkzOTksLTAuMDIxNCAtMTIuODg4NiwtMC4wMjE0IC00LjQ5MTcsLTFlLTQgLTQuNTIxOSwwLjQyNzEgLTMuNzg3NSwtMS42NjY4IDEuMTUwMiwtMy4yNzg3IDMuMzU2MiwtNS4zODYzIDYuODI2MywtNS45NzAyIHoiIGlkPSJwYXRoMzAwNSIgc3R5bGU9ImZpbGw6I2ZmZmZmZiI+PC9wYXRoPjxwYXRoIGQ9Im0gOTkuMDI4NCwxNDUuMjExIGMgMS41Mzc1LC0xLjM2MjEgMy4wMjAzLC0yLjY5NjUgNC41ODc5LC00LjAyNzIgMS41MjA0LC0xLjI5MDcgMy41MzU1LC0yLjU5OTEgNC45MjA2LC0zLjg5OTMgLTEuOTg3NiwtMC42MzcyIC04LjI0MDIsLTYuMzczNiAtMTAuMzU1NiwtOC4yNjkyIC0wLjk5MTMsLTAuODg4MyAtMS45MjUyLC0xLjM4MjEgLTIuMDU5LC0yLjI1MTUgLTAuMDUzNiwtMC4zNDggMC4wMjEsLTAuNzU2MSAwLjI3MTQsLTEuMjczOSAxLjM4MjcsLTIuODU4MSAyLjU0ODMsLTUuNDgyOSA0LjE4OCwtOC4yNDM1IDEuNDI5MiwtMi40MDYyIDMuNjkzNCwtNS4yOTAzIDQuODczNywtNy41MzUgLTUuNDM5NiwxLjAyMDMgLTEzLjQxNzUsNC41NjU5IC0xOC42NzkzLDYuNzQ4OCAwLjUxMjUsMS4zNzIxIDQuNjIzNCw1Ljg1NjcgNS44NDkzLDcuMDkyNyAxLjg2MDEsMS44NzU1IDIuMjYyMiwyLjQ4MDQgMi45MTY0LDMuMjgwNSAtMy4wNzY5LDcuOTc0OCAtNS4wNDU5LDE1Ljc2MzQgLTUuMTA2NiwyNy4xNzY0IDAuMzExNSwwLjIxMzggMy41NDIyLC0zLjg2MjggNC4xNjc5LC00LjQ2NTkgMS40ODYzLC0xLjQzMjYgMi44NzQ3LC0yLjk1OTIgNC40MjUzLC00LjMzMjkgeiIgaWQ9InBhdGgzMDA3IiBzdHlsZT0iZmlsbDojZmZmZmZmIj48L3BhdGg+PC9nPjwvZz48L2c+PC9zdmc+';
  document.querySelectorAll('img.pg-logo').forEach((im) => { im.src = LOGO_SENAC; });
  const nf = (a, b) => new Intl.NumberFormat('pt-BR', {minimumFractionDigits: a, maximumFractionDigits: b});
  const N0 = nf(0, 0), N1 = nf(1, 1), N2 = nf(2, 2);
  const has = (v) => v !== null && v !== undefined && v !== '' && !(typeof v === 'number' && isNaN(v));
  const F = {int: (v) => (has(v) ? N0.format(v) : '—'), d1: (v) => (has(v) ? N1.format(v) : '—'), pct1: (v) => (has(v) ? N1.format(v) + '%' : '—'), pct2: (v) => (has(v) ? N2.format(v) + '%' : '—'), brl2: (v) => (has(v) ? 'R$ ' + N2.format(v) : '—')};
  const rows = (id) => { const d = dash.data(id); if (!d || d.status !== 'ok') return null; const x = d.data; return Array.isArray(x) ? x : (x && (x.rows || x.data)) || null; };
  const idx = {};
  const by = (id, cod) => { const r = rows(id); if (!r) return null; if (!idx[id] || idx[id].src !== r) idx[id] = {src: r, m: new Map(r.map((x) => [String(x.cod), x]))}; return idx[id].m.get(String(cod)) || null; };
  const T = () => String(dash.params().t ?? '35');
  const terr = (c) => by('territorios', c);
  const ci = (v) => (has(v) ? String(Math.round(Number(v))) : null);
  const nomeT = (r) => (r.nivel === 'Estado' ? 'Estado de São Paulo' : String(r.nome).replace(/^RGI(nt)? /, ''));
  const nomeCapa = (r) => { if (!r) return '—'; const nm = nomeT(r); const sen = (x) => (x.startsWith('Senac') ? x : 'Senac ' + x);
    return r.nivel === 'Estado' ? 'Estado de São Paulo' : r.nivel === 'Unidade Senac' ? (String(r.cod_go) === '900' ? 'Unidades Senac da capital' : 'Área do ' + sen(nm)) : r.nivel === 'GO Senac' ? (String(r.cod) === '900' ? 'Capital' : 'Área da ' + nm) : r.nivel === 'Município' ? nm : 'Região ' + nm; };
  dash.draw('lr-capa-nome', (e) => { const r = terr(String((window.BOL_T && window.BOL_T()) || T())); const n = nomeCapa(r); e.textContent = n; e.dataset.tam = n.length > 30 ? 'p' : n.length > 18 ? 'm' : 'g'; });
  const rot = (r) => {
    if (!r || r.nivel === 'Estado') return 'Estado';
    if (r.nivel === 'Região imediata') return 'região imediata de ' + nomeT(r);
    if (r.nivel === 'Região intermediária') return 'região intermediária de ' + nomeT(r);
    if (r.nivel === 'GO Senac') return String(r.cod) === '900' ? 'capital (GO)' : 'área da ' + nomeT(r);
    if (r.nivel === 'Unidade Senac') return 'área de atuação ' + (nomeT(r).startsWith('Senac') ? 'do ' : 'das unidades ') + nomeT(r);
    return nomeT(r);
  };
  const membros = (r) => {
    const all = rows('territorios') || []; const c = String(r.cod);
    if (r.nivel === 'Município') return [r];
    return all.filter((x) => x.nivel === 'Município' && (c === '35' || [x.cod_rgint, x.cod_rgi, x.cod_go, x.cod_un].some((v) => ci(v) === c)));
  };
  // referências de comparação, conforme o nível do recorte
  const refs = (r) => {
    const out = [];
    if (!r || r.nivel === 'Estado') return out;
    if (r.nivel === 'Município') { [r.cod_rgi, r.cod_go].forEach((c) => { const x = c && terr(ci(c)); if (x) out.push(x); }); }
    else if (r.nivel === 'Unidade Senac') { const x = r.cod_go && terr(ci(r.cod_go)); if (x) out.push(x); }
    else if (r.nivel === 'Região imediata') { const x = r.cod_rgint && terr(ci(r.cod_rgint)); if (x) out.push(x); }
    const e = terr('35'); if (e) out.push(e);
    return out;
  };
  const refTxt = (r) => {
    if (!r) return '—';
    if (r.nivel === 'Estado') return 'Períodos anteriores e diferenças internas entre regiões e GOs';
    const rs = refs(r); return rs.length ? rs.map((x) => (x.nivel === 'Estado' ? 'Estado de São Paulo' : rot(x).charAt(0).toUpperCase() + rot(x).slice(1))).join('; ') + (r.nivel === 'GO Senac' ? '; quando útil, as demais GOs' : '') : 'Estado de São Paulo';
  };

  // ---------- 1) comparação do recorte nas sínteses das abas ----------
  const CMP = {
    'eco-takeaway': {draw: 'lr-cmp-eco', k: 'cri_part_emp', f: 'pct2', art: 'A', lab: 'participação do emprego criativo no emprego formal', fonte: 'IBGE, CEMPRE 2024'},
    'cult-takeaway': {draw: 'lr-cmp-cult', k: 'gc_mun_pc_2025', f: 'brl2', art: 'O', lab: 'gasto municipal com cultura por habitante', fonte: 'Siconfi/DCA 2025, valores nominais'},
    'edu-takeaway': {draw: 'lr-cmp-edu', k: 'abandono_em_2025', f: 'pct1', art: 'O', lab: 'abandono no ensino médio', fonte: 'INEP, Censo Escolar 2025'}
  };
  Object.entries(CMP).forEach(([anc, c]) => {
    const a = document.querySelector('[data-draw="' + anc + '"]'); if (!a || document.querySelector('[data-draw="' + c.draw + '"]')) return;
    const p = document.createElement('p'); p.className = 'lr-cmp'; p.dataset.draw = c.draw; p.dataset.source = 'territorios'; a.insertAdjacentElement('afterend', p);
    dash.draw(c.draw, (el) => {
      const r = terr(T()); if (!r) { el.style.display = 'none'; return; }
      const v = r[c.k];
      if (r.nivel === 'Estado') {
        const gos = (rows('territorios') || []).filter((x) => x.nivel === 'GO Senac' && has(x[c.k])).sort((x, y) => y[c.k] - x[c.k]);
        if (gos.length < 2) { el.style.display = 'none'; return; }
        el.style.display = ''; el.replaceChildren(Object.assign(document.createElement('span'), {className: 'k', textContent: 'Diferenças internas. '}), document.createTextNode(c.art + ' ' + c.lab + ' vai de ' + F[c.f](gos[gos.length - 1][c.k]) + ' na ' + rot(gos[gos.length - 1]) + ' a ' + F[c.f](gos[0][c.k]) + ' na ' + rot(gos[0]) + ' (Estado: ' + F[c.f](v) + '; ' + c.fonte + ').'));
        return;
      }
      const rs = refs(r).filter((x) => has(x[c.k]));
      if (!has(v) || !rs.length) { el.style.display = 'none'; return; }
      el.style.display = '';
      const parts = rs.map((x) => F[c.f](x[c.k]) + ' ' + (x.nivel === 'Estado' ? 'no Estado' : 'na ' + rot(x)));
      el.replaceChildren(Object.assign(document.createElement('span'), {className: 'k', textContent: 'Comparação do recorte. '}), document.createTextNode(c.art + ' ' + c.lab + ' é de '), Object.assign(document.createElement('b'), {textContent: F[c.f](v)}), document.createTextNode(' ' + (r.nivel === 'Município' ? 'em ' : 'na ') + (r.nivel === 'Município' ? nomeT(r) : rot(r)) + ', contra ' + (parts.length > 1 ? parts.slice(0, -1).join(', ') + ' e ' + parts[parts.length - 1] : parts[0]) + ' (' + c.fonte + ').'));
    });
  });

  // ---------- 2) boletins: ficha de referência, limitações e indicadores ----------
  const fontes = () => rows('fontes') || [];
  const ultima = () => { const d = fontes().map((x) => x.coletado_em).filter(Boolean).sort().pop(); return d ? d.split('-').reverse().join('/') : '—'; };
  const proxima = () => { const h = new Date(); let d = new Date(h.getFullYear(), h.getMonth(), 16); if (h.getDate() >= 16) d = new Date(h.getFullYear(), h.getMonth() + 1, 16); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1); return d.toLocaleDateString('pt-BR'); };
  const FT = {
    eco: ['CEMPRE', 'Receita Federal', 'RAIS', 'PNAD', 'Censo Demográfico 2022', 'PIB dos Municípios', 'IDPEC', 'Censo Escolar 2025: cursos', 'Censo da Educação Superior', 'Comex', 'Senac SP'],
    cult: ['Siconfi (DCA)', 'Sistema Nacional de Cultura', 'Política Nacional Aldir Blanc', 'CultBR', 'execução do objeto', 'MUNIC 2018', 'SALIC', 'SNIIC', 'Ibram', 'SNBP', 'Pontos de Cultura', 'Iphan', 'CEMPRE'],
    rt: ['CEMPRE', 'Censo Demográfico 2022', 'Siconfi (DCA)', 'Sistema Nacional de Cultura', 'Senac SP', 'Censo Escolar 2025: cursos']
  };
  const MOD = {eco: 'Boletim Ecossistema Criativo (aba Ecossistema Criativo)', cult: 'Boletim Economia da Cultura (aba Economia da Cultura)', rt: 'Boletim Economia criativa na região turística (aba Regiões Turísticas)'};
  // recorte de cada modalidade
  const rec = (m) => {
    if (m === 'rt') {
      const f = window.BOL_RTREG && window.BOL_RTREG(); if (!f) return null;
      const ms = f.muns || []; const soma = (k) => ms.reduce((s, x) => s + (has(x[k]) ? Number(x[k]) : 0), 0);
      return {rt: true, nome: 'Região turística ' + f.nome, nivelTxt: 'Região turística (Setur-SP)', ms, listados: f.listados, cri: soma('cri_emp'), tot: soma('tot_emp'), pop: soma('pop_censo'), gc: soma('gc_mun_2025')};
    }
    const c = String((window.BOL_T && window.BOL_T()) || T()); const r = terr(c); if (!r) return null;
    return {r, nome: r.nivel === 'Estado' ? 'Estado de São Paulo' : (r.nivel === 'Município' ? nomeT(r) : rot(r).charAt(0).toUpperCase() + rot(r).slice(1)), nivelTxt: r.nivel, ms: membros(r)};
  };
  const tabela = (cls, pares) => { const t = document.createElement('table'); t.className = cls; pares.forEach(([h, v]) => { const tr = document.createElement('tr'); const th = document.createElement('th'); th.textContent = h; const td = document.createElement('td'); if (typeof v === 'string') td.textContent = v; else td.append(v); tr.append(th, td); t.append(tr); }); return t; };
  const listaFontes = (m) => { const ul = document.createElement('ul'); ul.className = 'lr-fontes'; FT[m].forEach((k) => { const f = fontes().find((x) => String(x.fonte).includes(k)); if (f) { const li = document.createElement('li'); li.textContent = f.fonte + ' — ' + f.periodo; ul.append(li); } }); if (m === 'rt') { const li = document.createElement('li'); li.textContent = 'Setur-SP — regionalização do turismo paulista, mapa de 2025'; ul.append(li); } return ul; };

  const ft = (c) => by('formtec', c);
  const tecT = (o) => (o ? Object.keys(o).filter((k) => /^tec_[A-Z]{2}$/.test(k)).reduce((s, k) => s + (Number(o[k]) || 0), 0) : null);
  const limDraw = (m) => (el) => {
    const x = rec(m); if (!x) { el.replaceChildren(); return; }
    const L = [], I = [];
    const r = x.r, e = terr('35');
    const pequeno = x.rt ? x.cri < 500 : r && r.nivel !== 'Estado' && has(r.cri_emp) && r.cri_emp < 500;
    if (m === 'eco' || m === 'rt') {
      L.push('Empresas (cadastro da Receita Federal, retrato de janeiro de 2026), estabelecimentos e empregos (IBGE, CEMPRE 2024) e vínculos (RAIS) medem coisas diferentes: aparecem lado a lado, mas não se somam nem se comparam diretamente.');
      L.push('O emprego formal deixa de fora o trabalho por conta própria, os MEI e os informais, cerca de 40% da economia criativa paulista (SNIIC, Cultura em Números 2026, a partir da PNAD Contínua).');
      if (m === 'eco') L.push('Os números de ocupações criativas especializadas, incorporadas e de apoio em municípios e regiões são estimativas sobre o emprego formal, não contagens diretas.');
      if (pequeno) L.push('Com menos de 500 empregos formais criativos, a base é pequena para conclusões por setor: a leitura setorial deve se apoiar na região imediata, na GO ou no Estado.');
      L.push('Matrículas técnicas e tecnológicas são contadas no município da escola: polos regionais recebem estudantes do entorno e aparecem com mais formação do que mercado local.');
    }
    if (m === 'cult') {
      L.push('A despesa municipal com cultura (Siconfi/DCA 2025) está em valores nominais e depende da declaração de cada prefeitura; municípios sem declaração ficam fora das somas.');
      L.push('A execução da PNAB aparece por duas fontes, o painel oficial do Ministério da Cultura e os extratos bancários: os números diferem por data de corte e método, e um não desmente o outro.');
      L.push('O cadastro do Sistema Nacional de Cultura vai até fevereiro de 2026, e o bloco de cultura da MUNIC é de 2018, a última edição com esse tema.');
      L.push('Equipamentos culturais vêm de cadastros nacionais (Ibram, SNBP, Rede Cultura Viva, Iphan) com datas de atualização próprias; ausência no cadastro não significa ausência no território.');
    }
    if (m === 'rt') {
      L.push('O painel não traz dados de fluxo turístico nem de sazonalidade: a relação entre turismo e economia criativa é descrita como associação, não como causa.');
      if (x.listados && x.listados !== x.ms.length) L.push(F.int(x.listados - x.ms.length) + ' município(s) listado(s) pela Setur-SP não foram localizados na base municipal e ficam fora das somas.');
    }
    L.push('Bases com anos de referência diferentes convivem no boletim (por exemplo, PIB 2023, emprego 2024, educação 2025): compare cada número com a referência do mesmo ano.');

    if (m === 'eco' && r) {
      const o = ft(r.cod);
      I.push(['Empregos formais criativos', F.int(r.cri_emp), 'IBGE, CEMPRE 2024']);
      I.push(['Participação no emprego formal', F.pct2(r.cri_part_emp) + (r.nivel !== 'Estado' && e ? ' (Estado: ' + F.pct2(e.cri_part_emp) + ')' : ''), 'IBGE, CEMPRE 2024']);
      if (r.nivel !== 'Estado') I.push(['Quociente locacional criativo', has(r.ql_criativo_2024) ? N2.format(r.ql_criativo_2024) : '—', 'IBGE, CEMPRE 2024']);
      I.push(['IDPEC-SP', has(r.idpec) ? N1.format(r.idpec) + ' de 100' : '—', 'ESPM (metodologia) e bases do painel']);
      if (o) I.push(['Matrículas em cursos técnicos de áreas criativas', F.int(tecT(o)), 'INEP, Censo Escolar 2025']);
      if (o) { const pt = ['s', 'e', 'i', 'f', 'u', 'v'].reduce((s, k) => s + (o['prov_' + k] || 0), 0); I.push(['Participação do Senac nas matrículas técnicas', pt ? F.pct1(o.prov_s / pt * 100) : '—', 'INEP, Censo Escolar 2025']); }
    }
    if (m === 'cult' && r) {
      I.push(['Gasto municipal com cultura por habitante', F.brl2(r.gc_mun_pc_2025) + (r.nivel !== 'Estado' && e ? ' (Estado: ' + F.brl2(e.gc_mun_pc_2025) + ')' : ''), 'Siconfi/DCA 2025, nominal']);
      I.push(['Repasse anual da PNAB Ciclo 2 por habitante', F.brl2(r.pnab_c2_anual_pc), 'Ministério da Cultura, PNAB']);
      I.push(['Execução da PNAB Ciclo 1', F.pct1(r.pnab_c1_exec_pct), 'Ministério da Cultura, PNAB (extratos)']);
      if (r.nivel === 'Município') I.push(['Pontuação no Sistema Nacional de Cultura', has(r.snc_score) ? N1.format(r.snc_score) : '—', 'Ministério da Cultura, SNC (fev/2026)']);
      else I.push(['Municípios que aderiram à PNAB Ciclo 2', F.int(r.pnab_mun_aderiu_c2), 'Ministério da Cultura, PNAB']);
    }
    if (m === 'rt') {
      I.push(['Empregos formais criativos na região', F.int(x.cri), 'IBGE, CEMPRE 2024']);
      I.push(['Participação no emprego formal', x.tot ? F.pct2(x.cri / x.tot * 100) + (e ? ' (Estado: ' + F.pct2(e.cri_part_emp) + ')' : '') : '—', 'IBGE, CEMPRE 2024']);
      I.push(['Gasto municipal com cultura por habitante', x.pop ? F.brl2(x.gc / x.pop) : '—', 'Siconfi/DCA 2025, nominal; população do Censo 2022']);
      const mt = x.ms.reduce((s, y) => s + (tecT(ft(y.cod)) || 0), 0); I.push(['Matrículas em cursos técnicos de áreas criativas', F.int(mt), 'INEP, Censo Escolar 2025']);
    }
    const h1 = document.createElement('div'); h1.className = 'lr-h4'; h1.textContent = 'Limitações dos dados';
    const ul = document.createElement('ul'); ul.className = 'lr-lim'; L.forEach((t) => ul.append(Object.assign(document.createElement('li'), {textContent: t})));
    const h2 = document.createElement('div'); h2.className = 'lr-h4'; h2.textContent = 'Indicadores para acompanhamento';
    const tb = document.createElement('table'); tb.className = 'lr-ind'; tb.innerHTML = '<thead><tr><th>Indicador</th><th>Valor atual</th><th>Base</th></tr></thead><tbody></tbody>';
    I.forEach(([a, b, c]) => { const tr = document.createElement('tr'); [a, b, c].forEach((v, i) => { const td = document.createElement('td'); td.textContent = v; if (i === 1) td.className = 'n'; tr.append(td); }); tb.tBodies[0].append(tr); });
    const nota = Object.assign(document.createElement('p'), {className: 'lr-nota', textContent: 'Na próxima revisão do painel (' + proxima() + '), compare estes valores com os novos e indique o que mudou porque o território mudou e o que mudou porque a base foi atualizada ou revista.'});
    const h3 = document.createElement('div'); h3.className = 'lr-h4'; h3.textContent = 'Fontes utilizadas';
    const fl = FT[m].map((k) => fontes().find((f) => String(f.fonte).includes(k))).filter(Boolean).map((f) => f.fonte.replace(/ \(via Base dos Dados\)/, '') + ' — ' + f.periodo);
    if (m === 'rt') fl.push('Setur-SP — regionalização do turismo paulista, mapa de 2025');
    const fp = Object.assign(document.createElement('p'), {className: 'lr-fp', textContent: fl.join(' · ') + '. Última atualização do painel: ' + ultima() + '; revisão mensal no dia 16 (ou no primeiro dia útil seguinte).'});
    el.replaceChildren(secHead(m, 5, 'Limites e acompanhamento', 'o que a evidência permite afirmar e o que monitorar'), h1, ul, h2, tb, nota, h3, fp);
  };


  // ---------- dados agregados do recorte (todas as modalidades) ----------
  const sn = (c) => by('sniic', c);
  const NUCS = [['consumo', ['PU', 'AR', 'DE', 'MO']], ['cultura', ['EX', 'PA', 'MU', 'AC']], ['mídias', ['ED', 'AV']], ['tecnologia', ['BI', 'TI']]];
  const agg = (m, x) => {
    const e = terr('35'), fe = ft(35), se = sn(35);
    let base, f, s2;
    if (x.rt) {
      const sumK = (rowsF, ks) => { const o = {}; x.ms.forEach((y) => { const r0 = rowsF(y.cod); if (!r0) return; ks.forEach((k) => { if (has(r0[k])) o[k] = (o[k] || 0) + Number(r0[k]); }); }); return o; };
      f = sumK(ft, Object.keys(fe || {}).filter((k) => /^(tec|cst|snc)_[A-Z]{2}$|^prov_/.test(k)));
      s2 = sumK(sn, ['mus', 'bib', 'pcult', 'esc', 'esc_mat_art', 'snc_cpf3', 'snc_ad']);
      base = {cri_emp: x.cri, cri_part_emp: x.tot ? x.cri / x.tot * 100 : null, pop: x.pop, gc_pc: x.pop ? x.gc / x.pop : null, n: x.ms.length};
    } else {
      const r = x.r; f = ft(r.cod); s2 = sn(r.cod);
      base = {cri_emp: r.cri_emp, cri_part_emp: r.cri_part_emp, pop: r.pop_2025 || r.pop_censo, gc_pc: r.gc_mun_pc_2025, n: x.ms.length};
    }
    const tec = f ? tecT(f) : 0, tecE = tecT(fe), popE = e.pop_2025 || e.pop_censo;
    const prov = f ? ['s', 'e', 'i', 'f', 'u', 'v'].reduce((q, k) => q + (f['prov_' + k] || 0), 0) : 0;
    const nuc = NUCS.map(([n, ks]) => [n, ks.reduce((q, k) => q + ((f && f['tec_' + k]) || 0), 0)]).sort((p1, p2) => p2[1] - p1[1]);
    return {e, se, s2: s2 || {}, base, tec, t10: base.pop ? tec / base.pop * 1e4 : null, t10e: tecE / popE * 1e4, senac: prov ? (f.prov_s || 0) / prov * 100 : null, senacE: fe ? fe.prov_s / ['s', 'e', 'i', 'f', 'u', 'v'].reduce((q, k) => q + (fe['prov_' + k] || 0), 0) * 100 : null, nuc, nucTec: nuc[0] && nuc[0][1] ? nuc[0] : null};
  };
  const pos = (v, ref, tol) => (!has(v) || !has(ref) ? null : v > ref * (1 + tol) ? 'acima' : v < ref * (1 - tol) ? 'abaixo' : 'próximo');
  const posTxt = (p, o) => (p === 'acima' ? 'acima ' + o : p === 'abaixo' ? 'abaixo ' + o : 'próximo ' + o);
  const onde = (x) => (x.rt ? 'na ' + x.nome.replace(/^Região/, 'região') : x.r.nivel === 'Município' ? 'em ' + nomeT(x.r) : x.r.nivel === 'Estado' ? 'no Estado de São Paulo' : 'na ' + rot(x.r));
  const Onde = (x) => { const o = onde(x); return o.charAt(0).toUpperCase() + o.slice(1); };


  const MODN = {eco: 'Ecossistema criativo', cult: 'Economia da cultura', rt: 'Economia criativa na região turística'};
  const titulo = (m, x, A) => {
    const est = !x.rt && x.r.nivel === 'Estado';
    if (m === 'eco') {
      if (est) return F.pct2(A.base.cri_part_emp) + ' do emprego formal é criativo, e ' + F.int(A.tec) + ' matrículas técnicas estão em áreas criativas';
      const pe = pos(A.base.cri_part_emp, A.e.cri_part_emp, 0.1), pf = pos(A.t10, A.t10e, 0.1);
      return (pe ? 'Emprego criativo ' + posTxt(pe, 'da média paulista') : 'Sem emprego formal criativo registrado') + (A.tec ? ', formação técnica criativa ' + (pf === pe ? 'também ' : '') + posTxt(pf, 'dela').replace('próximo dela', 'em linha com ela') : ' e sem oferta técnica em áreas criativas');
    }
    if (m === 'cult') {
      const n = A.base.n, cpf = A.s2.snc_cpf3 || 0;
      if (est) return 'R$ ' + N2.format(A.base.gc_pc) + ' por habitante para a cultura e ' + F.int(cpf) + ' municípios com CPF da Cultura completo';
      const pg = pos(A.base.gc_pc, A.e.gc_mun_pc_2025, 0.1);
      return 'Gasto municipal com cultura ' + posTxt(pg, 'da média paulista') + (n > 1 ? '; ' + F.int(cpf) + ' de ' + F.int(n) + ' municípios com CPF da Cultura completo' : cpf ? '; CPF da Cultura completo' : '; CPF da Cultura a completar');
    }
    const pe = pos(A.base.cri_part_emp, A.e.cri_part_emp, 0.1);
    return F.int(A.base.n) + ' municípios, ' + (pe ? 'emprego criativo ' + posTxt(pe, 'da média paulista') : 'sem emprego formal criativo registrado');
  };
  const PER = {eco: '2024–2025', cult: '2025–2026', rt: '2024–2025'};
  // indicadores-chave da página de síntese, com barra território × Estado
  const kpis = (m, x, A) => {
    const e = A.e, est = !x.rt && x.r.nivel === 'Estado', K = [];
    const k = (lab, v, ve, f, fonte) => K.push({lab, v, ve: est ? null : ve, f, fonte});
    if (m === 'eco' || m === 'rt') {
      k('Emprego formal criativo', A.base.cri_part_emp, e.cri_part_emp, 'pct2', 'do emprego formal · CEMPRE 2024');
      k('Formação técnica criativa', A.t10, A.t10e, 'd1', 'matrículas por 10 mil hab. · Censo Escolar 2025');
      k('Participação do Senac', A.senac, A.senacE, 'pct1', 'nas matrículas técnicas criativas');
      if (m === 'eco' && !x.rt) k('IDPEC-SP', x.r.idpec, e.idpec, 'd1', 'potencial da economia criativa, de 0 a 100');
      else k('Gasto com cultura', A.base.gc_pc, e.gc_mun_pc_2025, 'brl2', 'por habitante · Siconfi 2025');
    } else {
      const n = A.base.n, cpf = A.s2.snc_cpf3 || 0, se = A.se || {};
      k('Gasto com cultura', A.base.gc_pc, e.gc_mun_pc_2025, 'brl2', 'por habitante · Siconfi 2025, nominal');
      k('CPF da Cultura completo', n > 1 ? cpf / n * 100 : cpf * 100, se.snc_cpf3 && se.n_mun ? se.snc_cpf3 / se.n_mun * 100 : null, 'pct1', n > 1 ? F.int(cpf) + ' de ' + F.int(n) + ' municípios · SNC fev/2026' : 'conselho, plano e fundo · SNC fev/2026');
      if (!x.rt) k('PNAB Ciclo 2', x.r.pnab_c2_anual_pc, e.pnab_c2_anual_pc, 'brl2', 'por habitante ao ano · MinC');
      const eq = (A.s2.mus || 0) + (A.s2.bib || 0) + (A.s2.pcult || 0), eqE = (se.mus || 0) + (se.bib || 0) + (se.pcult || 0);
      k('Equipamentos e redes', A.base.pop ? eq / A.base.pop * 1e5 : null, eqE / (e.pop_2025 || e.pop_censo) * 1e5, 'd1', 'por 100 mil hab. · museus, bibliotecas, Pontos');
    }
    return K;
  };
  const kpiEl = (K) => {
    const g = document.createElement('div'); g.className = 'lr-kpis';
    K.forEach((q) => {
      const c = document.createElement('div'); c.className = 'lr-kpi';
      const mx = Math.max(Number(q.v) || 0, Number(q.ve) || 0, 1e-9);
      c.innerHTML = '<div class="l"></div><div class="v"></div><div class="s"></div><div class="b"><i class="t"></i></div><div class="b e"><i></i></div><div class="r"></div>';
      c.querySelector('.l').textContent = q.lab; c.querySelector('.v').textContent = F[q.f](q.v); c.querySelector('.s').textContent = q.fonte;
      c.querySelector('.b i').style.width = (has(q.v) ? Number(q.v) / mx * 100 : 0) + '%';
      if (has(q.ve)) { c.querySelector('.b.e i').style.width = (Number(q.ve) / mx * 100) + '%'; c.querySelector('.r').textContent = 'Estado: ' + F[q.f](q.ve); } else { c.querySelector('.b.e').remove(); c.querySelector('.r').remove(); }
      g.append(c);
    });
    return g;
  };
  // cabeçalho numerado, no estilo de cada boletim
  const SEC = {1: 'Síntese executiva', 2: 'Leitura dos dados', 3: 'Articulação entre dimensões', 4: 'Perspectiva para o Senac', 5: 'Limites e acompanhamento'};
  const secHead = (m, n, tit, sub) => {
    const f = document.createDocumentFragment();
    if (m === 'eco') { const d = document.createElement('div'); d.className = 'bol-sec'; d.innerHTML = '<span class="bol-tag"></span><span class="sub"></span>'; d.firstChild.textContent = n + ' · ' + tit; d.lastChild.textContent = sub || ''; f.append(d); return f; }
    const k = Object.assign(document.createElement('div'), {className: 'lr-num', textContent: n + ' · ' + SEC[n]});
    const d = document.createElement('div'); d.className = 'rt-sec'; d.innerHTML = '<span class="rt-ic">✦</span><div><h3></h3><p class="rt-sub2"></p></div>'; d.querySelector('h3').textContent = tit; d.querySelector('.rt-sub2').textContent = sub || '';
    f.append(k, d); return f;
  };
  const sintese = (m, x, A) => {
    const S = [], est = !x.rt && x.r.nivel === 'Estado', e = A.e;
    const cmp = (v, ref, f) => (est ? '' : ' (Estado: ' + F[f](ref) + ')');
    if (m === 'eco' || m === 'rt') {
      if (!has(A.base.cri_emp) || !A.base.cri_emp) S.push('O CEMPRE 2024 não registra empregos formais criativos no recorte, ou o dado está sob sigilo: a leitura do mercado criativo deve se apoiar na região imediata ou na GO.'); else S.push('A economia criativa reúne ' + F.int(A.base.cri_emp) + ' empregos formais, ' + F.pct2(A.base.cri_part_emp) + ' do emprego formal' + cmp(A.base.cri_part_emp, e.cri_part_emp, 'pct2') + ' (IBGE, CEMPRE 2024). ' + (est ? '' : pos(A.base.cri_part_emp, e.cri_part_emp, 0.1) === 'abaixo' ? 'O peso menor que o do Estado indica espaço para ampliar a base produtiva criativa.' : pos(A.base.cri_part_emp, e.cri_part_emp, 0.1) === 'acima' ? 'O peso maior que o do Estado indica um mercado criativo já consolidado, que pede atualização e especialização.' : 'O peso é semelhante ao do Estado.'));
      if (A.tec) S.push('A formação técnica em áreas criativas soma ' + F.int(A.tec) + ' matrículas, ' + F.d1(A.t10) + ' a cada 10 mil habitantes' + cmp(A.t10, A.t10e, 'd1') + (A.nucTec ? ', com predomínio do núcleo ' + A.nucTec[0] + ' (' + F.pct1(A.nucTec[1] / A.tec * 100) + ')' : '') + '; o Senac responde por ' + F.pct1(A.senac) + ' delas' + cmp(A.senac, A.senacE, 'pct1') + ' (INEP, Censo Escolar 2025).');
      else S.push('Não há matrículas em cursos técnicos de áreas criativas no recorte (INEP, Censo Escolar 2025): a formação criativa local depende de cursos livres, da educação a distância ou do deslocamento a outros municípios.');
      if (m === 'eco' && !x.rt && has(x.r.idpec)) S.push('O potencial de desenvolvimento da economia criativa (IDPEC-SP) é ' + N1.format(x.r.idpec) + ' de 100' + (x.r.idpec_faixa ? ', faixa ' + String(x.r.idpec_faixa).toLowerCase() : '') + (est ? '' : ' (Estado: ' + N1.format(e.idpec) + ')') + '.');
      if (m === 'rt') { const top = x.ms.slice().sort((p1, p2) => (p2.cri_emp || 0) - (p1.cri_emp || 0))[0]; if (top && A.base.cri_emp) S.push(nomeT(top) + ' concentra ' + F.pct1((top.cri_emp || 0) / A.base.cri_emp * 100) + ' dos empregos criativos da região: a leitura deve considerar a diferença entre o polo e os demais municípios.'); }
      S.push('Por que importa: a relação entre o tamanho do mercado criativo formal e a oferta de formação ajuda a decidir onde ampliar a oferta regular do Senac e onde testar ofertas em rede.');
    }
    if (m === 'cult') {
      const n = A.base.n, cpf = A.s2.snc_cpf3 || 0;
      S.push((n > 1 ? 'As prefeituras destinaram R$ ' : 'A prefeitura destinou R$ ') + N2.format(A.base.gc_pc || 0) + ' por habitante à cultura em 2025' + cmp(A.base.gc_pc, e.gc_mun_pc_2025, 'brl2') + ' (Siconfi/DCA, valores nominais).');
      S.push(n > 1 ? F.int(cpf) + ' dos ' + F.int(n) + ' municípios têm o CPF da Cultura completo (conselho, plano e fundo) e ' + F.int(A.s2.snc_ad || 0) + ' têm adesão publicada ao Sistema Nacional de Cultura (Ministério da Cultura, fev/2026).' : (cpf ? 'O município tem o CPF da Cultura completo (conselho, plano e fundo)' : 'O município ainda não comprovou os três componentes do CPF da Cultura (conselho, plano e fundo)') + ' (Ministério da Cultura, SNC, fev/2026).');
      if (!x.rt && has(x.r.pnab_c2_anual_pc)) S.push('Pela Política Nacional Aldir Blanc, o recorte recebe R$ ' + N2.format(x.r.pnab_c2_anual_pc) + ' por habitante ao ano no Ciclo 2' + (has(x.r.pnab_c1_exec_pct) ? ', e executou ' + F.pct1(x.r.pnab_c1_exec_pct) + ' do Ciclo 1 (extratos bancários)' : '') + '.');
      S.push('Por que importa: a capacidade institucional e o volume de recursos da política cultural indicam onde a formação em gestão, projetos e prestação de contas tende a gerar resultado mais rápido.');
    }
    return S;
  };

  const artic = (m, x, A) => {
    const R = [], e = A.e, est = !x.rt && x.r.nivel === 'Estado', s2 = A.s2, se = A.se || {};
    const per100k = (v) => (A.base.pop && has(v) ? v / A.base.pop * 1e5 : null), per100kE = (v) => (has(v) ? v / (e.pop_2025 || e.pop_censo) * 1e5 : null);
    // economia criativa × educação
    if (A.base.cri_part_emp && A.tec) {
      const rf = A.t10 / A.t10e, re = A.base.cri_part_emp / e.cri_part_emp, vz = (q) => N1.format(q) + (q < 2 ? ' vez' : ' vezes');
      R.push(['Economia criativa e educação', 'A densidade de formação técnica criativa equivale a ' + vz(rf) + ' a do Estado, e o peso do emprego criativo, a ' + vz(re) + '. ' + (rf < 0.9 && re < 0.9 ? 'Formação e mercado formal estão abaixo da média paulista; ainda assim, a formação é proporcionalmente maior que o mercado formal, o que pode indicar egressos atuando por conta própria, fora do recorte ou em outros setores (hipótese a verificar com a unidade).' : rf / re >= 1.5 ? 'A formação está à frente do mercado formal: as hipóteses são um polo que atende o entorno, egressos que trabalham por conta própria ou em outros mercados, ou baixa absorção local.' : re / rf >= 1.5 ? 'O mercado formal está à frente da formação local: as empresas tendem a recrutar quem se formou em outros territórios ou em cursos livres.' : 'Formação e mercado guardam proporção parecida com a do Estado.'), 'Associação entre bases diferentes (CEMPRE 2024 e Censo Escolar 2025); não indica causa.']);
    }
    // cultura × escola
    if (s2.esc) R.push(['Cultura e escola', F.pct1(s2.esc_mat_art / s2.esc * 100) + ' das escolas públicas têm material para atividades artísticas' + (est ? '' : ' (Estado: ' + F.pct1(se.esc_mat_art / se.esc * 100) + ')') + '. É a primeira porta de contato com as linguagens criativas e um ponto de articulação entre redes de ensino e formação profissional.', 'Fato observado (INEP, Censo Escolar 2025); a relação com a formação criativa é hipótese a investigar.']);
    // cultura × território
    const eq = (s2.mus || 0) + (s2.bib || 0) + (s2.pcult || 0), eqE = (se.mus || 0) + (se.bib || 0) + (se.pcult || 0);
    if (A.base.pop && eq) R.push(['Cultura e território', 'O recorte tem ' + F.int(s2.mus) + ' museus, ' + F.int(s2.bib) + ' bibliotecas públicas e ' + F.int(s2.pcult) + ' Pontos de Cultura cadastrados, ' + F.d1(per100k(eq)) + ' equipamentos e redes a cada 100 mil habitantes' + (est ? '' : ' (Estado: ' + F.d1(per100kE(eqE)) + ')') + '. São espaços de prática, circulação e parceria para ofertas formativas.', 'Fato observado em cadastros nacionais (Ibram, SNBP, Rede Cultura Viva); ausência no cadastro não significa ausência no território.']);
    // cultura × economia
    if (has(A.base.gc_pc) && has(A.base.cri_part_emp)) R.push(['Política cultural e mercado criativo', 'O gasto municipal com cultura é de R$ ' + N2.format(A.base.gc_pc) + ' por habitante' + (est ? '' : ' (Estado: R$ ' + N2.format(e.gc_mun_pc_2025) + ')') + '. No conjunto dos municípios paulistas, esse gasto não acompanha a economia criativa formal entre cidades de mesmo porte: investimento cultural não se converte, por si, em trabalho formal.', 'Associação estimada no painel (aba Dados Territoriais, IDPEC-SP); leitura para o conjunto do Estado, não causal.']);
    if (m === 'rt') R.push(['Turismo e economia criativa', 'O painel não traz fluxo turístico nem sazonalidade. A presença de atividades criativas nos municípios da região pode apoiar a oferta turística, mas a relação é de associação e precisa ser verificada com os agentes do território.', 'Hipótese a investigar.']);
    return R;
  };


  const fichaDraw = (m) => (el) => {
    const x = rec(m); if (!x || !terr('35')) { el.replaceChildren(Object.assign(document.createElement('p'), {textContent: 'Escolha um recorte para montar a síntese.'})); return; }
    const A = agg(m, x), nm = x.ms.length;
    const kick = Object.assign(document.createElement('div'), {className: 'lr-kick', textContent: MODN[m] + ' · ' + x.nome + ' · ' + PER[m]});
    const tt = Object.assign(document.createElement('h2'), {className: 'lr-tit', textContent: titulo(m, x, A)});
    const chips = document.createElement('div'); chips.className = 'lr-chips';
    [['Recorte', x.nivelTxt + (nm > 1 ? ' · ' + F.int(nm) + ' municípios' : '')], ['Comparação', x.rt ? 'Estado de São Paulo' : refTxt(x.r)], ['Dados de', ultima() + ' · próxima revisão ' + proxima()]].forEach(([k, v]) => { const c = document.createElement('span'); c.innerHTML = '<b></b> '; c.firstChild.textContent = k; c.append(v); chips.append(c); });
    const S = sintese(m, x, A), porque = S.length && /^Por que importa/.test(S[S.length - 1]) ? S.pop().replace(/^Por que importa: /, '') : null;
    const ul = document.createElement('ul'); ul.className = 'lr-sint'; S.forEach((t) => ul.append(Object.assign(document.createElement('li'), {textContent: t})));
    const parts = [secHead(m, 1, SEC[1], 'o essencial do recorte em uma página'), kick, tt, chips, kpiEl(kpis(m, x, A)), Object.assign(document.createElement('div'), {className: 'lr-h4', textContent: 'Principais achados'}), ul];
    if (porque) { const pq = document.createElement('div'); pq.className = 'lr-porque'; pq.innerHTML = '<b>Por que importa</b> '; pq.append(porque.charAt(0).toUpperCase() + porque.slice(1)); parts.push(pq); }
    el.replaceChildren(...parts);
  };
  const GRAU = (g) => (/^Fato/.test(g) ? ['fato', 'Fato observado'] : /^Associa/.test(g) ? ['assoc', 'Associação'] : ['hip', 'Hipótese']);
  const articDraw = (m) => (el) => {
    const x = rec(m); if (!x || !terr('35')) { el.replaceChildren(); return; }
    const A = agg(m, x);
    const intro = Object.assign(document.createElement('p'), {className: 'lr-intro', textContent: 'Como economia criativa, cultura, educação e território se relacionam ' + onde(x) + '. Cada leitura indica o grau de evidência: associação não é causa.'});
    const box = document.createElement('div'); box.className = 'lr-art';
    artic(m, x, A).forEach(([t, txt, g]) => { const [cls, lab] = GRAU(g); const d = document.createElement('div'); d.className = 'lr-art-i ' + cls; const bd = Object.assign(document.createElement('span'), {className: 'lr-badge ' + cls, textContent: lab}); d.append(bd, Object.assign(document.createElement('h4'), {textContent: t}), Object.assign(document.createElement('p'), {textContent: txt}), Object.assign(document.createElement('p'), {className: 'g', textContent: g})); box.append(d); });
    el.replaceChildren(secHead(m, 3, SEC[3], 'relações entre as dimensões e o grau de evidência'), intro, box);
  };
  // renumeração das seções existentes e dos fólios
  const ECO_MAP = [[/^1 · Panorama/, 2, 'panorama do ecossistema'], [/^2 · Setores criativos potenciais/, 2, 'setores criativos potenciais'], [/^3 · Pontos de ancoragem/, 4, 'pontos de ancoragem'], [/^4 · Caminhos possíveis/, 4, 'caminhos possíveis']];
  const RT_MAP = [[/^(Volume e participação|Quem compõe|Cultura e presença do Senac|Setores criativos e turismo|Panorama da cultura|Institucionalidade cultural|PNAB Ciclo 2)/, 2], [/^(Pontos de ancoragem|Caminhos possíveis)/, 4]];
  const renumerar = (m, doc) => {
    if (m === 'eco') doc.querySelectorAll('.bol-page:not([class*="lr-pg"]) .bol-sec .bol-tag').forEach((t) => {
      if (t.dataset.lr) return; const r = ECO_MAP.find(([re]) => re.test(t.textContent)); if (!r) return;
      const sub = t.parentElement.querySelector('.sub'); const s0 = sub ? sub.textContent.trim() : '';
      t.dataset.lr = '1'; t.textContent = r[1] + ' · ' + SEC[r[1]];
      if (sub) sub.textContent = r[2] + (s0 ? ' · ' + s0 : ''); else t.parentElement.append(Object.assign(document.createElement('span'), {className: 'sub', textContent: r[2]}));
    });
    else doc.querySelectorAll('.bol-page:not([class*="lr-pg"])').forEach((pg) => {
      if (pg.querySelector('.lr-num')) return;
      const h = pg.querySelector('.rt-sec h3'), alvo = h ? h.closest('.rt-sec') : pg.querySelector('.rt-sintese');
      if (!alvo || pg.classList.contains('rt-capa') || pg.classList.contains('capa')) return;
      const r = h ? RT_MAP.find(([re]) => re.test(h.textContent.trim())) : [null, 4];
      if (!r) return;
      alvo.insertAdjacentElement('beforebegin', Object.assign(document.createElement('div'), {className: 'lr-num', textContent: r[1] + ' · ' + SEC[r[1]]}));
    });
    const pgs = [...doc.querySelectorAll(':scope > .bol-page')].filter((q) => !q.classList.contains('lr-vazia'));
    pgs.forEach((pg, i) => { let fo = pg.querySelector(':scope > .bol-folio'); if (!fo && pg.className.includes('lr-pg')) { fo = document.createElement('div'); fo.className = 'bol-folio'; fo.innerHTML = '<span>Programa Territórios que Criam · Senac SP</span><span></span>'; pg.append(fo); } if (fo && fo.lastElementChild) fo.lastElementChild.textContent = String(i + 1); });
  };

  // Boletim Cultura: a página "Quem compõe o recorte" passa para a página da PNAB (melhor aproveitamento)
  const fundirCult = (doc) => {
    const p3 = doc.querySelector('#bolc-p3'), p4 = doc.querySelector('#bolc-p4'); if (!p3 || !p4 || p4.classList.contains('lr-vazia')) return;
    const fo = p3.querySelector(':scope > .bol-folio');
    const sec = p4.querySelector(':scope > .rt-sec'); if (sec) sec.classList.add('lr-sec-mini');
    [...p4.children].filter((c) => !c.classList.contains('bol-logo') && !c.classList.contains('lr-num') && !c.classList.contains('bol-folio')).forEach((c) => p3.insertBefore(c, fo));
    p3.querySelectorAll('[data-draw="bolc-par"], [data-draw="bolc-tab4"]').forEach((t) => t.classList.add('lr-inl'));
    p3.classList.add('lr-merge'); p4.classList.add('lr-vazia');
  };
  const montar = () => {
    [['eco', 'bol-doc'], ['cult', 'bol-doc-cult'], ['rt', 'bol-doc-rt']].forEach(([m, id]) => {
      const doc = document.getElementById(id); if (!doc) return; if (doc.querySelector('.lr-pg-' + m)) { if (m === 'cult') fundirCult(doc); renumerar(m, doc); return; }
      const pages = doc.querySelectorAll(':scope > .bol-page'); if (!pages.length) return;
      const src = 'territorios fontes formtec sniic';
      const p1 = document.createElement('section'); p1.className = 'bol-page lr-pg-' + m + (m === 'eco' ? '' : ' rt-pg');
      p1.innerHTML = '<div class="bol-logo" role="img" aria-label="Senac"></div><div data-draw="lr-ficha-' + m + '" data-source="' + src + '"></div>';
      pages[0].insertAdjacentElement('afterend', p1);
      const p2 = document.createElement('section'); p2.className = 'bol-page lr-pg-' + m + (m === 'eco' ? '' : ' rt-pg');
      p2.innerHTML = '<div class="bol-logo" role="img" aria-label="Senac"></div><div data-draw="lr-lim-' + m + '" data-source="' + src + '"></div>';
      doc.append(p2);
      const p3 = document.createElement('section'); p3.className = 'bol-page lr-pg-' + m + (m === 'eco' ? '' : ' rt-pg');
      p3.innerHTML = '<div class="bol-logo" role="img" aria-label="Senac"></div><div data-draw="lr-art-' + m + '" data-source="' + src + ' sniic"></div>';
      if (m === 'cult') fundirCult(doc);
      renumerar(m, doc);
      const alvo = [...doc.querySelectorAll(':scope > .bol-page')].find((q) => { const h = q.querySelector('.bol-sec .bol-tag, .lr-num'); return h && /^4 ·/.test(h.textContent); });
      if (alvo) alvo.insertAdjacentElement('beforebegin', p3); else p2.insertAdjacentElement('beforebegin', p3);
      dash.draw('lr-art-' + m, articDraw(m));
      dash.draw('lr-ficha-' + m, fichaDraw(m));
      renumerar(m, doc);
      dash.draw('lr-lim-' + m, limDraw(m));
    });
  };
  montar(); if (dash.onData) dash.onData(montar);
})();
