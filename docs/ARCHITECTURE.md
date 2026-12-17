# Arquitectura inicial

## Principio

Una aplicación modular, local y centrada en datos. El mapa, las fichas, la cronología, los generadores y los documentos no deben mantener copias independientes de la misma información.

## Capas

1. **Interfaz:** navegación, mapa, paneles de fichas, formularios, buscador, timeline y Command Desk.
2. **Aplicación:** casos de uso como crear personaje, asignar ubicación, generar esquema, importar proyecto y validar continuidad.
3. **Dominio:** entidades, relaciones, reglas, cronología, generadores deterministas y validadores.
4. **Persistencia:** repositorio de datos local, migraciones de esquema, exportación/importación y copias de seguridad.
5. **Adaptadores opcionales:** mapas externos, IA, GitHub u otros servicios. Ningún adaptador opcional puede ser dependencia del núcleo.

## Módulos lógicos

- projects: proyectos y configuración.
- canon: entidades y relaciones canónicas.
- atlas: jerarquía geográfica, coordenadas esquemáticas, capas y navegación.
- characters: fichas y evolución.
- organizations: familias, gremios, reinos, órdenes y facciones.
- timeline: eventos, fechas, participantes y consecuencias.
- story: premisas, conflictos, arcos y subtramas.
- novel: volúmenes, capítulos, escenas y borradores.
- generators: plantillas, vocabularios, restricciones, semilla y procedencia.
- continuity: validaciones y reportes.
- media: archivos vinculados y metadatos de procedencia.
- commands: comandos locales registrados y respuestas deterministas.

## Persistencia inicial

El primer prototipo puede usar IndexedDB del navegador para guardar varios proyectos en el dispositivo. Debe incluir exportación e importación JSON desde el principio, ya que los datos del navegador no equivalen a una copia de seguridad.

Si se decide distribuir una aplicación de escritorio, evaluar SQLite y un directorio de proyecto con documentos Markdown y recursos visuales. No acoplar el dominio a IndexedDB: usar una interfaz de repositorio para poder cambiar el adaptador.

## Mapa

El mapa inicial es un mapa esquemático editable con puntos y regiones, no un GIS ni un mapa mundial generado automáticamente. Cada marcador apunta a un location_id; nunca contiene copias de fichas de personajes. El motor de mapas consulta Canon Core para mostrar información.

Los lugares deben admitir jerarquía: mundo → región → país → ciudad → distrito → edificio → habitación. No todos los niveles son obligatorios.

## Generación sin IA

Los generadores reciben configuración explícita, catálogos editables, reglas de compatibilidad, una semilla reproducible y el canon ya existente. Devuelven una propuesta y un reporte de decisiones. No escriben directamente sobre datos aprobados sin confirmación. Los fragmentos de texto proceden de plantillas identificables y editables.

## Comprobaciones de continuidad

Los validadores deben ser reglas deterministas y explicar cada hallazgo con las entidades afectadas. Separar:
- error estructural (ID inexistente, relación rota),
- conflicto temporal (dos ubicaciones incompatibles en la misma fecha),
- posible contradicción (edad o estado incompatible),
- advertencia de información incompleta,
- excepción aceptada por el autor.

No intentar inferir todos los errores literarios en la primera versión.

## Seguridad y robustez

- Validar JSON importado antes de modificar el proyecto.
- No ejecutar contenido importado como código.
- Limitar tamaño de imágenes y documentos en la interfaz.
- Confirmar eliminaciones y permitir exportación antes de operaciones destructivas.
- No guardar tokens ni claves de API en el proyecto.
- No enviar telemetría por defecto.

## Módulos incorporados · 2026-12-17

- `src/project-repository.js`: persistencia local IndexedDB, snapshots, papelera y respaldo local.
- `src/project-workspace.js`: migración/normalización del grafo de relaciones heredado, extraída de `app.js` conservando su comportamiento.
- `src/narrative-index.js`: búsqueda literal y secuencial de los cinco Markdown principales; cada coincidencia incluye volumen, ruta, SHA del blob, capítulo/sección y línea.
- `src/continuity-guard.js`: motor determinista para afirmaciones explícitas con fuente. Comprueba referencias, ciclos temporales, conocimiento posterior al uso, presencia incompatible y valores relacionales contradictorios.
- Personajes e historias siguen apoyándose en módulos existentes (`character-dossiers.js`, `character-archive.js`, `story-outline.js`, `story-forge.js`). La orquestación principal todavía permanece en `app.js`; la extracción de Atlas y los controladores centrales continúa pendiente.

### Límites del modelo documental

Una coincidencia textual es evidencia localizable, no una afirmación de canon por sí sola. El índice no genera fichas ni modifica los proyectos o los Markdown. El Continuity Guard evalúa afirmaciones declaradas explícitamente por el proyecto o por quien lo llama; sin afirmaciones registradas informa `NOT_READY`, nunca `PASS`. No sintetiza escenas ausentes ni mezcla continuidades.


## Módulos y fronteras añadidas · 2026-12-17

- `src/project-repository.js`: adaptador IndexedDB para varios proyectos, respaldo local, snapshots, papelera y recuperación.
- `src/project-workspace.js`: migración del grafo de relaciones heredado y valor por defecto para el registro de afirmaciones de continuidad.
- `src/atlas-model.js`: modelo puro de tiempo narrativo, ubicación vigente de cada personaje, consulta de personajes por lugar y recuentos por región. La vista y los handlers del mapa todavía están orquestados por `app.js`.
- `src/narrative-index.js`: búsqueda literal y secuencial limitada a los cinco Markdown principales; cada coincidencia lleva volumen, ruta, SHA esperado, capítulo, sección y línea.
- `src/evidence-dock.js`: acceso compartido a evidencia documental desde las vistas del producto.
- `src/continuity-guard.js` y `src/continuity-workbench.js`: motor determinista y pantalla para registrar afirmaciones con fuentes, guardarlas en el proyecto y auditar contradicciones.
- `src/storage-health.js`: lectura de uso/cuota estimada y estado de almacenamiento persistente del origen; la solicitud de persistencia requiere acción explícita.

Los módulos de personajes y narrativa continúan en `character-dossiers.js`, `character-archive.js`, `story-outline.js` y `story-forge.js`. La extracción es gradual: el shell, la navegación, renderizadores de Atlas y varios handlers todavía permanecen en `app.js`.

## Contrato de procedencia

El índice nuevo solo consulta los cinco archivos `lore/danmachi/volumes/main/Volumen [01-05] • DanMachi.md`. El match literal no es una afirmación canónica. Una afirmación `confirmed` exige al menos una referencia con path, blob SHA y líneas; hipótesis/planes se conservan separados. Los Markdown se mantienen de solo lectura.


## Integridad verificable del cerebro documental

`src/narrative-index.js` no confía solo en el SHA esperado que acompaña al resultado: vuelve a calcular el SHA-1 Git blob del contenido recibido, incluyendo el encabezado `blob <bytes>\0`, y lo compara con el manifiesto de los cinco Markdown antes de indexar líneas. La discrepancia bloquea la cita (`SOURCE_BLOB_SHA_MISMATCH`). Así, el localizador volumen/capítulo/sección/línea está ligado a un contenido concreto, no solo a una ruta.

La interfaz común `src/evidence-dock.js` conecta la consulta con el lector. El `ContinuityWorkbench` conserva los localizadores verificados junto con las afirmaciones del proyecto. El límite se mantiene explícito: el índice descubre coincidencias literales; la persona que edita el canon decide si el pasaje respalda una afirmación.

## Último gate automático · 2026-12-17

- Validate WordWaifu #4431: PASS.
- DanMachi Lore and Retrieval Integrity #2539: PASS.
- Ambos corresponden al mismo HEAD de la rama de PR #239, `e254adfbd51ba9282fdcd072e7bc120bf7f65791`.
- El diff de la PR no contiene ninguno de los cinco Markdown de fuente y los cinco Git blob SHA se mantienen idénticos.
- Cuota física, revisión visual/accesibilidad manual y despliegue público no forman parte de esos PASS y continúan como gates separados.
