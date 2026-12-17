const assert = require("node:assert/strict");
const volumes = require("../src/volume-library.js").getVolumes();
const index = require("../src/narrative-index.js");
globalThis.WordWaifuNarrativeIndex = index;
const guard = require("../src/continuity-guard.js");
const source = volumes[0];
const locator = {
  volumeId: source.id, path: source.path, expectedBlobSha: source.sha,
  lineStart: 20, lineEnd: 22, chapter: "Capítulo 1",
  sectionPath: ["Prólogo", "Capítulo 1"]
};
const project = {
  characters: [{ id: "bell" }, { id: "hestia" }],
  locations: [{ id: "church" }, { id: "street" }],
  events: [{ id: "arrival" }, { id: "revelation" }]
};
const confirmed = (id, kind, fields = {}) => ({
  id, kind, status: "confirmed", continuityScope: "CONT-MAIN-LN",
  sourceRefs: [locator], ...fields
});
function has(report, code) { return report.issues.some((issue) => issue.code === code); }

function testEmptyLedgerIsNotPass() {
  const report = guard.inspect(project, []);
  assert.equal(report.status, "NOT_READY");
  assert.equal(report.issues[0].code, "NO_SOURCE_BACKED_ASSERTIONS");
}
function testKnowledgeCannotBeUsedBeforeItIsLearned() {
  const report = guard.inspect(project, [
    confirmed("order-1", "event-order", { beforeEventId: "arrival", afterEventId: "revelation" }),
    confirmed("knowledge-1", "knowledge", {
      characterId: "bell", factId: "identity-of-goddess",
      knownAtEventId: "revelation", requiredAtEventId: "arrival"
    })
  ]);
  assert.equal(report.status, "FAIL");
  assert.ok(has(report, "KNOWLEDGE_AFTER_USE"));
}
function testPresenceAndRelationshipConflicts() {
  const report = guard.inspect(project, [
    confirmed("presence-1", "presence", {
      characterId: "bell", eventId: "arrival", locationId: "church",
      momentId: "moment-1", continuityScope: "CONT-MAIN-LN"
    }),
    confirmed("presence-2", "presence", {
      characterId: "bell", eventId: "arrival", locationId: "street",
      momentId: "moment-1", continuityScope: "CONT-MAIN-LN"
    }),
    confirmed("relationship-1", "relationship", {
      sourceCharacterId: "bell", targetCharacterId: "hestia",
      predicate: "trust", value: "present", momentId: "moment-2",
      continuityScope: "CONT-MAIN-LN"
    }),
    confirmed("relationship-2", "relationship", {
      sourceCharacterId: "bell", targetCharacterId: "hestia",
      predicate: "trust", value: "absent", momentId: "moment-2",
      continuityScope: "CONT-MAIN-LN"
    })
  ]);
  assert.ok(has(report, "CONFLICTING_PRESENCE"));
  assert.ok(has(report, "CONFLICTING_RELATIONSHIP"));
}
function testTemporalCycleAndInvalidSource() {
  const badLocator = { ...locator, expectedBlobSha: "0".repeat(40) };
  const report = guard.inspect(project, [
    confirmed("order-1", "event-order", { beforeEventId: "arrival", afterEventId: "revelation" }),
    confirmed("order-2", "event-order", { beforeEventId: "revelation", afterEventId: "arrival" }),
    { ...confirmed("order-3", "event-order", { beforeEventId: "arrival", afterEventId: "revelation" }), sourceRefs: [badLocator] }
  ]);
  assert.equal(report.status, "FAIL");
  assert.ok(has(report, "TEMPORAL_ORDER_CYCLE"));
  assert.ok(has(report, "INVALID_SOURCE_LOCATOR"));
  assert.ok(index.isValidLocator(locator));
  assert.equal(index.isValidLocator(badLocator), false);
}
function testHypothesisDoesNotCreateCanonConflict() {
  const report = guard.inspect(project, [
    confirmed("presence-1", "presence", {
      characterId: "bell", eventId: "arrival", locationId: "church",
      momentId: "moment-1", continuityScope: "CONT-MAIN-LN"
    }),
    {
      id: "presence-hypothesis", kind: "presence", status: "hypothesis",
      characterId: "bell", eventId: "arrival", locationId: "street",
      momentId: "moment-1", continuityScope: "CONT-MAIN-LN", sourceRefs: []
    }
  ]);
  assert.equal(report.status, "WARN");
  assert.ok(!has(report, "CONFLICTING_PRESENCE"));
}
testEmptyLedgerIsNotPass();
testKnowledgeCannotBeUsedBeforeItIsLearned();
testPresenceAndRelationshipConflicts();
testTemporalCycleAndInvalidSource();
testHypothesisDoesNotCreateCanonConflict();
console.log("PASS continuity guard: source locators, temporal order, knowledge, presence and relationships.");
