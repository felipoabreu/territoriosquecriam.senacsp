(() => {
  // ===== Versão Beta: frases-síntese, cartões comparados, ações por gráfico, índice interno e quadros recolhidos =====
  const nf = (a, b) => new Intl.NumberFormat('pt-BR', {minimumFractionDigits: a, maximumFractionDigits: b});
  const N0 = nf(0, 0), N1 = nf(1, 1), N2 = nf(2, 2);
  const has = (v) => v !== null && v !== undefined && v !== '' && !(typeof v === 'number' && isNaN(v));
  const F = {
    int: (v) => has(v) ? N0.format(v) : '—', d1: (v) => has(v) ? N1.format(v) : '—', d2: (v) => has(v) ? N2.format(v) : '—', d3: (v) => has(v) ? nf(3, 3).format(v) : '—',
    pct1: (v) => has(v) ? N1.format(v) + '%' : '—', pct2: (v) => has(v) ? N2.format(v) + '%' : '—',
    sig: (v) => has(v) ? (v > 0 ? '+' : '') + N1.format(v) + '%' : '—',
    brl: (v) => has(v) ? 'R$ ' + N0.format(v) : '—', brl2: (v) => has(v) ? 'R$ ' + N2.format(v) : '—',
    usd: (v) => { if (!has(v)) return '—'; const a = Math.abs(v), s = v < 0 ? '−' : ''; if (a >= 1e9) return s + 'US$ ' + N1.format(a / 1e9) + ' bi'; if (a >= 1e6) return s + 'US$ ' + N1.format(a / 1e6) + ' mi'; if (a >= 1e3) return s + 'US$ ' + N1.format(a / 1e3) + ' mil'; return s + 'US$ ' + N0.format(a); },
  };
  const enc = (s) => String(s).replace(/%/g, '%25').replace(/&/g, '%26').replace(/=/g, '%3D');
  const T = () => String(dash.params().t ?? '35');
  const rowsOf = (id) => { const d = dash.data(id); if (d.status !== 'ok') return null; const x = d.data; return Array.isArray(x) ? x : (x && (x.rows || x.data)) || null; };
  let idx = null, src = null;
  const terr = (cod) => { const r = rowsOf('territorios'); if (!r) return null; if (src !== r) { idx = new Map(r.map((x) => [String(x.cod), x])); src = r; } return idx.get(String(cod ?? T())); };
  const mk = (ds, field, cod, txt, extra) => { const b = document.createElement('b'); b.dataset.source = ds; b.dataset.field = field; b.dataset.where = 'cod=' + enc(cod) + (extra ? '&' + extra : ''); b.textContent = txt; return b; };
  const put = (el, parts) => el.replaceChildren(...parts.filter((p) => p !== null && p !== '').map((p) => typeof p === 'string' ? document.createTextNode(p) : p));
  const nome = (r) => r.nivel === 'Estado' ? 'Estado de São Paulo' : String(r.nome).replace(/^RGI(nt)? /, '');
  const lugar = (r) => {
    if (!r || r.nivel === 'Estado') return 'No Estado de São Paulo';
    if (r.nivel === 'Região intermediária') return 'Na região intermediária de ' + nome(r);
    if (r.nivel === 'Região imediata') return 'Na região imediata de ' + nome(r);
    if (r.nivel === 'GO Senac') return String(r.cod) === '900' ? 'Na capital' : 'Na área da ' + nome(r);
    if (r.nivel === 'Unidade Senac') return 'Na área de atuação de ' + nome(r);
    return 'Em ' + nome(r);
  };
  // comparação verbal com a referência (5% de tolerância relativa)
  const cmp = (v, ref, hi = 'acima', lo = 'abaixo') => { if (!has(v) || !has(ref) || ref === 0) return null; const d = v / ref - 1; return Math.abs(d) < 0.05 ? 'em linha com' : (d > 0 ? hi + ' d' : lo + ' d'); };
  const daMedia = (w) => w === 'em linha com' ? 'em linha com a média paulista' : w + 'a média paulista';

  // ===== Onda 3: referência de comparação (“Comparar com”), padrão Estado =====
  const REF = () => String(dash.params().ref ?? '35');
  // nome da referência com o nível, para não confundir município e região de mesmo nome
  const nomeRef = (r) => {
    if (!r || r.nivel === 'Estado') return 'Estado de São Paulo';
    if (r.nivel === 'Região intermediária') return 'Região intermediária de ' + nome(r);
    if (r.nivel === 'Região imediata') return 'Região imediata de ' + nome(r);
    if (r.nivel === 'GO Senac') return String(r.cod) === '900' ? 'Capital (GO1, GO2 e GO3)' : nome(r);
    if (r.nivel === 'Unidade Senac') return 'Área do ' + nome(r);
    return nome(r);
  };
  const deRef = (r) => {
    if (!r || r.nivel === 'Estado') return 'do Estado';
    if (r.nivel === 'Região intermediária' || r.nivel === 'Região imediata') return 'da ' + nomeRef(r).replace(/^R/, 'r');
    if (r.nivel === 'GO Senac') return String(r.cod) === '900' ? 'da capital' : 'da ' + nome(r);
    if (r.nivel === 'Unidade Senac') return 'da área do ' + nome(r);
    return 'de ' + nome(r);
  };
  const refNome = (r) => !r || r.nivel === 'Estado' ? 'Estado' : nomeRef(r);
  const daRef = (w, s) => (!s || s.nivel === 'Estado') ? daMedia(w) : (w === 'em linha com' ? 'em linha com o valor ' + deRef(s) : w + 'o valor ' + deRef(s));
  F.text = (v) => has(v) ? String(v) : '—';
  F.ord = (v) => has(v) ? N0.format(v) + 'º de 645' : '—';
  F.badge = (v) => has(v) ? String(v) : '—';
  // ir a um bloco de outra aba: abre a aba e rola até ele
  const irPara = (id) => {
    const alvo = document.getElementById(id); if (!alvo) return;
    const aba = alvo.closest('[role=tabpanel]');
    if (aba && aba.hidden) document.querySelectorAll('.tab[data-tab="' + aba.id + '"]').forEach((b) => b.click());
    setTimeout(() => alvo.scrollIntoView({behavior: 'smooth', block: 'start'}), 60);
  };
  const lk = (txt, onGo, title) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'lk'; b.textContent = txt; if (title) b.title = title; b.addEventListener('click', onGo); return b; };

  // ---------- cartão que explica a ausência em vez de mostrar “—” ----------
  dash.draw('kvn', (el) => {
    const r = terr(el.dataset.cod);
    if (!r) { el.textContent = '—'; return; }
    const k = el.dataset.k, f = F[el.dataset.f] || ((v) => String(v)), v = r[k];
    if (has(v)) { const s = document.createElement('span'); s.dataset.source = 'territorios'; s.dataset.field = k; s.dataset.where = 'cod=' + enc(r.cod); s.textContent = f(v); el.replaceChildren(s); return; }
    const s = document.createElement('span'); s.className = 'na';
    s.textContent = r.nivel === 'Município' ? 'Sem dado publicado para este município' : 'Publicado só por município: escolha um município para ver';
    el.replaceChildren(s);
  });

  // ---------- frases-síntese ----------
  dash.draw('bs-visao', (el) => {
    const r = terr(), sp = terr(REF()) || terr('35');
    if (!r || !sp) { el.replaceChildren(); return; }
    const parts = [];
    if (r.nivel !== 'Estado' && has(r.ql_criativo_2024)) {
      const q = r.ql_criativo_2024;
      parts.push(lugar(r) + ', para cada 100 empregos criativos que a média paulista levaria a esperar, há ' + N0.format(Math.round(q * 100)) + ' (quociente locacional ', mk('territorios', 'ql_criativo_2024', r.cod, F.d2(q)), ')', q >= 1.2 ? ': a economia criativa é um traço forte do território. ' : q >= 0.8 ? ': concentração próxima à do Estado. ' : ': a economia criativa pesa menos aqui do que no conjunto do Estado. ');
    } else if (has(r.cri_part_emp)) {
      parts.push(lugar(r) + ', a economia criativa responde por ', mk('territorios', 'cri_part_emp', r.cod, F.pct2(r.cri_part_emp)), ' do emprego formal. ');
    }
    if (has(r.idpec)) parts.push('O potencial para desenvolvê-la (IDPEC-SP) é ', mk('territorios', 'idpec', r.cod, F.d1(r.idpec)), ' de 100' + (r.nivel === 'Município' && has(r.idpec_rank) ? ', ' + N0.format(r.idpec_rank) + 'º entre os 645 municípios' : '') + (r.idpec_faixa ? ' (faixa ' + String(r.idpec_faixa).toLowerCase() + ').' : '.'));
    const aba = (id, txt) => lk(txt, () => document.querySelectorAll('.tab[data-tab="' + id + '"]').forEach((b) => { b.click(); b.focus(); }), 'Abrir a aba ' + txt);
    parts.push(' Siga para ', aba('criativa', 'Ecossistema Criativo'), ' para o detalhe ou para o ', aba('boletim', 'Boletim estratégico'), ' para a síntese das informações.');
    if (r.nivel === 'Município' && r.cod_rgi && REF() !== String(r.cod_rgi)) {
      const rg = terr(r.cod_rgi);
      if (rg) parts.push(' Quer ver como ' + nome(r) + ' se sai entre os vizinhos? ', lk('Comparar com a região imediata de ' + nome(rg), () => dash.setParams({ref: String(r.cod_rgi)})), '.');
    }
    put(el, parts);
  });

  dash.draw('bs-eco', (el) => {
    const r = terr(), sp = terr(REF()) || terr('35');
    if (!r || !sp) { el.replaceChildren(); return; }
    const parts = [];
    if (has(r.cri_var_emp) && has(r.tot_var_emp)) {
      const d = r.cri_var_emp - r.tot_var_emp;
      parts.push('Entre 2022 e 2024, o emprego criativo variou ', mk('territorios', 'cri_var_emp', r.cod, F.sig(r.cri_var_emp)), Math.abs(d) < 1 ? ', no mesmo ritmo do emprego formal total (' : d > 0 ? ', acima do emprego formal total (' : ', abaixo do emprego formal total (', mk('territorios', 'tot_var_emp', r.cod, F.sig(r.tot_var_emp)), '). ');
    }
    if (has(r.cri_rem_media) && String(r.cod) !== String(sp.cod)) {
      const w = cmp(r.cri_rem_media, sp.cri_rem_media);
      if (w) parts.push('A remuneração média criativa, de ', mk('territorios', 'cri_rem_media', r.cod, F.brl(r.cri_rem_media)), ', está ' + daRef(w, sp) + ' (', mk('territorios', 'cri_rem_media', sp.cod, F.brl(sp.cri_rem_media)), ').');
    } else if (has(r.cri_rem_media)) parts.push('A remuneração média criativa é de ', mk('territorios', 'cri_rem_media', r.cod, F.brl(r.cri_rem_media)), ' por mês.');
    put(el, parts);
  });

  dash.draw('bs-seg', (el) => {
    const rows = rowsOf('segmentos');
    if (!rows) { el.replaceChildren(); return; }
    const t = T(), ano = Number(dash.params().sega ?? 2024);
    const mine = rows.filter((x) => String(x.cod) === t && x.ano === ano && (x.emp || 0) > 0).sort((a, b) => b.emp - a.emp);
    if (!mine.length) { el.replaceChildren(); return; }
    const tot = mine.reduce((s, x) => s + x.emp, 0), a = mine[0], b = mine[1];
    const parts = ['Em ' + ano + ', o segmento com mais empregos é ' + a.segmento + ' (', mk('segmentos', 'emp', t, F.int(a.emp), 'ano=' + ano + '&segmento=' + enc(a.segmento)), ', ' + F.pct1(a.emp / tot * 100) + ' do emprego criativo)'];
    if (b) parts.push(', seguido de ' + b.segmento + ' (', mk('segmentos', 'emp', t, F.int(b.emp), 'ano=' + ano + '&segmento=' + enc(b.segmento)), ')');
    parts.push('. Juntos, os dois somam ' + F.pct1((a.emp + (b ? b.emp : 0)) / tot * 100) + ' do total.');
    put(el, parts);
  });

  dash.draw('bs-int', (el) => {
    const r = terr(), sp = terr(REF()) || terr('35');
    if (!r || !sp || !has(r.mtc_intens_emprego_pct)) { el.replaceChildren(); return; }
    const parts = ['Profissionais em ocupações criativas dentro dos setores criativos são ', mk('territorios', 'mtc_intens_emprego_pct', r.cod, F.pct2(r.mtc_intens_emprego_pct)), ' do emprego formal'];
    if (String(r.cod) !== String(sp.cod)) parts.push(' (' + refNome(sp) + ': ', mk('territorios', 'mtc_intens_emprego_pct', sp.cod, F.pct2(sp.mtc_intens_emprego_pct)), '). ');
    else parts.push('. ');
    parts.push('Use o ', lk('Triângulo Criativo', () => irPara('card-tridente'), 'Ir ao Triângulo Criativo'), ' para ver quantos criam fora desses setores (incorporados), um público que as áreas do Senac já atendem.');
    put(el, parts);
  });

  dash.draw('bs-gasto', (el) => {
    const r = terr(), sp = terr(REF()) || terr('35');
    if (!r || !sp || !has(r.gc_mun_pc_2025)) { el.replaceChildren(); return; }
    const parts = [lugar(r) + ', as prefeituras aplicaram ', mk('territorios', 'gc_mun_pc_2025', r.cod, F.brl2(r.gc_mun_pc_2025)), ' por habitante em cultura em 2025'];
    const w = String(r.cod) !== String(sp.cod) ? cmp(r.gc_mun_pc_2025, sp.gc_mun_pc_2025) : null;
    if (w) parts.push(', ' + daRef(w, sp) + ' (', mk('territorios', 'gc_mun_pc_2025', sp.cod, F.brl2(sp.gc_mun_pc_2025)), ')');
    parts.push('. Fomento é condição, não garantia de emprego criativo: veja a ', lk('série real', () => irPara('card-gasto-serie'), 'Ir à série do gasto com cultura'), ' e a ', lk('PNAB', () => irPara('card-pnab'), 'Ir à Política Nacional Aldir Blanc'), ' para avaliar a capacidade de investimento local.');
    put(el, parts);
  });

  dash.draw('bs-comex', (el) => {
    const r = terr();
    if (!r) { el.replaceChildren(); return; }
    if (!has(r.cx_export_cri) || r.cx_export_cri <= 0) { put(el, [lugar(r) + ', não há exportação de bens criativos registrada em 2025. O mercado externo ainda não é um caminho estabelecido para os negócios locais.']); return; }
    const parts = [lugar(r) + ', as empresas exportaram ', mk('territorios', 'cx_export_cri', r.cod, F.usd(r.cx_export_cri)), ' em bens criativos em 2025'];
    if (has(r.cx_part_export_pct)) parts.push(', ', mk('territorios', 'cx_part_export_pct', r.cod, F.pct2(r.cx_part_export_pct)), ' de tudo o que o território exporta');
    if (has(r.cx_saldo_cri)) parts.push(', com saldo de ', mk('territorios', 'cx_saldo_cri', r.cod, F.usd(r.cx_saldo_cri)));
    parts.push('.');
    put(el, parts);
  });

  dash.draw('bs-edu', (el) => {
    const r = terr(), sp = terr(REF()) || terr('35');
    if (!r || !sp) { el.replaceChildren(); return; }
    if (r.nivel !== 'Município' && r.nivel !== 'Estado') { put(el, ['O IDEB é publicado por município: escolha um município para ver a qualidade da educação básica. Fluxo, turmas e docentes abaixo são médias ponderadas da região.']); return; }
    const parts = [];
    if (has(r.ideb_em)) parts.push('O IDEB do ensino médio, etapa que alimenta a educação profissional, é ', mk('territorios', 'ideb_em', r.cod, F.d1(r.ideb_em)));
    if (has(r.ideb_em) && r.nivel === 'Município' && String(r.cod) !== String(sp.cod) && has(sp.ideb_em)) parts.push(' (' + refNome(sp) + ': ', mk('territorios', 'ideb_em', sp.cod, F.d1(sp.ideb_em)), ')');
    if (parts.length) parts.push('. ');
    if (has(r.abandono_em_2025)) parts.push('O abandono no ensino médio foi de ', mk('territorios', 'abandono_em_2025', r.cod, F.pct1(r.abandono_em_2025)), ' em 2025. ');
    parts.push('A infraestrutura escolar para artes, mais abaixo, indica onde a formação criativa encontra base nas escolas.');
    put(el, parts);
  });

  dash.draw('bs-idpec', (el) => {
    const r = terr();
    if (!r || !has(r.idpec)) { el.replaceChildren(); return; }
    const D = [['d1_capacidades_humanas', 'capacidades humanas'], ['d2_atratividade_conectividade', 'atratividade e conectividade'], ['d3_ambiente_cultural_empreend', 'ambiente cultural e empreendedorismo']].filter(([k]) => has(r[k])).sort((a, b) => r[b[0]] - r[a[0]]);
    const parts = [lugar(r) + ', o IDPEC-SP é ', mk('territorios', 'idpec', r.cod, F.d1(r.idpec)), ' de 100'];
    if (D.length === 3) parts.push('. A dimensão mais forte é ' + D[0][1] + ' (', mk('territorios', D[0][0], r.cod, F.d1(r[D[0][0]])), ') e a de menor pontuação, ' + D[2][1] + ' (', mk('territorios', D[2][0], r.cod, F.d1(r[D[2][0]])), '): é por ela que a oferta formativa pode fazer mais diferença.');
    else parts.push('.');
    put(el, parts);
  });

  // ---------- ações por gráfico: ver e copiar os dados do território ----------
  const ic = (d) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); d.forEach((p) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', p); s.append(e); }); return s; };
  const cell = (v) => typeof v === 'number' ? (Number.isInteger(v) ? String(v) : String(v).replace('.', ',')) : (v === null || v === undefined ? '' : String(v));
  dash.draw('acoes', (el) => {
    const ds = el.dataset.ds, d = dash.data(ds);
    if (d.status !== 'ok') { el.replaceChildren(); return; }
    const all = Array.isArray(d.data) ? d.data : [];
    const rows = all.some((x) => 'cod' in x) ? all.filter((x) => String(x.cod) === T()) : all;
    if (!rows.length) { el.replaceChildren(); return; }
    const cols = (d.columns && d.columns.length ? d.columns : Object.keys(rows[0])).filter((c) => c !== 'cod');
    const st = document.createElement('span'); st.className = 'ad-st'; st.setAttribute('role', 'status'); st.textContent = rows.length + (rows.length === 1 ? ' linha' : ' linhas') + ' deste território';
    const ver = document.createElement('button'); ver.type = 'button'; ver.className = 'ad-b'; ver.setAttribute('aria-expanded', 'false'); ver.append(ic(['M3 5h18v14H3z', 'M3 10h18', 'M9 10v9']), 'Ver dados');
    const cop = document.createElement('button'); cop.type = 'button'; cop.className = 'ad-b'; cop.append(ic(['M9 9h11v11H9z', 'M5 15H4V4h11v1']), 'Copiar dados');
    const box = document.createElement('div'); box.className = 'ad-tab'; box.hidden = true;
    ver.addEventListener('click', () => {
      const open = ver.getAttribute('aria-expanded') !== 'true';
      ver.setAttribute('aria-expanded', String(open)); box.hidden = !open;
      if (open && !box.firstChild) {
        const tb = document.createElement('table'); const cap = document.createElement('caption'); cap.className = 'sr'; cap.textContent = 'Dados do gráfico';
        const th = document.createElement('thead'), tr = document.createElement('tr');
        cols.forEach((c) => { const h = document.createElement('th'); h.textContent = c; tr.append(h); }); th.append(tr);
        const bd = document.createElement('tbody');
        rows.forEach((x) => { const r = document.createElement('tr'); cols.forEach((c) => { const t = document.createElement('td'); t.textContent = cell(x[c]); if (typeof x[c] === 'number') t.className = 'n'; r.append(t); }); bd.append(r); });
        tb.append(cap, th, bd); box.append(tb);
      }
    });
    cop.addEventListener('click', async () => {
      const esc = (s) => /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      const csv = [cols.join(';'), ...rows.map((x) => cols.map((c) => esc(cell(x[c]))).join(';'))].join('\n');
      try { await navigator.clipboard.writeText(csv); st.textContent = 'Copiado: ' + rows.length + ' linhas, separadas por ponto e vírgula. Cole numa planilha.'; }
      catch (e) { st.textContent = 'Não foi possível copiar aqui. Use “Ver dados” e selecione a tabela, ou abra Fontes no topo do painel.'; }
    });
    el.replaceChildren(st, ver, cop, box);
  });

  // ---------- índice interno das abas longas (só rola a página) ----------
  document.querySelectorAll('[data-ir]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#' + b.dataset.ir).forEach((alvo) => alvo.scrollIntoView({behavior: 'smooth', block: 'start'}));
  }));
  // ---------- quadros recolhidos: redesenha ao abrir, para usar a largura certa ----------
  document.querySelectorAll('details.conferir').forEach((d) => d.addEventListener('toggle', () => {
    if (!d.open) return;
    const nomes = new Set(); d.querySelectorAll('[data-draw]').forEach((e) => nomes.add(e.dataset.draw));
    nomes.forEach((n) => { try { dash.draw(n); } catch (e) { /* desenho ainda não registrado */ } });
  }));

  // ===== Ondas 1 e 2 (complemento) =====
  F.brlc = (v) => { if (!has(v)) return '—'; const a = Math.abs(v); if (a >= 1e9) return 'R$ ' + N1.format(v / 1e9) + ' bi'; if (a >= 1e6) return 'R$ ' + N1.format(v / 1e6) + ' mi'; if (a >= 1e3) return 'R$ ' + N1.format(v / 1e3) + ' mil'; return 'R$ ' + N0.format(v); };
  F.brlmil = (v) => has(v) ? F.brlc(v * 1000) : '—';
  F.porte = (v) => has(v) ? String(v).replace(/^\d\.\s*/, '') : '—';
  const byT = (id) => { const r = rowsOf(id); if (!r) return null; const t = T(); return r.filter((x) => String(x.cod) === t); };
  const EG = ['Arquitetura e design de interiores', 'Atividades artesanais e produtos de design', 'Audiovisual, multimídia e fotografia', 'Editorial', 'Moda', 'Música, artes cênicas e visuais', 'Patrimônio cultural e natural', 'Publicidade, pesquisa e suporte à inovação cultural', 'Software, videogames, serviços de computador e web'];
  const vazio = (el) => el.replaceChildren();

  dash.draw('bs-serie', (el) => {
    const r = byT('serie'); if (!r) return vazio(el);
    const s = r.filter((x) => x.ano >= 2022 && x.ano <= 2024 && has(x.cri_emp)).sort((a, b) => a.ano - b.ano);
    if (s.length < 2 || !s[0].cri_emp) return vazio(el);
    const a = s[0], b = s[s.length - 1], t = T();
    put(el, ['Na nova série do IBGE, o emprego criativo foi de ', mk('serie', 'cri_emp', t, F.int(a.cri_emp), 'ano=' + a.ano), ' em ' + a.ano + ' para ', mk('serie', 'cri_emp', t, F.int(b.cri_emp), 'ano=' + b.ano), ' em ' + b.ano + ' (' + F.sig((b.cri_emp / a.cri_emp - 1) * 100) + '). Antes de 2022 a série não é diretamente comparável.']);
  });

  dash.draw('bs-rou', (el) => {
    const r = byT('rouanet'); if (!r) return vazio(el);
    const s = r.filter((x) => x.ano <= 2025 && (x.captado || 0) > 0);
    if (!s.length) { put(el, ['Nenhum projeto de proponente sediado aqui captou pela Lei Rouanet entre 2019 e 2025. Formar proponentes para elaborar e captar projetos é uma oportunidade direta.']); return; }
    const tot = s.reduce((q, x) => q + x.captado, 0), best = s.reduce((p, x) => (x.captado > p.captado ? x : p), s[0]);
    put(el, ['Entre 2019 e 2025, projetos de proponentes sediados aqui captaram ' + F.brlc(tot) + ' pela Lei Rouanet. O melhor ano foi ' + best.ano + ' (', mk('rouanet', 'captado', T(), F.brlc(best.captado), 'ano=' + best.ano), ').']);
  });

  dash.draw('bs-pnab', (el) => {
    const r = byT('pnab'); if (!r) return vazio(el);
    const x = r.find((q) => q.esfera === 'Prefeituras');
    if (!x || (!x.valor_c1 && !x.valor_c2)) { put(el, ['Sem adesão das prefeituras aos ciclos 1 e 2 da PNAB: o território fica fora dos repasses anuais de fomento cultural.']); return; }
    const w = 'esfera=Prefeituras', t = T(), parts = [];
    if (has(x.exec_pct_c1)) parts.push('No Ciclo 1, pela execução oficial do Ministério da Cultura (nov/2025), as prefeituras executaram ', mk('pnab', 'exec_pct_c1', t, F.pct1(x.exec_pct_c1), w), ' do recurso recebido somado aos rendimentos; o rodapé do gráfico usa os extratos bancários, sem rendimentos, e por isso mostra outro percentual. ');
    if (has(x.valor_c2_anual) && x.valor_c2_anual > 0) parts.push('Para o Ciclo 2 (2025–2028), estão previstos ', mk('pnab', 'valor_c2_anual', t, F.brlc(x.valor_c2_anual), w), ' por ano: recurso que pode ganhar escala com agentes culturais qualificados.');
    put(el, parts);
  });

  dash.draw('bs-tri', (el) => {
    const r = rowsOf('triangulo'); if (!r) return vazio(el);
    const t = T(), m = r.find((x) => String(x.cod) === t && String(x.base).startsWith('Emprego')), s = r.find((x) => String(x.cod) === REF() && String(x.base).startsWith('Emprego')), sr = terr(REF());
    if (!m || !m.nucleo) return vazio(el);
    const w = 'base=' + enc(m.base);
    const parts = ['Na força de trabalho criativa formal, ', mk('triangulo', 'comp_especializados', t, F.pct1(m.comp_especializados), w), ' são especializados, ', mk('triangulo', 'comp_incorporados', t, F.pct1(m.comp_incorporados), w), ' incorporados (criam fora dos setores criativos) e ', mk('triangulo', 'comp_apoio', t, F.pct1(m.comp_apoio), w), ' apoio.'];
    if (s && t !== REF()) { const q = 'da fatia ' + deRef(sr); const d = m.comp_incorporados - s.comp_incorporados; parts.push(Math.abs(d) < 1 ? ' A fatia de incorporados é a mesma ' + q + '.' : ' A fatia de incorporados está ' + (d > 0 ? 'acima' : 'abaixo') + ' ' + q + ' (' + F.pct1(s.comp_incorporados) + ').'); }
    put(el, parts);
  });

  dash.draw('bs-mtc', (el) => {
    const r = byT('mtc'); if (!r) return vazio(el);
    const g = r.filter((x) => x.ano === 2024 && x.grupo !== 'Total' && (x.especializados || 0) > 0).sort((a, b) => b.especializados - a.especializados);
    if (!g.length) return vazio(el);
    put(el, ['O grupo de setores com mais especializados é ' + g[0].grupo + ' (', mk('mtc', 'especializados', T(), F.int(g[0].especializados), 'ano=2024&grupo=' + enc(g[0].grupo)), ' pessoas).']);
  });

  dash.draw('bs-incorp', (el) => {
    const r = byT('incorp_secao'); if (!r || !r.length) return vazio(el);
    const tot = r.reduce((q, x) => q + (x.incorporados || 0), 0); if (!tot) return vazio(el);
    const SEN = new Set(['G', 'I', 'H', 'N', 'S']), sen = r.filter((x) => SEN.has(x.sec)).reduce((q, x) => q + (x.incorporados || 0), 0);
    const top = r.reduce((p, x) => (x.incorporados > p.incorporados ? x : p), r[0]);
    put(el, ['A atividade que mais emprega criativos fora dos setores criativos é ' + top.secao + ' (', mk('incorp_secao', 'incorporados', T(), F.int(top.incorporados), 'sec=' + enc(top.sec)), '). ' + F.pct1(sen / tot * 100) + ' dos incorporados estão em comércio, serviços e turismo, as áreas do Senac: é um público que a unidade já sabe atender.']);
  });

  dash.draw('bs-ofic', (el) => {
    const r = byT('familias_mun'); if (!r) return vazio(el);
    if (T() === '35') { put(el, ['No Estado, o quociente locacional de cada ofício é 1 por definição. Escolha um território para ver quais ofícios se destacam.']); return; }
    const q = r.filter((x) => has(x.ql) && (x.total || 0) >= 30 && !x.baixa_precisao).sort((a, b) => b.ql - a.ql);
    if (!q.length) return vazio(el);
    const a = q[0];
    put(el, ['O ofício com maior concentração relativa é ' + a.fam + ' (quociente locacional ', mk('familias_mun', 'ql', T(), F.d2(a.ql), 'fam=' + enc(a.fam)), '): ' + N0.format(Math.round(a.ql * 100)) + ' profissionais para cada 100 esperados pela média paulista' + (a.eixo_senac ? ', ligado à oferta Senac de ' + a.eixo_senac + '.' : '.') + (a.ql < 1 ? ' Nenhum ofício supera a média do Estado.' : '')]);
  });

  dash.draw('bs-empg', (el) => {
    const r = byT('empresas_grupo'); if (!r || !r.length) return vazio(el);
    const top = r.reduce((p, x) => ((x.ativas || 0) > (p.ativas || 0) ? x : p), r[0]);
    // comparação com a referência escolhida (Estado, se nada for escolhido)
    const refR = REF(), refRows = refR !== '35' && refR !== T() ? (rowsOf('empresas_grupo') || []).filter((q) => String(q.cod) === refR) : null;
    const base = (x) => refRows ? (refRows.find((q) => q.g === x.g) || {}).part_pct : x.part_sp_pct;
    const sobre = r.filter((x) => (x.ativas || 0) >= 30 && has(x.part_pct) && has(base(x)) && base(x) > 0).map((x) => ({x, b: base(x), d: x.part_pct / base(x)})).sort((a, b) => b.d - a.d)[0];
    const parts = ['O grupo com mais empresas criativas é ' + (EG[top.g - 1] || 'grupo ' + top.g) + ' (', mk('empresas_grupo', 'ativas', T(), F.int(top.ativas), 'g=' + top.g), ').'];
    if (sobre && T() !== refR && sobre.d >= 1.1) parts.push(' Em relação ' + (refRows ? 'à referência (' + nomeRef(terr(refR)) + ')' : 'ao Estado') + ', o mais presente é ' + (EG[sobre.x.g - 1] || '') + ': ' + F.pct1(sobre.x.part_pct) + ' das empresas aqui, contra ' + F.pct1(sobre.b) + (refRows ? ' na referência.' : ' no Estado.'));
    put(el, parts);
  });

  dash.draw('bs-ghist', (el) => {
    const r = byT('gasto_hist'); if (!r) return vazio(el);
    const p = r.filter((x) => x.esfera === 'Prefeituras' && has(x.cult_pc_real)), a = p.find((x) => x.ano === 2014), b = p.find((x) => x.ano === 2025);
    if (!a || !b || !a.cult_pc_real) return vazio(el);
    const w = 'esfera=Prefeituras&ano=';
    put(el, ['Em reais de 2025, o gasto das prefeituras com cultura por habitante foi de ', mk('gasto_hist', 'cult_pc_real', T(), F.brl2(a.cult_pc_real), w + '2014'), ' em 2014 para ', mk('gasto_hist', 'cult_pc_real', T(), F.brl2(b.cult_pc_real), w + '2025'), ' em 2025 (' + F.sig((b.cult_pc_real / a.cult_pc_real - 1) * 100) + ' em termos reais).']);
  });

  dash.draw('bs-cxg', (el) => {
    const r = byT('comex_grupos'); if (!r) return vazio(el);
    const g = r.filter((x) => x.ano === 2025 && (x.export || 0) > 0).sort((a, b) => b.export - a.export);
    if (!g.length) return vazio(el);
    put(el, ['O grupo de produtos que mais exporta é ' + g[0].grupo + ' (', mk('comex_grupos', 'export', T(), F.usd(g[0].export), 'ano=2025&grupo=' + enc(g[0].grupo)), ' em 2025).']);
  });

  dash.draw('bs-infra', (el) => {
    const r = byT('infra'); if (!r || !r.length) return vazio(el);
    const at = r.find((x) => x.item === 'Ateliê de artes'), mu = r.find((x) => x.item === 'Sala de música/coral');
    if (!at || !mu) return vazio(el);
    const baixo = at.pct < 20 && mu.pct < 20;
    put(el, [mk('infra', 'pct', T(), F.pct1(at.pct), 'item=' + enc(at.item)), ' das escolas públicas têm ateliê de artes e ', mk('infra', 'pct', T(), F.pct1(mu.pct), 'item=' + enc(mu.item)), ' sala de música. ' + (baixo ? 'A formação criativa encontra pouca base física nas escolas, o que abre espaço para parcerias com os laboratórios e estúdios da unidade.' : 'Há base física nas escolas para parcerias em formação criativa.')]);
  });

  dash.draw('bs-gov', (el) => {
    const r = byT('governanca'); if (!r || !r[0]) return vazio(el);
    const x = r[0], t = T(), C = [['snc_conselho_lei', 'conselho'], ['snc_plano_vigente', 'plano vigente'], ['snc_fundo_lei', 'fundo']];
    const tr = terr();
    if (tr && tr.nivel === 'Município') {
      const tem = C.filter(([k]) => (x[k] || 0) >= 100).map(([, n]) => n), dec = C.filter(([k]) => (x[k] || 0) === 50).map(([, n]) => n);
      put(el, ['Do “CPF da cultura” (Conselho, Plano e Fundo), o município comprova no Sistema Nacional de Cultura: ' + (tem.length ? tem.join(', ') : 'nenhum componente') + '.' + (dec.length ? ' Declarado só na MUNIC 2018: ' + dec.join(', ') + '.' : '') + (tem.length < 3 ? ' Formação de gestores e conselheiros pode ajudar a completar o sistema.' : '')]);
      return;
    }
    put(el, [mk('governanca', 'snc_plano_vigente', t, F.pct1(x.snc_plano_vigente)), ' dos municípios têm plano de cultura vigente comprovado e ', mk('governanca', 'snc_conselho_lei', t, F.pct1(x.snc_conselho_lei)), ' têm conselho de política cultural em lei.']);
  });

  dash.draw('bs-pib', (el) => {
    const r = byT('serie'); if (!r) return vazio(el);
    const s = r.filter((x) => has(x.pib_mil) && x.ano <= 2023).sort((a, b) => a.ano - b.ano);
    if (s.length < 2) return vazio(el);
    const a = s[0], b = s[s.length - 1];
    put(el, ['O PIB, em valores nominais, passou de ', mk('serie', 'pib_mil', T(), F.brlmil(a.pib_mil), 'ano=' + a.ano), ' em ' + a.ano + ' para ', mk('serie', 'pib_mil', T(), F.brlmil(b.pib_mil), 'ano=' + b.ano), ' em ' + b.ano + '.']);
  });

  dash.draw('bs-ifdm', (el) => {
    const r = byT('ifdm'); if (!r || !r.length) return vazio(el);
    const x = r.reduce((p, q) => (q.ano > p.ano ? q : p), r[0]);
    const D = [['ifdm_emprego_renda', 'Emprego & Renda'], ['ifdm_educacao', 'Educação'], ['ifdm_saude', 'Saúde']].filter(([k]) => has(x[k])).sort((a, b) => x[b[0]] - x[a[0]]);
    if (D.length < 3) return vazio(el);
    const w = 'ano=' + x.ano;
    put(el, ['No IFDM (ano-base ' + x.ano + '), a dimensão mais forte é ' + D[0][1] + ' (', mk('ifdm', D[0][0], T(), F.d3(x[D[0][0]]), w), ') e a de menor pontuação, ' + D[2][1] + ' (', mk('ifdm', D[2][0], T(), F.d3(x[D[2][0]]), w), ').']);
  });

  // ===== Onda 3: seletor “Comparar com”, valores da referência, quadro Território × referência =====
  const NIV = [['Estado', 'Estado'], ['Região intermediária', 'Regiões intermediárias (IBGE)'], ['Região imediata', 'Regiões imediatas (IBGE)'], ['GO Senac', 'GOs Senac SP'], ['Unidade Senac', 'Unidades Senac (área de atuação)'], ['Município', 'Municípios']];
  const NIVC = {'Estado': 'Estado', 'Região intermediária': 'região intermediária', 'Região imediata': 'região imediata', 'GO Senac': 'GO Senac', 'Unidade Senac': 'unidade Senac', 'Município': 'município'};
  dash.draw('sel-ref', (sel) => {
    const all = rowsOf('territorios'); if (!all) { sel.replaceChildren(); return; }
    const r = terr(), ref = REF(), sug = [], seen = new Set();
    const add = (c, pre) => { const x = c ? terr(String(c)) : null; if (!x || seen.has(String(x.cod))) return; seen.add(String(x.cod)); sug.push(new Option(pre + nome(x), String(x.cod))); };
    add('35', '');
    if (r) { add(r.cod_rgint, 'Região intermediária: '); add(r.cod_rgi, 'Região imediata: '); if (String(r.cod_go || '') !== '900') add(r.cod_go, 'GO: '); add(r.cod_un, 'Unidade: '); }
    const og0 = document.createElement('optgroup'); og0.label = 'Sugestões para o território selecionado'; og0.append(...sug);
    const groups = NIV.filter(([nv]) => nv !== 'Estado').map(([nv, lab]) => {
      const og = document.createElement('optgroup'); og.label = lab;
      all.filter((x) => x.nivel === nv).sort((a, b) => String(a.nome).localeCompare(String(b.nome), 'pt-BR')).forEach((x) => og.append(new Option(nome(x), String(x.cod))));
      return og;
    });
    sel.replaceChildren(og0, ...groups);
    sel.value = ref; if (sel.value !== ref) sel.value = '35';
    sel.onchange = () => dash.setParams({ref: sel.value || '35'});
  });
  dash.draw('ref-nome', (el) => {
    const s = terr(REF());
    if (el.dataset.pref && (!s || s.nivel === 'Estado')) { el.textContent = 'Média das prefeituras paulistas'; return; }
    el.textContent = el.dataset.longo ? nomeRef(s) : refNome(s);
  });
  dash.draw('kvr', (el) => {
    const r = terr(REF()); if (!r) { el.textContent = '—'; return; }
    const k = el.dataset.k, f = F[el.dataset.f] || F.text;
    // sem valor para a referência (ex.: IDEB e IFDM não são publicados para regiões): explica em vez de mostrar “—”
    if (!has(r[k])) { const n = document.createElement('span'); n.className = 'na'; n.textContent = r.nivel === 'Município' || r.nivel === 'Estado' ? 'sem dado' : 'não publicado para este nível'; el.replaceChildren(n); return; }
    const s = document.createElement('span'); s.dataset.source = 'territorios'; s.dataset.field = k; s.dataset.where = 'cod=' + enc(r.cod); s.textContent = f(r[k]);
    el.replaceChildren(s);
  });
  dash.draw('ekr', (el) => {
    const rows = rowsOf('empresas_resumo'), c = REF(); const r = rows ? rows.find((x) => String(x.cod) === c) : null;
    if (!r) { el.textContent = '—'; return; }
    const k = el.dataset.k, f = F[el.dataset.f] || F.text;
    const s = document.createElement('span'); s.dataset.source = 'empresas_resumo'; s.dataset.field = k; s.dataset.where = 'cod=' + enc(r.cod); s.textContent = f(r[k]);
    el.replaceChildren(s);
  });
  const CI = [
    ['cri_part_emp', 'Participação criativa no emprego formal (2024)', 'pct2', 'eco-setor'],
    ['cri_ul_10mil', 'Estabelecimentos criativos por 10 mil habitantes (2024)', 'd1', 'eco-setor'],
    ['cri_rem_media', 'Remuneração média mensal criativa (2024)', 'brl', 'eco-setor'],
    ['cri_var_emp', 'Variação do emprego criativo, 2022–2024', 'sig', 'card-serie-cri'],
    ['mtc_intens_emprego_pct', 'Intensidade criativa do emprego formal (2024)', 'pct2', 'intensidade'],
    ['pib_criativo_part_pct', 'PIB criativo no PIB (2023, estimativa)', 'pct2', 'eco-setor'],
    ['gc_mun_pc_2025', 'Gasto das prefeituras com cultura por habitante (2025)', 'brl2', 'gastos'],
    ['cx_part_export_pct', 'Bens criativos nas exportações (2025)', 'pct2', 'comex'],
    ['idpec', 'IDPEC-SP, potencial da economia criativa (0 a 100)', 'd1', 'idpec'],
    ['pib_pc_2023', 'PIB per capita (2023)', 'brl', 'card-pib'],
  ];
  dash.draw('cmp-ref', (el) => {
    const r = terr(), s = terr(REF());
    if (!r || !s) { el.replaceChildren(); return; }
    if (String(r.cod) === String(s.cod)) {
      const p = document.createElement('p'); p.className = 'card-n';
      p.append('O território selecionado é a própria referência. Escolha um município, região, GO ou unidade nos filtros, ou troque a referência em “Comparar com”.');
      el.replaceChildren(p); return;
    }
    const tb = document.createElement('table'); tb.className = 'cr-tab';
    const cap = document.createElement('caption'); cap.className = 'sr'; cap.textContent = nome(r) + ' comparado a ' + nomeRef(s);
    const th = document.createElement('thead'), hr = document.createElement('tr');
    [['Indicador'], [nome(r)], [nomeRef(s)], ['Comparação']].forEach(([h]) => { const x = document.createElement('th'); x.textContent = h; hr.append(x); });
    th.append(hr);
    const bd = document.createElement('tbody');
    CI.forEach(([k, lab, f, alvo]) => {
      const a = r[k], b = s[k]; if (!has(a) && !has(b)) return;
      const fm = F[f] || F.text, max = Math.max(Math.abs(a || 0), Math.abs(b || 0)) || 1;
      const tr = document.createElement('tr');
      const t0 = document.createElement('td'); t0.append(lk(lab, () => irPara(alvo), 'Ir ao gráfico'));
      const cel = (v, cls, cod) => {
        const td = document.createElement('td'); td.className = 'cr-c';
        const bar = document.createElement('span'); bar.className = 'cr-b ' + cls + (has(v) && v < 0 ? ' neg' : ''); bar.style.width = has(v) ? Math.max(1, Math.abs(v) / max * 100).toFixed(1) + '%' : '0';
        const tx = document.createElement('span'); tx.className = 'cr-v'; tx.dataset.source = 'territorios'; tx.dataset.field = k; tx.dataset.where = 'cod=' + enc(cod); tx.textContent = fm(v);
        td.append(bar, tx); return td;
      };
      // variações (que podem ser negativas) comparam pela diferença em pontos percentuais
      const w = f === 'sig' ? (has(a) && has(b) ? (Math.abs(a - b) < 0.5 ? 'em linha com' : (a > b ? 'acima d' : 'abaixo d')) : null) : cmp(a, b);
      const t3 = document.createElement('td'); t3.className = 'cr-w';
      t3.textContent = !w ? '—' : w === 'em linha com' ? 'em linha' : (w.startsWith('acima') ? 'acima' : 'abaixo');
      if (w && w !== 'em linha com') t3.classList.add(w.startsWith('acima') ? 'up' : 'down');
      tr.append(t0, cel(a, 't', r.cod), cel(b, 'r', s.cod), t3);
      bd.append(tr);
    });
    tb.append(cap, th, bd);
    const lg = document.createElement('div'); lg.className = 'legend';
    [['t', nome(r)], ['r', nomeRef(s)], ['neg', 'barra listrada: valor negativo']].forEach(([c, n]) => { const sp = document.createElement('span'); const i = document.createElement('i'); i.className = 'cr-sw ' + c; sp.append(i, n); lg.append(sp); });
    el.replaceChildren(lg, tb);
  });

  // ===== Onda 3: busca única de território e código curto do recorte =====
  const ABAS = ['visao', 'criativa', 'cultura', 'territorio', 'educacao', 'comparar', 'boletim', 'comousar', 'glossario', 'ficha'];
  const semAc = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  dash.draw('busca-unica', (el) => {
    const all = rowsOf('territorios'); if (!all) { el.replaceChildren(); return; }
    const ord = (x) => NIV.findIndex(([nv]) => nv === x.nivel);
    const itens = all.filter((x) => x.nivel !== 'Estado').sort((a, b) => ord(b) - ord(a) || String(a.nome).localeCompare(String(b.nome), 'pt-BR'))
      .map((x) => ({lab: nome(x) + ' · ' + NIVC[x.nivel], cod: String(x.cod), n: semAc(nome(x)), mun: x.nivel === 'Município'}));
    const porLab = new Map(itens.map((i) => [semAc(i.lab), i.cod]));
    // caixa com lista de sugestões própria (a lista nativa do navegador não abre dentro do painel)
    const inp = document.createElement('input'); inp.type = 'text'; inp.className = 'search'; inp.placeholder = 'Ex.: Sorocaba, Campinas ou GO3';
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list'); inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('aria-controls', 'busca-lista'); inp.setAttribute('aria-describedby', 'busca-msg'); inp.autocomplete = 'off';
    const lista = document.createElement('ul'); lista.id = 'busca-lista'; lista.className = 'bu-lista'; lista.setAttribute('role', 'listbox'); lista.setAttribute('aria-label', 'Territórios encontrados'); lista.hidden = true;
    const msg = document.createElement('span'); msg.id = 'busca-msg'; msg.className = 'busca-msg'; msg.setAttribute('role', 'status');
    let achados = [], ativo = -1;
    const fechar = () => { lista.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); ativo = -1; };
    const escolher = (i) => { fechar(); inp.value = i.lab; msg.textContent = ''; dash.setParams({t: i.cod}); };
    const marcar = () => {
      [...lista.children].forEach((li, j) => li.setAttribute('aria-selected', String(j === ativo)));
      if (ativo >= 0 && lista.children[ativo]) { inp.setAttribute('aria-activedescendant', 'busca-op-' + ativo); lista.children[ativo].scrollIntoView({block: 'nearest'}); } else inp.removeAttribute('aria-activedescendant');
    };
    const sugerir = () => {
      const q = semAc(inp.value);
      if (!q || /^\d/.test(q)) { fechar(); return; }
      achados = itens.filter((i) => i.n.includes(q)).sort((a, b) => (Number(b.n.startsWith(q)) - Number(a.n.startsWith(q))) || (Number(b.mun) - Number(a.mun)) || a.lab.localeCompare(b.lab, 'pt-BR')).slice(0, 12);
      lista.replaceChildren(...achados.map((i, j) => {
        const li = document.createElement('li'); li.id = 'busca-op-' + j; li.setAttribute('role', 'option'); li.textContent = i.lab;
        li.addEventListener('mousedown', (e) => { e.preventDefault(); escolher(i); });
        return li;
      }));
      if (!achados.length) { const li = document.createElement('li'); li.className = 'vazio'; li.textContent = 'Nenhum território com esse nome'; lista.append(li); }
      ativo = achados.length ? 0 : -1; lista.hidden = false; inp.setAttribute('aria-expanded', 'true'); marcar();
    };
    const existe = (c) => !!terr(c);
    const ir = () => {
      const v = inp.value.trim(); if (!v) return;
      const q = semAc(v);
      let c = porLab.get(q);
      if (!c) { const ex = itens.filter((i) => i.n === q); c = (ex.find((i) => i.mun) || ex[0] || {}).cod; }
      if (!c) { const pa = itens.filter((i) => i.n.includes(q)); if (pa.length === 1) c = pa[0].cod; else { msg.textContent = pa.length ? pa.length + ' territórios contêm esse nome: escolha um na lista.' : 'Nenhum território com esse nome.'; return; } }
      dash.setParams({t: c});
    };
    inp.addEventListener('input', sugerir);
    inp.addEventListener('focus', () => { if (inp.value) sugerir(); });
    inp.addEventListener('blur', () => setTimeout(fechar, 150));
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (lista.hidden) sugerir(); else if (achados.length) { ativo = (ativo + 1) % achados.length; marcar(); } }
      else if (e.key === 'ArrowUp' && achados.length && !lista.hidden) { e.preventDefault(); ativo = (ativo - 1 + achados.length) % achados.length; marcar(); }
      else if (e.key === 'Escape') fechar();
      else if (e.key === 'Enter') { e.preventDefault(); if (!lista.hidden && ativo >= 0 && achados[ativo]) escolher(achados[ativo]); else { fechar(); ir(); } }
    });
    const wrap = document.createElement('div'); wrap.className = 'bu-wrap'; wrap.append(inp, lista);
    el.replaceChildren(wrap, msg);
  });
  dash.draw('codigo-recorte', (el) => {
    const r = terr(); if (!r) { el.replaceChildren(); return; }
    const ref = REF(), cod = String(r.cod) + (ref !== '35' ? '/' + ref : '');
    const lab = document.createElement('span'); lab.className = 'nl'; lab.textContent = 'Código deste recorte';
    const c = document.createElement('code'); c.dataset.source = 'territorios'; c.dataset.field = 'cod'; c.dataset.where = 'cod=' + enc(r.cod); c.textContent = cod;
    const st = document.createElement('span'); st.className = 'busca-msg'; st.setAttribute('role', 'status');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Copiar código';
    b.addEventListener('click', async () => {
      const t = document.querySelector('.tab[aria-selected="true"]'), full = cod + (t && t.dataset.tab !== 'visao' ? '#' + t.dataset.tab : '');
      try { await navigator.clipboard.writeText(full); st.textContent = 'Copiado: ' + full + '. Cole na busca para voltar a este recorte e aba.'; }
      catch (e) { st.textContent = 'Copie à mão: ' + full; }
    });
    el.replaceChildren(lab, c, b, st);
  });

  // ===== Títulos que dizem o achado (auditoria UX, seção 4); o título descritivo fica abaixo, menor =====
  const tt = (el, parts) => (parts ? put(el, parts) : el.replaceChildren());
  dash.draw('tt-seg', (el) => {
    const rows = rowsOf('segmentos'); if (!rows) return tt(el);
    const t = T(), ano = Number(dash.params().sega ?? 2024);
    const m = rows.filter((x) => String(x.cod) === t && x.ano === ano && (x.emp || 0) > 0);
    if (!m.length) return tt(el);
    const tot = m.reduce((s, x) => s + x.emp, 0), a = m.reduce((p, x) => (x.emp > p.emp ? x : p), m[0]);
    tt(el, [a.segmento + ' lidera o emprego criativo, com ' + F.pct1(a.emp / tot * 100) + ' do total em ' + ano]);
  });
  dash.draw('tt-serie', (el) => {
    const r = byT('serie'); if (!r) return tt(el);
    const a = r.find((x) => x.ano === 2022 && has(x.cri_emp)), b = r.find((x) => x.ano === 2024 && has(x.cri_emp));
    if (!a || !b || !a.cri_emp) return tt(el);
    const v = (b.cri_emp / a.cri_emp - 1) * 100;
    tt(el, [Math.abs(v) < 1 ? 'Emprego criativo estável de 2022 a 2024' : 'Emprego criativo ' + (v > 0 ? 'cresceu ' : 'caiu ') + N1.format(Math.abs(v)) + '% de 2022 a 2024']);
  });
  dash.draw('tt-rou', (el) => {
    const r = byT('rouanet'); if (!r) return tt(el);
    const tot = r.filter((x) => x.ano <= 2025).reduce((q, x) => q + (x.captado || 0), 0);
    tt(el, [tot > 0 ? F.brlc(tot) + ' captados pela Lei Rouanet de 2019 a 2025' : 'Nenhuma captação pela Lei Rouanet de 2019 a 2025']);
  });
  dash.draw('tt-pnab', (el) => {
    const r = byT('pnab'); if (!r) return tt(el);
    const x = r.find((q) => q.esfera === 'Prefeituras');
    if (!x || (!x.valor_c1 && !x.valor_c2)) return tt(el, ['Prefeituras sem adesão aos ciclos 1 e 2 da PNAB']);
    if (has(x.exec_pct_c1)) return tt(el, ['Prefeituras executaram ', mk('pnab', 'exec_pct_c1', T(), F.pct1(x.exec_pct_c1), 'esfera=Prefeituras'), ' do Ciclo 1 da PNAB']);
    tt(el);
  });
  dash.draw('tt-tri', (el) => {
    const r = rowsOf('triangulo'); if (!r) return tt(el);
    const m = r.find((x) => String(x.cod) === T() && String(x.base).startsWith('Emprego'));
    if (!m || !m.nucleo || !has(m.comp_incorporados)) return tt(el);
    tt(el, [mk('triangulo', 'comp_incorporados', T(), F.pct1(m.comp_incorporados), 'base=' + enc(m.base)), ' dos profissionais criativos trabalham fora dos setores criativos']);
  });
  dash.draw('tt-intens', (el) => {
    const loc = rowsOf('intens_setor_mun'); if (!loc) return tt(el);
    const t = T(), a = loc.find((x) => String(x.cod) === t && String(x.setor) === 'TOTAL'), b = loc.find((x) => String(x.cod) === REF() && String(x.setor) === 'TOTAL');
    if (!a || !has(a.rais_int)) return tt(el);
    const parts = [mk('intens_setor_mun', 'rais_int', t, F.pct1(a.rais_int), 'setor=TOTAL'), ' dos empregados formais dos setores criativos estão em ocupações criativas'];
    if (b && t !== REF() && has(b.rais_int)) parts.push(' (' + refNome(terr(REF())) + ': ', mk('intens_setor_mun', 'rais_int', REF(), F.pct1(b.rais_int), 'setor=TOTAL'), ')');
    tt(el, parts);
  });
  dash.draw('tt-empg', (el) => {
    const r = byT('empresas_grupo'); if (!r || !r.length) return tt(el);
    const top = r.reduce((p, x) => ((x.ativas || 0) > (p.ativas || 0) ? x : p), r[0]);
    if (!top.ativas || !EG[top.g - 1]) return tt(el);
    tt(el, [EG[top.g - 1] + ' reúne ', mk('empresas_grupo', 'part_pct', T(), F.pct1(top.part_pct), 'g=' + top.g), ' das empresas criativas']);
  });
  dash.draw('tt-gasto', (el) => {
    const r = byT('gasto_hist'); if (!r) return tt(el);
    const p = r.filter((x) => x.esfera === 'Prefeituras' && has(x.cult_pc_real)), a = p.find((x) => x.ano === 2014), b = p.find((x) => x.ano === 2025);
    if (!a || !b || !a.cult_pc_real) return tt(el);
    const v = (b.cult_pc_real / a.cult_pc_real - 1) * 100;
    tt(el, ['Gasto das prefeituras com cultura por habitante ' + (Math.abs(v) < 1 ? 'estável' : (v > 0 ? 'subiu ' : 'caiu ') + N0.format(Math.abs(v)) + '%') + ' em termos reais de 2014 a 2025']);
  });
  dash.draw('tt-cxg', (el) => {
    const r = byT('comex_grupos'); if (!r) return tt(el);
    const g = r.filter((x) => x.ano === 2025 && (x.export || 0) > 0).sort((a, b) => b.export - a.export);
    tt(el, [g.length ? g[0].grupo + ' lidera as exportações de bens criativos' : 'Sem exportação de bens criativos em 2025']);
  });
  dash.draw('tt-infra', (el) => {
    const r = byT('infra'); if (!r) return tt(el);
    const at = r.find((x) => x.item === 'Ateliê de artes'); if (!at) return tt(el);
    tt(el, [mk('infra', 'pct', T(), F.pct1(at.pct), 'item=' + enc(at.item)), ' das escolas públicas têm ateliê de artes']);
  });
  dash.draw('tt-gov', (el) => {
    const r = byT('governanca'); if (!r || !r[0]) return tt(el);
    const x = r[0], tr = terr();
    if (tr && tr.nivel === 'Município') { const n = ['snc_conselho_lei', 'snc_plano_vigente', 'snc_fundo_lei'].filter((k) => (x[k] || 0) >= 100).length; return tt(el, [n === 3 ? 'O município comprova Conselho, Plano e Fundo de cultura' : 'O município comprova ' + n + ' de 3 componentes do “CPF da cultura”']); }
    tt(el, [mk('governanca', 'snc_plano_vigente', T(), F.pct1(x.snc_plano_vigente)), ' dos municípios têm plano de cultura vigente comprovado']);
  });
  dash.draw('tt-idpec', (el) => {
    const r = terr(); if (!r || !has(r.idpec)) return tt(el);
    const D = [['d1_capacidades_humanas', 'capacidades humanas'], ['d2_atratividade_conectividade', 'atratividade e conectividade'], ['d3_ambiente_cultural_empreend', 'ambiente cultural e empreendedorismo']].filter(([k]) => has(r[k])).sort((a, b) => r[a[0]] - r[b[0]]);
    if (!D.length) return tt(el);
    tt(el, ['Dimensão mais frágil: ' + D[0][1] + ' (', mk('territorios', D[0][0], r.cod, F.d1(r[D[0][0]])), ' de 100)']);
  });
  dash.draw('tt-ifdm', (el) => {
    const r = byT('ifdm'); if (!r || !r.length) return tt(el);
    const x = r.reduce((p, q) => (q.ano > p.ano ? q : p), r[0]);
    if (!has(x.ifdm_geral)) return tt(el);
    const g = x.ifdm_geral;
    tt(el, ['IFDM de ', mk('ifdm', 'ifdm_geral', T(), F.d3(g), 'ano=' + x.ano), ' em ' + x.ano + ': desenvolvimento ' + (g >= 0.8 ? 'alto' : g >= 0.6 ? 'moderado' : g >= 0.4 ? 'regular' : 'baixo')]);
  });

  // ===== Filtros com busca por digitação (Recorte Senac, Recorte IBGE e Comparar com) =====
  // caixa que funciona como lista (abre ao clicar) e como busca (filtra ao digitar as letras iniciais)
  const combo = (el, cfg) => {
    const all = (cfg.vazio ? [{...cfg.vazio, vz: true}] : []).concat(cfg.items).map((i) => ({...i, n: semAc(i.lab)}));
    const atual = all.find((i) => i.cod === cfg.value) || all[0];
    const inp = document.createElement('input'); inp.type = 'text'; inp.className = 'search cb-in'; inp.autocomplete = 'off'; inp.placeholder = 'Digite para buscar';
    inp.value = atual ? atual.lab : '';
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list'); inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('aria-controls', cfg.id + '-lista'); inp.setAttribute('aria-label', cfg.label);
    const lista = document.createElement('ul'); lista.id = cfg.id + '-lista'; lista.className = 'bu-lista'; lista.setAttribute('role', 'listbox'); lista.setAttribute('aria-label', cfg.label); lista.hidden = true;
    let achados = [], ativo = -1;
    const fechar = (restaurar) => { lista.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); ativo = -1; if (restaurar && atual) inp.value = atual.lab; };
    const marcar = () => {
      [...lista.children].forEach((li, j) => li.setAttribute('aria-selected', String(j === ativo)));
      if (ativo >= 0 && lista.children[ativo]) { inp.setAttribute('aria-activedescendant', cfg.id + '-op-' + ativo); lista.children[ativo].scrollIntoView({block: 'nearest'}); } else inp.removeAttribute('aria-activedescendant');
    };
    const escolher = (i) => { fechar(false); inp.value = i.lab; if (i.cod !== cfg.value) cfg.pick(i.cod); };
    // ordem: nome que começa pelo texto, depois palavra que começa pelo texto, depois o texto em qualquer posição
    const nivel = (i, q) => i.n.startsWith(q) ? 0 : i.n.split(/[\s\-–·/()]+/).some((w) => w.startsWith(q)) ? 1 : i.n.includes(q) ? 2 : 9;
    const mostrar = (q) => {
      achados = !q ? all : all.filter((i) => !i.vz).map((i, k) => ({i, k, s: nivel(i, q)})).filter((o) => o.s < 9).sort((a, b) => a.s - b.s || a.k - b.k).map((o) => o.i);
      lista.replaceChildren(...achados.map((i, j) => {
        const li = document.createElement('li'); li.id = cfg.id + '-op-' + j; li.setAttribute('role', 'option'); li.textContent = i.lab;
        if (i === atual) li.classList.add('atual');
        li.addEventListener('mousedown', (e) => { e.preventDefault(); escolher(i); });
        return li;
      }));
      if (!achados.length) { const li = document.createElement('li'); li.className = 'vazio'; li.textContent = 'Nada encontrado com esse nome'; lista.append(li); }
      ativo = !achados.length ? -1 : (!q ? Math.max(0, achados.indexOf(atual)) : 0);
      lista.hidden = false; inp.setAttribute('aria-expanded', 'true'); marcar();
    };
    inp.addEventListener('focus', () => { inp.select(); mostrar(''); });
    inp.addEventListener('input', () => mostrar(semAc(inp.value)));
    inp.addEventListener('blur', () => setTimeout(() => fechar(true), 150));
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (lista.hidden) mostrar(''); else if (achados.length) { ativo = (ativo + 1) % achados.length; marcar(); } }
      else if (e.key === 'ArrowUp' && achados.length && !lista.hidden) { e.preventDefault(); ativo = (ativo - 1 + achados.length) % achados.length; marcar(); }
      else if (e.key === 'Escape') { fechar(true); inp.select(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (!lista.hidden && ativo >= 0 && achados[ativo]) escolher(achados[ativo]); }
    });
    const wrap = document.createElement('div'); wrap.className = 'bu-wrap'; wrap.append(inp, lista);
    el.replaceChildren(wrap);
  };
  const nomeC = (x) => String(x.nome).replace(/^RGI(nt)? /, '');
  const deNivel = (nv) => (rowsOf('territorios') || []).filter((x) => x.nivel === nv);
  const alfa = (a, b) => nomeC(a).localeCompare(nomeC(b), 'pt-BR');
  const opc = (x) => ({lab: nomeC(x), cod: String(x.cod)});
  const munsDe = (cod) => {
    const c = String(cod), m = deNivel('Município');
    if (c === '35') return m;
    const k = {4: 'cod_rgint', 6: 'cod_rgi', 3: 'cod_go', 5: 'cod_un'}[c.length];
    return k ? m.filter((x) => String(x[k]) === c) : m.filter((x) => String(x.cod) === c);
  };
  const ordGO = (x) => (String(x.cod) === '900' ? 999 : Number(x.cod));
  const sem = (el) => { if (!rowsOf('territorios')) { el.replaceChildren(); return true; } return false; };
  dash.draw('cb-go', (el) => {
    if (sem(el)) return; const r = terr();
    combo(el, {id: 'cb-go', label: 'Gerência de Operações do Senac SP', items: deNivel('GO Senac').sort((a, b) => ordGO(a) - ordGO(b)).map(opc), value: r && r.cod_go ? String(r.cod_go) : '', vazio: {lab: 'Todas (Estado de SP)', cod: ''}, pick: (c) => dash.setParams({t: c || '35'})});
  });
  dash.draw('cb-un', (el) => {
    if (sem(el)) return; const r = terr(), g = r && r.cod_go ? String(r.cod_go) : null;
    combo(el, {id: 'cb-un', label: 'Unidade Senac', items: deNivel('Unidade Senac').filter((x) => !g || String(x.cod_go) === g).sort(alfa).map(opc), value: r && r.cod_un ? String(r.cod_un) : '', vazio: {lab: g ? 'Todas da GO' : 'Todas', cod: ''}, pick: (c) => dash.setParams({t: c || g || '35'})});
  });
  dash.draw('cb-mun-senac', (el) => {
    if (sem(el)) return; const t = T(), r = terr(t);
    const scope = r && r.cod_un ? String(r.cod_un) : (r && r.cod_go ? String(r.cod_go) : '35'), it = munsDe(scope).sort(alfa).map(opc);
    combo(el, {id: 'cb-mun-senac', label: 'Município da área de atuação da unidade', items: it, value: t.length === 7 ? t : '', vazio: {lab: it.length === 1 ? 'Todos (1 município)' : 'Todos (' + it.length + ' municípios)', cod: ''}, pick: (c) => dash.setParams({t: c || scope})});
  });
  dash.draw('cb-rgint', (el) => {
    if (sem(el)) return; const r = terr();
    combo(el, {id: 'cb-rgint', label: 'Região intermediária', items: deNivel('Região intermediária').sort(alfa).map(opc), value: r && r.cod_rgint ? String(r.cod_rgint) : '', vazio: {lab: 'Todas (Estado de SP)', cod: ''}, pick: (c) => dash.setParams({t: c || '35'})});
  });
  dash.draw('cb-rgi', (el) => {
    if (sem(el)) return; const r = terr(), g = r && r.cod_rgint ? String(r.cod_rgint) : null;
    combo(el, {id: 'cb-rgi', label: 'Região imediata', items: deNivel('Região imediata').filter((x) => !g || String(x.cod_rgint) === g).sort(alfa).map(opc), value: r && r.cod_rgi ? String(r.cod_rgi) : '', vazio: {lab: g ? 'Todas da região intermediária' : 'Todas', cod: ''}, pick: (c) => dash.setParams({t: c || g || '35'})});
  });
  dash.draw('cb-mun', (el) => {
    if (sem(el)) return; const t = T(), r = terr(t);
    const scope = r && r.cod_rgi ? String(r.cod_rgi) : (r && r.cod_rgint ? String(r.cod_rgint) : '35'), it = munsDe(scope).sort(alfa).map(opc);
    combo(el, {id: 'cb-mun', label: 'Município', items: it, value: t.length === 7 ? t : '', vazio: {lab: 'Todos (' + it.length + ' municípios)', cod: ''}, pick: (c) => dash.setParams({t: c || scope})});
  });
  dash.draw('cb-ref', (el) => {
    if (sem(el)) return; const r = terr(), sug = [], seen = new Set(['35']);
    const add = (c, pre) => { const x = c ? terr(String(c)) : null; if (!x || seen.has(String(x.cod))) return; seen.add(String(x.cod)); sug.push({lab: 'Sugestão · ' + pre + nomeC(x), cod: String(x.cod)}); };
    if (r) { add(r.cod_rgint, 'região intermediária de '); add(r.cod_rgi, 'região imediata de '); if (String(r.cod_go || '') !== '900') add(r.cod_go, ''); add(r.cod_un, ''); }
    const ordN = (x) => NIV.findIndex(([nv]) => nv === x.nivel);
    const resto = (rowsOf('territorios') || []).filter((x) => x.nivel !== 'Estado' && !seen.has(String(x.cod))).sort((a, b) => ordN(a) - ordN(b) || alfa(a, b)).map((x) => ({lab: nomeC(x) + ' · ' + NIVC[x.nivel], cod: String(x.cod)}));
    combo(el, {id: 'cb-ref', label: 'Território de referência para as comparações', items: [{lab: 'Estado de São Paulo', cod: '35'}, ...sug, ...resto], value: REF(), pick: (c) => dash.setParams({ref: c || '35'})});
  });

  // ===== Regiões Turísticas (Setur-SP, mapa 2025; base inicial que pede validação) =====
  // lista região → municípios, carregada do arquivo regioes_turisticas_sp_2025.csv; cada município é ligado ao cadastro do painel pelo nome
  const RT_DADOS = {"ABCTur - Roteiro da Natureza e da Indústria":["Ribeirão Pires","Rio Grande da Serra","Santo André","São Bernardo do Campo","São Caetano do Sul"],"Circuito das Águas Paulista":["Amparo","Holambra","Jaguariúna","Lindóia","Monte Alegre do Sul","Pedreira","Serra Negra","Socorro","Águas de Lindóia"],"Águas, Cultura e Negócios":["Ibirá","Orindiúva","Palestina","São José do Rio Preto","Uchoa"],"Águas, Sabores e Saberes":["Adolfo","Mendonça","Novo Horizonte","Sales","Ubarana","Urupês"],"Águas Sertanejas":["Barretos","Bebedouro","Colina","Colômbia","Guaraci","Guaíra","Jaborandi","Olímpia","Pirangi","Severínia","Tabapuã","Viradouro"],"Alta Mogiana":["Altinópolis","Cajuru","Luís Antônio","Santa Rosa de Viterbo","São Simão"],"Alto Cafezal":["Garça","Gália","Marília","Ocauçu","Oriente","Pompéia","Vera Cruz","Álvaro de Carvalho"],"Angra Paulista":["Avaré","Bernardino de Campos","Fartura","Ipaussu","Itaporanga","Itaí","Ourinhos","Paranapanema","Piraju","Santa Cruz do Rio Pardo","Taquarituba","Timburi","Águas de Santa Bárbara"],"Bem Viver":["Americana","Campinas","Capivari","Elias Fausto","Hortolândia","Monte Mor","Santa Bárbara d’Oeste","Sumaré"],"Caminhos da Mata Atlântica":["Cajati","Itariri","Juquiá","Miracatu","Pedro de Toledo","Registro","Sete Barras","Tapiraí"],"Caminhos do Tietê":["Arealva","Bariri","Barra Bonita","Bocaina","Borborema","Dois Córregos","Iacanga","Ibitinga","Igaraçu do Tietê","Itapuí","Jaú","Mineiros do Tietê"],"Cavernas da Mata Atlântica":["Apiaí","Barra do Turvo","Eldorado","Guapiara","Itaoca","Jacupiranga"],"Capital":["São Paulo"],"Centro Paulista":["Araraquara","Itápolis","Matão","Motuca","Rincão","Santa Lúcia","Taquaritinga"],"Circuito das Frutas":["Atibaia","Indaiatuba","Itatiba","Itupeva","Jarinu","Jundiaí","Louveira","Morungaba","Valinhos","Vinhedo"],"Circuito das Nações":["Bastos","Florínea","Lucélia","Paraguaçu Paulista","Pedrinhas Paulista","Quatá","Tarumã","Tupã"],"Coração Paulista":["Avaí","Bauru","Lençóis Paulista","Macatuba","Pederneiras","Piratininga"],"Coração do Tietê":["Cafelândia","Guaiçara","Lins","Pongaí","Promissão","Sabino","Uru"],"Costa da Mata Atlântica":["Cubatão","Guarujá","Itanhaém","Mongaguá","Peruíbe","Praia Grande","Santos","São Vicente"],"Cuesta Paulista":["Anhembi","Bofete","Botucatu","Pardinho","Pratânia","São Manuel"],"dos Cânions Paulista":["Bom Sucesso de Itararé","Itapeva","Itararé"],"Encantos da Anhanguera Central":["Araras","Descalvado","Leme","Pirassununga","Porto Ferreira","Santa Cruz das Palmeiras","Tambaú"],"Entre Rios":["Aparecida d’Oeste","Jales","Nova Canaã Paulista","Paranapuã","Santa Albertina","Santa Clara d’Oeste","Santa Fé do Sul","Santa Rita d’Oeste","Santana da Ponte Pensa","São João das Duas Pontes","Três Fronteiras","Turmalina"],"Entre Rios, Serras e Cafés":["Aguaí","Águas da Prata","Caconde","Casa Branca","Divinolândia","Espírito Santo do Pinhal","Santo Antônio do Jardim","São João da Boa Vista","São José do Rio Pardo","São Sebastião da Grama","Tapiratiba","Vargem Grande do Sul"],"Entre Serras e Águas":["Bom Jesus dos Perdões","Bragança Paulista","Igaratá","Joanópolis","Mairiporã","Nazaré Paulista","Pedra Bela","Pinhalzinho","Piracaia","Tuiuti","Vargem"],"História & Aventuras":["Araçoiaba da Serra","Iperó","Salto de Pirapora","Sorocaba","Votorantim"],"Lagamar":["Cananéia","Ilha Comprida","Iguape","Pariquera-Açu"],"Lagos do Rio Grande":["Batatais","Franca","Igarapava","Miguelópolis","Nuporanga","Patrocínio Paulista","Pedregulho","Ribeirão Corrente","Rifaina"],"Litoral Norte de São Paulo":["Bertioga","Caraguatatuba","Ilhabela","São Sebastião","Ubatuba"],"Mananciais, Aventura, Artes e Negócios":["Cotia","Embu das Artes","Embu-Guaçu","Ibiúna","Itapecerica da Serra","Juquitiba","São Lourenço da Serra","Vargem Grande Paulista"],"Mantiqueira Paulista":["Campos do Jordão","Monteiro Lobato","Pindamonhangaba","Santo Antônio do Pinhal","São José dos Campos"],"Maravilhas do Rio Grande":["Cardoso","Fernandópolis","Guarani d’Oeste","Indiaporã","Macedônia","Ouroeste","Pedranópolis","Populina","Riolândia","Valentim Gentil","Votuporanga"],"Nascentes do Tietê":["Arujá","Guararema","Guarulhos","Itaquaquecetuba","Mogi das Cruzes","Poá","Santa Isabel"],"Negócios e Cultura":["Caieiras","Cajamar","Carapicuíba","Franco da Rocha","Jandira","Osasco"],"Pantanal Paulista":["Andradina","Bento de Abreu","Castilho","Ilha Solteira","Itapura","Mirandópolis","Murutinga do Sul","Pereira Barreto","Rubiácea","Sud Mennucci","Suzanápolis","Valparaíso"],"Pontal Paulista":["Anhumas","Estrela do Norte","Euclides da Cunha Paulista","Mirante do Paranapanema","Narandiba","Pirapozinho","Rosana","Sandovalina","Teodoro Sampaio"],"Raízes do Campo":["Brodowski","Cravinhos","Guariba","Jaboticabal","Mococa","Monte Alto","Pitangueiras","Ribeirão Preto","Santa Cruz da Esperança","Serrana","Sertãozinho"],"Raízes do Interior Paulista":["Boituva","Cerquilho","Laranjal Paulista","Pereiras","Porangaba","Tatuí","Torre de Pedra"],"Rios do Vale":["Caçapava","Jacareí","Natividade da Serra","Paraibuna","Redenção da Serra","São Luiz do Paraitinga","Taubaté"],"Roteiro dos Bandeirantes":["Araçariguama","Itu","Pirapora do Bom Jesus","Porto Feliz","Salto","Santana de Parnaíba","São Roque","Tietê"],"Serra do Itaqueri":["Brotas","Charqueada","Corumbataí","Dourado","Itirapina","Limeira","Piracicaba","Rio Claro","Santa Maria da Serra","São Carlos","São Pedro","Águas de São Pedro"],"Sol do Oeste":["Adamantina","Caiabu","Dracena","Flora Rica","Martinópolis","Ouro Verde","Panorama","Paulicéia","Presidente Epitácio","Presidente Prudente","Rancharia","Santo Anastácio","Santo Expedito","Álvares Machado"],"Tietê Vivo":["Alto Alegre","Barbosa","Bilac","Birigui","Buritama","Floreal","Gabriel Monteiro","Gastão Vidigal","Lourdes","Luiziânia","Macaubal","Monções","Santo Antônio do Aracanguá","Zacarias"],"Trilhos e Trilhas da Baixa Mogiana":["Conchal","Mogi Mirim"],"Vale da Fé":["Aparecida","Cachoeira Paulista","Cunha","Guaratinguetá","Lorena","Piquete","Potim","Roseira","Tremembé"],"Vale Histórico":["Areias","Bananal","Cruzeiro","Lavrinhas","Queluz","São José do Barreiro","Silveiras"],"Veredas da Mata Atlântica":["Angatuba","Campina do Monte Alegre","Capão Bonito","Itapetininga","Piedade","Pilar do Sul","Sarapuí","São Miguel Arcanjo"]};
  const CTB = '#005594';
  const chaveNome = (s) => semAc(s).replace(/[’'`´]/g, '').replace(/[-\s]+/g, ' ').trim();
  let rtIdx = null, rtSrc = null;
  const rtMapa = () => {
    const all = rowsOf('territorios'); if (!all) return null;
    if (rtSrc === all) return rtIdx;
    const porNomeMun = new Map(all.filter((x) => x.nivel === 'Município').map((x) => [chaveNome(x.nome), x]));
    const munReg = new Map(), regs = [], falta = [];
    Object.entries(RT_DADOS).forEach(([reg, nomes]) => {
      const ms = [];
      nomes.forEach((n) => { const x = porNomeMun.get(chaveNome(n)); if (x) { munReg.set(String(x.cod), reg); ms.push(x); } else falta.push(n + ' (' + reg + ')'); });
      const soma = (k) => ms.reduce((s, x) => s + (has(x[k]) ? x[k] : 0), 0);
      regs.push({nome: reg, muns: ms.sort((a, b) => (b.pop_censo || 0) - (a.pop_censo || 0)), listados: nomes.length, pop: soma('pop_censo'), cri: soma('cri_emp'), tot: soma('tot_emp')});
    });
    regs.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    rtIdx = {munReg, regs, porNome: new Map(regs.map((r) => [r.nome, r])), ord: new Map(regs.map((r, i) => [r.nome, i])), falta, nMun: all.filter((x) => x.nivel === 'Município').length};
    rtSrc = all;
    return rtIdx;
  };
  // região em foco: a escolhida na lista; senão, a do município selecionado
  const rtFoco = () => {
    const M = rtMapa(); if (!M) return null;
    const p = String(dash.params().rt ?? '');
    if (p && M.porNome.has(p)) return M.porNome.get(p);
    const t = T();
    return t.length === 7 && M.munReg.has(t) ? M.porNome.get(M.munReg.get(t)) : null;
  };
  // municípios turísticos do território selecionado (para regiões, GOs e unidades)
  const rtNoTerr = () => { const M = rtMapa(); if (!M) return {muns: [], regs: []}; const ms = munsDe(T()); const tur = ms.filter((x) => M.munReg.has(String(x.cod))); return {total: ms.length, muns: tur, regs: [...new Set(tur.map((x) => M.munReg.get(String(x.cod))))].map((n) => M.porNome.get(n))}; };
  const rtAlvo = () => { const f = rtFoco(); if (f) return {muns: f.muns, rotulo: f.nome}; const z = rtNoTerr(); return {muns: z.muns, rotulo: null}; };
  const partCri = (ms) => { const c = ms.reduce((s, x) => s + (has(x.cri_emp) ? x.cri_emp : 0), 0), t = ms.reduce((s, x) => s + (has(x.tot_emp) ? x.tot_emp : 0), 0); return {c, p: t > 0 ? c / t * 100 : null}; };
  const td = (v, cls) => { const e = document.createElement('td'); e.textContent = v; if (cls) e.className = cls; return e; };
  // gasto das prefeituras com cultura por habitante na região (2025): soma do gasto ÷ soma da população do mesmo ano
  const gastoReg = (ms) => { let g = 0, p = 0, n = 0; ms.forEach((x) => { if (!has(x.gc_mun_2025)) return; n++; g += x.gc_mun_2025; p += has(x.gc_mun_pc_2025) && x.gc_mun_pc_2025 > 0 ? x.gc_mun_2025 / x.gc_mun_pc_2025 : (x.pop_censo || 0); }); return {pc: p > 0 ? g / p : null, total: g, n}; };
  // CPF da cultura (Conselho, Plano e Fundo) comprovado no Sistema Nacional de Cultura
  let gvIdx = null, gvSrc = null;
  const govM = (cod) => { const r = rowsOf('governanca'); if (!r) return undefined; if (gvSrc !== r) { gvIdx = new Map(r.map((x) => [String(x.cod), x])); gvSrc = r; } return gvIdx.get(String(cod)) || null; };
  const CPFK = ['snc_conselho_lei', 'snc_plano_vigente', 'snc_fundo_lei'];
  const cpf = (cod) => { const g = govM(cod); if (!g) return null; return {n: CPFK.filter((k) => (g[k] || 0) >= 100).length, d: CPFK.filter((k) => g[k] === 50).length}; };
  const cpfTxt = (c) => !c ? '—' : c.n === 3 ? 'Completo' : c.n + ' de 3' + (c.d ? ' (+' + c.d + ' só declarado)' : '');
  let cpfAberto = null;
  const cpfReg = (ms) => { const cs = ms.map((x) => cpf(x.cod)).filter(Boolean); return {comp: cs.filter((c) => c.n === 3).length, algum: cs.filter((c) => c.n > 0).length, n: cs.length}; };
  // presença Senac: unidades cuja área de atuação inclui os municípios da região
  const senacReg = (ms) => {
    const pt = ms.reduce((s, x) => s + (x.pop_censo || 0), 0), g = new Map();
    ms.forEach((x) => {
      const cap = String(x.cod_go) === '900', k = cap ? 'cap' : (x.cod_un ? String(x.cod_un) : 'fora');
      if (!g.has(k)) g.set(k, {un: cap ? 'Unidades em São Paulo-SP' : (x.unidade || 'Fora das áreas de atuação'), go: cap ? 'GO1, GO2 e GO3' : (x.go || '—'), fora: k === 'fora', n: 0, pop: 0, muns: []});
      const o = g.get(k); o.n++; o.pop += x.pop_censo || 0; o.muns.push(x.nome);
    });
    return [...g.values()].map((o) => ({...o, pm: ms.length ? o.n / ms.length * 100 : 0, pp: pt ? o.pop / pt * 100 : 0})).sort((a, b) => a.fora - b.fora || b.n - a.n || b.pop - a.pop);
  };
  const senacTop = (ms) => senacReg(ms).filter((o) => !o.fora)[0] || null;

  dash.draw('tur-regiao', (el) => {
    const M = rtMapa(); if (!M) return el.replaceChildren();
    const f = rtFoco(), r = terr();
    if (f) { el.textContent = f.nome; return; }
    if (r && r.nivel === 'Município') { const s = document.createElement('span'); s.className = 'na'; s.textContent = 'Não integra nenhuma região turística desta base'; el.replaceChildren(s); return; }
    const n = r && r.nivel === 'Estado' ? M.regs.length : rtNoTerr().regs.length;
    el.textContent = N0.format(n) + (n === 1 ? ' região' : ' regiões');
  });
  dash.draw('tur-regiao-s', (el) => {
    const M = rtMapa(); if (!M) return el.replaceChildren();
    const f = rtFoco(), r = terr();
    if (f) { el.textContent = dash.params().rt ? 'Escolhida na lista' : 'Região do município selecionado'; return; }
    el.textContent = r && r.nivel === 'Estado' ? 'No mapa de 2025 da Setur-SP' : 'Com municípios no território selecionado';
  });
  dash.draw('tur-n', (el) => {
    const M = rtMapa(); if (!M) return el.replaceChildren();
    const f = rtFoco(), r = terr();
    if (f) { el.textContent = N0.format(f.muns.length); return; }
    if (r && r.nivel === 'Estado') { el.textContent = N0.format(M.munReg.size); return; }
    const z = rtNoTerr(); el.textContent = N0.format(z.muns.length) + ' de ' + N0.format(z.total);
  });
  dash.draw('tur-n-s', (el) => {
    const M = rtMapa(); if (!M) return el.replaceChildren();
    const f = rtFoco(), r = terr();
    el.textContent = f ? 'na região em foco' : (r && r.nivel === 'Estado' ? 'de ' + N0.format(M.nMun) + ' municípios paulistas' : 'municípios do território integram regiões turísticas');
  });
  dash.draw('tur-pop', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(); el.textContent = a.muns.length ? F.int(a.muns.reduce((s, x) => s + (x.pop_censo || 0), 0)) : '—';
  });
  dash.draw('tur-cri', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(); el.textContent = a.muns.length ? F.int(partCri(a.muns).c) : '—';
  });
  dash.draw('tur-cri-s', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(), q = partCri(a.muns), sp = terr('35');
    if (!a.muns.length || !has(q.p)) return el.replaceChildren();
    el.textContent = F.pct2(q.p) + ' do emprego formal' + (sp && has(sp.cri_part_emp) ? ' · Estado: ' + F.pct2(sp.cri_part_emp) : '');
  });

  // ---------- setores criativos que podem apoiar ou complementar o turismo ----------
  // segmentos FIRJAN com papel direto na experiência do visitante; medidos por estabelecimentos (sem sigilo), 2024
  const SEG_TUR = [
    [/patrim/i, 'roteiros de patrimônio, museus e mediação cultural para o visitante'],
    [/express/i, 'artesanato, festas e saberes locais que dão identidade ao destino'],
    [/m[uú]sica/i, 'programação musical e eventos que atraem e prolongam a estada'],
    [/c[eê]nic/i, 'espetáculos, festivais e animação cultural do destino'],
    [/audiovis/i, 'imagem do destino: vídeo, fotografia e produções no território'],
    [/design/i, 'produtos e lembranças com identidade local, sinalização e ambientação'],
    [/moda/i, 'moda e acessórios com referência local para o comércio turístico'],
    [/publicid|marketing/i, 'promoção do destino e comunicação digital dos roteiros'],
    [/arquit/i, 'requalificação de espaços, hospedagem e equipamentos turísticos'],
    [/editorial/i, 'guias, publicações e narrativas sobre o território'],
  ];
  const papelTur = (s) => { const m = SEG_TUR.find(([re]) => re.test(String(s))); return m ? m[1] : null; };
  const segTur = (ms) => {
    const rows = rowsOf('segmentos'); if (!rows || !ms.length) return null;
    const ids = new Set(ms.map((x) => String(x.cod))), R = new Map(), S = new Map();
    const add = (m, x) => { const o = m.get(x.segmento) || {ul: 0, emp: 0}; o.ul += x.ul || 0; o.emp += x.emp || 0; m.set(x.segmento, o); };
    rows.forEach((x) => { if (x.ano !== 2024) return; if (ids.has(String(x.cod))) add(R, x); else if (String(x.cod) === '35') add(S, x); });
    const tr = [...R.values()].reduce((s, o) => s + o.ul, 0), ts = [...S.values()].reduce((s, o) => s + o.ul, 0);
    if (!tr || !ts) return [];
    return [...S.keys()].filter((k) => papelTur(k)).map((k) => {
      const r = R.get(k) || {ul: 0, emp: 0}, s = S.get(k), ql = s.ul ? (r.ul / tr) / (s.ul / ts) : null;
      const tipo = r.ul === 0 ? 'criar' : (ql >= 1.1 && r.ul >= 5 ? 'base' : ql < 0.9 ? 'estimular' : 'linha');
      return {seg: k, ul: r.ul, emp: r.emp, ql, papel: papelTur(k), tipo, part: r.ul / tr * 100, partSp: s.ul / ts * 100};
    }).sort((a, b) => ({base: 0, linha: 1, estimular: 2, criar: 3}[a.tipo] - {base: 0, linha: 1, estimular: 2, criar: 3}[b.tipo]) || (a.tipo === 'base' ? b.ql - a.ql : b.ul - a.ul));
  };
  const listaE = (l) => l.length <= 1 ? (l[0] || '') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1];
  // texto corrido da região em foco: quem é, economia criativa, cultura, Senac e oportunidades
  const textoRegiao = (f, r, M, sp) => {
    const n = f.muns.length, pop = f.muns.reduce((s, x) => s + (x.pop_censo || 0), 0);
    const doMun = r && r.nivel === 'Município' && M.munReg.get(String(r.cod)) === f.nome && !dash.params().rt;
    const outros = f.muns.filter((x) => !r || String(x.cod) !== String(r.cod)).slice(0, 3).map((x) => x.nome);
    const t = [];
    if (n === 1) t.push('A região turística ' + f.nome + ' corresponde a um único município, ' + f.muns[0].nome + ', com ' + F.int(pop) + ' habitantes. ');
    else t.push((doMun ? nome(r) + ' faz parte da região turística ' + f.nome + ', que reúne ' : 'A região turística ' + f.nome + ' reúne ') + N0.format(n) + ' municípios e ' + F.int(pop) + ' habitantes' + (outros.length ? (doMun ? ', ao lado de ' : ', entre eles ') + listaE(outros) + (n - 1 > outros.length ? ' e outros' : '') : '') + '. ');
    const q = partCri(f.muns);
    if (has(q.p)) { const w = sp ? cmp(q.p, sp.cri_part_emp) : null; t.push('A economia criativa ocupa ' + F.int(q.c) + ' trabalhadores com carteira assinada, ' + F.pct2(q.p) + ' do emprego formal da região' + (w ? ', ' + daMedia(w) + ' (' + F.pct2(sp.cri_part_emp) + ')' : '') + '. '); }
    const gq = gastoReg(f.muns), cq = cpfReg(f.muns);
    if (has(gq.pc)) {
      const w = sp ? cmp(gq.pc, sp.gc_mun_pc_2025) : null;
      let s = 'Na política cultural, as prefeituras aplicaram ' + F.brl2(gq.pc) + ' por habitante em 2025' + (w ? ', ' + (w === 'em linha com' ? 'em linha com' : w + 'a') + ' média das prefeituras paulistas' : '');
      if (cq.n) s += cq.comp === cq.n ? ', e todos os municípios comprovam o CPF da cultura completo' : cq.comp === 0 ? ', mas nenhum município comprova o CPF da cultura completo, o que restringe o acesso a repasses fundo a fundo' : '; ' + N0.format(cq.comp) + ' de ' + N0.format(cq.n) + ' municípios comprovam o CPF da cultura completo';
      t.push(s + '. ');
    }
    const l = senacReg(f.muns).filter((o) => !o.fora), o = l[0];
    if (!o) t.push('Nenhum município da região está nas áreas de atuação das unidades Senac. ');
    else if (l.length === 1) t.push('No Senac, a região é atendida por ' + o.un + ' (' + o.go + ')' + (o.pm < 100 ? ', que cobre ' + F.pct1(o.pm) + ' dos municípios' : ', que cobre todos os municípios') + '. ');
    else t.push('No Senac, ' + N0.format(l.length) + ' unidades atuam na região, e ' + o.un + ' (' + o.go + ') tem a maior presença, com ' + F.pct1(o.pm) + ' dos municípios e ' + F.pct1(o.pp) + ' da população. ');
    const sg = segTur(f.muns);
    if (sg && sg.length) {
      const b = sg.filter((x) => x.tipo === 'base').slice(0, 3), e = sg.filter((x) => x.tipo === 'estimular' || x.tipo === 'criar').slice(0, 3);
      let s = 'Roteiros e governança turística compartilhados abrem espaço para ofertas em rede';
      if (b.length) s += ': ' + listaE(b.map((x) => x.seg)) + (b.length === 1 ? ' já tem' : ' já têm') + ' presença acima do Estado e ' + (b.length === 1 ? 'pode' : 'podem') + ' sustentar a experiência do visitante';
      if (e.length) s += (b.length ? ', enquanto ' : ': ') + listaE(e.map((x) => x.seg)) + (e.length === 1 ? ' aparece' : ' aparecem') + ' pouco e ' + (e.length === 1 ? 'pode' : 'podem') + ' ser ' + (e.length === 1 ? 'estimulado' : 'estimulados') + ' para completar a oferta';
      t.push(s + '. O quadro “Setores criativos e turismo”, abaixo, detalha o papel de cada um.');
    } else t.push('Roteiros e governança turística compartilhados abrem espaço para ofertas em rede com os municípios vizinhos.');
    return t;
  };
  dash.draw('tur-seg-t', (el) => { if (!rtMapa()) return el.replaceChildren(); const f = rtFoco(); el.textContent = 'Setores criativos e turismo' + (f ? ' na região ' + f.nome : ' nos municípios turísticos do território'); });
  dash.draw('tur-seg', (tb) => {
    if (!rtMapa()) return tb.replaceChildren();
    const a = rtAlvo(), l = segTur(a.muns);
    if (!l) return tb.replaceChildren();
    const LAB = {base: 'Base para ampliar', linha: 'Presença em linha com o Estado', estimular: 'A estimular', criar: 'Ausente: a criar'};
    tb.replaceChildren(...l.map((x) => {
      const tr = document.createElement('tr'); tr.dataset.key = x.seg;
      const c = td(LAB[x.tipo]); c.className = x.tipo === 'base' ? 'ok' : (x.tipo === 'estimular' || x.tipo === 'criar') ? 'bad' : '';
      tr.append(td(x.seg), td(F.int(x.ul), 'n'), td(F.int(x.emp), 'n'), td(has(x.ql) ? N2.format(x.ql) : '—', 'n'), c, td(x.papel, 'leit'));
      return tr;
    }));
    if (!l.length) { const tr = document.createElement('tr'); const c = td(a.muns.length ? 'Sem estabelecimentos criativos registrados na região em 2024.' : 'Escolha um município ou uma região turística.'); c.colSpan = 6; tr.append(c); tb.append(tr); }
  });

  // ===== Boletim · Economia Criativa na Região Turística (modalidade 2 da aba Boletim estratégico) =====
  const BM = () => { const v = String(dash.params().bmod ?? ''); return v === 'rt' || v === 'cult' ? v : 'eco'; };
  // troca de modalidade: só escuta e liga/desliga hidden e aria-pressed
  document.querySelectorAll('[data-bmod]').forEach((b) => b.addEventListener('click', () => dash.setParams({bmod: b.dataset.bmod === 'rt' || b.dataset.bmod === 'cult' ? b.dataset.bmod : ''})));
  const syncBM = () => {
    const m = BM();
    document.querySelectorAll('[data-bmod]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.bmod === m)));
    document.querySelectorAll('#bol-doc').forEach((e) => { if (e.hidden !== (m !== 'eco')) e.hidden = m !== 'eco'; });
    document.querySelectorAll('#bol-doc-cult').forEach((e) => { if (e.hidden !== (m !== 'cult')) e.hidden = m !== 'cult'; });
    document.querySelectorAll('#bol-doc-rt').forEach((e) => { if (e.hidden !== (m !== 'rt')) e.hidden = m !== 'rt'; });
    document.querySelectorAll('[data-bm-so]').forEach((e) => { const h = !e.dataset.bmSo.split(' ').includes(m); if (e.hidden !== h) e.hidden = h; });
  };
  dash.onData(syncBM); syncBM();

  // recorte do boletim Ecossistema Criativo: território selecionado ou municípios atendidos pela unidade Senac do território
  const unDoTerr = () => {
    const r = terr(); if (!r) return null;
    if (r.nivel === 'Unidade Senac') return null; // já é a própria área da unidade
    if (r.nivel === 'Município' && r.cod_un) { const u = terr(String(r.cod_un)); return u ? u : null; }
    return null;
  };
  // recorte: 'Unidade Senac' (padrão: área inteira da unidade) ou 'cid' (um município da área de atuação)
  const modoCid = () => String(dash.params().bun ?? '') === 'cid';
  const bolUnAtivo = () => !modoCid() && !!unAtual();
  // o boletim (boletim.js) lê este código no lugar do território dos filtros
  window.BOL_T = () => { if (modoCid()) return null; const u = unAtual(); return u ? String(u.cod) : null; };
  // unidade em uso no recorte: a selecionada nos filtros ou a que atende o município escolhido
  const unAtual = () => { const r = terr(); return r && r.nivel === 'Unidade Senac' ? r : unDoTerr(); };
  const nmSenac = (u) => (String(u.nome).startsWith('Senac') ? String(u.nome) : 'Senac ' + u.nome);
  document.querySelectorAll('[data-bun]').forEach((b) => b.addEventListener('click', () => {
    if (b.disabled) return;
    if (b.dataset.bun === 'cid') { const r = terr(); if (r && r.nivel === 'Unidade Senac') { const m = munsDe(String(r.cod)).sort((a, x) => (x.pop_censo || 0) - (a.pop_censo || 0))[0]; dash.setParams(m ? {t: String(m.cod), bun: 'cid'} : {bun: 'cid'}); } else dash.setParams({bun: 'cid'}); return; }
    dash.setParams({bun: ''});
  }));
  // lista de unidades Senac no próprio recorte
  dash.draw('bol-un-sel', (e) => {
    const all = rowsOf('territorios'); if (!all) return e.replaceChildren();
    const gos = new Map(all.filter((x) => x.nivel === 'GO Senac').map((x) => [String(x.cod), x.nome]));
    const items = all.filter((x) => x.nivel === 'Unidade Senac').sort((a, b) => nmSenac(a).localeCompare(nmSenac(b), 'pt-BR')).map((x) => ({lab: nmSenac(x), cod: String(x.cod)}));
    const u = unAtual();
    combo(e, {id: 'bol-un-sel', label: 'Unidade Senac do boletim', items, value: u ? String(u.cod) : '', vazio: {lab: 'Escolha uma unidade Senac', cod: ''}, pick: (c) => { if (c) dash.setParams({t: c, bun: ''}); }});
  });
  const syncBUN = () => {
    const pode = !!unAtual(), cid = modoCid();
    document.querySelectorAll('[data-bun]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.bun === 'cid' ? cid : !cid));
      if (b.dataset.bun === 'cid' && b.disabled !== !pode) b.disabled = !pode;
    });
  };
  dash.onData(syncBUN); syncBUN();
  // busca de cidade no próprio Recorte: escolhe o município (e, com ele, a unidade Senac que o atende) sem subir aos filtros
  dash.draw('bol-un-cidade', (e) => {
    const all = rowsOf('territorios'); if (!all) return e.replaceChildren();
    const nmU = (x) => (String(x.cod_go) === '900' ? 'Unidades da capital' : x.unidade ? (String(x.unidade).startsWith('Senac') ? x.unidade : 'Senac ' + x.unidade) : 'fora das áreas de atuação');
    // só os municípios da área de atuação da unidade selecionada (a própria unidade nos filtros, ou a que atende o município escolhido)
    const r = terr(), un = r && r.nivel === 'Unidade Senac' ? r : unDoTerr();
    const base = un ? munsDe(String(un.cod)) : all.filter((x) => x.nivel === 'Município');
    const items = base.slice().sort((a, b) => String(a.nome).localeCompare(String(b.nome), 'pt-BR')).map((x) => ({lab: un ? x.nome : x.nome + ' · ' + nmU(x), cod: String(x.cod)}));
    const t = T();
    const nmUn = un ? (String(un.nome).startsWith('Senac') ? String(un.nome) : 'Senac ' + un.nome) : '';
    combo(e, {id: 'bol-un-cidade', label: un ? 'Cidade da área de atuação do ' + nmUn : 'Cidade do recorte', items, value: t.length === 7 ? t : '', vazio: {lab: un ? 'Área do ' + nmUn + ' (' + items.length + (items.length === 1 ? ' município)' : ' municípios)') : 'Digite ou escolha uma cidade', cod: ''}, pick: (c) => { if (c) dash.setParams({t: c, bun: 'cid'}); else if (un) dash.setParams({t: String(un.cod), bun: ''}); }});
  });
  dash.draw('bol-un-nota', (e) => {
    const r = terr(); if (!r) return e.replaceChildren();
    const u = unAtual();
    if (!u) {
      e.textContent = 'Escolha uma unidade Senac na lista ao lado para gerar o boletim da sua área de atuação. Sem unidade escolhida, o boletim usa o recorte dos filtros (' + nome(r) + ').';
      return;
    }
    const ms = munsDe(String(u.cod)).map((x) => x.nome).sort((a, b) => a.localeCompare(b, 'pt-BR'));
    const nm = String(u.nome).startsWith('Senac') ? String(u.nome) : 'Senac ' + u.nome;
    if (bolUnAtivo()) e.textContent = 'Boletim da área de atuação do ' + nm + ': ' + N0.format(ms.length) + (ms.length === 1 ? ' município' : ' municípios') + ' (' + (ms.length > 8 ? ms.slice(0, 8).join(', ') + ' e outros' : listaE(ms)) + ').';
    else e.textContent = r.nivel === 'Município' ? 'Boletim do município de ' + nome(r) + ', um dos ' + N0.format(ms.length) + ' atendidos pelo ' + nm + '. Troque a cidade na lista ao lado, ou volte a “Unidade Senac” para a área inteira.' : 'Escolha na lista “Cidade” um dos ' + N0.format(ms.length) + ' municípios atendidos pelo ' + nm + '.';
  });

  const grande = (v) => !has(v) ? '—' : Math.abs(v) >= 1e6 ? N1.format(v / 1e6) + ' mi' : Math.abs(v) >= 1e4 ? N1.format(v / 1e3) + ' mil' : N0.format(v);
  const mkEl = (tag, cls, kids) => { const e = document.createElement(tag); if (cls) e.className = cls; (kids || []).forEach((k) => e.append(k)); return e; };
  const regRT = () => { const M = rtMapa(); return M ? rtFoco() : null; };
  window.BOL_RTREG = () => regRT();
  const semSlug = (s) => semAc(s).replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  window.BOL_RT_ARQ = () => { const f = regRT(); return f ? 'Boletim_Economia_Criativa_RT_' + semSlug(f.nome) + '_' + new Date().toISOString().slice(0, 10) + '.pdf' : null; };
  // cartão de número grande: rótulo, número, texto e selo de comparação
  const cartao = (cor, rot, num, txt, selo, nota) => mkEl('div', 'rt-card ' + cor, [mkEl('div', 'rt-rot', [rot]), mkEl('div', 'rt-num', [num]), mkEl('div', 'rt-txt', [txt]), ...(selo ? [mkEl('span', 'rt-selo ' + cor, [selo])] : []), ...(nota ? [mkEl('div', 'rt-nota', [nota])] : [])]);
  const citacao = (cor, txt) => mkEl('blockquote', 'rt-quote ' + cor, [mkEl('span', 'rt-q-ic', ['✦']), mkEl('p', null, [txt])]);
  const barra = (v, max, cor) => { const t = mkEl('span', 'rt-tr'); const f = mkEl('span', 'rt-fl' + (cor ? ' ' + cor : '')); f.style.width = (max > 0 ? Math.max(1.5, Math.min(100, v / max * 100)) : 0).toFixed(1) + '%'; t.append(f); return t; };
  const cel = (tag, cls, kids) => mkEl(tag, cls, kids);
  const vazioRT = (e) => e.replaceChildren();


  // PDF da modalidade Região Turística: nome do arquivo com a região escolhida e impressão só deste documento
  window.BOL_RT_ARQ = () => { const f = regRT(); return f ? 'Boletim_Regiao_Turistica_' + String(f.nome).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, 'e').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '') + '_' + new Date().toISOString().slice(0, 10) + '.pdf' : null; };
  dash.draw('bolrt-pdf-nome', (e) => { e.textContent = window.BOL_RT_ARQ() || 'escolha uma região turística'; });
  const rtPrint = (arq) => {
    const a = document.getElementById('bol-doc-rt'); if (!a || a.hidden) return;
    const o = document.title; document.title = arq.replace(/\.pdf$/, '');
    const marks = [];
    for (let x = a; x && x.parentElement && x !== document.body; x = x.parentElement) { x.classList.add('bol-cadeia'); marks.push([x, 'bol-cadeia']); [...x.parentElement.children].forEach((s) => { if (s !== x) { s.classList.add('bol-oculto'); marks.push([s, 'bol-oculto']); } }); }
    document.documentElement.classList.add('bol-imprimindo');
    let done = false; const fim = () => { if (done) return; done = true; document.title = o; document.documentElement.classList.remove('bol-imprimindo'); marks.forEach(([x, k]) => x.classList.remove(k)); window.removeEventListener('afterprint', fim); };
    window.addEventListener('afterprint', fim);
    try { window.print(); } catch (err) { fim(); document.querySelectorAll('#bol-pdf-status').forEach((s) => { s.hidden = false; s.textContent = 'A impressão foi bloqueada neste ambiente. Abra o painel no site (GitHub Pages) para baixar o PDF.'; }); return; }
    setTimeout(fim, 60000);
  };
  document.querySelectorAll('#bol-pdf, #bol-print').forEach((b) => b.addEventListener('click', (ev) => {
    if (BM() !== 'rt') return;
    ev.stopImmediatePropagation();
    const arq = window.BOL_RT_ARQ();
    if (!arq) { document.querySelectorAll('#bol-pdf-status').forEach((s) => { s.hidden = false; s.textContent = 'Escolha uma região turística no campo acima para emitir o boletim.'; }); return; }
    document.querySelectorAll('#bol-pdf-status').forEach((s) => { s.hidden = true; });
    rtPrint(arq);
  }, true));
  dash.draw('bolx-carga', (e) => { const r = rowsOf('fontes'); if (!r || !r.length) { e.textContent = '—'; return; } const m = r.map((x) => String(x.coletado_em || '')).filter(Boolean).sort().pop(); const [y, mo, d] = m.split('-'); e.textContent = d + '/' + mo + '/' + y; });
  dash.draw('bolrt-sel', (el) => {
    const M = rtMapa(); if (!M) return el.replaceChildren();
    combo(el, {id: 'bolrt-sel', label: 'Região turística do boletim', items: M.regs.map((r) => ({lab: r.nome, cod: r.nome})), value: String(dash.params().rt ?? ''), vazio: {lab: 'Região do município selecionado', cod: ''}, pick: (c) => dash.setParams({rt: c})});
  });
  dash.draw('bolrt-sel-nota', (el) => {
    const M = rtMapa(); if (!M) return el.replaceChildren();
    const f = regRT(); el.textContent = f ? N0.format(f.muns.length) + (f.muns.length === 1 ? ' município' : ' municípios') + ' · a mesma escolha vale para a aba Regiões Turísticas' : 'Escolha uma das ' + N0.format(M.regs.length) + ' regiões turísticas do mapa de 2025 (Setur-SP) para emitir o boletim';
  });
  dash.draw('bolrt-titulo', (e) => { const f = regRT(); e.textContent = f ? 'Região turística ' + f.nome : 'Nenhuma região turística em foco'; });
  dash.draw('bolrt-nome', (e) => { const f = regRT(); e.textContent = f ? f.nome : '—'; if (f) e.dataset.tam = f.nome.length > 30 ? 'p' : f.nome.length > 18 ? 'm' : 'g'; });
  dash.draw('bolrt-folio', (e) => { const f = regRT(); e.textContent = 'Economia Criativa na Região Turística' + (f ? ' · ' + f.nome : ''); });
  dash.draw('bolrt-muns-lista', (e) => { const f = regRT(); e.textContent = f ? listaE(f.muns.map((x) => x.nome).sort((a, b) => a.localeCompare(b, 'pt-BR'))) : '—'; });

  // página 1: volume e participação
  dash.draw('bolrt-cards1', (e) => {
    const f = regRT(), sp = terr('35'); if (!f || !sp) return vazioRT(e);
    const pop = f.muns.reduce((s, x) => s + (x.pop_censo || 0), 0), q = partCri(f.muns);
    e.replaceChildren(
      cartao('az', 'População da região', grande(pop), 'habitantes em ' + N0.format(f.muns.length) + (f.muns.length === 1 ? ' município' : ' municípios') + ' (Censo 2022)', 'Estado: ' + F.pct1(pop / (sp.pop_censo || 1) * 100) + ' da população', null),
      cartao('lj', 'Emprego formal criativo', grande(q.c), 'trabalhadores com carteira nos setores criativos (2024)', has(sp.cri_emp) && sp.cri_emp ? F.pct1(q.c / sp.cri_emp * 100) + ' do emprego criativo paulista' : null, null),
      cartao('ac', 'Participação criativa', has(q.p) ? F.pct1(q.p) : '—', 'do emprego formal da região está nos setores criativos', 'Estado: ' + F.pct1(sp.cri_part_emp), has(q.p) ? (() => { const w = cmp(q.p, sp.cri_part_emp); return w ? (w === 'em linha com' ? 'Em linha com a média paulista' : (w.startsWith('acima') ? 'Acima' : 'Abaixo') + ' da média paulista') : null; })() : null));
  });
  dash.draw('bolrt-q1', (e) => {
    const f = regRT(); if (!f) return vazioRT(e);
    const t = textoRegiao(f, terr(), rtMapa(), terr('35'));
    e.replaceChildren(citacao('lj', t.slice(0, 2).join('').trim()));
  });

  // página 2: quem compõe a região
  dash.draw('bolrt-muns', (tb) => {
    const f = regRT(); if (!f) return vazioRT(tb);
    const ms = [...f.muns].sort((a, b) => (b.pop_censo || 0) - (a.pop_censo || 0)), sp = terr('35');
    const mx = Math.max(...ms.map((x) => x.cri_part_emp || 0), sp && sp.cri_part_emp || 0, 0.01);
    const th = mkEl('thead', null, [mkEl('tr', null, [['Município'], ['População', 'n'], ['Empregos criativos', 'n'], ['Participação criativa no emprego'], ['Cultura por hab. (2025)', 'n'], ['CPF da cultura'], ['Unidade Senac']].map(([t, c]) => cel('th', c, [t])))]);
    const linha = (x, cls) => {
      const c = cpf(x.cod);
      return mkEl('tr', cls, [cel('td', 'rt-nm', [x.nome]), cel('td', 'n', [F.int(x.pop_censo)]), cel('td', 'n', [F.int(x.cri_emp)]),
        cel('td', 'rt-bcel', [mkEl('span', 'rt-bv', [F.pct1(x.cri_part_emp)]), barra(x.cri_part_emp || 0, mx)]), cel('td', 'n', [F.brl2(x.gc_mun_pc_2025)]),
        cel('td', c ? (c.n === 3 ? 'ok' : c.n === 0 ? 'bad' : '') : '', [cpfTxt(c)]),
        cel('td', 'rt-un', [String(x.cod_go) === '900' ? 'Unidades da capital' : x.unidade ? String(x.unidade).replace(/^Senac /, '') : 'Fora das áreas']) ]);
    };
    const q = partCri(f.muns), gq = gastoReg(f.muns), cq = cpfReg(f.muns), pop = f.muns.reduce((s, x) => s + (x.pop_censo || 0), 0);
    const tot = mkEl('tr', 'rt-tot', [cel('td', 'rt-nm', ['Região']), cel('td', 'n', [F.int(pop)]), cel('td', 'n', [F.int(q.c)]), cel('td', 'rt-bcel', [mkEl('span', 'rt-bv', [F.pct1(q.p)]), barra(q.p || 0, mx, 'lj')]), cel('td', 'n', [F.brl2(gq.pc)]), cel('td', null, [cq.n ? N0.format(cq.comp) + ' de ' + N0.format(cq.n) + ' completos' : '—']), cel('td', null, [''])]);
    const est = sp ? mkEl('tr', 'rt-est', [cel('td', 'rt-nm', ['Estado de SP']), cel('td', 'n', [F.int(sp.pop_censo)]), cel('td', 'n', [F.int(sp.cri_emp)]), cel('td', 'rt-bcel', [mkEl('span', 'rt-bv', [F.pct1(sp.cri_part_emp)]), barra(sp.cri_part_emp || 0, mx, 'cz')]), cel('td', 'n', [F.brl2(sp.gc_mun_pc_2025)]), cel('td', null, ['']), cel('td', null, [''])]) : null;
    tb.replaceChildren(th, mkEl('tbody', null, [...ms.map((x) => linha(x)), tot, ...(est ? [est] : [])]));
  });
  dash.draw('bolrt-q2', (e) => {
    const f = regRT(); if (!f || f.muns.length < 2) return vazioRT(e);
    const ms = f.muns, pop = ms.reduce((s, x) => s + (x.pop_censo || 0), 0), q = partCri(ms);
    const maior = [...ms].sort((a, b) => (b.pop_censo || 0) - (a.pop_censo || 0))[0];
    const cri = [...ms].filter((x) => has(x.cri_part_emp) && (x.cri_emp || 0) >= 10).sort((a, b) => b.cri_part_emp - a.cri_part_emp)[0];
    const sp = terr('35');
    const t1 = maior.nome + ' é o polo da região: concentra ' + F.pct1((maior.pop_censo || 0) / (pop || 1) * 100) + ' da população' + (q.c ? ' e ' + F.pct1((maior.cri_emp || 0) / q.c * 100) + ' dos empregos criativos' : '') + '. Ofertas sediadas ali tendem a alcançar o restante da região quando articuladas aos roteiros turísticos.';
    const t2 = cri ? (cri.cod === maior.cod ? 'Também é ' + cri.nome + ' que tem a maior presença criativa em proporção: ' : 'Em proporção, ' + cri.nome + ' tem a maior presença criativa da região: ') + F.pct1(cri.cri_part_emp) + ' do emprego formal está nos setores criativos' + (sp ? ', contra ' + F.pct1(sp.cri_part_emp) + ' no Estado' : '') + '. É um ponto de apoio para ofertas especializadas.' : 'Nenhum município da região tem emprego criativo formal suficiente para uma leitura proporcional segura.';
    e.replaceChildren(citacao('az', t1), citacao('lj', t2));
  });

  // página 3: cultura e presença Senac
  dash.draw('bolrt-cards2', (e) => {
    const f = regRT(), sp = terr('35'); if (!f) return vazioRT(e);
    const gq = gastoReg(f.muns), cq = cpfReg(f.muns), l = senacReg(f.muns).filter((o) => !o.fora), o = l[0];
    const w = sp && has(gq.pc) ? cmp(gq.pc, sp.gc_mun_pc_2025) : null;
    e.replaceChildren(
      cartao('az', 'Gasto com cultura por habitante', has(gq.pc) ? F.brl2(gq.pc) : '—', 'aplicado pelas prefeituras da região em 2025', sp ? 'Média SP: ' + F.brl2(sp.gc_mun_pc_2025) : null, w ? (w === 'em linha com' ? 'Em linha com a média' : (w.startsWith('acima') ? 'Acima' : 'Abaixo') + ' da média das prefeituras') : null),
      cartao('lj', 'CPF da cultura completo', cq.n ? N0.format(cq.comp) + ' de ' + N0.format(cq.n) : '—', 'municípios com Conselho, Plano e Fundo comprovados', cq.n ? N0.format(cq.algum - cq.comp) + ' incompletos · ' + N0.format(cq.n - cq.algum) + ' sem nenhum' : null, null),
      cartao('ac', 'Presença Senac', o ? F.pct1(o.pm) : '—', o ? 'dos municípios atendidos por ' + o.un + ' (' + o.go + ')' : 'nenhum município nas áreas de atuação', l.length ? (l.length === 1 ? 'Única unidade na região' : N0.format(l.length) + ' unidades na região') : null, o ? F.pct1(o.pp) + ' da população da região' : null));
  });
  dash.draw('bolrt-q3', (e) => {
    const f = regRT(); if (!f) return vazioRT(e);
    const t = textoRegiao(f, terr(), rtMapa(), terr('35'));
    e.replaceChildren(citacao('az', t.slice(2, 4).join('').trim()));
  });
  dash.draw('bolrt-cob', (tb) => {
    const f = regRT(); if (!f) return vazioRT(tb);
    const l = senacReg(f.muns);
    const th = mkEl('thead', null, [mkEl('tr', null, [['Unidade Senac'], ['GO'], ['Municípios', 'n'], ['% dos municípios'], ['% da população']].map(([t, c]) => cel('th', c, [t])))]);
    tb.replaceChildren(th, mkEl('tbody', null, l.map((o, i) => mkEl('tr', i === 0 && !o.fora ? 'rt-dest' : o.fora ? 'rt-fora' : null, [cel('td', 'rt-nm', [o.un]), cel('td', null, [o.go]), cel('td', 'n', [N0.format(o.n)]), cel('td', 'rt-bcel', [mkEl('span', 'rt-bv', [F.pct1(o.pm)]), barra(o.pm, 100, o.fora ? 'cz' : '')]), cel('td', 'rt-bcel', [mkEl('span', 'rt-bv', [F.pct1(o.pp)]), barra(o.pp, 100, o.fora ? 'cz' : 'lj')])]))));
  });

  // página 4: setores criativos e turismo e síntese
  dash.draw('bolrt-seg', (tb) => {
    const f = regRT(); if (!f) return vazioRT(tb);
    const l = segTur(f.muns) || [];
    const LAB = {base: 'Base para ampliar', linha: 'Em linha', estimular: 'A estimular', criar: 'A criar'};
    const mx = Math.max(0.01, ...l.map((x) => Math.max(x.part, x.partSp)));
    const th = mkEl('thead', null, [mkEl('tr', null, [['Segmento criativo'], ['Região', 'rt-hl'], ['Estado'], ['Leitura'], ['Papel possível no turismo']].map(([t, c]) => cel('th', c, [t])))]);
    tb.replaceChildren(th, mkEl('tbody', null, l.map((x) => mkEl('tr', null, [
      cel('td', 'rt-nm', [x.seg, mkEl('span', 'rt-mini', [N0.format(x.ul) + ' estab. · ' + N0.format(x.emp) + ' empregos'])]),
      cel('td', 'rt-bcel rt-hl', [mkEl('span', 'rt-bv', [F.pct1(x.part)]), barra(x.part, mx)]),
      cel('td', 'rt-bcel', [mkEl('span', 'rt-bv', [F.pct1(x.partSp)]), barra(x.partSp, mx, 'cz')]),
      cel('td', 'rt-lei ' + x.tipo, [LAB[x.tipo]]),
      cel('td', 'rt-papel', [x.papel])]))));
  });
  dash.draw('bolrt-sintese', (e) => {
    const f = regRT(); if (!f) return vazioRT(e);
    const t = textoRegiao(f, terr(), rtMapa(), terr('35')).map((s) => s.replace(/ O quadro “Setores criativos e turismo”, abaixo, detalha o papel de cada um\./, ' A tabela da página anterior detalha o papel possível de cada segmento.'));
    e.replaceChildren(mkEl('p', null, [t.join('').trim()]));
  });


  // ===== Regiões turísticas: Perspectiva para o Senac e #ParaSaber =====
  const lsTur = (txt) => { if (!txt) return null; const s = document.createElement('span'); s.className = 'leitura-senac'; const t = document.createElement('strong'); t.className = 'ls-tag'; t.textContent = 'Perspectiva para o Senac'; const b = document.createElement('span'); b.className = 'ls-txt'; b.textContent = txt; s.append(t, b); return s; };
  const slotTur = (el) => { const s = document.querySelector('[data-persp-for="tur-sintese"]'); if (!s) return; s.replaceChildren(); const l = el.querySelector('.leitura-senac'); if (l) s.append(l); };
  const perspTur = (f, sp) => {
    const onde = f.nome ? 'na região ' + f.nome : 'nas regiões turísticas do território';
    const sg = segTur(f.muns) || [], b = sg.filter((x) => x.tipo === 'base').slice(0, 3), e = sg.filter((x) => x.tipo === 'estimular' || x.tipo === 'criar').slice(0, 2);
    let t = b.length ? 'A oportunidade está em desenvolver competências em ' + listaE(b.map((x) => x.seg.toLowerCase())) + ', orientadas à experiência do visitante ' + onde + ', como ' + b[0].papel + '.'
      : 'A oportunidade está em desenvolver competências criativas orientadas à experiência do visitante ' + onde + ', em rede com os municípios que compartilham roteiros e governança turística.';
    const extra = [];
    if (e.length) extra.push(' Para completar a oferta, ' + listaE(e.map((x) => x.seg.toLowerCase())) + (e.length === 1 ? ', ainda pouco presente, pode ser estimulado' : ', ainda pouco presentes, podem ser estimulados') + ' com ofertas de entrada, em frentes como ' + e[0].papel + '.');
    const gq = gastoReg(f.muns), cq = cpfReg(f.muns);
    if (sp && has(gq.pc) && has(sp.gc_mun_pc_2025) && gq.pc < sp.gc_mun_pc_2025 * 0.95) extra.push(' Com gasto cultural abaixo da média paulista, formação em elaboração de projetos e captação de recursos ajuda a financiar a programação cultural do destino.');
    else if (cq.n && cq.comp / cq.n < 0.5) extra.push(' Como menos da metade dos municípios comprova o CPF da cultura completo, a gestão pública da cultura também é uma frente de formação.');
    return t + extra.slice(0, 2).join('');
  };
  const psTurIt = (dir, tone, txt) => ({dir, tone, txt});
  const psTurVar = (p) => (p > 0 ? '+' : '−') + N1.format(Math.abs(p)) + '%';
  dash.draw('tur-parasaber', (el) => {
    const off = () => { el.classList.add('ps-off'); el.replaceChildren(); };
    const M = rtMapa(); if (!M) return off();
    const f = rtFoco(), a = rtAlvo(), ms = a.muns; if (!ms.length) return off();
    const it = [], dirOf = (p, tol) => (Math.abs(p) < tol ? 'eq' : p > 0 ? 'up' : 'down');
    const ids = new Set(ms.map((x) => String(x.cod)));
    const p25 = ms.reduce((s, x) => s + (x.pop_2025 || 0), 0), p26 = ms.reduce((s, x) => s + (x.pop_2026 || 0), 0);
    const gh = rowsOf('gasto_hist');
    if (gh) {
      const G = new Map(); gh.forEach((x) => { if (x.esfera !== 'Prefeituras' || !ids.has(String(x.cod)) || (x.ano !== 2024 && x.ano !== 2025)) return; const o = G.get(String(x.cod)) || {}; o[x.ano] = x.cultura_real; G.set(String(x.cod), o); });
      let g4 = 0, g5 = 0, q4 = 0, q5 = 0, nn = 0;
      ms.forEach((x) => { const o = G.get(String(x.cod)); if (!o || !has(o[2024]) || !has(o[2025]) || !x.pop_2024 || !x.pop_2025) return; nn++; g4 += o[2024]; g5 += o[2025]; q4 += x.pop_2024; q5 += x.pop_2025; });
      const gr = gastoReg(ms);
      if (q4 && q5 && g4 > 0) { const a4 = g4 / q4, a5 = nn === gr.n && has(gr.pc) ? gr.pc : g5 / q5, p = (a5 - a4) / a4 * 100, d = dirOf(p, 1); it.push(psTurIt(d, d === 'eq' ? 'eq' : d === 'up' ? 'pos' : 'neg', d === 'eq' ? 'O gasto das prefeituras com cultura manteve-se em torno de ' + F.brl2(a5) + ' por habitante em 2025.' : 'O gasto das prefeituras com cultura ' + (d === 'up' ? 'subiu' : 'caiu') + ' de ' + F.brl2(a4) + ' por habitante em 2024 para ' + F.brl2(a5) + ' em 2025 (' + psTurVar(p) + ', já descontada a inflação).')); }
    }
    const is = rowsOf('intens_setor_mun');
    if (is) {
      let v4 = 0, v5 = 0; is.forEach((x) => { if (String(x.setor) !== 'TOTAL' || !ids.has(String(x.cod))) return; v5 += x.rais_vinc || 0; v4 += x.rais_vinc_2024 || 0; });
      if (v4 > 0) { const p = (v5 - v4) / v4 * 100, d = dirOf(p, 1); it.push(psTurIt(d, d === 'eq' ? 'eq' : d === 'up' ? 'pos' : 'neg', d === 'eq' ? 'O emprego formal nos setores criativos ficou estável: ' + F.int(v5) + ' vínculos em 2025.' : 'O emprego formal nos setores criativos ' + (d === 'up' ? 'cresceu' : 'diminuiu') + ' de ' + F.int(v4) + ' vínculos em 2024 para ' + F.int(v5) + ' em 2025 (' + psTurVar(p) + ').')); }
    }
    if (p25 > 0 && p26 > 0) { const p = (p26 - p25) / p25 * 100, d = dirOf(p, 0.1); it.push(psTurIt(d, d === 'eq' ? 'eq' : 'neu', d === 'eq' ? 'A população estimada manteve-se em ' + F.int(p26) + ' habitantes em 2026.' : 'A população estimada ' + (d === 'up' ? 'cresceu' : 'diminuiu') + ' de ' + F.int(p25) + ' (2025) para ' + F.int(p26) + ' habitantes (2026), ' + psTurVar(p) + '.')); }
    if (!it.length) return off();
    el.classList.remove('ps-off');
    const h = document.createElement('div'); h.className = 'ps-h';
    const tag = document.createElement('strong'); tag.className = 'ps-tag'; tag.textContent = '#ParaSaber';
    const sub = document.createElement('span'); sub.className = 'ps-sub'; sub.textContent = 'o que mudou ' + (f ? 'na região ' + f.nome : (terr() && terr().nivel === 'Estado') ? 'nos municípios das regiões turísticas' : 'nos municípios turísticos do território') + ' na atualização de dezembro de 2026';
    h.append(tag, sub);
    const ul = document.createElement('ul'); ul.className = 'ps-list';
    it.forEach((x) => { const li = document.createElement('li'); li.className = 'ps-' + x.tone; const ic = document.createElement('span'); ic.className = 'ps-ic'; ic.setAttribute('aria-hidden', 'true'); ic.textContent = {up: '▲', down: '▼', eq: '●'}[x.dir]; const t = document.createElement('span'); t.textContent = x.txt; li.append(ic, t); ul.append(li); });
    el.replaceChildren(h, ul);
  });
  dash.draw('tur-sintese', (el) => {
    { const s0 = document.querySelector('[data-persp-for="tur-sintese"]'); if (s0) s0.replaceChildren(); }
    const M = rtMapa(); if (!M) return el.replaceChildren();
    const f = rtFoco(), r = terr(), sp = terr('35');
    const est = sp && has(sp.cri_part_emp) ? ' (Estado: ' + F.pct2(sp.cri_part_emp) + ')' : '';
    if (f) { put(el, [...textoRegiao(f, r, M, sp).slice(0, 4).map((s, i) => (i === 0 ? s.replace(/ habitantes/, ' habitantes (Censo 2022)') : s)), lsTur(perspTur(f, sp))]); slotTur(el); return; }
    if (!r || r.nivel === 'Estado') {
      put(el, ['O turismo paulista está organizado em ' + N0.format(M.regs.length) + ' regiões turísticas, que reúnem ' + N0.format(M.munReg.size) + ' dos ' + N0.format(M.nMun) + ' municípios do Estado. Ao escolher um município ou uma região na lista do mapa, esta página mostra quem faz parte da região, o peso da economia criativa, o apoio público à cultura, a presença do Senac e os setores criativos que podem fortalecer a oferta turística.']);
      return;
    }
    if (r.nivel === 'Município') { put(el, [nome(r) + ' não aparece em nenhuma das regiões turísticas desta base. Isso pode significar que o município não aderiu à regionalização do turismo ou que a lista ainda precisa ser atualizada; o quadro “Para quem quer conferir”, no fim da página, explica a origem dos dados. Os vizinhos podem ser vistos no mapa, que mostra as regiões ao redor.']); return; }
    const z = rtNoTerr();
    if (!z.regs.length) { put(el, [lugar(r) + ', nenhum município faz parte das regiões turísticas desta base.']); return; }
    const zl = lsTur(perspTur({nome: null, muns: z.muns}, sp));
    put(el, [zl, lugar(r) + ', ' + N0.format(z.muns.length) + ' dos ' + N0.format(z.total) + ' municípios fazem parte de ' + (z.regs.length === 1 ? 'uma região turística, ' + z.regs[0].nome : N0.format(z.regs.length) + ' regiões turísticas, como ' + listaE(z.regs.slice(0, 3).map((x) => x.nome)) + (z.regs.length > 3 ? ' e outras' : '')) + '. Os quadros abaixo somam esses municípios; para ler uma região inteira, inclusive os municípios fora deste recorte, escolha-a na lista do mapa.']); slotTur(el);
  });

  dash.draw('tur-sel', (el) => {
    const M = rtMapa(); if (!M) return el.replaceChildren();
    combo(el, {id: 'tur-sel', label: 'Região turística em foco', items: M.regs.map((r) => ({lab: r.nome, cod: r.nome})), value: String(dash.params().rt ?? ''), vazio: {lab: 'Região do território selecionado', cod: ''}, pick: (c) => dash.setParams({rt: c})});
  });

  // cultura: gasto e CPF da cultura dos municípios da região em foco
  dash.draw('tur-gasto', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(), q = gastoReg(a.muns); el.textContent = a.muns.length && has(q.pc) ? F.brl2(q.pc) : '—';
  });
  dash.draw('tur-gasto-s', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(), q = gastoReg(a.muns), sp = terr('35');
    if (!a.muns.length || !has(q.pc)) return el.replaceChildren();
    const w = sp ? cmp(q.pc, sp.gc_mun_pc_2025) : null;
    el.textContent = 'Total: ' + F.brlc(q.total) + (sp && has(sp.gc_mun_pc_2025) ? ' · média das prefeituras paulistas: ' + F.brl2(sp.gc_mun_pc_2025) + (w ? ' (' + (w === 'em linha com' ? 'em linha' : w.startsWith('acima') ? 'acima' : 'abaixo') + ')' : '') : '');
  });
  dash.draw('tur-cpf', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(), c = cpfReg(a.muns); el.textContent = c.n ? N0.format(c.comp) + ' de ' + N0.format(c.n) : '—';
  });
  dash.draw('tur-cpf-s', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(), c = cpfReg(a.muns); if (!c.n) return el.replaceChildren();
    el.textContent = 'municípios com Conselho, Plano e Fundo comprovados · ' + N0.format(c.algum - c.comp) + ' com o CPF incompleto · ' + N0.format(c.n - c.algum) + ' sem nenhum componente';
  });
  dash.draw('tur-senac', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(), o = senacTop(a.muns);
    if (!o) { const s = document.createElement('span'); s.className = 'na'; s.textContent = a.muns.length ? 'Nenhum município da região está nas áreas de atuação' : '—'; el.replaceChildren(s); return; }
    el.textContent = o.un.replace(/^Senac /, '');
  });
  dash.draw('tur-senac-s', (el) => {
    if (!rtMapa()) return el.replaceChildren();
    const a = rtAlvo(), l = senacReg(a.muns).filter((o) => !o.fora), o = l[0];
    if (!o) return el.replaceChildren();
    el.textContent = o.go + ' · ' + F.pct1(o.pm) + ' dos municípios e ' + F.pct1(o.pp) + ' da população' + (l.length > 1 ? ' · ' + N0.format(l.length) + ' unidades atuam na região' : ' · única unidade na região');
  });
  dash.draw('tur-cob', (tb) => {
    if (!rtMapa()) return tb.replaceChildren();
    const a = rtAlvo(), l = senacReg(a.muns);
    tb.replaceChildren(...l.map((o) => {
      const tr = document.createElement('tr'); tr.dataset.key = o.un; if (o === l[0] && !o.fora) tr.className = 'sel';
      const c0 = td(o.un.replace(/^Senac /, '')); if (o.fora) c0.className = 'muted';
      tr.append(c0, td(o.go), td(N0.format(o.n), 'n'), td(F.pct1(o.pm), 'n'), td(F.pct1(o.pp), 'n'), td(o.muns.join(', '), 'leit'));
      return tr;
    }));
    if (!l.length) { const tr = document.createElement('tr'); const c = td('Escolha um município ou uma região turística para ver a cobertura.'); c.colSpan = 6; tr.append(c); tb.append(tr); }
  });
  dash.draw('tur-cob-t', (el) => { if (!rtMapa()) return el.replaceChildren(); const f = rtFoco(); el.textContent = 'Cobertura Senac' + (f ? ' na região ' + f.nome : ' nos municípios turísticos do território'); });

  const RT_PAL = ['#9FC5C9', '#C9B6E0', '#A8D8C2', '#E4D29A', '#E3B4CB', '#B8C2CC', '#BFD3A6', '#D9C1A8', '#A9C3E0'];
  dash.draw('tur-mapa', (el) => {
    const g0 = dash.data('geo');
    if (g0.status === 'error') { el.replaceChildren(); const d = document.createElement('div'); d.className = 'fail'; d.textContent = 'Falha ao carregar o mapa'; el.append(d); return; }
    const M = rtMapa(); if (g0.status !== 'ok' || !M) return el.replaceChildren();
    const f = rtFoco(), t = T(), sel = new Set(t === '35' ? [] : munsDe(t).map((x) => String(x.cod)));
    const tm = new Map((rowsOf('territorios') || []).map((x) => [String(x.cod), x]));
    el.replaceChildren();
    const w = Math.max(300, el.clientWidth || 600), h = Math.round(Math.min(540, Math.max(340, w * 0.64)));
    const feats = g0.data.features.map((ft) => (d3.geoArea(ft) > 2 * Math.PI ? {...ft, geometry: {...ft.geometry, coordinates: ft.geometry.type === 'Polygon' ? ft.geometry.coordinates.map((q) => [...q].reverse()) : ft.geometry.coordinates.map((p) => p.map((q) => [...q].reverse()))}} : ft));
    const proj = d3.geoMercator().fitSize([w, h - 40], {type: 'FeatureCollection', features: feats});
    const path = d3.geoPath(proj);
    const svg = d3.select(el).append('svg').attr('width', '100%').attr('viewBox', '0 0 ' + w + ' ' + h).attr('height', h);
    const fora = '#EEF1F4';
    const cor = (reg) => (!reg ? fora : f ? (reg === f.nome ? CTB : d3.interpolateRgb(RT_PAL[M.ord.get(reg) % RT_PAL.length], '#FFFFFF')(0.55)) : RT_PAL[M.ord.get(reg) % RT_PAL.length]);
    const tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; el.append(tip);
    const g = svg.append('g').attr('class', 'grow');
    g.selectAll('path').data(feats).join('path')
      .attr('class', (ft) => 'mun' + (sel.has(String(ft.properties.cod)) ? ' hl' : ''))
      .attr('d', path)
      .attr('fill', (ft) => cor(M.munReg.get(String(ft.properties.cod))))
      .on('mousemove', (ev, ft) => {
        const c = String(ft.properties.cod), x = tm.get(c), reg = M.munReg.get(c); if (!x) return;
        tip.replaceChildren(); const hd = document.createElement('div'); hd.className = 'tt'; hd.textContent = x.nome; tip.append(hd);
        [reg ? 'Região turística: ' + reg : 'Fora das regiões turísticas desta base', 'População (2022): ' + F.int(x.pop_censo), 'Empregos formais criativos (2024): ' + F.int(x.cri_emp), 'Cultura por hab. (2025): ' + F.brl2(x.gc_mun_pc_2025) + ' · CPF da cultura: ' + cpfTxt(cpf(x.cod)), 'Senac: ' + (String(x.cod_go) === '900' ? 'Unidades em São Paulo-SP' : (x.unidade ? x.unidade + ' · ' + x.go : 'fora das áreas de atuação'))].forEach((s) => { const d = document.createElement('div'); d.textContent = s; tip.append(d); });
        tip.hidden = false; const b = el.getBoundingClientRect(); let px = ev.clientX - b.left + 12, py = ev.clientY - b.top + 12;
        if (px + tip.offsetWidth > b.width) px = Math.max(0, ev.clientX - b.left - tip.offsetWidth - 12); if (py + tip.offsetHeight > b.height) py = Math.max(0, ev.clientY - b.top - tip.offsetHeight - 12);
        tip.style.left = px + 'px'; tip.style.top = py + 'px';
      })
      .on('mouseleave', () => { tip.hidden = true; })
      .on('click', (ev, ft) => dash.setParams({t: String(ft.properties.cod), rt: ''}));
    g.selectAll('path.hl').raise();
    const lg = document.createElement('div'); lg.className = 'legend';
    const it = (c, s) => { const sp = document.createElement('span'); const i = document.createElement('i'); i.style.background = c; sp.append(i, s); lg.append(sp); };
    if (f) it(CTB, 'Região em foco: ' + f.nome);
    it(RT_PAL[0], f ? 'Demais regiões turísticas' : 'Regiões turísticas (cores alternadas; passe o mouse para o nome)');
    it(fora, 'Fora das regiões desta base');
    el.append(lg);
  });

  dash.draw('tur-muns-t', (el) => { if (!rtMapa()) return el.replaceChildren(); const f = rtFoco(); el.textContent = f ? 'Municípios de ' + f.nome : 'Municípios do território em regiões turísticas'; });
  dash.draw('tur-muns', (tb) => {
    if (!rtMapa()) return tb.replaceChildren();
    const M = rtMapa(), a = rtAlvo(), t = T();
    const ms = [...a.muns].sort((x, y) => (y.pop_censo || 0) - (x.pop_censo || 0));
    tb.replaceChildren(...ms.map((x) => {
      const tr = document.createElement('tr'); tr.dataset.key = String(x.cod); tr.className = 'clk' + (String(x.cod) === t ? ' sel' : ''); tr.tabIndex = 0;
      tr.append(td(x.nome), td(M.munReg.get(String(x.cod)) || ''), td(F.int(x.pop_censo), 'n'), td(F.int(x.cri_emp), 'n'), td(F.pct2(x.cri_part_emp), 'n'), td(F.brl2(x.gc_mun_pc_2025), 'n'));
      const c = cpf(x.cod), cc = td(cpfTxt(c)); if (c) cc.className = c.n === 3 ? 'ok' : c.n === 0 ? 'bad' : '';
      if (c && c.n < 3) {
        // balão: situação de cada componente, para quem não conhece o tema
        // details/summary nativo: o navegador abre e fecha sozinho, sem script mexendo no desenho
        const g = govM(x.cod) || {};
        const dt = document.createElement('details'); dt.className = 'cpf-d';
        // a tabela é redesenhada quando muda de largura (o balão aberto a alarga): o balão aberto é lembrado e reaberto
        const ck = String(x.cod); dt.open = cpfAberto === ck;
        dt.addEventListener('toggle', () => { if (dt.open) cpfAberto = ck; else if (cpfAberto === ck && dt.isConnected) cpfAberto = null; });
        const b = document.createElement('summary'); b.className = 'help cpf-b'; b.textContent = '?'; b.setAttribute('aria-label', 'O que está declarado no CPF da cultura de ' + x.nome);
        const box = document.createElement('div'); box.className = 'cpf-pop';
        const h = document.createElement('b'); h.textContent = 'CPF da cultura de ' + x.nome; box.append(h);
        const p0 = document.createElement('p'); p0.textContent = 'São os três instrumentos que o município precisa ter para fazer parte do Sistema Nacional de Cultura: Conselho de política cultural, Plano de cultura e Fundo de cultura.'; box.append(p0);
        const ul = document.createElement('ul');
        [['snc_conselho_lei', 'Conselho de política cultural (criado em lei)'], ['snc_plano_vigente', 'Plano municipal de cultura (vigente)'], ['snc_fundo_lei', 'Fundo municipal de cultura (criado em lei)']].forEach(([k, l]) => {
          const v = g[k] || 0, li = document.createElement('li');
          li.textContent = l + ': ' + (v >= 100 ? 'comprovado no Sistema Nacional de Cultura' : v === 50 ? 'só declarado pela prefeitura à MUNIC 2018 (IBGE), sem documento comprovado no Sistema Nacional de Cultura' : 'não consta, nem comprovado nem declarado');
          li.className = v >= 100 ? 'ok' : v === 50 ? '' : 'bad'; ul.append(li);
        });
        box.append(ul);
        const p1 = document.createElement('p'); p1.textContent = c.n === 0 && !c.d ? 'Sem nenhum dos três, o município fica fora dos repasses fundo a fundo da cultura e tem menos instrumentos para planejar e financiar a política cultural.' : 'Com o CPF incompleto, o município tem acesso mais restrito aos repasses fundo a fundo; completar o sistema é um passo de gestão.';
        box.append(p1);
        // só escuta: impede que o clique no balão selecione o município da linha
        dt.addEventListener('click', (e) => e.stopPropagation());
        dt.addEventListener('keydown', (e) => e.stopPropagation());
        dt.append(b, box);
        cc.append(' ', dt);
      }
      tr.append(cc, td(String(x.cod_go) === '900' ? 'Unidades em São Paulo-SP' : (x.unidade ? String(x.unidade).replace(/^Senac /, '') + ' · ' + x.go : 'Fora das áreas de atuação')));
      const go = () => dash.setParams({t: String(x.cod), rt: ''});
      tr.addEventListener('click', go); tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
      return tr;
    }));
    if (!ms.length) { const tr = document.createElement('tr'); const c = td('Nenhum município do território integra as regiões turísticas desta base.'); c.colSpan = 8; tr.append(c); tb.append(tr); }
  });
  dash.draw('tur-regs', (tb) => {
    const M = rtMapa(); if (!M) return tb.replaceChildren();
    const f = rtFoco();
    tb.replaceChildren(...M.regs.map((r) => {
      const tr = document.createElement('tr'); tr.dataset.key = r.nome; tr.className = 'clk' + (f && f.nome === r.nome ? ' sel' : ''); tr.tabIndex = 0;
      tr.append(td(r.nome), td(N0.format(r.muns.length), 'n'), td(F.int(r.pop), 'n'), td(F.int(r.cri), 'n'), td(r.tot > 0 ? F.pct2(r.cri / r.tot * 100) : '—', 'n'));
      const gq = gastoReg(r.muns), cq = cpfReg(r.muns), so = senacTop(r.muns), ns = senacReg(r.muns).filter((o) => !o.fora).length;
      tr.append(td(F.brl2(gq.pc), 'n'), td(cq.n ? N0.format(cq.comp) + ' de ' + N0.format(cq.n) : '—', 'n'), td(so ? so.un.replace(/^Senac /, '') + ' (' + so.go + ') · ' + F.pct1(so.pm) + (ns > 1 ? ' · ' + ns + ' unidades' : '') : 'Fora das áreas de atuação'));
      const go = () => dash.setParams({rt: r.nome});
      tr.addEventListener('click', go); tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
      return tr;
    }));
  });
  dash.draw('tur-base', (el) => {
    const M = rtMapa(); if (!M) return el.replaceChildren();
    const lst = M.regs.reduce((s, r) => s + r.listados, 0);
    const p = document.createElement('p');
    p.textContent = 'Esta base lista ' + N0.format(M.regs.length) + ' regiões e ' + N0.format(lst) + ' associações de municípios; ' + N0.format(M.munReg.size) + ' municípios foram ligados ao cadastro do painel pelo nome. O mapa da Setur-SP informa 46 regiões e 350 municípios: a diferença vem da base inicial, que inclui a Capital como região própria e associações ainda a validar.' + (M.falta.length ? ' Nomes não encontrados no cadastro do IBGE: ' + M.falta.join('; ') + '.' : ' Todos os nomes foram encontrados no cadastro do IBGE.');
    el.replaceChildren(p);
  });

  // ===== Exportação do pacote (uso interno da equipe): código do rascunho, código publicado e dados, num .zip =====
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (u8) => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const deflar = async (u8) => {
    if (typeof CompressionStream === 'undefined') return null;
    const cs = new CompressionStream('deflate-raw');
    const out = new Response(new Blob([u8]).stream().pipeThrough(cs));
    return new Uint8Array(await out.arrayBuffer());
  };
  // zip mínimo (método 8 = deflate quando disponível, senão 0 = sem compressão)
  const montaZip = async (entradas, aviso) => {
    const enc = new TextEncoder(), partes = [], central = []; let pos = 0;
    for (let i = 0; i < entradas.length; i++) {
      const {nome: nm, dados} = entradas[i];
      aviso('Compactando ' + (i + 1) + ' de ' + entradas.length + ': ' + nm);
      const raw = typeof dados === 'string' ? enc.encode(dados) : dados;
      const crc = crc32(raw), def = await deflar(raw), usa = def && def.length < raw.length, corpo = usa ? def : raw, nb = enc.encode(nm);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, usa ? 8 : 0, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, corpo.length, true); lh.setUint32(22, raw.length, true); lh.setUint16(26, nb.length, true);
      partes.push(new Uint8Array(lh.buffer), nb, corpo);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, usa ? 8 : 0, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, corpo.length, true); ch.setUint32(24, raw.length, true); ch.setUint16(28, nb.length, true); ch.setUint32(42, pos, true);
      central.push(new Uint8Array(ch.buffer), nb);
      pos += 30 + nb.length + corpo.length;
    }
    const tamC = central.reduce((s, p) => s + p.length, 0), fim = new DataView(new ArrayBuffer(22));
    fim.setUint32(0, 0x06054b50, true); fim.setUint16(8, entradas.length, true); fim.setUint16(10, entradas.length, true); fim.setUint32(12, tamC, true); fim.setUint32(16, pos, true);
    return new Blob([...partes, ...central, new Uint8Array(fim.buffer)]);
  };
  const ARQS = ['index.html', 'app.js', 'beta.js', 'boletim.js', 'boletim-dados.js', 'boletim.css', 'beta.css'];
  const exportar = async (aviso) => {
    const db = await claude.use('db'), dl = await claude.use('downloads');
    if (!db) throw new Error('o banco de dados do painel não está disponível nesta visualização');
    if (!dl) throw new Error('o download não está disponível nesta visualização');
    const ent = [];
    const lerTexto = async (p) => { const s = await db.doc(p).get(); const d = s.exists ? s.data() : null; return d && typeof d.text === 'string' ? d.text : null; };
    for (const a of ARQS) {
      aviso('Lendo o código: ' + a);
      const novo = await lerTexto('drafts/shared/files/' + a), antigo = await lerTexto('files/' + a);
      if (novo != null) ent.push({nome: 'novo/' + a, dados: novo});
      if (antigo != null) ent.push({nome: 'antigo/' + a, dados: antigo});
    }
    const meta = {};
    for (const p of ['dash/params', 'dash/meta', 'dash/settings']) { const s = await db.doc(p).get(); if (s.exists) meta[p] = s.data(); }
    const ds = await db.collection('datasets').get(), lista = [];
    ds.docs.forEach((d) => { const v = d.data() || {}; lista.push({id: d.id, ...v}); });
    ent.push({nome: 'dados/_datasets.json', dados: JSON.stringify({meta, datasets: lista}, null, 1)});
    let i = 0;
    for (const d of lista) {
      i++; const url = d.source && d.source.url; if (!url || !/^\/_blob\/[0-9a-f]+$/.test(url)) continue;
      aviso('Baixando dados ' + i + ' de ' + lista.length + ': ' + d.id);
      const r = await fetch(url); if (!r.ok) throw new Error('não foi possível ler os dados de ' + d.id);
      ent.push({nome: 'dados/' + d.id + '.json', dados: new Uint8Array(await r.arrayBuffer())});
    }
    aviso('Baixando o logo');
    try { const r = await fetch('dados/logo-senac.svg'); if (r.ok) ent.push({nome: 'dados/logo-senac.svg', dados: new Uint8Array(await r.arrayBuffer())}); } catch (e) { /* segue sem o logo do cabeçalho */ }
    const zip = await montaZip(ent, aviso);
    aviso('Pacote pronto (' + N1.format(zip.size / 1048576) + ' MB). Confirme o download.');
    await dl.save({filename: 'painel-territorios-criativos-exportacao.zip', data: zip});
    return zip.size;
  };
  dash.draw('exportar', {
    mount: (el) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Gerar pacote de exportação (.zip)';
      const st = document.createElement('span'); st.className = 'exp-st'; st.setAttribute('role', 'status');
      b.addEventListener('click', async () => {
        b.disabled = true;
        try { const t = await exportar((m) => { st.textContent = m; }); st.textContent = 'Pacote baixado (' + N1.format(t / 1048576) + ' MB). Envie o arquivo .zip na conversa com o Claude.'; }
        catch (e) { st.textContent = 'Não foi possível gerar o pacote: ' + ((e && (e.message || e.code)) || 'erro desconhecido') + '.'; }
        finally { b.disabled = false; }
      });
      el.replaceChildren(b, st);
      return {b, st};
    },
    update: () => {},
  });

  // ---------- acessibilidade: abas pelo teclado (setas, Home e End) e atalho para o conteúdo ----------
  const tabs = () => [...document.querySelectorAll('.tab')];
  const syncTab = () => tabs().forEach((b) => b.setAttribute('tabindex', b.getAttribute('aria-selected') === 'true' ? '0' : '-1'));
  tabs().forEach((b) => {
    b.addEventListener('click', () => setTimeout(syncTab, 0));
    b.addEventListener('keydown', (e) => {
      const l = tabs(), i = l.indexOf(b);
      const j = e.key === 'ArrowRight' ? (i + 1) % l.length : e.key === 'ArrowLeft' ? (i - 1 + l.length) % l.length : e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : null;
      if (j === null) return;
      e.preventDefault(); l[j].focus(); l[j].click();
    });
  });
  syncTab();
  dash.onData(syncTab);
  // com o Estado selecionado, esconde a comparação do Estado com ele mesmo (lê o “Nível” mostrado nos filtros)
  // e esconde a comparação quando o território é a própria referência
  const syncSp = () => {
    const nv = document.querySelector('.filters .now .nv');
    const est = !!nv && nv.textContent.trim() === 'Estado';
    const igual = String(dash.params().t ?? '35') === REF();
    document.querySelectorAll('.vs-sp').forEach((e) => { if (e.hidden !== igual) e.hidden = igual; });
    document.querySelectorAll('.vs-est').forEach((e) => { if (e.hidden !== est) e.hidden = est; });
  };
  document.querySelectorAll('#filtros').forEach((n) => new MutationObserver(syncSp).observe(n, {subtree: true, childList: true, characterData: true}));
  dash.onData(syncSp);
  syncSp();
  // ---------- fontes por bloco: referência; a linha “Fonte: …” é escrita só pelo CSS (beta.css) ----------
  const CEMPRE = 'IBGE, Cadastro Central de Empresas (CEMPRE)', CNPJ = 'Receita Federal, cadastro de CNPJ (retrato de 11/01/2026); perímetro SCEIC/Fundação Seade';
  const IDPEC = 'IDPEC-SP, cálculo do painel com IBGE, INEP, Siconfi, DATASUS, ANATEL, REGIC, MinC (SNC) e MUNIC';
  const FONTES = {
    'card-ref': 'IBGE (CEMPRE, PIB), PNAD Contínua, Siconfi, MDIC (Comex Stat) e IDPEC-SP',
    'card-mapa': 'IBGE, INEP, FIRJAN, Siconfi, MinC e MDIC; IDPEC-SP calculado pelo painel', 'card-ranking': 'IBGE, INEP, FIRJAN, Siconfi, MinC e MDIC; IDPEC-SP calculado pelo painel',
    'card-segmentos': CEMPRE + ', 2022–2024', 'card-serie-cri': CEMPRE + ', 2019–2024',
    'card-rouanet': 'Ministério da Cultura, SALIC (projetos de 2019 a 2026)', 'card-pnab': 'Ministério da Cultura, PNAB: execução oficial (01/11/2025) e extratos bancários (até 12/10/2025)',
    'card-tridente': 'IBGE, PNAD Contínua (4 trimestres até o 2º tri. de 2026) e CEMPRE 2024; estimativa do painel', 'card-mtc-grupos': 'IBGE, CEMPRE 2024 e PNAD Contínua; estimativa do painel',
    'card-intens-setores': 'IBGE, PNAD Contínua; Ministério do Trabalho, RAIS 2025 (via Base dos Dados)', 'card-mtc-serie': 'IBGE, CEMPRE 2022–2024 e PNAD Contínua; estimativa do painel',
    'card-emp-grupo': CNPJ, 'card-emp-porte': CNPJ, 'card-emp-ano-grupo': CNPJ, 'card-emp-ano': CNPJ, 'card-emp-mes': CNPJ,
    'card-emp-ponte': 'Receita Federal, CNPJ (jan/2026) e ' + CEMPRE + ' 2024', 'card-emp-mort': 'Receita Federal, CNPJ (jan/2026); métrica de sobrevivência do Sebrae',
    'card-emp-ref': 'Secretaria da Cultura, Economia e Indústria Criativas e Fundação Seade, Panorama (14/10/2026); Receita Federal',
    'card-gasto-serie': 'Tesouro Nacional, Siconfi/DCA 2014–2025; IBGE, IPCA e estimativas de população', 'card-gasto-sub': 'Tesouro Nacional, Siconfi/DCA 2025 (função 13 e subfunção 23.695)',
    'card-comex-serie': 'MDIC, Comex Stat (2023–2025)', 'card-comex-grupos': 'MDIC, Comex Stat (2025)', 'card-comex-blocos': 'MDIC, Comex Stat (2025)', 'card-comex-blocos-mun': 'MDIC, Comex Stat por município e bloco (2025)',
    'card-ideb': 'INEP, IDEB 2015–2025', 'card-fluxo': 'INEP, Censo Escolar e Indicadores de Rendimento 2025', 'card-infra': 'INEP, microdados do Censo Escolar 2025',
    'card-idpec-ind': IDPEC, 'card-idpec-disp': IDPEC + '; IBGE, CEMPRE 2024', 'card-idpec-tab': IDPEC,
    'card-corr': 'Cálculo do painel com IDPEC-SP, IBGE (CEMPRE 2024) e Censo 2022', 'card-gov': 'Ministério da Cultura, Sistema Nacional de Cultura (2026); IBGE, MUNIC 2024 e 2018',
    'card-pop': 'IBGE, Censo 2022 e estimativas de população', 'card-pib': 'IBGE, PIB dos Municípios 2019–2023', 'card-va': 'IBGE, PIB dos Municípios 2021', 'card-ifdm': 'FIRJAN, IFDM edição 2025 (anos-base 2013–2023)',
    'card-eco-retrato': CEMPRE + ' 2022–2024; Receita Federal, CNPJ (jan/2026); IDPEC-SP; percentis calculados pelo painel', 'card-eco-destaque': CEMPRE + ' 2024; quociente locacional calculado pelo painel',
    'card-cult-c2': 'Ministério da Cultura, Portal CultBR: PAR habilitados e editais da PNAB (coleta de 15/12/2026)',
    'card-par-parcelas': 'Ministério da Cultura, painel da PNAB: tabela do PAR do Ciclo 2 (15/12/2026)', 'card-par-metas': 'Ministério da Cultura, painel da PNAB: metas do PAR, parcela 1 (15/12/2026)', 'card-par-cv': 'Ministério da Cultura, painel da PNAB: atividades de Cultura Viva, parcela 1 (15/12/2026)', 'card-par-det': 'Ministério da Cultura, painel da PNAB: detalhamento das atividades, parcela 1 (15/12/2026)', 'card-par-exec': 'Ministério da Cultura, painel da PNAB: execução do objeto, editais do Ciclo 2 vinculados ao PAR (11/12/2026)',
    'card-municipios': 'IBGE, INEP e FIRJAN', 'card-cmp-tab': 'IBGE, INEP, FIRJAN, MinC e IDPEC-SP', 'card-cmp-bar': 'IBGE, INEP, FIRJAN, MinC e IDPEC-SP',
  };
  document.querySelectorAll('#pular').forEach((b) => b.addEventListener('click', () => {
    const s = document.querySelector('[role=tabpanel]:not([hidden])');
    if (s) { s.setAttribute('tabindex', '-1'); s.focus(); s.scrollIntoView({block: 'start'}); }
  }));
})();
