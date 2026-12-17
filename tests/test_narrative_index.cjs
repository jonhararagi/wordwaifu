const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const library = require("../src/volume-library.js");
const index = require("../src/narrative-index.js");

function expectedGitBlobSha(raw) {
  const body = Buffer.from(raw, "utf8");
  return createHash("sha1").update(Buffer.concat([
    Buffer.from("blob " + body.length + "\0", "utf8"), body
  ])).digest("hex");
}

async function installFixtureManifest() {
  const originalGetVolumes = library.getVolumes;
  const volumes = originalGetVolumes();
  const fixtures = new Map(volumes.map((volume, offset) => [
    volume.path,
    [
      "# Volumen " + (offset + 1),
      "## Capítulo " + (offset + 1) + " · Inicio",
      "Bell Cranel aparece en esta escena.",
      "## Epílogo",
      "El mundo sigue."
    ].join("\n")
  ]));
  const hashes = new Map();
  for (const [path, raw] of fixtures) hashes.set(path, expectedGitBlobSha(raw));
  library.getVolumes = () => volumes.map((volume) => ({
    ...volume, sha: hashes.get(volume.path)
  }));
  return { originalGetVolumes, volumes, fixtures, hashes };
}

async function testGitBlobShaUsesGitHeaderAndUtf8Bytes() {
  const samples = ["Bell Cranel\n", "Capítulo 2 · Inicio\n", "línea\nsegunda línea\n"];
  for (const raw of samples) {
    assert.equal(await index.gitBlobSha(raw), expectedGitBlobSha(raw));
  }
}

async function testAllFiveMarkdownSourcesAreIntegrityVerifiedBeforeCitations() {
  const fixture = await installFixtureManifest();
  try {
    const calls = [];
    const report = await index.findEvidence("BELL CRANEL", {
      limit: 20,
      fetcher: async (url) => {
        calls.push(url);
        const raw = fixture.fixtures.get(decodeURIComponent(url.replace(/^\.\//, "")));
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
  } finally {
    library.getVolumes = fixture.originalGetVolumes;
  }
}

async function testPartialSearchNeverClaimsAbsence() {
  const fixture = await installFixtureManifest();
  try {
    const report = await index.findEvidence("bell", {
      volumeIds: [fixture.volumes[0].id, fixture.volumes[1].id],
      fetcher: async (url) => {
        const path = decodeURIComponent(url);
        if (path.includes("[02]")) return { ok: false, status: 503, text: async () => "" };
        const raw = fixture.fixtures.get(path.replace(/^\.\//, ""));
        return { ok: true, status: 200, text: async () => raw };
      }
    });
    assert.equal(report.complete, false);
    assert.equal(report.volumesScanned, 1);
    assert.equal(report.errors.length, 1);
    assert.match(report.warning, /búsqueda parcial/i);
    assert.equal(report.results.length, 1);
  } finally {
    library.getVolumes = fixture.originalGetVolumes;
  }
}

async function testTamperedMarkdownProducesNoCitation() {
  const fixture = await installFixtureManifest();
  try {
    const source = fixture.volumes[0];
    const raw = fixture.fixtures.get(source.path) + "Texto inyectado\n";
    const report = await index.findEvidence("texto inyectado", {
      volumeIds: [source.id],
      fetcher: async () => ({ ok: true, status: 200, text: async () => raw })
    });
    assert.equal(report.complete, false);
    assert.equal(report.volumesScanned, 0);
    assert.equal(report.totalMatches, 0);
    assert.equal(report.results.length, 0);
    assert.equal(report.errors[0].code, "SOURCE_BLOB_SHA_MISMATCH");
    assert.match(report.errors[0].message, /No se emitirán citas/);
  } finally {
    library.getVolumes = fixture.originalGetVolumes;
  }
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
  await testGitBlobShaUsesGitHeaderAndUtf8Bytes();
  await testAllFiveMarkdownSourcesAreIntegrityVerifiedBeforeCitations();
  await testPartialSearchNeverClaimsAbsence();
  await testTamperedMarkdownProducesNoCitation();
  await testShortQueryDoesNotReadFiles();
  console.log("PASS narrative index: five-volume allowlist, Git blob SHA verification, source locators, tamper rejection and partial-source honesty.");
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
