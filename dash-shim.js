/*
 * Painel Territórios Criativos SENAC SP — motor de dados para publicação estática (GitHub Pages)
 * Substitui o ambiente do Claude: carrega os dados de ./dados/*.json e executa os desenhos (dash.draw)
 * escritos para o painel, sem servidor e sem login.
 */
(function () {
  'use strict';
  const BASE = (document.querySelector('meta[name="painel-dados"]') || {}).content || 'dados/';
  const manifesto = window.PAINEL_DATASETS || {};      // id → {file, format, title}
  const padroes = window.PAINEL_PARAMS || {};          // filtros: valores iniciais

  // ---------- filtros (guardados no endereço, para que um link copiado abra no mesmo recorte)
  const lerURL = () => {
    const p = {}; const q = new URLSearchParams(location.search);
    q.forEach((v, k) => { p[k] = v; });
    return p;
  };
  let params = Object.assign({}, padroes, lerURL());
  const gravarURL = () => {
    const q = new URLSearchParams();
    Object.keys(params).forEach((k) => {
      const v = params[k];
      if (v == null || v === '' || String(v) === String(padroes[k] ?? '')) return;
      q.set(k, String(v));
    });
    const s = q.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
  };

  // ---------- dados
  const cache = new Map();   // id → {status, data, columns, meta, message}
  const calcs = new Map();   // id → {inputs, fn, usaParams, ultimo, chave}
  const loaders = new Map();
  const vazio = (st, msg) => { const r = {status: st, data: [], message: msg || '', refreshing: false, truncated: false, meta: null}; r.columns = []; return r; };
  const colunas = (rows) => {
    if (!Array.isArray(rows) || !rows.length || typeof rows[0] !== 'object' || rows[0] === null) return [];
    const vistos = new Set(); const out = [];
    rows.slice(0, 50).forEach((r) => Object.keys(r).forEach((k) => { if (!vistos.has(k)) { vistos.add(k); out.push(k); } }));
    return out;
  };
  const ehLinhas = (v) => Array.isArray(v) && v.every((x) => x && typeof x === 'object' && !Array.isArray(x));
  const paraLinhas = (bruto) => {
    if (ehLinhas(bruto)) return {rows: bruto, meta: null};
    if (bruto && typeof bruto === 'object') {
      for (const k of ['rows', 'data', 'results']) if (ehLinhas(bruto[k])) return {rows: bruto[k], meta: bruto.meta ?? null};
    }
    return {rows: bruto, meta: null};
  };
  const lerCSV = (txt, fmt) => {
    const cab = txt.split(/\r?\n/, 1)[0] || '';
    const conta = (c) => cab.split(c).length - 1;
    const sep = fmt === 'tsv' ? '\t' : [',', ';', '\t'].sort((a, b) => conta(b) - conta(a))[0];
    return d3.dsvFormat(sep).parse(txt, (r) => { Object.keys(r).forEach((k) => { if (r[k] === '') r[k] = null; }); return r; });
  };
  const carregar = (id) => {
    const m = manifesto[id];
    if (!m) { cache.set(id, vazio('missing', 'Fonte não encontrada: ' + id)); return; }
    cache.set(id, vazio('loading'));
    fetch(BASE + m.file).then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return m.format === 'json' ? r.json() : r.text();
    }).then((bruto) => {
      let v = m.format === 'csv' || m.format === 'tsv' ? {rows: lerCSV(bruto, m.format), meta: null}
        : m.format === 'text' ? {rows: bruto, meta: null} : paraLinhas(bruto);
      if (loaders.has(id)) { try { const o = loaders.get(id).fn(v.rows); v = {rows: o && o.rows ? o.rows : o, meta: v.meta}; } catch (e) { console.error(e); } }
      const res = {status: 'ok', data: v.rows, message: '', refreshing: false, truncated: false, meta: v.meta};
      res.columns = colunas(v.rows);
      cache.set(id, res);
      agendar();
    }).catch((e) => { cache.set(id, vazio('error', 'Não foi possível carregar ' + id + ': ' + e.message)); agendar(); });
  };
  const lerCalc = (id) => {
    const c = calcs.get(id);
    const ins = c.inputs.map((i) => dash.data(i));
    const ruim = ins.find((x) => x.status !== 'ok');
    if (ruim) { const r = vazio(ruim.status === 'missing' ? 'error' : ruim.status, ruim.message); r.data = null; return r; }
    const chave = ins.map((x) => x.data);
    const pk = c.usaParams ? JSON.stringify(params) : '';
    if (c.ultimo && c.pk === pk && c.chave.length === chave.length && c.chave.every((x, i) => x === chave[i])) return c.ultimo;
    let res;
    try {
      const vals = ins.map((x) => x.data);
      const out = c.fn(...vals);
      res = {status: 'ok', data: out, message: '', refreshing: false, truncated: false, meta: null};
      res.columns = colunas(out);
    } catch (e) { console.error('calc ' + id, e); res = vazio('error', String(e && e.message || e)); res.data = null; }
    c.ultimo = res; c.chave = chave; c.pk = pk;
    return res;
  };

  // ---------- desenhos
  const desenhos = new Map();       // nome → spec
  const montados = new WeakMap();   // el → {spec, made, w}
  const ouvintes = [];
  let pronto = false, agendado = false, desenhando = false, mo = null;
  const oculto = (el) => !!el.closest('[hidden]') || !!(el.closest('template'));
  const dentroDeOutro = (el) => { const p = el.parentElement && el.parentElement.closest('[data-draw]'); return !!p; };
  const roda = (el, nome) => {
    const spec = desenhos.get(nome); if (!spec) return;
    try {
      if (typeof spec === 'function') { spec(el); return; }
      let m = montados.get(el);
      if (!m || m.spec !== spec) {
        el.replaceChildren();
        m = {spec, made: spec.mount ? spec.mount(el) : undefined};
        montados.set(el, m);
      }
      if (spec.update) spec.update(el, m.made);
    } catch (e) {
      console.error('Desenho "' + nome + '":', e);
      const m = montados.get(el);
      if (m && m.spec.unmount) { try { m.spec.unmount(el, m.made); } catch (e2) { /* */ } }
      montados.delete(el);
    }
  };
  const tamanhos = new WeakMap();
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver((ents) => {
    let mudou = false;
    ents.forEach((en) => { const w = Math.round(en.contentRect.width); if (tamanhos.get(en.target) !== w) { if (tamanhos.has(en.target)) mudou = true; tamanhos.set(en.target, w); } });
    if (mudou) agendar();
  }) : null;
  const observados = new WeakSet();
  const tudo = () => {
    agendado = false; if (!pronto || desenhando) return;
    desenhando = true;
    try {
      ouvintes.slice().forEach((fn) => { try { fn(); } catch (e) { console.error('onData:', e); } });
      document.querySelectorAll('[data-draw]').forEach((el) => {
        if (oculto(el) || dentroDeOutro(el)) return;
        if (ro && !observados.has(el)) { observados.add(el); ro.observe(el); }
        roda(el, el.getAttribute('data-draw'));
      });
    } finally {
      desenhando = false;
      // o que os próprios desenhos mudaram (dicas que se escondem, por exemplo) não pede outra rodada
      if (mo) mo.takeRecords();
    }
  };
  function agendar() { if (!agendado) { agendado = true; requestAnimationFrame(tudo); } }

  const dash = {
    data(id) {
      if (calcs.has(id)) return lerCalc(id);
      if (!cache.has(id)) carregar(id);
      return cache.get(id);
    },
    onData(fn) { ouvintes.push(fn); if (pronto) { try { fn(); } catch (e) { console.error(e); } } },
    calc(id, cfg) {
      const src = String(cfg.fn);
      calcs.set(id, {inputs: cfg.inputs || [], fn: cfg.fn, usaParams: /dash\.params\s*\(/.test(src), title: cfg.title, description: cfg.description});
    },
    loader(id, cfg) { loaders.set(id, cfg); },
    draw(nome, spec) {
      if (spec === undefined) {
        document.querySelectorAll('[data-draw="' + CSS.escape(nome) + '"]').forEach((el) => { if (!oculto(el)) roda(el, nome); });
        return;
      }
      desenhos.set(nome, spec); agendar();
    },
    params() { return Object.assign({}, params); },
    setParams(obj) {
      let mudou = false;
      Object.keys(obj || {}).forEach((k) => {
        const v = obj[k];
        if (v === null || v === undefined) { if (k in params) { delete params[k]; mudou = true; } }
        else if (params[k] !== v) { params[k] = v; mudou = true; }
      });
      if (mudou) { gravarURL(); agendar(); }
    },
    resetParams() { params = Object.assign({}, padroes); gravarURL(); agendar(); },
    setLink(nome) {
      const h = nome ? '#' + nome : '';
      if (location.hash !== h) history.replaceState(null, '', location.pathname + location.search + h);
    },
    refresh() {},
    colors: window.PAINEL_CORES || ['#005594', '#D9730A', '#2E8B57', '#8E44AD', '#C0392B', '#16A085', '#7F8C8D', '#B7950B', '#2C3E50', '#E67E22'],
  };
  window.dash = dash;
  // as capacidades do Claude (banco, downloads, usuário) não existem fora dele
  window.claude = window.claude || {use: () => Promise.resolve(null)};

  // um atributo hidden que sai, ou um <details> que abre, revela desenhos que ainda não rodaram
  mo = new MutationObserver((ms) => {
    if (ms.some((m) => (m.attributeName === 'hidden' || m.attributeName === 'open') && !(m.target.closest && m.target.closest('[data-draw]')))) agendar();
  });
  const iniciar = () => {
    mo.observe(document.body, {subtree: true, attributes: true, attributeFilter: ['hidden', 'open']});
    window.addEventListener('resize', agendar);
    window.addEventListener('popstate', () => { params = Object.assign({}, padroes, lerURL()); agendar(); });
    pronto = true; tudo();
  };
  // os scripts do painel rodam antes; os desenhos começam quando a página termina de carregar
  if (document.readyState === 'complete') setTimeout(iniciar, 0);
  else window.addEventListener('load', iniciar);
})();
