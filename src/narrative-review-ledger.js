(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordWaifuNarrativeReviewLedger = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SOURCE = Object.freeze({
    volumeId: "v03",
    path: "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
    expectedBlobSha: "574be0e9d7009a5ec4af26ce55dc31d071f3a620"
  });
  const CHAPTER_TITLE = "Capítulo 01 – Los Golpes de la Princesa de la Espada";

  function sourceRef(lineStart, lineEnd, section) {
    return {
      volumeId: SOURCE.volumeId,
      path: SOURCE.path,
      expectedBlobSha: SOURCE.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: CHAPTER_TITLE,
      sectionPath: [CHAPTER_TITLE, section]
    };
  }

  const CHAPTER = Object.freeze({
    id: "dmr-065-v03-ch01",
    volumeId: "v03",
    chapterNumber: 1,
    title: CHAPTER_TITLE,
    lineStart: 237,
    lineEnd: 1114,
    status: "PRELIMINARY_RECONSTRUCTION",
    sourceRef: sourceRef(237, 1114, "Capítulo completo"),
    summary: "Bell intenta reparar su vínculo con Lili después de la traición y la crisis con la Familia Soma. Hestia la confronta y finalmente le permite seguir cerca de Bell, aunque marca límites. Lili rechaza incorporarse a la Familia Hestia porque todavía pertenece a Soma y no quiere trasladarles más problemas. Después, Aiz devuelve a Bell un objeto perdido en el Calabozo, se disculpa por el incidente del Minotauro y le ofrece entrenamiento. La perspectiva final de Aiz explica su curiosidad por el crecimiento de Bell.",
    segments: [
      {
        id: "dmr-065-v03-ch01-s01",
        label: "Bell, Lili y la evaluación de Hestia",
        lineStart: 237,
        lineEnd: 618,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "PRELIMINARY_SUMMARY",
        summary: "En el día posterior a la reconciliación del equipo, Lili explica que la Familia Soma ya la trata como desaparecida o muerta y utiliza una transformación que impide relacionar su apariencia actual con Liliruca Arde. Bell no acepta que se considere muerta ni reduce el vínculo a sus engaños pasados. Hestia la interroga, expresa desconfianza y celos, le exige que no vuelva a poner a Bell en peligro y finalmente le pide que cuide de él.",
        evidenceRefs: [
          sourceRef(247, 281, "Bloque 1 · situación e identidad de Lili"),
          sourceRef(291, 339, "Bloque 1 · culpa de Lili y respuesta de Bell"),
          sourceRef(407, 459, "Bloque 1 · evaluación y promesa ante Hestia"),
          sourceRef(477, 559, "Bloque 1 · límites y aceptación condicional"),
          sourceRef(575, 597, "Bloque 1 · cierre del encuentro")
        ]
      },
      {
        id: "dmr-065-v03-ch01-s02",
        label: "La propuesta de la Familia Hestia",
        lineStart: 619,
        lineEnd: 770,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "PRELIMINARY_SUMMARY",
        summary: "Bell propone que Lili se incorpore a la Familia Hestia y viva en su sede. Lili lo rechaza: todavía pertenece a la Familia Soma y considera que su salida podría causar problemas a ambas familias; también explica que no quiere seguir aprovechándose de la generosidad de Bell y Hestia. Decide alojarse temporalmente en la tienda de un gnomo y trabajar.",
        evidenceRefs: [
          sourceRef(635, 665, "Bloque 2 · oferta y negativa"),
          sourceRef(669, 701, "Bloque 2 · restricciones de salida de una Familia"),
          sourceRef(735, 739, "Bloque 2 · plan de Lili")
        ]
      },
      {
        id: "dmr-065-v03-ch01-s03",
        label: "El encuentro con Aiz en el Gremio",
        lineStart: 771,
        lineEnd: 1056,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "PRELIMINARY_SUMMARY",
        summary: "Bell se dirige al Gremio para informar a Eina y encuentra allí a Aiz Wallenstein. Aiz había recuperado en el Calabozo un objeto que Bell perdió y se lo devuelve personalmente. También se disculpa por el incidente del Minotauro. Bell queda abrumado por el encuentro y por la admiración que siente; Aiz le propone enseñarle.",
        evidenceRefs: [
          sourceRef(777, 819, "Bloque 3 · llegada al Gremio y aparición de Aiz"),
          sourceRef(897, 925, "Bloque 3 · devolución del objeto"),
          sourceRef(937, 973, "Bloque 3 · disculpa de Aiz"),
          sourceRef(1013, 1055, "Bloque 3 · propuesta y reacción de Bell")
        ]
      },
      {
        id: "dmr-065-v03-ch01-s04",
        label: "La motivación de Aiz",
        lineStart: 1057,
        lineEnd: 1114,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "PRELIMINARY_SUMMARY",
        summary: "La perspectiva cambia a Aiz. Ella recuerda el crecimiento de Bell desde el encuentro con el Silverback y el Minotauro, considera que su progreso no corresponde al corto tiempo transcurrido y quiere conocer la causa. El ofrecimiento de entrenamiento nace de esa curiosidad y de cierta resonancia con las palabras de Bell.",
        evidenceRefs: [
          sourceRef(1061, 1077, "Bloque 4 · observación del crecimiento de Bell"),
          sourceRef(1083, 1109, "Bloque 4 · decisión de Aiz")
        ]
      }
    ],
    entityCandidates: [
      { id: "v03-ch01-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: sourceRef(245, 263, "Bloque 1 · Bell y Lili") },
      { id: "v03-ch01-entity-lili", name: "Lili / Liliruca Arde", category: "character-candidate", sourceRef: sourceRef(255, 281, "Bloque 1 · identidad de Lili") },
      { id: "v03-ch01-entity-hestia", name: "Hestia", category: "character-candidate", sourceRef: sourceRef(341, 359, "Bloque 1 · llegada de Hestia") },
      { id: "v03-ch01-entity-aiz", name: "Aiz Wallenstein", category: "character-candidate", sourceRef: sourceRef(813, 819, "Bloque 3 · identificación de Aiz") },
      { id: "v03-ch01-entity-eina", name: "Eina-san", category: "character-candidate-name-incomplete", sourceRef: sourceRef(777, 805, "Bloque 3 · puesto del Gremio") },
      { id: "v03-ch01-entity-soma", name: "Familia Soma", category: "organization-candidate", sourceRef: sourceRef(247, 255, "Bloque 1 · pertenencia de Lili") },
      { id: "v03-ch01-entity-hestia-family", name: "Familia Hestia", category: "organization-candidate", sourceRef: sourceRef(635, 665, "Bloque 2 · propuesta de incorporación") },
      { id: "v03-ch01-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: sourceRef(777, 797, "Bloque 3 · visita de Bell") },
      { id: "v03-ch01-entity-minotaur", name: "Minotauro", category: "creature-candidate", sourceRef: sourceRef(897, 941, "Bloque 3 · disculpa de Aiz") },
      { id: "v03-ch01-entity-silverback", name: "Silverback", category: "creature-candidate", sourceRef: sourceRef(1067, 1073, "Bloque 4 · recuerdo de Aiz") }
    ],
    narrativeFindings: [
      {
        id: "v03-ch01-f01", category: "identity-and-protection",
        statement: "Lili utiliza una transformación para que su apariencia no permita relacionarla con Liliruca Arde.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceRefs: [sourceRef(275, 281, "Bloque 1 · transformación de Lili")]
      },
      {
        id: "v03-ch01-f02", category: "relationship-and-reconciliation",
        statement: "Bell decide no tratar a Lili como alguien que dejó de existir y procura que pueda empezar de nuevo pese a sus engaños anteriores.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceRefs: [sourceRef(255, 267, "Bloque 1 · respuesta de Bell"), sourceRef(315, 339, "Bloque 1 · culpa de Lili")]
      },
      {
        id: "v03-ch01-f03", category: "family-boundary",
        statement: "Hestia permite que Lili permanezca cerca de Bell, pero deja explícitos sus límites y la responsabilidad de no volver a ponerlo en peligro.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceRefs: [sourceRef(433, 459, "Bloque 1 · advertencia"), sourceRef(477, 543, "Bloque 1 · condiciones"), sourceRef(549, 559, "Bloque 1 · oportunidad")]
      },
      {
        id: "v03-ch01-f04", category: "organization-membership",
        statement: "Lili rechaza la propuesta de Bell de incorporarse a la Familia Hestia porque todavía pertenece a la Familia Soma y considera que su salida trasladaría problemas a otros.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceRefs: [sourceRef(635, 665, "Bloque 2 · propuesta y negativa"), sourceRef(669, 701, "Bloque 2 · consecuencias de abandonar una Familia")]
      },
      {
        id: "v03-ch01-f05", category: "character-plan",
        statement: "Lili planea alojarse temporalmente en la tienda de un gnomo y trabajar.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceRefs: [sourceRef(735, 739, "Bloque 2 · plan de Lili")]
      },
      {
        id: "v03-ch01-f06", category: "item-and-event",
        statement: "Aiz devuelve a Bell un objeto que había recuperado en el Calabozo y se disculpa por el incidente relacionado con el Minotauro.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceRefs: [sourceRef(897, 905, "Bloque 3 · devolución"), sourceRef(937, 943, "Bloque 3 · disculpa")]
      },
      {
        id: "v03-ch01-f07", category: "training-and-motivation",
        statement: "Aiz ofrece enseñar a Bell; su perspectiva posterior vincula su interés con el crecimiento inusual que observó después de los encuentros con el Silverback y el Minotauro.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceRefs: [sourceRef(1013, 1025, "Bloque 3 · ofrecimiento"), sourceRef(1063, 1077, "Bloque 4 · motivo de Aiz")]
      },
      {
        id: "v03-ch01-f08", category: "character-decision",
        statement: "Bell acepta la posibilidad de recibir entrenamiento de Aiz.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceRefs: [sourceRef(1083, 1109, "Bloque 4 · respuesta")]
      }
    ],
    openQuestions: [
      "Completar la lectura y verificación integral de los cuatro segmentos, no solo de sus hitos.",
      "Verificar si la identidad completa de Eina aparece en otra unidad del mismo volumen antes de normalizar su ficha.",
      "Identificar con evidencia independiente el objeto que Aiz devuelve, sin inferir su nombre a partir de resúmenes externos.",
      "Distinguir la admiración interna de Bell de cualquier afirmación de relación romántica; este capítulo no basta para establecerla.",
      "No trasladar todavía los hallazgos a Atlas, cronología ni Continuity Guard."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function getChapterReview(volumeId, chapterNumber) {
    if (volumeId !== CHAPTER.volumeId || chapterNumber !== CHAPTER.chapterNumber) return null;
    return clone(CHAPTER);
  }

  function inspectChapter(chapter) {
    const issues = [];
    if (!chapter || typeof chapter !== "object") {
      return { valid: false, issues: ["CHAPTER_RECORD_MISSING"] };
    }
    if (chapter.volumeId !== SOURCE.volumeId || chapter.sourceRef?.path !== SOURCE.path ||
        chapter.sourceRef?.expectedBlobSha !== SOURCE.expectedBlobSha) {
      issues.push("SOURCE_IDENTITY_MISMATCH");
    }
    if (!Number.isInteger(chapter.lineStart) || !Number.isInteger(chapter.lineEnd) ||
        chapter.lineStart !== 237 || chapter.lineEnd !== 1114) {
      issues.push("CHAPTER_RANGE_MISMATCH");
    }
    const segments = Array.isArray(chapter.segments) ? [...chapter.segments].sort((a, b) => a.lineStart - b.lineStart) : [];
    if (!segments.length || segments[0].lineStart !== chapter.lineStart ||
        segments[segments.length - 1].lineEnd !== chapter.lineEnd) {
      issues.push("SEGMENT_COVERAGE_INCOMPLETE");
    }
    let cursor = chapter.lineStart;
    for (const segment of segments) {
      if (!Number.isInteger(segment.lineStart) || !Number.isInteger(segment.lineEnd) ||
          segment.lineStart !== cursor || segment.lineEnd < segment.lineStart) {
        issues.push("SEGMENT_GAP_OR_OVERLAP");
        break;
      }
      cursor = segment.lineEnd + 1;
    }
    if (cursor !== chapter.lineEnd + 1) issues.push("SEGMENT_END_MISMATCH");

    const refs = [];
    segments.forEach((segment) => {
      if (!Array.isArray(segment.evidenceRefs) || !segment.evidenceRefs.length) issues.push("SEGMENT_WITHOUT_EVIDENCE");
      refs.push(...(segment.evidenceRefs || []));
    });
    (chapter.entityCandidates || []).forEach((entity) => refs.push(entity.sourceRef));
    (chapter.narrativeFindings || []).forEach((finding) => {
      if (finding.status === "CONFIRMED") issues.push("UNREVIEWED_FINDING_MARKED_CONFIRMED");
      if (!Array.isArray(finding.sourceRefs) || !finding.sourceRefs.length) issues.push("FINDING_WITHOUT_EVIDENCE");
      refs.push(...(finding.sourceRefs || []));
    });
    for (const ref of refs) {
      if (!ref || ref.volumeId !== SOURCE.volumeId || ref.path !== SOURCE.path ||
          ref.expectedBlobSha !== SOURCE.expectedBlobSha ||
          !Number.isInteger(ref.lineStart) || !Number.isInteger(ref.lineEnd) ||
          ref.lineStart < chapter.lineStart || ref.lineEnd > chapter.lineEnd || ref.lineEnd < ref.lineStart) {
        issues.push("INVALID_EVIDENCE_REFERENCE");
        break;
      }
    }
    if ((chapter.canonAssertions || []).length !== 0) issues.push("PREMATURE_CANON_INTEGRATION");
    return {
      valid: issues.length === 0,
      issues,
      volumeId: chapter.volumeId,
      chapterNumber: chapter.chapterNumber,
      segmentCount: segments.length,
      mappedSegments: segments.filter((segment) => segment.mappingStatus === "VERIFIED_MARKDOWN_SEPARATOR").length,
      fullyReviewedSegments: segments.filter((segment) => segment.reviewStatus === "FULL_SCENE_REVIEW_COMPLETE").length,
      pendingNarrativeFindings: (chapter.narrativeFindings || []).filter((finding) => finding.status !== "CONFIRMED").length,
      entityCandidates: (chapter.entityCandidates || []).length,
      integratedAssertions: (chapter.canonAssertions || []).length,
      narrativeReviewComplete: segments.length > 0 && segments.every((segment) => segment.reviewStatus === "FULL_SCENE_REVIEW_COMPLETE"),
      integrationComplete: (chapter.canonAssertions || []).length > 0 && issues.length === 0,
      state: issues.length ? "INVALID" : "SCENE_MAP_VERIFIED_REVIEW_PENDING"
    };
  }

  function inspectLedger() {
    return inspectChapter(getChapterReview("v03", 1));
  }

  return Object.freeze({
    getSource: () => clone(SOURCE),
    getChapterReview,
    inspectChapter,
    inspectLedger
  });
});
