const assert = require("node:assert/strict");
const { ensureRelationshipStore } = require("../src/project-workspace.js");

const project = {
  project: { id: "project-test" },
  characters: [
    { id: "a", relationships: ["b", "c", "b", "missing", "a"] },
    { id: "b", relationships: ["a"] },
    { id: "c", relationships: [] }
  ],
  relationships: [{
    id: "rel-a-b", sourceCharacterId: "a", targetCharacterId: "b",
    relationshipType: "friend", description: "", status: "confirmed"
  }]
};
const result = ensureRelationshipStore(project);
assert.equal(result, project);
assert.equal(project.relationships.length, 2);
assert.deepEqual(project.characters.find((item) => item.id === "a").relationships.sort(), ["b", "c"]);
assert.deepEqual(project.characters.find((item) => item.id === "b").relationships, ["a"]);
assert.deepEqual(project.characters.find((item) => item.id === "c").relationships, ["a"]);
assert.ok(project.relationships.some((item) => item.sourceCharacterId === "a" && item.targetCharacterId === "c" && item.relationshipType === "other" && item.status === "unknown"));
assert.deepEqual(project.powers, []);
assert.equal(ensureRelationshipStore(null), null);
const invalid = { project: { id: "empty" }, characters: "not-an-array" };
assert.equal(ensureRelationshipStore(invalid), invalid);
assert.equal(invalid.relationships, undefined);
console.log("PASS project workspace: legacy relationship migration, deduplication and symmetry.");
