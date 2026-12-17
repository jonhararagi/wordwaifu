# WordWaifu · Estado de producto · 2026-12-17

Rama: feat/product-onboarding-volume-library-2026-12-17. Base main: 441f09e18cb1458a503d3f3a668bc89d694cdfe5.

## Fuente de datos narrativa

El lector nuevo consume exclusivamente estos cinco Markdown de la historia principal:
- lore/danmachi/volumes/main/Volumen [01] • DanMachi.md
- lore/danmachi/volumes/main/Volumen [02] • DanMachi.md
- lore/danmachi/volumes/main/Volumen [03] • DanMachi.md
- lore/danmachi/volumes/main/Volumen [04] • DanMachi.md
- lore/danmachi/volumes/main/Volumen [05] • DanMachi.md

Los archivos son de solo lectura. Se carga un volumen por vez, con paginación, índice de encabezados y búsqueda local. Las imágenes Base64 se ocultan solo en la vista previa; el Markdown no se reescribe.

No se usa PDF, wiki, web, catálogo JSON, fichas ni lotes de investigación para generar lore en esta entrega. No se extraen automáticamente fichas ni eventos del texto: esa fase necesita localizadores y revisión explícita, siempre contra estos Markdown.

El Volumen 2 conserva el estado PARTIAL / IN_PROGRESS: DMR-063 se integró, pero el cotejo lingüístico de las líneas 8801–8839 sigue bloqueado por falta del texto japonés autorizado. Esta rama no modifica ese volumen ni inventa contenido.

## Implementado en esta rama

- Centro de inicio como primera pantalla, con proyecto activo, recuentos y ruta guiada: universo, personajes, lugares, relaciones, sucesos, Atlas, novela y continuidad.
- Accesos para crear proyectos, abrir el gestor y recuperar proyectos existentes.
- Proyecto original de demostración Asteria extraído de app.js a src/demo-project.js.
- Biblioteca Markdown con carga por demanda, paginación, navegación por encabezados, búsqueda local y salida segura mediante textContent.
- Nuevos módulos start-center.js y volume-library.js. app.js sigue siendo grande; la extracción es un primer paso, no una modularización completa.
- Allowlist de Codespaces ampliada con los scripts del shell y las cinco rutas Markdown. El preview continúa privado y no expone el árbol completo.

## Estado de verificación

| Gate | Estado | Límite |
| --- | --- | --- |
| Test de la biblioteca | PASS · Validate WordWaifu #50122149885 | Manifiesto limitado a cinco .md, rutas válidas, bloqueo de rutas ajenas, parseo, paginación y búsqueda local. |
| Browser smoke Chromium | PASS · #50122149885 y #50122149839 | Inicio, Volumen 02, búsqueda, viewport de 390 px y regresiones de proyectos, almacenamiento y Atlas. |
| Preview privado / allowlist | PASS · Validate WordWaifu #50122149885 y Lore #50122149839 | Los scripts del shell y cinco rutas Markdown responden; una ruta de volumen no permitida sigue bloqueada. |
| Validación estructural | PASS · Validate WordWaifu #50122149885 | Orden de módulos, presencia de archivos y política de fuente Markdown comprobados. |
| Cuota real agotada | NOT_RUN | Una excepción simulada no prueba agotamiento de cuota del navegador. Requiere un perfil desechable y ejecución manual. |
| Windows 11 manual | NOT_RUN | Crear proyectos, snapshots, papelera, restauración, borrado y recarga requieren ejecución manual en un navegador Windows real. |
| Producción pública | NOT_VERIFIED | El preview Codespaces sigue siendo privado; no existe una URL pública de producción verificada. |

Las ejecuciones PASS anteriores corresponden al commit de código `2f3402ec43acf0e406d42056e719bce9b7de637b`:
- [Validate WordWaifu · #50122149885](https://github.com/jonhararagi/wordwaifu/actions/runs/50122149885)
- [DanMachi Lore and Retrieval Integrity · #50122149839](https://github.com/jonhararagi/wordwaifu/actions/runs/50122149839)

## Visión futura, todavía no terminada

- Migración gradual a TypeScript, React y Vite.
- Versión de escritorio con SQLite/Tauri.
- Continuity Guard causal global.
- Extracción de entidades/eventos desde Markdown con localizadores de línea y capítulo.
- Inspección visual manual en Windows, móviles, tablets y navegadores.
- Sincronización remota, IA opcional y publicación pública.

## Próximos pasos

1. Verificar CI contra el SHA exacto de la PR y corregir fallos.
2. Ejecutar el protocolo Windows 11 del plan WF-004-C.3 y registrar evidencias.
3. Probar cuota real en un perfil desechable o mantener NOT_RUN justificado.
4. Extraer controladores de proyectos, persistencia, navegación y Atlas de app.js de manera gradual con regresiones.
5. Crear un índice de Markdown con localizadores antes de generar estructuras narrativas.

No declarar WordWaifu terminado hasta cerrar almacenamiento manual, navegación integral y pruebas visuales.
