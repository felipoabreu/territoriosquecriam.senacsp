// ===== Versão Charlie: alterna o visual, liga os atalhos e desenha a faixa de números =====
// Fora dos desenhos este arquivo só escuta e liga classe/hidden; a faixa de números é um desenho (ch-ticker).
(function () {
  const modo = () => (String(dash.params().vis ?? '') === 'classico' ? 'classico' : 'charlie');
  const aplicar = () => {
    const m = modo();
    document.querySelectorAll('#painel').forEach((p) => p.classList.toggle('charlie', m === 'charlie'));
    document.querySelectorAll('[data-vis]').forEach((e) => { e.hidden = e.getAttribute('data-vis') !== m; });
  };
  dash.onData(aplicar);
  document.querySelectorAll('[data-ch-vis]').forEach((b) => b.addEventListener('click', () => {
    dash.setParams({vis: b.getAttribute('data-ch-vis') === 'classico' ? 'classico' : null});
  }));

  const irPara = (id) => {
    document.querySelectorAll('.tab[data-tab="' + id + '"]').forEach((t) => t.click());
    const sec = document.getElementById(id);
    if (sec) requestAnimationFrame(() => sec.scrollIntoView({behavior: 'smooth', block: 'start'}));
  };
  document.querySelectorAll('[data-ch-aba]').forEach((b) => b.addEventListener('click', () => irPara(b.getAttribute('data-ch-aba'))));
  document.querySelectorAll('[data-ch-filtros]').forEach((b) => b.addEventListener('click', () => {
    const f = document.getElementById('filtros'); if (!f) return;
    f.scrollIntoView({behavior: 'smooth', block: 'start'});
    const i = f.querySelector('input[type="search"], input[type="text"], input:not([type])');
    if (i) setTimeout(() => i.focus({preventScroll: true}), 450);
  }));

  // subtítulo do título com a mesma largura de "Territórios que Criam" (do T ao m), numa linha só
  const ajustaSub = () => {
    document.querySelectorAll('.pg-title .ch-sub').forEach((sub) => {
      const box = sub.parentElement;
      const dest = box && box.querySelector('.ch-dest');
      if (!dest || box.hidden || !box.firstChild) return;
      const r = document.createRange(); r.setStartBefore(box.firstChild); r.setEndAfter(dest);
      const alvo = r.getBoundingClientRect().width;
      const r2 = document.createRange(); r2.selectNodeContents(sub);
      const nat = r2.getBoundingClientRect().width;
      if (!alvo || !nat || Math.abs(alvo - nat) < 0.5) return;
      const fs = parseFloat(getComputedStyle(sub).fontSize);
      sub.style.fontSize = Math.max(8, fs * alvo / nat).toFixed(2) + 'px';
    });
  };
  dash.onData(ajustaSub);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustaSub);
  if ('ResizeObserver' in window) {
    const obsTitulo = new ResizeObserver(() => ajustaSub());
    document.querySelectorAll('.pg-title').forEach((h) => obsTitulo.observe(h));
  }

  // altura da barra fixa, para o índice das abas e a rolagem pararem logo abaixo dela
  if ('ResizeObserver' in window) {
    const obsBarra = new ResizeObserver((ents) => {
      ents.forEach((en) => document.querySelectorAll('#painel').forEach((p) => p.style.setProperty('--ch-chrome-h', Math.ceil(en.target.getBoundingClientRect().height) + 'px')));
    });
    document.querySelectorAll('.ch-chrome').forEach((c) => obsBarra.observe(c));
  }

  // setas da faixa de abas: avançam e voltam quando as abas não cabem numa linha
  document.querySelectorAll('.ch-chrome').forEach((chrome) => {
    const faixa = chrome.querySelector('.tabs');
    if (!faixa) return;
    const marca = () => {
      const max = faixa.scrollWidth - faixa.clientWidth;
      chrome.classList.toggle('pode-esq', faixa.scrollLeft > 4);
      chrome.classList.toggle('pode-dir', max > 4 && faixa.scrollLeft < max - 4);
    };
    chrome.querySelectorAll('[data-ch-seta]').forEach((b) => b.addEventListener('click', () => {
      faixa.scrollBy({left: Number(b.getAttribute('data-ch-seta')) * Math.max(160, faixa.clientWidth * 0.6), behavior: 'smooth'});
    }));
    faixa.addEventListener('scroll', marca, {passive: true});
    faixa.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => t.scrollIntoView({block: 'nearest', inline: 'nearest', behavior: 'smooth'})));
    if ('ResizeObserver' in window) { const obsFaixa = new ResizeObserver(marca); obsFaixa.observe(faixa); }
    marca();
  });

  // voltar ao topo: aparece quando a abertura sai da tela
  const topo = document.getElementById('topo');
  document.querySelectorAll('.ch-topo').forEach((b) => {
    b.addEventListener('click', () => { if (topo) topo.scrollIntoView({behavior: 'smooth', block: 'start'}); });
    if (topo && 'IntersectionObserver' in window) {
      const obsTopo = new IntersectionObserver(([e]) => { b.classList.toggle('on', !e.isIntersecting); }, {root: null});
      obsTopo.observe(topo);
    }
  });

  // faixa de números do território selecionado (duas cópias para o laço contínuo)
  const n0 = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 0});
  const n1 = new Intl.NumberFormat('pt-BR', {minimumFractionDigits: 1, maximumFractionDigits: 1});
  const n2 = new Intl.NumberFormat('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const ok = (v) => v !== null && v !== undefined && v !== '' && !Number.isNaN(+v);
  const curto = (v) => { v = +v; if (Math.abs(v) >= 1e9) return n1.format(v / 1e9) + ' bi'; if (Math.abs(v) >= 1e6) return n1.format(v / 1e6) + ' mi'; return n0.format(v); };
  dash.draw('ch-ticker', (faixa) => {
    const d = dash.data('territorios');
    if (d.status !== 'ok') { faixa.replaceChildren(); return; }
    const t = String(dash.params().t ?? '35');
    const r = d.data.find((x) => String(x.cod) === t) || d.data.find((x) => String(x.cod) === '35');
    if (!r) { faixa.replaceChildren(); return; }
    const itens = [[r.nome, '', 'lj']];
    if (ok(r.pop_censo)) itens.push([n0.format(r.pop_censo), 'habitantes (Censo 2022)']);
    if (ok(r.cri_emp)) itens.push([n0.format(r.cri_emp), 'empregos formais criativos (2024)']);
    if (ok(r.cri_part_emp)) itens.push([n2.format(r.cri_part_emp) + '%', 'do emprego formal é criativo', 'lj']);
    if (ok(r.cri_ul)) itens.push([n0.format(r.cri_ul), 'estabelecimentos criativos (2024)']);
    if (ok(r.pib_criativo_part_pct)) itens.push([n1.format(r.pib_criativo_part_pct) + '%', 'do PIB é criativo (estimado, 2023)']);
    if (ok(r.idpec)) itens.push([n1.format(r.idpec), 'IDPEC-SP' + (r.idpec_faixa ? ' · ' + r.idpec_faixa : ''), 'lj']);
    if (ok(r.gc_mun_pc_2025)) itens.push(['R$ ' + n2.format(r.gc_mun_pc_2025), 'gasto municipal com cultura por habitante (2025)']);
    if (ok(r.rou_captado)) itens.push(['R$ ' + curto(r.rou_captado), 'captados pela Lei Rouanet (2019–2025)']);
    if (ok(r.ideb_ai)) itens.push([n1.format(r.ideb_ai), 'IDEB anos iniciais (2025)']);
    const um = (copia) => itens.map(([v, l, c]) => {
      const s = document.createElement('span'); s.className = 'ch-ticker-item' + (c ? ' ' + c : '');
      if (copia) s.setAttribute('aria-hidden', 'true');
      const b = document.createElement('b'); b.textContent = v; s.appendChild(b);
      if (l) s.appendChild(document.createTextNode(l));
      return s;
    });
    faixa.replaceChildren(...um(false), ...um(true));
  });
})();
