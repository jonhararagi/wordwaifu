# DMR-065 · Volumen 04 · Mapa estructural

## Identidad de la fuente

- Archivo: \`lore/danmachi/volumes/main/Volumen [04] • DanMachi.md\`
- Git Blob SHA: \`5068001027434fde88a3973f458c8f7e4550698d\`
- Tamaño registrado en el manifiesto: 4.594.251 bytes.
- Extensión: 7.616 líneas.
- Imágenes Base64: 23 líneas detectadas y preservadas sin interpretación.
- Estado: \`STRUCTURE_MAPPED_PENDING_SCENE_REVIEW\`.

El SHA del documento coincide con la entrada \`v04\` de \`src/volume-library.js\`. Los localizadores de este mapa solo son válidos para ese blob. Si cambia la fuente, la prueba estructural falla hasta que se vuelva a auditar.

## Unidades narrativas

| Unidad | Tipo | Líneas | Separadores | Segmentos |
|---|---|---:|---:|---:|
| Prólogo – El Chico más Rápido en las Calles | Prólogo | 13–180 | 0 | 1 |
| Capítulo 01 – Reunión de Dios | Capítulo | 181–1616 | 3 | 4 |
| Capítulo 02 – Cambiando de Ambiente, Relación Adicional | Capítulo | 1617–2690 | 3 | 4 |
| Capitulo 03 – El Secreto Oculto del Herrero | Capítulo | 2691–5122 | 8 | 9 |
| Epilogo – La Siguiente Etapa | Epílogo | 5123–5490 | 2 | 3 |
| Historia Corta 01 – MisionxMision | Historia corta | 5491–6806 | 9 | 10 |
| Historia Corta 02 – Una Campañilla para la Diosa | Historia corta | 6807–7616 | 4 | 5 |
| **Total** | **7 unidades** | **13–7616** | **29** | **36** |

Las líneas 1–12 contienen material de imagen/portada previo al prólogo y no se asignan a una unidad narrativa. Los rangos de las siete unidades son contiguos entre sí desde la línea 13 hasta la 7616.

## Separadores y rangos exactos

El separador Markdown \`# × × ×\` se conserva como primera línea del segmento que abre. Por eso, cada separador aparece como inicio del siguiente rango, no como una línea descartada.

### Prólogo
- 13–180

### Capítulo 01 · Reunión de Dios
- Separadores: 485, 827, 1429.
- Segmentos: 181–484, 485–826, 827–1428, 1429–1616.

### Capítulo 02 · Cambiando de Ambiente, Relación Adicional
- Separadores: 1775, 2331, 2491.
- Segmentos: 1617–1774, 1775–2330, 2331–2490, 2491–2690.

### Capitulo 03 · El Secreto Oculto del Herrero
- Separadores: 3151, 3345, 3609, 3927, 4113, 4271, 4317, 5033.
- Segmentos: 2691–3150, 3151–3344, 3345–3608, 3609–3926, 3927–4112, 4113–4270, 4271–4316, 4317–5032, 5033–5122.

### Epilogo · La Siguiente Etapa
- Separadores: 5233, 5385.
- Segmentos: 5123–5232, 5233–5384, 5385–5490.

### Historia Corta 01 · MisionxMision
- Separadores: 5565, 5629, 5767, 5975, 6103, 6243, 6393, 6617, 6695.
- Segmentos: 5491–5564, 5565–5628, 5629–5766, 5767–5974, 5975–6102, 6103–6242, 6243–6392, 6393–6616, 6617–6694, 6695–6806.

### Historia Corta 02 · Una Campañilla para la Diosa
- Separadores: 6919, 7047, 7231, 7415.
- Segmentos: 6807–6918, 6919–7046, 7047–7230, 7231–7414, 7415–7616.

## Elementos preservados

Se detectaron 23 líneas con imágenes Base64 en las posiciones 1, 3, 5, 7, 9, 11, 179, 671, 1615, 1893, 2689, 3091, 5013, 5121, 5483, 5485, 5487, 5489, 5901, 6379, 6391, 6805 y 7579.

Las imágenes no se decodificaron, describieron ni utilizaron como evidencia narrativa. El texto Markdown original permanece intacto.

## Límites de esta etapa

Este documento acredita la identidad del archivo, encabezados, separadores y cobertura de líneas. **No acredita lectura escena por escena, reconstrucción narrativa, hallazgos respaldados, candidatos de entidades ni aprobación humana.**

Estado de cada unidad: \`STRUCTURE_MAPPED_PENDING_SCENE_REVIEW\`.

| Control | Resultado |
|---|---:|
| Unidades delimitadas | 7/7 |
| Capítulos principales | 3 |
| Prólogo y epílogo | 2 |
| Historias cortas | 2 |
| Separadores verificados | 29/29 |
| Segmentos contiguos | 36/36 |
| Imágenes Base64 preservadas sin interpretación | 23/23 |
| Hallazgos narrativos registrados | 0 |
| Candidatos convertidos en entidades | 0 |
| Aprobación humana | Pendiente |
| Integración canónica / Atlas / cronología / Continuity Guard | 0 |

## Verificación automática

La prueba \`tests/test_dmr065_v04_structure.cjs\`:

1. Recalcula el Git Blob SHA a partir de los bytes originales.
2. Comprueba las 7 cabeceras y sus líneas de comienzo.
3. Comprueba los 29 separadores Markdown.
4. Verifica los 36 rangos, sin huecos ni solapamientos.
5. Confirma la presencia de 23 líneas Base64 sin extraer información de ellas.

Ejecutar: \`node tests/test_dmr065_v04_structure.cjs\`.

La prueba se incorpora al workflow \`Validate WordWaifu\`. La reconstrucción narrativa comenzará después, capítulo por capítulo, usando exclusivamente este Markdown como fuente primaria.
