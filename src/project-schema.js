(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.WordWaifuProjectSchema = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;
  const hasStringArray = (item, key, path, errors, fallback = []) => {
    if (item[key] === undefined || item[key] === null) {
      item[key] = fallback.slice();
      return;
    }
    if (!Array.isArray(item[key]) || item[key].some((value) => typeof value !== "string")) {
      errors.push(path + "." + key + " debe ser una lista de textos.");
      item[key] = [];
    }
  };

  function validateAndNormalizeProject(input) {
    const errors = [];
    if (!isRecord(input)) {
      return { valid: false, errors: ["El archivo debe contener un objeto JSON."], project: null };
    }
    if (input.schemaVersion !== 1) errors.push("schemaVersion debe ser 1.");
    if (!isRecord(input.project)) errors.push("Falta el objeto project.");
    else {
      if (!isNonEmptyString(input.project.id)) errors.push("project.id debe ser un texto no vacío.");
      if (!isNonEmptyString(input.project.name)) errors.push("project.name debe ser un texto no vacío.");
    }
    for (const key of ["locations", "characters", "events"]) {
      if (!Array.isArray(input[key])) errors.push(key + " debe ser una lista.");
    }
    if (input.organizations !== undefined && !Array.isArray(input.organizations)) {
      errors.push("organizations debe ser una lista.");
    }
    if (input.relationships !== undefined && !Array.isArray(input.relationships)) {
      errors.push("relationships debe ser una lista.");
    }
    if (input.mythicProposals !== undefined && !Array.isArray(input.mythicProposals)) {
      errors.push("mythicProposals debe ser una lista.");
    }
    if (input.mythicRelations !== undefined && !Array.isArray(input.mythicRelations)) {
      errors.push("mythicRelations debe ser una lista.");
    }
    if (input.powers !== undefined && !Array.isArray(input.powers)) {
      errors.push("powers debe ser una lista.");
    }
    if (input.continuityAssertions !== undefined && !Array.isArray(input.continuityAssertions)) {
      errors.push("continuityAssertions debe ser una lista.");
    }
    if (errors.length) return { valid: false, errors, project: null };

    const hasExplicitRelationships = Array.isArray(input.relationships);
    const project = {
      ...input,
      project: { ...input.project },
      locations: input.locations.map((item) => isRecord(item) ? { ...item } : item),
      characters: input.characters.map((item) => isRecord(item) ? { ...item } : item),
      events: input.events.map((item) => isRecord(item) ? { ...item } : item),
      organizations: Array.isArray(input.organizations) ? input.organizations.map((item) => isRecord(item) ? { ...item } : item) : [],
      relationships: hasExplicitRelationships ? input.relationships.map((item) => isRecord(item) ? { ...item } : item) : [],
      stories: Array.isArray(input.stories) ? input.stories.map((item) => isRecord(item) ? { ...item } : item) : [],
      mythicProposals: Array.isArray(input.mythicProposals) ? input.mythicProposals.map((item) => isRecord(item) ? { ...item } : item) : [],
      mythicRelations: Array.isArray(input.mythicRelations) ? input.mythicRelations.map((item) => isRecord(item) ? { ...item } : item) : [],
      powers: Array.isArray(input.powers) ? input.powers.map((item) => isRecord(item) ? { ...item } : item) : [],
      continuityAssertions: Array.isArray(input.continuityAssertions) ? input.continuityAssertions.map((item) => isRecord(item) ? { ...item } : item) : [],
      settings: isRecord(input.settings) ? { ...input.settings } : { time: "now" }
    };

    // Migrate legacy per-character links additively, even if an older export already
    // contains relationships: []. Some intermediate exports wrote the new collection
    // without backfilling it, so an empty array is not proof that old links are obsolete.
    const knownCharacterIds = new Set(project.characters.filter(isRecord).map((character) => character.id).filter(isNonEmptyString));
    const relationshipPairKey = (left, right) => [left, right].sort().join("\u0000");
    const representedPairs = new Set();
    for (const relationship of project.relationships) {
      if (!isRecord(relationship)) continue;
      const sourceId = relationship.sourceCharacterId;
      const targetId = relationship.targetCharacterId;
      if (!isNonEmptyString(sourceId) || !isNonEmptyString(targetId) ||
          sourceId === targetId || !knownCharacterIds.has(sourceId) || !knownCharacterIds.has(targetId)) continue;
      representedPairs.add(relationshipPairKey(sourceId, targetId));
    }

    for (const character of project.characters) {
      if (!isRecord(character) || !isNonEmptyString(character.id) || !Array.isArray(character.relationships)) continue;
      for (const relatedId of character.relationships) {
        if (!isNonEmptyString(relatedId) || relatedId === character.id || !knownCharacterIds.has(relatedId)) continue;
        const [sourceCharacterId, targetCharacterId] = [character.id, relatedId].sort();
        const key = relationshipPairKey(sourceCharacterId, targetCharacterId);
        if (representedPairs.has(key)) continue;
        project.relationships.push({
          id: "rel-legacy-" + encodeURIComponent(sourceCharacterId) + "-" + encodeURIComponent(targetCharacterId),
          name: "Relación heredada", sourceCharacterId, targetCharacterId,
          relationshipType: "other",
          description: "Relación migrada desde la ficha del proyecto anterior.",
          status: "unknown"
        });
        representedPairs.add(key);
      }
    }

    const groups = [
      ["locations", project.locations],
      ["characters", project.characters],
      ["events", project.events],
      ["organizations", project.organizations],
      ["relationships", project.relationships],
      ["stories", project.stories],
      ["mythicProposals", project.mythicProposals],
      ["mythicRelations", project.mythicRelations],
      ["powers", project.powers],
      ["continuityAssertions", project.continuityAssertions]
    ];
    const ids = new Set();
    const byGroup = {};
    for (const [groupName, list] of groups) {
      byGroup[groupName] = new Set();
      list.forEach((item, index) => {
        const itemPath = groupName + "[" + index + "]";
        if (!isRecord(item)) {
          errors.push(itemPath + " debe ser un objeto.");
          return;
        }
        if (!isNonEmptyString(item.id)) {
          errors.push(itemPath + ".id debe ser un texto no vacío.");
        } else {
          if (ids.has(item.id)) errors.push("ID duplicado: " + item.id + ".");
          ids.add(item.id);
          byGroup[groupName].add(item.id);
        }
        if (!isNonEmptyString(item.name) && groupName !== "events" && groupName !== "mythicProposals" && groupName !== "mythicRelations" && groupName !== "continuityAssertions") {
          errors.push(itemPath + ".name debe ser un texto no vacío.");
        }
      });
    }
    project.mythicRelations.forEach((relation, index) => {
      const path = "mythicRelations[" + index + "]";
      for (const key of ["sourceId", "targetId", "type"]) {
        if (!isNonEmptyString(relation[key])) errors.push(path + "." + key + " debe ser un texto no vacío.");
      }
      if (relation.sourceId && relation.targetId && relation.sourceId === relation.targetId) {
        errors.push(path + " no puede relacionar una entidad consigo misma.");
      }
      if (relation.createdAt !== undefined && typeof relation.createdAt !== "string") errors.push(path + ".createdAt debe ser texto.");
    });

    project.mythicProposals.forEach((proposal, index) => {
      const path = "mythicProposals[" + index + "]";
      if (!isNonEmptyString(proposal.title)) errors.push(path + ".title debe ser un texto no vacío.");
      for (const key of ["concept", "ability", "activation", "cost", "risk", "progression", "weakness", "chapterReference"]) {
        if (proposal[key] === undefined || proposal[key] === null) proposal[key] = "";
        if (typeof proposal[key] !== "string") errors.push(path + "." + key + " debe ser texto.");
      }
      hasStringArray(proposal, "modes", path, errors);
      hasStringArray(proposal, "entityIds", path, errors);
      if (proposal.storyId !== undefined && proposal.storyId !== null &&
          (!isNonEmptyString(proposal.storyId) || !project.stories.some(story => isRecord(story) && story.id === proposal.storyId))) {
        errors.push(path + ".storyId apunta a una historia inexistente.");
      }
      if (proposal.updatedAt !== undefined && typeof proposal.updatedAt !== "string") errors.push(path + ".updatedAt debe ser texto.");
    });

    if (errors.length) return { valid: false, errors, project: null };

    const locationIds = byGroup.locations;
    const characterIds = byGroup.characters;
    const eventIds = byGroup.events;
    const organizationIds = byGroup.organizations;

    project.locations.forEach((location, index) => {
      const path = "locations[" + index + "]";
      if (location.parentId !== undefined && location.parentId !== null && !isNonEmptyString(location.parentId)) {
        errors.push(path + ".parentId debe ser un ID o null.");
      } else if (location.parentId && !locationIds.has(location.parentId)) {
        errors.push(path + ".parentId apunta a un lugar inexistente: " + location.parentId + ".");
      }
      if (location.parentId === location.id) errors.push(path + " no puede ser su propio lugar padre.");
      hasStringArray(location, "tags", path, errors);
      hasStringArray(location, "characters", path, errors);
      hasStringArray(location, "events", path, errors);
      if (location.marker === undefined || location.marker === null) location.marker = [450, 300];
      else if (!Array.isArray(location.marker) || location.marker.length !== 2 || !location.marker.every(Number.isFinite)) {
        errors.push(path + ".marker debe contener dos coordenadas numéricas.");
      }
      if (location.characters) for (const id of location.characters) if (!characterIds.has(id)) errors.push(path + ".characters referencia un personaje inexistente: " + id + ".");
      if (location.events) for (const id of location.events) if (!eventIds.has(id)) errors.push(path + ".events referencia un evento inexistente: " + id + ".");
      if (location.description === undefined || location.description === null) location.description = "";
      if (typeof location.description !== "string") errors.push(path + ".description debe ser texto.");
      if (location.type === undefined || !isNonEmptyString(location.type)) location.type = "Lugar sin clasificar";
    });

    // Detect cycles in the optional location hierarchy.
    const locationById = new Map(project.locations.map((location) => [location.id, location]));
    for (const location of project.locations) {
      const visited = new Set([location.id]);
      let parentId = location.parentId;
      while (parentId && locationById.has(parentId)) {
        if (visited.has(parentId)) {
          errors.push("La jerarquía de lugares contiene un ciclo desde " + location.id + ".");
          break;
        }
        visited.add(parentId);
        parentId = locationById.get(parentId).parentId;
      }
    }

    if (hasExplicitRelationships) {
      project.characters.forEach((character, index) => {
        if (!isRecord(character)) return;
        if (character.relationships !== undefined && character.relationships !== null &&
            (!Array.isArray(character.relationships) || character.relationships.some((id) => typeof id !== "string"))) {
          errors.push("characters[" + index + "].relationships debe ser una lista de textos.");
        }
        character.relationships = [];
      });
      const projectionCharacters = new Map(project.characters.filter(isRecord).map((character) => [character.id, character]));
      project.relationships.forEach((relationship) => {
        if (!isRecord(relationship)) return;
        const source = projectionCharacters.get(relationship.sourceCharacterId);
        const target = projectionCharacters.get(relationship.targetCharacterId);
        if (!source || !target || source.id === target.id) return;
        source.relationships.push(target.id);
        target.relationships.push(source.id);
      });
    }

    project.characters.forEach((character, index) => {
      const path = "characters[" + index + "]";
      hasStringArray(character, "personality", path, errors);
      hasStringArray(character, "relationships", path, errors);
      hasStringArray(character, "mythicEntityIds", path, errors);
      if (character.mythicProposalId !== undefined && character.mythicProposalId !== null && typeof character.mythicProposalId !== "string") errors.push(path + ".mythicProposalId debe ser texto o null.");
      if (character.chapterReference !== undefined && typeof character.chapterReference !== "string") errors.push(path + ".chapterReference debe ser texto.");
      if (!Array.isArray(character.locationHistory)) character.locationHistory = [];
      character.locationHistory.forEach((entry, entryIndex) => {
        const entryPath = path + ".locationHistory[" + entryIndex + "]";
        if (!isRecord(entry)) {
          errors.push(entryPath + " debe ser un objeto.");
          return;
        }
        if (!isNonEmptyString(entry.locationId) || !locationIds.has(entry.locationId)) {
          errors.push(entryPath + ".locationId apunta a un lugar inexistente.");
        }
        if (entry.from !== undefined && typeof entry.from !== "string") errors.push(entryPath + ".from debe ser texto.");
        if (entry.to !== undefined && typeof entry.to !== "string") errors.push(entryPath + ".to debe ser texto.");
      });
      for (const relationId of character.relationships) {
        if (!characterIds.has(relationId)) errors.push(path + ".relationships referencia un personaje inexistente: " + relationId + ".");
      }
      if (character.age !== undefined && character.age !== null && (typeof character.age !== "number" || !Number.isFinite(character.age) || character.age < 0)) {
        errors.push(path + ".age debe ser un número no negativo o null.");
      }
      if (character.age === undefined) character.age = null;
      for (const key of ["species", "role", "description", "motivation", "flaw", "status"]) {
        if (character[key] === undefined || character[key] === null) character[key] = "";
        if (typeof character[key] !== "string") errors.push(path + "." + key + " debe ser texto.");
      }
    });

    project.events.forEach((event, index) => {
      const path = "events[" + index + "]";
      if (!isNonEmptyString(event.title)) errors.push(path + ".title debe ser un texto no vacío.");
      hasStringArray(event, "locationIds", path, errors);
      hasStringArray(event, "characterIds", path, errors);
      for (const id of event.locationIds || []) if (!locationIds.has(id)) errors.push(path + ".locationIds referencia un lugar inexistente: " + id + ".");
      for (const id of event.characterIds || []) if (!characterIds.has(id)) errors.push(path + ".characterIds referencia un personaje inexistente: " + id + ".");
      if (event.description === undefined || event.description === null) event.description = "";
      if (typeof event.description !== "string") errors.push(path + ".description debe ser texto.");
      if (event.position === undefined || event.position === null) event.position = "unknown";
      if (typeof event.position !== "string") errors.push(path + ".position debe ser texto.");
    });

    project.organizations.forEach((organization, index) => {
      const path = "organizations[" + index + "]";
      hasStringArray(organization, "goals", path, errors);
      hasStringArray(organization, "leaderCharacterIds", path, errors);
      hasStringArray(organization, "memberCharacterIds", path, errors);
      for (const id of organization.leaderCharacterIds) {
        if (!characterIds.has(id)) errors.push(path + ".leaderCharacterIds referencia un personaje inexistente: " + id + ".");
      }
      for (const id of organization.memberCharacterIds) {
        if (!characterIds.has(id)) errors.push(path + ".memberCharacterIds referencia un personaje inexistente: " + id + ".");
      }
      if (organization.baseLocationId === undefined || organization.baseLocationId === null || organization.baseLocationId === "") {
        organization.baseLocationId = null;
      } else if (!isNonEmptyString(organization.baseLocationId)) {
        errors.push(path + ".baseLocationId debe ser un ID o null.");
      } else if (!locationIds.has(organization.baseLocationId)) {
        errors.push(path + ".baseLocationId referencia un lugar inexistente: " + organization.baseLocationId + ".");
      }
      for (const key of ["organizationType", "ideology", "description", "history", "status"]) {
        if (organization[key] === undefined || organization[key] === null) {
          organization[key] = key === "organizationType" ? "Organización sin clasificar" : "";
        }
        if (typeof organization[key] !== "string") errors.push(path + "." + key + " debe ser texto.");
      }
    });

    const relationCharacters = new Map(project.characters.filter(isRecord).map((character) => [character.id, character]));
    const seenRelationshipKeys = new Set();
    project.relationships.forEach((relationship, index) => {
      const path = "relationships[" + index + "]";
      if (!isRecord(relationship)) {
        errors.push(path + " debe ser un objeto.");
        return;
      }
      const sourceId = relationship.sourceCharacterId;
      const targetId = relationship.targetCharacterId;
      if (!isNonEmptyString(sourceId) || !characterIds.has(sourceId)) errors.push(path + ".sourceCharacterId referencia un personaje inexistente.");
      if (!isNonEmptyString(targetId) || !characterIds.has(targetId)) errors.push(path + ".targetCharacterId referencia un personaje inexistente.");
      if (isNonEmptyString(sourceId) && sourceId === targetId) errors.push(path + " no puede relacionar un personaje consigo mismo.");
      if (relationship.relationshipType === undefined || relationship.relationshipType === null || relationship.relationshipType === "") {
        relationship.relationshipType = "other";
      } else if (typeof relationship.relationshipType !== "string") {
        errors.push(path + ".relationshipType debe ser texto.");
      } else {
        relationship.relationshipType = relationship.relationshipType.trim() || "other";
      }
      if (relationship.description === undefined || relationship.description === null) relationship.description = "";
      if (typeof relationship.description !== "string") errors.push(path + ".description debe ser texto.");
      if (relationship.status === undefined || relationship.status === null) relationship.status = "proposal";
      if (typeof relationship.status !== "string") errors.push(path + ".status debe ser texto.");

      if (isNonEmptyString(sourceId) && isNonEmptyString(targetId) && sourceId !== targetId &&
          characterIds.has(sourceId) && characterIds.has(targetId) && typeof relationship.relationshipType === "string") {
        const [firstId, secondId] = [sourceId, targetId].sort();
        const key = firstId + "\\u0000" + secondId + "\\u0000" + relationship.relationshipType.toLowerCase();
        if (seenRelationshipKeys.has(key)) errors.push(path + " duplica una relación existente entre el mismo par y tipo.");
        else seenRelationshipKeys.add(key);
      }
    });

    project.characters.forEach((character) => { if (isRecord(character)) character.relationships = []; });
    project.relationships.forEach((relationship) => {
      if (!isRecord(relationship)) return;
      const source = relationCharacters.get(relationship.sourceCharacterId);
      const target = relationCharacters.get(relationship.targetCharacterId);
      if (!source || !target || source.id === target.id) return;
      if (!source.relationships.includes(target.id)) source.relationships.push(target.id);
      if (!target.relationships.includes(source.id)) target.relationships.push(source.id);
    });

    project.stories.forEach((story, index) => {
      if (!isRecord(story)) {
        errors.push("stories[" + index + "] debe ser un objeto.");
        return;
      }
      if (!isNonEmptyString(story.name)) errors.push("stories[" + index + "].name debe ser un texto no vacío.");
      if (story.description === undefined || story.description === null) story.description = "";
      if (typeof story.description !== "string") errors.push("stories[" + index + "].description debe ser texto.");
    });

    project.powers.forEach((power, index) => {
      const path = "powers[" + index + "]";
      if (!isRecord(power)) { errors.push(path + " debe ser un objeto."); return; }
      for (const key of ["family", "category", "profile", "description", "activation", "cost", "limits", "evolution", "consequences", "contract", "inspiration", "source", "status"]) {
        if (power[key] === undefined || power[key] === null) power[key] = key === "status" ? "proposal" : "";
        if (typeof power[key] !== "string") errors.push(path + "." + key + " debe ser texto.");
      }
      if (power.irreversible === undefined || power.irreversible === null) power.irreversible = false;
      if (typeof power.irreversible !== "boolean") errors.push(path + ".irreversible debe ser booleano.");
      if (power.ownerCharacterId === undefined || power.ownerCharacterId === null || power.ownerCharacterId === "") power.ownerCharacterId = null;
      else if (!isNonEmptyString(power.ownerCharacterId)) errors.push(path + ".ownerCharacterId debe ser un ID o null.");
      else if (!characterIds.has(power.ownerCharacterId)) errors.push(path + ".ownerCharacterId referencia un personaje inexistente: " + power.ownerCharacterId + ".");
      if (power.storyId === undefined || power.storyId === null || power.storyId === "") power.storyId = null;
      else if (!isNonEmptyString(power.storyId)) errors.push(path + ".storyId debe ser un ID o null.");
      else if (!byGroup.stories.has(power.storyId)) errors.push(path + ".storyId referencia una historia inexistente: " + power.storyId + ".");
    });
    const continuityKinds = new Set(["event-order", "knowledge", "presence", "relationship"]);
    const continuityStatuses = new Set(["confirmed", "hypothesis", "planned", "unknown"]);
    project.continuityAssertions.forEach((assertion, index) => {
      const path = "continuityAssertions[" + index + "]";
      if (!isRecord(assertion)) {
        errors.push(path + " debe ser un objeto.");
        return;
      }
      if (!isNonEmptyString(assertion.id)) errors.push(path + ".id debe ser un texto no vacío.");
      if (!continuityKinds.has(assertion.kind)) errors.push(path + ".kind no es un tipo de afirmación admitido.");
      if (!continuityStatuses.has(assertion.status)) errors.push(path + ".status no es un estado admitido.");
      if (assertion.sourceRefs === undefined || assertion.sourceRefs === null) assertion.sourceRefs = [];
      if (!Array.isArray(assertion.sourceRefs)) {
        errors.push(path + ".sourceRefs debe ser una lista.");
        assertion.sourceRefs = [];
      }
      assertion.sourceRefs.forEach((reference, refIndex) => {
        const refPath = path + ".sourceRefs[" + refIndex + "]";
        if (!isRecord(reference)) {
          errors.push(refPath + " debe ser un objeto.");
          return;
        }
        if (!isNonEmptyString(reference.volumeId) || !isNonEmptyString(reference.path)) {
          errors.push(refPath + " necesita volumeId y path.");
        }
        if (typeof reference.expectedBlobSha !== "string" || !/^[a-f0-9]{40}$/i.test(reference.expectedBlobSha)) {
          errors.push(refPath + ".expectedBlobSha debe ser un SHA Git de 40 caracteres.");
        }
        if (!Number.isInteger(reference.lineStart) || reference.lineStart < 1 ||
            !Number.isInteger(reference.lineEnd) || reference.lineEnd < reference.lineStart) {
          errors.push(refPath + " necesita un rango de líneas válido.");
        }
        if (reference.chapter !== null && typeof reference.chapter !== "string") {
          errors.push(refPath + ".chapter debe ser texto o null.");
        }
        if (!Array.isArray(reference.sectionPath) || reference.sectionPath.some((part) => typeof part !== "string")) {
          errors.push(refPath + ".sectionPath debe ser una lista de textos.");
        }
      });
      if (assertion.status === "confirmed" && assertion.sourceRefs.length === 0) {
        errors.push(path + " es confirmed y necesita al menos una referencia Markdown.");
      }
    });
    if (errors.length) return { valid: false, errors, project: null };
    return { valid: true, errors: [], project };
  }

  return { validateAndNormalizeProject };
});
