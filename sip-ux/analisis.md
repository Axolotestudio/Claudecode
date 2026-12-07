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

## Cómo funciona la maqueta (v4, simplificada)
- **Inicio:** solo el título y la barra de búsqueda de Cartillas. Al enfocarla aparecen las últimas consultas o 4 sugerencias (opción de menú de Cartillas).
- **Resultado** en una columna con dos bloques:
  1. **Card base:** la cifra, una frase y una línea con el ámbito y la quincena. Debajo, una tabla de Cartillas con 5 filas y un solo valor, y «Ver las N», que abre la tabla completa y el CSV.
  2. **Otras preguntas:** 4 cards de lista; un clic hace la siguiente búsqueda.
- **Se quitó de la v3, por carga cognitiva:** selectores de ámbito, cifras de portada, preguntas frecuentes, la fila «Entendí» con 5 selects, «Copiar», la referencia de promedio y mediana, la columna lateral, la gráfica y el acordeón.
- **Componentes:** solo los de Cartillas (barra de búsqueda, opción de menú, card base, card de lista, tabla, botón text, alerta), copiados de la guía; el CSS propio es únicamente de acomodo.

## Para llevarlo al sistema real
1. `/api/preguntar` debe devolver, además de filas: interpretación estructurada (métrica, dimensión, orden, filtros), si se truncó y 4–6 preguntas relacionadas (el LLM puede generarlas con la misma llamada).
2. Agregados por **unidad** en el snapshot (o SQL en vivo) para la portada y el desglose.
3. Aceptar `ambito` y `periodo` como parámetros para que los filtros de «Entendí» no requieran reformular.
4. Mover conexión y apagado a una pantalla de administración.

## Decisiones pendientes
- **Sueldos individuales con ámbito libre**: cualquier usuario ve el sueldo de cualquier matrícula. Recomiendo limitarlo por rol o registrar cada consulta.
- **Periodo quincenal**: supuse que `2026019` es la quincena 19; confirmar.
- **Validación con usuarios**: 5 directivos, tarea «encuentra dónde te faltan enfermeras y cuánto cuesta cubrirlo»; medir si llegan sin teclear la segunda pregunta.


## Integración con la otra versión de SIP (lienzo de dashboards)
- **Viabilidad:** viable. Las dos coinciden en chat a la derecha, widgets que se arrastran y comparación con la quincena anterior. El trabajo difícil es el backend (contrato en `contrato-widget.md`) y migrar la interfaz a Cartillas.
- **Decisiones del usuario:** la directora también usa el lienzo; se queda Cartillas + shell IMSS.
- **Modelo integrado (una sola pantalla):** no hay «inicio» y «dashboard» separados. A la izquierda va el dashboard personal con «Qué atender hoy», la respuesta a la última pregunta (si hay) y las respuestas fijadas; a la derecha, la conversación siempre visible, con preguntas frecuentes mientras está vacía. Preguntar pone la respuesta arriba del dashboard; «Fijar en mi dashboard» la conserva. El dashboard se guarda solo; se quitaron «Guardar», «+ Nuevo dashboard», «Mis dashboards» y el botón «Inicio» porque el ir y venir entre pantallas confundía.
- **Lo que no se adopta de la otra versión:** arrancar en blanco, devolver 5 gráficas por pregunta, la línea suavizada y las barras sin valor ni destacado. Se adopta: guardar, descargar y «Ver tabla» por widget.
- **Riesgos abiertos:** unidad, quincena anterior, alertas y rol no existen en el backend; los sueldos individuales siguen visibles para cualquier perfil.

### Varios dashboards en la misma pantalla
- El nombre del dashboard (editable) lleva una flecha con la lista de dashboards guardados, ordenada por el último usado, y «+ Nuevo dashboard» al final. Cambiar de dashboard no cambia de pantalla: solo cambia el contenido de la izquierda. «Qué atender hoy» queda fijo arriba en todos.
- Todo se guarda solo; al entrar se abre el último usado. Tope de 20 dashboards por persona.
- «Fijar» pregunta en qué dashboard cuando hay más de uno (el actual preseleccionado).
- En la conversación: «abre mi dashboard de nómina» y «crea un dashboard de enfermería».
- Un dashboard guarda la consulta y no las cifras: al abrirlo se recalcula con el corte vigente. Congelar una versión («así estaba en octubre») queda fuera.
- Los dashboards y el tablero de tarjetas de versiones anteriores se importan solos la primera vez que se abre con sesión.
