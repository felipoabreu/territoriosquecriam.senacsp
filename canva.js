(() => {
  // ===== Canvas | Conexões Criativas — instrumento estratégico para pensar ofertas formativas e oportunidades locais =====
  // Aba própria: Oferta em Perspectiva (ao lado do Boletim estratégico). Página única em A4 (versão de bolso) ou A3 (versão de oficina).
  // Referência estética: boletim de Economia da Cultura (paleta e tipografia de boletim.css).
  if (!window.dash || document.getElementById('cv-css')) return;
  const aba = document.getElementById('oferta'); const doc = document.getElementById('bol-doc-canva'); if (!aba || !doc) return;

  // ---------- recorte: o mesmo seletor do Boletim estratégico (eixo Ecossistema Criativo) ----------
  // O grupo "Recorte" (Unidade Senac / Municípios atendidos / Cidade) é um só: ele acompanha a aba aberta,
  // para que unidade e cidade escolhidas valham nas duas abas sem duplicar listas.
  const rec = document.querySelector('#boletim .bol-modo[aria-label="Recorte do boletim"]');
  const casaBol = rec ? document.createComment('recorte do boletim') : null; if (rec) rec.before(casaBol);
  const slot = document.getElementById('ofe-recorte');
  const posRec = () => {
    if (!rec) return;
    const naOferta = !aba.hidden;
    if (naOferta && rec.parentElement !== slot) slot.append(rec);
    if (!naOferta && rec.parentElement === slot) casaBol.after(rec);
  };
  document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => setTimeout(posRec, 0)));
  new MutationObserver(posRec).observe(aba, {attributes: true, attributeFilter: ['hidden']}); posRec();
  // compatibilidade com links antigos (?bmod=canva): abre a nova aba
  if (String(dash.params().bmod ?? '') === 'canva') { dash.setParams({bmod: ''}); document.querySelectorAll('.tab[data-tab="oferta"]').forEach((b) => b.click()); }

  // ---------- visualização no painel: a página inteira cabe na largura e na altura da tela (o PDF segue em tamanho real) ----------
  const pg0 = doc.querySelector('.cv-page'); const fit = document.createElement('div'); fit.className = 'cv-fit'; pg0.before(fit); fit.append(pg0);
  const ajustar = () => {
    const pg = fit.querySelector('.cv-page'); if (!pg || aba.hidden || document.documentElement.classList.contains('bol-imprimindo')) return;
    const w = pg.offsetWidth, h = pg.offsetHeight; if (!w || !h) return;
    const larg = doc.clientWidth - 16, alt = Math.max(320, window.innerHeight - 32);
    const k = Math.min(1, larg / w, alt / h);
    pg.style.transform = k < 1 ? 'scale(' + k.toFixed(4) + ')' : '';
    fit.style.width = Math.floor(w * k) + 'px'; fit.style.height = Math.floor(h * k) + 'px';
  };
  if ('ResizeObserver' in window) new ResizeObserver(() => ajustar()).observe(doc);
  window.addEventListener('resize', ajustar);
  new MutationObserver(() => setTimeout(ajustar, 50)).observe(aba, {attributes: true, attributeFilter: ['hidden']});
  window.addEventListener('afterprint', () => setTimeout(ajustar, 50));

  const fmt = document.getElementById('ofe-formato');
  const FMT = () => (String(dash.params().cvf ?? '') === 'a3' ? 'a3' : 'a4');
  fmt.querySelectorAll('[data-cvf]').forEach((b) => b.addEventListener('click', () => dash.setParams({cvf: b.dataset.cvf === 'a3' ? 'a3' : ''})));

  // ---------- estilos (paleta do boletim de Economia da Cultura) ----------
  document.head.insertAdjacentHTML('beforeend', '<style id="cv-css">'
    + '.cv-doc{--t:#004587;--ref:#F39200;display:flex;justify-content:center;padding:6mm 0;overflow:hidden}.cv-fit{position:relative;flex:none}.cv-fit>.cv-page{position:absolute!important;left:0;top:0;transform-origin:0 0}'
    + '.bol-imprimindo .cv-fit{width:auto!important;height:auto!important}.bol-imprimindo .cv-fit>.cv-page{position:relative!important;transform:none!important}.bol-imprimindo .cv-doc{padding:0;overflow:visible;display:block!important;width:auto!important}.bol-imprimindo .cv-fit{display:block;margin:0!important}.bol-imprimindo .cv-page{margin:0!important}@media print{.cv-fit{width:auto!important;height:auto!important}.cv-fit>.cv-page{position:relative!important;transform:none!important}.cv-doc{padding:0!important;overflow:visible!important;display:block!important}.cv-page{margin:0!important}}#ofe-recorte:empty{display:none}#ofe-recorte>.bol-modo{display:flex!important}'
    + '.cv-page{background:#F0F4F8;color:#1F2A37;font-family:var(--bol-fonte,Arial,Verdana,sans-serif);box-shadow:0 2mm 6mm rgba(0,0,0,.12);box-sizing:border-box;overflow:hidden;position:relative}'
    + '.cv-page.a4{width:210mm;height:297mm;padding:8mm 8mm 6mm;font-size:8pt;line-height:1.25}.cv-page.a3{width:297mm;height:420mm;padding:10mm 11mm 8mm;font-size:10pt;line-height:1.2}.cv-page *{box-sizing:border-box}'
    + '.cv-top{height:2.2mm;display:flex;margin:-8mm -8mm 4mm}.a3 .cv-top{margin:-10mm -11mm 5mm;height:3mm}.cv-top i{display:block;height:100%}'
    + '.cv-head{display:grid;grid-template-columns:1fr auto;gap:3mm;align-items:start;margin-bottom:2.4mm}.cv-tit{font-family:var(--bol-cond,Arial,sans-serif);font-weight:800;text-transform:uppercase;color:#002E5D;line-height:1.02;margin:0}.a4 .cv-tit{font-size:13.5pt}.a3 .cv-tit{font-size:19pt}'
    + '.cv-sub{font-weight:700;color:#1D6FC4;margin:.8mm 0 1.6mm}.a4 .cv-sub{font-size:10.5pt}.a3 .cv-sub{font-size:15pt}'
    + '.cv-meta{display:flex;flex-wrap:wrap;gap:1.2mm 1.6mm}.cv-meta span{background:#E3EDF7;border-radius:2.5mm;padding:.5mm 2.2mm;color:#002E5D}.a4 .cv-meta span{font-size:6.8pt}.a3 .cv-meta span{font-size:9pt}.cv-meta b{color:#002E5D}'
    + '.cv-selo{justify-self:end;text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:1.5mm}.cv-selo .bol-logo{position:static!important;margin:0!important}.cv-selo .s{display:inline-block;font-weight:800;text-transform:uppercase;letter-spacing:.05em;border-radius:2mm;padding:1mm 2.6mm;color:#fff;background:#004587}.cv-selo .s.ins{background:#9B2C2C}.cv-selo .s.sin{background:#5B6675}.a4 .cv-selo .s{font-size:7pt}.a3 .cv-selo .s{font-size:9.5pt}.cv-selo .bol-logo{margin:0 0 1.5mm auto}'
    + '.cv-body{display:grid;gap:3mm}.a4 .cv-body{grid-template-columns:1fr}.a3 .cv-body{grid-template-columns:1fr;gap:4mm}.a3 .s1,.a3 .s2,.a3 .s4{grid-column:span 4}.a3 .s3{grid-column:span 8}.a3 .cv-grid>.cv-res{grid-column:span 4}.a3 .cv-res li{margin:.4mm 0;line-height:1.2}.a3 .cv-res{padding:2.4mm 3.2mm}.a3 .cv-notas{padding-top:1.2mm}.a3 .cv-notas div{height:6mm;padding:.4mm 1.6mm}.a3 .cv-q li{line-height:1.2}.a3 .cv-tab td{line-height:1.2!important;padding:.6mm 1mm}.a3 .s5{grid-column:span 9!important}.a3 .cv-tab th{letter-spacing:0;font-size:9pt!important}.a3 .s6{grid-column:span 3!important}.a3 .cv-q li{margin:.2mm 0}'
    + '.cv-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:1.3mm 2mm}.a4 .cv-q{padding:1.5mm 2.2mm}.a4 .cv-qh{margin-bottom:.5mm}.a4 .cv-big{margin:0 0 .4mm}.a4 .cv-cmp{margin:.3mm 0 .4mm}.a4 .cv-body{gap:2mm}.a3 .cv-grid{gap:2.2mm}.cv-q{grid-column:span 6}.a4 .s5,.a4 .s6{grid-column:span 12}.a4 .s7,.a4 .s8,.a4 .s9{grid-column:span 4}.a4 .s10{grid-column:span 12}.a3 .s5,.a3 .s6,.a3 .s10{grid-column:span 12}.a3 .s7,.a3 .s8,.a3 .s9{grid-column:span 4}'
    + '.cv-gr{grid-column:1/-1;margin-bottom:-.4mm;font-family:var(--bol-cond,Arial,sans-serif);font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#002E5D;display:flex;align-items:center;gap:2mm;margin-top:.6mm}.cv-gr::after{content:"";flex:1;height:.5mm;background:currentColor;opacity:.25}.a4 .cv-gr{font-size:7pt}.a3 .cv-gr{font-size:10pt}'
    + '.cv-q{background:#fff;border-radius:1.6mm;padding:1.8mm 2.4mm;border-top:1.2mm solid var(--c,#004587);box-shadow:0 .3mm 1mm rgba(0,0,0,.06);display:flex;flex-direction:column;min-width:0}.a3 .cv-q{padding:2.4mm 3.2mm}'
    + '.cv-q.g1{--c:#004587}.cv-q.g2{--c:#F39200;background:#FFFBF4}.cv-q.g3{--c:#5FB4E5;background:#F7FBFE}.cv-q.g4{--c:#002E5D;background:#002E5D;color:#fff}'
    + '.cv-qh{display:flex;align-items:baseline;gap:1.6mm;margin-bottom:1mm}.cv-qh .n{font-family:var(--bol-cond,Arial,sans-serif);font-weight:800;color:var(--c);font-size:1.6em;line-height:1}.cv-q.g4 .cv-qh .n{color:#F39200}.cv-qh h3{margin:0;font-family:var(--bol-cond,Arial,sans-serif);font-weight:800;text-transform:uppercase;letter-spacing:.02em;font-size:1.12em;color:#002E5D}.cv-q.g4 .cv-qh h3{color:#fff}'
    + '.cv-big{display:flex;align-items:baseline;gap:1.6mm;margin:.4mm 0 .8mm}.cv-big b{font-size:1.7em;font-weight:800;color:#002E5D;line-height:1;font-variant-numeric:tabular-nums}.cv-q.g4 .cv-big b{color:#fff}.cv-big span{font-size:.86em;color:#5B6675}.cv-q.g4 .cv-big span{color:#C9D7E6}'
    + '.cv-q ul{margin:0;padding-left:3.4mm}.cv-q li{margin:.3mm 0;line-height:1.25;font-size:1em}.cv-q p{margin:.3mm 0;line-height:1.25}.cv-q .val{display:inline-block;font-size:.8em;font-weight:800;text-transform:uppercase;letter-spacing:.04em;background:#E3EDF7;color:#002E5D;border-radius:1.6mm;padding:.1mm 1.4mm;margin-right:1mm}.cv-q.g4 .val{background:#F39200;color:#1F2A37}'
    + '.cv-q .val.vh{background:#FDF0DC;color:#8A4B00}.cv-q .val.vo{background:#DCEFE2;color:#1E5631}.cv-q .val.vd{background:#E3EDF7;color:#002E5D}.cv-q .val.vi{background:#EEF0F3;color:#3D4855}.cv-q.g4 .val{background:#F39200;color:#1F2A37}.cv-lead{color:#5B6675;font-size:.92em}.cv-ast{color:#5B6675;font-size:.86em;margin-top:.8mm!important;border-top:.2mm dashed #F1E2CB;padding-top:.6mm}.cv-perg{margin:.4mm 0 .6mm;padding-left:4mm}.cv-perg li{margin:.2mm 0}'
    + '.cv-cmp{display:grid;grid-template-columns:auto 1fr auto;gap:.5mm 1.6mm;align-items:center;font-size:.86em;margin:.6mm 0 .8mm}.cv-cmp .b{height:1.8mm;background:#E3EDF7;border-radius:1mm;overflow:hidden}.cv-cmp .b i{display:block;height:100%}.cv-cmp .t i{background:var(--t)}.cv-cmp .r i{background:var(--ref)}.cv-cmp em{font-style:normal;font-variant-numeric:tabular-nums;font-weight:700}'
    + '.cv-tab{width:100%;table-layout:fixed;border-collapse:collapse;font-size:1em}.cv-page.a4 .cv-tab td,.cv-page.a4 .cv-tab th{font-size:8pt!important;line-height:1.22!important}.cv-page.a3 .cv-tab td,.cv-page.a3 .cv-tab th{font-size:10pt!important;line-height:1.25!important}.a4 .cv-tab th{font-size:6.8pt!important}.cv-tab th{text-align:left;font-size:.82em;text-transform:uppercase;letter-spacing:.03em;color:#B86500;border-bottom:.4mm solid #F39200;padding:.6mm 1mm}.cv-tab td{border-bottom:.2mm solid #F1E2CB;padding:.8mm 1mm;vertical-align:top;line-height:1.28}.cv-tab td b{color:#002E5D}'
    + '.cv-conf{display:inline-block;border-radius:1.4mm;padding:0 1.4mm;font-weight:800;font-size:.84em;text-transform:uppercase}.cv-conf.alto{background:#DCEFE2;color:#1E5631}.cv-conf.medio{background:#FDF0DC;color:#8A4B00}.cv-conf.baixo{background:#EEF0F3;color:#3D4855}'
    + '.cv-un{display:grid;grid-template-columns:auto 1fr auto;gap:.6mm 1.6mm;align-items:center;font-size:.9em}.cv-un .b{height:1.8mm;background:#FBE3C0;border-radius:1mm;overflow:hidden}.cv-un .b i{display:block;height:100%;background:#004587}'
    + '.cv-notas{margin-top:auto;padding-top:1.6mm}.cv-notas div{border:.3mm dashed #C9D7E6;border-radius:1.2mm;height:9mm;font-size:.78em;color:#5B6675;padding:.8mm 1.6mm}.cv-q.g4 .cv-notas div{border-color:#4D6C8E;color:#C9D7E6}'
    + '.cv-res{background:#fff;border-radius:1.6mm;border-left:1.4mm solid #F39200;padding:1.8mm 2.6mm}.a4 .cv-res ol{columns:2;column-gap:5mm}.a4 .cv-res li{break-inside:avoid;margin:.2mm 0;line-height:1.22}.a4 .cv-res h3{margin-bottom:.6mm}.a3 .cv-res{border-left:0;border-top:1.6mm solid #F39200;align-self:start;padding:4mm}.cv-res h3{margin:0 0 1.2mm;font-family:var(--bol-cond,Arial,sans-serif);font-weight:800;text-transform:uppercase;color:#002E5D;font-size:1.15em}.cv-res ol{margin:0;padding-left:4mm}.cv-res li{margin:.6mm 0;line-height:1.32}.cv-res li b{color:#002E5D}'
    + '.cv-page.land.a4{width:297mm;height:210mm;padding:6mm 8mm 11mm}.cv-page.land.a3{width:420mm;height:297mm;padding:8mm 11mm 14mm}.cv-page.land{display:flex;flex-direction:column;flex-shrink:0;margin-left:0;margin-right:0}'
    + '.land .cv-body{flex:1;min-height:0;display:flex}.land .cv-grid{flex:1;display:grid;grid-template-columns:40fr 30fr 30fr;grid-template-rows:auto 1fr;gap:2mm 2.4mm}.land.a3 .cv-grid{gap:3mm 3.4mm;grid-template-columns:47fr 26.5fr 26.5fr}.land.a3 .cv-tit{font-size:26pt;letter-spacing:.01em}.land.a4 .cv-tit{font-size:18pt;letter-spacing:.01em}.land.a3 .cv-head{grid-template-columns:1.25fr 1fr auto;gap:5mm;align-items:center}.land.a3 .cv-meta{align-content:center}.land.a3 .cv-sub{font-size:13pt}.land .cv-c1q{grid-template-columns:1fr 1fr 1.3fr 1fr!important}.land.a3 .cv-notas div{height:5mm}.land.a3 .cv-q{padding:2mm 3mm}.land .cv-tab th{letter-spacing:0}'
    + '.land .cv-col{display:flex;flex-direction:column;gap:1.6mm;min-width:0}.land.a3 .cv-col{gap:2.4mm}.land .cv-col>.cv-q,.land .cv-col>.cv-res{flex:1 1 auto}.land .cv-res{border-left:0;border-top:1.4mm solid #F39200}.land .cv-c1q>.cv-q,.land .cv-col>.cv-q,.land .cv-band>.cv-q,.land .cv-band>.cv-res{grid-column:auto!important;grid-row:auto!important}.land .cv-c1{grid-column:1/-1}.land .cv-c1q{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:1.6mm}.land.a3 .cv-c1q{gap:2.4mm}'
    + '.land .cv-band{grid-column:1/-1;display:grid;grid-template-columns:2fr 1fr;gap:2.4mm;align-items:stretch}.land .cv-band>.cv-gr{grid-column:1/-1}.land .cv-gr{margin:0}.land .cv-res ol{columns:1!important}.land .cv-band .cv-res{align-self:stretch;border-left:0;border-top:1.4mm solid #F39200}'
    + '.cv-foot{position:absolute;left:0;right:0;bottom:0;padding:1.6mm 9mm 2.2mm;border-top:.3mm solid #C9D7E6;color:#5B6675;line-height:1.3;background:#F0F4F8}.a4 .cv-foot{font-size:6.2pt;padding:1.2mm 8mm 1.8mm}.a3 .cv-foot{font-size:8pt;padding:2mm 12mm 3mm}'
    + 'html.cv-a3-print .cv-doc,html.cv-a4-print .cv-doc{padding:0}'
    + '@media print{.cv-doc{padding:0!important}.cv-page{box-shadow:none!important}}'
    + '</style>');

  // ---------- dados ----------
  const nf = (a, b) => new Intl.NumberFormat('pt-BR', {minimumFractionDigits: a, maximumFractionDigits: b});
  const N0 = nf(0, 0), N1 = nf(1, 1), N2 = nf(2, 2);
  const has = (v) => v !== null && v !== undefined && v !== '' && !(typeof v === 'number' && isNaN(v));
  const F = {int: (v) => (has(v) ? N0.format(v) : '—'), d1: (v) => (has(v) ? N1.format(v) : '—'), pct1: (v) => (has(v) ? N1.format(v) + '%' : '—'), pct2: (v) => (has(v) ? N2.format(v) + '%' : '—'), brl2: (v) => (has(v) ? 'R$ ' + N2.format(v) : '—')};
  const rows = (id) => { const d = dash.data(id); if (!d || d.status !== 'ok') return null; const x = d.data; return Array.isArray(x) ? x : (x && (x.rows || x.data)) || null; };
  const idx = {};
  const by = (id, cod) => { const r = rows(id); if (!r) return null; if (!idx[id] || idx[id].src !== r) idx[id] = {src: r, m: new Map(r.map((x) => [String(x.cod), x]))}; return idx[id].m.get(String(cod)) || null; };
  const ci = (v) => (has(v) ? String(Math.round(Number(v))) : null);
  const terr = (c) => by('territorios', c);
  const nomeT = (r) => (r.nivel === 'Estado' ? 'Estado de São Paulo' : String(r.nome).replace(/^RGI(nt)? /, ''));
  const rotulo = (r) => (r.nivel === 'Município' ? 'Município de ' + nomeT(r) : r.nivel === 'Unidade Senac' ? 'Unidade ' + (nomeT(r).startsWith('Senac') ? nomeT(r) : 'Senac ' + nomeT(r)) : r.nivel === 'GO Senac' ? (String(r.cod) === '900' ? 'Capital (GO)' : 'Gerência de Operações ' + nomeT(r)) : r.nivel === 'Estado' ? 'Estado de São Paulo' : r.nivel + ' de ' + nomeT(r));
  const membros = (r) => { const all = rows('territorios') || [], c = String(r.cod); return r.nivel === 'Município' ? [r] : all.filter((x) => x.nivel === 'Município' && (c === '35' || [x.cod_rgint, x.cod_rgi, x.cod_go, x.cod_un].some((v) => ci(v) === c))); };
  const tecT = (o) => (o ? Object.keys(o).filter((k) => /^tec_[A-Z]{2}$/.test(k)).reduce((s, k) => s + (Number(o[k]) || 0), 0) : 0);
  const SEGN = {PU: 'Publicidade e Marketing', AR: 'Arquitetura', DE: 'Design', MO: 'Moda', EX: 'Expressões Culturais', PA: 'Patrimônio e Artes', MU: 'Música', AC: 'Artes Cênicas', ED: 'Editorial', AV: 'Audiovisual', BI: 'Biotecnologia', TI: 'TIC'};
  const ultima = () => { const d = (rows('fontes') || []).map((x) => x.coletado_em).filter(Boolean).sort().pop(); return d ? d.split('-').reverse().join('/') : '—'; };
  const proxima = () => { const h = new Date(); let d = new Date(h.getFullYear(), h.getMonth(), 16); if (h.getDate() >= 16) d = new Date(h.getFullYear(), h.getMonth() + 1, 16); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1); return d.toLocaleDateString('pt-BR'); };
  const recCod = () => String((window.BOL_T && window.BOL_T()) || dash.params().t || '35');

  const montarDados = () => {
    const cod = recCod(), r = terr(cod), e = terr('35'); if (!r || !e) return null;
    const fi = by('bol_ficha', cod) || {}, ms = membros(r);
    const sCod = fi.pequeno && fi.apoio_cod ? String(fi.apoio_cod) : cod;
    const setores = (rows('bol_setores') || []).filter((x) => String(x.cod) === sCod && has(x.potencial)).sort((a, b) => b.potencial - a.potencial);
    const fo = by('formtec', cod), fe = by('formtec', 35), so = by('sniic', cod) || {};
    const tec = tecT(fo), tecE = tecT(fe), pop = r.pop_2025 || r.pop_censo, popE = e.pop_2025 || e.pop_censo;
    const provT = (o) => (o ? ['s', 'e', 'i', 'f', 'u', 'v'].reduce((s, k) => s + (o['prov_' + k] || 0), 0) : 0);
    // unidades e cobertura
    const un = new Map(); let semUn = 0, semUnPop = 0; const popT = ms.reduce((s, m) => s + (m.pop_censo || 0), 0);
    ms.forEach((m) => { const u = ci(m.cod_un); if (!u) { semUn += 1; semUnPop += m.pop_censo || 0; return; } if (!un.has(u)) un.set(u, {n: 0, pop: 0}); const o = un.get(u); o.n += 1; o.pop += m.pop_censo || 0; });
    const unidades = [...un.entries()].map(([u, o]) => { const t = terr(u); return {nome: t ? (nomeT(t).startsWith('Senac') ? nomeT(t) : 'Senac ' + nomeT(t)) : 'Unidade ' + u, go: t && t.cod_go ? (terr(ci(t.cod_go)) || {}).nome : null, n: o.n, pop: o.pop, pct: popT ? o.pop / popT * 100 : null}; }).sort((a, b) => b.pop - a.pop);
    const gos = [...new Set(ms.map((m) => ci(m.cod_go)).filter(Boolean))].map((g) => (terr(g) || {}).nome).filter(Boolean);
    // municípios sem oferta técnica criativa
    const semTec = ms.filter((m) => !tecT(by('formtec', m.cod)));
    const semTecPop = semTec.reduce((s, m) => s + (m.pop_censo || 0), 0);
    const ab = ms.map((m) => m.abandono_em_2025).filter(has);
    const maior = ms.slice().sort((a, b) => (b.pop_censo || 0) - (a.pop_censo || 0))[0];
    // núcleos com emprego formal e sem formação técnica
    const NUC = [['Consumo', ['PU', 'AR', 'DE', 'MO']], ['Cultura', ['EX', 'PA', 'MU', 'AC']], ['Mídias', ['ED', 'AV']], ['Tecnologia', ['BI', 'TI']]];
    const segSemTec = fo ? Object.keys(SEGN).filter((k) => (fo['emp_' + k] || 0) >= 50 && !(fo['tec_' + k] || 0)).map((k) => ({seg: SEGN[k], emp: fo['emp_' + k]})) : [];
    return {cod, r, e, fi, ms, setores, sCod, apoio: sCod !== cod ? terr(sCod) : null, fo, fe, so, tec, tecE, pop, popE, t10: pop ? tec / pop * 1e4 : null, t10e: tecE / popE * 1e4, senac: provT(fo) ? (fo.prov_s || 0) / provT(fo) * 100 : null, senacE: fe ? fe.prov_s / provT(fe) * 100 : null, unidades, semUn, semUnPop, popT, gos, semTec, semTecPop, ab, maior, segSemTec, NUC};
  };

  // ---------- composição preliminar a partir da pontuação dos setores ----------
  const lowerFirst = (t) => t.charAt(0).toLowerCase() + t.slice(1);
  const itemOferta = (s, D) => {
    const nec = s.s_din >= 0.6 ? 'acompanhar a abertura de empresas no segmento (saldo de ' + F.pct1(s.saldo_2025_pct) + ' em 2025)' : s.s_conc >= 0.6 ? 'sustentar a especialização local (' + F.pct1(s.part_pct) + ' das empresas criativas; Estado: ' + F.pct1(s.part_pct_sp) + ')' : has(s.s_est) && s.s_est < 0.4 ? 'estruturar e formalizar os negócios do segmento' : 'ampliar a base do segmento no território';
    const tipo = (has(s.emp_2024) && s.emp_2024 >= 100) || (has(s.s_est) && s.s_est >= 0.5) ? 'Formação técnica e livre' : 'Formação livre e ações de articulação';
    const pub = (has(s.oficios_inc_pct) && s.oficios_inc_pct >= 50 ? 'incorporados em outros setores e ' : '') + (s.s_din >= 0.5 ? 'empreendedores' : 'trabalhadores do segmento');
    const conf = D.fi.pequeno || s.potencial < 40 ? 'baixo' : s.potencial >= 60 && has(s.emp_2024) && s.emp_2024 >= 100 ? 'alto' : 'medio';
    const ev = F.pct1(s.part_pct) + ' das empresas criativas (SP ' + F.pct1(s.part_pct_sp) + ') · saldo 2025 ' + F.pct1(s.saldo_2025_pct) + (has(s.emp_2024) ? ' · ' + F.int(s.emp_2024) + ' empregos' : '');
    return {area: s.grupo, comp: 'A oportunidade está em desenvolver competências em ' + lowerFirst(s.grupo) + ' orientadas a ' + nec + '.', tipo, pub, ev, conf, pot: s.potencial, sc: 'concentração ' + N2.format(s.s_conc) + ' · dinâmica ' + N2.format(s.s_din) + ' · estrutura ' + (has(s.s_est) ? N2.format(s.s_est) : '—') + ' · aderência ' + N2.format(s.s_ader)};
  };

  // ---------- construção do Canva ----------
  const el = (tag, cls, txt) => { const x = document.createElement(tag); if (cls) x.className = cls; if (txt !== undefined) x.textContent = txt; return x; };
  const cmp = (lab, v, ve, f) => { const g = el('div', 'cv-cmp'); const mx = Math.max(Number(v) || 0, Number(ve) || 0, 1e-9); [['t', 'Recorte', v], ['r', 'Estado', ve]].forEach(([k, l, x]) => { g.append(el('span', '', l)); const b = el('div', 'b ' + k); const i = el('i'); i.style.width = (has(x) ? Number(x) / mx * 100 : 0) + '%'; b.append(i); g.append(b, el('em', '', F[f](x))); }); const w = el('div'); w.append(el('p', '', lab), g); return w; };
  const quadro = (n, g, tit) => { const q = el('div', 'cv-q ' + g + ' s' + n); const h = el('div', 'cv-qh'); h.append(el('span', 'n', String(n)), el('h3', '', tit)); q.append(h); return q; };
  const TAGC = {'Hipótese a validar': 'vh', 'Hipótese de trilha': 'vh', 'Oportunidade': 'vo', 'Documentação da demanda': 'vd', 'Inferência': 'vi', 'Não informado': 'vi', 'A validar': 'vh', 'Unidade': 'vd'};
  const lista = (arr) => { const u = el('ul'); arr.filter(Boolean).forEach((t) => { const li = el('li'); if (Array.isArray(t)) { if (t[0]) li.append(el('span', 'val ' + (TAGC[t[0]] || ''), t[0])); li.append(document.createTextNode(t[1])); if (t[2]) li.dataset.cvp = String(t[2]); } else li.textContent = t; u.append(li); }); return u; };
  const big = (v, lab) => { const b = el('div', 'cv-big'); b.append(el('b', '', v), el('span', '', lab)); return b; };
  const notas = (q, a3) => { if (!a3) return; const n = el('div', 'cv-notas'); n.append(el('div', '', 'Anotações da equipe')); q.append(n); };

  const desenhar = (page) => {
    const D = montarDados(); const f = FMT(), a3 = f === 'a3';
    page.className = 'cv-page land ' + f;
    if (!D) { page.replaceChildren(el('p', '', 'Carregando os dados do painel…')); return; }
    const {r, e, fi, ms, setores} = D, est = r.nivel === 'Estado';
    const T = (a4, a3t) => (a3 ? a3t : a4); const TC = (a4) => a4;
    const itens = setores.slice(0, a3 ? 5 : 3).map((s) => itemOferta(s, D));
    const ref = est ? 'períodos anteriores' : r.nivel === 'Município' ? 'região imediata, GO e Estado' : 'GO e Estado';
    // dados de apoio da nova rodada analítica
    const eduRow = (c) => (rows('educacao') || []).find((x) => String(x.cod) === String(c) && x.etapa === 'Ensino médio') || null;
    const em = eduRow(D.cod), emE = eduRow('35');
    const s1 = setores[0], s2 = setores[1], nm1 = s1 ? lowerFirst(s1.grupo) : null, nm2 = s2 ? lowerFirst(s2.grupo) : null;
    const areas = nm2 ? nm1 + ' e ' + nm2 : nm1;
    const nmUn = (u) => (String(nomeT(u)).startsWith('Senac') ? nomeT(u) : 'Senac ' + nomeT(u));
    const unR = r.nivel === 'Unidade Senac' ? r : r.nivel === 'Município' && ci(r.cod_un) ? terr(ci(r.cod_un)) : null;
    const unNome = unR ? nmUn(unR) : D.unidades.length === 1 ? D.unidades[0].nome : D.unidades.length ? F.int(D.unidades.length) + ' unidades Senac' : 'sem unidade de referência';
    const selT = terr(String(dash.params().t || '')); const selMun = selT && selT.nivel === 'Município' && String(selT.cod) !== String(D.cod) ? selT : null;
    const cursos = (rows('formtec_cursos') || []).filter((x) => String(x.cod) === String(D.cod));
    const cS = cursos.filter((x) => x.prov === 's').length;
    const matT = D.fo ? ['s', 'e', 'i', 'f', 'u', 'v'].reduce((s, k) => s + (D.fo['prov_' + k] || 0), 0) : 0;
    const intensos = est ? [] : setores.slice(0, 2).filter((s) => has(s.ql_emp) && s.ql_emp > 1.05);
    const abDif = em && emE && has(em.abandono) && has(emE.abandono) ? em.abandono - emE.abandono : null;
    const abTxt = abDif === null ? '' : abDif > 0.2 ? ', acima da média' : abDif < -0.2 ? ', abaixo da média' : ', na média';

    // cabeçalho (sem selo: o documento é uma análise preliminar)
    const top = el('div', 'cv-top'); [['#002E5D', 62], ['#F39200', 16], ['#5FB4E5', 22]].forEach(([c, w]) => { const i = el('i'); i.style.background = c; i.style.width = w + '%'; top.append(i); });
    const head = el('div', 'cv-head'); const hl = el('div');
    hl.append(el('h1', 'cv-tit', 'Canvas | Conexões Criativas'), el('div', 'cv-sub', 'Análise preliminar para pensar ofertas formativas e oportunidades locais'));
    const meta = el('div', 'cv-meta');
    const recTxt = (r.nivel === 'Município' ? nomeT(r) : r.nivel === 'Unidade Senac' ? 'área de atuação do ' + unNome + ' (' + F.int(ms.length) + ' municípios)' : rotulo(r) + (ms.length > 1 ? ' (' + F.int(ms.length) + ' municípios)' : '')) + (selMun ? ' · município selecionado: ' + nomeT(selMun) : '');
    const unTxt = unR ? unNome + (r.nivel === 'Município' ? ' (atende o município)' : '') : D.unidades.length > 1 ? unNome + (a3 ? ' (maior cobertura: ' + D.unidades[0].nome + ', ' + F.pct1(D.unidades[0].pct) + ' da pop.)' : '') : unNome;
    const goTxt = D.gos.length > 3 ? 'todas as ' + D.gos.length + ' GOs' : D.gos.length ? D.gos.join(', ') : '—';
    [['Recorte', recTxt], ['Unidade', unTxt], ['GO', goTxt], ['Comparação', ref], ['Atualização', ultima() + (a3 ? ' (próxima: ' + proxima() + ')' : '')]].forEach(([k, v]) => { const s = el('span'); s.append(el('b', '', k + ' '), document.createTextNode(v)); meta.append(s); });
    if (a3) head.append(hl, meta); else { hl.append(meta); head.append(hl); }
    const sl = el('div', 'cv-selo'); const lg = el('div', 'bol-logo'); lg.setAttribute('role', 'img'); lg.setAttribute('aria-label', 'Senac'); sl.append(lg);
    head.append(sl);

    // quadros
    const grid = el('div', 'cv-grid');
    grid.append(el('div', 'cv-gr', 'Leitura do território'));
    // 1
    const q1 = quadro(1, 'g1', 'Território e visão');
    q1.append(big(F.int(r.pop_censo), 'habitantes (Censo 2022)' + (ms.length > 1 ? ' · ' + F.int(ms.length) + ' mun.' : '')));
    if (!est) q1.append(cmp('Participação do emprego criativo (CEMPRE 2024)', r.cri_part_emp, e.cri_part_emp, 'pct2'));
    q1.append(lista([s1 ? ['Oportunidade', s1.grupo + ' lidera a pontuação de setores (' + F.int(s1.potencial) + ' de 100)' + (D.apoio ? ', na leitura de ' + nomeT(D.apoio) : '') + '.'] : ['A validar', 'pontuação de setores indisponível para o recorte.'], a3 && has(r.idpec) ? ['', 'IDPEC-SP de ' + N1.format(r.idpec) + ' (Estado: ' + N1.format(e.idpec) + '), faixa ' + String(r.idpec_faixa || '').toLowerCase() + '.', 2] : null]));
    notas(q1, a3);
    // 2 · ensino médio como público potencial
    const q2 = quadro(2, 'g1', 'Comunidade e públicos');
    q2.append(big(em ? F.int(em.matriculas) : '—', 'matrículas vigentes no ensino médio (Censo Escolar 2025)'));
    q2.append(lista([
      em && has(em.abandono) ? ['', 'Abandono no ensino médio: ' + F.pct1(em.abandono) + (est ? '' : ' (Estado: ' + F.pct1(emE && emE.abandono) + ')' + abTxt) + '.'] : ['Não informado', 'taxa de abandono do ensino médio no recorte.'],
      a3 && em && has(em.aprovacao) ? ['', 'Aprovação de ' + F.pct1(em.aprovacao) + ' e ' + F.d1(em.alunos_turma) + ' alunos por turma no ensino médio.', 2] : null,
      ['Hipótese a validar', em ? T('público potencial para técnico concomitante, aprendizagem e cursos livres' + (nm1 ? ' em ' + nm1 : '') + (abDif !== null && abDif > 0.2 ? ', com apoio à permanência.' : '.'),
        'público potencial para técnico concomitante, aprendizagem e cursos livres de linguagem criativa' + (nm1 ? ' em ' + nm1 : '') + (abDif !== null && abDif > 0.2 ? ', com apoio à permanência.' : '.')) : 'público do ensino médio a dimensionar com a rede escolar.']]));
    notas(q2, a3);
    // 3 · áreas de maior potencial pela intensidade criativa
    const q3 = quadro(3, 'g1', 'Economia criativa local', true);
    if (setores.length) {
      q3.append(el('p', 'cv-lead', T('Maior potencial · QL (1,0 = média SP)', 'Áreas de maior potencial · intensidade criativa (QL; 1,0 = média do Estado)')));
      q3.append(lista(setores.slice(0, 3).map((s, i) => [s.grupo, 'QL ' + (has(s.ql_emp) ? N1.format(s.ql_emp) : '—') + ' · ' + F.pct1(s.part_pct) + ' das empresas (SP ' + F.pct1(s.part_pct_sp) + ') · saldo ' + F.pct1(s.saldo_2025_pct) + (a3 && has(s.emp_2024) ? ' · ' + F.int(s.emp_2024) + ' empregos' : ''), i >= 2 ? 2 : null])));
      q3.append(lista([
        ['Hipótese a validar', est ? 'no Estado, as áreas de maior potencial somam ' + F.pct1(setores.slice(0, 3).reduce((a, x) => a + (x.part_pct || 0), 0)) + ' das empresas criativas: base para trilhas em rede entre as unidades.' : intensos.length ? T('intensidade acima da média em ' + intensos.map((s) => lowerFirst(s.grupo)).join(' e ') + ': especialização que absorve profissionais.', 'intensidade acima da média em ' + intensos.map((s) => lowerFirst(s.grupo)).join(' e ') + ': especialização local que absorve profissionais qualificados.') : T('intensidade abaixo da média: o desafio é formar base e mercado.', 'intensidade abaixo da média nas áreas de maior potencial: o desafio é formar base produtiva e mercado, com ofertas de entrada e empreendedorismo.')],
        ['Oportunidade', T('formação Senac em ' + nm1 + ' fortalece negócios e empregos locais.', 'formação Senac em ' + areas + ' fortalece negócios, empregos e cadeias locais.')]]));
      if (D.apoio) q3.append(el('p', '', 'Base pequena: a leitura por setor usa ' + nomeT(D.apoio) + '.'));
    } else q3.append(lista([['A validar', 'pontuação de setores indisponível; priorize a escuta do setor produtivo.']]));
    notas(q3, a3);
    // 4 · inferências e trilhas formativas
    const q4 = quadro(4, 'g1', 'Necessidades de qualificação', true);
    const nec = [];
    if (has(fi.incorp_pct)) nec.push(['Inferência', F.int(fi.incorp_pct) + '% das ocupações criativas estão em outros setores, sobretudo ' + [fi.incorp_sec1, fi.incorp_sec2].filter(Boolean).map((x) => lowerFirst(x)).join(' e ') + '.', 2]);
    if (D.segSemTec.length) nec.push(['Inferência', 'há emprego formal sem oferta técnica local em ' + D.segSemTec.slice(0, a3 ? 3 : 2).map((x) => x.seg + ' (' + F.int(x.emp) + ')').join(', ') + '.', 3]);
    if (s1) nec.push(['Hipótese de trilha', T('em ' + nm1 + ': do curso livre à habilitação técnica, com gestão e empreendedorismo.', 'em ' + areas + ': do curso livre à habilitação técnica, com gestão, portfólio e empreendedorismo.')]);
    nec.push(['Oportunidade', T('escuta qualificada do setor e documentação da demanda.', 'escuta qualificada do setor e documentação da demanda (perfis, volume e turnos).')]);
    q4.append(lista(nec));
    notas(q4, a3);

    grid.append(el('div', 'cv-gr', 'Proposta e capacidade'));
    // 5
    const q5 = quadro(5, 'g2', 'Sugestão preliminar de oferta', true);
    if (!itens.length) q5.append(lista([['A validar', 'sem pontuação de setores para o recorte; priorize escuta do setor produtivo antes de sugerir a oferta.']]));
    else {
      const t = el('table', 'cv-tab'); const cols = a3 ? ['Área · competências a desenvolver*', 'Tipo · público', 'Evidência', 'Confiança'] : ['Área', 'Competências* · tipo de oferta', 'Confiança'];
      const cg = el('colgroup'); (a3 ? [44, 20, 24, 12] : [27, 58, 15]).forEach((w) => { const c = el('col'); c.style.width = w + '%'; cg.append(c); }); t.append(cg); const th = el('tr'); cols.forEach((c) => th.append(el('th', '', c))); const thead = el('thead'); thead.append(th); t.append(thead);
      const tb = el('tbody'); const unP = D.unidades[0] ? D.unidades[0].nome : 'a validar';
      itens.forEach((it, i) => {
        const tr = el('tr'); const c1 = el('td'); c1.append(el('b', '', (i + 1) + '. ' + it.area)); if (!a3) c1.append(document.createTextNode(' (' + F.int(it.pot) + ')'));
        const conf = el('td'); conf.append(el('span', 'cv-conf ' + it.conf, it.conf === 'medio' ? 'médio' : it.conf));
        if (a3) { const tp = el('td'); tp.append(el('b', '', it.tipo), el('div', '', it.pub)); c1.append(el('div', '', it.comp.replace(/^A oportunidade está em desenvolver /, 'Desenvolver '))); tr.append(c1, tp, el('td', '', it.ev), conf); }
        else tr.append(c1, el('td', '', it.comp.replace(/^A oportunidade está em desenvolver competências em /, 'Em ').replace(/\.$/, '') + '. ' + it.tipo + '.'), conf);
        if (i >= (a3 ? 3 : 2)) tr.dataset.cvp = String(a3 ? 5 - i : 1);
        tb.append(tr);
      });
      t.append(tb); q5.append(t);
      q5.append(el('p', 'cv-ast', a3 ? '* Sem catálogo integrado ao painel: competências e tipos de oferta, sem nomes de cursos; a correspondência com o catálogo do Senac SP é feita na validação. Pontuação: concentração 30%, dinâmica 30%, estrutura 15%, aderência 25%.' : '* Sem catálogo integrado ao painel: competências e tipos de oferta, sem nomes de cursos.'));
    }
    notas(q5, a3);
    // 6 · presença Senac e participação na oferta criativa
    const q6 = quadro(6, 'g2', 'Presença Senac e capacidade instalada', true);
    const cob = unR ? D.unidades.find((u) => u.nome === unNome) : null;
    q6.append(lista([
      ['Unidade', unR ? unNome + (cob && ms.length > 1 ? ' · ' + F.int(cob.n) + ' mun. · ' + F.pct1(cob.pct) + ' da pop.' : '') : D.unidades.slice(0, 1).map((x) => x.nome + ' (' + F.pct1(x.pct) + ' da pop.)').join('; ') + (D.unidades.length > 1 ? '; e outras ' + (D.unidades.length - 1) : '')],
      has(D.senac) ? ['', T('Responde por ' + F.pct1(D.senac) + ' das matrículas técnicas criativas (' + F.int(D.fo.prov_s || 0) + ' de ' + F.int(matT) + '; SP ' + F.pct1(D.senacE) + ')' + (cursos.length ? ' e ' + F.pct1(cS / cursos.length * 100) + ' dos títulos (' + F.int(cS) + ' de ' + F.int(cursos.length) + ').' : '.'), (unR ? 'O ' + unNome : 'O Senac') + ' responde por ' + F.pct1(D.senac) + ' das matrículas técnicas em áreas criativas do território (' + F.int(D.fo.prov_s || 0) + ' de ' + F.int(matT) + '; Estado: ' + F.pct1(D.senacE) + ')' + (cursos.length ? ' e por ' + F.pct1(cS / cursos.length * 100) + ' dos títulos de curso ofertados (' + F.int(cS) + ' de ' + F.int(cursos.length) + ').' : '.'))] : ['Não informado', 'participação do Senac na oferta técnica criativa do território.'],
      D.semUn ? ['', F.int(D.semUn) + ' município(s) sem unidade de referência (' + F.pct1(D.popT ? D.semUnPop / D.popT * 100 : null) + ' da população).', 2] : null,
      ['A validar', T('vagas, infraestrutura e equipe.', 'vagas, infraestrutura, equipe e agenda da unidade.'), 1]]));
    notas(q6, a3);

    grid.append(el('div', 'cv-gr', 'Condições de realização'));
    const redes = D.fo ? [['e', 'Etecs'], ['i', 'Senai'], ['f', 'IFSP']].filter(([k]) => (D.fo['prov_' + k] || 0) > 0).map(([, n]) => n) : [];
    // 7 · organização e conexão com arranjos produtivos
    const q7 = quadro(7, 'g3', 'Setor produtivo e parcerias');
    const so = D.so;
    q7.append(lista([
      ['Hipótese a validar', s1 ? TC(F.int(s1.ativas) + ' empresas em ' + nm1 + (has(fi.mei_pct) ? ', ' + F.pct1(fi.mei_pct) + ' MEI' : '') + ': arranjo pulverizado, conectado por entidades e empresas-âncora.', 'o arranjo de ' + nm1 + ' reúne ' + F.int(s1.ativas) + ' empresas ativas' + (has(fi.mei_pct) ? ' e ' + F.pct1(fi.mei_pct) + ' das empresas criativas são MEI' : '') + ': a tendência é de um arranjo pulverizado, em que a conexão passa por entidades setoriais, coletivos e empresas-âncora.') : 'arranjos produtivos a identificar com a escuta do setor.'],
      ['Oportunidade', TC('parcerias com entidades, empresas-âncora' + (so.pcult ? ', ' + F.int(so.pcult) + ' Pontos de Cultura' : '') + (redes.length ? ' e ' + redes.join(', ') : '') + '.', 'aproximar a unidade de associações, empresas-âncora' + (so.pcult ? ', ' + F.int(so.pcult) + ' Pontos de Cultura' : '') + (redes.length ? ' e da rede de formação técnica (' + redes.join(', ') + ')' : '') + ' para ofertas, estágios, projetos e eventos conjuntos.')],
      ['Documentação da demanda', TC('mapa de players e demandas em ficha padrão, revisto com a GO.', 'montar o mapa de players e arranjos (empresas, entidades, coletivos), registrar contatos e demandas em ficha padrão e revisar a cada trimestre com a GO.')]]));
    notas(q7, a3);
    // 8 · acesso e desafios
    const q8 = quadro(8, 'g3', 'Acesso e desafios');
    const hip8 = ms.length > 1 ? F.int(D.semTec.length) + ' de ' + F.int(ms.length) + ' municípios sem curso técnico criativo (' + F.pct1(D.popT ? D.semTecPop / D.popT * 100 : null) + ' da pop.): distância e custo limitam o acesso.' : D.tec ? 'a oferta técnica criativa soma ' + F.d1(D.t10) + ' matrículas por 10 mil hab. (Estado: ' + F.d1(D.t10e) + ')' + (D.t10 < D.t10e ? ': o acesso ainda é um desafio.' : ': o desafio é a permanência e a diversidade de áreas.') : 'não há oferta técnica criativa no município: o acesso depende de deslocamento.';
    q8.append(lista([
      ['Hipótese a validar', hip8],
      ['Oportunidade', TC('turmas descentralizadas ou híbridas, com PSG e escolas parceiras.', 'turmas descentralizadas, itinerantes ou híbridas, com vagas de gratuidade (PSG) e parcerias com escolas de ensino médio e prefeituras.')],
      ['Documentação da demanda', TC('procura por turno, transporte e conectividade por município.', 'levantar com escolas e prefeituras a procura por turno, as condições de transporte e de conectividade, e registrar as barreiras de acesso por município.')]]));
    notas(q8, a3);
    // 9 · formato, ritmo e viabilidade
    const q9 = quadro(9, 'g3', 'Formato, ritmo e viabilidade', true);
    const hip9 = ms.length > 1 && D.maior ? nomeT(D.maior) + ' concentra ' + F.pct1(D.popT ? (D.maior.pop_censo || 0) / D.popT * 100 : null) + ' da pop.: polo de oferta com extensão aos demais.' : has(fi.incorp_pct) ? 'formatos modulares e noturnos para quem já trabalha.' : 'formatos modulares e noturnos tendem a atender quem já trabalha.';
    q9.append(lista([
      ['Hipótese a validar', hip9],
      ['Oportunidade', TC('pilotos curtos para testar a demanda.', 'pilotos curtos (cursos livres e oficinas) para testar a demanda antes de abrir turmas técnicas, com calendário alinhado à sazonalidade e aos eventos do setor.')],
      ['Documentação da demanda', TC('inscrições, espera, evasão e custo dos pilotos.', 'registrar inscrições, lista de espera, evasão e custo por turma dos pilotos para decidir a escala da oferta.')]]));
    notas(q9, a3);

    grid.append(el('div', 'cv-gr', 'Decisão'));
    // 10 · perguntas e validação
    const q10 = quadro(10, 'g4', 'Resultados, decisão e validações', true);
    const perg = [
      s1 ? T('Que demandas de ' + nm1 + ' as empresas confirmam?', 'Que demandas de ' + nm1 + ' as empresas locais confirmam, e com que perfil profissional?') : 'Quais setores criativos o território reconhece como prioritários?',
      em ? T('Como levar os ' + F.int(em.matriculas) + ' estudantes do ensino médio à formação criativa?', 'Como os ' + F.int(em.matriculas) + ' estudantes do ensino médio podem chegar à formação criativa do Senac?') : 'Como a rede escolar pode se conectar à formação criativa do Senac?',
      D.segSemTec.length ? T('Há espaço para formar em ' + D.segSemTec[0].seg + ', sem oferta técnica local?', 'Há espaço para formar em ' + D.segSemTec[0].seg + ', com emprego formal e sem oferta técnica local?') : ms.length > 1 && D.semTec.length ? 'Que parcerias viabilizam a oferta nos ' + F.int(D.semTec.length) + ' municípios sem curso técnico criativo?' : 'Que parcerias ampliam a oferta criativa no território?'];
    const ul10 = el('ul'); const lp = el('li'); lp.append(el('span', 'val vq', 'Perguntas')); const ol10 = el('ol', 'cv-perg'); perg.forEach((p) => ol10.append(el('li', '', p))); lp.append(ol10); ul10.append(lp);
    const lv = el('li'); lv.append(el('span', 'val vv', 'Validação'), document.createTextNode(T('escutas com setor, escolas e rede local; demanda documentada; diagnóstico com a GO; oferta inicial.', 'a unidade articula escutas com o setor, as escolas e a rede local, documenta as demandas, fecha o diagnóstico com a GO e estrutura a oferta inicial em economia criativa.'))); ul10.append(lv);
    q10.append(ul10);
    notas(q10, a3);

    grid.append(q1, q2, q3, q4, q5, q6, q7, q8, q9, q10);
    // reordenar: os separadores de grupo antes dos quadros certos
    const [g1, g2, g3, g4] = grid.querySelectorAll('.cv-gr');
    grid.replaceChildren(g1, q1, q2, q3, q4, g2, q5, q6, g3, q7, q8, q9, g4, q10);

    // resumo executivo (nova rodada analítica)
    const res = el('div', 'cv-res'); res.append(el('h3', '', 'Resumo executivo'));
    const ol = el('ol');
    [['Oportunidade', s1 ? s1.grupo + ' (maior potencial' + (has(s1.ql_emp) ? '; QL ' + N1.format(s1.ql_emp) : '') + ').' : 'a definir após escuta do setor produtivo.'],
      ['Público potencial', em ? F.int(em.matriculas) + ' estudantes do ensino médio (abandono ' + F.pct1(em.abandono) + ').' : 'a dimensionar com a rede escolar.'],
      ['Sugestão de oferta', itens[0] ? itens[0].tipo + ' em ' + lowerFirst(itens[0].area) + ' (confiança ' + (itens[0].conf === 'medio' ? 'média' : itens[0].conf === 'alto' ? 'alta' : 'baixa') + ').' : 'sem base para sugerir.'],
      ['Presença Senac', unNome + (has(D.senac) ? ': ' + F.pct1(D.senac) + ' das matrículas técnicas criativas.' : '.')],
      ['Próximo passo', 'escuta qualificada e demanda documentada para fechar o diagnóstico com a GO.']].forEach(([k, v]) => { const li = el('li'); li.append(el('b', '', k + ': '), document.createTextNode(v)); ol.append(li); });
    res.append(ol);

    const body = el('div', 'cv-body');
    { const col = (c, ...k) => { const d = el('div', 'cv-col ' + c); d.append(...k); return d; }; const c1q = el('div', 'cv-c1q'); c1q.append(q1, q2, q3, q4); grid.replaceChildren(col('cv-c1', g1, c1q), col('cv-c2', g2, q5, q6), col('cv-c3', g3, q7, q8, q9), col('cv-c4', g4, q10, res)); body.append(grid); }
    const foot = el('div', 'cv-foot', !a3 ? 'Bases: IBGE (CEMPRE 2024; Censo 2022), Receita Federal (CNPJ jan/2026), INEP (Censo Escolar 2025), Siconfi 2025, MinC (SNC fev/2026), Senac SP. Painel Territórios que Criam | Senac SP · A4 horizontal.' : 'Bases: IBGE (CEMPRE 2024; Censo 2022), Receita Federal (CNPJ, retrato de jan/2026), INEP (Censo Escolar 2025), Tesouro Nacional (Siconfi 2025), Ministério da Cultura (SNC fev/2026; Rede Cultura Viva), Senac SP (áreas de atuação das unidades). Painel de Dados – Programa Territórios que Criam | Senac SP, atualização de ' + ultima() + '. Formato ' + f.toUpperCase() + ' horizontal.');
    page.replaceChildren(top, head, body, foot);
    // prioridade: se não couber, retira primeiro os itens de menor prioridade (nunca reduz a fonte)
    const mark = (n, p) => { if (n) n.dataset.cvp = p; };
    const li = (q, i) => q.querySelectorAll(':scope > ul > li')[i];
    const cabe = () => { const lim = foot.getBoundingClientRect().top - 2; return [...page.querySelectorAll('.cv-q,.cv-res')].every((x) => { const r = x.getBoundingClientRect(); return r.bottom <= lim && x.scrollHeight <= x.clientHeight + 1; }) && [...page.querySelectorAll('.cv-col,.cv-c1q')].every((x) => x.scrollHeight <= x.clientHeight + 1); };
    if (page.offsetParent !== null) {
      const tirados = [];
      for (const p of ['3', '2', '1']) { for (const n of [...page.querySelectorAll('[data-cvp="' + p + '"]')]) { if (cabe()) break; const c = document.createComment('cvp'); n.replaceWith(c); tirados.push([n, c]); } if (cabe()) break; }
      // devolve o que couber, do mais prioritário para o menos
      for (let k = tirados.length - 1; k >= 0; k--) { const [n, c] = tirados[k]; c.replaceWith(n); if (!cabe()) n.replaceWith(c); }
    }
  };
  const arq = () => { const r = terr(recCod()); return 'Canvas_Conexoes_Criativas_' + String(r ? nomeT(r) : 'recorte').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '_') + '_' + FMT().toUpperCase() + '_' + new Date().toISOString().slice(0, 10); };
  dash.draw('cv-canva', (page) => { desenhar(page); ajustar(); });
  dash.draw('cv-pdf-nome', (x) => { x.textContent = arq() + '.pdf'; });
  dash.draw('cv-titulo', (x) => { const r = terr(recCod()); x.textContent = r ? rotulo(r) + ' · ' + FMT().toUpperCase() : '—'; });
  const sync = () => { fmt.querySelectorAll('[data-cvf]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cvf === FMT()))); };
  if (dash.onData) dash.onData(sync); sync();

  // ---------- PDF: só o Canva, no tamanho escolhido ----------
  document.querySelectorAll('#ofe-pdf, #ofe-print').forEach((b) => b.addEventListener('click', () => {
    const a = document.getElementById('bol-doc-canva'); if (!a || aba.hidden) return;
    const o = document.title; document.title = arq();
    const st = document.createElement('style'); st.id = 'cv-pagina'; st.textContent = '@page{size:' + (FMT() === 'a3' ? 'A3' : 'A4') + ' landscape;margin:0}'; document.head.append(st);
    const marks = [];
    for (let x = a; x && x.parentElement && x !== document.body; x = x.parentElement) { x.classList.add('bol-cadeia'); marks.push([x, 'bol-cadeia']); [...x.parentElement.children].forEach((s) => { if (s !== x) { s.classList.add('bol-oculto'); marks.push([s, 'bol-oculto']); } }); }
    document.documentElement.classList.add('bol-imprimindo');
    let done = false; const fim = () => { if (done) return; done = true; document.title = o; st.remove(); document.documentElement.classList.remove('bol-imprimindo'); marks.forEach(([x, k]) => x.classList.remove(k)); window.removeEventListener('afterprint', fim); };
    window.addEventListener('afterprint', fim);
    try { window.print(); } catch (err) { fim(); document.querySelectorAll('#ofe-pdf-status').forEach((s) => { s.hidden = false; s.textContent = 'A impressão foi bloqueada neste ambiente. Abra o painel no site (GitHub Pages) para baixar o PDF.'; }); return; }
    setTimeout(fim, 60000);
  }));
})();
