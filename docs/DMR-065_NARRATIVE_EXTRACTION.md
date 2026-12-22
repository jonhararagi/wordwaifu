# DMR-065 · Inventario narrativo de los volúmenes 3, 4 y 5

## Objetivo de esta primera entrega

Construir un inventario reproducible, local y verificable de las unidades narrativas de los tres Markdown. La fuente primaria sigue siendo exclusivamente:

- `lore/danmachi/volumes/main/Volumen [03] • DanMachi.md`
- `lore/danmachi/volumes/main/Volumen [04] • DanMachi.md`
- `lore/danmachi/volumes/main/Volumen [05] • DanMachi.md`

Los archivos originales no se modifican. Cada análisis exige que el Git blob SHA coincida con `volume-library.js`; si no coincide, se cancela ese volumen y no se generan citas.

## Qué hace el inventario

- Detecta prólogos, capítulos y epílogos a partir de encabezados Markdown.
- Divide cada fuente en unidades con rango de líneas.
- Calcula líneas, palabras aproximadas, párrafos e imágenes Base64 por unidad.
- Propone menciones de nombres propios como candidatos pendientes de revisión.
- Adjunta localizadores con volumen, ruta, SHA y líneas.
- Analiza los tres volúmenes secuencialmente y comunica errores por separado.

## Qué no hace

La detección de nombres es heurística: puede omitir nombres, producir falsos positivos o confundir nombres de personas, lugares y organizaciones. No extrae ni confirma relaciones, conocimientos, habilidades, afiliaciones o acontecimientos como canon. Una coincidencia no es una afirmación narrativa. No se conecta a Internet ni requiere IA.

## Estados de cobertura

- `NOT_SCANNED`: fuente aún no procesada.
- `INVENTORY_GENERATED`: estructura y candidatos generados, pendientes de revisión.
- `SOURCE_REVIEWED`: la unidad fue leída íntegramente y contrastada con el Markdown; no equivale a aprobación humana.
- `REVIEWED`: una persona aprobó la revisión de la unidad y sus hallazgos.
- `SOURCE_BACKED`: cada dato aceptado tiene evidencia precisa y verificable en el Markdown.
- `PENDING_HUMAN_VALIDATION`: el soporte textual está registrado, pero todavía no se incorpora como canon.
- `INTEGRATED`: las entidades y afirmaciones aceptadas fueron vinculadas a personajes, Atlas, cronología y Continuity Guard.

La primera entrega solo puede alcanzar `INVENTORY_GENERATED`. No debe declararse cobertura narrativa completa ni asignarse un porcentaje de canon extraído.

## Próximas etapas

1. Completar la lectura fuente de cada unidad, sin saltar escenas ni contenido secundario.
2. Obtener aprobación humana de los datos marcados como `SOURCE_BACKED` antes de declararlos `REVIEWED`.
3. Clasificar los candidatos como personaje, lugar, organización, objeto, habilidad u otro sin completar nombres por inferencia.
4. Crear fichas y acontecimientos únicamente con evidencia revisada y aprobada.
5. Vincular relaciones, conocimiento y presencia a momentos narrativos documentados.
6. Integrar los registros aceptados en Atlas y Continuity Guard.
7. Ejecutar auditoría de cobertura por unidad y por categoría.

## Verificación

Ejecutar `node tests/test_narrative_extraction.cjs`. La prueba cubre segmentación, SHA, localizadores y la regla de que los candidatos no son canon.


## Avance documental · Volumen 03

El registro por capítulo contiene ahora cinco unidades con cobertura de fuente independiente:

| Capítulo | Líneas | Segmentos | Hallazgos respaldados | Candidatos de entidades | Aprobación humana |
|---|---:|---:|---:|---:|---|
| Capítulo 01 · Los Golpes de la Princesa de la Espada | 237–1114 | 4/4 | 8/8 | 10 | Pendiente |
| Capítulo 02 · El Entrenamiento del Toro y el Conejo | 1115–2362 | 5/5 | 10/10 | 25 | Pendiente |
| Capítulo 03 · Ataque Negro | 2363–3598 | 4/4 | 15/15 | 25 | Pendiente |
| Capítulo 04 · El Significado de una Aventura | 3599–5214 | 9/9 | 23/23 | 38 | Pendiente |
| Capítulo 05 · El Deseo de un Héroe | 5215–7267 | 9/9 | 27/27 | 49 | Pendiente |

Documentos de reconstrucción:
- `docs/DMR-065_V03_CH01_RECONSTRUCTION.md`
- `docs/DMR-065_V03_CH02_RECONSTRUCTION.md`
- `docs/DMR-065_V03_CH03_RECONSTRUCTION.md`
- `docs/DMR-065_V03_CH04_RECONSTRUCTION.md`
- `docs/DMR-065_V03_CH05_RECONSTRUCTION.md`

El ledger expone revisiones y auditorías independientes para los cinco capítulos. La biblioteca consume el registro dinámicamente y permite saltar a las líneas originales del Markdown.

Los 83 hallazgos de los cinco capítulos tienen soporte textual y siguen pendientes de aprobación humana. Los 147 registros de candidatos son conteos por capítulo, no necesariamente entidades únicas. Ninguno se transfirió a fichas definitivas, Atlas, cronología o Continuity Guard.

### Capítulo 05 · control de interpretación

La fuente cubre las líneas 5215–7267 e incluye epílogo y notas al pie finales. Los ocho encabezados `# × × ×` forman nueve segmentos contiguos. Las cinco imágenes Base64 de las líneas 6973, 7143, 7251, 7253 y 7255 se preservaron y no se utilizaron para completar información.

Se mantienen separados el testimonio de los cuatro Aventureros sobre el Minotauro en el noveno piso, la sospecha de Finn sobre una posible intervención divina y la escena de Bell enfrentándose a esa criatura. Lili se aleja para buscar ayuda y guía a Aiz; no se registra como abandono. La comparación con Argonauta es una interpretación de Tiona. Freya observa mediante el Espejo de Dios, pero sus interpretaciones sobre el alma de Bell no se convierten en habilidades. La lectura del Texto Sagrado contiene una ambigüedad entre rangos S y SS. El interludio informa que Bell alcanzó el nivel 2 tres días antes, tras aproximadamente un mes y 3001 monstruos derrotados.

El epílogo se registra como recuerdo de Bell con su abuelo y escena de recuperación en Babel. Las imágenes y notas al pie se conservan como elementos originales, no como acontecimientos adicionales.

Volumen 04: sus siete unidades (prólogo, capítulos 01–03, epílogo e historias cortas 01–02) cuentan con revisión integral de fuente. Volumen 05: inventario disponible, con revisión narrativa pendiente.


## Avance estructural · Volumen 04

Se verificó el Markdown `lore/danmachi/volumes/main/Volumen [04] • DanMachi.md`, blob `5068001027434fde88a3973f458c8f7e4550698d`, 4.594.251 bytes y 7.616 líneas. El mapa registra siete unidades: prólogo, tres capítulos principales, epílogo y dos historias cortas. Sus 29 separadores definen 36 segmentos contiguos entre las líneas 13 y 7616. Se preservaron 23 líneas de imágenes Base64 sin interpretarlas.

La cobertura del Volumen 04 permanece en estado `STRUCTURE_MAPPED_PENDING_SCENE_REVIEW`: todavía no hay hallazgos narrativos respaldados ni entidades aprobadas. La prueba `tests/test_dmr065_v04_structure.cjs` recalcula el blob SHA y audita encabezados, separadores, rangos e imágenes. Volumen 03 conserva sus cinco capítulos revisados desde la fuente; Volumen 05 permanece pendiente de revisión narrativa.


## Avance narrativo · Volumen 04 · Capítulo 01

- Fuente: `lore/danmachi/volumes/main/Volumen [04] • DanMachi.md`.
- Blob SHA: `5068001027434fde88a3973f458c8f7e4550698d`.
- Líneas: 181–1616.
- Segmentos leídos íntegramente: 4/4.
- Hallazgos respaldados: 24/24, todos pendientes de aprobación humana.
- Candidatos de entidades: 46 registros por capítulo, no necesariamente únicos.
- Estado: `SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION`.
- Reconstrucción: `docs/DMR-065_V04_CH01_RECONSTRUCTION.md`.

Se mantiene la discrepancia entre la estimación de Eina (alrededor de un mes) y la de Loki (un mes y medio). También se conserva la diferencia entre «Deseo del Héroe (Argonaut)» en el Estado y «Deseo Inquebrantable» en el pasaje de Hestia. La versión de Freya sobre las Amazonas y el Minotauro queda atribuida a ella, no elevada a hecho independiente. El mito de Argonaut no se convierte en identidad de Bell. No se crearon fichas, eventos, enlaces Atlas ni afirmaciones Continuity Guard.


## Avance narrativo · Volumen 04 · Capítulo 02

- Fuente: `lore/danmachi/volumes/main/Volumen [04] • DanMachi.md`.
- Blob SHA: `5068001027434fde88a3973f458c8f7e4550698d`.
- Líneas: 1617–2690.
- Separadores: 1775, 2331 y 2491.
- Segmentos leídos íntegramente: 4/4.
- Hallazgos respaldados: 26/26, todos pendientes de aprobación humana.
- Candidatos provisionales: 41.
- Estado: `SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION`.
- Reconstrucción: `docs/DMR-065_V04_CH02_RECONSTRUCTION.md`.

La escena final registra que Welf acepta avanzar con un contrato de herrero y Aventurero, ofrece reconstruir gratis el equipo y pide incorporarse al equipo de Bell. La petición queda sin respuesta en el límite del capítulo. No se afirma que ya se haya unido. Ryuu recomienda ampliar el grupo antes de entrar a los Pisos Intermedios, y el rechazo del grupo de Aventureros de nivel 2 se mantiene atribuido a su comportamiento en la taberna. Los nombres incompletos y la denominación incierta «Armadura de Conejo» permanecen sin normalizar.

No se crearon fichas, eventos, enlaces Atlas ni afirmaciones Continuity Guard.


## Avance narrativo · Volumen 04 · Capítulo 03

- Fuente: `lore/danmachi/volumes/main/Volumen [04] • DanMachi.md`.
- Blob SHA: `5068001027434fde88a3973f458c8f7e4550698d`.
- Líneas: 2691–5122.
- Separadores: 3151, 3345, 3609, 3927, 4113, 4271, 4317 y 5033.
- Segmentos leídos íntegramente: 9/9.
- Hallazgos respaldados: 39/39, todos pendientes de aprobación humana.
- Candidatos provisionales: 68.
- Estado: `SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION`.
- Reconstrucción: `docs/DMR-065_V04_CH03_RECONSTRUCTION.md`.

La revisión registra la incorporación de Welf al equipo, las batallas del piso 11, la manifestación de Argonaut como la interpreta Hestia, el interludio de la Familia Loki, el relato de Ryuu sobre Rakia y los Elfos y la explicación de Welf sobre el linaje Crosso y su rechazo a las Espadas Mágicas. El capítulo termina con la daga carmesí forjada a partir del Cuerno de Minotauro, llamada Ushiwakamaru.

Los relatos sobre Espíritus, la maldición Crosso y el pasado de Rakia se mantienen atribuidos a los personajes que los cuentan. La Gran Espada que Bell examina en el taller no se registra como adquirida. No se crearon fichas, eventos, enlaces Atlas ni afirmaciones Continuity Guard.


## Avance narrativo · Volumen 04 · Prólogo

- Fuente: `lore/danmachi/volumes/main/Volumen [04] • DanMachi.md`.
- Blob SHA: `5068001027434fde88a3973f458c8f7e4550698d`.
- Unidad: `Prólogo – El Chico más Rápido en las Calles`, líneas 13–180.
- Segmentos leídos íntegramente: 1/1.
- Hallazgos respaldados: 13/13, todos pendientes de aprobación humana.
- Candidatos provisionales: 10 registros; no son fichas definitivas ni necesariamente únicos.
- Estado: `SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION`.
- Reconstrucción: `docs/DMR-065_V04_PROLOGUE_RECONSTRUCTION.md`.

El prólogo reconstruye la inquietud del Gremio por los informes de Minotauros en los Pisos Superiores y la reacción de Eina al reencontrarse con Bell. Se conservan como atribuciones el informe reciente difundido por la Familia Loki, la explicación anterior sobre un accidente durante su regreso de una Expedición y las hipótesis de los Aventureros sobre cambios en el Calabozo. Bell comunica que alcanzó el nivel 2 tres días antes y que llevaba mes y medio como Aventurero; el dato se registra como declaración dentro de esta escena.

La única imagen Base64 del prólogo, línea 179, permanece en el Markdown original y se excluye de las referencias probatorias. No se crearon fichas de personaje, eventos, enlaces Atlas ni afirmaciones de Continuity Guard.


## Avance narrativo · Volumen 04 · Epílogo

- Fuente: lore/danmachi/volumes/main/Volumen [04] • DanMachi.md.
- Git Blob SHA: 5068001027434fde88a3973f458c8f7e4550698d.
- Unidad: Epílogo – La Siguiente Etapa, líneas 5123–5490.
- Separadores: 5233 y 5385.
- Segmentos leídos íntegramente: 3/3 (5123–5232, 5233–5384 y 5385–5490).
- Hallazgos respaldados: 24/24, todos pendientes de aprobación humana.
- Candidatos provisionales: 28 registros.
- Estado: SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION.
- Reconstrucción: docs/DMR-065_V04_EPILOGUE_RECONSTRUCTION.md.

La reconstrucción registra el contrato de Bell con Welf, el Estado mostrado diez días después del ascenso a nivel 2, la evaluación de Eina sobre el equipo y su requisito de Lana de Salamandra, la entrada a los Pisos Intermedios, el combate coordinado con Ushiwakamaru y la formación que Lili asigna al equipo. Se conservan como opiniones atribuidas el juicio de algunos clientes sobre Welf y la perspectiva de Bell sobre su valor. La advertencia de Lili sobre la fragilidad de la formación no se elimina por el entusiasmo final de los personajes.

Las imágenes Base64 de las líneas 5483, 5485, 5487 y 5489 permanecen intactas y no se utilizan como evidencia. No se crearon fichas, eventos, enlaces Atlas ni afirmaciones Continuity Guard.



## Avance narrativo · Volumen 04 · Historia Corta 01 · MisionxMision

- Fuente: lore/danmachi/volumes/main/Volumen [04] • DanMachi.md.
- Git Blob SHA: 5068001027434fde88a3973f458c8f7e4550698d.
- Unidad: Historia Corta 01 – MisionxMision, líneas 5491–6806.
- Separadores: 5565, 5629, 5767, 5975, 6103, 6243, 6393, 6617 y 6695.
- Segmentos leídos íntegramente: 10/10.
- Hallazgos respaldados: 41/41, todos pendientes de aprobación humana.
- Candidatos provisionales: 45.
- Estado: SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION.
- Reconstrucción: docs/DMR-065_V04_SHORT_STORY_01_RECONSTRUCTION.md.

La historia registra el encargo inicial de Naaza a Bell, la explicación de Lili sobre misiones oficiales y no oficiales, la búsqueda de Alas de Mariposa Azul en una Despensa del séptimo piso y el hallazgo de pociones diluidas como recompensa. La segunda parte revela el préstamo de la Familia Miach con Dian Cecht, el origen de Airgetlám y el trauma de Naaza. Bell acepta una segunda misión para recolectar huevos de monstruos en la Jungla de Theoro. El grupo desarrolla la Poción Dual con huevos y alas de Mariposa Azul y la vende a Dian Cecht, evitando el desalojo inmediato y pagando parte de la deuda.

Se conserva como estimación de Lili el posible valor de 9000 Varisu para las alas; la promesa de reembolso de Miach no se registra como ejecutada; la segunda negociación no se interpreta como cancelación total de la deuda. El reproche de Naaza a Miach y la explicación de la biología de los monstruos de superficie permanecen atribuidos a ella.

Las imágenes Base64 de las líneas 5901, 6379, 6391 y 6805 se preservan en el Markdown original y no aparecen en las referencias probatorias. No se crearon fichas, eventos, enlaces Atlas ni afirmaciones Continuity Guard.



## Avance narrativo · Volumen 04 · Historia Corta 02 · Una Campañilla para la Diosa

- Fuente: `lore/danmachi/volumes/main/Volumen [04] • DanMachi.md`.
- Git Blob SHA: `5068001027434fde88a3973f458c8f7e4550698d`.
- Unidad: Historia Corta 02, líneas 6807–7616.
- Separadores: 6919, 7047, 7231 y 7415.
- Segmentos leídos íntegramente: 5/5 (6807–6918, 6919–7046, 7047–7230, 7231–7414 y 7415–7616).
- Hallazgos respaldados: 24/24; 1 aprobado por revisión humana (`v04-short02-f01`) y 23 pendientes.
- Candidatos provisionales: 33 registros.
- Estado: `SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION`.
- Reconstrucción: `docs/DMR-065_V04_SHORT_STORY_02_RECONSTRUCTION.md`.

La historia sigue la primera exploración de Bell tras unirse a la Familia Hestia, su deseo de sorprender a Hestia con unas cintas nuevas y los malentendidos que surgen mientras ahorra para comprarlas. Hestia observa a Bell ante una tienda de armas y cree que quiere una daga de ocho millones de Varisu, pero después descubre que las cintas que ella había mirado son el verdadero regalo. El texto también presenta el trabajo de Hestia, la actualización del Estado de Bell, la visita de Miach y la explicación sobre el registro y rango de las Familias en el Gremio.

Se mantienen como pensamientos de Hestia sus sospechas sobre otra mujer y su reacción posesiva. La empleada semielfa solo ayuda a Bell a revisar el regalo; no es su destinataria. El precio de la daga no implica compra, y los valores del Estado se registran solo en la escena de actualización. La explicación administrativa y de impuestos queda atribuida a Miach. La imagen Base64 de la línea 7579 y las notas del traductor de las líneas 7581–7615 permanecen fuera de las evidencias.

No se crearon fichas definitivas, eventos de cronología, enlaces Atlas ni afirmaciones Continuity Guard. La afirmación `v04-short02-f01` fue aprobada expresamente el 2026-12-22. Las otras 23 afirmaciones siguen pendientes, al igual que la revisión de los 33 candidatos. La aprobación individual no crea fichas, eventos, enlaces Atlas ni afirmaciones Continuity Guard.
