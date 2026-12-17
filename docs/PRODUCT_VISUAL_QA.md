# WordWaifu · Inspección visual y accesibilidad

Estado inicial: **PENDIENTE**. El browser smoke automatizado no sustituye esta inspección manual.

## Matriz de tamaños

| Perfil | Viewport de referencia | Revisiones |
| --- | --- | --- |
| Escritorio | 1366 × 768 | Navegación, paneles, scroll, densidad, foco y atajos |
| Portátil | 1280 × 720 | Sin desbordes horizontales ni controles cortados |
| Tablet vertical | 768 × 1024 | Navegación y paneles sin solapamiento |
| Móvil | 390 × 844 | Targets táctiles, formularios, tablas y lector Markdown |
| Móvil compacto | 360 × 800 | Sin scroll horizontal involuntario |

## Lista manual

- Recorrer Inicio → proyecto → Atlas → personajes → relaciones → cronología → historias → continuidad → biblioteca Markdown.
- Verificar títulos, descripciones y estado activo de navegación.
- Recorrer solo con teclado; revisar foco visible, orden lógico, Escape en diálogos y ausencia de trampas de foco.
- Revisar etiquetas accesibles, nombres de botones, mensajes `aria-live` y contraste.
- Probar zoom del navegador al 200 % y tamaño de fuente ampliado.
- Confirmar que los resultados del Cerebro documental abren el volumen y la línea correctos.
- Revisar que los paneles no bloqueen contenido y que no haya scroll horizontal a 360–390 px.

Registrar capturas con viewport y navegador visibles. Cada hallazgo debe indicar vista, tamaño, pasos, esperado, real y severidad. No declarar PASS sin evidencia.


## Cobertura automatizada añadida

El browser smoke recorre el panel documental y el Continuity Guard y mide desbordamiento horizontal del dock y de la vista de continuidad en 360 × 800, 390 × 844 y 768 × 1024. También verifica el lector en viewport móvil. Esas comprobaciones son regresiones automatizadas de layout, no aprobación visual manual.

El estado manual continúa **PENDIENTE** hasta revisar 1280 × 720, 1366 × 768, tablet y móvil en un navegador real, incluidos teclado, zoom al 200 %, contraste, lector de pantalla y orden del foco.
