const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const timeline=require("../src/danmachi-timeline.js");
const root=path.resolve(__dirname,"..");
const appHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const appCss = fs.readFileSync(path.join(root, "src", "styles.css"), "utf8");
assert.ok(appHtml.includes('id="danmachi-timeline-panel"'), "The historical timeline must be mounted inside the DanMachi encyclopedia.");
assert.ok(appHtml.includes('src="./src/danmachi-timeline.js"'), "The timeline module must be loaded by the application.");
assert.ok(appCss.includes(".danmachi-timeline-panel") && appCss.includes(".dm-map-nongeographic-warning"), "Timeline and non-geographic map styles must be included.");
const data=JSON.parse(fs.readFileSync(path.join(root,"lore/danmachi/timeline/eras-and-events.json"),"utf8"));
const report=timeline.validateDataset(data);
assert.equal(report.valid,true,report.errors.join("\n"));
assert.equal(report.temporalModelVersion,1);
assert.equal(report.legacyTemporalModel,false);
assert.equal(report.eraCount,10);
assert.equal(report.eventCount,76);
assert.equal(report.temporalEventCount,76);
assert.equal(data.anchor.id,"T0-BELL-ARRIVAL");
assert.equal(data.anchor.eventId,"EVT-DM-BELL-ARRIVAL-001");

const expectedKinds={
 "EVT-DM-V01-BELL-RECEIVES-FALNA-001":"relative_order",
 "EVT-DM-V01-HEPHAISTOS-GIVES-DAGA-HESTIA-001":"relative_order",
 "EVT-DM-V01-BELL-HESTIA-FESTIVAL-DATE-001":"relative_order",
 "EVT-DM-V01-FREYA-CHARMS-AND-RELEASES-SILVERBACK-001":"relative_order",
 "EVT-DM-V01-GANESHA-RESPONDS-TO-MONSTER-ESCAPE-001":"relative_order",
 "EVT-DM-V01-BELL-HESTIA-SILVERBACK-CHASE-001":"relative_order",
 "EVT-DM-V01-HESTIA-UPDATES-BELL-GIVES-DAGA-001":"relative_order",
 "EVT-DM-V01-BELL-DEFEATS-SILVERBACK-001":"relative_order",
 "EVT-DM-V01-HESTIA-EXPLAINS-DAGA-AND-LOAN-001":"relative_order",
 "EVT-DM-V02-BELL-DEFEATS-ANT-KILLER-001":"relative_order",
 "EVT-DM-V02-BELL-EINA-ARMOR-SHOPPING-001":"relative_order",
 "EVT-DM-V02-BELL-FIRST-MEETS-LILI-001":"relative_order",
 "EVT-DM-V02-AIS-UDAEUS-001":"relative_order",
 "EVT-DM-V02-AIS-REACHES-LV6-RUMOR-001":"relative_offset",
 "EVT-DM-V02-BELL-FIREBOLT-ACQUISITION-001":"relative_order",
 "EVT-DM-V02-BELL-FIREBOLT-TEST-001":"relative_order",
 "EVT-DM-V02-BELL-EXHAUSTS-RECOVERY-POTIONS-001":"relative_offset",
 "EVT-DM-V02-BELL-BUYS-MIND-POTION-NAZA-001":"relative_order",
 "EVT-DM-V02-BELL-WITNESSES-LILI-HARASSMENT-001":"relative_order",
 "EVT-DM-V02-LILI-OBSERVES-BELL-FIREBOLT-001":"relative_offset",
 "EVT-DM-V02-FLOOR10-OGRE-AMBUSH-001":"relative_order",
 "EVT-DM-V02-EINA-REQUESTS-AIS-HELP-BELL-001":"relative_order",
 "EVT-DM-V02-LILI-ABANDONS-BELL-001":"relative_order",
 "EVT-DM-V02-LILI-PARENTS-DIE-IN-DUNGEON-001":"relative_order",
 "EVT-DM-V02-LILI-REVEALS-HOBBIT-IDENTITY-001":"relative_order",
 "EVT-DM-V02-HESTIA-EINA-DISCUSS-LILI-001":"relative_order",
 "EVT-DM-V02-GEDO-CAPTURES-LILI-001":"relative_order",
 "EVT-DM-V02-SOMA-ABANDONS-LILI-AS-BAIT-001":"relative_order",
 "EVT-DM-V02-BELL-RESCUES-LILI-AND-RECONCILES-001":"relative_order",
 "EVT-DM-V02-BELL-AND-LILI-REHIRE-001":"relative_offset",
 "EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001":"relative_order",
 "EVT-DM-DESCENT-001":"unknown",
 "EVT-DM-GREAT-QUESTS-001":"relative_order",
 "EVT-DM-ZH-OEBD-001":"relative_order",
 "EVT-DM-ZH-FALL-001":"relative_order",
 "EVT-DM-AR-ERA-001":"relative_offset",
 "EVT-DM-ASTREA-FAMILIA-JUGGERNAUT-001":"relative_offset",
 "EVT-DM-RYUU-REVENGE-001":"relative_order",
 "EVT-DM-HESTIA-DESCENT-001":"relative_order",
 "EVT-DM-BELL-ARRIVAL-001":"anchor",
 "EVT-DM-BELL-MEETS-HESTIA-001":"relative_order",
 "EVT-DM-BELL-AIS-MINOTAUR-001":"relative_order",
 "EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-MINOTAUR-001":"relative_order",
 "EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-FIRST-EXCURSION-001":"relative_order",
 "EVT-DM-EINA-ADVISOR-001":"relative_order",
 "EVT-DM-RYUU-JURA-PURSUIT-001":"relative_order",
 "EVT-DM-JUGGERNAUT-RETURN-001":"relative_order",
 "EVT-DM-JUGGERNAUT-DEFEAT-001":"relative_order",
 "EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-WAR-SHADOW-001":"relative_order",
 "EVT-DM-V01-HESTIA-SEARCHES-BELL-AND-CARES-FOR-HIM-001":"relative_order",
 "EVT-DM-V01-BELL-RETURNS-TO-SEAL-AND-APOLOGIZES-001":"relative_order",
 "EVT-DM-V01-BELL-FIGHTS-DUNGEON-LIZARD-GOBLIN-AND-RETURNS-001":"relative_offset",
 "EVT-DM-V01-GANESHA-GOD-BANQUET-001":"relative_order",
 "EVT-DM-V01-HESTIA-PETITIONS-HEPHAISTOS-DAGGER-001":"relative_order",
 "EVT-DM-V01-BELL-RECEIVES-RECOVERY-POTIONS-FROM-MIACH-001":"relative_offset",
 "EVT-DM-V01-BELL-OBSERVES-MONSTER-FESTIVAL-PREPARATIONS-001":"relative_offset",
 "EVT-DM-V02-BELL-LILI-TRIAL-AND-FIRST-EXPEDITION-001":"relative_order",
 "EVT-DM-V02-RYUU-RETURNS-HESTIA-DAGGER-001":"relative_order",
 "EVT-DM-V02-BELL-CONFIRMS-LILI-TEAM-AND-SHARES-REWARDS-001":"relative_offset",
 "EVT-DM-V02-BELL-HESTIA-EVENING-OUTING-INTERRUPTED-001":"relative_order",

 "EVT-DM-V02-FREYA-OBSERVES-BELL-AND-LEAVES-BOOK-001":"relative_order",
 "EVT-DM-V02-LILI-SAVES-BELL-WITH-MAGIC-SWORD-001":"relative_order",
 "EVT-DM-V02-AIS-RIVERIA-FIND-BELL-AFTER-MIND-EXHAUSTION-001":"relative_order",
 "EVT-DM-V02-EINA-INVESTIGATES-SOMA-WINE-001":"relative_order",
 "EVT-DM-V02-AIS-CONFIRMS-LV6-STATUS-UPDATE-001":"relative_order",
 "EVT-DM-V03-HESTIA-ACCEPTS-LILI-001":"unknown",
 "EVT-DM-V03-AIS-TRAINS-BELL-001":"unknown",
 "EVT-DM-V03-OTTAR-PREPS-MINOTAUR-001":"unknown",
 "EVT-DM-V03-BELL-LILI-DUNGEON-TEAMWORK-001":"unknown",
 "EVT-DM-V03-ORARIO-MASKED-AMBUSH-001":"unknown",
 "EVT-DM-V03-BELL-RECEIVES-ADVICE-AND-TRAINING-ENDS-001":"unknown",
 "EVT-DM-V03-EINA-REPORTS-SOMA-001":"unknown",
 "EVT-DM-V03-KANU-UNLEASHES-MINOTAUR-001":"unknown",
 "EVT-DM-V03-BELL-LILI-MINOTAUR-ENCOUNTER-001":"unknown",
 "EVT-DM-V03-BELL-DEFEATS-MINOTAUR-001":"unknown",
 "EVT-DM-V03-HESTIA-COMFORTS-BELL-001":"unknown",
};
const expectedLabels={
 "EVT-DM-V01-BELL-RECEIVES-FALNA-001":"Después del primer encuentro Bell–Hestia; intervalo exacto no cuantificado.",
 "EVT-DM-V01-HEPHAISTOS-GIVES-DAGA-HESTIA-001":"Después de que Bell ya forma parte de Hestia Familia y antes de la crisis del Festival; intervalo exacto desconocido.",
 "EVT-DM-V01-BELL-HESTIA-FESTIVAL-DATE-001":"Durante la jornada del Festival de Monstruos; fecha absoluta desconocida.",
 "EVT-DM-V01-FREYA-CHARMS-AND-RELEASES-SILVERBACK-001":"Durante el Festival de Monstruos; antes de que el Silverback llegue a Bell y Hestia.",
 "EVT-DM-V01-GANESHA-RESPONDS-TO-MONSTER-ESCAPE-001":"La fuga se confirma menos de cinco minutos antes del informe de Ganesha; el intervalo previo a la confirmación no se precisa.",
 "EVT-DM-V01-BELL-HESTIA-SILVERBACK-CHASE-001":"Durante la misma emergencia; se solapa con la respuesta pública a la fuga.",
 "EVT-DM-V01-HESTIA-UPDATES-BELL-GIVES-DAGA-001":"Inmediatamente antes del combate final contra el Silverback.",
 "EVT-DM-V01-BELL-DEFEATS-SILVERBACK-001":"Inmediatamente después de la actualización del Estado y la entrega de la daga.",
 "EVT-DM-V01-HESTIA-EXPLAINS-DAGA-AND-LOAN-001":"Después de la derrota del Silverback y durante la recuperación de Hestia.",
 "EVT-DM-V02-BELL-DEFEATS-ANT-KILLER-001":"Volumen 2 · comienzo del Capítulo 01; fecha de calendario desconocida.",
 "EVT-DM-V02-BELL-EINA-ARMOR-SHOPPING-001":"El día posterior a la reprimenda de Eina; fecha absoluta desconocida.",
 "EVT-DM-V02-BELL-FIRST-MEETS-LILI-001":"La misma tarde de las compras y la mañana siguiente; fecha absoluta desconocida.",
 "EVT-DM-V02-AIS-UDAEUS-001":"Volumen 2 · día absoluto no fijado.",
 "EVT-DM-V02-AIS-REACHES-LV6-RUMOR-001":"Exactamente una semana después del combate de Ais contra Udaeus.",
 "EVT-DM-V02-BELL-FIREBOLT-ACQUISITION-001":"Volumen 2 · fecha exacta no fijada.",
 "EVT-DM-V02-BELL-FIREBOLT-TEST-001":"Volumen 2 · varias pruebas; una ocurre la noche anterior a la visita a Naaza.",
 "EVT-DM-V02-BELL-EXHAUSTS-RECOVERY-POTIONS-001":"Exactamente tres días antes de la visita a Naaza.",
 "EVT-DM-V02-BELL-BUYS-MIND-POTION-NAZA-001":"Durante la jornada de la visita a la tienda Miach; tres días después de agotar las pociones normales.",
 "EVT-DM-V02-BELL-WITNESSES-LILI-HARASSMENT-001":"Después de comprar pociones a Naaza; el intervalo hasta la siguiente expedición no se cuantifica.",
 "EVT-DM-V02-LILI-OBSERVES-BELL-FIREBOLT-001":"Exactamente el día anterior a la expedición al piso 10; el hecho se relata retrospectivamente.",
 "EVT-DM-V02-FLOOR10-OGRE-AMBUSH-001":"Volumen 2 · incursión al piso 10.",
 "EVT-DM-V02-LILI-ABANDONS-BELL-001":"Durante la emboscada en el piso 10.",
 "EVT-DM-V02-LILI-PARENTS-DIE-IN-DUNGEON-001":"Pasado de Lili · antes de su vida actual como Ayudante; fecha desconocida",
 "EVT-DM-V02-LILI-REVEALS-HOBBIT-IDENTITY-001":"Después de separarse de Bell · huida desde el piso 10 hacia los pisos superiores.",
 "EVT-DM-V02-HESTIA-EINA-DISCUSS-LILI-001":"En paralelo a la huida de Lili tras separarse de Bell.",
 "EVT-DM-V02-GEDO-CAPTURES-LILI-001":"Después de la huida de Lili desde el piso 10; séptimo piso del Dungeon.",
 "EVT-DM-V02-SOMA-ABANDONS-LILI-AS-BAIT-001":"Después de la captura de Lili por Gedo; séptimo piso del Dungeon.",
 "EVT-DM-V02-BELL-RESCUES-LILI-AND-RECONCILES-001":"Después de la traición de miembros de Soma Familia; mismo episodio.",
 "EVT-DM-V02-BELL-AND-LILI-REHIRE-001":"Exactamente dos días después de la separación tras el rescate.",
 "EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001":"Volumen 2 · epílogo; fecha exacta abierta.",
 "EVT-DM-DESCENT-001":"Fecha absoluta no fijada",
 "EVT-DM-GREAT-QUESTS-001":"Antes de T0 · fecha y orden exacto pendientes",
 "EVT-DM-ZH-OEBD-001":"Antes de T0 · fecha pendiente",
 "EVT-DM-ZH-FALL-001":"Antes de T0 · fecha y causa exactas pendientes",
 "EVT-DM-AR-ERA-001":"T−7 · aproximadamente siete años antes de Bell",
 "EVT-DM-ASTREA-FAMILIA-JUGGERNAUT-001":"T−5 · aproximadamente cinco años antes de Bell",
 "EVT-DM-RYUU-REVENGE-001":"Después de T−5 y antes de T0 · duración sin fijar",
 "EVT-DM-HESTIA-DESCENT-001":"Antes de T0 · posición exacta respecto de T−7/T−5 abierta",
 "EVT-DM-BELL-ARRIVAL-001":"T0 · ancla de la historia principal",
 "EVT-DM-BELL-MEETS-HESTIA-001":"Poco después de T0 · fecha exacta abierta",
 "EVT-DM-BELL-AIS-MINOTAUR-001":"Inicio de la historia · poco después de T0",
 "EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-MINOTAUR-001":"Después del rescate de Bell del Minotauro, durante la primera actualización de su Estado; fecha absoluta no indicada.",
 "EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-FIRST-EXCURSION-001":"Al regresar Bell al anochecer de su primera jornada de exploración, antes de acudir a cenar con Seal; fecha absoluta desconocida.",
 "EVT-DM-EINA-ADVISOR-001":"Primeros volúmenes · secuencia exacta pendiente",
 "EVT-DM-RYUU-JURA-PURSUIT-001":"Meses después de T0 · arco del volumen 13; día exacto abierto",
 "EVT-DM-JUGGERNAUT-RETURN-001":"Volúmenes 13–14 · meses después de T0",
 "EVT-DM-JUGGERNAUT-DEFEAT-001":"Continuación en el volumen 14 · fecha interna abierta",
 "EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-WAR-SHADOW-001":"La mañana posterior al regreso de Bell de la incursión del sexto piso; intervalo exacto no cuantificado.",
 "EVT-DM-V01-HESTIA-SEARCHES-BELL-AND-CARES-FOR-HIM-001":"Madrugada posterior a la incursión del sexto piso; el reloj marca las 5:00 a. m.; fecha absoluta desconocida.",
 "EVT-DM-V01-BELL-RETURNS-TO-SEAL-AND-APOLOGIZES-001":"Cerca del mediodía, después de la conversación con Hestia; fecha absoluta desconocida.",
 "EVT-DM-V01-BELL-FIGHTS-DUNGEON-LIZARD-GOBLIN-AND-RETURNS-001":"Exactamente dos días después del Banquete de Ganesha; Bell vuelve al Dungeon y llega a Babel cuando ya es de noche.",
 "EVT-DM-V01-GANESHA-GOD-BANQUET-001":"Por la noche, después de la salida de Hestia y de la visita de Bell a Seal; fecha absoluta desconocida.",
 "EVT-DM-V01-HESTIA-PETITIONS-HEPHAISTOS-DAGGER-001":"Comienza durante el Banquete de Ganesha y continúa durante los dos días posteriores; fecha absoluta desconocida.",
 "EVT-DM-V01-BELL-RECEIVES-RECOVERY-POTIONS-FROM-MIACH-001":"Exactamente dos días después del Banquete de Ganesha; después de que Bell vuelve desde el Dungeon.",
 "EVT-DM-V01-BELL-OBSERVES-MONSTER-FESTIVAL-PREPARATIONS-001":"Exactamente dos días después del Banquete de Ganesha; Bell regresa del Dungeon y pasa por la sede del Gremio.",
 "EVT-DM-V02-BELL-LILI-TRIAL-AND-FIRST-EXPEDITION-001":"Capítulo 02 · primera jornada de prueba en el séptimo piso; fecha absoluta desconocida.",
 "EVT-DM-V02-RYUU-RETURNS-HESTIA-DAGGER-001":"Durante el regreso de la primera jornada de prueba y antes de la jornada siguiente; fecha absoluta desconocida.",
 "EVT-DM-V02-BELL-CONFIRMS-LILI-TEAM-AND-SHARES-REWARDS-001":"El día siguiente a la primera jornada de prueba; fecha absoluta desconocida.",
 "EVT-DM-V02-BELL-HESTIA-EVENING-OUTING-INTERRUPTED-001":"Después de la segunda expedición de Bell y Lili; la comida acordada se fija para las 18:00, sin fecha de calendario.",
 "EVT-DM-V02-FREYA-OBSERVES-BELL-AND-LEAVES-BOOK-001":"Volumen 2 · Capítulo 03 · fecha absoluta desconocida.",
 "EVT-DM-V02-LILI-SAVES-BELL-WITH-MAGIC-SWORD-001":"Volumen 2 · Capítulo 03 · fecha absoluta desconocida.",
 "EVT-DM-V02-AIS-RIVERIA-FIND-BELL-AFTER-MIND-EXHAUSTION-001":"Volumen 2 · Capítulo 03 · quinto piso; retorno desde piso 37 de alrededor de tres días.",
 "EVT-DM-V02-EINA-INVESTIGATES-SOMA-WINE-001":"Volumen 2 · Capítulo 04 · investigación de Eina en Orario; fecha absoluta desconocida.",
 "EVT-DM-V02-AIS-CONFIRMS-LV6-STATUS-UPDATE-001":"Volumen 2 · Capítulo 04 · actualización del Estado en la sede de Loki Familia; fecha absoluta desconocida.",
 "EVT-DM-V02-EINA-REQUESTS-AIS-HELP-BELL-001":"Volumen 2 · Capítulo 05 · mañana de la incursión al piso 10; fecha absoluta desconocida.",
 "EVT-DM-V03-HESTIA-ACCEPTS-LILI-001":"Volumen 3 · Capítulo 01; fecha absoluta desconocida.",
 "EVT-DM-V03-AIS-TRAINS-BELL-001":"Volumen 3 · Capítulos 01–04; varias sesiones; fecha absoluta desconocida.",
 "EVT-DM-V03-OTTAR-PREPS-MINOTAUR-001":"Volumen 3 · Prólogo y escena intercalada del Capítulo 02; fecha absoluta desconocida.",
 "EVT-DM-V03-BELL-LILI-DUNGEON-TEAMWORK-001":"Volumen 3 · Capítulo 02; fecha absoluta desconocida.",
 "EVT-DM-V03-ORARIO-MASKED-AMBUSH-001":"Volumen 3 · Capítulo 03; noche, fecha absoluta desconocida.",
 "EVT-DM-V03-BELL-RECEIVES-ADVICE-AND-TRAINING-ENDS-001":"Volumen 3 · Capítulo 04; fecha absoluta desconocida.",
 "EVT-DM-V03-EINA-REPORTS-SOMA-001":"Volumen 3 · Capítulo 04; fecha absoluta desconocida.",
 "EVT-DM-V03-KANU-UNLEASHES-MINOTAUR-001":"Volumen 3 · Capítulo 04; fecha absoluta desconocida.",
 "EVT-DM-V03-BELL-LILI-MINOTAUR-ENCOUNTER-001":"Volumen 3 · Capítulo 04; incursión del piso 9; fecha absoluta desconocida.",
 "EVT-DM-V03-BELL-DEFEATS-MINOTAUR-001":"Volumen 3 · Capítulo 05; Dungeon piso 9; fecha absoluta desconocida.",
 "EVT-DM-V03-HESTIA-COMFORTS-BELL-001":"Volumen 3 · Epílogo y escena final; fecha absoluta desconocida.",
};
const events=new Map(data.events.map(e=>[e.id,e]));
assert.deepEqual([...events.keys()].sort(),Object.keys(expectedKinds).sort(),"All expected timeline event IDs must be retained exactly.");
for(const [id,kind] of Object.entries(expectedKinds)){
 const event=events.get(id);
 assert.equal(event.temporal.kind,kind,id+" temporal variant");
 assert.equal(event.narrativeOrigin.kind,"published_reference",id+" origin is independent from evidence/continuity");
 assert.equal(event.dateLabel,expectedLabels[id],id+" legacy dateLabel remains unchanged");
 assert.ok(event.temporal.sourceUrls.length>0,id+" keeps temporal source traceability");
 assert.ok(event.temporal.sourceUrls.every(url=>event.sources.some(source=>source.url===url)),id+" temporal sources must belong to its own source list");
 assert.ok(event.detailPath,id+" must preserve detailPath");
}
assert.equal(data.events.filter(e=>e.temporal.kind==="absolute_date").length,0,"No unsupported calendar date may be added to the live DanMachi timeline.");
assert.equal(events.get("EVT-DM-AR-ERA-001").temporal.amount,7);
assert.equal(events.get("EVT-DM-AR-ERA-001").temporal.unit,"year");
assert.equal(events.get("EVT-DM-AR-ERA-001").temporal.precision,"approximate");
assert.equal(events.get("EVT-DM-ASTREA-FAMILIA-JUGGERNAUT-001").temporal.amount,5);
assert.equal(events.get("EVT-DM-ASTREA-FAMILIA-JUGGERNAUT-001").temporal.precision,"approximate");
assert.equal(events.get("EVT-DM-AR-ERA-001").continuityScopes.includes("CONT-AR"),true);
assert.equal(events.get("EVT-DM-ASTREA-FAMILIA-JUGGERNAUT-001").continuityScopes.includes("CONT-AR"),false,"T−5 remains separate from Astrea Record T−7");
assert.equal(events.get("EVT-DM-BELL-ARRIVAL-001").temporal.anchorId,"T0-BELL-ARRIVAL");


const offsetEdges=structuredClone(data);
const offsetBefore=offsetEdges.events.find(e=>e.id==="EVT-DM-V02-BELL-EXHAUSTS-RECOVERY-POTIONS-001");
const offsetAfter=offsetEdges.events.find(e=>e.id==="EVT-DM-V02-BELL-AND-LILI-REHIRE-001");
assert.equal(offsetBefore.temporal.direction,"before");
assert.equal(offsetAfter.temporal.direction,"after");
const directionalCycle=structuredClone(offsetEdges);
const first=directionalCycle.events.find(e=>e.id==="EVT-DM-V02-BELL-EXHAUSTS-RECOVERY-POTIONS-001");
const second=directionalCycle.events.find(e=>e.id==="EVT-DM-V02-BELL-BUYS-MIND-POTION-NAZA-001");
first.temporal={kind:"relative_offset",anchorId:second.id,anchorLabel:"second fixture",direction:"before",amount:1,unit:"day",precision:"exact",sourceUrls:first.temporal.sourceUrls};
second.temporal={kind:"relative_offset",anchorId:first.id,anchorLabel:"first fixture",direction:"before",amount:1,unit:"day",precision:"exact",sourceUrls:second.temporal.sourceUrls};
const directionCycleReport=timeline.validateDataset(directionalCycle);
assert.equal(directionCycleReport.valid,false,"Contradictory event-relative offsets must be rejected.");
assert.ok(directionCycleReport.errors.some(error=>error.includes("Temporal relative-order cycle detected")),directionCycleReport.errors.join("; "));


assert.equal(events.has("EVT-DM-V02-SOMA-BETRAYAL-BELL-RESCUE-001"),false,"The combined legacy Soma/Rescue timeline record must be removed.");
assert.equal(events.get("EVT-DM-V02-LILI-REVEALS-HOBBIT-IDENTITY-001").temporal.referenceIds[0],"EVT-DM-V02-LILI-ABANDONS-BELL-001");
assert.equal(events.get("EVT-DM-V02-GEDO-CAPTURES-LILI-001").temporal.referenceIds[0],"EVT-DM-V02-LILI-REVEALS-HOBBIT-IDENTITY-001");
assert.equal(events.get("EVT-DM-V02-SOMA-ABANDONS-LILI-AS-BAIT-001").temporal.referenceIds[0],"EVT-DM-V02-GEDO-CAPTURES-LILI-001");
assert.equal(events.get("EVT-DM-V02-BELL-RESCUES-LILI-AND-RECONCILES-001").temporal.referenceIds[0],"EVT-DM-V02-SOMA-ABANDONS-LILI-AS-BAIT-001");

const weeklyRumor=events.get("EVT-DM-V02-AIS-REACHES-LV6-RUMOR-001");
assert.equal(weeklyRumor.temporal.anchorId,"EVT-DM-V02-AIS-UDAEUS-001");
assert.equal(weeklyRumor.temporal.amount,1);
assert.equal(weeklyRumor.temporal.unit,"week");
assert.equal(weeklyRumor.temporal.precision,"exact");
assert.match(weeklyRumor.summary,/rumor/i,"The one-week follow-up must remain a rumor, not a confirmed Level 6.");
const confirmedAis=events.get("EVT-DM-V02-AIS-CONFIRMS-LV6-STATUS-UPDATE-001");
assert.ok(confirmedAis,"Later Level 6 confirmation has its own event.");
assert.notEqual(confirmedAis.id,weeklyRumor.id,"Confirmation must not overwrite the earlier rumor.");
assert.match(confirmedAis.summary,/nivel 6/i);
assert.equal(confirmedAis.temporal.referenceIds[0],"EVT-DM-V02-EINA-INVESTIGATES-SOMA-WINE-001");
const einaSomaEvent=events.get("EVT-DM-V02-EINA-INVESTIGATES-SOMA-WINE-001");
assert.equal(einaSomaEvent.temporal.referenceIds[0],"EVT-DM-V02-BELL-WITNESSES-LILI-HARASSMENT-001");
assert.ok(einaSomaEvent.participants.some(p=>p.id==="CHAR-RIVERIA-LJOS-ALF"));

const potionExhaustion=events.get("EVT-DM-V02-BELL-EXHAUSTS-RECOVERY-POTIONS-001");
assert.equal(potionExhaustion.temporal.anchorId,"EVT-DM-V02-BELL-BUYS-MIND-POTION-NAZA-001");
assert.equal(potionExhaustion.temporal.amount,3);
assert.equal(potionExhaustion.temporal.direction,"before");
const liliObservation=events.get("EVT-DM-V02-LILI-OBSERVES-BELL-FIREBOLT-001");
assert.equal(liliObservation.temporal.anchorId,"EVT-DM-V02-FLOOR10-OGRE-AMBUSH-001");
assert.equal(liliObservation.temporal.amount,1);
const liliRehire=events.get("EVT-DM-V02-BELL-AND-LILI-REHIRE-001");
assert.equal(liliRehire.temporal.anchorId,"EVT-DM-V02-BELL-RESCUES-LILI-AND-RECONCILES-001");
assert.equal(liliRehire.temporal.amount,2);
assert.equal(liliRehire.temporal.precision,"exact");
assert.equal(timeline.temporalKindLabel(liliRehire.temporal),"Desplazamiento relativo · intervalo explícito");
assert.ok(timeline.temporalDescription(liliRehire.temporal).includes("exactamente 2 day"));

assert.equal(Object.hasOwn(events.get("EVT-DM-BELL-ARRIVAL-001").temporal,"value"),false,"T0 must not be rendered as a calendar date");
assert.deepEqual(events.get("EVT-DM-RYUU-REVENGE-001").temporal.referenceIds,["EVT-DM-ASTREA-FAMILIA-JUGGERNAUT-001","T0-BELL-ARRIVAL"]);
assert.equal(events.get("EVT-DM-RYUU-REVENGE-001").temporal.distanceKnown,false);
assert.ok(data.events.every(e=>!["user_hypothesis","user_plan","author_au"].includes(e.narrativeOrigin.kind)),"No hypothetical event may be inserted into the live reference timeline.");
assert.equal(timeline.temporalKindLabel(events.get("EVT-DM-AR-ERA-001").temporal),"Desplazamiento relativo · aproximado");
assert.equal(timeline.temporalKindLabel(events.get("EVT-DM-DESCENT-001").temporal),"Tiempo desconocido / pendiente");
assert.equal(timeline.temporalKindLabel(events.get("EVT-DM-BELL-ARRIVAL-001").temporal),"Ancla relativa · no es fecha de calendario");

// All six temporal variants are rendered with deterministic, uncertainty-preserving labels.
// The calendar values below belong to synthetic test fixtures and are not saved as DanMachi canon.
const displayCases=[
 {temporal:{kind:"absolute_date",value:"2042-03-04",calendar:"gregorian",precision:"day"},label:"Fecha de calendario · precisión día",description:"2042-03-04"},
 {temporal:{kind:"approximate_interval",lower:{value:"2040-01-01",calendar:"gregorian",precision:"day"},upper:{value:"2041-01-01",calendar:"gregorian",precision:"day"},precision:"approximate"},label:"Intervalo aproximado",description:"2040-01-01"},
 {temporal:{kind:"relative_offset",anchorId:"T0-BELL-ARRIVAL",direction:"before",amount:7,unit:"year",precision:"approximate"},label:"Desplazamiento relativo · aproximado",description:"aproximadamente 7 year"},
 {temporal:{kind:"relative_order",relation:"after",referenceIds:["T0-BELL-ARRIVAL"],distanceKnown:false,precision:"order_only",qualifier:"Después del ancla; distancia desconocida."},label:"Orden relativo · distancia no calculable",description:"distancia desconocida"},
 {temporal:{kind:"unknown",reason:"No hay localizador primario suficiente.",precision:"unknown"},label:"Tiempo desconocido / pendiente",description:"No hay localizador primario"},
 {temporal:{kind:"anchor",anchorId:"T0-BELL-ARRIVAL",precision:"anchor"},label:"Ancla relativa · no es fecha de calendario",description:"no es una fecha de calendario"}
];
for(const item of displayCases){
 assert.equal(timeline.temporalKindLabel(item.temporal),item.label,item.temporal.kind+" must retain a clear temporal label");
 const description=timeline.temporalDescription(item.temporal);
 assert.ok(description.includes(item.description),item.temporal.kind+" description should preserve its temporal meaning: "+description);
 assert.ok(!/\b(?:undefined|null)\b/i.test(description),item.temporal.kind+" description must not expose missing values");
}

// Test-only events exercise supported temporal variants without adding them to the saved canon dataset.
const fixtureUrl="https://example.test/temporal-model-fixture";
function fixture(temporal,originKind,scopes){
 const clone=structuredClone(data);
 const record={
  id:"TEST-TEMPORAL-FIXTURE-"+clone.events.length,
  title:"Synthetic temporal-model test fixture",
  eraId:"ERA-05-MAIN-START",
  dateLabel:"Test fixture only",
  summary:"Not a DanMachi lore record; generated only inside this test.",
  continuityScopes:scopes||["CONT-AU"],
  evidenceStatus:"test_fixture",
  narrativeOrigin:{kind:originKind||"user_plan"},
  locationAssessment:{status:"unknown",spatialPrecision:"unknown",reason:"Synthetic temporal fixture has no geographic claim."},
  locationRefs:[],
  sources:[{label:"Synthetic test fixture (not fetched)",url:fixtureUrl,kind:"test_fixture",note:"Non-production test fixture; not evidence for any DanMachi claim."}],
  temporal:{...structuredClone(temporal),sourceUrls:[fixtureUrl]}
 };
 clone.events.push(record);
 return {clone,record};
}

const exactEventOffset=fixture({kind:"relative_offset",anchorId:"EVT-DM-V02-BELL-RESCUES-LILI-AND-RECONCILES-001",anchorLabel:"rescate y reconciliación de Lili",direction:"after",amount:2,unit:"day",precision:"exact"},"user_plan",["CONT-AU"]);
assert.equal(timeline.validateDataset(exactEventOffset.clone).valid,true,"An exact relative offset may reference an existing event.");

const eventOffsetCycle=structuredClone(data);
const cycleUdaeus=eventOffsetCycle.events.find(event=>event.id==="EVT-DM-V02-AIS-UDAEUS-001");
const cycleRumor=eventOffsetCycle.events.find(event=>event.id==="EVT-DM-V02-AIS-REACHES-LV6-RUMOR-001");
cycleUdaeus.temporal={kind:"relative_order",relation:"after",referenceIds:[cycleRumor.id],distanceKnown:false,precision:"order_only",qualifier:"Synthetic cycle fixture.",sourceUrls:cycleUdaeus.temporal.sourceUrls};
const cycleValidation=timeline.validateDataset(eventOffsetCycle);
assert.equal(cycleValidation.valid,false,"Event-relative offsets must participate in cycle validation.");
assert.ok(cycleValidation.errors.some(error=>error.includes("Temporal relative-order cycle detected:")),cycleValidation.errors.join("; "));


const validFixtures=[
 {name:"calendar date with explicit calendar",origin:"user_plan",scopes:["CONT-AU"],temporal:{kind:"absolute_date",value:"2042-03-04",calendar:"gregorian",precision:"day"}},
 {name:"approximate bounded interval",origin:"user_plan",scopes:["CONT-AU"],temporal:{kind:"approximate_interval",lower:{value:"2040-01-01",calendar:"gregorian",precision:"day"},upper:{value:"2041-01-01",calendar:"gregorian",precision:"day"},precision:"approximate"}},
 {name:"approximate offset from T0",origin:"published_reference",scopes:["CONT-AR"],temporal:{kind:"relative_offset",anchorId:"T0-BELL-ARRIVAL",direction:"before",amount:7,unit:"year",precision:"approximate"}},
 {name:"relative order without duration",origin:"published_reference",scopes:["CONT-MAIN-LN"],temporal:{kind:"relative_order",relation:"between",referenceIds:["EVT-DM-ASTREA-FAMILIA-JUGGERNAUT-001","T0-BELL-ARRIVAL"],distanceKnown:false,precision:"order_only"}},
 {name:"unknown time with reason",origin:"published_reference",scopes:["CONT-MAIN-LN"],temporal:{kind:"unknown",reason:"Primary locator not available.",precision:"unknown"}},
 {name:"user hypothesis isolated from canon",origin:"user_hypothesis",scopes:["CONT-UNVERIFIED"],temporal:{kind:"unknown",reason:"User hypothesis fixture.",precision:"unknown"}},
 {name:"user plan placed in AU",origin:"user_plan",scopes:["CONT-AU"],temporal:{kind:"relative_order",relation:"after",referenceIds:["T0-BELL-ARRIVAL"],distanceKnown:false,precision:"order_only"}},
 {name:"author AU distinct from published origin",origin:"author_au",scopes:["CONT-AU"],temporal:{kind:"relative_order",relation:"after",referenceIds:["T0-BELL-ARRIVAL"],distanceKnown:false,precision:"order_only"}}
];
for(const item of validFixtures){
 const sample=fixture(item.temporal,item.origin,item.scopes);
 const result=timeline.validateDataset(sample.clone);
 assert.equal(result.valid,true,item.name+": "+result.errors.join("; "));
}
// Exercise a valid anchor variant by mutating only an in-memory test copy of the designated T0 event.
const validAnchorFixture=structuredClone(data);
const validAnchorEvent=validAnchorFixture.events.find(event=>event.id===validAnchorFixture.anchor.eventId);
validAnchorEvent.sources.push({label:"Synthetic anchor fixture (not fetched)",url:fixtureUrl,kind:"test_fixture",note:"Test-only source; not canon evidence."});
validAnchorEvent.temporal={kind:"anchor",anchorId:validAnchorFixture.anchor.id,precision:"anchor",qualifier:"Synthetic anchor fixture only.",sourceUrls:[fixtureUrl]};
assert.equal(timeline.validateDataset(validAnchorFixture).valid,true,"A valid anchor fixture must remain valid without adding a second anchor event.");
function assertInvalid(change,needle){
 const sample=fixture({kind:"unknown",reason:"Fixture reason.",precision:"unknown"},"user_plan",["CONT-AU"]);
 change(sample.record,sample.clone);
 const result=timeline.validateDataset(sample.clone);
 assert.equal(result.valid,false,"fixture should be rejected");
 assert.ok(result.errors.some(error=>error.includes(needle)),"Expected validation error containing "+needle+"; actual: "+result.errors.join("; "));
}
assertInvalid((event)=>{event.temporal.kind="nonsense";},"invalid temporal kind");
assertInvalid((event)=>{event.temporal={kind:"relative_offset",anchorId:"MISSING-ANCHOR",direction:"before",amount:7,unit:"year",precision:"approximate",sourceUrls:[fixtureUrl]};},"unknown anchor");
assertInvalid((event)=>{event.temporal={kind:"relative_offset",anchorId:"T0-BELL-ARRIVAL",direction:"before",amount:7,unit:"fortnight",precision:"approximate",sourceUrls:[fixtureUrl]};},"Invalid relative offset unit");
assertInvalid((event)=>{event.temporal={kind:"approximate_interval",lower:{value:"2041-01-01",calendar:"gregorian",precision:"day"},upper:{value:"2040-01-01",calendar:"gregorian",precision:"day"},precision:"approximate",sourceUrls:[fixtureUrl]};},"lower bound must precede upper bound");
assertInvalid((event)=>{event.temporal={kind:"absolute_date",value:"2042-02",calendar:"gregorian",precision:"day",sourceUrls:[fixtureUrl]};},"Invalid absolute calendar date/precision");
assertInvalid((event)=>{event.temporal={kind:"relative_order",relation:"after",referenceIds:["NO-SUCH-REF"],distanceKnown:false,precision:"order_only",sourceUrls:[fixtureUrl]};},"Missing temporal reference");
assertInvalid((event)=>{event.temporal={kind:"relative_order",relation:"after",referenceIds:[event.id],distanceKnown:false,precision:"order_only",sourceUrls:[fixtureUrl]};},"cannot reference itself");
const extraAnchor=structuredClone(data);
const secondAnchor=extraAnchor.events.find(event=>event.id==="EVT-DM-GREAT-QUESTS-001");
secondAnchor.temporal={kind:"anchor",anchorId:extraAnchor.anchor.id,precision:"anchor",qualifier:"Synthetic invalid duplicate anchor fixture.",sourceUrls:[secondAnchor.sources[0].url]};
const extraAnchorReport=timeline.validateDataset(extraAnchor);
assert.equal(extraAnchorReport.valid,false,"Only the declared T0 event may use the anchor temporal variant.");
assert.ok(extraAnchorReport.errors.some(error=>error.includes("Only declared anchor event may use anchor temporal variant")),extraAnchorReport.errors.join("; "));
const missingAnchorPointer=structuredClone(data);
delete missingAnchorPointer.anchor.eventId;
const missingAnchorPointerReport=timeline.validateDataset(missingAnchorPointer);
assert.equal(missingAnchorPointerReport.valid,false,"The structured temporal model must point to its declared anchor event.");
assert.ok(missingAnchorPointerReport.errors.some(error=>error.includes("requires anchor.eventId")),missingAnchorPointerReport.errors.join("; "));
assertInvalid((event)=>{event.temporal.sourceUrls=["https://example.test/not-in-event-sources"];},"does not belong to event");
assertInvalid((event)=>{event.narrativeOrigin={kind:"user_plan"};event.continuityScopes=["CONT-MAIN-LN"]; },"cannot silently enter published continuity");
assertInvalid((event)=>{event.temporal={kind:"absolute_date",value:"2042-02-30",calendar:"gregorian",precision:"day",sourceUrls:[fixtureUrl]};},"Invalid absolute calendar date/precision");
const cycleFixture=fixture({kind:"relative_order",relation:"after",referenceIds:["T0-BELL-ARRIVAL"],distanceKnown:false,precision:"order_only"},"user_plan",["CONT-AU"]);
const cycleLeft=cycleFixture.record;
const cycleRight=structuredClone(cycleLeft);
cycleRight.id="TEST-TEMPORAL-FIXTURE-RIGHT";
cycleLeft.temporal={kind:"relative_order",relation:"before",referenceIds:[cycleRight.id],distanceKnown:false,precision:"order_only",sourceUrls:[fixtureUrl]};
cycleRight.temporal={kind:"relative_order",relation:"before",referenceIds:[cycleLeft.id],distanceKnown:false,precision:"order_only",sourceUrls:[fixtureUrl]};
cycleFixture.clone.events.push(cycleRight);
const temporalCycleReport=timeline.validateDataset(cycleFixture.clone);
assert.equal(temporalCycleReport.valid,false,"Mutually ordered synthetic events must be rejected as a temporal contradiction.");
assert.ok(temporalCycleReport.errors.some(error=>error.includes("Temporal relative-order cycle detected")),temporalCycleReport.errors.join("; "));
const legacy=structuredClone(data);
delete legacy.temporalModelVersion;
delete legacy.anchor.eventId;
legacy.events.forEach(event=>{delete event.temporal;delete event.narrativeOrigin;});
const legacyReport=timeline.validateDataset(legacy);
assert.equal(legacyReport.valid,true,"legacy v1 data must remain loadable through an explicit compatibility path: "+legacyReport.errors.join("; "));
assert.equal(legacyReport.legacyTemporalModel,true);
assert.equal(timeline.temporalKindLabel(null),"Tiempo sin normalizar");
assert.equal(report.locationCount,3);
assert.equal(report.locationRefCount,70);
assert.equal(report.unknownEventCount,9,"Six existing unknown-location candidates plus three Hestia status updates without a catalogued home location remain spatially unknown.");
assert.equal(report.provisionalEventCount,10);
assert.equal(data.events.length,65,"All 65 indexed event IDs must remain.");
const banquet=events.get("EVT-DM-V01-GANESHA-GOD-BANQUET-001");
const festivalPrep=events.get("EVT-DM-V01-BELL-OBSERVES-MONSTER-FESTIVAL-PREPARATIONS-001");
assert.equal(festivalPrep.temporal.kind,"relative_offset");
assert.equal(festivalPrep.temporal.anchorId,banquet.id);
assert.equal(festivalPrep.temporal.amount,2);
assert.equal(festivalPrep.temporal.unit,"day");
assert.equal(festivalPrep.temporal.precision,"exact");
assert.equal(festivalPrep.locationAssessment.status,"verified");
assert.equal(festivalPrep.locationRefs[0].locationId,"LOC-ORARIO");
const petition=events.get("EVT-DM-V01-HESTIA-PETITIONS-HEPHAISTOS-DAGGER-001");
assert.equal(petition.temporal.kind,"relative_order");
assert.equal(petition.temporal.relation,"overlaps");
assert.deepEqual(petition.temporal.referenceIds,[banquet.id]);
const dungeonEncounter=events.get("EVT-DM-V01-BELL-FIGHTS-DUNGEON-LIZARD-GOBLIN-AND-RETURNS-001");
assert.equal(dungeonEncounter.temporal.kind,"relative_offset");
assert.equal(dungeonEncounter.temporal.anchorId,banquet.id);
assert.equal(dungeonEncounter.temporal.amount,2);
assert.equal(dungeonEncounter.temporal.unit,"day");
assert.equal(dungeonEncounter.temporal.precision,"exact");
const miachPotions=events.get("EVT-DM-V01-BELL-RECEIVES-RECOVERY-POTIONS-FROM-MIACH-001");
assert.equal(miachPotions.temporal.kind,"relative_offset");
assert.equal(miachPotions.temporal.anchorId,banquet.id);
assert.equal(miachPotions.temporal.amount,2);
assert.equal(miachPotions.temporal.unit,"day");
assert.equal(miachPotions.locationAssessment.status,"provisional");
assert.equal(miachPotions.locationRefs[0].locationId,"LOC-ORARIO");
const dungeonEncounterTimeline=events.get("EVT-DM-V01-BELL-FIGHTS-DUNGEON-LIZARD-GOBLIN-AND-RETURNS-001");
assert.equal(dungeonEncounterTimeline.locationAssessment.status,"verified");
assert.equal(dungeonEncounterTimeline.locationRefs.length,1);
assert.equal(dungeonEncounterTimeline.locationRefs[0].locationId,"LOC-DUNGEON");
assert.equal(dungeonEncounterTimeline.locationRefs[0].spatialPrecision,"floor_context");
assert.equal(banquet.locationAssessment.status,"provisional");
assert.equal(banquet.locationRefs.length,1);
assert.equal(banquet.locationRefs[0].locationId,"LOC-ORARIO");
assert.equal(banquet.locationRefs[0].spatialPrecision,"city_level");
assert.equal(petition.locationAssessment.status,"provisional");
assert.equal(petition.locationRefs[0].locationId,"LOC-ORARIO");
const hestiaSearch=events.get("EVT-DM-V01-HESTIA-SEARCHES-BELL-AND-CARES-FOR-HIM-001");
assert.equal(hestiaSearch.temporal.kind,"relative_order");
assert.equal(hestiaSearch.temporal.relation,"before");
assert.deepEqual(hestiaSearch.temporal.referenceIds,["EVT-DM-V01-HESTIA-UPDATES-BELL-AFTER-WAR-SHADOW-001"]);
assert.equal(hestiaSearch.locationAssessment.status,"provisional");
assert.equal(hestiaSearch.locationRefs.length,1);
assert.equal(hestiaSearch.locationRefs[0].locationId,"LOC-ORARIO");
assert.equal(hestiaSearch.locationRefs[0].spatialPrecision,"city_level");
const sealReturnEvent=events.get("EVT-DM-V01-BELL-RETURNS-TO-SEAL-AND-APOLOGIZES-001");
assert.equal(sealReturnEvent.locationAssessment.status,"provisional","The Seal return event is located only at Orario city level.");
assert.equal(sealReturnEvent.locationRefs.length,1);
assert.equal(sealReturnEvent.locationRefs[0].locationId,"LOC-ORARIO");
assert.equal(sealReturnEvent.locationRefs[0].spatialPrecision,"city_level");
const locationById=new Map(data.locations.map(place=>[place.id,place]));
assert.equal(locationById.get("LOC-ORARIO").recordPath,"places/orario.md");
assert.equal(locationById.get("LOC-DUNGEON").recordPath,"places/dungeon.md");
assert.equal(locationById.get("LOC-BABEL").recordPath,"places/babel.md");
assert.equal(data.locations.every(place=>!Object.hasOwn(place,"coordinates")||place.coordinates===null),true,"The schematic must not seed invented coordinates.");
assert.equal(data.mapPresentation.type,"non_geographic_relationship_schematic");
assert.equal(data.mapPresentation.hasGeographicCoordinates,false);
assert.equal(events.get("EVT-DM-BELL-ARRIVAL-001").locationRefs[0].verificationStatus,"verified");
assert.equal(events.get("EVT-DM-BELL-MEETS-HESTIA-001").locationRefs[0].locationId,"LOC-ORARIO");
assert.equal(events.get("EVT-DM-JUGGERNAUT-DEFEAT-001").locationRefs[0].locationId,"LOC-DUNGEON");
assert.equal(events.get("EVT-DM-DESCENT-001").locationAssessment.status,"unknown");
assert.equal(events.get("EVT-DM-DESCENT-001").locationRefs.length,0);
assert.equal(events.get("EVT-DM-ASTREA-FAMILIA-JUGGERNAUT-001").locationRefs[0].verificationStatus,"provisional");
const chronologyForTest="https://danmachi.com/chronology/";
function assertGeoInvalid(change,needle){
 const clone=structuredClone(data);
 change(clone);
 const result=timeline.validateDataset(clone);
 assert.equal(result.valid,false,"invalid location model should be rejected");
 assert.ok(result.errors.some(error=>error.includes(needle)),"Expected "+needle+"; got: "+result.errors.join("; "));
}
assertGeoInvalid(clone=>{clone.events[0].locationAssessment={status:"verified",spatialPrecision:"city_level",reason:"bad"};clone.events[0].locationRefs=[{locationId:"LOC-NOT-REGISTERED",relationship:"event_place",verificationStatus:"verified",spatialPrecision:"city_level",context:"bad",sourceUrls:[chronologyForTest]}];},"references missing location");
assertGeoInvalid(clone=>{clone.locations.push(structuredClone(clone.locations[0]));},"Duplicate timeline location id");
assertGeoInvalid(clone=>{delete clone.locations[0].recordPath;},"invalid record path");
assertGeoInvalid(clone=>{clone.locations[0].type="setting";},"incompatible entity type");
assertGeoInvalid(clone=>{clone.locations[0].coordinates={x:12,y:14};},"must not contain geographic coordinates");
assertGeoInvalid(clone=>{clone.events[0].locationAssessment={status:"unknown",spatialPrecision:"unknown",reason:"unknown"};clone.events[0].locationRefs=[{locationId:"LOC-ORARIO",relationship:"event_place",verificationStatus:"verified",spatialPrecision:"city_level",context:"bad",sourceUrls:[chronologyForTest]}];},"Unknown-location event must not carry location refs");
const validCatalog={records:data.locations.map(place=>({id:place.id,type:"location",path:place.recordPath}))};
const validPaths=new Set(data.locations.map(place=>place.recordPath));
assert.equal(timeline.validateLocationCatalog(data,validCatalog,validPaths).valid,true);
assert.equal(timeline.validateLocationCatalog(data,{records:[...validCatalog.records,{...validCatalog.records[0]}]},validPaths).valid,false,"Duplicate catalog IDs must be rejected.");
assert.equal(timeline.validateLocationCatalog(data,{records:validCatalog.records.filter(r=>r.id!=="LOC-ORARIO")},validPaths).valid,false,"A location ID missing from catalog must be rejected.");
assert.equal(timeline.validateLocationCatalog(data,{records:validCatalog.records.map(r=>r.id==="LOC-ORARIO"?{...r,type:"setting"}:r)},validPaths).valid,false,"Setting is not a location record.");
assert.equal(timeline.validateLocationCatalog(data,validCatalog,new Set(["places/dungeon.md"])).valid,false,"A missing fiche route must be rejected.");
process.stdout.write("PASS DanMachi timeline: temporal model, location reference validation, unknown/provisional states and catalog type/path/duplicate guards.\n");



// DMR-063 Part 6 regression contract: Chapter 05, "Reinicio".
const dmr063P6EventId = "EVT-DM-V02-EINA-REQUESTS-AIS-HELP-BELL-001";
const dmr063P6Event = data.events.find(event => event.id === dmr063P6EventId);
assert.ok(dmr063P6Event, "Chapter 05 must index Eina's request for Ais to protect Bell as a distinct event.");
assert.equal(dmr063P6Event.temporal.kind, "relative_order");
assert.equal(dmr063P6Event.temporal.relation, "before");
assert.ok(dmr063P6Event.sources.some(source => source.label.includes("DMR-063") && source.url.includes("#L7171")), "The new event must cite the DMR-063 Markdown source at the exact Chapter 05 locator.");
const dmr063P6Catalog = JSON.parse(fs.readFileSync(path.join(root, "lore", "danmachi", "catalog.json"), "utf8"));
assert.equal(dmr063P6Catalog.records.filter(record => record.id === dmr063P6EventId).length, 1, "The Eina/Ais event must have exactly one catalog record.");
for (const id of ["CHAR-GEDO", "CHAR-KANU"]) {
  assert.equal(dmr063P6Catalog.records.filter(record => record.id === id).length, 1, id + " must have one stable character record.");
}
assert.equal(data.events.length, 65, "Chapter 05 adds one distinct timeline event without duplicating the nine existing records.");


 
// DMR-063 Part 7 regression contract: Volume 2 epilogue.
const dmr063P7EventId = "EVT-DM-V02-AIS-RECOVERS-JADE-PROTECTOR-001";
const dmr063P7Event = data.events.find(event => event.id === dmr063P7EventId);
assert.ok(dmr063P7Event, "The epilogue must reuse the existing Jade Protector event.");
assert.ok(dmr063P7Event.sources.some(source => source.label.includes("DMR-063") && source.url.includes("#L8801-L8839")), "The existing Jade Protector event must cite the exact DMR-063 epilogue locator.");
assert.ok(dmr063P7Event.sources.some(source => source.label.includes("DMR-060")), "The independent historical DMR-060 source must be preserved.");
assert.equal(dmr063P7Event.temporal.relation, "after");
assert.equal(dmr063P7Event.temporal.referenceIds[0], "EVT-DM-V02-BELL-AND-LILI-REHIRE-001");
assert.ok(dmr063P7Event.locationRefs.some(location => location.locationId === "LOC-DUNGEON" && location.spatialPrecision === "floor_context"));
assert.equal(dmr063P6Catalog.records.filter(record => record.id === dmr063P7EventId).length, 1, "The Jade Protector event must have exactly one catalog record.");
assert.equal(data.events.length, 65, "The epilogue enriches an existing event and must not increase the timeline event count.");
