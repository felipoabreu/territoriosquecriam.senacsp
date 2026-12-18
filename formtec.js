(() => {
  // ===== Ecossistema Criativo · Formação técnica e tecnológica nas áreas criativas (núcleos e segmentos Firjan) =====
  const anchor = document.getElementById('eco-sup') || document.getElementById('comex');
  if (!anchor || document.getElementById('eco-tec')) return;
  const FONTE = 'INEP, Censo Escolar 2025 (cursos técnicos) e Censo da Educação Superior 2025 (graduações tecnológicas presenciais); emprego: IBGE, CEMPRE 2024, nos 13 segmentos da Firjan';
  anchor.insertAdjacentHTML('beforebegin', `
    <h2 class="sec-h" id="eco-tec">Formação técnica e tecnológica nas áreas criativas</h2>
    <p class="hint">Cursos técnicos de nível médio e graduações tecnológicas presenciais (tecnólogos), agrupados nos 13 segmentos e 4 núcleos da indústria criativa da Firjan, a mesma classificação usada no painel para empresas e emprego. Matrículas de 2025. Fonte: ${FONTE}.</p>
    <div class="kpis" data-draw="ft-kpis" data-source="territorios formtec formtec_cursos formtec_escolas"></div>
    <p class="sintese" data-draw="ft-txt" data-source="territorios formtec">—</p>
    <div class="grid wide">
      <div class="card" id="card-ft-nuc">
        <div class="card-h"><h2 class="card-t">Matrículas técnicas por núcleo e segmento criativo (2025)</h2><button class="help" type="button" aria-expanded="false" aria-controls="h-ft-nuc" aria-label="Ajuda">?</button></div>
        <p class="helptext" id="h-ft-nuc" hidden>Correspondência com a Firjan. Consumo: Publicidade e Marketing (técnicos em Publicidade, Marketing e Eventos; tecnólogos em Marketing, Publicidade, Relações Públicas e Eventos), Arquitetura (Design de Interiores, Paisagismo, Edificações, Desenho de Construção Civil; tecnólogos em Design de Interiores, Arquitetura e Construção de Edifícios), Design (Design Gráfico, Multimídia, Computação Gráfica, Móveis; tecnólogos em Design Gráfico, Design de Produto, Produção Multimídia, Criação Digital), Moda (Modelagem, Produção e Design de Moda, Estilismo, Design de Calçados, Vestuário; tecnólogos em Moda e Produção de Vestuário). Cultura: Expressões Culturais (Gastronomia), Patrimônio e Artes (Museologia, Conservação e Restauro, Produção Cultural, Artes Visuais, Biblioteconomia, Arquivo), Música (Instrumento, Canto, Regência, Composição; tecnólogo em Produção Fonográfica), Artes Cênicas (Teatro, Dança). Mídias: Editorial (Processos Gráficos; tecnólogo em Produção Gráfica), Audiovisual (Processos Fotográficos, Áudio e Vídeo, Rádio e TV; tecnólogos em Produção Audiovisual, Fotografia, Animação). Tecnologia: TIC (Desenvolvimento de Sistemas, Informática, Informática para Internet, Redes, Suporte, Jogos Digitais; tecnólogos em sistemas, redes, segurança da informação, ciência de dados, jogos digitais e afins), Biotecnologia. P&D não tem curso técnico correspondente. Ficam de fora cursos vizinhos, como Telecomunicações, Têxtil, Confeitaria e Guia de Turismo. A educação a distância não entra.</p>
        <p class="card-n" data-draw="ft-nuc-n" data-source="territorios formtec">—</p>
        <div class="sn-leg" data-draw="ft-leg" data-source="formtec"></div>
        <div class="sn-bars" data-draw="ft-nuc" data-source="territorios formtec"></div>
        <details class="conferir ft-conf"><summary>Para quem quer conferir <span class="q">· graduações tecnológicas (tecnólogos) presenciais por núcleo e segmento</span></summary>
          <p class="sn-note" data-draw="ft-cst-n" data-source="territorios formtec">—</p>
          <div class="sn-bars" data-draw="ft-cst" data-source="territorios formtec"></div>
        </details>
      </div>
      <div class="card" id="card-ft-quem">
        <div class="card-h"><h2 class="card-t">Quem oferta os cursos técnicos criativos</h2><button class="help" type="button" aria-expanded="false" aria-controls="h-ft-quem" aria-label="Ajuda">?</button></div>
        <p class="helptext" id="h-ft-quem" hidden>Matrículas em cursos técnicos dos segmentos criativos por instituição ofertante, identificada pelo nome da escola no Censo Escolar: Senac, Etecs (Centro Paula Souza), Senai, Instituto Federal de São Paulo, outras escolas públicas e outras escolas privadas. Cursos livres e de qualificação profissional não aparecem por curso nos dados abertos do INEP, por isso parte importante da oferta do Senac não está aqui.</p>
        <p class="card-n" data-draw="ft-quem-n" data-source="territorios formtec">—</p>
        <div class="sn-bars" data-draw="ft-quem" data-source="territorios formtec"></div>
      </div>
    </div>
    <div class="card sn-card" id="card-ft-cur">
      <div class="card-h"><h2 class="card-t">Instituições e cursos técnicos criativos ofertados</h2></div>
      <div class="ft-cur" data-draw="ft-cursos" data-source="territorios formtec formtec_cursos formtec_escolas"></div>
    </div>
    <div class="card sn-card" id="card-ft-ponte">
      <div class="card-h"><h2 class="card-t">Formação e mercado: matrículas para cada 100 empregos formais do núcleo</h2><button class="help" type="button" aria-expanded="false" aria-controls="h-ft-ponte" aria-label="Ajuda">?</button></div>
      <p class="helptext" id="h-ft-ponte" hidden>Matrículas técnicas e tecnológicas presenciais de 2025 divididas pelo pessoal assalariado de 2024 nas atividades (CNAE) do mesmo núcleo da Firjan (IBGE, CEMPRE), vezes 100. Compara a escala da formação com a do mercado formal: um valor bem abaixo do Estado sugere mercado sem formação local suficiente; bem acima, formação que pode precisar de mercado em outro lugar. É uma aproximação: matrícula não é concluinte, emprego por atividade não é emprego por ocupação, e quem estuda pode trabalhar em outro município. Em municípios pequenos parte do emprego é sigilosa, e o número de empregos é um piso. P&D fica fora do núcleo Tecnologia nesta conta, porque não tem curso técnico correspondente.</p>
      <p class="card-n" data-draw="ft-ponte-n" data-source="territorios formtec">—</p>
      <div class="sn-bars" data-draw="ft-ponte" data-source="territorios formtec"></div>
      <p class="sintese" data-draw="ft-ponte-txt" data-source="territorios formtec">—</p>
      <p class="sn-att"><b>Ponto de atenção.</b> Esta comparação tem dois limites importantes. Primeiro, o mercado considerado é só o emprego assalariado formal das empresas (IBGE, CEMPRE): ficam de fora os trabalhadores por conta própria, os MEI e os informais, que são parte grande do trabalho criativo (cerca de 40% dele está na informalidade em SP). Segundo, as matrículas são contadas no município da escola: polos regionais recebem estudantes de cidades vizinhas e tendem a aparecer com mais formação do que mercado local, enquanto as cidades do entorno aparecem com menos. Leia o resultado como sinal para investigar, não como diagnóstico de excesso ou falta de oferta.</p>
    </div>`);
  if (!document.getElementById('ft-css')) document.head.insertAdjacentHTML('beforeend', '<style id="ft-css">.sn-att{margin:.6rem 0 0;padding:.55rem .8rem;border:1px solid var(--senac-laranja,#D9730A);border-left-width:4px;border-radius:0 6px 6px 0;background:#fff8f0;font-size:var(--cds-font-size-caption,.85rem);line-height:1.45;max-width:62rem}.sn-att b{color:var(--senac-laranja,#D9730A)}'+'.ft-cur{margin-top:.2rem}.ftn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:.8rem;margin-top:.5rem}.ftn-p{border:1px solid var(--cds-border,#e3e8ef);border-top:4px solid;border-radius:8px;padding:.65rem .75rem .5rem;background:#fff}.ftn-p.vazio{background:#f7f8fa}.ftn-h{display:grid;grid-template-columns:1fr auto;align-items:baseline;margin-bottom:.45rem}.ftn-n{font-weight:700;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em}.ftn-h b{font-size:1.35rem;font-variant-numeric:tabular-nums;grid-row:1/3;grid-column:2;align-self:center}.ftn-s{font-size:.74rem;color:var(--cds-text-secondary,#556)}.ftn-r{display:grid;grid-template-columns:1fr auto;gap:.1rem .5rem;padding:.28rem 0;border-top:1px solid #f0f2f5}.ftn-l{font-size:.84rem}.ftn-v{font-size:.84rem;font-weight:700;font-variant-numeric:tabular-nums}.ftn-b{grid-column:1/-1;display:flex;height:9px;border-radius:4px;background:#eef1f5;overflow:hidden}.ftn-b i{display:block;height:100%}.ftn-x{grid-column:1/-1;font-size:.72rem;color:var(--cds-text-secondary,#667)}.ftn-r.zero .ftn-l,.ftn-r.zero .ftn-v,.ftn-r.zero .ftn-x{color:#a3abb6}.ftn-r.zero .ftn-b{background:repeating-linear-gradient(45deg,#f1f3f6,#f1f3f6 4px,#e7eaef 4px,#e7eaef 8px)}#card-ft-nuc,#card-ft-quem{grid-column:1/-1}#card-ft-quem .sn-bars{max-width:56rem}.ftc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:.7rem;margin:.6rem 0 1rem}.ftc-card{border:1px solid var(--cds-border,#e3e8ef);border-radius:10px;padding:.7rem .8rem;background:#fff}.ftc-card.s{border-color:var(--senac-laranja,#D9730A);box-shadow:0 0 0 1px var(--senac-laranja,#D9730A) inset;background:#fffaf4}.ftc-h{font-weight:700;font-size:.9rem;color:var(--senac-azul,#005594)}.ftc-v{margin:.25rem 0 .1rem}.ftc-v b{font-size:1.5rem;font-variant-numeric:tabular-nums;margin-right:.35rem}.ftc-v span,.ftc-st,.ftc-top{font-size:.78rem;color:var(--cds-text-secondary,#556)}.ftc-bar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:#eef1f5;margin:.5rem 0 .35rem}.ftc-bar i{display:block;height:100%}.ftc-sub{font-size:.95rem;margin:.4rem 0 .4rem;color:var(--senac-azul,#005594)}.ftc-wrap{overflow-x:auto}.ftc-heat{border-collapse:separate;border-spacing:3px;font-size:.84rem;min-width:100%}.ftc-heat th{font-size:.76rem;font-weight:600;text-align:center;padding:.3rem .35rem;color:var(--cds-text-secondary,#445)}.ftc-heat th:first-child{text-align:left}.ftc-heat th.s{color:var(--senac-laranja,#D9730A)}.ftc-heat td{padding:.32rem .45rem;border-radius:4px}.ftc-heat td.c{text-align:center;font-variant-numeric:tabular-nums;min-width:4.2rem;color:#8a94a3}.ftc-heat td[data-k]{cursor:pointer;color:#123}.ftc-heat td[data-k]:hover,.ftc-heat td[data-k]:focus{outline:2px solid var(--senac-azul,#005594)}.ftc-heat td.sel{outline:3px solid var(--senac-laranja,#D9730A)!important}.ftc-heat td.tot{text-align:right;font-weight:700;font-variant-numeric:tabular-nums}.ftc-heat tr.g td{font-weight:700;font-size:.74rem;text-transform:uppercase;letter-spacing:.04em;padding-top:.55rem;border-left:4px solid;border-radius:0;color:var(--cds-text-secondary,#445)}.ftc-det{margin:.6rem 0 .4rem}.ftc-det:empty{display:none}.ftc-det[open]>ul{margin-top:.5rem}.ftc-list{list-style:none;margin:0;padding:0}.ftc-list>li{display:grid;grid-template-columns:1fr auto;padding:.3rem 0 .3rem .6rem;border-left:3px solid var(--cds-border,#d7dde6);margin-bottom:.25rem;font-size:.86rem}.ftc-list>li.s{border-left-color:var(--senac-laranja,#D9730A)}.ftc-list .ft-esc-mais{grid-column:1/-1;padding-left:.6rem;font-size:.78rem}.ftc-list .ft-esc-mais summary{color:var(--senac-azul,#005594);cursor:pointer}.ftc-list ul.ft-esc{grid-column:1/-1;margin:.15rem 0 0;padding:0;list-style:none}.ftc-list ul.ft-esc li{display:grid;grid-template-columns:1fr auto;font-size:.78rem;color:var(--cds-text-secondary,#4a5563);padding:.06rem 0 .06rem .6rem}#card-ft-quem{align-self:start}.ft-conf{margin-top:.8rem}.ft-cur>p{margin:.2rem 0 .5rem;font-size:var(--cds-font-size-caption,.85rem);color:var(--cds-text-secondary,#556)}.ft-cur details{border-bottom:1px solid var(--cds-border,#eef1f5);padding:.35rem 0}.ft-cur summary{cursor:pointer;font-weight:600;font-size:.92rem}.ft-cur summary span{font-weight:400;color:var(--cds-text-secondary,#556)}.ft-cur ul{list-style:none;margin:.4rem 0 .2rem;padding:0}.ft-cur li{display:grid;grid-template-columns:1fr auto;gap:.1rem 1rem;padding:.22rem 0 .22rem .7rem;font-size:.86rem;border-left:3px solid var(--cds-border,#e3e8ef)}.ft-cur li.s{border-left-color:var(--senac-laranja,#D9730A)}.ft-cur li small{grid-column:1/-1;color:var(--cds-text-secondary,#667);font-size:.78rem}.ft-cur li b{font-variant-numeric:tabular-nums}.ft-cur ul.ft-esc{grid-column:1/-1;margin:.15rem 0 .1rem;padding:0}.ft-cur ul.ft-esc li{border-left:0;padding:.08rem 0 .08rem .6rem;font-size:.78rem;color:var(--cds-text-secondary,#4a5563)}.ft-cur ul.ft-esc li b{font-weight:500}.ft-cur .ft-esc-mais{grid-column:1/-1;border:0;padding:0 0 0 .6rem}.ft-cur .ft-esc-mais summary{font-weight:400;font-size:.78rem;color:var(--senac-azul,#005594)}</style>');
  const nav = document.querySelector('#criativa .subnav');
  if (nav && !nav.querySelector('[data-ir="eco-tec"]')) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.ir = 'eco-tec'; b.textContent = 'Formação técnica';
    nav.insertBefore(b, nav.querySelector('[data-ir="eco-sup"]') || nav.querySelector('[data-ir="comex"]') || null);
    b.addEventListener('click', () => { const t = document.getElementById('eco-tec'); if (t) t.scrollIntoView({behavior: 'smooth', block: 'start'}); });
  }
  document.querySelectorAll('#card-ft-nuc .help, #card-ft-quem .help, #card-ft-ponte .help').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!open));
    document.querySelectorAll('#' + b.getAttribute('aria-controls')).forEach((p) => { p.hidden = open; });
  }));

  const nf = (a, b) => new Intl.NumberFormat('pt-BR', {minimumFractionDigits: a, maximumFractionDigits: b});
  const N0 = nf(0, 0), N1 = nf(1, 1);
  const pc = (a, b) => (b > 0 ? a / b * 100 : null);
  const P = (v) => (v === null || v === undefined || isNaN(v) ? '—' : N1.format(v) + '%');
  const T = () => String(dash.params().t ?? '35');
  const rows = (id) => { const d = dash.data(id); if (!d || d.status !== 'ok') return null; const x = d.data; return Array.isArray(x) ? x : (x && (x.rows || x.data)) || null; };
  const idx = {};
  const by = (id, cod) => { const r = rows(id); if (!r) return null; if (!idx[id] || idx[id].src !== r) idx[id] = {src: r, m: new Map(r.map((x) => [String(x.cod), x]))}; return idx[id].m.get(String(cod)) || null; };
  const terr = (c) => by('territorios', c), ft = (c) => by('formtec', c);
  const nomeT = (r) => (r.nivel === 'Estado' ? 'Estado de São Paulo' : String(r.nome).replace(/^RGI(nt)? /, ''));
  const noT = (r) => {
    if (!r || r.nivel === 'Estado') return 'no Estado de São Paulo';
    const n = nomeT(r);
    if (r.nivel === 'Região intermediária') return 'na região intermediária de ' + n;
    if (r.nivel === 'Região imediata') return 'na região imediata de ' + n;
    if (r.nivel === 'GO Senac') return String(r.cod) === '900' ? 'na capital' : 'na área da ' + n;
    if (r.nivel === 'Unidade Senac') return 'na área de atuação ' + (n.startsWith('Senac') ? 'do ' : 'das unidades ') + n;
    return 'em ' + n;
  };
  const up1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const jn = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0] || '');
  const B = (t) => { const b = document.createElement('b'); b.textContent = t; return b; };
  const put = (el, parts) => el.replaceChildren(...parts.filter((p) => p !== null && p !== '').map((p) => (typeof p === 'string' ? document.createTextNode(p) : p)));
  const tile = (lab, v, s) => { const t = document.createElement('div'); t.className = 'tile'; t.innerHTML = '<div class="lab"></div><div class="v"></div><div class="s"></div>'; t.children[0].textContent = lab; t.children[1].textContent = v; t.children[2].textContent = s; return t; };
  const cols = () => (window.dash && dash.colors) || ['#005594', '#D9730A', '#2E8B57', '#8E44AD', '#C0392B', '#16A085', '#7F8C8D'];
  const plural = (n, s, p) => N0.format(n) + ' ' + (n === 1 ? s : p);

  const SEG = {PU: 'Publicidade e Marketing', AR: 'Arquitetura', DE: 'Design', MO: 'Moda', EX: 'Expressões Culturais (gastronomia)', PA: 'Patrimônio e Artes', MU: 'Música', AC: 'Artes Cênicas', ED: 'Editorial', AV: 'Audiovisual', PD: 'P&D', BI: 'Biotecnologia', TI: 'TIC'};
  const NUC = [['Consumo', ['PU', 'AR', 'DE', 'MO']], ['Cultura', ['EX', 'PA', 'MU', 'AC']], ['Mídias', ['ED', 'AV']], ['Tecnologia', ['BI', 'TI']]];
  const PROV = [['s', 'Senac'], ['e', 'Etecs (Centro Paula Souza)'], ['i', 'Senai'], ['f', 'Instituto Federal (IFSP)'], ['u', 'Outras escolas públicas'], ['v', 'Outras escolas privadas']];
  const sum = (o, pre, ks) => ks.reduce((a, k) => a + (o[pre + k] || 0), 0);
  const ALL = Object.keys(SEG).filter((k) => k !== 'PD');
  const tecT = (o) => sum(o, 'tec_', ALL), cstT = (o) => sum(o, 'cst_', ALL);
  const sncT = (o) => sum(o, 'snc_', ALL), provT = (o) => PROV.reduce((a, [k]) => a + (o['prov_' + k] || 0), 0);
  const alvo = () => {
    const r = terr(T()), o = r && ft(r.cod); if (!r || !o) return null;
    const sem = r.nivel === 'Município' && !(tecT(o) + cstT(o));
    return {r, o, ur: r, uo: o, apoio: false, sem};
  };
  const popOf = (r) => r.pop_2025 || r.pop_2024 || r.pop_censo;
  const SEMTXT = (r) => nomeT(r) + ' não dispõe oferta em segmentos criativos: não há curso técnico nem graduação tecnológica presencial dessas áreas registrado no Censo Escolar e no Censo da Educação Superior 2025.';
  const semEl = (el, r) => el.replaceChildren(Object.assign(document.createElement('p'), {className: 'sn-note', textContent: nomeT(r) + ' não dispõe oferta em segmentos criativos.'}));
  const bar = (el, items, fmt) => {
    const max = Math.max(...items.map((i) => (i.parts ? i.parts.reduce((a, p) => a + p.v, 0) : i.value) || 0), 1);
    el.replaceChildren(...items.map((i) => {
      const row = document.createElement('div'); row.className = 'sn-row';
      const l = document.createElement('div'); l.className = 'sn-l'; l.textContent = i.label;
      const t = document.createElement('div'); t.className = 'sn-t';
      (i.parts || [{v: i.value, c: i.color || cols()[0]}]).forEach((p) => { const f = document.createElement('div'); f.className = 'sn-f'; f.style.width = Math.max(0, (p.v || 0) / (i.max || max) * 100) + '%'; f.style.background = p.c; t.appendChild(f); });
      const v = document.createElement('div'); v.className = 'sn-v'; v.textContent = i.txt !== undefined ? i.txt : fmt(i.parts ? i.parts.reduce((a, p) => a + p.v, 0) : i.value);
      row.append(l, t, v);
      if (i.extra) { const x = document.createElement('div'); x.className = 'sn-x'; x.textContent = i.extra; row.appendChild(x); }
      return row;
    }));
  };

  dash.draw('ft-kpis', (el) => {
    const a = alvo(), e = ft(35), re = terr(35); if (!a || !e || !re) { el.replaceChildren(); return; }
    if (a.sem) { el.replaceChildren(tile('Oferta em segmentos criativos', 'Não dispõe', 'sem curso técnico ou graduação tecnológica presencial em 2025'), tile('Referência estadual', N1.format(tecT(e) / popOf(re) * 1e4), 'matrículas em cursos técnicos de áreas criativas a cada 10 mil habitantes, no Estado')); return; }
    const o = a.uo, est = a.r.nivel === 'Estado', pop = popOf(a.ur), sfx = '';
    const t10 = pop ? tecT(o) / pop * 1e4 : null, t10e = tecT(e) / popOf(re) * 1e4;
    el.replaceChildren(
      tile('Matrículas em cursos técnicos de áreas criativas (2025)', N0.format(tecT(o)), (t10 === null ? '' : N1.format(t10) + ' matrículas a cada 10 mil habitantes') + (est ? '' : ' (Estado: ' + N1.format(t10e) + ')') + sfx),
      tile('Matrículas fora da Tecnologia da Informação (TI)', N0.format(tecT(o) - (o.tec_TI || 0)), P(pc(tecT(o) - (o.tec_TI || 0), tecT(o))) + ' do total, em consumo, cultura, mídias e biotecnologia' + sfx),
      (() => {
        const fc = rows('formtec_cursos') || [], fe = rows('formtec_escolas') || [], tr = rows('territorios') || [], tc = String(a.ur.cod);
        const tit = new Set(fc.filter((x) => String(x.cod) === tc).map((x) => x.curso)).size;
        const mem = new Set(a.ur.nivel === 'Município' ? [tc] : tr.filter((r) => r.nivel === 'Município' && (tc === '35' || [r.cod_rgint, r.cod_rgi, r.cod_go, r.cod_un].some((v) => v !== null && v !== undefined && String(Math.round(Number(v))) === tc))).map((r) => String(r.cod)));
        const esc = new Set(fe.filter((x) => mem.has(String(x.cod))).map((x) => x.cod + '|' + x.escola)).size;
        const n = o.tec_cur || 0;
        const sub = (n === 1 ? 'curso ofertado' : 'cursos ofertados') + (esc ? ' em ' + plural(esc, 'escola', 'escolas') : '') + (tit ? ', com ' + plural(tit, 'título diferente', 'títulos diferentes') : '') + (est ? '' : ' (Estado: ' + N0.format(e.tec_cur || 0) + ')');
        return tile('Cursos técnicos em áreas criativas', N0.format(n), sub + sfx);
      })(),
      tile('Graduações tecnológicas em áreas criativas', N0.format(cstT(o)), 'matrículas presenciais em ' + plural(o.cst_cur, 'curso', 'cursos') + sfx),
      tile('% de participação do Senac na oferta formativa em setores criativos', P(pc(o.prov_s, provT(o))), N0.format(o.prov_s) + ' de ' + N0.format(provT(o)) + ' matrículas técnicas' + (est ? '' : ' · Estado: ' + P(pc(e.prov_s, provT(e)))) + sfx));
  });
  dash.draw('ft-txt', (el) => {
    const a = alvo(), e = ft(35); if (!a || !e) { el.textContent = '—'; return; }
    const o = a.uo, t = tecT(o), c = cstT(o), parts = [];
    if (a.sem) { const rr = a.r.cod_rgi && terr(Math.round(Number(a.r.cod_rgi))), oo = rr && ft(rr.cod), pr = []; pr.push(B(nomeT(a.r) + ' não dispõe oferta em segmentos criativos'), ': não há curso técnico nem graduação tecnológica presencial dessas áreas no município em 2025. A formação criativa local depende de cursos livres e de qualificação, da educação a distância ou do deslocamento para outras cidades. '); if (oo && tecT(oo) + cstT(oo)) pr.push('Como referência, a região imediata de ' + nomeT(rr) + ' reúne ' + N0.format(tecT(oo) + cstT(oo)) + ' matrículas técnicas e tecnológicas presenciais nessas áreas, em outros municípios.'); put(el, pr); return; }
    if (!t && !c) { put(el, ['Não há curso técnico nem graduação tecnológica presencial das áreas criativas ' + noT(a.ur) + '.']); return; }
    const nucs = NUC.map(([n, ks]) => [n, sum(o, 'tec_', ks) + sum(o, 'cst_', ks)]).sort((x, y) => y[1] - x[1]);
    parts.push(up1(noT(a.ur)) + ', ', B(N0.format(t + c) + ' matrículas'), ' técnicas e tecnológicas presenciais estão nas áreas criativas, ' + P(pc(nucs[0][1], t + c)) + ' delas no núcleo ' + nucs[0][0] + '. ');
    const nt = NUC.find(([n]) => n === 'Tecnologia');
    const semTec = nucs.filter(([n, v]) => n !== 'Tecnologia' && v > 0).map(([n, v]) => n.toLowerCase() + ' (' + N0.format(v) + ')');
    if (nt && semTec.length) parts.push(semTec.length > 1 ? 'Fora da tecnologia, a oferta se distribui entre ' + jn(semTec) + '. ' : 'Fora da tecnologia, só há oferta em ' + semTec[0] + '. ');
    const vaz = ['PU', 'DE', 'AR', 'MO', 'AV', 'AC', 'MU', 'EX'].filter((k) => !o['tec_' + k] && !o['cst_' + k]).map((k) => SEG[k].replace(' (gastronomia)', '').toLowerCase());
    if (vaz.length && vaz.length < 8) parts.push('Não há oferta técnica nem tecnológica em ' + (vaz.length > 3 ? vaz.slice(0, 3).join(', ') + ' e outros segmentos' : vaz.length > 1 ? vaz.slice(0, -1).join(', ') + ' e ' + vaz[vaz.length - 1] : vaz[0]) + '.');
    put(el, parts);
  });
  dash.draw('ft-leg', (el) => { el.replaceChildren(...[['Senac', cols()[1]], ['Demais instituições', cols()[0]]].map(([l, c]) => { const s = document.createElement('span'); s.innerHTML = '<i></i>'; s.firstChild.style.background = c; s.appendChild(document.createTextNode(l)); return s; })); });
  dash.draw('ft-nuc-n', (el) => { const a = alvo(); el.textContent = a ? a.sem ? SEMTXT(a.r) : 'Matrículas técnicas ' + noT(a.r) + '.' + ' Cada painel é um núcleo da Firjan; as barras comparam os segmentos dentro do núcleo, com a parte do Senac destacada. Segmentos em cinza não têm oferta técnica no território.' : '—'; });
  dash.draw('ft-nuc', (el) => {
    const a = alvo(); if (!a) { el.replaceChildren(); return; }
    if (a.sem) { semEl(el, a.r); return; }
    const o = a.uo, tot = tecT(o);
    if (!tot) { el.replaceChildren(Object.assign(document.createElement('p'), {className: 'sn-note', textContent: nomeT(a.r) + ' não tem curso técnico de nível médio nas áreas criativas; a oferta presencial está nas graduações tecnológicas (veja “Para quem quer conferir”).'})); return; }
    const NUCC = ['#3B7DC4', '#D9730A', '#8E44AD', '#1F7A7A'], cS = cols()[1], cD = cols()[0];
    const wrap = document.createElement('div'); wrap.className = 'ftn-grid';
    NUC.forEach(([n, ks], j) => {
      const tv = sum(o, 'tec_', ks), sv = sum(o, 'snc_', ks);
      const pn = document.createElement('div'); pn.className = 'ftn-p' + (tv ? '' : ' vazio'); pn.style.borderTopColor = NUCC[j];
      const h = document.createElement('div'); h.className = 'ftn-h';
      const nm = document.createElement('span'); nm.className = 'ftn-n'; nm.textContent = n; nm.style.color = NUCC[j];
      const v = document.createElement('b'); v.textContent = N0.format(tv);
      const sub = document.createElement('span'); sub.className = 'ftn-s'; sub.textContent = tv ? (pc(tv, tot) < 0.1 ? 'menos de 0,1%' : P(pc(tv, tot))) + ' das matrículas · Senac ' + P(pc(sv, tv)) : 'sem oferta técnica';
      h.append(nm, v, sub); pn.append(h);
      const mx = Math.max(1, ...ks.map((k) => o['tec_' + k] || 0));
      ks.forEach((k) => {
        const t1 = o['tec_' + k] || 0, s1 = o['snc_' + k] || 0;
        const r = document.createElement('div'); r.className = 'ftn-r' + (t1 ? '' : ' zero');
        const l = document.createElement('span'); l.className = 'ftn-l'; l.textContent = SEG[k].replace(' (gastronomia)', '');
        const val = document.createElement('span'); val.className = 'ftn-v'; val.textContent = t1 ? N0.format(t1) : '—';
        const br = document.createElement('div'); br.className = 'ftn-b';
        if (t1) { const fs = document.createElement('i'); fs.style.width = (s1 / mx * 100) + '%'; fs.style.background = cS; const fd = document.createElement('i'); fd.style.width = ((t1 - s1) / mx * 100) + '%'; fd.style.background = cD; br.append(fs, fd); }
        const x = document.createElement('span'); x.className = 'ftn-x'; x.textContent = t1 ? (s1 ? 'Senac ' + N0.format(s1) + ' (' + P(pc(s1, t1)) + ')' : 'sem Senac') : 'sem oferta técnica';
        r.append(l, val, br, x); pn.append(r);
      });
      wrap.append(pn);
    });
    el.replaceChildren(wrap);
  });
  dash.draw('ft-cst-n', (el) => { const a = alvo(); if (!a) { el.textContent = '—'; return; } if (a.sem) { el.textContent = SEMTXT(a.r); return; } const c = cstT(a.uo); el.textContent = c ? 'Matrículas em graduações tecnológicas presenciais (tecnólogos) ' + noT(a.r).replace(/^(em|na|no) /, (m) => m) + ', por núcleo e segmento da Firjan' + (a.r.nivel === 'Estado' ? '' : '; na linha de baixo, o Estado') + '. Fonte: INEP, Censo da Educação Superior 2025.' : 'Não há graduação tecnológica presencial nas áreas criativas ' + noT(a.r) + ' (INEP, Censo da Educação Superior 2025).'; });
  dash.draw('ft-cst', (el) => {
    const a = alvo(), e = ft(35); if (!a || !e || a.sem) { el.replaceChildren(); return; }
    const o = a.uo, items = [], est = a.r.nivel === 'Estado';
    NUC.forEach(([n, ks]) => {
      const cv = sum(o, 'cst_', ks); if (!cv) return;
      items.push({label: n.toUpperCase(), value: cv, color: cols()[0], extra: est ? '' : 'Estado: ' + N0.format(sum(e, 'cst_', ks))});
      ks.forEach((k) => { const b1 = o['cst_' + k] || 0; if (b1) items.push({label: '   ' + SEG[k], value: b1, color: cols()[0], extra: est ? '' : 'Estado: ' + N0.format(e['cst_' + k] || 0)}); });
    });
    if (!items.length) { el.replaceChildren(); return; }
    bar(el, items, (v) => N0.format(v));
    el.querySelectorAll('.sn-row').forEach((r, i) => { if (/^[A-ZÍ]+$/.test(items[i].label)) r.querySelector('.sn-l').style.fontWeight = '700'; });
  });
  dash.draw('ft-quem-n', (el) => { const a = alvo(); el.textContent = a ? a.sem ? SEMTXT(a.r) : 'Participação de cada instituição nas ' + N0.format(provT(a.uo)) + ' matrículas técnicas criativas ' + (a.apoio ? 'da região imediata de ' + nomeT(a.ur) : noT(a.r).replace(/^em /, 'de ').replace(/^na /, 'da ').replace(/^no /, 'do ')) + '; na linha de baixo, o Estado.' : '—'; });
  dash.draw('ft-quem', (el) => {
    const a = alvo(), e = ft(35); if (!a || !e) { el.replaceChildren(); return; }
    if (a.sem) { semEl(el, a.r); return; }
    const o = a.uo, tot = provT(o), te = provT(e); if (!tot) { el.replaceChildren(Object.assign(document.createElement('p'), {className: 'sn-note', textContent: 'Sem matrículas técnicas criativas.'})); return; }
    bar(el, PROV.map(([k, l], i) => ({label: l, value: pc(o['prov_' + k], tot), max: 100, color: k === 's' ? cols()[1] : cols()[0], extra: N0.format(o['prov_' + k] || 0) + ' matrículas' + (a.r.nivel === 'Estado' ? '' : ' · Estado: ' + P(pc(e['prov_' + k], te)))})).filter((x) => x.value > 0 || x.label === 'Senac'), (v) => P(v));
  });

  const nucMk = (o, ks) => ({m: sum(o, 'tec_', ks) + sum(o, 'cst_', ks), e: ks.some((k) => o['emp_' + k] === null || o['emp_' + k] === undefined) && !ks.some((k) => o['emp_' + k]) ? null : sum(o, 'emp_', ks)});
  const ponteAlvo = () => {
    const r = terr(T()), o = r && ft(r.cod); if (!r || !o) return null;
    const empT = ALL.reduce((a, k) => a + (o['emp_' + k] || 0), 0);
    if (r.nivel === 'Município' && !(tecT(o) + cstT(o))) return {r, ur: r, uo: o, sem: true};
    if (r.nivel === 'Município' && empT < 500 && r.cod_rgi) { const rr = terr(Math.round(Number(r.cod_rgi))), oo = rr && ft(rr.cod); if (rr && oo) return {r, ur: rr, uo: oo, apoio: true}; }
    return {r, ur: r, uo: o, apoio: false};
  };
  dash.draw('ft-ponte-n', (el) => { const a = ponteAlvo(); el.textContent = a ? a.sem ? SEMTXT(a.r) + ' Não há, portanto, relação entre formação e mercado a calcular.' : (a.apoio ? 'Para ' + nomeT(a.r) + ', a escala é a da região imediata de ' + nomeT(a.ur) + ', porque o município tem menos de 500 empregos formais nos segmentos criativos e a razão ficaria instável. ' : '') + 'Barras: matrículas técnicas e tecnológicas para cada 100 empregos formais do núcleo; na linha de baixo, o Estado.' : '—'; });
  dash.draw('ft-ponte', (el) => {
    const a = ponteAlvo(), e = ft(35); if (!a || !e) { el.replaceChildren(); return; }
    if (a.sem) { semEl(el, a.r); return; }
    const o = a.uo, items = NUC.map(([n, ks]) => { const x = nucMk(o, ks), y = nucMk(e, ks), v = x.e ? x.m / x.e * 100 : null, ve = y.e ? y.m / y.e * 100 : null; return {label: n, value: v, txt: v === null ? '—' : N1.format(v), extra: N0.format(x.m) + ' matrículas · ' + (x.e === null ? 'emprego sigiloso' : N0.format(x.e) + ' empregos') + (a.ur.nivel === 'Estado' ? '' : ' · Estado: ' + (ve === null ? '—' : N1.format(ve))), color: v !== null && ve !== null && v < ve * 0.6 ? cols()[1] : cols()[0]}; });
    bar(el, items, (v) => (v === null ? '—' : N1.format(v)));
  });
  dash.draw('ft-ponte-txt', (el) => {
    const a = ponteAlvo(), e = ft(35); if (!a || !e) { el.textContent = '—'; return; }
    if (a.sem) { el.textContent = ''; return; }
    const o = a.uo, lst = NUC.map(([n, ks]) => { const x = nucMk(o, ks), y = nucMk(e, ks); return {n, ks, x, v: x.e ? x.m / x.e * 100 : null, ve: y.e ? y.m / y.e * 100 : null}; });
    const est = a.ur.nivel === 'Estado', parts = [];
    if (est) {
      parts.push('No Estado, há ', B(N1.format(lst[0].v) + ' matrículas'), ' para cada 100 empregos formais no consumo criativo, ' + N1.format(lst[1].v) + ' na cultura, ' + N1.format(lst[2].v) + ' nas mídias e ' + N1.format(lst[3].v) + ' na tecnologia. ');
      const mn = lst.filter((x) => x.v !== null).sort((x, y) => x.v - y.v)[0]; if (mn) parts.push('O núcleo ' + mn.n + ' tem a menor formação técnica e tecnológica presencial em relação ao tamanho do mercado formal, ' + N0.format(mn.x.e) + ' empregos para ' + N0.format(mn.x.m) + ' matrículas: um espaço evidente para a educação profissional.');
    } else {
      const baixo = lst.filter((x) => x.v !== null && x.ve !== null && x.x.e >= 100 && x.v < x.ve * 0.6), alto = lst.filter((x) => x.v !== null && x.ve !== null && x.x.e >= 100 && x.v > x.ve * 1.6);
      if (baixo.length) parts.push('Mercado à frente da formação: ' + noT(a.ur) + ', ', B(jn(baixo.map((x) => x.n.toLowerCase()))), (baixo.length > 1 ? ' têm' : ' tem') + ' proporcionalmente menos matrículas por emprego do que o Estado. É onde novas turmas técnicas e de qualificação tendem a encontrar demanda. ');
      if (alto.length) parts.push('Formação à frente do mercado formal: em ' + jn(alto.map((x) => x.n.toLowerCase())) + ', a oferta é proporcionalmente maior do que o emprego local, o que pede atenção à inserção dos egressos, ao empreendedorismo e ao trabalho fora dos registros formais. ');
      if (!baixo.length && !alto.length) parts.push(up1(noT(a.ur)) + ', a relação entre formação e emprego formal nos núcleos criativos acompanha, em linhas gerais, a do Estado. ');
      const semSnc = ALL.filter((k) => (o['emp_' + k] || 0) >= 300 && (o['tec_' + k] || 0) > 0 && !o['snc_' + k]).map((k) => SEG[k].replace(' (gastronomia)', ''));
      const semOferta = ALL.filter((k) => (o['emp_' + k] || 0) >= 300 && !(o['tec_' + k] || 0) && !(o['cst_' + k] || 0)).map((k) => SEG[k].replace(' (gastronomia)', ''));
      if (semOferta.length) parts.push('Segmentos com emprego formal relevante e nenhuma oferta técnica ou tecnológica presencial: ' + jn(semOferta) + '. ');
      if (semSnc.length) parts.push('Com oferta técnica, mas sem turma do Senac: ' + jn(semSnc) + '.');
    }
    put(el, parts);
  });
  dash.draw('ft-cursos', (el) => {
    const a = alvo(), fc = rows('formtec_cursos'); if (!a || !fc) { el.replaceChildren(); return; }
    if (a.sem) { el.replaceChildren(); return; }
    if (!idx._fc || idx._fc.src !== fc) { const m = new Map(); fc.forEach((x) => { const k = String(x.cod); if (!m.has(k)) m.set(k, []); m.get(k).push(x); }); idx._fc = {src: fc, m}; }
    const L = (idx._fc.m.get(String(a.r.cod)) || []).slice().sort((x, y) => (Number(y.mat) || 0) - (Number(x.mat) || 0));
    if (!L.length) { el.replaceChildren(); return; }
    const mun = a.r.nivel !== 'Município';
    // escolas: membros municipais do território selecionado
    const fe = rows('formtec_escolas') || [], tr = rows('territorios') || [];
    if (!idx._fe || idx._fe.src !== fe) { const m = new Map(); fe.forEach((x) => { const k = String(x.cod); if (!m.has(k)) m.set(k, []); m.get(k).push(x); }); idx._fe = {src: fe, m}; }
    const tc = String(a.r.cod), nomeMun = new Map();
    const membros = a.r.nivel === 'Município' ? [tc] : tr.filter((r) => r.nivel === 'Município' && (tc === '35' || [r.cod_rgint, r.cod_rgi, r.cod_go, r.cod_un].some((v) => v !== null && v !== undefined && String(Math.round(Number(v))) === tc))).map((r) => { nomeMun.set(String(r.cod), r.nome); return String(r.cod); });
    const escT = []; membros.forEach((c) => (idx._fe.m.get(c) || []).forEach((x) => escT.push(x)));
    const escDe = (k, curso) => escT.filter((x) => x.prov === k && x.curso === curso).sort((x, y) => (Number(y.mat) || 0) - (Number(x.mat) || 0));
    const semAc = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const nomeSenac = (x) => { const cid = nomeMun.get(String(x.cod)) || nomeT(a.r), resto = String(x.escola).replace(/^Senac\s+/i, ''); return semAc(resto).startsWith(semAc(cid)) ? 'Senac ' + cid + resto.slice(cid.length) : x.escola; };
    const escLi = (x) => { const e = document.createElement('li'); const nm = document.createElement('span'); nm.textContent = x.prov === 's' ? nomeSenac(x) : x.escola + (mun ? ' · ' + (nomeMun.get(String(x.cod)) || '') : ''); const v = document.createElement('b'); v.textContent = N0.format(Number(x.mat) || 0); e.append(nm, v); return e; };
    const parts = []; let outros = 0;
    PROV.forEach(([k, l]) => {
      const it = L.filter((x) => x.prov === k); if (!it.length) return;
      const tot = it.reduce((s, x) => s + (Number(x.mat) || 0), 0);
      const d = document.createElement('details'); if (k === 's') d.open = true;
      const sm = document.createElement('summary'); sm.append(l + ' '); const sp = document.createElement('span'); sp.textContent = '· ' + it.length + (it.length === 1 ? ' curso · ' : ' cursos · ') + N0.format(tot) + ' matrículas'; sm.append(sp); d.append(sm);
      const ul = document.createElement('ul');
      it.forEach((x) => {
        const m = Number(x.mat) || 0, n = Number(x.n_mun) || 0, info = [String(x.curso || ''), String(x.seg || '')]; if (/^Outros/.test(info[0])) outros += m;
        const li = document.createElement('li'); if (k === 's') li.className = 's';
        const t = document.createElement('span'); t.textContent = info[0];
        const v = document.createElement('b'); v.textContent = N0.format(m);
        const sml = document.createElement('small'); sml.textContent = info[1] + (mun ? ' · ' + n + (n === 1 ? ' município' : ' municípios') : '');
        li.append(t, v, sml);
        const es = escDe(k, info[0]);
        if (es.length) {
          const eu = document.createElement('ul'); eu.className = 'ft-esc';
          es.slice(0, 8).forEach((x) => eu.append(escLi(x)));
          li.append(eu);
          if (es.length > 8) {
            const more = document.createElement('details'); more.className = 'ft-esc-mais';
            const ms = document.createElement('summary'); ms.textContent = '+' + (es.length - 8) + (es.length - 8 === 1 ? ' outra escola' : ' outras escolas'); more.append(ms);
            const mu = document.createElement('ul'); mu.className = 'ft-esc'; es.slice(8).forEach((x) => mu.append(escLi(x))); more.append(mu); li.append(more);
          }
        }
        ul.append(li);
      });
      d.append(ul); parts.push(d);
    });
    if (outros) parts.push(Object.assign(document.createElement('p'), {className: 'sn-note', textContent: 'Os cursos lançados como “Outros – Eixo…” (' + N0.format(outros) + ' matrículas aqui) são cursos próprios das escolas, fora do Catálogo; o Censo não informa o título.'}));
    const conf = document.createElement('details'); conf.className = 'conferir ft-conf';
    conf.innerHTML = '<summary>Para quem quer conferir <span class="q">· lista completa por instituição, curso e escola</span></summary>';
    conf.append(...parts);

    // ===== nível 1: cartões por instituição =====
    const NK = {'Publicidade e Marketing': 'PU', 'Arquitetura': 'AR', 'Design': 'DE', 'Moda': 'MO', 'Expressões Culturais': 'EX', 'Patrimônio e Artes': 'PA', 'Música': 'MU', 'Artes Cênicas': 'AC', 'Editorial': 'ED', 'Audiovisual': 'AV', 'Biotecnologia': 'BI', 'TIC': 'TI'};
    const NUCC = ['#3B7DC4', '#D9730A', '#8E44AD', '#1F7A7A'];
    const nucDe = (seg) => { const k = NK[seg]; return NUC.findIndex(([, ks]) => ks.includes(k)); };
    const totT = L.reduce((t, x) => t + (Number(x.mat) || 0), 0);
    const intro = document.createElement('p');
    intro.textContent = 'Quem oferta, quanto e em que áreas, ' + noT(a.r) + ' (Censo Escolar 2025, cursos técnicos). A barra de cada cartão divide as matrículas pelos núcleos da Firjan. Mais abaixo, o cruzamento entre áreas e instituições: clique numa célula para ver os cursos e as escolas.';
    const leg = document.createElement('div'); leg.className = 'sn-leg';
    NUC.forEach(([n], i) => { const sp = document.createElement('span'); sp.innerHTML = '<i></i>'; sp.firstChild.style.background = NUCC[i]; sp.append(n); leg.append(sp); });
    const grid = document.createElement('div'); grid.className = 'ftc-grid';
    const provs = PROV.filter(([k]) => L.some((x) => x.prov === k));
    provs.forEach(([k, l]) => {
      const it = L.filter((x) => x.prov === k), m = it.reduce((t, x) => t + (Number(x.mat) || 0), 0);
      const esc = new Set(escT.filter((x) => x.prov === k).map((x) => x.cod + '|' + x.escola)).size;
      const bySeg = {}; it.forEach((x) => { bySeg[x.seg] = (bySeg[x.seg] || 0) + (Number(x.mat) || 0); });
      const top = Object.entries(bySeg).sort((p, q) => q[1] - p[1])[0];
      const nn = [0, 0, 0, 0]; it.forEach((x) => { const j = nucDe(x.seg); if (j >= 0) nn[j] += Number(x.mat) || 0; });
      const c = document.createElement('div'); c.className = 'ftc-card' + (k === 's' ? ' s' : '');
      c.innerHTML = '<div class="ftc-h"></div><div class="ftc-v"><b></b><span></span></div><div class="ftc-st"></div><div class="ftc-bar"></div><div class="ftc-top"></div>';
      c.querySelector('.ftc-h').textContent = l;
      c.querySelector('.ftc-v b').textContent = N0.format(m);
      c.querySelector('.ftc-v span').textContent = 'matrículas · ' + P(pc(m, totT));
      c.querySelector('.ftc-st').textContent = plural(it.length, 'curso', 'cursos') + ' · ' + plural(esc, 'escola', 'escolas');
      const br = c.querySelector('.ftc-bar'); nn.forEach((v, j) => { if (!v) return; const f = document.createElement('i'); f.style.width = (v / m * 100) + '%'; f.style.background = NUCC[j]; f.title = NUC[j][0] + ': ' + N0.format(v); br.append(f); });
      if (top) c.querySelector('.ftc-top').textContent = 'Principal área: ' + top[0] + ' (' + P(pc(top[1], m)) + ')';
      grid.append(c);
    });

    // ===== nível 2: mapa de calor área × instituição =====
    const cell = {}; let mx = 0;
    L.forEach((x) => { const key = x.seg + '|' + x.prov; cell[key] = (cell[key] || 0) + (Number(x.mat) || 0); mx = Math.max(mx, cell[key]); });
    const tb = document.createElement('table'); tb.className = 'ftc-heat';
    const th = document.createElement('tr'); th.append(Object.assign(document.createElement('th'), {textContent: 'Área criativa'}));
    provs.forEach(([k, l]) => { const h = document.createElement('th'); h.textContent = l.replace(' (Centro Paula Souza)', '').replace('Instituto Federal (IFSP)', 'IFSP').replace('Outras escolas ', 'Outras '); if (k === 's') h.className = 's'; th.append(h); });
    th.append(Object.assign(document.createElement('th'), {textContent: 'Total'}));
    const thead = document.createElement('thead'); thead.append(th); tb.append(thead);
    const tbody = document.createElement('tbody');
    NUC.forEach(([n, ks], j) => {
      const segs = ks.map((k) => Object.keys(NK).find((nm) => NK[nm] === k)).filter((nm) => provs.some(([p]) => cell[nm + '|' + p]));
      if (!segs.length) return;
      const g = document.createElement('tr'); g.className = 'g'; const gc = document.createElement('td'); gc.colSpan = provs.length + 2; gc.textContent = n; gc.style.borderLeftColor = NUCC[j]; g.append(gc); tbody.append(g);
      segs.forEach((sg) => {
        const tr = document.createElement('tr'); const t0 = document.createElement('td'); t0.textContent = sg; tr.append(t0); let tot = 0;
        provs.forEach(([p]) => {
          const v = cell[sg + '|' + p] || 0; tot += v; const td = document.createElement('td'); td.className = 'c' + (p === 's' ? ' s' : '');
          if (v) { td.textContent = N0.format(v); const al = 0.12 + 0.78 * Math.sqrt(v / mx); td.style.background = 'rgba(31,111,120,' + al.toFixed(2) + ')'; if (al > 0.5) td.style.color = '#fff'; td.tabIndex = 0; td.dataset.k = sg + '|' + p; td.setAttribute('role', 'button'); td.setAttribute('aria-label', sg + ', ' + p + ': ' + v + ' matrículas. Ver cursos e escolas'); }
          else td.textContent = '·';
          tr.append(td);
        });
        const tt = document.createElement('td'); tt.className = 'tot'; tt.textContent = N0.format(tot); tr.append(tt); tbody.append(tr);
      });
    });
    tb.append(tbody);
    const wrap = document.createElement('div'); wrap.className = 'ftc-wrap'; wrap.append(tb);
    const det = document.createElement('details'); det.className = 'conferir ftc-det'; det.setAttribute('aria-live', 'polite');
    const hint2 = Object.assign(document.createElement('p'), {className: 'sn-note', textContent: 'Clique numa célula colorida para abrir os cursos e as escolas daquele cruzamento. Células com “·” indicam que a instituição não oferta curso técnico naquela área no território.'});
    const mostra = (key, abrir) => {
      tb.querySelectorAll('td.sel').forEach((x) => x.classList.remove('sel'));
      const td = tb.querySelector('td[data-k="' + CSS.escape(key) + '"]'); if (!td) { det.replaceChildren(); return; }
      td.classList.add('sel'); idx._ftcSel = {t: tc, key};
      const [sg, p] = key.split('|'), pl = (PROV.find(([q]) => q === p) || [p, p])[1];
      const cs = L.filter((x) => x.prov === p && x.seg === sg);
      const nEsc = new Set(escT.filter((y) => y.prov === p && cs.some((x) => x.curso === y.curso)).map((y) => y.cod + '|' + y.escola)).size;
      const h = document.createElement('summary'); h.innerHTML = 'Para quem quer conferir <span class="q"></span>'; h.querySelector('.q').textContent = '· ' + sg + ' · ' + pl + ' — ' + N0.format(cell[key]) + ' matrículas em ' + plural(cs.length, 'curso', 'cursos') + ' e ' + plural(nEsc, 'escola', 'escolas');
      const ul = document.createElement('ul'); ul.className = 'ftc-list';
      cs.forEach((x) => {
        const li = document.createElement('li'); if (p === 's') li.className = 's';
        const t = document.createElement('span'); t.textContent = x.curso; const v = document.createElement('b'); v.textContent = N0.format(Number(x.mat) || 0); li.append(t, v);
        const es = escDe(p, x.curso); if (es.length) { const eu = document.createElement('ul'); eu.className = 'ft-esc'; es.slice(0, 10).forEach((y) => eu.append(escLi(y))); li.append(eu); if (es.length > 10) { const more = document.createElement('details'); more.className = 'ft-esc-mais'; const ms = document.createElement('summary'); ms.textContent = '+' + (es.length - 10) + (es.length - 10 === 1 ? ' outra escola' : ' outras escolas'); const mu = document.createElement('ul'); mu.className = 'ft-esc'; es.slice(10).forEach((y) => mu.append(escLi(y))); more.append(ms, mu); li.append(more); } }
        ul.append(li);
      });
      det.replaceChildren(h, ul); det.open = !!abrir;
    };
    tb.addEventListener('click', (ev) => { const td = ev.target.closest('td[data-k]'); if (td) mostra(td.dataset.k, true); });
    tb.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' && ev.key !== ' ') return; const td = ev.target.closest('td[data-k]'); if (td) { ev.preventDefault(); mostra(td.dataset.k, true); } });
    const h2a = Object.assign(document.createElement('h3'), {className: 'ftc-sub', textContent: 'Em que áreas cada instituição atua'});
    el.replaceChildren(intro, leg, grid, h2a, wrap, hint2, det, conf);
    const prev = idx._ftcSel && idx._ftcSel.t === tc ? idx._ftcSel.key : null;
    const first = prev || (() => { const sk = Object.keys(cell).filter((q) => q.endsWith('|s')).sort((x, y) => cell[y] - cell[x])[0]; return sk || Object.keys(cell).sort((x, y) => cell[y] - cell[x])[0]; })();
    if (first) mostra(first);
  });
})();
