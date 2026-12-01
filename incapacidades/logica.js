  /* ===== Tablero de Incapacidades: solo composición con clases del tablero aprobado (delegado-ooad) y badges Cartillas ===== */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = new Intl.NumberFormat('es-MX'), fmt = n => nf.format(Math.round(n));
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const META = 90;
  const nivel = p => p >= META ? 'alto' : p >= 75 ? 'medio' : 'bajo';
  const tagAprob = p => `<span class="s-tag s-tag--${nivel(p)}"><i aria-hidden="true"></i>Aprobación ${p} %</span>`;
  const barra = p => `<span class="s-barra s-barra--${nivel(p)}" role="img" aria-label="Aprobación ${p} %"><span style="width:${Math.min(100, p)}%"></span></span>`;
  const cump = p => `<span class="s-rank__cump">${tagAprob(p)}${barra(p)}</span>`;

  /* ----- Catálogo simulado (sin datos reales) ----- */
  const OOADS = [['Aguascalientes',0.6],['Baja California',1.4],['Baja California Sur',0.35],['Campeche',0.3],['Chiapas',0.6],['Chihuahua',1.3],['Ciudad de México Norte',2.2],['Ciudad de México Sur',2.3],['Coahuila',1.2],['Colima',0.3],['Durango',0.4],['Guanajuato',1.5],['Guerrero',0.5],['Hidalgo',0.6],['Jalisco',2.4],['México Oriente',1.6],['México Poniente',1.4],['Michoacán',0.9],['Morelos',0.5],['Nayarit',0.35],['Nuevo León',2.3],['Oaxaca',0.5],['Puebla',1.1],['Querétaro',0.9],['Quintana Roo',0.7],['San Luis Potosí',0.7],['Sinaloa',0.9],['Sonora',1.0],['Tabasco',0.45],['Tamaulipas',1.1],['Tlaxcala',0.3],['Veracruz Norte',0.8],['Veracruz Sur',0.7],['Yucatán',0.7],['Zacatecas',0.35]];
  const TIPOS = ['Enfermedad general', 'Riesgo de trabajo', 'Maternidad', 'Licencia 140 Bis'];
  const TIPO_MOD = [1, 0.86, 1.04, 0.9];
  const NIVELES = ['Primer nivel', 'Segundo nivel', 'Tercer nivel'];
  const NIVEL_UNIDADES = ['UMF', 'HGZ, HGR y UMAA', 'UMAE'];
  const ESTATUS = [['aut', 'Autorizadas'], ['noaut', 'No autorizadas'], ['pend', 'Pendientes de autorización']];
  const MESES = ['Dic 2025', 'Ene 2026', 'Feb 2026', 'Mar 2026', 'Abr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Ago 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026'];
  const MESES_LARGO = ['diciembre 2025', 'enero 2026', 'febrero 2026', 'marzo 2026', 'abril 2026', 'mayo 2026', 'junio 2026', 'julio 2026', 'agosto 2026', 'septiembre 2026', 'octubre 2026', 'noviembre 2026'];
  const ESTACION = [0.9, 1.14, 1.08, 1.0, 0.95, 0.97, 0.99, 0.96, 1.0, 1.03, 1.04, 1.02];
  const SUMA_EST = ESTACION.reduce((a, b) => a + b, 0);
  const PERIODOS = [['acum', 'Últimos 12 meses'], ['t3', 'Últimos 3 meses'], ...MESES.map((m, i) => [String(i), MESES_LARGO[i].replace(/^./, c => c.toUpperCase())]).reverse()];
  const POR_PAGINA = 15, TOTAL_UNIDADES = 1250;

  let semilla = 20261201;
  const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647;
  const sumaPeso = OOADS.reduce((a, o) => a + o[1], 0);
  const cuotas = OOADS.map(o => { const c = o[1] / sumaPeso * TOTAL_UNIDADES; return { n: Math.floor(c), r: c - Math.floor(c) }; });
  cuotas.slice().sort((a, b) => b.r - a.r).slice(0, TOTAL_UNIDADES - cuotas.reduce((a, c) => a + c.n, 0)).forEach(c => c.n++);
  const UNIDADES = [];
  OOADS.forEach((o, oi) => {
    const n = cuotas[oi].n, w = o[1], n3 = w >= 2 ? 3 : w >= 1.1 ? 2 : w >= 0.6 ? 1 : 0, n2 = Math.max(2, Math.round((n - n3) * 0.21));
    const sesgo = 0.85 + azar() * 0.3; let k1 = 1, k2 = 1, k3 = 1;
    for (let i = 0; i < n; i++) {
      const nv = i < n2 ? 2 : i < n2 + n3 ? 3 : 1;
      let nombre, E, p, P = 0;
      if (nv === 1) { nombre = `UMF ${k1++} ${o[0]}`; E = 20 + azar() * 190; p = Math.min(1, 0.86 + azar() * 0.16); if (azar() < 0.12) p -= 0.12 + azar() * 0.2; if (azar() < 0.02) P = 1 + Math.floor(azar() * 2); }
      else if (nv === 2) { const r = azar(); nombre = `${r < 0.7 ? 'HGZ' : r < 0.9 ? 'HGR' : 'UMAA'} ${k2++} ${o[0]}`; E = (azar() < 0.08 ? 8 : 150) + azar() * 600; p = (0.2 + azar() * 0.4) * sesgo; }
      else { nombre = `UMAE ${k3++} ${o[0]}`; E = 120 + azar() * 380; p = (0.15 + azar() * 0.3) * sesgo; }
      const t = [0.7 + azar() * 0.1, 0.08 + azar() * 0.06, nv === 3 ? 0.05 : 0.1 + azar() * 0.05, 0.01 + azar() * 0.02], st = t.reduce((a, b) => a + b, 0);
      UNIDADES.push({ id: UNIDADES.length, ooad: o[0], nombre, nivel: nv, E, p: Math.max(0, p), P, tipo: t.map(x => x / st), g: 0.92 + azar() * 0.18 });
    }
  });

  /* ----- Estado ----- */
  const inicial = () => ({ periodo: 'acum', ooad: '', unidad: '', nivel: '', tipo: '', estatus: '', tab: 'ind', orden: { k: 'aprob', dir: 1 }, pagina: 1 });
  let ui = inicial();

  /* ----- Cálculo ----- */
  function mesesDe(per) { if (per === 'acum') return [...Array(12).keys()]; if (per === 't3') return [9, 10, 11]; return [+per]; }
  function cifras(u, meses, tipo) {
    const mf = meses.reduce((a, m) => a + ESTACION[m], 0) / SUMA_EST, nov = meses.includes(11) ? 1 : 0;
    const tipos = tipo === '' ? [0, 1, 2, 3] : [+tipo];
    let aut = 0, noaut = 0, pend = 0;
    tipos.forEach(t => { const e = Math.round(u.E * u.tipo[t] * mf), a = Math.round(e * Math.min(0.995, u.p * TIPO_MOD[t])); aut += a; noaut += e - a; pend += Math.round(u.P * u.tipo[t] * nov); });
    return { aut, noaut, pend, env: aut + noaut + pend };
  }
  const vacio = () => ({ aut: 0, noaut: 0, pend: 0, env: 0, n: 0 });
  const sumar = (t, c) => { t.aut += c.aut; t.noaut += c.noaut; t.pend += c.pend; t.env += c.env; t.n++; return t; };
  function alcance(sinNivel) {
    return UNIDADES.filter(u => (!ui.ooad || u.ooad === ui.ooad) && (ui.unidad === '' || u.id === +ui.unidad) && (sinNivel || !ui.nivel || String(u.nivel) === ui.nivel));
  }
  function anterior(us, tipo) {
    const per = ui.periodo;
    if (per === 'acum') return us.reduce((t, u) => { const c = cifras(u, mesesDe('acum'), tipo); t.env += c.env / u.g; return t; }, { env: 0 }).env;
    const prev = per === 't3' ? [6, 7, 8] : +per > 0 ? [+per - 1] : null;
    if (!prev) return null;
    return us.reduce((a, u) => a + cifras(u, prev, tipo).env, 0);
  }

  /* ----- Piezas ----- */
  function selectCampo(campo, etiqueta, opciones, valor, deshabilitado) {
    return `<div class="s-field"><label for="f-${campo}">${etiqueta}</label><span class="s-control"><select class="s-select" id="f-${campo}" data-campo="${campo}"${deshabilitado ? ' disabled' : ''}>${opciones.map(([v, t]) => `<option value="${esc(v)}"${v === valor ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select><span class="s-control__icono s-control__icono--der">${I.abajo}</span></span></div>`;
  }
  function kpi(titulo, icono, variante, valor, de, extra, brecha) {
    return `<article class="s-card s-kpi">
      <header class="s-kpi__cab"><span class="s-kpi__icono${variante ? ' s-kpi__icono--' + variante : ''}">${icono}</span><h3 class="s-kpi__titulo">${titulo}</h3></header>
      <p class="s-kpi__fila"><span class="s-kpi__valor s-num">${fmt(valor)}</span><span class="s-kpi__de">${de}</span>${extra.badge || ''}</p>
      ${extra.barra || ''}
      <p class="s-kpi__brecha">${brecha}</p></article>`;
  }
  function filaRank(attrs, nombre, sub, p, derecha, fija) {
    const tag = fija ? 'li' : 'li';
    const inner = `<span class="s-rank__nombre">${esc(nombre)}<span class="s-rank__sub">${sub}</span></span>${cump(p)}<span class="s-rank__falta s-num">${derecha}</span>`;
    return fija ? `<${tag} class="s-rank__fila s-rank__fila--fija">${inner}</${tag}>` : `<${tag}><button class="s-rank__fila" type="button" ${attrs}>${inner}</button></${tag}>`;
  }
  function tarjetaRank(id, titulo, sub, filas, clase) {
    return `<section class="s-card s-rank${clase ? ' ' + clase : ''}" aria-labelledby="${id}"><div class="s-rank__cab"><div><h2 id="${id}" class="s-seccion__h">${titulo}</h2><p class="s-rank__sub">${sub}</p></div></div>
      ${filas ? `<ol class="s-rank__lista">${filas}</ol>` : '<p class="s-vacio">Sin resultados con estos filtros.</p>'}</section>`;
  }
  const faltaMeta = p => p >= META ? 'Cumple la meta' : `Faltan ${META - p} pts`;
  const periodoTxt = () => ui.periodo === 'acum' ? 'Diciembre 2025 a noviembre 2026' : ui.periodo === 't3' ? 'Septiembre a noviembre 2026' : PERIODOS.find(x => x[0] === ui.periodo)[1];

  /* ----- Cabecera ----- */
  function cabecera() {
    const u = ui.unidad !== '' ? UNIDADES[+ui.unidad] : null;
    const migas = [['nacional', 'Nivel nacional']];
    if (ui.ooad) migas.push(['ooad', 'OOAD ' + ui.ooad]);
    if (u) migas.push(['unidad', u.nombre]);
    const ruta = `<nav class="s-ruta" aria-label="Ruta de navegación"><ol><li><a href="#">Sistema de Información Ejecutiva</a></li><li><a href="#">Prestaciones económicas y sociales</a></li>${migas.map(([k, t], i) => i === migas.length - 1 ? `<li><span aria-current="page">${esc(t)}</span></li>` : `<li><a href="#" data-ir="${k}">${esc(t)}</a></li>`).join('')}</ol></nav>`;
    const atras = migas.length > 1 ? `<a class="s-btn-atras" href="#" data-ir="${migas[migas.length - 2][0]}" aria-label="Regresar a ${esc(migas[migas.length - 2][1])}">${I.flecha}</a>` : '';
    const alc = u ? u.nombre : ui.ooad ? 'OOAD ' + ui.ooad : 'Nivel nacional';
    return `${ruta}<div class="s-encabezado"><div class="s-encabezado__izq">${atras}<div class="s-titulo"><h1 tabindex="-1" id="titulo">Incapacidades</h1><span class="s-titulo__meta">${esc(alc)} · Datos al 30 nov 2026</span></div></div>
      <div class="s-periodo">${selectCampo('periodo', 'Periodo', PERIODOS, ui.periodo)}</div></div>`;
  }
  function filtros() {
    const unidades = ui.ooad ? UNIDADES.filter(u => u.ooad === ui.ooad && (!ui.nivel || String(u.nivel) === ui.nivel)).map(u => [String(u.id), u.nombre]) : [];
    const activo = ui.ooad || ui.unidad !== '' || ui.nivel || ui.tipo || ui.estatus || ui.periodo !== 'acum';
    return selectCampo('ooad', 'OOAD', [['', 'Todos'], ...OOADS.map(o => [o[0], o[0]])], ui.ooad)
      + selectCampo('unidad', 'Unidad', [['', ui.ooad ? 'Todas las unidades' : 'Selecciona un OOAD'], ...unidades], ui.unidad, !ui.ooad)
      + selectCampo('nivel', 'Nivel de atención', [['', 'Todos'], ...NIVELES.map((n, i) => [String(i + 1), n])], ui.nivel)
      + selectCampo('tipo', 'Tipo de incapacidad', [['', 'Todos'], ...TIPOS.map((t, i) => [String(i), t])], ui.tipo)
      + selectCampo('estatus', 'Estatus', [['', 'Todos'], ...ESTATUS], ui.estatus)
      + `<div class="s-filtros__acciones"><button class="s-btn s-btn--outlined" type="button" data-limpiar${activo ? '' : ' disabled'}>Limpiar</button></div>`;
  }
  function pestanas() {
    const ops = [['ind', 'Indicadores'], ['tabla', ui.ooad ? 'Unidades médicas' : 'OOAD'], ['mes', 'Evolución mensual']];
    return ops.map(([k, t]) => `<button class="s-tab" type="button" role="tab" id="tab-${k}" data-tab="${k}" aria-selected="${k === ui.tab}" aria-controls="panel" tabindex="${k === ui.tab ? 0 : -1}">${t}</button>`).join('');
  }

  /* ----- Vista: Indicadores ----- */
  function vIndicadores() {
    const meses = mesesDe(ui.periodo), us = alcance(), t = us.reduce((a, u) => sumar(a, cifras(u, meses, ui.tipo)), vacio());
    const ap = pct(t.aut, t.env), prev = anterior(us, ui.tipo), dif = prev ? (t.env / prev - 1) * 100 : null;
    const difTxt = dif == null ? 'Sin periodo anterior' : `${dif > 0 ? '+' : ''}${dif.toFixed(1)} % vs periodo anterior`;
    const porNivel = [1, 2, 3].map(nv => us.filter(u => u.nivel === nv).reduce((a, u) => sumar(a, cifras(u, meses, ui.tipo)), vacio()));
    const mayorNoAut = porNivel.map((x, i) => [i, x.noaut]).sort((a, b) => b[1] - a[1])[0];
    const kpis = `<div class="s-kpis">
      ${kpi('Enviadas a autorización', I.doc, 'azul', t.env, 'certificados', { badge: `<span class="badge badge--blue">${difTxt}</span>` }, `En ${fmt(t.n)} unidades médicas`)}
      ${kpi('Autorizadas', I.pulso, '', t.aut, `de ${fmt(t.env)}`, { badge: tagAprob(ap), barra: `<div class="s-barra s-barra--${nivel(ap)}" role="img" aria-label="Aprobación ${ap} %"><span style="width:${ap}%"></span></div>` }, ap >= META ? `Cumple la meta de ${META} %` : `Faltan <strong class="s-num">${META - ap} pts</strong> para la meta de ${META} %`)}
      ${kpi('No autorizadas', I.cerrar, 'lila', t.noaut, `de ${fmt(t.env)}`, { badge: `<span class="badge badge--pink">${pct(t.noaut, t.env)} % de las enviadas</span>` }, t.noaut ? `<strong class="s-num">${pct(mayorNoAut[1], t.noaut)} %</strong> en ${NIVELES[mayorNoAut[0]].toLowerCase()}` : 'Sin rechazos en el periodo')}
      ${kpi('Pendientes de autorización', I.calendario, 'azul', t.pend, `de ${fmt(t.env)}`, { badge: `<span class="badge badge--orange">${pct(t.pend, t.env)} % de las enviadas</span>` }, t.pend ? 'Enviadas en noviembre 2026, sin dictamen' : 'Sin pendientes en el periodo')}
    </div>`;
    const filasNivel = porNivel.map((x, i) => x.n ? filaRank(`data-filtro="nivel" data-valor="${i + 1}"`, NIVELES[i], `${NIVEL_UNIDADES[i]} · ${fmt(x.n)} unidades · ${fmt(x.env)} enviadas`, pct(x.aut, x.env), `${fmt(x.noaut)} no autorizadas`) : '').join('');
    let candidatos, tituloLejos, attr;
    if (!ui.ooad) { candidatos = OOADS.map(o => ({ nombre: 'OOAD ' + o[0], k: o[0], c: us.filter(u => u.ooad === o[0]).reduce((a, u) => sumar(a, cifras(u, meses, ui.tipo)), vacio()) })); tituloLejos = 'OOAD más lejos de la meta'; attr = x => `data-filtro="ooad" data-valor="${esc(x.k)}"`; }
    else { candidatos = us.map(u => ({ nombre: u.nombre, k: u.id, nv: u.nivel, c: cifras(u, meses, ui.tipo) })); tituloLejos = 'Unidades más lejos de la meta'; attr = x => `data-filtro="unidad" data-valor="${x.k}"`; }
    const lejos = candidatos.filter(x => x.c.env > 0).map(x => Object.assign(x, { p: pct(x.c.aut, x.c.env) })).sort((a, b) => a.p - b.p || b.c.noaut - a.c.noaut).slice(0, 5);
    const filasLejos = lejos.map(x => filaRank(attr(x), x.nombre, `${x.nv ? NIVELES[x.nv - 1] + ' · ' : ''}${fmt(x.c.env)} enviadas · ${fmt(x.c.noaut)} no autorizadas`, x.p, faltaMeta(x.p))).join('');
    const porTipo = TIPOS.map((_, i) => us.reduce((a, u) => sumar(a, cifras(u, meses, String(i))), vacio()));
    const totTipo = porTipo.reduce((a, x) => a + x.env, 0);
    const filasTipo = porTipo.map((x, i) => (ui.tipo === '' || ui.tipo === String(i)) && x.env ? filaRank(`data-filtro="tipo" data-valor="${i}"`, TIPOS[i], `${fmt(x.env)} enviadas · ${pct(x.env, totTipo)} % del total`, pct(x.aut, x.env), `${fmt(x.noaut)} no autorizadas`) : '').join('');
    return `<section class="s-seccion" aria-labelledby="t-cert"><div class="s-seccion__cab"><h2 id="t-cert" class="s-seccion__h">Certificados de incapacidad</h2><p class="s-periodo">${esc(periodoTxt())}</p></div>${kpis}</section>
      ${tarjetaRank('t-lejos', tituloLejos, 'Las 5 con menor porcentaje de aprobación', filasLejos)}
      <div class="s-bloques">
        ${tarjetaRank('t-niv', 'Aprobación por nivel de atención', `Meta: ${META} % de aprobación`, filasNivel)}
        ${tarjetaRank('t-tipo', 'Aprobación por tipo de incapacidad', `Meta: ${META} % de aprobación`, filasTipo)}
      </div>`;
  }

  /* ----- Vista: tabla de OOAD o de unidades ----- */
  function thOrden(k, texto, der) {
    const act = ui.orden.k === k, aria = act ? (ui.orden.dir > 0 ? 'ascending' : 'descending') : 'none';
    return `<th scope="col" class="s-th-ord${der ? ' s-der' : ''}" aria-sort="${aria}"><button class="s-lista__ord${act ? ' is-activa' : ''}" type="button" data-ordenar="${k}">${texto}<span class="s-lista__chev" aria-hidden="true">${I.ordenar}</span></button></th>`;
  }
  function paginacion(total) {
    const pags = Math.max(1, Math.ceil(total / POR_PAGINA)); if (pags === 1) return '';
    const p = ui.pagina, ini = (p - 1) * POR_PAGINA + 1, fin = Math.min(total, p * POR_PAGINA);
    const nums = []; for (let i = 1; i <= pags; i++) if (i === 1 || i === pags || Math.abs(i - p) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
    return `<nav class="s-paginacion" aria-label="Paginación de la lista"><span class="s-paginacion__info s-num">${fmt(ini)}–${fmt(fin)} de ${fmt(total)}</span>
      <ul><li><button class="s-pag" type="button" data-pag="${p - 1}" aria-label="Página anterior"${p <= 1 ? ' disabled' : ''}>${I.izq}</button></li>
      ${nums.map(n => n === '…' ? '<li aria-hidden="true" class="s-pag-puntos">…</li>' : `<li><button class="s-pag" type="button" data-pag="${n}"${n === p ? ' aria-current="page"' : ''} aria-label="Página ${n}">${n}</button></li>`).join('')}
      <li><button class="s-pag" type="button" data-pag="${p + 1}" aria-label="Página siguiente"${p >= pags ? ' disabled' : ''}>${I.der}</button></li></ul></nav>`;
  }
  function vTabla() {
    const meses = mesesDe(ui.periodo), porUnidad = !!ui.ooad;
    let filas = porUnidad
      ? alcance().map(u => ({ id: u.id, nombre: u.nombre, nv: u.nivel, c: cifras(u, meses, ui.tipo) }))
      : OOADS.map(o => ({ id: o[0], nombre: o[0], c: UNIDADES.filter(u => u.ooad === o[0] && (!ui.nivel || String(u.nivel) === ui.nivel)).reduce((a, u) => sumar(a, cifras(u, meses, ui.tipo)), vacio()) }));
    if (ui.estatus) filas = filas.filter(x => x.c[ui.estatus] > 0);
    filas.forEach(x => { x.p = pct(x.c.aut, x.c.env); });
    const { k, dir } = ui.orden;
    const val = x => k === 'nombre' ? x.nombre : k === 'aprob' ? x.p : x.c[k];
    filas.sort((a, b) => { const va = val(a), vb = val(b); return (typeof va === 'string' ? va.localeCompare(vb, 'es', { numeric: true }) : va - vb) * dir; });
    const total = filas.length, pags = Math.max(1, Math.ceil(total / POR_PAGINA)); if (ui.pagina > pags) ui.pagina = pags;
    const pag = filas.slice((ui.pagina - 1) * POR_PAGINA, ui.pagina * POR_PAGINA);
    const nivelBadge = nv => `<span class="badge badge--${['blue', 'yellow', 'pink'][nv - 1]}">${NIVELES[nv - 1]}</span>`;
    const cuerpo = pag.length ? pag.map(x => `<tr>
        <td><a href="#" data-filtro="${porUnidad ? 'unidad' : 'ooad'}" data-valor="${esc(x.id)}">${esc(x.nombre)}</a></td>
        ${porUnidad ? `<td>${nivelBadge(x.nv)}</td>` : ''}
        <td class="s-der s-num">${fmt(x.c.env)}</td><td class="s-der s-num">${fmt(x.c.aut)}</td><td class="s-der s-num">${fmt(x.c.noaut)}</td><td class="s-der s-num">${fmt(x.c.pend)}</td>
        <td><span class="s-cump">${tagAprob(x.p)}${barra(x.p)}</span></td></tr>`).join('')
      : `<tr><td colspan="${porUnidad ? 7 : 6}" class="s-vacio">Sin resultados con estos filtros.</td></tr>`;
    const titulo = porUnidad ? `Unidades médicas · OOAD ${ui.ooad}` : 'OOAD';
    return `<section class="s-seccion" aria-labelledby="t-tabla"><div class="s-seccion__cab"><h2 id="t-tabla" class="s-seccion__h">${esc(titulo)}</h2><p class="s-periodo">${esc(periodoTxt())}</p></div>
      <div class="s-card s-tabla-card"><div class="s-tabla-scroll" role="region" aria-labelledby="t-tabla" tabindex="0"><table class="s-tabla s-tabla--ord"><caption class="s-sr">${esc(titulo)}: certificados de incapacidad por estatus y porcentaje de aprobación</caption>
        <thead><tr>${thOrden('nombre', porUnidad ? 'Unidad médica' : 'OOAD')}${porUnidad ? '<th scope="col">Nivel</th>' : ''}${thOrden('env', 'Enviadas', 1)}${thOrden('aut', 'Autorizadas', 1)}${thOrden('noaut', 'No autorizadas', 1)}${thOrden('pend', 'Pendientes', 1)}${thOrden('aprob', 'Aprobación')}</tr></thead>
        <tbody>${cuerpo}</tbody></table></div></div>${paginacion(total)}</section>`;
  }

  /* ----- Vista: evolución mensual ----- */
  function vMes() {
    const us = alcance(), sel = mesesDe(ui.periodo);
    const filas = MESES.map((m, i) => { const c = us.reduce((a, u) => sumar(a, cifras(u, [i], ui.tipo)), vacio()); return filaRank('', MESES_LARGO[i].replace(/^./, x => x.toUpperCase()), `${fmt(c.env)} enviadas${sel.includes(i) && ui.periodo !== 'acum' ? ' · en el periodo seleccionado' : ''}`, pct(c.aut, c.env), `${fmt(c.noaut)} no autorizadas`, true); }).reverse().join('');
    return tarjetaRank('t-mes', 'Aprobación mes a mes', `Meta: ${META} % de aprobación`, filas);
  }

  /* ----- Render y eventos ----- */
  function render(foco) {
    document.getElementById('cabecera').innerHTML = cabecera();
    document.getElementById('filtros').innerHTML = filtros();
    document.getElementById('pestanas').innerHTML = pestanas();
    document.getElementById('panel').setAttribute('aria-labelledby', 'tab-' + ui.tab);
    document.getElementById('panel').innerHTML = ui.tab === 'ind' ? vIndicadores() : ui.tab === 'tabla' ? vTabla() : vMes();
    if (foco) { const el = document.querySelector(foco); if (el) el.focus(); }
  }
  function ir(destino) {
    if (destino === 'nacional') { ui.ooad = ''; ui.unidad = ''; }
    if (destino === 'ooad') ui.unidad = '';
    ui.pagina = 1; render('#titulo');
  }
  document.addEventListener('change', e => {
    const c = e.target.dataset && e.target.dataset.campo; if (!c) return;
    ui[c] = e.target.value; ui.pagina = 1;
    if (c === 'ooad' || c === 'nivel') ui.unidad = '';
    if (c === 'estatus' && ui.estatus) ui.orden = { k: ui.estatus, dir: -1 };
    render('#f-' + c);
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-tab],[data-ir],[data-filtro],[data-ordenar],[data-pag],[data-limpiar]'); if (!t || t.disabled) return;
    if (t.dataset.tab) { ui.tab = t.dataset.tab; ui.pagina = 1; render('#tab-' + ui.tab); return; }
    e.preventDefault();
    if (t.dataset.ir) return ir(t.dataset.ir);
    if (t.dataset.filtro) {
      const f = t.dataset.filtro, v = t.dataset.valor;
      if (f === 'ooad') { ui.ooad = v; ui.unidad = ''; ui.tab = 'ind'; }
      else if (f === 'unidad') { ui.unidad = v; ui.tab = 'ind'; }
      else ui[f] = ui[f] === v ? '' : v;
      ui.pagina = 1; render('#titulo'); window.scrollTo({ top: 0 }); return;
    }
    if (t.dataset.ordenar) { const k = t.dataset.ordenar; ui.orden = ui.orden.k === k ? { k, dir: -ui.orden.dir } : { k, dir: k === 'nombre' || k === 'aprob' ? 1 : -1 }; ui.pagina = 1; render(`[data-ordenar="${k}"]`); return; }
    if (t.dataset.pag) { ui.pagina = +t.dataset.pag; render(); document.getElementById('t-tabla').scrollIntoView({ block: 'start' }); return; }
    if (t.hasAttribute('data-limpiar')) { ui = inicial(); render('#f-ooad'); }
  });
  document.getElementById('pestanas').addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const ks = ['ind', 'tabla', 'mes'], i = ks.indexOf(ui.tab);
    ui.tab = ks[(i + (e.key === 'ArrowRight' ? 1 : 2)) % 3]; ui.pagina = 1; render('#tab-' + ui.tab);
  });
  render();
