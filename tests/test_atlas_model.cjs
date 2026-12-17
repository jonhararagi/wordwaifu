const assert = require("node:assert/strict");
const atlas = require("../src/atlas-model.js");
const locations = [
  { id: "town", name: "Asteria" },
  { id: "forest", name: "Bosque" },
  { id: "harbor", name: "Puerto" }
];
const byId = new Map(locations.map((item) => [item.id, item]));
const characters = [
  { id: "bell", locationHistory: [
    { locationId: "town", from: "chapter1", to: "chapter5" },
    { locationId: "forest", from: "chapter5", to: "chapter12" },
    { locationId: "harbor", from: "chapter12", to: "now" }
  ]},
  { id: "hestia", locationHistory: [{ locationId: "town", from: "chapter1", to: "now" }]},
  { id: "ryu", locationHistory: [{ locationId: "forest", from: "chapter5", to: "now" }]},
  { id: "unknown", locationHistory: [{ locationId: "deleted-location", from: "chapter1", to: "now" }]}
];
assert.equal(atlas.timeOrder("chapter1"), 1);
assert.equal(atlas.timeOrder("chapter5"), 5);
assert.equal(atlas.timeOrder("chapter12"), 12);
assert.equal(atlas.timeOrder("unrecognized"), 9999);
assert.equal(atlas.characterLocationAt(characters[0], "chapter1", byId).id, "town");
assert.equal(atlas.characterLocationAt(characters[0], "chapter5", byId).id, "forest");
assert.equal(atlas.characterLocationAt(characters[0], "chapter12", byId).id, "harbor");
assert.equal(atlas.characterLocationAt(characters[3], "now", byId), null);
assert.deepEqual(atlas.charactersAt(characters, "forest", "chapter5", byId).map((x) => x.id).sort(), ["bell", "ryu"]);
const counts = atlas.characterCountsByLocation(characters, "chapter5", byId);
assert.equal(counts.get("forest"), 2);
assert.equal(counts.get("town"), 1);
assert.equal(counts.has("harbor"), false);
assert.equal(atlas.characterLocationAt(characters[1], "now", null, locations).id, "town");
console.log("PASS Atlas model: chapter boundary precedence, map resolution, historic presence and location counts.");
