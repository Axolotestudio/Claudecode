Fuente: artifact 5815e60a-a634-4a7d-a826-d3229b8aa43e, versión 1797545493-4cad, leído directo.
Pantalla: /home/user/Claudecode/sycapr-directivo/pantalla.html
SHA-256: 086858538ce2c614eb97f424834be4eae4337d0d545e5322cbd6d4e2efcd3891

Modo delta sobre de8f54669609f1d9 (2 bloqueantes). El diff f5ae02e a 0c69f7d toca en la pantalla solo una línea: se elimina el `toast('warn', 'Avance sin actividades', …)` de `drawer()`; `pantalla.html` y `fuente/` coinciden y siguen con 0 `style=`. revisar.js dio «Sin hallazgos» (no sustituye la revisión). Playwright a 1440 y 390 px: sin errores de página y sin desborde horizontal. El CSS de sistema no cambió desde el informe anterior (ya comparado contra el artifact). En esta pasada no se releyó el artifact completo; la versión citada es la leída en la reauditoría previa y no se verificó si cambió.

| n.º | punto | resultado | evidencia | bloqueante | corrección propuesta |
|---|---|---|---|---|---|
| 19 | Alertas flotantes | Cumple | Al abrir el panel de «Ropa contractual» (avance 99 %, 0 actividades) no sale ninguna alerta, y el panel muestra «Actividades: 0». En Editar proyecto, al escribir avance 95 sale la advertencia (rol `alert`, `c-alert--warn`, top 134 px) sin velo; su X recibe el clic (`elementFromPoint` devuelve la X) a 1440 y 390 px. Persiste a los 5,5 s, se cierra con Esc y con la X. Rol `status` en guardar y fijar corte. Abrir el panel de una dirección tampoco lanza alertas. El foco no se mueve. | no | Ninguna. |
| 25 | Reglas del 5-reglas.md vs pantalla | Cumple | sis-espaciado-2 ahora dice «No aplica: choque con lo pedido, pendiente de decidir con la persona» y describe el 0 px entre c-tablebox, chips y selects; coincide con lo medido en la auditoría anterior (la pantalla no cambió en esa parte). | no | Ninguna. |
| 25b | Separación de 16 px entre elementos (sis-espaciado-2) | No cumple (choque declarado, pendiente de decidir) | Sin cambios de maquetación: tablebox contiguos, chips y selects siguen a 0 px entre sí y el primero pegado a las pestañas (317 px). `estilos.css` solo trae `.sdn-main` y `.r-barra-fija`; el artifact no trae clase de apilado para tablebox (`.c-form` es de formularios con envío protegido). No hay medida ni margen propio escondido. | no | Avisar el choque a la persona y registrar la separación como excepción o pedir la clase al sistema (hoy «Excepciones aprobadas: Ninguna»). Mientras no se decida, sigue como «No cumple» visible: tarjetas pegadas. |

Sin cambios: n.º 0, 1, 2, 3, 4, 5, 6a, 6b, 6c, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22a, 22b, 22c, 22d, 23, 24 (siguen como en de8f54669609f1d9). Flujo rápido repetido a 1440 y 390: ver detalle, editar, guardar con alerta `status`, fijar corte; sin errores de página. 6b sigue «No cumple» declarado y el n.º 2 «No cumple» no bloqueante (botón de regreso de `#v-main` sin acción y falta el chip de año de cartera).

## Bloqueantes

- Ninguno

Cerrados respecto a de8f54669609f1d9: alerta-tapada-por-panel. [tablebox-sin-separacion] deja de ser bloqueante con el mismo criterio que [tabla-encabezado-numerico]: no existe clase ni excepción documentada, el choque está declarado con honestidad en 5-reglas.md y la pantalla no lo resuelve con estilo propio; sigue como «No cumple» (punto 25b) hasta que la persona decida y se registre la excepción.

Bloqueantes: 0
