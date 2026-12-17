(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordWaifuContinuityGuard = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";
  const VALID_KINDS = new Set(["event-order", "knowledge", "presence", "relationship"]);
  const VALID_STATUSES = new Set(["confirmed", "hypothesis", "planned", "unknown"]);

  function inspect(project, assertions) {
    const sourceIndex = root.WordWaifuNarrativeIndex;
    const ledger = Array.isArray(assertions)
      ? assertions
      : Array.isArray(project && project.continuityAssertions) ? project.continuityAssertions : [];
    const characters = new Set((project && Array.isArray(project.characters) ? project.characters : [])
      .map((item) => item && item.id).filter(Boolean));
    const locations = new Set((project && Array.isArray(project.locations) ? project.locations : [])
      .map((item) => item && item.id).filter(Boolean));
    const events = new Set((project && Array.isArray(project.events) ? project.events : [])
      .map((item) => item && item.id).filter(Boolean));
    const issues = [];
    const orderGraph = new Map([...events].map((eventId) => [eventId, []]));
    const addIssue = (code, severity, assertionId, message) => {
      issues.push({ code, severity, assertionId: assertionId || null, message });
    };

    if (ledger.length === 0) {
      return {
        status: "NOT_READY", assertionCount: 0, checkedConfirmed: 0,
        issues: [{
          code: "NO_SOURCE_BACKED_ASSERTIONS", severity: "warning", assertionId: null,
          message: "Todavía no hay afirmaciones narrativas registradas para auditar. No se infiere canon desde una búsqueda literal."
        }]
      };
    }
    if (!sourceIndex || typeof sourceIndex.isValidLocator !== "function") {
      addIssue("SOURCE_INDEX_UNAVAILABLE", "error", null, "El índice documental no está disponible para validar los localizadores.");
    }

    const seenIds = new Set();
    let checkedConfirmed = 0;
    for (const assertion of ledger) {
      if (!assertion || typeof assertion !== "object") {
        addIssue("INVALID_ASSERTION", "error", null, "La afirmación debe ser un objeto.");
        continue;
      }
      const id = typeof assertion.id === "string" && assertion.id.trim() ? assertion.id : null;
      if (!id) addIssue("MISSING_ASSERTION_ID", "error", null, "Cada afirmación necesita un ID estable.");
      else if (seenIds.has(id)) addIssue("DUPLICATE_ASSERTION_ID", "error", id, "El ID de afirmación está duplicado.");
      else seenIds.add(id);
      if (!VALID_KINDS.has(assertion.kind)) addIssue("INVALID_ASSERTION_KIND", "error", id, "Tipo de afirmación desconocido.");
      if (!VALID_STATUSES.has(assertion.status)) addIssue("INVALID_ASSERTION_STATUS", "error", id, "Estado de canon desconocido.");
      if (assertion.status === "confirmed") checkedConfirmed += 1;
      else addIssue("NON_CANONICAL_ASSERTION", "warning", id,
        "Hipótesis, plan o dato desconocido: no participa en el dictamen de contradicciones confirmadas.");

      const sourceRefs = Array.isArray(assertion.sourceRefs) ? assertion.sourceRefs : [];
      if (assertion.status === "confirmed" && sourceRefs.length === 0) {
        addIssue("CONFIRMED_WITHOUT_SOURCE", "error", id, "Una afirmación confirmada necesita al menos un localizador Markdown.");
      }
      for (const sourceRef of sourceRefs) {
        if (!sourceIndex || !sourceIndex.isValidLocator(sourceRef)) {
          addIssue("INVALID_SOURCE_LOCATOR", "error", id, "El localizador no coincide con el manifiesto vigente de los cinco Markdown.");
        }
      }
      if (assertion.status !== "confirmed" || !VALID_KINDS.has(assertion.kind)) continue;

      if (assertion.kind === "event-order") {
        const before = assertion.beforeEventId;
        const after = assertion.afterEventId;
        if (!events.has(before) || !events.has(after) || before === after) {
          addIssue("INVALID_EVENT_ORDER_REFERENCE", "error", id,
            "El orden temporal necesita dos acontecimientos distintos que existan en el proyecto.");
        } else {
          orderGraph.get(before).push(after);
        }
      } else if (assertion.kind === "knowledge") {
        if (!characters.has(assertion.characterId) || typeof assertion.factId !== "string" ||
            !assertion.factId.trim() || !events.has(assertion.knownAtEventId) ||
            !events.has(assertion.requiredAtEventId)) {
          addIssue("INVALID_KNOWLEDGE_REFERENCE", "error", id,
            "La afirmación de conocimiento debe referir a personaje, hecho y dos acontecimientos existentes.");
        }
      } else if (assertion.kind === "presence") {
        if (!characters.has(assertion.characterId) || !events.has(assertion.eventId) ||
            !locations.has(assertion.locationId) || !assertion.momentId || !assertion.continuityScope) {
          addIssue("INVALID_PRESENCE_REFERENCE", "error", id,
            "La presencia necesita personaje, acontecimiento, lugar, momento y continuidad explícitos.");
        }
      } else if (assertion.kind === "relationship") {
        if (!characters.has(assertion.sourceCharacterId) || !characters.has(assertion.targetCharacterId) ||
            assertion.sourceCharacterId === assertion.targetCharacterId ||
            typeof assertion.predicate !== "string" || !assertion.predicate.trim() ||
            typeof assertion.value !== "string" || !assertion.value.trim() ||
            !assertion.momentId || !assertion.continuityScope) {
          addIssue("INVALID_RELATIONSHIP_REFERENCE", "error", id,
            "La relación necesita dos personajes, predicado, valor, momento y continuidad explícitos.");
        }
      }
    }

    const state = new Map();
    const stack = [];
    let cycleReported = false;
    function visit(eventId) {
      state.set(eventId, 1);
      stack.push(eventId);
      for (const next of orderGraph.get(eventId) || []) {
        if (state.get(next) === 1) {
          if (!cycleReported) {
            const start = stack.indexOf(next);
            addIssue("TEMPORAL_ORDER_CYCLE", "error", null,
              "El orden de acontecimientos forma un ciclo: " + stack.slice(start).concat(next).join(" → "));
            cycleReported = true;
          }
        } else if (!state.has(next)) visit(next);
      }
      stack.pop();
      state.set(eventId, 2);
    }
    for (const eventId of orderGraph.keys()) if (!state.has(eventId)) visit(eventId);

    function hasPath(from, to) {
      const queue = [from];
      const visited = new Set();
      while (queue.length) {
        const current = queue.shift();
        if (current === to) return true;
        if (visited.has(current)) continue;
        visited.add(current);
        for (const next of orderGraph.get(current) || []) queue.push(next);
      }
      return false;
    }

    const presenceByMoment = new Map();
    const relationshipsByMoment = new Map();
    for (const assertion of ledger) {
      if (!assertion || assertion.status !== "confirmed") continue;
      if (assertion.kind === "knowledge" &&
          events.has(assertion.requiredAtEventId) && events.has(assertion.knownAtEventId) &&
          hasPath(assertion.requiredAtEventId, assertion.knownAtEventId)) {
        addIssue("KNOWLEDGE_AFTER_USE", "error", assertion.id,
          "El conocimiento se adquiere después del acontecimiento en que se afirma que ya se utiliza.");
      }
      if (assertion.kind === "presence" && assertion.characterId && assertion.eventId && assertion.momentId) {
        const key = [assertion.characterId, assertion.eventId, assertion.momentId, assertion.continuityScope].join("|");
        const previous = presenceByMoment.get(key);
        if (previous && previous.locationId !== assertion.locationId) {
          addIssue("CONFLICTING_PRESENCE", "error", assertion.id,
            "El mismo personaje aparece en dos lugares distintos dentro del mismo momento y continuidad (" +
            previous.locationId + " / " + assertion.locationId + ").");
        } else {
          presenceByMoment.set(key, assertion);
        }
      }
      if (assertion.kind === "relationship" && assertion.sourceCharacterId && assertion.targetCharacterId) {
        const directedPair = assertion.sourceCharacterId + "→" + assertion.targetCharacterId;
        const key = [directedPair, assertion.predicate, assertion.momentId, assertion.continuityScope].join("|");
        const previous = relationshipsByMoment.get(key);
        if (previous && previous.value !== assertion.value) {
          addIssue("CONFLICTING_RELATIONSHIP", "error", assertion.id,
            "El mismo vínculo dirigido tiene valores incompatibles para el mismo momento y continuidad (" +
            previous.value + " / " + assertion.value + ").");
        } else {
          relationshipsByMoment.set(key, assertion);
        }
      }
    }

    const hasErrors = issues.some((issue) => issue.severity === "error");
    const hasWarnings = issues.some((issue) => issue.severity === "warning");
    return {
      status: hasErrors ? "FAIL" : hasWarnings ? "WARN" : "PASS",
      assertionCount: ledger.length, checkedConfirmed, issues
    };
  }
  return Object.freeze({ inspect });
});
