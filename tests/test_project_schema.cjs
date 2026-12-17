const assert = require("node:assert/strict");
const { validateAndNormalizeProject } = require("../src/project-schema.js");

function validProject() {
  return {
    schemaVersion: 1,
    project: { id: "project-demo", name: "Demo narrativo", description: "" },
    locations: [{
      id: "loc-a",
      name: "Ciudad A",
      type: "Ciudad",
      parentId: null,
      description: "Lugar de prueba.",
      tags: ["Capital"],
      characters: ["char-a"],
      events: ["event-a"],
      marker: [200, 150]
    }],
    characters: [{
      id: "char-a",
      name: "Mira",
      age: 24,
      species: "Humana",
      role: "Cartógrafa",
      personality: ["Curiosa"],
      description: "Personaje de prueba.",
      motivation: "Explorar.",
      flaw: "Impulsiva.",
      locationHistory: [{ locationId: "loc-a", from: "chapter1", to: "now" }],
      relationships: [],
      status: "canon"
    }],
    events: [{
      id: "event-a",
      title: "Llegada",
      position: "chapter1",
      description: "La protagonista llega.",
      locationIds: ["loc-a"],
      characterIds: ["char-a"]
    }]
  };
}

function testValidProjectNormalizesOptionalFields() {
  const result = validateAndNormalizeProject(validProject());
  assert.equal(result.valid, true, result.errors.join("\n"));
  assert.deepEqual(result.project.stories, []);
  assert.deepEqual(result.project.organizations, []);
  assert.deepEqual(result.project.relationships, []);
  assert.deepEqual(result.project.settings, { time: "now" });
  assert.deepEqual(result.project.continuityAssertions, []);
  assert.deepEqual(result.project.locations[0].marker, [200, 150]);
}

function testMissingOptionalFieldsReceiveSafeDefaults() {
  const input = validProject();
  delete input.locations[0].marker;
  delete input.locations[0].tags;
  delete input.characters[0].personality;
  delete input.characters[0].age;
  delete input.events[0].position;
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\n"));
  assert.deepEqual(result.project.locations[0].marker, [450, 300]);
  assert.deepEqual(result.project.locations[0].tags, []);
  assert.deepEqual(result.project.characters[0].personality, []);
  assert.equal(result.project.characters[0].age, null);
  assert.equal(result.project.events[0].position, "unknown");
}

function testRejectsDuplicateIdsAcrossEntityTypes() {
  const input = validProject();
  input.characters[0].id = input.locations[0].id;
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /ID duplicado/);
}

function testRejectsDanglingLocationHistory() {
  const input = validProject();
  input.characters[0].locationHistory[0].locationId = "loc-missing";
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /locationHistory.*lugar inexistente/);
}

function testRejectsDanglingRelationshipsAndEvents() {
  const brokenRelation = validProject();
  brokenRelation.characters[0].relationships = ["char-missing"];
  const relationResult = validateAndNormalizeProject(brokenRelation);
  assert.equal(relationResult.valid, false);
  assert.match(relationResult.errors.join("\n"), /relationships referencia un personaje inexistente/);

  const brokenEvent = validProject();
  brokenEvent.events[0].locationIds = ["loc-missing"];
  const eventResult = validateAndNormalizeProject(brokenEvent);
  assert.equal(eventResult.valid, false);
  assert.match(eventResult.errors.join("\n"), /locationIds referencia un lugar inexistente/);
}

function testRejectsLocationHierarchyCycles() {
  const input = validProject();
  input.locations.push({
    id: "loc-b", name: "Distrito B", type: "Distrito", parentId: "loc-a",
    tags: [], characters: [], events: [], marker: [300, 250]
  });
  input.locations[0].parentId = "loc-b";
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /jerarquía de lugares contiene un ciclo/);
}

function testMalformedArraysFailWithoutThrowing() {
  const input = validProject();
  input.locations[0].characters = { not: "a list" };
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /characters debe ser una lista de textos/);
}

function testRejectsUnsupportedSchemaAndInvalidMarkers() {
  const wrongVersion = validProject();
  wrongVersion.schemaVersion = 99;
  assert.equal(validateAndNormalizeProject(wrongVersion).valid, false);

  const wrongMarker = validProject();
  wrongMarker.locations[0].marker = ["left", 150];
  const markerResult = validateAndNormalizeProject(wrongMarker);
  assert.equal(markerResult.valid, false);
  assert.match(markerResult.errors.join("\n"), /marker debe contener dos coordenadas numéricas/);
}

function testRejectsDanglingLocationEventReferences() {
  const input = validProject();
  input.locations[0].events = ["event-missing"];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /locations\[0\]\.events referencia un evento inexistente/);
}

function testLegacyProjectDefaultsOrganizationsToEmpty() {
  const input = validProject();
  delete input.organizations;
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\\n"));
  assert.deepEqual(result.project.organizations, []);
}

function testOrganizationFieldsAndReferencesNormalize() {
  const input = validProject();
  input.organizations = [{
    id: "org-a", name: "Gremio A", organizationType: "Gremio",
    description: "Organización de prueba.", ideology: "Compartir conocimiento.",
    goals: ["Investigar"], leaderCharacterIds: ["char-a"], memberCharacterIds: ["char-a"],
    baseLocationId: "loc-a", history: "Fundado recientemente.", status: "canon"
  }];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\\n"));
  assert.equal(result.project.organizations[0].baseLocationId, "loc-a");
  assert.deepEqual(result.project.organizations[0].leaderCharacterIds, ["char-a"]);
  assert.deepEqual(result.project.organizations[0].goals, ["Investigar"]);
}

function testRejectsDanglingOrganizationReferences() {
  const badLeader = validProject();
  badLeader.organizations = [{ id: "org-a", name: "Gremio", leaderCharacterIds: ["char-missing"] }];
  const leaderResult = validateAndNormalizeProject(badLeader);
  assert.equal(leaderResult.valid, false);
  assert.match(leaderResult.errors.join("\\n"), /leaderCharacterIds referencia un personaje inexistente/);

  const badMember = validProject();
  badMember.organizations = [{ id: "org-a", name: "Gremio", memberCharacterIds: ["char-missing"] }];
  const memberResult = validateAndNormalizeProject(badMember);
  assert.equal(memberResult.valid, false);
  assert.match(memberResult.errors.join("\\n"), /memberCharacterIds referencia un personaje inexistente/);

  const badBase = validProject();
  badBase.organizations = [{ id: "org-a", name: "Gremio", baseLocationId: "loc-missing" }];
  const baseResult = validateAndNormalizeProject(badBase);
  assert.equal(baseResult.valid, false);
  assert.match(baseResult.errors.join("\\n"), /baseLocationId referencia un lugar inexistente/);
}

function testOrganizationIdsAreGloballyUnique() {
  const input = validProject();
  input.organizations = [{ id: "char-a", name: "Colisión de ID" }];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\\n"), /ID duplicado/);
}

function testMigratesLegacyCharacterRelationshipsToStableRecords() {
  const input = validProject();
  const second = structuredClone(input.characters[0]);
  second.id = "char-b";
  second.name = "Juno";
  second.relationships = ["char-a"];
  input.characters[0].relationships = ["char-b"];
  input.characters.push(second);
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\\n"));
  assert.equal(result.project.relationships.length, 1, "Reciprocal legacy links become one relationship.");
  const relationship = result.project.relationships[0];
  assert.ok(relationship.id.startsWith("rel-legacy-"));
  assert.deepEqual([relationship.sourceCharacterId, relationship.targetCharacterId].sort(), ["char-a", "char-b"]);
  assert.deepEqual(result.project.characters.find((character) => character.id === "char-a").relationships, ["char-b"]);
  assert.deepEqual(result.project.characters.find((character) => character.id === "char-b").relationships, ["char-a"]);
}

function testMigratesLegacyLinksWhenExplicitRelationshipStoreIsEmpty() {
  const input = validProject();
  const second = structuredClone(input.characters[0]);
  second.id = "char-b";
  second.name = "Juno";
  second.relationships = ["char-a"];
  input.characters[0].relationships = ["char-b"];
  input.characters.push(second);
  input.relationships = [];

  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\n"));
  assert.equal(result.project.relationships.length, 1,
    "An explicit but empty relationship collection must not discard legacy character links.");
  const relation = result.project.relationships[0];
  assert.ok(relation.id.startsWith("rel-legacy-"));
  assert.deepEqual([relation.sourceCharacterId, relation.targetCharacterId].sort(), ["char-a", "char-b"]);
  assert.deepEqual(result.project.characters.find((character) => character.id === "char-a").relationships, ["char-b"]);
  assert.deepEqual(result.project.characters.find((character) => character.id === "char-b").relationships, ["char-a"]);
}

function testMergesLegacyLinksIntoPartiallyMigratedRelationshipStore() {
  const input = validProject();
  const second = structuredClone(input.characters[0]);
  second.id = "char-b";
  second.name = "Juno";
  second.relationships = ["char-a"];
  const third = structuredClone(input.characters[0]);
  third.id = "char-c";
  third.name = "Ren";
  third.relationships = ["char-a"];
  input.characters[0].relationships = ["char-b", "char-c"];
  input.characters.push(second, third);
  input.relationships = [{
    id: "rel-existing", name: "Confianza explícita",
    sourceCharacterId: "char-a", targetCharacterId: "char-c",
    relationshipType: "friendship", description: "Registro ya normalizado.", status: "canon"
  }];

  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\n"));
  assert.equal(result.project.relationships.length, 2,
    "The missing legacy pair must be added without duplicating an already-normalized pair.");
  assert.ok(result.project.relationships.some((relation) => relation.id === "rel-existing"));
  assert.equal(result.project.relationships.filter((relation) =>
    [relation.sourceCharacterId, relation.targetCharacterId].sort().join("|") === "char-a|char-c").length, 1);
  assert.ok(result.project.relationships.some((relation) =>
    relation.id.startsWith("rel-legacy-") &&
    [relation.sourceCharacterId, relation.targetCharacterId].sort().join("|") === "char-a|char-b"));
  for (const [characterId, expectedRelatedId] of [["char-a", "char-b"], ["char-a", "char-c"], ["char-b", "char-a"], ["char-c", "char-a"]]) {
    assert.ok(result.project.characters.find((character) => character.id === characterId).relationships.includes(expectedRelatedId),
      characterId + " must retain the compatibility projection to " + expectedRelatedId + ".");
  }
}

function testValidatesExplicitRelationshipsAndBuildsCompatibilityProjection() {
  const input = validProject();
  const second = structuredClone(input.characters[0]);
  second.id = "char-b";
  second.name = "Juno";
  second.relationships = ["char-missing"];
  input.characters.push(second);
  input.relationships = [{
    id: "rel-a", name: "Confianza recuperada", sourceCharacterId: "char-a",
    targetCharacterId: "char-b", relationshipType: "friendship",
    description: "Aprenden a confiar.", status: "canon"
  }];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\\n"));
  assert.deepEqual(result.project.characters.find((character) => character.id === "char-a").relationships, ["char-b"]);
  assert.deepEqual(result.project.characters.find((character) => character.id === "char-b").relationships, ["char-a"]);
}

function testRejectsInvalidRelationshipEndpointsAndSelfLinks() {
  const missing = validProject();
  missing.relationships = [{ id: "rel-a", name: "Rota", sourceCharacterId: "char-a", targetCharacterId: "missing", relationshipType: "other" }];
  const missingResult = validateAndNormalizeProject(missing);
  assert.equal(missingResult.valid, false);
  assert.match(missingResult.errors.join("\\n"), /targetCharacterId referencia un personaje inexistente/);

  const self = validProject();
  self.relationships = [{ id: "rel-a", name: "Auto", sourceCharacterId: "char-a", targetCharacterId: "char-a", relationshipType: "other" }];
  const selfResult = validateAndNormalizeProject(self);
  assert.equal(selfResult.valid, false);
  assert.match(selfResult.errors.join("\\n"), /no puede relacionar un personaje consigo mismo/);
}

function testRejectsDuplicateRelationshipPairsAndTypes() {
  const input = validProject();
  const second = structuredClone(input.characters[0]);
  second.id = "char-b";
  second.name = "Juno";
  second.relationships = [];
  input.characters.push(second);
  input.relationships = [
    { id: "rel-a", name: "Amistad", sourceCharacterId: "char-a", targetCharacterId: "char-b", relationshipType: "friendship" },
    { id: "rel-b", name: "Amigos", sourceCharacterId: "char-b", targetCharacterId: "char-a", relationshipType: "friendship" }
  ];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\\n"), /duplica una relación existente/);
}

function testRelationshipIDsAreGloballyUnique() {
  const input = validProject();
  input.relationships = [{
    id: "char-a", name: "Colisión", sourceCharacterId: "char-a",
    targetCharacterId: "char-a", relationshipType: "other"
  }];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\\n"), /ID duplicado/);
}

function testMythicProposalsPersistAndValidateReferences() {
  const input = validProject();
  input.stories = [{ id: "story-a", title: "La primera invocación", name: "La primera invocación" }];
  input.mythicRelations = [{ id: "mythic-rel-a", sourceId: "LAT-MEX-QUETZALCOATL", targetId: "WEAPON-MACUAHUITL", type: "inspiration", createdAt: "2026-10-13T12:00:00.000Z" }];
  input.mythicProposals = [{
    id: "mythic-proposal-a", title: "Eco de Quetzalcóatl", modes: ["weapon", "cards"],
    concept: "Personaje original inspirado en una fuente documentada.",
    ability: "Mecánica ficticia declarada como adaptación.", activation: "Nombrar el pacto.",
    cost: "Fatiga temporal.", risk: "El vínculo puede negarse.", progression: "Desbloqueo tras una promesa.",
    weakness: "El poder no resuelve conflictos personales.", chapterReference: "Capítulo 4 · pacto en el santuario", entityIds: ["LAT-MEX-QUETZALCOATL"],
    storyId: "story-a", status: "draft", updatedAt: "2026-10-13T12:00:00.000Z"
  }];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\\n"));
  assert.deepEqual(result.project.mythicProposals, input.mythicProposals);
  assert.deepEqual(result.project.mythicRelations, input.mythicRelations);
  const exported = JSON.stringify(result.project);
  const imported = validateAndNormalizeProject(JSON.parse(exported));
  assert.equal(imported.valid, true, imported.errors.join("\\n"));
  assert.deepEqual(imported.project.mythicProposals, input.mythicProposals);
  assert.deepEqual(imported.project.mythicRelations, input.mythicRelations);

  const broken = structuredClone(input);
  broken.mythicProposals[0].storyId = "story-missing";
  const brokenResult = validateAndNormalizeProject(broken);
  assert.equal(brokenResult.valid, false);
  assert.match(brokenResult.errors.join("\\n"), /storyId apunta a una historia inexistente/);
  const selfRelation = structuredClone(input);
  selfRelation.mythicRelations[0].targetId = selfRelation.mythicRelations[0].sourceId;
  const selfResult = validateAndNormalizeProject(selfRelation);
  assert.equal(selfResult.valid, false);
  assert.match(selfResult.errors.join("\\n"), /no puede relacionar una entidad consigo misma/);
}

function testPowersNormalizePersistAndValidateReferences() {
  const input = validProject();
  input.stories = [{ id: "story-a", name: "Historia A", description: "" }];
  input.powers = [{ id: "power-a", name: "Eco de la guardiana", family: "mental", category: "Percepción", profile: "Defensa", description: "Detecta intenciones hostiles.", activation: "Observar al objetivo.", cost: "Agotamiento leve.", limits: "No revela pensamientos.", evolution: "Mayor alcance con práctica.", consequences: "Puede generar falsos positivos.", contract: "Ninguno.", inspiration: "Original.", source: "Propuesta propia.", status: "proposal", irreversible: false, ownerCharacterId: "char-a", storyId: "story-a" }];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\\n"));
  assert.equal(result.project.powers.length, 1);
  assert.equal(result.project.powers[0].ownerCharacterId, "char-a");
  assert.equal(result.project.powers[0].storyId, "story-a");
  const roundTrip = validateAndNormalizeProject(JSON.parse(JSON.stringify(result.project)));
  assert.equal(roundTrip.valid, true, roundTrip.errors.join("\\n"));
  assert.deepEqual(roundTrip.project.powers, result.project.powers);
  const missingOwner = structuredClone(input); missingOwner.powers[0].ownerCharacterId = "char-missing";
  assert.match(validateAndNormalizeProject(missingOwner).errors.join("\\n"), /ownerCharacterId referencia un personaje inexistente/);
  const missingStory = structuredClone(input); missingStory.powers[0].storyId = "story-missing";
  assert.match(validateAndNormalizeProject(missingStory).errors.join("\\n"), /storyId referencia una historia inexistente/);
  const badFlag = structuredClone(input); badFlag.powers[0].irreversible = "yes";
  assert.match(validateAndNormalizeProject(badFlag).errors.join("\\n"), /irreversible debe ser booleano/);
}

const tests = [
  testValidProjectNormalizesOptionalFields,
  testMissingOptionalFieldsReceiveSafeDefaults,
  testRejectsDuplicateIdsAcrossEntityTypes,
  testRejectsDanglingLocationHistory,
  testRejectsDanglingRelationshipsAndEvents,
  testRejectsLocationHierarchyCycles,
  testMalformedArraysFailWithoutThrowing,
  testRejectsUnsupportedSchemaAndInvalidMarkers,
  testRejectsDanglingLocationEventReferences,
  testLegacyProjectDefaultsOrganizationsToEmpty,
  testOrganizationFieldsAndReferencesNormalize,
  testRejectsDanglingOrganizationReferences,
  testOrganizationIdsAreGloballyUnique,
  testMigratesLegacyCharacterRelationshipsToStableRecords,
  testMigratesLegacyLinksWhenExplicitRelationshipStoreIsEmpty,
  testMergesLegacyLinksIntoPartiallyMigratedRelationshipStore,
  testValidatesExplicitRelationshipsAndBuildsCompatibilityProjection,
  testRejectsInvalidRelationshipEndpointsAndSelfLinks,
  testRejectsDuplicateRelationshipPairsAndTypes,
  testRelationshipIDsAreGloballyUnique,
  testMythicProposalsPersistAndValidateReferences,
  testPowersNormalizePersistAndValidateReferences
];

for (const test of tests) {
  test();
  process.stdout.write("PASS " + test.name + "\n");
}
process.stdout.write("PASS_STATIC: " + tests.length + " project-schema tests passed.\n");

function testSourceBackedContinuityAssertionsRoundTrip() {
  const input = validProject();
  input.continuityAssertions = [{
    id: "assertion-arrival-order",
    kind: "event-order",
    status: "confirmed",
    beforeEventId: "event-a",
    afterEventId: "event-b",
    sourceRefs: [{
      volumeId: "v01",
      path: "lore/danmachi/volumes/main/Volumen [01] • DanMachi.md",
      expectedBlobSha: "d2b3306b1661584d9a42d651f57dca8a6814b20b",
      lineStart: 20,
      lineEnd: 22,
      chapter: "Capítulo 1",
      sectionPath: ["Capítulo 1", "Inicio"]
    }]
  }];
  input.events.push({
    id: "event-b", title: "Segundo acontecimiento", position: "chapter5",
    description: "", locationIds: [], characterIds: []
  });
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, true, result.errors.join("\\n"));
  assert.equal(result.project.continuityAssertions.length, 1);
  assert.equal(result.project.continuityAssertions[0].sourceRefs[0].lineStart, 20);
  assert.notEqual(result.project.continuityAssertions, input.continuityAssertions);
}

function testRejectsMalformedContinuitySourcesAndConfirmedWithoutEvidence() {
  const malformed = validProject();
  malformed.continuityAssertions = [{
    id: "assertion-invalid",
    kind: "presence",
    status: "confirmed",
    sourceRefs: [{ volumeId: "v01", path: "source.md", expectedBlobSha: "bad", lineStart: 0, lineEnd: 1, sectionPath: "not-an-array" }]
  }];
  const result = validateAndNormalizeProject(malformed);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\\n"), /expectedBlobSha debe ser un SHA Git/);
  assert.match(result.errors.join("\\n"), /rango de líneas válido/);
  assert.match(result.errors.join("\\n"), /sectionPath debe ser una lista/);

  const missing = validProject();
  missing.continuityAssertions = [{
    id: "assertion-no-source",
    kind: "event-order",
    status: "confirmed",
    beforeEventId: "event-a",
    afterEventId: "event-b",
    sourceRefs: []
  }];
  const missingResult = validateAndNormalizeProject(missing);
  assert.equal(missingResult.valid, false);
  assert.match(missingResult.errors.join("\\n"), /confirmed y necesita al menos una referencia Markdown/);
}

function testContinuityAssertionIdsAreGloballyUnique() {
  const input = validProject();
  input.continuityAssertions = [{
    id: "char-a", kind: "event-order", status: "hypothesis",
    beforeEventId: "event-a", afterEventId: "event-a", sourceRefs: []
  }];
  const result = validateAndNormalizeProject(input);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\\n"), /ID duplicado/);
}

testSourceBackedContinuityAssertionsRoundTrip();
testRejectsMalformedContinuitySourcesAndConfirmedWithoutEvidence();
testContinuityAssertionIdsAreGloballyUnique();
console.log("PASS project schema: source-backed continuity assertion persistence and validation.");
