# WordWaifu · Guía del Continuity Guard y del Cerebro documental

## Buscar una fuente desde cualquier vista

El panel **Cerebro documental · cinco Markdown** aparece en el shell. Escribí un personaje, lugar, frase o término y buscá. La consulta se realiza sobre los cinco archivos principales, uno por vez. Cada resultado muestra volumen, capítulo/sección y línea; al abrirlo, el lector navega al pasaje. Una búsqueda parcial identifica el archivo que no pudo leer y no se interpreta como prueba de ausencia.

## Registrar una afirmación

1. Abrí **Continuity Guard** desde la navegación principal.
2. Elegí tipo: orden de acontecimientos, conocimiento, presencia o relación.
3. Seleccioná solo IDs que ya existan en el universo activo.
4. Elegí uno de los cinco volúmenes o todos, buscá una frase y adjuntá una coincidencia.
5. Marcá **Confirmado** solo cuando el pasaje respalde la afirmación. Para ideas no verificadas, usá Hipótesis, Planeado o Desconocido.
6. Guardá la afirmación. Queda en `continuityAssertions` del proyecto y entra en export/import JSON.
7. Ejecutá la auditoría. El resultado puede ser PASS, WARN, FAIL o NOT_READY.

## Qué comprueba

- Orden de eventos y ciclos temporales.
- Conocimiento usado antes de que el personaje lo adquiera.
- Un personaje situado en lugares incompatibles para el mismo evento, momento y continuidad.
- Valores incompatibles para un mismo vínculo dirigido y momento.
- Existencia y forma de los IDs y localizadores documentales.

## Límites

El guard solo puede detectar conflictos representados en afirmaciones explícitas. No extrae automáticamente todo el lore de las novelas, no decide si una interpretación literaria es correcta y no reescribe el Markdown. Una búsqueda literal sirve para hallar evidencia; la persona que edita el canon debe registrar la afirmación y adjuntar la referencia adecuada.

## Almacenamiento

En **Proyectos**, el inspector de almacenamiento informa de la estimación del navegador y el estado de persistencia del origen. No llena el disco. La prueba manual real de cuota requiere un perfil desechable de Windows 11 y se mantiene separada de las pruebas automatizadas con fallos inyectados.
