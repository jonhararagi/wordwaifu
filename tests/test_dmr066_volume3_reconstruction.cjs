"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");

const root = path.resolve(__dirname, "..");
const sourcePath = path.join(root, "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md");
const expectedBlob = "574be0e9d7009a5ec4af26ce55dc31d071f3a620";

function gitBlobSha(bytes) {
  const data = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes, "utf8");
  const header = Buffer.from("blob " + data.length + String.fromCharCode(0), "utf8");
  return createHash("sha1").update(Buffer.concat([header, data])).digest("hex");
}

const sourceBytes = fs.readFileSync(sourcePath);
const source = sourceBytes.toString("utf8");
const sourceLines = source.split(String.fromCharCode(10));
assert.equal(gitBlobSha(sourceBytes), expectedBlob, "Volume 3 original Markdown blob changed");
assert.ok(sourceLines.length >= 7267, "Volume 3 Markdown was unexpectedly truncated");

const dossierPath = path.join(root, "lore/danmachi/research/inbox/DANMACHI-RESEARCH-066-volume-03-narrative-reconstruction.md");
const dossier = fs.readFileSync(dossierPath, "utf8");
assert.ok(dossier.includes("PARTIAL / IN_PROGRESS"), "the dossier must keep the volume open");
assert.ok(dossier.includes("7227–7250"), "the post-epilogue scene must be represented");
assert.ok(dossier.includes("7251, 7253 y 7255"), "image appendices must remain separately inventoried");

const eventIds = [
  "EVT-DM-V03-HESTIA-ACCEPTS-LILI-001",
  "EVT-DM-V03-AIS-TRAINS-BELL-001",
  "EVT-DM-V03-OTTAR-PREPS-MINOTAUR-001",
  "EVT-DM-V03-BELL-LILI-DUNGEON-TEAMWORK-001",
  "EVT-DM-V03-ORARIO-MASKED-AMBUSH-001",
  "EVT-DM-V03-BELL-RECEIVES-ADVICE-AND-TRAINING-ENDS-001",
  "EVT-DM-V03-EINA-REPORTS-SOMA-001",
  "EVT-DM-V03-KANU-UNLEASHES-MINOTAUR-001",
  "EVT-DM-V03-BELL-LILI-MINOTAUR-ENCOUNTER-001",
  "EVT-DM-V03-BELL-DEFEATS-MINOTAUR-001",
  "EVT-DM-V03-HESTIA-COMFORTS-BELL-001"
];

const catalog = JSON.parse(fs.readFileSync(path.join(root, "lore/danmachi/catalog.json"), "utf8"));
const timeline = JSON.parse(fs.readFileSync(path.join(root, "lore/danmachi/timeline/eras-and-events.json"), "utf8"));
const allRecordIds = catalog.records.map(record => record.id);
const eventRecordIds = catalog.records.filter(record => record.type === "event").map(record => record.id);
const timelineIds = timeline.events.map(event => event.id);

assert.equal(new Set(allRecordIds).size, allRecordIds.length, "catalog record IDs must be unique");
assert.equal(new Set(timelineIds).size, timelineIds.length, "timeline event IDs must be unique");

for (const id of eventIds) {
  assert.equal(eventRecordIds.filter(candidate => candidate === id).length, 1, id + " must appear once in the catalog");
  assert.equal(timelineIds.filter(candidate => candidate === id).length, 1, id + " must appear once in the timeline");
  const event = timeline.events.find(candidate => candidate.id === id);
  assert.ok(event.detailPath, id + " must point to a detail file");
  assert.ok(fs.existsSync(path.join(root, "lore/danmachi", event.detailPath)), id + " detail file is missing");
  assert.ok(event.sources.some(source => source.note && source.note.includes("DMR-065-SRC-001")), id + " source provenance is missing");
  assert.equal(event.continuityScopes.includes("CONT-MAIN-LN"), true, id + " must remain in the main LN continuity");
  assert.equal(event.temporal.kind, "unknown", id + " must not invent a calendar date");
}

const ranges = [[237,577],[771,1506],[15,1728],[1729,2362],[2913,3598],[3815,4288],[4289,4464],[4465,4702],[4871,5214],[5215,7144],[7145,7250]];
for (const [start, end] of ranges) {
  assert.ok(start > 0 && end >= start && end <= sourceLines.length, "invalid source range " + start + "-" + end);
}
assert.ok(!sourceLines[7249].startsWith("![](data:image"), "the narrative closing scene must not be classified as an image");
assert.ok(sourceLines[7250].startsWith("![](data:image"), "the image appendix must begin after the narrative closing scene");

const sourceRegister = fs.readFileSync(path.join(root, "lore/danmachi/sources/00-registro-fuentes.md"), "utf8");
assert.ok(sourceRegister.includes("DMR-065-SRC-001"), "the source register entry is missing");
assert.ok(sourceRegister.includes(expectedBlob), "the source register must pin the immutable source SHA");

for (const id of [
  "bell-cranel","ais-wallenstein","liliruca-arde","hestia","freya","ottar","eina-tulle",
  "ryuu-lion","syrflova","finn-deimne","riveria-ljos-alf","tiona-hiryute","tione-hiryute","bete-loga","kanu"
]) {
  const profile = fs.readFileSync(path.join(root, "lore/danmachi/characters", id + ".md"), "utf8");
  assert.ok(profile.includes("Volumen 3 (DMR-065-SRC-001)") || profile.includes("Volumen 3 · referencia textual pendiente"),
    "missing Volume 3 profile addendum: " + id);
}

console.log("PASS DMR-066 Volume 3 reconstruction: immutable source SHA, locators, 11 event records, detail files, continuity boundaries and 15 character addenda.");
