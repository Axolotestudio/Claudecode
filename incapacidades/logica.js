  /* ===== Tablero de Incapacidades: solo composición con clases del tablero aprobado (delegado-ooad) y badges Cartillas ===== */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = new Intl.NumberFormat('es-MX'), fmt = n => nf.format(Math.round(n));
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

  /* ----- Catálogo simulado (sin datos reales) ----- */
  const OOADS = [['Aguascalientes',0.6],['Baja California',1.4],['Baja California Sur',0.35],['Campeche',0.3],['Chiapas',0.6],['Chihuahua',1.3],['Ciudad de México Norte',2.2],['Ciudad de México Sur',2.3],['Coahuila',1.2],['Colima',0.3],['Durango',0.4],['Guanajuato',1.5],['Guerrero',0.5],['Hidalgo',0.6],['Jalisco',2.4],['México Oriente',1.6],['México Poniente',1.4],['Michoacán',0.9],['Morelos',0.5],['Nayarit',0.35],['Nuevo León',2.3],['Oaxaca',0.5],['Puebla',1.1],['Querétaro',0.9],['Quintana Roo',0.7],['San Luis Potosí',0.7],['Sinaloa',0.9],['Sonora',1.0],['Tabasco',0.45],['Tamaulipas',1.1],['Tlaxcala',0.3],['Veracruz Norte',0.8],['Veracruz Sur',0.7],['Yucatán',0.7],['Zacatecas',0.35]];
  const NIVELES = ['Primer nivel', 'Segundo nivel', 'Tercer nivel'];
  const NIVEL_UNIDADES = ['UMF', 'HGZ, HGR y UMAA', 'UMAE'];
  /* Tipo de incapacidad = resultado de la autorización */
  const TIPOS = { aut: 'Autorizadas', noaut: 'No autorizadas', pend: 'Pendientes de autorización' };
  const TIPO_BADGE = { aut: 'green', noaut: 'pink', pend: 'orange' };
  const ESTACION = [0.9, 1.14, 1.08, 1.0, 0.95, 0.97, 0.99, 0.96, 1.0, 1.03, 1.04, 1.02];
  const SUMA_EST = ESTACION.reduce((a, b) => a + b, 0);
  const INI = '2025-12-01', FIN = '2026-11-30';
  const POR_PAGINA = 10, TOTAL_UNIDADES = 1250;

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
      if (nv === 1) { nombre = `UMF ${k1++} ${o[0]}`; E = 20 + azar() * 190; p = Math.min(0.995, 0.86 + azar() * 0.16); if (azar() < 0.12) p -= 0.12 + azar() * 0.2; if (azar() < 0.02) P = 1 + Math.floor(azar() * 2); }
      else if (nv === 2) { const r = azar(); nombre = `${r < 0.7 ? 'HGZ' : r < 0.9 ? 'HGR' : 'UMAA'} ${k2++} ${o[0]}`; E = (azar() < 0.08 ? 8 : 150) + azar() * 600; p = (0.2 + azar() * 0.4) * sesgo; }
      else { nombre = `UMAE ${k3++} ${o[0]}`; E = 120 + azar() * 380; p = (0.15 + azar() * 0.3) * sesgo; }
      UNIDADES.push({ id: UNIDADES.length, ooad: o[0], nombre, nivel: nv, E, p: Math.max(0, p), P, g: 0.92 + azar() * 0.18 });
    }
  });

  /* ----- Estado ----- */
  const inicial = () => ({ desde: INI, hasta: FIN, dDesde: INI, dHasta: FIN, ooad: '', unidad: '', nivel: '', tipo: '', orden: { k: 'noaut', dir: -1 }, pagina: 1, comparar: [], compAbierto: false });
  let ui = inicial();

  const MAX_COMP = 3;
  /* ----- Cálculo ----- */
  /* Fracción de cada mes (dic 2025 a nov 2026) cubierta por el rango Desde/Hasta */
  function factores() {
    const f = s => { const p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }, ini = f(ui.desde), fin = f(ui.hasta);
    return [[2025, 11], [2026, 0], [2026, 1], [2026, 2], [2026, 3], [2026, 4], [2026, 5], [2026, 6], [2026, 7], [2026, 8], [2026, 9], [2026, 10]].map(([y, m]) => {
      const d0 = new Date(y, m, 1), dias = new Date(y, m + 1, 0).getDate(), d1 = new Date(y, m, dias), a = ini > d0 ? ini : d0, b = fin < d1 ? fin : d1;
      return b < a ? 0 : (Math.round((b - a) / 864e5) + 1) / dias;
    });
  }
  function cifras(u, fm) {
    const mf = fm.reduce((a, x, i) => a + x * ESTACION[i], 0) / SUMA_EST;
    const e = Math.round(u.E * mf), aut = Math.round(e * u.p), pend = fm[11] > 0 ? u.P : 0;
    return { aut, noaut: e - aut, pend, env: e + pend };
  }
  const vacio = () => ({ aut: 0, noaut: 0, pend: 0, env: 0, n: 0 });
  const sumar = (t, c) => { t.aut += c.aut; t.noaut += c.noaut; t.pend += c.pend; t.env += c.env; t.n++; return t; };
  const total = (us, fm) => us.reduce((a, u) => sumar(a, cifras(u, fm)), vacio());
  const alcance = sinNivel => UNIDADES.filter(u => (!ui.ooad || u.ooad === ui.ooad) && (ui.unidad === '' || u.id === +ui.unidad) && (sinNivel || !ui.nivel || String(u.nivel) === ui.nivel));
  const medida = () => ui.tipo || 'noaut';

  /* ----- Piezas ----- */
  const badge = (color, texto) => `<span class="badge badge--${color}">${texto}</span>`;
  function selectCampo(campo, etiqueta, opciones, valor, deshabilitado) {
    return `<div class="s-field"><label for="f-${campo}">${etiqueta}</label><span class="s-control"><select class="s-select" id="f-${campo}" data-campo="${campo}"${deshabilitado ? ' disabled' : ''}>${opciones.map(([v, t]) => `<option value="${esc(v)}"${v === valor ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select><span class="s-control__icono s-control__icono--der">${I.abajo}</span></span></div>`;
  }
  function campoFecha(id, etiqueta, valor, min, max) {
    return `<div class="s-field"><label for="${id}">${etiqueta}</label><span class="s-control"><span class="s-control__icono s-control__icono--izq">${I.calendario}</span><input class="s-input" type="date" id="${id}" value="${valor}" min="${min}" max="${max}" required></span></div>`;
  }
  function kpi(titulo, icono, variante, valor, de, badgeHtml, brecha) {
    return `<article class="s-card s-kpi">
      <header class="s-kpi__cab"><span class="s-kpi__icono${variante ? ' s-kpi__icono--' + variante : ''}">${icono}</span><h3 class="s-kpi__titulo">${titulo}</h3></header>
      <p class="s-kpi__fila"><span class="s-kpi__valor s-num">${fmt(valor)}</span><span class="s-kpi__de">${de}</span>${badgeHtml}</p>
      ${brecha ? `<p class="s-kpi__brecha">${brecha}</p>` : ''}</article>`;
  }
  const seccion = (id, titulo, cuerpo) => `<section class="s-seccion" aria-labelledby="${id}"><div class="s-seccion__cab"><h2 id="${id}" class="s-seccion__h">${titulo}</h2></div>${cuerpo}</section>`;

  /* ----- Cabecera y filtros ----- */
  function cabecera() {
    const u = ui.unidad !== '' ? UNIDADES[+ui.unidad] : null;
    const migas = [['nacional', 'Nivel nacional']];
    if (ui.ooad) migas.push(['ooad', 'OOAD ' + ui.ooad]);
    if (u) migas.push(['unidad', u.nombre]);
    const ruta = `<nav class="s-ruta" aria-label="Ruta de navegación"><ol><li><a href="#">Sistema de Información Ejecutiva</a></li><li><a href="#">Prestaciones económicas y sociales</a></li>${migas.map(([k, t], i) => i === migas.length - 1 ? `<li><span aria-current="page">${esc(t)}</span></li>` : `<li><a href="#" data-ir="${k}">${esc(t)}</a></li>`).join('')}</ol></nav>`;
    const atras = migas.length > 1 ? `<a class="s-btn-atras" href="#" data-ir="${migas[migas.length - 2][0]}" aria-label="Regresar a ${esc(migas[migas.length - 2][1])}">${I.flecha}</a>` : '';
    return `${ruta}<div class="s-encabezado"><div class="s-encabezado__izq">${atras}<div class="s-titulo"><h1 tabindex="-1" id="titulo">Incapacidades</h1><span class="s-titulo__meta">${esc(resumenFiltro())}</span></div></div></div>`;
  }
  function resumenFiltro() {
    const u = ui.unidad !== '' ? UNIDADES[+ui.unidad] : null;
    const ambito = u ? u.nombre : ui.ooad ? 'OOAD ' + ui.ooad : 'Nivel nacional';
    const partes = [ambito];
    if (ui.nivel) partes.push(NIVELES[+ui.nivel - 1]);
    if (ui.tipo) partes.push(TIPOS[ui.tipo]);
    partes.push('Datos al 30 nov 2026');
    return partes.join(' · ');
  }
  function filtros() {
    const unidades = ui.ooad ? UNIDADES.filter(u => u.ooad === ui.ooad && (!ui.nivel || String(u.nivel) === ui.nivel)).map(u => [String(u.id), u.nombre]) : [];
    const activo = ui.ooad || ui.unidad !== '' || ui.nivel || ui.tipo || ui.desde !== INI || ui.hasta !== FIN;
    const fila1 = `<div class="s-filtros__fila">${campoFecha('f-desde', 'Desde', ui.dDesde, INI, ui.dHasta)}${campoFecha('f-hasta', 'Hasta', ui.dHasta, ui.dDesde, FIN)}<div class="s-filtros__acciones"><button class="s-btn s-btn--filled" type="button" data-aplicar>Aplicar</button></div></div>`;
    const fila2 = `<div class="s-filtros__fila">${selectCampo('ooad', 'OOAD', [['', 'Todos'], ...OOADS.map(o => [o[0], o[0]])], ui.ooad)}${selectCampo('unidad', 'Unidad', [['', ui.ooad ? 'Todas las unidades' : 'Selecciona un OOAD'], ...unidades], ui.unidad, !ui.ooad)}${selectCampo('nivel', 'Nivel de atención', [['', 'Todos'], ...NIVELES.map((n, i) => [String(i + 1), n])], ui.nivel)}${selectCampo('tipo', 'Tipo de incapacidad', [['', 'Todos'], ...Object.entries(TIPOS)], ui.tipo)}<div class="s-filtros__acciones"><button class="s-btn s-btn--outlined" type="button" data-limpiar${activo ? '' : ' disabled'}>Limpiar</button></div></div>`;
    return fila1 + fila2;
  }

  /* ----- 0. Hallazgo principal, arriba de todo ----- */
  function hallazgo(us, fm) {
    if (ui.nivel || ui.unidad !== '') return '';
    const t = total(us, fm);
    if (!t.noaut) return '';
    const nn = [1, 2, 3].map(nv => total(us.filter(u => u.nivel === nv), fm).noaut), mayor = nn.indexOf(Math.max(...nn));
    if (!nn[mayor]) return '';
    const ambito = ui.ooad ? 'En OOAD ' + ui.ooad : 'A nivel nacional';
    return `<p class="s-hallazgo">${ambito}, <strong>${NIVELES[mayor].toLowerCase()}</strong> concentra <strong class="s-num">${pct(nn[mayor], t.noaut)} %</strong> de las no autorizadas.</p>`;
  }
  /* ----- 1. Indicadores ----- */
  function indicadores(us, fm) {
    const t = total(us, fm), k = (clave, titulo, icono, variante, nota) => kpi(titulo, icono, variante, t[clave], `de ${fmt(t.env)}`, badge(TIPO_BADGE[clave], `${pct(t[clave], t.env)} % de las enviadas`), nota);
    const nn = [1, 2, 3].map(nv => total(us.filter(u => u.nivel === nv), fm).noaut), mayor = nn.indexOf(Math.max(...nn));
    return `<section class="s-kpis" aria-label="Indicadores">
      <article class="s-card s-kpi">
        <header class="s-kpi__cab"><span class="s-kpi__icono s-kpi__icono--lila">${I.cerrar}</span><h3 class="s-kpi__titulo">% no autorizadas</h3></header>
        <p class="s-kpi__fila"><span class="s-kpi__valor s-num">${pct(t.noaut, t.env)} %</span><span class="s-kpi__de">de ${fmt(t.env)} enviadas</span></p>
        <p class="s-kpi__brecha">En ${fmt(t.n)} unidades médicas</p></article>
      ${k('aut', 'Autorizadas', I.pulso, '', '')}
      ${k('noaut', 'No autorizadas', I.cerrar, 'lila', t.noaut ? `<strong class="s-num">${pct(nn[mayor], t.noaut)} %</strong> en ${NIVELES[mayor].toLowerCase()}` : '')}
      ${k('pend', 'Pendientes de autorización', I.calendario, 'azul', t.pend ? 'Enviadas en noviembre 2026, sin dictamen' : '')}</section>`;
  }
  /* ----- 2. Por nivel de atención ----- */
  function porNivel(fm) {
    const m = medida(), us = alcance(true);
    const tarjetas = NIVELES.map((n, i) => {
      const t = total(us.filter(u => u.nivel === i + 1), fm);
      if (!t.n) return '';
      return `<article class="s-card s-kpi">
        <header class="s-kpi__cab"><span class="s-kpi__icono${i === 0 ? '' : i === 1 ? ' s-kpi__icono--azul' : ' s-kpi__icono--lila'}">${i === 0 ? I.consultorio : i === 1 ? I.hospital : I.edificio}</span><h3 class="s-kpi__titulo">${n}</h3></header>
        <p class="s-kpi__fila"><span class="s-kpi__valor s-num">${fmt(t[m])}</span><span class="s-kpi__de">${TIPOS[m].toLowerCase()} de ${fmt(t.env)}</span>${badge(TIPO_BADGE[m], `${pct(t[m], t.env)} % de las enviadas`)}</p>
        <p class="s-kpi__brecha">${NIVEL_UNIDADES[i]} · ${fmt(t.n)} unidades</p></article>`;
    }).join('');
    return seccion('t-niv', `${TIPOS[m]} por nivel de atención`, `<div class="s-kpis s-kpis--3">${tarjetas}</div>`);
  }
  /* ----- 5. Detalle ----- */
  function thOrden(k, texto, der) {
    const act = ui.orden.k === k, aria = act ? (ui.orden.dir > 0 ? 'ascending' : 'descending') : 'none';
    return `<th scope="col" class="s-th-ord${der ? ' s-der' : ''}" aria-sort="${aria}"><button class="s-lista__ord${act ? ' is-activa' : ''}" type="button" data-ordenar="${k}">${texto}<span class="s-lista__chev" aria-hidden="true">${I.ordenar}</span></button></th>`;
  }
  function paginacion(n) {
    const pags = Math.max(1, Math.ceil(n / POR_PAGINA)); if (pags === 1) return '';
    const p = ui.pagina, ini = (p - 1) * POR_PAGINA + 1, fin = Math.min(n, p * POR_PAGINA);
    const nums = []; for (let i = 1; i <= pags; i++) if (i === 1 || i === pags || Math.abs(i - p) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
    return `<nav class="s-paginacion" aria-label="Paginación de la lista"><span class="s-paginacion__info s-num">${fmt(ini)}–${fmt(fin)} de ${fmt(n)}</span>
      <ul><li><button class="s-pag" type="button" data-pag="${p - 1}" aria-label="Página anterior"${p <= 1 ? ' disabled' : ''}>${I.izq}</button></li>
      ${nums.map(x => x === '…' ? '<li aria-hidden="true" class="s-pag-puntos">…</li>' : `<li><button class="s-pag" type="button" data-pag="${x}"${x === p ? ' aria-current="page"' : ''} aria-label="Página ${x}">${x}</button></li>`).join('')}
      <li><button class="s-pag" type="button" data-pag="${p + 1}" aria-label="Página siguiente"${p >= pags ? ' disabled' : ''}>${I.der}</button></li></ul></nav>`;
  }
  function detalle(fm) {
    const porUnidad = !!ui.ooad;
    let filas = porUnidad ? alcance().map(u => ({ id: u.id, nombre: u.nombre, nv: u.nivel, c: cifras(u, fm) }))
      : OOADS.map(o => ({ id: o[0], nombre: o[0], c: total(alcance().filter(u => u.ooad === o[0]), fm) }));
    if (ui.tipo) filas = filas.filter(x => x.c[ui.tipo] > 0);
    const { k, dir } = ui.orden, val = x => k === 'nombre' ? x.nombre : k === 'nivel' ? x.nv : k === 'paut' ? pct(x.c.aut, x.c.env) : x.c[k];
    filas.sort((a, b) => { const va = val(a), vb = val(b); return (typeof va === 'string' ? va.localeCompare(vb, 'es', { numeric: true }) : va - vb) * dir; });
    const n = filas.length, pags = Math.max(1, Math.ceil(n / POR_PAGINA)); if (ui.pagina > pags) ui.pagina = pags;
        const cuerpo = filas.slice((ui.pagina - 1) * POR_PAGINA, ui.pagina * POR_PAGINA).map(x => `<tr>
        ${porUnidad ? '' : `<td><input type="checkbox" class="s-check" data-comparar="${esc(x.id)}" aria-label="Comparar ${esc(x.nombre)}"${ui.comparar.includes(x.id) ? ' checked' : ''}${!ui.comparar.includes(x.id) && ui.comparar.length >= MAX_COMP ? ' disabled' : ''}></td>`}
        <td><a href="#" data-filtro="${porUnidad ? 'unidad' : 'ooad'}" data-valor="${esc(x.id)}">${esc(x.nombre)}</a></td>${porUnidad ? `<td>${NIVELES[x.nv - 1]}</td>` : ''}
        <td class="s-der s-num">${fmt(x.c.env)}</td><td class="s-der s-num">${fmt(x.c.aut)}</td><td class="s-der s-num">${fmt(x.c.noaut)}</td>
        <td class="s-der s-num">${badge('green', `${pct(x.c.aut, x.c.env)} %`)}</td></tr>`).join('')
      || `<tr><td colspan="${porUnidad ? 6 : 6}" class="s-vacio">Sin resultados con estos filtros.</td></tr>`;
    const titulo = porUnidad ? `Alertas por unidad médica · OOAD ${ui.ooad}` : 'Alertas por OOAD';
    return `<section class="s-seccion" aria-labelledby="t-tabla"><div class="s-seccion__cab"><div><h2 id="t-tabla" class="s-seccion__h">${esc(titulo)}</h2>${!porUnidad ? '<p class="s-regla">Marca hasta 3 OOAD para compararlas.</p>' : ''}</div>${!porUnidad && ui.comparar.length && !ui.compAbierto ? `<button class="s-btn s-btn--outlined" type="button" id="btn-comp" data-abrir-comp>Ver comparativo · ${ui.comparar.length}</button>` : ''}</div>
      <div class="s-card s-tabla-card"><div class="s-tabla-scroll" role="region" aria-labelledby="t-tabla" tabindex="0"><table class="s-tabla s-tabla--ord"><caption class="s-sr">${esc(titulo)}: incapacidades por tipo</caption>
        <thead><tr>${porUnidad ? '' : '<th scope="col" class="s-sel">Comparar</th>'}${thOrden('nombre', porUnidad ? 'Unidad médica' : 'OOAD')}${porUnidad ? thOrden('nivel', 'Nivel') : ''}${thOrden('env', 'Enviadas', 1)}${thOrden('aut', 'Autorizadas', 1)}${thOrden('noaut', 'No autorizadas', 1)}${thOrden('paut', '% de autorización', 1)}</tr></thead>
        <tbody>${cuerpo}</tbody></table></div></div>${paginacion(n)}<p class="s-regla">% de autorización = autorizadas ÷ enviadas.</p></section>`;
  }

  /* ----- Comparativo de OOAD (panel lateral) ----- */
  function resumenOOAD(o, fm) {
    const us = alcance().filter(u => u.ooad === o), t = total(us, fm);
    const nn = [1, 2, 3].map(nv => total(us.filter(u => u.nivel === nv), fm).noaut), mayor = nn.indexOf(Math.max(...nn));
    const top = us.map(u => ({ u, c: cifras(u, fm) })).sort((a, b) => b.c.noaut - a.c.noaut)[0];
    return { t, nivel: NIVELES[mayor], nivelPct: pct(nn[mayor], t.noaut), unidad: top ? top.u.nombre : '—' };
  }
  function comparativo(fm) {
    const cols = ui.comparar.map(o => ({ o, r: resumenOOAD(o, fm) }));
    const fila = (etq, f) => `<tr><th scope="row">${etq}</th>${cols.map(c => `<td class="s-der s-num">${f(c.r)}</td>`).join('')}</tr>`;
    return `<table class="s-tabla"><caption class="s-sr">Comparativo de OOAD</caption>
      <thead><tr><th scope="col">Indicador</th>${cols.map(c => `<th scope="col" class="s-der">${esc(c.o)}</th>`).join('')}</tr></thead>
      <tbody>
        ${fila('Enviadas', r => fmt(r.t.env))}
        ${fila('Autorizadas', r => fmt(r.t.aut))}
        ${fila('No autorizadas', r => fmt(r.t.noaut))}
        ${fila('% de autorización', r => pct(r.t.aut, r.t.env) + '&nbsp;%')}
        ${fila('Nivel con más no autorizadas', r => `${esc(r.nivel)} · ${r.nivelPct}&nbsp;%`)}
        ${fila('Unidad con más no autorizadas', r => esc(r.unidad))}
      </tbody></table>`;
  }
  function renderPanelComparativo(fm) {
    const dr = document.getElementById('drawer');
    const abierto = !ui.ooad && ui.compAbierto && ui.comparar.length > 0;
    dr.hidden = !abierto;
    if (!abierto) { dr.innerHTML = ''; return; }
    dr.innerHTML = `<header class="s-drawer__cab"><div><h2 id="drawer-tit" tabindex="-1">Comparativo de OOAD</h2><p>${ui.comparar.length} de ${MAX_COMP} · ${esc(periodoTxt())}</p></div>
      <button class="s-btn-icono" type="button" data-cerrar-comp aria-label="Cerrar comparativo"><span class="s-icono-caja">${I.cerrar}</span></button></header>
      <div class="s-drawer__cuerpo"><section class="s-drawer__bloque"><h3>Indicadores por OOAD</h3><div class="s-tabla-scroll" role="region" aria-label="Comparativo de OOAD" tabindex="0">${comparativo(fm)}</div></section></div>`;
  }
  const periodoTxt = () => 'Diciembre 2025 a noviembre 2026';

  /* ----- Render y eventos ----- */
  function render(foco) {
    const fm = factores(), us = alcance();
    document.getElementById('cabecera').innerHTML = cabecera();
    document.getElementById('filtros').innerHTML = filtros();
    document.getElementById('panel').innerHTML = hallazgo(us, fm) + indicadores(us, fm) + (ui.unidad === '' ? porNivel(fm) + detalle(fm) : '');
    renderPanelComparativo(fm);
    if (foco) { const el = document.querySelector(foco); if (el) el.focus(); }
  }
  document.addEventListener('change', e => {
    const c = e.target.dataset && e.target.dataset.campo; if (!c) return;
    ui[c] = e.target.value; ui.pagina = 1;
    if (c === 'ooad' || c === 'nivel') ui.unidad = '';
    if (c === 'tipo') ui.orden = { k: ui.tipo || 'noaut', dir: -1 };
    render('#f-' + c);
  });
  document.addEventListener('change', e => {
    const id = e.target.id; if (id !== 'f-desde' && id !== 'f-hasta') return;
    const d = document.getElementById('f-desde'), h = document.getElementById('f-hasta');
    ui.dDesde = d.value; ui.dHasta = h.value; h.min = d.value || INI; d.max = h.value || FIN;
  });
  document.addEventListener('change', e => {
    const id = e.target.dataset && e.target.dataset.comparar; if (id === undefined) return;
    if (e.target.checked) {
      if (ui.comparar.length >= MAX_COMP) { e.target.checked = false; return; }
      ui.comparar.push(id); ui.compAbierto = true;
    } else {
      ui.comparar = ui.comparar.filter(x => x !== id); if (!ui.comparar.length) ui.compAbierto = false;
    }
    render(`[data-comparar="${id}"]`);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && ui.compAbierto) { ui.compAbierto = false; render('#btn-comp'); }
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-ir],[data-filtro],[data-ordenar],[data-pag],[data-limpiar],[data-aplicar],[data-abrir-comp],[data-cerrar-comp],[data-quitar-comp]'); if (!t || t.disabled) return;
    e.preventDefault();
    if (t.hasAttribute('data-abrir-comp')) { ui.compAbierto = true; render('#drawer-tit'); return; }
    if (t.hasAttribute('data-cerrar-comp')) { ui.compAbierto = false; render('#btn-comp'); return; }
    if (t.dataset.quitarComp !== undefined) { ui.comparar = ui.comparar.filter(x => x !== t.dataset.quitarComp); if (!ui.comparar.length) ui.compAbierto = false; render(ui.compAbierto ? '#drawer-tit' : '#btn-comp'); return; }
    if (t.hasAttribute('data-aplicar')) {
      const d = document.getElementById('f-desde'), h = document.getElementById('f-hasta');
      if (!d.checkValidity()) { d.reportValidity(); return; }
      if (!h.checkValidity()) { h.reportValidity(); return; }
      ui.desde = d.value; ui.hasta = h.value; ui.pagina = 1; render('[data-aplicar]'); return;
    }
    if (t.dataset.ir) { if (t.dataset.ir === 'nacional') ui.ooad = ''; ui.unidad = ''; ui.pagina = 1; render('#titulo'); return; }
    if (t.dataset.filtro) { if (t.dataset.filtro === 'ooad') { ui.ooad = t.dataset.valor; ui.unidad = ''; } else ui.unidad = t.dataset.valor; ui.pagina = 1; render('#titulo'); window.scrollTo({ top: 0 }); return; }
    if (t.dataset.ordenar) { const k = t.dataset.ordenar; ui.orden = ui.orden.k === k ? { k, dir: -ui.orden.dir } : { k, dir: k === 'nombre' || k === 'nivel' ? 1 : -1 }; ui.pagina = 1; render(`[data-ordenar="${k}"]`); return; }
    if (t.dataset.pag) { ui.pagina = +t.dataset.pag; render(); document.getElementById('t-tabla').scrollIntoView({ block: 'start' }); return; }
    if (t.hasAttribute('data-limpiar')) { ui = inicial(); render('#f-desde'); }
  });
  render();
