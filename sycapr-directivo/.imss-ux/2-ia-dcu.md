## Tarea principal
Dar seguimiento al portafolio y a la plantilla de la Dirección, y rendir cuentas al director general, desde la misma base de datos que usa el PM. Evidencia: observación de 5 capturas del sistema actual y retro de la persona que encarga. No hubo sesiones con la directora; todo lo demás es hipótesis provisional.

Tareas que la sección tiene que cubrir (requisito de usuario, no función):
- T1. Saber si el portafolio va bien: en tiempo frente a atrasados.
- T2. Encontrar dónde intervenir: direcciones y proyectos ordenados por riesgo, no por volumen.
- T3. Corregir sin esperar a nadie: editar fecha, estatus, avance y equipo como PM.
- T4. Mover capacidad: pasar gente de sobreasignada a con holgura.
- T5. Reconstruir la historia: quién cambió qué y cuándo, en proyectos y en plantilla.
- T6. Rendir cuentas: fijar un corte, compararlo con el anterior y exportarlo.

Persona provisional (hipótesis, por validar): Directora de área técnica. Conoce el portafolio y a su gente; entra en ventanas cortas entre juntas; necesita una cifra que pueda defender ante el director general y por eso necesita saber quién movió cada dato.

## Orden
De lo general a lo particular, con una vuelta de acción al final: portafolio (¿cómo voy?) → dirección o proceso con más atraso → proyecto (consulta) → editar con motivo → ver el cambio en la bitácora → fijar corte. Antes de una junta, el orden se invierte: abre el corte anterior y lo compara con el actual.

## Volumen
- 202 proyectos: 107 en curso (72 en tiempo y 35 atrasados), 81 finalizados, 8 pausados, 6 cancelados. Año cartera 2026.
- 681 personas: 234 asignadas (144 con disponibilidad, 18 con capacidad completa, 72 sobreasignadas) y 447 sin asignación.
- 11 direcciones, 30 procesos.
- Equipo de hasta 15 personas por proyecto, con dedicación en porcentaje.
- Atraso en dos tramos hoy: 5 a 15 % (12 proyectos) y más de 15 % (23).
- Ejemplo de proyecto abierto: fin 30 nov 2026, 99 % de avance, 0 actividades, 15 integrantes.
Las tablas muestran 10 filas por página.

## Vocabulario
Palabras de la persona usuaria: proyecto, atrasado, en tiempo, dirección, proceso, plantilla, persona, sobreasignada, con holgura (hoy «disponibilidad»), avance, fecha fin, motivo, corte, bitácora, equipo, integrante, director general.
Palabras del sistema actual que se cambian: «En proceso» (significa en tiempo), «En curso» presentado como par de «En proceso» y «Atrasados» (lo incluye), «Eliminar» (se cancela, no se borra), «Sin asignación» como alerta (no se sabe si deben estar asignadas).

## Estructura de contenidos
Sección nueva «Seguimiento» dentro del Gestor de proyectos. Título de página sobre el fondo, fuera de los contenedores. Orden en la página: filtros primero, luego tarjetas, luego tablas.
1. Pestaña Resumen: filtros (año cartera y estatus como etiquetas seleccionables; dirección con barra de búsqueda); tabla «Salud del portafolio» con una fila por estatus excluyente (En tiempo, Atrasados, Pausados, Finalizados, Cancelados, Total), su conteo y su %; tabla de direcciones ordenada por % de atraso por omisión; tabla de los proyectos con más días vencidos. El estatus se escribe con texto, sin etiqueta de color.
2. Pestaña Plantilla: tabla «Capacidad» con una fila por situación (Con holgura, Capacidad completa, Sobreasignadas, Sin asignación) y su conteo; tabla de sobreasignadas con sus proyectos; tabla de personas con holgura; acción Mover persona.
3. Pestaña Cortes: tabla de cortes fijados; comparación de dos cortes.
Consulta de proyecto o persona: panel lateral (Drawer) solo de lectura, con los datos en texto simple (etiqueta en negrita y valor) y botón Editar. Captura: página aparte «Editar proyecto» (y «Mover persona») armada como formulario con campos que se reparten en fila, sin tarjetas contenedoras, y la barra fija inferior a la derecha. Bitácora: modal flotante que se abre desde un botón en el encabezado de la sección (todo el sistema) y desde el encabezado del panel de proyecto (solo ese proyecto); su contenido es una lista de texto, una entrada por cambio. Criterio de agrupación: por riesgo, con el volumen como dato secundario. Sin frase narrativa de salud: la salud se lee en la tabla «Salud del portafolio». Las piezas que el sistema no documenta (rejilla de página, tarjetas KPI en fila, etiqueta de estatus en tabla, lista de descripción en el panel, tabla en modal, campos en tarjeta) NO se usan.

## Navegación
Entra por «Seguimiento» en el menú lateral del Gestor, en la pestaña Resumen. Fila de tabla o dirección: el ícono de ojo abre el panel lateral. Del panel, «Editar» lleva a la página de edición; el botón regresar de la barra de navegación vuelve a la pestaña de origen con los filtros. «Bitácora» abre el modal y se cierra con su X o con Esc. «Fijar corte» y «Exportar» están en la barra fija inferior de la pestaña Cortes y de Resumen. Los filtros (año cartera, estatus, búsqueda de dirección) son los mismos que usa el PM y se heredan. No hay modal sobre modal ni stepper.

## Etiquetas
Sección: Seguimiento. Pestañas: Resumen, Plantilla, Cortes. Tablas: «Salud del portafolio» (En tiempo, Atrasados, Pausados, Finalizados, Cancelados, Total) y «Capacidad» (Con holgura, Capacidad completa, Sobreasignadas, Sin asignación). Acciones: Editar, Guardar cambio, Cancelar proyecto (no «Eliminar»), Mover persona, Fijar corte, Exportar, Bitácora, Cancelar. Campo: «Motivo del cambio». Marca en bitácora: «Dirección». Aviso al PM: «Se avisó a (nombre del PM)» como alerta flotante al guardar.

## Requisitos
- R1. La tabla «Salud del portafolio» muestra cuántos proyectos van en tiempo y cuántos atrasados, con filas excluyentes que suman 202 (72 + 35 + 8 + 81 + 6), y cada fila lleva su %.
- R2. La tabla de direcciones se ordena por % de atraso por omisión, con el conteo de proyectos como columna secundaria; 10 filas con paginación.
- R3. La directora puede editar fecha fin, estatus, avance, equipo y textos del proyecto en la página de edición; los cuatro primeros piden «Motivo del cambio» y los textos no.
- R4. Cancelar un proyecto pide motivo, cambia su estatus a Cancelado y no lo borra; el botón es de error (contorno).
- R5. Toda edición, de ella o del PM, aparece en la bitácora con fecha, quién, campo, valor anterior, valor nuevo y motivo; la de ella lleva la marca «Dirección».
- R6. Toda edición de la directora en un proyecto ajeno avisa al PM con una alerta flotante al guardar.
- R7. En Plantilla aparecen primero las sobreasignadas con sus proyectos y, junto, las personas con holgura; Mover persona cambia la asignación desde una página aparte y regresa a Plantilla.
- R8. «Sin asignación» no se presenta como alerta; su significado se define o se pregunta antes de darle color de advertencia.
- R9. Fijar corte guarda una foto que no cambia aunque los datos vivos cambien; se pueden comparar dos cortes y exportar la comparación.
- R10. El panel o la tabla marcan con texto cuando el avance es alto y el proyecto tiene 0 actividades.
- R11. Sin desborde horizontal a 1440, 1280 y 390 px; teclado y foco visible en todas las acciones; el estado (atrasado, en tiempo, sobreasignada) no depende solo del color.
- R12. El estatus de cada fila se lee en texto y no se parte ni se apila.
- Choques con las reglas del equipo, resueltos por la persona el 17/12/2026 («Apruebo todo»): edición en página aparte y no en panel o modal; bitácora como modal desde un botón en el encabezado y no como pestaña; sin frase narrativa de salud ni alerta fija; filtros como etiquetas seleccionables; acciones principales en la barra fija inferior.
- Rediseño del 17/12/2026, por indicación de la persona («rediseña sin esa pieza»): se descartan las 5 piezas que el sistema no documenta. Costo conocido: sin tarjetas KPI en fila, sin etiqueta de estatus de color, sin tarjetas de sección en la edición, detalle en texto simple y bitácora como lista. Se anotan como faltantes del sistema para llevarlos al equipo.
- Validación pendiente: probar con la directora y con al menos un PM la tarea «cambia la fecha de este proyecto atrasado y reconstruye quién la movió antes».
