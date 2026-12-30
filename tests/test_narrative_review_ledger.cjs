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

assert.equal(ledger.getChapterReviews("v04").length,7);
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

assert.equal(ledger.getChapterReviews("v03").length, 5);
assert.deepEqual(ledger.inspectAllChapters("v03").map(audit => audit.sourceReviewComplete), [true,true,true,true,true]);
assert.equal(ledger.getChapterReviews("v04").length,7);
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

assert.equal(ledger.getChapterReviews("v03").length, 5);
assert.deepEqual(ledger.inspectAllChapters("v03").map(audit => audit.sourceReviewComplete), [true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v03").map(audit => audit.narrativeReviewComplete), [false,false,false,false,false]);
console.log("PASS DMR-065 chapter review ledger: Volume 03 Chapters 01–03 source identity, scene coverage, evidence bounds and human/canon gates.");


const chapter4 = ledger.getChapterReview("v03", 4);
assert.ok(chapter4);
assert.equal(chapter4.title, "Capítulo 04 - El Significado de una Aventura");
assert.equal(chapter4.lineStart, 3599);
assert.equal(chapter4.lineEnd, 5214);
assert.equal(chapter4.status, "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(chapter4.segments.length, 9);
assert.deepEqual(
  chapter4.segments.map(segment => [segment.lineStart, segment.lineEnd]),
  [[3599,3814],[3815,3920],[3921,4192],[4193,4288],[4289,4464],[4465,4702],[4703,4824],[4825,4870],[4871,5214]]
);
const audit4 = ledger.inspectChapter(chapter4);
assert.equal(audit4.valid, true, audit4.issues.join(", "));
assert.equal(audit4.segmentCount, 9);
assert.equal(audit4.mappedSegments, 9);
assert.equal(audit4.sourceReviewedSegments, 9);
assert.equal(audit4.humanReviewedSegments, 0);
assert.equal(audit4.sourceBackedFindings, 23);
assert.equal(audit4.sourceReviewComplete, true);
assert.equal(audit4.narrativeReviewComplete, false);
assert.equal(audit4.pendingNarrativeFindings, 23);
assert.equal(audit4.entityCandidates, 38);
assert.equal(audit4.integratedAssertions, 0);
assert.equal(audit4.integrationComplete, false);
assert.equal(chapter4.canonAssertions.length, 0);
assert.ok(chapter4.segments.every(segment => segment.reviewStatus === "SOURCE_REVIEW_COMPLETE"));
assert.ok(chapter4.segments.every(segment => segment.humanReviewStatus === "PENDING_HUMAN_VALIDATION"));
let cursor4 = chapter4.lineStart;
for (const segment of chapter4.segments) {
  assert.equal(segment.lineStart, cursor4, "Los segmentos del Capítulo 04 deben ser contiguos.");
  assert.ok(segment.lineEnd >= segment.lineStart);
  assert.ok(segment.evidenceRefs.length > 0);
  cursor4 = segment.lineEnd + 1;
}
assert.equal(cursor4, chapter4.lineEnd + 1);
for (const finding of chapter4.narrativeFindings) {
  assert.equal(finding.status, "PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus, "SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length > 0);
  for (const ref of finding.sourceRefs) {
    assert.equal(ref.chapter, chapter4.title);
    assert.equal(ref.expectedBlobSha, source.expectedBlobSha);
    assert.ok(ref.lineStart >= chapter4.lineStart && ref.lineEnd <= chapter4.lineEnd);
  }
}
const levelUp = chapter4.narrativeFindings.find(finding => finding.id === "v03-ch04-f06");
assert.match(levelUp.statement, /explicación de Ryuu/);
const guildPenalty = chapter4.narrativeFindings.find(finding => finding.id === "v03-ch04-f13");
assert.match(guildPenalty.statement, /posibilidades/);
const minotaurLink = chapter4.narrativeFindings.find(finding => finding.id === "v03-ch04-f22");
assert.match(minotaurLink.statement, /pendiente de aprobación humana/);
const chapterEnd = chapter4.narrativeFindings.find(finding => finding.id === "v03-ch04-f23");
assert.match(chapterEnd.statement, /termina con su reconocimiento de que no puede ganar/);
const broken4 = ledger.getChapterReview("v03", 4);
broken4.segments[1].lineStart += 1;
const brokenAudit4 = ledger.inspectChapter(broken4);
assert.equal(brokenAudit4.valid, false);
assert.ok(brokenAudit4.issues.includes("SEGMENT_GAP_OR_OVERLAP"));
assert.equal(ledger.getChapterReviews("v03").length, 5);
assert.deepEqual(ledger.inspectAllChapters("v03").map(audit => audit.sourceReviewComplete), [true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v03").map(audit => audit.narrativeReviewComplete), [false,false,false,false,false]);
console.log("PASS DMR-065 chapter review ledger: Volume 03 Chapters 01–04 source identity, scene coverage, evidence bounds and human/canon gates.");


const chapter5=ledger.getChapterReview("v03",5);
assert.ok(chapter5);
assert.equal(chapter5.title,"Capítulo 05 - El Deseo de un Héroe");
assert.equal(chapter5.lineStart,5215);
assert.equal(chapter5.lineEnd,7267);
assert.equal(chapter5.status,"SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(chapter5.segments.length,9);
assert.deepEqual(chapter5.segments.map(s=>[s.lineStart,s.lineEnd]),[[5215,5474],[5475,6056],[6057,6322],[6323,6354],[6355,6400],[6401,6992],[6993,7134],[7135,7226],[7227,7267]]);
const audit5=ledger.inspectChapter(chapter5);
assert.equal(audit5.valid,true,audit5.issues.join(", "));
assert.equal(audit5.segmentCount,9);
assert.equal(audit5.mappedSegments,9);
assert.equal(audit5.sourceReviewedSegments,9);
assert.equal(audit5.humanReviewedSegments,0);
assert.equal(audit5.sourceBackedFindings,27);
assert.equal(audit5.sourceReviewComplete,true);
assert.equal(audit5.narrativeReviewComplete,false);
assert.equal(audit5.pendingNarrativeFindings,27);
assert.equal(audit5.entityCandidates,49);
assert.equal(audit5.integratedAssertions,0);
assert.equal(audit5.integrationComplete,false);
assert.equal(chapter5.canonAssertions.length,0);
let cursor5=chapter5.lineStart;
for(const s of chapter5.segments){assert.equal(s.lineStart,cursor5);assert.ok(s.evidenceRefs.length>0);cursor5=s.lineEnd+1;}
assert.equal(cursor5,chapter5.lineEnd+1);
for(const f of chapter5.narrativeFindings){
 assert.equal(f.status,"PENDING_HUMAN_VALIDATION");
 assert.equal(f.sourceReviewStatus,"SOURCE_BACKED");
 assert.ok(f.sourceRefs.length>0);
 for(const r of f.sourceRefs){assert.equal(r.chapter,chapter5.title);assert.equal(r.expectedBlobSha,source.expectedBlobSha);assert.ok(r.lineStart>=5215&&r.lineEnd<=7267);}
}
assert.match(chapter5.narrativeFindings.find(f=>f.id==="v03-ch05-f13").statement,/Lili no abandona a Bell/);
assert.match(chapter5.narrativeFindings.find(f=>f.id==="v03-ch05-f18").statement,/Espejo de Dios/);
assert.match(chapter5.narrativeFindings.find(f=>f.id==="v03-ch05-f26").statement,/la tabla no es completa/);
assert.match(chapter5.narrativeFindings.find(f=>f.id==="v03-ch05-f27").statement,/nivel 2 tres días antes/);
const broken5=ledger.getChapterReview("v03",5);
broken5.segments[1].lineStart+=1;
const brokenAudit5=ledger.inspectChapter(broken5);
assert.equal(brokenAudit5.valid,false);
assert.ok(brokenAudit5.issues.includes("SEGMENT_GAP_OR_OVERLAP"));
assert.equal(ledger.getChapterReviews("v03").length,5);
assert.deepEqual(ledger.inspectAllChapters("v03").map(a=>a.sourceReviewComplete),[true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v03").map(a=>a.narrativeReviewComplete),[false,false,false,false,false]);
console.log("PASS DMR-065 chapter review ledger: Volume 03 Chapters 01–05 source identity, scene coverage, evidence bounds and human/canon gates.");


// Volume 04 · Chapter 01 source-backed reconstruction.
const sourceV04=ledger.getSource("v04");
const manifestV04=library.getVolumes().find(volume=>volume.id==="v04");
assert.ok(sourceV04);
assert.ok(manifestV04);
assert.equal(sourceV04.path,manifestV04.path);
assert.equal(sourceV04.expectedBlobSha,manifestV04.sha);

const chapterV04=ledger.getChapterReview("v04",1);
assert.ok(chapterV04);
assert.equal(chapterV04.title,"Capítulo 01 – Reunión de Dios");
assert.equal(chapterV04.lineStart,181);
assert.equal(chapterV04.lineEnd,1616);
assert.equal(chapterV04.status,"SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(chapterV04.segments.length,4);
assert.deepEqual(chapterV04.segments.map(segment=>[segment.lineStart,segment.lineEnd]),[[181,484],[485,826],[827,1428],[1429,1616]]);

const auditV04=ledger.inspectChapter(chapterV04);
assert.equal(auditV04.valid,true,auditV04.issues.join(", "));
assert.equal(auditV04.segmentCount,4);
assert.equal(auditV04.mappedSegments,4);
assert.equal(auditV04.sourceReviewedSegments,4);
assert.equal(auditV04.humanReviewedSegments,0);
assert.equal(auditV04.sourceBackedFindings,24);
assert.equal(auditV04.sourceReviewComplete,true);
assert.equal(auditV04.narrativeReviewComplete,false);
assert.equal(auditV04.pendingNarrativeFindings,24);
assert.equal(auditV04.entityCandidates,46);
assert.equal(auditV04.integratedAssertions,0);
assert.equal(auditV04.integrationComplete,false);
assert.equal(chapterV04.canonAssertions.length,0);
assert.ok(chapterV04.segments.every(segment=>segment.reviewStatus==="SOURCE_REVIEW_COMPLETE"));
assert.ok(chapterV04.segments.every(segment=>segment.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));

let cursorV04=chapterV04.lineStart;
for(const segment of chapterV04.segments){
 assert.equal(segment.lineStart,cursorV04,"Los segmentos V04 deben ser contiguos.");
 assert.ok(segment.evidenceRefs.length>0);
 cursorV04=segment.lineEnd+1;
}
assert.equal(cursorV04,chapterV04.lineEnd+1);

const idsV04=new Set();
for(const entity of chapterV04.entityCandidates){
 assert.ok(!idsV04.has(entity.id),"IDs de candidatos duplicados: "+entity.id);
 idsV04.add(entity.id);
 assert.equal(entity.sourceRef.volumeId,"v04");
 assert.equal(entity.sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
 assert.ok(entity.sourceRef.lineStart>=181&&entity.sourceRef.lineEnd<=1616);
}
for(const finding of chapterV04.narrativeFindings){
 assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
 assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
 assert.ok(finding.sourceRefs.length>0);
 for(const ref of finding.sourceRefs){
  assert.equal(ref.volumeId,"v04");
  assert.equal(ref.expectedBlobSha,sourceV04.expectedBlobSha);
  assert.equal(ref.chapter,chapterV04.title);
  assert.ok(ref.lineStart>=181&&ref.lineEnd<=1616);
 }
}
assert.match(chapterV04.narrativeFindings.find(f=>f.id==="v04-ch01-f17").statement,/alrededor de un mes/);
assert.match(chapterV04.narrativeFindings.find(f=>f.id==="v04-ch01-f17").statement,/un mes y medio/);
assert.match(chapterV04.narrativeFindings.find(f=>f.id==="v04-ch01-f19").statement,/Deseo del Héroe/);
assert.match(chapterV04.narrativeFindings.find(f=>f.id==="v04-ch01-f19").statement,/Deseo Inquebrantable/);
const brokenV04=ledger.getChapterReview("v04",1);
brokenV04.segments[1].lineStart+=1;
const brokenAuditV04=ledger.inspectChapter(brokenV04);
assert.equal(brokenAuditV04.valid,false);
assert.ok(brokenAuditV04.issues.includes("SEGMENT_GAP_OR_OVERLAP"));
assert.equal(ledger.getChapterReviews("v04").length,7);
assert.equal(ledger.getChapterReviews("v03").length,5);
assert.equal(ledger.inspectAllChapters("v04")[0].sourceReviewComplete,true);
assert.equal(ledger.inspectAllChapters("v04")[0].narrativeReviewComplete,false);
assert.equal(ledger.getChapterReview("v05",1),null);
console.log("PASS DMR-065 chapter review ledger: Volume 04 Chapter 01 source identity, 4 contiguous segments, 24 evidence-backed findings, 46 candidates and unresolved human/canon gates.");


// Volume 04 · Chapter 02 source-backed reconstruction.
const chapterV04_02=ledger.getChapterReview("v04",2);
assert.ok(chapterV04_02);
assert.equal(chapterV04_02.title,"Capítulo 02 – Cambiando de Ambiente, Relación Adicional");
assert.equal(chapterV04_02.lineStart,1617);
assert.equal(chapterV04_02.lineEnd,2690);
assert.equal(chapterV04_02.status,"SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(chapterV04_02.segments.length,4);
assert.deepEqual(chapterV04_02.segments.map(s=>[s.lineStart,s.lineEnd]),[[1617,1774],[1775,2330],[2331,2490],[2491,2690]]);
const auditV04_02=ledger.inspectChapter(chapterV04_02);
assert.equal(auditV04_02.valid,true,auditV04_02.issues.join(", "));
assert.equal(auditV04_02.segmentCount,4);
assert.equal(auditV04_02.mappedSegments,4);
assert.equal(auditV04_02.sourceReviewedSegments,4);
assert.equal(auditV04_02.humanReviewedSegments,0);
assert.equal(auditV04_02.sourceBackedFindings,26);
assert.equal(auditV04_02.sourceReviewComplete,true);
assert.equal(auditV04_02.narrativeReviewComplete,false);
assert.equal(auditV04_02.pendingNarrativeFindings,26);
assert.equal(auditV04_02.entityCandidates,41);
assert.equal(auditV04_02.integratedAssertions,0);
assert.equal(auditV04_02.integrationComplete,false);
assert.equal(chapterV04_02.canonAssertions.length,0);
assert.ok(chapterV04_02.segments.every(s=>s.reviewStatus==="SOURCE_REVIEW_COMPLETE"));
assert.ok(chapterV04_02.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
let cursorV04_02=chapterV04_02.lineStart;
for(const segment of chapterV04_02.segments){
 assert.equal(segment.lineStart,cursorV04_02,"Los segmentos V04 Capítulo 02 deben ser contiguos.");
 assert.ok(segment.evidenceRefs.length>0);
 cursorV04_02=segment.lineEnd+1;
}
assert.equal(cursorV04_02,chapterV04_02.lineEnd+1);
const entityIdsV04_02=new Set();
for(const entity of chapterV04_02.entityCandidates){
 assert.ok(!entityIdsV04_02.has(entity.id),"ID de candidato duplicado: "+entity.id);
 entityIdsV04_02.add(entity.id);
 assert.equal(entity.sourceRef.volumeId,"v04");
 assert.equal(entity.sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
 assert.ok(entity.sourceRef.lineStart>=1617&&entity.sourceRef.lineEnd<=2690);
}
for(const finding of chapterV04_02.narrativeFindings){
 assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
 assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
 assert.ok(finding.sourceRefs.length>0);
 for(const sourceRef of finding.sourceRefs){
  assert.equal(sourceRef.volumeId,"v04");
  assert.equal(sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
  assert.equal(sourceRef.chapter,chapterV04_02.title);
  assert.ok(sourceRef.lineStart>=1617&&sourceRef.lineEnd<=2690);
 }
}
assert.match(chapterV04_02.narrativeFindings.find(f=>f.id==="v04-ch02-f26").statement,/deje unirse a su equipo/);
assert.match(chapterV04_02.narrativeFindings.find(f=>f.id==="v04-ch02-f26").statement,/sin respuesta/);
assert.match(chapterV04_02.narrativeFindings.find(f=>f.id==="v04-ch02-f15").statement,/prevenir/);
assert.match(chapterV04_02.narrativeFindings.find(f=>f.id==="v04-ch02-f17").statement,/prestadas para atenderlos/);
const brokenV04_02=ledger.getChapterReview("v04",2);
brokenV04_02.segments[1].lineStart+=1;
const brokenAuditV04_02=ledger.inspectChapter(brokenV04_02);
assert.equal(brokenAuditV04_02.valid,false);
assert.ok(brokenAuditV04_02.issues.includes("SEGMENT_GAP_OR_OVERLAP"));
assert.equal(ledger.getChapterReviews("v04").length,7);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.sourceReviewComplete),[true,true,true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.narrativeReviewComplete),[false,false,false,false,false,false,false]);
console.log("PASS DMR-065 chapter review ledger: Volume 04 Chapters 01–02 source identity, contiguous scenes, evidence bounds and human/canon gates.");


// Volume 04 · Chapter 03 source-backed reconstruction.
const chapterV04_03=ledger.getChapterReview("v04",3);
assert.ok(chapterV04_03);
assert.equal(chapterV04_03.title,"Capitulo 03 – El Secreto Oculto del Herrero");
assert.equal(chapterV04_03.lineStart,2691);
assert.equal(chapterV04_03.lineEnd,5122);
assert.equal(chapterV04_03.status,"SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(chapterV04_03.segments.length,9);
assert.deepEqual(chapterV04_03.segments.map(s=>[s.lineStart,s.lineEnd]),[
 [2691,3150],[3151,3344],[3345,3608],[3609,3926],[3927,4112],
 [4113,4270],[4271,4316],[4317,5032],[5033,5122]
]);
const auditV04_03=ledger.inspectChapter(chapterV04_03);
assert.equal(auditV04_03.valid,true,auditV04_03.issues.join(", "));
assert.equal(auditV04_03.segmentCount,9);
assert.equal(auditV04_03.mappedSegments,9);
assert.equal(auditV04_03.sourceReviewedSegments,9);
assert.equal(auditV04_03.humanReviewedSegments,0);
assert.equal(auditV04_03.sourceBackedFindings,39);
assert.equal(auditV04_03.sourceReviewComplete,true);
assert.equal(auditV04_03.narrativeReviewComplete,false);
assert.equal(auditV04_03.pendingNarrativeFindings,39);
assert.equal(auditV04_03.entityCandidates,68);
assert.equal(auditV04_03.integratedAssertions,0);
assert.equal(auditV04_03.integrationComplete,false);
assert.equal(chapterV04_03.canonAssertions.length,0);
assert.ok(chapterV04_03.segments.every(s=>s.reviewStatus==="SOURCE_REVIEW_COMPLETE"));
assert.ok(chapterV04_03.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
let cursorV04_03=chapterV04_03.lineStart;
for(const segment of chapterV04_03.segments){
 assert.equal(segment.lineStart,cursorV04_03,"Los segmentos V04 Capítulo 03 deben ser contiguos.");
 assert.ok(segment.evidenceRefs.length>0);
 cursorV04_03=segment.lineEnd+1;
}
assert.equal(cursorV04_03,chapterV04_03.lineEnd+1);
const idsV04_03=new Set();
for(const entity of chapterV04_03.entityCandidates){
 assert.ok(!idsV04_03.has(entity.id),"ID de candidato duplicado: "+entity.id);
 idsV04_03.add(entity.id);
 assert.equal(entity.sourceRef.volumeId,"v04");
 assert.equal(entity.sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
 assert.ok(entity.sourceRef.lineStart>=2691&&entity.sourceRef.lineEnd<=5122);
}
for(const finding of chapterV04_03.narrativeFindings){
 assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
 assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
 assert.ok(finding.sourceRefs.length>0);
 for(const sourceRef of finding.sourceRefs){
  assert.equal(sourceRef.volumeId,"v04");
  assert.equal(sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
  assert.equal(sourceRef.chapter,chapterV04_03.title);
  assert.ok(sourceRef.lineStart>=2691&&sourceRef.lineEnd<=5122);
 }
}
assert.match(chapterV04_03.narrativeFindings.find(f=>f.id==="v04-ch03-f01").statement,/Herrería/);
assert.match(chapterV04_03.narrativeFindings.find(f=>f.id==="v04-ch03-f17").statement,/Firebolt/);
assert.match(chapterV04_03.narrativeFindings.find(f=>f.id==="v04-ch03-f21").statement,/Golpe de un Héroe/);
assert.match(chapterV04_03.narrativeFindings.find(f=>f.id==="v04-ch03-f25").statement,/aldea/);
assert.match(chapterV04_03.narrativeFindings.find(f=>f.id==="v04-ch03-f35").statement,/Espíritus/);
assert.match(chapterV04_03.narrativeFindings.find(f=>f.id==="v04-ch03-f38").statement,/Ushiwakamaru/);
const brokenV04_03=ledger.getChapterReview("v04",3);
brokenV04_03.segments[1].lineStart+=1;
const brokenAuditV04_03=ledger.inspectChapter(brokenV04_03);
assert.equal(brokenAuditV04_03.valid,false);
assert.ok(brokenAuditV04_03.issues.includes("SEGMENT_GAP_OR_OVERLAP"));
assert.equal(ledger.getChapterReviews("v04").length,7);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.sourceReviewComplete),[true,true,true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.narrativeReviewComplete),[false,false,false,false,false,false,false]);
assert.equal(ledger.getChapterReview("v04",4).unitType,"epilogue");
console.log("PASS DMR-065 chapter review ledger: Volume 04 Chapters 01–03 source identity, 9 contiguous segments, evidence bounds and human/canon gates.");


// Volume 04 · Prologue source-backed reconstruction.
const prologueV04=ledger.getChapterReview("v04",0);
assert.ok(prologueV04);
assert.equal(prologueV04.unitType,"prologue");
assert.equal(prologueV04.title,"Prólogo – El Chico más Rápido en las Calles");
assert.equal(prologueV04.lineStart,13);
assert.equal(prologueV04.lineEnd,180);
assert.equal(prologueV04.status,"SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(prologueV04.segments.length,1);
assert.deepEqual(prologueV04.segments.map(s=>[s.lineStart,s.lineEnd]),[[13,180]]);
const prologueAudit=ledger.inspectChapter(prologueV04);
assert.equal(prologueAudit.valid,true,prologueAudit.issues.join(", "));
assert.equal(prologueAudit.segmentCount,1);
assert.equal(prologueAudit.mappedSegments,1);
assert.equal(prologueAudit.sourceReviewedSegments,1);
assert.equal(prologueAudit.humanReviewedSegments,0);
assert.equal(prologueAudit.sourceBackedFindings,13);
assert.equal(prologueAudit.sourceReviewComplete,true);
assert.equal(prologueAudit.narrativeReviewComplete,false);
assert.equal(prologueAudit.pendingNarrativeFindings,13);
assert.equal(prologueAudit.entityCandidates,10);
assert.equal(prologueAudit.integratedAssertions,0);
assert.equal(prologueAudit.integrationComplete,false);
assert.equal(prologueV04.canonAssertions.length,0);
assert.ok(prologueV04.segments.every(s=>s.reviewStatus==="SOURCE_REVIEW_COMPLETE"));
assert.ok(prologueV04.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
assert.equal(prologueV04.segments[0].evidenceRefs.length,9);
for(const ref of prologueV04.segments[0].evidenceRefs){
 assert.equal(ref.volumeId,"v04");
 assert.equal(ref.expectedBlobSha,"5068001027434fde88a3973f458c8f7e4550698d");
 assert.equal(ref.chapter,prologueV04.title);
 assert.ok(ref.lineStart>=13&&ref.lineEnd<=180);
 assert.ok(!(ref.lineStart<=179&&ref.lineEnd>=179),"La imagen Base64 no debe aparecer en una referencia de evidencia.");
}
const prologueEntityIds=new Set();
for(const entity of prologueV04.entityCandidates){
 assert.ok(!prologueEntityIds.has(entity.id),"ID de candidato duplicado: "+entity.id);
 prologueEntityIds.add(entity.id);
 assert.equal(entity.sourceRef.volumeId,"v04");
 assert.equal(entity.sourceRef.expectedBlobSha,"5068001027434fde88a3973f458c8f7e4550698d");
 assert.ok(entity.sourceRef.lineStart>=13&&entity.sourceRef.lineEnd<=180);
}
for(const finding of prologueV04.narrativeFindings){
 assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
 assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
 assert.ok(finding.sourceRefs.length>0);
 for(const ref of finding.sourceRefs){
  assert.equal(ref.volumeId,"v04");
  assert.equal(ref.expectedBlobSha,"5068001027434fde88a3973f458c8f7e4550698d");
  assert.equal(ref.chapter,prologueV04.title);
  assert.ok(ref.lineStart>=13&&ref.lineEnd<=180);
  assert.ok(!(ref.lineStart<=179&&ref.lineEnd>=179),"La imagen Base64 no se debe citar como evidencia narrativa.");
 }
}
assert.match(prologueV04.narrativeFindings.find(f=>f.id==="v04-prologue-f03").statement,/informe/);
assert.match(prologueV04.narrativeFindings.find(f=>f.id==="v04-prologue-f05").statement,/seis pisos/);
assert.match(prologueV04.narrativeFindings.find(f=>f.id==="v04-prologue-f08").statement,/hipótesis/);
assert.match(prologueV04.narrativeFindings.find(f=>f.id==="v04-prologue-f12").statement,/tres días antes/);
assert.match(prologueV04.narrativeFindings.find(f=>f.id==="v04-prologue-f13").statement,/mes y medio/);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.sourceReviewComplete),[true,true,true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.narrativeReviewComplete),[false,false,false,false,false,false,false]);
assert.equal(ledger.getChapterReview("v04",4).unitType,"epilogue");
console.log("PASS DMR-065 Volume 04 Prologue: source identity, complete unit coverage, 13 source-backed findings, 10 provisional candidates, no Base64 evidence and human/canon gates.");


// Volume 04 · Epilogue source-backed reconstruction.
const epilogueV04=ledger.getChapterReview("v04",4);
assert.ok(epilogueV04);
assert.equal(epilogueV04.unitType,"epilogue");
assert.equal(epilogueV04.title,"Epílogo – La Siguiente Etapa");
assert.equal(epilogueV04.lineStart,5123);
assert.equal(epilogueV04.lineEnd,5490);
assert.equal(epilogueV04.status,"SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(epilogueV04.segments.length,3);
assert.deepEqual(epilogueV04.segments.map(s=>[s.lineStart,s.lineEnd]),[
 [5123,5232],[5233,5384],[5385,5490]
]);
const epilogueAudit=ledger.inspectChapter(epilogueV04);
assert.equal(epilogueAudit.valid,true,epilogueAudit.issues.join(", "));
assert.equal(epilogueAudit.segmentCount,3);
assert.equal(epilogueAudit.mappedSegments,3);
assert.equal(epilogueAudit.sourceReviewedSegments,3);
assert.equal(epilogueAudit.humanReviewedSegments,0);
assert.equal(epilogueAudit.sourceBackedFindings,24);
assert.equal(epilogueAudit.sourceReviewComplete,true);
assert.equal(epilogueAudit.narrativeReviewComplete,false);
assert.equal(epilogueAudit.pendingNarrativeFindings,24);
assert.equal(epilogueAudit.entityCandidates,28);
assert.equal(epilogueAudit.integratedAssertions,0);
assert.equal(epilogueAudit.integrationComplete,false);
assert.equal(epilogueV04.canonAssertions.length,0);
assert.ok(epilogueV04.segments.every(s=>s.reviewStatus==="SOURCE_REVIEW_COMPLETE"));
assert.ok(epilogueV04.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
let cursorEpilogue=epilogueV04.lineStart;
for(const segment of epilogueV04.segments){
 assert.equal(segment.lineStart,cursorEpilogue,"Los segmentos del epílogo deben ser contiguos.");
 assert.ok(segment.evidenceRefs.length>0);
 cursorEpilogue=segment.lineEnd+1;
}
assert.equal(cursorEpilogue,epilogueV04.lineEnd+1);
const epilogueCandidateIds=new Set();
for(const entity of epilogueV04.entityCandidates){
 assert.ok(!epilogueCandidateIds.has(entity.id),"ID de candidato duplicado: "+entity.id);
 epilogueCandidateIds.add(entity.id);
 assert.equal(entity.sourceRef.volumeId,"v04");
 assert.equal(entity.sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
 assert.ok(entity.sourceRef.lineStart>=5123&&entity.sourceRef.lineEnd<=5490);
}
for(const finding of epilogueV04.narrativeFindings){
 assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
 assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
 assert.ok(finding.sourceRefs.length>0);
 for(const sourceRef of finding.sourceRefs){
  assert.equal(sourceRef.volumeId,"v04");
  assert.equal(sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
  assert.equal(sourceRef.chapter,epilogueV04.title);
  assert.ok(sourceRef.lineStart>=5123&&sourceRef.lineEnd<=5482);
  assert.ok(![5483,5485,5487,5489].some(line=>sourceRef.lineStart<=line&&sourceRef.lineEnd>=line),
   "Una imagen Base64 no debe aparecer en las referencias narrativas.");
 }
}
for(const segment of epilogueV04.segments){
 for(const sourceRef of segment.evidenceRefs){
  assert.ok(sourceRef.lineEnd<=5482,"Los localizadores probatorios no deben incluir las imágenes del cierre.");
 }
}
assert.match(epilogueV04.narrativeFindings.find(f=>f.id==="v04-epilogue-f03").statement,/rechazando solicitudes/);
assert.match(epilogueV04.narrativeFindings.find(f=>f.id==="v04-epilogue-f07").statement,/diez días/);
assert.match(epilogueV04.narrativeFindings.find(f=>f.id==="v04-epilogue-f09").statement,/Lana de Salamandra/);
assert.match(epilogueV04.narrativeFindings.find(f=>f.id==="v04-epilogue-f14").statement,/Cuerno de Minotauro/);
assert.match(epilogueV04.narrativeFindings.find(f=>f.id==="v04-epilogue-f18").statement,/Firebolt/);
assert.match(epilogueV04.narrativeFindings.find(f=>f.id==="v04-epilogue-f20").statement,/vanguardia/);
assert.match(epilogueV04.narrativeFindings.find(f=>f.id==="v04-epilogue-f24").statement,/compañeros fiables/);
const brokenEpilogue=ledger.getChapterReview("v04",4);
brokenEpilogue.segments[1].lineStart+=1;
const brokenEpilogueAudit=ledger.inspectChapter(brokenEpilogue);
assert.equal(brokenEpilogueAudit.valid,false);
assert.ok(brokenEpilogueAudit.issues.includes("SEGMENT_GAP_OR_OVERLAP"));
assert.equal(ledger.getChapterReviews("v04").length,7);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.sourceReviewComplete),[true,true,true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.narrativeReviewComplete),[false,false,false,false,false,false,false]);
console.log("PASS DMR-065 Volume 04 Epilogue: source identity, 3 contiguous segments, 24 source-backed findings, 28 provisional candidates, no Base64 evidence and human/canon gates.");


// Volume 04 · Short Story 01 source-backed reconstruction.
const shortStoryV04_01=ledger.getChapterReview("v04",5);
assert.ok(shortStoryV04_01);
assert.equal(shortStoryV04_01.unitType,"short-story");
assert.equal(shortStoryV04_01.unitNumber,1);
assert.equal(shortStoryV04_01.title,"Historia Corta 01 – MisionxMision");
assert.equal(shortStoryV04_01.lineStart,5491);
assert.equal(shortStoryV04_01.lineEnd,6806);
assert.equal(shortStoryV04_01.status,"SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(shortStoryV04_01.segments.length,10);
assert.deepEqual(shortStoryV04_01.segments.map(s=>[s.lineStart,s.lineEnd]),[
 [5491,5564],[5565,5628],[5629,5766],[5767,5974],[5975,6102],
 [6103,6242],[6243,6392],[6393,6616],[6617,6694],[6695,6806]
]);
const shortStoryAudit=ledger.inspectChapter(shortStoryV04_01);
assert.equal(shortStoryAudit.valid,true,shortStoryAudit.issues.join(", "));
assert.equal(shortStoryAudit.segmentCount,10);
assert.equal(shortStoryAudit.mappedSegments,10);
assert.equal(shortStoryAudit.sourceReviewedSegments,10);
assert.equal(shortStoryAudit.humanReviewedSegments,0);
assert.equal(shortStoryAudit.sourceBackedFindings,41);
assert.equal(shortStoryAudit.sourceReviewComplete,true);
assert.equal(shortStoryAudit.narrativeReviewComplete,false);
assert.equal(shortStoryAudit.pendingNarrativeFindings,41);
assert.equal(shortStoryAudit.entityCandidates,45);
assert.equal(shortStoryAudit.integratedAssertions,0);
assert.equal(shortStoryAudit.integrationComplete,false);
assert.equal(shortStoryV04_01.canonAssertions.length,0);
assert.ok(shortStoryV04_01.segments.every(s=>s.reviewStatus==="SOURCE_REVIEW_COMPLETE"));
assert.ok(shortStoryV04_01.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
let cursorShort01=shortStoryV04_01.lineStart;
for(const segment of shortStoryV04_01.segments){
 assert.equal(segment.lineStart,cursorShort01,"Los segmentos de MisionxMision deben ser contiguos.");
 assert.ok(segment.evidenceRefs.length>0);
 cursorShort01=segment.lineEnd+1;
}
assert.equal(cursorShort01,shortStoryV04_01.lineEnd+1);
const shortStoryCandidateIds=new Set();
for(const entity of shortStoryV04_01.entityCandidates){
 assert.ok(!shortStoryCandidateIds.has(entity.id),"ID de candidato duplicado: "+entity.id);
 shortStoryCandidateIds.add(entity.id);
 assert.equal(entity.sourceRef.volumeId,"v04");
 assert.equal(entity.sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
 assert.equal(entity.sourceRef.chapter,shortStoryV04_01.title);
 assert.ok(entity.sourceRef.lineStart>=5491&&entity.sourceRef.lineEnd<=6806);
}
const forbiddenImageLines=[5901,6379,6391,6805];
for(const segment of shortStoryV04_01.segments){
 for(const ref of segment.evidenceRefs){
  assert.equal(ref.volumeId,"v04");
  assert.equal(ref.expectedBlobSha,sourceV04.expectedBlobSha);
  assert.equal(ref.chapter,shortStoryV04_01.title);
  assert.ok(ref.lineStart>=5491&&ref.lineEnd<=6804);
  assert.ok(!forbiddenImageLines.some(line=>ref.lineStart<=line&&ref.lineEnd>=line),
   "Una imagen Base64 no debe aparecer como evidencia de segmento.");
 }
}
for(const finding of shortStoryV04_01.narrativeFindings){
 assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
 assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
 assert.ok(finding.sourceRefs.length>0);
 for(const ref of finding.sourceRefs){
  assert.equal(ref.volumeId,"v04");
  assert.equal(ref.expectedBlobSha,sourceV04.expectedBlobSha);
  assert.equal(ref.chapter,shortStoryV04_01.title);
  assert.ok(ref.lineStart>=5491&&ref.lineEnd<=6804);
  assert.ok(!forbiddenImageLines.some(line=>ref.lineStart<=line&&ref.lineEnd>=line),
   "Una imagen Base64 no se debe citar como evidencia narrativa.");
 }
}
assert.match(shortStoryV04_01.narrativeFindings.find(f=>f.id==="v04-short01-f09").statement,/no aprobados por el Gremio/);
assert.match(shortStoryV04_01.narrativeFindings.find(f=>f.id==="v04-short01-f20").statement,/diluida/);
assert.match(shortStoryV04_01.narrativeFindings.find(f=>f.id==="v04-short01-f24").statement,/desalojar/);
assert.match(shortStoryV04_01.narrativeFindings.find(f=>f.id==="v04-short01-f26").statement,/Airgetlám/);
assert.match(shortStoryV04_01.narrativeFindings.find(f=>f.id==="v04-short01-f29").statement,/Mezcla/);
assert.match(shortStoryV04_01.narrativeFindings.find(f=>f.id==="v04-short01-f37").statement,/Bradsaurus/);
assert.match(shortStoryV04_01.narrativeFindings.find(f=>f.id==="v04-short01-f40").statement,/Poción Dual/);
assert.match(shortStoryV04_01.narrativeFindings.find(f=>f.id==="v04-short01-f41").statement,/parte de la deuda/);
const brokenShort01=ledger.getChapterReview("v04",5);
brokenShort01.segments[1].lineStart+=1;
const brokenShort01Audit=ledger.inspectChapter(brokenShort01);
assert.equal(brokenShort01Audit.valid,false);
assert.ok(brokenShort01Audit.issues.includes("SEGMENT_GAP_OR_OVERLAP"));
assert.equal(ledger.getChapterReviews("v04").length,7);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.sourceReviewComplete),[true,true,true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.narrativeReviewComplete),[false,false,false,false,false,false,false]);
assert.equal(ledger.getChapterReview("v04",7),null);
console.log("PASS DMR-065 Volume 04 Short Story 01: source identity, 10 contiguous segments, 41 source-backed findings, 45 provisional candidates, no Base64 evidence and human/canon gates.");


// Volume 04 · Short Story 02 source-backed reconstruction.
const shortStoryV04_02=ledger.getChapterReview("v04",6);
assert.ok(shortStoryV04_02);
assert.equal(shortStoryV04_02.unitType,"short-story");
assert.equal(shortStoryV04_02.unitNumber,2);
assert.equal(shortStoryV04_02.title,"Historia Corta 02 – Una Campañilla para la Diosa");
assert.equal(shortStoryV04_02.lineStart,6807);
assert.equal(shortStoryV04_02.lineEnd,7616);
assert.equal(shortStoryV04_02.status,"SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION");
assert.equal(shortStoryV04_02.segments.length,5);
assert.deepEqual(shortStoryV04_02.segments.map(s=>[s.lineStart,s.lineEnd]),[
 [6807,6918],[6919,7046],[7047,7230],[7231,7414],[7415,7616]
]);
const shortStory02Audit=ledger.inspectChapter(shortStoryV04_02);
assert.equal(shortStory02Audit.valid,true,shortStory02Audit.issues.join(", "));
assert.equal(shortStory02Audit.segmentCount,5);
assert.equal(shortStory02Audit.mappedSegments,5);
assert.equal(shortStory02Audit.sourceReviewedSegments,5);
assert.equal(shortStory02Audit.humanReviewedSegments,0);
assert.equal(shortStory02Audit.sourceBackedFindings,24);
assert.equal(shortStory02Audit.sourceReviewComplete,true);
assert.equal(shortStory02Audit.narrativeReviewComplete,false);
assert.equal(shortStory02Audit.approvedNarrativeFindings,1);
assert.equal(shortStory02Audit.pendingNarrativeFindings,23);
const approvedShortStory02Finding=shortStoryV04_02.narrativeFindings.find(f=>f.id==="v04-short02-f01");
assert.equal(approvedShortStory02Finding.humanReviewStatus,"APPROVED");
assert.equal(approvedShortStory02Finding.humanReview.decision,"APPROVED");
assert.equal(approvedShortStory02Finding.humanReview.reviewedAt,"2026-12-22");
assert.equal(approvedShortStory02Finding.status,"PENDING_HUMAN_VALIDATION");
assert.equal(shortStoryV04_02.narrativeFindings.filter(f=>f.humanReviewStatus==="APPROVED").length,1);
assert.equal(shortStory02Audit.entityCandidates,33);
assert.equal(shortStory02Audit.integratedAssertions,0);
assert.equal(shortStory02Audit.integrationComplete,false);
assert.equal(shortStoryV04_02.canonAssertions.length,0);
assert.ok(shortStoryV04_02.segments.every(s=>s.reviewStatus==="SOURCE_REVIEW_COMPLETE"));
assert.ok(shortStoryV04_02.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
let cursorShort02=shortStoryV04_02.lineStart;
for(const segment of shortStoryV04_02.segments){
 assert.equal(segment.lineStart,cursorShort02,"Los segmentos de Una Campañilla deben ser contiguos.");
 assert.ok(segment.evidenceRefs.length>0);
 cursorShort02=segment.lineEnd+1;
}
assert.equal(cursorShort02,shortStoryV04_02.lineEnd+1);
const shortStory02CandidateIds=new Set();
for(const entity of shortStoryV04_02.entityCandidates){
 assert.ok(!shortStory02CandidateIds.has(entity.id),"ID de candidato duplicado: "+entity.id);
 shortStory02CandidateIds.add(entity.id);
 assert.equal(entity.sourceRef.volumeId,"v04");
 assert.equal(entity.sourceRef.expectedBlobSha,sourceV04.expectedBlobSha);
 assert.equal(entity.sourceRef.chapter,shortStoryV04_02.title);
 assert.ok(entity.sourceRef.lineStart>=6807&&entity.sourceRef.lineEnd<=7578);
 assert.ok(!(entity.sourceRef.lineStart<=7579&&entity.sourceRef.lineEnd>=7579),
  "La imagen Base64 no debe aparecer en una referencia de entidad.");
}
const forbiddenShort02ImageLine=7579;
for(const segment of shortStoryV04_02.segments){
 for(const ref of segment.evidenceRefs){
  assert.equal(ref.volumeId,"v04");
  assert.equal(ref.expectedBlobSha,sourceV04.expectedBlobSha);
  assert.equal(ref.chapter,shortStoryV04_02.title);
  assert.ok(ref.lineStart>=6807&&ref.lineEnd<=7578);
  assert.ok(!(ref.lineStart<=forbiddenShort02ImageLine&&ref.lineEnd>=forbiddenShort02ImageLine),
   "La imagen Base64 no debe aparecer como evidencia de segmento.");
 }
}
for(const finding of shortStoryV04_02.narrativeFindings){
 assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
 assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
 assert.ok(finding.sourceRefs.length>0);
 for(const ref of finding.sourceRefs){
  assert.equal(ref.volumeId,"v04");
  assert.equal(ref.expectedBlobSha,sourceV04.expectedBlobSha);
  assert.equal(ref.chapter,shortStoryV04_02.title);
  assert.ok(ref.lineStart>=6807&&ref.lineEnd<=7578);
  assert.ok(!(ref.lineStart<=forbiddenShort02ImageLine&&ref.lineEnd>=forbiddenShort02ImageLine),
   "La imagen Base64 no se debe citar como evidencia narrativa.");
 }
}
assert.match(shortStoryV04_02.narrativeFindings.find(f=>f.id==="v04-short02-f05").statement,/abuelo/);
assert.match(shortStoryV04_02.narrativeFindings.find(f=>f.id==="v04-short02-f09").statement,/ocho millones/);
assert.match(shortStoryV04_02.narrativeFindings.find(f=>f.id==="v04-short02-f13").statement,/H107/);
assert.match(shortStoryV04_02.narrativeFindings.find(f=>f.id==="v04-short02-f18").statement,/rango H/);
assert.match(shortStoryV04_02.narrativeFindings.find(f=>f.id==="v04-short02-f23").statement,/no era un regalo/);
assert.match(shortStoryV04_02.narrativeFindings.find(f=>f.id==="v04-short02-f24").statement,/campanilla plateada/);
const brokenShort02=ledger.getChapterReview("v04",6);
brokenShort02.segments[1].lineStart+=1;
const brokenShort02Audit=ledger.inspectChapter(brokenShort02);
assert.equal(brokenShort02Audit.valid,false);
assert.ok(brokenShort02Audit.issues.includes("SEGMENT_GAP_OR_OVERLAP"));
assert.equal(ledger.getChapterReviews("v04").length,7);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.sourceReviewComplete),[true,true,true,true,true,true,true]);
assert.deepEqual(ledger.inspectAllChapters("v04").map(a=>a.narrativeReviewComplete),[false,false,false,false,false,false,false]);
assert.equal(ledger.getChapterReview("v04",7),null);
console.log("PASS DMR-065 Volume 04 Short Story 02: source identity, 5 contiguous segments, 24 source-backed findings, 33 provisional candidates, Base64 and translator-note exclusion, human/canon gates.");


 // DMR-066 · Volume 01 prologue, Markdown-only source review.
 const sourceV01=ledger.getSource("v01");
 const sourceV01InManifest=library.getVolumes().find(v=>v.id==="v01");
 assert.ok(sourceV01InManifest);
 assert.equal(sourceV01.path,sourceV01InManifest.path);
 assert.equal(sourceV01.expectedBlobSha,sourceV01InManifest.sha);
 const v01Prologue=ledger.getChapterReview("v01",0);
 assert.ok(v01Prologue);
 assert.equal(v01Prologue.unitType,"prologue");
 assert.equal(v01Prologue.title,"Prologo - ¿Esta mal esperar un encuentro en el Calabozo?");
 assert.equal(v01Prologue.lineStart,15);
 assert.equal(v01Prologue.lineEnd,177);
 assert.equal(v01Prologue.segments.length,1);
 const v01PrologueAudit=ledger.inspectChapter(v01Prologue);
 assert.equal(v01PrologueAudit.valid,true,v01PrologueAudit.issues.join(", "));
 assert.equal(v01PrologueAudit.segmentCount,1);
 assert.equal(v01PrologueAudit.mappedSegments,1);
 assert.equal(v01PrologueAudit.sourceReviewedSegments,1);
 assert.equal(v01PrologueAudit.humanReviewedSegments,0);
 assert.equal(v01PrologueAudit.sourceBackedFindings,8);
 assert.equal(v01PrologueAudit.sourceReviewComplete,true);
 assert.equal(v01PrologueAudit.narrativeReviewComplete,false);
 assert.equal(v01PrologueAudit.pendingNarrativeFindings,8);
 assert.equal(v01PrologueAudit.entityCandidates,9);
 assert.equal(v01PrologueAudit.integratedAssertions,0);
 assert.equal(v01PrologueAudit.integrationComplete,false);
 assert.equal(v01Prologue.canonAssertions.length,0);
 assert.equal(v01Prologue.integration.characterRecordsCreated,0);
 assert.equal(v01Prologue.integration.eventRecordsCreated,0);
 assert.ok(v01Prologue.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
 let v01Cursor=15;
 for(const segment of v01Prologue.segments){
  assert.equal(segment.lineStart,v01Cursor);
  assert.ok(segment.evidenceRefs.length>0);
  v01Cursor=segment.lineEnd+1;
 }
 assert.equal(v01Cursor,178);
 const v01CandidateIds=new Set();
 for(const entity of v01Prologue.entityCandidates){
  assert.ok(!v01CandidateIds.has(entity.id));
  v01CandidateIds.add(entity.id);
  assert.equal(entity.sourceRef.volumeId,"v01");
  assert.equal(entity.sourceRef.expectedBlobSha,sourceV01.expectedBlobSha);
  assert.equal(entity.sourceRef.chapter,v01Prologue.title);
  assert.ok(entity.sourceRef.lineStart>=15&&entity.sourceRef.lineEnd<=177);
 }
 for(const finding of v01Prologue.narrativeFindings){
  assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length>0);
  for(const ref of finding.sourceRefs){
   assert.equal(ref.volumeId,"v01");
   assert.equal(ref.path,sourceV01.path);
   assert.equal(ref.expectedBlobSha,sourceV01.expectedBlobSha);
   assert.equal(ref.chapter,v01Prologue.title);
   assert.ok(ref.lineStart>=15&&ref.lineEnd<=177);
  }
 }
 assert.match(v01Prologue.narrativeFindings.find(f=>f.id==="v01-prologue-f03").statement,/ambigua/);
 assert.match(v01Prologue.narrativeFindings.find(f=>f.id==="v01-prologue-f05").statement,/no nombra una técnica/);
 assert.match(v01Prologue.narrativeFindings.find(f=>f.id==="v01-prologue-f08").statement,/no demuestra reciprocidad/);
 const brokenV01=ledger.getChapterReview("v01",0);
 brokenV01.segments[0].lineEnd-=1;
 assert.equal(ledger.inspectChapter(brokenV01).valid,false);
 assert.equal(ledger.getChapterReviews("v01").length,8);
 console.log("PASS DMR-066 V01 prologue: source identity, line coverage, 8 source-backed findings, 9 provisional candidates and no premature canon integration.");


 // DMR-066 · Volume 01 Chapter 01, three Markdown segments.
 const v01Chapter01=ledger.getChapterReview("v01",1);
 assert.ok(v01Chapter01);
 assert.equal(v01Chapter01.title,"Capitulo 01 – El Mundo, Realidad y Aspiraciones.");
 assert.equal(v01Chapter01.lineStart,178);
 assert.equal(v01Chapter01.lineEnd,825);
 assert.equal(v01Chapter01.segments.length,3);
 assert.deepEqual(v01Chapter01.segments.map(s=>[s.lineStart,s.lineEnd]),[[178,211],[212,785],[786,825]]);
 const v01Chapter01Audit=ledger.inspectChapter(v01Chapter01);
 assert.equal(v01Chapter01Audit.valid,true,v01Chapter01Audit.issues.join(", "));
 assert.equal(v01Chapter01Audit.segmentCount,3);
 assert.equal(v01Chapter01Audit.mappedSegments,3);
 assert.equal(v01Chapter01Audit.sourceReviewedSegments,3);
 assert.equal(v01Chapter01Audit.humanReviewedSegments,0);
 assert.equal(v01Chapter01Audit.sourceBackedFindings,15);
 assert.equal(v01Chapter01Audit.sourceReviewComplete,true);
 assert.equal(v01Chapter01Audit.narrativeReviewComplete,false);
 assert.equal(v01Chapter01Audit.pendingNarrativeFindings,15);
 assert.equal(v01Chapter01Audit.entityCandidates,18);
 assert.equal(v01Chapter01Audit.integratedAssertions,0);
 assert.equal(v01Chapter01Audit.integrationComplete,false);
 assert.equal(v01Chapter01.canonAssertions.length,0);
 assert.ok(v01Chapter01.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
 let v01ChapterCursor=178;
 for(const segment of v01Chapter01.segments){
  assert.equal(segment.lineStart,v01ChapterCursor);
  assert.ok(segment.evidenceRefs.length>0);
  v01ChapterCursor=segment.lineEnd+1;
 }
 assert.equal(v01ChapterCursor,826);
 for(const entity of v01Chapter01.entityCandidates){
  assert.equal(entity.sourceRef.volumeId,"v01");
  assert.equal(entity.sourceRef.expectedBlobSha,sourceV01.expectedBlobSha);
  assert.equal(entity.sourceRef.chapter,v01Chapter01.title);
  assert.ok(entity.sourceRef.lineStart>=178&&entity.sourceRef.lineEnd<=825);
 }
 for(const finding of v01Chapter01.narrativeFindings){
  assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length>0);
  for(const ref of finding.sourceRefs){
   assert.equal(ref.volumeId,"v01");
   assert.equal(ref.path,sourceV01.path);
   assert.equal(ref.expectedBlobSha,sourceV01.expectedBlobSha);
   assert.equal(ref.chapter,v01Chapter01.title);
   assert.ok(ref.lineStart>=178&&ref.lineEnd<=825);
  }
 }
 assert.match(v01Chapter01.narrativeFindings.find(f=>f.id==="v01-ch01-f04").statement,/decimoquinto piso/);
 assert.match(v01Chapter01.narrativeFindings.find(f=>f.id==="v01-ch01-f08").statement,/no está saliendo con nadie/);
 assert.match(v01Chapter01.narrativeFindings.find(f=>f.id==="v01-ch01-f14").statement,/H172/);
 assert.match(v01Chapter01.narrativeFindings.find(f=>f.id==="v01-ch01-f15").statement,/no se afirma que él conozca/);
 assert.equal(ledger.getChapterReviews("v01").length,8);
 console.log("PASS DMR-066 V01 Chapter 01: 3 contiguous source-reviewed segments, 15 source-backed findings, 18 provisional candidates and no canon integration.");


 // DMR-066 · Volume 01 Chapter 02, five Markdown segments.
 const v01Chapter02=ledger.getChapterReview("v01",2);
 assert.ok(v01Chapter02);
 assert.equal(v01Chapter02.title,"Capitulo 02 – Y Entonces Corrí.");
 assert.equal(v01Chapter02.lineStart,826);
 assert.equal(v01Chapter02.lineEnd,2055);
 assert.equal(v01Chapter02.segments.length,5);
 assert.deepEqual(v01Chapter02.segments.map(s=>[s.lineStart,s.lineEnd]),
  [[826,1077],[1078,1383],[1384,1939],[1940,2013],[2014,2055]]);
 const v01Chapter02Audit=ledger.inspectChapter(v01Chapter02);
 assert.equal(v01Chapter02Audit.valid,true,v01Chapter02Audit.issues.join(", "));
 assert.equal(v01Chapter02Audit.segmentCount,5);
 assert.equal(v01Chapter02Audit.mappedSegments,5);
 assert.equal(v01Chapter02Audit.sourceReviewedSegments,5);
 assert.equal(v01Chapter02Audit.humanReviewedSegments,0);
 assert.equal(v01Chapter02Audit.sourceBackedFindings,22);
 assert.equal(v01Chapter02Audit.sourceReviewComplete,true);
 assert.equal(v01Chapter02Audit.narrativeReviewComplete,false);
 assert.equal(v01Chapter02Audit.pendingNarrativeFindings,22);
 assert.equal(v01Chapter02Audit.entityCandidates,23);
 assert.equal(v01Chapter02Audit.integratedAssertions,0);
 assert.equal(v01Chapter02Audit.integrationComplete,false);
 assert.equal(v01Chapter02.canonAssertions.length,0);
 assert.ok(v01Chapter02.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
 let v01Chapter02Cursor=826;
 for(const segment of v01Chapter02.segments){
  assert.equal(segment.lineStart,v01Chapter02Cursor);
  assert.ok(segment.evidenceRefs.length>0);
  v01Chapter02Cursor=segment.lineEnd+1;
 }
 assert.equal(v01Chapter02Cursor,2056);
 for(const entity of v01Chapter02.entityCandidates){
  assert.equal(entity.sourceRef.volumeId,"v01");
  assert.equal(entity.sourceRef.expectedBlobSha,sourceV01.expectedBlobSha);
  assert.equal(entity.sourceRef.chapter,v01Chapter02.title);
  assert.ok(entity.sourceRef.lineStart>=826&&entity.sourceRef.lineEnd<=2055);
 }
 for(const finding of v01Chapter02.narrativeFindings){
  assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length>0);
  for(const ref of finding.sourceRefs){
   assert.equal(ref.volumeId,"v01");
   assert.equal(ref.path,sourceV01.path);
   assert.equal(ref.expectedBlobSha,sourceV01.expectedBlobSha);
   assert.equal(ref.chapter,v01Chapter02.title);
   assert.ok(ref.lineStart>=826&&ref.lineEnd<=2055);
  }
 }
 assert.match(v01Chapter02.narrativeFindings.find(f=>f.id==="v01-ch02-f05").statement,/seis Kobolds/);
 assert.match(v01Chapter02.narrativeFindings.find(f=>f.id==="v01-ch02-f12").statement,/G225/);
 assert.match(v01Chapter02.narrativeFindings.find(f=>f.id==="v01-ch02-f18").statement,/quinto piso/);
 assert.match(v01Chapter02.narrativeFindings.find(f=>f.id==="v01-ch02-f20").statement,/no se define una relación romántica/);
 assert.equal(ledger.getChapterReviews("v01").length,8);
 console.log("PASS DMR-066 V01 Chapter 02: 5 contiguous source-reviewed segments, 22 source-backed findings, 23 provisional candidates and no canon integration.");


 // DMR-066 · Volume 01 Chapter 03, three Markdown segments.
 const v01Chapter03=ledger.getChapterReview("v01",3);
 assert.ok(v01Chapter03);
 assert.equal(v01Chapter03.title,"Capítulo 03 - La Noche Antes del Despertar.");
 assert.equal(v01Chapter03.lineStart,2056);
 assert.equal(v01Chapter03.lineEnd,2511);
 assert.equal(v01Chapter03.segments.length,3);
 assert.deepEqual(v01Chapter03.segments.map(s=>[s.lineStart,s.lineEnd]),[[2056,2149],[2150,2313],[2314,2511]]);
 const v01Chapter03Audit=ledger.inspectChapter(v01Chapter03);
 assert.equal(v01Chapter03Audit.valid,true,v01Chapter03Audit.issues.join(", "));
 assert.equal(v01Chapter03Audit.segmentCount,3);
 assert.equal(v01Chapter03Audit.mappedSegments,3);
 assert.equal(v01Chapter03Audit.sourceReviewedSegments,3);
 assert.equal(v01Chapter03Audit.humanReviewedSegments,0);
 assert.equal(v01Chapter03Audit.sourceBackedFindings,15);
 assert.equal(v01Chapter03Audit.sourceReviewComplete,true);
 assert.equal(v01Chapter03Audit.narrativeReviewComplete,false);
 assert.equal(v01Chapter03Audit.pendingNarrativeFindings,15);
 assert.equal(v01Chapter03Audit.entityCandidates,15);
 assert.equal(v01Chapter03Audit.integratedAssertions,0);
 assert.equal(v01Chapter03Audit.integrationComplete,false);
 assert.equal(v01Chapter03.canonAssertions.length,0);
 assert.ok(v01Chapter03.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
 let v01Chapter03Cursor=2056;
 for(const segment of v01Chapter03.segments){
  assert.equal(segment.lineStart,v01Chapter03Cursor);
  assert.ok(segment.evidenceRefs.length>0);
  v01Chapter03Cursor=segment.lineEnd+1;
 }
 assert.equal(v01Chapter03Cursor,2512);
 for(const entity of v01Chapter03.entityCandidates){
  assert.equal(entity.sourceRef.volumeId,"v01");
  assert.equal(entity.sourceRef.expectedBlobSha,sourceV01.expectedBlobSha);
  assert.equal(entity.sourceRef.chapter,v01Chapter03.title);
  assert.ok(entity.sourceRef.lineStart>=2056&&entity.sourceRef.lineEnd<=2511);
 }
 for(const finding of v01Chapter03.narrativeFindings){
  assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length>0);
  for(const ref of finding.sourceRefs){
   assert.equal(ref.volumeId,"v01");
   assert.equal(ref.path,sourceV01.path);
   assert.equal(ref.expectedBlobSha,sourceV01.expectedBlobSha);
   assert.equal(ref.chapter,v01Chapter03.title);
   assert.ok(ref.lineStart>=2056&&ref.lineEnd<=2511);
  }
 }
 assert.match(v01Chapter03.narrativeFindings.find(f=>f.id==="v01-ch03-f04").statement,/como un hermano/);
 assert.match(v01Chapter03.narrativeFindings.find(f=>f.id==="v01-ch03-f07").statement,/sexto piso/);
 assert.match(v01Chapter03.narrativeFindings.find(f=>f.id==="v01-ch03-f14").statement,/cuatro War Shadows/);
 assert.match(v01Chapter03.narrativeFindings.find(f=>f.id==="v01-ch03-f15").statement,/sin revelar el resultado/);
 assert.equal(ledger.getChapterReviews("v01").length,8);
 console.log("PASS DMR-066 V01 Chapter 03: 3 contiguous source-reviewed segments, 15 source-backed findings, 15 provisional candidates and no canon integration.");


 // DMR-066 · Volume 01 Chapter 04, four Markdown segments.
 const v01Chapter04=ledger.getChapterReview("v01",4);
 assert.ok(v01Chapter04);
 assert.equal(v01Chapter04.title,"Capitulo 04 - Asi que quería convertirme en su fuerza.");
 assert.equal(v01Chapter04.lineStart,2512);
 assert.equal(v01Chapter04.lineEnd,3673);
 assert.equal(v01Chapter04.segments.length,4);
 assert.deepEqual(v01Chapter04.segments.map(s=>[s.lineStart,s.lineEnd]),[[2512,2695],[2696,2957],[2958,3149],[3150,3673]]);
 const v01Chapter04Audit=ledger.inspectChapter(v01Chapter04);
 assert.equal(v01Chapter04Audit.valid,true,v01Chapter04Audit.issues.join(", "));
 assert.equal(v01Chapter04Audit.segmentCount,4);
 assert.equal(v01Chapter04Audit.mappedSegments,4);
 assert.equal(v01Chapter04Audit.sourceReviewedSegments,4);
 assert.equal(v01Chapter04Audit.humanReviewedSegments,0);
 assert.equal(v01Chapter04Audit.sourceBackedFindings,23);
 assert.equal(v01Chapter04Audit.sourceReviewComplete,true);
 assert.equal(v01Chapter04Audit.narrativeReviewComplete,false);
 assert.equal(v01Chapter04Audit.pendingNarrativeFindings,23);
 assert.equal(v01Chapter04Audit.entityCandidates,23);
 assert.equal(v01Chapter04Audit.integratedAssertions,0);
 assert.equal(v01Chapter04Audit.integrationComplete,false);
 assert.equal(v01Chapter04.canonAssertions.length,0);
 assert.ok(v01Chapter04.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
 let v01Chapter04Cursor=2512;
 for(const segment of v01Chapter04.segments){
  assert.equal(segment.lineStart,v01Chapter04Cursor);
  assert.ok(segment.evidenceRefs.length>0);
  v01Chapter04Cursor=segment.lineEnd+1;
 }
 assert.equal(v01Chapter04Cursor,3674);
 for(const entity of v01Chapter04.entityCandidates){
  assert.equal(entity.sourceRef.volumeId,"v01");
  assert.equal(entity.sourceRef.expectedBlobSha,sourceV01.expectedBlobSha);
  assert.equal(entity.sourceRef.chapter,v01Chapter04.title);
  assert.ok(entity.sourceRef.lineStart>=2512&&entity.sourceRef.lineEnd<=3673);
 }
 for(const finding of v01Chapter04.narrativeFindings){
  assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length>0);
  for(const ref of finding.sourceRefs){
   assert.equal(ref.volumeId,"v01");
   assert.equal(ref.path,sourceV01.path);
   assert.equal(ref.expectedBlobSha,sourceV01.expectedBlobSha);
   assert.equal(ref.chapter,v01Chapter04.title);
   assert.ok(ref.lineStart>=2512&&ref.lineEnd<=3673);
  }
 }
 assert.match(v01Chapter04.narrativeFindings.find(f=>f.id==="v01-ch04-f07").statement,/no revelar a Bell/);
 assert.match(v01Chapter04.narrativeFindings.find(f=>f.id==="v01-ch04-f10").statement,/no me dejes sola/);
 assert.match(v01Chapter04.narrativeFindings.find(f=>f.id==="v01-ch04-f20").statement,/declaración posesiva de Loki/);
 assert.match(v01Chapter04.narrativeFindings.find(f=>f.id==="v01-ch04-f23").statement,/no describe la aceptación final/);
 assert.equal(ledger.getChapterReviews("v01").length,8);
 console.log("PASS DMR-066 V01 Chapter 04: 4 contiguous source-reviewed segments, 23 source-backed findings, 23 provisional candidates and no canon integration.");


 // DMR-066 · Volume 01 Chapter 05, twelve Markdown segments.
 const v01Chapter05=ledger.getChapterReview("v01",5);
 assert.ok(v01Chapter05);
 assert.equal(v01Chapter05.title,"Capítulo 05 · La Broma de la Diosa");
 assert.equal(v01Chapter05.lineStart,3674);
 assert.equal(v01Chapter05.lineEnd,5577);
 assert.equal(v01Chapter05.segments.length,12);
 assert.deepEqual(v01Chapter05.segments.map(s=>[s.lineStart,s.lineEnd]),[
  [3674,3915],[3916,4073],[4074,4287],[4288,4433],[4434,4697],[4698,4869],
  [4870,5077],[5078,5233],[5234,5431],[5432,5491],[5492,5545],[5546,5577]
 ]);
 const v01Chapter05Audit=ledger.inspectChapter(v01Chapter05);
 assert.equal(v01Chapter05Audit.valid,true,v01Chapter05Audit.issues.join(", "));
 assert.equal(v01Chapter05Audit.segmentCount,12);
 assert.equal(v01Chapter05Audit.mappedSegments,12);
 assert.equal(v01Chapter05Audit.sourceReviewedSegments,12);
 assert.equal(v01Chapter05Audit.humanReviewedSegments,0);
 assert.equal(v01Chapter05Audit.sourceBackedFindings,29);
 assert.equal(v01Chapter05Audit.sourceReviewComplete,true);
 assert.equal(v01Chapter05Audit.narrativeReviewComplete,false);
 assert.equal(v01Chapter05Audit.pendingNarrativeFindings,29);
 assert.equal(v01Chapter05Audit.entityCandidates,28);
 assert.equal(v01Chapter05Audit.integratedAssertions,0);
 assert.equal(v01Chapter05Audit.integrationComplete,false);
 assert.equal(v01Chapter05.canonAssertions.length,0);
 assert.ok(v01Chapter05.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
 let v01Chapter05Cursor=3674;
 for(const segment of v01Chapter05.segments){
  assert.equal(segment.lineStart,v01Chapter05Cursor);
  assert.ok(segment.evidenceRefs.length>0);
  v01Chapter05Cursor=segment.lineEnd+1;
 }
 assert.equal(v01Chapter05Cursor,5578);
 for(const entity of v01Chapter05.entityCandidates){
  assert.equal(entity.sourceRef.volumeId,"v01");
  assert.equal(entity.sourceRef.expectedBlobSha,sourceV01.expectedBlobSha);
  assert.equal(entity.sourceRef.chapter,v01Chapter05.title);
  assert.ok(entity.sourceRef.lineStart>=3674&&entity.sourceRef.lineEnd<=5577);
 }
 for(const finding of v01Chapter05.narrativeFindings){
  assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length>0);
  for(const ref of finding.sourceRefs){
   assert.equal(ref.volumeId,"v01");
   assert.equal(ref.path,sourceV01.path);
   assert.equal(ref.expectedBlobSha,sourceV01.expectedBlobSha);
   assert.equal(ref.chapter,v01Chapter05.title);
   assert.ok(ref.lineStart>=3674&&ref.lineEnd<=5577);
  }
 }
 assert.match(v01Chapter05.narrativeFindings.find(f=>f.id==="v01-ch05-f14").statement,/Daga de Hestia/);
 assert.match(v01Chapter05.narrativeFindings.find(f=>f.id==="v01-ch05-f25").statement,/privarla de voluntad/);
 assert.match(v01Chapter05.narrativeFindings.find(f=>f.id==="v01-ch05-f26").statement,/pequeña diosa/);
 assert.match(v01Chapter05.narrativeFindings.find(f=>f.id==="v01-ch05-f29").statement,/sin narrar el resultado/);
 assert.equal(ledger.getChapterReviews("v01").length,8);
 console.log("PASS DMR-066 V01 Chapter 05: 12 contiguous source-reviewed segments, 29 source-backed findings, 28 provisional candidates and no canon integration.");


 // DMR-066 · Volume 01 Chapter 06, seven Markdown segments.
 const v01Chapter06=ledger.getChapterReview("v01",6);
 assert.ok(v01Chapter06);
 assert.equal(v01Chapter06.title,"Capitulo 06 - ¡Golpe de Pollo!");
 assert.equal(v01Chapter06.lineStart,5578);
 assert.equal(v01Chapter06.lineEnd,7105);
 assert.equal(v01Chapter06.segments.length,7);
 assert.deepEqual(v01Chapter06.segments.map(s=>[s.lineStart,s.lineEnd]),
  [[5578,5711],[5712,6601],[6602,6683],[6684,6795],[6796,6815],[6816,6913],[6914,7105]]);
 const v01Chapter06Audit=ledger.inspectChapter(v01Chapter06);
 assert.equal(v01Chapter06Audit.valid,true,v01Chapter06Audit.issues.join(", "));
 assert.equal(v01Chapter06Audit.segmentCount,7);
 assert.equal(v01Chapter06Audit.mappedSegments,7);
 assert.equal(v01Chapter06Audit.sourceReviewedSegments,7);
 assert.equal(v01Chapter06Audit.humanReviewedSegments,0);
 assert.equal(v01Chapter06Audit.sourceBackedFindings,27);
 assert.equal(v01Chapter06Audit.sourceReviewComplete,true);
 assert.equal(v01Chapter06Audit.narrativeReviewComplete,false);
 assert.equal(v01Chapter06Audit.pendingNarrativeFindings,27);
 assert.equal(v01Chapter06Audit.entityCandidates,27);
 assert.equal(v01Chapter06Audit.integratedAssertions,0);
 assert.equal(v01Chapter06Audit.integrationComplete,false);
 assert.equal(v01Chapter06.canonAssertions.length,0);
 assert.ok(v01Chapter06.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
 let v01Chapter06Cursor=5578;
 for(const segment of v01Chapter06.segments){
  assert.equal(segment.lineStart,v01Chapter06Cursor);
  assert.ok(segment.evidenceRefs.length>0);
  v01Chapter06Cursor=segment.lineEnd+1;
 }
 assert.equal(v01Chapter06Cursor,7106);
 for(const entity of v01Chapter06.entityCandidates){
  assert.equal(entity.sourceRef.volumeId,"v01");
  assert.equal(entity.sourceRef.expectedBlobSha,sourceV01.expectedBlobSha);
  assert.equal(entity.sourceRef.chapter,v01Chapter06.title);
  assert.ok(entity.sourceRef.lineStart>=5578&&entity.sourceRef.lineEnd<=7105);
 }
 for(const finding of v01Chapter06.narrativeFindings){
  assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
  assert.ok(finding.sourceRefs.length>0);
  for(const ref of finding.sourceRefs){
   assert.equal(ref.volumeId,"v01");
   assert.equal(ref.path,sourceV01.path);
   assert.equal(ref.expectedBlobSha,sourceV01.expectedBlobSha);
   assert.equal(ref.chapter,v01Chapter06.title);
   assert.ok(ref.lineStart>=5578&&ref.lineEnd<=7105);
  }
 }
 assert.match(v01Chapter06.narrativeFindings.find(f=>f.id==="v01-ch06-f01").statement,/nueve monstruos/);
 assert.match(v01Chapter06.narrativeFindings.find(f=>f.id==="v01-ch06-f10").statement,/E403/);
 assert.match(v01Chapter06.narrativeFindings.find(f=>f.id==="v01-ch06-f11").statement,/propio Estado/);
 assert.match(v01Chapter06.narrativeFindings.find(f=>f.id==="v01-ch06-f24").statement,/treinta horas/);
 assert.match(v01Chapter06.narrativeFindings.find(f=>f.id==="v01-ch06-f27").statement,/no constituye confirmación objetiva/);
 assert.equal(ledger.getChapterReviews("v01").length,8);
 console.log("PASS DMR-066 V01 Chapter 06: 7 contiguous source-reviewed segments, 27 source-backed findings, 27 provisional candidates and no canon integration.");


 // DMR-066 · Volume 01 Epilogue, final narrative unit.
 const v01Epilogue=ledger.getChapterReview("v01",7);
 assert.ok(v01Epilogue);
 assert.equal(v01Epilogue.unitType,"epilogue");
 assert.equal(v01Epilogue.title,"Epílogo – El Mito de la Familia");
 assert.equal(v01Epilogue.lineStart,7106);
 assert.equal(v01Epilogue.lineEnd,7234);
 assert.equal(v01Epilogue.segments.length,1);
 assert.deepEqual(v01Epilogue.segments.map(s=>[s.lineStart,s.lineEnd]),[[7106,7234]]);
 const v01EpilogueAudit=ledger.inspectChapter(v01Epilogue);
 assert.equal(v01EpilogueAudit.valid,true,v01EpilogueAudit.issues.join(", "));
 assert.equal(v01EpilogueAudit.segmentCount,1);
 assert.equal(v01EpilogueAudit.sourceReviewedSegments,1);
 assert.equal(v01EpilogueAudit.humanReviewedSegments,0);
 assert.equal(v01EpilogueAudit.sourceBackedFindings,10);
 assert.equal(v01EpilogueAudit.approvedNarrativeFindings,3);
 assert.equal(v01EpilogueAudit.pendingNarrativeFindings,7);
 assert.equal(v01EpilogueAudit.entityCandidates,7);
 assert.equal(v01EpilogueAudit.integratedAssertions,0);
 assert.equal(v01EpilogueAudit.narrativeReviewComplete,false);
 assert.equal(v01Epilogue.canonAssertions.length,0);
 assert.ok(v01Epilogue.segments.every(s=>s.humanReviewStatus==="PENDING_HUMAN_VALIDATION"));
 for(const entity of v01Epilogue.entityCandidates){
  assert.equal(entity.sourceRef.volumeId,"v01");
  assert.equal(entity.sourceRef.expectedBlobSha,sourceV01.expectedBlobSha);
  assert.equal(entity.sourceRef.chapter,v01Epilogue.title);
  assert.ok(entity.sourceRef.lineStart>=7106&&entity.sourceRef.lineEnd<=7234);
 }
 for(const finding of v01Epilogue.narrativeFindings){
  assert.equal(finding.status,"PENDING_HUMAN_VALIDATION");
  assert.equal(finding.sourceReviewStatus,"SOURCE_BACKED");
  if(["v01-epilogue-f01","v01-epilogue-f02","v01-epilogue-f03"].includes(finding.id)){
   assert.equal(finding.humanReviewStatus,"APPROVED");
   assert.equal(finding.humanReview.decision,"APPROVED");
   assert.equal(finding.humanReview.reviewer,"user");
  }else assert.equal(finding.humanReviewStatus,"PENDING_HUMAN_VALIDATION");
  assert.ok(finding.sourceRefs.length>0);
  for(const ref of finding.sourceRefs){
   assert.equal(ref.volumeId,"v01");
   assert.equal(ref.path,sourceV01.path);
   assert.equal(ref.expectedBlobSha,sourceV01.expectedBlobSha);
   assert.equal(ref.chapter,v01Epilogue.title);
   assert.ok(ref.lineStart>=7106&&ref.lineEnd<=7234);
  }
 }
 assert.equal(ledger.getChapterReviews("v01").length,8);
 console.log("PASS DMR-066 V01 Epilogue: 1 contiguous source-reviewed segment, 10 source-backed findings, 7 provisional candidates, 3 human approvals and no canon integration.");
