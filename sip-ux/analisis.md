# SIP Personal v3 — Análisis UX y propuesta «buscador del directivo»

Revisión de escritorio de SIP Web v2.0 (`frontend/index.html` + backend). Sin pruebas con usuarios: los hallazgos son hipótesis a validar.

## Brief
| Campo | Valor |
|---|---|
| Usuario y perfil | Director General, titular de OOAD, director de unidad (supuesto: consulta esporádica, poco tiempo, sin formación técnica) |
| Tarea principal | Preguntar → leer la respuesta en una frase y una cifra → seguir con una pregunta relacionada o bajar de nivel |
| Volumen real | 38 OOAD, ~1 400 unidades, 9 perfiles, ~520 000 plazas, 19 quincenas 2026 (todo simulado) |
| Sistema de diseño | Cartillas (migrado desde Montserrat / verde-dorado / modo oscuro) |
| Entregable | `sip-personal-v3.html` autónomo con shell SDN + este análisis |
| Acuerdos previos | Ninguno aprobado; se conservan los temas de las 6 consultas y los 5 ejemplos de v2 |
| Excepciones aprobadas | Ninguna |
| Criterio de terminado | `check-cartillas.js` sin hallazgos; auditor sin bloqueantes; ≥12 preguntas con respuesta directa + relacionadas; 2 preguntas encadenadas sin teclear la segunda; estados vacío / no entendí / cargando |

## IA/DCU
- **Tarea principal:** obtener una cifra confiable y su contexto con una pregunta; la segunda debe llegar sugerida.
- **Orden mental:** pregunta → respuesta (frase + número) → ¿comparado con qué? → ¿dónde exactamente? → ¿quiénes?
- **Volumen:** 10 filas visibles y «Ver las N»; 3–6 preguntas relacionadas por respuesta.
- **Vocabulario:** plazas ocupadas / vacantes, OOAD, unidad, perfil, «quincena 19 de 2026» en lugar de `2026019`.

## Hallazgos en v2 (priorizados)
| # | Hallazgo | Evidencia | Impacto | Cambio en v3 |
|---|---|---|---|---|
| 1 | La portada no responde nada: 6 tarjetas-pregunta y el dato aparece bajo el pliegue tras un clic | `index.html:156-171` | El directivo hace 2 acciones y scroll para ver una cifra | Portada con buscador + 4 cifras del ámbito, cada una abre su pregunta |
| 2 | Hay que elegir modo (persona / pregunta) antes de escribir | `index.html:159-162` | Error de modo = respuesta vacía | Un solo cuadro que detecta matrícula, nombre o pregunta |
| 3 | La respuesta libre es una tabla con una frase técnica; no muestra cómo se interpretó, ni el truncado a 100 filas, ni qué hacer después | `index.html:366-368`, `sqlguard` TOP≤100 | No se puede confiar ni seguir | «Entendí:» + filtros editables, frase en lenguaje natural, cifra, referencia, «¿Cómo se calculó?», relacionadas |
| 4 | No existe nivel unidad; el ámbito se pierde en cada clic | `snapshot.json` solo OOAD; `index.html:409` `S.ooad=""` | El director de unidad no tiene vista; el delegado reelige su OOAD cada vez | «Mi ámbito» persistente (OOAD y unidad) y bajar de nivel con clic en la fila |
| 5 | La pregunta de la captura («unidad con menos vacantes») tiene 200+ empates en 0 y v2 no lo dice | — | Respuesta engañosa | v3 informa el empate, desempata por tamaño y sugiere % de vacancia |
| 6 | Configuración técnica (servidor, contraseña, API key, «Cerrar sistema») en la vista del directivo | `index.html:133-155, 173` | Riesgo y ruido | Fuera de la maqueta: va a una pantalla de administración |
| 7 | No es Cartillas, sin shell SDN; HTML con dos documentos anidados | `index.html:1-2` | Incumple estándar | Shell SDN + tokens Cartillas; validador sin hallazgos |
| 8 | Cifras nacionales escritas a mano | `index.html:246, 263` | Se desfasan al cambiar el corte | v3 calcula todo del mismo conjunto de datos |
| 9 | Ejemplos en píldoras doradas que parecen alertas; vistas de analista (evolución, «¿los datos cuadran?») mezcladas con las de dirección | `index.html:72, 205-206` | Ruido visual y de contenido | Sugerencias neutras; calidad de datos sale del flujo principal |

## Cómo funciona la maqueta
- **Buscador** con autocompletado (preguntas, OOAD, unidades, personas; flechas, Enter, Esc).
- **Respuesta**: frase directa, cifra protagonista, referencia (promedio, mediana, nacional), gráfica top 10, tabla con «Ver las N» y CSV.
- **Entendí**: ámbito, unidad, perfil y quincena editables; recalculan sin reescribir.
- **Preguntas relacionadas**: acordeón con respuesta corta in situ y «Abrir como búsqueda». Se generan por tipo: bajar de nivel, comparar (% vacancia), perfil, evolución, costo, sueldos, contratación.
- **Persona**: matrícula o nombre; sueldo oculto tras «Mostrar sueldo».
- **Estados**: cargando (esqueleto), sin resultados, «No entendí» con 3 reformulaciones, campo vacío (ayuda en error), alertas flotantes 4 s (CSV, copiar).

Preguntas probadas: las 5 de v2, la de la captura y «¿Cuánto cuesta la nómina de Nuevo León?», «¿Cómo han cambiado las vacantes en el año?», «¿Qué OOAD tienen mayor porcentaje de vacancia?», «¿Qué unidades de Chiapas tienen más vacantes?», «¿Cuántas vacantes hay en el país?», «Vacantes por tipo de unidad», «¿Qué perfiles faltan en Coahuila?».

## Para llevarlo al sistema real
1. `/api/preguntar` debe devolver, además de filas: interpretación estructurada (métrica, dimensión, orden, filtros), si se truncó y 4–6 preguntas relacionadas (el LLM puede generarlas con la misma llamada).
2. Agregados por **unidad** en el snapshot (o SQL en vivo) para la portada y el desglose.
3. Aceptar `ambito` y `periodo` como parámetros para que los filtros de «Entendí» no requieran reformular.
4. Mover conexión y apagado a una pantalla de administración.

## Decisiones pendientes
- **Sueldos individuales con ámbito libre**: cualquier usuario ve el sueldo de cualquier matrícula. Recomiendo limitarlo por rol o registrar cada consulta.
- **Periodo quincenal**: supuse que `2026019` es la quincena 19; confirmar.
- **Validación con usuarios**: 5 directivos, tarea «encuentra dónde te faltan enfermeras y cuánto cuesta cubrirlo»; medir si llegan sin teclear la segunda pregunta.
