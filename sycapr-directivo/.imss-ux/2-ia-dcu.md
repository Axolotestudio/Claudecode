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
De lo general a lo particular, con una vuelta de acción al final: portafolio (¿cómo voy?) → dirección o proceso con más atraso → proyecto → persona → editar con motivo → ver el cambio en la bitácora → fijar corte. Antes de una junta, el orden se invierte: abre el corte anterior y lo compara con el actual.

## Volumen
- 202 proyectos: 107 en curso (72 en tiempo y 35 atrasados), 81 finalizados, 8 pausados, 6 cancelados. Año cartera 2026.
- 681 personas: 234 asignadas (144 con disponibilidad, 18 con capacidad completa, 72 sobreasignadas) y 447 sin asignación.
- 11 direcciones, 30 procesos.
- Equipo de hasta 15 personas por proyecto, con dedicación en porcentaje.
- Atraso en dos tramos hoy: 5 a 15 % (12 proyectos) y más de 15 % (23).
- Ejemplo de proyecto abierto: fin 30 nov 2026, 99 % de avance, 0 actividades, 15 integrantes.
Datos de la maqueta serán ejemplo y se marcarán como tales.

## Vocabulario
Palabras de la persona usuaria: proyecto, atrasado, en tiempo, dirección, proceso, plantilla, persona, sobreasignada, con holgura (hoy «disponibilidad»), avance, fecha fin, motivo, corte, bitácora, equipo, integrante, director general.
Palabras del sistema actual que se cambian: «En proceso» (significa en tiempo), «En curso» presentado como par de «En proceso» y «Atrasados» (lo incluye), «Sobreasignado» como etiqueta de estado (se usa «Sobreasignadas» en conteos y «Sobreasignación» en la persona), «Sin asignación» como alerta (no se sabe si deben estar asignadas).

## Estructura de contenidos
Sección nueva «Seguimiento» dentro del Gestor de proyectos, con tres vistas por pestaña:
1. Resumen: frase de salud; tarjetas En tiempo, Atrasados, Finalizados, Pausados (sin traslape); direcciones ordenadas por % de atraso; los 5 proyectos con más días vencidos.
2. Plantilla: tarjetas de capacidad; lista de sobreasignadas con sus proyectos; lista de personas con holgura; acción mover persona.
3. Cortes y bitácora: lista de cortes fijos; comparación de dos cortes; bitácora de cambios (fecha, quién, qué campo, valor anterior y nuevo, motivo, marca «Dirección»).
Detalle de proyecto en panel lateral editable, con semáforo, días de atraso, responsable, fecha original y fecha actual, último avance en resumen con «ver más», equipo y su bitácora. Criterio de agrupación: por riesgo, con volumen como dato secundario.

## Navegación
Entra por «Seguimiento» en el menú lateral del Gestor, en la pestaña Resumen. De una dirección o un proyecto de la lista abre el panel lateral; de la persona sobreasignada, el panel de persona con sus proyectos. Se sale cerrando el panel o con la ruta de migas; volver al Resumen conserva el filtro. Los filtros (año cartera, dirección, proceso) son los mismos que usa el PM y se heredan. No hay modal sobre modal.

## Etiquetas
Sección: Seguimiento. Pestañas: Resumen, Plantilla, Cortes y bitácora. Tarjetas: En tiempo, Atrasados, Finalizados, Pausados; en plantilla: Con holgura, Capacidad completa, Sobreasignadas, Sin asignación. Acciones: Editar, Guardar cambio, Cancelar proyecto (no «Eliminar»), Mover persona, Fijar corte, Comparar cortes, Exportar. Campo de motivo: «Motivo del cambio». Marca en bitácora: «Dirección». Aviso al PM: «Se avisó a (nombre del PM)».

## Requisitos
- R1. El Resumen muestra en una pantalla cuántos proyectos van en tiempo y cuántos atrasados, sin tarjetas que se traslapen, y cuadra con el total (202).
- R2. Las direcciones se ordenan por % de atraso por omisión, con el conteo de proyectos como columna secundaria.
- R3. La directora puede editar fecha fin, estatus, avance, equipo y textos del proyecto desde el panel; los cuatro primeros piden «Motivo del cambio» y los textos no.
- R4. Cancelar un proyecto pide motivo, cambia su estatus a Cancelado y no lo borra.
- R5. Toda edición, de ella o del PM, aparece en la bitácora con fecha, quién, campo, valor anterior, valor nuevo y motivo; la de ella lleva la marca «Dirección».
- R6. Toda edición de la directora en un proyecto ajeno avisa al PM, y el aviso se ve.
- R7. En Plantilla aparecen primero las sobreasignadas con sus proyectos y, junto, las personas con holgura; Mover persona cambia la asignación sin salir de la sección.
- R8. «Sin asignación» no se presenta como alerta; su significado se define o se pregunta antes de darle color de advertencia.
- R9. Fijar corte guarda una foto que no cambia aunque los datos vivos cambien; se pueden comparar dos cortes y exportar la comparación.
- R10. Alerta visible cuando el avance es alto y el proyecto tiene 0 actividades.
- R11. Sin desborde horizontal a 1440, 1280 y 390 px; teclado y foco visible en todas las acciones; el estado (atrasado, en tiempo, sobreasignada) no depende solo del color.
- Choque: lo pedido («editar sin esperar») y el control de cambios que necesita rendir cuentas se resuelven con bitácora y motivo, no con restringir la edición. Ya aprobado por la persona en «Uso tus recomendaciones».
- Choque: la barra de distribución y la lista de barras horizontales no existen en el sistema de diseño; se preguntan en el paso 3, no se arman.
- Validación pendiente: probar con la directora y con al menos un PM la tarea «cambia la fecha de este proyecto atrasado y reconstruye quién la movió antes».
