# Índice maestro de acontecimientos

## Estado

Índice inicial de clases de eventos. No representa un catálogo confirmado de todos los acontecimientos canónicos. Cada evento real se añadirá con un ID propio y se enlazará a fuente, personajes, lugares, Familias y volúmenes.

## Familias de eventos por investigar

| Grupo | Prefijo sugerido | Temas que deberán indexarse | Estado |
|---|---|---|---|
| Mitos y eras antiguas | EVT-ANCIENT | Origen del mundo, amenazas antiguas, héroes legendarios, historias de dragones | Pendiente de fuentes |
| Descenso de dioses | EVT-DESCENT | Llegadas, reglas acordadas, primeros pactos, consecuencias sociales | Pendiente |
| Historia de Orario | EVT-ORARIO | Fundación, evolución urbana, Guild, Babel y cambios institucionales | Pendiente |
| Monstruos y Dungeon | EVT-DUNGEON | Descubrimientos de pisos, anomalías, expediciones, monstruos excepcionales | Pendiente |
| Zeus/Hera | EVT-ZH | Formación, miembros, expediciones, enfrentamientos y caída | Prioridad alta |
| Dragón Negro | EVT-OEBD | Apariciones, enfrentamientos, víctimas, supervivientes y objetivo futuro | Prioridad alta; fuentes pendientes |
| Astrea Familia | EVT-AST | Integrantes, incidentes, supervivientes, consecuencias posteriores | Prioridad alta |
| Familias y conflictos | EVT-FAMILY | Alianzas, guerras, disoluciones, cambios de liderazgo y expediciones | Pendiente |
| Hestia y Bell | EVT-HB | Llegada de Hestia, encuentro con Bell, creación de la Familia y primeras misiones | Prioridad crítica |
| Loki Familia | EVT-LOKI | Reclutamientos, expediciones, cambios de rango, conflictos y decisiones internas | Prioridad alta |
| Freya Familia | EVT-FREYA | Afiliaciones, maniobras, conflictos y efectos sobre Bell/Orario | Prioridad alta; spoilers |
| Arcos por volumen | EVT-VOL | Un registro por acontecimiento relevante de cada volumen principal | Pendiente del inventario bibliográfico |
| Historias paralelas | EVT-SIDE | Acontecimientos de Sword Oratoria, Familia Chronicle, Astrea Record y otros materiales oficiales | Pendiente de clasificación |
| Futuro AU del OC | EVT-AU | Llegada, encuentros, decisiones, reclutamiento y consecuencias de la historia original del autor | Solo decisiones aprobadas |

## Plantilla de evento por añadir

- event_id:
- canonical_title:
- aliases:
- description_short:
- chronology_start:
- chronology_end:
- time_precision:
- participants:
- location_ids:
- familia_ids:
- related_event_ids:
- primary_source_ids:
- secondary_sources:
- continuity_scope: main, side_story, game, adaptation, au o unknown
- canon_status: verified, provisional, disputed, author_override o unknown
- spoilers: none, mild, major o endgame
- impact: local, character, familia, city, world o endgame
- duplicate_of:
- notes:

## Regla

Dos escenas que describen el mismo acontecimiento deben enlazarse a un solo ID canónico con varias fuentes, no convertirse en eventos duplicados. Si las versiones difieren materialmente, crear registros relacionados con una nota de discrepancia, sin borrar las fuentes originales.

## Eventos candidatos ya registrados

- [Índice de eventos candidatos](../events/00-indice-candidatos.md)
- Descenso de las deidades: `EVT-DM-DESCENT-001`.
- Zeus/Hera y derrotas de Behemoth/Leviathan: `EVT-DM-GREAT-QUESTS-001` (resultado respaldado por referencia oficial; fecha y secuencia pendientes).
- Zeus/Hera y Dragón Negro: `EVT-DM-ZH-OEBD-001`.
- Caída/pérdida de posición de Zeus y Hera: `EVT-DM-ZH-FALL-001`.
- Llegada de Hestia al mundo inferior: `EVT-DM-HESTIA-DESCENT-001`.
- Primer encuentro Bell–Hestia: `EVT-DM-BELL-MEETS-HESTIA-001`.
- Eina como asesora de Bell: `EVT-DM-EINA-ADVISOR-001`.
- Llegada del OC a Orario: `AU-EVT-OC-ARRIVAL-001` (propuesta del autor).
- Interacción del OC con Eina: `AU-EVT-OC-EINA-001` (propuesta del autor).
- Reclutamiento del OC por Loki: `AU-EVT-OC-LOKI-RECRUITMENT-001` (propuesta del autor).
- Loki llama “Bell” al OC: `AU-EVT-LOKI-NAMES-OC-BELL-001` (propuesta del autor).

Estos registros facilitan la siguiente tanda, pero las seis entradas de canon siguen pendientes de cotejo y las cuatro entradas AU requieren decisión expresa del autor.


## Eventos de los volúmenes principales 1 y 2 (DMR-060/061)

**V1 — CONT-MAIN-LN**
- `EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-MINOTAUR-001` — actualización inicial de Estado posterior al Minotauro; snapshot p. 33 y Habilidad revelada desde la perspectiva de Hestia (PDF pp. 30–36).
- `EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-FIRST-EXCURSION-001` — segunda actualización del Estado tras la primera incursión; snapshot p. 54 y conversación sobre Resistencia en p. 55.
- `EVT-DM-V01-BELL-MEETS-SEAL-FLOVER-001` — Bell conoce a Seal Flover; devolución de Piedra Mágica, desayuno ofrecido e invitación aceptada a cenar (PDF pp. 42–46).
- `EVT-DM-V01-BELL-DEFEATS-KOBOLD-PARTY-001` — combate contra el grupo de Kobolds y recuperación de fragmentos y garra (PDF pp. 46–51).
- `EVT-DM-V01-BELL-DEFEATS-GOBLIN-AND-GETS-TOOTH-001` — Bell derrota a un Goblin y recoge un Diente de Goblin (PDF p. 53).
- `EVT-DM-V01-BELL-RECEIVES-FALNA-001` — Falna en biblioteca (PDF pp. 211–214).
- `EVT-DM-V01-HESTIA-PETITIONS-HEPHAISTOS-DAGGER-001` — Hestia pide una daga para Bell durante el Banquete y Hephaistos acepta forjarla tras dos días de insistencia (p.115; pp.129–133).
- `EVT-DM-V01-HEPHAISTOS-GIVES-DAGA-HESTIA-001` — Hephaistos entrega la daga terminada a Hestia (pp. 145–146), posterior al evento de petición y forja.
- `EVT-DM-V01-FREYA-LOKI-CAFE-MEETING-001` — Freya se reúne con Loki y Ais durante el Festival y reconoce a Bell entre la multitud (pp. 139–145).
- `EVT-DM-V01-BELL-HESTIA-FESTIVAL-DATE-001` — encuentro en Festival de Monstruos (pp. 150–165).
- `EVT-DM-V01-FREYA-CHARMS-AND-RELEASES-SILVERBACK-001` — Encanto y liberación de un Silverback (pp. 159–167).
- `EVT-DM-V01-GANESHA-RESPONDS-TO-MONSTER-ESCAPE-001` — respuesta ante nueve fugas reportadas y confirmación pública de la derrota (pp. 170–203).
- `EVT-DM-V01-BELL-HESTIA-SILVERBACK-CHASE-001` — persecución, señuelo y promesa familiar (pp. 173–195).
- `EVT-DM-V01-HESTIA-UPDATES-BELL-GIVES-DAGA-001` — actualización de Estado y entrega de daga (pp. 193–196).
- `EVT-DM-V01-BELL-DEFEATS-SILVERBACK-001` — derrota del Silverback y recepción de la noticia por Ais (pp. 196–203).
- `EVT-DM-V01-HESTIA-EXPLAINS-DAGA-AND-LOAN-001` — origen, deuda y contrato de la daga (pp. 203–208).

**V2 — CONT-MAIN-LN**
- `EVT-DM-V02-AIS-UDAEUS-001` — combate contra Udaeus (pp. 106–111).
- `EVT-DM-V02-AIS-REACHES-LV6-RUMOR-001` — rumor una semana después, no confirmación (p. 111).
- `EVT-DM-V02-BELL-FIREBOLT-ACQUISITION-001` / `EVT-DM-V02-BELL-FIREBOLT-TEST-001` — adquisición y prueba de Firebolt.
- `EVT-DM-V02-BELL-EXHAUSTS-RECOVERY-POTIONS-001` — tres días antes de Naaza (p. 167).
- `EVT-DM-V02-BELL-BUYS-MIND-POTION-NAZA-001` — compra a Naaza (pp. 167–169).
- `EVT-DM-V02-BELL-WITNESSES-LILI-HARASSMENT-001` — Bell ve el hostigamiento a Lili (pp. 169–170).
- `EVT-DM-V02-LILI-OBSERVES-BELL-FIREBOLT-001` — Firebolt observado el día antes del piso 10 (p. 198).
- `EVT-DM-V02-FLOOR10-OGRE-AMBUSH-001` — Ogros y Arsenal del Dungeon (pp. 195–212).
- `EVT-DM-V02-LILI-ABANDONS-BELL-001` — Lili toma la daga y abandona a Bell (pp. 212–214).
- `EVT-DM-V02-LILI-PARENTS-DIE-IN-DUNGEON-001` — recuerdo de los padres de Lili (p. 216; piso y fecha desconocidos).
- `EVT-DM-V02-LILI-REVEALS-HOBBIT-IDENTITY-001` — Cinder Ella retira el disfraz Beastman y revela que Lili es Hobbit (pp. 214–221).
- `EVT-DM-V02-HESTIA-EINA-DISCUSS-LILI-001` — Eina habla en privado con Hestia sobre Lili (pp. 218–219; escena paralela a la huida).
- `EVT-DM-V02-GEDO-CAPTURES-LILI-001` — Gedo embosca y captura a Lili (pp. 221–224; piso 7).
- `EVT-DM-V02-SOMA-ABANDONS-LILI-AS-BAIT-001` — Kanu y miembros de Soma usan a Lili como cebo (pp. 224–229; piso 7).
- `EVT-DM-V02-BELL-RESCUES-LILI-AND-RECONCILES-001` — rescate y reconciliación (pp. 230–237).
- `EVT-DM-V02-BELL-AND-LILI-REHIRE-001` — reencuentro y nueva contratación dos días después (pp. 237–240).
- `EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001` — Ais encuentra el Protector de Jade (DMR-060, PDF pp. 242–243; DMR-063, Markdown lines 8801–8839).

**Reserva de procedencia:** ambos PDFs son traducciones privadas de la novela ligera original oficial, no cotejadas con japonés. Los números indicados son páginas físicas PDF. Las fichas visuales de V1/V2 requieren auditoría integral adicional.
- `EVT-DM-V01-BELL-HEARS-LOKI-RETELL-MINOTAUR-001` — Bell oye a la Familia Loki burlarse de su rescate del Minotauro en La Señora de la Abundancia y se marcha decidido a fortalecerse (PDF pp. 57–72).

- EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-WAR-SHADOW-001 — tercera actualización del Estado y promesa mutua tras la incursión del sexto piso (PDF pp.91–97); [Deseo Inquebrantable] sigue oculta a Bell.
- EVT-DM-V01-BELL-RETURNS-TO-SEAL-AND-APOLOGIZES-001 — Bell vuelve a La Señora de la Abundancia, paga lo adeudado y acepta una cesta de comida de Seal; la visita concluye cuando sale del local (PDF pp.98–102).
- EVT-DM-V01-GANESHA-GOD-BANQUET-001 — Ganesha organiza el Banquete de Dios; Hestia se reencuentra con Hephaistos y pide un arma para Bell. La petición conserva evento propio (PDF pp.104–115).
- EVT-DM-V01-BELL-FIGHTS-DUNGEON-LIZARD-GOBLIN-AND-RETURNS-001 — Bell derrota a un Dungeon Lizard y un Goblin en el cuarto piso, recoge fragmentos de Piedra Mágica y regresa hacia Babel; ocurre dos días después del Banquete (PDF pp.117–120; ancla en p.125).
- EVT-DM-V01-BELL-OBSERVES-MONSTER-FESTIVAL-PREPARATIONS-001 — Bell observa en Babel el traslado de cajas y oye conversaciones sobre la preparación del Festival de Monstruos (PDF pp.121–123).
- EVT-DM-V01-BELL-RECEIVES-RECOVERY-POTIONS-FROM-MIACH-001 — Miach entrega a Bell dos pociones de recuperación como cortesía, dos días después del Banquete (PDF pp.124–127).

- EVT-DM-V01-HESTIA-SEARCHES-BELL-AND-CARES-FOR-HIM-001 — Hestia busca a Bell durante la noche, lo recibe herido y lo cuida; Bell expresa que quiere hacerse más fuerte (PDF pp.87–90).



### V2 · Parte 1, extracción exclusiva del Markdown (CONT-MAIN-LN)

- `EVT-DM-V02-BELL-DEFEATS-ANT-KILLER-001` — Bell derrota una Ant Killer en el séptimo piso; Markdown lines 75–173.
- `EVT-DM-V02-BELL-EINA-ARMOR-SHOPPING-001` — Bell y Eina compran equipo en Babel; Markdown lines 397–1045.
- `EVT-DM-V02-BELL-FIRST-MEETS-LILI-001` — Bell protege a una joven Hobbit, Ryuu ahuyenta al perseguidor y al día siguiente Lili ofrece ser Ayudante; Markdown lines 1049–1391.

Estos tres eventos son distintos de los sucesos posteriores ya indexados en V2. En particular, el primer encuentro con Lili no se fusiona con `EVT-DM-V02-BELL-WITNESSES-LILI-HARASSMENT-001`.

### V2 · Parte 4 del Capítulo 03 (DMR-063 · CONT-MAIN-LN)

- EVT-DM-V02-FREYA-OBSERVES-BELL-AND-LEAVES-BOOK-001 — Freya observa a Bell y decide dejar un libro; la identidad con el volumen que aparece después en la Señora de la Abundancia es inferencial (Markdown lines 3897–4103, 4211–4297).
- EVT-DM-V02-LILI-SAVES-BELL-WITH-MAGIC-SWORD-001 — Lili salva a Bell con una Espada Mágica durante una emboscada del séptimo piso (Markdown lines 4301–4475).
- EVT-DM-V02-AIS-RIVERIA-FIND-BELL-AFTER-MIND-EXHAUSTION-001 — Ais y Riveria encuentran a Bell inconsciente en el quinto piso tras la prueba de Firebolt y agotamiento de Mind (Markdown lines 5395–5573).
- Los eventos existentes de adquisición/prueba de Firebolt se amplían con evidencia Markdown, sin duplicar sus IDs ni reemplazar la procedencia DMR-060.
- Checkpoint DMR-063: Capítulo 03 hasta línea 5575; Capítulo 04 inicia en 5577; próxima línea narrativa 5579. Volumen 2 sigue PARTIAL / IN_PROGRESS.

### V2 · Parte 5, Capítulo 04: Vino de Dios (DMR-063 · CONT-MAIN-LN)
- EVT-DM-V02-EINA-INVESTIGATES-SOMA-WINE-001 — Eina consulta a Riveria y Loki sobre el vino de Soma Familia; el relato sobre sus efectos queda atribuido a Loki (Markdown lines 6109–6859).
- EVT-DM-V02-AIS-CONFIRMS-LV6-STATUS-UPDATE-001 — Loki actualiza el Estado de Ais y anuncia que alcanzó el nivel 6 (Markdown lines 6881–6913), distinto del rumor anterior.
- EVT-DM-V02-BELL-BUYS-MIND-POTION-NAZA-001 — ampliado con precios, explicación del agotamiento de Mind y despedida de Naaza (5855–5957); DMR-060 y DMR-063 conservan procedencias independientes.
- EVT-DM-V02-BELL-WITNESSES-LILI-HARASSMENT-001 — ampliado con la propuesta de tender una trampa a Lili y la negativa de Bell (5959–6103), sin duplicar ID.
- EVT-DM-V02-BELL-FIREBOLT-ACQUISITION-001 — ampliado con la identificación del Grimorio y la confesión a Seal/Mia (5641–5853).
- Nueva ficha: CHAR-NAAZA. El encuentro del comerciante Gnomo y el cliente Hobbit queda como pista ambigua, sin fichas especulativas.


## Volumen 2 · DMR-063 · Capítulo 05 «Reinicio» · líneas 6919–8795

- [Eina solicita a Ais que ayude a proteger a Bell](../events/timeline/EVT-DM-V02-EINA-REQUESTS-AIS-HELP-BELL-001.md) · 7171–7301 · evento nuevo.
- [Bell y Lili combaten Ogros y afrontan la emboscada del piso 10](../events/timeline/EVT-DM-V02-FLOOR10-OGRE-AMBUSH-001.md) · 6999–7157, 7303–7585.
- [Lili toma la Daga de Hestia y abandona a Bell](../events/timeline/EVT-DM-V02-LILI-ABANDONS-BELL-001.md) · 7587–7713.
- [Lili revela su identidad Hobbit](../events/timeline/EVT-DM-V02-LILI-REVEALS-HOBBIT-IDENTITY-001.md) · 7715–7867.
- [Los padres de Lili mueren en el Dungeon](../events/timeline/EVT-DM-V02-LILI-PARENTS-DIE-IN-DUNGEON-001.md) · 7809–7817 · ampliación de procedencia.
- [Eina advierte a Hestia sobre Lili](../events/timeline/EVT-DM-V02-HESTIA-EINA-DISCUSS-LILI-001.md) · 7871–7923 y 8401–8449.
- [Gedo captura a Lili](../events/timeline/EVT-DM-V02-GEDO-CAPTURES-LILI-001.md) · 7925–8123.
- [Kanu y miembros de Soma abandonan a Lili como cebo](../events/timeline/EVT-DM-V02-SOMA-ABANDONS-LILI-AS-BAIT-001.md) · 8125–8397.
- [Bell rescata a Lili y ambos se reconcilian](../events/timeline/EVT-DM-V02-BELL-RESCUES-LILI-AND-RECONCILES-001.md) · 8391–8707.
- [Bell y Lili se reencuentran en Babel y vuelven a formar equipo](../events/timeline/EVT-DM-V02-BELL-AND-LILI-REHIRE-001.md) · 8711–8793.

Siguiente checkpoint: epílogo, línea 8797. DMR-060 conserva sus referencias PDF independientes; esta entrada se basa exclusivamente en DMR-063-SRC-001, Markdown original, CONT-MAIN-LN.
