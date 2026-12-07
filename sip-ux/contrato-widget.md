# Contrato de widget (interfaz SIP ⇄ backend)

La interfaz integrada (lienzo de dashboard + chat) no calcula nada por su cuenta en producción: pide al backend un **widget** por pregunta y lo dibuja. Hoy la maqueta lo simula en `app.js` (`responder()`); este documento fija lo que el backend real debe devolver.

## Objeto `widget`
```json
{
  "id": "w_8f3a",
  "tipo": "barras",
  "titulo": "¿Qué unidades de Chiapas tienen más vacantes?",
  "pregunta": "¿Qué unidades de Chiapas tienen más vacantes?",
  "interpretacion": {
    "quien": "reglas | ia",
    "metrica": "vac | ocu | aut | pct | bruto | sueldo | muj | contrato",
    "dim": "ooad | unidad | perfil | puesto | tipo | tiempo | null",
    "orden": "asc | desc | null",
    "n": null,
    "filtros": { "ooad": "07", "unidad": "", "perfil": null, "periodo": 19, "base": false }
  },
  "ambito": "OOAD Chiapas",
  "periodo": { "quincena": 19, "anio": 2026, "inicio": "2026-10-01", "fin": "2026-10-15" },
  "cifra": { "valor": 206, "unidad": "plazas vacantes", "formato": "entero | pct | mxn_millones | mxn" },
  "frase": "HGR 3 Tuxtla Gutiérrez es la unidad con más vacantes en el OOAD Chiapas (12.2 % de vacancia).",
  "comparacion": { "anterior": 205, "delta": 1, "referencia_nacional_pct": 6.8 },
  "columnas": [{ "clave": "unidad", "titulo": "Unidad", "tipo": "texto" }, { "clave": "vacantes", "titulo": "Vacantes", "tipo": "entero" }],
  "filas": [{ "unidad": "HGR 3 Tuxtla Gutiérrez", "vacantes": 206 }],
  "fuente": { "tablas": ["mc_personal_censo", "mc_personal_nomina"], "corte": "2026-10-15" }
}
```

### `tipo` (forma de gráfica, la elige el backend según el dato)
| tipo | cuándo |
|---|---|
| `proporcion` | un total que se parte (ocupadas / vacantes; neto / impuesto; mujeres / hombres) |
| `barras` | ranking de cantidades (unidades, OOAD, puestos) |
| `puntos` | ranking de porcentajes contra una referencia (% de vacancia, % de mujeres) |
| `composicion` | partes de un total con muchas categorías (perfiles) |
| `apilada` | partes de un total con pocas categorías (tipo de contratación) |
| `linea` | evolución por quincena |
| `tabla` | respuesta sin forma gráfica útil |

### Reglas
- `filas` trae **todas** las filas; el cliente muestra las primeras 5 en la gráfica y el resto en «Ver tabla» y en el CSV.
- `comparacion.anterior` es la misma consulta en la quincena previa. Si no existe, se omite la clave (el cliente no inventa).
- `interpretacion.quien` debe decir si la consulta salió de reglas o del modelo. El modelo **solo** traduce la pregunta a `interpretacion`; las cifras salen siempre de la base.
- `fuente.corte` y `periodo` son obligatorios: sin ellos el cliente no muestra la cifra.
- Ningún widget incluye datos individuales de sueldo. Una búsqueda de persona devuelve `tipo: "persona"` y sus importes viajan aparte, con permiso y registro.

## Dashboard guardado
```json
{ "id": "d_12", "nombre": "Vacantes Chiapas y contratación", "fecha": 1765000000000,
  "widgets": [{ "texto": "...", "consulta": { "metrica": "vac", "dim": "unidad", "orden": "desc", "n": null, "f": { } }, "tam": "mitad | ancho", "tabla": false }] }
```
Se guarda la **consulta**, no las cifras: cada vez que se abre, el backend recalcula con el corte vigente.

## Lo que hoy no existe y hay que construir
1. Agregados por **unidad** (el snapshot actual llega solo a OOAD).
2. **Quincena anterior** para cada agregado (comparación).
3. **Umbrales de alerta** definidos por la dirección («Qué atender hoy»).
4. **Rol** de directora / delegado / director de unidad, con alcance por rol.
5. **Registro de acceso** a sueldos individuales (quién, cuándo, matrícula).
6. Descarga `.xlsx` (la maqueta entrega CSV).
