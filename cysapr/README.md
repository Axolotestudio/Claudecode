# Recorrido automático de CYSAPR

El script abre el sistema en tu navegador. Tú inicias sesión y él recorre solo todos los menús y niveles. Por cada tipo de pantalla guarda:

- `mapa.md`: árbol de navegación con la profundidad real del sistema.
- `inventario.json`: por pantalla, sus encabezados, migas, pestañas, menús, tablas (columnas, filas, paginación y acciones por fila), campos (tipo y si son obligatorios), botones, cifras destacadas, gráficas y alertas.
- `capturas/NNN.png`: captura de página completa, enmascarada.

Con eso se hace el inventario de contenido, el mapa actual y el diagnóstico.

## Qué hace y qué no

- **Solo navega.** No envía formularios ni pulsa botones de acción: Guardar, Enviar, Autorizar, Eliminar, Exportar, Descargar, etc. Tampoco toca «Salir» ni «Cerrar sesión».
- **Una pantalla por tipo.** `/expediente/123` y `/expediente/456` cuentan como la misma plantilla: visita una y anota cuántas encontró.
- **Enmascara antes de capturar.** Tapa las celdas de las tablas, los valores capturados y cualquier texto con forma de CURP, NSS, RFC, correo o teléfono. En el JSON no guarda URLs reales.
- **No enmascara los nombres sueltos fuera de tablas** (por ejemplo, el título «Expediente de Juan Pérez»). **Revisa las capturas antes de compartirlas** y confirma que tu área permite sacar este material.
- Usa tu sesión. Si la sesión expira a la mitad, se detiene y te pide volver a entrar.

## Requisitos

- Node.js 18 o superior.
- Microsoft Edge o Google Chrome (el que ya tengas).
- Red desde la que normalmente entras a CYSAPR (VPN o red IMSS).

## Pasos

1. Copia `recorrer-sistema.mjs` a una carpeta vacía y abre una terminal ahí.
2. Instala la dependencia (solo la primera vez):

   ```bash
   npm install playwright-core
   ```

3. Ejecuta:

   ```bash
   node recorrer-sistema.mjs --inicio https://cysapr.imss.gob.mx/home --salida ./recorrido
   ```

4. Se abre Edge. Inicia sesión. Cuando veas la pantalla de inicio, vuelve a la terminal y presiona Enter.
5. No uses esa ventana mientras corre: la terminal muestra cada pantalla recorrida.
6. Al terminar, revisa `recorrido/capturas`, comprime la carpeta `recorrido` y compártela.

**Si tienes varios roles**, corre una vez por rol con otra salida (por ejemplo, `--salida ./recorrido-ooad`). Lo que cambia entre roles es parte del diagnóstico.

## Opciones

| Opción | Por defecto | Para qué |
|---|---|---|
| `--profundidad` | 5 | Niveles de menú a recorrer desde el inicio |
| `--max` | 250 | Tope de pantallas distintas |
| `--navegador` | `msedge` | `chrome` si no tienes Edge |
| `--sin-mascara` | — | No enmascarar (solo si el material no sale de tu equipo) |

## Si algo falla

- **`npm install` no descarga:** la red institucional bloquea npm. Instálalo desde otra red o pide que se habilite el registro de npm.
- **No abre el navegador:** prueba `--navegador chrome`.
- **Encontró muy pocas pantallas:** el menú puede abrirse de una forma que el script no reconoce. Manda `mapa.md` y una captura del menú desplegado y lo ajusto.
