(() => {
  // ===== Dados do SNIIC (Cultura em Números 2026) e bases de origem =====
  // Economia da Cultura: esforço orçamentário (% da RCL) e origem dos recursos; equipamentos e redes; escolas; SNC em perspectiva nacional.
  // Ecossistema Criativo: formação superior em artes, design e arquitetura; contexto de informalidade.
  if (document.getElementById('sn-css')) return;
  document.head.insertAdjacentHTML('beforeend', `<style id="sn-css">
  .sn-bars{display:flex;flex-direction:column;gap:.45rem;margin:.4rem 0 .2rem}
  .sn-row{display:grid;grid-template-columns:minmax(9rem,15rem) 1fr auto;gap:.6rem;align-items:center;font-size:var(--cds-font-size-caption,.85rem)}
  .sn-row .sn-l{color:var(--color-fg)}
  .sn-row .sn-t{background:var(--color-panel,#eef2f6);height:.9rem;border-radius:3px;overflow:hidden;display:flex}
  .sn-row .sn-f{height:100%}
  .sn-row .sn-v{font-variant-numeric:tabular-nums;font-weight:600;min-width:3.4rem;text-align:right}
  .sn-row .sn-x{grid-column:2/4;color:var(--color-muted,#5b6670);font-size:.78rem;margin-top:-.3rem}
  .sn-leg{display:flex;flex-wrap:wrap;gap:.3rem .9rem;font-size:.78rem;color:var(--color-muted,#5b6670);margin:.2rem 0 .5rem}
  .sn-leg i{display:inline-block;width:.7rem;height:.7rem;border-radius:2px;margin-right:.3rem;vertical-align:-1px}
  .sn-note{font-size:.78rem;color:var(--color-muted,#5b6670);margin:.4rem 0 0}
  .card.sn-card{margin-top:var(--cds-gap-md,.9rem)}
  .sn-card .kpis{margin:.5rem 0}
  @media (max-width:640px){.sn-row{grid-template-columns:1fr auto}.sn-row .sn-t{grid-column:1/3;grid-row:2}.sn-row .sn-x{grid-column:1/3}}
  @media print{.sn-row .sn-t{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  </style>`);

  const FONTE_SNIIC = 'SNIIC, Cultura em Números 2026';
  const help = (id, txt) => `<button class="help" type="button" aria-expanded="false" aria-controls="${id}" aria-label="Ajuda">?</button></div><p class="helptext" id="${id}" hidden>${txt}</p>`;

  // ---------- Economia da Cultura: SNC em perspectiva nacional (antes de Financiamento)
  const hG = document.getElementById('gastos');
  if (hG) hG.insertAdjacentHTML('beforebegin', `<p class="sintese sn-snc" data-draw="sn-snc" data-source="territorios sniic">—</p>`);

  // ---------- Economia da Cultura: esforço orçamentário (antes de Participação e execução)
  const hE = document.getElementById('cult-exec');
  if (hE) hE.insertAdjacentHTML('beforebegin', `
    <div class="card sn-card" id="card-sn-rcl">
      <div class="card-h"><h2 class="card-t">Quanto da receita vai para a cultura e de onde vem o recurso (2025)</h2>${help('h-sn-rcl', 'Participação na receita: despesa municipal com cultura (função 13, Siconfi/DCA 2025, a mesma dos cartões acima) dividida pela Receita Corrente Líquida (RCL) dos últimos 12 meses, informada no RREO do 6º bimestre de 2025 ou, quando o município não o enviou, no RGF do 2º semestre. Faixas usadas pelo SNIIC: até 0,5%, de 0,5% a 1%, de 1% a 2% e mais de 2% da RCL. Origem dos recursos: despesa empenhada na função 13, por fonte de recursos, na Matriz de Saldos Contábeis (MSC) de dezembro de 2025. Recursos próprios: fontes 500 a 502 (não vinculados); PNAB: fonte 719; Lei Paulo Gustavo: fontes 715 e 716; demais transferências e vinculações: as outras fontes. A MSC e a DCA são declarações distintas do mesmo ente, e os totais podem diferir um pouco; por isso a MSC é usada só para a composição. Referência nacional: ' + FONTE_SNIIC + ', Eixo 1.')}
      <div class="kpis" data-draw="sn-rcl-kpis" data-source="territorios sniic"></div>
      <div class="sn-leg" data-draw="sn-rcl-leg" data-source="sniic"></div>
      <div class="sn-bars" data-draw="sn-rcl-bar" data-source="territorios sniic"></div>
      <p class="sintese" data-draw="sn-rcl-txt" data-source="territorios sniic">—</p>
    </div>`);

  // ---------- Economia da Cultura: equipamentos, redes e escolas (antes de Cultura e ecossistema criativo)
  const hC = document.getElementById('cult-eco');
  if (hC) hC.insertAdjacentHTML('beforebegin', `
    <div class="card sn-card" id="card-sn-eq">
      <div class="card-h"><h2 class="card-t">Equipamentos e redes culturais nos cadastros nacionais</h2>${help('h-sn-eq', 'Museus: Cadastro Nacional de Museus (Ibram), museus com situação “aberto”, exceto museus virtuais. O SNIIC conta todos os 702 museus paulistas do cadastro, inclusive fechados e virtuais; aqui ficam os 617 abertos e presenciais. Bibliotecas: Cadastro de Bibliotecas do Sistema Nacional de Bibliotecas Públicas 2025–2026 (públicas municipais e estaduais; as comunitárias aparecem na dica). Pontos de Cultura: cadastro da Rede Cultura Viva (dados abertos do MinC, outubro de 2025). Bens tombados: lista do Iphan, maio de 2026, só tombamento federal (tombamentos estaduais e municipais não entram). Cadastros dependem do registro feito por cada instituição: a ausência no cadastro não prova a ausência do equipamento. Referência nacional: ' + FONTE_SNIIC + ', Eixos 3 e 5.')}
      <div class="kpis" data-draw="sn-eq-kpis" data-source="territorios sniic"></div>
      <p class="sintese" data-draw="sn-eq-txt" data-source="territorios sniic">—</p>
    </div>
    <div class="card sn-card" id="card-sn-esc">
      <div class="card-h"><h2 class="card-t">Escolas públicas: materiais e profissionais para a cultura (%, 2025)</h2>${help('h-sn-esc', 'Escolas públicas em atividade (federais, estaduais e municipais) que declararam ter cada recurso no Censo Escolar 2025 (INEP, microdados, tabela de escolas). Docentes de Artes: soma, escola a escola, dos docentes que lecionam o componente Artes (tabela de docentes); um mesmo professor que atua em duas escolas conta duas vezes, por isso o número é de vínculos, e a proporção compara vínculos com vínculos. A formação específica desses docentes não é publicada por município nos microdados abertos. Referência nacional: ' + FONTE_SNIIC + ', Eixo 4.')}
      <p class="card-n" data-draw="sn-esc-n" data-source="territorios sniic">—</p>
      <div class="sn-bars" data-draw="sn-esc-bar" data-source="territorios sniic"></div>
      <p class="sintese" data-draw="sn-esc-txt" data-source="territorios sniic">—</p>
    </div>`);

  // ---------- Ecossistema Criativo: contexto de informalidade (após a nota de método da intensidade)
  const hI = document.getElementById('intensidade');
  const hint = hI && hI.nextElementSibling && hI.nextElementSibling.classList.contains('hint') ? hI.nextElementSibling : null;
  if (hint) hint.insertAdjacentHTML('afterend', `<p class="sintese sn-inf">Os números deste bloco vêm do trabalho e das empresas formais. Na economia criativa, <b>40%</b> das pessoas ocupadas no Estado de São Paulo e <b>43%</b> na capital estão na informalidade, abaixo da média nacional da economia criativa (<b>44,6%</b>) e perto da média de toda a economia brasileira (<b>40,6%</b>). Parte relevante de quem cria fica, portanto, fora dos registros formais. Fonte: IBGE, PNAD Contínua e Sistema de Informações e Indicadores Culturais, 2024, citados no ${FONTE_SNIIC}, Eixo 6.</p>`);

  // ---------- Ecossistema Criativo: formação superior (antes de Comércio internacional)
  const hX = document.getElementById('comex');
  if (hX) hX.insertAdjacentHTML('beforebegin', `
    <h2 class="sec-h" id="eco-sup">Formação superior em artes, design e arquitetura</h2>
    <p class="hint">Cursos de graduação presenciais das áreas de produção audiovisual e de mídia; moda, design e desenho industrial; belas artes e artesanato; música e artes cênicas; arquitetura e urbanismo; ciência da informação e museologia; e licenciaturas em artes, música, dança, teatro e cinema (classificação CINE Brasil). Fonte: INEP, Censo da Educação Superior 2025. A oferta a distância não entra: nos microdados por curso, ela aparece no município-sede da instituição, não nos polos onde os estudantes estão.</p>
    <div class="kpis" data-draw="sn-sup-kpis" data-source="territorios sniic"></div>
    <div class="grid wide">
      <div class="card">
        <div class="card-h"><h2 class="card-t">Cursos em atividade por área</h2></div>
        <p class="card-n" data-draw="sn-sup-n" data-source="territorios sniic">—</p>
        <div class="sn-bars" data-draw="sn-sup-bar" data-source="territorios sniic"></div>
      </div>
      <div class="card">
        <div class="card-h"><h2 class="card-t">Leitura para o território</h2></div>
        <p class="sintese" data-draw="sn-sup-txt" data-source="territorios sniic">—</p>
        <p class="sn-note">Referência nacional: no Brasil, as vagas em Arte e Cultura cresceram 171,5% entre 2015 e 2024, sobretudo a distância (${FONTE_SNIIC}, Eixo 4, com recorte de áreas próprio do SNIIC; os números não são diretamente comparáveis aos deste painel).</p>
      </div>
    </div>`);
  const nav = document.querySelector('#criativa .subnav');
  if (nav && !nav.querySelector('[data-ir="eco-sup"]')) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.ir = 'eco-sup'; b.textContent = 'Formação superior';
    const cx = nav.querySelector('[data-ir="comex"]'); nav.insertBefore(b, cx || null);
    b.addEventListener('click', () => { const t = document.getElementById('eco-sup'); if (t) t.scrollIntoView({behavior: 'smooth', block: 'start'}); });
  }
  document.querySelectorAll('#card-sn-rcl .help, #card-sn-eq .help, #card-sn-esc .help').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!open));
    document.querySelectorAll('#' + b.getAttribute('aria-controls')).forEach((p) => { p.hidden = open; });
  }));

  // ---------- utilitários
  const nf = (a, b) => new Intl.NumberFormat('pt-BR', {minimumFractionDigits: a, maximumFractionDigits: b});
  const N0 = nf(0, 0), N1 = nf(1, 1), N2 = nf(2, 2);
  const pc = (a, b) => (b > 0 ? a / b * 100 : null);
  const P = (v, d) => (v === null || v === undefined || isNaN(v) ? '—' : (d === 2 ? N2 : N1).format(v) + '%');
  const T = () => String(dash.params().t ?? '35');
  const rows = (id) => { const d = dash.data(id); if (!d || d.status !== 'ok') return null; const x = d.data; return Array.isArray(x) ? x : (x && (x.rows || x.data)) || null; };
  const idx = {};
  const by = (id, cod) => { const r = rows(id); if (!r) return null; if (!idx[id] || idx[id].src !== r) { idx[id] = {src: r, m: new Map(r.map((x) => [String(x.cod), x]))}; } return idx[id].m.get(String(cod)) || null; };
  const terr = (cod) => by('territorios', cod), sn = (cod) => by('sniic', cod);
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
  const B = (t) => { const b = document.createElement('b'); b.textContent = t; return b; };
  const put = (el, parts) => el.replaceChildren(...parts.filter((p) => p !== null && p !== '').map((p) => (typeof p === 'string' ? document.createTextNode(p) : p)));
  const tile = (lab, v, s) => { const t = document.createElement('div'); t.className = 'tile'; t.innerHTML = '<div class="lab"></div><div class="v"></div><div class="s"></div>'; t.children[0].textContent = lab; t.children[1].textContent = v; t.children[2].textContent = s; return t; };
  const qtd = (n) => (n >= 1e6 ? N1.format(n / 1e6) + (n < 2e6 ? ' milhão' : ' milhões') : n >= 1e5 ? N0.format(Math.round(n / 1e3)) + ' mil' : N0.format(n));
  const brl = (v) => (v >= 1e9 ? 'R$ ' + N1.format(v / 1e9) + ' bi' : v >= 1e6 ? 'R$ ' + N1.format(v / 1e6) + ' mi' : v >= 1e3 ? 'R$ ' + N0.format(v / 1e3) + ' mil' : 'R$ ' + N0.format(v));
  const plural = (n, s, p) => N0.format(n) + ' ' + (n === 1 ? s : p);
  const cols = () => (window.dash && dash.colors) || ['#005594', '#D9730A', '#2E8B57', '#8E44AD', '#C0392B', '#16A085', '#7F8C8D'];
  const isMun = (r) => r && r.nivel === 'Município';
  const ref = () => sn(35);
  const p100 = (n, pop) => (pop > 0 ? n / pop * 1e5 : null);
  const bars = (el, items, fmt) => {
    const max = Math.max(...items.map((i) => i.max || i.value || 0), 1);
    el.replaceChildren(...items.map((i) => {
      const row = document.createElement('div'); row.className = 'sn-row';
      const l = document.createElement('div'); l.className = 'sn-l'; l.textContent = i.label;
      const t = document.createElement('div'); t.className = 'sn-t';
      const f = document.createElement('div'); f.className = 'sn-f'; f.style.width = Math.max(0, Math.min(100, (i.value || 0) / (i.max || max) * 100)) + '%'; f.style.background = i.color || cols()[0]; t.appendChild(f);
      const v = document.createElement('div'); v.className = 'sn-v'; v.textContent = fmt(i.value);
      row.append(l, t, v);
      if (i.extra) { const x = document.createElement('div'); x.className = 'sn-x'; x.textContent = i.extra; row.appendChild(x); }
      return row;
    }));
  };

  // ---------- SNC em perspectiva nacional
  dash.draw('sn-snc', (el) => {
    const r = terr(T()), s = r && sn(r.cod), e = ref(); if (!r || !s || !e) { el.textContent = ''; return; }
    const parts = [B('Em perspectiva nacional. ')];
    if (isMun(r)) {
      if (!s.snc_ad) parts.push(nomeT(r) + ' ainda não tem adesão publicada ao Sistema Nacional de Cultura, situação de ' + P(pc(645 - e.snc_ad, 645)) + ' dos municípios paulistas e de cerca de 3 em cada 10 municípios brasileiros. ');
      else parts.push(nomeT(r) + (s.snc_cpf3 ? ' está entre os municípios com conselho, plano e fundo de cultura comprovados ao mesmo tempo, grupo que reúne ' + P(pc(e.snc_cpf3, e.snc_ad)) + ' dos aderentes paulistas e 23% dos aderentes no Brasil. ' : ' aderiu ao sistema, mas ainda não comprovou conselho, plano e fundo ao mesmo tempo, condição alcançada por ' + P(pc(e.snc_cpf3, e.snc_ad)) + ' dos aderentes paulistas e por 23% dos aderentes no Brasil. '));
      if (s.snc_cons) parts.push('O conselho de cultura ' + (s.snc_parit ? 'é paritário' : 'não aparece como paritário') + (s.snc_ata25 ? ' e tem ata de reunião registrada em 2025 ou 2026.' : ' e não tem ata de reunião registrada em 2025 ou 2026 na plataforma.'));
    } else {
      parts.push('No Brasil, 23% dos municípios que aderiram ao Sistema Nacional de Cultura têm conselho, plano e fundo implementados ao mesmo tempo; ' + noT(r) + ', são ', B(N0.format(s.snc_cpf3) + ' de ' + N0.format(s.snc_ad)), ' aderentes (' + P(pc(s.snc_cpf3, s.snc_ad)) + '). ');
      if (s.snc_cons) parts.push('Entre os ' + plural(s.snc_cons, 'conselho criado', 'conselhos criados') + ' em lei, ' + P(pc(s.snc_parit, s.snc_cons)) + ' são paritários (Brasil: 79,5%) e ' + P(pc(s.snc_ata25, s.snc_cons)) + ' registraram ata de reunião em 2025 ou 2026 (Brasil: 12,1%).');
    }
    parts.push(' Referência nacional: ' + FONTE_SNIIC + ', com a plataforma do SNC até agosto de 2026; os números do território usam o cadastro aberto até fevereiro de 2026.');
    put(el, parts);
  });

  // ---------- Esforço orçamentário
  const FX = ['até 0,5% da RCL', 'de 0,5% a 1%', 'de 1% a 2%', 'mais de 2% da RCL'];
  const fxOf = (p) => (p === null || p === undefined ? null : p <= 0.5 ? 0 : p <= 1 ? 1 : p <= 2 ? 2 : 3);
  const comp = (s) => { const t = s.msc_tot || 0; if (t <= 0) return null; const o = Math.max(0, t - s.msc_prop - s.msc_pnab - s.msc_lpg); return {t, prop: pc(s.msc_prop, t), pnab: pc(s.msc_pnab, t), lpg: pc(s.msc_lpg, t), out: pc(o, t)}; };
  const CMP = () => [['prop', 'Recursos próprios', cols()[0]], ['pnab', 'PNAB', cols()[1]], ['lpg', 'Lei Paulo Gustavo', cols()[2]], ['out', 'Demais transferências e vinculações', cols()[6] || '#7F8C8D']];
  dash.draw('sn-rcl-leg', (el) => { el.replaceChildren(...CMP().map(([, l, c]) => { const s = document.createElement('span'); s.innerHTML = '<i></i>'; s.firstChild.style.background = c; s.appendChild(document.createTextNode(l)); return s; })); });
  dash.draw('sn-rcl-kpis', (el) => {
    const r = terr(T()), s = r && sn(r.cod), e = ref(); if (!r || !s || !e) { el.replaceChildren(); return; }
    const c = comp(s), ce = comp(e), est = r.nivel === 'Estado';
    const t1 = isMun(r) ? tile('Cultura na receita corrente líquida (2025)', P(s.pct_rcl, 2), (s.pct_rcl === null ? 'sem dados' : 'Faixa: ' + FX[fxOf(s.pct_rcl)]) + ' · Estado: ' + P(e.pct_rcl, 2))
      : tile('Cultura na receita corrente líquida (2025)', P(s.pct_rcl, 2), N0.format(s.fx[3]) + ' de ' + N0.format(s.fx_n) + ' municípios acima de 2%' + (est ? '' : ' · Estado: ' + P(e.pct_rcl, 2)));
    const t2 = tile('Recursos próprios no gasto com cultura', c ? P(c.prop) : '—', est ? 'despesa empenhada, MSC' : 'Estado: ' + (ce ? P(ce.prop) : '—'));
    const t3 = tile('PNAB e Lei Paulo Gustavo', c ? P(c.pnab + c.lpg) : '—', c ? brl(s.msc_pnab + s.msc_lpg) + ' empenhados' + (est ? '' : ' · Estado: ' + P(ce.pnab + ce.lpg)) : 'sem registro de despesa na MSC');
    el.replaceChildren(t1, t2, t3);
  });
  dash.draw('sn-rcl-bar', (el) => {
    const r = terr(T()), s = r && sn(r.cod), e = ref(); if (!r || !s || !e) { el.replaceChildren(); return; }
    const mk = (lab, x) => {
      const c = comp(x); const row = document.createElement('div'); row.className = 'sn-row';
      const l = document.createElement('div'); l.className = 'sn-l'; l.textContent = lab;
      const t = document.createElement('div'); t.className = 'sn-t';
      const v = document.createElement('div'); v.className = 'sn-v'; v.textContent = c ? brl(c.t) : '—';
      if (c) CMP().forEach(([k, n, col]) => { if (c[k] > 0) { const f = document.createElement('div'); f.className = 'sn-f'; f.style.width = c[k] + '%'; f.style.background = col; f.title = n + ': ' + P(c[k]); t.appendChild(f); } });
      const x2 = document.createElement('div'); x2.className = 'sn-x'; x2.textContent = c ? CMP().filter(([k]) => c[k] >= 0.05).map(([k, n]) => n + ' ' + P(c[k])).join(' · ') : 'Sem despesa em cultura registrada por fonte na MSC de dezembro de 2025.';
      row.append(l, t, v, x2); return row;
    };
    el.replaceChildren(...(r.nivel === 'Estado' ? [mk('Prefeituras do Estado', e)] : [mk(up1(nomeT(r)), s), mk('Prefeituras do Estado', e)]));
  });
  dash.draw('sn-rcl-txt', (el) => {
    const r = terr(T()), s = r && sn(r.cod), e = ref(); if (!r || !s || !e) { el.textContent = '—'; return; }
    const c = comp(s), parts = [], pe = pc(e.fx[3], e.fx_n);
    if (isMun(r)) {
      if (s.pct_rcl === null) parts.push('O balanço de 2025 de ' + nomeT(r) + ' não traz a despesa com cultura, por isso a participação na receita não pôde ser calculada. ');
      else parts.push('Em 2025, a prefeitura de ' + nomeT(r) + ' destinou à cultura o equivalente a ', B(P(s.pct_rcl, 2)), ' da receita corrente líquida, na faixa “' + FX[fxOf(s.pct_rcl)] + '”. ');
      parts.push('No Estado, ' + N0.format(e.fx[3]) + ' dos ' + N0.format(e.fx_n) + ' municípios com dados passaram de 2% (' + P(pe) + '); no Brasil, foram 39,5%. ');
    } else {
      const p = pc(s.fx[3], s.fx_n);
      parts.push(up1(noT(r)) + ', ', B(N0.format(s.fx[3]) + ' de ' + N0.format(s.fx_n)), ' municípios destinaram mais de 2% da receita corrente líquida à cultura em 2025 (' + P(p) + ')' + (r.nivel === 'Estado' ? ', abaixo da proporção nacional, de 39,5%. ' : ', ' + (Math.abs(p - pe) < 2 ? 'proporção próxima à do Estado (' : p > pe ? 'acima do Estado (' : 'abaixo do Estado (') + P(pe) + '); no Brasil, foram 39,5%. '));
      if (s.fx[0]) parts.push(up1(plural(s.fx[0], 'município ficou', 'municípios ficaram')) + ' em até 0,5%. ');
    }
    if (c) {
      if (c.prop >= 85) parts.push('Quase todo o gasto saiu de recursos próprios (' + P(c.prop) + '), sinal de que a cultura depende sobretudo do orçamento local. ');
      else parts.push('Os recursos próprios responderam por ' + P(c.prop) + ' do gasto empenhado; o restante veio de transferências e vinculações. ');
      if (c.pnab + c.lpg >= 1) parts.push('PNAB e Lei Paulo Gustavo somaram ' + P(c.pnab + c.lpg) + ' (' + brl(s.msc_pnab + s.msc_lpg) + '), parte que depende de repasse federal e de capacidade de execução.');
      else if (isMun(r)) parts.push('Nenhuma despesa aparece nas fontes próprias da PNAB e da Lei Paulo Gustavo na MSC de 2025: os recursos podem ter sido registrados em outra fonte, reprogramados ou ainda não executados, ponto a confirmar com o órgão de cultura.');
    }
    put(el, parts);
  });

  // ---------- Equipamentos e redes
  const EQ = [['mus', 'Museus abertos', 'Cadastro Nacional de Museus'], ['bib', 'Bibliotecas públicas', 'SNBP'], ['pcult', 'Pontos de Cultura', 'Rede Cultura Viva'], ['tomb', 'Bens tombados pelo Iphan', 'tombamento federal']];
  dash.draw('sn-eq-kpis', (el) => {
    const r = terr(T()), s = r && sn(r.cod), e = ref(); if (!r || !s || !e) { el.replaceChildren(); return; }
    const est = r.nivel === 'Estado';
    el.replaceChildren(...EQ.map(([k, lab, src]) => {
      const v = s[k], x = p100(v, s.pop), xe = p100(e[k], e.pop);
      const sub = (k === 'tomb' ? src : N1.format(x || 0) + ' por 100 mil hab.' + (est ? '' : ' · Estado: ' + N1.format(xe))) + (k === 'bib' && s.bib_com ? ' · +' + N0.format(s.bib_com) + ' comunitária' + (s.bib_com > 1 ? 's' : '') : '');
      return tile(lab, N0.format(v), sub);
    }));
  });
  dash.draw('sn-eq-txt', (el) => {
    const r = terr(T()), s = r && sn(r.cod), e = ref(); if (!r || !s || !e) { el.textContent = '—'; return; }
    const parts = [], lst = (x) => { const a = []; if (x.mus) a.push(plural(x.mus, 'museu aberto', 'museus abertos')); if (x.bib) a.push(plural(x.bib, 'biblioteca pública', 'bibliotecas públicas')); if (x.pcult) a.push(plural(x.pcult, 'Ponto de Cultura', 'Pontos de Cultura')); return a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0] || ''; };
    if (isMun(r)) {
      if (!s.mus && !s.bib && !s.pcult) parts.push('Nenhum museu, biblioteca pública ou Ponto de Cultura de ' + nomeT(r) + ' aparece nos cadastros nacionais. É a situação de ' + N0.format(e.sem_equip) + ' dos 645 municípios paulistas; no Brasil, cerca de 1.644 municípios não têm nenhum equipamento cultural público mapeado. ', B('Cadastro não é censo'), ': antes de concluir que o equipamento não existe, vale confirmar com a prefeitura e, se for o caso, apoiar o registro, que é porta de entrada para editais e redes nacionais.');
      else { parts.push('Nos cadastros nacionais, ' + nomeT(r) + ' tem ', B(lst(s))); if (s.tomb) parts.push(', além de ' + plural(s.tomb, 'bem tombado', 'bens tombados') + ' pelo Iphan'); parts.push('. '); const pm = p100(s.pcult, s.pop), pe = p100(e.pcult, e.pop); const baixo = s.pop >= 20000 ? [['mus', 'museus'], ['bib', 'bibliotecas públicas'], ['pcult', 'Pontos de Cultura']].filter(([k]) => p100(s[k], s.pop) < p100(e[k], e.pop) * 0.6).map((x) => x[1]) : []; if (baixo.length) parts.push('Em relação à população, a oferta de ' + (baixo.length > 1 ? baixo.slice(0, -1).join(', ') + ' e ' + baixo[baixo.length - 1] : baixo[0]) + ' fica bem abaixo da média paulista. '); if (s.pcult >= 3 && pm > pe * 1.3) parts.push('A densidade de Pontos de Cultura supera a média paulista, sinal de uma rede comunitária ativa com quem o Senac pode dialogar. '); else if (!s.pcult) parts.push('Não há Ponto de Cultura cadastrado: a Política Nacional Cultura Viva é uma porta para reconhecer e fomentar grupos que já atuam no município. '); }
    } else {
      parts.push('Nos cadastros nacionais, ' + noT(r).replace(/^(em|na|no) /, (m) => (m === 'em ' ? 'em ' : m)) + ' há ', B(lst(s)), (s.tomb ? ', além de ' + plural(s.tomb, 'bem tombado', 'bens tombados') + ' pelo Iphan' : '') + '. ');
      if (s.sem_equip) parts.push(up1(plural(s.sem_equip, 'município', 'municípios')) + ' de ' + N0.format(s.n_mun) + ' não ' + (s.sem_equip === 1 ? 'tem' : 'têm') + ' nenhum dos três equipamentos nos cadastros (' + (r.nivel === 'Estado' ? '' : 'Estado: ' + N0.format(e.sem_equip) + ' de 645; ') + 'no Brasil, cerca de 1.644 municípios não têm equipamento cultural público mapeado). Cadastro não é censo: a ausência pode indicar falta de registro, e não de equipamento.');
      else parts.push('Todos os municípios do recorte têm ao menos um museu, biblioteca pública ou Ponto de Cultura cadastrado.');
    }
    put(el, parts);
  });

  // ---------- Escolas públicas
  const ESC = [['esc_mat_art', 'Materiais para atividades artísticas'], ['esc_mat_mus', 'Instrumentos e materiais musicais'], ['esc_mat_etn', 'Materiais para a educação das relações étnico-raciais'], ['esc_mat_ind', 'Materiais de culturas indígenas'], ['esc_mat_qui', 'Materiais de cultura quilombola'], ['esc_bibl', 'Bibliotecário(a) na equipe']];
  dash.draw('sn-esc-n', (el) => { const r = terr(T()), s = r && sn(r.cod); el.textContent = r && s ? 'Percentual das ' + N0.format(s.esc) + ' escolas públicas em atividade ' + (r.nivel === 'Estado' ? 'do Estado' : noT(r).replace(/^(em|na|no) /, (m) => (m === 'em ' ? 'de ' : m === 'na ' ? 'da ' : 'do '))) + ' que declararam cada recurso; na linha de baixo, o Estado.' : '—'; });
  dash.draw('sn-esc-bar', (el) => {
    const r = terr(T()), s = r && sn(r.cod), e = ref(); if (!r || !s || !e || !s.esc) { el.replaceChildren(); return; }
    bars(el, ESC.map(([k, l], i) => ({label: l, value: pc(s[k], s.esc), max: 100, color: i < 2 ? cols()[0] : i < 5 ? cols()[1] : cols()[2], extra: N0.format(s[k]) + ' de ' + N0.format(s.esc) + ' escolas' + (r.nivel === 'Estado' ? '' : ' · Estado: ' + P(pc(e[k], e.esc)))})), (v) => P(v));
  });
  dash.draw('sn-esc-txt', (el) => {
    const r = terr(T()), s = r && sn(r.cod), e = ref(); if (!r || !s || !e || !s.esc) { el.textContent = '—'; return; }
    const pa = pc(s.doc_art, s.doc_bas), pae = pc(e.doc_art, e.doc_bas), etn = pc(s.esc_mat_etn, s.esc), ind = pc(s.esc_mat_ind + s.esc_mat_qui, 2 * s.esc), parts = [];
    parts.push('Nas escolas públicas ' + (r.nivel === 'Estado' ? 'do Estado' : noT(r).replace(/^(em|na|no) /, (m) => (m === 'em ' ? 'de ' : m === 'na ' ? 'da ' : 'do '))) + ', ', B(N0.format(s.doc_art)), ' vínculos docentes são de professores que lecionam Artes, ' + P(pa) + ' do total' + (r.nivel === 'Estado' ? '. ' : ' (Estado: ' + P(pae) + '). '));
    parts.push((etn >= 50 ? 'Materiais para a educação das relações étnico-raciais estão em ' : 'Só ') + P(etn) + ' das escolas' + (etn >= 50 ? '' : ' têm materiais para a educação das relações étnico-raciais') + ', e os materiais de culturas indígenas e quilombola são raros' + (ind < 5 ? ' (menos de 5% das escolas)' : '') + '. No Brasil, menos de 3% das escolas têm esses materiais, segundo o ' + FONTE_SNIIC + '. ');
    parts.push('Formação continuada de professores em artes e em cultura afro-brasileira e indígena é uma frente em que o Senac pode somar com as redes de ensino.');
    put(el, parts);
  });

  // ---------- Formação superior
  const SG = [['aud', 'Audiovisual, mídia e produção cultural'], ['des', 'Moda, design e desenho industrial'], ['art', 'Belas artes e artesanato'], ['mus', 'Música e artes cênicas'], ['arq', 'Arquitetura e urbanismo'], ['inf', 'Ciência da informação e museologia'], ['lic', 'Licenciaturas em artes']];
  const SHORT = {aud: 'audiovisual', des: 'design e moda', art: 'belas artes e artesanato', mus: 'música e artes cênicas', arq: 'arquitetura', inf: 'museologia e ciência da informação', lic: 'licenciaturas em artes'};
  const supAlvo = () => {
    const r = terr(T()), s = r && sn(r.cod); if (!r || !s) return null;
    return {r, s, ur: r, us: s, apoio: false, sem: isMun(r) && !s.sup_cur && !s.sup_mat};
  };
  dash.draw('sn-sup-kpis', (el) => {
    const a = supAlvo(), e = ref(); if (!a || !e) { el.replaceChildren(); return; }
    if (a.sem) { el.replaceChildren(tile('Oferta presencial em artes, design e arquitetura', 'Não dispõe', 'sem graduação presencial nessas áreas em 2025'), tile('Referência estadual', N0.format(e.sup_cur), 'cursos presenciais em atividade no Estado')); return; }
    const s = a.us, est = a.r.nivel === 'Estado', sfx = '';
    el.replaceChildren(
      tile('Cursos presenciais em atividade', N0.format(s.sup_cur), (est ? 'graduação, 2025' : 'Estado: ' + N0.format(e.sup_cur)) + sfx),
      tile('Vagas oferecidas', N0.format(s.sup_vag), 'ingressantes: ' + N0.format(s.sup_ing) + sfx),
      tile('Matrículas', N0.format(s.sup_mat), P(pc(s.sup_mat, s.sup_tot_mat)) + ' das matrículas presenciais' + (est ? '' : ' · Estado: ' + P(pc(e.sup_mat, e.sup_tot_mat))) + sfx),
      tile('Concluintes', N0.format(s.sup_con), 'por ingressante: ' + (s.sup_ing ? N2.format(s.sup_con / s.sup_ing) : '—') + sfx));
  });
  dash.draw('sn-sup-n', (el) => { const a = supAlvo(); el.textContent = a ? (a.sem ? nomeT(a.r) + ' não dispõe oferta em segmentos criativos no ensino superior presencial.' : 'Cursos de graduação presenciais em atividade ' + noT(a.r).replace(/^em /, 'em ') + ', por área.') : '—'; });
  dash.draw('sn-sup-bar', (el) => {
    const a = supAlvo(); if (!a) { el.replaceChildren(); return; }
    if (a.sem) { el.replaceChildren(Object.assign(document.createElement('p'), {className: 'sn-note', textContent: nomeT(a.r) + ' não dispõe oferta em segmentos criativos no ensino superior presencial.'})); return; }
    const s = a.us, items = SG.map(([k, l]) => ({label: l, value: s['sup_g_' + k]})).filter((i) => i.value > 0).sort((x, y) => y.value - x.value);
    if (!items.length) { el.replaceChildren(Object.assign(document.createElement('p'), {className: 'sn-note', textContent: 'Nenhum curso presencial dessas áreas no recorte.'})); return; }
    bars(el, items, (v) => N0.format(v));
  });
  dash.draw('sn-sup-txt', (el) => {
    const a = supAlvo(), e = ref(); if (!a || !e) { el.textContent = '—'; return; }
    const s = a.us, parts = [], top = SG.map(([k]) => [SHORT[k], s['sup_g_' + k]]).filter((x) => x[1] > 0).sort((x, y) => y[1] - x[1]);
    if (a.sem) { const rr = a.r.cod_rgi && terr(Math.round(Number(a.r.cod_rgi))), ss = rr && sn(rr.cod); parts.push(B(nomeT(a.r) + ' não dispõe oferta em segmentos criativos'), ' no ensino superior presencial: não há graduação presencial em artes, design ou arquitetura no município. '); if (ss && ss.sup_cur) parts.push('Como referência, a região imediata de ' + nomeT(rr) + ' tem ' + plural(ss.sup_cur, 'curso', 'cursos') + ' presenciais nessas áreas, em outros municípios. '); parts.push('Cursos técnicos, livres e de qualificação são, ali, a principal porta de entrada.'); put(el, parts); return; }
    if (!s.sup_cur) parts.push('Não há curso presencial de graduação nessas áreas ' + noT(a.ur) + '. Quem quer seguir carreira em artes, design ou arquitetura precisa se deslocar ou estudar a distância, o que torna cursos técnicos e livres de curta duração ainda mais importantes como porta de entrada.');
    else {
      parts.push(up1(a.apoio ? noT(a.ur) : noT(a.r)) + ', ', B(plural(s.sup_cur, 'curso presencial', 'cursos presenciais')), ' formam para as áreas criativas, com ' + qtd(s.sup_mat) + ' matrículas e ' + qtd(s.sup_con) + ' concluintes em 2025. ');
      if (top.length) parts.push('A oferta se concentra em ' + top.slice(0, 2).map((x) => x[0]).join(' e ') + '. ');
      const miss = SG.filter(([k]) => !s['sup_g_' + k]).map(([k]) => SHORT[k]);
      if (miss.length && miss.length < SG.length) parts.push('Não há oferta presencial em ' + (miss.length > 2 ? miss.slice(0, 2).join(', ') + ' e outras áreas' : miss.join(' e ')) + '. A oportunidade está em desenvolver competências ' + (miss.length === 1 ? 'nessa área' : 'nessas áreas') + ' com formação técnica e livre, orientadas a quem quer atuar nelas sem deixar o território.');
    }
    put(el, parts);
  });
})();
