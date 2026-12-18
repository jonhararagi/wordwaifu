const assert = require("node:assert/strict");
const library = require("../src/volume-library.js");
const ledger = require("../src/narrative-review-ledger.js");

const source = ledger.getSource();
const sourceInManifest = library.getVolumes().find((volume) => volume.id === "v03");
assert.ok(sourceInManifest);
assert.equal(source.path, sourceInManifest.path);
assert.equal(source.expectedBlobSha, sourceInManifest.sha);

const chapter = ledger.getChapterReview("v03", 1);
assert.ok(chapter);
assert.equal(chapter.lineStart, 237);
assert.equal(chapter.lineEnd, 1114);
assert.equal(chapter.status, "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(chapter.segments.length, 4);

const audit = ledger.inspectLedger();
assert.equal(audit.valid, true, audit.issues.join(", "));
assert.equal(audit.segmentCount, 4);
assert.equal(audit.mappedSegments, 4);
assert.equal(audit.sourceReviewedSegments, 4);
assert.equal(audit.humanReviewedSegments, 0);
assert.equal(audit.fullyReviewedSegments, 0);
assert.equal(audit.sourceBackedFindings, 8);
assert.equal(audit.sourceReviewComplete, true);
assert.equal(audit.narrativeReviewComplete, false);
assert.equal(audit.integratedAssertions, 0);
assert.equal(audit.integrationComplete, false);
assert.equal(audit.pendingNarrativeFindings, 8);
assert.equal(chapter.canonAssertions.length, 0);
assert.ok(chapter.segments.every(segment => segment.reviewStatus === "SOURCE_REVIEW_COMPLETE"));
assert.ok(chapter.segments.every(segment => segment.humanReviewStatus === "PENDING_HUMAN_VALIDATION"));
const bellCandidate = chapter.entityCandidates.find(entity => entity.id === "v03-ch01-entity-bell");
assert.equal(bellCandidate.name, "Bell");
assert.equal(bellCandidate.category, "character-candidate-name-incomplete");

let cursor = chapter.lineStart;
for (const segment of chapter.segments) {
  assert.equal(segment.lineStart, cursor, "Los segmentos deben ser contiguos y no solaparse.");
  assert.ok(segment.lineEnd >= segment.lineStart);
  assert.ok(segment.evidenceRefs.length > 0);
  cursor = segment.lineEnd + 1;
}
assert.equal(cursor, chapter.lineEnd + 1);

for (const finding of chapter.narrativeFindings) {
  assert.equal(finding.status, "PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus, "SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length > 0);
  for (const ref of finding.sourceRefs) {
    assert.equal(ref.expectedBlobSha, source.expectedBlobSha);
    assert.ok(ref.lineStart >= chapter.lineStart && ref.lineEnd <= chapter.lineEnd);
  }
}

const broken = ledger.getChapterReview("v03", 1);
broken.segments[1].lineStart += 1;
const brokenAudit = ledger.inspectChapter(broken);
assert.equal(brokenAudit.valid, false);
assert.ok(brokenAudit.issues.includes("SEGMENT_GAP_OR_OVERLAP"));

assert.equal(ledger.getChapterReview("v04", 1), null);
console.log("PASS DMR-065 chapter review ledger: source identity, 4 contiguous segments, evidence bounds and canon/integration gate.");
