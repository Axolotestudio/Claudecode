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
    const a = Math.round(x.aut * k), v = Math.min(a, Math.round(x.vac * kv)), o = a - v;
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
  if (/\bplazas de base\b/.test(t)) r.metrica = 'ocu';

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
  const perfilTxt = f.perfil != null ? (m === 'muj' ? ` entre ${PERFILES[f.perfil].toLowerCase()}` : ` de ${PERFILES[f.perfil].toLowerCase()}`) : '';
  const nac = sumar(UNIDADES, { ...f, ooad: '', unidad: '' });
  const out = { metrica: m, dim: r.dim, f, columnas: null, filas: [], grafica: null };

  if (m === 'contrato') {
    const filasC = CONTRATOS.map(([c, s], i) => { const n = Math.round(tot.ocu * s * (1 + (i % 2 ? -.04 : .03))); return { etiqueta: c, valor: n, v: { ocu: n } }; });
    const t = filasC.reduce((a, b) => a + b.valor, 0);
    filasC.forEach(x => x.p = x.valor / t * 100);
    out.frase = `En ${amb}, <strong>${pct(filasC[0].p)}</strong> del personal${perfilTxt} es de <strong>base</strong>; le sigue temporal con ${pct(filasC[1].p)}.`;
    out.cifra = [nf(t), 'personas ocupadas'];
    out.ref = `${nf(filasC[1].valor)} personas con contrato temporal; ${nf(filasC[2].valor + filasC[3].valor)} de confianza.`;
    out.columnas = [['Tipo de contratación', x => esc(x.etiqueta)], ['Personas', x => nf(x.valor)], ['% del total', x => pct(x.p)]];
    out.filas = filasC; out.grafica = { filas: filasC, fmt: nf };
    out.titulo = 'Personal por tipo de contratación';
    return out;
  }

  if (r.dim === 'tiempo') {
    const s = serieTiempo(f, m), a = s[0].valor, b = s[ULTIMA - 1].valor, d = a ? (b - a) / a * 100 : 0;
    const pico = s.reduce((x, y) => (y.valor > x.valor ? y : x));
    out.frase = `Cambio en ${METRICAS[m].l}${perfilTxt} ${de(amb)} entre la quincena 1 y la ${ULTIMA} de 2026: <strong>${d >= 0 ? '+' : '−'}${pct(Math.abs(d))}</strong>.`;
    out.cifra = [fmtValor(m, b), `${METRICAS[m].l} en la quincena ${ULTIMA}`];
    out.ref = `Inicio de año: ${fmtValor(m, a)}. Punto más alto: ${fmtValor(m, pico.valor)} en la quincena ${pico.q}.`;
    out.serie = s;
    out.columnas = [['Quincena', x => 'Q' + x.q], ['Autorizadas', x => nf(x.v.aut)], ['Ocupadas', x => nf(x.v.ocu)], ['Vacantes', x => nf(x.v.vac)], ['% vacancia', x => pct(pctVac(x.v))]];
    out.filas = [...s].reverse();
    out.titulo = `${METRICAS[m].s[0].toUpperCase() + METRICAS[m].s.slice(1)} por quincena`;
    return out;
  }

  if (!r.dim) {
    // Total del ámbito + desglose automático por el nivel inferior
    const hijo = f.unidad ? 'perfil' : f.ooad ? 'unidad' : 'ooad';
    const fs = filas(hijo, f, m === 'pct' ? 'vac' : m).sort((a, b) => b.valor - a.valor);
    if (m === 'bruto') {
      out.frase = `La nómina bruta${perfilTxt} ${de(amb)} en la ${quincena(f.periodo)} fue de <strong>${mdp(tot.bruto)}</strong>.`;
      out.cifra = [mdp(tot.bruto), 'bruto'];
      out.ref = `Impuesto: ${mdp(tot.imp)} · Neto: ${mdp(tot.neto)} · ${pesos(tot.bruto / Math.max(1, tot.ocu))} brutos por persona.${f.ooad ? ` Equivale a ${pct(tot.bruto / nac.bruto * 100)} de la nómina nacional.` : ''}`;
    } else if (m === 'muj') {
      out.frase = `En ${amb} trabajan <strong>${nf(tot.muj)} mujeres</strong>${perfilTxt}, ${pct(tot.muj / Math.max(1, tot.ocu) * 100)} del personal ocupado.`;
      out.cifra = [nf(tot.muj), 'mujeres'];
      out.ref = `Personal ocupado${perfilTxt}: ${nf(tot.ocu)}.`;
    } else {
      const val = m === 'pct' ? pctVac(tot) : tot[m];
      const frases = {
        vac: `${amb[0].toUpperCase() + amb.slice(1)} tiene <strong>${nf(tot.vac)} plazas vacantes</strong>${perfilTxt}, ${pct(pctVac(tot))} de sus ${nf(tot.aut)} plazas autorizadas.`,
        ocu: `En ${amb} hay <strong>${nf(tot.ocu)} plazas ocupadas</strong>${perfilTxt} de ${nf(tot.aut)} autorizadas.`,
        aut: `${amb[0].toUpperCase() + amb.slice(1)} tiene <strong>${nf(tot.aut)} plazas autorizadas</strong>${perfilTxt}: ${nf(tot.ocu)} ocupadas y ${nf(tot.vac)} vacantes.`,
        pct: `La vacancia${perfilTxt} en ${amb} es de <strong>${pct(pctVac(tot))}</strong>.`
      };
      out.frase = frases[m];
      out.cifra = [fmtValor(m, val), METRICAS[m].l];
      out.ref = (f.ooad || f.perfil != null) ? `Referencia nacional${perfilTxt}: ${pct(pctVac(nac))} de vacancia.` : `Vacancia nacional: ${pct(pctVac(tot))}.`;
    }
    out.titulo = `Desglose por ${DIMS[hijo][0]}`;
    out.dimTabla = hijo; out.filas = fs; out.columnas = columnasPara(m, hijo, f); out.grafica = { filas: fs.slice(0, 10), fmt: x => fmtValor(m === 'pct' ? 'vac' : m, x) };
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
  const perfilR = r.dim === 'perfil' ? '' : perfilTxt;
  if (!asc && top.valor === 0) {
    out.frase = `Ningun${r.dim === 'unidad' ? 'a' : 'o'} de ${r.dim === 'unidad' ? 'las' : 'los'} ${D[1]}${dentro} tiene ${nombreM}${perfilR} en la quincena ${f.periodo}.`;
  } else if (m === 'sueldo') {
    out.frase = `El puesto${perfilTxt} con ${asc ? 'menor' : 'mayor'} sueldo${dentro} es <strong>${esc(top.nombre)}</strong>: ${pesos(top.valor)} brutos por quincena en promedio.`;
  } else if (empatados.length > 1) {
    out.frase = `<strong>${nf(empatados.length)} ${D[1]}</strong>${dentro} empatan con ${cual} ${nombreM}${perfilR}: ${fmtValor(m, top.valor)} cada ${r.dim === 'unidad' ? 'una' : 'uno'}. Entre ${r.dim === 'unidad' ? 'ellas, la' : 'ellos, el'} de mayor plantilla es <strong>${esc([...empatados].sort((a, b) => b.v.aut - a.v.aut)[0].nombre)}</strong>.`;
  } else {
    out.frase = `${r.dim === 'unidad' ? 'La unidad' : 'El ' + D[0]} con ${cual} ${nombreM}${perfilR}${dentro} es <strong>${esc(top.nombre)}</strong>, con ${fmtValor(m, top.valor)}${m === 'vac' ? ` (${pct(pctVac(top.v))} de vacancia)` : ''}.`;
  }
  out.cifra = [fmtValor(m, top.valor), m === 'sueldo' ? 'promedio quincenal' : METRICAS[m].l];
  const prom = fs.reduce((s, x) => s + x.valor, 0) / fs.length;
  const med = [...fs].sort((a, b) => a.valor - b.valor)[Math.floor(fs.length / 2)].valor;
  out.ref = `Se compararon ${nf(fs.length)} ${D[1]}${dentro}. Promedio: ${fmtValor(m, prom)}; mediana: ${fmtValor(m, med)}.` + (m === 'vac' && r.dim !== 'perfil' ? ' En números absolutos las unidades grandes siempre encabezan; revisa también el % de vacancia.' : '');
  out.titulo = `${D[1][0].toUpperCase() + D[1].slice(1)} ordenad${r.dim === 'unidad' ? 'a' : 'o'}s por ${nombreM}, de ${asc ? 'menos a más' : 'más a menos'}`;
  out.dimTabla = r.dim; out.filas = fs; out.empatados = empatados.length;
  out.columnas = columnasPara(m, r.dim, f);
  out.grafica = { filas: fs.slice(0, r.n || 10), fmt: x => fmtValor(m, x) };
  out.n = r.n;
  return out;
}

function columnasPara(m, dim, f) {
  const nombre = [DIMS[dim][0][0].toUpperCase() + DIMS[dim][0].slice(1), x => {
    const sub = x.sub ? `<small>${esc(x.sub)}</small>` : '';
    if (x.ir) return `<button type="button" class="fila-link" data-ir='${JSON.stringify(x.ir)}'>${esc(x.etiqueta)}</button>${sub}`;
    if (x.perfil != null && dim === 'perfil') return `<button type="button" class="fila-link" data-perfil="${x.perfil}">${esc(x.etiqueta)}</button>${sub}`;
    return esc(x.etiqueta) + sub;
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
  const vista = new Set([norm(r.texto)]);
  return lista.filter(q => { const k = norm(q); if (vista.has(k)) return false; vista.add(k); return true; }).slice(0, 6);
}

/* ================= 7. Pintar ================= */
const $ = id => document.getElementById(id);
const raiz = $('sip'), q = $('q');
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const ICON = {
  buscar: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
  reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  lugar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  persona: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>',
  abajo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  descargar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  enlace: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 10"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  cerrar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  flecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

const S = { base: { ooad: '', unidad: '' }, actual: null, out: null, verTodo: false, recientes: [] };
try { S.recientes = JSON.parse(localStorage.getItem('sip-recientes') || '[]'); } catch (e) { S.recientes = []; }
try { const b = JSON.parse(localStorage.getItem('sip-ambito') || 'null'); if (b && (b.ooad === '' || ooadPorCve(b.ooad))) S.base = b; } catch (e) { /* sin almacenamiento */ }

function alerta(tipo, titulo, texto) {
  const el = document.createElement('div');
  el.className = `alert alert--${tipo}`; el.setAttribute('role', 'status');
  el.innerHTML = `<span class="alert__icon">${tipo === 'success' ? ICON.ok : ICON.info}</span><div class="alert__text"><strong>${esc(titulo)}</strong><span>${esc(texto)}</span></div><button type="button" class="alert__close" aria-label="Cerrar aviso">${ICON.cerrar}</button>`;
  el.querySelector('button').onclick = () => el.remove();
  $('alertas').appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

function grafBarras(g) {
  const w = 720, fila = 30, L = 260, R = 120, h = g.filas.length * fila + 8;
  const max = Math.max(...g.filas.map(x => x.valor), 1);
  const c1 = css('--color-primary-500'), cf = css('--color-neutral-100');
  const barras = g.filas.map((x, i) => {
    const y = 4 + i * fila, bw = Math.max(2, (w - L - R) * x.valor / max);
    const et = x.etiqueta.length > 36 ? x.etiqueta.slice(0, 35) + '…' : x.etiqueta;
    return `<text x="${L - 10}" y="${y + 19}" text-anchor="end">${esc(et)}</text><rect x="${L}" y="${y + 6}" width="${w - L - R}" height="16" rx="3" fill="${cf}"/><rect x="${L}" y="${y + 6}" width="${bw}" height="16" rx="3" fill="${c1}"/><text x="${L + bw + 8}" y="${y + 19}">${esc(g.fmt(x.valor))}</text>`;
  }).join('');
  return `<div class="grafica grafica--barras"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfica de barras de los primeros ${g.filas.length} resultados">${barras}</svg></div>`;
}
function grafLinea(s, m) {
  const w = 720, h = 220, L = 70, R = 16, T = 12, B = 28;
  const vs = s.map(x => x.valor), lo = Math.min(...vs) * .97, hi = Math.max(...vs) * 1.03;
  const X = i => L + i * (w - L - R) / (s.length - 1), Y = v => T + (hi - v) * (h - T - B) / (hi - lo || 1);
  const c1 = css('--color-primary-500'), cg = css('--color-neutral-100');
  let g = '';
  for (let k = 0; k <= 3; k++) { const v = lo + (hi - lo) * k / 3; g += `<line x1="${L}" x2="${w - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${cg}"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${esc(m === 'bruto' ? nf(v / 1e6) + ' M' : m === 'pct' ? nf(v, 1) + '%' : nf(v))}</text>`; }
  s.forEach((x, i) => { if (i % 3 === 0 || i === s.length - 1) g += `<text x="${X(i)}" y="${h - 8}" text-anchor="middle">Q${x.q}</text>`; });
  const pts = s.map((x, i) => `${X(i)},${Y(x.valor)}`).join(' ');
  return `<div class="grafica"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfica de línea por quincena">${g}<polyline points="${pts}" fill="none" stroke="${c1}" stroke-width="2.5"/><circle cx="${X(s.length - 1)}" cy="${Y(s[s.length - 1].valor)}" r="4.5" fill="${c1}"/></svg></div>`;
}
function tabla(out) {
  const lim = S.verTodo ? out.filas.length : Math.min(out.filas.length, out.n || 10);
  const sortCol = COL_ORDEN[out.metrica];
  const th = out.columnas.map(([t]) => `<th scope="col"${t === sortCol && out.dimTabla ? ' aria-sort="' + (S.actual.orden === 'asc' ? 'ascending' : 'descending') + '"' : ''}>${esc(t)}</th>`).join('');
  const nombreTop = out.empatados > 1 ? null : out.filas[0] && out.filas[0].etiqueta;
  const tb = out.filas.slice(0, lim).map(x => `<tr${x.etiqueta === nombreTop && out.dimTabla && S.actual.orden ? ' class="destacada"' : ''}>${out.columnas.map(([, fn], i) => i === 0 ? `<th scope="row">${fn(x)}</th>` : `<td>${fn(x)}</td>`).join('')}</tr>`).join('');
  const resto = out.filas.length - lim;
  return `<div class="tabla-wrap"><table class="table${out.columnas.length === 5 ? ' table--5' : ''}"><caption class="sr-only">${esc(out.titulo)}</caption><thead><tr>${th}</tr></thead><tbody>${tb}</tbody></table></div>
  <div class="tabla-pie"><span>${S.verTodo || !resto ? `${nf(out.filas.length)} filas` : `Mostrando ${nf(lim)} de ${nf(out.filas.length)}`}</span>
  <span class="respuesta__acciones">${resto > 0 ? `<button type="button" class="btn btn--text" data-accion="ver-todo">Ver las ${nf(out.filas.length)}</button>` : S.verTodo && out.filas.length > 10 ? `<button type="button" class="btn btn--text" data-accion="ver-menos">Ver solo las primeras 10</button>` : ''}
  <button type="button" class="btn btn--text" data-accion="csv">${ICON.descargar}Descargar CSV</button></span></div>`;
}

function opcionesOoad(val) { return '<option value="">Todo el país</option>' + OOADS.map(o => `<option value="${o.cve}"${o.cve === val ? ' selected' : ''}>${o.cve} ${esc(o.nombre)}</option>`).join(''); }
function opcionesUnidad(ooad, val) {
  const l = ooad ? ooadPorCve(ooad).unidades : [];
  return `<option value="">${ooad ? 'Todas las unidades' : 'Elige un OOAD'}</option>` + l.map(u => `<option value="${u.id}"${u.id === val ? ' selected' : ''}>${esc(u.nombre)}</option>`).join('');
}
function filtro(id, etiqueta, opciones, deshabilitado) {
  return `<div class="entendi__filtro"><label for="${id}">${etiqueta}</label><select class="select" id="${id}"${deshabilitado ? ' disabled' : ''}>${opciones}</select></div>`;
}

function describir(r) {
  if (r.metrica === 'contrato') return 'personal por tipo de contratación';
  const m = METRICAS[r.metrica].l;
  if (r.dim === 'tiempo') return `${m}, quincena por quincena`;
  if (!r.dim) return `total de ${m}`;
  return `${DIMS[r.dim][1]} ordenad${r.dim === 'unidad' ? 'a' : 'o'}s por ${METRICAS[r.metrica].s}, de ${r.orden === 'asc' ? 'menos a más' : 'más a menos'}`;
}
function pintarEntendi(r) {
  const f = r.f;
  $('entendi').innerHTML = `<span><strong>Entendí:</strong> ${esc(describir(r))}.</span>
  <div class="entendi__filtros">
    ${filtro('f-ooad', 'Ámbito', opcionesOoad(f.ooad))}
    ${filtro('f-unidad', 'Unidad', opcionesUnidad(f.ooad, f.unidad), !f.ooad)}
    ${filtro('f-perfil', 'Perfil', '<option value="">Todos los perfiles</option>' + PERFILES.map((p, i) => `<option value="${i}"${f.perfil === i ? ' selected' : ''}>${p}</option>`).join(''))}
    ${filtro('f-periodo', 'Periodo', Array.from({ length: ULTIMA }, (_, i) => ULTIMA - i).map(n => `<option value="${n}"${f.periodo === n ? ' selected' : ''}>Quincena ${n} de 2026</option>`).join(''), r.dim === 'tiempo')}
  </div>`;
}

function pintarRespuesta() {
  const r = S.actual, out = S.out = responder(r);
  pintarEntendi(r);
  const rel = relacionadas(r, out);
  const cuerpo = out.vacio ? `<section class="card"><h2 class="seccion-titulo" id="res-titulo">Sin resultados</h2><p class="respuesta__ref">No hay datos para esa combinación. Quita el filtro de perfil o cambia el ámbito.</p></section>` : `
  <div class="layout">
    <div class="columna">
      <section class="card" aria-labelledby="res-titulo">
        <h2 class="sr-only" id="res-titulo">Respuesta</h2>
        <p class="respuesta__frase">${out.frase}</p>
        <div class="respuesta__cifra"><b>${out.cifra[0]}</b><span>${esc(out.cifra[1])}</span></div>
        <p class="respuesta__ref">${esc(out.ref)}</p>
        <div class="respuesta__acciones"><button type="button" class="btn btn--outlined" data-accion="copiar">${ICON.enlace}Copiar respuesta</button></div>
      </section>
      <section class="card" aria-labelledby="det-titulo">
        <h2 class="seccion-titulo" id="det-titulo">${esc(out.titulo)}</h2>
        ${out.serie ? grafLinea(out.serie, out.metrica) : out.grafica && out.grafica.filas.some(x => x.valor > 0) ? grafBarras(out.grafica) : ''}
        ${tabla(out)}
        <details class="como"><summary>¿Cómo se calculó?</summary><p>Fuente: censo de personal y nómina ordinaria, ${esc(quincena(r.f.periodo))}. Ámbito: ${esc(ambitoTexto(r.f))}${r.f.perfil != null ? ', perfil ' + esc(PERFILES[r.f.perfil].toLowerCase()) : ''}. Vacancia = vacantes ÷ plazas autorizadas. Los importes de nómina son brutos pagados en la quincena, no sueldo mensual.</p></details>
      </section>
    </div>
    <aside class="card relacionadas" aria-labelledby="rel-titulo">
      <h2 class="seccion-titulo" id="rel-titulo">Preguntas relacionadas</h2>
      ${rel.map((t, i) => `<div class="rel"><button type="button" class="rel__btn" aria-expanded="false" aria-controls="rel-${i}" data-rel="${esc(t)}">${esc(t)}${ICON.abajo}</button><div class="rel__panel" id="rel-${i}" hidden></div></div>`).join('')}
    </aside>
  </div>`;
  $('res-cuerpo').innerHTML = cuerpo;
}

function pintarPersona(r) {
  $('entendi').innerHTML = `<span><strong>Entendí:</strong> buscar ${r.matricula ? 'la matrícula ' + esc(r.matricula) : 'personas con ese nombre'}.</span>`;
  const lista = r.matricula ? PERSONAS.filter(p => p.matricula === r.matricula) : r.personas;
  if (!lista.length) { $('res-cuerpo').innerHTML = `<section class="card"><h2 class="seccion-titulo" id="res-titulo">No encontramos la matrícula ${esc(r.matricula)}</h2><p class="respuesta__ref">Revisa los dígitos o busca por nombre y apellidos.</p><div class="sugeridas sugeridas--izq">${sugerida(PERSONAS[0].nombre, 'persona')}${sugerida(PERSONAS[1].matricula, 'persona')}</div></section>`; return; }
  if (lista.length > 1) {
    $('res-cuerpo').innerHTML = `<section class="card"><h2 class="seccion-titulo" id="res-titulo">${nf(lista.length)} personas coinciden</h2><div class="tabla-wrap"><table class="table"><thead><tr><th scope="col">Nombre</th><th scope="col">Matrícula</th><th scope="col">Puesto</th><th scope="col">Unidad</th></tr></thead><tbody>${lista.map(p => `<tr><td><button type="button" class="fila-link" data-matricula="${p.matricula}">${esc(p.nombre)}</button></td><td>${p.matricula}</td><td>${esc(p.puesto)}</td><td>${esc(p.unidad.nombre)}</td></tr>`).join('')}</tbody></table></div></section>`;
    return;
  }
  const p = lista[0], ini = p.nombre.split(' ').slice(0, 2).map(x => x[0]).join('');
  const relP = [`¿Qué perfiles faltan en ${p.unidad.nombre}?`, `¿Cuántas vacantes de ${PERFILES[p.perfil].toLowerCase()} hay en ${p.unidad.ooad.nombre}?`, `¿Qué puestos ganan menos en ${p.unidad.ooad.nombre}?`];
  $('res-cuerpo').innerHTML = `<div class="layout"><section class="card" aria-labelledby="res-titulo">
    <div class="persona"><span class="persona__avatar" aria-hidden="true">${esc(ini)}</span><div>
      <h2 class="persona__nombre" id="res-titulo">${esc(p.nombre)}</h2>
      <dl class="datos">
        <div><dt>Matrícula</dt><dd>${p.matricula}</dd></div><div><dt>Puesto</dt><dd>${esc(p.puesto)}</dd></div>
        <div><dt>Perfil</dt><dd>${PERFILES[p.perfil]}</dd></div><div><dt>Contratación</dt><dd>${esc(p.contrato)}</dd></div>
        <div><dt>Unidad</dt><dd><button type="button" class="fila-link" data-ir='${JSON.stringify({ ooad: p.unidad.ooad.cve, unidad: p.unidad.id })}'>${esc(p.unidad.nombre)}</button></dd></div>
        <div><dt>OOAD</dt><dd>${esc(p.unidad.ooad.nombre)}</dd></div><div><dt>Turno</dt><dd>${esc(p.turno)}</dd></div><div><dt>Antigüedad</dt><dd>${p.antig} años</dd></div>
      </dl></div></div>
    <div id="sueldo-persona"><button type="button" class="btn btn--outlined" data-accion="sueldo" aria-expanded="false" aria-controls="sueldo-detalle">Mostrar sueldo</button><div id="sueldo-detalle" hidden></div></div>
  </section>
  <aside class="card relacionadas" aria-labelledby="rel-titulo"><h2 class="seccion-titulo" id="rel-titulo">Preguntas relacionadas</h2>
    ${relP.map((t, i) => `<div class="rel"><button type="button" class="rel__btn" aria-expanded="false" aria-controls="rel-${i}" data-rel="${esc(t)}">${esc(t)}${ICON.abajo}</button><div class="rel__panel" id="rel-${i}" hidden></div></div>`).join('')}
  </aside></div>`;
  S.persona = p;
}

function pintarNolo(r) {
  $('entendi').innerHTML = '';
  const sug = ['¿Cuántas vacantes hay en ' + (S.base.ooad ? ooadPorCve(S.base.ooad).nombre : 'el país') + '?', '¿Qué unidades tienen menos vacantes?', '¿Cuánto cuesta la nómina?'];
  $('res-cuerpo').innerHTML = `<section class="card" aria-labelledby="res-titulo"><h2 class="seccion-titulo" id="res-titulo">No entendí «${esc(r.texto)}»</h2>
    <p class="respuesta__ref">Puedo responder sobre plazas, vacantes, personal, nómina, sueldos por puesto, contratación y personas por nombre o matrícula. Prueba así:</p>
    <div class="sugeridas sugeridas--izq">${sug.map(s => sugerida(s)).join('')}</div></section>`;
}

function sugerida(t, tipo) { return `<button type="button" class="btn btn--sugerida" data-preguntar="${esc(t)}">${tipo === 'persona' ? ICON.persona : ICON.buscar}${esc(t)}</button>`; }

/* ---------- Inicio ---------- */
const FRECUENTES = ['¿Qué unidades tienen menos vacantes?', '¿Qué puestos ganan menos?', 'Vacantes de enfermería por OOAD, las 10 más altas', '¿Cuántas mujeres médicas especialistas hay por OOAD?', 'Personal por tipo de contratación', 'Plazas de base en Jalisco por perfil'];
function pintarInicio() {
  $('base-ooad').innerHTML = opcionesOoad(S.base.ooad);
  $('base-unidad').innerHTML = opcionesUnidad(S.base.ooad, S.base.unidad); $('base-unidad').disabled = !S.base.ooad;
  const f = { ...S.base, perfil: null, periodo: ULTIMA }, v = sumar(unidadesDe(f), f), nac = sumar(UNIDADES, f);
  const amb = ambitoTexto(f);
  const cif = [
    [nf(v.ocu), 'Plazas ocupadas', `¿Cuánto personal hay en ${amb.replace('el OOAD ', '')}?`],
    [nf(v.vac), 'Plazas vacantes', `¿Cuántas vacantes hay en ${amb.replace('el OOAD ', '')}?`],
    [pct(pctVac(v)), f.ooad ? `Vacancia (país ${pct(pctVac(nac))})` : 'Vacancia', `¿Cómo han cambiado las vacantes en ${amb.replace('el OOAD ', '')} en el año?`],
    [mdp(v.bruto).replace(' millones', ' M'), 'Nómina bruta de la quincena 19', `¿Cuánto cuesta la nómina de ${amb.replace('el OOAD ', '').replace('todo el país', 'todo el país')}?`]
  ];
  $('cifras-inicio').innerHTML = cif.map(([a, b, p]) => `<button type="button" class="cifra" data-preguntar="${esc(p)}"><b>${a}</b><span>${esc(b)}</span></button>`).join('');
  const frec = f.ooad ? [`¿Qué unidades de ${ooadPorCve(f.ooad).nombre} tienen menos vacantes?`, `¿Qué perfiles faltan en ${f.unidad ? U_POR_ID[f.unidad].nombre : ooadPorCve(f.ooad).nombre}?`, ...FRECUENTES.slice(1, 5)] : FRECUENTES;
  $('frecuentes').innerHTML = frec.map(t => sugerida(t)).join('');
  $('grupo-recientes').hidden = !S.recientes.length;
  $('recientes').innerHTML = S.recientes.map(t => `<button type="button" class="btn btn--sugerida" data-preguntar="${esc(t)}">${ICON.reloj}${esc(t)}</button>`).join('');
}

/* ---------- Flujo de búsqueda ---------- */
let temporizador = null;
function buscar(texto, opciones = {}) {
  texto = String(texto).trim();
  const ayuda = $('q-ayuda');
  if (!texto) { ayuda.textContent = 'Escribe una pregunta, un nombre o una matrícula.'; ayuda.classList.add('es-error'); q.focus(); return; }
  ayuda.textContent = 'Pregunta con tus palabras o escribe un nombre o una matrícula.'; ayuda.classList.remove('es-error');
  q.value = texto; cerrarSug(); $('limpiar').hidden = false;
  S.recientes = [texto, ...S.recientes.filter(x => x !== texto)].slice(0, 5);
  try { localStorage.setItem('sip-recientes', JSON.stringify(S.recientes)); } catch (e) { /* sin almacenamiento */ }
  raiz.classList.add('con-resultado'); $('resultado').hidden = false;
  $('sip-titulo').innerHTML = '<a href="#" data-accion="inicio">Plantilla y nómina</a>';
  $('entendi').innerHTML = '';
  $('res-cuerpo').innerHTML = '<section class="card" aria-busy="true"><div class="esqueleto" aria-label="Buscando la respuesta"><i></i><i></i><i></i><i></i></div></section>';
  clearTimeout(temporizador);
  temporizador = setTimeout(() => {
    const r = interpretar(texto, S.base);
    S.verTodo = false; S.persona = null;
    if (r.tipo === 'persona') pintarPersona(r);
    else if (r.tipo === 'nolo') pintarNolo(r);
    else { S.actual = r; pintarRespuesta(); }
    if (!opciones.sinScroll) window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const h = document.getElementById('res-titulo'); if (h && opciones.foco) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }, opciones.inmediato ? 0 : 450);
}
function volverInicio() {
  raiz.classList.remove('con-resultado'); $('resultado').hidden = true; q.value = ''; $('limpiar').hidden = true;
  $('sip-titulo').textContent = 'Plantilla y nómina'; pintarInicio(); q.focus();
}

/* ---------- Autocompletado (combobox) ---------- */
let sugs = [], activa = -1;
const BANCO = [
  ...FRECUENTES, '¿Cuántas vacantes hay en el país?', '¿Qué OOAD tienen mayor porcentaje de vacancia?', '¿Cómo han cambiado las vacantes en el año?', '¿Cuánto cuesta la nómina?',
  '¿Qué perfiles faltan en el país?', '¿Qué unidades tienen más vacantes de médicos especialistas?', 'Vacantes por tipo de unidad', '¿Qué puestos ganan más?'
];
function cerrarSug() { $('sugerencias').hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); activa = -1; }
function abrirSug() {
  const t = norm(q.value);
  if (t.length < 2) { cerrarSug(); return; }
  const marca = s => { const i = norm(s).indexOf(t); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + t.length)) + '</mark>' + esc(s.slice(i + t.length)); };
  const pregs = BANCO.filter(s => norm(s).includes(t)).slice(0, 4).map(s => ({ t: s, h: marca(s), i: ICON.buscar }));
  const lugares = OOADS.filter(o => norm(o.nombre).includes(t)).slice(0, 2).map(o => ({ t: `¿Cuántas vacantes hay en ${o.nombre}?`, h: `${marca(o.nombre)}`, i: ICON.lugar, d: 'OOAD' }));
  const unis = UNIDADES.filter(u => norm(u.nombre).includes(t)).slice(0, 2).map(u => ({ t: `¿Qué perfiles faltan en ${u.nombre}?`, h: marca(u.nombre), i: ICON.lugar, d: 'Unidad' }));
  const pers = t.length >= 3 ? PERSONAS.filter(p => norm(p.nombre).includes(t) || p.matricula.startsWith(t)).slice(0, 2).map(p => ({ t: p.matricula, h: marca(p.nombre), i: ICON.persona, d: p.matricula })) : [];
  sugs = [...pregs, ...lugares, ...unis, ...pers].slice(0, 7);
  if (!sugs.length) { cerrarSug(); return; }
  $('sugerencias').innerHTML = sugs.map((s, i) => `<li role="option" id="sug-${i}" aria-selected="false" data-i="${i}">${s.i}<span>${s.h}</span>${s.d ? `<small>${esc(s.d)}</small>` : ''}</li>`).join('');
  $('sugerencias').hidden = false; q.setAttribute('aria-expanded', 'true'); activa = -1;
}
function moverSug(d) {
  if ($('sugerencias').hidden) { abrirSug(); return; }
  activa = (activa + d + sugs.length) % sugs.length;
  [...$('sugerencias').children].forEach((li, i) => li.setAttribute('aria-selected', String(i === activa)));
  q.setAttribute('aria-activedescendant', 'sug-' + activa);
}
q.addEventListener('input', () => { $('limpiar').hidden = !q.value; abrirSug(); });
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); moverSug(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); moverSug(-1); }
  else if (e.key === 'Escape') { cerrarSug(); }
  else if (e.key === 'Enter' && activa >= 0 && !$('sugerencias').hidden) { e.preventDefault(); buscar(sugs[activa].t, { foco: true }); }
});
q.addEventListener('blur', () => setTimeout(cerrarSug, 150));
$('sugerencias').addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li) { e.preventDefault(); buscar(sugs[+li.dataset.i].t, { foco: true }); } });
$('form-busqueda').addEventListener('submit', e => { e.preventDefault(); buscar(q.value, { foco: true }); });
$('limpiar').addEventListener('click', () => { q.value = ''; $('limpiar').hidden = true; cerrarSug(); q.focus(); });

/* ---------- Eventos de la página ---------- */
function csv() {
  const out = S.out; if (!out) return;
  const limpio = h => String(h).replace(/<small>.*?<\/small>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&quot;/g, '"').trim();
  const lineas = [out.columnas.map(c => c[0]), ...out.filas.map(x => out.columnas.map(c => limpio(c[1](x))))].map(l => l.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + lineas.join('\n')], { type: 'text/csv;charset=utf-8' }));
  a.download = 'sip-' + norm(S.actual.texto).replace(/\s+/g, '-').slice(0, 40) + '.csv';
  document.body.appendChild(a); a.click(); a.remove();
  alerta('success', 'Descarga lista', `Se descargaron ${nf(out.filas.length)} filas en CSV.`);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-preguntar],[data-accion],[data-rel],[data-ir],[data-perfil],[data-matricula],[data-abrir]');
  if (!b || !raiz.contains(b)) return;
  const d = b.dataset;
  if (d.preguntar) { buscar(d.preguntar, { foco: true }); return; }
  if (d.abrir) { buscar(d.abrir, { foco: true }); return; }
  if (d.matricula) { buscar(d.matricula, { foco: true, inmediato: true }); return; }
  if (d.ir) {
    const ir = JSON.parse(d.ir);
    const lugar = ir.unidad ? U_POR_ID[ir.unidad].nombre : ooadPorCve(ir.ooad).nombre;
    buscar(ir.unidad ? `¿Qué perfiles faltan en ${lugar}?` : `¿Qué unidades de ${lugar} tienen más vacantes?`, { foco: true });
    return;
  }
  if (d.perfil) {
    const f = S.actual.f, lugar = f.unidad ? U_POR_ID[f.unidad].nombre : f.ooad ? ooadPorCve(f.ooad).nombre : null;
    buscar(lugar ? `¿Cuánto personal de ${PERFILES[+d.perfil].toLowerCase()} hay por puesto en ${lugar}?` : `¿Qué unidades tienen más vacantes de ${PERFILES[+d.perfil].toLowerCase()}?`, { foco: true });
    return;
  }
  if (d.rel) {
    const abierto = b.getAttribute('aria-expanded') === 'true', panel = $(b.getAttribute('aria-controls'));
    b.setAttribute('aria-expanded', String(!abierto)); panel.hidden = abierto;
    if (!abierto && !panel.innerHTML) {
      const r = interpretar(d.rel, S.base);
      if (r.tipo !== 'consulta') { panel.innerHTML = `<button type="button" class="btn btn--text" data-abrir="${esc(d.rel)}">Abrir como búsqueda${ICON.flecha}</button>`; return; }
      const o = responder(r);
      const top = (o.filas || []).slice(0, 3);
      panel.innerHTML = `<p>${o.frase}</p>${top.length && o.dimTabla ? `<ol>${top.map(x => `<li>${esc(x.etiqueta)}: ${esc(o.grafica ? o.grafica.fmt(x.valor) : nf(x.valor))}</li>`).join('')}</ol>` : ''}<button type="button" class="btn btn--text" data-abrir="${esc(d.rel)}">Abrir como búsqueda${ICON.flecha}</button>`;
    }
    return;
  }
  const a = d.accion;
  if (a === 'inicio') { e.preventDefault(); volverInicio(); }
  else if (a === 'ver-todo') { S.verTodo = true; pintarRespuesta(); }
  else if (a === 'ver-menos') { S.verTodo = false; pintarRespuesta(); }
  else if (a === 'csv') csv();
  else if (a === 'copiar') {
    const t = `${S.actual.texto}\n${$('res-cuerpo').querySelector('.respuesta__frase').textContent}\n${S.out.ref}`;
    const ok = () => alerta('success', 'Respuesta copiada', 'Puedes pegarla en un correo o documento.');
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, ok); else ok();
  } else if (a === 'sueldo') {
    const p = S.persona, det = $('sueldo-detalle'), abierto = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!abierto)); b.textContent = abierto ? 'Mostrar sueldo' : 'Ocultar sueldo'; det.hidden = abierto;
    if (!abierto) det.innerHTML = `<dl class="datos"><div><dt>Bruto por quincena</dt><dd>${pesos(p.bruto)}</dd></div><div><dt>Impuesto</dt><dd>${pesos(p.bruto * .22)}</dd></div><div><dt>Neto por quincena</dt><dd>${pesos(p.neto)}</dd></div><div><dt>Promedio del puesto</dt><dd>${pesos(SUELDO[p.perfil])}</dd></div></dl>`;
  }
});
document.addEventListener('change', e => {
  const id = e.target.id;
  if (id === 'base-ooad' || id === 'base-unidad') {
    if (id === 'base-ooad') { S.base = { ooad: e.target.value, unidad: '' }; } else S.base.unidad = e.target.value;
    try { localStorage.setItem('sip-ambito', JSON.stringify(S.base)); } catch (x) { /* sin almacenamiento */ }
    pintarInicio(); $(id).focus();
    return;
  }
  if (!S.actual || !/^f-/.test(id)) return;
  const f = S.actual.f, v = e.target.value;
  if (id === 'f-ooad') { f.ooad = v; f.unidad = ''; if (S.actual.dim === 'ooad' && v) S.actual.dim = 'unidad'; if (S.actual.dim === 'unidad' && !v) {/* sigue nacional */} }
  if (id === 'f-unidad') { f.unidad = v; if (v && S.actual.dim === 'unidad') S.actual.dim = 'perfil'; }
  if (id === 'f-perfil') f.perfil = v === '' ? null : +v;
  if (id === 'f-periodo') f.periodo = +v;
  S.verTodo = false; pintarRespuesta();
  const el = $(id); if (el) el.focus();
});

pintarInicio();
})();
