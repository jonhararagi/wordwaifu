const assert = require("node:assert/strict");
const library = require("../src/volume-library.js");
const index = require("../src/narrative-index.js");
async function testAllFiveMarkdownSourcesAndLocators() {
  const calls = [];
  const volumes = library.getVolumes();
  const fixtures = new Map(volumes.map((volume, offset) => [
    volume.path, ["# Volumen " + (offset + 1), "## Capítulo " + (offset + 1) + " · Inicio",
      "Bell Cranel aparece en esta escena.", "## Epílogo", "El mundo sigue."].join("\n")
  ]));
  const report = await index.findEvidence("BELL CRANEL", {
    limit: 20,
    fetcher: async (url) => {
      calls.push(url);
      const raw = fixtures.get(decodeURIComponent(url.replace(/^\.\//, "")));
      return { ok: Boolean(raw), status: raw ? 200 : 404, text: async () => raw || "" };
    }
  });
  assert.equal(report.complete, true);
  assert.equal(report.volumesScanned, 5);
  assert.equal(report.totalMatches, 5);
  assert.equal(report.results.length, 5);
  assert.equal(calls.length, 5);
  assert.ok(report.results.every((item) => item.matchType === "literal-line-match"));
  assert.ok(report.results.every((item) => item.locator.lineStart === 3));
  assert.ok(report.results.every((item) => item.locator.chapter.startsWith("Capítulo")));
  assert.ok(report.results.every((item) => index.isValidLocator(item.locator)));
  assert.match(index.formatCitation(report.results[0].locator), /Capítulo.*línea 3/);
}
async function testPartialSearchNeverClaimsAbsence() {
  const volumes = library.getVolumes();
  const report = await index.findEvidence("bell", {
    volumeIds: [volumes[0].id, volumes[1].id],
    fetcher: async (url) => ({
      ok: !decodeURIComponent(url).includes("[02]"), status: 503,
      text: async () => "# Volumen\nBell\n"
    })
  });
  assert.equal(report.complete, false);
  assert.equal(report.volumesScanned, 1);
  assert.equal(report.errors.length, 1);
  assert.match(report.warning, /búsqueda parcial/i);
  assert.equal(report.results.length, 1);
}
async function testShortQueryDoesNotReadFiles() {
  let calls = 0;
  const report = await index.findEvidence("a", {
    fetcher: async () => { calls += 1; throw new Error("No debería ejecutarse."); }
  });
  assert.equal(calls, 0);
  assert.equal(report.volumesScanned, 0);
  assert.equal(report.complete, false);
}
(async () => {
  await testAllFiveMarkdownSourcesAndLocators();
  await testPartialSearchNeverClaimsAbsence();
  await testShortQueryDoesNotReadFiles();
  console.log("PASS narrative index: five-volume allowlist, sequential search, source locators and partial-source honesty.");
})().catch((error) => { console.error(error); process.exitCode = 1; });
