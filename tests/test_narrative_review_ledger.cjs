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


const chapter2 = ledger.getChapterReview("v03", 2);
assert.ok(chapter2);
assert.equal(chapter2.title, "Capítulo 02 – El Entrenamiento del Toro y el Conejo");
assert.equal(chapter2.lineStart, 1115);
assert.equal(chapter2.lineEnd, 2362);
assert.equal(chapter2.status, "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(chapter2.segments.length, 5);
assert.deepEqual(
  chapter2.segments.map(segment => [segment.lineStart, segment.lineEnd]),
  [[1115,1506],[1507,1728],[1729,1988],[1989,2230],[2231,2362]]
);

const audit2 = ledger.inspectChapter(chapter2);
assert.equal(audit2.valid, true, audit2.issues.join(", "));
assert.equal(audit2.segmentCount, 5);
assert.equal(audit2.mappedSegments, 5);
assert.equal(audit2.sourceReviewedSegments, 5);
assert.equal(audit2.humanReviewedSegments, 0);
assert.equal(audit2.sourceBackedFindings, 10);
assert.equal(audit2.sourceReviewComplete, true);
assert.equal(audit2.narrativeReviewComplete, false);
assert.equal(audit2.pendingNarrativeFindings, 10);
assert.equal(audit2.integratedAssertions, 0);
assert.equal(audit2.integrationComplete, false);
assert.equal(chapter2.entityCandidates.length, 25);
assert.equal(chapter2.canonAssertions.length, 0);
assert.ok(chapter2.segments.every(segment => segment.reviewStatus === "SOURCE_REVIEW_COMPLETE"));
assert.ok(chapter2.segments.every(segment => segment.humanReviewStatus === "PENDING_HUMAN_VALIDATION"));

let cursor2 = chapter2.lineStart;
for (const segment of chapter2.segments) {
  assert.equal(segment.lineStart, cursor2, "Los segmentos del Capítulo 02 deben ser contiguos.");
  assert.ok(segment.lineEnd >= segment.lineStart);
  assert.ok(segment.evidenceRefs.length > 0);
  cursor2 = segment.lineEnd + 1;
}
assert.equal(cursor2, chapter2.lineEnd + 1);

for (const finding of chapter2.narrativeFindings) {
  assert.equal(finding.status, "PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus, "SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length > 0);
  for (const ref of finding.sourceRefs) {
    assert.equal(ref.chapter, chapter2.title);
    assert.equal(ref.expectedBlobSha, source.expectedBlobSha);
    assert.ok(ref.lineStart >= chapter2.lineStart && ref.lineEnd <= chapter2.lineEnd);
  }
}

const broken2 = ledger.getChapterReview("v03", 2);
broken2.segments[1].lineStart += 1;
const brokenAudit2 = ledger.inspectChapter(broken2);
assert.equal(brokenAudit2.valid, false);
assert.ok(brokenAudit2.issues.includes("SEGMENT_GAP_OR_OVERLAP"));

assert.equal(ledger.getChapterReviews("v03").length, 3);
assert.deepEqual(ledger.inspectAllChapters("v03").map(audit => audit.sourceReviewComplete), [true,true,true]);
assert.equal(ledger.getChapterReview("v04", 1), null);
console.log("PASS DMR-065 chapter review ledger: Volume 03 Chapters 01–03 source identity, scene coverage, evidence and canon gates.");


const chapter3 = ledger.getChapterReview("v03", 3);
assert.ok(chapter3);
assert.equal(chapter3.title, "Capítulo 03 - Ataque Negro");
assert.equal(chapter3.lineStart, 2363);
assert.equal(chapter3.lineEnd, 3598);
assert.equal(chapter3.status, "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(chapter3.segments.length, 4);
assert.deepEqual(
  chapter3.segments.map(segment => [segment.lineStart, segment.lineEnd]),
  [[2363,2832],[2833,2912],[2913,3146],[3147,3598]]
);

const audit3 = ledger.inspectChapter(chapter3);
assert.equal(audit3.valid, true, audit3.issues.join(", "));
assert.equal(audit3.segmentCount, 4);
assert.equal(audit3.mappedSegments, 4);
assert.equal(audit3.sourceReviewedSegments, 4);
assert.equal(audit3.humanReviewedSegments, 0);
assert.equal(audit3.sourceBackedFindings, 15);
assert.equal(audit3.sourceReviewComplete, true);
assert.equal(audit3.narrativeReviewComplete, false);
assert.equal(audit3.pendingNarrativeFindings, 15);
assert.equal(audit3.entityCandidates, 25);
assert.equal(audit3.integratedAssertions, 0);
assert.equal(audit3.integrationComplete, false);
assert.equal(chapter3.canonAssertions.length, 0);
assert.ok(chapter3.segments.every(segment => segment.reviewStatus === "SOURCE_REVIEW_COMPLETE"));
assert.ok(chapter3.segments.every(segment => segment.humanReviewStatus === "PENDING_HUMAN_VALIDATION"));

let cursor3 = chapter3.lineStart;
for (const segment of chapter3.segments) {
  assert.equal(segment.lineStart, cursor3, "Los segmentos del Capítulo 03 deben ser contiguos.");
  assert.ok(segment.lineEnd >= segment.lineStart);
  assert.ok(segment.evidenceRefs.length > 0);
  cursor3 = segment.lineEnd + 1;
}
assert.equal(cursor3, chapter3.lineEnd + 1);

for (const finding of chapter3.narrativeFindings) {
  assert.equal(finding.status, "PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus, "SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length > 0);
  for (const ref of finding.sourceRefs) {
    assert.equal(ref.chapter, chapter3.title);
    assert.equal(ref.expectedBlobSha, source.expectedBlobSha);
    assert.ok(ref.lineStart >= chapter3.lineStart && ref.lineEnd <= chapter3.lineEnd);
  }
}

const bellMotivation = chapter3.narrativeFindings.find(finding => finding.id === "v03-ch03-f02");
assert.match(bellMotivation.statement, /no identifica a esa persona/);
const ambushMystery = chapter3.narrativeFindings.find(finding => finding.id === "v03-ch03-f15");
assert.match(ambushMystery.statement, /no confirma quién lo observa/);

const broken3 = ledger.getChapterReview("v03", 3);
broken3.segments[1].lineStart += 1;
const brokenAudit3 = ledger.inspectChapter(broken3);
assert.equal(brokenAudit3.valid, false);
assert.ok(brokenAudit3.issues.includes("SEGMENT_GAP_OR_OVERLAP"));

assert.equal(ledger.getChapterReviews("v03").length, 3);
assert.deepEqual(ledger.inspectAllChapters("v03").map(audit => audit.sourceReviewComplete), [true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v03").map(audit => audit.narrativeReviewComplete), [false,false,false]);
console.log("PASS DMR-065 chapter review ledger: Volume 03 Chapters 01–03 source identity, scene coverage, evidence bounds and human/canon gates.");
