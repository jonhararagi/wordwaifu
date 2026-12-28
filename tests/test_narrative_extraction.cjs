const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const library = require("../src/volume-library.js");
const index = require("../src/narrative-index.js");
const extraction = require("../src/narrative-extraction.js");
function blob(raw) {
  const bytes = Buffer.from(raw, "utf8");
  return createHash("sha1").update(Buffer.concat([Buffer.from("blob " + bytes.length + "\0"), bytes])).digest("hex");
}
async function main() {
  const raw = [
    "# Volumen 03", "## Prólogo", "Bell Cranel llega a Orario.", "## Capítulo 1 · La prueba",
    "Ais Wallenstein observa a Bell Cranel.", "# × × ×", "La Familia Loki organiza el entrenamiento.",
    "## Capítulo 2 · El encuentro", "Welf Crozzo conversa con Bell Cranel.", "## Epílogo",
    "La historia continúa.", "![](data:image/png;base64,AAAA==)"
  ].join("\n");
  const source = { volumeId: "v03", path: "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
    expectedBlobSha: blob(raw) };
  const report = await extraction.analyzeDocument(raw, source, { library, index });
  assert.equal(report.verified, true);
  assert.equal(report.unitCount, 5);
  assert.deepEqual(report.units.map(x => x.kind), ["front-matter", "prologue", "chapter", "chapter", "epilogue"]);
  assert.ok(report.units.some(x => x.candidates.some(c => c.label === "Bell Cranel")));
  const chapterOne = report.units.find(x => x.kind === "chapter" && x.title.includes("Capítulo 1"));
  assert.equal(chapterOne.segmentCount, 2);
  assert.deepEqual(chapterOne.segments.map(x => [x.lineStart, x.lineEnd]), [
    [chapterOne.lineStart, chapterOne.segments[1].lineStart - 1],
    [chapterOne.segments[1].lineStart, chapterOne.lineEnd]
  ]);
  const epilogue = report.units.find(x => x.kind === "epilogue");
  assert.equal(epilogue.imageCount, 1);
  assert.ok(report.units.every(x => x.reviewStatus === "inventory-generated-not-canon"));
  assert.ok(report.units.every(x => x.sourceRef.lineStart > 0 && x.sourceRef.lineEnd >= x.sourceRef.lineStart));
  await assert.rejects(() => extraction.analyzeDocument(raw + "\nTampered", source, { library, index }),
    error => error.code === "SOURCE_BLOB_SHA_MISMATCH");
  const realSource = index.getSources().find(item => item.volumeId === "v03");
  const realMarkdown = fs.readFileSync(path.join(__dirname, "..", realSource.path), "utf8");
  const realReport = await extraction.analyzeDocument(realMarkdown, realSource, { library, index });
  assert.equal(realReport.verified, true);
  assert.equal(realReport.lineCount, 7268);
  assert.equal(realReport.unitCount, 8);
  assert.equal(realReport.totals.images, 21);
  const realChapterOne = realReport.units.find(unit => unit.kind === "chapter" && unit.title.includes("Capítulo 01"));
  assert.ok(realChapterOne);
  assert.equal(realChapterOne.lineStart, 237);
  assert.equal(realChapterOne.lineEnd, 1114);
  assert.equal(realChapterOne.segmentCount, 4);
  assert.deepEqual(realChapterOne.segments.map(segment => [segment.lineStart, segment.lineEnd]), [
    [237, 618], [619, 770], [771, 1056], [1057, 1114]
  ]);
  assert.equal(realReport.sourceLineCount, 7267);

  const v1Source = index.getSources().find(item => item.volumeId === "v01");
  const v1Markdown = fs.readFileSync(path.join(__dirname, "..", v1Source.path), "utf8");
  const v1Report = await extraction.analyzeDocument(v1Markdown, v1Source, { library, index });
  assert.equal(v1Report.verified, true);
  assert.equal(v1Report.sourceLineCount, 7250);
  assert.equal(v1Report.unitCount, 9, "eight narrative units plus the initial image/front-matter block");
  assert.deepEqual(v1Report.units.map(unit => unit.kind),
    ["front-matter","prologue","chapter","chapter","chapter","chapter","chapter","chapter","epilogue"]);
  const v1NarrativeUnits = v1Report.units.filter(unit => unit.kind !== "front-matter");
  assert.deepEqual(v1NarrativeUnits.map(unit => [unit.lineStart,unit.lineEnd]), [
    [15,177],[178,825],[826,2055],[2056,2511],[2512,3673],[3674,5577],[5578,7105],[7106,7250]
  ]);
  assert.deepEqual(v1Report.units.map(unit => unit.segmentCount), [1,1,3,5,3,4,12,7,1]);
  assert.equal(v1Report.totals.images, 16);
  assert.equal(v1Report.totals.candidates, 190);
  assert.ok(v1NarrativeUnits.every(unit => unit.reviewStatus === "inventory-generated-not-canon"));
  assert.ok(v1NarrativeUnits.every(unit => unit.sourceRef.expectedBlobSha === v1Source.expectedBlobSha));
  console.log("PASS DMR-066 inventory: exact V01 source SHA, bold chapter markers, eight narrative units, 36 narrative segments, Base64 assets and provisional candidate gate.");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
