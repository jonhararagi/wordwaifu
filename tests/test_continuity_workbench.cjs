const assert = require("node:assert/strict");
const volumes = require("../src/volume-library.js").getVolumes();
const index = require("../src/narrative-index.js");
globalThis.WordWaifuNarrativeIndex = index;
const { createAssertion } = require("../src/continuity-workbench.js");
const volume = volumes[0];
const locator = {
  volumeId: volume.id,
  path: volume.path,
  expectedBlobSha: volume.sha,
  lineStart: 15,
  lineEnd: 18,
  chapter: "Capítulo 1",
  sectionPath: ["Capítulo 1", "Inicio"]
};
const project = {
  characters: [{ id: "bell", name: "Bell" }, { id: "hestia", name: "Hestia" }],
  locations: [{ id: "church", name: "Iglesia" }, { id: "street", name: "Calle" }],
  events: [{ id: "arrival", title: "Llegada" }, { id: "reveal", title: "Revelación" }]
};

function testCreatesAllFourAssertionKinds() {
  const order = createAssertion({
    kind: "event-order", status: "confirmed", beforeEventId: "arrival",
    afterEventId: "reveal", sourceRefs: [locator]
  }, project, index);
  assert.equal(order.kind, "event-order");
  assert.equal(order.sourceRefs[0].lineStart, 15);

  const knowledge = createAssertion({
    kind: "knowledge", status: "hypothesis", characterId: "bell",
    factId: "secret", knownAtEventId: "reveal",
    requiredAtEventId: "arrival", sourceRefs: []
  }, project, index);
  assert.equal(knowledge.characterId, "bell");
  assert.equal(knowledge.status, "hypothesis");

  const presence = createAssertion({
    kind: "presence", status: "confirmed", characterId: "bell",
    eventId: "arrival", locationId: "church", momentId: "scene-1",
    continuityScope: "CONT-MAIN-LN", sourceRefs: [locator]
  }, project, index);
  assert.equal(presence.locationId, "church");

  const relationship = createAssertion({
    kind: "relationship", status: "confirmed", sourceCharacterId: "bell",
    targetCharacterId: "hestia", predicate: "trust", value: "present",
    momentId: "scene-2", continuityScope: "CONT-MAIN-LN", sourceRefs: [locator]
  }, project, index);
  assert.equal(relationship.targetCharacterId, "hestia");
  assert.ok(relationship.id);
}
function testRejectsInvalidReferencesAndUnbackedConfirmedClaims() {
  assert.throws(() => createAssertion({
    kind: "event-order", status: "confirmed", beforeEventId: "arrival",
    afterEventId: "reveal", sourceRefs: []
  }, project, index), /necesita al menos una referencia/);
  assert.throws(() => createAssertion({
    kind: "presence", status: "confirmed", characterId: "missing",
    eventId: "arrival", locationId: "church", momentId: "scene",
    continuityScope: "CONT-MAIN-LN", sourceRefs: [locator]
  }, project, index), /deben existir/);
  assert.throws(() => createAssertion({
    kind: "relationship", status: "hypothesis", sourceCharacterId: "bell",
    targetCharacterId: "bell", predicate: "trust", value: "present",
    momentId: "scene", continuityScope: "CONT-MAIN-LN", sourceRefs: []
  }, project, index), /mismo personaje/);
  assert.throws(() => createAssertion({
    kind: "knowledge", status: "confirmed", characterId: "bell",
    factId: "secret", knownAtEventId: "reveal", requiredAtEventId: "arrival",
    sourceRefs: [{ ...locator, expectedBlobSha: "0".repeat(40) }]
  }, project, index), /no coincide con el manifiesto/);
}
testCreatesAllFourAssertionKinds();
testRejectsInvalidReferencesAndUnbackedConfirmedClaims();
console.log("PASS continuity workbench: all assertion types, source references and project identity checks.");
