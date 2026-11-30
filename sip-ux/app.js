/* SIP Personal v3 — buscador del directivo. Datos generados al vuelo; ninguna cifra ni persona es real. */
(function () {
'use strict';

/* ================= 1. Datos simulados (deterministas) ================= */
let semilla = 20261019;
const rnd = () => { semilla = (semilla * 1664525 + 1013904223) % 4294967296; return semilla / 4294967296; };
const entre = (a, b) => a + rnd() * (b - a);
const elegir = a => a[Math.floor(rnd() * a.length)];

const OOADS = [
  ['01','Aguascalientes','Aguascalientes',.9],['02','Baja California','Mexicali',1.5],['03','Baja California Sur','La Paz',.6],['04','Campeche','Campeche',.55],
  ['05','Coahuila','Saltillo',1.7],['06','Colima','Colima',.55],['07','Chiapas','Tuxtla Gutiérrez',1.1],['08','Chihuahua','Chihuahua',1.9],
  ['09','Oficinas Centrales','Ciudad de México',.9],['10','Durango','Durango',.8],['11','Guanajuato','León',1.7],['12','Guerrero','Acapulco',.75],
  ['13','Hidalgo','Pachuca',.95],['14','Jalisco','Guadalajara',3.1],['15','Estado de México Oriente','Tlalnepantla',2.3],['16','Estado de México Poniente','Toluca',1.7],
  ['17','Michoacán','Morelia',1.3],['18','Morelos','Cuernavaca',.75],['19','Nayarit','Tepic',.8],['20','Nuevo León','Monterrey',2.7],
  ['21','Oaxaca','Oaxaca',.8],['22','Puebla','Puebla',1.6],['23','Querétaro','Querétaro',.9],['24','Quintana Roo','Cancún',.7],
  ['25','San Luis Potosí','San Luis Potosí',1],['26','Sinaloa','Culiacán',1.3],['27','Sonora','Hermosillo',1.8],['28','Tabasco','Villahermosa',.6],
  ['29','Tamaulipas','Ciudad Victoria',1.4],['30','Tlaxcala','Tlaxcala',.5],['31','Veracruz Norte','Xalapa',1.4],['32','Veracruz Sur','Veracruz',1],
  ['33','Yucatán','Mérida',1.05],['34','Zacatecas','Zacatecas',.6],['35','Norte de la Ciudad de México','Ciudad de México',1.6],['36','Noreste de la Ciudad de México','Ciudad de México',2.3],
  ['37','Sur de la Ciudad de México','Ciudad de México',2.3],['38','Sureste de la Ciudad de México','Ciudad de México',1.8]
].map(([cve, nombre, ciudad, peso]) => ({ cve, nombre, ciudad, peso }));

const PERFILES = ['Enfermería','Administrativos','Paramédicos','Médicos especialistas','Limpieza e higiene','Médicos familiares','Residentes','Técnicos','Otros médicos'];
const PERFIL_CLAVES = [['enfermer'],['administrativ'],['paramedic'],['especialista'],['limpieza','higiene','intendencia'],['familiar'],['residente'],['tecnic'],['otros medic']];
const SUELDO = [14600, 11200, 12300, 33800, 8600, 26900, 15400, 13100, 24800];   // bruto quincenal promedio simulado
const MUJERES = [.86, .63, .42, .44, .48, .55, .51, .47, .49];
const PUESTOS = [
  [0,'Enfermera general',1,.56],[0,'Enfermera especialista',1.22,.19],[0,'Auxiliar de enfermería',.78,.25],
  [1,'Asistente administrativo',1,.48],[1,'Oficial de servicios',.9,.41],[1,'Mensajero',.68,.11],
  [2,'Camillero',.82,.38],[2,'Asistente médico',1.05,.62],
  [3,'Médico no familiar',1,.88],[3,'Médico especialista jefe',1.25,.12],
  [4,'Auxiliar de limpieza e higiene',.92,.81],[4,'Lavandero',.95,.19],
  [5,'Médico familiar',1,1],[6,'Médico residente',1,1],
  [7,'Técnico radiólogo',1.04,.43],[7,'Laboratorista',.96,.57],[8,'Médico general',1,.71],[8,'Estomatólogo',.94,.29]
].map(([p, nombre, f, s]) => ({ p, nombre, f, s }));
const CONTRATOS = [['Base',.71],['Temporal',.13],['Confianza',.08],['Confianza estatuto A',.03],['Becados',.01],['Médicos residentes',.04]];

const TIPOS = {
  UMF:  { nombre: 'Unidad de Medicina Familiar', tipo: '1er nivel', min: 40,  max: 420,  mezcla: [.30,.14,.10,.02,.10,.22,0,.06,.06] },
  HGZ:  { nombre: 'Hospital General de Zona', tipo: '2º nivel', min: 700, max: 2600, mezcla: [.38,.13,.10,.14,.09,0,.04,.07,.05] },
  HGR:  { nombre: 'Hospital General Regional', tipo: '2º nivel', min: 1500, max: 3400, mezcla: [.38,.12,.10,.16,.08,0,.06,.06,.04] },
  UMAE: { nombre: 'UMAE Hospital de Especialidades', tipo: 'UMAE', min: 2600, max: 4800, mezcla: [.37,.12,.09,.19,.07,0,.08,.06,.02] },
  SUB:  { nombre: 'Subdelegación', tipo: 'Subdelegación', min: 40,  max: 160,  mezcla: [0,.86,0,0,.08,0,0,.06,0] },
  GUA:  { nombre: 'Guardería', tipo: 'Guardería', min: 18,  max: 60,   mezcla: [.20,.45,0,0,.25,0,0,.10,0] },
  SEDE: { nombre: 'Jefatura de Servicios del OOAD', tipo: 'Sede OOAD', min: 300, max: 950, mezcla: [.02,.84,0,.02,.06,0,0,.06,0] }
};

const UNIDADES = [];
OOADS.forEach(o => {
  o.unidades = [];
  const n = Math.round(18 + o.peso * 14);
  const plan = ['SEDE'];
  for (let i = 0; i < n; i++) {
    const r = rnd();
    plan.push(o.cve === '09' ? (r < .7 ? 'SUB' : 'SEDE') : r < .5 ? 'UMF' : r < .7 ? 'HGZ' : r < .76 ? 'HGR' : r < .86 ? 'SUB' : 'GUA');
  }
  if (o.peso > 2) plan.push('UMAE');
  const usados = {};
  plan.forEach(t => {
    const T = TIPOS[t];
    usados[t] = (usados[t] || 0) + 1 + Math.floor(rnd() * 6);
    const num = usados[t];
    const nombre = t === 'SEDE' ? (o.cve === '09' && usados.SEDE > 1 ? `Coordinación normativa ${num}` : `${T.nombre} ${o.nombre}`)
      : t === 'UMAE' ? `${T.nombre} ${o.ciudad}` : `${t === 'SUB' ? 'Subdelegación' : t === 'GUA' ? 'Guardería' : t} ${num} ${o.ciudad}`;
    const tam = Math.round(entre(T.min, T.max) * .62);
    const tasa = t === 'GUA' || t === 'SUB' ? (rnd() < .55 ? 0 : entre(.01, .07)) : entre(.015, o.cve === '07' || o.cve === '13' ? .16 : .11);
    const p = T.mezcla.map((m, i) => {
      const aut = Math.round(tam * m * entre(.85, 1.15));
      const vac = Math.min(aut, Math.round(aut * tasa * entre(.4, 1.8)));
      return { aut, vac, muj: MUJERES[i] * entre(.9, 1.1), sue: SUELDO[i] * entre(.93, 1.08) };
    });
    const u = { id: `${o.cve}-${UNIDADES.length}`, nombre, tipo: T.tipo, clave: t, ooad: o, p, tend: entre(-.012, .02) };
    o.unidades.push(u); UNIDADES.push(u);
  });
});
const U_POR_ID = Object.fromEntries(UNIDADES.map(u => [u.id, u]));

/* Personas ficticias */
const NOMBRES = ['María Fernanda','José Luis','Ana Karen','Juan Carlos','Guadalupe','Luis Alberto','Rosa Elena','Miguel Ángel','Claudia','Jorge','Verónica','Ricardo','Patricia','Fernando','Alejandra','Óscar','Leticia','Raúl','Mónica','Héctor'];
const APELLIDOS = ['Hernández','García','Martínez','López','González','Pérez','Rodríguez','Sánchez','Ramírez','Cruz','Flores','Gómez','Morales','Vázquez','Jiménez','Reyes','Díaz','Torres','Gutiérrez','Ruiz','Mendoza','Aguilar','Ortiz','Castillo','Núñez','Ibáñez'];
const PERSONAS = [];
for (let i = 0; i < 90; i++) {
  const u = elegir(UNIDADES.filter(x => x.ooad.peso > .5));
  const opciones = u.p.map((x, j) => x.aut ? j : -1).filter(j => j >= 0);
  const pf = elegir(opciones);
  const pu = elegir(PUESTOS.filter(x => x.p === pf));
  const bruto = Math.round(SUELDO[pf] * pu.f * entre(.85, 1.2));
  PERSONAS.push({
    matricula: String(Math.floor(entre(10000000, 99999999))),
    nombre: `${elegir(NOMBRES)} ${elegir(APELLIDOS)} ${elegir(APELLIDOS)}`,
    unidad: u, perfil: pf, puesto: pu.nombre, contrato: pf === 6 ? 'Médicos residentes' : rnd() < .8 ? 'Base' : elegir(['Temporal','Confianza']),
    turno: elegir(['Matutino','Vespertino','Nocturno','Jornada acumulada']), antig: Math.floor(entre(1, 28)), bruto, neto: Math.round(bruto * entre(.68, .76))
  });
}

/* ================= 2. Cálculo ================= */
const ULTIMA = 19;
const factor = (u, q) => 1 - u.tend * (ULTIMA - q) / 6 + Math.sin((q + u.id.length) * 1.7) * .004;
function valores(u, f) {
  const q = f.periodo || ULTIMA, k = factor(u, q), kv = 1 + (ULTIMA - q) * .012 * (u.tend > 0 ? -1 : 1);
  let aut = 0, vac = 0, muj = 0, bruto = 0;
  u.p.forEach((x, i) => {
    if (f.perfil != null && f.perfil !== i) return;
    const kb = f.base ? (i === 6 ? 0 : .74) : 1;
    const a = Math.round(x.aut * k * kb), v = Math.min(a, Math.round(x.vac * kv)), o = a - v;
    aut += a; vac += v; muj += o * x.muj; bruto += o * x.sue;
  });
  const ocu = aut - vac;
  return { aut, vac, ocu, muj: Math.round(muj), bruto, imp: bruto * .29, neto: bruto * .71 };
}
const vacio = () => ({ aut: 0, vac: 0, ocu: 0, muj: 0, bruto: 0, imp: 0, neto: 0 });
function sumar(lista, f) { return lista.reduce((s, u) => { const v = valores(u, f); for (const k in s) s[k] += v[k]; return s; }, vacio()); }
function unidadesDe(f) { return f.unidad ? [U_POR_ID[f.unidad]] : f.ooad ? OOADS.find(o => o.cve === f.ooad).unidades : UNIDADES; }
const pctVac = v => v.aut ? v.vac / v.aut * 100 : 0;

/* ================= 3. Formato y vocabulario ================= */
const nf = (n, d = 0) => Number(n).toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = n => nf(n, 1) + ' %';
const mdp = n => '$' + nf(n / 1e6, 1) + ' millones';
const pesos = n => '$' + nf(n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,;:]/g, ' ').replace(/\s+/g, ' ').trim();
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const quincena = q => `quincena ${q} de 2026 (${q % 2 ? '1–15' : '16–' + [31,28,31,30,31,30,31,31,30,31,30,31][Math.floor((q - 1) / 2)]} de ${MESES[Math.floor((q - 1) / 2)]})`;
const ooadPorCve = c => OOADS.find(o => o.cve === c);
const de = s => ('de ' + s).replace(/^de el /, 'del ');
function ambitoTexto(f) {
  if (f.unidad) { const u = U_POR_ID[f.unidad]; return `${u.nombre} (${u.ooad.nombre})`; }
  if (f.ooad) return `el OOAD ${ooadPorCve(f.ooad).nombre}`;
  return 'todo el país';
}
const METRICAS = {
  vac: { s: 'vacantes', l: 'plazas vacantes' }, ocu: { s: 'personal ocupado', l: 'plazas ocupadas' }, aut: { s: 'plazas autorizadas', l: 'plazas autorizadas' },
  pct: { s: '% de vacancia', l: 'porcentaje de vacancia' }, bruto: { s: 'nómina bruta', l: 'nómina bruta' }, sueldo: { s: 'sueldo promedio', l: 'sueldo bruto promedio por quincena' },
  muj: { s: 'mujeres', l: 'mujeres en plantilla' }, contrato: { s: 'tipo de contratación', l: 'personal por tipo de contratación' }
};
const DIMS = { ooad: ['OOAD', 'OOAD'], unidad: ['unidad', 'unidades'], perfil: ['perfil', 'perfiles'], puesto: ['puesto', 'puestos'], tipo: ['tipo de unidad', 'tipos de unidad'], tiempo: ['quincena', 'quincenas'] };

/* ================= 4. Intérprete de preguntas ================= */
const ALIAS_OOAD = { 'cdmx norte': '35', 'cdmx noreste': '36', 'cdmx sur': '37', 'cdmx sureste': '38', 'edomex oriente': '15', 'edomex poniente': '16', 'oficinas centrales': '09', 'nivel central': '09' };
function interpretar(texto, base) {
  const t = ' ' + norm(texto) + ' ';
  const r = { texto, metrica: null, dim: null, orden: null, n: null, f: { ooad: base.ooad || '', unidad: base.unidad || '', perfil: null, periodo: ULTIMA } };
  if (!t.trim()) return { tipo: 'vacio' };
  const digitos = t.replace(/\D/g, '');
  if (/^\s*\d{6,10}\s*$/.test(t)) return { tipo: 'persona', texto, matricula: digitos };

  // entidades
  let ooadMencion = null;
  for (const [a, c] of Object.entries(ALIAS_OOAD)) if (t.includes(' ' + a + ' ')) ooadMencion = c;
  if (!ooadMencion) for (const o of [...OOADS].sort((a, b) => b.nombre.length - a.nombre.length)) { if (t.includes(' ' + norm(o.nombre) + ' ')) { ooadMencion = o.cve; break; } }
  let unidadMencion = null;
  for (const u of UNIDADES) { const n = norm(u.nombre); if (n.length > 6 && t.includes(n)) { unidadMencion = u; break; } }
  if (!unidadMencion) { const m = t.match(/\b(umf|hgz|hgr|guarderia|subdelegacion) (\d+)\b/); if (m) unidadMencion = UNIDADES.find(u => norm(u.nombre).startsWith(m[1] + ' ' + m[2] + ' ') && (!ooadMencion || u.ooad.cve === ooadMencion)) || null; }
  if (unidadMencion) { r.f.unidad = unidadMencion.id; r.f.ooad = unidadMencion.ooad.cve; }
  else if (ooadMencion) { r.f.ooad = ooadMencion; r.f.unidad = ''; }
  else if (/\b(pais|nacional|todo el imss|instituto)\b/.test(t)) { r.f.ooad = ''; r.f.unidad = ''; }

  const porPerfil = /\bpor (perfil|categoria|tipo de personal)\b/.test(t);
  PERFIL_CLAVES.forEach((ks, i) => { if (ks.some(k => t.includes(k))) r.f.perfil = r.f.perfil == null ? i : r.f.perfil; });
  if (r.f.perfil == null && /\bmedic(o|a)s?\b/.test(t) && !/especialista|familiar|residente/.test(t) && !porPerfil && !/\bpuesto/.test(t)) r.f.perfil = 3;
  if (porPerfil) r.f.perfil = null;
  const mq = t.match(/\bquincena (\d{1,2})\b/); if (mq) r.f.periodo = Math.min(ULTIMA, Math.max(1, +mq[1]));

  // métrica
  if (/\b(ganan|sueldo|salario|pagan|percepcion)/.test(t)) r.metrica = 'sueldo';
  else if (/\b(nomina|cuesta|costo|gasto|pagamos)/.test(t)) r.metrica = 'bruto';
  else if (/\b(contratacion|contrato|eventual|confianza)\b/.test(t)) r.metrica = 'contrato';
  else if (/\bmujer/.test(t)) r.metrica = 'muj';
  else if (/\b(vacancia|porcentaje|proporcion)\b/.test(t)) r.metrica = 'pct';
  else if (/\bvacant|\bfalta|\bfaltan|\bcubrir|\bdeficit/.test(t)) r.metrica = 'vac';
  else if (/\bautorizad/.test(t) || (/\bplazas\b/.test(t) && /\bbase\b/.test(t))) r.metrica = 'aut';
  else if (/\b(ocupad|personal|plantilla|trabajador|empleado|gente|cuant(o|a)s)/.test(t)) r.metrica = 'ocu';
  if (/\b(plazas|personal) de base\b/.test(t)) { r.metrica = 'ocu'; r.f.base = true; }

  // dimensión
  if (/\b(cambiad|evolucion|tendencia|en el ano|historic|por quincena|mes a mes|ha crecido|ha bajado)/.test(t)) r.dim = 'tiempo';
  else if (/\bpuesto/.test(t)) r.dim = 'puesto';
  else if (/\btipo de unidad\b/.test(t)) r.dim = 'tipo';
  else if (/\b(unidad|unidades|hospital|hospitales|clinica|clinicas|umf|hgz)\b/.test(t) && !unidadMencion) r.dim = 'unidad';
  else if (/\b(por ooad|ooad|delegacion|delegaciones|estado|estados)\b/.test(t) && !ooadMencion) r.dim = 'ooad';
  else if (porPerfil || /\b(que perfil|cual perfil|perfiles|categoria)/.test(t)) r.dim = 'perfil';
  if (r.metrica === 'sueldo' && !r.dim) r.dim = 'puesto';
  if (r.metrica === 'contrato') r.dim = null;
  if (r.dim === 'puesto' && r.metrica !== 'sueldo') { r.metrica = 'ocu'; r.orden = r.orden || 'desc'; }
  if (r.dim === 'perfil') r.f.perfil = null;

  // orden
  if (/\b(menos|menor|menores|minimo|mas baj|peor pagad|ganan menos)/.test(t)) r.orden = 'asc';
  else if (/\b(mas|mayor|mayores|maximo|top|mas alt|altas|altos|peor|critic)/.test(t)) r.orden = 'desc';
  const mn = t.match(/\b(?:las|los|top|primer[oa]s)\s+(\d{1,2})\b/); if (mn) r.n = +mn[1];

  // ¿es un nombre de persona?
  if (!r.metrica && !r.dim) {
    const palabras = t.trim().split(' ').filter(w => w.length >= 3);
    const hits = PERSONAS.filter(p => { const n = norm(p.nombre); return palabras.length && palabras.every(w => n.includes(w)); });
    if (hits.length) return { tipo: 'persona', texto, personas: hits };
    if (unidadMencion || ooadMencion) { r.metrica = 'vac'; }
    else return { tipo: 'nolo', texto };
  }
  if (!r.metrica) r.metrica = 'vac';
  if (r.orden && !r.dim) r.dim = r.f.unidad ? 'perfil' : r.f.ooad ? 'unidad' : 'ooad';
  r.tipo = 'consulta';
  return r;
}

/* ================= 5. Respuestas ================= */
function filas(dim, f, metrica) {
  const val = v => metrica === 'pct' ? pctVac(v) : metrica === 'muj' ? v.muj : metrica === 'sueldo' ? (v.ocu ? v.bruto / v.ocu : 0) : v[metrica];
  let out = [];
  if (dim === 'ooad') out = OOADS.map(o => { const v = sumar(o.unidades, f); return { id: o.cve, etiqueta: `${o.cve} ${o.nombre}`, nombre: o.nombre, v, valor: val(v), ir: { ooad: o.cve, unidad: '' } }; });
  if (dim === 'unidad') out = unidadesDe({ ...f, unidad: '' }).map(u => { const v = valores(u, f); return { id: u.id, etiqueta: u.nombre, sub: `${u.tipo}${f.ooad ? '' : ' · ' + u.ooad.nombre}`, nombre: u.nombre, v, valor: val(v), ir: { ooad: u.ooad.cve, unidad: u.id } }; });
  if (dim === 'perfil') out = PERFILES.map((p, i) => { const v = sumar(unidadesDe(f), { ...f, perfil: i }); return { id: i, etiqueta: p, nombre: p, v, valor: val(v), perfil: i }; }).filter(r => r.v.aut > 0);
  if (dim === 'tipo') { const g = {}; unidadesDe(f).forEach(u => { (g[u.tipo] = g[u.tipo] || []).push(u); }); out = Object.entries(g).map(([k, l]) => { const v = sumar(l, f); return { id: k, etiqueta: k, nombre: k, v, valor: val(v) }; }); }
  if (dim === 'puesto') {
    out = PUESTOS.filter(p => f.perfil == null || p.p === f.perfil).map(p => {
      const vp = sumar(unidadesDe(f), { ...f, perfil: p.p });
      const plazas = Math.round(vp.ocu * p.s), prom = (vp.ocu ? vp.bruto / vp.ocu : 0) * p.f;
      return { id: p.nombre, etiqueta: p.nombre, sub: PERFILES[p.p], nombre: p.nombre, v: { ...vp, ocu: plazas }, valor: metrica === 'sueldo' ? prom : plazas, prom };
    }).filter(r => r.v.ocu > 0);
  }
  return out;
}

function serieTiempo(f, metrica) {
  const l = unidadesDe(f);
  return Array.from({ length: ULTIMA }, (_, i) => { const v = sumar(l, { ...f, periodo: i + 1 }); return { q: i + 1, v, valor: metrica === 'pct' ? pctVac(v) : metrica === 'sueldo' ? v.bruto / v.ocu : metrica === 'muj' ? v.muj : v[metrica] || v.vac }; });
}

function fmtValor(metrica, x) { return metrica === 'pct' ? pct(x) : metrica === 'bruto' ? mdp(x) : metrica === 'sueldo' ? pesos(x) : nf(x); }

function responder(r) {
  const f = r.f, m = r.metrica, amb = ambitoTexto(f), tot = sumar(unidadesDe(f), f);
  const perfilTxt = (f.base ? ' de base' : '') + (f.perfil != null ? (m === 'muj' ? ` entre ${PERFILES[f.perfil].toLowerCase()}` : ` de ${PERFILES[f.perfil].toLowerCase()}`) : '');
  const nac = sumar(UNIDADES, { ...f, ooad: '', unidad: '' });
  const out = { metrica: m, dim: r.dim, f, columnas: null, filas: [], grafica: null };

  if (m === 'contrato') {
    const filasC = CONTRATOS.map(([c, s], i) => { const n = Math.round(tot.ocu * s * (1 + (i % 2 ? -.04 : .03))); return { etiqueta: c, valor: n, v: { ocu: n } }; });
    const t = filasC.reduce((a, b) => a + b.valor, 0);
    filasC.forEach(x => x.p = x.valor / t * 100);
    out.cifra = [pct(filasC[0].p), 'del personal es de base'];
    out.frase = `Le sigue el personal temporal con ${pct(filasC[1].p)}.`;
    out.ref = `${nf(filasC[1].valor)} personas con contrato temporal; ${nf(filasC[2].valor + filasC[3].valor)} de confianza.`;
    out.columnas = [['Tipo de contratación', x => esc(x.etiqueta)], ['Personas', x => nf(x.valor)], ['% del total', x => pct(x.p)]];
    out.filas = filasC; out.grafica = { fmt: nf };
    out.titulo = 'Personal por tipo de contratación';
    return out;
  }

  if (r.dim === 'tiempo') {
    const s = serieTiempo(f, m), a = s[0].valor, b = s[ULTIMA - 1].valor, d = a ? (b - a) / a * 100 : 0;
    const pico = s.reduce((x, y) => (y.valor > x.valor ? y : x));
    out.cifra = [`${d >= 0 ? '+' : '−'}${pct(Math.abs(d))}`, `${METRICAS[m].l}${perfilTxt} en el año`];
    out.frase = `Pasaron de ${fmtValor(m, a)} en la quincena 1 a <strong>${fmtValor(m, b)}</strong> en la quincena ${ULTIMA}, en ${amb}.`;
    out.ref = `Inicio de año: ${fmtValor(m, a)}. Punto más alto: ${fmtValor(m, pico.valor)} en la quincena ${pico.q}.`;
    out.serie = s;
    out.columnas = [['Quincena', x => 'Quincena ' + x.q], ['Autorizadas', x => nf(x.v.aut)], ['Ocupadas', x => nf(x.v.ocu)], ['Vacantes', x => nf(x.v.vac)], ['% vacancia', x => pct(pctVac(x.v))]];
    out.filas = [...s].reverse();
    out.corta = [s[ULTIMA - 1], s[14], s[9], s[4], s[0]];
    out.titulo = 'Detalle por quincena';
    return out;
  }

  if (!r.dim) {
    // Total del ámbito + desglose automático por el nivel inferior
    const hijo = f.unidad ? 'perfil' : f.ooad ? 'unidad' : 'ooad';
    const fs = filas(hijo, f, m === 'pct' ? 'vac' : m).sort((a, b) => b.valor - a.valor);
    if (m === 'bruto') {
      out.cifra = [mdp(tot.bruto), `de nómina bruta${perfilTxt}`];
      out.frase = `Neto pagado: ${mdp(tot.neto)}.`;
      out.ref = `Impuesto: ${mdp(tot.imp)} · Neto: ${mdp(tot.neto)} · ${pesos(tot.bruto / Math.max(1, tot.ocu))} brutos por persona.${f.ooad ? ` Equivale a ${pct(tot.bruto / nac.bruto * 100)} de la nómina nacional.` : ''}`;
    } else if (m === 'muj') {
      out.cifra = [nf(tot.muj), `mujeres${perfilTxt}`];
      out.frase = `Son ${pct(tot.muj / Math.max(1, tot.ocu) * 100)} del personal ocupado en ${amb}.`;
      out.ref = `Personal ocupado${perfilTxt}: ${nf(tot.ocu)}.`;
    } else {
      const val = m === 'pct' ? pctVac(tot) : tot[m];
      const frases = {
        vac: `Son ${pct(pctVac(tot))} de las ${nf(tot.aut)} plazas autorizadas en ${amb}.`,
        ocu: `De ${nf(tot.aut)} plazas autorizadas en ${amb}.`,
        aut: `${nf(tot.ocu)} ocupadas y ${nf(tot.vac)} vacantes en ${amb}.`,
        pct: `${nf(tot.vac)} vacantes de ${nf(tot.aut)} plazas en ${amb}.`
      };
      out.frase = frases[m];
      out.cifra = [fmtValor(m, val), (m === 'pct' ? 'de vacancia' : METRICAS[m].l) + perfilTxt];
      out.ref = (f.ooad || f.perfil != null) ? `Referencia nacional${perfilTxt}: ${pct(pctVac(nac))} de vacancia.` : `Vacancia nacional: ${pct(pctVac(tot))}.`;
    }
    out.titulo = `Detalle por ${DIMS[hijo][0]}`;
    out.dimTabla = hijo; out.filas = fs; out.columnas = columnasPara(m, hijo, f); out.grafica = { fmt: x => fmtValor(m === 'pct' ? 'vac' : m, x) };
    return out;
  }

  // Ranking por dimensión
  let fs = filas(r.dim, f, m);
  const asc = r.orden === 'asc';
  fs.sort((a, b) => (asc ? a.valor - b.valor : b.valor - a.valor) || b.v.aut - a.v.aut);
  const top = fs[0];
  if (!top) { out.vacio = true; return out; }
  const empatados = fs.filter(x => Math.abs(x.valor - top.valor) < 1e-9);
  const D = DIMS[r.dim];
  const cual = asc ? 'menos' : 'más';
  const nombreM = { vac: 'vacantes', ocu: 'personal ocupado', aut: 'plazas autorizadas', pct: 'vacancia', bruto: 'nómina', sueldo: 'sueldo', muj: 'mujeres' }[m];
  const dentro = r.dim === 'ooad' ? '' : ` en ${amb}`;
  const perfilR = r.dim === 'perfil' ? (f.base ? ' de base' : '') : perfilTxt;
  if (!asc && top.valor === 0) {
    out.cifra = ['0', `${nombreM}${perfilR}`];
    out.frase = `Ningun${r.dim === 'unidad' ? 'a' : 'o'} de ${r.dim === 'unidad' ? 'las' : 'los'} ${D[1]}${dentro} tiene ${nombreM}${perfilR}.`;
  } else if (m === 'sueldo') {
    out.cifra = [pesos(top.valor), 'brutos por quincena'];
    out.frase = `<strong>${esc(top.nombre)}</strong> es el puesto${perfilTxt} con ${asc ? 'menor' : 'mayor'} sueldo promedio${dentro}.`;
  } else if (empatados.length > 1) {
    out.cifra = [nf(empatados.length), `${D[1]} con ${fmtValor(m, top.valor)} ${nombreM}${perfilR}`];
    out.frase = `Empatan con ${cual} ${nombreM}${dentro}. ${r.dim === 'unidad' ? 'La' : 'El'} de mayor plantilla es <strong>${esc([...empatados].sort((a, b) => b.v.aut - a.v.aut)[0].nombre)}</strong>.`;
  } else {
    out.cifra = [fmtValor(m, top.valor), (m === 'pct' ? 'de vacancia' : METRICAS[m].l) + perfilR];
    out.frase = `<strong>${esc(top.nombre)}</strong> es ${r.dim === 'unidad' ? 'la unidad' : 'el ' + D[0]} con ${cual} ${nombreM}${dentro}${m === 'vac' ? ` (${pct(pctVac(top.v))} de vacancia)` : ''}.`;
  }
  const prom = fs.reduce((s, x) => s + x.valor, 0) / fs.length;
  const med = [...fs].sort((a, b) => a.valor - b.valor)[Math.floor(fs.length / 2)].valor;
  out.ref = `Se compararon ${nf(fs.length)} ${D[1]}${dentro}. Promedio: ${fmtValor(m, prom)}; mediana: ${fmtValor(m, med)}.`;
  out.titulo = `Detalle por ${D[0]}`;
  out.dimTabla = r.dim; out.filas = fs; out.empatados = empatados.length;
  out.columnas = columnasPara(m, r.dim, f);
  out.grafica = { fmt: x => fmtValor(m, x) };
  out.n = r.n;
  return out;
}

function columnasPara(m, dim, f) {
  const nombre = [DIMS[dim][0][0].toUpperCase() + DIMS[dim][0].slice(1), x => {
    return esc(x.etiqueta) + (x.sub ? `<small>${esc(x.sub)}</small>` : '');
  }];
  if (m === 'sueldo') return [nombre, ['Personas', x => nf(x.v.ocu)], ['Sueldo promedio', x => pesos(x.valor)]];
  if (m === 'bruto') return [nombre, ['Ocupadas', x => nf(x.v.ocu)], ['Bruto', x => mdp(x.v.bruto)], ['Impuesto', x => mdp(x.v.imp)], ['Neto', x => mdp(x.v.neto)]];
  if (m === 'muj') return [nombre, ['Ocupadas', x => nf(x.v.ocu)], ['Mujeres', x => nf(x.v.muj)], ['% mujeres', x => pct(x.v.muj / Math.max(1, x.v.ocu) * 100)]];
  if (dim === 'puesto') return [nombre, ['Personas', x => nf(x.v.ocu)]];
  return [nombre, ['Autorizadas', x => nf(x.v.aut)], ['Ocupadas', x => nf(x.v.ocu)], ['Vacantes', x => nf(x.v.vac)], ['% vacancia', x => pct(pctVac(x.v))]];
}
const COL_ORDEN = { vac: 'Vacantes', ocu: 'Ocupadas', aut: 'Autorizadas', pct: '% vacancia', bruto: 'Bruto', sueldo: 'Sueldo promedio', muj: 'Mujeres' };

/* ================= 6. Preguntas relacionadas ================= */
function relacionadas(r, out) {
  const f = r.f, lista = [];
  const o = f.ooad ? ooadPorCve(f.ooad) : null, u = f.unidad ? U_POR_ID[f.unidad] : null;
  const top = out.filas && out.filas[0];
  const perfil = f.perfil != null ? PERFILES[f.perfil].toLowerCase() : null;
  const en = u ? `en ${u.nombre}` : o ? `en ${o.nombre}` : 'en el país';
  // bajar de nivel desde el primer resultado
  if (top && out.dimTabla === 'ooad' && !/menos/.test(norm(r.texto))) lista.push(`¿Qué unidades de ${top.nombre} tienen más vacantes?`);
  if (top && out.dimTabla === 'unidad' && top.ir && top.v.vac > 0) lista.push(`¿Qué perfiles faltan en ${top.nombre}?`);
  if (u) lista.push(`¿Qué perfiles faltan en ${u.nombre}?`);
  if (o && !u) lista.push(`¿Qué unidades de ${o.nombre} tienen más vacantes?`);
  // comparar
  if (r.metrica !== 'pct') lista.push(o && !u ? `¿Qué OOAD tienen mayor porcentaje de vacancia?` : `¿Qué unidades ${o ? 'de ' + o.nombre + ' ' : ''}tienen mayor porcentaje de vacancia?`);
  // perfil
  if (!perfil) lista.push(`¿Cuántas vacantes de enfermería hay ${en}?`);
  else lista.push(`¿Cuántas vacantes de médicos especialistas hay ${en}?`);
  // tiempo
  if (r.dim !== 'tiempo') lista.push(`¿Cómo han cambiado las vacantes ${en} en el año?`);
  // costo y sueldos
  if (r.metrica !== 'bruto') lista.push(`¿Cuánto cuesta la nómina ${en.replace('en el país', 'del país').replace(/^en /, 'de ')}?`);
  if (r.metrica !== 'sueldo') lista.push(`¿Qué puestos ganan menos ${en}?`);
  if (r.metrica !== 'contrato') lista.push(`¿Cuál es el personal por tipo de contratación ${en}?`);
  if (out.empatados > 1 && r.metrica === 'vac') lista.unshift(`¿Qué unidades ${o ? 'de ' + o.nombre + ' ' : ''}tienen mayor porcentaje de vacancia?`);
  const vista = new Set([norm(r.texto)]);
  return lista.filter(q => { const k = norm(q); if (vista.has(k)) return false; vista.add(k); return true; }).slice(0, 4);
}

/* ================= 7. Pintar (solo componentes Cartillas) ================= */
function comparativo(r, out) {
  const f = r.f, m = r.metrica, p = f.periodo || ULTIMA;
  if (!['vac', 'ocu', 'bruto'].includes(m) || p < 2) return '';
  let cur, prev;
  if (out.dimTabla === 'unidad' && out.filas && out.filas[0] && out.filas[0].ir) {
    const u = U_POR_ID[out.filas[0].id];
    cur = valores(u, { ...f, periodo: p })[m]; prev = valores(u, { ...f, periodo: p - 1 })[m];
  } else if (!r.dim) {
    const t = unidadesDe(f); cur = sumar(t, { ...f, periodo: p })[m]; prev = sumar(t, { ...f, periodo: p - 1 })[m];
  } else return '';
  const d = cur - prev, nac = pctVac(sumar(UNIDADES, { periodo: p }));
  const cambio = m === 'bruto' ? `${d >= 0 ? '▲ +' : '▼ −'}${mdp(Math.abs(d))}` : `${d >= 0 ? '▲ +' : '▼ −'}${nf(Math.abs(d))}`;
  const tono = (m === 'bruto' ? d > 0 : d > 0) ? 'bad' : 'ok';
  return `<div class="comp"><span>Quincena anterior: <b>${m === 'bruto' ? mdp(prev) : nf(prev)}</b> <span class="pill ${tono}">${cambio}</span></span>${m === 'vac' || m === 'ocu' ? `<span>Nacional: <b>${pct(nac)}</b> de vacancia</span>` : ''}</div>`;
}
function alertasCargo() {
  const p = ULTIMA, todas = { periodo: p }, ant = { periodo: p - 1 };
  const vac = pctVac(sumar(UNIDADES, todas)), vacAnt = pctVac(sumar(UNIDADES, ant));
  const d = vac - vacAnt;
  const enf = filas('ooad', { ooad: '', unidad: '', perfil: 0, periodo: p }, 'vac').sort((a, b) => b.valor - a.valor)[0];
  const bruto = sumar(UNIDADES, todas).bruto, brutoAnt = sumar(UNIDADES, ant).bruto;
  const alertas = [
    { q: '¿Qué OOAD tienen mayor porcentaje de vacancia?', tono: Math.abs(d) < .05 ? 'ok' : d > 0 ? 'bad' : 'ok', etq: Math.abs(d) < .05 ? 'Sin cambio' : d > 0 ? 'Subió' : 'Bajó', num: pct(vac), desc: 'Vacancia nacional', sub: `${d >= 0 ? '+' : '−'}${nf(Math.abs(d), 2)} puntos frente a la quincena ${p - 1}. Ver qué OOAD explican el cambio →` },
    { q: `¿Qué unidades de ${enf.nombre} tienen más vacantes?`, tono: 'bad', etq: 'Concentrado', num: nf(enf.valor), desc: 'Vacantes de enfermería', sub: `${enf.nombre} concentra la mayor cifra. Ver unidades →` },
    { q: '¿Cuánto cuesta la nómina?', tono: bruto > brutoAnt ? 'bad' : 'ok', etq: bruto > brutoAnt ? 'Subió' : 'Bajó', num: mdp(bruto), desc: `Nómina bruta, quincena ${p}`, sub: `${bruto >= brutoAnt ? '+' : '−'}${mdp(Math.abs(bruto - brutoAnt))} frente a la quincena ${p - 1}. Ver desglose →` }
  ];
  $('alertas-cargo').innerHTML = alertas.map(a => `<button type="button" class="alerta" data-preguntar="${esc(a.q)}"><span class="pill ${a.tono}">${a.etq}</span><b>${esc(a.num)}</b><span>${esc(a.desc)}</span><small>${esc(a.sub)}</small></button>`).join('');
  $('cargo-cambios').textContent = `${alertas.filter(a => a.tono === 'bad').length} cambios`;
  $('frec').innerHTML = ['¿Qué OOAD tienen mayor porcentaje de vacancia?', '¿Cuántas vacantes de enfermería hay por OOAD?', '¿Cómo ha cambiado la vacancia en el año?'].map(t => `<button type="button" class="fila" data-preguntar="${esc(t)}">${ICON.buscar}<span class="fila__body"><span class="fila__title">${esc(t)}</span><span class="fila__sub">${esc(tipoDe(t))}</span></span>${ICON.chevron}</button>`).join('');
}
const $ = id => document.getElementById(id);
const raiz = $('sip'), q = $('q');
const ICON = {
  buscar: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
  reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  lugar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  persona: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>',
  descargar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 10"/></svg>',
  pregunta: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.5M12 17h.01"/></svg>',
  grafica: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  cerrar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
const SUGERIDAS = ['¿Qué unidades tienen más vacantes?', '¿Qué puestos ganan menos?', '¿Cuánto cuesta la nómina?', '¿Qué OOAD tienen mayor porcentaje de vacancia?'];
const S = { actual: null, out: null, detalle: false, recientes: [] };
try { S.recientes = JSON.parse(localStorage.getItem('sip-recientes') || '[]'); } catch (e) { S.recientes = []; }

function alerta(titulo, texto) {
  const el = document.createElement('div');
  el.className = 'alert alert--success';
  el.innerHTML = `<span class="alert__icon">${ICON.ok}</span><div class="alert__text"><strong>${esc(titulo)}</strong><span>${esc(texto)}</span></div><button type="button" class="alert__close" aria-label="Cerrar aviso">${ICON.cerrar}</button>`;
  el.querySelector('button').onclick = () => el.remove();
  $('alertas').appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

function ambitoLinea(f) {
  const a = ambitoTexto(f).replace(/^el OOAD /, '');
  return [a[0].toUpperCase() + a.slice(1), f.perfil != null ? PERFILES[f.perfil] : '', f.base ? 'Base' : '', `Quincena ${f.periodo} de 2026`].filter(Boolean).join(' · ');
}
function valorCorto(out, x) {
  if (out.metrica === 'contrato') return pct(x.p);
  if (out.serie) return fmtValor(out.metrica, x.valor);
  return out.grafica.fmt(x.valor);
}
function etiquetaCorta(out, x) { return out.serie ? `Quincena ${x.q}` : x.etiqueta; }

function tablaCorta(out) {
  const filas = out.corta || out.filas.slice(0, 5);
  const col = out.serie ? 'Quincena' : out.metrica === 'contrato' ? 'Contratación' : DIMS[out.dimTabla][0][0].toUpperCase() + DIMS[out.dimTabla][0].slice(1);
  const val = out.metrica === 'contrato' ? '% del personal' : out.cifra[1].split(' ')[0] === 'de' ? '%' : METRICAS[out.metrica].s[0].toUpperCase() + METRICAS[out.metrica].s.slice(1);
  return `<div class="tabla-wrap"><table class="table"><thead><tr><th scope="col">${esc(col)}</th><th scope="col" class="num">${esc(val)}</th></tr></thead>
  <tbody>${filas.map(x => `<tr><td>${esc(etiquetaCorta(out, x))}</td><td class="num">${esc(valorCorto(out, x))}</td></tr>`).join('')}</tbody></table></div>`;
}
function tablaCompleta(out) {
  return `<div class="tabla-wrap"><table class="table"><caption class="sr-only">${esc(out.titulo)}</caption><thead><tr>${out.columnas.map(([t], i) => `<th scope="col"${i ? ' class="num"' : ''}>${esc(t)}</th>`).join('')}</tr></thead>
  <tbody>${out.filas.map(x => `<tr>${out.columnas.map(([, fn], i) => `<td${i ? ' class="num"' : ''}>${fn(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function tipoDe(t) {
  const n = norm(t);
  if (/porcentaje/.test(n)) return 'Comparar % de vacancia';
  if (/cambiado/.test(n)) return 'Evolución en el año';
  if (/nomina/.test(n)) return 'Costo de nómina';
  if (/ganan/.test(n)) return 'Sueldos por puesto';
  if (/contratacion/.test(n)) return 'Tipo de contratación';
  if (/perfiles faltan|unidades de/.test(n)) return 'Bajar de nivel';
  if (/enfermeria|especialistas|paramedic|perfil/.test(n)) return 'Por perfil';
  return 'Consulta';
}
function cabeza(icono, titulo, conteo, id) {
  return `<div class="card__head"><span class="card__tile">${icono}</span><h2 class="card__head-title"${id ? ` id="${id}"` : ''}>${titulo}</h2>${conteo != null ? `<span class="card__count">${conteo}</span>` : ''}</div>`;
}
function otras(lista, titulo = 'Otras preguntas') {
  if (!lista.length) return '';
  return `<section class="card card--base" aria-labelledby="otras-titulo">${cabeza(ICON.pregunta, esc(titulo), lista.length, 'otras-titulo')}
  <div class="filas">${lista.map(t => `<button type="button" class="fila" data-preguntar="${esc(t)}">${ICON.buscar}<span class="fila__body"><span class="fila__title">${esc(t)}</span><span class="fila__sub">${esc(tipoDe(t))}</span></span>${ICON.chevron}</button>`).join('')}</div></section>`;
}

function pintarRespuesta() {
  const r = S.actual, out = S.out = responder(r);
  if (out.vacio) { $('resultado').innerHTML = `<section class="card card--base">${cabeza(ICON.grafica, 'No hay datos para esa búsqueda', null, 'res-titulo')}</section>${otras(SUGERIDAS, 'Prueba con')}`; return; }
  const total = out.filas.length, plural = out.serie ? 'quincenas' : out.metrica === 'contrato' ? 'tipos de contratación' : DIMS[out.dimTabla][1];
  $('resultado').innerHTML = `
  <section class="card card--base" aria-labelledby="res-titulo">
    ${cabeza(ICON.grafica, esc(r.texto), `${nf(total)} ${plural}`, 'res-titulo')}
    <div class="fila fila--dato"><span class="fila__body">
      <span class="fila__title">${esc(out.cifra[0])} <span>${esc(out.cifra[1])}</span></span>
      <span class="fila__sub">${out.frase}</span>
      <span class="fila__sub">${esc(ambitoLinea(r.f))}</span>
    </span></div>
    ${comparativo(r, out)}
    <p class="como"><span><b>Cómo se interpretó:</b> ${esc(r.texto)} → ${esc(METRICAS[r.metrica] ? METRICAS[r.metrica].l : '')}${r.f.perfil != null ? ', ' + esc(PERFILES[r.f.perfil].toLowerCase()) : ''}${r.f.base ? ', base' : ''}, ${esc(ambitoTexto(r.f))}, quincena ${r.f.periodo || ULTIMA}</span><span>Fuente: censo de personal y nómina, corte 15 oct 2026.</span></p>
    ${S.detalle ? tablaCompleta(out) : tablaCorta(out)}
    <div class="acciones">
      ${total > 5 ? `<button type="button" class="btn btn--text" data-accion="detalle" aria-expanded="${S.detalle}">${S.detalle ? 'Ver menos' : `Ver ${out.metrica === 'contrato' ? 'detalle' : `${/^(unidades|quincenas)/.test(plural) ? 'las' : 'los'} ${nf(total)} ${plural}`}`}</button>` : ''}
      ${S.detalle ? `<button type="button" class="btn btn--text" data-accion="csv">${ICON.descargar}Descargar CSV</button>` : ''}
      <button type="button" class="btn btn--outlined" data-accion="copiar">Copiar resumen</button>
    </div>
  </section>
  ${otras(relacionadas(r, out))}`;
}

function pintarPersona(r) {
  const lista = r.matricula ? PERSONAS.filter(p => p.matricula === r.matricula) : r.personas;
  if (!lista.length) { $('resultado').innerHTML = `<section class="card card--base">${cabeza(ICON.persona, `No encontramos la matrícula ${esc(r.matricula)}`, null, 'res-titulo')}</section>`; return; }
  if (lista.length > 1) {
    $('resultado').innerHTML = `<section class="card card--base" aria-labelledby="res-titulo">${cabeza(ICON.persona, 'Personas con ese nombre', nf(lista.length), 'res-titulo')}<div class="filas">${lista.slice(0, 8).map(p =>
      `<button type="button" class="fila" data-preguntar="${p.matricula}">${ICON.persona}<span class="fila__body"><span class="fila__title">${esc(p.nombre)}</span><span class="fila__sub">${esc(p.puesto)} · ${esc(p.unidad.nombre)}</span></span>${ICON.chevron}</button>`).join('')}</div></section>`;
    return;
  }
  const p = S.persona = lista[0];
  $('resultado').innerHTML = `
  <section class="card card--base" aria-labelledby="res-titulo">
    ${cabeza(ICON.persona, esc(p.nombre), null, 'res-titulo')}
    <div class="fila"><span class="fila__body"><span class="fila__title">${esc(p.puesto)}</span><span class="fila__sub">${esc(p.unidad.nombre)} · ${esc(p.unidad.ooad.nombre)}</span><span class="fila__sub">Matrícula ${p.matricula} · ${esc(p.contrato)} · ${p.antig} años de antigüedad</span></span></div>
    <div id="sueldo" hidden>${`<div class="tabla-wrap"><table class="table"><thead><tr><th scope="col">Por quincena</th><th scope="col" class="num">Importe</th></tr></thead><tbody><tr><td>Bruto</td><td class="num">${pesos(p.bruto)}</td></tr><tr><td>Neto</td><td class="num">${pesos(p.neto)}</td></tr></tbody></table></div>`}</div>
    <div class="acciones"><button type="button" class="btn btn--text" data-accion="sueldo" aria-expanded="false" aria-controls="sueldo">Mostrar sueldo</button></div>
  </section>
  ${otras([`¿Qué perfiles faltan en ${p.unidad.nombre}?`, `¿Cuántas vacantes de ${PERFILES[p.perfil].toLowerCase()} hay en ${p.unidad.ooad.nombre}?`, `¿Qué puestos ganan menos en ${p.unidad.ooad.nombre}?`, `¿Cuánto cuesta la nómina de ${p.unidad.ooad.nombre}?`])}`;
}

function pintarNolo(r) {
  $('resultado').innerHTML = `<section class="card card--base">${cabeza(ICON.pregunta, `No entendí «${esc(r.texto)}»`, null, 'res-titulo')}</section>${otras(SUGERIDAS, 'Prueba con')}`;
}

/* ---------- Búsqueda ---------- */
function buscar(texto) {
  texto = String(texto).trim();
  if (!texto) { q.focus(); abrirSug(); return; }
  q.value = texto; syncBoton(); cerrarSug();
  S.recientes = [texto, ...S.recientes.filter(x => x !== texto)].slice(0, 5);
  try { localStorage.setItem('sip-recientes', JSON.stringify(S.recientes)); } catch (e) { /* sin almacenamiento */ }
  raiz.classList.add('con-resultado'); $('resultado').hidden = false;
  $('sip-titulo').innerHTML = '<a href="#" data-accion="inicio">Plantilla y nómina</a>';
  const r = interpretar(texto, { ooad: '', unidad: '' });
  S.detalle = false; S.persona = null;
  if (r.tipo === 'persona') pintarPersona(r);
  else if (r.tipo === 'nolo') pintarNolo(r);
  else { S.actual = r; pintarRespuesta(); }
  window.scrollTo(0, 0);
  const h = $('res-titulo'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
}
function volverInicio() {
  raiz.classList.remove('con-resultado'); $('resultado').hidden = true; $('resultado').innerHTML = '';
  q.value = ''; syncBoton(); $('sip-titulo').textContent = 'Plantilla y nómina'; q.focus();
}

/* ---------- Autocompletado: opción de menú Cartillas ---------- */
let sugs = [], activa = -1;
const BANCO = [...SUGERIDAS, '¿Qué unidades tienen menos vacantes?', '¿Cuántas vacantes hay en el país?', '¿Cómo han cambiado las vacantes en el año?', 'Vacantes de enfermería por OOAD', 'Personal por tipo de contratación', '¿Qué perfiles faltan en el país?', 'Vacantes por tipo de unidad'];
function cerrarSug() { $('sugerencias').hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); activa = -1; }
function abrirSug() {
  const t = norm(q.value);
  if (!t) sugs = (S.recientes.length ? S.recientes.map(x => ({ t: x, h: esc(x), i: ICON.reloj })) : SUGERIDAS.map(x => ({ t: x, h: esc(x), i: ICON.buscar })));
  else {
    const pregs = BANCO.filter(s => norm(s).includes(t)).slice(0, 4).map(s => ({ t: s, h: esc(s), i: ICON.buscar }));
    const lugares = OOADS.filter(o => norm(o.nombre).includes(t)).slice(0, 2).map(o => ({ t: `¿Cuántas vacantes hay en ${o.nombre}?`, h: esc(`Vacantes en ${o.nombre}`), i: ICON.lugar }));
    const unis = t.length >= 3 ? UNIDADES.filter(u => norm(u.nombre).includes(t)).slice(0, 2).map(u => ({ t: `¿Qué perfiles faltan en ${u.nombre}?`, h: esc(`Vacantes en ${u.nombre}`), i: ICON.lugar })) : [];
    const pers = t.length >= 3 ? PERSONAS.filter(p => norm(p.nombre).includes(t) || p.matricula.startsWith(t)).slice(0, 2).map(p => ({ t: p.matricula, h: esc(p.nombre), i: ICON.persona })) : [];
    sugs = [...pregs, ...lugares, ...unis, ...pers].slice(0, 6);
  }
  if (!sugs.length) { cerrarSug(); return; }
  $('sugerencias').innerHTML = sugs.map((s, i) => `<li class="menu__op" role="option" id="sug-${i}" aria-selected="false" data-i="${i}">${s.i}<span>${s.h}</span></li>`).join('');
  $('sugerencias').hidden = false; q.setAttribute('aria-expanded', 'true'); activa = -1;
}
function moverSug(d) {
  if ($('sugerencias').hidden) { abrirSug(); return; }
  activa = (activa + d + sugs.length) % sugs.length;
  [...$('sugerencias').children].forEach((li, i) => li.setAttribute('aria-selected', String(i === activa)));
  q.setAttribute('aria-activedescendant', 'sug-' + activa);
}
/* Botón de la barra: lupa con la caja vacía, tache para limpiar cuando hay texto */
const botonBarra = document.querySelector('.search__btn');
function syncBoton() {
  const lleno = !!q.value;
  botonBarra.type = lleno ? 'button' : 'submit';
  botonBarra.setAttribute('aria-label', lleno ? 'Borrar la búsqueda' : 'Buscar');
  botonBarra.innerHTML = lleno ? ICON.cerrar : ICON.buscar;
}
botonBarra.addEventListener('mousedown', e => { if (botonBarra.type === 'button') e.preventDefault(); });
botonBarra.addEventListener('click', () => { if (botonBarra.type === 'button') volverInicio(); });
q.addEventListener('focus', abrirSug);
q.addEventListener('input', () => { syncBoton(); abrirSug(); });
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); moverSug(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); moverSug(-1); }
  else if (e.key === 'Escape' && !$('sugerencias').hidden) { e.preventDefault(); cerrarSug(); }
  else if (e.key === 'Enter' && activa >= 0 && !$('sugerencias').hidden) { e.preventDefault(); buscar(sugs[activa].t); }
});
q.addEventListener('blur', () => setTimeout(cerrarSug, 150));
$('sugerencias').addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li) { e.preventDefault(); buscar(sugs[+li.dataset.i].t); } });
$('form-busqueda').addEventListener('submit', e => { e.preventDefault(); buscar(q.value); });

function csv() {
  const out = S.out;
  const limpio = h => String(h).replace(/<small>.*?<\/small>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
  const lineas = [out.columnas.map(c => c[0]), ...out.filas.map(x => out.columnas.map(c => limpio(c[1](x))))].map(l => l.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + lineas.join('\n')], { type: 'text/csv;charset=utf-8' }));
  a.download = 'sip-' + norm(S.actual.texto).replace(/\s+/g, '-').slice(0, 40) + '.csv';
  document.body.appendChild(a); a.click(); a.remove();
  alerta('Descarga lista', `Se descargaron ${nf(out.filas.length)} filas.`);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-preguntar],[data-accion]');
  if (!b || !raiz.contains(b)) return;
  if (b.dataset.preguntar) { buscar(b.dataset.preguntar); return; }
  const a = b.dataset.accion;
  if (a === 'inicio') { e.preventDefault(); volverInicio(); }
  else if (a === 'detalle') { S.detalle = !S.detalle; pintarRespuesta(); const d = raiz.querySelector('[data-accion="detalle"]'); if (d) d.focus(); }
  else if (a === 'csv') csv();
  else if (a === 'copiar') {
    const t = `${S.out.cifra[0]} ${S.out.cifra[1]}. ${S.out.frase.replace(/<[^>]+>/g, '')} ${S.actual.texto} · Fuente: censo de personal, corte 15 oct 2026.`;
    const ok = () => alerta('Resumen copiado', 'Ya puedes pegarlo en un correo o documento.');
    try { navigator.clipboard.writeText(t).then(ok, ok); } catch (x) { ok(); }
  }
  else if (a === 'sueldo') { const abierto = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!abierto)); b.textContent = abierto ? 'Mostrar sueldo' : 'Ocultar sueldo'; $('sueldo').hidden = abierto; }
});
alertasCargo();
})();
