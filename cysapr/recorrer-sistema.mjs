#!/usr/bin/env node
// Recorre un sistema web con sesión iniciada y levanta su inventario de contenido:
// mapa de navegación, encabezados, tablas, formularios, pestañas, indicadores y una
// captura enmascarada por cada tipo de pantalla. Solo navega: nunca envía formularios
// ni pulsa botones de acción.
//
// Uso:
//   node recorrer-sistema.mjs [--inicio URL] [--profundidad 5] [--max 250]
//        [--salida ./recorrido] [--navegador msedge|chrome|chromium] [--sin-mascara]

import fs from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline/promises';

const args = parseArgs(process.argv.slice(2));
const INICIO = args.inicio || 'https://cysapr.imss.gob.mx/home';
const PROFUNDIDAD = Number(args.profundidad ?? 5);
const MAX = Number(args.max ?? 250);
const SALIDA = path.resolve(args.salida || './recorrido');
const NAVEGADOR = args.navegador || 'msedge';
const MASCARA = !args['sin-mascara'];
const ESPERAR_LOGIN = !args['sin-login'];

const PROHIBIDO = /(salir|cerrar\s*sesi|logout|log\s*out|sign\s*out|signout|eliminar|borrar|enviar|guardar|aceptar|confirmar|autorizar|rechazar|cancelar|finalizar|aplicar|validar|registrar|cargar|subir|descargar|exportar|imprimir)/i;
const DESCARGA = /\.(pdf|xlsx?|csv|zip|docx?|pptx?|txt|xml|json)(\?|$)/i;
const SENSIBLE = /([A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]\d)|(\b\d{10,11}\b)|([A-Z&Ñ]{3,4}\d{6}[A-Z\d]{3})|([\w.+-]+@[\w-]+\.[\w.]+)/gi;
const LOGIN = /(login|signin|sso|auth|acceso|iniciar)/i;

const { chromium } = await cargarPlaywright();

function parseArgs(lista) {
  const r = {};
  for (let i = 0; i < lista.length; i++) {
    if (!lista[i].startsWith('--')) continue;
    const k = lista[i].slice(2);
    const v = lista[i + 1] && !lista[i + 1].startsWith('--') ? lista[++i] : true;
    r[k] = v;
  }
  return r;
}

async function cargarPlaywright() {
  const { createRequire } = await import('node:module');
  const require = createRequire(path.join(process.cwd(), 'x.js'));
  for (const m of ['playwright-core', 'playwright']) {
    try { return await import(m); } catch {}
    try { return require(m); } catch {}
  }
  console.error('Falta Playwright. Instálalo en esta carpeta con:  npm install playwright-core');
  process.exit(1);
}

async function lanzar() {
  const intentos = NAVEGADOR === 'chromium' ? [undefined] : [NAVEGADOR, 'msedge', 'chrome', undefined];
  for (const channel of [...new Set(intentos)]) {
    try { return await chromium.launch({ headless: false, channel }); } catch (e) {
      if (channel === undefined) throw e;
    }
  }
}

// Una plantilla por patrón de ruta: /expediente/123 y /expediente/456 son la misma pantalla.
function patron(u) {
  const url = new URL(u);
  const ruta = (url.pathname + (url.hash.startsWith('#/') ? url.hash.slice(1) : ''))
    .split('?')[0]
    .split('/')
    .map(s => (/^\d+$|^[0-9a-f-]{16,}$|^[A-Z]{4}\d{6}/i.test(s) ? ':id' : s))
    .join('/')
    .replace(/\/+$/, '');
  return ruta || '/';
}

async function preguntar(texto) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  await rl.question(texto);
  rl.close();
}

async function sesionPerdida(page) {
  if (LOGIN.test(new URL(page.url()).pathname)) return true;
  return page.locator('input[type=password]').count().then(n => n > 0).catch(() => false);
}

// Abre submenús y prueba los elementos de menú sin href (rutas de SPA asignadas por clic).
async function descubrirMenu(page, origen) {
  const extras = new Set();
  const zonas = 'nav, aside, header, [role=navigation], [role=menubar], [class*=sidebar], [class*=menu], [class*=sidenav]';
  for (let ronda = 0; ronda < 3; ronda++) {
    const toggles = page.locator(`:is(${zonas}) [aria-expanded="false"]`);
    const n = Math.min(await toggles.count().catch(() => 0), 40);
    if (!n) break;
    for (let i = 0; i < n; i++) {
      const t = toggles.nth(i);
      const txt = (await t.innerText().catch(() => '')) || '';
      if (PROHIBIDO.test(txt)) continue;
      await t.click({ timeout: 1500 }).catch(() => {});
      await page.waitForTimeout(150);
    }
  }
  const candidatos = page.locator(`:is(${zonas}) :is(a:not([href]), a[href="#"], a[href^="javascript"], [role=menuitem], li[class*=item]):not(:has(a[href]))`);
  const total = Math.min(await candidatos.count().catch(() => 0), 60);
  const base = page.url();
  for (let i = 0; i < total; i++) {
    const c = candidatos.nth(i);
    const txt = ((await c.innerText().catch(() => '')) || '').trim();
    if (!txt || txt.length > 80 || PROHIBIDO.test(txt)) continue;
    if (!(await c.isVisible().catch(() => false))) continue;
    await c.click({ timeout: 1500 }).catch(() => {});
    await page.waitForTimeout(600);
    const ahora = page.url();
    if (ahora !== base && ahora.startsWith(origen)) {
      extras.add(JSON.stringify({ href: ahora, texto: txt }));
      await page.goto(base, { waitUntil: 'domcontentloaded' }).catch(() => {});
      await page.waitForTimeout(800);
    }
  }
  return [...extras].map(s => JSON.parse(s));
}

function extraer() {
  const limpio = s => (s || '').replace(/\s+/g, ' ').trim();
  const visible = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const etiquetaDe = el => {
    if (el.id) { const l = document.querySelector(`label[for="${CSS.escape(el.id)}"]`); if (l) return limpio(l.innerText); }
    const l = el.closest('label'); if (l) return limpio(l.innerText);
    return limpio(el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.getAttribute('formcontrolname') || el.name || '');
  };
  const arbolMenu = ul => [...ul.children].filter(li => li.tagName === 'LI').map(li => {
    const a = li.querySelector(':scope > a, :scope > span, :scope > div, :scope > button');
    const sub = li.querySelector(':scope ul');
    return { texto: limpio((a || li).innerText).split('\n')[0].slice(0, 80), href: a?.getAttribute('href') || a?.getAttribute('routerlink') || null, hijos: sub ? arbolMenu(sub) : [] };
  });

  const menus = [...document.querySelectorAll('nav, aside, [role=navigation], [class*=sidebar], [class*=sidenav]')]
    .map(n => n.querySelector('ul')).filter(Boolean).slice(0, 3).map(arbolMenu);

  const enlaces = [...document.querySelectorAll('a[href], [routerlink], [ng-reflect-router-link]')].map(a => ({
    texto: a.closest('tbody, [role=gridcell], mat-cell') ? '(detalle desde fila de tabla)' : limpio(a.innerText || a.getAttribute('title') || a.getAttribute('aria-label')).slice(0, 80),
    href: a.getAttribute('href') || a.getAttribute('routerlink') || a.getAttribute('ng-reflect-router-link'),
  }));

  const tablas = [...document.querySelectorAll('table, [role=grid], [class*=datatable], mat-table')].filter(visible).map(t => {
    const cont = t.closest('section, article, .card, [class*=card], div') || t.parentElement;
    const titulo = cont?.querySelector('h1,h2,h3,h4,h5,caption,[class*=title]');
    const pag = cont && [...cont.querySelectorAll('*')].map(e => e.childElementCount ? '' : limpio(e.textContent)).find(x => /\b(de|of)\s+[\d,.]+\b|registros|resultados/i.test(x));
    return {
      titulo: limpio(titulo?.innerText).slice(0, 100),
      columnas: [...t.querySelectorAll('thead th, [role=columnheader], mat-header-cell')].map(th => limpio(th.innerText)).filter(Boolean),
      filasVisibles: t.querySelectorAll('tbody tr, [role=row]:not(:first-child), mat-row').length,
      paginacion: pag || null,
      accionesPorFila: [...new Set([...t.querySelectorAll('tbody tr:first-child :is(button,[role=button],a:not(:has(*)):empty,a[title],a[aria-label])')].map(b => limpio(b.getAttribute('aria-label') || b.title || b.innerText)).filter(Boolean))],
    };
  });

  const campos = [...document.querySelectorAll('input:not([type=hidden]), select, textarea, mat-select, [role=combobox]')].filter(visible).map(el => ({
    etiqueta: etiquetaDe(el).slice(0, 80),
    tipo: el.tagName === 'SELECT' || el.tagName === 'MAT-SELECT' ? 'lista' : (el.type || el.getAttribute('role') || el.tagName.toLowerCase()),
    obligatorio: el.required || el.getAttribute('aria-required') === 'true',
    opciones: el.tagName === 'SELECT' ? el.options.length : undefined,
  }));

  // Cifras destacadas: texto numérico corto con fuente grande, y su etiqueta cercana.
  const indicadores = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.childElementCount || !visible(el)) continue;
    const t = limpio(el.textContent);
    if (!/^[$]?\s?[\d.,]+\s?(%|k|m|mdp)?$/i.test(t) || t.length > 16) continue;
    if (parseFloat(getComputedStyle(el).fontSize) < 20) continue;
    let p = el.parentElement, etiqueta = '';
    for (let i = 0; i < 3 && p && !etiqueta; i++, p = p.parentElement) etiqueta = limpio(p.innerText.replace(t, '')).slice(0, 80);
    indicadores.push({ valor: t, etiqueta });
    if (indicadores.length >= 40) break;
  }

  const graficas = [...document.querySelectorAll('svg, canvas')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 150 && r.height > 100; }).length;
  const main = document.querySelector('main, [role=main], .content, #content') || document.body;

  return {
    titulo: document.title,
    encabezados: [...document.querySelectorAll('h1,h2,h3,h4')].filter(visible).map(h => `${h.tagName}: ${limpio(h.innerText)}`).slice(0, 60),
    migas: limpio(document.querySelector('[aria-label*=breadcrumb i], .breadcrumb, [class*=breadcrumb]')?.innerText) || null,
    pestanas: [...document.querySelectorAll('[role=tab], .nav-tabs a, mat-tab-header .mat-tab-label, .mat-mdc-tab')].map(t => limpio(t.innerText)).filter(Boolean),
    botones: [...new Set([...document.querySelectorAll('button, [role=button], input[type=submit], input[type=button]')].filter(visible).map(b => limpio(b.innerText || b.value || b.title || b.getAttribute('aria-label'))).filter(Boolean))].slice(0, 60),
    campos, tablas, indicadores, graficas, menus, enlaces,
    alertas: [...document.querySelectorAll('[role=alert], [role=status], .alert, .toast')].filter(visible).map(a => limpio(a.innerText).slice(0, 160)),
    palabras: limpio(main.innerText).split(' ').length,
    alturaPx: document.documentElement.scrollHeight,
  };
}

// Oculta datos de personas antes de la captura: celdas de tabla, valores capturados
// y cualquier texto con forma de CURP, NSS, RFC, correo o teléfono.
function enmascarar() {
  const patrones = /([A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]\d)|(\b\d{10,11}\b)|([A-Z&Ñ]{3,4}\d{6}[A-Z\d]{3})|([\w.+-]+@[\w-]+\.[\w.]+)|(\b\d{2}[\s-]?\d{4}[\s-]?\d{4}\b)/gi;
  const tapar = s => s.replace(/[^\s]/g, '▒');
  document.querySelectorAll('tbody td, [role=gridcell], mat-cell').forEach(td => {
    const w = document.createTreeWalker(td, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) n.nodeValue = tapar(n.nodeValue);
  });
  document.querySelectorAll('input:not([type=checkbox]):not([type=radio]), textarea').forEach(i => { if (i.value) i.value = tapar(i.value); });
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) if (patrones.test(n.nodeValue)) { patrones.lastIndex = 0; n.nodeValue = n.nodeValue.replace(patrones, tapar); }
  document.querySelectorAll('[class*=user] img, [class*=avatar] img').forEach(i => (i.style.filter = 'blur(8px)'));
}

function arbolMarkdown(paginas) {
  const hijos = new Map();
  for (const p of paginas) {
    const k = p.padre ?? '__raiz__';
    if (!hijos.has(k)) hijos.set(k, []);
    hijos.get(k).push(p);
  }
  const lineas = [];
  const pinta = (k, nivel) => {
    for (const p of hijos.get(k) || []) {
      const t = p.datos?.tablas?.length ? ` · ${p.datos.tablas.length} tabla(s)` : '';
      const f = p.datos?.campos?.length ? ` · ${p.datos.campos.length} campo(s)` : '';
      const i = p.datos?.indicadores?.length ? ` · ${p.datos.indicadores.length} cifra(s)` : '';
      lineas.push(`${'  '.repeat(nivel)}- **${p.texto || p.patron}** \`${p.patron}\` (${p.id})${t}${f}${i}${p.error ? ' · ERROR' : ''}`);
      pinta(p.patron, nivel + 1);
    }
  };
  pinta('__raiz__', 0);
  return `# Mapa del sistema\n\nInicio: ${INICIO}\nPantallas distintas: ${paginas.length}\n\n${lineas.join('\n')}\n`;
}

// ---------------------------------------------------------------------------

await fs.mkdir(path.join(SALIDA, 'capturas'), { recursive: true });
const navegador = await lanzar();
const contexto = await navegador.newContext({ viewport: { width: 1440, height: 900 } });
const page = await contexto.newPage();
page.on('dialog', d => d.dismiss().catch(() => {}));
await page.goto(INICIO, { waitUntil: 'domcontentloaded' }).catch(() => {});

if (ESPERAR_LOGIN) {
  await preguntar('\n1) Inicia sesión en la ventana del navegador.\n2) Cuando veas la pantalla de inicio del sistema, vuelve aquí y presiona Enter... ');
}
const origen = new URL(page.url()).origin;
const cola = [{ url: page.url(), profundidad: 0, padre: null, texto: 'Inicio' }];
const vistos = new Map(); // patrón -> número de URLs encontradas con ese patrón
const paginas = [];

const guardar = async () => {
  let json = JSON.stringify({ inicio: INICIO, fecha: new Date().toISOString(), mascara: MASCARA, paginas }, null, 2);
  if (MASCARA) json = json.replace(SENSIBLE, m => m.replace(/\S/g, '▒'));
  await fs.writeFile(path.join(SALIDA, 'inventario.json'), json);
  await fs.writeFile(path.join(SALIDA, 'mapa.md'), arbolMarkdown(paginas));
};

vistos.set(patron(cola[0].url), 1);
while (cola.length && paginas.length < MAX) {
  const item = cola.shift();
  const id = String(paginas.length + 1).padStart(3, '0');
  const registro = { id, patron: patron(item.url), url: MASCARA ? undefined : item.url, texto: item.texto, padre: item.padre, profundidad: item.profundidad };
  process.stdout.write(`[${id}] nivel ${item.profundidad}  ${registro.patron}  `);
  try {
    await page.goto(item.url, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => page.waitForLoadState('domcontentloaded'));
    await page.waitForTimeout(1200);
    if (await sesionPerdida(page)) {
      await preguntar('\nLa sesión se cerró. Vuelve a iniciar sesión en el navegador y presiona Enter... ');
      await page.goto(item.url, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(1200);
    }
    const porClic = await descubrirMenu(page, origen);
    const datos = await page.evaluate(extraer);
    datos.enlaces.push(...porClic);
    if (MASCARA) await page.evaluate(enmascarar);
    await page.screenshot({ path: path.join(SALIDA, 'capturas', `${id}.png`), fullPage: true }).catch(() => {});

    for (const e of datos.enlaces) {
      if (!e.href || /^(mailto|tel|javascript):/i.test(e.href) || e.href === '#') continue;
      if (PROHIBIDO.test(e.texto) || DESCARGA.test(e.href)) continue;
      let destino;
      try { destino = new URL(e.href, e.href.startsWith('#') ? item.url.split('#')[0] : item.url).href; } catch { continue; }
      if (!destino.startsWith(origen)) continue;
      const p = patron(destino);
      if (vistos.has(p)) { vistos.set(p, vistos.get(p) + 1); continue; }
      vistos.set(p, 1);
      if (item.profundidad < PROFUNDIDAD) cola.push({ url: destino, profundidad: item.profundidad + 1, padre: registro.patron, texto: e.texto });
    }
    delete datos.enlaces;
    registro.datos = datos;
    console.log(`ok · ${datos.tablas.length} tablas · ${datos.campos.length} campos · ${datos.indicadores.length} cifras`);
  } catch (e) {
    registro.error = String(e.message || e).slice(0, 200);
    console.log(`error: ${registro.error}`);
  }
  paginas.push(registro);
  await guardar();
}

for (const p of paginas) p.instanciasEncontradas = vistos.get(p.patron) || 1;
await guardar();
await navegador.close();
console.log(`\nListo: ${paginas.length} pantallas distintas. Pendientes sin visitar: ${cola.length}.`);
console.log(`Revisa las capturas y comprime la carpeta: ${SALIDA}`);
