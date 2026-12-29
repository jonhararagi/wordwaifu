# DMR-066 · Volumen 01 · Inventario Markdown y segmentación inicial

**Estado:** revisión de fuente completada en 8/8 unidades · validación humana pendiente  
**Continuidad:** `CONT-MAIN-LN`  
**Fuente única:** `lore/danmachi/volumes/main/Volumen [01] • DanMachi.md`

## Integridad de fuente

- Git Blob SHA-1 esperado y observado: `d2b3306b1661584d9a42d651f57dca8a6814b20b`.
- Tamaño: 4.025.426 bytes.
- Líneas numeradas en el archivo: 7.250.
- La operación JavaScript `split(/\\r?\\n/)` produce 7.251 elementos porque el archivo termina con un salto de línea; el inventario usa 7.250 como última línea fuente y no cita el elemento vacío.
- Imágenes Base64 incrustadas: 16. Se conservan en el Markdown y se excluyen del conteo de palabras y de las menciones candidatas.
- La fuente no se modificó.

## Hallazgo estructural corregido

El parser anterior solo reconocía encabezados Markdown. En V01, tres títulos de capítulo están escritos como líneas completas en negrita y no como encabezados `##`:

- Línea 178: `Capitulo 01 – El Mundo, Realidad y Aspiraciones.`
- Línea 2056: `Capítulo 03 - La Noche Antes del Despertar.`
- Línea 2512: `Capítulo 04 - Asi que quería convertirme en su fuerza.`

El extractor ahora combina encabezados Markdown con títulos de unidad en negrita que empiezan expresamente por «Capítulo», «Prólogo» o «Epílogo». La detección está acotada a líneas completas en negrita para no dividir el relato por menciones casuales dentro de los párrafos.

## Inventario de unidades

El bloque inicial de líneas 1–14 se conserva como material editorial/front-matter. A continuación se reconocen ocho unidades narrativas:

| Unidad | Líneas | Separadores internos | Segmentos | Palabras aprox. | Candidatos | Imágenes |
|---|---:|---:|---:|---:|---:|---:|
| Front-matter | 1–14 | 0 | 1 | 0 | 0 | 7 |
| Prólogo | 15–177 | 0 | 1 | 1.219 | 3 | 0 |
| Capítulo 01 · El Mundo, Realidad y Aspiraciones | 178–825 | 2 | 3 | 7.353 | 31 | 0 |
| Capítulo 02 · Y Entonces Corrí | 826–2055 | 4 | 5 | 10.813 | 27 | 0 |
| Capítulo 03 · La Noche Antes del Despertar | 2056–2511 | 2 | 3 | 3.724 | 10 | 0 |
| Capítulo 04 · Así que quería convertirme en su fuerza | 2512–3673 | 3 | 4 | 9.206 | 34 | 1 |
| Capítulo 05 · La Broma de la Diosa | 3674–5577 | 11 | 12 | 18.014 | 52 | 3 |
| Capítulo 06 · ¡Golpe de Pollo! | 5578–7105 | 6 | 7 | 11.775 | 27 | 4 |
| Epílogo · El Mito de la Familia | 7106–7250 | 0 | 1 | 1.281 | 6 | 1 |
| **Total narrativo** | **15–7250** | **28** | **36** | **63.385** | **190** | **9** |

Los recuentos de palabras de esta tabla usan el mismo método aproximado del inventario del programa: limpieza Markdown y conteo de unidades separadas por espacios. Los candidatos son menciones heurísticas y pueden incluir falsos positivos, variantes, epítetos o nombres incompletos. No representan entidades únicas ni fichas confirmadas.

El bloque front-matter agrega un segmento y siete imágenes; por eso el informe de extracción completo registra nueve unidades y 37 segmentos incluyendo ese bloque, frente a ocho unidades narrativas y 36 segmentos narrativos.

## Rangos de segmentos narrativos

Los separadores `× × ×` se conservan como fronteras de lectura y no se interpretan como capítulos nuevos.

- **Prólogo:** 15–177.
- **Capítulo 01:** 178–211, 212–785, 786–825.
- **Capítulo 02:** 826–1077, 1078–1383, 1384–1939, 1940–2013, 2014–2055.
- **Capítulo 03:** 2056–2149, 2150–2313, 2314–2511.
- **Capítulo 04:** 2512–2695, 2696–2957, 2958–3149, 3150–3673.
- **Capítulo 05:** 3674–3915, 3916–4073, 4074–4287, 4288–4433, 4434–4697, 4698–4869, 4870–5077, 5078–5233, 5234–5431, 5432–5491, 5492–5545, 5546–5577.
- **Capítulo 06:** 5578–5711, 5712–6601, 6602–6683, 6684–6795, 6796–6815, 6816–6913, 6914–7105.
- **Epílogo:** 7106–7250.

## Distribución de imágenes Base64

- Front-matter: líneas 1, 3, 5, 7, 9, 11 y 13.
- Capítulo 04: línea 3672.
- Capítulo 05: líneas 4000, 5032 y 5576.
- Capítulo 06: líneas 6774, 7100, 7102 y 7104.
- Epílogo: línea 7236.

Las imágenes se cuentan por su presencia en el Markdown; este inventario no atribuye identidades, acontecimientos ni detalles narrativos basados en su apariencia.

## Cambios de programa

- `src/narrative-extraction.js` reconoce títulos de capítulos en negrita y conserva la detección de encabezados Markdown.
- El análisis verifica el Git Blob SHA antes de producir referencias.
- El extractor secuencial incluye V01 y V03–V05. V02 permanece en su expediente específico DMR-063.
- Se separa `sourceLineCount` del número de elementos generado por `split` cuando existe una línea terminal vacía.
- `tests/test_narrative_extraction.cjs` valida SHA, los ocho rangos narrativos, 36 segmentos, 16 imágenes y los candidatos provisionales.
- La biblioteca presenta DMR-066 junto al inventario DMR-065. La reconstrucción manual del ledger sigue limitada a las unidades que ya tienen revisión de fuente registrada.

## Relación con el expediente histórico DMR-061

DMR-061 conserva su historial y sus resultados. Su matriz indica que parte de las pasadas se documentó con localizadores de páginas PDF y que el cotejo textual integral Markdown↔PDF seguía pendiente. Este DMR-066 no reutiliza páginas PDF como evidencia: vuelve a establecer la estructura directamente desde el Markdown y no da por transferidos hallazgos antiguos al nuevo registro.

## Primera reconstrucción fuente · Prólogo

El prólogo y los capítulos 01–06 ya pasaron de inventario estructural a revisión directa del texto:

| Unidad | Segmentos revisados | Hallazgos respaldados | Candidatos provisionales | Aprobaciones humanas |
|---|---:|---:|---:|---:|
| Prólogo · líneas 15–177 | 1/1 | 8/8 | 9 | 0/8 |
| Capítulo 01 · líneas 178–825 | 3/3 | 15/15 | 18 | 0/15 |
| Capítulo 02 · líneas 826–2055 | 5/5 | 22/22 | 23 | 0/22 |
| Capítulo 03 · líneas 2056–2511 | 3/3 | 15/15 | 15 | 0/15 |
| Capítulo 04 · líneas 2512–3673 | 4/4 | 23/23 | 23 | 0/23 |
| Capítulo 05 · líneas 3674–5577 | 12/12 | 29/29 | 28 | 0/29 |
| Capítulo 06 · líneas 5578–7105 | 7/7 | 27/27 | 27 | 0/27 |
| Epílogo · líneas 7106–7234 | 1/1 | 10/10 | 7 | 1/10 |
| **Total revisado** | **36/36** | **149/149** | **150 registros por unidad** | **1/149** |

Los 150 candidatos son entradas provisionales por unidad, no necesariamente entidades únicas. El ledger de WordWaifu ofrece las ocho unidades para revisión individual y enlaza cada segmento a su rango de líneas del Markdown.

Informes detallados:
- [DMR-066 · Reconstrucción del prólogo](DMR-066_V01_PROLOGUE_RECONSTRUCTION.md).
- [DMR-066 · Reconstrucción del Capítulo 01](DMR-066_V01_CH01_RECONSTRUCTION.md).
- [DMR-066 · Reconstrucción del Capítulo 02](DMR-066_V01_CH02_RECONSTRUCTION.md).
- [DMR-066 · Reconstrucción del Capítulo 03](DMR-066_V01_CH03_RECONSTRUCTION.md).
- [DMR-066 · Reconstrucción del Capítulo 04](DMR-066_V01_CH04_RECONSTRUCTION.md).
- [DMR-066 · Reconstrucción del Capítulo 05](DMR-066_V01_CH05_RECONSTRUCTION.md).
- [DMR-066 · Reconstrucción del Capítulo 06](DMR-066_V01_CH06_RECONSTRUCTION.md).
- [DMR-066 · Reconstrucción del Epílogo](DMR-066_V01_EPILOGUE_RECONSTRUCTION.md).

## Puerta de calidad y siguiente trabajo

Este documento acredita la estructura del volumen y la revisión de fuente del prólogo y del Capítulo 01; no acredita una lectura narrativa completa de V01 ni aprobación humana. No se han creado ni actualizado fichas de personajes, eventos, lugares, relaciones, cronología, Atlas o Continuity Guard.

Siguiente secuencia:

1. Continuar con el Epílogo, líneas 7106–7250, en lectura directa del Markdown y conservar el único segmento narrativo restante.
2. Redactar hallazgos concisos con referencias exactas; separar hechos, atribuciones, inferencias y dudas.
3. Comparar cada candidato con los IDs existentes antes de proponer fichas nuevas.
4. Solicitar validación humana antes de cualquier integración canónica.
5. Mantener la fuente y los datos ya existentes intactos.
