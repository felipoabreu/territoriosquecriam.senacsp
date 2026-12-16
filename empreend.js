(() => {
  // ===== Dados Territoriais · Quem empreende no território (Censo 2022, amostra, resultados preliminares) =====
  const slot = document.getElementById('emp-slot');
  if (!slot || document.getElementById('emp-sec')) return;
  slot.insertAdjacentHTML('afterend', `
    <h2 class="sec-h" id="emp-sec">Quem empreende no território</h2>
    <p class="hint">Donos de negócio são as pessoas que trabalham como empregadoras ou por conta própria no trabalho principal, a mesma definição usada pelo Sebrae. Fonte: IBGE, Censo Demográfico 2022, resultados preliminares da amostra (tabelas SIDRA 10261 e 10262). É uma fotografia de 2022; para a dinâmica recente do Estado, consulte o painel Donos de Negócio do DataSebrae.</p>
    <div class="kpis" data-draw="emp-kpis" data-source="territorios empreend"></div>
    <p class="sintese emp-sint" data-draw="emp-txt" data-source="territorios empreend">—</p>
    <div class="card emp-cult" data-draw="emp-cult" data-source="territorios empreend"></div>`);

  const ps = document.querySelector('#territorio .parasaber');
  if (ps && !document.querySelector('.emp-persp')) ps.insertAdjacentHTML('afterend', '<div class="persp-slot emp-persp" data-draw="emp-persp" data-source="territorios empreend"></div>');

  const nf = (a, b) => new Intl.NumberFormat('pt-BR', {minimumFractionDigits: a, maximumFractionDigits: b});
  const N0 = nf(0, 0), N1 = nf(1, 1);
  const pc = (a, b) => (b > 0 ? a / b * 100 : null);
  const P = (v) => (v === null || v === undefined || isNaN(v) ? '—' : N1.format(v) + '%');
  const T = () => String(dash.params().t ?? '35');
  const rows = (id) => { const d = dash.data(id); if (!d || d.status !== 'ok') return null; const x = d.data; return Array.isArray(x) ? x : (x && (x.rows || x.data)) || null; };
  const terr = (cod) => { const r = rows('territorios'); return r ? r.find((x) => String(x.cod) === String(cod)) : null; };
  const emp = (cod) => { const r = rows('empreend'); return r ? r.find((x) => String(x.cod) === String(cod)) : null; };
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
  const MIN = 1000, MIN_CULT = 300;
  // indicadores de um território; municípios com menos de 1.000 donos de negócio usam a região imediata
  const alvo = () => {
    const r = terr(T()), e = r && emp(r.cod); if (!r || !e) return null;
    if (r.nivel === 'Município' && e.dn < MIN && r.cod_rgi) {
      const rr = terr(Math.round(Number(r.cod_rgi))), ee = rr && emp(rr.cod);
      if (rr && ee) return {r, e, ur: rr, ue: ee, apoio: true};
    }
    return {r, e, ur: r, ue: e, apoio: false};
  };
  const ind = (e) => ({dn: e.dn, part: pc(e.dn, e.ocup), mul: pc(e.dn_mul, e.dn), neg: pc(e.dn_neg, e.dn), cnpj: pc(e.dn_cnpj, e.dn), semcnpj: e.dn - e.dn_cnpj});
  const tile = (lab, v, s) => { const t = document.createElement('div'); t.className = 'tile'; t.innerHTML = '<div class="lab"></div><div class="v"></div><div class="s"></div>'; t.children[0].textContent = lab; t.children[1].textContent = v; t.children[2].textContent = s; return t; };

  dash.draw('emp-kpis', (el) => {
    const a = alvo(), sp = emp(35); if (!a || !sp) { el.replaceChildren(); return; }
    const x = ind(a.ue), s = ind(sp), est = a.r.nivel === 'Estado', ref = (v) => (est ? '' : 'Estado: ' + P(v));
    const ts = [
      tile('Donos de negócio (2022)', N0.format(a.e.dn), P(pc(a.e.dn, a.e.ocup)) + ' dos ocupados' + (est ? '' : ' · Estado: ' + P(s.part))),
      tile('Mulheres donas de negócio', P(x.mul), ref(s.mul)),
      tile('Pessoas negras donas de negócio', P(x.neg), (est ? 'pretas e pardas' : 'pretas e pardas · ' + ref(s.neg))),
      tile('Com CNPJ', P(x.cnpj), N0.format(a.ue.dn - a.ue.dn_cnpj) + ' sem CNPJ' + (est ? '' : ' · ' + ref(s.cnpj))),
    ];
    if (a.apoio) ts.slice(1).forEach((t) => { t.querySelector('.s').textContent += ' · região imediata de ' + nomeT(a.ur); });
    el.replaceChildren(...ts);
  });

  const qtd = (n) => (n >= 1e6 ? nf(1, 1).format(n / 1e6) + (n < 2e6 ? ' milhão' : ' milhões') : n >= 1e5 ? N0.format(Math.round(n / 1e3)) + ' mil' : N0.format(n));
  const emDez = (p) => { const k = Math.floor(p / 10), f = p / 10 - k; return f >= 0.6 ? 'quase ' + ['uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'][k] + ' em cada dez' : 'mais de ' + ['zero', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'][k] + ' em cada dez'; };
  const vsE = (v, r, alt) => (Math.abs(v - r) < 1 ? (alt ? 'próximo do Estado (' : 'em linha com o Estado (') + P(r) + ')' : (v > r ? 'acima' : 'abaixo') + (alt ? ' do Estado (' : ' da média paulista (') + P(r) + ')');
  const B = (t) => { const b = document.createElement('b'); b.textContent = t; return b; };
  dash.draw('emp-txt', (el) => {
    const a = alvo(), sp = emp(35); if (!a || !sp) { el.textContent = '—'; return; }
    const x = ind(a.ue), s = ind(sp), est = a.r.nivel === 'Estado', cp = pc(a.ue.cp, a.ue.dn), parts = [];
    const part = pc(a.e.dn, a.e.ocup);
    parts.push(up1(noT(a.r)) + ', ', B(qtd(a.e.dn)), (a.e.dn >= 1e6 ? ' de' : '') + ' pessoas eram donas do próprio negócio em 2022, ', B(P(part)), ' de quem trabalhava' + (est ? '. ' : (Math.abs(part - s.part) < 1 ? ', praticamente a mesma proporção do Estado (' + P(s.part) + '). ' : ', ' + (part > s.part ? 'acima' : 'abaixo') + ' da proporção do Estado (' + P(s.part) + '). ')));
    if (a.apoio) parts.push('Como são menos de ' + N0.format(MIN) + ' pessoas, o perfil a seguir é o da região imediata de ' + nomeT(a.ur) + ', para não apoiar a leitura em poucos casos. ');
    parts.push(up1(emDez(cp)) + ' (', B(P(cp)), ') trabalhavam por conta própria, sem empregados, e ' + (x.cnpj < 50 ? 'menos' : 'mais') + ' da metade (', B(P(x.cnpj)), ') tinha o negócio registrado no CNPJ' + (est ? '. ' : ', ' + vsE(x.cnpj, s.cnpj) + '. '));
    parts.push('As mulheres eram ', B(P(x.mul)), ' desse grupo' + (est ? '' : ', ' + vsE(x.mul, s.mul, 1)) + ', e as pessoas negras, ', B(P(x.neg)) , (est ? '.' : ', ' + vsE(x.neg, s.neg, Math.abs(x.mul - s.mul) >= 1 ? 1 : 0) + '.'));
    el.replaceChildren(...parts.map((p) => (typeof p === 'string' ? document.createTextNode(p) : p)));
  });

  // Perspectiva da aba: contexto macro do território (IDPEC-SP e economia criativa) e, como complemento, quem empreende
  const DIM = [
    ['d1_capacidades_humanas', 'capacidades humanas', 'competências técnicas e profissionais que ampliem a base de capacidades humanas do território'],
    ['d2_atratividade_conectividade', 'atratividade e conectividade', 'competências digitais e de acesso a mercados, que compensem a menor conectividade do território'],
    ['d3_ambiente_cultural_empreend', 'ambiente cultural e empreendedorismo', 'competências em empreendedorismo criativo e gestão cultural, que fortaleçam o ambiente de negócios e de cultura'],
  ];
  const D1 = (v) => (v === null || v === undefined || isNaN(v) ? '—' : N1.format(v));
  dash.draw('emp-persp', (el) => {
    const a = alvo(), sp = emp(35), r = a && a.r, sr = terr(35); if (!a || !sp || !sr) { el.replaceChildren(); return; }
    const x = ind(a.ue), s = ind(sp), est = r.nivel === 'Estado', onde = noT(r), parts = [];
    const ds = DIM.filter(([k]) => r[k] !== null && r[k] !== undefined).sort((p, q) => r[q[0]] - r[p[0]]);
    // 1. contexto macro
    if (r.idpec !== null && r.idpec !== undefined && ds.length === 3) {
      const forte = ds[0], fraca = ds[2];
      parts.push(up1(onde) + ', o potencial para a economia criativa (IDPEC-SP) é de ' + D1(r.idpec) + ' em 100' + (r.idpec_faixa ? ', na faixa “' + String(r.idpec_faixa).toLowerCase() + '”' : '') + (est ? '' : ' (Estado: ' + D1(sr.idpec) + ')') + ', puxado por ' + forte[1] + ' (' + D1(r[forte[0]]) + ') e limitado por ' + fraca[1] + ' (' + D1(r[fraca[0]]) + ').');
      const ql = r.ql_criativo_2024, ce = r.cri_part_emp;
      if (!est && ce !== null && ce !== undefined && ql !== null && ql !== undefined) parts.push(' A economia criativa reúne ' + P(ce) + ' do emprego formal (Estado: ' + P(sr.cri_part_emp) + '), ' + (ql >= 1.2 ? 'uma concentração acima da média paulista' : ql >= 0.8 ? 'em linha com a média paulista' : 'uma concentração ainda abaixo da média paulista') + '.');
      parts.push(' A oportunidade está em desenvolver ' + fraca[2] + '.');
    } else parts.push('A oportunidade está em desenvolver competências alinhadas à base produtiva ' + (est ? 'do Estado' : 'do território') + '.');
    // 2. complemento: quem empreende
    const ond2 = a.apoio ? ' (na região imediata de ' + nomeT(a.ur) + ')' : '';
    if (est || x.cnpj < s.cnpj - 3) parts.push(' Entre quem é dono do próprio negócio' + ond2 + ', ' + P(x.cnpj) + ' têm CNPJ' + (est ? '' : ' (Estado: ' + P(s.cnpj) + ')') + ': formação em formalização e gestão do pequeno negócio (MEI, precificação, finanças e vendas) complementa esse caminho.');
    else parts.push(' Entre quem é dono do próprio negócio' + ond2 + ', ' + P(x.cnpj) + ' já têm CNPJ, ' + vsE(x.cnpj, s.cnpj) + ': ofertas de gestão e crescimento (planejamento, marketing digital e acesso a mercado) complementam esse caminho.');
    const pub = [];
    if (!est && x.mul >= s.mul + 2) pub.push('turmas pensadas para mulheres empreendedoras, que são ' + P(x.mul) + ' desse grupo');
    if (!est && x.neg >= s.neg + 3) pub.push('ações afirmativas e busca ativa junto a pessoas negras, ' + P(x.neg) + ' dos donos de negócio');
    if (pub.length) parts.push(' Também ampliam o alcance ' + pub.join(' e ') + '.');
    const ls = document.createElement('div'); ls.className = 'leitura-senac';
    ls.innerHTML = '<strong class="ls-tag">Perspectiva para o Senac</strong><span class="ls-txt"></span>';
    ls.querySelector('.ls-txt').textContent = parts.join('');
    el.replaceChildren(ls);
  });

  dash.draw('emp-cult', (el) => {
    const r = terr(T()), sp = emp(35); if (!r || !sp) { el.replaceChildren(); return; }
    // sinal da cultura só em recortes com volume suficiente: município não, região, unidade, GO e Estado sim
    let base = r, e = emp(r.cod);
    if (r.nivel === 'Município' && (!e || e.R_dn < MIN_CULT)) { base = r.cod_rgi ? terr(Math.round(Number(r.cod_rgi))) : null; e = base && emp(base.cod); }
    const h = document.createElement('div'); h.className = 'card-h'; h.innerHTML = '<h2 class="card-t">Sinal da cultura: donos de negócio em artes, cultura, esporte e recreação</h2>';
    const p = document.createElement('p'); p.className = 'card-n';
    if (!base || !e || e.R_dn < MIN_CULT) {
      p.textContent = 'Para ' + (r.nivel === 'Município' ? 'este município e sua região imediata' : 'este recorte') + ', o número de donos de negócio no setor é pequeno demais para uma estimativa confiável (menos de ' + N0.format(MIN_CULT) + '). Escolha um recorte maior, como a área da unidade Senac ou a região intermediária.';
      el.replaceChildren(h, p); return;
    }
    const kp = document.createElement('div'); kp.className = 'kpis';
    const so = pc(sp.R_dn, sp.R_ocup), sc = pc(sp.R_cnpj, sp.R_dn), est = base.nivel === 'Estado';
    kp.append(
      tile('Donos de negócio no setor', N0.format(e.R_dn), P(pc(e.R_dn, e.R_ocup)) + ' de quem trabalha no setor' + (est ? '' : ' · Estado: ' + P(so))),
      tile('Com CNPJ', P(pc(e.R_cnpj, e.R_dn)), N0.format(e.R_dn - e.R_cnpj) + ' sem CNPJ' + (est ? '' : ' · Estado: ' + P(sc))),
      tile('Peso entre os donos de negócio', P(pc(e.R_dn, e.dn)), est ? 'de todos os donos de negócio' : 'Estado: ' + P(pc(sp.R_dn, sp.dn))));
    p.textContent = (r.nivel === 'Município' && base !== r ? 'Leitura pela região imediata de ' + nomeT(base) + ', porque no município os casos são poucos. ' : '') + 'Leitura aproximada: a seção do IBGE junta cultura, esporte e recreação e não coincide com a classificação criativa usada nas abas Ecossistema Criativo e Economia da Cultura. Serve como sinal do trabalho por conta própria no setor, que o emprego formal não capta.';
    el.replaceChildren(h, kp, p);
  });
})();
