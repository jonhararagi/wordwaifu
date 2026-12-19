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

El registro de revisión por capítulo contiene ahora tres unidades con cobertura de fuente independiente:

| Capítulo | Líneas | Segmentos | Hallazgos respaldados | Candidatos de entidades | Aprobación humana |
|---|---:|---:|---:|---:|---|
| Capítulo 01 · Los Golpes de la Princesa de la Espada | 237–1114 | 4/4 | 8/8 | Pendientes en el registro | Pendiente |
| Capítulo 02 · El Entrenamiento del Toro y el Conejo | 1115–2362 | 5/5 | 10/10 | 25 | Pendiente |
| Capítulo 03 · Ataque Negro | 2363–3598 | 4/4 | 15/15 | 25 | Pendiente |

Documentos de reconstrucción:
- `docs/DMR-065_V03_CH01_RECONSTRUCTION.md`
- `docs/DMR-065_V03_CH02_RECONSTRUCTION.md`
- `docs/DMR-065_V03_CH03_RECONSTRUCTION.md`

El registro técnico `src/narrative-review-ledger.js` expone revisiones y auditorías independientes para los tres capítulos. La biblioteca de volúmenes consume el registro dinámicamente, por lo que presenta los nuevos segmentos sin mantener una lista paralela de capítulos. Cada botón de segmento conserva el salto a la línea original del Markdown.

Los 33 hallazgos de los tres capítulos tienen soporte textual, pero siguen pendientes de aprobación humana. Esta suma no representa porcentaje de canon extraído. Ninguno se ha transferido a fichas definitivas, Atlas, cronología o Continuity Guard.

### Capítulo 03 · control de interpretación

La fuente contiene dos imágenes Base64 en las líneas 2609 y 3597. Se conservaron como parte del Markdown; no se usaron para completar nombres ni para crear afirmaciones adicionales. Se mantienen sin resolver la identidad de la persona a la que aluden los atacantes, el propósito de la emboscada y la identidad de la mirada que Bell percibe hacia Babel. La frase incompleta de Aiz y la experiencia interior de Bell tampoco se completan por inferencia.

Volúmenes 04 y 05: el inventario estructural permanece disponible, pero su revisión narrativa escena por escena todavía no está completada.
