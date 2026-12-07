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
  { const n = alertas.filter(a => a.tono === 'bad').length; $('cargo-cambios').textContent = `${n} ${n === 1 ? 'cambio' : 'cambios'}`; }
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
  asa: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/></svg>',
  arriba: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  abajo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  ancho: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>',
  angosto: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h6M21 12h-6M6 9l3 3-3 3M18 9l-3 3 3 3"/></svg>',
  atras: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  mas: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/></svg>',
  tablero: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  cerrar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
const SUGERIDAS = ['¿Qué unidades tienen más vacantes?', '¿Qué puestos ganan menos?', '¿Cuánto cuesta la nómina?', '¿Qué OOAD tienen mayor porcentaje de vacancia?'];
const S = { actual: null, out: null, detalle: false, hilo: [], activo: null };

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

/* ---------- Gráficas (SVG con tokens; rótulos en texto, valor escrito en cada barra) ---------- */
function graficaBarras(filas, fmt, titulo) {
  const w = 640, fila = 34, L = 230, R = 110, h = filas.length * fila + 4;
  const max = Math.max(...filas.map(x => x.v), 1);
  const barras = filas.map((x, i) => {
    const y = 2 + i * fila, bw = Math.max(4, (w - L - R) * x.v / max);
    const et = x.e.length > 30 ? x.e.slice(0, 29) + '…' : x.e;
    return `<g><title>${esc(x.e)}: ${esc(fmt(x.v))}</title><text class="g-lbl" x="${L - 10}" y="${y + 21}" text-anchor="end">${esc(et)}</text><rect class="g-track" x="${L}" y="${y + 9}" width="${w - L - R}" height="16" rx="4"/><rect class="g-bar" x="${L}" y="${y + 9}" width="${bw}" height="16" rx="4"/><text class="g-val" x="${L + bw + 8}" y="${y + 21}">${esc(fmt(x.v))}</text></g>`;
  }).join('');
  return `<figure class="grafica"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(titulo)}">${barras}</svg></figure>`;
}
function graficaLinea(serie, fmt, titulo) {
  const w = 640, h = 200, L = 64, R = 20, T = 14, B = 30;
  const vs = serie.map(x => x.valor), lo = Math.min(...vs), hi = Math.max(...vs), pad = (hi - lo) * .15 || Math.abs(hi) * .05 || 1;
  const y0 = lo - pad, y1 = hi + pad;
  const X = i => L + i * (w - L - R) / (serie.length - 1), Y = v => T + (y1 - v) * (h - T - B) / (y1 - y0);
  let g = '';
  [y0 + (y1 - y0) * .1, (y0 + y1) / 2, y1 - (y1 - y0) * .1].forEach(v => { g += `<line class="g-grid" x1="${L}" x2="${w - R}" y1="${Y(v)}" y2="${Y(v)}"/><text class="g-eje" x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${esc(fmt(v))}</text>`; });
  [0, 9, serie.length - 1].forEach(i => { g += `<text class="g-eje" x="${X(i)}" y="${h - 8}" text-anchor="${i === 0 ? 'start' : i === serie.length - 1 ? 'end' : 'middle'}">Quincena ${serie[i].q}</text>`; });
  const pts = serie.map((x, i) => `${X(i)},${Y(x.valor)}`).join(' ');
  const hits = serie.map((x, i) => `<circle class="g-hit" cx="${X(i)}" cy="${Y(x.valor)}" r="9"><title>Quincena ${x.q}: ${esc(fmt(x.valor))}</title></circle>`).join('');
  const u = serie[serie.length - 1];
  return `<figure class="grafica"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(titulo)}">${g}<polyline class="g-line" points="${pts}"/><circle class="g-end" cx="${X(serie.length - 1)}" cy="${Y(u.valor)}" r="5"/>${hits}</svg></figure>`;
}
function sparkline(vals) {
  const w = 96, h = 28, lo = Math.min(...vals), hi = Math.max(...vals), r = hi - lo || 1;
  const pts = vals.map((v, i) => `${(i * (w - 6) / (vals.length - 1) + 3).toFixed(1)},${(h - 4 - (v - lo) * (h - 8) / r).toFixed(1)}`).join(' ');
  const last = pts.split(' ').pop().split(',');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline class="g-line" points="${pts}"/><circle class="g-end" cx="${last[0]}" cy="${last[1]}" r="3"/></svg>`;
}
/* Barra de proporción: una sola barra partida en segmentos (parte de un todo) */
function graficaProporcion(partes, fmt, titulo) {
  const w = 640, h = 34, tot = partes.reduce((a, p) => a + p.v, 0) || 1;
  let x = 0;
  const segs = partes.map((p, i) => {
    const ancho = Math.max(0, w * p.v / tot - (i < partes.length - 1 ? 2 : 0));
    const r = `<rect class="g-seg-${i + 1}" x="${x}" y="4" width="${ancho}" height="26" rx="4"><title>${esc(p.e)}: ${esc(fmt(p.v))} (${pct(p.v / tot * 100)})</title></rect>`;
    x += w * p.v / tot; return r;
  }).join('');
  const leyenda = partes.map((p, i) => `<li><i class="g-seg-${i + 1}" aria-hidden="true"></i><span>${esc(p.e)}</span><b>${esc(fmt(p.v))}</b><small>${pct(p.v / tot * 100)}</small></li>`).join('');
  return `<figure class="grafica"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(titulo)}">${segs}</svg><ul class="g-leyenda">${leyenda}</ul></figure>`;
}
/* Puntos sobre una línea con referencia (distancia a un promedio) */
function graficaPuntos(filas, ref, refEt, fmt, titulo) {
  const w = 640, fila = 34, L = 230, R = 80, T = 22, h = filas.length * fila + T + 4;
  const max = Math.max(...filas.map(x => x.v), ref, 0.0001) * 1.1;
  const X = v => L + (w - L - R) * v / max;
  const rx = X(ref);
  const marcas = filas.map((x, i) => {
    const y = T + i * fila + 17, et = x.e.length > 30 ? x.e.slice(0, 29) + '…' : x.e;
    return `<g><title>${esc(x.e)}: ${esc(fmt(x.v))}</title><text class="g-lbl" x="${L - 10}" y="${y + 4}" text-anchor="end">${esc(et)}</text><line class="g-stem" x1="${L}" x2="${X(x.v)}" y1="${y}" y2="${y}"/><circle class="g-dot" cx="${X(x.v)}" cy="${y}" r="6"/><text class="g-val" x="${X(x.v) + 12}" y="${y + 4}">${esc(fmt(x.v))}</text></g>`;
  }).join('');
  return `<figure class="grafica"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(titulo)}"><line class="g-ref" x1="${rx}" x2="${rx}" y1="${T - 6}" y2="${h}"/><text class="g-eje" x="${rx}" y="${T - 10}" text-anchor="middle">${esc(refEt)} ${esc(fmt(ref))}</text>${marcas}</svg></figure>`;
}
function totalDe(r) { return sumar(unidadesDe(r.f), r.f); }
/* Elige la forma por lo que responde el dato */
function formaDe(out, r) {
  if (out.serie) return 'linea';
  if (out.metrica === 'contrato') return 'apilada';
  if (!r.dim) return 'proporcion';
  if (out.metrica === 'pct' || out.metrica === 'muj') return 'puntos';
  if (r.dim === 'perfil') return 'composicion';
  return 'barras';
}
function grafica(out, r) {
  r = r || S.actual;
  const t = 'Gráfica: ' + (out.titulo || ''), forma = formaDe(out, r);
  if (forma === 'linea') return graficaLinea(out.serie, v => fmtValor(out.metrica, v), t);
  if (forma === 'apilada') return graficaProporcion(out.filas.map(x => ({ e: x.etiqueta, v: x.valor })), nf, t);
  if (forma === 'proporcion') {
    const v = totalDe(r);
    if (out.metrica === 'bruto') return graficaProporcion([{ e: 'Neto pagado', v: v.neto }, { e: 'Impuesto', v: v.imp }], mdp, t);
    if (out.metrica === 'muj') return graficaProporcion([{ e: 'Mujeres', v: v.muj }, { e: 'Hombres', v: Math.max(0, v.ocu - v.muj) }], nf, t);
    return graficaProporcion([{ e: 'Plazas ocupadas', v: v.ocu }, { e: 'Plazas vacantes', v: v.vac }], nf, t);
  }
  const filas = (out.corta || out.filas.slice(0, r.n || 5));
  if (forma === 'puntos') {
    const nacF = { ...r.f, ooad: '', unidad: '' }, nac = sumar(UNIDADES, nacF);
    if (out.metrica === 'muj') return graficaPuntos(filas.map(x => ({ e: x.etiqueta, v: x.v.muj / Math.max(1, x.v.ocu) * 100 })), nac.muj / Math.max(1, nac.ocu) * 100, 'Nacional', pct, t);
    return graficaPuntos(filas.map(x => ({ e: x.etiqueta, v: x.valor })), pctVac(nac), 'Nacional', pct, t);
  }
  const top = filas.map(x => ({ e: x.etiqueta, v: x.valor }));
  if (!top.some(x => x.v > 0)) return tablaCorta(out);
  if (forma === 'composicion') {
    const tot = out.filas.reduce((a, x) => a + x.valor, 0) || 1;
    return graficaBarras(top, v => `${out.grafica.fmt(v)} · ${pct(v / tot * 100)}`, t);
  }
  return graficaBarras(top, v => out.grafica.fmt(v), t);
}
/* Mini gráfica para el tablero, de la misma forma que la respuesta */
function miniGrafica(out, r) {
  const forma = formaDe(out, r);
  try {
    if (forma === 'linea' || forma === 'proporcion' && !['vac', 'ocu', 'aut', 'pct', 'bruto', 'muj'].includes(out.metrica)) return sparkline(out.serie.map(x => x.valor));
    if (forma === 'proporcion' || forma === 'apilada') {
      let partes;
      if (forma === 'apilada') partes = out.filas.map(x => x.valor);
      else { const v = totalDe(r); partes = out.metrica === 'bruto' ? [v.neto, v.imp] : out.metrica === 'muj' ? [v.muj, v.ocu - v.muj] : [v.ocu, v.vac]; }
      const tot = partes.reduce((a, b) => a + b, 0) || 1; let x = 0;
      return `<svg class="mini" viewBox="0 0 160 14" aria-hidden="true">${partes.map((p, i) => { const w = Math.max(0, 160 * p / tot - 2); const rr = `<rect class="g-seg-${i + 1}" x="${x}" y="2" width="${w}" height="10" rx="3"/>`; x += 160 * p / tot; return rr; }).join('')}</svg>`;
    }
    const top = out.filas.slice(0, 3), max = Math.max(...top.map(x => forma === 'puntos' && out.metrica === 'muj' ? x.v.muj / Math.max(1, x.v.ocu) : x.valor), 1e-9);
    return `<svg class="mini" viewBox="0 0 160 40" aria-hidden="true">${top.map((x, i) => { const v = forma === 'puntos' && out.metrica === 'muj' ? x.v.muj / Math.max(1, x.v.ocu) : x.valor; return `<rect class="g-track" x="0" y="${i * 13 + 2}" width="160" height="9" rx="3"/><rect class="g-bar" x="0" y="${i * 13 + 2}" width="${Math.max(3, 160 * v / max)}" height="9" rx="3"/>`; }).join('')}</svg>`;
  } catch (e) { return ''; }
}

/* ---------- Interpretación con IA (capacidad sample del visor): solo traduce la pregunta; el motor calcula ---------- */
const DIMS_OK = ['ooad', 'unidad', 'perfil', 'puesto', 'tipo', 'tiempo'];
async function interpretarIA(texto) {
  let sample = null;
  try { sample = await claude.use('sample'); } catch (e) { sample = null; }
  if (!sample) return null;
  const prompt = `Eres el intérprete de un buscador de personal del IMSS. Traduce la pregunta de una directora a una consulta estructurada. No inventes cifras: solo clasifica.
Responde SOLO un objeto JSON con estas claves:
- "entendi": true si la pregunta trata de plazas, vacantes, personal, nómina, sueldos, mujeres o contratación del IMSS; false si no.
- "metrica": una de "vac" (plazas vacantes), "ocu" (personal ocupado), "aut" (plazas autorizadas), "pct" (porcentaje de vacancia), "bruto" (costo de nómina), "sueldo" (sueldo promedio por puesto), "muj" (mujeres), "contrato" (tipo de contratación).
- "dim": null (un total) o una de "ooad", "unidad", "perfil", "puesto", "tipo", "tiempo" (evolución por quincena).
- "orden": null, "asc" (menos, peor pagado, más bajo) o "desc" (más, mayor, peor situación).
- "n": número de resultados pedido o null.
- "ooad": clave de dos dígitos de esta lista o "" para todo el país: ${OOADS.map(o => o.cve + ' ' + o.nombre).join('; ')}.
- "perfil": índice de esta lista o null: ${PERFILES.map((p, i) => i + ' ' + p).join('; ')}.
- "periodo": quincena de 2026 entre 1 y ${ULTIMA}, o ${ULTIMA} si no la menciona.
- "base": true solo si pide personal o plazas de base.
Ejemplos: "¿dónde estoy peor de enfermeras?" -> {"entendi":true,"metrica":"pct","dim":"ooad","orden":"desc","n":null,"ooad":"","perfil":0,"periodo":${ULTIMA},"base":false}. "¿cómo vamos de médicos en Jalisco?" -> {"entendi":true,"metrica":"vac","dim":"unidad","orden":"desc","n":null,"ooad":"14","perfil":3,"periodo":${ULTIMA},"base":false}.
Pregunta: ${JSON.stringify(texto)}`;
  let o;
  try { o = await sample.json(prompt, { modelTier: 'quick' }); } catch (e) { return { error: e && e.code }; }
  if (!o || o.entendi !== true || !METRICAS[o.metrica]) return { tipo: 'nolo', texto };
  const ooad = OOADS.some(x => x.cve === o.ooad) ? o.ooad : '';
  const r = {
    tipo: 'consulta', texto, ia: true,
    metrica: o.metrica,
    dim: DIMS_OK.includes(o.dim) ? o.dim : null,
    orden: o.orden === 'asc' || o.orden === 'desc' ? o.orden : null,
    n: Number.isInteger(o.n) && o.n > 0 && o.n <= 50 ? o.n : null,
    f: { ooad, unidad: '', perfil: Number.isInteger(o.perfil) && o.perfil >= 0 && o.perfil < PERFILES.length ? o.perfil : null,
         periodo: Number.isInteger(o.periodo) && o.periodo >= 1 && o.periodo <= ULTIMA ? o.periodo : ULTIMA, base: o.base === true }
  };
  if (r.metrica === 'contrato') r.dim = null;
  if (r.metrica === 'sueldo' && !r.dim) r.dim = 'puesto';
  if (r.dim === 'puesto' && r.metrica !== 'sueldo') { r.metrica = 'ocu'; r.orden = r.orden || 'desc'; }
  if (r.dim === 'perfil') r.f.perfil = null;
  if (r.orden && !r.dim) r.dim = r.f.ooad ? 'unidad' : 'ooad';
  return r;
}

/* ---------- Dashboard: lienzo con la respuesta actual y widgets fijados (privado por persona) ---------- */
const T = { db: null, uid: null, listo: false, aviso: '' };
const consultaGuardable = r => ({ texto: r.texto, ia: !!r.ia, metrica: r.metrica, dim: r.dim || null, orden: r.orden || null, n: r.n || null, f: { ooad: r.f.ooad || '', unidad: r.f.unidad || '', perfil: r.f.perfil == null ? null : r.f.perfil, periodo: r.f.periodo || ULTIMA, base: !!r.f.base } });
const D = { id: null, nombre: 'Mi dashboard', widgets: [], estado: 'cargando', cargado: false };
const DS = { items: [], borrando: null };
const MAX_DASH = 20;
let idW = 0, DL = null, tGuardar = null;
const porUso = (a, b) => (b.usado || b.fecha || 0) - (a.usado || a.fecha || 0);
const enDashboard = texto => D.widgets.some(x => norm(x.texto) === norm(texto));
function anunciar(t) { const l = $('anuncios'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = t; }, 30); } }
const nuevoW = (texto, consulta, tam, tabla) => ({ id: 'w' + (++idW), texto, consulta, tam: tam || 'mitad', tabla: !!tabla });
const crudos = ws => ws.map(w => ({ texto: w.texto, consulta: w.consulta, tam: w.tam || 'mitad', tabla: !!w.tabla }));
const itemActual = () => DS.items.find(x => x.id === D.id);
const nuevoId = () => (T.db && T.uid) ? T.db.collection('data/users/' + T.uid).doc().id : 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const nombreUnico = base => { base = (base || 'Dashboard nuevo').trim().slice(0, 60); let n = base, i = 2; while (DS.items.some(x => norm(x.nombre) === norm(n))) n = `${base} ${i++}`; return n; };
const ESTADOS = { cargando: ['Cargando…', 'badge--yellow'], guardando: ['Guardando…', 'badge--yellow'], guardado: ['Guardado automáticamente', 'badge--green'], local: ['Solo en este navegador', 'badge--yellow'], error: ['No se pudo guardar', 'badge--red'] };
function actualizarEstado() { const b = $('d-estado'); if (!b) return; const [t, c] = ESTADOS[D.estado] || ESTADOS.cargando; b.textContent = t; b.className = 'badge ' + c; }
const guardarLocalDS = () => { try { localStorage.setItem('sip-dashboards', JSON.stringify(DS.items)); } catch (e) { /* sin almacenamiento */ } };
const cuerpoItem = it => ({ tipo: 'dashboard', nombre: it.nombre, fecha: it.fecha || Date.now(), usado: it.usado || Date.now(), widgets: it.widgets || [], descripcion: it.descripcion || '', hilo: it.hilo || [] });
async function guardarItem(it) {
  if (T.db && T.uid) { await T.db.collection('data/users/' + T.uid).doc(it.id).set(cuerpoItem(it)); } else guardarLocalDS();
}
const MAX_HILO = 30;
const crudoHilo = () => S.hilo.filter(e => e.estado === 'listo' && e.tipo === 'consulta' && e.consulta).slice(-MAX_HILO).map(e => ({ texto: e.texto, cifra: e.cifra || '', frase: e.frase || '', consulta: e.consulta, fijada: !!e.fijada }));
const cargarHilo = it => { S.hilo = (it.hilo || []).map(e => ({ ...e, id: 'c' + (++idHilo), estado: 'listo', tipo: 'consulta' })); S.activo = null; };
function sincronizarItem() { const it = itemActual(); if (it) { it.nombre = D.nombre; it.widgets = crudos(D.widgets); it.hilo = crudoHilo(); it.fecha = Date.now(); } }
function marcarCambio() { sincronizarItem(); D.estado = T.db && T.uid ? 'guardando' : 'local'; actualizarEstado(); clearTimeout(tGuardar); tGuardar = setTimeout(() => { tGuardar = null; guardarAuto(); }, 600); }
async function guardarAuto() {
  const it = itemActual(); if (!it) return;
  try { await guardarItem(it); D.estado = T.db && T.uid ? 'guardado' : 'local'; }
  catch (e) { D.estado = 'error'; alerta('No se pudo guardar tu dashboard', 'Se intentará de nuevo con el siguiente cambio.'); }
  actualizarEstado();
}
async function volcar() { if (tGuardar) { clearTimeout(tGuardar); tGuardar = null; await guardarAuto(); } }
function cargarD(it) { cargarHilo(it); D.id = it.id; D.nombre = it.nombre; D.widgets = (it.widgets || []).map(w => nuevoW(w.texto, w.consulta, w.tam, w.tabla)); D.estado = T.db && T.uid ? 'guardado' : 'local'; }
function elegirInicial() {
  const orden = [...DS.items].sort(porUso);
  if (orden[0]) cargarD(orden[0]);
  else { const it = { id: nuevoId(), nombre: 'Mi dashboard', widgets: [], fecha: Date.now(), usado: Date.now() }; DS.items.push(it); cargarD(it); }
}
const anchoNombre = n => { n.style.width = Math.max(8, n.value.length + 2) + 'ch'; };
function limpiarRespuesta() { S.actual = null; S.out = null; S.activo = null; const r = $('resultado'); if (r) { r.innerHTML = ''; r.hidden = true; } pintarChat(); }
function pintarTodoDash() { const d = $('d-desc'), ic = itemActual(); if (d) { d.textContent = (ic && ic.descripcion) || ''; d.hidden = !d.textContent; } const n = $('d-nombre'); if (n) { n.value = D.nombre; anchoNombre(n); } pintarWidgets(); marcarFijar(); pintarChat(); const b = raiz.querySelector('[data-accion="d-menu"]'); if (b) b.setAttribute('aria-label', `Cambiar de dashboard (${DS.items.length})`); }
async function abrirDash(id) {
  menuDash(false); if (id === D.id) return;
  const it = DS.items.find(x => x.id === id); if (!it) return;
  sincronizarItem(); await volcar(); cargarD(it); it.usado = Date.now(); limpiarRespuesta();
  try { if (T.db && T.uid) await T.db.collection('data/users/' + T.uid).doc(it.id).update({ usado: it.usado }); else guardarLocalDS(); } catch (e) { /* el orden de uso no es crítico */ }
  pintarTodoDash(); anunciar(`Abrí tu dashboard «${it.nombre}».`);
}
async function nuevoDash(nombre, descripcion) {
  menuDash(false);
  if (DS.items.length >= MAX_DASH) { alerta('Llegaste al límite', `Puedes tener hasta ${MAX_DASH} dashboards; borra alguno para crear otro.`); return null; }
  sincronizarItem(); await volcar();
  const it = { id: nuevoId(), nombre: nombreUnico(nombre), descripcion: (descripcion || '').trim().slice(0, 140), widgets: [], fecha: Date.now(), usado: Date.now() };
  DS.items.unshift(it); cargarD(it); limpiarRespuesta(); pintarTodoDash();
  try { await guardarItem(it); D.estado = T.db && T.uid ? 'guardado' : 'local'; } catch (e) { D.estado = 'error'; }
  actualizarEstado(); anunciar(`Creé el dashboard «${it.nombre}».`);
  q.focus();
  return it;
}
async function borrarDash(id) {
  const it = DS.items.find(x => x.id === id); if (!it) return;
  DS.items = DS.items.filter(x => x.id !== id); DS.borrando = null;
  try { if (T.db && T.uid) await T.db.collection('data/users/' + T.uid).doc(id).delete(); else guardarLocalDS(); } catch (e) { alerta('No se pudo borrar', 'Intenta de nuevo en un momento.'); }
  if (D.id === id) { elegirInicial(); pintarTodoDash(); }
  anunciar(`Se borró el dashboard «${it.nombre}».`); menuDash(true);
}
function modalNuevo(nombre) {
  menuDash(false);
  if (DS.items.length >= MAX_DASH) { alerta('Llegaste al límite', `Puedes tener hasta ${MAX_DASH} dashboards; borra alguno para crear otro.`); return; }
  const previo = document.activeElement, v = document.createElement('div');
  v.className = 'velo'; v.id = 'modal-nuevo';
  v.innerHTML = `<form class="modal" role="dialog" aria-modal="true" aria-labelledby="mn-titulo" autocomplete="off" novalidate>
    <h2 class="modal__titulo" id="mn-titulo">Nuevo dashboard</h2>
    <div class="campo"><label for="mn-nombre">Nombre</label><input id="mn-nombre" maxlength="60" required value="${esc(nombre || '')}" placeholder="Ej. Vacantes de enfermería"><span class="campo__ayuda" id="mn-error" role="alert"></span></div>
    <div class="campo"><label for="mn-desc">¿De qué tratará? <span class="campo__op">Opcional</span></label><input id="mn-desc" maxlength="140" placeholder="Ej. Seguimiento semanal de plazas sin cubrir"></div>
    <div class="modal__acciones"><button type="button" class="btn btn--text" data-mn="cancelar">Cancelar</button><button type="submit" class="btn btn--filled">Crear dashboard</button></div>
  </form>`;
  raiz.appendChild(v);
  const cerrar = () => { v.remove(); document.removeEventListener('keydown', tecla, true); if (previo && previo.focus) previo.focus(); };
  const tecla = e => {
    if (e.key === 'Escape') { e.stopPropagation(); cerrar(); }
    else if (e.key === 'Tab') { const f = [...v.querySelectorAll('input,button')], i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  };
  document.addEventListener('keydown', tecla, true);
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-mn="cancelar"]')) cerrar(); });
  v.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault();
    const n = v.querySelector('#mn-nombre').value.trim();
    if (!n) { v.querySelector('#mn-error').textContent = 'Escribe un nombre para el dashboard.'; v.querySelector('#mn-nombre').focus(); return; }
    const d = v.querySelector('#mn-desc').value;
    document.removeEventListener('keydown', tecla, true); v.remove();
    await nuevoDash(n, d);
  });
  v.querySelector(nombre ? '#mn-desc' : '#mn-nombre').focus();
}
function menuDash(abrir) {
  const m = $('menu-dash'), b = raiz.querySelector('[data-accion="d-menu"]'); if (!m || !b) return;
  if (abrir) {
    const n = DS.items.length;
    m.innerHTML = [...DS.items].sort(porUso).map(it => {
      const k = (it.widgets || []).length;
      return it.id === DS.borrando
        ? `<li role="none" class="menu__confirma"><span role="alert">¿Borrar «${esc(it.nombre)}»?</span><button type="button" role="menuitem" class="btn btn--outlined" data-d-borrar-si="${esc(it.id)}">Sí, borrar</button><button type="button" role="menuitem" class="btn btn--text" data-d-borrar-no="1">Cancelar</button></li>`
        : `<li role="none" class="dash__fila"><button type="button" role="menuitemradio" aria-checked="${it.id === D.id}" class="menu__op" data-d-ir="${esc(it.id)}"><span>${esc(it.nombre)}<small>${it.descripcion ? esc(it.descripcion) + ' · ' : ''}${k} ${k === 1 ? 'respuesta' : 'respuestas'}${it.id === D.id ? ' · abierto' : ''}</small></span></button><button type="button" role="menuitem" class="btn-icono" data-d-borrar="${esc(it.id)}" aria-label="Borrar el dashboard «${esc(it.nombre)}»" title="Borrar">${ICON.cerrar}</button></li>`;
    }).join('') + `<li role="none"><button type="button" role="menuitem" class="menu__op menu__op--pie" data-accion="d-nuevo"${n >= MAX_DASH ? ' disabled' : ''}><span>+ Nuevo dashboard${n >= MAX_DASH ? `<small>Límite de ${MAX_DASH} dashboards</small>` : ''}</span></button></li>`;
  }
  m.hidden = !abrir; b.setAttribute('aria-expanded', String(abrir));
  if (abrir) { const p = m.querySelector('[aria-checked="true"]') || m.querySelector('button'); if (p) p.focus(); }
}
function outDe(w) {
  const r = { ...w.consulta, tipo: 'consulta', texto: w.texto, f: { ...w.consulta.f } };
  try { return { r, out: responder(r) }; } catch (e) { return null; }
}
function widgetHTML(w, i, n) {
  const x = outDe(w), ancho = w.tam === 'ancho', t = esc(w.texto);
  let cifra = '', cuerpo = '<p class="widget__vacio">No hay datos para esta consulta.</p>';
  if (x && !x.out.vacio) { cifra = `<p class="widget__cifra"><b>${esc(x.out.cifra[0])}</b> <span>${esc(x.out.cifra[1])}</span></p>`; cuerpo = w.tabla ? tablaCompleta(x.out) : grafica(x.out, x.r); }
  return `<article class="widget${ancho ? ' widget--ancho' : ''}" data-id="${esc(w.id)}" aria-label="${t}, posición ${i + 1} de ${n}">
    <div class="widget__cab">
      <button type="button" class="btn-icono widget__asa" data-asa="${esc(w.id)}" aria-label="Arrastrar para mover «${t}»" title="Arrastrar para mover">${ICON.asa}</button>
      <h3 class="widget__titulo"><button type="button" class="widget__abrir" data-w-abrir="${esc(w.id)}">${t}</button></h3>
      <button type="button" class="btn btn--text" data-w-tabla="${esc(w.id)}" aria-pressed="${!!w.tabla}">${w.tabla ? 'Ver gráfica' : 'Ver tabla'}</button>
      <button type="button" class="btn-icono" data-w-csv="${esc(w.id)}" aria-label="Descargar «${t}» en CSV" title="Descargar CSV">${ICON.descargar}</button>
      <details class="widget__mas"><summary class="btn-icono" aria-label="Más acciones de «${t}»" title="Más acciones">${ICON.mas}</summary>
        <div class="widget__menu">
          <button type="button" class="widget__op" data-w-mover="-1" data-id="${esc(w.id)}"${i === 0 ? ' disabled' : ''}>${ICON.arriba}Subir</button>
          <button type="button" class="widget__op" data-w-mover="1" data-id="${esc(w.id)}"${i === n - 1 ? ' disabled' : ''}>${ICON.abajo}Bajar</button>
          <button type="button" class="widget__op" data-w-tam="${esc(w.id)}">${ancho ? ICON.angosto + 'A la mitad' : ICON.ancho + 'A todo lo ancho'}</button>
        </div></details>
      <button type="button" class="btn-icono" data-w-quitar="${esc(w.id)}" aria-label="Quitar «${t}» de mi dashboard" title="Quitar">${ICON.cerrar}</button>
    </div>
    ${cifra}${cuerpo}
    <details class="como"><summary>Cómo se calculó</summary><p>${x ? esc(ambitoLinea(x.r.f)) : ''}. ${x && x.r.ia ? 'Interpretado con IA; las cifras las calcula el sistema con el censo.' : 'Interpretado por reglas.'} Fuente: censo de personal y nómina, corte 15 oct 2026.</p></details>
  </article>`;
}
function htmlWidgets() {
  const n = D.widgets.length, t = esc(D.nombre);
  if (!n) return `<h2 class="widgets__titulo" id="w-titulo">${t}</h2><article class="card card--base"><p class="tablero__vacio">Este dashboard aún no tiene respuestas. Pregunta en la conversación y usa «Fijar».</p></article>`;
  return `<h2 class="widgets__titulo" id="w-titulo">${t} <span class="card__count">${n}</span></h2><div class="widgets__grid">${D.widgets.map((w, i) => widgetHTML(w, i, n)).join('')}</div>`;
}
function pintarWidgets() { const el = $('widgets'); if (el) el.innerHTML = htmlWidgets(); actualizarEstado(); }
const destinoFijar = () => { const s = $('fijar-dest'); return s ? s.value : D.id; };
const estaEn = (id, texto) => id === D.id ? enDashboard(texto) : ((DS.items.find(x => x.id === id) || {}).widgets || []).some(w => norm(w.texto) === norm(texto));
function marcarFijar() {
  const b = raiz.querySelector('[data-accion="fijar"]'); if (!b || !S.actual) return;
  const ya = estaEn(destinoFijar(), S.actual.texto); b.disabled = ya;
  b.textContent = ya ? 'Ya está fijada' : $('fijar-dest') ? 'Fijar' : 'Fijar en el dashboard';
}
async function fijarWidget() {
  const r = S.actual, dest = destinoFijar(); if (!r || estaEn(dest, r.texto)) return;
  const ent = S.hilo.find(e => norm(e.texto) === norm(r.texto));
  if (dest === D.id) {
    D.widgets.push(nuevoW(r.texto, consultaGuardable(r))); marcarCambio(); pintarWidgets();
    anunciar(`«${r.texto}» quedó fijada en «${D.nombre}».`);
  } else {
    const it = DS.items.find(x => x.id === dest); if (!it) return;
    it.widgets = [...(it.widgets || []), { texto: r.texto, consulta: consultaGuardable(r), tam: 'mitad', tabla: false }]; it.fecha = Date.now();
    try { await guardarItem(it); alerta('Fijada', `Quedó en «${it.nombre}».`); } catch (e) { alerta('No se pudo fijar', 'Intenta de nuevo en un momento.'); }
  }
  if (ent) { ent.fijada = true; pintarChat(); }
  marcarFijar();
}
const idxW = id => D.widgets.findIndex(x => x.id === id);
function reordenarW(desde, hasta) {
  if (desde === hasta || desde < 0 || hasta < 0 || hasta >= D.widgets.length) return;
  const [w] = D.widgets.splice(desde, 1); D.widgets.splice(hasta, 0, w);
  marcarCambio(); pintarWidgets(); anunciar(`«${w.texto}» quedó en la posición ${hasta + 1} de ${D.widgets.length}.`);
}
function moverW(id, d) { const i = idxW(id); reordenarW(i, i + d); const b = raiz.querySelector(`[data-asa="${CSS.escape(id)}"]`); if (b) b.focus(); }
function tamW(id) { const w = D.widgets[idxW(id)]; if (!w) return; w.tam = w.tam === 'ancho' ? 'mitad' : 'ancho'; marcarCambio(); pintarWidgets(); anunciar(w.tam === 'ancho' ? 'Ahora ocupa todo lo ancho.' : 'Ahora ocupa la mitad.'); const b = raiz.querySelector(`[data-asa="${CSS.escape(id)}"]`); if (b) b.focus(); }
function tablaW(id) { const w = D.widgets[idxW(id)]; if (!w) return; w.tabla = !w.tabla; marcarCambio(); pintarWidgets(); const b = raiz.querySelector(`[data-w-tabla="${CSS.escape(id)}"]`); if (b) b.focus(); }
function quitarW(id) { const i = idxW(id); if (i < 0) return; const [w] = D.widgets.splice(i, 1); marcarCambio(); pintarWidgets(); marcarFijar(); anunciar(`«${w.texto}» se quitó de tu dashboard.`); }
/* Arrastrar y soltar con eventos de puntero (ratón y dedo) */
let arrastre = null;
document.addEventListener('pointerdown', e => {
  const asa = e.target.closest('[data-asa]'); if (!asa || !raiz.contains(asa)) return;
  const card = asa.closest('.widget'); if (!card) return;
  e.preventDefault();
  arrastre = { desde: idxW(asa.dataset.asa), card, destino: null };
  card.classList.add('arrastrando'); asa.setPointerCapture(e.pointerId);
});
document.addEventListener('pointermove', e => {
  if (!arrastre) return;
  const c = (document.elementFromPoint(e.clientX, e.clientY) || document.body).closest('.widget');
  raiz.querySelectorAll('.widget.destino').forEach(x => x.classList.remove('destino'));
  if (c && c !== arrastre.card) { c.classList.add('destino'); arrastre.destino = idxW(c.dataset.id); } else arrastre.destino = null;
});
document.addEventListener('pointerup', () => {
  if (!arrastre) return;
  const a = arrastre; arrastre = null; a.card.classList.remove('arrastrando');
  raiz.querySelectorAll('.widget.destino').forEach(x => x.classList.remove('destino'));
  if (a.destino != null) reordenarW(a.desde, a.destino);
});
document.addEventListener('pointercancel', () => { if (arrastre) { arrastre.card.classList.remove('arrastrando'); arrastre = null; } });

/* Descargas: CSV de una consulta o de todo el dashboard (en producción, .xlsx desde el backend) */
const limpioCsv = h => String(h).replace(/<small>.*?<\/small>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
function seccionCsv(titulo, out) {
  const fila = l => l.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',');
  return [fila([titulo]), fila(out.columnas.map(c => c[0])), ...out.filas.map(x => fila(out.columnas.map(c => limpioCsv(c[1](x)))))].join('\n');
}
async function descargar(nombre, texto, filas) {
  const data = '﻿' + texto;
  if (DL) {
    try { await DL.save({ filename: nombre, data }); alerta('Descarga lista', `Se guardaron ${nf(filas)} filas en ${nombre}.`); }
    catch (e) { if (!e || e.code !== 'declined') alerta('No se pudo descargar', 'Intenta de nuevo en un momento.'); }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/csv;charset=utf-8' })); a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove(); alerta('Descarga lista', `Se descargaron ${nf(filas)} filas.`);
}
const nombreArchivo = t => 'sip-' + norm(t).replace(/\s+/g, '-').slice(0, 40) + '.csv';
function csvW(id) { const w = D.widgets[idxW(id)], x = w && outDe(w); if (x && !x.out.vacio) descargar(nombreArchivo(w.texto), seccionCsv(w.texto, x.out), x.out.filas.length); }
function csvActual() { if (S.out && !S.out.vacio) descargar(nombreArchivo(S.actual.texto), seccionCsv(S.actual.texto, S.out), S.out.filas.length); }
function csvDashboard() {
  const partes = []; let n = 0;
  if (S.actual && S.out && !S.out.vacio) { partes.push(seccionCsv(S.actual.texto, S.out)); n += S.out.filas.length; }
  D.widgets.forEach(w => { const x = outDe(w); if (x && !x.out.vacio) { partes.push(seccionCsv(w.texto, x.out)); n += x.out.filas.length; } });
  if (!partes.length) { alerta('Nada que descargar', 'Haz una pregunta o fija una respuesta primero.'); return; }
  descargar(nombreArchivo(D.nombre), partes.join('\n\n'), n);
}

/* Guardar, abrir y borrar dashboards */
/* ---------- Historial: cada pregunta queda para volver a ella (privado por persona; sin sesión, solo en este navegador) ---------- */
const H = { items: [], todas: false, confirmando: false };
const MAX_HIST = 50;
const hashTxt = t => { let h = 5381; for (const c of norm(t)) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return 'h_' + h.toString(36); };
function hace(f) {
  const m = Math.round((Date.now() - f) / 60000);
  if (m < 1) return 'hace un momento';
  if (m < 60) return `hace ${m} min`;
  const h = Math.round(m / 60); if (h < 24) return `hace ${h} ${h === 1 ? 'hora' : 'horas'}`;
  const d = Math.round(h / 24); if (d === 1) return 'ayer'; if (d < 7) return `hace ${d} días`;
  return new Date(f).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
}
const guardarLocal = () => { try { localStorage.setItem('sip-historial', JSON.stringify(H.items)); } catch (e) { /* sin almacenamiento */ } };
async function registrarConsulta(texto, cifra, consulta) {
  const id = hashTxt(texto), prev = H.items.find(x => x.id === id);
  const it = { id, tipo: 'historial', texto, cifra, fecha: Date.now(), veces: (prev && prev.veces || 0) + 1, consulta: consulta || null };
  H.items = [it, ...H.items.filter(x => x.id !== id)];
  const sobran = H.items.slice(MAX_HIST); H.items = H.items.slice(0, MAX_HIST);
  pintarHistorial();
  if (T.db && T.uid) {
    const col = T.db.collection('data/users/' + T.uid), { id: _omit, ...cuerpo } = it;
    try { await col.doc(id).set(cuerpo); for (const x of sobran) await col.doc(x.id).delete(); } catch (e) { /* el historial es una comodidad: no interrumpe la consulta */ }
  } else guardarLocal();
}
async function quitarConsulta(id) {
  const it = H.items.find(x => x.id === id); H.items = H.items.filter(x => x.id !== id); pintarHistorial();
  if (it) anunciar(`«${it.texto}» se quitó de tus consultas anteriores.`);
  if (T.db && T.uid) { try { await T.db.collection('data/users/' + T.uid).doc(id).delete(); } catch (e) { alerta('No se pudo quitar', 'Intenta de nuevo en un momento.'); } } else guardarLocal();
}
async function borrarHistorial() {
  const ids = H.items.map(x => x.id); H.items = []; H.confirmando = false; H.todas = false; pintarHistorial();
  anunciar('Se borraron tus consultas anteriores.');
  if (T.db && T.uid) { const col = T.db.collection('data/users/' + T.uid); try { for (const id of ids) await col.doc(id).delete(); } catch (e) { alerta('No se pudo borrar todo', 'Intenta de nuevo en un momento.'); } } else guardarLocal();
}
function pintarHistorial() { const m = $('menu-hist'); if (m && !m.hidden) menuHist(true); }
function historialInit() {
  try { const a = JSON.parse(localStorage.getItem('sip-historial') || '[]'); if (Array.isArray(a)) H.items = a.slice(0, MAX_HIST); } catch (e) { H.items = []; }
  pintarHistorial();
}
/* Menú «Consultas anteriores» dentro de la página de respuesta */
function menuHist(abrir) {
  const m = $('menu-hist'), b = raiz.querySelector('[data-accion="hist"]'); if (!m || !b) return;
  if (abrir) {
    const n = H.items.length;
    m.innerHTML = n
      ? H.items.slice(0, 20).map(it => `<li role="none"><button type="button" role="menuitem" class="menu__op" data-hist="${esc(it.id)}"><span>${esc(it.texto)}<small>${esc(hace(it.fecha))} · ${esc(it.cifra)}</small></span></button></li>`).join('')
        + (H.confirmando
          ? `<li role="none" class="menu__confirma"><span role="alert">¿Borrar las ${n} consultas?</span><button type="button" role="menuitem" class="btn btn--outlined" data-accion="hist-borrar-si">Sí, borrar</button><button type="button" role="menuitem" class="btn btn--text" data-accion="hist-cancelar">Cancelar</button></li>`
          : `<li role="none"><button type="button" role="menuitem" class="menu__op menu__op--pie" data-accion="hist-borrar"><span>Borrar historial</span></button></li>`)
      : `<li role="none" class="menu__vacio">Aún no hay consultas anteriores.</li>`;
  }
  m.hidden = !abrir; b.setAttribute('aria-expanded', String(abrir));
  if (abrir) { const p = m.querySelector('button'); if (p) p.focus(); }
}

const convertirTablero = docs => docs.filter(d => d.exists && d.data().tipo === 'tablero').map(d => d.data()).sort((a, b) => (a.orden ?? 1e9) - (b.orden ?? 1e9)).map(x => ({ texto: x.texto, consulta: { texto: x.texto, ia: !!x.ia, metrica: x.metrica, dim: x.dim, orden: x.orden, n: x.n, f: x.f }, tam: x.tam || 'mitad', tabla: false }));
async function dashboardsInit() {
  try { DL = await claude.use('downloads'); } catch (e) { DL = null; }
  try {
    const a = JSON.parse(localStorage.getItem('sip-dashboards') || 'null');
    if (Array.isArray(a)) DS.items = a.filter(x => x && x.id && Array.isArray(x.widgets));
    else { const u = JSON.parse(localStorage.getItem('sip-dashboard') || 'null'); if (u && Array.isArray(u.widgets)) DS.items = [{ id: 'local-1', nombre: u.nombre || 'Mi dashboard', widgets: u.widgets, fecha: u.fecha || Date.now(), usado: Date.now() }]; }
  } catch (e) { DS.items = []; }
  elegirInicial(); D.estado = 'local'; pintarTodoDash();
  let db = null, user = null;
  try { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); } catch (e) { db = null; }
  const uid = user ? await user.id().catch(() => null) : null;
  if (!db || !uid) { T.listo = true; D.cargado = true; D.estado = 'local'; actualizarEstado(); return; }
  T.db = db; T.uid = uid; D.estado = 'cargando'; actualizarEstado();
  const col = db.collection('data/users/' + uid);
  const timer = setTimeout(() => { if (!D.cargado) { D.cargado = true; D.estado = 'error'; actualizarEstado(); alerta('Tus dashboards no responden', 'Pueden estar desactualizados; vuelve a cargar la página.'); } }, 10000);
  col.onSnapshot(async snap => {
    H.items = snap.docs.filter(d => d.exists && d.data().tipo === 'historial').map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.fecha || 0) - (a.fecha || 0)).slice(0, MAX_HIST);
    let docs = snap.docs.filter(d => d.exists && d.data().tipo === 'dashboard').map(d => ({ id: d.id, ...d.data() }));
    if (!D.cargado && !snap.metadata.fromCache) {
      clearTimeout(timer); D.cargado = true;
      const locales = DS.items.filter(x => (x.widgets || []).length);
      const viejos = convertirTablero(snap.docs);
      if (viejos.length && !docs.some(x => x.id === 'mi-tablero')) {
        const it = { id: 'mi-tablero', nombre: 'Mi tablero', widgets: viejos, fecha: Date.now(), usado: 0 };
        try { await guardarItem(it); for (const d of snap.docs.filter(d => d.exists && d.data().tipo === 'tablero')) await col.doc(d.id).delete(); } catch (e) { /* se conserva el tablero anterior */ }
        docs.push(it);
      }
      if (!docs.length && locales.length) { for (const it of locales) { try { await guardarItem(it); } catch (e) { /* se reintenta con el siguiente cambio */ } } docs = locales; }
      DS.items = docs; elegirInicial(); D.estado = 'guardado'; pintarTodoDash();
    } else if (D.cargado) {
      const actual = itemActual();
      docs = docs.map(x => x.id === D.id && actual ? actual : x);
      if (actual && !docs.some(x => x.id === D.id)) docs.push(actual);
      DS.items = docs; const m = $('menu-dash'); if (m && !m.hidden) menuDash(true);
    }
    pintarHistorial();
  }, () => { clearTimeout(timer); D.estado = 'error'; actualizarEstado(); });
}
/* Comandos en la conversación: «abre mi dashboard de enfermería», «crea un dashboard de nómina» */
function comandoDash(texto) {
  let m = texto.match(/^(?:abre|abrir|ve a|ir a|mu[eé]strame|muestra|cambia a)\s+(?:mi\s+|el\s+)?dashboard\s+(?:de\s+la\s+|de\s+los\s+|de\s+las\s+|del\s+|de\s+|sobre\s+)?(.+?)[.?!]*$/i);
  if (m) return { tipo: 'abrir', nombre: m[1] };
  m = texto.match(/^(?:crea|crear|nuevo|nueva|haz|arma)\s+(?:un\s+|mi\s+)?dashboard(?:\s+(?:llamado|de\s+la|de\s+los|del|de|para)\s+(.+?))?[.?!]*$/i);
  if (m) return { tipo: 'nuevo', nombre: (m[1] || '').trim().replace(/^./, c => c.toUpperCase()) };
  return null;
}
async function ejecutarComando(texto, cmd) {
  const ent = { id: 'c' + (++idHilo), texto, estado: 'listo', cifra: 'Dashboard', frase: '', tipo: 'accion' };
  if (cmd.tipo !== 'abrir') { S.hilo.push(ent); S.activo = ent.id; }
  if (cmd.tipo === 'abrir') {
    const k = norm(cmd.nombre), it = [...DS.items].sort(porUso).find(x => norm(x.nombre).includes(k) || k.includes(norm(x.nombre)));
    if (it) { await abrirDash(it.id); ent.frase = `Abrí «${it.nombre}».`; }
    else ent.frase = `No encontré un dashboard con «${cmd.nombre}». Tus dashboards: ${DS.items.map(x => '«' + x.nombre + '»').join(', ')}.`;
    S.hilo.push(ent); S.activo = ent.id;
  } else {
    modalNuevo(cmd.nombre);
    ent.frase = 'Para crearlo, ponle nombre y dime de qué tratará en la ventana que se abrió.';
  }
  pintarChat();
}

/* Página completa: lienzo de dashboard (encabezado + contenido + widgets fijados) */
function pagina(contenido, angosta) {
  return `<div class="pagina"><div class="${angosta ? 'pagina__contenido--angosta' : ''}">${contenido}</div></div>`;
}
function pintarRespuesta() {
  const r = S.actual, out = S.out = responder(r);
  if (out.vacio) { $('resultado').innerHTML = pagina(`<section class="card card--base">${cabeza(ICON.grafica, 'No hay datos para esa búsqueda', null, 'res-titulo')}</section>${otras(SUGERIDAS, 'Prueba con')}`, true); return; }
  const total = out.filas.length, plural = out.serie ? 'quincenas' : out.metrica === 'contrato' ? 'tipos de contratación' : DIMS[out.dimTabla][1];
  const ya = enDashboard(r.texto);
  $('resultado').innerHTML = pagina(`
  <div class="pagina__grid">
    <section class="card card--base pagina__main" aria-labelledby="res-titulo">
      ${cabeza(ICON.grafica, esc(r.texto), `${nf(total)} ${plural}`, 'res-titulo')}
      <div class="fila fila--dato"><span class="fila__body">
        <span class="fila__title">${esc(out.cifra[0])} <span>${esc(out.cifra[1])}</span></span>
        <span class="fila__sub">${out.frase}</span>
        <span class="fila__sub">${esc(ambitoLinea(r.f))}</span>
      </span></div>
      ${comparativo(r, out)}
      ${S.detalle ? tablaCompleta(out) : grafica(out, r)}
      <p class="como"><span><b>Cómo se interpretó:</b> ${esc(r.texto)} → ${esc(METRICAS[r.metrica] ? METRICAS[r.metrica].l : '')}${r.f.perfil != null ? ', ' + esc(PERFILES[r.f.perfil].toLowerCase()) : ''}${r.f.base ? ', base' : ''}, ${esc(ambitoTexto(r.f))}, quincena ${r.f.periodo || ULTIMA}</span><span>${r.ia ? 'Interpretado con IA; las cifras se calculan con el censo, no las escribe la IA.' : 'Interpretado por reglas.'}</span><span>Fuente: censo de personal y nómina, corte 15 oct 2026.</span></p>
      <div class="acciones">
        <button type="button" class="btn btn--text" data-accion="detalle" aria-pressed="${!!S.detalle}">${S.detalle ? 'Ver gráfica' : 'Ver tabla'}</button>
        <button type="button" class="btn btn--text" data-accion="csv">${ICON.descargar}Descargar CSV</button>
        <button type="button" class="btn btn--outlined" data-accion="copiar">Copiar resumen</button>
        ${DS.items.length > 1 ? `<label class="fijar-en"><span class="sr-only">Dashboard donde fijar</span><select id="fijar-dest" class="select">${[...DS.items].sort(porUso).map(it => `<option value="${esc(it.id)}"${it.id === D.id ? ' selected' : ''}>${esc(it.nombre)}</option>`).join('')}</select></label>` : ''}
        <button type="button" class="btn btn--filled" data-accion="fijar"${ya ? ' disabled' : ''}>${ya ? 'Ya está fijada' : DS.items.length > 1 ? 'Fijar' : 'Fijar en el dashboard'}</button>
      </div>
    </section>
    <aside class="pagina__lateral" aria-label="Otras preguntas">${otras(relacionadas(r, out))}</aside>
  </div>`);
}

function pintarPersona(r) {
  const lista = r.matricula ? PERSONAS.filter(p => p.matricula === r.matricula) : r.personas;
  if (!lista.length) { $('resultado').innerHTML = pagina(`<section class="card card--base">${cabeza(ICON.persona, `No encontramos la matrícula ${esc(r.matricula)}`, null, 'res-titulo')}</section>`, true); return; }
  if (lista.length > 1) {
    $('resultado').innerHTML = pagina(`<section class="card card--base" aria-labelledby="res-titulo">${cabeza(ICON.persona, 'Personas con ese nombre', nf(lista.length), 'res-titulo')}<div class="filas">${lista.slice(0, 8).map(p =>
      `<button type="button" class="fila" data-preguntar="${p.matricula}">${ICON.persona}<span class="fila__body"><span class="fila__title">${esc(p.nombre)}</span><span class="fila__sub">${esc(p.puesto)} · ${esc(p.unidad.nombre)}</span></span>${ICON.chevron}</button>`).join('')}</div></section>`, true);
    return;
  }
  const p = S.persona = lista[0];
  $('resultado').innerHTML = pagina(`
  <section class="card card--base" aria-labelledby="res-titulo">
    ${cabeza(ICON.persona, esc(p.nombre), null, 'res-titulo')}
    <div class="fila"><span class="fila__body"><span class="fila__title">${esc(p.puesto)}</span><span class="fila__sub">${esc(p.unidad.nombre)} · ${esc(p.unidad.ooad.nombre)}</span><span class="fila__sub">Matrícula ${p.matricula} · ${esc(p.contrato)} · ${p.antig} años de antigüedad</span></span></div>
    <div id="sueldo" hidden>${`<div class="tabla-wrap"><table class="table"><thead><tr><th scope="col">Por quincena</th><th scope="col" class="num">Importe</th></tr></thead><tbody><tr><td>Bruto</td><td class="num">${pesos(p.bruto)}</td></tr><tr><td>Neto</td><td class="num">${pesos(p.neto)}</td></tr></tbody></table></div>`}</div>
    <div class="acciones"><button type="button" class="btn btn--text" data-accion="sueldo" aria-expanded="false" aria-controls="sueldo">Mostrar sueldo</button></div>
  </section>
  ${otras([`¿Qué perfiles faltan en ${p.unidad.nombre}?`, `¿Cuántas vacantes de ${PERFILES[p.perfil].toLowerCase()} hay en ${p.unidad.ooad.nombre}?`, `¿Qué puestos ganan menos en ${p.unidad.ooad.nombre}?`, `¿Cuánto cuesta la nómina de ${p.unidad.ooad.nombre}?`])}`, true);
}

function pintarNolo(r) {
  $('resultado').innerHTML = pagina(`<section class="card card--base">${cabeza(ICON.pregunta, `No entendí «${esc(r.texto)}»`, null, 'res-titulo')}</section>${otras(SUGERIDAS, 'Prueba con')}`, true);
}

/* ---------- Búsqueda ---------- */
/* ---------- Chat a la derecha: hilo de la conversación; cada respuesta se abre a página completa a la izquierda ---------- */
let idHilo = 0;
const aTexto = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
const FRECUENTES = ['¿Qué OOAD tienen mayor porcentaje de vacancia?', '¿Cuántas vacantes de enfermería hay por OOAD?', '¿Cómo ha cambiado la vacancia en el año?', '¿Cuánto cuesta la nómina?'];
function pintarChat() {
  const el = $('chat-hilo'); if (!el) return;
  $('chat-count').textContent = S.hilo.length ? String(S.hilo.length) : '';
  if (!S.hilo.length) { el.innerHTML = `<div class="chat__vacio"><p>Pregunta lo que necesites sobre la plantilla y la nómina. Escribe una pregunta, un nombre o una matrícula.</p><p class="chat__vacio-t">Preguntas frecuentes</p>${FRECUENTES.map(t => `<button type="button" class="btn btn--outlined chat__sug" data-preguntar="${esc(t)}">${esc(t)}</button>`).join('')}</div>`; return; }
  el.innerHTML = S.hilo.map(e => {
    const activa = e.id === S.activo;
    return `<div class="chat__par"><p class="chat__pregunta">${esc(e.texto)}</p><button type="button" class="chat__resp${activa ? ' chat__resp--activa' : ''}" data-chat="${esc(e.id)}"${activa ? ' aria-current="true"' : ''} aria-label="Ver la respuesta a: ${esc(e.texto)}">${e.estado === 'pensando' ? '<span class="chat__pensando">Interpretando…</span>' : `<b>${esc(e.cifra || '')}</b><span>${esc(e.frase || '')}</span>${e.fijada ? '<small class="chat__fijada">Fijada en mi dashboard</small>' : ''}`}</button></div>`;
  }).join('');
  el.scrollTop = el.scrollHeight;
}
function buscar(texto, opciones = {}) {
  texto = String(texto).trim();
  if (!texto) { q.focus(); abrirSug(); return; }
  q.value = ''; syncBoton(); cerrarSug();
  const cmd = !opciones.entrada && comandoDash(texto); if (cmd) { ejecutarComando(texto, cmd); return; }
  $('resultado').hidden = false;
  let ent = opciones.entrada;
  if (!ent) { ent = { id: 'c' + (++idHilo), texto, estado: 'pensando' }; S.hilo.push(ent); }
  S.activo = ent.id; pintarChat();
  const cerrar = (cifra, frase, tipo, consulta) => { Object.assign(ent, { estado: 'listo', cifra, frase, tipo: tipo || 'consulta', consulta: consulta || null }); pintarChat(); if (D.id) marcarCambio(); };
  const r = opciones.consulta && opciones.consulta.metrica
    ? { ...opciones.consulta, tipo: 'consulta', texto, f: { ...opciones.consulta.f } }
    : interpretar(texto, { ooad: '', unidad: '' });
  S.detalle = false; S.persona = null;
  const turno = S.turno = (S.turno || 0) + 1;
  const enfocar = () => { window.scrollTo(0, 0); };
  const anotar = (cifra, consulta) => { if (!opciones.entrada) registrarConsulta(texto, cifra, consulta); };
  if (r.tipo === 'persona') { pintarPersona(r); anotar('Búsqueda de persona', null); cerrar('Persona', 'Búsqueda de persona', 'persona'); }
  else if (r.tipo !== 'nolo') {
    S.actual = r; pintarRespuesta();
    const ok = S.out && !S.out.vacio;
    anotar(ok ? S.out.cifra.join(' ') : 'Sin datos', consultaGuardable(r));
    cerrar(ok ? S.out.cifra.join(' ') : 'Sin datos', ok ? aTexto(S.out.frase) : '', 'consulta', consultaGuardable(r));
  }
  else if (opciones.entrada && ent.tipo === 'nolo') { pintarNolo(r); cerrar('Sin respuesta', 'No entendí la pregunta', 'nolo'); }
  else {
    $('resultado').innerHTML = pagina(`<section class="card card--base" aria-busy="true">${cabeza(ICON.pregunta, 'Interpretando tu pregunta…', null, 'res-titulo')}<p class="tablero__vacio">La primera vez el visor te pedirá permiso para usar Claude.</p></section>`, true);
    enfocar();
    interpretarIA(texto).then(ia => {
      if (turno !== S.turno) return;
      if (ia && ia.tipo === 'consulta') {
        S.actual = ia; pintarRespuesta();
        const ok = S.out && !S.out.vacio;
        anotar(ok ? S.out.cifra.join(' ') : 'Sin datos', consultaGuardable(ia));
        cerrar(ok ? S.out.cifra.join(' ') : 'Sin datos', ok ? aTexto(S.out.frase) : '', 'consulta', consultaGuardable(ia));
      } else { pintarNolo(r); anotar('Sin respuesta', null); cerrar('Sin respuesta', 'No entendí la pregunta', 'nolo'); }
      enfocar();
    });
    return;
  }
  enfocar();
}
/* ---------- Autocompletado: opción de menú Cartillas ---------- */
let sugs = [], activa = -1;
const BANCO = [...SUGERIDAS, '¿Qué unidades tienen menos vacantes?', '¿Cuántas vacantes hay en el país?', '¿Cómo han cambiado las vacantes en el año?', 'Vacantes de enfermería por OOAD', 'Personal por tipo de contratación', '¿Qué perfiles faltan en el país?', 'Vacantes por tipo de unidad'];
function cerrarSug() { $('sugerencias').hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); activa = -1; }
function abrirSug() {
  const t = norm(q.value);
  if (!t) sugs = (H.items.length ? H.items.slice(0, 5).map(x => ({ t: x.texto, h: esc(x.texto), i: ICON.reloj, c: x.consulta })) : SUGERIDAS.map(x => ({ t: x, h: esc(x), i: ICON.buscar })));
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
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('menu-hist') && !$('menu-hist').hidden) { menuHist(false); const b = raiz.querySelector('[data-accion="hist"]'); if (b) b.focus(); }
  if ($('menu-dash') && !$('menu-dash').hidden) { menuDash(false); const b = raiz.querySelector('[data-accion="d-menu"]'); if (b) b.focus(); }
});
document.addEventListener('input', e => { if (e.target.id === 'd-nombre') { anchoNombre(e.target); D.nombre = e.target.value; marcarCambio(); const t = $('w-titulo'); if (t && t.firstChild) t.firstChild.textContent = D.nombre + ' '; } });
document.addEventListener('change', e => {
  if (e.target.id === 'd-nombre' && !e.target.value.trim()) { e.target.value = D.nombre = 'Mi dashboard'; marcarCambio(); pintarWidgets(); }
  if (e.target.id === 'fijar-dest') marcarFijar();
});
const botonBarra = document.querySelector('.search__btn');
function syncBoton() {
  const lleno = !!q.value;
  botonBarra.type = lleno ? 'button' : 'submit';
  botonBarra.setAttribute('aria-label', lleno ? 'Borrar la búsqueda' : 'Buscar');
  botonBarra.innerHTML = lleno ? ICON.cerrar : ICON.buscar;
}
botonBarra.addEventListener('mousedown', e => { if (botonBarra.type === 'button') e.preventDefault(); });
botonBarra.addEventListener('click', () => {
  if (botonBarra.type !== 'button') return;
  q.value = ''; syncBoton(); q.focus(); abrirSug();
});
q.addEventListener('focus', abrirSug);
q.addEventListener('input', () => { syncBoton(); abrirSug(); });
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); moverSug(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); moverSug(-1); }
  else if (e.key === 'Escape' && !$('sugerencias').hidden) { e.preventDefault(); cerrarSug(); }
  else if (e.key === 'Enter' && activa >= 0 && !$('sugerencias').hidden) { e.preventDefault(); buscar(sugs[activa].t, { consulta: sugs[activa].c }); }
});
q.addEventListener('blur', () => setTimeout(cerrarSug, 150));
$('sugerencias').addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li) { e.preventDefault(); const sg = sugs[+li.dataset.i]; buscar(sg.t, { consulta: sg.c }); } });
$('form-busqueda').addEventListener('submit', e => { e.preventDefault(); buscar(q.value); });

document.addEventListener('click', e => {
  const menuAbierto = $('menu-hist') && !$('menu-hist').hidden;
  if (menuAbierto && !e.target.closest('.chat__menu')) menuHist(false);
  const dm = $('menu-dash'); if (dm && !dm.hidden && !e.target.closest('.dash__menu')) menuDash(false);
  const di = e.target.closest('[data-d-ir]'); if (di && raiz.contains(di)) { abrirDash(di.dataset.dIr); return; }
  const d1 = e.target.closest('[data-d-borrar]'); if (d1 && raiz.contains(d1)) { DS.borrando = d1.dataset.dBorrar; menuDash(true); const x = raiz.querySelector('[data-d-borrar-no]'); if (x) x.focus(); return; }
  const d2 = e.target.closest('[data-d-borrar-si]'); if (d2 && raiz.contains(d2)) { borrarDash(d2.dataset.dBorrarSi); return; }
  if (e.target.closest('[data-d-borrar-no]')) { DS.borrando = null; menuDash(true); return; }
  const ch = e.target.closest('[data-chat]');
  if (ch && raiz.contains(ch)) { const en = S.hilo.find(x => x.id === ch.dataset.chat); if (en && en.tipo !== 'accion') buscar(en.texto, { consulta: en.consulta, entrada: en }); return; }
  const hq = e.target.closest('[data-quitar-h]');
  if (hq && raiz.contains(hq)) { quitarConsulta(hq.dataset.quitarH); return; }
  const hs = e.target.closest('[data-hist]');
  if (hs && raiz.contains(hs)) { const it = H.items.find(x => x.id === hs.dataset.hist); menuHist(false); if (it) buscar(it.texto, { consulta: it.consulta }); return; }
  const wm = e.target.closest('[data-w-mover]');
  if (wm && raiz.contains(wm)) { moverW(wm.dataset.id, +wm.dataset.wMover); return; }
  const wt = e.target.closest('[data-w-tam]');
  if (wt && raiz.contains(wt)) { tamW(wt.dataset.wTam); return; }
  const wb = e.target.closest('[data-w-tabla]');
  if (wb && raiz.contains(wb)) { tablaW(wb.dataset.wTabla); return; }
  const wc = e.target.closest('[data-w-csv]');
  if (wc && raiz.contains(wc)) { csvW(wc.dataset.wCsv); return; }
  const wq = e.target.closest('[data-w-quitar]');
  if (wq && raiz.contains(wq)) { quitarW(wq.dataset.wQuitar); return; }
  const wa = e.target.closest('[data-w-abrir]');
  if (wa && raiz.contains(wa)) { const w = D.widgets[idxW(wa.dataset.wAbrir)]; if (w) buscar(w.texto, { consulta: w.consulta }); return; }
  const b = e.target.closest('[data-preguntar],[data-accion]');
  if (!b || !raiz.contains(b)) return;
  if (b.dataset.preguntar) { buscar(b.dataset.preguntar); return; }
  const a = b.dataset.accion;
  if (a === 'detalle') { S.detalle = !S.detalle; pintarRespuesta(); const d = raiz.querySelector('[data-accion="detalle"]'); if (d) d.focus(); }
  else if (a === 'csv') csvActual();
  else if (a === 'd-csv') csvDashboard();
  else if (a === 'fijar') fijarWidget();
  else if (a === 'd-menu') menuDash($('menu-dash').hidden);
  else if (a === 'd-nuevo') modalNuevo('');
  else if (a === 'hist') menuHist($('menu-hist').hidden);
  else if (a === 'nueva') { S.hilo = []; if (D.id) marcarCambio(); S.activo = null; S.actual = null; S.out = null; $('resultado').innerHTML = ''; $('resultado').hidden = true; pintarChat(); q.focus(); }
  else if (a === 'hist-borrar') { H.confirmando = true; menuHist(true); const x = raiz.querySelector('[data-accion="hist-cancelar"]'); if (x) x.focus(); }
  else if (a === 'hist-cancelar') { H.confirmando = false; menuHist(true); }
  else if (a === 'hist-borrar-si') { borrarHistorial(); menuHist(true); }
  else if (a === 'copiar') {
    const t = `${S.out.cifra[0]} ${S.out.cifra[1]}. ${S.out.frase.replace(/<[^>]+>/g, '')} ${S.actual.texto} · Fuente: censo de personal, corte 15 oct 2026.`;
    const ok = () => alerta('Resumen copiado', 'Ya puedes pegarlo en un correo o documento.');
    try { navigator.clipboard.writeText(t).then(ok, ok); } catch (x) { ok(); }
  }
  else if (a === 'sueldo') { const abierto = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!abierto)); b.textContent = abierto ? 'Mostrar sueldo' : 'Ocultar sueldo'; $('sueldo').hidden = abierto; }
});
alertasCargo();
pintarChat();
historialInit();
dashboardsInit();
})();
