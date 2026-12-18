(function () {
  'use strict';

  /* ---------- utilidades ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var HOY = new Date(2026, 11, 17);
  var MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function fmt(d) { return p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function parse(s) { var a = s.split('/'); return new Date(+a[2], +a[1] - 1, +a[0]); }
  function dias(a, b) { return Math.round((a - b) / 86400000); }
  function addDias(d, n) { var r = new Date(d.getTime()); r.setDate(r.getDate() + n); return r; }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function pct(a, b) { return b ? (Math.round(a / b * 1000) / 10).toFixed(1) : '0.0'; }

  var P_ICO = {
    sort: '<svg class="i " viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10l4-4 4 4M8 14l4 4 4-4"/></svg>',
    eye: '<svg class="i i--20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.58C13.13 15.58 14.1 15.18 14.89 14.39C15.68 13.6 16.08 12.63 16.08 11.5C16.08 10.37 15.68 9.4 14.89 8.61C14.1 7.82 13.13 7.42 12 7.42C10.87 7.42 9.9 7.82 9.11 8.61C8.32 9.4 7.92 10.37 7.92 11.5C7.92 12.63 8.32 13.6 9.11 14.39C9.9 15.18 10.87 15.58 12 15.58ZM12 14.2C11.25 14.2 10.62 13.94 10.09 13.41C9.56 12.88 9.3 12.25 9.3 11.5C9.3 10.75 9.56 10.12 10.09 9.59C10.62 9.06 11.25 8.8 12 8.8C12.75 8.8 13.38 9.06 13.91 9.59C14.44 10.12 14.7 10.75 14.7 11.5C14.7 12.25 14.44 12.88 13.91 13.41C13.38 13.94 12.75 14.2 12 14.2ZM12 18.5C9.89 18.5 7.97 17.94 6.22 16.82C4.48 15.69 3.09 14.21 2.04 12.38C1.96 12.24 1.9 12.1 1.86 11.95C1.82 11.8 1.8 11.65 1.8 11.5C1.8 11.35 1.82 11.2 1.86 11.05C1.9 10.9 1.96 10.76 2.04 10.62C3.09 8.79 4.48 7.31 6.22 6.18C7.97 5.06 9.89 4.5 12 4.5C14.11 4.5 16.03 5.06 17.78 6.18C19.52 7.31 20.91 8.79 21.96 10.62C22.04 10.76 22.1 10.9 22.14 11.05C22.18 11.2 22.2 11.35 22.2 11.5C22.2 11.65 22.18 11.8 22.14 11.95C22.1 12.1 22.04 12.24 21.96 12.38C20.91 14.21 19.52 15.69 17.78 16.82C16.03 17.94 14.11 18.5 12 18.5ZM12 17C13.88 17 15.61 16.5 17.19 15.51C18.76 14.52 19.97 13.19 20.8 11.5C19.97 9.81 18.76 8.48 17.19 7.49C15.61 6.5 13.88 6 12 6C10.12 6 8.39 6.5 6.81 7.49C5.24 8.48 4.03 9.81 3.2 11.5C4.03 13.19 5.24 14.52 6.81 15.51C8.39 16.5 10.12 17 12 17Z"/></svg>',
    edit: '<svg class="i i--20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg>',
    chk: '<svg class="i i--16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    opt: '<svg class="i i--20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    down: '<svg class="i " viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    cal: '<svg class="i " viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/></svg>',
    prev: '<svg class="i i--16" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    next: '<svg class="i i--16" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    x: '<svg class="i i--20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    okc: '<svg class="i " viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>',
    infoc: '<svg class="i " viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    warn: '<svg class="i " viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3zM12 10v4M12 17h.01"/></svg>',
    search: '<svg class="i " viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>'
  };

  /* ---------- datos de ejemplo ---------- */
  var DIRS = [
    { n: 'Operación y Evaluación', c: 12, a: 8, p: 1, f: 6, x: 0 },
    { n: 'Datos y Analítica', c: 22, a: 11, p: 1, f: 14, x: 1 },
    { n: 'Infraestructura', c: 14, a: 4, p: 0, f: 12, x: 1 },
    { n: 'Desarrollo de Sistemas', c: 15, a: 4, p: 2, f: 11, x: 1 },
    { n: 'Seguridad de la Información', c: 9, a: 2, p: 0, f: 7, x: 0 },
    { n: 'Arquitectura Tecnológica', c: 8, a: 2, p: 1, f: 6, x: 1 },
    { n: 'Soporte y Servicios', c: 7, a: 1, p: 1, f: 8, x: 0 },
    { n: 'Gestión de Proyectos', c: 6, a: 1, p: 0, f: 5, x: 1 },
    { n: 'Telecomunicaciones', c: 5, a: 1, p: 1, f: 4, x: 0 },
    { n: 'Innovación Digital', c: 5, a: 1, p: 1, f: 5, x: 1 },
    { n: 'Planeación y Normatividad', c: 4, a: 0, p: 0, f: 3, x: 0 }
  ];
  var NOMBRES_P = ['Tablero de indicadores', 'Expediente digital', 'Portal de proveedores', 'Interoperabilidad de padrones', 'Firma electrónica avanzada', 'Migración a nube', 'Mesa de servicio', 'Catálogo de servicios', 'Monitoreo de red', 'Gestión de identidades', 'Respaldo y recuperación', 'Analítica de abasto', 'Citas en línea', 'Notificaciones a derechohabientes', 'Conciliación de nómina', 'Modernización de correo', 'Directorio institucional', 'Control de activos', 'Gobierno de datos', 'Automatización de reportes', 'Evaluación de unidades', 'Digitalización de trámites', 'Integración de bitácoras', 'Actualización de servidores', 'Red de telecomunicaciones', 'Cableado estructurado', 'Seguridad perimetral', 'Auditoría de accesos', 'Plan de continuidad', 'Lineamientos de datos', 'Tablero de capacidad', 'Portafolio de soluciones'];
  var PMS = ['Mariana Cortés Ibarra', 'Luis Ángel Ortega Ruiz', 'Karla Rentería Salas', 'Jorge Mendoza Pineda', 'Paola Nava Cuevas', 'Ricardo Téllez Mora', 'Diana Lozano Vera', 'Héctor Bravo Luna', 'Sofía Arce Montes', 'Iván Peña Robles', 'Alma Guzmán Ríos', 'Raúl Cisneros Pardo'];
  var F1 = ['Ana', 'Luis', 'María', 'Jorge', 'Elena', 'Pedro', 'Laura', 'Carlos', 'Rosa', 'Miguel', 'Patricia', 'Andrés', 'Lucía', 'Fernando', 'Gabriela', 'Daniel', 'Verónica', 'Óscar', 'Claudia', 'Mario'];
  var L1 = ['García', 'Hernández', 'López', 'Martínez', 'Ramírez', 'Torres', 'Flores', 'Vargas', 'Castillo', 'Rojas', 'Morales', 'Ortiz', 'Silva', 'Reyes', 'Cruz', 'Aguilar', 'Medina', 'Campos', 'Ibarra', 'Navarro'];
  var L2 = ['Soto', 'Vega', 'Ríos', 'Núñez', 'Paz', 'León', 'Mejía', 'Salas', 'Cano', 'Duarte', 'Lara', 'Ponce', 'Rangel', 'Sosa', 'Trejo', 'Uribe', 'Bautista', 'Cabrera', 'Olvera', 'Quiroz'];

  var R = rng(2026);
  var proyectos = [];
  (function () {
    var k = 0;
    DIRS.forEach(function (d) {
      for (var i = 0; i < d.c + d.p; i++) {
        var pausado = i >= d.c;
        var atras = !pausado && i < d.a;
        var nom = NOMBRES_P[k % NOMBRES_P.length] + (k >= NOMBRES_P.length ? (k >= NOMBRES_P.length * 2 ? ' III' : ' II') : '');
        var dv = atras ? 3 + Math.floor(R() * 118) : 0;
        var fin = atras ? addDias(HOY, -dv) : addDias(HOY, 12 + Math.floor(R() * 160));
        var av = atras ? 40 + Math.floor(R() * 52) : (pausado ? 20 + Math.floor(R() * 50) : 10 + Math.floor(R() * 82));
        proyectos.push({
          id: 'P-' + (1001 + k), nombre: nom, dir: d.n, pm: PMS[Math.floor(R() * PMS.length)], equipo: 3 + Math.floor(R() * 13),
          inicio: fmt(addDias(fin, -(150 + Math.floor(R() * 200)))), fin: fmt(fin), avance: av, acts: 3 + Math.floor(R() * 58), st: pausado ? 'pausado' : 'curso'
        });
        k++;
      }
    });
    var ropa = proyectos[0];
    ropa.nombre = 'Ropa contractual'; ropa.fin = fmt(addDias(HOY, -17)); ropa.avance = 99; ropa.acts = 0; ropa.pm = PMS[0];
    proyectos[1].acts = 0; proyectos[1].avance = 12;
  })();
  function estado(p) {
    if (p.st === 'curso') return parse(p.fin) < HOY ? 'Atrasado' : 'En tiempo';
    return { pausado: 'Pausado', finalizado: 'Finalizado', cancelado: 'Cancelado' }[p.st];
  }
  function vencidos(p) { return estado(p) === 'Atrasado' ? dias(HOY, parse(p.fin)) : 0; }

  var personas = [];
  (function () {
    var tipos = [['sobre', 72], ['holg', 144], ['comp', 18]];
    var i = 0;
    tipos.forEach(function (t) {
      for (var j = 0; j < t[1]; j++, i++) {
        var d = DIRS[Math.floor(R() * DIRS.length)].n;
        var asig = t[0] === 'sobre' ? 110 + Math.floor(R() * 8) * 10 : (t[0] === 'holg' ? 20 + Math.floor(R() * 16) * 5 : 100);
        var delDir = proyectos.filter(function (p) { return p.dir === d && p.st === 'curso'; });
        var n = t[0] === 'sobre' ? 2 + Math.floor(R() * 3) : 1 + Math.floor(R() * 2);
        var lista = [];
        for (var q = 0; lista.length < n && q < 80; q++) { var pp = delDir[Math.floor(R() * delDir.length)].nombre; if (lista.indexOf(pp) < 0) lista.push(pp); }
        if (t[0] === 'sobre' && lista.length < 2) { lista = delDir.slice(0, 2).map(function (z) { return z.nombre; }); }
        personas.push({ id: 'E-' + (5001 + i), nombre: F1[i % 20] + ' ' + L1[Math.floor(i / 20) % 20] + ' ' + L2[(i * 3) % 20], dir: d, asig: asig, proys: lista });
      }
    });
  })();
  var SIN_ASIGNAR = 447;

  var cortes = [
    { f: '31/07/2026', por: 'Dirección', t: 80, a: 18, p: 10, fi: 60, x: 4, so: 52, ho: 160 },
    { f: '31/08/2026', por: 'Dirección', t: 82, a: 20, p: 10, fi: 64, x: 4, so: 55, ho: 158 },
    { f: '30/09/2026', por: 'Dirección', t: 79, a: 22, p: 9, fi: 68, x: 5, so: 58, ho: 155 },
    { f: '31/10/2026', por: 'Dirección', t: 78, a: 24, p: 9, fi: 72, x: 5, so: 61, ho: 150 },
    { f: '30/11/2026', por: 'Dirección', t: 75, a: 31, p: 8, fi: 77, x: 5, so: 66, ho: 147 }
  ];
  var bitacora = [
    { f: '16/12/2026', quien: 'PM', pid: 'P-1003', texto: 'Avance de 60 % a 72 %.' },
    { f: '15/12/2026', quien: 'PM', pid: 'P-1002', texto: 'Se agregó a Karla Rentería Salas al equipo.' },
    { f: '10/12/2026', quien: 'Dirección', pid: 'P-1004', texto: 'Fecha de término de 30/11/2026 a 15/01/2027. Motivo: dependencia de infraestructura liberada tarde.' },
    { f: '03/12/2026', quien: 'PM', pid: 'P-1001', texto: 'Avance de 95 % a 99 %.' }
  ];

  /* ---------- estado ---------- */
  var S = { q: '', filtros: { Atrasado: true, 'En tiempo': false, Pausado: false }, cur: null, sel: null, orig: null, cA: 0, cB: 1 };

  /* ---------- tablas ---------- */
  var TB = {};
  function emptyRow(n) {
    return '<tr><td colspan="' + n + '"><div class="c-empty">' + P_ICO.search + '<strong>No se encontraron resultados</strong><span>Prueba con otros términos o limpia los filtros.</span><button class="c-btn c-btn--outlined" type="button" data-act="limpiar">Limpiar filtros</button></div></td></tr>';
  }
  function pagHTML(id, cur, max) {
    var h = '<div class="c-pag" data-cur="' + cur + '" data-max="' + max + '" role="navigation" aria-label="Paginación"><button type="button" data-act="page" data-tb="' + id + '" data-p="prev">' + P_ICO.prev + 'Anterior</button>';
    for (var i = 1; i <= max; i++) {
      if (max > 7 && i !== 1 && i !== max && Math.abs(i - cur) > 1) { continue; }
      h += '<button type="button" data-act="page" data-tb="' + id + '" data-p="' + i + '"' + (i === cur ? ' aria-current="page"' : '') + ' aria-label="Página ' + i + '"><b>' + i + '</b></button>';
    }
    return h + '<button type="button" data-act="page" data-tb="' + id + '" data-p="next">Siguiente' + P_ICO.next + '</button></div>';
  }
  function renderTabla(id) {
    var T = TB[id]; var el = document.getElementById(id);
    var rows = T.rows().slice();
    if (T.sort) {
      var k = T.sort.k, dir = T.sort.d;
      rows.sort(function (a, b) {
        var x = T.val ? T.val(a, k) : a[k], y = T.val ? T.val(b, k) : b[k];
        if (typeof x === 'string') return dir * x.localeCompare(y, 'es');
        return dir * (x - y);
      });
    }
    var per = T.per === 0 ? 100000 : 10; var max = Math.max(1, Math.ceil(rows.length / per));
    if (!T.page || T.page > max) T.page = 1;
    var vis = rows.slice((T.page - 1) * per, T.page * per);
    var h = '<thead><tr>';
    T.cols.forEach(function (c) {
      if (c.nosort) { h += '<th><span>' + c.t + '</span></th>'; return; }
      h += '<th><button type="button" data-act="sort" data-tb="' + id + '" data-k="' + c.k + '">' + c.t + P_ICO.sort + '</button></th>';
    });
    if (T.acciones) h += '<th><span>Acciones</span></th>';
    h += '</tr></thead><tbody>';
    var n = T.cols.length + (T.acciones ? 1 : 0);
    if (!rows.length) h += emptyRow(n);
    vis.forEach(function (r) {
      h += '<tr>';
      T.cols.forEach(function (c) { h += '<td' + (c.num ? ' class="is-num"' : '') + '>' + T.cell(r, c) + '</td>'; });
      if (T.acciones) h += '<td>' + T.acciones(r) + '</td>';
      h += '</tr>';
    });
    el.innerHTML = h + '</tbody>';
    var foot = T.foot && document.getElementById(T.foot);
    if (foot) foot.innerHTML = rows.length > per ? pagHTML(id, T.page, max) : '';
  }
  function ver(tipo, id, nombre) { return '<button class="c-ibtn c-ibtn--icon" type="button" data-act="ver" data-tipo="' + tipo + '" data-id="' + id + '" aria-label="Ver detalle de ' + nombre + '">' + P_ICO.eye + '</button>'; }
  function coincide(txt) { return !S.q || txt.toLowerCase().indexOf(S.q.toLowerCase()) >= 0; }
  function conteo(dn) {
    var r = { c: 0, a: 0, p: 0, f: 0, x: 0 };
    var d = DIRS.filter(function (z) { return z.n === dn; })[0];
    r.f = d.f; r.x = d.x;
    proyectos.forEach(function (p) {
      if (p.dir !== dn) return;
      if (p.st === 'curso') { r.c++; if (estado(p) === 'Atrasado') r.a++; }
      else if (p.st === 'pausado') r.p++;
      else if (p.st === 'finalizado') r.f++;
      else if (p.st === 'cancelado') r.x++;
    });
    return r;
  }
  function totales() {
    var t = { t: 0, a: 0, p: 0, f: 0, x: 0 };
    DIRS.forEach(function (d) { var c = conteo(d.n); t.t += c.c - c.a; t.a += c.a; t.p += c.p; t.f += c.f; t.x += c.x; });
    t.total = t.t + t.a + t.p + t.f + t.x;
    return t;
  }
  function capacidad() {
    var r = { h: 0, c: 0, s: 0 };
    personas.forEach(function (p) { if (p.asig > 100) r.s++; else if (p.asig === 100) r.c++; else r.h++; });
    return r;
  }

  TB.tabla_salud = {
    per: 0, cols: [{ k: 'n', t: 'Estatus', nosort: true }, { k: 'v', t: 'Proyectos', num: true, nosort: true }, { k: 'p', t: '%', num: true, nosort: true }],
    rows: function () {
      var t = totales();
      return [['En tiempo', t.t], ['Atrasados', t.a], ['Pausados', t.p], ['Finalizados', t.f], ['Cancelados', t.x], ['Total', t.total]].map(function (r) { return { n: r[0], v: r[1], p: pct(r[1], t.total), tot: r[0] === 'Total' }; });
    },
    cell: function (r, c) { var v = c.k === 'p' ? r.p + ' %' : r[c.k]; return r.tot ? '<strong>' + v + '</strong>' : v; }
  };
  TB.tabla_dir = {
    page: 1, sort: { k: 'pa', d: -1 }, foot: 'pg-dir',
    cols: [{ k: 'n', t: 'Dirección' }, { k: 'c', t: 'En curso', num: true }, { k: 'a', t: 'Atrasados', num: true }, { k: 'pa', t: '% atraso', num: true }, { k: 'p', t: 'Pausados', num: true }, { k: 'tot', t: 'Total', num: true }],
    rows: function () {
      return DIRS.filter(function (d) { return coincide(d.n); }).map(function (d) { var c = conteo(d.n); return { n: d.n, c: c.c, a: c.a, pa: c.c ? c.a / c.c * 100 : 0, p: c.p, tot: c.c + c.p + c.f + c.x }; });
    },
    cell: function (r, c) { return c.k === 'pa' ? r.pa.toFixed(1) + ' %' : r[c.k]; },
    acciones: function (r) { return ver('dir', r.n, r.n); }
  };
  TB.tabla_proy = {
    page: 1, sort: { k: 'dv', d: -1 }, foot: 'pg-proy',
    cols: [{ k: 'nombre', t: 'Proyecto' }, { k: 'dir', t: 'Dirección' }, { k: 'avance', t: 'Avance', num: true }, { k: 'est', t: 'Estatus' }, { k: 'dv', t: 'Días vencidos', num: true }],
    rows: function () {
      return proyectos.filter(function (p) { return S.filtros[estado(p)] && coincide(p.nombre + ' ' + p.dir); })
        .map(function (p) { return { id: p.id, nombre: p.nombre, dir: p.dir, avance: p.avance, est: estado(p), dv: vencidos(p) }; });
    },
    cell: function (r, c) { return c.k === 'avance' ? r.avance + ' %' : r[c.k]; },
    acciones: function (r) {
      return '<button class="c-ibtn c-ibtn--icon" type="button" data-act="editar" data-id="' + r.id + '" aria-label="Editar ' + r.nombre + '">' + P_ICO.edit + '</button> ' + ver('proy', r.id, r.nombre);
    }
  };
  TB.tabla_cap = {
    per: 0, cols: [{ k: 'n', t: 'Situación', nosort: true }, { k: 'v', t: 'Personas', num: true, nosort: true }],
    rows: function () {
      var c = capacidad(); var tot = c.h + c.c + c.s + SIN_ASIGNAR;
      return [['Con holgura', c.h], ['Capacidad completa', c.c], ['Sobreasignadas', c.s], ['Sin asignación', SIN_ASIGNAR], ['Total', tot]].map(function (r) { return { n: r[0], v: r[1], tot: r[0] === 'Total' }; });
    },
    cell: function (r, c) { return r.tot ? '<strong>' + r[c.k] + '</strong>' : r[c.k]; }
  };
  function colsPersona() { return [{ k: 'nombre', t: 'Persona' }, { k: 'dir', t: 'Dirección' }, { k: 'np', t: 'Proyectos', num: true }, { k: 'asig', t: 'Asignación', num: true }]; }
  function celdaPersona(r, c) { return c.k === 'asig' ? r.asig + ' %' : r[c.k]; }
  function filaPersona(p) { return { id: p.id, nombre: p.nombre, dir: p.dir, np: p.proys.length, asig: p.asig }; }
  TB.tabla_sobre = {
    page: 1, sort: { k: 'asig', d: -1 }, foot: 'pg-sobre', cols: colsPersona(),
    rows: function () { return personas.filter(function (p) { return p.asig > 100 && coincide(p.nombre + ' ' + p.dir); }).map(filaPersona); },
    cell: celdaPersona, acciones: function (r) { return ver('per', r.id, r.nombre); }
  };
  TB.tabla_holg = {
    page: 1, sort: { k: 'asig', d: 1 }, foot: 'pg-holg', cols: colsPersona(),
    rows: function () { return personas.filter(function (p) { return p.asig < 100 && coincide(p.nombre + ' ' + p.dir); }).map(filaPersona); },
    cell: celdaPersona, acciones: function (r) { return ver('per', r.id, r.nombre); }
  };
  TB.tabla_cortes = {
    per: 0, sort: { k: 'f', d: -1 },
    cols: [{ k: 'f', t: 'Corte' }, { k: 'por', t: 'Fijado por' }, { k: 'a', t: 'Atrasados', num: true }, { k: 'pa', t: '% atraso', num: true }, { k: 'so', t: 'Sobreasignadas', num: true }],
    val: function (r, k) { return k === 'f' ? parse(r.f).getTime() : (k === 'pa' ? parseFloat(r.pa) : r[k]); },
    rows: function () { return cortes.map(function (c) { return { f: c.f, por: c.por, a: c.a, pa: pct(c.a, c.t + c.a) + ' %', so: c.so }; }); },
    cell: function (r, c) { return r[c.k]; }
  };
  function metricas(c) {
    return [['En tiempo', c.t], ['Atrasados', c.a], ['Pausados', c.p], ['Finalizados', c.fi], ['Cancelados', c.x], ['Total', c.t + c.a + c.p + c.fi + c.x], ['Sobreasignadas', c.so], ['Con holgura', c.ho]];
  }
  TB.tabla_comp = {
    per: 0, cols: [{ k: 'n', t: 'Indicador', nosort: true }, { k: 'a', t: 'Corte base', num: true, nosort: true }, { k: 'b', t: 'Corte comparado', num: true, nosort: true }, { k: 'd', t: 'Cambio', num: true, nosort: true }],
    rows: function () {
      var ma = metricas(cortes[S.cA]), mb = metricas(cortes[S.cB]);
      return ma.map(function (m, i) { var d = mb[i][1] - m[1]; return { n: m[0], a: m[1], b: mb[i][1], d: (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d) }; });
    },
    cell: function (r, c) { return r[c.k]; }
  };
  function renderTodo() { Object.keys(TB).forEach(renderTabla); }

  /* ---------- campos ---------- */
  function selectHTML(id, label, opts, val, req, help) {
    var h = '<div class="c-field"><div class="c-field__labels"><label class="c-field__label" for="' + id + '">' + label + '</label>' + (req ? '<span class="c-field__req">Obligatorio</span>' : '') + '</div>';
    h += '<button class="c-field__box" id="' + id + '" type="button" aria-haspopup="listbox" aria-expanded="false"' + (req ? ' aria-required="true"' : '') + ' data-pop="' + id + '-p" data-val="' + (val || '') + '"><span class="c-val' + (val ? '' : ' is-ph') + '">' + (val || 'Selecciona una opción') + '</span>' + P_ICO.down + '</button>';
    h += '<div class="c-pop" id="' + id + '-p" hidden><ul class="c-opts" role="listbox">';
    opts.forEach(function (o) { h += '<li><button class="c-opt" type="button" role="option" data-act="set" aria-selected="' + (o === val) + '">' + o + P_ICO.opt + '</button></li>'; });
    return h + '</ul></div><div class="c-field__help"><span>' + (help || '') + '</span><span></span></div></div>';
  }
  function textHTML(id, label, val, req, help, max, dis) {
    if (dis) return '<div class="c-field c-field--disabled"><div class="c-field__labels"><label class="c-field__label" for="' + id + '">' + label + '</label></div><input class="c-field__box" id="' + id + '" type="text" value="' + (val || '') + '" disabled><div class="c-field__help"><span>' + (help || '') + '</span><span></span></div></div>';
    return '<div class="c-field"><div class="c-field__labels"><label class="c-field__label" for="' + id + '">' + label + '</label>' + (req ? '<span class="c-field__req">Obligatorio</span>' : '') + '</div><input class="c-field__box" id="' + id + '" type="text" maxlength="' + max + '" data-limit="' + max + '" value="' + (val || '') + '" placeholder="Escribe aquí"' + (req ? ' aria-required="true"' : '') + '><div class="c-field__help"><span>' + (help || '') + '</span><span data-count>' + (val || '').length + '/' + max + '</span></div></div>';
  }
  function radioHTML(id, label, opts, val) {
    var h = '<fieldset class="c-group" id="' + id + '"><div class="c-field__labels"><legend class="c-field__label">' + label + '</legend><span class="c-field__req">Obligatorio</span></div><div class="c-group__opts">';
    opts.forEach(function (o) { h += '<label class="c-lbl"><input class="c-radio" type="radio" name="' + id + '" value="' + o + '"' + (o === val ? ' checked' : '') + ' required> ' + o + '</label>'; });
    return h + '</div></fieldset>';
  }
  function comboHTML(id, label, opts, help) {
    var h = '<div class="c-field"><div class="c-field__labels"><label class="c-field__label" for="' + id + '">' + label + '</label><span class="c-field__req">Obligatorio</span></div><div class="c-field__box"><input id="' + id + '" type="text" placeholder="Escribe para buscar" data-filter autocomplete="off" role="combobox" aria-expanded="false" aria-controls="' + id + '-p" aria-required="true">' + P_ICO.down + '</div><div class="c-pop" id="' + id + '-p" hidden><ul class="c-opts" role="listbox">';
    opts.forEach(function (o) { h += '<li><button class="c-opt" type="button" role="option" data-act="set" aria-selected="false">' + o + P_ICO.opt + '</button></li>'; });
    return h + '</ul><div class="c-opt" data-none hidden>Sin resultados. Revisa la ortografía o borra el texto.</div></div><div class="c-field__help"><span>' + help + '</span><span></span></div></div>';
  }
  function areaHTML(id, label, req, help) {
    return '<div class="c-field c-field--wide"><div class="c-field__labels"><label class="c-field__label" for="' + id + '">' + label + '</label>' + (req ? '<span class="c-field__req">Obligatorio</span>' : '') + '</div><textarea class="c-field__box" maxlength="250" data-limit="250" id="' + id + '" placeholder="Escribe aquí"' + (req ? ' aria-required="true"' : '') + '></textarea><div class="c-field__help"><span>' + help + '</span><span data-count>0/250</span></div></div>';
  }
  function dateHTML(id, label, val, req) {
    return '<div class="c-field"><div class="c-field__labels"><label class="c-field__label" for="' + id + '">' + label + '</label>' + (req ? '<span class="c-field__req">Obligatorio</span>' : '') + '</div><div class="c-field__box"><input id="' + id + '" type="text" inputmode="numeric" placeholder="dd/mm/aaaa" value="' + val + '"' + (req ? ' aria-required="true"' : '') + '><button class="c-ghost" type="button" data-pop="' + id + '-p" aria-label="Abrir calendario" aria-expanded="false">' + P_ICO.cal + '</button></div><div class="c-pop" id="' + id + '-p" hidden>' + calHTML(id, val ? parse(val) : HOY, val) + '</div><div class="c-field__help"><span></span><span></span></div></div>';
  }
  function calHTML(id, d, sel) {
    var y = d.getFullYear(), m = d.getMonth();
    var primero = (new Date(y, m, 1).getDay() + 6) % 7; var nd = new Date(y, m + 1, 0).getDate(); var ant = new Date(y, m, 0).getDate();
    var h = '<div class="c-cal" data-for="' + id + '" data-y="' + y + '" data-m="' + m + '"><div class="c-cal__head"><button class="c-ghost" type="button" data-act="mes" data-n="-1" aria-label="Mes anterior">' + P_ICO.prev + '</button>' + MESES[m] + ' ' + y + '<button class="c-ghost" type="button" data-act="mes" data-n="1" aria-label="Mes siguiente">' + P_ICO.next + '</button></div><div class="c-cal__grid"><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>';
    for (var i = primero - 1; i >= 0; i--) h += '<button class="c-day is-out" type="button" tabindex="-1" disabled>' + (ant - i) + '</button>';
    for (var k = 1; k <= nd; k++) {
      var f = p2(k) + '/' + p2(m + 1) + '/' + y;
      h += '<button class="c-day' + (f === fmt(HOY) ? ' is-today' : '') + '" type="button" data-act="day" data-d="' + f + '" aria-pressed="' + (f === sel) + '">' + k + '</button>';
    }
    return h + '</div></div>';
  }
  function valor(id) {
    var e = document.getElementById(id); if (!e) return '';
    if (e.tagName === 'FIELDSET') { var r = e.querySelector('input:checked'); return r ? r.value : ''; }
    if (e.hasAttribute('data-filter')) return e.dataset.sel || '';
    return e.tagName === 'BUTTON' ? (e.dataset.val || '') : e.value;
  }

  function armar(id, ok, tip) {
    var b = document.getElementById(id); b.setAttribute('aria-disabled', String(!ok));
    var t = document.getElementById(b.getAttribute('aria-describedby')); if (t && tip) t.textContent = tip;
  }
  function marcar(id, msg) {
    var e = document.getElementById(id); var f = e && e.closest('.c-field'); if (!f) return;
    var h = $('.c-field__help span', f); if (!f.dataset.help) f.dataset.help = h.textContent;
    h.id = 'ayuda-' + id; e.setAttribute('aria-invalid', 'true'); e.setAttribute('aria-describedby', h.id);
    f.classList.add('c-field--error'); h.textContent = msg;
  }
  function limpiarError(t) {
    var f = t.closest && t.closest('.c-field');
    if (f && f.classList.contains('c-field--error')) {
      f.classList.remove('c-field--error'); $('.c-field__help span', f).textContent = f.dataset.help || '';
      t.removeAttribute('aria-invalid'); t.removeAttribute('aria-describedby');
    }
  }
  function errEdicion() {
    var c = cambios(); var sens = c.est || c.fin || c.av; var av = valor('e-av');
    if (!valor('e-nom').trim()) marcar('e-nom', 'Escribe el nombre del proyecto');
    if (!/^\d{1,3}$/.test(av) || +av > 100) marcar('e-av', 'Escribe un número de 0 a 100');
    if (!valor('e-pm').trim()) marcar('e-pm', 'Escribe el nombre del líder');
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(valor('e-fin'))) marcar('e-fin', 'Escribe la fecha con formato dd/mm/aaaa');
    if (sens && !valor('e-mot').trim()) marcar('e-mot', 'Escribe el motivo del cambio');
  }
  function errMover() {
    if (!valor('m-des')) marcar('m-des', 'Elige un proyecto de la lista');
    if (!valor('m-mot').trim()) marcar('m-mot', 'Escribe el motivo del cambio');
  }

  /* ---------- vistas ---------- */
  function vista(v) {
    ['v-main', 'v-edit', 'v-mover'].forEach(function (i) { document.getElementById(i).hidden = i !== v; });
    window.scrollTo(0, 0);
  }
  var ORIGEN = {};
  function abrir(id) { var e = document.getElementById(id); ORIGEN[id] = document.activeElement; e.hidden = false; var b = $('.c-ghost', e); if (b) b.focus(); }
  function cerrar(id) {
    var e = document.getElementById(id); e.hidden = true;
    var o = ORIGEN[id]; ORIGEN[id] = null; if (o && o.isConnected && !o.closest('[hidden]')) o.focus();
  }
  function cerrarVeil(v) { if (v.id) cerrar(v.id); else v.hidden = true; }
  function activarTab(b) {
    $$('.c-tab').forEach(function (x) { var s = x === b; x.setAttribute('aria-selected', String(s)); x.tabIndex = s ? 0 : -1; });
    ['resumen', 'plantilla', 'cortes'].forEach(function (k) { document.getElementById('p-' + k).hidden = k !== b.dataset.t; });
    document.getElementById('barra-main').hidden = b.dataset.t === 'plantilla';
    b.focus();
  }

  function toast(k, titulo, texto) {
    var c = { ok: ['c-alert--ok', P_ICO.okc], info: ['c-alert--info', P_ICO.infoc], warn: ['c-alert--warn', P_ICO.warn] }[k];
    $$('#toasts .c-alert').forEach(function (e) { e.remove(); });
    var d = document.createElement('div');
    d.className = 'c-alert ' + c[0]; d.setAttribute('role', k === 'warn' ? 'alert' : 'status');
    d.innerHTML = '<span class="c-alert__ico">' + c[1] + '</span><div class="c-alert__txt"><strong>' + titulo + '</strong><span>' + texto + '</span></div><button class="c-alert__x" type="button" data-act="toast-x" aria-label="Cerrar alerta">' + P_ICO.x + '</button>';
    var cont = document.getElementById('toasts');
    if (!cont) { cont = document.createElement('div'); cont.className = 'c-toasts'; cont.id = 'toasts'; cont.setAttribute('aria-live', 'polite'); document.getElementById('contenido').appendChild(cont); }
    cont.appendChild(d);
  }

  function filaDato(e, v) { return '<p><strong>' + e + ':</strong> ' + v + '</p>'; }
  function porId(id) { return proyectos.filter(function (p) { return p.id === id; })[0]; }
  function persona(id) { return personas.filter(function (p) { return p.id === id; })[0]; }

  function drawer(tipo, id) {
    var b = '', pie = '', tit = '';
    if (tipo === 'proy') {
      var p = porId(id); S.sel = id; tit = p.nombre;
      b = filaDato('Dirección', p.dir) + filaDato('Líder del proyecto', p.pm) + filaDato('Estatus', estado(p)) + filaDato('Inicio', p.inicio) + filaDato('Término', p.fin) + filaDato('Días vencidos', vencidos(p)) + filaDato('Avance', p.avance + ' %') + filaDato('Actividades', p.acts) + filaDato('Equipo', p.equipo + ' personas');
      pie = '<button class="c-btn c-btn--outlined" type="button" data-act="bitacora-p">Ver bitácora</button><button class="c-btn c-btn--filled" type="button" data-act="editar" data-id="' + id + '">Editar</button>';
    } else if (tipo === 'per') {
      var q = persona(id); S.sel = id; tit = q.nombre;
      b = filaDato('Dirección', q.dir) + filaDato('Asignación', q.asig + ' %') + filaDato('Proyectos', q.proys.length ? q.proys.join(', ') : 'Sin proyectos');
      pie = '<button class="c-btn c-btn--filled" type="button" data-act="mover" data-id="' + id + '">Mover persona</button>';
    } else {
      var c = conteo(id); tit = id;
      b = filaDato('En curso', c.c) + filaDato('Atrasados', c.a) + filaDato('% atraso', (c.c ? (c.a / c.c * 100).toFixed(1) : '0.0') + ' %') + filaDato('Pausados', c.p) + filaDato('Finalizados', c.f) + filaDato('Cancelados', c.x);
      pie = '<button class="c-btn c-btn--filled" type="button" data-act="ver-proys" data-id="' + id + '">Ver proyectos</button>';
    }
    $('#dr-titulo').textContent = tit; $('#dr-cuerpo').innerHTML = b; $('#dr-pie').innerHTML = pie;
    abrir('drawer');
    if (tipo === 'proy') { var pr = porId(id); if (pr.avance >= 90 && pr.acts === 0) toast('warn', 'Avance sin actividades', pr.nombre + ' reporta ' + pr.avance + ' % de avance y 0 actividades registradas.'); }
  }

  function bitacoraModal(pid) {
    var lista = bitacora.filter(function (e) { return !pid || e.pid === pid; });
    $('#bit-titulo').textContent = pid ? 'Bitácora de ' + porId(pid).nombre : 'Bitácora';
    var h = lista.length ? '<ul>' : '<p>Sin movimientos registrados.</p>';
    lista.forEach(function (e) { var p = porId(e.pid); h += '<li><strong>' + e.f + ' · ' + e.quien + '</strong> ' + (pid ? '' : p.nombre + ': ') + e.texto + '</li>'; });
    $('#bit-cuerpo').innerHTML = h + (lista.length ? '</ul>' : '');
    abrir('m-bitacora');
  }

  /* ---------- edición ---------- */
  function editar(id) {
    var p = porId(id); S.cur = id; S.sel = id; cerrar('drawer');
    var est = { curso: 'En curso', pausado: 'Pausado', finalizado: 'Finalizado' }[p.st] || 'En curso';
    S.orig = { est: est, fin: p.fin, av: String(p.avance), pm: p.pm, nom: p.nombre };
    $('#form-edit').innerHTML = textHTML('e-nom', 'Nombre del proyecto', p.nombre, true, '', 80) +
      radioHTML('e-est', 'Estatus', ['En curso', 'Pausado', 'Finalizado'], est) +
      dateHTML('e-fin', 'Fecha de término', p.fin, true) +
      textHTML('e-av', 'Avance (%)', String(p.avance), true, 'Número de 0 a 100', 3) +
      textHTML('e-pm', 'Líder del proyecto', p.pm, true, '', 60) +
      areaHTML('e-mot', 'Motivo del cambio', true, 'Obligatorio si cambias estatus, fecha de término o avance');
    vista('v-edit'); validarEdicion();
  }
  function cambios() {
    var o = S.orig;
    return { est: valor('e-est') !== o.est, fin: valor('e-fin') !== o.fin, av: valor('e-av') !== o.av, pm: valor('e-pm') !== o.pm, nom: valor('e-nom') !== o.nom };
  }
  function validarEdicion() {
    if (!S.orig || document.getElementById('v-edit').hidden) return;
    var c = cambios(); var algo = c.est || c.fin || c.av || c.pm || c.nom; var sens = c.est || c.fin || c.av;
    var av = valor('e-av'); var okAv = /^\d{1,3}$/.test(av) && +av <= 100;
    var okFecha = /^\d{2}\/\d{2}\/\d{4}$/.test(valor('e-fin'));
    var mot = valor('e-mot').trim().length > 0;
    var ok = algo && okAv && okFecha && valor('e-nom').trim() && valor('e-pm').trim() && (!sens || mot);
    armar('b-guardar', ok, !algo ? 'Realiza un cambio para guardar' : (sens && !mot ? 'Escribe el motivo del cambio para guardar' : 'Completa los datos obligatorios para continuar'));
  }
  function guardar() {
    var p = porId(S.cur); var c = cambios(); var o = S.orig; var partes = [];
    if (c.est) partes.push('Estatus de ' + o.est + ' a ' + valor('e-est') + '.');
    if (c.fin) partes.push('Fecha de término de ' + o.fin + ' a ' + valor('e-fin') + '.');
    if (c.av) partes.push('Avance de ' + o.av + ' % a ' + valor('e-av') + ' %.');
    if (c.pm) partes.push('Líder del proyecto de ' + o.pm + ' a ' + valor('e-pm') + '.');
    if (c.nom) partes.push('Nombre de ' + o.nom + ' a ' + valor('e-nom') + '.');
    var mot = valor('e-mot').trim(); if (mot) partes.push('Motivo: ' + mot);
    var avisar = p.pm;
    p.nombre = valor('e-nom'); p.fin = valor('e-fin'); p.avance = +valor('e-av'); p.pm = valor('e-pm');
    p.st = { 'En curso': 'curso', Pausado: 'pausado', Finalizado: 'finalizado' }[valor('e-est')];
    bitacora.unshift({ f: fmt(HOY), quien: 'Dirección', pid: p.id, texto: partes.join(' ') });
    vista('v-main'); renderTodo();
    toast('ok', 'Cambio guardado', p.nombre + ' quedó en la bitácora. Se avisó a ' + avisar + '.');
  }
  function confirmarCancel() {
    var p = porId(S.cur); var mot = $('#cancel-motivo').value.trim();
    p.st = 'cancelado';
    bitacora.unshift({ f: fmt(HOY), quien: 'Dirección', pid: p.id, texto: 'Proyecto cancelado. Motivo: ' + mot });
    cerrar('m-cancel'); vista('v-main'); renderTodo();
    toast('ok', 'Proyecto cancelado', p.nombre + ' quedó en estatus Cancelado. Se avisó a ' + p.pm + '.');
  }

  /* ---------- mover persona ---------- */
  function destinos(q) { return proyectos.filter(function (p) { return p.st === 'curso' && q.proys.indexOf(p.nombre) < 0; }).map(function (p) { return p.nombre; }).sort(function (a, b) { return a.localeCompare(b, 'es'); }); }
  function mover(id) {
    cerrar('drawer'); var q = persona(id); S.sel = id; S.cur = null;
    $('#form-mover').innerHTML = textHTML('m-per', 'Persona', q.nombre, false, '', 0, true) +
      radioHTML('m-ori', 'Proyecto de origen', q.proys.slice().sort(function (a, b) { return a.localeCompare(b, 'es'); }), '') +
      comboHTML('m-des', 'Proyecto de destino', destinos(q), 'Busca por nombre del proyecto') +
      areaHTML('m-mot', 'Motivo del cambio', true, 'Obligatorio al cambiar el equipo de un proyecto');
    vista('v-mover'); validarMover();
  }
  function validarMover() {
    if (document.getElementById('v-mover').hidden) return;
    armar('b-mover', !!(valor('m-per') && valor('m-ori') && valor('m-des') && valor('m-mot').trim()), 'Completa los datos obligatorios para continuar');
  }
  function guardarMover() {
    var q = personas.filter(function (z) { return z.nombre === valor('m-per'); })[0];
    var ori = proyectos.filter(function (p) { return p.nombre === valor('m-ori'); })[0];
    var des = proyectos.filter(function (p) { return p.nombre === valor('m-des'); })[0];
    q.proys = q.proys.filter(function (n) { return n !== ori.nombre; }); q.proys.push(des.nombre);
    q.asig = Math.max(60, q.asig - 30);
    var mot = valor('m-mot').trim();
    bitacora.unshift({ f: fmt(HOY), quien: 'Dirección', pid: ori.id, texto: q.nombre + ' salió del equipo y pasó a ' + des.nombre + '. Motivo: ' + mot });
    bitacora.unshift({ f: fmt(HOY), quien: 'Dirección', pid: des.id, texto: q.nombre + ' se agregó al equipo desde ' + ori.nombre + '. Motivo: ' + mot });
    vista('v-main'); renderTodo();
    toast('ok', 'Cambio guardado', q.nombre + ' ahora está en ' + des.nombre + '. Se avisó a ' + ori.pm + ' y a ' + des.pm + '.');
  }

  /* ---------- cortes ---------- */
  function selCortes() {
    var ops = cortes.map(function (c) { return c.f; });
    $('#sel-cortes').innerHTML = selectHTML('sel_base', 'Corte base', ops, ops[S.cA], false, '') + selectHTML('sel_comp', 'Corte comparado', ops, ops[S.cB], false, '');
  }
  function fijarCorte() {
    var f = fmt(HOY);
    if (cortes.some(function (c) { return c.f === f; })) { toast('info', 'Corte existente', 'Ya hay un corte fijado con fecha de hoy.'); return; }
    var t = totales(); var c = capacidad();
    cortes.push({ f: f, por: 'Dirección', t: t.t, a: t.a, p: t.p, fi: t.f, x: t.x, so: c.s, ho: c.h });
    S.cA = cortes.length - 2; S.cB = cortes.length - 1; selCortes(); renderTabla('tabla_cortes'); renderTabla('tabla_comp');
    toast('ok', 'Corte fijado', 'Se guardó el corte del ' + f + '.');
  }

  /* ---------- eventos ---------- */
  function cerrarPops(salvo) {
    $$('.c-pop').forEach(function (p) {
      if (p !== salvo && !p.hidden) { p.hidden = true; var b = document.querySelector('[data-pop="' + p.id + '"]'); if (b) b.setAttribute('aria-expanded', 'false'); }
    });
  }
  function pagina1() { Object.keys(TB).forEach(function (k) { TB[k].page = 1; }); }
  function chips() {
    var def = [['Atrasado', 'Atrasados'], ['En tiempo', 'En tiempo'], ['Pausado', 'Pausados']];
    $('#chips-proy').innerHTML = def.map(function (d) { return '<button class="c-chip" type="button" data-act="press" data-f="' + d[0] + '" aria-pressed="' + !!S.filtros[d[0]] + '">' + P_ICO.chk + d[1] + '</button>'; }).join(' ');
  }
  function limpiarFiltros() {
    S.q = ''; $('#buscar').value = ''; $$('[data-clear]').forEach(function (e) { e.hidden = true; });
    S.filtros = { Atrasado: true, 'En tiempo': true, Pausado: true }; chips(); pagina1(); renderTodo();
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var pop = t.closest('[data-pop]');
    if (t.hasAttribute && t.hasAttribute('data-filter')) {
      var pc = document.getElementById(t.getAttribute('aria-controls')); cerrarPops(pc); pc.hidden = false; t.setAttribute('aria-expanded', 'true'); return;
    }
    if (pop) {
      var p = document.getElementById(pop.dataset.pop); var abre = p.hidden;
      cerrarPops(p); p.hidden = !abre; pop.setAttribute('aria-expanded', String(abre)); return;
    }
    if (!t.closest('.c-pop')) cerrarPops(null);
    if (t.classList && t.classList.contains('c-veil')) { cerrarVeil(t); return; }
    var a = t.closest('[data-act]'); if (!a) return;
    var act = a.dataset.act;
    if (act === 'tab') {
      activarTab(a);
    } else if (act === 'press') {
      S.filtros[a.dataset.f] = !S.filtros[a.dataset.f]; a.setAttribute('aria-pressed', String(S.filtros[a.dataset.f])); TB.tabla_proy.page = 1; renderTabla('tabla_proy');
    } else if (act === 'sort') {
      var T = TB[a.dataset.tb]; var k = a.dataset.k; T.sort = { k: k, d: T.sort && T.sort.k === k ? -T.sort.d : 1 }; renderTabla(a.dataset.tb);
    } else if (act === 'page') {
      var T2 = TB[a.dataset.tb]; var n = T2.page;
      T2.page = a.dataset.p === 'prev' ? Math.max(1, n - 1) : a.dataset.p === 'next' ? n + 1 : +a.dataset.p; renderTabla(a.dataset.tb);
    } else if (act === 'ver') { drawer(a.dataset.tipo, a.dataset.id); }
    else if (act === 'close') { var v = a.closest('.c-veil'); if (v) cerrarVeil(v); }
    else if (act === 'bitacora') { bitacoraModal(null); }
    else if (act === 'bitacora-p') { bitacoraModal(S.sel || S.cur); }
    else if (act === 'editar') { editar(a.dataset.id); }
    else if (act === 'mover') { mover(a.dataset.id); }
    else if (act === 'ver-proys') {
      cerrar('drawer'); S.q = a.dataset.id; $('#buscar').value = S.q; $$('[data-clear]').forEach(function (e) { e.hidden = false; });
      S.filtros = { Atrasado: true, 'En tiempo': true, Pausado: true }; chips(); pagina1(); renderTodo();
    }
    else if (act === 'volver') { vista('v-main'); }
    else if (act === 'guardar') { if (a.getAttribute('aria-disabled') === 'true') { errEdicion(); return; } guardar(); }
    else if (act === 'guardar-mov') { if (a.getAttribute('aria-disabled') === 'true') { errMover(); return; } guardarMover(); }
    else if (act === 'cancelar-proy') { $('#cancel-motivo').value = ''; limpiarError($('#cancel-motivo')); armar('b-cancel', false); $('#m-cancel [data-count]').textContent = '0/250'; abrir('m-cancel'); }
    else if (act === 'confirmar-cancel') { if (a.getAttribute('aria-disabled') === 'true') { marcar('cancel-motivo', 'Escribe el motivo de la cancelación'); return; } confirmarCancel(); }
    else if (act === 'corte') { fijarCorte(); }
    else if (act === 'exportar') { toast('ok', 'Exportación lista', 'Se generó el resumen del corte del ' + fmt(HOY) + '.'); }
    else if (act === 'limpiar') { limpiarFiltros(); }
    else if (act === 'toast-x') { a.closest('.c-alert').remove(); }
    else if (act === 'clear') { $('#buscar').value = ''; S.q = ''; $$('[data-clear]').forEach(function (e) { e.hidden = true; }); pagina1(); renderTodo(); }
    else if (act === 'set') {
      var pp0 = a.closest('.c-pop'); var box = document.querySelector('[data-pop="' + pp0.id + '"]'); var txt = a.firstChild.textContent;
      $$('.c-opt', pp0).forEach(function (o) { o.setAttribute('aria-selected', String(o === a)); });
      pp0.hidden = true;
      if (!box) {
        var cb = document.querySelector('[aria-controls="' + pp0.id + '"]'); cb.value = txt; cb.dataset.sel = txt; cb.setAttribute('aria-expanded', 'false'); validarMover(); return;
      }
      box.dataset.val = txt; var cv = $('.c-val', box); cv.textContent = txt; cv.classList.remove('is-ph');
      box.setAttribute('aria-expanded', 'false');
      if (box.id === 'sel_base' || box.id === 'sel_comp') {
        var ops = cortes.map(function (c) { return c.f; });
        S.cA = ops.indexOf(valor('sel_base')); S.cB = ops.indexOf(valor('sel_comp')); renderTabla('tabla_comp');
      }
      validarEdicion(); validarMover();
    } else if (act === 'day') {
      var cal = a.closest('.c-cal'); var inpF = document.getElementById(cal.dataset.for); inpF.value = a.dataset.d; limpiarError(inpF);
      var pp = a.closest('.c-pop'); pp.hidden = true; document.querySelector('[data-pop="' + pp.id + '"]').setAttribute('aria-expanded', 'false'); validarEdicion();
    } else if (act === 'mes') {
      var c2 = a.closest('.c-cal'); var d = new Date(+c2.dataset.y, +c2.dataset.m + (+a.dataset.n), 1); var idc = c2.dataset.for;
      c2.parentNode.innerHTML = calHTML(idc, d, valor(idc));
    }
  });

  document.addEventListener('input', function (ev) {
    var t = ev.target;
    if (t.id === 'buscar') {
      S.q = t.value; $$('[data-clear]').forEach(function (e) { e.hidden = !t.value; }); pagina1(); renderTodo();
    }
    if (t.dataset && t.dataset.limit) { var c = t.closest('.c-field').querySelector('[data-count]'); if (c) c.textContent = t.value.length + '/' + t.dataset.limit; }
    if (t.hasAttribute && t.hasAttribute('data-filter')) {
      var pf = document.getElementById(t.getAttribute('aria-controls')); var q2 = t.value.trim().toLowerCase(); var n = 0;
      t.dataset.sel = ''; pf.hidden = false; t.setAttribute('aria-expanded', 'true');
      $$('.c-opt[role="option"]', pf).forEach(function (o) { var m = o.textContent.toLowerCase().indexOf(q2) >= 0; o.parentNode.hidden = !m; if (m) n++; });
      $('[data-none]', pf).hidden = n > 0;
    }
    limpiarError(t);
    if (t.id === 'cancel-motivo') armar('b-cancel', !!t.value.trim());
    if (t.id === 'e-av' && /^\d{1,3}$/.test(t.value) && +t.value >= 90 && porId(S.cur).acts === 0) toast('warn', 'Avance sin actividades', 'El proyecto tiene 0 actividades registradas.');
    validarEdicion(); validarMover();
  });

  document.addEventListener('change', function () { validarEdicion(); validarMover(); });
  document.addEventListener('focusout', function (ev) {
    var t = ev.target;
    if (t.id === 'e-av' && (!/^\d{1,3}$/.test(t.value) || +t.value > 100)) marcar('e-av', 'Escribe un número de 0 a 100');
    if (t.id === 'e-fin' && !/^\d{2}\/\d{2}\/\d{4}$/.test(t.value)) marcar('e-fin', 'Escribe la fecha con formato dd/mm/aaaa');
  });

  document.addEventListener('keydown', function (ev) {
    var tb = ev.target.closest && ev.target.closest('.c-tab');
    if (tb && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(ev.key) >= 0) {
      var ts = $$('.c-tab'); var i = ts.indexOf(tb);
      i = ev.key === 'Home' ? 0 : ev.key === 'End' ? ts.length - 1 : (i + (ev.key === 'ArrowRight' ? 1 : -1) + ts.length) % ts.length;
      ev.preventDefault(); activarTab(ts[i]); return;
    }
    if (ev.key === 'Tab') {
      var ab = $$('.c-veil').filter(function (v) { return !v.hidden; }).pop();
      if (ab) {
        var f = $$('button, input, textarea, [href]', ab).filter(function (x) { return !x.disabled && !x.closest('[hidden]') && x.tabIndex >= 0; });
        if (f.length) {
          var first = f[0], last = f[f.length - 1];
          if (!ab.contains(document.activeElement)) { ev.preventDefault(); first.focus(); }
          else if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
          else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
        }
      }
      return;
    }
    if (ev.key !== 'Escape' && ev.key !== 'Esc') return;
    var abiertos = $$('.c-pop').filter(function (p) { return !p.hidden; });
    if (abiertos.length) { cerrarPops(null); return; }
    var vs = ['m-cancel', 'm-bitacora', 'drawer'].filter(function (i) { return !document.getElementById(i).hidden; });
    if (vs.length) { cerrar(vs[0]); return; }
    $$('#toasts .c-alert').forEach(function (e) { e.remove(); });
  });

  /* ---------- arranque ---------- */
  S.cA = cortes.length - 2; S.cB = cortes.length - 1;
  chips(); selCortes(); renderTodo();
})();
