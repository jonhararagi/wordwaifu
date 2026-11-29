## Addendum de continuidad DMR-063 — 2026-11-28 · Parte 6

Base de trabajo: `main` `ffd989c39ed9d9c076223bcb24c42f3a41b931ce`. Rama: `work/dmr-063-volume2-markdown-part4-2026-11-22`. PR: [#236](https://github.com/jonhararagi/wordwaifu/pull/236), abierta y sin fusionar.

- DMR-063 cubre ahora Partes 1–6. El Capítulo 05 «Reinicio» queda extraído desde la primera línea narrativa 6919 hasta 8795. El próximo punto narrativo es la línea **8797**, inicio del epílogo.
- Se amplían los nueve eventos ya existentes, sin duplicar IDs: muerte de los padres de Lili; emboscada de Ogros del piso 10; abandono de Bell; revelación Hobbit; conversación Eina/Hestia; captura por Gedo; traición de Kanu/Soma Familia; rescate/reconciliación; reencuentro y nuevo acuerdo.
- Se agrega el evento `EVT-DM-V02-EINA-REQUESTS-AIS-HELP-BELL-001`. Se crean las fichas `CHAR-GEDO` y `CHAR-KANU`, limitadas a lo expresado por la fuente.
- La procedencia `DMR-063-SRC-001` se añade a los registros ampliados; DMR-060 conserva sus localizadores PDF y no se usa para completar el Markdown. Continuidad `CONT-MAIN-LN`.
- Métricas calculadas desde catálogo y cronología: 258 registros activos (87 personajes, 82 fichas de eventos), 65 eventos de timeline, 28 IDs reservados, 263 relaciones explícitas y 59 referencias de lugar. Roster 63 y expedientes UI 93 continúan sin cambios.
- El Markdown original (blob `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`) permanece intacto. No se inspeccionaron imágenes/Base64 ni se cotejó la traducción española con japonés.
- El commit funcional inicial `4509d9b7d4fa7079947c419e1b2f716285baa2e1` mostró dos desajustes de verificación: los tests aún esperaban 64 eventos y el bloque generado de métricas no estaba sincronizado. Se corrigen en este cambio; los nuevos workflows deberán verificarse por su SHA exacto.
- El Volumen 2 permanece `PARTIAL / IN_PROGRESS`. No modificar `main`, no fusionar ni cerrar la PR sin autorización.

---

## Addendum de continuidad DMR-063 — 2026-11-24 · Parte 5

Base de trabajo: main ffd989c39ed9d9c076223bcb24c42f3a41b931ce. Rama: work/dmr-063-volume2-markdown-part4-2026-11-22. PR: [#236](https://github.com/jonhararagi/wordwaifu/pull/236), abierta y sin fusionar.

- DMR-063 cubre Partes 1–5: prólogo/Capítulo 01 (13–1391), Capítulo 02 (1395–3470), Capítulo 03 (3471–5575) y Capítulo 04 (5579–6913).
- Capítulo 05 comienza en 6917; primera línea narrativa pendiente 6919.
- Eventos nuevos: EVT-DM-V02-EINA-INVESTIGATES-SOMA-WINE-001 y EVT-DM-V02-AIS-CONFIRMS-LV6-STATUS-UPDATE-001.
- Se amplían sin duplicar IDs los eventos existentes del Grimorio/Firebolt, la compra de la poción de Mind a Naaza y la confrontación de Bell con quienes increpan a Lili.
- Se crea CHAR-NAAZA. Catálogo: 255 registros. Cronología: 64 eventos y 58 referencias de lugar.
- La confirmación de Lv.6 de Ais se mantiene separada del rumor anterior. El relato de Loki sobre el vino conserva atribución.
- Fuente exclusiva: blob Markdown 9b884520a3b5aa30d25b8b2dfc8721d54b52464e; CONT-MAIN-LN. No se modificó la fuente, no se inspeccionaron imágenes ni se cotejó la traducción con japonés.
- CI de esta revisión: pendiente de comprobar sobre el nuevo SHA. El PASS de Partes 1–4 no se extrapola.
- main no se modifica. No fusionar ni cerrar PR #236 sin autorización expresa.

---

# Addendum de continuidad DMR-063 — 2026-11-22

**Base de partida:** main en ffd989c39ed9d9c076223bcb24c42f3a41b931ce.  
**Resultado documental:** DMR-063 avanza desde el checkpoint 3687 hasta la última línea del Capítulo 03, 5575. Capítulo 04 inicia en 5577; primera línea narrativa pendiente 5579.

- Se amplían las fichas existentes de adquisición y prueba de Firebolt; no se duplican.
- Se agregan eventos individualizados de Freya y el libro, Lili y la Espada Mágica, y Ais/Riveria encontrando a Bell.
- DMR-060 sigue separado; DMR-063 solo usa el Markdown del repositorio en CONT-MAIN-LN.
- Volumen 2 sigue PARTIAL / IN_PROGRESS. Capítulo 04 y capítulos posteriores no se han procesado.
- **CI:** PASS sobre HEAD `887f4bda089dfa75ea6c1528b769ba62b19d35d0`: [Validate WordWaifu #45099349265](https://github.com/jonhararagi/wordwaifu/actions/runs/45099349265) y [DanMachi Lore and Retrieval Integrity #45099349289](https://github.com/jonhararagi/wordwaifu/actions/runs/45099349289). [PR #236](https://github.com/jonhararagi/wordwaifu/pull/236) sigue abierta/mergeable; main conserva su SHA base y no se fusionó.

---

# Auditoría de finalización de WordWaifu

# Addendum de reconciliación — 2026-11-19

**Base de referencia:** `main` en `f19207beda7a3e1619bdab7111e008dcc64603c1`.
Este addendum prevalece sobre las cifras y estados históricos del corte 2026-10-18 que sigue.

## Correcciones al diagnóstico anterior

1. **Persistencia automatizada:** WF-004-A.3 está documentada como DONE. La suite cubre escrituras IndexedDB lentas, fallback ante fallo de escritura inyectado y protección de importación cuando fallan IndexedDB y localStorage. Evidencia registrada: [CI #37963611180](https://github.com/jonhararagi/wordwaifu/actions/runs/37963611180). Por tanto, no corresponde clasificar la resiliencia automatizada como una implementación crítica ausente.
2. **Gates todavía abiertos:** cuota real del navegador y revisión manual en Windows 11 permanecen NOT_RUN. Una simulación de fallo no demuestra agotamiento real de cuota.
3. **Continuidad DMR-063:** el commit `f19207beda7a3e1619bdab7111e008dcc64603c1` ya integró la Parte 3 del Volumen 2, Capítulo 03, líneas Markdown 3471–3685. La próxima línea narrativa es 3687. La fila de inventario y el orden operativo de WORK_QUEUE se corrigen en esta iteración.
4. **Documentación histórica:** los snapshots fechados 2026-10-18 y los registros previos no se borran; se conservan como evidencia histórica. El estado vigente está en el snapshot 2026-11-19 de STATUS.md y ROADMAP.md.
5. **CI:** no se certifica CI para el SHA base `f19207b...` ni para esta rama hasta que GitHub Actions publique ejecuciones asociadas a los commits exactos de la PR.

## Dictamen corregido

El riesgo crítico inmediato identificado en la auditoría era de continuidad operativa/documental: el expediente DMR-063 ya había avanzado, pero WORK_QUEUE y sus metadatos todavía indicaban que el Capítulo 03 debía empezar en 3471. Se corrige a 3687. La persistencia automatizada ya tenía cobertura y evidencia histórica; solo quedan los gates manuales explícitamente separados.


**Fecha:** 2026-10-18  
**Base revisada:** `main`; grafo explícito expandido en main, con 49 relaciones registradas; la optimización lineal de Story Forge sigue en `d51990d5a54b70f2a161ec41acba15b59684bb1b`.

## Dictamen

WordWaifu tiene un núcleo funcional y automatizado, pero no está completo respecto de la visión maestra. **No se certifica todavía un 90% global**, porque la visión combina funciones técnicas, cobertura factual y pruebas manuales sin que existiera un denominador único y vigente. Contar archivos, fichas, líneas de código o tests como porcentajes equivalentes sería engañoso. Esta matriz separa evidencia funcional de objetivos parciales.

## Áreas y estado

| Área | Estado | Evidencia / limitación |
|---|---|---|
| Aplicación local offline-first | Implementada | HTML/CSS/JS, demo, atlas y módulos locales. El núcleo no exige API de IA. |
| Datos del proyecto | Implementada con gates pendientes | CRUD de personajes, lugares, eventos, organizaciones y relaciones; IndexedDB con respaldo local; import/export validado; snapshots y papelera con recuperación. CI cubre las rutas de regresión principales. |
| Atlas y búsqueda | Implementados, temporalidad parcial | Búsqueda y apertura contextual por identidad estable, marcadores, filtros y optimización de render. Falta demostrar una línea temporal arbitraria de presencias/rutas sin duplicar entidades. |
| Archivo de personajes / continuidades | Funcional, contenido parcial | Las etiquetas de continuidad están separadas y el archivo enlaza perfiles, hitos, claims y fuentes. No se da por completa una biografía cuyo localizador primario no se haya encontrado. |
| Catálogo mitológico | Funcional, expansión editorial pendiente | Datos y editor locales existen; pruebas verifican IDs, referencias, variedad de registros y representación de tradiciones americanas. Debe seguir registrando variantes, procedencia y adaptaciones como categorías distintas. |
| Poderes y habilidades | Funcional parcial | Hay catálogos y generador de propuestas con activación, precio, límites, evolución y consecuencias. Falta relacionar todos esos datos con escenas, portadores, pactos y consecuencias en el grafo canónico. |
| Story Forge | Implementado para esquema; selección de fase optimizada | Genera 1–500 capítulos en seis tramos, con finales alternativos, uso de campos de historia, protección de manuscritos y auditoría. La selección de fase/beat usa una pasada lineal. El runner CI midió medianas de 0,81/1,61/2,20 ms a 100/250/500 capítulos; son mediciones de Node en CI, no un benchmark de navegador. No genera por sí solo prosa literaria final. |
| Asistencia editorial | Implementada en modo manual | La microventana prepara prompts y permite copiar/abrir proveedor tras consentimiento. No automatiza la web externa ni envía la escritura automáticamente; el usuario revisa y pega resultados manualmente. |
| Continuity Guard | Parcial | Hay validaciones estructurales y separación temporal/por medio, pero no un ejecutor global que detecte todos los conflictos causales entre personajes, poderes, eventos y escenas. |
| Navegación interna de expedientes | Entregada parcialmente y probada | El smoke test cubre catálogo → Familia Astrea → arista explícita con continuidad/evidencia → claim fuente → atrás/adelante → perfil → fuentes → índice. Hay 20 aristas iniciales en `catalog.relationships`; sigue pendiente cubrir otras familias y cerrar el camino completo hasta cronología/evento. Las coincidencias por etiquetas continúan separadas como sugerencias. |
| DanMachi factual | En investigación; no completo | `catalog.json` contiene 48 registros, 67 IDs reservados, 100 documentos de apoyo y 20 aristas de relaciones para Astrea. Los 48 registros usan estados `draft`, `pending_verification`, `provisional`, `proposed_author_event`, `provisional_inference`, `provisional_reference_checked` o `source_checked_partial`; ninguno se marca como verificación completa. Cinco IDs de claims repetidos entre los lotes DMR-006 y DMR-012 se renumeraron, y el validador ahora detecta colisiones entre claims de `research/inbox/`. |
| Seguridad Markdown del visor | Prueba adversarial automatizada añadida | El smoke test sirve Markdown con `<script>`, enlaces `javascript:`/`data:` y enlace relativo fuera del corpus; comprueba que no se ejecute ni se convierta en navegación. Aún se recomienda auditoría de seguridad más amplia. |
| Cuota real / revisión humana | No verificados | Un error simulado de almacenamiento no prueba agotamiento real del navegador. La inspección visual manual en Windows 11 no se puede inferir a partir de Chromium headless. |
| Arquitectura futura | No es gate cerrado | TypeScript/React/Vite, Tauri/SQLite, mapa de gran escala y adaptadores opcionales son objetivos posteriores; no deben tratarse como si ya se hubieran entregado. |

## Evidencia de ejecución

- [Validate WordWaifu #39115277616](https://github.com/jonhararagi/wordwaifu/actions/runs/39115277616) — `success`, SHA `7784ba89cf5881ace541ec8de219cfb15051f3fd`; incluye test de navegador para abrir el claim de una relación explícita.\n- [DanMachi Lore and Retrieval Integrity #39115277539](https://github.com/jonhararagi/wordwaifu/actions/runs/39115277539) — `success`, mismo SHA; valida los 20 extremos y claims de la capa relacional.
- [Validate WordWaifu #39105158830](https://github.com/jonhararagi/wordwaifu/actions/runs/39105158830) — `success`, SHA con el motor Story Forge conectado `7860b5151999c92d7cd0233af68eaa26b40dba5d`.
- [DanMachi Lore and Retrieval Integrity #39108041733](https://github.com/jonhararagi/wordwaifu/actions/runs/39108041733) — `success`, mismo SHA; incluye validación de catálogo y navegación contextual.
- [DanMachi Lore and Retrieval Integrity #39105185544](https://github.com/jonhararagi/wordwaifu/actions/runs/39105185544) — `success`, SHA `095bc68a61e67e7813b307e0ec025309fc8d889f`.
- [Microventana narrativa, ya en main](https://github.com/jonhararagi/wordwaifu/commit/3710ef4c511006c771437ede39bd97e215b32f0f).
- [Story Forge conectado a la aplicación](https://github.com/jonhararagi/wordwaifu/commit/812007f22078e1e1affeec153819c17de8ef5acb).

Estos resultados acreditan las tareas que ejecutó cada workflow en su SHA; no se extrapolan a pruebas manuales o a exactitud factual de todas las fuentes de lore.

## Próximos gates de producto, por orden

1. **Extender navegación del canon:** ya hay 20 aristas explícitas para Astrea Familia con tipo, continuidad, periodo, evidencia y claim navegable. Ampliar a otras familias/personajes y cerrar miembro → Familia → deidad → acontecimiento → cronología, manteniendo la continuidad de adaptación separada de novela y pistas secundarias.
2. **Cobertura factual de DanMachi:** revisar cada registro y claim contra localizadores primarios; separar fuente oficial, wiki como pista, inferencia y AU; no promover estados sin evidencia.
3. **Canon temporal:** registrar presencias, afiliaciones y relaciones por evento/capítulo/época y probar los cambios sin duplicar identidades.
4. **Poderes, cartas, reliquias y elenco coral:** pasar de textos descriptivos a entidades relacionadas con portadores, pactos, escenas y consecuencias.
5. **Continuity Guard causal:** detectar enlaces rotos y conflictos de etapa/tiempo; explicar por qué se señala cada problema y permitir una resolución manual.
6. **Resistencia del almacenamiento y UX:** simular de forma explícita `QuotaExceededError` con rollback y mensaje claro; mantener separado ese test de la cuota real; realizar la revisión manual de Windows.

## Investigación técnica usada

- [GitHub Changelog — Node 20 ya no está disponible en GitHub Actions runners](https://github.blog/changelog/2026-09-23-node-20-is-no-longer-available-in-github-actions/).
- [GitHub Docs — uso seguro de Actions: fijar acciones a SHA completa](https://docs.github.com/en/actions/reference/security/secure-use).
- [MDN — IndexedDB: uso y transacciones](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB).
- [MDN — evento `complete` de IDBTransaction](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction/complete_event).
- [MDN — cuotas y criterios de expulsión del almacenamiento web](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria).
- [web.dev — Optimize long tasks](https://web.dev/articles/optimize-long-tasks).
- [Mozilla Bugzilla #1282407 — revocar Blob URL demasiado pronto puede romper descargas](https://bugzilla.mozilla.org/show_bug.cgi?id=1282407).

El registro de aplicación de esos patrones y sus límites está en [`docs/TECHNICAL_RESEARCH.md`](TECHNICAL_RESEARCH.md).

### Seguridad del visor Markdown

El visor nuevo procesa Markdown como texto y nodos DOM, no ejecuta el contenido como HTML; convierte enlaces locales solo a documentos `.md` dentro del corpus, rechaza los protocolos `javascript:` y `data:`, y abre enlaces externos únicamente con HTTP(S), `noopener` y `noreferrer`. Las referencias relativas se resuelven con `URL()` antes de comprobar origen y ruta. El test actual verifica la navegación positiva; una suite adversarial dedicada a payloads maliciosos y traversal sigue siendo un gate a añadir.

### Métrica de CPU antes de agregar paralelismo

La selección de fase de Story Forge antes consultaba de nuevo todos los capítulos por cada posición. El arreglo asigna fases y beats con un contador por fase. Benchmark informativo en GitHub Actions (Node/Ubuntu, nueve ejecuciones por tamaño): 100 capítulos, mediana 0,81 ms; 250, 1,61 ms; 500, 2,20 ms. Este resultado es una medición del runner, no una garantía cross-device ni evidencia de consumo eléctrico. Al no aparecer una carga pesada en este benchmark, la decisión actual es mantener este generador en CPU/hilo principal y no pagar la complejidad de worker/GPU sin evidencia de bloqueo.


## DMR-063 · Auditoría de Parte 7 · epílogo (2026-11-29)

**Resultado documental: PARTIAL**, con extracción narrativa del epílogo completada.

- Fuente Markdown: blob `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`, líneas 8797–8862.
- Texto narrativo revisado: líneas 8801–8839. El cierre incluye tres imágenes JPEG/Base64 en 8841, 8843 y 8845; su presencia fue registrada, pero no se realizó inspección visual.
- Reconciliación: se amplió el evento existente `EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001`, conservando DMR-060 y añadiendo DMR-063 como fuente independiente.
- Integridad: 258 registros de catálogo, 65 eventos cronológicos, 59 referencias de ubicación, 28 IDs reservados y 263 relaciones; IDs duplicados introducidos: 0.
- Traducción: no cotejada con japonés. No elevar la extracción de Markdown a verificación de traducción ni declarar el Volumen 2 completo.
- CI de esta revisión: debe verificarse sobre el HEAD resultante de la rama; no se anticipa un resultado.

