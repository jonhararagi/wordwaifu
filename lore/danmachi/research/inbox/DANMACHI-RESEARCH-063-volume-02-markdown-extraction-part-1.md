---
id: DANMACHI-RESEARCH-063
universe: danmachi
type: source_extraction
status: source_checked_translation_unverified
continuity_scope: CONT-MAIN-LN
source_refs:
  - DMR-063-SRC-001
tags: [volume-02, markdown-only, parts-1-8, Bell, Eina, Liliruca, Ryuu, Ant Killer, Spartoi, Udaeus]
---
# DANMACHI-RESEARCH-063 — Volumen 2: extracción Markdown, Partes 1–8

## Alcance y método

- **Repositorio:** `jonhararagi/wordwaifu`, rama `main`.
- **Fuente exclusiva:** `lore/danmachi/volumes/main/Volumen [02] • DanMachi.md`.
- **Blob Git de la fuente al inicio:** `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`.
- **Checkpoint inicial de main:** `338f79f0bde5495bf57df72e53dbaba782291dd3`.
- **Localizador:** líneas Markdown 13–1391.
- **Límite de la Parte 1:** prólogo y Capítulo 01, líneas 13–1391; se detuvo antes del encabezado de Capítulo 02 (línea 1395). La Parte 2 de este expediente procesa ese capítulo, líneas 1395–3470.
- **Regla de fuente:** se leyó el texto del blob Markdown; las líneas que contienen imágenes incrustadas/Base64 no se inspeccionaron ni se usaron. No se consultaron PDF, imágenes, sitios externos ni otras continuidades.
- **Reserva:** la traducción que contiene el Markdown no ha sido cotejada con el original japonés. Este expediente demuestra lo que expresa el Markdown del proyecto, no la fidelidad de la traducción frente al original.
- **Continuidad:** toda integración narrativa nueva de esta tanda se etiqueta `CONT-MAIN-LN`. No se importan hechos de `CONT-GAME`, `CONT-AR`, `CONT-SECONDARY` o `CONT-AU`.

## Bloque narrativo

### Prólogo — Las Burlas de los Débiles · líneas 13–73

El prólogo describe a los Ayudantes como no combatientes que recuperan Piedras Mágicas y botín y los transportan de forma segura a la superficie, además de asumir tareas de apoyo. El narrador relata desprecio, insultos y violencia de algunos aventureros hacia quienes cargan el equipaje; recuerda el dicho de que los Ayudantes son «héroes anónimos», pero cuestiona que los aventureros valoren realmente su trabajo.

- **Identidad del narrador:** Pendiente. Las líneas procesadas no lo nombran.
- **Regla:** no asignar al narrador la identidad de Liliruca ni de otro personaje por inferencia.

### Capítulo 01 — Tras el Encuentro, un Ayudante · líneas 75–1391

#### Combate en el séptimo piso · líneas 75–173

Bell combate a una Ant Killer en una Habitación del séptimo piso. El texto describe su caparazón duro, cuatro garras en el brazo delantero y la emisión de una señal hormonal que atrae a otras Ant Killers cuando está en peligro. Bell corta una garra y remata al monstruo atravesándole la cabeza con la Daga de Hestia; recupera la Piedra Mágica y continúa explorando.

- **Integración:** nueva ficha `MON-DM-ANT-KILLER-001`; nuevo evento `EVT-DM-V02-BELL-DEFEATS-ANT-KILLER-001`.
- **Reutilización:** Bell (`DM-CHAR-BELL`), Daga de Hestia (`OBJ-DM-HESTIA-DAGGER-001`) y Dungeon (`LOC-DUNGEON`).

#### Bell informa a Eina · líneas 181–393

Eina reprende a Bell por haber avanzado hasta el séptimo piso y le pide ver el Estado grabado en su espalda. La transcripción muestra Lv.1: Fuerza E403, Resistencia H199, Destreza E412, Agilidad D521 y Magia I0. Eina no consigue leer el contenido de las ventanas de Magia y Habilidades, que Hestia había protegido mediante su propio sistema de escritura.

- **Integración:** se añade este snapshot temporal a la ficha de Bell y se conserva la frontera de conocimiento: Eina lee los atributos, pero no los textos protegidos de Magia/Habilidades.
- **No sobrescribir:** otros snapshots de Bell ya existentes; este es un momento distinto.

#### Compras en Babel · líneas 397–1045

Eina lleva a Bell a Babel para comprar equipo y explica funciones del edificio, locales de Hephaistos Familia, sistemas de herrería, Habilidades de Desarrollo, Espadas Mágicas y Enigma. La historia de la Piedra Filosofal se atribuye a la explicación de Eina, no se convierte en evento histórico confirmado.

Bell compra una armadura ligera por 9.900 Varisu; llevaba 10.000 y conserva 100. En la coraza aparece la firma «Welf Crosso». Eina le regala una protección de muñeca color jade que cubre desde la muñeca hasta el codo. Bell ve a Hestia trabajando en una tienda de Babel; el pasaje menciona una paga de 30 Varisu por hora.

- **Integración:** eventos `EVT-DM-V02-BELL-EINA-ARMOR-SHOPPING-001`, objetos `OBJ-DM-BELL-LIGHT-ARMOR-001` y `OBJ-DM-BELL-JADE-WRIST-GUARD-001`.
- **Reutilización:** fichas de Bell, Eina, Hestia, Babel y Hephaistos Familia.
- **Pendiente:** correspondencia de «Welf Crosso» con la ficha existente Welf Crozzo; nombre propio/material de la protección de muñeca; términos completos del empleo de Hestia. No se normaliza ni se infiere.

#### Primer encuentro con Liliruca · líneas 1049–1391

Al anochecer, Bell ve a una joven Hobbit perseguida por un aventurero desconocido y se interpone para protegerla. Ryuu interviene, muestra una kodachi y consigue que el perseguidor se retire; el texto no describe lesiones ni atribuye afiliación al hombre. La joven huye. A la mañana siguiente se acerca a Bell en el entorno de Babel, se presenta como Liliruca Arde y ofrece trabajar como Ayudante. Bell expresa que probablemente querría uno, pero el bloque termina sin confirmar una contratación formal.

- **Integración:** nuevo evento `EVT-DM-V02-BELL-FIRST-MEETS-LILI-001`; se reutilizan las fichas existentes de Bell, Lili y Ryuu.
- **Pendiente:** identidad/afiliación del perseguidor y resultado contractual de la oferta.

## Reconciliación funcional

- **Personajes existentes reutilizados:** Bell (`DM-CHAR-BELL`), Eina (`DM-CHAR-EINA`), Hestia (`DM-CHAR-HESTIA`), Liliruca (`CHAR-LILIRUCA-ARDE`) y Ryuu (`CHAR-RYUU-LION`).
- **Familia:** Hephaistos Familia (`FAM-HEPHAISTOS`), ya existente.
- **Lugares:** Dungeon (`LOC-DUNGEON`), Babel (`LOC-BABEL`) y Orario (`LOC-ORARIO`), ya existentes.
- **Monstruo:** Ant Killer (`MON-DM-ANT-KILLER-001`), nuevo ID porque no había ficha previa con ese nombre.
- **Objetos:** Daga de Hestia reutilizada; armadura ligera y protección de muñeca color jade con fichas descriptivas nuevas porque no existían registros individuales.
- **Acontecimientos:** tres eventos nuevos, separados de los registros posteriores de V2. En particular, el primer encuentro con Lili no se fusiona con `EVT-DM-V02-BELL-WITNESSES-LILI-HARASSMENT-001`, que corresponde a otra escena.
- **Cronología:** solo relaciones relativas expresas; no se inventan fechas de calendario.
- **Estadísticas:** snapshot de Bell añadido como estado temporal; no se reemplazan snapshots previos.
- **Fuentes:** se registra `DMR-063-SRC-001` como fuente Markdown del repositorio, independiente de la fuente PDF anterior DMR-060.

## Pendientes del bloque

1. Identidad del narrador del prólogo.
2. Identidad/afiliación del aventurero perseguidor.
3. Contratación formal de Lili, que no ocurre dentro del fragmento procesado.
4. Normalización o equivalencia de «Welf Crosso» con Welf Crozzo.
5. Nombre propio y material de la protección de muñeca.
6. Condiciones laborales completas de Hestia en la tienda.
7. Traducción y matices lingüísticos no verificados contra el japonés.

## Checkpoint de Parte 1

- **Última línea procesada en la Parte 1:** 1391.
- **Primer encabezado de continuación:** `## Capítulo 02 – Las Circunstancias de la Ayudante`, línea 1395.
- **Estado de aquella tanda:** prólogo y Capítulo 01 delimitados y documentados.


## Parte 2 · Capítulo 02 — Las Circunstancias de la Ayudante · líneas 1395–3470

### Contrato de prueba y primera expedición · líneas 1395–2095

Lili confirma que pertenece a Soma Familia y describe la exclusión que sufre dentro de ella: dice que no puede permanecer en la residencia y busca un alojamiento barato (1405–1447). Su apariencia al descubrirse la capucha lleva a Bell a pensar que es Dogman y no la joven Hobbit que había visto la víspera; el capítulo no explica todavía esta discrepancia de apariencia (1461–1511).

Bell acepta que Lili lo acompañe únicamente durante ese día de prueba y acuerdan inicialmente una participación del 30 % de los ingresos (1537–1549). En el séptimo piso, Bell combate mientras Lili recupera piedras mágicas y botín, mueve restos de monstruos y aplica conocimientos de rutas y seguridad. El texto contabiliza cuatro Ant Killers, tres Polillas Púrpuras y cinco Needle Rabbits en la secuencia (1555–1795). Lili avisa del peligro de las esporas de las Polillas Púrpuras y propone regresar cuando el antídoto que llevaba ya se había utilizado (1871–1913). Al final ofrece los objetos recuperados para demostrar confianza; Bell no formaliza aún un vínculo sin límite temporal (1915–1947).

Después Bell consulta a Eina sobre Lili y Soma Familia. La descripción del vino, del tamaño y fuerza de la Familia, de la conducta de sus miembros y de la aparente distancia de Soma respecto de otros dioses se conserva como información que Eina atribuye al expediente del Gremio o a lo que ha oído (1951–2027). Eina señala el bajo prestigio social de los Ayudantes y deja a Bell la decisión final (2033–2079).

### Daga de Hestia: ausencia, tasación y devolución · líneas 2115–2501

Bell descubre que la Daga de Hestia ya no está en su funda (2115–2137). En una escena paralela, Lili aparece en una tienda antigua con la daga; el comerciante ofrece 30 Varisu, oferta que no se acepta (2139–2223). Ryuu, que vuelve de hacer compras junto a Seal, reconoce el grabado del arma, persigue a quien la lleva y luego comprende que ha confundido a Lili, de apariencia Dogman, con el Hobbit masculino que buscaba. Finalmente devuelve la daga a Bell (2225–2459). Después de que Bell se aleja, Seal susurra a Lili «No te dejes llevar»; Lili reacciona con temor y pide a Bell que no la lleve a la Señora de la Abundancia (2463–2501). El texto no aclara el referente de la advertencia ni la razón completa de la petición.

**Límite de inferencia:** el capítulo muestra a Lili con la daga y luego la devolución, pero no narra directamente el acto inicial de tomarla ni contiene una confesión explícita de Lili ante Bell. El evento se denomina por la devolución de Ryuu, no por un robo presentado como hecho confesado.

### Contrato sin fecha límite y segunda expedición · líneas 2505–2872

Al día siguiente Bell vuelve al Dungeon con Lili y afirma que la contrata sin fecha límite, como integrante de un equipo de dos personas (2505–2513). Lili menciona que posee una habilidad de apoyo, sin decir su nombre, y afirma que no ha obtenido Magia (2567–2585). La conversación posterior sobre el reparto y las palabras sarcásticas de Lili no reciben una explicación definitiva; se conservan como ambigüedad (2595–2635).

Una escena intercalada en el Gremio muestra una disputa de un aventurero de Soma Familia por la tasación de su botín; Eina y una compañera comentan que incidentes semejantes se repiten (2639–2694). El pasaje no permite generalizar la conducta a cada miembro. En la segunda expedición, la ayuda de Lili permite a Bell permanecer más tiempo en el Dungeon. El intercambio de oro entrega 26.000 Varisu; Bell divide el dinero y da 13.000 a Lili (2695–2821). El apretón de manos y el agradecimiento se registran como interacción de esa jornada, no como vínculo romántico permanente.

El perfil final de Bell presenta Lv. 1, Fuerza D 591, Resistencia G 233, Destreza C 607, Agilidad B 702 y Magia I 0. Incluye la habilidad [Deseo Inquebrantable], pero no demuestra que Bell conozca su nombre o efectos (2823–2853). El equipo listado incluye Armadura de Conejo MK-II y Protector de Jade (2855–2869). La posible equivalencia de la armadura listada con la pieza comprada antes permanece pendiente; el Protector de Jade amplía la descripción del objeto que Eina entregó a Bell.

### Interludio y salida de Bell y Hestia · líneas 2873–3470

Hestia ve a Bell junto a Lili, los ve sostenerse de la mano y malinterpreta momentáneamente la escena como una aventura amorosa (2903–2929). Habla con Miach y expresa celos, pero él advierte que no hay pruebas de infidelidad ni de una relación de pareja (2933–2981). A la mañana siguiente Bell la cuida durante la resaca, decide descansar y la invita a comer como agradecimiento (3015–3145). La cita se fija para las 18:00 en la Plaza del Amor.

Hestia se prepara y cuenta a Deméter y a otras diosas que la otra persona es un humano de su Familia; expresa que le gusta todo de él (3165–3281). En la plaza, otras diosas rodean a Bell e interrumpen la salida. Hestia y Bell escapan hacia una torre del reloj; Bell promete que volverán a salir, comerán algo rico y contemplarán otra vez la vista nocturna de Orario (3283–3457). El texto no confirma que la comida se realizara esa noche ni una relación exclusiva o formal.

### Auditoría de detalle complementaria · Capítulo 02

La lectura directa del blob fuente permitió documentar detalles que la síntesis inicial mantenía demasiado comprimidos. Se incorporan como precisiones de los cuatro eventos y de fichas existentes, sin crear IDs adicionales:

- **Convenciones de trato de los Ayudantes (1709–1749):** Lili pide a Bell que la llame «Lili» y no añada «-san». Explica que los Ayudantes deben conservar una posición subordinada y una distancia formal para no perder futuras oportunidades de contratación. Se registra como explicación de Lili en esta escena, no como regla universal verificada fuera del pasaje.
- **Indicio físico no identificado durante la primera expedición (1859–1867):** mientras Bell corta el cuerpo de la Ant Killer incrustada en la pared, siente que algo es retirado de su cintura. Al volverse, ve a Lili junto al monstruo, pero el texto no identifica el objeto ni narra expresamente el acto de extracción. La posterior desaparición de la Daga de Hestia y la aparición de una daga en manos de Lili contextualizan el indicio, pero no permiten convertirlo aisladamente en una sustracción demostrada.
- **Susurro al terminar la prueba (1933–1939):** aparece un murmullo «te lo daré como regalo de despedida»; Bell pregunta a Lili si dijo algo y ella responde que no. La voz, el referente y el significado no se atribuyen como hechos concluyentes.
- **Almacenamiento de la daga y reacción de Lili (2519–2527):** Bell explica que guarda la Daga de Hestia junto con su vaina dentro del brazal/protector de jade para no perderla otra vez. Lili inclina la cabeza con decepción y ya parecía poco animada; el pasaje no explica el motivo. Se reutiliza `OBJ-DM-BELL-JADE-WRIST-GUARD-001`.
- **Comentarios ambiguos durante la segunda jornada (2795–2821):** Lili pregunta «¿No vas a monopolizarlas…?» cuando Bell propone ir a un bar. El referente de «las» y el sentido de la pregunta no quedan claros; después coloca su mano sobre la de Bell y murmura «Qué extraño», frase que Bell no oye. No se convierte el intercambio en relación permanente.
- **Snapshot y equipo al cierre del capítulo (2823–2869):** además de los atributos ya resumidos, la ficha muestra piso alcanzado 7, las armas Daga de Hestia y Daga, dinero 18.900 Varisu y el equipo Armadura de Conejo MK-II y Protector de Jade. La primera figura como serie defensiva creada por «Welf Crosso», usa Piel del Conejo de Metal y se describe con defensa alta; el pasaje menciona un incidente y un cambio de nombre, sin explicar el incidente. No se resuelve su equivalencia con la armadura comprada antes ni la variante nominal Crosso/Crozzo. El Protector de Jade se integra en la ficha de objeto existente.
- **Interludio de Hestia (2883–2891; 3047–3065):** Hestia regresa de trabajar en la sucursal de Hephaistos Familia en Babel y vuelve agotada por el trabajo. A la mañana siguiente Bell la alimenta con trozos de manzana; Hestia se apoya y lo abraza durante el cuidado de la resaca. Es una interacción doméstica puntual, no evidencia de exclusividad o relación formal.

**Resultado de la auditoría:** los indicios ambiguos permanecen pendientes; los datos verificables se añaden a registros existentes bajo `CONT-MAIN-LN`. No se crea ningún evento, personaje, objeto, relación permanente ni estadística adicional fuera del snapshot ya presente.

## Reconciliación funcional de la Parte 2

- **Personajes reutilizados:** Bell (DM-CHAR-BELL), Eina (DM-CHAR-EINA), Hestia (DM-CHAR-HESTIA), Liliruca (CHAR-LILIRUCA-ARDE), Ryuu (CHAR-RYUU-LION) y Seal (DM-CHAR-SEAL-FLOVER). No se crea ninguna ficha nueva de personaje.
- **Familia reutilizada:** Soma Familia (FAM-SOMA); el capítulo añade observaciones atribuidas a Eina y a personal del Gremio, no una descripción universal de sus miembros.
- **Objetos reutilizados:** Daga de Hestia (OBJ-DM-HESTIA-DAGGER-001) y protección de muñeca color jade (OBJ-DM-BELL-JADE-WRIST-GUARD-001). El perfil la denomina Protector de Jade; no se duplica.
- **Eventos nuevos:** EVT-DM-V02-BELL-LILI-TRIAL-AND-FIRST-EXPEDITION-001; EVT-DM-V02-RYUU-RETURNS-HESTIA-DAGGER-001; EVT-DM-V02-BELL-CONFIRMS-LILI-TEAM-AND-SHARES-REWARDS-001; EVT-DM-V02-BELL-HESTIA-EVENING-OUTING-INTERRUPTED-001.
- **No duplicados:** el encuentro inicial del Capítulo 01 permanece separado del período de prueba; la contratación sin fecha límite del Capítulo 02 permanece separada de la recontratación tras el rescate registrada en DMR-060.
- **Sin relaciones nuevas:** no se crea una relación permanente Bell–Lili ni se transforma la salida con Hestia en una pareja formal.
- **Continuidad:** solo CONT-MAIN-LN. No se importa Cinder Ella, skills o atributos de otras continuidades.
- **Traducción:** los nombres y matices se conservan según el Markdown español privado; no están cotejados independientemente con japonés.

## Pendientes preservados

1. Discrepancia de apariencia Hobbit/Dogman presentada entre el cierre del Capítulo 01 y el Capítulo 02; mecanismo no explicado en este bloque.
2. Acto inicial e intención de la desaparición de la Daga de Hestia: inferidos por la secuencia, no confesados.
3. Referente de la advertencia que Seal susurra a Lili («No te dejes llevar») y motivo de la petición de evitar la Señora de la Abundancia: no resueltos; no inferir una causa ni una relación permanente.
4. Sentido exacto del comentario sarcástico de Lili sobre el reparto: no resuelto.
5. Nombre de la habilidad de apoyo de Lili y su contenido de Estado: no revelados.
6. Equivalencia nominal de Armadura de Conejo MK-II con la armadura comprada en el bloque anterior: pendiente.
7. Correspondencia del Protector de Jade con el objeto encontrado posteriormente por Ais: pendiente.
8. Matices de traducción española no cotejados con japonés.
9. Indicio de que algo fue retirado de la cintura de Bell durante la primera expedición (1859–1867): objeto y autor no identificados.
10. Susurro «te lo daré como regalo de despedida» (1933–1939): hablante, destinatario y significado no confirmados.
11. Comentario «¿No vas a monopolizarlas…?» y murmullo «Qué extraño» (2795–2821): referente e intención no resueltos; la segunda frase no es oída por Bell.
12. Reacción decepcionada de Lili cuando Bell explica dónde guarda la Daga de Hestia (2519–2527): causa desconocida.
13. Identidad de «Armadura de Conejo MK-II» frente a la armadura comprada en Babel y correspondencia «Welf Crosso»/«Welf Crozzo» (2855–2862): pendientes.

## Checkpoint vigente · después de la Parte 2

- **Última línea procesada:** 3470.
- **Primer punto pendiente:** Capítulo 03, encabezado del Markdown en la línea 3471.
- **Bloque reconciliado:** Capítulo 02, líneas 1395–3470.
- **Estado de DMR-063:** Parte 1 y Parte 2 documentadas; el expediente sigue abierto.
- **Estado global del Volumen 2:** PARTIAL / IN_PROGRESS.
- **Fuente original:** no modificada.


## Parte 3 · Capítulo 03 — primera escena: Spartoi, Udaeus y rumor · líneas 3471–3685

### Derrota de Spartoi y composición del grupo · líneas 3475–3535

El fragmento abre con Ais Wallenstein derrotando a más de diez Spartoi en el piso 37. El Markdown describe a los Spartoi como monstruos esqueleto de base humanoide, con una forma semejante a armadura y varias armas de hueso blanco; la narración los compara con un monstruo fuerte de nivel 4. No se infieren armas concretas, habilidades ni debilidades que el texto no nombra.

La escena identifica un grupo de siete integrantes de Loki Familia, incluidos Ayudantes: cinco aventureros de Primera Clase y dos Ayudantes que habían alcanzado recientemente el nivel 3. Entre los presentes nombrados están Ais, Finn, Riveria, Tiona y Tione. Los dos Ayudantes no reciben nombre. La actividad se distingue de una Expedición formal: se presenta como una exploración personal entre compañeros, con el propósito adicional de pasar el tiempo.

Tiona y Tione conversan sobre la posible ausencia de «Bate» y sobre una referencia de Tione a que Ais lo había rechazado; el contenido llega como diálogo de los personajes, no como escena directa del rechazo. Se conserva la grafía «Bate» del Markdown sin identificarla automáticamente con la ficha existente de Bete Loga.

### Ais pide permanecer en el piso 37 · líneas 3537–3613

Ais pide a Finn y Riveria quedarse sola un poco más. Tiona y Tione objetan que dejarla sola en los Pisos Inferiores sería peligroso. Finn inicialmente no lo permite. Riveria propone quedarse con Ais; Finn termina autorizándolo y pasa al lado de apoyo, alejándose de Ais junto con el resto del equipo. El diálogo deja ver confianza entre Ais y Riveria, pero no se crea una relación nueva ni se amplía una relación permanente a partir de esta escena.

### Aparición de Udaeus · líneas 3615–3681

El suelo del piso 37 tiembla y emerge un monstruo gigantesco de huesos negros, de más de diez metros, con la parte inferior todavía bajo tierra y una Piedra Mágica flotando en el aire. La narración lo compara con una versión ampliada de Spartoi. Ais reconoce que han pasado «3 meses» y el texto explica a continuación la categoría de monstruos especiales que el Gremio llama «Rey Solitario del Dungeon»: solo uno de ellos puede aparecer en cada piso y su reaparición requiere un intervalo especial. El pasaje no fija por sí solo el punto inicial de esos tres meses ni autoriza a convertirlo en una regla exacta de reaparición para Udaeus.

El texto describe a estos monstruos como extraordinariamente fuertes y refiere que su nivel se calcularía agregando dos al nivel del piso; también registra las denominaciones «Jefe de piso» y «Jefe Nivel B» en la traducción. Ais pide a Riveria que no la ayude, se aproxima a Udaeus y afirma que terminará rápidamente.

**Límite decisivo:** las líneas 3471–3681 terminan cuando Ais se acerca a Udaeus. Este bloque Markdown no narra el resultado del combate. La ficha preexistente del enfrentamiento conserva su propia procedencia DMR-060; DMR-063 solo añade el contexto preparatorio y no se utiliza aquí para certificar la victoria.

### Rumor posterior · línea 3683

El texto indica que, una semana después, se extendió por las calles de Orario el rumor de que la Princesa de la Espada había alcanzado el nivel 6. Se reutiliza el evento existente `EVT-DM-V02-AIS-REACHES-LV6-RUMOR-001`; el rumor no se convierte en un Estado confirmado.

### Reconciliación funcional de este bloque

- **Eventos reutilizados:** `EVT-DM-V02-AIS-UDAEUS-001` y `EVT-DM-V02-AIS-REACHES-LV6-RUMOR-001`. No se crean eventos duplicados.
- **Personajes reutilizados:** Ais (`DM-CHAR-AIS`), Finn (`CHAR-FINN-DEIMNE`), Riveria (`CHAR-RIVERIA-LJOS-ALF`), Tiona (`CHAR-TIONA-HIRYUTE`) y Tione (`CHAR-TIONE-HIRYUTE`). Los dos Ayudantes permanecen anónimos; no se crean fichas.
- **Familia reutilizada:** Loki Familia (`DM-FAM-LOKI`).
- **Monstruos nuevos:** `MON-DM-SPARTOI-001` y `MON-DM-UDAEUS-001`, porque no existían fichas ni IDs activos equivalentes en el catálogo. Udaeus no se fusiona con Spartoi: el texto lo compara con una versión ampliada de esa especie.
- **Lugar:** Dungeon (`LOC-DUNGEON`), piso 37.
- **Continuidad:** `CONT-MAIN-LN` exclusivamente. Los perfiles existentes mantienen separados sus datos de `CONT-ANIME` y `CONT-SO`.
- **Fuente:** `DMR-063-SRC-001`, Markdown del repositorio, líneas 3471–3685. La traducción española no se ha cotejado independientemente con japonés.

### Pendientes preservados

1. Resultado del combate contra Udaeus dentro de este bloque Markdown: no aparece en las líneas 3471–3681.
2. Referente exacto de «Ya han pasado 3 meses» y cómputo del intervalo de reaparición de Udaeus.
3. Matiz y alcance terminológico de «Rey Solitario del Dungeon», «Jefe de piso» y «Jefe Nivel B» en la traducción.
4. Variante «Bate» y su correspondencia exacta con «Bete»; no se normaliza automáticamente.
5. Identidad y datos de los dos Ayudantes anónimos.
6. Título del capítulo: el Markdown lo divide entre dos encabezados consecutivos en las líneas 3471 y 3473; no se corrige el original.
7. Traducción española sin cotejo independiente con japonés.

## Checkpoint vigente · después del primer bloque de Parte 3

- **Última línea narrativa procesada:** 3683.
- **Separador revisado:** línea 3685 (`# × × ×`).
- **Primera línea pendiente:** 3687.
- **Bloque reconciliado:** Capítulo 03, líneas 3471–3685.
- **Estado de DMR-063:** Partes 1, 2 y primer bloque de Parte 3 documentadas; expediente abierto.
- **Estado global del Volumen 2:** `PARTIAL / IN_PROGRESS`.
- **Fuente original:** blob `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`, sin modificación.


## Parte 4 · Capítulo 03, continuación y cierre · líneas 3687–5575

**Alcance:** continuación desde la primera línea narrativa pendiente 3687 hasta la última línea del Capítulo 03, 5575. El encabezado del Capítulo 04 aparece en 5577 y su texto comienza en 5579.

### Bell y Lili después de varias jornadas · líneas 3687–3895

Bell y Lili terminan una jornada de exploración. Lili consulta su reloj y señala que ya es medianoche; llevan varios días trabajando juntos desde que iniciaron el contrato. Bell reconoce que su eficiencia de caza aumentó gracias al apoyo de Lili. El texto confirma que en esta etapa reparten las ganancias por igual, sin convertirlo en una regla contractual permanente fuera del pasaje.

Al salir y pasar por Babel, hablan de la torre, sus pisos superiores, la Guild y el uso de Babel como residencia de los dioses. Bell pregunta por el destino de las almas y Lili expone su comprensión de la muerte y del juicio divino. Recuerda que hubo un momento en que quiso morir y se preguntó si una próxima vida podría ser mejor. Bell reacciona con preocupación; Lili aclara que aquello pertenece al pasado y afirma que ahora tiene vitalidad y quiere regresar a su Familia.

- El texto no explica la causa completa de aquel deseo pasado ni permite diagnosticar a Lili.
- Bell siente algo parecido a un temblor al bajar las escaleras, pero Lili no percibe movimiento (3691–3703); el origen no se identifica.

### Freya observa a Bell y decide dejar un libro · líneas 3897–4103; aparición posterior · 4211–4297

Desde una habitación de Babel, Freya observa a Bell en la calle y describe la impresión excepcional que le produce su alma y su crecimiento. Recuerda que la ventana de Magia de Bell estaba vacía y considera que quizá esté cerca de poder utilizarla. Decide seguir observándolo en vez de reclamarlo de inmediato. Ottar está presente. Freya toma un libro grueso, considera entregárselo a Ottar y finalmente decide dejarlo en la tienda de la calle donde conoció a Bell.

Más tarde, en la Señora de la Abundancia, el personal comenta que Seal ha preparado comidas para Bell. Aparece un libro en el asiento especial que Seal había reservado para él. Mia indica que se mantenga visible para que su propietario pueda recuperarlo; el local lo trata como un objeto olvidado por un cliente desconocido.

- La secuencia sugiere que el libro que Freya decide dejar y el que aparece después son el mismo volumen, pero el pasaje no identifica ambos objetos de forma inequívoca. No se registra la autoría de Freya como hecho confirmado.

### Bell y Lili sobreviven a una emboscada · líneas 4301–4475

En el séptimo piso, Bell se prepara para atacar una Ant Killer sin advertir que un Needle Rabbit se aproxima desde un ángulo ciego. La protección de rodilla de su armadura evita que reciba el golpe directamente, pero el impacto y la intervención de dos Ant Killers lo desequilibran. El Protector de Jade le protege la cara, aunque el brazo recibe el golpe. Bell reconoce que la situación pudo matarlo y queda paralizado por el miedo.

Lili interviene con una pequeña Espada Mágica roja y lanza una bola de fuego contra uno de los monstruos. Bell recupera la iniciativa, derrota a las dos Ant Killers y elimina al Needle Rabbit con su daga. Después agradece a Lili y reconoce que su descuido lo puso en peligro.

- Evento nuevo: EVT-DM-V02-LILI-SAVES-BELL-WITH-MAGIC-SWORD-001.
- Bell, Liliruca, Ant Killer, Daga de Hestia, armadura de Bell, Protector de Jade y Dungeon conservan sus IDs.
- Needle Rabbit se menciona sin crear una ficha individual; la Espada Mágica no recibe ID de objeto porque el pasaje no da nombre propio, fabricante, coste ni ficha individual.
- No se deducen límite de usos, precio ni durabilidad exacta del arma.

### Lili explica la reunión mensual de Soma Familia · líneas 4477–4607

Lili cuenta que acudió a una reunión mensual de Soma Familia. Según su explicación, allí se comunica a los miembros la cuota de ingresos que deberán alcanzar durante el mes siguiente. Lili cuestiona la dureza de esa exigencia para Ayudantes y aventureros novatos. También explica que el vino enviado al mercado puede considerarse producción fallida y aun así resultar sabroso; presenta la elaboración del vino como el interés principal de Soma y a la Familia como la estructura que la sostiene.

- Son explicaciones de Lili en esta conversación, no una auditoría independiente de cada miembro de Soma Familia.
- El pasaje no especifica sanciones, montos individuales, cuotas exactas ni un mecanismo concreto de coacción. No se generaliza la conducta de algunos miembros a toda la Familia.

### Bell devuelve la cesta a Seal y recibe el libro · líneas 4611–4787

Tras dos días, Bell reconoce que lleva un tiempo sin ir al Dungeon. Lili le había comunicado que algo había ocurrido y no podría acompañarlo; Bell tampoco había ido al día siguiente y se siente desmotivado. Al decidir limpiar la residencia recuerda la cesta prestada por Seal, que todavía no había devuelto.

Bell visita la Señora de la Abundancia, se disculpa por retener la cesta durante varios días y Seal acepta sus disculpas. Bell pregunta por el libro que está detrás de él. Seal explica que un cliente desconocido lo dejó en el local y, tras conversar con Bell, se lo ofrece para que lo lea. Dice que también quiere poder ayudarlo. Bell acepta el préstamo.

### Lectura del libro y nuevo snapshot de Bell · líneas 4791–5215

Bell abre el libro blanco, sin título impreso en la cubierta. La obra contiene un título extravagante relacionado con una chica mágica y capítulos sobre magia moderna. Expone una división entre magia innata y adquirida; describe la magia adquirida como ligada a la Gracia de Dios, a la experiencia y a los intereses, deseos y sentimientos interiores. El texto adopta un diálogo con una imagen/máscara que refleja el rostro de Bell y le pregunta qué significa la magia para él. Bell asocia la magia con llamas, con hacerse más fuerte y ágil para alcanzar a la persona que admira y con convertirse en un héroe reconocido por ella. Después su conciencia se oscurece.

Bell despierta en la residencia cuando Hestia lo llama. Cree que se había quedado dormido leyendo, pero conserva recuerdos imprecisos y una sensación similar a un sueño. El libro permanece abierto sobre la mesa. Hestia menciona que le gustaría leerlo más tarde.

Durante la actualización de Estado, Hestia observa que Bell ha aprendido Magia. El snapshot registra:

| Atributo | Antes | Después |
|---|---:|---:|
| Fuerza | B 701 | B 734 |
| Resistencia | G 287 | F 355 |
| Destreza | B 715 | B 719 |
| Agilidad | B 799 | A 817 |
| Magia | I 0 | I 0 |

La ventana de Magia registra Firebolt y la descripción «Magia de Lanzamiento Rápido». La ventana de Habilidad aparece vacía. Hestia especula que quizá no necesite canto porque el Estado no muestra uno, pero lo plantea como hipótesis.

- Este snapshot es independiente del Estado al cierre del Capítulo 02 y no reemplaza actualizaciones anteriores.
- La pérdida de conciencia y los recuerdos imprecisos no demuestran control mental ni alteración permanente de voluntad. La teoría de Hestia no se convierte en regla universal.

### Primera prueba de Firebolt y agotamiento de Mind · líneas 5217–5391

Aunque Hestia le recomienda probar la magia al día siguiente, Bell sale de la residencia esa misma noche. En el primer piso del Dungeon lanza Firebolt contra un Goblin; la descarga con forma de rayo de llamas carboniza al monstruo. Bell continúa lanzando la magia mientras avanza hasta el quinto piso.

El uso repetido le provoca mareo y pérdida de conciencia. El texto no da un coste numérico por lanzamiento ni una cantidad máxima segura de usos.

- El evento preexistente EVT-DM-V02-BELL-FIREBOLT-TEST-001 se amplía con estos localizadores; no se crea una segunda adquisición de Firebolt.

### Ais y Riveria encuentran a Bell · líneas 5395–5573

Ais y Riveria regresan desde el piso 37 y llegan al quinto piso. El texto dice que el trayecto les tomó alrededor de tres días. Encuentran a Bell inconsciente y sin heridas externas. Riveria examina su estado y concluye que parece agotamiento mental por uso imprudente de magia; explica que la magia consume Mind y que este recurso puede agotarse, de manera comparable a la resistencia.

Ais reconoce a Bell por el incidente del Minotauro y expresa que quiere compensarlo. Riveria le propone permanecer con él y protegerlo mientras ella se retira. Bell despierta con la cabeza apoyada en el regazo de Ais, la confunde brevemente con su madre y después la reconoce. Se avergüenza y huye; Ais se pregunta por qué siempre escapa.

- Evento nuevo: EVT-DM-V02-AIS-RIVERIA-FIND-BELL-AFTER-MIND-EXHAUSTION-001, separado del combate de Ais contra Udaeus y del evento de prueba de Firebolt.
- Ais, Riveria, Bell y Dungeon conservan sus registros. No se crea relación romántica ni vínculo permanente nuevo.
- El Markdown usa «Aizu» para Ais y «Riviera» para Riveria. Se conservan como variantes de la traducción, no como personajes o aliases independientes.

## Reconciliación funcional de la Parte 4

- Personajes reutilizados: Bell, Liliruca, Freya, Ottar, Seal, Hestia, Ais y Riveria.
- Familias y lugares reutilizados: Hestia Familia, Soma Familia, Loki Familia, Babel, Orario, Señora de la Abundancia y Dungeon.
- Monstruos y equipo: se reutilizan Ant Killer, Daga de Hestia, armadura de Bell y Protector de Jade. Needle Rabbit y la Espada Mágica roja de Lili se mencionan sin crear registros especulativos.
- Eventos nuevos: EVT-DM-V02-FREYA-OBSERVES-BELL-AND-LEAVES-BOOK-001; EVT-DM-V02-LILI-SAVES-BELL-WITH-MAGIC-SWORD-001; EVT-DM-V02-AIS-RIVERIA-FIND-BELL-AFTER-MIND-EXHAUSTION-001.
- Eventos existentes ampliados: adquisición de Firebolt y prueba/agote de Mind. DMR-060 conserva su procedencia independiente; DMR-063 aporta solo sus localizadores Markdown.
- Cronología: se conserva el orden narrativo y la referencia aproximada de tres días para el regreso de Ais/Riveria; no se asignan fechas de calendario.
- Continuidad: exclusivamente CONT-MAIN-LN para hechos nuevos.

## Pendientes específicos de la Parte 4

1. Causa de la sensación de temblor de Bell al bajar las escaleras (3691–3703): no identificada.
2. El deseo pasado de Lili de morir se menciona sin explicar por completo su causa; ella misma lo sitúa en el pasado.
3. Términos exactos de las cuotas de Soma Familia, montos y posibles sanciones: no detallados.
4. Nombre propio, fabricante, precio, durabilidad y límite de uso de la Espada Mágica de Lili: desconocidos.
5. Needle Rabbit aparece, pero no se crea una ficha individual ni se completan propiedades no descritas.
6. La identidad del libro que Freya decide dejar y el que aparece en el asiento de Bell es una inferencia narrativa fuerte, no una identificación expresa.
7. El título editorial exacto del libro no se normaliza a partir de la traducción del Markdown.
8. Capacidades y límites precisos de los ojos de Freya: no extrapolados más allá de esta escena.
9. Costo numérico de Mind por lanzamiento de Firebolt y cantidad exacta de lanzamientos antes del colapso: no cuantificados.
10. El tiempo de retorno de Ais y Riveria desde el piso 37 se expresa como «alrededor de tres días»; no se convierte en intervalo exacto.
11. Las variantes «Aizu» y «Riviera» se conservan como formas de esta traducción.
12. Las líneas con imágenes incrustadas/Base64 no se inspeccionaron visualmente ni se usaron para atribuir identidades, equipo o información adicional.
13. La traducción española del Markdown continúa sin cotejo independiente con el original japonés.

## Checkpoint histórico · después de la Parte 4

- Última línea narrativa procesada: 5573; última línea del bloque incluido: 5575.
- Capítulo 03: cubierto desde la continuación de 3687 hasta 5575.
- Siguiente encabezado: Capítulo 04 – Vino de Dios, línea 5577.
- Primera línea narrativa pendiente: **5579**.
- Siguiente tarea: continuar exclusivamente desde 5579 del mismo Markdown. No repetir Partes 1–4 ni reabrir 3471–5575.
- Estado del Volumen 2: PARTIAL / IN_PROGRESS. Capítulo 04 y capítulos posteriores siguen pendientes.
- Fuente original: el blob 9b884520a3b5aa30d25b8b2dfc8721d54b52464e no se modifica.
- Continuidad: CONT-MAIN-LN.

---
## Parte 5 · Capítulo 04 — Vino de Dios · líneas 5579–6913

### Intercambio ambiguo en la tienda de un Gnomo · 5579–5637
Un cliente Hobbit masculino negocia con un comerciante Gnomo y obtiene un artículo o servicio relacionado con resistencia al veneno por 48.000 Varisu. La conversación deriva hacia rumores sobre una mujer Hobbit acusada de robar objetos y dejar sin equipo a aventureros. La identidad de los tres interlocutores no se determina. No se asigna el rumor a Lili ni se crean fichas o eventos especulativos.

### Hestia identifica el Grimorio y Bell confiesa a Seal · 5641–5853
A la mañana siguiente, Hestia reconoce como Grimorio el libro que Seal prestó a Bell. Explica que es un objeto excepcional y que su efecto se consume tras una lectura (5671–5729). Bell decide confesar lo ocurrido a Seal. En la Señora de la Abundancia explica que tomó prestado el volumen al creer que alguien lo había olvidado. Mia confirma que ya fue leído y aconseja a Bell no atormentarse; Seal le entrega una cesta al despedirlo (5763–5853).

- Se amplía EVT-DM-V02-BELL-FIREBOLT-ACQUISITION-001, que ya documenta la lectura del mismo libro y la obtención de Firebolt.
- No se identifica al propietario original ni se confirma su devolución física. La conexión entre el Grimorio y el libro que Freya decide dejar permanece como inferencia.

### Bell compra a Naaza una poción de recuperación de Mind · 5855–5957
Bell recuerda que agotó sus pociones normales tres días antes. En la tienda de Miach Familia encuentra a Naaza, identificada expresamente como integrante de la Familia y encargada del local en ausencia de Miach. Naaza explica que la magia consume Poder Mental y que el exceso puede causar desmayos. Ofrece una poción temprana de recuperación de Mind por 8.700 Varisu, más dos pociones normales por 9.000 Varisu en total. Bell acepta para emergencias. Naaza dice «Te amo» y Bell se sonroja.

- Se amplía EVT-DM-V02-BELL-BUYS-MIND-POTION-NAZA-001, conservando DMR-060 y DMR-063 como procedencias independientes.
- Se crea CHAR-NAAZA y se enlaza con Miach Familia. No se infiere una relación formal a partir de la frase de despedida.

### Bell rechaza la propuesta para tenderle una trampa a Lili · 5959–6103
Bell ve a Lili rodeada por tres aventureros. Un hombre que reconoce de un encuentro previo en un callejón intenta reclutarlo para fingir que se une a Lili y luego abandonarla en el Dungeon. Bell rechaza la propuesta. Lili solo dice que también recibió una propuesta de reclutamiento y la rechazó.

- Se amplía EVT-DM-V02-BELL-WITNESSES-LILI-HARASSMENT-001, sin duplicar el acontecimiento.
- No se confirma la afiliación de los tres hombres ni que la supuesta Hobbit ladrona sea Lili.

### Eina investiga el vino de Soma y consulta a Riveria y Loki · 6109–6859
Eina investiga la anomalía de Soma Familia. En Lee Tail ve una botella de vino de Soma a 60.000 Varisu. Allí se encuentra con Riveria, amiga suya desde la infancia según la traducción. Riveria comenta que varios miembros de Loki Familia disfrutan del vino sin mostrar el comportamiento que Eina investiga y la invita a la sede de su Familia (6109–6499).

Loki cuenta que probó el vino y quedó cautivada, que buscó la bebida perfeccionada y que Soma se negó a compartirla. Según Loki, Soma cultiva los ingredientes y su Familia gira en torno a su obsesión por producir el vino. Explica un sistema de recompensas que condiciona el acceso de los miembros y atribuye al vino perfeccionado un efecto embriagador temporal; el consumo repetido puede alimentar el deseo de obtener más y la competencia por recursos (6515–6801). Cierra con una metáfora sobre los miembros fuertes que se aprovechan de los débiles y los dejan sin equipo (6823–6859).

- Nuevo evento: EVT-DM-V02-EINA-INVESTIGATES-SOMA-WINE-001.
- La explicación sobre los efectos y el sistema de recompensas queda atribuida a Loki. No se aplica a todos los integrantes ni se trata como comprobación omnisciente. La advertencia metafórica no identifica directamente a Lili.

### Loki actualiza el Estado de Ais y confirma el nivel 6 · 6881–6913
Ais acepta que Loki actualice su Estado. Tras el procedimiento, Loki anuncia que Ais alcanzó el nivel 6.

- Nuevo evento: EVT-DM-V02-AIS-CONFIRMS-LV6-STATUS-UPDATE-001.
- Esta confirmación posterior se registra aparte del rumor de nivel 6 una semana después del combate contra Udaeus. El rumor conserva su ID y su condición.
- No se inventan valores numéricos de atributos.

## Reconciliación funcional de la Parte 5
- Se reutilizan Bell, Hestia, Seal, Mia, Eina, Riveria, Loki, Ais, Lili, Soma, Soma Familia y Miach Familia.
- Nueva ficha: CHAR-NAAZA.
- Eventos existentes ampliados: Firebolt/Grimorio; compra a Naaza; confrontación de Bell con quienes increpan a Lili.
- Eventos nuevos: EVT-DM-V02-EINA-INVESTIGATES-SOMA-WINE-001 y EVT-DM-V02-AIS-CONFIRMS-LV6-STATUS-UPDATE-001.
- Fuente exclusiva DMR-063-SRC-001, Markdown del repositorio y continuidad CONT-MAIN-LN. DMR-060 conserva sus localizadores PDF por separado.

## Pendientes de la Parte 5
1. Identidad del cliente Hobbit y del comerciante Gnomo: no indicada.
2. Especificación completa del objeto o servicio de resistencia al veneno: no establecida.
3. Identidad de la mujer Hobbit de los rumores: no demostrada ni vinculada a Lili.
4. Propietario original y destino físico del Grimorio: no confirmados.
5. Identidad entre el Grimorio y el libro que Freya decide dejar: inferencia.
6. Intención completa de Naaza al decir «Te amo»: abierta.
7. Afiliación de los tres hombres de la Plaza: no confirmada.
8. Identidad del aventurero que intenta reclutar a Bell: sigue sin nombre.
9. Los efectos del vino y el sistema de recompensas proceden del relato de Loki.
10. La advertencia sobre la pérdida de equipo es metafórica y no identifica víctima.
11. La actualización confirma Lv.6, pero no ofrece un cuadro numérico.
12. No se asignan fechas absolutas a los sucesos.
13. Aizu y Riviera se conservan como variantes de esta traducción.
14. Imágenes/Base64 no inspeccionadas y traducción sin cotejo japonés.

## Checkpoint vigente · después de la Parte 5
- Capítulo 04: procesado desde la línea narrativa 5579 hasta 6913.
- Encabezado del Capítulo 05, Reinicio: línea 6917.
- Primera línea narrativa pendiente: **6919**.
- Continuar exclusivamente desde 6919; no repetir Partes 1–5 ni reabrir 5579–6913.
- Volumen 2 permanece PARTIAL / IN_PROGRESS.
- Fuente original: blob 9b884520a3b5aa30d25b8b2dfc8721d54b52464e, sin modificar.
- Continuidad: CONT-MAIN-LN.


## Parte 6 · Capítulo 05 — «Reinicio» · líneas 6919–8795

### Alcance y procedencia

- Fuente exclusiva: `lore/danmachi/volumes/main/Volumen [02] • DanMachi.md`, blob `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`.
- Intervalo narrativo procesado: líneas 6919–8795. El encabezado «Capítulo 05 – Reinicio» está en 6917; la siguiente sección/epílogo comienza en 8797.
- Continuidad: `CONT-MAIN-LN`. No se utilizaron PDF, DMR-060, anime, juego, Astrea Record, otras traducciones ni AU para completar afirmaciones.
- Las imágenes incrustadas/Base64 no se inspeccionaron ni se reconstruyeron mediante OCR. La revisión visual queda pendiente.
- La traducción española del Markdown no se cotejó con japonés; los estados conservan esa limitación.

### Desglose de acontecimientos

#### Descenso al piso 10 y nuevo equipo · líneas 6999–7157; 7303–7585

Lili propone bajar al décimo piso y explica que necesita una suma importante por circunstancias relacionadas con su Familia, sin especificarlas. Bell acepta aunque conserva dudas sobre la confianza que debe depositar en ella. Lili le entrega una espada corta negra de unos 50 cm, de mayor alcance que la Daga de Hestia, cuya hoja mide unos 20 cm en la comparación de la escena. Bell acepta probarla y la guarda en su brazalete, pero mantiene la Daga de Hestia.

Los pisos 8 y 9 tienen habitaciones más grandes, pasos más estrechos y techos bajos. El décimo piso contiene niebla que reduce la visibilidad y una iluminación más tenue. El entorno incluye árboles muertos que los monstruos pueden usar como armas del Arsenal del Dungeon. Bell derrota a un Ogro con la espada corta y, ante un segundo, el primer Firebolt no basta; un segundo lanzamiento consecutivo lo derrota. Después Bell advierte que Lili ha desaparecido.

- **Evento ampliado:** `EVT-DM-V02-FLOOR10-OGRE-AMBUSH-001`.
- **Límite:** no se añaden niveles, estadísticas ni experiencia ausentes del Markdown.

#### Petición de Eina a Ais · líneas 7171–7301

Durante una inspección del Gremio, Eina encuentra a Ais en Orario. Observa cuatro aventureros ocultos; identifica el emblema de Soma Familia en tres armaduras y solo alcanza a distinguir fragmentos de su conversación, entre ellos referencias a «deshacerse de» y a Arde. Eina pide a Ais que ayude a Bell. Ais acepta y menciona que todavía no se ha disculpado con él.

- **Evento nuevo:** `EVT-DM-V02-EINA-REQUESTS-AIS-HELP-BELL-001`.
- **Límite:** cuatro individuos están escondidos, pero solo tres emblemas se identifican como Soma Familia. No se reconstruye el plan completo ni se inventan sus nombres.

#### La traición de Lili y su identidad · líneas 7587–7867

Bell encuentra carne preparada como cebo y cuatro Ogros acercándose. Una flecha golpea la bolsa que contiene la Daga de Hestia. Lili recoge la bolsa, toma la daga y abandona a Bell. Después la narración revela que su apariencia Beastman era un disfraz. Lili es Hobbit y utiliza Cinder Ella para transformar su aspecto y escapar de aventureros a quienes robaba. Se había acercado a Bell para apropiarse de la Daga de Hestia.

El relato retrospectivo explica su infancia: sus padres Hobbit pertenecían a Soma Familia, la presionaban para obtener dinero y murieron en el Dungeon buscando recursos para el vino Soma. Lili quedó aislada, fue intimidada por miembros de la Familia y experimentó engaños, pérdida de paga y abandono por parte de otros aventureros. Tras intentar una vida normal, miembros de Soma la encontraron, le robaron los ahorros y destruyeron su residencia. Lili quiere reunir dinero para conseguir su libertad y desconfía de los aventureros a partir de esas experiencias.

- **Eventos ampliados:** `EVT-DM-V02-LILI-PARENTS-DIE-IN-DUNGEON-001`, `EVT-DM-V02-LILI-ABANDONS-BELL-001` y `EVT-DM-V02-LILI-REVEALS-HOBBIT-IDENTITY-001`.
- **Límite:** las dudas de Lili sobre lo que Soma conoce no demuestran qué sabe la deidad ni que ordenara los abusos. La traición de Lili contra Bell queda separada de la traición que sufre después.

#### Eina y Hestia · líneas 7871–7923 y 8401–8449

Durante una inspección en la tienda de Babel, Eina advierte a Hestia sobre Lili y Soma Familia. Eina considera que Bell debería romper el contacto y solicita a Hestia que lo convenza. Hestia escucha en silencio; en esa escena todavía no acepta expresamente la solicitud.

Después de que Bell acude a rescatar a Lili, Hestia explica a Eina que Bell no la abandonará. Recuerda que Bell le dijo que Lili parecía muy sola y que quería ayudarla, tal como Hestia lo había ayudado a él cuando se encontraba solo en Orario.

- **Evento ampliado:** `EVT-DM-V02-HESTIA-EINA-DISCUSS-LILI-001`.
- **Límite:** la opinión de Eina, la decisión de Bell y el recuerdo de Hestia se mantienen como perspectivas distintas.

#### Gedo captura a Lili · líneas 7925–8123

Lili atraviesa los pisos superiores y usa una pequeña ballesta de mano para alcanzar a un Goblin en el ojo. En el séptimo piso, Gedo organiza una emboscada con colaboradores apostados en rutas clave. Gedo, aventurero humano al que Lili había robado, la hace tropezar, la golpea repetidamente y le quita su equipo, incluida una espada mágica.

- **Evento ampliado:** `EVT-DM-V02-GEDO-CAPTURES-LILI-001`.
- **Ficha nueva:** `CHAR-GEDO`, limitada a los datos que ofrece el capítulo.

#### Kanu y la traición de Soma Familia · líneas 8125–8397

Kanu, Beastman de mediana edad y miembro de Soma Familia, exige a Gedo que entregue lo robado. Kanu y otros miembros utilizan tres fragmentos de Hormigas Asesinas heridas para atraer a más monstruos mediante la hormona que liberan. Gedo huye y abandona las pertenencias. Kanu finge rescatar a Lili, obtiene la llave de una caja fuerte de alquiler que contiene joyas de Gnomo y luego la arroja como cebo ante las Hormigas Asesinas para escapar. La escena muestra la desesperación de Lili y el reconocimiento de que desea vivir con alguien que la necesite.

- **Evento ampliado:** `EVT-DM-V02-SOMA-ABANDONS-LILI-AS-BAIT-001`.
- **Ficha nueva:** `CHAR-KANU`; la afiliación a Soma Familia se conserva, sin inventar nivel ni cargo.
- **Límite:** la conducta del grupo no se generaliza a toda Soma Familia ni se atribuye una orden a Soma.

#### Bell rescata a Lili y se reconcilian · líneas 8391–8707

Bell interrumpe el ataque con Firebolt, encuentra a Lili y le da una poción de recuperación. Lili le entrega la Daga de Hestia. Bell combate con Firebolt, una poción de recuperación de Poder Mental que costó 8.700 Varisu y sus dagas. Lili confiesa el reparto desigual de dinero, los precios exagerados y el intento de robar la daga. Bell primero responde torpemente que la ayuda porque es una chica, pero después precisa que la ayuda porque es ella y porque no quiere que desaparezca. Lili llora, lo abraza y se disculpa. La reconciliación conserva su dimensión emocional: Lili reconoce su soledad y el deseo de vivir con otra persona.

- **Evento ampliado:** `EVT-DM-V02-BELL-RESCUES-LILI-AND-RECONCILES-001`.
- **Límite:** la traducción menciona «12 veces en total» al describir las mentiras sobre precios; no se fuerza una interpretación más precisa que la fuente.

#### Reencuentro y nuevo acuerdo · líneas 8711–8793

Han pasado exactamente dos días sin contacto. Bell vuelve a encontrar a Lili frente a la puerta oeste de Babel y le ofrece trabajar otra vez con él. Lili acepta y ambos reinician su equipo de dos personas.

- **Evento ampliado:** `EVT-DM-V02-BELL-AND-LILI-REHIRE-001`.
- **Temporalidad:** se conserva el intervalo exacto de dos días; no se calculan fechas de calendario.

### Reconciliación de registros

- **Nueve acontecimientos existentes ampliados:** muerte de los padres de Lili; emboscada de Ogros en el piso 10; abandono de Bell por Lili; revelación de la identidad Hobbit; conversación Eina/Hestia; captura por Gedo; traición de Kanu y Soma Familia; rescate/reconciliación de Bell y Lili; recontratación frente a Babel.
- **Un acontecimiento nuevo:** petición de Eina a Ais, `EVT-DM-V02-EINA-REQUESTS-AIS-HELP-BELL-001`.
- **Personajes reutilizados:** Bell, Liliruca, Eina, Ais, Hestia y Soma; Familia Soma reutilizada.
- **Fichas nuevas:** Gedo y Kanu, sin apellidos, niveles ni cargos inventados.
- **Lugares:** solo se reutilizan Orario, Babel y Dungeon; no se crean ubicaciones nuevas.
- **Cronología:** la petición de Eina a Ais se sitúa antes del combate del piso 10 en orden relativo; los interludios Eina/Hestia se conservan como escenas intercaladas. El reencuentro queda exactamente dos días después de la separación.
- **Fuentes:** DMR-063-SRC-001 se añade como procedencia independiente en cada registro modificado. DMR-060 permanece preservado como fuente histórica separada.
- **Métricas recalculadas:** catálogo 258 registros; 87 personajes; 82 fichas de eventos; cronología 65 eventos; 59 referencias de lugar; 28 IDs reservados; 263 relaciones explícitas.
- **Duplicados:** ninguno entre el conjunto de IDs enumerado por el encargo y los registros creados. Los nueve eventos existentes se reutilizaron.

## Volumen 2 · DMR-063 · Parte 7: epílogo «Detrás de las Escenas» · líneas 8797–8862

- [x] Recuperar el blob original `9b884520a3b5aa30d25b8b2dfc8721d54b52464e` y comprobar que la versión de la rama y `main` conserva exactamente ese mismo blob.
- [x] Leer el intervalo completo 8797–8862. El epílogo abre en la línea 8797; el texto narrativo se extiende por 8801–8839; el documento termina tras las notas al pie de 8849–8861 y una línea final vacía.
- [x] Reconciliar el acontecimiento existente `EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001` con la evidencia DMR-063, sin crear un ID nuevo ni retirar DMR-060.
- [x] Ampliar la ficha del evento, la entrada de cronología, el índice de acontecimientos y el perfil de Ais con el localizador Markdown 8801–8839.
- [x] Mantener la secuencia relativa posterior a `EVT-DM-V02-BELL-AND-LILI-REHIRE-001`; no inventar fecha absoluta, encuentro dialogado ni relación permanente.
- [x] Registrar la búsqueda de Bell a petición de Eina, el hallazgo de la protección defensiva color jade desgastada y la interpretación de Ais como pista. La mención final al «conejo blanco» no se convierte en una identidad independiente ni en confirmación explícita de encuentro.
- [x] Identificar las tres imágenes JPEG/Base64 de las líneas 8841, 8843 y 8845; inspeccionadas en Parte 8, sin derivar hechos narrativos ni duplicar registros.
- [x] Conservar las notas al pie globales del documento (líneas 8849–8861) sin convertirlas en acontecimientos.
- **Reconciliación:** el registro del Protector de Jade ya existía en DMR-060. El catálogo conserva 258 registros; 87 personajes; 82 fichas de eventos; 28 IDs reservados; 263 relaciones. La cronología conserva 65 eventos únicos, 3 ubicaciones únicas y 59 referencias de ubicación. No se introdujeron duplicados.
- **Límite de fuente:** las líneas 8794–8795 pertenecen al cierre anterior y quedan fuera del intervalo autorizado de Parte 7. El Markdown original no se modificó.
- **Resultado visual (Parte 8):** las tres imágenes del epílogo fueron inspeccionadas; integridad JPEG/Base64 y contenido observables documentados. Esto no equivale a una inspección página por página del PDF de 246 folios.
- **Resultado lingüístico (Parte 8):** `LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE`; no se encontró texto japonés verificable en las fuentes versionadas o registradas.
- **Continuidad:** `CONT-MAIN-LN` únicamente. DMR-060 conserva sus referencias PDF independientes y no se usa para completar vacíos de DMR-063.

### Checkpoint vigente · después de la Parte 7

- Capítulo 05 y epílogo procesados; el intervalo narrativo final comprobado llega a la línea 8839 y el expediente de fuente cubre 8797–8862.
- No queda otro bloque narrativo del Volumen 2 pendiente dentro de este Markdown.
- DMR-063 documenta Partes 1–8; el Volumen 2 continúa `PARTIAL / IN_PROGRESS` porque el cotejo japonés-español sigue bloqueado por ausencia de fuente original.
- Fuente original intacta, blob `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`.
- Próximo trabajo: conseguir una fuente japonesa autorizada y verificable del epílogo; no reabrir la extracción narrativa ya validada.


## DMR-063 · Parte 8 · Auditoría visual y lingüística (2026-11-29)

### A. Auditoría visual

**Resultado del conjunto de tres imágenes: PASS.** Se recuperaron desde el blob original `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`, se decodificaron y se inspeccionaron visualmente. Los tres Base64 son canónicos y completos; los JPEG contienen SOI `FFD8`, EOI `FFD9` y un segmento de imagen válido.

| Identificador / línea | Integridad | Contenido observable | Relación con el epílogo / lore | Certeza |
|---|---|---|---|---|
| DMR-063-VIS-001 · 8841 | JPEG 800×1200, 369.273 bytes; Base64 492.364 caracteres | Ficha monocroma con rótulo «Liliruca Arde»: Soma Familia, Hobbit, Ayudante, piso alcanzado 11, daga/arco/flecha, 300 Varisu. Describe los Guantes de Ayudante y señala marrón como color favorito de Lili. | Anexo suplementario de personaje/equipo, no escena del epílogo. Coherente con DMR-060 PDF p.244; no crea evento. | Alta para rótulos legibles e identificación impresa. |
| DMR-063-VIS-002 · 8843 | JPEG 800×1200, 162.064 bytes; Base64 216.088 caracteres | Ficha de Estado Lv.1: Fuerza I42, Resistencia I42, Destreza H143, Agilidad G285, Magia F317; incluye Cinder Ella, cantos de transformación/liberación, Héroe Anónimo y Ballesta Pequeña (diseñada para Hobbits, Goibniu Familia). | Anexo de Estado, magia y equipo. El panel no imprime el nombre de su titular: atribución a Liliruca solo moderada por continuidad visual. No asignar propiedad individual de la ballesta ni crear entidad/evento. | Alta para datos visibles; moderada para asociación personal. |
| DMR-063-VIS-003 · 8845 | JPEG 976×1268, 233.058 bytes; Base64 310.744 caracteres | Cubierta del Volumen 2, título japonés `ダンジョンに出会いを求めるのは間違っているだろうか 2`, Fujino Omori, sello GA y créditos superpuestos Sorotrans / Mugetsu123; marca Kurosaki-Vizard Translation. | Identifica cubierta/edición y créditos visibles, pero no contiene texto narrativo japonés del epílogo. No crea evento. | Alta para el contenido visual y créditos legibles. |

Las imágenes son anexos posteriores al texto narrativo (8801–8839). Esta comprobación solo cubre los tres JPEG incrustados en Markdown; no equivale a una inspección visual página por página de los 246 folios del PDF privado.

### B. Auditoría lingüística japonés-español

`LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE`.

No se encontraron transcripciones o archivos del texto japonés del Volumen 2 en el árbol versionado de la rama de PR #236 ni en `main`. Las búsquedas del repositorio con el título japonés y el autor tampoco devolvieron fuentes. El registro DMR-060 identifica una traducción española privada/no editorial; DMR-063 es una transcripción de esa traducción. Ambos mantienen la fidelidad al japonés sin verificar.

La cubierta de 8845 muestra título y créditos, no el pasaje del epílogo. No se compararon frases, nombres, tratamientos, pronombres, tiempos verbales ni omisiones; no se detectaron ni propusieron correcciones porque falta la fuente. Para desbloquear la auditoría se requiere texto japonés verificable y autorizado del epílogo equivalente a Markdown lines 8801–8839, con edición y localizador.

### C. Reconciliación y cierre de integridad

- El blob de la fuente sigue siendo idéntico en rama y `main`: `9b884520a3b5aa30d25b8b2dfc8721d54b52464e`; no se modificó el Markdown original.
- Se conserva un solo `EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001`, con procedencias DMR-060 y DMR-063; su relación temporal continúa después de `EVT-DM-V02-BELL-AND-LILI-REHIRE-001`.
- Métricas verificadas en los JSON de la rama: catálogo 258 registros, 87 personajes, 82 fichas de eventos, 28 IDs reservados, 109 documentos y 263 relaciones; cronología 65 eventos, 3 ubicaciones y 59 referencias de ubicación. No se hallaron IDs duplicados en las colecciones comprobadas.
- Las imágenes no justifican nuevos personajes, acontecimientos, ubicaciones, relaciones ni IDs.

### D. Resultado de Parte 8

- Auditoría visual de las tres imágenes: `PASS`.
- Auditoría lingüística: `BLOCKED`, fuente japonesa ausente.
- DMR-063 / Volumen 2: `PARTIAL / IN_PROGRESS`; no se declara documentalmente completo.
- Test automatizado `tests/test_danmachi_dmr063_visual_assets.cjs`: PASS. CI sobre SHA `1fafee59c11d6c7721a1b2f8b9e9f03306db8306`: DanMachi Lore and Retrieval Integrity #2480 PASS (https://github.com/jonhararagi/wordwaifu/actions/runs/46290740505); Validate WordWaifu #4233 push PASS (https://github.com/jonhararagi/wordwaifu/actions/runs/46290735690) y #4234 pull_request PASS (https://github.com/jonhararagi/wordwaifu/actions/runs/46290740463), todos sobre SHA `1fafee59c11d6c7721a1b2f8b9e9f03306db8306`.


## DMR-063 · Parte 12 · Auditoría de continuidad desde el Markdown (2026-12-06)

### A. Estado de la fuente y trazabilidad

- Fuente exclusiva: lore/danmachi/volumes/main/Volumen [02] • DanMachi.md.
- Blob verificado en main y en la rama de trabajo: 9b884520a3b5aa30d25b8b2dfc8721d54b52464e. El archivo conserva 8.862 líneas.
- La ruta del Markdown original no aparece entre los 47 archivos del diff de PR #236. No se modificó el texto narrativo ni los anexos.
- main al iniciar esta auditoría: ffd989c39ed9d9c076223bcb24c42f3a41b931ce. HEAD de la rama auditada: 9aabaf657340a9e9b9741d1a3fc18702bf330b87.

### B. Rangos verificados contra el archivo actual

| Unidad | Encabezado Markdown | Cobertura narrativa / documental |
|---|---:|---:|
| Prólogo «Las Burlas de los Débiles» | 13 | 13–74 |
| Capítulo 01 «Tras el Encuentro, un Ayudante» | 75 | 75–1391 |
| Capítulo 02 «Las Circunstancias de la Ayudante» | 1395 | 1395–3470 |
| Capítulo 03 «La Magia es una Magia que Invoca una Almohada de Regazo» | 3471 y 3473 | 3471–5575 |
| Capítulo 04 «Vino de Dios» | 5577 | 5579–6913 |
| Capítulo 05 «Reinicio» | 6917 | 6919–8795 |
| Epílogo «Detrás de las Escenas» | 8797 | documento 8797–8862; narración 8801–8839 |

- La Parte 1 documenta en un único bloque el prólogo y el Capítulo 01 (13–1391); el encabezado real del Capítulo 01 está en 75.
- El Capítulo 03 mantiene su título partido en dos encabezados consecutivos (3471 y 3473), anomalía de formato ya registrada en la Parte 3. No es un capítulo duplicado y no se corrigió el original.
- El Capítulo 03 se cubrió consecutivamente en Parte 3 (3471–3685) y Parte 4 (3687–5575). El Capítulo 04 comienza con su encabezado en 5577 y su primera línea narrativa en 5579.
- El Capítulo 05 comienza con encabezado en 6917 y narración en 6919. El epílogo empieza en 8797; no queda un capítulo narrativo posterior sin registrar en este Markdown.
- Recursos del epílogo: JPEG/Base64 en 8841, 8843 y 8845. Notas al pie/documentales: 8849–8861. La última línea 8862 está vacía. Los tres JPEG ya fueron inspeccionados y sus propiedades de integridad se validan mediante el test dedicado; esto no representa una inspección página por página de los 246 folios del PDF privado.

### C. Revisión lingüística de superficie del español

**Resultado de la subauditoría ortográfica/gramatical interna: PASS como identificación de hallazgos. Resultado global del cotejo lingüístico: BLOCKED.**

Esta revisión usa únicamente el texto español presente en el Markdown. Permite detectar grafías y concordancias visibles, pero no determina si son errores de traducción ni permite reconstruir el sentido japonés. Se registran las siguientes correcciones candidatas, sin aplicarlas:

| Línea | Forma actual | Observación de superficie |
|---:|---|---|
| 8797 | «Epilogo» | La forma ortográfica es «Epílogo». |
| 8807 | «quedo atrapada» | En pasado: «quedó atrapada». |
| 8817 | «Entonces, ¿Qué debería hacer…?» | La interrogativa integrada después de la coma va normalmente en minúscula: «¿qué…?». |
| 8821 | «quedo … en sus pensamiento» | «quedó» lleva tilde y «pensamientos» debe concordar en plural. |
| 8827 | «parecia haber caído» | «parecía» lleva tilde. |
| 8829 | «parecia haberse desgastado» | «parecía» lleva tilde. |
| 8831 | «¿Por qué esta en este lugar?» | Como verbo estar: «¿Por qué está…?». |
| 8839 | «salto rápidamente» | En pasado: «saltó rápidamente». |
| 8851 | « usare / termino / ingles » | En la nota: «usaré / término / inglés». |
| 8855 | «deje / ingles» | En la nota: «dejé / inglés». |
| 8859 | «deje / ingles / cual» | En la nota: «dejé / inglés / cuál». |

Observaciones que no se clasifican como errores confirmados:
- Línea 8803: la secuencia «cadáveres … y todavía luchaban en el suelo» presenta una posible contradicción semántica. No se decide si el referente está mal traducido ni se propone sustituir el verbo sin una fuente japonesa.
- Líneas 8805, 8807 y 8815: hay construcciones de fluidez discutible o repetición («tenía … tenía»), pero pueden ser calcos o decisiones estilísticas de la traducción. Se conservan como observaciones, no como correcciones firmes.
- Las notas de 8849–8861 son comentarios del traductor y no acontecimientos narrativos. Sus correcciones ortográficas candidatas no deben alterar el lore.

**Límite lingüístico:** LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE. Sigue sin existir en el árbol versionado o en el expediente una transcripción japonesa narrativa autorizada/verificable del epílogo, con edición y localizador, que permita cotejar 8801–8839. La revisión española de superficie no reemplaza ese cotejo. El texto fuente permanece intacto y las sugerencias no se aplicaron.

### D. Integración y CI del HEAD previo a este addendum

- PR #236: abierta, no fusionada, draft=false, mergeable=true; no se ejecutó el merge.
- Comparación GitHub: 83 commits por delante de main, 0 por detrás; 47 archivos modificados, 2.598 adiciones y 85 eliminaciones. La fuente Markdown no forma parte del diff.
- Validate WordWaifu push #4261, run 47349309360: completed/success, intento 2, job validate con 28 pasos exitosos. https://github.com/jonhararagi/wordwaifu/actions/runs/47349309360
- Validate WordWaifu pull_request #4262, run 47349320798: completed/success, job validate con 28 pasos exitosos. https://github.com/jonhararagi/wordwaifu/actions/runs/47349320798
- DanMachi Lore and Retrieval Integrity #2492, run 47349320823: completed/success, job Catalog/retrieval/browser smoke con 29 pasos exitosos. https://github.com/jonhararagi/wordwaifu/actions/runs/47349320823
- Esos tres resultados corresponden al HEAD 9aabaf657340a9e9b9741d1a3fc18702bf330b87; no se heredan a un commit documental posterior.
- No se fusionó ni cerró la PR. La integración continúa sujeta a autorización expresa del propietario del proyecto.

**Dictamen:** continuidad del Markdown, rangos y trazabilidad: PASS. Revisión ortográfica superficial: PASS como identificación de observaciones, sin modificar la fuente. Cotejo japonés-español: BLOCKED. DMR-063 / Volumen 2: PARTIAL / IN_PROGRESS.

## DMR-063 · Parte 13 · Auditoría de HEAD documental y CI — 2026-12-08

### A. Estado remoto auditado

Snapshot de entrada antes de esta actualización documental:

- PR #236: **OPEN**, no fusionada, draft=false, mergeable=true, mergeable_state=clean.
- Rama: work/dmr-063-volume2-markdown-part4-2026-11-22; base: main.
- HEAD de entrada: ff821d6f0eab04dacf471d4711e342da7686b410.
- SHA de main: ffd989c39ed9d9c076223bcb24c42f3a41b931ce.
- Comparación GitHub: **84 commits ahead, 0 behind**; merge base igual a main.
- La PR mantiene 47 archivos en su diff agregado. El Markdown narrativo original no aparece en los archivos modificados.
- El commit de continuidad ff821d6f0eab04dacf471d4711e342da7686b410 fue inspeccionado individualmente: **exactamente cinco archivos**, 116 adiciones y 0 eliminaciones:
  1. docs/COMPLETION_AUDIT.md
  2. docs/ROADMAP.md
  3. docs/STATUS.md
  4. lore/danmachi/WORK_QUEUE.md
  5. este expediente DMR-063.
- No hay commits posteriores al HEAD de entrada en la rama en el momento de la consulta.

### B. CI del HEAD exacto de entrada

Los tres workflows terminaron en completed/success, todos sobre ff821d6f0eab04dacf471d4711e342da7686b410, sin pasos fallidos:

| Workflow | Workflow ID | Ejecución | Evento | Resultado registrado por GitHub (UTC) |
|---|---:|---:|---|---|
| Validate WordWaifu | 379206233 | #4263 · [47613784961](https://github.com/jonhararagi/wordwaifu/actions/runs/47613784961) | push | completed/success · 2026-12-06 05:36:41 |
| Validate WordWaifu | 379206233 | #4264 · [47613788840](https://github.com/jonhararagi/wordwaifu/actions/runs/47613788840) | pull_request | completed/success · 2026-12-06 05:36:47 |
| DanMachi Lore and Retrieval Integrity | 381227019 | #2493 · [47613788817](https://github.com/jonhararagi/wordwaifu/actions/runs/47613788817) | pull_request | completed/success · 2026-12-06 05:36:42 |

Los dos jobs validate finalizaron con 28 pasos exitosos cada uno. El job Catalog, retrieval and browser smoke finalizó con 29 pasos exitosos e incluyó Test DMR-063 embedded JPEG and source integrity. Los tres runs fueron del intento 1. Los tiempos indicados son el campo updated_at del run ya completado.

**CI del HEAD de entrada: PASS (3/3).** No se reutilizaron ejecuciones de SHAs anteriores.

### C. Fuente narrativa y anexos

- Archivo: lore/danmachi/volumes/main/Volumen [02] • DanMachi.md.
- Blob verificado en la rama y en main: 9b884520a3b5aa30d25b8b2dfc8721d54b52464e.
- Extensión: **8.862 líneas**. La ruta no forma parte del diff de la PR. No se modificó el texto ni se aplicaron correcciones ortográficas.
- Encabezados comprobados: prólogo línea 13; Capítulos 01–05 en 75, 1395, 3471, 5577 y 6917; epílogo en 8797. Se conservan los rangos narrativos ya reconciliados: Cap. 01 75–1391; Cap. 02 1395–3470; Cap. 03 3471–5575; Cap. 04 5579–6913; Cap. 05 6919–8795; epílogo 8797–8862, narración 8801–8839.
- Los tres recursos JPEG/Base64 del epílogo se decodificaron y validaron en sus líneas originales:
  - Línea 8841: JPEG válido, 800×1200, 369.273 bytes decodificados.
  - Línea 8843: JPEG válido, 800×1200, 162.064 bytes decodificados.
  - Línea 8845: JPEG válido, 976×1268, 233.058 bytes decodificados.
  Los tres conservan marcadores JPEG SOI/EOI y dimensiones identificables. La inspección visual previa de los recursos permanece documentada en Parte 8; esto no afirma una inspección página por página de los 246 folios del PDF.

### D. Catálogo, cronología y referencias

Las estructuras se recalcularon desde ff821d6f0eab04dacf471d4711e342da7686b410:

- Catálogo: **258 registros**, incluidos 87 character, 14 deity_character y 82 event.
- IDs reservados: **28**; relaciones explícitas: **263**; documentos registrados: **109**.
- Cronología: **65 eventos**, 65 IDs únicos; **3 ubicaciones** y **59 referencias de ubicación**.
- IDs duplicados en registros de catálogo, IDs reservados o eventos cronológicos: **0**. No hay colisiones entre IDs de registros y reservas.
- Los 65 eventos de cronología tienen registro correspondiente en el catálogo. Los 263 extremos from/to de relaciones apuntan a registros existentes. Las rutas de los registros, documentos y fichas de eventos comprobadas existen en el árbol Git; las 59 referencias apuntan a ubicaciones registradas.
- EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001: una aparición en catálogo y una en cronología. Conserva ambas procedencias independientes, DMR-060 y DMR-063.
- La ficha del Protector de Jade mantiene el epílogo como referencia contextual no concluyente. La mención al «conejo blanco» no se convirtió en identificación, encuentro ni conclusión que el texto no confirme.

### E. Auditoría lingüística

LINGUISTIC_AUDIT: BLOCKED_SOURCE_UNAVAILABLE

Continúa faltando el texto japonés narrativo autorizado y verificable de las líneas españolas 8801–8839, con edición y localizador. Se conserva la revisión superficial del español y sus observaciones ortográficas/estilísticas, sin aplicar correcciones al Markdown original. No se valida la traducción ni se inventan equivalencias japonesas. El Volumen 2 sigue **PARTIAL / IN_PROGRESS**, no COMPLETED.

### F. Dictamen e integración

Sobre el HEAD de entrada ff821d6f0eab04dacf471d4711e342da7686b410: auditoría remota, CI, preservación de fuente e integridad estructural **PASS**; técnicamente **READY FOR MERGE**. La integración continúa requiriendo autorización expresa del propietario del proyecto.

Esta Parte 13 actualiza este expediente y los cuatro documentos de continuidad existentes en un único commit documental. Ese commit genera un HEAD posterior al auditado arriba y debe recibir sus propias ejecuciones de CI antes de considerarse verificado. No se ejecuta merge, cierre de PR, eliminación de rama ni auto-merge.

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


