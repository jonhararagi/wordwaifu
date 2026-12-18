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
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: sourceRef(237, 1114, "Capítulo completo"),
    summary: "El capítulo reconstruye el acercamiento entre Bell y Lili después de la crisis con la Familia Soma, sin borrar la culpa que Lili conserva por sus engaños y el dinero que ocultó. Lili sigue perteneciendo a Soma aunque cree que allí la tratarán como muerta; Cinder Ella cambia su apariencia para que no la relacionen con Liliruca Arde. Hestia le marca límites, le pide que proteja a Bell y le permite seguir en el equipo, pero esto no equivale a ingresar en la Familia Hestia. Lili rechaza esa incorporación por su pertenencia vigente a Soma, planea hablar con Soma cuando sea posible y, mientras tanto, alojarse con un gnomo y trabajar sin usar su transformación. Después, Aiz devuelve a Bell un brazal de color jade, se disculpa por el incidente del Minotauro y le ofrece enseñarle métodos de lucha. Su propia perspectiva revela que también quiere investigar el crecimiento inusual de Bell y que siente culpa porque él interpreta la oferta como pura buena voluntad. Bell acepta el entrenamiento.",
    segments: [
      {
        id: "dmr-065-v03-ch01-s01",
        label: "Bell, Lili y la evaluación de Hestia",
        lineStart: 237,
        lineEnd: 618,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Al día siguiente de recomponer el equipo, Lili explica que probablemente la Familia Soma la considera muerta y que Cinder Ella la hace parecer una chica Beastman, con orejas de gato y ojos dorados, para que no la relacionen con Liliruca Arde. Bell rechaza que ella se considere muerta y decide empezar de nuevo, pero Lili sigue atormentada por sus engaños, la traición y el dinero que escondió; la reconciliación todavía no resuelve su culpa. Hestia examina si Lili ha cambiado, advierte que no tolerará que vuelva a poner a Bell en peligro, expresa su rechazo y celos, y finalmente le pide que lo proteja y demuestre el cambio con acciones. Le permite continuar en el equipo bajo límites, sin borrar la tensión entre ambas.",
        evidenceRefs: [
          sourceRef(247, 281, "Bloque 1 · situación e identidad de Lili"),
          sourceRef(291, 339, "Bloque 1 · culpa de Lili y respuesta de Bell"),
          sourceRef(407, 459, "Bloque 1 · evaluación y promesa ante Hestia"),
          sourceRef(477, 559, "Bloque 1 · límites y aceptación condicional"),
          sourceRef(559, 617, "Bloque 1 · permiso para seguir en el equipo y rivalidad celosa")
        ]
      },
      {
        id: "dmr-065-v03-ch01-s02",
        label: "La propuesta de la Familia Hestia",
        lineStart: 619,
        lineEnd: 770,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell ofrece a Lili alojamiento en la sede e ingresar en la Familia Hestia. Ella agradece la propuesta, pero la rechaza porque sigue siendo miembro de la Familia Soma y teme que el hecho de entrar en la sede de Hestia cause problemas a ambas familias. La conversación aclara que abandonar una Familia depende del dios principal, puede implicar dinero y exposición de información, y que Lili necesita la ayuda de Soma para cambiar su Gracia y permitir una Actualización. Lili planea hablar con Soma cuando el momento sea propicio; mientras tanto, se alojará temporalmente en la tienda de un gnomo, trabajará y dejará de usar Cinder Ella para que sus esfuerzos sean reconocidos.",
        evidenceRefs: [
          sourceRef(635, 665, "Bloque 2 · oferta y negativa"),
          sourceRef(675, 701, "Bloque 2 · permiso de salida y consecuencias"),
          sourceRef(717, 739, "Bloque 2 · dependencia de Soma y plan temporal de Lili"),
          sourceRef(735, 739, "Bloque 2 · plan de Lili")
        ]
      },
      {
        id: "dmr-065-v03-ch01-s03",
        label: "El encuentro con Aiz en el Gremio",
        lineStart: 771,
        lineEnd: 1056,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell va al Gremio para informar a Eina sobre la situación con la Familia Soma y encuentra a Aiz. Su sorpresa lo lleva a salir corriendo, pero Aiz lo alcanza y lo detiene sin que resulte herido. Eina explica que Aiz recuperó en el Calabozo un brazal de color jade que Bell perdió en el décimo piso mientras intentaba llegar hasta Lili; Aiz se lo devuelve en persona. Después se disculpa por el Minotauro que derrotó y por las lesiones que Bell sufrió. Bell niega que ella tenga la culpa, la reconoce como su salvadora y le agradece las ayudas recibidas. Al hablar de su progreso y de su deseo de ser más fuerte, Aiz le ofrece enseñarle métodos de lucha.",
        evidenceRefs: [
          sourceRef(777, 819, "Bloque 3 · llegada al Gremio y aparición de Aiz"),
          sourceRef(895, 907, "Bloque 3 · brazal de jade y recuerdo del décimo piso"),
          sourceRef(931, 955, "Bloque 3 · devolución, disculpa y agradecimiento"),
          sourceRef(1013, 1055, "Bloque 3 · propuesta y reacción de Bell")
        ]
      },
      {
        id: "dmr-065-v03-ch01-s04",
        label: "La motivación de Aiz",
        lineStart: 1057,
        lineEnd: 1114,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La perspectiva cambia a Aiz. Su oferta no nace únicamente de la buena voluntad: siente afinidad con el deseo de Bell de volverse más fuerte, pero también quiere investigar el secreto de su Crecimiento, cuyos resultados considera incompatibles con el breve tiempo transcurrido desde el Silverback, su llegada al décimo piso y el encuentro con el Minotauro. Aiz reconoce que hay cálculos personales y siente culpa al pensar que Bell interpreta la propuesta como un gesto puramente generoso. Cuando Bell acepta, ella decide responder a sus expectativas y compensar esa contradicción.",
        evidenceRefs: [
          sourceRef(1061, 1077, "Bloque 4 · observación del crecimiento de Bell"),
          sourceRef(1083, 1111, "Bloque 4 · culpa de Aiz, aceptación de Bell y respuesta de Aiz")
        ]
      }
    ],
    entityCandidates: [
      { id: "v03-ch01-entity-bell", name: "Bell", category: "character-candidate-name-incomplete", sourceRef: sourceRef(245, 263, "Bloque 1 · Bell y Lili; el capítulo no aporta apellido") },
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
        statement: "Lili utiliza la transformación mágica Cinder Ella: su apariencia cambia para parecer una chica Beastman y evitar que la relacionen con Liliruca Arde.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(275, 281, "Bloque 1 · Cinder Ella y apariencia transformada")]
      },
      {
        id: "v03-ch01-f02", category: "relationship-and-reconciliation",
        statement: "Bell rechaza que Lili se considere muerta y decide empezar de nuevo con ella; la oportunidad no elimina la culpa que Lili conserva por mentir, traicionarlo y esconder dinero.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(263, 267, "Bloque 1 · respuesta de Bell"), sourceRef(301, 339, "Bloque 1 · decisión de recomenzar y culpa no resuelta")]
      },
      {
        id: "v03-ch01-f03", category: "family-boundary",
        statement: "Hestia advierte a Lili, expresa rechazo y celos, le pide proteger a Bell y demostrar el cambio con acciones; le permite continuar en el equipo bajo límites, sin incorporarla a la Familia Hestia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(433, 459, "Bloque 1 · advertencia y promesa de Lili"), sourceRef(477, 543, "Bloque 1 · rechazo, celos, protección y límites"), sourceRef(549, 559, "Bloque 1 · oportunidad concedida"), sourceRef(559, 617, "Bloque 1 · continuación en el equipo y rivalidad")]
      },
      {
        id: "v03-ch01-f04", category: "organization-membership",
        statement: "Lili rechaza ingresar en la Familia Hestia porque sigue perteneciendo a la Familia Soma y considera que entrar en la sede de Hestia podría causar problemas; salir depende de la autorización de Soma y de resolver su situación de Gracia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(635, 665, "Bloque 2 · propuesta y negativa"), sourceRef(675, 701, "Bloque 2 · permiso y consecuencias de abandonar una Familia"), sourceRef(717, 729, "Bloque 2 · dependencia de Soma para cambiar la Gracia")]
      },
      {
        id: "v03-ch01-f05", category: "character-plan",
        statement: "Lili planea hablar con Soma cuando el momento sea propicio; entretanto, quiere alojarse temporalmente en la tienda de un gnomo, trabajar y no usar su transformación para que sus esfuerzos sean reconocidos.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(723, 739, "Bloque 2 · plan futuro y alojamiento temporal")]
      },
      {
        id: "v03-ch01-f06", category: "item-and-event",
        statement: "Aiz devuelve a Bell un brazal de color jade que recuperó en el Calabozo y se disculpa por el Minotauro que derrotó; Bell niega que ella tenga la culpa, la reconoce como su salvadora y le agradece sus ayudas.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(895, 907, "Bloque 3 · brazal recuperado y recuerdo del décimo piso"), sourceRef(931, 955, "Bloque 3 · entrega, disculpa y agradecimiento")]
      },
      {
        id: "v03-ch01-f07", category: "training-and-motivation",
        statement: "Aiz ofrece enseñar métodos de lucha a Bell porque reconoce su deseo de ser más fuerte; en su perspectiva admite que también quiere investigar su crecimiento inusual y que siente culpa porque Bell interpreta la oferta como pura buena voluntad.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1021, 1035, "Bloque 3 · propuesta y motivo expresado a Bell"), sourceRef(1063, 1095, "Bloque 4 · investigación del Crecimiento y conflicto interno de Aiz")]
      },
      {
        id: "v03-ch01-f08", category: "character-decision",
        statement: "Bell acepta recibir entrenamiento de Aiz; ella responde que será un placer y piensa que debe compensarlo y responder a las expectativas de Bell.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1097, 1111, "Bloque 4 · aceptación y respuesta de Aiz")]
      }
    ],
    openQuestions: [
      "Obtener aprobación humana de los ocho hallazgos antes de crear afirmaciones de canon o fichas definitivas.",
      "Verificar el nombre completo de Eina y el apellido de Bell únicamente en los cinco Markdown autorizados; este capítulo solo los nombra como Eina-san y Bell.",
      "Mantener el objeto devuelto como brazal de color jade mientras ningún Markdown aporte una denominación o función adicional.",
      "Separar los pensamientos y motivos internos de Aiz de los hechos observables sobre el crecimiento de Bell.",
      "Distinguir la admiración y añoranza internas de Bell de cualquier afirmación de relación romántica establecida.",
      "No trasladar hallazgos a Atlas, cronología ni Continuity Guard hasta completar la aprobación humana."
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
      if (finding.sourceReviewStatus !== "SOURCE_BACKED") issues.push("FINDING_NOT_SOURCE_BACKED");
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
      mappedSegments: segments.filter((segment) => ["VERIFIED_UNIT_START", "VERIFIED_MARKDOWN_SEPARATOR"].includes(segment.mappingStatus)).length,
      sourceReviewedSegments: segments.filter((segment) => segment.reviewStatus === "SOURCE_REVIEW_COMPLETE").length,
      humanReviewedSegments: segments.filter((segment) => segment.humanReviewStatus === "APPROVED").length,
      fullyReviewedSegments: segments.filter((segment) => segment.humanReviewStatus === "APPROVED").length,
      sourceBackedFindings: (chapter.narrativeFindings || []).filter((finding) => finding.sourceReviewStatus === "SOURCE_BACKED").length,
      pendingNarrativeFindings: (chapter.narrativeFindings || []).filter((finding) => finding.status !== "CONFIRMED").length,
      entityCandidates: (chapter.entityCandidates || []).length,
      integratedAssertions: (chapter.canonAssertions || []).length,
      sourceReviewComplete: segments.length > 0 &&
        segments.every((segment) => segment.reviewStatus === "SOURCE_REVIEW_COMPLETE") &&
        (chapter.narrativeFindings || []).every((finding) => finding.sourceReviewStatus === "SOURCE_BACKED"),
      narrativeReviewComplete: segments.length > 0 &&
        segments.every((segment) => segment.humanReviewStatus === "APPROVED") &&
        (chapter.narrativeFindings || []).every((finding) => finding.status === "CONFIRMED"),
      integrationComplete: (chapter.canonAssertions || []).length > 0 && issues.length === 0,
      state: issues.length ? "INVALID" :
        (segments.length > 0 && segments.every((segment) => segment.reviewStatus === "SOURCE_REVIEW_COMPLETE") &&
         (chapter.narrativeFindings || []).every((finding) => finding.sourceReviewStatus === "SOURCE_BACKED")
          ? "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION" : "SCENE_MAP_VERIFIED_REVIEW_PENDING")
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
