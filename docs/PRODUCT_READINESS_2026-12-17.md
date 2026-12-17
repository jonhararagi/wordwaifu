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

## Addendum de desarrollo · 2026-12-17 · integración en PR #239

### Estado por objetivo

- **Cerebro documental · PARTIAL:** búsqueda literal secuencial en los cinco Markdown principales, con localizadores a volumen, SHA de blob, capítulo/sección y línea. Las coincidencias no se transforman automáticamente en canon y no hay todavía extracción semántica controlada de entidades/eventos.
- **Modularización · PARTIAL:** la migración del grafo de relaciones heredado se extrajo de `app.js` hacia `src/project-workspace.js`. Persistencia, fichas de personajes y herramientas de historia ya contaban con módulos separados. Atlas, navegación y otros controladores centrales aún deben extraerse por etapas.
- **Continuity Guard · PARTIAL:** motor determinista para afirmaciones explícitas: ciclos de orden temporal, conocimiento adquirido después de su uso, presencia incompatible y valores relacionales contradictorios. Requiere procedencia Markdown válida; aún no está integrado en todos los módulos ni realiza extracción semántica automática.
- **Almacenamiento · NOT_RUN para cuota real:** se mantienen pruebas automatizadas de IndexedDB y recuperación existentes. La cuota real del navegador y el protocolo de snapshots/papelera en Windows 11 requieren ejecución manual.
- **Experiencia de producto · PARTIAL:** el índice incorpora estados accesibles, resultados navegables y adaptación móvil. No sustituye la inspección visual manual, lectores de pantalla ni validación en dispositivos físicos.
- **Distribución · NOT_VERIFIED:** Codespaces continúa como preview privado. No se habilita publicación pública en esta etapa.

### Gates manuales y de distribución

- `docs/WINDOWS_STORAGE_QA.md`: protocolo seguro de cuota real, snapshots, recuperación y papelera en Windows 11.
- `docs/PRODUCT_VISUAL_QA.md`: matriz de tamaños, navegación, accesibilidad y evidencias visuales.
- `docs/DEPLOYMENT_READINESS.md`: separación operativa entre preview privado y futura producción.
- Los PASS anteriores de PR #239 no se heredan: la CI debe ejecutarse sobre el nuevo HEAD y sus workflows deben terminar en success.
- Los cinco Markdown originales no se modifican en esta etapa. El Volumen 2 mantiene su estado `PARTIAL / IN_PROGRESS`.


## Addendum de integración de producto · etapa de cierre

### Funcionalidades conectadas en la aplicación

- **Cerebro documental compartido:** el panel `evidence-dock` aparece en el shell y se puede usar desde las vistas del proyecto; la selección actual puede preparar una búsqueda de contexto. Los resultados abren la biblioteca en el volumen y la línea exactos.
- **Biblioteca primaria:** búsqueda literal en los cinco Markdown, con ruta y SHA del blob esperado, capítulo/sección y línea. Las coincidencias no se convierten automáticamente en datos de canon ni reemplazan por sí solas los expedientes históricos.
- **Continuity Guard con interfaz:** nueva vista de navegación; formularios para orden de acontecimientos, conocimiento, presencia y relaciones. Las afirmaciones se guardan en `continuityAssertions` dentro del proyecto, se validan al importar y pueden eliminarse o volver a auditarse.
- **Atlas modularizado parcialmente:** reglas temporales y resolución de ubicación extraídas a `src/atlas-model.js`; el renderizador visual sigue en `app.js`.
- **Diagnóstico de almacenamiento:** el gestor local permite leer `navigator.storage.estimate()`, mostrar uso/cuota aproximados y estado de persistencia. Una acción independiente solicita persistencia al navegador.
- **Tolerancia a cuota:** el smoke inyecta un `QuotaExceededError` en la escritura de IndexedDB y verifica que la app informa del respaldo local, sin decir que IndexedDB guardó el cambio. Es una prueba de resiliencia simulada, no agotamiento físico.

### Estado de los seis objetivos

| Objetivo | Estado | Alcance real |
| --- | --- | --- |
| Cerebro documental | PARTIAL | La búsqueda con citas está compartida por las vistas. La extracción semántica revisada de todas las fichas/eventos desde Markdown aún no está completada. |
| Modularización | PARTIAL | Repository, workspace, Atlas temporal, personajes, historias y guard tienen módulos. Navegación, renderizadores y buena parte de la orquestación aún están en `app.js`. |
| Continuity Guard | PARTIAL / USABLE | Pantalla conectada al proyecto, cuatro tipos de afirmación y auditoría determinista. Requiere cargar afirmaciones verificadas y no infiere conocimiento automáticamente desde el texto. |
| Almacenamiento | AUTOMATED PARTIAL / WINDOWS NOT_RUN | Chromium cubre recuperación, snapshots, aislamiento de proyectos, papelera y restauración; también hay fault injection de cuota y visor de cuota estimada. Falta la cuota real y validación física en Windows 11. |
| Experiencia de producto | AUTOMATED PARTIAL / MANUAL PENDING | Browser smoke comprueba vistas, flujo documental y ausencia de scroll horizontal en 360, 390 y 768 px. Teclado, lector de pantalla, contraste y pantallas físicas requieren revisión manual. |
| Distribución | NOT_VERIFIED | Preview Codespaces privado y allowlist. No hay URL ni pipeline de producción aprobado. Publicar los cinco Markdown requiere revisión de derechos. |

### CI del HEAD vigente

Los PASS anteriores pertenecen a commits anteriores y no se heredan. La CI debe concluir en el SHA final de la rama. La prueba de cuota inyectada nunca debe etiquetarse como cuota real. El Volumen 2 conserva `PARTIAL / IN_PROGRESS` y no se edita.


## Dictamen de verificación integrada · HEAD `e254adfbd51ba9282fdcd072e7bc120bf7f65791`

**CI automatizada: PASS 2/2** sobre el mismo SHA:
- Validate WordWaifu #4431: https://github.com/jonhararagi/wordwaifu/actions/runs/50144928064
- DanMachi Lore and Retrieval Integrity #2539: https://github.com/jonhararagi/wordwaifu/actions/runs/50144928011

El browser smoke de Validate terminó en success e incluye:
- recuperación del proyecto desde respaldo local;
- búsqueda compartida de Bell Cranel en los cinco volúmenes y apertura de la cita en el lector;
- creación y auditoría de una afirmación temporal con referencia documental;
- comprobación de desbordamiento horizontal del dock y la vista de continuidad en 360×800, 390×844 y 768×1024;
- consulta de Storage Manager;
- fault injection de `QuotaExceededError`, que comprueba el fallback local sin declarar un guardado correcto en IndexedDB.

Las pruebas independientes de índice documental, Git blob SHA, Continuity Guard, Continuity Workbench, Atlas temporal, migración de relaciones, esquema de importación, biblioteca y allowlist también terminaron en success.

### Integridad de las fuentes

El índice calcula el Git blob SHA del texto UTF-8 descargado usando el encabezado Git `blob <bytes>\0` y lo compara con el manifiesto antes de analizar o emitir citas. Si el SHA no coincide, produce `SOURCE_BLOB_SHA_MISMATCH`, no crea coincidencias ni citas de ese archivo. La prueba incluye archivos alterados y búsquedas parciales.

Los cinco blobs del árbol Git siguen idénticos a los SHA originales. Ninguno de los cinco Markdown aparece en el diff de la PR. El Volumen 2 permanece `PARTIAL / IN_PROGRESS`; no se modifica su texto ni su dictamen lingüístico.

### Estado final honesto de los seis objetivos

| Objetivo | Estado | Cierre |
| --- | --- | --- |
| Cerebro documental | PARTIAL · núcleo integrado | Panel compartido en el shell, búsqueda literal de cinco fuentes, verificación SHA antes de citar y salto a línea. La conversión semántica/revisada de cada pasaje a fichas y acontecimientos de todos los módulos sigue pendiente; una coincidencia no se transforma automáticamente en canon. |
| Modularización | PARTIAL | Persistencia, esquema, workspace, Atlas temporal, índice, evidencia, Continuity Guard/Workbench, personajes e historias tienen fronteras de módulo. Renderizadores, navegación y gran parte de la orquestación de `app.js` siguen allí; no se realizó una reescritura masiva que pudiera romper compatibilidad. |
| Continuity Guard | USABLE · motor base | UI conectada, cuatro tipos de afirmaciones, referencias verificadas, persistencia en el proyecto y auditoría determinista. Solo detecta conflictos representados en afirmaciones explícitas; no extrae conocimiento automáticamente. |
| Almacenamiento | AUTOMATED PASS · WINDOWS NOT_RUN | CI cubre IndexedDB, snapshots, restauración, papelera, recuperación, borrado y fallo de escritura inyectado. El inspector lee cuota estimada y persistencia. No se forzó cuota real ni se ejecutó en el Windows 11 físico del usuario. |
| Experiencia de producto | AUTOMATED PASS · MANUAL PENDING | Browser smoke y medidas de scroll en móvil/tablet; la revisión visual manual, teclado, zoom, contraste y lector de pantalla en equipos reales permanece pendiente. |
| Distribución | NOT_VERIFIED | Preview privado con allowlist. No se configuró producción pública: falta elegir hosting/dominio, aprobar contenido/derechos y definir rollback. No se habilitó publicación automática ni se fusionó la PR. |

**Integración Git:** PR #239 continúa abierta, sin merge, base `main`, 37 commits por delante y 0 por detrás en el checkpoint verificado. `main` permanece en `441f09e18cb1458a503d3f3a668bc89d694cdfe5`.

Las pruebas manuales y el despliegue no se consideran completos por tener CI verde. Ejecutar el protocolo `docs/WINDOWS_STORAGE_QA.md` y la inspección `docs/PRODUCT_VISUAL_QA.md` en los equipos objetivo antes de declarar el producto terminado.
