## DMR-063 · Parte 10 · Auditoría final de integración — 2026-12-04

**PR #236:** abierta, no fusionada, `draft=false`, `mergeable=true`. Rama `work/dmr-063-volume2-markdown-part4-2026-11-22`. HEAD de implementación auditado antes de este addendum: `79da540764833309b0528936ab1e6f99c8bfc83f`. `main`: `ffd989c39ed9d9c076223bcb24c42f3a41b931ce`.

- **Comparación GitHub:** 82 commits adelante, 0 detrás; merge base idéntico a `main`. Diff de 47 archivos, 2.568 adiciones y 84 eliminaciones. Todos los nombres modificados pertenecen al corpus DanMachi, documentos de continuidad, fichas y catálogo/cronología, pruebas y workflow de integridad. El Markdown fuente original no figura entre los archivos modificados.
- **CI exacto sobre `79da540764833309b0528936ab1e6f99c8bfc83f`:** Validate WordWaifu push #4259 ([run 47281985650](https://github.com/jonhararagi/wordwaifu/actions/runs/47281985650)) — `completed/success`; Validate WordWaifu pull_request #4260 ([run 47281994276](https://github.com/jonhararagi/wordwaifu/actions/runs/47281994276)) — `completed/success`; DanMachi Lore and Retrieval Integrity #2491 ([run 47281994159](https://github.com/jonhararagi/wordwaifu/actions/runs/47281994159)) — `completed/success`.
- **Jobs/pasos:** los dos runs Validate tienen un job `validate`, 28 pasos cada uno, todos `completed/success`; DanMachi Lore tiene un job `Catalog, retrieval and browser smoke`, 29 pasos, todos `completed/success`, incluido `Test DMR-063 embedded JPEG and source integrity`. No se repitieron ejecuciones. La lista de combined status checks vino vacía y no se interpretó como PASS ni como fallo. La consulta de ejecuciones por SHA no mostró otra ejecución posterior que sustituyera estos tres resultados.
- **Métricas recalculadas directamente desde `catalog.json` y `eras-and-events.json`:** catálogo 258 registros: 87 `character`, 14 `deity_character` (categoría separada) y 82 `event`; cronología 65 eventos y 65 IDs únicos; 263 relaciones explícitas; 28 IDs reservados únicos; 109 documentos; 3 ubicaciones y 59 referencias de ubicación. Duplicados de IDs: 0 en registros del catálogo, reservas y cronología.
- **Protector de Jade:** `EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001` aparece una vez en catálogo y una vez en cronología. Se mantienen DMR-060 y DMR-063 como procedencias separadas. La ficha `OBJ-DM-BELL-JADE-WRIST-GUARD-001` conserva el localizador 8801–8839 como referencia contextual no concluyente; no se afirma una identidad no confirmada.
- **Fuente original:** `lore/danmachi/volumes/main/Volumen [02] • DanMachi.md` conserva el blob `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`, verificado idéntico en la rama y en `main`; 8.862 líneas. No fue modificado y no forma parte del diff.
- **Visual:** PASS para las tres imágenes JPEG/Base64 de las líneas 8841, 8843 y 8845; el test automatizado valida blob fuente, Base64 canónico, marcadores JPEG, dimensiones y reconstrucción/lectura. Esto no equivale a inspeccionar visualmente página por página los 246 folios del PDF.
- **Lingüística:** `LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE`. Falta el texto japonés narrativo autorizado, una edición identificable y un localizador verificable para cotejar las líneas 8801–8839. No se infieren equivalencias ni se reconstruye el original.
- **Reviews:** 0 reviews, 0 hilos de revisión y 0 comentarios generales; no hay observaciones bloqueantes registradas ni aprobaciones formales que declarar. La ausencia de comentarios no se presenta como aprobación.
- **Estado de contenido:** extracción del Markdown del Volumen 2 completada dentro del alcance DMR-063; el Volumen 2 permanece `PARTIAL / IN_PROGRESS` hasta resolver el cotejo japonés. La auditoría lingüística bloqueada no es un fallo de CI.
- **Protección de integración:** `main` conserva su SHA; no se fusionó ni cerró la PR, no se habilitó auto-merge ni se eliminaron ramas. El merge queda sujeto a autorización expresa del propietario del proyecto.

Este snapshot documenta el HEAD de implementación auditado (`79da540…`). El commit que incorpora estos addenda es documental y se valida por separado sobre su propio SHA.

El snapshot histórico anterior se conserva a continuación.

---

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

## Addendum de continuidad DMR-063 — 2026-11-22

Base de partida: main SHA ffd989c39ed9d9c076223bcb24c42f3a41b931ce. DMR-063 avanzó desde la línea 3687 hasta 5575 y cerró el Capítulo 03. Próximo punto narrativo: 5579, después del encabezado del Capítulo 04 en 5577. El Volumen 2 sigue PARTIAL / IN_PROGRESS. Validación PASS sobre HEAD `887f4bda089dfa75ea6c1528b769ba62b19d35d0`: [Validate WordWaifu #45099349265](https://github.com/jonhararagi/wordwaifu/actions/runs/45099349265) y [DanMachi Lore and Retrieval Integrity #45099349289](https://github.com/jonhararagi/wordwaifu/actions/runs/45099349289). [PR #236](https://github.com/jonhararagi/wordwaifu/pull/236) permanece abierta y mergeable; no integrada en main.

# Hoja de ruta

## Snapshot histórico — 2026-11-19

**Base de referencia:** `main` en `f19207beda7a3e1619bdab7111e008dcc64603c1`. Los snapshots 2026-10-18 que siguen son históricos y no describen por sí solos el estado actual.

| Área | Estado vigente | Evidencia y límite |
|---|---|---|
| Aplicación local offline-first | Implementada | Prototipo HTML/CSS/JS y módulos locales; no implica validación manual en todos los entornos. |
| Datos y persistencia | Implementados con gates manuales abiertos | IndexedDB, respaldo local, import/export, snapshots, papelera y recuperación. WF-004-A.3 automatizó pruebas de escrituras lentas, fallo inyectado y protección de importación; [CI #37963611180](https://github.com/jonhararagi/wordwaifu/actions/runs/37963611180). Cuota real y revisión Windows: NOT_RUN. |
| Atlas, canon y grafo | Parciales | Catálogo y relaciones explícitas existentes; faltan cobertura de otras familias y recorridos temporales/causales completos. |
| Story Forge | Implementado para planificación | Estructuras de 1–500 capítulos y pruebas/benchmark; no equivale a generación de prosa final. |
| Continuity Guard | Parcial | Validación estructural; motor causal global aún pendiente. |
| DanMachi V2 | PARTIAL / IN_PROGRESS | DMR-063 Partes 1–6; Capítulo 05 «Reinicio» cubierto en 6919–8795. Próximo punto narrativo: epílogo, línea 8797. PR #236 abierta, sin fusionar. |
| CI del checkpoint de referencia | No acreditado en esta auditoría | Los checks de SHA anteriores no se extrapolan a `f19207b...`; la PR de reconciliación debe aportar runs exactos. |

### Criterio de lectura

La resiliencia automatizada no debe volver a aparecer como implementación pendiente: WF-004-A.3 está documentada como DONE. Mantener separados los gates de cuota real, revisión manual de Windows y CI del SHA actual. No declarar un porcentaje global de finalización.

---


## Snapshot operativo — 2026-10-18

| Fase | Estado en `main` | Evidencia / bloqueo |
|---|---|---|
| 0 · Dirección y contrato | **Completa** | Visión maestra, contrato offline-first y criterios documentados. |
| 1 · Aplicación navegable | **Implementada, revisión manual parcial** | Atlas, catálogo y visor contextual; Playwright cubre Familia Astrea → Ryu → atrás/adelante → perfil de continuidad → retorno → fuentes → índice maestro. También se prueba contenido Markdown malicioso como texto inerte. |
| 2 · Datos y persistencia | **Implementada; bordes manuales pendientes** | CRUD, IndexedDB/respaldo local, import/export validado, snapshots, papelera/recuperación. No se ha agotado de forma verificada la cuota real de navegador. |
| 3 · Atlas temporal y grafo lore | **Parcial; primer grafo explícito entregado** | `catalog.json` incorpora 49 aristas explícitas entre Astrea, Hestia y la primera red de Familia Loki. El visor separa estas aristas de sugerencias por etiquetas y permite abrir el claim de respaldo. Falta cubrir el resto de familias y cerrar cadenas históricas completas. |
| 4 · Generadores locales | **Implementada en parte** | Story Forge optimizado a una pasada para 1–500 capítulos, con benchmark CI. Persistir poder/reliquia/carta con portador, pacto, escena/evento y evolución temporal sigue pendiente. |
| 5 · Historia y elenco coral | **Parcial** | El índice narrativo funciona y ya hay mapas parciales de Sword Oratoria 14 y del volumen principal 21 enlazados a sus sinopsis oficiales. No equivalen a resúmenes de los volúmenes completos; el manuscrito final sigue bajo control del autor y faltan secuencias de escenas con localizadores. |
| 6 · Continuity Guard | **Parcial** | Validación estructural y filtros de continuidad; falta comprobador causal global de anacronismos/contradicciones entre escenas, poderes y conocimiento. |
| 7 · Extensiones | **Futura/opcional** | React/TypeScript/Vite, escritorio y conectores de IA no forman parte de los gates cerrados del prototipo. |

### Evidencia reproducible

- [Validate WordWaifu #39108041754 — success](https://github.com/jonhararagi/wordwaifu/actions/runs/39108041754) — SHA `d51990d5...`.
- [DanMachi Lore and Retrieval Integrity #39108041733 — success](https://github.com/jonhararagi/wordwaifu/actions/runs/39108041733) — mismo SHA.
- Medianas del benchmark de Story Forge en ese runner: `100 = 0,81 ms`, `250 = 1,61 ms`, `500 = 2,20 ms`, 9 repeticiones por tamaño.
- Pruebas de navegador comprueban navegación contextual, seguridad del visor y render del atlas; no prueban revisión humana visual ni agotamiento real de almacenamiento.


## Snapshot operativo — 2026-10-18

| Fase | Estado observado en `main` | Evidencia / bloqueo |
|---|---|---|
| 0 · Dirección y contrato | **Completa** | Visión maestra, contrato offline-first, modelo inicial y criterios documentados. |
| 1 · Aplicación navegable | **Implementada, con validación manual parcial** | Atlas, tarjetas/paneles, catálogo y visor interno de expedientes. El test conserva contexto al pasar de Familia a Ryu, atrás/adelante, ficha de continuidad, retorno, fuentes e índice maestro. |
| 2 · Datos y persistencia | **Implementada; bordes manuales pendientes** | CRUD, IndexedDB/respaldo local, importación/exportación validada, snapshots, papelera y recuperación, con pruebas. La cuota real del navegador aún no se ha agotado en una prueba verificada. |
| 3 · Atlas temporal y grafo lore | **Parcial; aristas explícitas iniciales implementadas** | Hay 20 relaciones iniciales de Astrea con continuidad y evidencia enlazada. La lista por etiquetas sigue como descubrimiento secundario; falta el recorrido completo y la cobertura del resto del catálogo. |
| 4 · Generadores locales | **Parcial** | Catálogos y generadores de poderes/manifestaciones y Story Forge existen. Falta persistir e interconectar cada poder/reliquia/carta con portador, pacto, escena/evento y evolución temporal. |
| 5 · Historias y elenco coral | **Parcial** | Story Forge produce índices de 1–500 capítulos; la prosa final sigue siendo del autor y faltan objetivos/participación por secundario en el grafo de escenas. |
| 6 · Continuity Guard | **Parcial** | Hay validación estructural, fuentes/continuidades y comprobaciones de links/IDs; falta detección causal global de anacronismos/contradicciones entre escenas, poderes y conocimiento de personajes. |
| 7 · Extensiones | **Futura/opcional** | React/TypeScript/Vite, escritorio/Tauri y adaptadores externos no son gates del prototipo actual. |

### CI en el HEAD actual al momento de la auditoría

- [Validate WordWaifu #39106222211 — success, SHA `8ef2fb1...`](https://github.com/jonhararagi/wordwaifu/actions/runs/39106222211).
- [DanMachi Lore and Retrieval Integrity #39106222192 — success, SHA `8ef2fb1...`](https://github.com/jonhararagi/wordwaifu/actions/runs/39106222192).

CI valida las rutas de pruebas ejecutadas. No sustituye revisión humana visual, agotamiento de almacenamiento real ni verificación factual de todas las fichas.


## Snapshot operativo — 2026-10-18

La lista detallada posterior conserva los criterios históricos. Este bloque aclara el estado observado en `main`; no implica que las fases pendientes se hayan terminado.

| Fase | Estado real | Evidencia o bloqueo actual |
|---|---|---|
| 0 · Dirección y contrato | **COMPLETA** | Visión maestra, contrato offline-first, modelo canónico y criterios documentados. |
| 1 · MVP visual ejecutable | **IMPLEMENTADA; revisión manual parcial** | Atlas, mapa, marcadores, paneles, búsqueda y demo original se ejercitan por Playwright/Chromium CI. No equivale a revisión visual manual en Windows. |
| 2 · Canon local y persistencia | **Implementada; límite de cuota real pendiente** | CRUD de entidades y relaciones, repositorio IndexedDB/localStorage, snapshots, papelera, recuperación, importación/exportación y pruebas de regresión pasan en CI. La cuota real del navegador no se ha agotado en una prueba verificada. |
| 3 · Atlas temporal | **PARCIAL** | Existen marcadores, filtros, selector y datos temporales de demo; falta modelar libremente épocas/presencias y demostrar recorridos históricos completos sin duplicar entidades. |
| 4 · Generadores sin IA | **PARCIAL** | Existen generadores locales de poderes y propuestas narrativas. Faltan catálogos/plantillas más amplios, semilla reproducible general y cobertura de compatibilidad en todas las familias de entidades. |
| 5 · Historia y novela | **PARCIAL, mejorada** | Story Forge genera índices de 1–500 capítulos con progresión y finales; el editor mantiene manuscritos e importa/exporta Markdown. No escribe por sí solo el manuscrito completo ni convierte todas las escenas en aristas causales normalizadas. |
| 6 · Continuity Guard | **PARCIAL** | Hay validación estructural, filtros de continuidad y separación por medio/etapa. Falta un motor general que evalúe contradicciones temporales y causales entre eventos, escenas, personajes y poderes sin inventar datos. |
| 7 · Extensiones | **FUTURA/OPCIONAL** | La migración completa a TypeScript/React/Vite, escritorio/Tauri y mejoras visuales no son gates ya cerrados del prototipo actual. |

### Evidencia de CI reciente

- [Validate WordWaifu #39105188710 — success, SHA `fb8f4e80...`](https://github.com/jonhararagi/wordwaifu/actions/runs/39105188710).
- [Validate WordWaifu #39105158830 — success, SHA `7860b515...`](https://github.com/jonhararagi/wordwaifu/actions/runs/39105158830).
- [DanMachi Lore and Retrieval Integrity #39105158803 — success, SHA `7860b515...`](https://github.com/jonhararagi/wordwaifu/actions/runs/39105158803).
- [DanMachi Lore and Retrieval Integrity #39105185544 — success, SHA `095bc68a...`](https://github.com/jonhararagi/wordwaifu/actions/runs/39105185544).

Los resultados de CI prueban las rutas de test ejecutadas, no la cobertura factual completa de DanMachi, ni una comprobación visual humana, ni el agotamiento de almacenamiento real.


Estimaciones iniciales orientativas para un desarrollador con asistencia de herramientas; deben recalcularse después de inspeccionar cada entrega. No son promesas de fecha.

## Fase 0 — Dirección y contrato del producto
**Estimación:** 2–4 horas.
- [x] Definir el objetivo único.
- [x] Definir requisitos offline-first.
- [x] Definir el atlas como interfaz distintiva.
- [x] Definir modelo canónico inicial.
- [x] Definir fases y criterios generales.
- [x] Revisar la documentación y consolidar el registro de decisiones.

## Fase 1 — MVP visual ejecutable
**Estimación:** 1–2 días.
- Crear interfaz adaptable con navegación lateral y panel principal.
- Añadir un proyecto de demostración original.
- Renderizar un mapa esquemático con marcadores seleccionables.
- Mostrar paneles de lugar y personaje.
- Añadir buscador y filtros mínimos.
- Probar en navegador real.

**Gate:** un usuario puede abrir el proyecto demo, hacer clic en una ciudad, abrir un personaje relacionado y navegar entre ambos.

## Fase 2 — Canon local y persistencia
**Estimación:** 1–3 días.
- [x] CRUD de ubicaciones del atlas, con edición, movimiento y borrado seguro (WF-001-B; Chromium CI PASS).
- [x] CRUD básico de personajes y limpieza segura de referencias (WF-002-A; Chromium CI PASS).
- [x] CRUD básico de acontecimientos y limpieza segura de referencias (WF-002-B; Chromium CI #37927849547 PASS).
- [x] CRUD básico de organizaciones con referencias seguras (WF-002-C; Chromium CI #37936748101 PASS).
- [x] CRUD básico de relaciones canónicas con migración retrocompatible desde `characters[].relationships` (WF-003-A; Chromium CI #37951860214 PASS).
- [x] Repositorio desacoplado + IndexedDB integrado al ciclo de vida de la aplicación (WF-004-A.2; CI #37962660799 PASS). `localStorage` se conserva como respaldo/fallback.
- [x] Catálogo local por ID, creación de universo con identidad estable y cambio validado entre proyectos (WF-004-B.1.1; Chromium CI #37966133138 PASS).
- [x] Exportar/importar JSON con validación.
- [x] Búsqueda e índice maestro de referencias por IDs estables, incluida apertura contextual verificada.
- [x] Snapshots versionados, restauración protegida y copia previa a importación (WF-004-C.1; CI #38006355845 PASS).
- [x] Snapshot verificado antes de borrar entidades; límite de 25 por universo; borrado de universo informa y elimina sus snapshots (WF-004-C.2; CI #38008260869 PASS).
- [x] Papelera y recuperación de universos completos eliminados (WF-004-C.3; Chromium CI #38024310803 PASS_REAL).
- [x] WF-004-B.1.2: eliminación segura de proyectos y protección del proyecto activo (CI #37988482281 PASS).

**Gate:** reiniciar el navegador no pierde el proyecto y exportar/importar conserva las relaciones.

## Fase 3 — Atlas y presencia temporal
**Estimación:** 2–4 días.
- Jerarquía de ubicaciones.
- Capas y filtros.
- Presencias de personajes por evento/capítulo.
- Selector temporal.
- Paneles que consultan el canon compartido.

**Gate:** el mismo personaje aparece en diferentes lugares en distintos momentos sin duplicar su ficha.

## Fase 4 — Generadores sin IA
**Estimación:** 3–6 días.
- Catálogos editables de especies, rasgos, objetivos, defectos y trasfondos.
- Reglas de compatibilidad y plantillas narrativas.
- Semilla reproducible.
- Propuestas que requieren aprobación.
- Generadores de personajes, ciudades, facciones y conflictos.

**Gate:** resultados válidos, editables y reproducibles; las reglas incompatibles se detectan.

## Fase 5 — Historia y novela
**Estimación:** 3–7 días.
- Premisa, actos, arcos y subtramas.
- Volúmenes, capítulos y escenas.
- Editor Markdown local.
- Referencias a personajes, lugares y eventos.
- Exportación de manuscrito.

**Gate:** producir un esquema completo y un borrador organizado a partir de un proyecto existente.

## Fase 6 — Continuity Guard
**Estimación:** 2–5 días.
- Referencias rotas.
- Conflictos temporales de presencia.
- Entidades sin datos esenciales.
- Edad/estado temporal incoherente cuando existan datos suficientes.
- Reportes con explicación y resolución manual.

**Gate:** pruebas con contradicciones sembradas que el sistema detecta sin falsificar certeza.

## Fase 7 — Mejoras visuales y extensiones
- Mapas más avanzados, rutas, territorios y genealogías.
- Biblioteca visual y procedencia/licencias.
- Aplicación de escritorio opcional.
- Conector Git opcional.
- Adaptador de IA opcional, solo si se decide usarlo.

## Orden de prioridad

1. Datos canónicos confiables.
2. Atlas navegable.
3. Presencia temporal.
4. Fichas y relaciones.
5. Generadores por reglas.
6. Esquemas de historias y novelas.
7. Auditoría narrativa.
8. Extensiones visuales e IA opcional.

No saltar directamente a generadores masivos antes de demostrar que el canon y las relaciones sobreviven a la edición y a la recarga.

## Extensión consolidada de visión (objetivos posteriores, no funciones ya entregadas)

La especificación completa de estas capacidades está en [MASTER_VISION.md](MASTER_VISION.md). El gate básico del atlas y la persistencia activa están verificados en Chromium CI. El catálogo, el cambio validado entre universos y el borrado seguro pasaron Chromium CI #37988482281.

### Índice maestro multiverso
- Separar proyectos/universos por IDs estables.
- Buscar personajes, lugares, facciones, eventos, capítulos y referencias desde un índice global.
- Abrir tarjetas compactas y expedientes completos.
- Mantener procedencia y estado de verificación de datos importados.
- Gate: dos universos pueden tener entidades con nombres iguales sin mezclar registros ni relaciones.

### Atlas temporal, trayectorias y mapa de relaciones
- Añadir épocas configurables y estados históricos sin duplicar la identidad de cada personaje.
- Guardar presencias por intervalo, fecha, evento o capítulo.
- Añadir rutas habituales, encuentros, eventos críticos y último registro conocido, con filtros y leyenda configurable.
- Al seleccionar marcadores, abrir su evento, participantes, ubicación, fuente y consecuencias.
- Añadir una ficha de personaje con relaciones por época, intensidad, tipo, descripción y acontecimientos compartidos.
- Gate: cambiar de época modifica correctamente ubicaciones/estados y no borra relaciones o historia anterior.

### Generador de historias y lore
- Añadir perfiles editables de ADN narrativo y recetas de combinación.
- Permitir crear sinopsis, protagonista(s), elenco, reglas de mundo, facciones, conflictos, arcos, capítulos y escenas.
- Incluir perfiles de referencia a recursos narrativos generales; no copiar por defecto personajes, diálogos o tramas protegidas.
- Configurar género del protagonista, géneros narrativos y preferencias de romance/tono por proyecto.
- Mantener los resultados como propuestas hasta que el autor los apruebe.
- Gate: la propuesta se edita y se vincula al canon existente sin sobrescribir silenciosamente registros confirmados.

### Content Guard
- Clasificación a nivel de proyecto y etiquetas a nivel de capítulo/escena.
- Mostrar un indicador claro de contenido maduro/adulto y avisos antes de exportar.
- Permitir revisión manual y registro de por qué se asignó la clasificación.
- Gate: exportar muestra los avisos pertinentes; ninguna detección heurística se presenta como infalible ni garantiza aceptación por una plataforma externa.

### Recursos visuales y BotImagen
- WordWaifu puede almacenar una referencia/ruta a una ilustración y mostrar su miniatura.
- El diseñador visual, prompts de imagen, variaciones, biblioteca visual principal e importación/validación de assets pertenecen a BotImagen.
- Gate: integración mediante IDs/rutas/metadatos explícitos, sin duplicar el creador visual en WordWaifu.

### Dirección tecnológica
- Estabilizar primero el prototipo HTML/CSS/JavaScript.
- Planificar la migración gradual a TypeScript + React + Vite.
- Mantener una capa de persistencia intercambiable; IndexedDB para la aplicación web local y Tauri + SQLite como posibilidad futura de escritorio.
- Gate: migración sin pérdida del canon, relaciones ni capacidades de importar/exportar.



## Registro de implementación y continuidad (2026-10-09)

### WF-001-A — DONE
- Validador de importaciones y 8 pruebas de esquema.
- CI PASS: [ejecución #37888290629](https://github.com/jonhararagi/wordwaifu/actions/runs/37888290629).
- Rechazo seguro de importación inválida; smoke test del atlas.

### WF-001-B — DONE
- Edición de ubicaciones con ID estable, movimiento de marcadores con coordenadas SVG persistentes y borrado seguro.
- Al borrar, se reasignan ubicaciones hijas y se limpian referencias al lugar desde historiales/eventos.
- CI PASS_REAL: [ejecución #37922783841](https://github.com/jonhararagi/wordwaifu/actions/runs/37922783841).
- Referencia técnica contrastada para el mapeo de coordenadas SVG: [DeckSketchCanvas.tsx](https://github.com/SamuelGoldsmith/deck-doctors/blob/ba1c6c52ce17a7c3a822064e40352dc94b21066f/components/deck-estimate/DeckSketchCanvas.tsx). La implementación de WordWaifu es propia.

### WF-002-A — DONE
- CRUD básico de personajes: crear y editar datos esenciales sin cambiar el ID.
- Borrado con confirmación y limpieza selectiva de relaciones entrantes, referencias de ubicación y participantes en eventos.
- CI PASS_REAL: [ejecución #37925820239](https://github.com/jonhararagi/wordwaifu/actions/runs/37925820239), incluyendo Chromium, persistencia, export/import, edad desconocida renderizada correctamente y comprobación sin errores de página.

### WF-002-B — DONE
- CRUD básico de acontecimientos: crear, seleccionar, editar con ID estable y borrar con confirmación.
- Al editar, se sincronizan las referencias `event.locationIds` con `location.events`; al borrar, se elimina solo la referencia al evento borrado.
- CI PASS_REAL: [ejecución #37927849547](https://github.com/jonhararagi/wordwaifu/actions/runs/37927849547), con nueve pruebas de esquema, Chromium, persistencia, borrado selectivo y round-trip de export/import.
- Las primeras ejecuciones detectaron fixtures de prueba incompletos; se corrigieron. La última ejecución terminó en PASS.
- Pendiente fuera del gate CI: prueba manual en Windows 11.
- Siguiente tarea: WF-002-C, organizaciones con referencias seguras. TIMER: 3–5 horas iniciales.

Al cerrar cada tarea, sobrescribir `docs/DONE.md` con el punto de continuidad vigente.


### WF-002-C — DONE · Organizaciones
- Modelo `organizations` opcional con default vacío para proyectos anteriores; IDs de organización globalmente únicos.
- Validación de líderes y miembros contra personajes y sede contra lugares ya registrados.
- Vista nueva de organizaciones con búsqueda, detalle, creación, edición de ID estable y borrado confirmado sin cascada hacia personas o lugares.
- CI PASS_REAL: [ejecución #37936748101](https://github.com/jonhararagi/wordwaifu/actions/runs/37936748101), incluyó Chromium CRUD, persistencia, referencias y round-trip JSON.
- Investigación conceptual documentada en [TECHNICAL_RESEARCH.md](TECHNICAL_RESEARCH.md), sin reutilizar código de terceros.
- Siguiente tarea: WF-003-A, relaciones dedicadas. TIMER: 3–5 horas.


### WF-003-A — DONE · Relaciones canónicas entre personajes
- Añadida la colección raíz `relationships[]` y migración sin cambio de schemaVersion desde las listas locales por personaje.
- Relaciones enlazadas por IDs; auto-relaciones, endpoints inexistentes e IDs/pares-tipos duplicados se rechazan.
- CRUD desde la vista «Relaciones», con persistencia, round-trip, borrado confirmado y sincronización de la proyección antigua.
- Evidencia: [Chromium CI #37951860214 PASS](https://github.com/jonhararagi/wordwaifu/actions/runs/37951860214); 18 pruebas de esquema y smoke test completo.
- Siguiente: WF-004-A, repositorio local desacoplado + IndexedDB. TIMER: 4–6 horas.


### WF-004-A.1 — DONE · Adaptador aislado
- IndexedDB y respaldo local con migración, verificación del contenido, reparación ante divergencia y fallback.
- Evidencia: [CI #37961153186](https://github.com/jonhararagi/wordwaifu/actions/runs/37961153186).

### WF-004-A.2 — DONE · Integración de ProjectRepository en la aplicación
- Arranque asíncrono que bloquea interacciones hasta recuperar el proyecto activo.
- Guardados normales serializados; la copia local se actualiza de forma inmediata y las escrituras IndexedDB van en cola.
- La importación pasa validación y guardado antes de sustituir el estado activo.
- Chromium valida el registro IndexedDB, respaldo y recuperación sin copia local.
- Evidencia: [CI #37962660799 PASS](https://github.com/jonhararagi/wordwaifu/actions/runs/37962660799).
- Pendiente para cerrar WF-004-A completo: pruebas integradas de fallo de transacción/ráfaga y prueba manual Windows.
- Siguiente subtarea: WF-004-A.3, resiliencia integrada. TIMER: 2–4 horas.


### WF-004-A.3 — DONE · Resiliencia integrada
- La suite simula escrituras IndexedDB lentas consecutivas y comprueba que tanto IndexedDB como el respaldo terminan en el estado más reciente.
- Un fallo real inyectado al método de escritura del repositorio deja intacta la copia local y hace que el estado de interfaz describa el fallback.
- La importación no sustituye estado ni respaldo si fallan tanto IndexedDB como localStorage.
- El proyecto se sigue pudiendo exportar y validar desde memoria tras el fallo.
- Evidencia: [CI #37963611180 PASS](https://github.com/jonhararagi/wordwaifu/actions/runs/37963611180); 18 pruebas de esquema y smoke Chromium completo.
- WF-004-A queda cerrado a nivel de automatización. La validación manual en Windows se mantiene como NOT_RUN.
- Siguiente: WF-004-B.1, selector multiverso de proyectos. TIMER: 3–5 horas.


### WF-004-B.1.1 — DONE · Catálogo, creación y cambio entre universos
- `ProjectRepository.listProjects()` enumera proyectos por ID estable en IndexedDB e incorpora el respaldo local cuando un proyecto aún no aparece en la base de datos.
- `getProject(projectId)` y `activateProject(projectId)` permiten leer y activar por ID; la activación exige un registro existente y actualiza el puntero mediante transacción de metadatos.
- Nueva ventana «Proyectos» para abrir universos existentes y crear uno con nombre e ID propios.
- El proyecto anterior se guarda/verifica antes de cambiar; el candidato se valida y persiste antes de reemplazar el estado en memoria.
- Chromium CI PASS: [#37966133138](https://github.com/jonhararagi/wordwaifu/actions/runs/37966133138). Verifica creación, IDs únicos, cambio en ambos sentidos y que Asteria conserva sus cuatro personajes.
- El primer test detectó un selector DOM singular usado como colección; se corrigió y la última ejecución terminó en PASS.

### DMR-063 · Parte 8 — PARTIAL · auditoría visual completada, cotejo japonés bloqueado

- Se inspeccionaron las tres imágenes JPEG/Base64 del epílogo (Markdown lines 8841, 8843 y 8845); las tres son válidas. Sus contenidos, dimensiones y niveles de certeza quedaron registrados en el expediente DMR-063.
- Se añadió `tests/test_danmachi_dmr063_visual_assets.cjs` para proteger el blob original y validar Base64, estructura JPEG y dimensiones; el paso dedicado terminó en PASS. CI PASS sobre `1fafee59c11d6c7721a1b2f8b9e9f03306db8306`: [DanMachi Lore #2480](https://github.com/jonhararagi/wordwaifu/actions/runs/46290740505), [Validate WordWaifu #4233 (push)](https://github.com/jonhararagi/wordwaifu/actions/runs/46290735690) y [Validate WordWaifu #4234 (pull_request)](https://github.com/jonhararagi/wordwaifu/actions/runs/46290740463).
- El árbol Git de la rama de PR #236 y de `main` no contiene el texto japonés del Volumen 2. La cubierta visible en la tercera imagen no aporta el pasaje narrativo requerido.
- Auditoría visual de los tres recursos Markdown: PASS. Auditoría lingüística: `BLOCKED_SOURCE_UNAVAILABLE`. DMR-063 y Volumen 2 permanecen `PARTIAL / IN_PROGRESS`.
- Próximo gate: obtener una fuente japonesa autorizada y verificable del epílogo, con edición y localizador. No tocar `main` ni fusionar PR #236 sin autorización expresa.



## Auditoría final de integración · DMR-063 Parte 9 · 2026-12-04

**Estado remoto comprobado:** PR [#236](https://github.com/jonhararagi/wordwaifu/pull/236) abierta, sin fusionar; rama `work/dmr-063-volume2-markdown-part4-2026-11-22`; HEAD auditado `319f78bb9a150867c96afeda5770954f24d0e60e`; base `main` `ffd989c39ed9d9c076223bcb24c42f3a41b931ce`. Comparación GitHub: 77 commits adelante, 0 detrás; `mergeable=true` en la consulta de PR.

- **Cobertura:** Partes 1–8 preservadas. No se repitió extracción narrativa ni se modificó el Markdown fuente.
- **Fuente:** `lore/danmachi/volumes/main/Volumen [02] • DanMachi.md`, blob `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`; el árbol Git de la rama conserva ese blob. El archivo fuente permanece intacto.
- **Métricas recalculadas en el HEAD auditado:** 258 registros de catálogo; 87 registros de tipo `character` y 14 de tipo `deity_character` (categoría separada); 82 registros de tipo `event`; 65 eventos cronológicos con 65 IDs únicos; 263 relaciones explícitas; 28 IDs reservados únicos; 109 documentos; 3 ubicaciones y 59 referencias de ubicación. No hay IDs duplicados dentro de los registros del catálogo, dentro de las reservas ni dentro de la cronología. El evento `EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001` aparece una vez en catálogo y una vez en cronología.
- **Procedencia:** se conservan DMR-060 y DMR-063 como fuentes independientes del evento del Protector de Jade. La ficha `OBJ-DM-BELL-JADE-WRIST-GUARD-001` mantiene la mención del epílogo como referencia contextual no concluyente; no se afirma identidad por inferencia.
- **CI sobre HEAD `319f78bb9a150867c96afeda5770954f24d0e60e`:** DanMachi Lore and Retrieval Integrity #2488 [PASS](https://github.com/jonhararagi/wordwaifu/actions/runs/46588272045); Validate WordWaifu PR #4252 [PASS](https://github.com/jonhararagi/wordwaifu/actions/runs/46588272207); Validate WordWaifu Push #4251 [PASS](https://github.com/jonhararagi/wordwaifu/actions/runs/46588263118). Los tres jobs terminaron en success. El workflow de lore ejecutó con éxito el test dedicado de integridad JPEG/Base64.
- **Lingüística:** `LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE`. No se encontró en el árbol Git ni en el registro de fuentes el texto japonés autorizado/verificable correspondiente al epílogo. Falta el pasaje original japonés de las líneas traducidas 8801–8839, con edición y localizador. La cubierta japonesa de la línea 8845 no es el texto narrativo. No se inventó fuente ni se afirmó equivalencia.
- **Visual:** PASS para las tres imágenes JPEG incrustadas en las líneas 8841, 8843 y 8845. Se conserva el límite: no se inspeccionaron página por página los 246 folios del PDF; no declarar auditoría visual integral del PDF.
- **Alcance del diff:** cambios de continuidad y lore DanMachi, fichas relacionadas, catálogo/cronología, documentación DMR-063 y test dedicado/workflow. Sin cambios ajenos al alcance identificados en la comparación de la PR.
- **Integración:** no se modificó `main`; no se fusionó ni cerró la PR. La validación descrita corresponde al HEAD anterior a este addendum; cualquier commit documental posterior requiere sus propios checks.

**Dictamen de esta revisión:** integridad documental y CI PASS en el HEAD indicado; auditoría lingüística BLOCKED por fuente ausente. El volumen 2 conserva estado `PARTIAL / IN_PROGRESS` hasta el cotejo japonés. No fusionar sin autorización expresa.


## DMR-063 · Parte 12 · Auditoría de continuidad — 2026-12-06

**PR #236:** OPEN, no fusionada, draft=false, mergeable=true. Rama work/dmr-063-volume2-markdown-part4-2026-11-22. HEAD de entrada 9aabaf657340a9e9b9741d1a3fc18702bf330b87; main ffd989c39ed9d9c076223bcb24c42f3a41b931ce. GitHub compara 83 commits ahead, 0 behind; 47 archivos, 2.598 adiciones y 85 eliminaciones.

- **Fuente:** blob 9b884520a3b5aa30d25b8b2dfc8721d54b52464e, idéntico en rama y main, 8.862 líneas. La ruta Markdown no figura en el diff. No se tocó el texto original.
- **Cobertura verificada:** prólogo 13–74; Cap. 01 75–1391; Cap. 02 1395–3470; Cap. 03 3471–5575 (título dividido en encabezados 3471/3473); Cap. 04 encabezado 5577, narración 5579–6913; Cap. 05 encabezado 6917, narración 6919–8795; epílogo 8797–8862, narración 8801–8839.
- **Anexos:** JPEG/Base64 8841, 8843, 8845; notas 8849–8861. La auditoría visual de esos tres recursos permanece PASS.
- **Lengua:** subauditoría ortográfica superficial del español documentada, sin cambios en el original. Cotejo lingüístico japonés-español sigue BLOCKED_SOURCE_UNAVAILABLE por falta de fuente narrativa japonesa verificable.
- **CI del HEAD de entrada:** Validate push #4261 47349309360, Validate pull_request #4262 47349320798, DanMachi Lore #2492 47349320823: 3/3 completed/success. Los checks del nuevo commit documental deben verificarse por separado.
- **Dictamen:** trazabilidad/rangos PASS; revisión ortográfica de superficie PASS como identificación de hallazgos; cotejo japonés-español BLOCKED; Volumen 2 PARTIAL / IN_PROGRESS. No se ejecutó el merge: requiere autorización expresa.

## DMR-063 · Parte 13 · Hito de auditoría (2026-12-08)

**Hito completado sobre el HEAD de entrada** ff821d6f0eab04dacf471d4711e342da7686b410: PR #236 abierta, técnicamente integrable (mergeable=true, mergeable_state=clean), 84 commits ahead y 0 behind respecto de main ffd989c39ed9d9c076223bcb24c42f3a41b931ce.

**Validación:** Validate WordWaifu push #4263 [run 47613784961](https://github.com/jonhararagi/wordwaifu/actions/runs/47613784961), Validate WordWaifu pull_request #4264 [run 47613788840](https://github.com/jonhararagi/wordwaifu/actions/runs/47613788840) y DanMachi Lore #2493 [run 47613788817](https://github.com/jonhararagi/wordwaifu/actions/runs/47613788817): **3/3 PASS** en el mismo SHA.

**Integridad:** fuente narrativa original intacta (blob 9b884520a3b5aa30d25b8b2dfc8721d54b52464e, 8.862 líneas); tres JPEG del epílogo válidos; catálogo, cronología, relaciones, rutas y referencias sin regresiones nuevas detectadas. Conteos: 258 registros, 65 eventos cronológicos, 28 reservas, 263 relaciones, 109 documentos, 3 ubicaciones y 59 referencias.

**Puerta pendiente:** LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE. Se necesita el pasaje japonés autorizado de 8801–8839, con edición y localizador. Mantener Volumen 2 en **PARTIAL / IN_PROGRESS**; no marcar COMPLETED. La PR queda **READY FOR MERGE / AUTHORIZATION REQUIRED**. Este hito no autoriza ni ejecuta el merge. Los checks del nuevo commit documental de Parte 13 deben verificarse sobre su propio SHA.

## DMR-063 · Parte 13 · Estado remoto final previo a squash — 2026-12-08

### DMR-063 · Parte 13 · Actualización final de auditoría — 2026-12-08

**HEAD remoto auditado:** 4f8793aef5ba244a14adce84e2aa903c43345f71. Rama `work/dmr-063-volume2-markdown-part4-2026-11-22`; base `main` en `ffd989c39ed9d9c076223bcb24c42f3a41b931ce`; PR #236 OPEN, `draft=false`, `mergeable=true`, `mergeable_state=clean`, 85 commits ahead / 0 behind. El diff acumulado es de 47 archivos (2.831 adiciones y 85 eliminaciones).

**CI del HEAD exacto:** PASS (3/3).
- Validate WordWaifu (push) #4265: https://github.com/jonhararagi/wordwaifu/actions/runs/48018093618 — completed/success, SHA 4f8793aef5ba244a14adce84e2aa903c43345f71.
- Validate WordWaifu (pull_request) #4266: https://github.com/jonhararagi/wordwaifu/actions/runs/48018102791 — completed/success, SHA 4f8793aef5ba244a14adce84e2aa903c43345f71.
- DanMachi Lore and Retrieval Integrity #2494: https://github.com/jonhararagi/wordwaifu/actions/runs/48018102608 — completed/success, SHA 4f8793aef5ba244a14adce84e2aa903c43345f71; incluye el paso "Test DMR-063 embedded JPEG and source integrity" en success.

**Preservación de fuente:** Markdown original: blob 9b884520a3b5aa30d25b8b2dfc8721d54b52464e, 8.862 líneas; el blob es idéntico en main y en la rama, y el archivo no aparece entre los 47 archivos del diff.


**Integridad recalculada:** Catálogo: 258 registros (87 personajes, 14 deidades, 82 fichas de eventos); 28 IDs reservados; 263 relaciones; 109 documentos. Cronología: 65 eventos con 65 IDs únicos; 3 ubicaciones y 59 referencias. No se encontraron IDs duplicados, colisiones con IDs reservados, eventos ausentes del catálogo, extremos de relaciones inválidos, referencias de ubicación inválidas ni rutas documentales rotas. El evento EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001 aparece una vez en catálogo y una vez en cronología; se conservan las procedencias DMR-060 y DMR-063.

**Límite lingüístico:** `LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE`. Sigue faltando el texto narrativo japonés autorizado y verificable de las líneas españolas 8801–8839, con edición y localizador. No se valida la traducción ni se modifica el Markdown original. DMR-063 / Volumen 2 permanece `PARTIAL / IN_PROGRESS`, no `COMPLETED`.

**Autorización:** el usuario concedió autorización expresa para ejecutar el **squash merge** de la PR #236. Este addendum genera un nuevo HEAD documental; sus workflows deben pasar sobre ese SHA exacto antes de ejecutar la integración. En el momento de escribir esta nota, el merge aún no se ha ejecutado.

---

## DMR-063 · Parte 14 · Verificación posterior al squash — 2026-12-11

### Estado remoto definitivo

- PR [#236](https://github.com/jonhararagi/wordwaifu/pull/236): `CLOSED` y `MERGED`; `merged_at=2026-12-08T08:58:55Z`.
- SHA del squash: `f9c650c0d66451a231bcd1aa6684516d5b9c6ce9`. El campo `merge_commit_sha` de la PR coincide con ese SHA. El commit tiene un único padre, `ffd989c39ed9d9c076223bcb24c42f3a41b931ce`, y la rama `main` apunta exactamente al commit de squash; no se encontraron commits posteriores en `main` en esta auditoría.
- La PR registraba 86 commits y 47 archivos. El commit integrado los concentra en un único commit de un padre, consistente con el método squash.
- La rama original `work/dmr-063-volume2-markdown-part4-2026-11-22` sigue existiendo y conserva el HEAD `82c6e47db107a602dec3c27d3d2927a570550e99`, el mismo SHA que GitHub registraba como HEAD de la PR al fusionarla. No se eliminó ni se movió.
- La comparación posterior `main` contra esa rama muestra 86 commits ahead / 1 behind y estado diverged. Es la divergencia esperable al conservar una rama de trabajo integrada mediante squash; no indica una segunda modificación del contenido integrado ni justifica reescribir la rama. Se conserva sin force-push.

### CI posterior al merge

Ambos runs fueron iniciados por evento `push` en `main`, sobre el SHA exacto del squash, intento 1:

| Workflow | Run | SHA evaluado | Estado / conclusión | Finalización registrada (UTC) |
|---|---:|---|---|---|
| Validate WordWaifu | [#4269 · 48024741055](https://github.com/jonhararagi/wordwaifu/actions/runs/48024741055) | `f9c650c0d66451a231bcd1aa6684516d5b9c6ce9` | `completed / success` | 2026-12-08 09:00:08 |
| DanMachi Lore and Retrieval Integrity | [#2496 · 48024741111](https://github.com/jonhararagi/wordwaifu/actions/runs/48024741111) | `f9c650c0d66451a231bcd1aa6684516d5b9c6ce9` | `completed / success` | 2026-12-08 09:00:34 |

- Validate WordWaifu: job `validate`, 28 pasos; todos `completed / success`.
- DanMachi Lore: job `Catalog, retrieval and browser smoke`, 29 pasos; todos `completed / success`. Incluye `Test DMR-063 embedded JPEG and source integrity` y `Validate catalog and links` en success.

**POST_MERGE_CI: PASS 2/2.** No se repitieron workflows ya exitosos.

### Integridad de la fuente original

- `lore/danmachi/volumes/main/Volumen [02] • DanMachi.md`: blob `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`, 8.862 líneas.
- El blob de `main` coincide exactamente con el SHA original. La ruta no aparece entre los 47 archivos integrados por la PR #236. No se reconstruyó, copió ni editó el Markdown narrativo.
- Los tres recursos JPEG/Base64 del epílogo permanecen cubiertos por el test dedicado de integridad, ejecutado con éxito en el run de DanMachi Lore.

### Catálogo, cronología y referencias recalculados en main

| Elemento | Resultado |
|---|---:|
| Registros del catálogo | 258 |
| Personajes (`character`) | 87 |
| Deidades (`deity_character`) | 14 |
| Fichas de eventos (`event`) | 82 |
| Eventos únicos en cronología | 65 |
| IDs reservados | 28 |
| Relaciones | 263 |
| Documentos registrados | 109 |
| Ubicaciones | 3 |
| Referencias de ubicación | 59 |

Comprobaciones estructurales sobre los JSON actuales y el árbol Git de `main`:

- IDs duplicados en registros, IDs reservados, relaciones y eventos cronológicos: 0.
- Colisiones entre IDs de registros e IDs reservados: 0.
- Extremos `from` / `to` de relaciones sin registro destino: 0.
- Eventos cronológicos sin registro de catálogo: 0.
- Rutas ausentes de registros, documentos y fichas de evento: 0.
- Referencias de ubicación que apuntan a una ubicación inexistente: 0.
- `EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001`: una entrada en catálogo y una en cronología. Mantiene las procedencias independientes DMR-060 y DMR-063; la referencia del epílogo sigue siendo contextual y no concluyente.

### Límite lingüístico y estado global

`LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE`

Sigue faltando el texto narrativo japonés autorizado y verificable correspondiente a las líneas españolas 8801–8839, acompañado de edición identificable y localizador exacto. El registro de fuentes versionado mantiene DMR-063 como transcripción de una traducción española privada sin cotejo con japonés; el árbol Git no contiene el pasaje japonés. La cubierta japonesa incluida como imagen en la línea 8845 no sustituye el texto narrativo.

No reconstruir japonés desde el español, no usar traducción inversa, wikis o transcripciones no autorizadas, ni declarar fidelidad lingüística sin evidencia primaria. El desbloqueo requiere obtener el pasaje japonés autorizado, documentar edición/volumen y páginas o localizador verificable, y recién entonces realizar cotejo línea por línea.

### Dictamen Parte 14

- Extracción documental DMR-063 Partes 1–8: **integrada en main**; fase de integración documental cerrada.
- CI posterior al squash: **PASS 2/2** sobre el SHA de squash.
- Integridad del Markdown original: **PASS**.
- Catálogo y cronología: **PASS** con los conteos y controles anteriores.
- Continuidad documental: este addendum actualiza y supersede los snapshots anteriores que describían la PR #236 como abierta o pendiente; esos textos quedan preservados como historial de sus fechas.
- Auditoría lingüística: **BLOCKED_SOURCE_UNAVAILABLE**.
- Volumen 2: **PARTIAL / IN_PROGRESS**, no `COMPLETED`.

No reabrir ni repetir las Partes 1–8. La siguiente prioridad es desbloquear el cotejo lingüístico con la fuente japonesa autorizada. Cualquier modificación de esta actualización documental se valida en su propio HEAD; este addendum no cambia `main` ni altera el Markdown narrativo original.


### Siguiente prioridad

Desbloquear la auditoría lingüística mediante una fuente japonesa primaria autorizada del pasaje 8801–8839, con edición y localizador. No iniciar otra extracción narrativa mientras el impedimento sea exclusivamente la ausencia de esa fuente.

