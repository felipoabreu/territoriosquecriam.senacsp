(() => {
  // ===== Dados Educacionais: reorganização da aba e diálogo com Ecossistema Criativo e Economia da Cultura =====
  const E = document.getElementById('educacao');
  if (!E || document.getElementById('edu-ponte')) return;
  const $ = (id) => document.getElementById(id);
  const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };

  // CSS próprio
  document.head.insertAdjacentHTML('beforeend', '<style id="edu-css">'
    + '.edu-ponte-ab{margin:.4rem 0 1rem;padding:.6rem .9rem;border-left:4px solid var(--senac-azul,#005594);background:#f2f6fb;border-radius:0 6px 6px 0;font-size:var(--cds-font-size-caption,.88rem);line-height:1.5;max-width:62rem}'
    + '.edu-ponte-ab button{font:inherit;color:var(--senac-azul,#005594);background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}'
    + '.edu-perc{width:100%;border-collapse:collapse;font-size:.88rem;margin-top:.4rem}'
    + '.edu-perc th,.edu-perc td{padding:.38rem .5rem;border-bottom:1px solid var(--cds-border,#e8ecf2);text-align:left;vertical-align:top}'
    + '.edu-perc td.n,.edu-perc th.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}'
    + '.edu-perc tr.g td{background:#f5f7fa;font-weight:700;color:var(--senac-azul,#005594);font-size:.8rem;text-transform:uppercase;letter-spacing:.03em;padding-top:.55rem}'
    + '.edu-perc tr.g td span{font-weight:400;text-transform:none;letter-spacing:0;color:var(--cds-text-secondary,#5a6472)}'
    + '.edu-perc td small{display:block;color:var(--cds-text-secondary,#667);font-size:.76rem}'
    + '.edu-perc button{font:inherit;font-size:.8rem;color:var(--senac-azul,#005594);background:none;border:0;padding:0;text-decoration:underline;cursor:pointer;white-space:nowrap}'
    + '.edu-intro{max-width:62rem}.edu-perc-wrap{overflow-x:auto}'
    + '</style>');

  // Navegação entre abas
  const irPara = (tab, id) => {
    const b = document.querySelector('[role="tab"][data-tab="' + tab + '"]'); if (b) b.click();
    setTimeout(() => { const t = $(id); if (t) t.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 250);
  };
  const ligar = (root) => root.querySelectorAll('button[data-ir-aba]').forEach((b) => b.addEventListener('click', () => irPara(b.dataset.irAba, b.dataset.irId)));

  // 1. Cabeçalho e siglas
  const lead = E.querySelector('.ch-lead');
  if (lead) lead.textContent = 'Da aprendizagem na escola básica à formação técnica, tecnológica e superior nas áreas criativas, em diálogo com o mercado de trabalho criativo e com a cultura do território.';
  const lin = E.querySelector('.ch-linha'); if (lin) lin.textContent = 'INEP · Censo Escolar · Censo da Educação Superior · IDEB';
  const dl = E.querySelector('.siglas dl');
  if (dl) dl.insertAdjacentHTML('beforeend', '<dt>CNCT</dt><dd>Catálogo Nacional de Cursos Técnicos (MEC): nomes e eixos dos cursos técnicos de nível médio.</dd><dt>CINE Brasil</dt><dd>Classificação Internacional Normalizada da Educação adaptada pelo INEP, usada para agrupar cursos superiores por área.</dd><dt>Firjan</dt><dd>Federação das Indústrias do Rio de Janeiro: sua classificação da indústria criativa (4 núcleos, 13 segmentos) organiza formação e emprego neste painel.</dd><dt>CEMPRE</dt><dd>Cadastro Central de Empresas (IBGE): empresas e pessoal assalariado formal.</dd>');

  // 2. Educação básica
  const pan = $('edu-panorama');
  const gridB = E.querySelector('.grid.wide');
  if (gridB) {
    gridB.insertAdjacentElement('beforebegin', el('<h2 class="sec-h" id="edu-basica">Educação básica: aprendizagem e permanência</h2>'));
    gridB.insertAdjacentElement('beforebegin', el('<p class="hint edu-intro">Ponto de partida do percurso formativo: quanto os estudantes aprendem (IDEB) e quanto permanecem e avançam na escola (aprovação, reprovação e abandono). Um ensino médio com aprendizagem baixa ou abandono alto estreita a entrada nos cursos técnicos e superiores das seções seguintes.</p>'));
  }

  // 3. A escola como espaço de cultura: infraestrutura + materiais e docentes de Artes (vinham da Economia da Cultura)
  const infra = $('card-infra'), esc = $('card-sn-esc');
  const secEsc = el('<h2 class="sec-h" id="edu-escola">A escola como espaço de cultura</h2>');
  const hEsc = el('<p class="hint edu-intro">Espaços, materiais e profissionais que permitem à escola pública ensinar artes e ligar-se à vida cultural local. É a primeira porta de contato com as linguagens criativas e a base sobre a qual se apoiam a formação técnica e superior.</p>');
  const gridE = el('<div class="grid wide"></div>');
  if (gridB) { gridB.after(secEsc); secEsc.after(hEsc); hEsc.after(gridE); }
  if (infra) gridE.append(infra);
  if (esc) {
    const ancora = esc.nextElementSibling || null, pai = esc.parentNode;
    gridE.append(esc);
    const nota = el('<p class="edu-ponte-ab">Materiais e docentes de Artes nas escolas públicas agora estão na aba Dados Educacionais, junto da infraestrutura escolar. <button type="button" data-ir-aba="educacao" data-ir-id="edu-escola">Ver a escola como espaço de cultura</button></p>');
    pai.insertBefore(nota, ancora); ligar(nota);
  }

  // 4. Formação técnica, tecnológica e superior (vinham do Ecossistema Criativo)
  const tec = $('eco-tec'), sup = $('eco-sup'), cx = $('comex');
  const mov = [];
  let n = tec || sup;
  while (n && n !== cx) { const nx = n.nextElementSibling; mov.push(n); n = nx; }
  const trans = el('<p class="hint edu-intro">As duas seções seguintes acompanham a formação para as áreas criativas: cursos técnicos e tecnológicos, agrupados nos núcleos e segmentos da Firjan, a mesma classificação usada para empresas e emprego na aba Ecossistema Criativo, e graduações presenciais em artes, design e arquitetura.</p>');
  gridE.after(trans);
  let ult = trans;
  mov.forEach((m) => { ult.after(m); ult = m; });
  if (cx) {
    const nota = el('<p class="edu-ponte-ab">A formação técnica, tecnológica e superior nas áreas criativas está na aba Dados Educacionais, que a compara com o emprego formal destes mesmos segmentos. <button type="button" data-ir-aba="educacao" data-ir-id="eco-tec">Ver a formação nas áreas criativas</button></p>');
    cx.before(nota); ligar(nota);
  }
  const navC = document.querySelector('#criativa .subnav');
  if (navC) navC.querySelectorAll('[data-ir="eco-tec"],[data-ir="eco-sup"]').forEach((b) => b.remove());

  // 5. Leitura integrada: da formação ao trabalho criativo
  const fim = el(`<div>
    <h2 class="sec-h" id="edu-ponte">Da formação ao trabalho criativo: leitura integrada</h2>
    <p class="hint edu-intro">Síntese do percurso formativo do território, lado a lado com os indicadores de mercado (aba Ecossistema Criativo) e de cultura (aba Economia da Cultura). Os valores são do território selecionado e do Estado; a coluna da direita leva à seção em que cada indicador é detalhado.</p>
    <p class="sintese" data-draw="edu-int-txt" data-source="territorios formtec sniic">—</p>
    <div class="card" id="card-edu-perc">
      <div class="card-h"><h2 class="card-t">Percurso formativo e mercado criativo</h2><button class="help" type="button" aria-expanded="false" aria-controls="h-edu-perc" aria-label="Ajuda">?</button></div>
      <p class="helptext" id="h-edu-perc" hidden>IDEB e abandono: INEP, 2025 (o IDEB só é divulgado por município; nas regiões aparece “—”). Escolas e docentes de Artes: Censo Escolar 2025; docentes contados como vínculos. Matrículas técnicas e tecnológicas criativas: Censo Escolar e Censo da Educação Superior 2025, segmentos Firjan, contadas no município da escola. Graduação presencial: Censo da Educação Superior 2025, áreas CINE de artes, design e arquitetura. Emprego criativo: IBGE, CEMPRE 2024 (assalariados formais). Donos de negócio criativo: Censo 2022 (intensidade criativa). Gasto com cultura: Siconfi/DCA 2025, função 13. A comparação entre colunas indica associação, não causa.</p>
      <div class="edu-perc-wrap" data-draw="edu-perc" data-source="territorios formtec sniic"></div>
      <p class="sn-att"><b>Como ler.</b> Formação e mercado são medidos em bases diferentes: as matrículas contam onde fica a escola, e muitos estudantes vêm de cidades vizinhas; o emprego conta só o trabalho assalariado formal, sem conta própria, MEI e informais. Use a tabela para formular perguntas sobre o território, não para concluir sobre falta ou excesso de oferta.</p>
    </div>
  </div>`);
  E.append(...fim.children);
  E.querySelectorAll('#card-edu-perc .help').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!open));
    document.querySelectorAll('#' + b.getAttribute('aria-controls')).forEach((p) => { p.hidden = open; });
  }));

  // 6. Subnavegação da aba
  const nav = el('<nav class="subnav" aria-label="Seções desta aba"><span>Ir para:</span></nav>');
  [['edu-panorama', 'Panorama'], ['edu-basica', 'Educação básica'], ['edu-escola', 'Escola e cultura'], ['eco-tec', 'Formação técnica'], ['eco-sup', 'Formação superior'], ['edu-ponte', 'Da formação ao trabalho']].forEach(([id, t]) => {
    if (!$(id)) return;
    const b = document.createElement('button'); b.type = 'button'; b.dataset.ir = id; b.textContent = t;
    b.addEventListener('click', () => { const x = $(id); if (x) x.scrollIntoView({behavior: 'smooth', block: 'start'}); });
    nav.append(b);
  });
  const sig = E.querySelector('.siglas');
  if (sig) sig.after(nav); else if (pan) pan.before(nav);

  // ===== desenhos =====
  if (!window.dash) return;
  const nf = (a, b) => new Intl.NumberFormat('pt-BR', {minimumFractionDigits: a, maximumFractionDigits: b});
  const N0 = nf(0, 0), N1 = nf(1, 1);
  const T = () => String(dash.params().t ?? '35');
  const rows = (id) => { const d = dash.data(id); if (!d || d.status !== 'ok') return null; const x = d.data; return Array.isArray(x) ? x : (x && (x.rows || x.data)) || null; };
  const idx = {};
  const by = (id, cod) => { const r = rows(id); if (!r) return null; if (!idx[id] || idx[id].src !== r) idx[id] = {src: r, m: new Map(r.map((x) => [String(x.cod), x]))}; return idx[id].m.get(String(cod)) || null; };
  const nomeT = (r) => (r.nivel === 'Estado' ? 'Estado de São Paulo' : String(r.nome).replace(/^RGI(nt)? /, ''));
  const noT = (r) => {
    if (!r || r.nivel === 'Estado') return 'no Estado de São Paulo';
    const nm = nomeT(r);
    if (r.nivel === 'Região intermediária') return 'na região intermediária de ' + nm;
    if (r.nivel === 'Região imediata') return 'na região imediata de ' + nm;
    if (r.nivel === 'GO Senac') return String(r.cod) === '900' ? 'na capital' : 'na área da ' + nm;
    if (r.nivel === 'Unidade Senac') return 'na área de atuação ' + (nm.startsWith('Senac') ? 'do ' : 'das unidades ') + nm;
    return 'em ' + nm;
  };
  const pop = (r) => r && (r.pop_2025 || r.pop_2024 || r.pop_censo);
  const somaP = (o, p) => (o ? Object.keys(o).filter((k) => k.startsWith(p) && k !== p + 'cur').reduce((a, k) => a + (Number(o[k]) || 0), 0) : null);
  const div = (a, b, k) => (a !== null && a !== undefined && b > 0 ? a / b * k : null);
  const ind = (cod) => {
    const r = by('territorios', cod), f = by('formtec', cod), s = by('sniic', cod); if (!r) return null;
    const p = pop(r);
    return {
      ideb: r.ideb_em ?? null,
      aband: r.abandono_em_2025 ?? null,
      escArt: s ? div(s.esc_mat_art, s.esc, 100) : null,
      docArt: s ? div(s.doc_art, s.doc_bas, 100) : null,
      formT: f ? div(somaP(f, 'tec_') + somaP(f, 'cst_'), p, 1e4) : 0,
      sup: s ? div(s.sup_mat, p, 1e4) : null,
      emp: r.cri_part_emp ?? null,
      donos: r.mtc_empreend_10mil ?? null,
      gasto: r.gc_mun_pc_2025 ?? null
    };
  };
  const F = {d1: (v) => N1.format(v), pct: (v) => N1.format(v) + '%', rs: (v) => 'R$ ' + nf(2, 2).format(v)};
  const fmt = (v, f) => (v === null || v === undefined || isNaN(v) ? '—' : F[f](v));
  const LIN = [
    ['g', 'Base escolar', 'educação básica'],
    ['ideb', 'IDEB do ensino médio', 'rede pública, 0 a 10', 'd1', 'educacao', 'edu-basica'],
    ['aband', 'Abandono no ensino médio', '% das matrículas', 'pct', 'educacao', 'edu-basica'],
    ['g', 'Escola e cultura', 'escolas públicas'],
    ['escArt', 'Escolas com material para atividades artísticas', '% das escolas públicas', 'pct', 'educacao', 'edu-escola'],
    ['docArt', 'Docentes de Artes', 'por 100 vínculos docentes', 'd1', 'educacao', 'edu-escola'],
    ['g', 'Formação nas áreas criativas', 'técnica, tecnológica e superior'],
    ['formT', 'Matrículas técnicas e tecnológicas criativas', 'por 10 mil habitantes', 'd1', 'educacao', 'eco-tec'],
    ['sup', 'Matrículas em graduação presencial em artes, design e arquitetura', 'por 10 mil habitantes', 'd1', 'educacao', 'eco-sup'],
    ['g', 'Mercado de trabalho criativo', 'aba Ecossistema Criativo'],
    ['emp', 'Emprego formal criativo', '% do emprego formal total', 'pct', 'criativa', 'eco-panorama'],
    ['donos', 'Donos de negócio em atividades criativas', 'por 10 mil habitantes', 'd1', 'criativa', 'intensidade'],
    ['g', 'Cultura', 'aba Economia da Cultura'],
    ['gasto', 'Gasto municipal com cultura', 'por habitante, 2025', 'rs', 'cultura', 'gastos']
  ];
  const SEC = {'edu-basica': 'Educação básica', 'edu-escola': 'Escola e cultura', 'eco-tec': 'Formação técnica', 'eco-sup': 'Formação superior', 'eco-panorama': 'Ecossistema Criativo › Panorama', intensidade: 'Ecossistema Criativo › Trabalho criativo', gastos: 'Economia da Cultura › Financiamento'};

  dash.draw('edu-perc', (box) => {
    const r = by('territorios', T()), a = r && ind(r.cod), e = ind(35); if (!a || !e) { box.replaceChildren(); return; }
    const est = r.nivel === 'Estado';
    const t = document.createElement('table'); t.className = 'edu-perc';
    t.innerHTML = '<caption class="sr">Percurso formativo e mercado criativo</caption><thead><tr><th>Indicador</th><th class="n"></th>' + (est ? '' : '<th class="n">Estado</th>') + '<th>Onde aprofundar</th></tr></thead><tbody></tbody>';
    t.querySelector('thead th.n').textContent = est ? 'Estado' : nomeT(r);
    const tb = t.querySelector('tbody');
    LIN.forEach((l) => {
      const tr = document.createElement('tr');
      if (l[0] === 'g') { tr.className = 'g'; const td = document.createElement('td'); td.colSpan = est ? 3 : 4; td.textContent = l[1] + ' '; const sp = document.createElement('span'); sp.textContent = '· ' + l[2]; td.append(sp); tr.append(td); tb.append(tr); return; }
      const [k, lab, sub, f, aba, id] = l;
      const c1 = document.createElement('td'); c1.textContent = lab; const sm = document.createElement('small'); sm.textContent = sub; c1.append(sm);
      const c2 = document.createElement('td'); c2.className = 'n'; c2.textContent = fmt(a[k], f);
      tr.append(c1, c2);
      if (!est) { const c3 = document.createElement('td'); c3.className = 'n'; c3.textContent = fmt(e[k], f); tr.append(c3); }
      const c4 = document.createElement('td'); const b = document.createElement('button'); b.type = 'button'; b.dataset.irAba = aba; b.dataset.irId = id; b.textContent = SEC[id] || id; c4.append(b); tr.append(c4);
      tb.append(tr);
    });
    box.replaceChildren(t); ligar(box);
  });

  const vez = (x) => N1.format(x) + (x < 2 ? ' vez' : ' vezes');
  dash.draw('edu-int-txt', (p) => {
    const r = by('territorios', T()), a = r && ind(r.cod), e = ind(35); if (!a || !e) { p.textContent = '—'; return; }
    if (r.nivel === 'Estado') {
      p.textContent = 'No Estado de São Paulo, há ' + fmt(e.formT, 'd1') + ' matrículas técnicas e tecnológicas nas áreas criativas para cada 10 mil habitantes e ' + fmt(e.sup, 'd1') + ' em graduações presenciais de artes, design e arquitetura; o emprego criativo responde por ' + fmt(e.emp, 'pct') + ' do emprego formal. Escolha um território para ver como a formação local se compara à do Estado e ao peso do mercado criativo.';
      return;
    }
    const rf = e.formT > 0 ? a.formT / e.formT : null, rs = e.sup > 0 && a.sup !== null ? a.sup / e.sup : null, re = e.emp > 0 && a.emp !== null ? a.emp / e.emp : null;
    const parts = [];
    if (!a.formT && !a.sup) parts.push(nomeT(r) + ' não dispõe oferta em segmentos criativos na formação técnica, tecnológica e superior presencial; a formação criativa local depende da escola básica, dos cursos livres e de qualificação, da educação a distância ou do deslocamento para outros municípios.');
    else {
      const cl = [];
      cl.push(rf > 0 ? 'a densidade de matrículas técnicas e tecnológicas criativas equivale a ' + vez(rf) + ' a do Estado' : 'não há matrículas técnicas ou tecnológicas criativas');
      if (rs !== null) cl.push(rs > 0 ? 'a de graduação presencial criativa, a ' + vez(rs) : 'não há graduação presencial criativa');
      if (re !== null) cl.push('o peso do emprego criativo no emprego formal, a ' + vez(re));
      const ab = noT(r); parts.push(ab.charAt(0).toUpperCase() + ab.slice(1) + ', ' + (cl.length > 1 ? cl.slice(0, -1).join('; ') + '; e ' + cl[cl.length - 1] : cl[0]) + '.');
    }
    { // comparações do recorte: município × região imediata e GO; unidade Senac e regiões × GO
      const cmp = []; const add = (cod, rot) => { const rr = cod && by('territorios', Math.round(Number(cod))), ii = rr && ind(rr.cod); if (rr && ii && ii.formT !== null) cmp.push(fmt(ii.formT, 'd1') + ' ' + rot(rr)); };
      if (r.nivel === 'Município') { add(r.cod_rgi, (x) => 'na região imediata de ' + nomeT(x)); add(r.cod_go, (x) => 'na área da ' + nomeT(x)); }
      else if (r.nivel === 'Unidade Senac') add(r.cod_go, (x) => 'na área da ' + nomeT(x));
      if (cmp.length && a.formT) parts.push('Para situar o recorte: são ' + fmt(a.formT, 'd1') + ' matrículas técnicas e tecnológicas criativas por 10 mil habitantes, contra ' + cmp.join(' e ') + ' (Estado: ' + fmt(e.formT, 'd1') + ').');
    }
    if (re !== null && (a.formT || a.sup)) {
      const fr = Math.max(rf || 0, rs || 0), q = re > 0 ? fr / re : Infinity;
      if (q >= 1.5) parts.push('A formação está à frente do mercado formal local. As hipóteses a examinar são um polo formativo que atende cidades vizinhas, egressos que trabalham em outros mercados ou por conta própria, e baixa absorção pelas empresas locais.');
      else if (q <= 1 / 1.5) parts.push('O mercado criativo está à frente da formação local: as empresas tendem a recrutar profissionais formados em outros territórios ou em cursos livres, o que indica espaço para oferta técnica e de qualificação.');
      else if (fr < 0.8 && re < 0.8) parts.push('Formação e mercado criativos estão ambos abaixo da média estadual e guardam proporção parecida entre si, o que pede ações combinadas de oferta formativa e de fomento a negócios.');
      else parts.push('Formação e mercado criativos guardam entre si proporção parecida com a do Estado; a leitura por segmento, na seção de formação técnica, mostra onde há descompasso.');
    }
    if (a.ideb !== null && e.ideb !== null) parts.push('Na base, o IDEB do ensino médio é ' + fmt(a.ideb, 'd1') + ' (Estado: ' + fmt(e.ideb, 'd1') + ')' + (a.aband !== null ? ' e o abandono, ' + fmt(a.aband, 'pct') : '') + '.');
    else if (a.aband !== null) parts.push('Na base, o abandono no ensino médio é de ' + fmt(a.aband, 'pct') + ' (Estado: ' + fmt(e.aband, 'pct') + ').');
    p.textContent = parts.join(' ');
  });
})();
