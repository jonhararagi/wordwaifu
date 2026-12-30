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

  const SOURCES = Object.freeze({
    v01: Object.freeze({
      volumeId: "v01",
      path: "lore/danmachi/volumes/main/Volumen [01] • DanMachi.md",
      expectedBlobSha: "d2b3306b1661584d9a42d651f57dca8a6814b20b"
    }),
    v03: SOURCE,
    v04: Object.freeze({
      volumeId: "v04",
      path: "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
      expectedBlobSha: "5068001027434fde88a3973f458c8f7e4550698d"
    })
  });

  const CHAPTER_TITLE = "Capítulo 01 – Los Golpes de la Princesa de la Espada";

  function sourceRef(lineStart, lineEnd, section, chapterTitle = CHAPTER_TITLE) {
    return {
      volumeId: SOURCE.volumeId,
      path: SOURCE.path,
      expectedBlobSha: SOURCE.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: chapterTitle,
      sectionPath: [chapterTitle, section]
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

  const CHAPTER_02_TITLE = "Capítulo 02 – El Entrenamiento del Toro y el Conejo";
  const CHAPTER_02 = Object.freeze({
    id: "dmr-065-v03-ch02",
    volumeId: "v03",
    chapterNumber: 2,
    title: CHAPTER_02_TITLE,
    lineStart: 1115,
    lineEnd: 2362,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: sourceRef(1115, 2362, "Capítulo completo", CHAPTER_02_TITLE),
    summary: "Bell comienza un entrenamiento discreto con Aiz en las murallas del noroeste de Orario, limitado por la próxima expedición de la Familia Loki. Aiz cambia de una demostración de Taijutsu que hiere accidentalmente a Bell a un combate de práctica con su vaina, y le enseña a leer al oponente, defenderse, mantener una visión amplia y desarrollar técnica y adaptabilidad más allá de depender solo de la Gracia. En una perspectiva paralela, Ottar entrena a un Minotauro con una Gran Espada por encargo de Freya para prepararlo como desafío futuro para Bell, aunque reconoce la dureza del plan y su propia preocupación por el muchacho. Bell y Lili intercambian funciones y equipo para ocultar la identidad de Lili; ella explica las limitaciones que enfrenta para actualizar su Estado mientras sigue vinculada a Soma. En el décimo piso ambos aplican tácticas coordinadas contra grupos de Imps y otros monstruos: Lili usa la niebla, una ballesta y un saco de veneno, mientras Bell aplica lo aprendido y termina usando Firebolt. Durante el descanso, Lili analiza las ventajas y límites de Firebolt y aconseja a Bell conservar el equilibrio entre magia y técnica.",
    segments: [
      {
        id: "dmr-065-v03-ch02-s01",
        label: "El entrenamiento de Bell con Aiz",
        lineStart: 1115,
        lineEnd: 1506,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Antes del amanecer, Bell se reúne con Aiz en las murallas del noroeste de Orario. El entrenamiento se mantiene discreto porque Aiz pertenece a la Familia Loki y su familia prepara una expedición; ella dispone de tiempo limitado y pide a Bell que la llame Aizu. Al principio intenta enseñarle mediante una demostración de Taijutsu que termina hiriéndolo accidentalmente. Luego decide practicar mediante un combate controlado con la vaina de su espada. Aiz exige que Bell observe las acciones del rival, lea sus movimientos, mantenga una visión amplia y no deje ángulos muertos; insiste en que técnica y adaptabilidad son distintas de la Gracia y que la defensa será el primer tema. Bell persevera hasta el amanecer.",
        evidenceRefs: [
          sourceRef(1121, 1175, "Segmento 1 · lugar, discreción, expedición y trato personal", CHAPTER_02_TITLE),
          sourceRef(1180, 1329, "Segmento 1 · demostración de Taijutsu y lesión accidental", CHAPTER_02_TITLE),
          sourceRef(1330, 1505, "Segmento 1 · combate de práctica y principios de defensa", CHAPTER_02_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch02-s02",
        label: "Ottar y la preparación del Minotauro",
        lineStart: 1507,
        lineEnd: 1728,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La perspectiva cambia a Ottar, que explora el piso 17 del Calabozo y recuerda su conversación con Freya sobre los celos y su devoción. Freya lo ha elegido para preparar un Minotauro como desafío futuro para Bell. Ottar entrega al monstruo una Gran Espada y lo entrena para que pueda enfrentarse al muchacho. Reconoce que el desafío es extremo para un Aventurero de nivel 1 y que está preocupado por Bell, pero considera que debe cumplir la misión encomendada por Freya.",
        evidenceRefs: [
          sourceRef(1509, 1585, "Segmento 2 · llegada de Ottar al piso 17 y aparición del Minotauro", CHAPTER_02_TITLE),
          sourceRef(1586, 1727, "Segmento 2 · orden de Freya y entrenamiento con la Gran Espada", CHAPTER_02_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch02-s03",
        label: "El cambio de funciones y la conversación con Lili",
        lineStart: 1729,
        lineEnd: 1988,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell llega a la reunión para explorar con Lili cubierto de heridas por el entrenamiento de Aiz. Para evitar que los miembros de la Familia Soma reconozcan a Lili, ambos intercambian funciones y equipo: él lleva la mochila y ella usa una apariencia de Beastman lobo y equipo ligero. Acuerdan cambiar de nuevo cuando haya menos ojos alrededor, antes de entrar en la zona con niebla. Lili explica que lleva cerca de medio año sin actualizar su Estado y que las condiciones de la Familia Soma, incluida la cuota que exige Soma, limitan sus posibilidades. También declara que conserva su aversión hacia otros Aventureros y que no piensa disculparse ni reflexionar sobre sus actos; Bell interpreta esa postura como una mentira nacida de su temor y le dice que, como le gusta, no puede despreciarla. La respuesta de Bell tranquiliza a Lili, que se marcha más animada.",
        evidenceRefs: [
          sourceRef(1731, 1819, "Segmento 3 · heridas de Bell, intercambio de equipo y disfraz", CHAPTER_02_TITLE),
          sourceRef(1851, 1920, "Segmento 3 · actualización del Estado y condiciones de Soma", CHAPTER_02_TITLE),
          sourceRef(1921, 1987, "Segmento 3 · temor de Lili y respuesta afectiva de Bell", CHAPTER_02_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch02-s04",
        label: "Aplicación del entrenamiento y combate en el décimo piso",
        lineStart: 1989,
        lineEnd: 2230,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "En el décimo piso, Bell demuestra que ha incorporado los métodos de Aiz: evita que los Imps lo rodeen, observa el entorno, usa ambas dagas y combina ataques con una patada. Lili cubre sus ángulos, dispara con una ballesta de mano y utiliza un saco con veneno elaborado a partir de Alas de Polilla Púrpura para debilitar a los Imps. Ambos coordinan señuelo, ataque a distancia y remate cuerpo a cuerpo. Cuando se suman un Ogro, un Murciélago Cruel y más Imps, Bell evalúa la situación y usa Firebolt; el texto dice que los monstruos quedan diezmados.",
        evidenceRefs: [
          sourceRef(1991, 2119, "Segmento 4 · técnicas de Bell contra los Imps", CHAPTER_02_TITLE),
          sourceRef(2125, 2190, "Segmento 4 · apoyo de Lili y saco venenoso", CHAPTER_02_TITLE),
          sourceRef(2191, 2230, "Segmento 4 · aparición de otros monstruos y Firebolt", CHAPTER_02_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch02-s05",
        label: "El análisis de Firebolt y el consejo de Lili",
        lineStart: 2231,
        lineEnd: 2362,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Durante el descanso en la habitación de partida del décimo piso, Bell pregunta si depende demasiado de la magia. Lili explica que Firebolt destaca por su activación rápida, facilidad de uso y valor práctico, pero no funciona como un ataque final de gran potencia comparable con una magia de canto prolongado. Le aconseja no descuidar las habilidades de combate y confiar también en la rapidez y crecimiento de su magia. La conversación añade que el aumento del parámetro de Magia ha ampliado ligeramente Cinder Ella: Lili puede imitar algo de la ropa, aunque la transformación sigue limitada por el tamaño y la constitución y la ropa ilusoria desaparece si recibe un ataque. Bell acepta el consejo y ambos continúan explorando.",
        evidenceRefs: [
          sourceRef(2232, 2319, "Segmento 5 · balance entre rapidez, potencia y uso de Firebolt", CHAPTER_02_TITLE),
          sourceRef(2321, 2360, "Segmento 5 · crecimiento de Magia y límites de Cinder Ella", CHAPTER_02_TITLE)
        ]
      }
    ],
    entityCandidates: [
      { id: "v03-ch02-entity-bell", name: "Bell", category: "character-candidate-name-incomplete", sourceRef: sourceRef(1132, 1150, "Bell participa en el entrenamiento; el capítulo no aporta apellido", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-lili", name: "Lili / Liliruca Arde", category: "character-candidate", sourceRef: sourceRef(1731, 1775, "Lili y su identidad oculta", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-aiz", name: "Aizu-san", category: "character-candidate-name-incomplete-cross-reference", sourceRef: sourceRef(1148, 1174, "Aizu-san; vinculable con Aiz Wallenstein del Capítulo 01", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-ottar", name: "Ottar", category: "character-candidate", sourceRef: sourceRef(1580, 1605, "Perspectiva de Ottar en el piso 17", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-freya", name: "Freya", category: "character-candidate", sourceRef: sourceRef(1590, 1727, "Misión de Freya y motivación de Ottar", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-soma", name: "Soma", category: "deity-candidate", sourceRef: sourceRef(1851, 1905, "Soma y la actualización del Estado de Lili", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-loki-family", name: "Familia Loki", category: "organization-candidate", sourceRef: sourceRef(1138, 1159, "Afiliación de Aiz y expedición", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-soma-family", name: "Familia Soma", category: "organization-candidate", sourceRef: sourceRef(1755, 1775, "Ocultamiento de Lili frente a miembros de Soma", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-orario", name: "Orario", category: "location-candidate", sourceRef: sourceRef(1120, 1142, "Murallas de la Ciudad Laberinto", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-babel", name: "Babel", category: "location-candidate", sourceRef: sourceRef(1750, 1765, "Ingreso de Bell y Lili por Babel", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: sourceRef(1521, 1525, "Segmento 2 · mención explícita del piso 17", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-minotaur", name: "Minotauro", category: "creature-candidate", sourceRef: sourceRef(1600, 1727, "Minotauro entrenado por Ottar", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-imp", name: "Imp", category: "creature-candidate", sourceRef: sourceRef(1991, 2019, "Primer encuentro con los Imps", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-ogre", name: "Ogro", category: "creature-candidate", sourceRef: sourceRef(2195, 2200, "Aparición del Ogro", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-cruel-bat", name: "Murciélago Cruel", category: "creature-candidate", sourceRef: sourceRef(2200, 2205, "Aparición del Murciélago Cruel", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-hestia-dagger", name: "Daga de Hestia", category: "weapon-candidate", sourceRef: sourceRef(2003, 2019, "Daga de Hestia en el combate", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-baselard", name: "Baselard", category: "weapon-candidate", sourceRef: sourceRef(2003, 2059, "Baselard en el combate", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-great-sword", name: "Gran Espada", category: "weapon-candidate", sourceRef: sourceRef(1655, 1722, "Arma entregada al Minotauro", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-sheath", name: "Vaina de espada", category: "training-equipment-candidate", sourceRef: sourceRef(1330, 1450, "Vaina usada por Aiz para el entrenamiento", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-hand-crossbow", name: "Ballesta de mano", category: "weapon-candidate", sourceRef: sourceRef(2205, 2215, "Equipo de Lili", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-purple-moth-wings", name: "Alas de Polilla Púrpura", category: "loot-and-material-candidate", sourceRef: sourceRef(2163, 2173, "Material usado para el veneno", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-cinder-ella", name: "Cinder Ella", category: "magic-candidate", sourceRef: sourceRef(2323, 2330, "Límites y modificación de la transformación", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-firebolt", name: "Firebolt", category: "magic-candidate", sourceRef: sourceRef(2225, 2229, "Uso de Firebolt en el combate", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-riviera", name: "Riviera", category: "character-candidate-name-as-written-unresolved", sourceRef: sourceRef(1290, 1330, "Referencia comparativa de Aiz sobre enseñanza", CHAPTER_02_TITLE) },
      { id: "v03-ch02-entity-seal", name: "Seal-san", category: "character-candidate-name-incomplete", sourceRef: sourceRef(2243, 2245, "Mención de quien prepara la comida", CHAPTER_02_TITLE) }
    ],
    narrativeFindings: [
      {
        id: "v03-ch02-f01", category: "training-context",
        statement: "Aiz entrena a Bell en secreto en las murallas del noroeste de Orario; la enseñanza está limitada por la próxima expedición de la Familia Loki y por el riesgo de que se descubra que ayuda a un miembro de otra facción.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1121, 1175, "Segmento 1 · lugar, discreción y expedición", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f02", category: "training-method",
        statement: "Después de una demostración de Taijutsu que hiere accidentalmente a Bell, Aiz cambia a un combate de práctica con su vaina para enseñarle a reaccionar y aprender mediante la lectura de los movimientos del rival.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1180, 1335, "Segmento 1 · demostración y transición al combate de práctica", CHAPTER_02_TITLE), sourceRef(1336, 1400, "Segmento 1 · postura y lectura del oponente", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f03", category: "combat-principles",
        statement: "Aiz enseña a Bell a mantener una visión amplia, no dejar ángulos muertos, leer los ataques y desarrollar defensa, técnica y adaptabilidad en lugar de depender únicamente de la Gracia; Bell persevera durante la sesión.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1341, 1555, "Segmento 1 · correcciones, defensa y perseverancia", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f04", category: "planned-confrontation",
        statement: "Ottar, siguiendo una misión encomendada por Freya, entrena a un Minotauro del piso 17 y le entrega una Gran Espada para prepararlo como desafío futuro para Bell; Ottar reconoce que el plan es extremadamente peligroso para un Aventurero de nivel 1 y que está preocupado por él.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1561, 1727, "Segmento 1 · entrenamiento del Minotauro y pensamientos de Ottar", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f05", category: "disguise-and-equipment",
        statement: "Bell y Lili intercambian funciones y equipo para ocultar a Lili frente a los miembros de la Familia Soma: Bell lleva la mochila y Lili adopta la apariencia de un Beastman lobo con equipo ligero.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1755, 1819, "Segmento 2 · cambio de equipo y apariencia de Lili", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f06", category: "status-and-faction-constraints",
        statement: "Lili explica que lleva aproximadamente medio año sin actualizar su Estado y que las condiciones de la Familia Soma, incluida la cuota impuesta por Soma, limitan su acceso a una actualización; también declara que mantiene su aversión hacia los Aventureros.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1851, 1949, "Segmento 2 · Estado, cuota de Soma y postura de Lili", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f07", category: "relationship-and-reassurance",
        statement: "Bell responde al temor de Lili diciéndole que le gusta y que no puede despreciarla por no ser honesta; el capítulo presenta esta como una expresión afectiva de Bell, sin definirla por sí sola como relación romántica establecida.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1921, 1987, "Segmento 2 · pregunta de Lili y respuesta de Bell", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f08", category: "teamwork-and-combat",
        statement: "Bell aplica las técnicas aprendidas con Aiz contra los Imps y coordina el combate con Lili, quien usa la niebla, una ballesta y un saco de veneno derivado de Alas de Polilla Púrpura para apoyar el ataque.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(1991, 2119, "Segmento 3 · técnicas de Bell y enfrentamiento con Imps", CHAPTER_02_TITLE), sourceRef(2125, 2190, "Segmento 3 · táctica de Lili y ataque conjunto", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f09", category: "monster-encounter-and-magic",
        statement: "Tras la aparición de un Ogro, un Murciélago Cruel y más Imps, Bell evalúa la situación y utiliza Firebolt; el texto afirma que los monstruos quedan diezmados.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2191, 2230, "Segmento 3 · grupo mixto de monstruos y Firebolt", CHAPTER_02_TITLE)]
      },
      {
        id: "v03-ch02-f10", category: "magic-analysis-and-advice",
        statement: "Lili distingue la rapidez y utilidad práctica de Firebolt de la potencia de una magia de canto prolongado y aconseja a Bell no descuidar la técnica. También explica que Cinder Ella ha ganado algo de capacidad para imitar ropa, aunque conserva límites de tamaño y la ropa ilusoria desaparece si recibe un ataque.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2232, 2319, "Segmento 4 · análisis de Firebolt y consejo de Lili", CHAPTER_02_TITLE), sourceRef(2321, 2360, "Segmento 4 · crecimiento y límites de Cinder Ella", CHAPTER_02_TITLE)]
      }
    ],
    openQuestions: [
      "No inferir la fecha exacta de las sesiones de entrenamiento ni convertir expresiones relativas como el segundo día en una fecha de calendario.",
      "Mantener la identidad de Aizu-san vinculada al candidato Aiz Wallenstein del Capítulo 01 solo como resolución provisional entre unidades del mismo Markdown.",
      "Conservar Riviera y Seal-san como menciones sin normalizar apellido, grafía o identidad.",
      "No afirmar que el Minotauro entrenado por Ottar combate en este capítulo: aquí se registra la preparación y el propósito declarado, no el desenlace posterior.",
      "No interpretar la frase de Bell sobre que Lili le gusta como confirmación automática de una relación romántica.",
      "No convertir explicaciones de personajes sobre Gracia, cuotas, magia o monstruos en reglas generales fuera del contexto expresado.",
      "No trasladar hallazgos a fichas, Atlas, cronología ni Continuity Guard hasta la aprobación humana."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });


  const CHAPTER_03_TITLE = "Capítulo 03 - Ataque Negro";
  const CHAPTER_03 = Object.freeze({
    id: "dmr-065-v03-ch03",
    volumeId: "v03",
    chapterNumber: 3,
    title: CHAPTER_03_TITLE,
    lineStart: 2363,
    lineEnd: 3598,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: sourceRef(2363, 3598, "Capítulo completo", CHAPTER_03_TITLE),
    summary: "Bell continúa el entrenamiento con Aiz y despierta tras otro combate en el que ella reconoce haber calculado mal parte de su fuerza. Conversan sobre la motivación de Bell para alcanzar a una persona cuyo nombre no expresa; Aiz responde con una frase que el viento impide oír. Aiz presenta el descanso y la capacidad de dormir en condiciones difíciles como parte del entrenamiento de un Aventurero. Mientras ambos descansan, Bell experimenta una voz que identifica como la de su abuelo y otra que asocia con Hestia; el texto no confirma que sean presencias externas ni que Aiz despierte. En paralelo, Freya observa desde Babel las almas de Bell y Aiz, siente celos y decide intervenir. Más tarde Bell y Aiz salen a buscar comida y encuentran a Hestia, que se opone a su relación y al entrenamiento entre miembros de distintas Familias. Tras conocer el plazo de dos días antes de la expedición de la Familia Loki, Hestia acepta bajo la condición de mantenerlo en secreto y decide observar la sesión. De noche, al salir de las murallas, un grupo de aventureros enmascarados los embosca: cinco atacan a Aiz y otros cuatro se enfrentan a Bell y Hestia. Bell aplica las técnicas aprendidas, protege a Hestia y usa seis disparos consecutivos de Firebolt para ayudar a Aiz. Los atacantes se retiran sin revelar su identidad ni la de la persona a quien informarán. Después del combate, los personajes consideran que la emboscada pudo haber sido preparada y que los oponentes de Bell parecían elegidos para igualar su capacidad, pero el propósito permanece sin resolver. Bell siente una mirada desde la dirección de Babel, sin identificar quién lo observa.",
    segments: [
      {
        id: "dmr-065-v03-ch03-s01",
        label: "Entrenamiento, descanso y la voz del abuelo",
        lineStart: 2363,
        lineEnd: 2832,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell despierta después de perder otra vez la conciencia durante el entrenamiento con Aiz. Ella comprueba su estado y reconoce que parte de los desmayos se debe a que calculó mal su propia fuerza; también le dice que ha cambiado de manera sorprendente. Bell explica que quiere alcanzar a una persona a la que persigue y llegar a cierto lugar, pero no da su nombre. Aiz responde «Yo también…», aunque el viento oculta el resto. Después propone un entrenamiento de siesta: explica que un Aventurero debe poder dormir y recuperar fuerzas incluso en el Calabozo, y ella misma se duerme en las murallas. Bell permanece cerca, oye en su mente una voz que identifica con su abuelo y experimenta otra voz que atribuye a Hestia; ambas influyen en su conflicto interior. Aiz no despierta y Bell se aparta. Su interpretación de un movimiento de los labios como «espérame un poco» es subjetiva y no se registra como diálogo confirmado.",
        evidenceRefs: [
          sourceRef(2379, 2441, "Segmento 1 · recuperación, desmayos y evaluación de Aiz", CHAPTER_03_TITLE),
          sourceRef(2463, 2501, "Segmento 1 · motivación incompleta de Bell y respuesta de Aiz", CHAPTER_03_TITLE),
          sourceRef(2545, 2597, "Segmento 1 · descanso como parte del entrenamiento", CHAPTER_03_TITLE),
          sourceRef(2641, 2781, "Segmento 1 · voces internas, conflicto de Bell y Aiz dormida", CHAPTER_03_TITLE),
          sourceRef(2807, 2831, "Segmento 1 · reflexión de Bell antes de descansar", CHAPTER_03_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch03-s02",
        label: "Freya observa desde Babel",
        lineStart: 2833,
        lineEnd: 2912,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La narración cambia a Freya, situada en una habitación del piso superior de Babel. Desde allí puede distinguir a Bell y Aiz en las murallas mediante su Ojo, que reconoce la esencia de las almas incluso a gran distancia. Los ha observado entrenar desde el amanecer y contrasta la luz de ambos con el escenario que Ottar prepara en el Calabozo. Freya admite sentir celos de la cercanía entre Bell y Aiz, expresa hambre y sed y decide entrometerse una vez más. El capítulo no identifica todavía la forma ni el resultado de esa intervención.",
        evidenceRefs: [
          sourceRef(2835, 2863, "Segmento 2 · ubicación de Freya y observación de las almas", CHAPTER_03_TITLE),
          sourceRef(2865, 2911, "Segmento 2 · reacción celosa y decisión de intervenir", CHAPTER_03_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch03-s03",
        label: "Encuentro con Hestia y permiso condicionado",
        lineStart: 2913,
        lineEnd: 3146,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Después de dormir, Bell y Aiz abandonan temporalmente las murallas para buscar comida en la Calle Principal del Norte. Allí encuentran a Hestia en un puesto de croquetas. Bell admite que ocultó el entrenamiento porque temía que Hestia se opusiera a que se relacionara con una integrante de la Familia Loki; Aiz explica con franqueza que está enseñándole a luchar. Hestia reacciona con celos y preocupación por el crecimiento de Bell, y primero ordena que ambos no vuelvan a relacionarse. Bell le ruega que permita continuar solo dos días, hasta la expedición de la Familia Loki. Hestia finalmente acepta con la condición de que el entrenamiento no se revele a la Familia Loki, advierte a Aiz que no haga nada impropio y decide acompañarlos para observar la práctica.",
        evidenceRefs: [
          sourceRef(2915, 2945, "Segmento 3 · salida de las murallas y destino de la comida", CHAPTER_03_TITLE),
          sourceRef(2965, 3001, "Segmento 3 · encuentro con Hestia y explicación de Bell", CHAPTER_03_TITLE),
          sourceRef(3025, 3059, "Segmento 3 · Aiz explica el entrenamiento y reacción de Hestia", CHAPTER_03_TITLE),
          sourceRef(3071, 3117, "Segmento 3 · prohibición inicial y acuerdo de dos días", CHAPTER_03_TITLE),
          sourceRef(3119, 3145, "Segmento 3 · condición de secreto y observación de Hestia", CHAPTER_03_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch03-s04",
        label: "La emboscada nocturna",
        lineStart: 3147,
        lineEnd: 3598,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "El entrenamiento continúa hasta la noche y Hestia acompaña a Bell y Aiz al salir por las murallas. En un callejón de la zona exterior, una lámpara de Piedra Mágica aparece destruida y un Catman enmascarado inicia el ataque contra Aiz; cuatro Hobbit con el mismo equipo se suman para rodearla. A la vez, otros cuatro atacantes enmascarados, dos hombres y dos mujeres según la narración, aparecen desde los edificios y se enfrentan a Bell y Hestia. Bell aplica las técnicas y la adaptabilidad aprendidas con Aiz, usa sus dagas, desvía una Gran Espada con la Daga de Hestia y emplea después la Gran Espada contra tres rivales. Para abrir una oportunidad a Aiz, lanza seis ataques consecutivos de Firebolt. El esfuerzo deja temporalmente paralizados su brazo derecho y su cabeza; los agresores se recuperan de las llamas y se retiran, diciendo que informarán a «esa persona», cuya identidad no se revela. Tras el combate, Hestia y Aiz señalan que el lugar parecía preparado y que las capacidades de los rivales de Bell coincidían con las suyas, pero no conocen el objetivo. Bell siente una mirada desde Babel y un presagio oscuro, sin confirmar quién lo observa.",
        evidenceRefs: [
          sourceRef(3149, 3205, "Segmento 4 · regreso del entrenamiento y detección del callejón oscuro", CHAPTER_03_TITLE),
          sourceRef(3219, 3343, "Segmento 4 · Catman, cuatro Hobbits y segundo grupo enmascarado", CHAPTER_03_TITLE),
          sourceRef(3353, 3439, "Segmento 4 · Bell protege a Hestia y combate con técnicas aprendidas", CHAPTER_03_TITLE),
          sourceRef(3445, 3489, "Segmento 4 · seis ataques de Firebolt y retirada", CHAPTER_03_TITLE),
          sourceRef(3501, 3571, "Segmento 4 · estado posterior y preguntas sobre la emboscada", CHAPTER_03_TITLE),
          sourceRef(3573, 3595, "Segmento 4 · mirada percibida hacia Babel y presagio", CHAPTER_03_TITLE)
        ]
      }
    ],
    entityCandidates: [
      { id: "v03-ch03-entity-bell", name: "Bell", category: "character-candidate-name-incomplete", sourceRef: sourceRef(2371, 2397, "Bell despierta tras el entrenamiento; el capítulo no aporta apellido", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-aiz", name: "Aizu-san", category: "character-candidate-name-incomplete-cross-reference", sourceRef: sourceRef(2379, 2435, "Aizu-san; candidata a continuidad con Aiz del Capítulo 01", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-freya", name: "Freya", category: "deity-candidate", sourceRef: sourceRef(2851, 2863, "Freya observa desde su habitación en Babel", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-hestia", name: "Hestia / Kami-sama", category: "deity-candidate", sourceRef: sourceRef(2971, 3001, "Hestia aparece en el puesto y Bell explica el entrenamiento", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-loki", name: "Loki-sama", category: "deity-candidate", sourceRef: sourceRef(2999, 3001, "Mención de Loki como deidad vinculada a Aiz", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-tiona", name: "Tiona", category: "character-candidate", sourceRef: sourceRef(2941, 2945, "Aiz atribuye a Tiona la recomendación de la tienda", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-grandfather", name: "Abuelo de Bell", category: "character-candidate-unidentified", sourceRef: sourceRef(2641, 2655, "Voz que Bell identifica como la de su abuelo; sin nombre", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-catman", name: "Catman enmascarado", category: "hostile-character-candidate-unidentified", sourceRef: sourceRef(3219, 3255, "Líder o primer atacante descrito como Catman", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-hobbits", name: "Cuatro Hobbits enmascarados", category: "hostile-group-candidate", sourceRef: sourceRef(3279, 3305, "Cuatro atacantes que se unen al combate contra Aiz", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-second-attackers", name: "Segundo grupo de cuatro atacantes", category: "hostile-group-candidate-unidentified", sourceRef: sourceRef(3341, 3359, "Cuatro figuras adicionales rodean a Bell y Hestia", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-shopkeeper", name: "Empleada Beastman del puesto", category: "character-candidate-unidentified", sourceRef: sourceRef(3053, 3059, "Empleada que reprende a Hestia por interrumpir el negocio", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-orario", name: "Orario", category: "location-candidate", sourceRef: sourceRef(2835, 2845, "Murallas que rodean Orario", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-babel", name: "Babel", category: "location-candidate", sourceRef: sourceRef(2851, 2859, "Habitación de Freya en el piso superior de Babel", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: sourceRef(2553, 2561, "Referencia al descanso durante incursiones en el Calabozo", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-walls", name: "Murallas circundantes", category: "location-candidate", sourceRef: sourceRef(2835, 2845, "Estructura y recorrido superior de las murallas de Orario", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-north-main-street", name: "Calle Principal del Norte", category: "location-candidate", sourceRef: sourceRef(2941, 2959, "Destino de Bell y Aiz para comprar comida", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-loki-family", name: "Familia Loki", category: "organization-candidate", sourceRef: sourceRef(3093, 3117, "Expedición próxima y condición de secreto", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-magic-stone-lamp", name: "Lámpara de Piedra Mágica", category: "object-candidate", sourceRef: sourceRef(3201, 3205, "Lámpara del callejón que aparece destruida", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-first-class-adventurers", name: "Aventureros de Primera Clase", category: "adventurer-rank-candidate", sourceRef: sourceRef(3313, 3319, "Comparación de la habilidad de los cinco atacantes contra Aiz", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-level-one", name: "Nivel 1", category: "status-rank-candidate", sourceRef: sourceRef(3385, 3391, "Bell compara su nivel con el de los rivales que enfrenta", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-hestia-dagger", name: "Daga de Hestia", category: "weapon-candidate", sourceRef: sourceRef(3399, 3405, "Bell desvía la Gran Espada con la Daga de Hestia", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-great-sword", name: "Gran Espada", category: "weapon-candidate", sourceRef: sourceRef(3397, 3431, "Arma usada por un atacante y luego por Bell", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-firebolt", name: "Firebolt", category: "magic-candidate", sourceRef: sourceRef(3455, 3467, "Seis ataques consecutivos de Firebolt", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-agility", name: "Agilidad", category: "ability-parameter-candidate", sourceRef: sourceRef(3241, 3245, "La velocidad de desplazamiento del Catman", CHAPTER_03_TITLE) },
      { id: "v03-ch03-entity-magic", name: "Magia", category: "ability-candidate", sourceRef: sourceRef(3455, 3461, "Bell concentra su poder mental y libera magia", CHAPTER_03_TITLE) }
    ],
    narrativeFindings: [
      {
        id: "v03-ch03-f01", category: "training-progress",
        statement: "Bell despierta después de otro desmayo durante el entrenamiento con Aiz. Ella reconoce que parte de los desmayos se debe a que calculó mal su fuerza y afirma que Bell ha cambiado de manera sorprendente.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2379, 2441, "Segmento 1 · desmayos y evaluación del progreso", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f02", category: "motivation-and-unresolved-dialogue",
        statement: "Bell explica que quiere alcanzar a una persona y llegar a un lugar que considera importante, pero no identifica a esa persona. Aiz responde «Yo también…», aunque el viento impide escuchar la continuación; no se completa el sentido de la frase.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2463, 2501, "Segmento 1 · motivación de Bell y frase incompleta de Aiz", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f03", category: "recovery-training",
        statement: "Aiz plantea que poder dormir y recuperar fuerzas en lugares incómodos del Calabozo también forma parte de la preparación de un Aventurero; durante el descanso ella misma se duerme en las murallas.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2545, 2597, "Segmento 1 · explicación de Aiz sobre dormir y recuperar fuerzas", CHAPTER_03_TITLE), sourceRef(2611, 2631, "Segmento 1 · Bell intenta descansar mientras Aiz duerme", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f04", category: "internal-voice-and-interpretation",
        statement: "Mientras Aiz duerme, Bell experimenta una voz que identifica como la de su abuelo y una voz que asocia con Hestia, y describe el episodio como una ilusión o conflicto interior. Aiz permanece dormida; la interpretación de Bell sobre sus labios no se convierte en diálogo confirmado ni en consentimiento.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2641, 2781, "Segmento 1 · experiencia interior de Bell y reacción de Hestia", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f05", category: "observation-and-soul-perception",
        statement: "Desde una habitación en el piso superior de Babel, Freya observa a Bell y Aiz en las murallas mediante su Ojo, que la narración describe como capaz de reconocer la esencia de las almas a gran distancia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2851, 2863, "Segmento 2 · ubicación y percepción de Freya", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f06", category: "freya-motivation",
        statement: "Freya ha observado el entrenamiento desde el amanecer, siente celos de la cercanía entre Bell y Aiz y decide entrometerse una vez más; el capítulo no desarrolla todavía el resultado de esa decisión.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2865, 2911, "Segmento 2 · celos y decisión de Freya", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f07", category: "meeting-and-concealed-training",
        statement: "Bell y Aiz salen de las murallas para comprar comida en la Calle Principal del Norte y encuentran a Hestia en un puesto. Bell reconoce que ocultó el entrenamiento por temor a la oposición de Hestia hacia una integrante de la Familia Loki.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(2915, 2945, "Segmento 3 · salida y destino", CHAPTER_03_TITLE), sourceRef(2965, 3001, "Segmento 3 · encuentro con Hestia y motivo del secreto", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f08", category: "hestia-reaction",
        statement: "Aiz explica que está enseñando a luchar a Bell. Hestia reacciona con celos y preocupación por la velocidad de crecimiento de Bell, y trata de apartar a Aiz de él; la escena también muestra a Bell protegiendo la explicación de Aiz y calmando a Hestia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(3025, 3059, "Segmento 3 · explicación de Aiz y reacción de Hestia", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f09", category: "conditional-permission",
        statement: "Hestia pasa de prohibir el contacto entre ambos a permitir que el entrenamiento continúe durante los dos días previos a la expedición de la Familia Loki, bajo la condición de que la relación de entrenamiento no se revele a esa Familia. Hestia decide observar la práctica.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(3071, 3117, "Segmento 3 · negociación y acuerdo limitado", CHAPTER_03_TITLE), sourceRef(3119, 3145, "Segmento 3 · condición de secreto y decisión de observar", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f10", category: "night-return-and-setting",
        statement: "El entrenamiento continúa hasta tarde y, al salir por las murallas, Bell, Hestia y Aiz atraviesan una zona exterior oscura. Aiz lleva una pequeña lámpara mágica y Hestia toma la mano de Bell durante el trayecto.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(3149, 3205, "Segmento 4 · entrenamiento nocturno, salida y callejón", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f11", category: "ambush-and-hostile-groups",
        statement: "En el callejón aparece un Catman enmascarado que ataca a Aiz; cuatro Hobbits equipados de la misma forma se suman al combate. Otros cuatro atacantes enmascarados, dos hombres y dos mujeres según el texto, aparecen desde los edificios para enfrentarse a Bell y Hestia. No llevan insignias de una Familia identificable.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(3219, 3343, "Segmento 4 · composición y despliegue de los grupos atacantes", CHAPTER_03_TITLE), sourceRef(3521, 3527, "Segmento 4 · ausencia de emblemas y preparación del lugar", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f12", category: "bell-combat-application",
        statement: "Bell protege a Hestia y aplica las técnicas y la adaptabilidad aprendidas con Aiz contra rivales que considera de su mismo ámbito de capacidad. Usa sus dagas, desvía una Gran Espada con la Daga de Hestia y luego emplea la Gran Espada para rechazar a tres atacantes.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(3353, 3439, "Segmento 4 · combate de Bell y uso de las armas", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f13", category: "firebolt-and-retreat",
        statement: "Bell lanza seis ataques consecutivos de Firebolt para abrir una oportunidad a Aiz. El uso excesivo deja temporalmente paralizados su brazo derecho y su cabeza; los atacantes se recuperan de las llamas y se retiran después de decir que informarán a «esa persona», que permanece sin identificar.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(3445, 3489, "Segmento 4 · seis Firebolt, efecto del esfuerzo y retirada", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f14", category: "ambush-analysis-unresolved",
        statement: "Después del ataque, Bell, Hestia y Aiz observan que el lugar parece preparado y que las capacidades de los adversarios de Bell coincidían con las suyas. Consideran que el grupo pudo haber sido seleccionado para medirlo, pero no identifican el propósito ni a quien organizó la emboscada.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(3501, 3571, "Segmento 4 · consecuencias y evaluación provisional de la emboscada", CHAPTER_03_TITLE)]
      },
      {
        id: "v03-ch03-f15", category: "babel-observation-suspicion",
        statement: "Al final, Bell siente una mirada intensa, observa hacia Babel y experimenta un presagio oscuro. La escena no confirma quién lo observa ni identifica a esa presencia con Freya.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [sourceRef(3573, 3595, "Segmento 4 · sensación de ser observado y mirada hacia Babel", CHAPTER_03_TITLE)]
      }
    ],
    openQuestions: [
      "Obtener aprobación humana de los quince hallazgos antes de crear afirmaciones de canon o fichas definitivas.",
      "No completar la identidad de la persona que Bell quiere alcanzar ni la continuación de la frase «Yo también…» de Aiz, porque el capítulo no las revela.",
      "Mantener la voz del abuelo y la voz asociada a Hestia como experiencia interna de Bell; no transformarlas en apariciones externas o control sobrenatural confirmado.",
      "No interpretar el movimiento de labios de Aiz mientras duerme como una frase objetiva, consentimiento o confirmación de relación romántica.",
      "Mantener a Aizu-san como candidato de continuidad con Aiz del Capítulo 01, no como una normalización automática de identidad.",
      "No identificar a «esa persona» mencionada por los atacantes ni concluir que Freya organizó la emboscada.",
      "La sospecha de que el grupo fue elegido para medir a Bell es una hipótesis de los personajes, no un objetivo confirmado.",
      "No convertir la percepción del Ojo de Freya ni la frecuencia de ataques nocturnos en reglas generales fuera del contexto narrado.",
      "Revisar las dos imágenes Base64 conservadas en las líneas 2609 y 3597 como material visual de la fuente; no inferir canon adicional ni traducir el rótulo de la segunda ilustración sin una revisión independiente.",
      "No trasladar hallazgos a fichas, Atlas, cronología ni Continuity Guard hasta la aprobación humana."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });


  const CHAPTER_04_TITLE = "Capítulo 04 - El Significado de una Aventura";
  const CHAPTER_04 = Object.freeze({
    id: "dmr-065-v03-ch04",
    volumeId: "v03",
    chapterNumber: 4,
    title: CHAPTER_04_TITLE,
    lineStart: 3599,
    lineEnd: 5214,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: sourceRef(3599, 5214, "Capítulo completo", CHAPTER_04_TITLE),
    summary: "En la sede de la Familia Loki, Aiz consulta a sus compañeros sobre cómo entrenar a un Aventurero y reconoce que ya lleva varios días pensando en la formación de Bell. Finn comprende que Aiz está ayudando a alguien de otra facción, le permite continuar si mantiene el secreto y advierte que no debe poner en peligro a la Familia Loki. Bell descubre en el tablón del Gremio que Aiz ha alcanzado el nivel 6 después de derrotar por sí sola a un Jefe de Piso; el dato lo desanima al sentir la distancia que aún los separa. En la Señora de la Abundancia, Ryuu le explica que un aumento de nivel requiere una hazaña y experiencia de un rango superior, recomienda la cooperación para vencer a enemigos más fuertes y le pide que no pierda de vista el significado de su aventura. Seal y las palabras de Eina expresan la preocupación de quienes no quieren que Bell se fuerce ni arriesgue su vida. Al amanecer concluye la semana de entrenamiento con Aiz: Bell demuestra la defensa aprendida y ambos se despiden. En paralelo, Eina prepara un informe para mejorar la gestión de la Familia Soma, consciente de que su intervención compromete su neutralidad, mientras recoge el testimonio de los comerciantes afectados por Lili. Otra escena sigue a Kanu y sus compañeros, que roban una carga de Ottar y descubren que contiene un Minotauro armado con una Gran Espada; la criatura escapa, los ataca y persigue a Kanu. Hestia siente un malestar que asocia a una taza rota, actualiza el Estado de Bell y le explica que un entrenamiento serio también puede generar experiencia. Aiz parte a la expedición de la Familia Loki ya como nivel 6. Bell y Lili entran en el noveno piso, donde encuentran una calma inusual y perciben una presencia; aparece un Minotauro de un cuerno, aparentemente vinculado al monstruo de la carga. Lili aparta a Bell del primer ataque y resulta herida. Bell usa Firebolt repetidamente, pero no derrota al monstruo; Aiz interviene y evita que el golpe siguiente alcance a Bell. El capítulo termina sin resolver el combate.",
    segments: [
      {
        id: "dmr-065-v03-ch04-s01",
        label: "Aiz consulta a la Familia Loki sobre el entrenamiento",
        lineStart: 3599, lineEnd: 3814,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "En la sala de recepción de la sede de la Familia Loki, Aiz permanece pensativa y Tiona le pregunta qué le preocupa. Tione, Bate y otros compañeros comentan que Aiz se ausenta temprano y parece entrenar o salir por su cuenta. Aiz pregunta cómo formarían a un Aventurero: recibe respuestas desde la meditación y la batalla real hasta el combate directo. Finn pregunta por qué necesita esa información. Aiz reconoce interiormente que quiere encontrar un método para entrenar a Bell; han pasado seis días desde que tomó la iniciativa y la perseverancia del muchacho la lleva a pensar cómo responder a su esfuerzo. Finn le ofrece discreción, pero advierte que no debe exponer a la Familia Loki al peligro. Tiona observa que Aiz parece más feliz y concentrada que de costumbre.",
        evidenceRefs: [
          sourceRef(3603, 3621, "Aiz en la sala de recepción y Tiona pregunta por su estado", CHAPTER_04_TITLE),
          sourceRef(3625, 3647, "Comentarios de Bate y Tione sobre las ausencias de Aiz", CHAPTER_04_TITLE),
          sourceRef(3651, 3679, "Partida de ajedrez de Riviera y Finn", CHAPTER_04_TITLE),
          sourceRef(3683, 3719, "Aiz pregunta cómo entrenar a un Aventurero", CHAPTER_04_TITLE),
          sourceRef(3729, 3761, "Motivación interior de Aiz y esfuerzo de Bell", CHAPTER_04_TITLE),
          sourceRef(3763, 3793, "Secreto de Aiz y condición de Finn", CHAPTER_04_TITLE),
          sourceRef(3795, 3813, "Tiona observa el cambio de ánimo de Aiz", CHAPTER_04_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch04-s02",
        label: "Bell descubre el nuevo nivel de Aiz",
        lineStart: 3815, lineEnd: 3920,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell ve en el tablón del Gremio un aviso público que informa que Aiz Wallenstein ha alcanzado el nivel 6. Eina explica que el ascenso ocurrió tiempo atrás y que Aiz derrotó por sí sola a un Jefe de Piso de los Pisos Inferiores. Bell queda impactado: reconoce que la persona a la que persigue ha ampliado todavía más la distancia entre ambos y recuerda que no pudo intervenir durante la batalla del callejón. Sale del Gremio deprimido, toma un desvío por la Plaza Central y se dirige hacia la Calle Principal del Oeste. Cerca de la Señora de la Abundancia, Seal-san lo alcanza, toma su mano y le dice que quería verlo.",
        evidenceRefs: [
          sourceRef(3817, 3835, "Bell lee el anuncio del ascenso de Aiz", CHAPTER_04_TITLE),
          sourceRef(3837, 3849, "Explicación de Eina sobre el Jefe de Piso", CHAPTER_04_TITLE),
          sourceRef(3853, 3877, "Impacto emocional y salida del Gremio", CHAPTER_04_TITLE),
          sourceRef(3887, 3917, "Recorrido por Orario y encuentro con Seal-san", CHAPTER_04_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch04-s03",
        label: "Ryuu explica la hazaña y el significado de una aventura",
        lineStart: 3921, lineEnd: 4192,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Seal-san hace que Bell la ayude a lavar platos en la Señora de la Abundancia. Bell acepta el trabajo, en parte porque le permite dejar de pensar por un rato en la distancia que lo separa de Aiz. Ryuu se ofrece a ayudarlo y nota su ánimo bajo. Bell pregunta qué necesita un Aventurero para subir de nivel. Ryuu responde que hace falta una hazaña que personas y Dioses puedan alabar y obtener experiencia de rango superior al derrotar a un enemigo más fuerte; explica también que las Habilidades Básicas deben alcanzar cierto rango para abrir esa posibilidad. Recomienda formar equipo, porque la cooperación compensa las limitaciones individuales y permite a los débiles derrotar a enemigos superiores, aunque la experiencia se reparte. Después le dice que no aparte la vista de su aventura y de su significado. Seal-san, que parece haber oído la conversación, le aconseja que no se fuerce y expresa miedo ante la idea de que Bell deje de regresar o no pueda aceptar su almuerzo. Bell percibe dos consejos opuestos: avanzar como Aventurero y no lanzarse a una aventura a cualquier precio.",
        evidenceRefs: [
          sourceRef(3923, 3965, "Seal consigue que Bell lave los platos", CHAPTER_04_TITLE),
          sourceRef(3967, 4009, "Ryuu ayuda a Bell y escucha su malestar", CHAPTER_04_TITLE),
          sourceRef(4011, 4053, "Explicación de Ryuu sobre hazañas, experiencia y Habilidades Básicas", CHAPTER_04_TITLE),
          sourceRef(4055, 4067, "Cooperación y experiencia compartida", CHAPTER_04_TITLE),
          sourceRef(4077, 4097, "Consejo de Ryuu sobre el significado de la aventura", CHAPTER_04_TITLE),
          sourceRef(4101, 4113, "Ryuu matiza su consejo y Bell termina el trabajo", CHAPTER_04_TITLE),
          sourceRef(4115, 4173, "Seal expresa su preocupación", CHAPTER_04_TITLE),
          sourceRef(4177, 4191, "Bell compara los consejos contrapuestos", CHAPTER_04_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch04-s04",
        label: "Termina la semana de entrenamiento con Aiz",
        lineStart: 4193, lineEnd: 4288,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Al amanecer, Bell demuestra la defensa que aprendió de Aiz. En lugar de intentar detener directamente la fuerza de cada golpe, desvía la vaina desde un ángulo y dispersa su fuerza. Consigue contraatacar una vez antes de que Aiz lo esquive. Ella declara terminado el entrenamiento de una semana. Bell agradece las enseñanzas y Aiz responde que también está agradecida y que fue feliz. Se despiden; Bell reconoce que todavía está lejos de alcanzarla, pero jura seguir avanzando para ponerse a su lado.",
        evidenceRefs: [
          sourceRef(4195, 4215, "Último ejercicio defensivo y demostración de Bell", CHAPTER_04_TITLE),
          sourceRef(4219, 4243, "Bell resiste, contraataca y Aiz da por terminado el entrenamiento", CHAPTER_04_TITLE),
          sourceRef(4245, 4287, "Agradecimiento, despedida y promesa de Bell", CHAPTER_04_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch04-s05",
        label: "Eina prepara un informe sobre la Familia Soma",
        lineStart: 4289, lineEnd: 4464,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "En la oficina del Gremio, Eina termina un informe para persuadir a los responsables de cambiar la gestión de la Familia Soma. Reconoce que su propuesta se apoya en los testimonios de Bell y Lili y que su preocupación personal por ellos compromete su neutralidad como empleada del Gremio. Considera que la situación merece intervención porque la gestión interna y las acciones de miembros de Soma pueden perjudicar a Aventureros y civiles. Cree que, si Soma ignora la advertencia, la Familia podría recibir sanciones graves, incluso ser expulsada de Orario; todavía se trata de una posibilidad. Eina entrevista a los propietarios de la tienda de flores: cuentan que apareció dinero frente al local después de la expulsión de Lili y quieren disculparse con ella. Eina no transmite la disculpa, porque considera que corresponde a las partes involucradas hacerlo. Cuando Bell vuelve al Gremio, Eina reafirma su deseo de proteger a los Aventureros.",
        evidenceRefs: [
          sourceRef(4291, 4325, "Contexto del Gremio e informe sobre la Familia Soma", CHAPTER_04_TITLE),
          sourceRef(4327, 4355, "Razones, conflicto de neutralidad y motivación de Eina", CHAPTER_04_TITLE),
          sourceRef(4357, 4385, "Reflexión personal y diálogo con Misha", CHAPTER_04_TITLE),
          sourceRef(4387, 4395, "Posibles consecuencias si Soma ignora la advertencia", CHAPTER_04_TITLE),
          sourceRef(4397, 4403, "Testimonio de los propietarios de la tienda de flores", CHAPTER_04_TITLE),
          sourceRef(4405, 4461, "Reflexión de Eina y regreso de Bell al Gremio", CHAPTER_04_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch04-s06",
        label: "Kanu roba la carga de Ottar y libera al Minotauro",
        lineStart: 4465, lineEnd: 4702,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La narración cambia a Kanu, que presencia una batalla entre Ottar y un grupo de aventureros. Kanu y sus compañeros aprovechan la distracción para robar una gran carga que Ottar protegía. Creen haber obtenido un tesoro, pero al abrirla descubren que contiene un Minotauro encadenado. La criatura, que tiene un cuerno roto y utiliza una Gran Espada, se libera y ataca a los ladrones. El grupo queda destruido y Kanu huye por el Calabozo; el Minotauro lo persigue hasta un callejón sin salida. Kanu intenta defenderse con una Espada Mágica, pero el arma se agota y se rompe. La conciencia de Kanu colapsa cuando el Minotauro lo alcanza. La narración señala que el ataque contra Ottar había sido planeado por una Diosa que vio una oportunidad, pero no la identifica por nombre en esta escena.",
        evidenceRefs: [
          sourceRef(4467, 4501, "Kanu presencia el combate de Ottar y el ataque planeado", CHAPTER_04_TITLE),
          sourceRef(4503, 4519, "Robo de la carga y contenido de la caja", CHAPTER_04_TITLE),
          sourceRef(4521, 4541, "El Minotauro se libera y ataca al grupo", CHAPTER_04_TITLE),
          sourceRef(4555, 4579, "Kanu presencia el ataque y huye", CHAPTER_04_TITLE),
          sourceRef(4581, 4637, "El Minotauro persigue a Kanu", CHAPTER_04_TITLE),
          sourceRef(4639, 4701, "Enfrentamiento final y colapso de Kanu", CHAPTER_04_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch04-s07",
        label: "Hestia actualiza el Estado de Bell",
        lineStart: 4703, lineEnd: 4824,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "En casa, Hestia rompe accidentalmente el asa de una taza y queda inquieta al ver a Bell prepararse para ir al Calabozo más temprano de lo habitual. No sabe explicar su presentimiento y le pide actualizar el Estado. Pregunta si Bell se lleva bien con su Ayudante y bromea con celos por Aiz. Bell se avergüenza y cambia de tema. Hestia explica que un entrenamiento puede generar experiencia si se realiza con concentración y esfuerzo, mientras que un juego o un trabajo ordinario no se convierten por sí mismos en puntos de experiencia. El Estado muestra a Bell todavía en nivel 1 y valores de Fuerza S 982, Resistencia S 900, Destreza S 988, Agilidad SS 1049 y Magia B 751. Bell se marcha antes de que Hestia termine de comunicarle todos los datos.",
        evidenceRefs: [
          sourceRef(4705, 4741, "Taza rota, presentimiento y actualización del Estado", CHAPTER_04_TITLE),
          sourceRef(4743, 4761, "Preguntas de Hestia y comentario sobre el crecimiento", CHAPTER_04_TITLE),
          sourceRef(4763, 4779, "Celos de Hestia y reacción de Bell", CHAPTER_04_TITLE),
          sourceRef(4781, 4793, "Explicación de Hestia sobre experiencia y entrenamiento", CHAPTER_04_TITLE),
          sourceRef(4795, 4823, "Salida de Bell y valores de su Estado", CHAPTER_04_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch04-s08",
        label: "Aiz parte a la expedición de la Familia Loki",
        lineStart: 4825, lineEnd: 4870,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Aiz se prepara en su habitación y revisa el mantenimiento de su estoque y su equipo. El texto indica que han pasado doce días desde que alcanzó el nivel 6. Ese día comienza la expedición de la Familia Loki hacia los pisos inferiores del Calabozo. Tiona y Bate la apuran y bromean con ella antes de partir.",
        evidenceRefs: [
          sourceRef(4827, 4849, "Preparación de Aiz y anuncio de la expedición", CHAPTER_04_TITLE),
          sourceRef(4851, 4869, "Importancia de la expedición y diálogo antes de salir", CHAPTER_04_TITLE)
        ]
      },
      {
        id: "dmr-065-v03-ch04-s09",
        label: "El Minotauro aparece en el noveno piso",
        lineStart: 4871, lineEnd: 5214,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell y Lili llegan temprano al Calabozo y avanzan por el noveno piso. Bell siente que alguien los observa, percibe que hay muy pocos monstruos y recuerda otra ocasión en que el Calabozo estuvo extrañamente tranquilo. Al dirigirse hacia el décimo piso escucha un rugido y aparece un Minotauro con una Gran Espada y un cuerno roto. Bell lo reconoce como el monstruo que temía y queda paralizado por el miedo. Lili intenta que huyan y, cuando el Minotauro ataca, se arroja para apartar a Bell y recibe una herida en la cabeza por los escombros. Bell logra levantarse para protegerla y utiliza Firebolt repetidamente. Las llamas hacen retroceder al Minotauro, pero no le provocan daños decisivos; el monstruo contraataca y Aiz interviene para salvar a Bell. El golpe lanza a Bell contra la pared y destruye su armadura ligera. Bell descubre que el Minotauro sigue prácticamente ileso. La última frase lo presenta reconociendo que no puede ganar; el resultado del combate queda fuera del capítulo.",
        evidenceRefs: [
          sourceRef(4873, 4927, "Entrada al noveno piso, sensación de ser observado y escasez de monstruos", CHAPTER_04_TITLE),
          sourceRef(4929, 4951, "Recuerdo de la calma y avance hacia el décimo piso", CHAPTER_04_TITLE),
          sourceRef(4955, 5035, "Rugido y aparición del Minotauro en el noveno piso", CHAPTER_04_TITLE),
          sourceRef(5037, 5059, "Miedo de Bell ante el Minotauro", CHAPTER_04_TITLE),
          sourceRef(5061, 5089, "Intervención de Lili y su herida", CHAPTER_04_TITLE),
          sourceRef(5091, 5137, "Bell protege a Lili y responde con Firebolt", CHAPTER_04_TITLE),
          sourceRef(5139, 5179, "El Minotauro resiste y Aiz salva a Bell", CHAPTER_04_TITLE),
          sourceRef(5181, 5213, "Daño a la armadura y cierre desesperado del capítulo", CHAPTER_04_TITLE)
        ]
      }
    ],
    entityCandidates: [
      { id: "v03-ch04-entity-aiz", name: "Aizu / Aizu-san / Aiz Wallenstein", category: "character-candidate-cross-reference", sourceRef: sourceRef(3823, 3849, "Anuncio público del nivel 6 de Aiz", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-tiona", name: "Tiona", category: "character-candidate", sourceRef: sourceRef(3609, 3621, "Tiona conversa con Aiz", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-bate", name: "Bate", category: "character-candidate-name-as-written-unresolved", sourceRef: sourceRef(3625, 3647, "Nombre escrito como Bate en el texto", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-tione", name: "Tione", category: "character-candidate", sourceRef: sourceRef(3629, 3647, "Tione interviene en la conversación", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-riviera", name: "Riviera", category: "character-candidate-name-as-written-unresolved", sourceRef: sourceRef(3651, 3677, "Nombre escrito como Riviera en la partida de ajedrez", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-finn", name: "Finn", category: "character-candidate", sourceRef: sourceRef(3663, 3679, "Finn juega al ajedrez y conversa con Aiz", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-bell", name: "Bell Cranel", category: "character-candidate-name-explicit", sourceRef: sourceRef(4813, 4819, "Nombre y nivel visibles durante la actualización", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-eina", name: "Eina Tulle", category: "character-candidate-name-explicit", sourceRef: sourceRef(4341, 4357, "Eina identifica su nombre completo", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-misha", name: "Misha", category: "character-candidate", sourceRef: sourceRef(4297, 4317, "Misha conversa con Eina en el Gremio", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-seal", name: "Seal-san", category: "character-candidate-name-as-written-unresolved", sourceRef: sourceRef(3895, 3917, "Encuentro de Bell con Seal-san", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-anya", name: "Anya-san", category: "character-candidate-name-as-written", sourceRef: sourceRef(3947, 3955, "Camarera que ordena a Bell lavar los platos", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-chloe", name: "Chloe-san", category: "character-candidate-name-as-written", sourceRef: sourceRef(3947, 3955, "Camarera que ordena a Bell lavar los platos", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-ryuu", name: "Ryuu-san", category: "character-candidate-cross-reference-pending", sourceRef: sourceRef(3971, 3999, "Ryuu ayuda a Bell y conversa con él", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-mia", name: "Mia-mama", category: "character-candidate-name-as-written", sourceRef: sourceRef(3935, 3945, "Mia-mama reprende a Seal por sus tareas", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-lili", name: "Lili / Hobbit Arde-san", category: "character-candidate-cross-reference", sourceRef: sourceRef(4397, 4403, "Eina menciona a Hobbit Arde-san", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-soma", name: "Soma", category: "deity-candidate", sourceRef: sourceRef(4387, 4395, "Posible intervención sobre la gestión de su Familia", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-freya", name: "Freya", category: "deity-candidate", sourceRef: sourceRef(4491, 4501, "Miembros de la Familia Freya y la Diosa asociada", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-ottar", name: "Ottar", category: "character-candidate-cross-reference", sourceRef: sourceRef(4491, 4519, "Ottar combate mientras roban su carga", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-kanu", name: "Kanu", category: "character-candidate-name-incomplete", sourceRef: sourceRef(4467, 4471, "Perspectiva inicial de Kanu", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-minotaur", name: "Minotauro de un cuerno", category: "creature-candidate-cross-chapter-link-pending", sourceRef: sourceRef(4515, 4519, "Minotauro encadenado dentro de la carga robada", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-loki-family", name: "Familia Loki", category: "organization-candidate", sourceRef: sourceRef(3605, 3607, "Sede de la Familia Loki", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-soma-family", name: "Familia Soma", category: "organization-candidate", sourceRef: sourceRef(4321, 4349, "Informe de Eina sobre la gestión de la Familia Soma", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: sourceRef(3825, 3835, "Tablón y sede del Gremio", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-hostess", name: "Señora de la Abundancia", category: "location-candidate", sourceRef: sourceRef(3901, 3905, "Bell llega a las inmediaciones de la taberna", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-orario", name: "Orario", category: "location-candidate", sourceRef: sourceRef(3887, 3891, "Recorrido de Bell por la ciudad", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-central-square", name: "Plaza Central", category: "location-candidate", sourceRef: sourceRef(3891, 3893, "Bell se desvía hacia la Plaza Central", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: sourceRef(3837, 3845, "Referencia a los Pisos Inferiores y al Jefe de Piso", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-floor-boss", name: "Jefe de Piso", category: "creature-rank-candidate", sourceRef: sourceRef(3837, 3849, "Enemigo derrotado por Aiz", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-lone-king", name: "Rey Solitario del Calabozo", category: "boss-candidate-name-as-written", sourceRef: sourceRef(3837, 3843, "Denominación del Jefe de Piso", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-level-six", name: "Nivel 6", category: "adventurer-level-candidate", sourceRef: sourceRef(3823, 3827, "Nivel anunciado para Aiz", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-level-one", name: "Nivel 1", category: "adventurer-level-candidate", sourceRef: sourceRef(4813, 4819, "Nivel de Bell durante la actualización", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-great-sword", name: "Gran Espada", category: "weapon-candidate", sourceRef: sourceRef(4515, 4519, "Arma del Minotauro dentro de la carga", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-magic-sword", name: "Espada Mágica", category: "weapon-candidate", sourceRef: sourceRef(4665, 4679, "Arma mágica usada por Kanu", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-undying-desire", name: "Deseo Inquebrantable", category: "skill-candidate", sourceRef: sourceRef(4759, 4763, "Habilidad mencionada durante la actualización", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-basic-abilities", name: "Habilidades Básicas", category: "status-category-candidate", sourceRef: sourceRef(4045, 4053, "Rangos de las Habilidades Básicas", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-experience-points", name: "Puntos de Experiencia", category: "progression-system-candidate", sourceRef: sourceRef(4035, 4065, "Experiencia de rango superior", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-grace", name: "Gracia", category: "divine-system-candidate", sourceRef: sourceRef(4043, 4049, "La Gracia y el aumento de nivel", CHAPTER_04_TITLE) },
      { id: "v03-ch04-entity-status-record", name: "Estado de Bell", category: "status-record-candidate", sourceRef: sourceRef(4813, 4823, "Registro de nivel y parámetros", CHAPTER_04_TITLE) }
    ],
    narrativeFindings: [
      { id: "v03-ch04-f01", category: "training-motivation", statement: "Aiz consulta a la Familia Loki sobre cómo entrenar a un Aventurero y reconoce que lleva seis días pensando en cómo formar a Bell; su perseverancia la motiva a buscar un método para responder a su esfuerzo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(3683, 3719, "Aiz pregunta sobre entrenamiento", CHAPTER_04_TITLE), sourceRef(3741, 3761, "Motivo interior de Aiz", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f02", category: "loki-family-boundary", statement: "Finn comprende que Aiz está ayudando a alguien de otra facción y le permite continuar si mantiene la discreción; advierte que no debe exponer a la Familia Loki al peligro. El diálogo no revela a Finn la identidad de Bell.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(3763, 3793, "Secreto de Aiz y condición de Finn", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f03", category: "aiz-level-up", statement: "El Gremio publica que Aiz Wallenstein ha alcanzado el nivel 6 después de derrotar por sí sola a un Jefe de Piso de los Pisos Inferiores.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(3823, 3849, "Anuncio del nivel 6 y explicación de Eina", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f04", category: "bell-emotional-response", statement: "Bell se desanima al constatar la distancia entre él y Aiz. Recuerda que no pudo intervenir en la lucha del callejón y se pregunta si podrá alcanzarla.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(3831, 3835, "Reacción al anuncio", CHAPTER_04_TITLE), sourceRef(3853, 3867, "Reflexión sobre la distancia", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f05", category: "seal-meeting", statement: "Seal-san alcanza a Bell cerca de la Señora de la Abundancia, toma su mano y expresa que quería verlo. La escena no define por sí sola una relación formal.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(3895, 3917, "Encuentro y palabras de Seal-san", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f06", category: "level-up-requirements", statement: "Ryuu explica que un aumento de nivel exige una hazaña y experiencia de rango superior, por ejemplo al vencer a un enemigo más fuerte, y vincula la elegibilidad con las Habilidades Básicas. Se conserva como explicación de Ryuu en esta conversación.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4011, 4053, "Explicación de Ryuu sobre hazañas y requisitos", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f07", category: "party-and-experience", statement: "Ryuu aconseja formar equipo para enfrentar enemigos más fuertes: la cooperación permite compensar limitaciones individuales, aunque los puntos de experiencia obtenidos se reparten.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4055, 4067, "Equipo, cooperación y reparto de experiencia", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f08", category: "meaning-of-adventure", statement: "Ryuu pide a Bell que no aparte la vista de su aventura ni del significado de esa aventura; presenta el consejo como una opinión personal.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4077, 4105, "Consejo de Ryuu y matización posterior", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f09", category: "seal-concern", statement: "Seal-san expresa que teme por Bell y le pide que no se fuerce. Como persona ajena a la vida de Aventurero, no sabe qué consejo dar, pero espera que Bell siga pudiendo regresar y aceptar el almuerzo que ella prepara.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4141, 4173, "Advertencia de Seal-san y significado del almuerzo", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f10", category: "contrasting-advice", statement: "Bell reconoce la tensión entre el consejo de Ryuu y la preocupación expresada por Seal y Eina. El conflicto permanece abierto en el capítulo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4177, 4191, "Bell compara los dos consejos", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f11", category: "training-completion", statement: "Al amanecer, Bell demuestra la defensa aprendida y Aiz declara terminado el entrenamiento de una semana. Ambos se agradecen y se despiden.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4195, 4243, "Demostración final y fin del entrenamiento", CHAPTER_04_TITLE), sourceRef(4245, 4287, "Despedida y promesa de Bell", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f12", category: "guild-report-and-bias", statement: "Eina prepara un informe para revisar la gestión de la Familia Soma y reconoce que su preocupación personal por Bell y Lili compromete la neutralidad que debe mantener como empleada del Gremio.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4321, 4355, "Informe sobre Soma y conflicto de neutralidad", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f13", category: "soma-consequences", statement: "Eina considera que, si la Familia Soma ignora la advertencia, podría recibir sanciones graves, incluso la expulsión de Orario. Son posibilidades, no una sanción ya aplicada.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4387, 4395, "Posibles consecuencias del informe", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f14", category: "lili-flower-shop-testimony", statement: "Los propietarios de la tienda de flores cuentan a Eina que encontraron dinero frente al local después de la expulsión de Lili y que deseaban disculparse. Eina decide no transmitir la disculpa porque considera que corresponde a las partes hacerlo directamente.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4397, 4403, "Testimonio de la tienda de flores", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f15", category: "ottar-cargo-theft", statement: "Kanu y sus compañeros aprovechan una batalla en la que Ottar está ocupado para robar una carga que él protegía. Al abrirla descubren que contiene un Minotauro capturado y encadenado.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4491, 4519, "Batalla de Ottar, robo y contenido de la carga", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f16", category: "minotaur-escape", statement: "El Minotauro de la carga se libera, tiene un cuerno roto y utiliza una Gran Espada. Ataca a los ladrones y persigue a Kanu; la conciencia de Kanu colapsa cuando la criatura lo alcanza. La Diosa que planeó el ataque contra Ottar no queda nombrada en esta escena.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4521, 4579, "Liberación del Minotauro y huida de Kanu", CHAPTER_04_TITLE), sourceRef(4581, 4701, "Persecución y colapso de Kanu", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f17", category: "hestia-omen-and-status-update", statement: "Hestia rompe el asa de una taza y queda inquieta al ver a Bell prepararse para entrar temprano al Calabozo. No sabe explicar el presentimiento y le pide actualizar su Estado. La taza rota no se confirma como señal sobrenatural.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4705, 4741, "Taza rota y actualización del Estado", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f18", category: "bell-status-snapshot", statement: "El Estado de Bell sigue en nivel 1 y muestra Fuerza S 982, Resistencia S 900, Destreza S 988, Agilidad SS 1049 y Magia B 751. Bell sale antes de que Hestia termine de comunicarle todos los datos.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4795, 4823, "Valores del Estado de Bell", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f19", category: "training-experience", statement: "Hestia explica que el entrenamiento puede aportar puntos de experiencia si se realiza con concentración y esfuerzo, mientras que un juego o trabajo ordinario no se convierten por sí mismos en experiencia.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4777, 4793, "Explicación de Hestia sobre experiencia y entrenamiento", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f20", category: "aiz-expedition", statement: "Aiz alcanzó el nivel 6 doce días antes y se prepara para la expedición de la Familia Loki hacia los pisos inferiores del Calabozo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4827, 4851, "Fecha relativa del ascenso y preparación para la expedición", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f21", category: "dungeon-quiet-and-presence", statement: "Bell y Lili encuentran pocos monstruos en el noveno piso. Bell siente una mirada, pero no identifica a quien los observa.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4873, 4927, "Sensación de ser observado y ausencia de monstruos", CHAPTER_04_TITLE), sourceRef(4929, 4951, "Recuerdo de la calma y avance hacia el décimo piso", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f22", category: "minotaur-bell-confrontation", statement: "En el noveno piso aparece un Minotauro con un cuerno roto y una Gran Espada. Bell reconoce al monstruo que teme y queda paralizado. La descripción coincide con la criatura de la carga robada a Ottar y con el desafío preparado en el Capítulo 02, pero el vínculo se conserva pendiente de aprobación humana.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(4955, 5035, "Aparición del Minotauro y reacción de Bell", CHAPTER_04_TITLE), sourceRef(5037, 5059, "Miedo de Bell ante el monstruo", CHAPTER_04_TITLE)] },
      { id: "v03-ch04-f23", category: "lili-firebolt-and-aiz-intervention", statement: "Lili aparta a Bell del primer golpe y resulta herida. Bell usa Firebolt repetidamente, pero el Minotauro resiste; Aiz interviene para salvar a Bell. La armadura de Bell queda destruida y el capítulo termina con su reconocimiento de que no puede ganar.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [sourceRef(5061, 5089, "Intervención de Lili y su herida", CHAPTER_04_TITLE), sourceRef(5091, 5137, "Firebolt repetido", CHAPTER_04_TITLE), sourceRef(5139, 5211, "Intervención de Aiz y cierre del capítulo", CHAPTER_04_TITLE)] }
    ],
    openQuestions: [
      "Obtener aprobación humana de los veintitrés hallazgos antes de crear afirmaciones de canon o fichas definitivas.",
      "Mantener Bate y Riviera como grafías del Markdown sin normalizarlas automáticamente.",
      "Mantener Seal-san, Anya-san, Chloe-san y Mia-mama según la denominación de origen, sin resolver identidades por fuentes externas.",
      "No inferir el piso o el nombre del Jefe de Piso derrotado por Aiz más allá de lo indicado en el anuncio.",
      "Atribuir a Ryuu, y no a una regla universal ampliada, la explicación sobre hazañas, experiencia y rango de Habilidades Básicas.",
      "No convertir la recomendación de Ryuu sobre equipos y reparto de experiencia en afirmaciones que excedan la conversación.",
      "El informe de Eina es una propuesta; las sanciones descritas son posibles, no hechos consumados.",
      "No identificar a la Diosa que planeó el ataque contra Ottar: el pasaje no la nombra expresamente.",
      "La carga robada contiene un Minotauro encadenado y luego aparece otro Minotauro con un cuerno roto en el noveno piso. La continuidad parece probable, pero requiere aprobación humana.",
      "Mantener pendiente la relación de esa criatura con el Minotauro preparado por Ottar en el Capítulo 02.",
      "La taza rota y el presentimiento de Hestia no se convierten en señal sobrenatural confirmada.",
      "El Estado de Bell es una instantánea del punto narrativo, no una ficha atemporal.",
      "No inferir quién observa a Bell y Lili al entrar al Calabozo.",
      "No inferir el desenlace posterior del combate ni el estado final de Lili: la fuente del capítulo termina en la línea 5214.",
      "No trasladar hallazgos a fichas, Atlas, cronología ni Continuity Guard hasta la aprobación humana."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  const CHAPTER_05 = Object.freeze({
  "id": "dmr-065-v03-ch05",
  "volumeId": "v03",
  "chapterNumber": 5,
  "title": "Capítulo 05 - El Deseo de un Héroe",
  "lineStart": 5215,
  "lineEnd": 7267,
  "status": "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
  "sourceRef": {
    "volumeId": "v03",
    "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
    "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
    "lineStart": 5215,
    "lineEnd": 7267,
    "chapter": "Capítulo 05 - El Deseo de un Héroe",
    "sectionPath": [
      "Capítulo 05 - El Deseo de un Héroe",
      "Capítulo completo, epílogo y notas finales"
    ]
  },
  "summary": "La expedición de la Familia Loki avanza por el Calabozo con apoyo de herreros de la Familia Hefesto. Cuatro Aventureros informan de un Minotauro en el noveno piso. Finn sospecha una intervención divina y Aiz corre hacia allí. Bell recuerda a su abuelo y pasa del miedo paralizante a elegir enfrentar al monstruo para proteger a Lili. Lili busca ayuda y guía a Aiz hasta él. Bell decide no permitir que lo salven de nuevo. La Familia Loki observa el combate; Tiona lo compara con Argonauta. Freya ve el deseo de Bell mediante el Espejo de Dios. Bell usa su agilidad y las técnicas aprendidas de Aiz; combina la Daga de Hestia, la Gran Espada arrebatada al Minotauro y Firebolt para derrotarlo. Aiz identifica su nombre como Bell Cranel. El interludio registra 3001 monstruos derrotados y el ascenso a nivel 2 tres días antes, tras aproximadamente un mes. El epílogo vuelve a un recuerdo de su abuelo y termina con Hestia felicitándolo en Babel.",
  "segments": [
    {
      "id": "dmr-065-v03-ch05-s1",
      "label": "La expedición de Loki y el aviso del Minotauro",
      "lineStart": 5215,
      "lineEnd": 5474,
      "mappingStatus": "VERIFIED_UNIT_START",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "El capítulo explica el tamaño creciente del Calabozo y la división de fuerzas en las expediciones. La Familia Loki avanza con apoyo de herreros de la Familia Hefesto. Cuatro Aventureros huyen e informan de un Minotauro en el noveno piso, con una Gran Espada y enfrentándose a un chico de cabello blanco. Finn sospecha una intervención divina. Aiz corre hacia allí; Finn la sigue con Riviera y delega el mando del resto a Raul para continuar al piso 18.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5217,
          "lineEnd": 5231,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Tamaño del Calabozo y división de la expedición"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5233,
          "lineEnd": 5257,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Equipo de avanzada y herreros de Hefesto"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5259,
          "lineEnd": 5313,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Conversación de Aiz, Tiona, Tione, Bate y Riviera"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5315,
          "lineEnd": 5331,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Reflexión de Aiz sobre Bell"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5333,
          "lineEnd": 5355,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "La expedición detiene su marcha"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5357,
          "lineEnd": 5399,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Aventureros informan del Minotauro"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5401,
          "lineEnd": 5431,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Relato del chico de cabello blanco y sospecha de Finn"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5433,
          "lineEnd": 5473,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Aiz parte y Finn delega en Raul"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v03-ch05-s2",
      "label": "Bell recuerda a su abuelo y decide no quedarse inmóvil",
      "lineStart": 5475,
      "lineEnd": 6056,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Bell recuerda a su abuelo, que lo cuidó tras perder a sus padres y le contaba historias de héroes. Le enseñó que huir o pedir ayuda no es vergonzoso, pero quedarse inmóvil sin decidir sí lo es. Bell permanece paralizado y recibe ataques. Pide a Lili que escape; ella finalmente corre. Bell entiende que si el Minotauro sale de la habitación podría perseguirla, por lo que decide quedarse. Combate con la Baselard usando su agilidad y técnicas aprendidas, pero el monstruo atraviesa su brazal con el cuerno y lo arroja al suelo. Aiz llega, se interpone, lo consuela y promete salvarlo. Bell se levanta y declara que no permitirá que ella vuelva a salvarlo.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5477,
          "lineEnd": 5529,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Recuerdos y enseñanzas del abuelo"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5531,
          "lineEnd": 5579,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Parálisis y primeras maniobras"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5581,
          "lineEnd": 5650,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Ataques del Minotauro y necesidad de escapar"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5651,
          "lineEnd": 5687,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell pide a Lili huir"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5689,
          "lineEnd": 5711,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell decide contener al monstruo"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5713,
          "lineEnd": 5795,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell combate y el Minotauro usa el cuerno"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5797,
          "lineEnd": 5850,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell es arrojado por el aire"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5851,
          "lineEnd": 5919,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell queda tendido y Aiz aparece"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5921,
          "lineEnd": 5991,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Aiz promete salvarlo y Bell reacciona"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5993,
          "lineEnd": 6055,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell se levanta y reclama su propia aventura"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v03-ch05-s3",
      "label": "Lili consigue ayuda y la Familia Loki observa a Bell",
      "lineStart": 6057,
      "lineEnd": 6322,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Bate y los miembros de Loki observan que Bell decide luchar. Tiona quiere intervenir, mientras Bate sostiene que deben respetar su decisión. Lili llega herida, sin su transformación, y suplica que salven a Bell. Riviera la cura. El texto aclara que Lili corrió para encontrar a Aiz y guiarla al noveno piso. Bate decide avanzar, aunque niega que lo haga por simpatía. La Familia Loki ve a Bell sostener un combate real. Finn recuerda que era un novato hacía aproximadamente un mes y Tiona compara la escena con el mito de Argonauta.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6059,
          "lineEnd": 6097,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell inicia el combate y Bate recuerda el encuentro anterior"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6099,
          "lineEnd": 6125,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Debate sobre intervenir y súplica de Lili"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6127,
          "lineEnd": 6137,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Riviera cura a Lili y se explica cómo encontró a Aiz"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6139,
          "lineEnd": 6177,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bate decide avanzar"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6179,
          "lineEnd": 6255,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "La Familia Loki observa el crecimiento de Bell"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6257,
          "lineEnd": 6321,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Reacción de Loki y mito de Argonauta"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v03-ch05-s4",
      "label": "Bell formula por primera vez su deseo de ser un héroe",
      "lineStart": 6323,
      "lineEnd": 6354,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "En medio del combate, Bell siente que su cuerpo y su mente se aclaran. Por primera vez formula desde lo profundo de su corazón el deseo de convertirse en un héroe capaz de derrotar al Minotauro que tiene delante.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6325,
          "lineEnd": 6349,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell reconoce su deseo de convertirse en héroe"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6351,
          "lineEnd": 6353,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Repetición explícita del deseo"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v03-ch05-s5",
      "label": "Freya observa el alma de Bell mediante el Espejo de Dios",
      "lineStart": 6355,
      "lineEnd": 6400,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Freya observa la batalla mediante el Espejo de Dios. La narración explica que permite ver lugares distantes del Mundo Inferior desde el Cielo y que su uso privado está prohibido. Freya abre un canal bajo condiciones excepcionales y percibe el brillo del alma de Bell, que interpreta como deseo puro de convertirse en héroe. El texto habla de posibilidades, pero no establece una habilidad concreta.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6357,
          "lineEnd": 6373,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Freya observa y explicación del Espejo"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6375,
          "lineEnd": 6385,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Freya abre el canal"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6387,
          "lineEnd": 6399,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Brillo del alma de Bell"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v03-ch05-s6",
      "label": "Bell aprovecha su agilidad y la técnica aprendida para equilibrar el combate",
      "lineStart": 6401,
      "lineEnd": 6992,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Bell evita los ataques leyendo los movimientos musculares del Minotauro y anticipando la dirección de la Gran Espada. Utiliza la técnica defensiva de Aiz para desviar el arma. La Daga de Hestia permite defenderse, pero la Baselard apenas hiere. Firebolt obliga al Minotauro a retroceder, aunque no le causa daño decisivo. Cuando la Baselard se rompe, Bell arroja sus restos para distraer al monstruo, hiere su muñeca con la Daga de Hestia y lo desarma. Toma la Gran Espada, combina el arma con Firebolt a corta distancia y logra herir gravemente al Minotauro antes del asalto final.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6403,
          "lineEnd": 6449,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Lectura de movimientos y evasión"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6451,
          "lineEnd": 6473,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Técnica defensiva de Aiz"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6475,
          "lineEnd": 6507,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Resistencia y brecha de nivel"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6509,
          "lineEnd": 6533,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Lili observa y Bell anticipa al monstruo"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6535,
          "lineEnd": 6579,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Firebolt y sus límites"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6581,
          "lineEnd": 6615,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell queda a la defensiva y pierde la Baselard"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6617,
          "lineEnd": 6675,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Distracción, herida y desarme"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6677,
          "lineEnd": 6719,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell toma la Gran Espada y combina magia"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6721,
          "lineEnd": 6775,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell hiere al Minotauro"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6777,
          "lineEnd": 6991,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Contienda final y rotura del arma"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v03-ch05-s7",
      "label": "Bell derrota al Minotauro y revela su nombre",
      "lineStart": 6993,
      "lineEnd": 7134,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Tras la explosión final, los miembros de Loki quedan atónitos ante la victoria. Bell permanece inmóvil de pie por el esfuerzo. Riviera examina su Texto Sagrado y Aiz afirma que las Habilidades Básicas que puede leer están en rango S; también aparece un valor SS observado por Riviera, pero no hay tabla completa y Magia está parcialmente cubierta. Finn pregunta por el nombre y Aiz lo pronuncia: Bell Cranel.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6995,
          "lineEnd": 7019,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Reacción tras la victoria"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7021,
          "lineEnd": 7049,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Lili llega y Bate pregunta por el Estado"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7051,
          "lineEnd": 7087,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Riviera lee el Texto Sagrado y ve rangos S y SS"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7089,
          "lineEnd": 7133,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Aiz dice Bell Cranel"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v03-ch05-s8",
      "label": "Resumen del ascenso a nivel 2 y recuerdo del abuelo",
      "lineStart": 7135,
      "lineEnd": 7226,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Un interludio indica que el proceso tomó aproximadamente un mes, que fueron derrotados 3001 monstruos y que tres días antes Bell alcanzó el nivel 2, convirtiéndose en el conejo más rápido del mundo. El epílogo recuerda a Bell de niño cuando su abuelo lo sostiene después de que un Goblin lo hiere. El abuelo le dice que no perdió y que puede aspirar a algo más grande. Bell recuerda que quería hacerlo sentirse orgulloso; el consejo final es avanzar por la persona que ama o por quien se siente atraído, no para complacerlo.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7137,
          "lineEnd": 7141,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Resumen del ascenso a nivel 2"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7145,
          "lineEnd": 7175,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Epílogo y recuerdo infantil"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7177,
          "lineEnd": 7225,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Deseo de Bell y consejo final"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v03-ch05-s9",
      "label": "Hestia felicita a Bell en Babel",
      "lineStart": 7227,
      "lineEnd": 7267,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Hestia pregunta qué sueño tuvo Bell mientras observa sus lágrimas. Bell duerme en el centro de tratamiento de Babel; el texto indica que fue llevado allí por Aiz y que Lili está presente. Hestia le limpia las lágrimas, lo felicita y besa su frente. Al mirar el Texto Sagrado declara que esta es la primera página. El segmento conserva imágenes Base64 y las notas al pie finales sin extraer datos adicionales.",
      "evidenceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7229,
          "lineEnd": 7247,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell duerme en Babel y Hestia lo felicita"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7249,
          "lineEnd": 7255,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "La primera página e imágenes"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7257,
          "lineEnd": 7267,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Notas al pie originales"
          ]
        }
      ]
    }
  ],
  "entityCandidates": [
    {
      "id": "v03-ch05-entity-aiz",
      "name": "Aizu / Aiz Wallenstein",
      "category": "character-candidate-cross-reference",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5259,
        "lineEnd": 5271,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Aiz en la expedición"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-tiona",
      "name": "Tiona / Tiona Hiryute",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5233,
        "lineEnd": 5245,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Tiona conversa"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-tione",
      "name": "Tione",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5233,
        "lineEnd": 5245,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Tione conversa"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-bate",
      "name": "Bate",
      "category": "character-candidate-name-as-written-unresolved",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5275,
        "lineEnd": 5295,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Grafía Bate"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-finn",
      "name": "Finn / Finn Deimne",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5243,
        "lineEnd": 5249,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Finn dirige la avanzada"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-riviera",
      "name": "Riviera",
      "category": "character-candidate-name-as-written-unresolved",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5245,
        "lineEnd": 5251,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Grafía Riviera"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-raul",
      "name": "Raul",
      "category": "character-candidate-name-as-written",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5455,
        "lineEnd": 5461,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Finn entrega el mando"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-bell",
      "name": "Bell / Bell Cranel",
      "category": "character-candidate-explicit",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 7117,
        "lineEnd": 7133,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Aiz pronuncia su nombre"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-lili",
      "name": "Lili / Hobbit-chan",
      "category": "character-candidate-cross-reference",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6111,
        "lineEnd": 6137,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Lili pide ayuda"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-hestia",
      "name": "Hestia",
      "category": "deity-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 7229,
        "lineEnd": 7247,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Hestia en Babel"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-freya",
      "name": "Freya",
      "category": "deity-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6359,
        "lineEnd": 6385,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Freya observa la batalla"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-ottar",
      "name": "Ottar",
      "category": "character-candidate-cross-reference",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6881,
        "lineEnd": 6889,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Gran Espada usada por Ottar"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-hephaestus",
      "name": "Hefesto / Hephaestus",
      "category": "deity-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5247,
        "lineEnd": 5253,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Diosa Hefesto"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-grandfather",
      "name": "Abuelo de Bell",
      "category": "character-candidate-unnamed",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5477,
        "lineEnd": 5509,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Bell recuerda a su abuelo"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-argonauta",
      "name": "Argonauta",
      "category": "mythic-hero-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6291,
        "lineEnd": 6313,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Mito recordado por Tiona"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-minotaur",
      "name": "Minotauro",
      "category": "monster-candidate-cross-reference",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5383,
        "lineEnd": 5417,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Aventureros informan del Minotauro"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-goblin",
      "name": "Goblin",
      "category": "monster-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5499,
        "lineEnd": 5505,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Recuerdo del Goblin"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-killer-ants",
      "name": "Hormigas Asesinas",
      "category": "monster-group-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5369,
        "lineEnd": 5377,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Mención de Hormigas Asesinas"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-loki-family",
      "name": "Familia Loki",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5231,
        "lineEnd": 5245,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Expedición Loki"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-hephaestus-family",
      "name": "Familia Hefesto",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5247,
        "lineEnd": 5259,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Herreros de Hefesto"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-hestia-family",
      "name": "Familia Hestia",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 7231,
        "lineEnd": 7235,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Bell pertenece a la Familia"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-smiths",
      "name": "Herreros de la Familia Hefesto",
      "category": "support-group-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5247,
        "lineEnd": 5257,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Apoyo de herrería"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-expedition",
      "name": "Expedición de la Familia Loki",
      "category": "event-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5229,
        "lineEnd": 5235,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "División de fuerzas"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-four-adventurers",
      "name": "Grupo de cuatro Aventureros",
      "category": "unnamed-group-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5343,
        "lineEnd": 5367,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Grupo que informa del Minotauro"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-advance-party",
      "name": "Equipo de avanzada de Loki",
      "category": "group-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5243,
        "lineEnd": 5249,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Equipo de Finn"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-orario",
      "name": "Orario",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5217,
        "lineEnd": 5221,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Comparación de tamaño"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-dungeon",
      "name": "Calabozo",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5217,
        "lineEnd": 5225,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Geometría de pisos"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-babel",
      "name": "Babel",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 7231,
        "lineEnd": 7235,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Centro de tratamiento"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-upper-floors",
      "name": "Pisos Superiores",
      "category": "dungeon-region-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5383,
        "lineEnd": 5399,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Minotauro en pisos superiores"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-middle-floors",
      "name": "Pisos Intermedios",
      "category": "dungeon-region-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6491,
        "lineEnd": 6493,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Minotauro en pisos intermedios"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-lower-floors",
      "name": "Pisos Inferiores",
      "category": "dungeon-region-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5223,
        "lineEnd": 5229,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Expedición a pisos inferiores"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-floor-1",
      "name": "Primer piso",
      "category": "dungeon-floor-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5223,
        "lineEnd": 5227,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Tamaño del primer piso"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-floor-5",
      "name": "Quinto piso",
      "category": "dungeon-floor-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5217,
        "lineEnd": 5221,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Tamaño del quinto piso"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-floor-7",
      "name": "Séptimo piso",
      "category": "dungeon-floor-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5243,
        "lineEnd": 5245,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Avanzada al séptimo piso"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-floor-9",
      "name": "Noveno piso",
      "category": "dungeon-floor-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5443,
        "lineEnd": 5449,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Minotauro en el noveno piso"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-floor-18",
      "name": "Piso 18",
      "category": "dungeon-floor-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5455,
        "lineEnd": 5461,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Destino de la expedición"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-floor-40",
      "name": "Piso 40",
      "category": "dungeon-floor-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5217,
        "lineEnd": 5221,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Tamaño del piso 40"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-hestia-dagger",
      "name": "Daga de Hestia",
      "category": "weapon-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6453,
        "lineEnd": 6471,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Daga de Hestia"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-baselard",
      "name": "Baselard",
      "category": "weapon-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5703,
        "lineEnd": 5721,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Baselard"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-great-sword",
      "name": "Gran Espada",
      "category": "weapon-candidate-cross-reference",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 5411,
        "lineEnd": 5417,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Arma del Minotauro"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-sacred-text",
      "name": "Texto Sagrado",
      "category": "status-record-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 7031,
        "lineEnd": 7049,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Texto Sagrado"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-divine-mirror",
      "name": "Espejo de Dios",
      "category": "divine-tool-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6367,
        "lineEnd": 6379,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Espejo de Dios"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-divine-power",
      "name": "Poder de Dios",
      "category": "divine-system-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6367,
        "lineEnd": 6373,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Poder divino"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-grace",
      "name": "Gracia",
      "category": "divine-system-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 7111,
        "lineEnd": 7115,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Gracia"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-magic-stone",
      "name": "Piedra Mágica",
      "category": "monster-drop-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6981,
        "lineEnd": 6991,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Piedra Mágica"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-firebolt",
      "name": "Firebolt",
      "category": "magic-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6541,
        "lineEnd": 6579,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Firebolt"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-basic-abilities",
      "name": "Habilidades Básicas",
      "category": "status-category-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 7071,
        "lineEnd": 7087,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Habilidades Básicas"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-level-1",
      "name": "Nivel 1",
      "category": "adventurer-level-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 6091,
        "lineEnd": 6093,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Bell en nivel 1"
        ]
      }
    },
    {
      "id": "v03-ch05-entity-level-2",
      "name": "Nivel 2",
      "category": "adventurer-level-candidate",
      "sourceRef": {
        "volumeId": "v03",
        "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
        "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
        "lineStart": 7137,
        "lineEnd": 7141,
        "chapter": "Capítulo 05 - El Deseo de un Héroe",
        "sectionPath": [
          "Capítulo 05 - El Deseo de un Héroe",
          "Bell alcanza nivel 2"
        ]
      }
    }
  ],
  "narrativeFindings": [
    {
      "id": "v03-ch05-f01",
      "category": "expedition-structure",
      "statement": "La expedición de la Familia Loki divide sus fuerzas para desplazarse por el Calabozo, cuyos pisos y habitaciones limitan el movimiento de grupos grandes.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5217,
          "lineEnd": 5231,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Tamaño del Calabozo y organización"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f02",
      "category": "hephaestus-smith-support",
      "statement": "Herreros de la Familia Hefesto acompañan la expedición para reparar armas y evitar cargar repuestos.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5233,
          "lineEnd": 5257,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Herreros y logística de armas"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f03",
      "category": "aiz-thoughts-and-bate",
      "statement": "Aiz recuerda a Bell cuando Bate habla despectivamente de los débiles y del valor propio.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5275,
          "lineEnd": 5331,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Conversación de Loki y reflexión de Aiz"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f04",
      "category": "minotaur-upper-floor-report",
      "statement": "Cuatro Aventureros informan que un Minotauro apareció en el noveno piso con una Gran Espada y luchando contra un chico de cabello blanco. Es un testimonio atribuido.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5357,
          "lineEnd": 5399,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Relato de los Aventureros"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5405,
          "lineEnd": 5427,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Descripción del chico y preguntas de Finn"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f05",
      "category": "aiz-and-finn-response",
      "statement": "Finn sospecha una intervención divina. Aiz corre al noveno piso; Finn la sigue con Riviera y delega el resto de la expedición a Raul para continuar al piso 18.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5425,
          "lineEnd": 5473,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Sospecha, partida y delegación"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f06",
      "category": "grandfather-hero-ethic",
      "statement": "Bell recuerda que su abuelo fue su primer modelo de héroe y le enseñó que huir o pedir ayuda no es vergonzoso; quedarse inmóvil sin decidir sí lo es.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5477,
          "lineEnd": 5529,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Recuerdos del abuelo"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f07",
      "category": "bell-fear-and-survival",
      "statement": "Bell queda paralizado por el miedo y evade ataques. Comprende que no podrá sobrevivir indefinidamente sin cambiar su actitud.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5531,
          "lineEnd": 5579,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Parálisis y evasión"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5581,
          "lineEnd": 5650,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Ataques y necesidad de escapar"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f08",
      "category": "lili-escape-decision",
      "statement": "Bell pide a Lili que huya porque su presencia dificulta su escape. Lili se resiste inicialmente, pero finalmente corre.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5651,
          "lineEnd": 5687,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell pide a Lili huir"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f09",
      "category": "bell-protects-lili",
      "statement": "Bell comprende que el Minotauro podría perseguir a Lili si él escapa y decide quedarse para contenerlo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5689,
          "lineEnd": 5711,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell decide no escapar"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f10",
      "category": "bell-agility-and-technique",
      "statement": "Bell usa su agilidad y las técnicas aprendidas de Aiz para desviar los ataques, pero el Minotauro mantiene una ventaja enorme de fuerza.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5713,
          "lineEnd": 5795,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell combate y recibe el ataque del cuerno"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f11",
      "category": "minotaur-injury",
      "statement": "El Minotauro atraviesa el brazal de Bell con su cuerno, lo levanta y lo arroja al suelo. Bell queda lesionado y apenas puede moverse.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5791,
          "lineEnd": 5850,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "El Minotauro hiere a Bell"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5851,
          "lineEnd": 5889,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell queda tendido"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f12",
      "category": "aiz-rescue-and-bell-choice",
      "statement": "Aiz llega, se interpone, reconoce el esfuerzo de Bell y promete salvarlo. Bell se levanta y declara que no permitirá que Aiz vuelva a salvarlo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5891,
          "lineEnd": 5959,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Aiz consuela a Bell"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 5961,
          "lineEnd": 6055,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell decide luchar"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f13",
      "category": "lili-finds-help",
      "statement": "Lili no abandona a Bell: encuentra a Aiz y la guía al noveno piso. Riviera cura sus heridas.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6107,
          "lineEnd": 6137,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Lili pide ayuda y guía a Aiz"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f14",
      "category": "bate-moral-conflict",
      "statement": "Bate primero rechaza intervenir y después avanza para no convertirse en alguien que aplasta a una persona más débil.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6099,
          "lineEnd": 6105,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Debate sobre intervenir"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6139,
          "lineEnd": 6161,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bate cambia de postura"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f15",
      "category": "bell-observed-growth",
      "statement": "La Familia Loki observa que Bell cambió mucho desde que Bate lo vio como novato aproximadamente un mes antes.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6171,
          "lineEnd": 6255,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "La Familia Loki observa el combate"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f16",
      "category": "argonauta-parallel",
      "statement": "Tiona compara la lucha con el mito de Argonauta. Es una interpretación de Tiona, no una identidad de Bell.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6291,
          "lineEnd": 6321,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Tiona recuerda Argonauta"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f17",
      "category": "bell-first-hero-desire",
      "statement": "Bell expresa por primera vez que quiere convertirse en un héroe capaz de derrotar al Minotauro.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6325,
          "lineEnd": 6353,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Deseo de Bell"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f18",
      "category": "freya-divine-mirror",
      "statement": "Freya observa la batalla mediante el Espejo de Dios, cuyo uso privado está prohibido, y abre un canal bajo condiciones excepcionales.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6359,
          "lineEnd": 6379,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Freya usa el Espejo"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f19",
      "category": "bell-soul-and-potential",
      "statement": "Freya percibe que el alma de Bell brilla por un deseo puro de convertirse en héroe. No se nombra una habilidad nueva.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6381,
          "lineEnd": 6400,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Brillo del alma de Bell"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f20",
      "category": "aiz-technique-in-combat",
      "statement": "Bell lee los movimientos del Minotauro y utiliza la técnica defensiva de Aiz para desviar la Gran Espada.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6403,
          "lineEnd": 6449,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Lectura de movimientos"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6451,
          "lineEnd": 6473,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Técnica de Aiz"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f21",
      "category": "minotaur-durability-and-firebolt",
      "statement": "La Daga de Hestia le permite defenderse, pero la Baselard apenas hiere. Firebolt causa quemaduras y retroceso, no daño decisivo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6475,
          "lineEnd": 6507,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Resistencia del Minotauro"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6535,
          "lineEnd": 6579,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Límites de Firebolt"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f22",
      "category": "bell-disarms-minotaur",
      "statement": "Bell arroja los restos de la Baselard para distraer al Minotauro, hiere su muñeca con la Daga de Hestia, lo desarma y toma la Gran Espada.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6601,
          "lineEnd": 6675,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Distracción y desarme"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6677,
          "lineEnd": 6693,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell toma la Gran Espada"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f23",
      "category": "bell-final-sword-duel",
      "statement": "Bell combina Firebolt a corta distancia con golpes de la Gran Espada y logra herir al Minotauro antes de la contienda final.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6695,
          "lineEnd": 6775,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Ataques combinados"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6777,
          "lineEnd": 6829,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Duelo final"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f24",
      "category": "great-sword-break-and-hidden-dagger",
      "statement": "La Gran Espada se rompe tras el uso de Ottar y el Minotauro. Bell usa la Daga de Hestia oculta y canaliza Firebolt dentro del cuerpo del monstruo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6833,
          "lineEnd": 6919,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Rotura de la Gran Espada"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6921,
          "lineEnd": 6991,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Daga oculta y ataque decisivo"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f25",
      "category": "minotaur-defeat-and-magic-stone",
      "statement": "El disparo final de Firebolt destruye la parte superior del Minotauro y una Piedra Mágica cae al suelo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6967,
          "lineEnd": 6991,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Disparo final y Piedra Mágica"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f26",
      "category": "bell-status-and-name",
      "statement": "Tras la victoria, Bell queda inmóvil por el esfuerzo. Aiz afirma que las Habilidades Básicas que puede leer están en rango S; también aparece un valor SS observado por Riviera, pero la tabla no es completa. Aiz pronuncia el nombre Bell Cranel.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 6995,
          "lineEnd": 7049,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Reacción y Texto Sagrado"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7051,
          "lineEnd": 7087,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Rangos S y SS"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7089,
          "lineEnd": 7133,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Nombre de Bell"
          ]
        }
      ]
    },
    {
      "id": "v03-ch05-f27",
      "category": "level-up-summary-and-epilogue",
      "statement": "El interludio afirma que el proceso tomó un mes, se derrotaron 3001 monstruos y Bell alcanzó el nivel 2 tres días antes. El epílogo recuerda a su abuelo y termina con Hestia felicitándolo en Babel.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7137,
          "lineEnd": 7141,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Resumen del ascenso"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7145,
          "lineEnd": 7225,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Memoria del abuelo"
          ]
        },
        {
          "volumeId": "v03",
          "path": "lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",
          "expectedBlobSha": "574be0e9d7009a5ec4af26ce55dc31d071f3a620",
          "lineStart": 7229,
          "lineEnd": 7267,
          "chapter": "Capítulo 05 - El Deseo de un Héroe",
          "sectionPath": [
            "Capítulo 05 - El Deseo de un Héroe",
            "Bell en Babel y notas finales"
          ]
        }
      ]
    }
  ],
  "openQuestions": [
    "Aprobación humana de los 27 hallazgos pendiente.",
    "No normalizar Bate ni Riviera con nombres de otras traducciones.",
    "Separar el testimonio de los cuatro Aventureros sobre el Minotauro de la escena observada directamente.",
    "Finn sospecha intervención divina, pero no identifica al Dios responsable.",
    "No inferir destino ni identidad de los cuatro Aventureros.",
    "Lili busca ayuda y guía a Aiz; no registrar su huida como abandono.",
    "Mente Cero es una descripción traducida del estado posterior al combate, no una habilidad.",
    "Argonauta es un paralelo mítico mencionado por Tiona, no identidad de Bell.",
    "No inferir quién más conoce la observación de Freya mediante el Espejo.",
    "El brillo del alma de Bell es interpretación de Freya, no una habilidad nueva.",
    "Firebolt no derrota por sí solo al Minotauro.",
    "La Gran Espada se rompe tras el uso de Ottar y del Minotauro, según el texto.",
    "La lectura del Texto Sagrado es ambigua entre rangos S y SS; no completar una tabla.",
    "3001 monstruos, aproximadamente un mes y nivel 2 tres días antes se conservan sin inventar fechas.",
    "El epílogo es un recuerdo de Bell; no añadir biografía al abuelo.",
    "Las cinco imágenes Base64 se preservan sin extraer datos.",
    "Las notas al pie 1–5 son notas editoriales, no acontecimientos.",
    "No integrar hallazgos a fichas, Atlas, cronología o Continuity Guard sin aprobación humana."
  ],
  "integration": {
    "characterRecordsCreated": 0,
    "eventRecordsCreated": 0,
    "atlasLinksCreated": 0,
    "continuityAssertionsCreated": 0
  },
  "canonAssertions": []
});


  const CHAPTER_01_V04 = Object.freeze({
  "id": "dmr-065-v04-ch01",
  "volumeId": "v04",
  "chapterNumber": 1,
  "title": "Capítulo 01 – Reunión de Dios",
  "lineStart": 181,
  "lineEnd": 1616,
  "status": "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
  "sourceRef": {
    "volumeId": "v04",
    "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
    "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
    "lineStart": 181,
    "lineEnd": 1616,
    "chapter": "Capítulo 01 – Reunión de Dios",
    "sectionPath": [
      "Capítulo 01 – Reunión de Dios",
      "Capítulo completo"
    ]
  },
  "summary": "Bell informa a Eina de su ascenso y le relata que derrotó solo a un Minotauro en el piso 9. Eina estudia su crecimiento, le advierte que priorice volver vivo y le ayuda a decidir entre tres Habilidades de Desarrollo. Bell elige Suerte y Hestia actualiza su Estado a nivel 2, donde aparece Firebolt y la habilidad Deseo del Héroe (Argonaut), aún sin función plenamente conocida. El recuerdo del mito de Argonaut y del abuelo de Bell vincula la habilidad con su antiguo deseo de ser héroe sin afirmar que Bell sea Argonaut. En la Reunión de Dios, los participantes intercambian información, tratan la amenaza del Reino, deciden alias y discuten el rápido ascenso de Bell. Freya interviene para impedir que se exija el Estado de Bell; Loki más tarde advierte a Hestia que Freya ha protegido al niño. La sesión concluye con el alias Pequeño Novato. De regreso al Gremio, el superior decide no difundir el informe de crecimiento por considerarlo peligroso para Aventureros de nivel 1.",
  "segments": [
    {
      "id": "dmr-065-v04-ch01-s01",
      "label": "Eina, el informe de Bell y la elección de la Habilidad de Desarrollo",
      "lineStart": 181,
      "lineEnd": 484,
      "mappingStatus": "VERIFIED_UNIT_START",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Eina se disculpa por revelar en público el ascenso de Bell. Le pide un registro de sus actividades para estudiar su crecimiento y valorar una difusión anónima que ayude a otros Aventureros, preservando la privacidad de Bell. El relato confirma que Bell informó haber derrotado solo a un Minotauro en el piso 9 tres días antes, dato que coincide con un informe de miembros de bajo nivel de la Familia Loki. Eina le insiste en volver vivo y no actuar imprudentemente. La conversación pasa a las Habilidades de Desarrollo: Bell dispone de tres candidatas, Resistencia Anormal, Hunter y Suerte. La tercera es desconocida para Eina; la hipótesis de Hestia sobre una Protección Divina y la conjetura de Eina sobre el Botín permanecen como especulaciones. Eina aconseja elegir según el objetivo vital de Bell, no solo por la utilidad inmediata. Sus cuatro líneas de tiempo no se usan para resolver la duración exacta del ascenso.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 191,
          "lineEnd": 197,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 1 · divulgación pública y disculpa de Eina"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 223,
          "lineEnd": 241,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 1 · solicitud de registro y posible difusión anónima"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 247,
          "lineEnd": 263,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 1 · informe del Minotauro en el piso 9"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 277,
          "lineEnd": 287,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 1 · advertencia de Eina sobre regresar vivo"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 323,
          "lineEnd": 341,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 1 · mecánica y retención de Habilidades de Desarrollo"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 343,
          "lineEnd": 389,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 1 · tres candidatas y rareza de Suerte"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 395,
          "lineEnd": 407,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 1 · especulación sobre Protección Divina y Botín"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 429,
          "lineEnd": 475,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 1 · consejo de Eina según los objetivos de Bell"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch01-s02",
      "label": "Actualización de Estado, Deseo del Héroe y recuerdo de Argonaut",
      "lineStart": 485,
      "lineEnd": 826,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Bell decide escoger Suerte tras la conversación con Eina, confiando en su criterio aunque no conozca sus efectos. Hestia actualiza su Estado y Bell alcanza oficialmente el nivel 2; el ascenso no produce una transformación física perceptible, aunque Hestia afirma que el crecimiento del Estado y del arma es genuino y explica los Parámetros Ocultos. El documento registra Firebolt y la Habilidad Deseo del Héroe (Argonaut), descrita como el derecho a cargar para una acción activa. El funcionamiento de la habilidad queda sin resolver: Hestia propone que podría actuar en acciones conscientes y quizá en contraataques, pero ambos admiten que hace falta observarla en combate. Bell recuerda el mito de Argonaut y la opinión de su abuelo de que el muchacho de esa historia se vuelve más extraordinario después. Se mantiene como recuerdo e inspiración, no como identidad de Bell. Hestia parte a la Reunión de Dios, donde se decidirá el alias de Bell.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 495,
          "lineEnd": 511,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 2 · decisión de Bell y comienzo de la actualización"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 521,
          "lineEnd": 565,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 2 · ascenso al nivel 2 y Parámetros Ocultos"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 577,
          "lineEnd": 609,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 2 · Estado de Bell, Firebolt y Deseo del Héroe"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 621,
          "lineEnd": 651,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 2 · reacción de Bell al nombre de la habilidad"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 701,
          "lineEnd": 723,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 2 · límites del conocimiento sobre la habilidad"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 727,
          "lineEnd": 743,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 2 · mito de Argonaut y recuerdo del abuelo"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 753,
          "lineEnd": 767,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 2 · periodicidad y propósito de la Reunión de Dios"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 817,
          "lineEnd": 825,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 2 · promesa de Hestia sobre el alias"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch01-s03",
      "label": "La Reunión de Dios, la protección de Freya y el nombramiento",
      "lineStart": 827,
      "lineEnd": 1428,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Se explica la evolución de la Reunión de Dios desde una reunión informal hasta un espacio de intercambio de información entre las principales Familias y de coordinación con el Gremio. Loki dirige la reunión en el piso 30; se menciona que el Reino prepara un ataque contra Orario y que la información debe comunicarse al Gremio. El nombramiento de alias se presenta como un ritual en el que los Dioses suelen burlarse de los Aventureros, aunque algunas Familias pueden evitarlo por influencia. En la conversación entre Freya e Ishtar, Freya afirma que un Minotauro de su Familia fue atacado por Amazonas enmascaradas y escapó hacia los Pisos Superiores; es una versión pronunciada por Freya, no una verdad corroborada independientemente en este capítulo. Loki cuestiona a Hestia por el rápido ascenso de Bell y compara el plazo con el primer ascenso de Aiz. Freya interviene para detener la exigencia de revelar el Estado y propone una explicación basada en la experiencia obtenida al derrotar al Minotauro. El texto no confirma sus motivos. Hestia teme revelar la habilidad de Bell; aquí surge la discrepancia entre el nombre registrado en su Estado y otra denominación que el narrador atribuye a la habilidad.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 829,
          "lineEnd": 839,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · origen y evolución de la Reunión de Dios"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 845,
          "lineEnd": 891,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · sede, asistentes e inicio de la reunión"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 937,
          "lineEnd": 965,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · información sobre el Reino y el Gremio"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 981,
          "lineEnd": 1089,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · dinámica de los alias y ejemplo de Mikoto"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1095,
          "lineEnd": 1117,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · versión de Freya sobre el Minotauro y las Amazonas"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1131,
          "lineEnd": 1135,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · reacción cautelosa de Hestia"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1201,
          "lineEnd": 1229,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · interrogatorio de Loki y explicación de la Gracia"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1239,
          "lineEnd": 1257,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · reserva de Hestia y nombre discordante de la habilidad"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1271,
          "lineEnd": 1307,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · intervención de Freya y explicación alternativa"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1379,
          "lineEnd": 1423,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 3 · advertencia final de Loki a Hestia"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch01-s04",
      "label": "El alias de Bell y la decisión del Gremio sobre el informe",
      "lineStart": 1429,
      "lineEnd": 1616,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "La escena vuelve al Gremio. El superior de Eina rechaza difundir el informe de actividad de Bell: presentarlo como una guía de ascenso podría empujar a Aventureros de nivel 1 a imitar un método letal, en particular la caza en solitario de Hormigas Asesinas y el enfrentamiento con un Minotauro. El Gremio decide ocultar ese modelo de crecimiento y reprende a Eina por haber divulgado el nivel de Bell en público. Misha explica que la ficha presentada a la Reunión de Dios fue preparada con muy poco tiempo y estaba desordenada. Tras la reunión, los empleados reciben los resultados de los alias. Eina localiza el de Bell y lee que ha sido llamado Pequeño Novato. El título queda registrado como resultado anunciado; las bromas previas de los Dioses no son el alias definitivo.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1431,
          "lineEnd": 1459,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 4 · revisión del informe por el superior"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1461,
          "lineEnd": 1485,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 4 · método peligroso y confidencialidad"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1487,
          "lineEnd": 1499,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 4 · ficha apresurada de Misha"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1527,
          "lineEnd": 1557,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 4 · espera y llegada de resultados"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1569,
          "lineEnd": 1577,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 4 · reacción de los empleados"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1585,
          "lineEnd": 1613,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Bloque 4 · Eina descubre el alias Pequeño Novato"
          ]
        }
      ]
    }
  ],
  "entityCandidates": [
    {
      "id": "v04-ch01-entity-bell-cranel",
      "name": "Bell Cranel",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 593,
        "lineEnd": 607,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 2 · nombre y Estado de Bell"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-eina-tulle",
      "name": "Eina Tulle",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 185,
        "lineEnd": 191,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · disculpa de Eina; apellido referido como Tulle en la escena del Gremio"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-hestia",
      "name": "Hestia",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 395,
        "lineEnd": 405,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · recomendación atribuida a Hestia"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-loki",
      "name": "Loki",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 891,
        "lineEnd": 899,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · dirección de la Reunión de Dios"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-hephaestus",
      "name": "Hefesto",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 865,
        "lineEnd": 869,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · conversación con Hestia"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-freya",
      "name": "Freya",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 857,
        "lineEnd": 859,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · asistencia a la Reunión de Dios"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-ishtar",
      "name": "Ishtar",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1095,
        "lineEnd": 1103,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · diálogo con Freya"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-ares",
      "name": "Ares",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 937,
        "lineEnd": 943,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · Dios de la Guerra mencionado en el informe político"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-uranus",
      "name": "Urano",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 961,
        "lineEnd": 965,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · referencia a la información del Reino"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-soma",
      "name": "Soma",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 913,
        "lineEnd": 927,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · anécdota sobre el Dios Soma"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-ganesha",
      "name": "Ganesha",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1365,
        "lineEnd": 1369,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · intervención durante la discusión de alias"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-takemikazuchi",
      "name": "Takemikazuchi",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1043,
        "lineEnd": 1053,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · intervención por Mikoto"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-mikoto-yamato",
      "name": "Mikoto Yamato",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1023,
        "lineEnd": 1027,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · registro y nombramiento"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-aiz-wallenstein",
      "name": "Aiz Wallenstein",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1145,
        "lineEnd": 1149,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · registro de Aiz en el nombramiento"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-welf-incomplete",
      "name": "Welf",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1357,
        "lineEnd": 1363,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · mención de Welf sin apellido en este pasaje"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-seti-seruti",
      "name": "Seti Seruti",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 981,
        "lineEnd": 1003,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · Aventurero cuyo alias se decide"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-misha-flott",
      "name": "Misha Flott",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1487,
        "lineEnd": 1497,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 4 · conversación con el superior"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-hestia",
      "name": "Familia Hestia",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 417,
        "lineEnd": 421,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · Familia de Bell"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-loki",
      "name": "Familia Loki",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 251,
        "lineEnd": 255,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · informe coincidente sobre el Minotauro"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-soma",
      "name": "Familia Soma",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 913,
        "lineEnd": 923,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · referencia a Soma"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-freya",
      "name": "Familia Freya",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1095,
        "lineEnd": 1101,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · miembros a cargo de Freya"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-ishtar",
      "name": "Familia Ishtar",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1093,
        "lineEnd": 1097,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · miembros pendientes de Ishtar"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-hephaestus",
      "name": "Familia Hefesto",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1093,
        "lineEnd": 1093,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · lista de Familias"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-ganesha",
      "name": "Familia Ganesha",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1093,
        "lineEnd": 1093,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · lista de Familias"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-takemikazuchi",
      "name": "Familia Takemikazuchi",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1023,
        "lineEnd": 1025,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · afiliación de Mikoto"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-familia-set",
      "name": "Familia Set",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 981,
        "lineEnd": 1001,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · afiliación de Seti Seruti"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-guild",
      "name": "Gremio",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 235,
        "lineEnd": 241,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · uso y difusión de información"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-orario",
      "name": "Orario",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 837,
        "lineEnd": 837,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · ciudad cubierta por la reunión"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-floor-30",
      "name": "Piso 30",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 845,
        "lineEnd": 849,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · sede de la Reunión de Dios"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-kingdom",
      "name": "Reino",
      "category": "location-or-political-entity-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 937,
        "lineEnd": 943,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · Reino que prepara una ofensiva"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-lower-world",
      "name": "Mundo Inferior",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 989,
        "lineEnd": 999,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · referencia al mundo de los Aventureros"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-minotaur",
      "name": "Minotauro",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 247,
        "lineEnd": 255,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · enfrentamiento de Bell"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-killer-ants",
      "name": "Hormigas Asesinas",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1461,
        "lineEnd": 1465,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 4 · criaturas que Bell cazó"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-goblin",
      "name": "Goblin",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 517,
        "lineEnd": 517,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 2 · primer logro recordado por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-masked-amazons",
      "name": "Amazonas enmascaradas",
      "category": "group-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1109,
        "lineEnd": 1115,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · grupo mencionado en la versión de Freya"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-abnormal-resistance",
      "name": "Resistencia Anormal",
      "category": "development-skill-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 343,
        "lineEnd": 349,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · primera habilidad candidata"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-hunter",
      "name": "Hunter",
      "category": "development-skill-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 349,
        "lineEnd": 353,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · segunda habilidad candidata"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-luck",
      "name": "Suerte",
      "category": "development-skill-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 355,
        "lineEnd": 387,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · tercera habilidad candidata"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-firebolt",
      "name": "Firebolt",
      "category": "magic-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 599,
        "lineEnd": 603,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 2 · magia en el Estado"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-hero-wish-argonaut",
      "name": "Deseo del Héroe (Argonaut)",
      "category": "skill-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 605,
        "lineEnd": 609,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 2 · nombre y descripción en el Estado"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-unbreakable-wish-variant",
      "name": "Deseo Inquebrantable",
      "category": "skill-name-variant-needs-human-resolution",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1237,
        "lineEnd": 1243,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · nombre alternativo discordante atribuido a la habilidad de Bell"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-divine-grace",
      "name": "Gracia de Dios",
      "category": "power-system-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1219,
        "lineEnd": 1229,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 3 · explicación de Loki"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-status",
      "name": "Estado",
      "category": "power-system-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 323,
        "lineEnd": 341,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 1 · Habilidades de Desarrollo y actualización"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-hidden-parameters",
      "name": "Parámetros Ocultos",
      "category": "power-system-concept-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 561,
        "lineEnd": 565,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 2 · explicación de valores acumulados"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-sword-princess",
      "name": "Princesa de la Espada",
      "category": "title-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 761,
        "lineEnd": 763,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 2 · título de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch01-entity-little-rookie",
      "name": "Pequeño Novato",
      "category": "title-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1605,
        "lineEnd": 1613,
        "chapter": "Capítulo 01 – Reunión de Dios",
        "sectionPath": [
          "Capítulo 01 – Reunión de Dios",
          "Bloque 4 · alias anunciado para Bell"
        ]
      }
    }
  ],
  "narrativeFindings": [
    {
      "id": "v04-ch01-f01",
      "category": "public-level-disclosure",
      "statement": "Eina se disculpa con Bell porque reveló en voz alta su Aumento de Nivel en el vestíbulo del Gremio, exponiendo información de un Aventurero ante otras Familias.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 191,
          "lineEnd": 197,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Divulgación pública y disculpa"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f02",
      "category": "guild-activity-record",
      "statement": "Eina solicita el historial de actividades de Bell para analizar su crecimiento y considera que el Gremio podría compartirlo de forma anónima, con la finalidad de mejorar la seguridad y reducir víctimas sin divulgar datos privados.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 223,
          "lineEnd": 241,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Registro de actividad y posible difusión anónima"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f03",
      "category": "bell-minotaur-floor-nine",
      "statement": "Bell informa que derrotó por sí solo a un Minotauro en el piso 9 tres días antes. El relato indica que un informe de miembros de bajo nivel de la Familia Loki coincide con su testimonio; Eina entiende por qué esos miembros no identificaron públicamente a la facción que lo derrotó.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 247,
          "lineEnd": 263,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Testimonio de Bell y coincidencia con el informe de Loki"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f04",
      "category": "eina-survival-warning",
      "statement": "Eina reconoce que no presenció el enfrentamiento y evita afirmar que la decisión de Bell fuera necesariamente incorrecta, pero le insiste en que regresar vivo es lo más importante y que no debe actuar imprudentemente.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 271,
          "lineEnd": 287,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Advertencia de Eina"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f05",
      "category": "development-skill-mechanics",
      "statement": "Las Habilidades de Desarrollo se descubren al subir de nivel a partir de las acciones y los Puntos de Experiencia acumulados. Puede haber varios candidatos, pero se adquiere una sola habilidad por Aumento de Nivel y se incorpora al Estado durante la actualización.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 323,
          "lineEnd": 341,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Mecánica de las Habilidades de Desarrollo"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f06",
      "category": "three-development-skill-options",
      "statement": "Eina registra tres candidatas para Bell: Resistencia Anormal, Hunter y Suerte. El texto describe protección frente a estados anormales para la primera y refuerzo contra el mismo tipo de monstruo mediante experiencia para Hunter.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 343,
          "lineEnd": 367,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Resistencia Anormal, Hunter y Suerte"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f07",
      "category": "luck-unknown-speculation",
      "statement": "Suerte no tiene precedentes conocidos por Eina y su efecto exacto no está documentado. Hestia solo propone intuitivamente que podría parecerse a una Protección Divina; Eina especula que quizá facilite obtener Botín. Ninguna de esas interpretaciones queda confirmada.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 369,
          "lineEnd": 407,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Incertidumbre de Suerte y conjeturas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f08",
      "category": "eina-guides-long-term-choice",
      "statement": "Eina aconseja a Bell elegir según sus objetivos: Hunter serviría para avanzar con fuerza por el Calabozo, mientras Suerte podría ser necesaria para un objetivo mucho más lejano. Bell decide escoger Suerte basándose en esa conversación y en su intuición.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 429,
          "lineEnd": 475,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Consejo según los objetivos"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 495,
          "lineEnd": 503,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Decisión de Bell"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f09",
      "category": "bell-level-two-state-update",
      "statement": "Hestia realiza la actualización del Estado y Bell alcanza oficialmente el nivel 2. El texto indica que el ascenso no produce un cambio físico perceptible; Hestia explica que las habilidades vuelven a su rango inicial y que los valores acumulados se conservan como Parámetros Ocultos.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 507,
          "lineEnd": 565,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Actualización y Parámetros Ocultos"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f10",
      "category": "bell-level-two-status-entry",
      "statement": "El Estado transcrito identifica a Bell Cranel como nivel 2, muestra Firebolt como magia y registra la habilidad Deseo del Héroe (Argonaut), descrita como el derecho a cargar para una acción activa. La línea de atributos presenta valores de rango I, sin que esta reconstrucción complete datos ilegibles o ausentes.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 591,
          "lineEnd": 609,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Registro del Estado y habilidad"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f11",
      "category": "hero-wish-unresolved-function",
      "statement": "Bell y Hestia no pueden determinar el funcionamiento de Deseo del Héroe. Hestia sugiere tentativamente que podría estar siempre activa y producir efectos durante acciones conscientes como atacar o contraatacar; el texto concluye que deberán observarla en combate.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 699,
          "lineEnd": 723,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Hipótesis y límites de conocimiento de la habilidad"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f12",
      "category": "argonaut-myth-and-grandfather",
      "statement": "Bell recuerda el mito de Argonaut como una historia modesta sobre un muchacho que intenta rescatar a una princesa de un Monstruo Toro, pero termina siendo salvado por ella. Su abuelo apreciaba el relato y le dijo que el muchacho se volvía más increíble después. El capítulo presenta un recuerdo e inspiración, no una identidad entre Bell y Argonaut.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 727,
          "lineEnd": 743,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Recuerdo del mito y del abuelo"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f13",
      "category": "gods-meeting-purpose",
      "statement": "La Reunión de Dios, celebrada cada tres meses según el diálogo, evolucionó desde una reunión informal hasta un espacio de intercambio de información entre Dioses y Familias, con coordinación sobre asuntos de la ciudad y el Gremio. La sesión descrita es presentada como la milésima y se celebra en el piso 30 con más de treinta Dioses.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 753,
          "lineEnd": 767,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Periodicidad y función explicadas por Hestia"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 829,
          "lineEnd": 859,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Evolución, sede y asistentes"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 887,
          "lineEnd": 895,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Inicio de la milésima reunión"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f14",
      "category": "kingdom-threat-information",
      "statement": "Durante la reunión se informa que el Reino parece preparar un ataque contra Orario. Los participantes consideran que el asunto debe comunicarse al Gremio y mencionan a Urano como una posible fuente de información; el capítulo no narra un ataque consumado.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 937,
          "lineEnd": 965,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Advertencia sobre el Reino y coordinación"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f15",
      "category": "gods-alias-ritual",
      "statement": "La reunión incluye un proceso de asignación de alias. El texto muestra que algunos Dioses usan el nombramiento para burlarse de los Aventureros, aunque la influencia de una Familia puede frenar esas bromas. Los títulos propuestos para otros Aventureros durante la sesión no deben confundirse con el alias definitivo de Bell.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 969,
          "lineEnd": 1019,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Inicio del nombramiento y caso de Seti"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1023,
          "lineEnd": 1089,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Nombramiento de Mikoto"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1145,
          "lineEnd": 1173,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Aiz y presión de Loki"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f16",
      "category": "freya-version-minotaur-ambush",
      "statement": "Freya afirma ante Ishtar que miembros de su Familia jugaban con un Minotauro cuando Amazonas enmascaradas los atacaron y el monstruo escapó hacia los Pisos Superiores. El dato se conserva como versión expresada por Freya dentro de una disputa; no está corroborado de forma independiente en este capítulo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1095,
          "lineEnd": 1117,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Versión de Freya ante Ishtar"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1131,
          "lineEnd": 1135,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Hestia decide no especular"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f17",
      "category": "level-up-duration-discrepancy",
      "statement": "La duración del progreso de Bell no queda unificada: Eina estima que alcanzó nivel 2 en alrededor de un mes, mientras Loki lo describe como un mes y medio. Loki compara el tiempo con el año que Aiz tardó en su primer Aumento de Nivel. Son estimaciones atribuidas a personajes distintos y deben mantenerse separadas.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 205,
          "lineEnd": 213,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Estimación de Eina"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1201,
          "lineEnd": 1217,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Estimación de Loki y comparación con Aiz"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f18",
      "category": "loki-explains-grace-and-status",
      "statement": "Loki explica que la Gracia de Dios no es un poder improvisado que eleva instantáneamente las estadísticas: el Estado actúa como catalizador y revela aptitudes construidas a partir de experiencias y Puntos de Experiencia acumulados. Esta es la explicación expuesta por Loki en la reunión.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1219,
          "lineEnd": 1229,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Explicación de Loki sobre Gracia y Estado"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f19",
      "category": "skill-name-conflict",
      "statement": "El Estado transcrito por Hestia registra Deseo del Héroe (Argonaut), pero durante la discusión sobre lo que Hestia oculta el texto denomina la habilidad Deseo Inquebrantable. El capítulo no explica si se trata de un error de traducción, una variante de nombre o dos referencias distintas; no deben normalizarse como equivalentes sin revisión humana.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 605,
          "lineEnd": 609,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Nombre registrado en el Estado"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1237,
          "lineEnd": 1243,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Nombre alternativo en el pasaje de Hestia"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f20",
      "category": "hestia-withholds-status-information",
      "statement": "Hestia teme que revelar información sobre la habilidad de Bell provoque que los Dioses se interesen excesivamente en él. Niega haber usado Poder Divino y queda sometida a preguntas sobre una posible Transformación; el relato no confirma esa acusación.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1231,
          "lineEnd": 1257,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Reserva de Hestia y acusación no confirmada"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f21",
      "category": "freya-intervenes-in-status-inquiry",
      "statement": "Freya interrumpe la presión sobre Hestia con el argumento de que no se debe interferir en asuntos internos de otra Familia ni exigir el Estado de un miembro. Después ofrece una explicación basada en la experiencia del enfrentamiento con el Minotauro. Loki termina aceptando que no es necesario forzar la revelación; el motivo personal de Freya queda sin resolver.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1261,
          "lineEnd": 1307,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Intervención y explicación de Freya"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f22",
      "category": "loki-warns-hestia-about-freya",
      "statement": "Al final de la reunión, Loki advierte a Hestia que Freya protegió al niño de su Familia. Hestia recuerda la conducta de Freya y empieza a sospechar que se refiere a Bell, pero el pasaje presenta esa conclusión como inferencia de Hestia.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1379,
          "lineEnd": 1423,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Advertencia de Loki e inferencia de Hestia"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f23",
      "category": "bell-title-little-rookie",
      "statement": "Tras discutir distintos nombres posibles, los Dioses asignan a Bell el alias Pequeño Novato. Eina lee el resultado en la lista oficial que llega al Gremio; otros nombres humorísticos sugeridos antes no son el alias elegido.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1335,
          "lineEnd": 1367,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Discusión de alias y referencia a Welf"
          ]
        },
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1595,
          "lineEnd": 1613,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Eina lee el alias definitivo"
          ]
        }
      ]
    },
    {
      "id": "v04-ch01-f24",
      "category": "guild-withholds-growth-method",
      "statement": "El superior del Gremio decide no difundir el informe de Bell porque presentar la caza en solitario de Hormigas Asesinas y la derrota de un Minotauro como método de crecimiento podría incitar a Aventureros de nivel 1 a imitar una conducta mortal. También reprende a Eina por haber divulgado el nivel de Bell. Misha explica que la ficha para la Reunión de Dios se preparó con muy poco tiempo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1451,
          "lineEnd": 1499,
          "chapter": "Capítulo 01 – Reunión de Dios",
          "sectionPath": [
            "Capítulo 01 – Reunión de Dios",
            "Decisión de confidencialidad y corrección del informe"
          ]
        }
      ]
    }
  ],
  "openQuestions": [
    "Aprobación humana de los 24 hallazgos pendiente.",
    "El texto presenta dos estimaciones del tiempo de ascenso: Eina dice alrededor de un mes y Loki un mes y medio; no resolver la diferencia sin contexto adicional de los Markdown.",
    "El Estado dice Deseo del Héroe (Argonaut), pero otro pasaje dice Deseo Inquebrantable; conservar la discrepancia y no tratarlas como la misma habilidad sin validación.",
    "El efecto de Suerte es desconocido; Protección Divina y mayor obtención de Botín son hipótesis, no efectos comprobados.",
    "La descripción de Deseo del Héroe como carga para una acción activa no basta para concluir su funcionamiento completo.",
    "Argonaut es un mito recordado por Bell, no identidad ni reencarnación confirmada.",
    "La explicación de la Gracia y el Estado es exposición de Loki; no convertir cada formulación en regla canónica sin validación.",
    "La acusación sobre una Transformación de Bell y el uso de Poder Divino no se confirma.",
    "Freya presenta una versión sobre Amazonas enmascaradas y un Minotauro, pero el capítulo no la verifica independientemente.",
    "La razón personal por la que Freya interviene en favor de Hestia no queda establecida.",
    "Loki advierte que Freya protegió al niño; Hestia infiere que es Bell, pero no se ofrece confirmación adicional.",
    "Los alias humorísticos de la reunión para Seti, Mikoto o Aiz no deben confundirse con el alias final de Bell.",
    "El título definitivo de Bell es Pequeño Novato, leído por Eina en la lista enviada al Gremio.",
    "El Gremio no publica el informe de actividad de Bell por el riesgo de que aventureros de nivel 1 imiten su método.",
    "No se ha aprobado la creación de fichas, eventos, enlaces Atlas ni afirmaciones Continuity Guard."
  ],
  "integration": {
    "characterRecordsCreated": 0,
    "eventRecordsCreated": 0,
    "atlasLinksCreated": 0,
    "continuityAssertionsCreated": 0
  },
  "canonAssertions": []
});


  const v04Chapter02Ref = (lineStart, lineEnd, section) => ({
    volumeId: "v04",
    path: "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
    expectedBlobSha: "5068001027434fde88a3973f458c8f7e4550698d",
    lineStart,
    lineEnd,
    chapter: "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
    sectionPath: [
      "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
      section
    ]
  });

  const CHAPTER_02_V04 = Object.freeze({
  "id": "dmr-065-v04-ch02",
  "volumeId": "v04",
  "chapterNumber": 2,
  "title": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
  "lineStart": 1617,
  "lineEnd": 2690,
  "status": "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
  "sourceRef": {
    "volumeId": "v04",
    "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
    "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
    "lineStart": 1617,
    "lineEnd": 2690,
    "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
    "sectionPath": [
      "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
      "Capítulo completo"
    ]
  },
  "summary": "Tres días después de derrotar al Minotauro, Bell sigue recuperándose y conserva el cuerno de la criatura. Durante una celebración en la Señora de la Abundancia, varios Dioses intentan reclutarlo y otros Aventureros ponen en duda su logro. Ryuu aconseja a Bell y Lili que no se apresuren hacia los Pisos Intermedios y que amplíen su equipo con una formación suficiente. Un grupo de Aventureros de nivel 2 intenta aprovecharse de las camareras y es expulsado por Ryuu y el personal de la taberna. Al día siguiente, Bell busca una nueva armadura en Babel y conoce a Welf Crosso, un herrero de la Familia Hefesto que propone un contrato de beneficio mutuo. Welf ofrece reconstruir gratis el equipo de Bell y termina pidiendo incorporarse a su equipo; la aceptación queda pendiente.",
  "segments": [
    {
      "id": "dmr-065-v04-ch02-s01",
      "label": "Recuperación de Bell, el Cuerno de Minotauro y persecución de los Dioses",
      "lineStart": 1617,
      "lineEnd": 1774,
      "mappingStatus": "VERIFIED_UNIT_START",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Bell permanece en la habitación subterránea de la iglesia tres días después del enfrentamiento, todavía recuperándose de sus secuelas. Reflexiona sobre el valor emocional de la victoria y conserva el Cuerno de Minotauro, mientras la Piedra Mágica ya fue intercambiada. Decide asistir a la fiesta organizada en la Señora de la Abundancia. Al salir, varios Dioses lo rodean, intentan reclutarlo y preguntan por su rápido crecimiento; Bell escapa.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1617,
          "lineEnd": 1774,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch02-s02",
      "label": "Fiesta en la Señora de la Abundancia, consejo de Ryuu y altercado",
      "lineStart": 1775,
      "lineEnd": 2330,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Bell llega a la fiesta con Lili, Seal y Ryuu. Los clientes ya hablan de su alias y de la derrota del Minotauro, aunque algunos ponen en duda el relato. Ryuu recomienda no apresurarse hacia los Pisos Intermedios y explica la utilidad de una formación de tres aventureros. Un grupo de aventureros de nivel 2 ofrece ayuda a cambio de que las camareras los atiendan; Ryuu y el personal del establecimiento rechazan la conducta y expulsan al grupo.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1775,
          "lineEnd": 2330,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch02-s03",
      "label": "Búsqueda de armadura y primer encuentro con Welf Crosso",
      "lineStart": 2331,
      "lineEnd": 2490,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "A la mañana siguiente, Bell visita la tienda de la Familia Hefesto en el octavo piso de Babel para sustituir su armadura destruida. Dispone de más de cien mil Varisu y recuerda que la Piedra Mágica del Minotauro le reportó cincuenta mil. Busca sin éxito la armadura que recuerda como Armadura de Conejo y pregunta por los trabajos de Welf Crosso. La pregunta revela que el propio herrero está discutiendo con empleados por la escasa salida comercial de sus productos.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2331,
          "lineEnd": 2490,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch02-s04",
      "label": "Welf explica el contrato de herrero y solicita unirse al equipo",
      "lineStart": 2491,
      "lineEnd": 2690,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Welf invita a Bell a conversar, cuenta que tiene diecisiete años y pide que lo llamen Welf, no Crosso. Explica la competencia de los herreros de bajo nivel por conseguir clientes y propone un contrato directo de beneficio mutuo: el aventurero aporta Botín y el herrero fabrica equipo a menor precio. Bell acepta avanzar con el contrato, cuyos detalles formales quedan para otra ocasión. Welf ofrece reconstruir gratis el equipo destruido y termina pidiendo unirse al equipo de Bell; el capítulo no registra una respuesta.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2491,
          "lineEnd": 2690,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 4 · propuesta de contrato y petición de unirse al equipo"
          ]
        }
      ]
    }
  ],
  "entityCandidates": [
    {
      "id": "v04-ch02-entity-bell-cranel",
      "name": "Bell Cranel",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1625,
        "lineEnd": 1630,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-hestia",
      "name": "Hestia",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1690,
        "lineEnd": 1714,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-lili-arde",
      "name": "Lili Arde",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1787,
        "lineEnd": 1810,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-seal-incomplete",
      "name": "Seal",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1780,
        "lineEnd": 1800,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-ryuu-incomplete",
      "name": "Ryuu",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1780,
        "lineEnd": 1800,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-anya",
      "name": "Anya",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1778,
        "lineEnd": 1782,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-runoa",
      "name": "Runoa",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1778,
        "lineEnd": 1782,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-chloe",
      "name": "Chloe",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2280,
        "lineEnd": 2287,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-mia",
      "name": "Mia",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2027,
        "lineEnd": 2040,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-welf-crosso",
      "name": "Welf Crosso",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2443,
        "lineEnd": 2488,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-eina-incomplete",
      "name": "Eina",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2336,
        "lineEnd": 2342,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-aizu-incomplete",
      "name": "Aizu-san",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1800,
        "lineEnd": 1815,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-naaza",
      "name": "Naaza",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2081,
        "lineEnd": 2095,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-miach",
      "name": "Miach",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2081,
        "lineEnd": 2095,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-hephaestus",
      "name": "Hefesto",
      "category": "deity-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2335,
        "lineEnd": 2340,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-minotaur",
      "name": "Minotauro",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1622,
        "lineEnd": 1669,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-gods-recruiters",
      "name": "Dioses que buscan reclutar a Bell",
      "category": "group-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1715,
        "lineEnd": 1774,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-level-two-adventurers",
      "name": "Aventureros de nivel 2",
      "category": "group-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2098,
        "lineEnd": 2158,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-hostile-adventurer-group",
      "name": "Grupo de aventureros que intenta captar a Bell",
      "category": "group-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2107,
        "lineEnd": 2158,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-hestia-familia",
      "name": "Familia Hestia",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1720,
        "lineEnd": 1735,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-hephaestus-familia",
      "name": "Familia Hefesto",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2335,
        "lineEnd": 2345,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-miach-familia",
      "name": "Familia Miach",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2084,
        "lineEnd": 2095,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-abundance-hostess",
      "name": "Señora de la Abundancia",
      "category": "establishment-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1778,
        "lineEnd": 1795,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-babel",
      "name": "Babel",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2331,
        "lineEnd": 2353,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-orario",
      "name": "Orario",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2344,
        "lineEnd": 2352,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-dungeon",
      "name": "Calabozo",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2031,
        "lineEnd": 2120,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-upper-floors",
      "name": "Pisos Superiores",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2038,
        "lineEnd": 2075,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-middle-floors",
      "name": "Pisos Intermedios",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2038,
        "lineEnd": 2115,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-floor-eleven",
      "name": "Piso 11",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2038,
        "lineEnd": 2050,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-floor-twelve",
      "name": "Piso 12",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2038,
        "lineEnd": 2055,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-floor-eight",
      "name": "Piso 8",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2346,
        "lineEnd": 2355,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-magic-stone",
      "name": "Piedra Mágica",
      "category": "item-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1665,
        "lineEnd": 1678,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-minotaur-horn",
      "name": "Cuerno de Minotauro",
      "category": "item-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1650,
        "lineEnd": 1675,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-rabbit-armor",
      "name": "Armadura de Conejo (nombre recordado con incertidumbre)",
      "category": "equipment-candidate-name-uncertain",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2370,
        "lineEnd": 2410,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-blue-iron-armor",
      "name": "Armadura ligera de hierro azul",
      "category": "equipment-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2460,
        "lineEnd": 2480,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-varisu",
      "name": "Varisu",
      "category": "currency-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2340,
        "lineEnd": 2350,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-little-rookie",
      "name": "Pequeño Novato",
      "category": "title-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1695,
        "lineEnd": 1715,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-fastest-rabbit",
      "name": "Conejo más rápido / Poseedor del Récord",
      "category": "title-variant-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1818,
        "lineEnd": 1835,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-blacksmith-adventurer-contract",
      "name": "Contrato entre herrero y Aventurero",
      "category": "system-concept-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2560,
        "lineEnd": 2607,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 4 · propuesta de contrato y petición de unirse al equipo"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-three-person-party",
      "name": "Formación de tres Aventureros",
      "category": "tactical-concept-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2070,
        "lineEnd": 2115,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
        ]
      }
    },
    {
      "id": "v04-ch02-entity-level-up",
      "name": "Aumento de Nivel",
      "category": "power-system-concept-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 1635,
        "lineEnd": 1650,
        "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
        "sectionPath": [
          "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
        ]
      }
    }
  ],
  "narrativeFindings": [
    {
      "id": "v04-ch02-f01",
      "category": "recovery-after-minotaur",
      "statement": "Bell lleva tres días desde el enfrentamiento con el Minotauro. Después de la batalla durmió dos días en la sala de tratamiento de Babel y continuó descansando tras ser reprendido por Hestia y Lili. El texto lo presenta todavía recuperándose de las secuelas físicas y mentales del combate.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1622,
          "lineEnd": 1638,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f02",
      "category": "meaning-of-the-duel",
      "statement": "Bell se siente feliz por alcanzar el nivel 2, pero describe la derrota del Minotauro como una experiencia de importancia excepcional para él. El capítulo presenta una mezcla de satisfacción, incredulidad y pérdida difícil de nombrar, sin reducir su reacción al simple ascenso de nivel.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1638,
          "lineEnd": 1655,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f03",
      "category": "minotaur-horn-keepsake",
      "statement": "Bell conserva el Cuerno de Minotauro como recuerdo del combate. El cuerpo de la criatura se convirtió en cenizas y dejó el cuerno y la Piedra Mágica; Bell ya había intercambiado la Piedra Mágica por dinero, pero mantuvo el cuerno, que está dañado y deja ver un núcleo carmesí.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1656,
          "lineEnd": 1678,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f04",
      "category": "celebration-at-hostess",
      "statement": "Bell asiste a una fiesta en la Señora de la Abundancia después de haber contado a Seal que alcanzó el nivel 2 durante una entrega matutina de una canasta. El relato dice que no sabe cómo la noticia terminó convirtiéndose en una fiesta; no atribuye su organización a una persona concreta.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1680,
          "lineEnd": 1707,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f05",
      "category": "hestia-unavailable-at-party",
      "statement": "Bell espera que Hestia pueda asistir a la celebración, pero entiende que ella participa en otro encuentro de Dioses. Dice que podrá contarle el título Pequeño Novato cuando regrese; Hestia no aparece en la fiesta de la taberna.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1698,
          "lineEnd": 1718,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f06",
      "category": "gods-surround-bell",
      "statement": "Al salir de la iglesia, Bell es rodeado por varios Dioses que lo habían buscado y vigilado. Le ofrecen incorporarse a sus Familias y lo interrogan sobre la velocidad de su crecimiento, su físico y una posible Habilidad rara; algunos llegan a pedir examinar su espalda o quitarle la ropa. Bell escapa.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1718,
          "lineEnd": 1774,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 1 · recuperación, recuerdo del Minotauro y emboscada divina"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f07",
      "category": "public-rumors-and-skepticism",
      "statement": "En la taberna, varios clientes reconocen a Bell como Pequeño Novato y repiten el apodo de conejo más rápido o poseedor del récord. También circulan comentarios sobre su derrota del Minotauro y dudas acerca de si un Aventurero de nivel 1 pudo lograrlo solo; son rumores y opiniones de los presentes.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1807,
          "lineEnd": 1862,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f08",
      "category": "party-attendees-and-aiz-absence",
      "statement": "Lili participa en la fiesta junto con Bell, Seal y Ryuu. Bell piensa que habría sido bueno que Aiz estuviera presente, pero recuerda que ella se encuentra en una Expedición en las profundidades del Calabozo y no puede asistir.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1780,
          "lineEnd": 1817,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f09",
      "category": "ryuu-and-lili-acknowledge-bell",
      "statement": "Ryuu felicita a Bell y afirma que derrotar a un Minotauro es un logro importante incluso para alguien de nivel 2. Lili cuenta que estuvo preocupada por él durante el combate y luego también lo felicita; Bell se muestra incómodo ante los elogios.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1898,
          "lineEnd": 1962,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f10",
      "category": "lili-cannot-buy-equipment",
      "statement": "Bell planea comprar equipo al día siguiente porque su armadura quedó casi destruida. Lili le comunica que no podrá acompañarlo debido a que el lugar donde vive tiene mucho trabajo; Bell decide que puede intentar comprar solo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1940,
          "lineEnd": 1965,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f11",
      "category": "seal-offer-and-mia-intervention",
      "statement": "Seal ofrece acompañar a Bell a comprar equipo, pero Mia la golpea con una placa y le prohíbe dejar sus tareas sin autorización. Mia encarga a Ryuu vigilar a Seal al día siguiente; no se produce la salida conjunta.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 1966,
          "lineEnd": 2030,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f12",
      "category": "bell-floor-eleven-and-twelve-plan",
      "statement": "Bell explica que primero comprobará su condición en el piso 11 y que, si puede combatir allí con facilidad, intentará avanzar al piso 12. Es un plan condicionado a evaluar su capacidad después del Aumento de Nivel, no un descenso inmediato a los Pisos Intermedios.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2031,
          "lineEnd": 2049,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f13",
      "category": "ryuu-warns-about-middle-floors",
      "statement": "Ryuu aconseja no aventurarse todavía en los Pisos Intermedios. Explica que sus monstruos y terreno plantean condiciones distintas a las de los Pisos Superiores y que Bell no podría manejar por sí solo esa combinación, aun con un crecimiento personal considerable.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2050,
          "lineEnd": 2072,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f14",
      "category": "three-person-party-recommendation",
      "statement": "Ryuu indica que el Gremio recomienda como formación básica un equipo de tres aventureros: vanguardia, defensor en el centro y retaguardia de apoyo a distancia o tratamiento. Explica que cada posición cubre riesgos de las otras y que un grupo de dos carga demasiado a uno de sus miembros.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2072,
          "lineEnd": 2103,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f15",
      "category": "prevention-over-escape",
      "statement": "Seal plantea que un equipo pequeño podría escapar con más facilidad. Ryuu responde que planear la retirada supone imaginar que el grupo ya está en una situación crítica y considera más constructivo prevenir que esa situación ocurra, recomendando sumar al menos una persona al equipo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2103,
          "lineEnd": 2126,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f16",
      "category": "no-obvious-third-member",
      "statement": "Bell y Lili no tienen un candidato claro para ampliar el equipo. Bell piensa que Ryuu parece ocultar algo y que no puede contar con ella; también descarta presionar a Naaza, vinculada a la Familia de Miach, porque conoce su trauma relacionado con los monstruos.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2126,
          "lineEnd": 2146,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f17",
      "category": "exploitative-party-offer",
      "statement": "Un Aventurero que afirma ser de nivel 2 ofrece que Bell se una a su equipo para ir a los Pisos Intermedios. Cuando explica lo que espera a cambio, pide que Seal y Lili sean prestadas para atenderlos; sus compañeros observan a las camareras de forma lasciva. Bell considera inaceptable cooperar con ellos.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2147,
          "lineEnd": 2160,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f18",
      "category": "ryuu-calls-bell-her-friend",
      "statement": "Ryuu interviene antes de que Bell acepte o responda y ordena al grupo retirarse. Ante la provocación, declara que no quiere que Bell se una a ese equipo y que no permitirá que lo menosprecien porque es su amigo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2161,
          "lineEnd": 2230,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f19",
      "category": "ryuu-stops-unwanted-touch",
      "statement": "Cuando uno de los Aventureros intenta tocarla, Ryuu reacciona de inmediato y lo inmoviliza usando el tarro de vino que Bell estaba usando. La acción se produce después de que el hombre ignora su petición de retirarse; el relato no presenta una afiliación de ese grupo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2190,
          "lineEnd": 2225,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f20",
      "category": "hostess-staff-defends-the-bar",
      "statement": "Chloe y Anya derriban a los dos compañeros del hombre; Runoa advierte al último y Mia destruye parte de la barra con un golpe para imponer que los problemas se resuelvan fuera del establecimiento. Mia amenaza con expulsarlos, el grupo se marcha y deja dinero para la cuenta.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2226,
          "lineEnd": 2314,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 2 · celebración, planificación del Calabozo y conflicto en la taberna"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f21",
      "category": "bell-budget-and-hephaestus-shop",
      "statement": "A la mañana siguiente, Bell visita la tienda de la Familia Hefesto en el octavo piso de Babel para buscar equipo. Calcula que dispone de más de 100.000 Varisu y recuerda que la Piedra Mágica del Minotauro le produjo 50.000 Varisu al intercambiarla; el capítulo atribuye la valoración llamativa a que el Minotauro llevaba una gran espada.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2331,
          "lineEnd": 2363,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f22",
      "category": "search-for-old-rabbit-armor",
      "statement": "Bell busca la armadura ligera que usaba antes del combate, cuyo nombre recuerda con incertidumbre como Armadura de Conejo. Aunque encuentra otras armaduras de mejor calidad, no quiere decidirse por ellas y no localiza el trabajo que buscaba.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2364,
          "lineEnd": 2432,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f23",
      "category": "welf-conflict-with-store",
      "statement": "Bell encuentra a un joven herrero discutiendo con empleados por el tratamiento comercial de sus trabajos. El joven protesta porque sus productos no se venden y porque le piden devolver trabajos ya vendidos; el empleado responde que la decisión proviene de arriba. El capítulo no explica la causa concreta del rechazo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2396,
          "lineEnd": 2461,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f24",
      "category": "welf-identifies-himself",
      "statement": "La pregunta de Bell sobre los productos de Welf Crosso revela que el joven es el propio herrero. Welf muestra una armadura ligera de hierro azul, dice que es obra suya, declara tener 17 años y pide que Bell lo llame Welf en lugar de usar su apellido Crosso.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2438,
          "lineEnd": 2545,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 3 · compra de equipo en Babel y encuentro con Welf"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f25",
      "category": "blacksmith-client-competition",
      "statement": "Welf explica que los herreros de bajo nivel compiten por conseguir clientes y que la fama de un Aventurero puede atraer atención hacia el equipo que utiliza. Considera a Bell su primer cliente real y quiere establecer una relación directa con él; también señala que otros herreros observan a Bell porque desean contratarlo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2546,
          "lineEnd": 2620,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 4 · propuesta de contrato y petición de unirse al equipo"
          ]
        }
      ]
    },
    {
      "id": "v04-ch02-f26",
      "category": "mutual-benefit-contract-and-party-request",
      "statement": "Welf describe un contrato de beneficio mutuo: el Aventurero aporta Botín del Calabozo y el herrero fabrica armas y equipo para él a menor precio. Bell acepta avanzar con el contrato y Welf promete reconstruir gratis su equipo destruido; después formula una petición distinta y final: que Bell lo deje unirse a su equipo. El capítulo termina sin respuesta ni aceptación documentada.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2580,
          "lineEnd": 2690,
          "chapter": "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
          "sectionPath": [
            "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
            "Bloque 4 · propuesta de contrato y petición de unirse al equipo"
          ]
        }
      ]
    }
  ],
  "reviewNotes": [
    "La expresión «Armadura de Conejo» aparece como recuerdo incierto de Bell («o algo así»); no se normaliza como nombre oficial del equipo.",
    "Seal, Ryuu, Anya, Chloe, Runoa, Mia, Eina, Aizu, Naaza y Miach se registran solo con la forma que ofrece el capítulo cuando el texto no aporta un nombre completo.",
    "La ausencia de Hestia en la fiesta se atribuye a otro encuentro de Dioses; no se registra como abandono de la Familia ni como conflicto.",
    "La invitación del grupo de nivel 2 no constituye una incorporación de Bell a ese equipo. Su identidad y afiliación no quedan establecidas.",
    "El consejo de Ryuu sobre los Pisos Intermedios se conserva como intervención atribuida a ella. La formación de tres personas se presenta como recomendación del Gremio según el diálogo.",
    "El contrato entre Bell y Welf se acuerda en principio, con formalización posterior. La petición de Welf para unirse al equipo es un pedido distinto y queda sin respuesta en el límite del capítulo.",
    "Las imágenes Base64 incrustadas en el Markdown no se utilizaron para extraer datos narrativos ni completar descripciones."
  ],
  "integration": {
    "characterRecordsCreated": 0,
    "eventRecordsCreated": 0,
    "atlasLinksCreated": 0,
    "continuityAssertionsCreated": 0
  },
  "canonAssertions": []
});


  const v04Chapter03Ref = (lineStart, lineEnd, section) => ({
    volumeId: "v04",
    path: "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
    expectedBlobSha: "5068001027434fde88a3973f458c8f7e4550698d",
    lineStart,
    lineEnd,
    chapter: "Capitulo 03 – El Secreto Oculto del Herrero",
    sectionPath: [
      "Capitulo 03 – El Secreto Oculto del Herrero",
      section
    ]
  });

  const CHAPTER_03_V04 = Object.freeze({
  "id": "dmr-065-v04-ch03",
  "volumeId": "v04",
  "chapterNumber": 3,
  "title": "Capitulo 03 – El Secreto Oculto del Herrero",
  "lineStart": 2691,
  "lineEnd": 5122,
  "status": "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
  "sourceRef": {
    "volumeId": "v04",
    "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
    "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
    "lineStart": 2691,
    "lineEnd": 5122,
    "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
    "sectionPath": [
      "Capitulo 03 – El Secreto Oculto del Herrero",
      "Capítulo completo"
    ]
  },
  "summary": "Bell acepta a Welf en el equipo para que pueda avanzar hacia la Habilidad de Desarrollo Herrería. En el piso 11, el grupo combate Orcos, Imps, Duro Blindado y Silverbacks; Bell prueba su fuerza de nivel 2 y ayuda a Welf cuando queda rodeado. La coordinación de Lili resulta esencial. Bell recuerda Argonaut y su deseo de ser héroe; al proteger a Lili de un Dragón Infantil, lanza un Firebolt amplificado por la luz blanca de la habilidad. Hestia interpreta ese poder como el Golpe de un Héroe. Un interludio muestra a la Familia Loki comentando la hazaña del Minotauro y a Aiz preguntándose por los límites de las habilidades. Ryuu cuenta a Bell la historia de Rakia y el resentimiento de parte de los Elfos hacia los Crosso. Después, Welf lleva a Bell a su taller, utiliza el Cuerno de Minotauro para fabricar una daga carmesí y explica su rechazo a las Espadas Mágicas y el pasado de su linaje.",
  "segments": [
    {
      "id": "dmr-065-v04-ch03-s01",
      "label": "Welf se integra al equipo y comienza la exploración del piso 11",
      "lineStart": 2691,
      "lineEnd": 3150,
      "mappingStatus": "VERIFIED_UNIT_START",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Bell confirma que aceptó a Welf en el equipo después de conocer su objetivo: conseguir la Habilidad de Desarrollo Herrería. Welf explica que los miembros de su propia Familia lo excluían de las expediciones y que no piensa abandonarla. Lili cuestiona que Bell haya decidido sin consultarla y teme que Welf se marche cuando alcance su objetivo. En el piso 11, el grupo afronta la aparición simultánea de monstruos; Bell prueba su fuerza de nivel 2 contra Imps y Duro Blindado.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2691,
          "lineEnd": 3150,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch03-s02",
      "label": "Welf combate a los Orcos y Bell lo salva de los Silverbacks",
      "lineStart": 3151,
      "lineEnd": 3344,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Welf demuestra su capacidad de combate frente a Orcos, aunque destruye por accidente una Piedra Mágica y Lili protesta por la pérdida de ingresos. Después, varios Silverbacks lo rodean y lo dejan en desventaja numérica. Bell irrumpe, derriba a dos y crea la oportunidad para que Welf elimine al restante. Welf reconoce el valor de tener compañeros.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3151,
          "lineEnd": 3344,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 2 · combate en la sala de inicio y rescate de Welf"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch03-s03",
      "label": "Trabajo en equipo, activación de Argonaut y Dragón Infantil",
      "lineStart": 3345,
      "lineEnd": 3608,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Welf reconoce el apoyo táctico de Lili y el valor de coordinarse. Bell recuerda la Habilidad Deseo del Héroe (Argonaut) y, mientras piensa en su deseo de convertirse en héroe, partículas blancas envuelven su mano. La aparición de un Dragón Infantil pone a Lili en peligro; Bell lanza Firebolt con un efecto extraordinariamente amplificado y golpea al monstruo.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3345,
          "lineEnd": 3608,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch03-s04",
      "label": "Hestia habla de Welf y explica el Golpe de un Héroe",
      "lineStart": 3609,
      "lineEnd": 3926,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "En casa, Bell cuenta a Hestia lo sucedido. Hestia aprueba que Welf permanezca en el equipo y aconseja no depender solo de Bell y Lili. Explica que Hephaestus valora el talento de Welf aunque la Familia lo trate mal, y que Welf podría crear Espadas Mágicas pero se niega a hacerlo. Al revisar el Estado de Bell, Hestia interpreta Argonaut como un poder para concentrar la fuerza en un Golpe de un Héroe capaz de cambiar una situación adversa.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3609,
          "lineEnd": 3926,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch03-s05",
      "label": "Interludio de la expedición Loki: Finn, Gareth, Riveria y Aiz",
      "lineStart": 3927,
      "lineEnd": 4112,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "En una escena de la expedición de la Familia Loki en el piso 44, Bete, Tione y Tiona combaten con intensidad. Finn cuenta a Gareth y Riveria que vieron a un Aventurero de nivel 1 derrotar solo a un Minotauro en el piso 9 y que Aiz también vio su Estado. Aiz pregunta por superar los límites de las habilidades; Riveria sostiene que el límite físico y mental está determinado por los niveles. Aiz decide perseguir más fuerza.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3927,
          "lineEnd": 4112,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Interludio · expedición de la Familia Loki y reacción de Aiz"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch03-s06",
      "label": "Ryuu cuenta el conflicto histórico entre Rakia, los Elfos y los Crosso",
      "lineStart": 4113,
      "lineEnd": 4270,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Ryuu advierte a Bell que debe evaluar los antecedentes de un miembro de otra Familia. Al oír el apellido Crosso, explica la relación histórica de las Espadas Mágicas con Rakia, un país belicoso. Según su relato, el uso militar de esas armas devastó un bosque y una aldea de Elfos, motivo por el que parte de los Elfos mantiene resentimiento hacia los Crosso. Ryuu aclara que no comparte ese odio por una pérdida personal equivalente.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4113,
          "lineEnd": 4270,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch03-s07",
      "label": "Lili falta a la expedición y Welf acompaña a Bell",
      "lineStart": 4271,
      "lineEnd": 4316,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Lili avisa que no puede participar porque el propietario Gnomo de la tienda donde vive está agotado por el trabajo y necesita que alguien lo cuide. Welf busca a Bell para comunicarle la ausencia y propone que ambos exploren juntos. Le recuerda que prometió rehacer su equipo.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4271,
          "lineEnd": 4316,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 7 · ausencia de Lili y reencuentro con Welf"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch03-s08",
      "label": "Taller de Welf, cuerno del Minotauro y origen de la aversión a las Espadas Mágicas",
      "lineStart": 4317,
      "lineEnd": 5032,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Welf lleva a Bell a su taller individual de la Familia Hefesto, explica la fabricación de equipo a medida y acepta utilizar el Cuerno de Minotauro como material. Bell elige una daga en lugar de una espada corta. Mientras calienta y trabaja el botín, Welf explica por qué rechaza las Espadas Mágicas: el linaje Crosso, según su relato, recibió sangre de un Espíritu, luego despertó una habilidad de forja de Espadas Mágicas, pero el uso bélico de esas armas provocó la ira de Elfos y Espíritus y la caída de su Familia. Welf afirma que puede fabricarlas, pero no quiere que su trabajo se reduzca a ellas.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4317,
          "lineEnd": 5032,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "dmr-065-v04-ch03-s09",
      "label": "Welf termina la daga carmesí y la llama Ushiwakamaru",
      "lineStart": 5033,
      "lineEnd": 5122,
      "mappingStatus": "VERIFIED_MARKDOWN_SEPARATOR",
      "reviewStatus": "SOURCE_REVIEW_COMPLETE",
      "humanReviewStatus": "PENDING_HUMAN_VALIDATION",
      "summary": "Welf termina una daga carmesí hecha a partir del Cuerno de Minotauro y la considera su mejor trabajo hasta el momento. Propone los nombres Ushiwakamaru y Mino-tan; Bell insiste en el primero. Welf entrega la daga con una vaina provisional y pide a Bell que deje de hablarle con tanta formalidad y lo trate como compañero.",
      "evidenceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 5033,
          "lineEnd": 5122,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 9 · forja de la daga carmesí y nombre Ushiwakamaru"
          ]
        }
      ]
    }
  ],
  "entityCandidates": [
    {
      "id": "v04-ch03-entity-bell-cranel",
      "name": "Bell Cranel",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2965,
        "lineEnd": 2980,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-welf-crosso",
      "name": "Welf Crosso",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2700,
        "lineEnd": 2725,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-liliruca-arde",
      "name": "Liliruca Arde",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2785,
        "lineEnd": 2820,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-hestia",
      "name": "Hestia",
      "category": "deity-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3615,
        "lineEnd": 3640,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-ryuu",
      "name": "Ryuu",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4118,
        "lineEnd": 4135,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-seal",
      "name": "Seal",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4115,
        "lineEnd": 4128,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-eina",
      "name": "Eina",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3735,
        "lineEnd": 3775,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-hephaestus",
      "name": "Hefesto",
      "category": "deity-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3705,
        "lineEnd": 3735,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-loki",
      "name": "Loki",
      "category": "deity-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3928,
        "lineEnd": 3960,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-finn",
      "name": "Finn",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3935,
        "lineEnd": 3990,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-gareth",
      "name": "Gareth",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3935,
        "lineEnd": 3975,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-riveria",
      "name": "Riveria",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3990,
        "lineEnd": 4100,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-aiz-wallenstein",
      "name": "Aiz Wallenstein",
      "category": "character-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4015,
        "lineEnd": 4105,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-bete",
      "name": "Bete",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3927,
        "lineEnd": 3945,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-tione",
      "name": "Tione",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3927,
        "lineEnd": 3945,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-tiona",
      "name": "Tiona",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3935,
        "lineEnd": 3950,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-raul",
      "name": "Raul",
      "category": "character-candidate-name-incomplete",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3945,
        "lineEnd": 3970,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-gnome-shop-owner",
      "name": "Propietario Gnomo de la tienda",
      "category": "character-candidate-unidentified",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4290,
        "lineEnd": 4305,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 7 · ausencia de Lili y reencuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-first-crosso",
      "name": "Primera generación Crosso",
      "category": "ancestor-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4770,
        "lineEnd": 4800,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-crosso-lineage",
      "name": "Linaje Crosso",
      "category": "lineage-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2830,
        "lineEnd": 2865,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-elves",
      "name": "Elfos",
      "category": "people-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4225,
        "lineEnd": 4255,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-spirits",
      "name": "Espíritus",
      "category": "species-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4805,
        "lineEnd": 4910,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-rakia",
      "name": "Rakia",
      "category": "country-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4200,
        "lineEnd": 4245,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-familia-hestia",
      "name": "Familia Hestia",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3670,
        "lineEnd": 3695,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-familia-hephaestus",
      "name": "Familia Hefesto",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2705,
        "lineEnd": 2755,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-familia-loki",
      "name": "Familia Loki",
      "category": "organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3927,
        "lineEnd": 4010,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-familia-crosso",
      "name": "Familia Crosso",
      "category": "lineage-organization-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2828,
        "lineEnd": 2868,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-familia-rakia",
      "name": "Familia gobernante de Rakia",
      "category": "organization-candidate-unidentified",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4200,
        "lineEnd": 4230,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-orc",
      "name": "Orco",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2880,
        "lineEnd": 2950,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-imp",
      "name": "Imp",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2960,
        "lineEnd": 3045,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-armored-duro",
      "name": "Duro Blindado",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3050,
        "lineEnd": 3140,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-silverback",
      "name": "Silverback",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3248,
        "lineEnd": 3335,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 2 · combate en la sala de inicio y rescate de Welf"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-child-dragon",
      "name": "Dragón Infantil",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3535,
        "lineEnd": 3590,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-flaming-rock",
      "name": "Roca Llameante",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4675,
        "lineEnd": 4695,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-minotaur",
      "name": "Minotauro",
      "category": "creature-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4490,
        "lineEnd": 4560,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-dungeon",
      "name": "Calabozo",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2695,
        "lineEnd": 2705,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-orario",
      "name": "Orario",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3650,
        "lineEnd": 3675,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-babel",
      "name": "Babel",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4280,
        "lineEnd": 4310,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 7 · ausencia de Lili y reencuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-floor-10",
      "name": "Piso 10",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2920,
        "lineEnd": 2945,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-floor-11",
      "name": "Piso 11",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2691,
        "lineEnd": 2715,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-floor-12",
      "name": "Piso 12",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3060,
        "lineEnd": 3075,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-floor-44",
      "name": "Piso 44",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3945,
        "lineEnd": 3958,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-middle-floors",
      "name": "Pisos Intermedios",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4200,
        "lineEnd": 4220,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-upper-floors",
      "name": "Pisos Superiores",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3075,
        "lineEnd": 3090,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-lower-floors",
      "name": "Pisos Inferiores",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3930,
        "lineEnd": 3950,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-floor-start-room",
      "name": "Habitación de inicio del piso 11",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2695,
        "lineEnd": 2712,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-northwest-main-street",
      "name": "Calle Principal Noroeste",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4370,
        "lineEnd": 4390,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-west-main-street",
      "name": "Calle Principal del Oeste",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4271,
        "lineEnd": 4285,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 7 · ausencia de Lili y reencuentro con Welf"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-industrial-zone",
      "name": "Zona Industrial",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4375,
        "lineEnd": 4400,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-welf-workshop",
      "name": "Taller de Welf",
      "category": "location-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4325,
        "lineEnd": 4410,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-dungeon-arsenal",
      "name": "Arsenal del Calabozo",
      "category": "material-location-concept-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2698,
        "lineEnd": 2712,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-magic-sword",
      "name": "Espada Mágica",
      "category": "weapon-concept-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3705,
        "lineEnd": 3765,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-crosso-magic-swords",
      "name": "Espadas Mágicas de Crosso",
      "category": "weapon-family-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4200,
        "lineEnd": 4260,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-hero-argonaut",
      "name": "Deseo del Héroe (Argonaut)",
      "category": "skill-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3440,
        "lineEnd": 3485,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-blacksmithing",
      "name": "Herrería",
      "category": "development-skill-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2710,
        "lineEnd": 2750,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-hero-blow",
      "name": "Golpe de un Héroe",
      "category": "skill-effect-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3850,
        "lineEnd": 3905,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-firebolt",
      "name": "Firebolt",
      "category": "magic-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3570,
        "lineEnd": 3595,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-hestia-dagger",
      "name": "Daga de Hestia",
      "category": "weapon-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 2985,
        "lineEnd": 3010,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-guild-dagger",
      "name": "Daga suministrada por el Gremio",
      "category": "weapon-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4570,
        "lineEnd": 4590,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-minotaur-horn",
      "name": "Cuerno de Minotauro",
      "category": "material-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4500,
        "lineEnd": 4585,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-adamantite",
      "name": "Adamantita",
      "category": "material-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4620,
        "lineEnd": 4690,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-firestone",
      "name": "Piedra de Fuego de Roca Llameante",
      "category": "material-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4675,
        "lineEnd": 4695,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-magic-stone",
      "name": "Piedra Mágica",
      "category": "material-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3230,
        "lineEnd": 3260,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 2 · combate en la sala de inicio y rescate de Welf"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-rabbit-armor-mk3",
      "name": "Armadura de Conejo MKIII",
      "category": "equipment-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 3730,
        "lineEnd": 3760,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-greatsword",
      "name": "Gran Espada",
      "category": "weapon-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4445,
        "lineEnd": 4510,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-ushiwakamaru",
      "name": "Ushiwakamaru",
      "category": "weapon-name-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 5045,
        "lineEnd": 5105,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 9 · forja de la daga carmesí y nombre Ushiwakamaru"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-mino-tan",
      "name": "Mino-tan",
      "category": "weapon-name-candidate-rejected",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 5050,
        "lineEnd": 5085,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Bloque 9 · forja de la daga carmesí y nombre Ushiwakamaru"
        ]
      }
    },
    {
      "id": "v04-ch03-entity-valkyria",
      "name": "Valkyria",
      "category": "title-candidate",
      "sourceRef": {
        "volumeId": "v04",
        "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
        "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
        "lineStart": 4085,
        "lineEnd": 4110,
        "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
        "sectionPath": [
          "Capitulo 03 – El Secreto Oculto del Herrero",
          "Interludio · expedición de la Familia Loki y reacción de Aiz"
        ]
      }
    }
  ],
  "narrativeFindings": [
    {
      "id": "v04-ch03-f01",
      "category": "welf-joins-for-blacksmithing",
      "statement": "Bell acepta que Welf se incorpore al equipo después de conocer su objetivo: obtener la Habilidad de Desarrollo Herrería. El motivo de Welf es avanzar como Aventurero y alcanzar esa habilidad; la escena inicial confirma que ya exploran juntos el piso 11.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2700,
          "lineEnd": 2735,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f02",
      "category": "welf-excluded-but-loyal",
      "statement": "Welf cuenta que los miembros de su propia Familia no lo llevan a explorar el Calabozo. La imposibilidad de conseguir suficientes Puntos de Experiencia por su cuenta lo obliga a buscar otro equipo, pero afirma que no piensa abandonar la Familia Hefesto.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2725,
          "lineEnd": 2770,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f03",
      "category": "lili-objects-to-temporary-member",
      "statement": "Lili reprocha a Bell que aceptara a Welf sin consultarla. Teme que sea un miembro temporal que se marche al conseguir Herrería y que el equipo quede demasiado reducido; su objeción se presenta como preocupación por la seguridad y estabilidad del grupo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2760,
          "lineEnd": 2825,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f04",
      "category": "crosso-magic-sword-reputation",
      "statement": "Lili explica que los Crosso fueron una Familia de herreros célebre por fabricar Espadas Mágicas y que su linaje recibió nobleza al suministrarlas a la familia real. Dice que su prestigio decayó después de perder la confianza de la realeza; los detalles se amplían mediante los relatos posteriores de Ryuu y Welf.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2820,
          "lineEnd": 2870,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f05",
      "category": "floor-eleven-start-room",
      "statement": "El piso 11 tiene una amplia sala de inicio, pradera baja, madera muerta llamada Arsenal del Calabozo y una disposición de niebla distinta a la del piso 10. En esa sala no se observa niebla que limite la visión inmediata del grupo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2691,
          "lineEnd": 2715,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f06",
      "category": "monster-party-emergence",
      "statement": "Desde el piso 10 puede aparecer una gran cantidad de monstruos a la vez en una misma zona, fenómeno que el capítulo denomina Equipo de Monstruos. Lili advierte que puede rodear a los aventureros, aunque la amplitud y visibilidad de la sala permiten considerar una retirada al piso 10.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2910,
          "lineEnd": 2955,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f07",
      "category": "welf-fights-orcs",
      "statement": "Welf toma la iniciativa contra los Orcos y demuestra una técnica de combate eficaz con su espada larga. En uno de los ataques destruye la Piedra Mágica oculta en el pecho del monstruo, lo que provoca la protesta de Lili por la pérdida de ingresos del equipo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3155,
          "lineEnd": 3260,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 2 · combate en la sala de inicio y rescate de Welf"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f08",
      "category": "bell-level-two-combat-speed",
      "statement": "Bell descubre en combate que su velocidad, fuerza, reacción y capacidad mágica han aumentado notablemente tras el Aumento de Nivel. El texto atribuye ese cambio inmediato al nuevo nivel, no a la activación de Argonaut, que Bell todavía no comprende.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 2960,
          "lineEnd": 3050,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f09",
      "category": "armored-duro-weakness",
      "statement": "El Duro Blindado aparece como un monstruo característico del piso 11. Su caparazón es muy duro, pero el pecho está menos protegido; Bell aprovecha sus puntos ciegos y corta uno con la Daga de Hestia. Después destruye a otro con Firebolt.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3050,
          "lineEnd": 3150,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 1 · Welf entra al equipo y primera exploración del piso 11"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f10",
      "category": "welf-surrounded-by-silverbacks",
      "statement": "Después del combate con los Orcos, varios Silverbacks sorprenden y rodean a Welf. El herrero reconoce que está en desventaja numérica y recuerda una experiencia anterior en la que entró solo al piso 10 y apenas sobrevivió.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3260,
          "lineEnd": 3315,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 2 · combate en la sala de inicio y rescate de Welf"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f11",
      "category": "bell-rescues-welf",
      "statement": "Bell interviene antes de que los Silverbacks ataquen a Welf, golpea a uno y usa su daga para abrir una oportunidad. Welf aprovecha el movimiento para derrotar a otro; Bell ya había eliminado al resto. Welf reconoce que tener compañeros mejora su supervivencia.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3305,
          "lineEnd": 3344,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 2 · combate en la sala de inicio y rescate de Welf"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f12",
      "category": "lili-tactical-support",
      "statement": "Welf destaca que Lili sostiene la coordinación del equipo desde la retaguardia. Ella recupera Piedras Mágicas, observa el campo, marca las presas derrotadas para identificar la propiedad del grupo y evita conflictos con otros equipos.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3345,
          "lineEnd": 3425,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f13",
      "category": "floor-eleven-other-parties",
      "statement": "La sala inicial del piso 11 se llena de equipos que la utilizan como punto de descanso por su amplitud y ausencia de niebla. Bell y Welf deciden comer allí, pero reconocen que cazar en una zona compartida puede generar disputas por las presas y entre Familias.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3370,
          "lineEnd": 3425,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f14",
      "category": "bell-remembers-argonaut",
      "statement": "Bell recuerda que el Estado registra Deseo del Héroe (Argonaut), pero no ha conseguido activar un efecto consciente durante sus movimientos ordinarios. Se pregunta si requiere una condición previa y relaciona su origen con el deseo de convertirse en héroe.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3425,
          "lineEnd": 3505,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f15",
      "category": "argonaut-particles-appear",
      "statement": "Mientras Bell piensa en su deseo de ser un héroe, partículas blancas comienzan a reunirse alrededor de su mano derecha y producen un sonido rítmico. Bell y Welf no entienden el fenómeno cuando aparece por primera vez.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3485,
          "lineEnd": 3535,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f16",
      "category": "child-dragon-appearance",
      "statement": "Un Dragón Infantil aparece en la sala del piso 11. El capítulo lo describe como un monstruo raro de los pisos 11 y 12, con potencial superior al Orco y como el verdadero jefe de piso de esa zona. Se menciona un informe previo sobre un grupo de Aventureros de bajo nivel eliminado, sin identificarlo como testigo directo de Bell.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3535,
          "lineEnd": 3575,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f17",
      "category": "bell-argonaut-firebolt",
      "statement": "El Dragón Infantil se dirige hacia Lili y Bell reacciona antes de comprender completamente la situación. La luz blanca que envuelve su mano acompaña un Firebolt de escala extraordinaria que impacta al dragón y destruye parte de la pared del Calabozo. Los Aventureros presentes reaccionan con sorpresa y sentimientos diversos.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3560,
          "lineEnd": 3608,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 3 · descanso, recuerdo de Argonaut y aparición del Dragón Infantil"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f18",
      "category": "hestia-approves-welf",
      "statement": "En casa, Bell cuenta a Hestia que Welf se unió al equipo. Hestia aprueba la incorporación y considera más seguro mantener un equipo con más miembros que depender solo de Bell y Lili; la conversación reafirma que Welf permanece vinculado a la Familia Hefesto.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3650,
          "lineEnd": 3695,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f19",
      "category": "hephaestus-praises-welf",
      "statement": "Hestia dice que investigó a Welf mediante los trabajadores de la tienda donde ella trabaja. Según el relato de Hestia, Hephaestus suele elogiar su talento y lo considera prometedor, aunque lo describe como un muchacho desafortunado; la evaluación es información de segunda mano atribuida a Hestia.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3700,
          "lineEnd": 3755,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f20",
      "category": "welf-can-make-magic-swords",
      "statement": "Hestia explica que Welf aparentemente puede crear Espadas Mágicas auténticas, pese a que todavía no ha obtenido la Habilidad de Desarrollo Herrería. Aclara que no conoce completamente cómo es posible y que Hephaestus también cree que el talento existe; Welf no está produciendo esas armas.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3740,
          "lineEnd": 3810,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f21",
      "category": "argonaut-hero-blow-interpretation",
      "statement": "Al revisar el Estado de Bell, Hestia interpreta Deseo del Héroe (Argonaut) como un poder que concentra fuerza en una acción activa y permite revertir una situación abrumadora. Lo denomina Golpe de un Héroe y lo vincula con el deseo de Bell de convertirse en héroe. Es la explicación de Hestia en esta conversación, no una especificación exhaustiva del sistema.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3830,
          "lineEnd": 3915,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 4 · conversación doméstica y evaluación de Welf por Hestia"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f22",
      "category": "loki-expedition-hears-about-bell",
      "statement": "En un interludio en el piso 44, Finn, Gareth y Riveria hablan de un Aventurero de nivel 1 que derrotó solo a un Minotauro en el piso 9. Finn dice que pudo verificar su Estado y que Aiz también lo vio; el grupo vincula esa escena con la inquietud que sienten Bete, Tione y Tiona.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 3927,
          "lineEnd": 4025,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Interludio · expedición de la Familia Loki y reacción de Aiz"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f23",
      "category": "aiz-asks-about-limits",
      "statement": "Aiz pregunta si es posible superar los límites de las habilidades. Riveria responde que los límites físicos y mentales dependen del nivel y que superar el límite de la Gracia de los Dioses no está a su alcance. Aiz se dirige al campo de batalla con la determinación de hacerse más fuerte.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4035,
          "lineEnd": 4112,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Interludio · expedición de la Familia Loki y reacción de Aiz"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f24",
      "category": "ryuu-cautions-about-welf",
      "statement": "Ryuu pregunta si Welf es digno de confianza porque pertenece a otra Familia. Bell responde que es de la Familia Hefesto y que ambas Diosas parecen tener buena relación; Ryuu explica que los contratos de la organización de herreros establecen límites comerciales claros, aunque eso no elimina toda precaución entre Familias.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4135,
          "lineEnd": 4185,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f25",
      "category": "rakia-elf-forest-history",
      "statement": "Ryuu relata que Rakia utilizó las Espadas Mágicas de Crosso en guerras y que su poder de fuego devastó un territorio habitado por Elfos, incluido un bosque y una aldea. Explica que parte de los Elfos mantiene resentimiento hacia el apellido Crosso por esa historia; deja claro que ella no lo comparte por una pérdida directa equivalente.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4200,
          "lineEnd": 4270,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 6 · charla con Ryuu sobre Rakia y los Crosso"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f26",
      "category": "lili-absent-to-care-for-owner",
      "statement": "Lili no puede acompañar a Bell y Welf porque el propietario Gnomo de la tienda donde vive está agotado por el trabajo y necesita cuidados. No se registra que Lili abandone al equipo; su ausencia es una obligación de cuidado y trabajo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4280,
          "lineEnd": 4316,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 7 · ausencia de Lili y reencuentro con Welf"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f27",
      "category": "welf-offers-custom-equipment",
      "statement": "Welf lleva a Bell a su taller para rehacer el equipo prometido. Le explica que el trabajo a medida permite ajustar armas y protecciones a la talla y necesidades del usuario, y que los talleres individuales de la Familia Hefesto protegen las técnicas propias de cada herrero.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4317,
          "lineEnd": 4405,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f28",
      "category": "bell-selects-existing-greatsword",
      "statement": "En el taller, Bell se interesa por una Gran Espada que había sido devuelta y no se vendió. El texto muestra su interés y la reacción de Welf, pero no confirma de manera inequívoca que Bell se la lleve o que pase a formar parte de su equipo definitivo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4440,
          "lineEnd": 4510,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f29",
      "category": "minotaur-horn-used-as-material",
      "statement": "Welf propone utilizar el Cuerno de Minotauro que Bell conserva como material para una nueva arma. Bell acepta entregárselo para la forja; Welf examina el material y pide libertad para decidir el diseño.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4510,
          "lineEnd": 4585,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f30",
      "category": "dagger-chosen-from-horn",
      "statement": "Welf considera que el Cuerno de Minotauro permite crear una espada corta o un par de dagas, pero recomienda una daga porque la espada corta sería demasiado delgada. Bell decide reemplazar la daga común proporcionada por el Gremio y encarga una daga a medida.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4585,
          "lineEnd": 4645,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f31",
      "category": "monster-material-metal-properties",
      "statement": "Welf explica que los cuernos y garras de algunos monstruos contienen materiales con propiedades metálicas. Relaciona el Cuerno de Minotauro con ese comportamiento y dice que necesita calentarse para poder trabajarlo; compara esa dureza con la Adamantita, mineral del Calabozo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4615,
          "lineEnd": 4705,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f32",
      "category": "firestone-heats-minotaur-horn",
      "statement": "Welf utiliza la Piedra de Fuego del monstruo Roca Llameante para encender y calentar el horno, porque el Cuerno de Minotauro no puede procesarse con calor ordinario. Bell abre puertas y ventanas por indicación de Welf y observa el trabajo.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4670,
          "lineEnd": 4760,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f33",
      "category": "welf-rejects-magic-sword-customers",
      "statement": "Welf explica que muchas personas se acercaban a su taller solo para pedir una Espada Mágica, sin mirar ni valorar sus armas normales. Considera que no reconocían su trabajo ni a él como herrero, sino únicamente el apellido Crosso y el poder asociado a esas armas.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4735,
          "lineEnd": 4785,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f34",
      "category": "crosso-spirit-origin-account",
      "statement": "Welf cuenta que la primera generación Crosso recibió sangre de un Espíritu que lo curó tras una herida grave. Según su relato, esa sangre permitió al antepasado utilizar Magia y fabricar Espadas Mágicas; el origen sobrenatural se registra como testimonio de Welf, sin validación externa.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4780,
          "lineEnd": 4865,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f35",
      "category": "crosso-development-skill-and-curse",
      "statement": "Welf dice que, generaciones después, la Familia recibió una Gracia y despertó una Habilidad de Desarrollo relacionada con la creación de Espadas Mágicas. Relata que el uso bélico y masivo de esas armas provocó la ira de los Espíritus, que las Espadas Mágicas se rompieron en el campo de batalla y que la Familia perdió su capacidad de fabricarlas. Afirma que él es una excepción capaz de crearlas, aunque desconoce la razón.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4850,
          "lineEnd": 4940,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f36",
      "category": "welf-father-demands-magic-sword",
      "statement": "Welf cuenta que su padre le exigió crear una Espada Mágica para restaurar el prestigio y la posición de la Familia Crosso. Welf rechaza esa finalidad y sostiene que un arma debe ser parte de la vida de quien la usa, no una herramienta política para recuperar estatus.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4940,
          "lineEnd": 4995,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f37",
      "category": "welfs-blacksmith-principle",
      "statement": "Mientras forja, Welf afirma que el herrero debe crear un arma que no traicione al usuario cuando se enfrente a una situación abrumadora. Rechaza depender de la sangre o del linaje en lugar del oficio y repite que odia las Espadas Mágicas porque considera que su poder corrompe tanto al usuario como el orgullo del herrero.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 4960,
          "lineEnd": 5032,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 8 · taller de Welf, elección de equipo y explicación de las Espadas Mágicas"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f38",
      "category": "ushiwakamaru-dagger-completed",
      "statement": "Welf termina la daga carmesí creada a partir del Cuerno de Minotauro y la considera su mejor trabajo hasta ese momento. Propone llamarla Ushiwakamaru o Mino-tan; Bell insiste en Ushiwakamaru. La vaina entregada es provisional y Welf planea preparar una propia.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 5033,
          "lineEnd": 5095,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 9 · forja de la daga carmesí y nombre Ushiwakamaru"
          ]
        }
      ]
    },
    {
      "id": "v04-ch03-f39",
      "category": "welf-asks-bell-to-speak-casually",
      "statement": "Al entregar la daga, Welf pide a Bell que deje de tratarlo con tanta formalidad y que le hable como a un compañero. Bell acepta llamarlo Welf y recibe la daga; la escena refuerza el vínculo personal entre ambos.",
      "status": "PENDING_HUMAN_VALIDATION",
      "sourceReviewStatus": "SOURCE_BACKED",
      "sourceRefs": [
        {
          "volumeId": "v04",
          "path": "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
          "expectedBlobSha": "5068001027434fde88a3973f458c8f7e4550698d",
          "lineStart": 5085,
          "lineEnd": 5122,
          "chapter": "Capitulo 03 – El Secreto Oculto del Herrero",
          "sectionPath": [
            "Capitulo 03 – El Secreto Oculto del Herrero",
            "Bloque 9 · forja de la daga carmesí y nombre Ushiwakamaru"
          ]
        }
      ]
    }
  ],
  "reviewNotes": [
    "La incorporación de Welf al equipo ya está aceptada al comienzo de este capítulo. Su objetivo de conseguir la Habilidad de Desarrollo Herrería se atribuye a sus propias palabras; no se infiere que vaya a abandonar la Familia Hefesto.",
    "Las razones del rechazo de los miembros de la Familia Hefesto hacia Welf y su supuesto talento oculto se conservan como explicaciones y percepciones de los personajes, no como una auditoría independiente de la Familia.",
    "La descripción de la aparición masiva de monstruos, el rango de los monstruos y las recomendaciones sobre los pisos se atribuyen al narrador o a los personajes que las explican.",
    "La activación de Argonaut y su interpretación como Golpe de un Héroe se registran como la manifestación narrada y la explicación de Hestia. No se completa una fórmula de carga ni una lista exhaustiva de condiciones de activación.",
    "El episodio de Loki en el piso 44 es un interludio narrativo. No se inventa una fecha absoluta ni se fuerza una sincronización exacta con cada escena de Bell.",
    "Las historias de Rakia, los Elfos, los Espíritus y la Familia Crosso se conservan como testimonios atribuidos a Ryuu y Welf. La información no se eleva automáticamente a una cronología o genealogía canónica.",
    "Welf afirma que puede fabricar Espadas Mágicas, pero no se registra una demostración de una Espada Mágica creada por él en este capítulo. La daga de Bell se forja a partir del Cuerno de Minotauro y no se identifica como Espada Mágica.",
    "Bell muestra interés por una Gran Espada devuelta en el taller, pero el capítulo no deja inequívocamente asentado que la adquiera. No se crea una ficha de equipo poseído para esa arma.",
    "El nombre final de la daga elegida es Ushiwakamaru. Mino-tan se registra solo como la propuesta descartada de Welf.",
    "La vaina con que Welf entrega la daga es prestada temporalmente; el herrero promete hacer una funda propia después."
  ],
  "integration": {
    "characterRecordsCreated": 0,
    "eventRecordsCreated": 0,
    "atlasLinksCreated": 0,
    "continuityAssertionsCreated": 0
  },
  "canonAssertions": []
});


  const PROLOGUE_V04_TITLE = "Prólogo – El Chico más Rápido en las Calles";
  function prologueV04Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v04",
      path: "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
      expectedBlobSha: "5068001027434fde88a3973f458c8f7e4550698d",
      lineStart,
      lineEnd,
      chapter: PROLOGUE_V04_TITLE,
      sectionPath: [PROLOGUE_V04_TITLE, section]
    };
  }

  const PROLOGUE_V04 = Object.freeze({
    id: "dmr-065-v04-prologue",
    volumeId: "v04",
    chapterNumber: 0,
    unitType: "prologue",
    unitNumber: 0,
    title: PROLOGUE_V04_TITLE,
    lineStart: 13,
    lineEnd: 180,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: prologueV04Ref(13, 180, "Prólogo completo"),
    summary: "El Gremio recibe un flujo creciente de Aventureros y circulan noticias inquietantes sobre Minotauros en los Pisos Superiores. El informe más reciente, difundido por la Familia Loki, sitúa a un Minotauro en el noveno piso; los Aventureros comparan el desplazamiento con el patrón habitual y temen que el Calabozo esté cambiando. Eina, preocupada porque no ha sabido de Bell desde el incidente, lo ve regresar de buen ánimo. Bell le anuncia que alcanzó el nivel 2 tres días antes, cuando llevaba apenas mes y medio como Aventurero, y la revelación deja a Eina completamente sorprendida.",
    segments: [
      {
        id: "dmr-065-v04-prologue-s01",
        label: "Rumores de Minotauros en los Pisos Superiores y regreso de Bell",
        lineStart: 13,
        lineEnd: 180,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "El Gremio está concurrido por Aventureros que buscan información y novedades. Eina y Misha comentan el próximo encuentro de los Dioses y la preocupación extendida por un Minotauro reportado en el noveno piso. El informe, llevado por la Familia Loki, contrasta con el desplazamiento habitual de monstruos entre pisos y reaviva el temor de los Aventureros de nivel 1; la explicación anterior de un accidente durante el regreso de la Familia Loki no ha convencido a todos. Eina teme no volver a ver a Bell, pero él aparece y le comunica que alcanzó el nivel 2 hace tres días, tras solo mes y medio como Aventurero.",
        evidenceRefs: [
          prologueV04Ref(17, 35, "Bloque único · actividad cotidiana e información del Gremio"),
          prologueV04Ref(37, 49, "Bloque único · rumores del Minotauro en el noveno piso"),
          prologueV04Ref(41, 47, "Bloque único · informe reciente y desplazamiento entre pisos"),
          prologueV04Ref(51, 57, "Bloque único · antecedente atribuido a la Familia Loki y temor de los Aventureros"),
          prologueV04Ref(59, 65, "Bloque único · preocupación de Eina por la ausencia de Bell"),
          prologueV04Ref(67, 105, "Bloque único · llegada de Bell y conversación con Eina"),
          prologueV04Ref(113, 117, "Bloque único · anuncio del ascenso al nivel 2"),
          prologueV04Ref(121, 159, "Bloque único · confirmación verbal y tiempo desde que Bell se hizo Aventurero"),
          prologueV04Ref(161, 177, "Bloque único · reacción de Eina")
        ]
      }
    ],
    entityCandidates: [
      { id: "v04-prologue-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: prologueV04Ref(17, 19, "Bloque único · institución y cartelera") },
      { id: "v04-prologue-entity-eina", name: "Eina", category: "character-candidate-name-incomplete", sourceRef: prologueV04Ref(29, 39, "Bloque único · conversación en el mostrador") },
      { id: "v04-prologue-entity-misha", name: "Misha", category: "character-candidate-name-incomplete", sourceRef: prologueV04Ref(25, 29, "Bloque único · conversación en el mostrador") },
      { id: "v04-prologue-entity-loki-familia", name: "Familia Loki", category: "organization-candidate", sourceRef: prologueV04Ref(45, 53, "Bloque único · difusión del informe y antecedente") },
      { id: "v04-prologue-entity-orario", name: "Orario", category: "location-candidate", sourceRef: prologueV04Ref(45, 45, "Bloque único · Aventureros de Orario") },
      { id: "v04-prologue-entity-minotauro", name: "Minotauro", category: "creature-candidate", sourceRef: prologueV04Ref(37, 47, "Bloque único · informe sobre el monstruo") },
      { id: "v04-prologue-entity-calabozo", name: "Calabozo", category: "location-candidate", sourceRef: prologueV04Ref(47, 57, "Bloque único · desplazamiento de monstruos entre pisos") },
      { id: "v04-prologue-entity-pisos-superiores", name: "Pisos Superiores", category: "location-candidate", sourceRef: prologueV04Ref(43, 47, "Bloque único · ubicación del informe") },
      { id: "v04-prologue-entity-pisos-intermedios", name: "Pisos Intermedios", category: "location-candidate", sourceRef: prologueV04Ref(57, 57, "Bloque único · riesgo para Aventureros de nivel 1") },
      { id: "v04-prologue-entity-bell", name: "Bell", category: "character-candidate-name-incomplete", sourceRef: prologueV04Ref(73, 85, "Bloque único · llegada de Bell al Gremio") }
    ],
    narrativeFindings: [
      {
        id: "v04-prologue-f01",
        category: "guild-and-context",
        statement: "El Gremio recibe durante la mañana un flujo sostenido de Aventureros que buscan información actualizada, noticias de sus compañeros y novedades sobre productos y Botín.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(17, 35, "Actividad cotidiana del Gremio")]
      },
      {
        id: "v04-prologue-f02",
        category: "rumor-and-public-concern",
        statement: "Eina y Misha comentan que se aproxima la Reunión de los Dioses y que los rumores sobre un Minotauro en el noveno piso se han extendido entre los Aventureros.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(37, 39, "Conversación de Eina y Misha")]
      },
      {
        id: "v04-prologue-f03",
        category: "reported-event",
        statement: "El Gremio ha recibido la noticia de que, tres días antes, un Aventurero de nivel 1 con el rostro pálido informó de la aparición de un Minotauro en el noveno piso; el prólogo presenta este dato como un informe, no como una escena presenciada por Eina o Bell.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(41, 45, "Informe reciente del Minotauro")]
      },
      {
        id: "v04-prologue-f04",
        category: "reported-event",
        statement: "La noticia fue difundida por la Familia Loki y sorprendió a más de la mitad de los Aventureros de Orario, que solicitaron al Gremio información detallada.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(45, 45, "Reacción pública y atribución de la noticia")]
      },
      {
        id: "v04-prologue-f05",
        category: "dungeon-geography",
        statement: "El pasaje contrasta el movimiento habitual de monstruos, que según la creencia común suele abarcar dos pisos, con el informe del Minotauro que habría llegado al noveno piso desde el piso 15, una diferencia de seis pisos.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(47, 47, "Comparación del desplazamiento entre pisos")]
      },
      {
        id: "v04-prologue-f06",
        category: "chronology-and-reported-event",
        statement: "El texto recuerda que aproximadamente un mes antes, el día en que Bell conoció a Aiz, ya había aparecido otro Minotauro en los Pisos Superiores.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(51, 51, "Antecedente de otro Minotauro")]
      },
      {
        id: "v04-prologue-f07",
        category: "attribution-and-uncertainty",
        statement: "Sobre el incidente anterior se dijo que había sido un accidente causado por la Familia Loki al regresar de una Expedición; el Gremio había repetido esa explicación, pero muchos Aventureros no la aceptaban.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(53, 53, "Explicación atribuida al Gremio")]
      },
      {
        id: "v04-prologue-f08",
        category: "rumor-and-hypothesis",
        statement: "Entre los Aventureros surgió la hipótesis de que la estructura del Calabozo podía estar cambiando y que los Minotauros quizá estuvieran naciendo en los Pisos Superiores; el texto lo presenta como temor y especulación, no como explicación confirmada.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(53, 55, "Especulación sobre cambios del Calabozo")]
      },
      {
        id: "v04-prologue-f09",
        category: "risk-and-context",
        statement: "El prólogo explica que para los Aventureros de nivel 1 el posible ingreso de monstruos de los Pisos Intermedios en los Pisos Superiores representa un riesgo de vida o muerte y dificulta explorar con tranquilidad.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(55, 57, "Temor de los Aventureros de nivel 1")]
      },
      {
        id: "v04-prologue-f10",
        category: "character-perspective",
        statement: "Eina está preocupada porque ha perdido contacto con Bell después del incidente; aunque no ha pasado una semana desde su última visita al Gremio, recuerda que el Minotauro estuvo a punto de matarlo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(59, 65, "Preocupación de Eina")]
      },
      {
        id: "v04-prologue-f11",
        category: "character-perspective",
        statement: "Bell reaparece en el Gremio con buen ánimo; Misha bromea con Eina sobre su Aventurero favorito y Eina experimenta alivio al verlo regresar.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(67, 81, "Llegada de Bell y reacción de Eina")]
      },
      {
        id: "v04-prologue-f12",
        category: "level-progression",
        statement: "Bell le comunica a Eina que alcanzó el nivel 2 tres días antes; se trata de la revelación verbal de Bell en esta escena.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(113, 117, "Anuncio del nivel 2"), prologueV04Ref(139, 141, "Reiteración de Bell")]
      },
      {
        id: "v04-prologue-f13",
        category: "level-progression-and-reaction",
        statement: "Al preguntarle desde cuándo es Aventurero, Bell responde que hace mes y medio; Eina reacciona con incredulidad y exclama por la rapidez del ascenso al nivel 2.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [prologueV04Ref(145, 159, "Comprobación de la cronología de Bell"), prologueV04Ref(161, 177, "Reacción de Eina")]
      }
    ],
    notes: [
      "El informe de la aparición del Minotauro en el noveno piso se conserva como noticia recibida por el Gremio y difundida por la Familia Loki, no como observación directa de los personajes de esta escena.",
      "La aparición anterior se mantiene atribuida al relato de que fue un accidente en el regreso de la Familia Loki; no se confirma su causa.",
      "La posible alteración de la estructura del Calabozo y el nacimiento de Minotauros en los Pisos Superiores son hipótesis de los Aventureros.",
      "El ascenso al nivel 2 queda registrado como declaración de Bell en el prólogo, sin sustituir la revisión de su Estado en otras escenas.",
      "La imagen Base64 de la línea 179 se preserva en el Markdown y no se interpreta como evidencia."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });


  const EPILOGUE_V04_TITLE = "Epílogo – La Siguiente Etapa";
  function epilogueV04Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v04",
      path: "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
      expectedBlobSha: "5068001027434fde88a3973f458c8f7e4550698d",
      lineStart,
      lineEnd,
      chapter: EPILOGUE_V04_TITLE,
      sectionPath: [EPILOGUE_V04_TITLE, section]
    };
  }

  const EPILOGUE_V04 = Object.freeze({
    id: "dmr-065-v04-epilogue",
    volumeId: "v04",
    chapterNumber: 4,
    unitType: "epilogue",
    unitNumber: 0,
    title: EPILOGUE_V04_TITLE,
    lineStart: 5123,
    lineEnd: 5490,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: epilogueV04Ref(5123, 5490, "Epílogo completo"),
    summary: "Una semana después de recibir la daga que Welf fabricó, Bell le cuenta a Eina que el herrero pertenece a la familia Crosso y vuelve a mostrar su Estado. Diez días después de subir al nivel 2, Bell ya presenta F como su capacidad más alta y propone que el equipo de tres integrantes avance a los Pisos Intermedios. Eina autoriza el intento bajo la condición de que todos lleven Lana de Salamandra y regresen si aparece peligro. En el Calabozo, Bell, Welf y Lili combaten coordinadamente: Bell utiliza Ushiwakamaru y la Daga de Hestia, Welf cubre sus flancos y Lili aporta apoyo táctico. Antes de cruzar, organizan la formación y expresan qué significa para ellos aventurarse juntos. Bell entra en los Pisos Intermedios consciente del peligro, pero confiando en sus compañeros.",
    segments: [
      {
        id: "dmr-065-v04-epilogue-s01",
        label: "Welf, el Estado de Bell y la autorización de Eina",
        lineStart: 5123,
        lineEnd: 5232,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Una semana después de obtener la daga, Bell informa a Eina de su contrato directo con Welf. Eina reconoce el apellido Crosso por la reputación de la familia en la fabricación de Espadas Mágicas, mientras el texto explica que Welf rechaza esos encargos y recibe comentarios despectivos de algunos clientes. Bell piensa que no debería juzgarlo por esa medida. Luego muestra su Estado: nivel 2, con F como su mejor valor. El texto sitúa la escena diez días después de su ascenso. Bell propone avanzar con un equipo de tres; Eina lo considera apenas apto para los Pisos Intermedios y entrega cupones para Lana de Salamandra, cuyo uso exige a todos los integrantes. Le pide prudencia y que vuelva inmediatamente si hay peligro.",
        evidenceRefs: [
          epilogueV04Ref(5125, 5129, "Bloque 1 · reunión de Bell y Eina en el Gremio"),
          epilogueV04Ref(5131, 5143, "Bloque 1 · reconocimiento del apellido Crosso"),
          epilogueV04Ref(5147, 5153, "Bloque 1 · rechazo de Welf a fabricar Espadas Mágicas y perspectiva de Bell"),
          epilogueV04Ref(5155, 5169, "Bloque 1 · solicitud de Bell y Estado mostrado"),
          epilogueV04Ref(5173, 5177, "Bloque 1 · diez días desde el ascenso y crecimiento de capacidades"),
          epilogueV04Ref(5179, 5189, "Bloque 1 · propuesta de avanzar y evaluación del equipo"),
          epilogueV04Ref(5193, 5213, "Bloque 1 · cupones y requisito de Lana de Salamandra"),
          epilogueV04Ref(5215, 5231, "Bloque 1 · advertencia de Eina y partida al Calabozo")
        ]
      },
      {
        id: "dmr-065-v04-epilogue-s02",
        label: "Combate en la niebla y cooperación del equipo",
        lineStart: 5233,
        lineEnd: 5384,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "En la niebla del piso 12, Bell combate con la daga roja en la mano izquierda y la Daga de Hestia en la derecha. Lili reconoce la proximidad de la salida hacia el piso 13. El grupo localiza la abertura que conduce a los Pisos Intermedios. Bell utiliza Ushiwakamaru, fabricada por Welf con un Cuerno de Minotauro, para destruir a un Duro Blindado. Welf elimina otros monstruos y queda desestabilizado por el sonido del Murciélago Malvado cuando un Orco lo amenaza. Bell no puede usar Firebolt porque Welf obstruye la trayectoria y pide a Lili la Espada Larga que llevaba guardada; con ella detiene el golpe del Orco y Welf lo remata. Lili dispara contra el Murciélago Malvado.",
        evidenceRefs: [
          epilogueV04Ref(5235, 5249, "Bloque 2 · dagas de Bell contra Silverback e Imp"),
          epilogueV04Ref(5251, 5265, "Bloque 2 · niebla, orientación de Lili y ruta de salida"),
          epilogueV04Ref(5267, 5275, "Bloque 2 · abertura hacia los Pisos Intermedios"),
          epilogueV04Ref(5277, 5295, "Bloque 2 · Ushiwakamaru y el Duro Blindado"),
          epilogueV04Ref(5297, 5303, "Bloque 2 · apoyo de Welf y protección del flanco"),
          epilogueV04Ref(5305, 5325, "Bloque 2 · avance del Orco y efecto del Murciélago Malvado"),
          epilogueV04Ref(5327, 5349, "Bloque 2 · decisión de Bell y entrega coordinada de la Espada Larga"),
          epilogueV04Ref(5351, 5383, "Bloque 2 · defensa de Bell, remate de Welf y disparo de Lili")
        ]
      },
      {
        id: "dmr-065-v04-epilogue-s03",
        label: "Formación, entusiasmo y entrada a los Pisos Intermedios",
        lineStart: 5385,
        lineEnd: 5490,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Después del combate, Lili asigna a Welf la vanguardia, a Bell la defensa intermedia y el apoyo, y a sí misma la retaguardia. Advierte que el equipo es inestable y tiene poco poder de fuego desde esa posición. Welf no quiere retroceder porque busca convertirse pronto en un herrero de alto rango. Bell reconoce que disfruta de la dinámica del grupo y de descubrir cosas nuevas con compañeros. Los tres se preparan y se acercan a la entrada. Bell siente el terror de lo que hay delante, pero piensa que no está solo y confía en sus compañeros, aunque pertenezcan a Familias distintas. El segmento incluye imágenes Base64 después del cierre textual; ninguna se usa como evidencia.",
        evidenceRefs: [
          epilogueV04Ref(5387, 5405, "Bloque 3 · distribución de posiciones del equipo"),
          epilogueV04Ref(5405, 5409, "Bloque 3 · advertencia táctica de Lili"),
          epilogueV04Ref(5411, 5415, "Bloque 3 · motivación de Welf para avanzar"),
          epilogueV04Ref(5419, 5437, "Bloque 3 · Bell reconoce que se siente parte del equipo"),
          epilogueV04Ref(5439, 5453, "Bloque 3 · aventura, descubrimiento y reacción de los compañeros"),
          epilogueV04Ref(5455, 5467, "Bloque 3 · preparación y aproximación a la entrada"),
          epilogueV04Ref(5469, 5481, "Bloque 3 · pensamientos de Bell y entrada a los Pisos Intermedios")
        ]
      }
    ],
    entityCandidates: [
      { id: "v04-epilogue-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: epilogueV04Ref(5125, 5129, "Bloque 1 · sede del Gremio") },
      { id: "v04-epilogue-entity-eina", name: "Eina", category: "character-candidate-name-incomplete", sourceRef: epilogueV04Ref(5129, 5137, "Bloque 1 · conversación con Bell") },
      { id: "v04-epilogue-entity-welf", name: "Welf", category: "character-candidate-name-incomplete", sourceRef: epilogueV04Ref(5137, 5153, "Bloque 1 · contrato y reputación de Welf") },
      { id: "v04-epilogue-entity-crosso", name: "Familia Crosso", category: "lineage-organization-candidate", sourceRef: epilogueV04Ref(5131, 5151, "Bloque 1 · apellido y reputación Crosso") },
      { id: "v04-epilogue-entity-hephaestus", name: "Familia Hefesto", category: "organization-candidate", sourceRef: epilogueV04Ref(5147, 5149, "Bloque 1 · afiliación de Welf") },
      { id: "v04-epilogue-entity-orario", name: "Orario", category: "location-candidate", sourceRef: epilogueV04Ref(5143, 5143, "Bloque 1 · presencia de un Crosso en Orario") },
      { id: "v04-epilogue-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: epilogueV04Ref(5165, 5169, "Bloque 1 · encabezado del Estado") },
      { id: "v04-epilogue-entity-lili", name: "Lili", category: "character-candidate-name-incomplete", sourceRef: epilogueV04Ref(5185, 5185, "Bloque 1 · composición del equipo") },
      { id: "v04-epilogue-entity-babel", name: "Babel", category: "location-candidate", sourceRef: epilogueV04Ref(5201, 5205, "Bloque 1 · lugar del descuento") },
      { id: "v04-epilogue-entity-salamander-wool", name: "Lana de Salamandra", category: "protective-equipment-candidate", sourceRef: epilogueV04Ref(5201, 5209, "Bloque 1 · cupones y requisito de protección") },
      { id: "v04-epilogue-entity-spirit", name: "Espíritu", category: "being-concept-candidate", sourceRef: epilogueV04Ref(5209, 5209, "Bloque 1 · explicación de la protección") },
      { id: "v04-epilogue-entity-middle-floors", name: "Pisos Intermedios", category: "location-candidate", sourceRef: epilogueV04Ref(5181, 5189, "Bloque 1 · destino propuesto") },
      { id: "v04-epilogue-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: epilogueV04Ref(5231, 5231, "Bloque 1 · destino de la expedición") },
      { id: "v04-epilogue-entity-floor12", name: "Piso 12", category: "location-candidate", sourceRef: epilogueV04Ref(5253, 5257, "Bloque 2 · niebla y escalera") },
      { id: "v04-epilogue-entity-floor13", name: "Piso 13", category: "location-candidate", sourceRef: epilogueV04Ref(5183, 5185, "Bloque 1 · comienzo de los Pisos Intermedios") },
      { id: "v04-epilogue-entity-silverback", name: "Silverback", category: "creature-candidate", sourceRef: epilogueV04Ref(5235, 5239, "Bloque 2 · primer monstruo de la secuencia") },
      { id: "v04-epilogue-entity-hestia-knife", name: "Daga de Hestia", category: "weapon-candidate", sourceRef: epilogueV04Ref(5241, 5241, "Bloque 2 · arma de la mano derecha") },
      { id: "v04-epilogue-entity-imp", name: "Imp", category: "creature-candidate", sourceRef: epilogueV04Ref(5245, 5249, "Bloque 2 · monstruo abatido por Bell") },
      { id: "v04-epilogue-entity-armored", name: "Duro Blindado", category: "creature-candidate", sourceRef: epilogueV04Ref(5283, 5287, "Bloque 2 · monstruo destruido por Ushiwakamaru") },
      { id: "v04-epilogue-entity-ushiwakamaru", name: "Ushiwakamaru", category: "weapon-name-candidate", sourceRef: epilogueV04Ref(5289, 5295, "Bloque 2 · daga creada por Welf") },
      { id: "v04-epilogue-entity-minotaur-horn", name: "Cuerno de Minotauro", category: "material-candidate", sourceRef: epilogueV04Ref(5291, 5291, "Bloque 2 · material de Ushiwakamaru") },
      { id: "v04-epilogue-entity-orc", name: "Orco", category: "creature-candidate", sourceRef: epilogueV04Ref(5305, 5321, "Bloque 2 · monstruo que ataca a Welf") },
      { id: "v04-epilogue-entity-deadwood", name: "Madera Muerta", category: "weapon-candidate", sourceRef: epilogueV04Ref(5311, 5321, "Bloque 2 · arma natural del Orco") },
      { id: "v04-epilogue-entity-evil-bat", name: "Murciélago Malvado", category: "creature-candidate", sourceRef: epilogueV04Ref(5313, 5319, "Bloque 2 · ataque sonoro") },
      { id: "v04-epilogue-entity-long-sword", name: "Espada Larga", category: "weapon-candidate", sourceRef: epilogueV04Ref(5335, 5361, "Bloque 2 · arma utilizada para defender a Welf") },
      { id: "v04-epilogue-entity-firebolt", name: "Firebolt", category: "magic-candidate", sourceRef: epilogueV04Ref(5327, 5329, "Bloque 2 · magia que Bell no puede utilizar en esa trayectoria") },
      { id: "v04-epilogue-entity-magic-stone", name: "Piedra Mágica", category: "material-candidate", sourceRef: epilogueV04Ref(5285, 5287, "Bloque 2 · piedra destruida junto al monstruo") },
      { id: "v04-epilogue-entity-status", name: "Estado", category: "system-concept-candidate", sourceRef: epilogueV04Ref(5161, 5175, "Bloque 1 · revisión del Estado de Bell") }
    ],
    narrativeFindings: [
      {
        id: "v04-epilogue-f01",
        category: "chronology-and-party",
        statement: "Una semana después de obtener la daga recién creada, Bell informa a Eina que Welf es su nuevo compañero herrero y que ambos han establecido un contrato directo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5137, 5137, "Una semana después de obtener la daga")]
      },
      {
        id: "v04-epilogue-f02",
        category: "identity-and-reputation",
        statement: "Eina reconoce el apellido Crosso como el de una familia conocida en Orario por sus herreros de Espadas Mágicas; el pasaje presenta ese reconocimiento desde su conocimiento.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5131, 5143, "Reconocimiento de Crosso por Eina")]
      },
      {
        id: "v04-epilogue-f03",
        category: "character-and-reputation",
        statement: "La reputación de Welf no se ha extendido como cabría esperar porque continúa rechazando solicitudes de clientes para fabricar Espadas Mágicas.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5147, 5151, "Rechazo de encargos de Espadas Mágicas")]
      },
      {
        id: "v04-epilogue-f04",
        category: "attributed-opinion",
        statement: "El juicio despectivo de que un Crosso incapaz de fabricar Espadas Mágicas sería basura se atribuye a algunos clientes; no se registra como valoración objetiva del narrador.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5149, 5153, "Comentarios atribuidos a clientes y reflexión de Bell")]
      },
      {
        id: "v04-epilogue-f05",
        category: "character-perspective",
        statement: "Bell considera injusto medir el valor de Welf por su disposición a fabricar Espadas Mágicas y siente tristeza al pensar en el trato que recibe.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5151, 5153, "Pensamiento de Bell sobre Welf")]
      },
      {
        id: "v04-epilogue-f06",
        category: "status-and-progression",
        statement: "Bell vuelve a mostrar su Estado, que lo identifica como nivel 2 y presenta Fuerza G267, Resistencia H144, Destreza G288, Agilidad F375, Magia H189 y Suerte I; el panel es el contenido mostrado en la escena.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5155, 5169, "Solicitud de revisión y valores del Estado")]
      },
      {
        id: "v04-epilogue-f07",
        category: "status-and-progression",
        statement: "El narrador sitúa la escena diez días después del ascenso de Bell al nivel 2 y dice que su capacidad más alta ya alcanzó F, tres rangos por encima de I.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5173, 5177, "Tiempo desde el ascenso y aumento de capacidad")]
      },
      {
        id: "v04-epilogue-f08",
        category: "party-planning-and-risk",
        statement: "Bell sostiene que el equipo ya tiene tres integrantes y propone avanzar a los Pisos Intermedios; Eina evalúa que la composición, con Welf en nivel 1 como vanguardia, Lili como Ayudante y el poder de Bell, apenas alcanza el margen para intentarlo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5179, 5189, "Propuesta de Bell y evaluación de Eina")]
      },
      {
        id: "v04-epilogue-f09",
        category: "equipment-and-safety",
        statement: "Eina entrega tres cupones de descuento para Lana de Salamandra y condiciona el permiso para entrar en los Pisos Intermedios a que todo el equipo prepare esa protección, que describe como un encanto de un Espíritu.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5193, 5213, "Cupones y condición de protección")]
      },
      {
        id: "v04-epilogue-f10",
        category: "safety-instruction",
        statement: "Eina prohíbe a Bell actuar imprudentemente y le exige regresar de inmediato si la situación se vuelve peligrosa; Bell acepta su advertencia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5215, 5225, "Advertencia y promesa de Bell")]
      },
      {
        id: "v04-epilogue-f11",
        category: "combat-and-equipment",
        statement: "En el combate dentro de la niebla, Bell utiliza una daga roja en la mano izquierda y la Daga de Hestia en la derecha; la primera incapacita a un Silverback y la segunda corta a un Imp.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5235, 5249, "Dagas de Bell contra Silverback e Imp")]
      },
      {
        id: "v04-epilogue-f12",
        category: "dungeon-navigation",
        statement: "La niebla del piso 12 oculta parcialmente la habitación y Lili, gracias a su buena visión, identifica que se aproximan a la escalera que conecta con el piso 13.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5251, 5265, "Orientación de Lili en la niebla")]
      },
      {
        id: "v04-epilogue-f13",
        category: "dungeon-geography",
        statement: "El grupo localiza una gran abertura en una pared rocosa, identificada por Bell como la entrada que conduce a los Pisos Intermedios; hay grupos de monstruos en la habitación.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5267, 5275, "Entrada a los Pisos Intermedios")]
      },
      {
        id: "v04-epilogue-f14",
        category: "weapon-and-crafting",
        statement: "Ushiwakamaru es una daga de unos quince centímetros de ancho creada por Welf con un Cuerno de Minotauro; el texto la distingue de la Daga de Hestia por su poder destructivo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5289, 5295, "Descripción y origen de Ushiwakamaru")]
      },
      {
        id: "v04-epilogue-f15",
        category: "combat",
        statement: "Bell utiliza Ushiwakamaru para destruir a un Duro Blindado y romper inmediatamente su Piedra Mágica; el resultado se describe en esta escena de combate.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5277, 5287, "Ataque contra el Duro Blindado")]
      },
      {
        id: "v04-epilogue-f16",
        category: "teamwork-and-combat",
        statement: "Welf observa con satisfacción el uso que Bell hace de su creación y corta a dos Imps que Bell había pasado por alto, mostrando apoyo directo durante el avance.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5297, 5303, "Apoyo de Welf")]
      },
      {
        id: "v04-epilogue-f17",
        category: "combat-and-threat",
        statement: "Un Murciélago Malvado emite una onda sonora que destruye temporalmente el equilibrio de Welf mientras un Orco avanza para golpearlo con Madera Muerta.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5305, 5325, "Amenaza del Orco y ataque sonoro")]
      },
      {
        id: "v04-epilogue-f18",
        category: "combat-and-coordination",
        statement: "Bell descarta usar Firebolt porque Welf bloquea la trayectoria hacia el Orco y pide a Lili la Espada Larga que lleva en la mochila; Lili prepara el arma para que Bell pueda extraerla al pasar.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5327, 5349, "Intercambio coordinado de la Espada Larga")]
      },
      {
        id: "v04-epilogue-f19",
        category: "teamwork-and-combat",
        statement: "Bell rompe el arma del Orco con la Espada Larga y lo supera con una cuchillada; Welf, ya recuperado, remata al monstruo y Bell le responde que son compañeros. Lili dispara después contra el Murciélago Malvado.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5351, 5383, "Defensa de Bell, remate de Welf y disparo de Lili")]
      },
      {
        id: "v04-epilogue-f20",
        category: "party-roles",
        statement: "Lili organiza la formación prevista para los Pisos Intermedios: Welf será la vanguardia, Bell ocupará la posición intermedia y lo apoyará, y Lili quedará en la retaguardia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5387, 5405, "Distribución de posiciones")]
      },
      {
        id: "v04-epilogue-f21",
        category: "party-risk-assessment",
        statement: "Lili advierte que el equipo es extremadamente inestable y que usar a una Ayudante como retaguardia reduce el poder de fuego, por lo que una situación difícil sería muy complicada de revertir.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5405, 5409, "Advertencia táctica de Lili")]
      },
      {
        id: "v04-epilogue-f22",
        category: "character-motivation",
        statement: "Welf rechaza la idea de retroceder porque necesita convertirse pronto en un herrero de alto rango y considera que tienen un atajo delante; la motivación se mantiene atribuida a su diálogo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5411, 5415, "Motivación expresada por Welf")]
      },
      {
        id: "v04-epilogue-f23",
        category: "character-perspective-and-theme",
        statement: "Bell se siente contento porque él, Lili y Welf ya funcionan como un equipo; expresa entusiasmo por aventurarse juntos, descubrir lugares y cosas nuevas, ayudarse y compartir la alegría del recorrido.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5419, 5453, "Entusiasmo de Bell y significado de la aventura")]
      },
      {
        id: "v04-epilogue-f24",
        category: "transition-and-character-perspective",
        statement: "El grupo se prepara para entrar en los Pisos Intermedios. Bell reconoce el peligro del entorno, pero piensa que no está solo porque cuenta con compañeros fiables de Familias distintas y avanza con confianza; la aspiración dorada se conserva como imagen narrativa, no como habilidad nueva.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [epilogueV04Ref(5455, 5481, "Entrada, confianza en los compañeros y aspiración dorada")]
      }
    ],
    interpretationLimits: [
      "La reputación de los Crosso y el juicio negativo sobre Welf se conservan como conocimiento de Eina y comentarios atribuidos a algunos clientes; no se convierten en una evaluación universal.",
      "La reflexión de Bell sobre el valor de Welf es una perspectiva del personaje, no un hecho externo ni una descripción objetiva de la Familia Crosso.",
      "El Estado se registra tal como aparece reproducido en la escena; no se trata de una verificación externa o una segunda captura independiente.",
      "La evaluación de Eina sobre la aptitud del equipo para los Pisos Intermedios y su condición de equipar Lana de Salamandra son instrucciones de Eina en esta conversación.",
      "La composición del equipo y la formación prevista no garantizan que cualquier combate futuro sea seguro; Lili advierte explícitamente sobre la vulnerabilidad del grupo.",
      "La desventaja de Firebolt se limita a la trayectoria bloqueada por Welf en esa situación; no implica una limitación general de la magia.",
      "El entusiasmo de Bell y la aspiración dorada se mantienen como perspectiva e imagen narrativa, no como un nuevo poder o afirmación de Continuity Guard.",
      "Las imágenes Base64 de las líneas 5483, 5485, 5487 y 5489 se preservan en el Markdown y no se utilizan como evidencia."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });


  const SHORT_STORY_V04_01_TITLE = "Historia Corta 01 – MisionxMision";
  function shortStoryV04_01Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v04",
      path: "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
      expectedBlobSha: "5068001027434fde88a3973f458c8f7e4550698d",
      lineStart,
      lineEnd,
      chapter: SHORT_STORY_V04_01_TITLE,
      sectionPath: [SHORT_STORY_V04_01_TITLE, section]
    };
  }

  const SHORT_STORY_V04_01 = Object.freeze({
    id: "dmr-065-v04-short-story-01",
    volumeId: "v04",
    chapterNumber: 5,
    unitType: "short-story",
    unitNumber: 1,
    title: SHORT_STORY_V04_01_TITLE,
    lineStart: 5491,
    lineEnd: 6806,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: shortStoryV04_01Ref(5491, 6806, "Historia Corta 01 completa"),
    summary: "Durante un día de descanso del entrenamiento y la exploración, Bell recibe de Naaza una misión para conseguir Alas de Mariposa Azul. Lili sospecha que el encargo puede aprovecharse de la ingenuidad de Bell y le enseña a distinguir las misiones oficiales de las peticiones dudosas. Ambos encuentran las Mariposas Azules en una Despensa del séptimo piso y consiguen cinco alas. Al entregar el botín, Lili descubre que las pociones ofrecidas como recompensa están diluidas. Miach se disculpa y revela la deuda de su Familia con Dian Cecht, originada por el brazo artificial de Naaza. Bell decide ayudar con una segunda misión: obtener huevos de monstruos en la Jungla de Theoro para que Naaza cree una nueva poción junto con las alas. Bell distrae a un Bradsaurus mientras Naaza y los demás recogen los huevos; Naaza demuestra su precisión con el arco y Bell combate con una Gran Espada. Con los ingredientes desarrollan la Poción Dual y venden una partida a Dian Cecht, evitando el desalojo inmediato y pagando parte de la deuda. Naaza entrega a Bell una Poción Dual adicional como recompensa final.",
    segments: [
      {
        id: "dmr-065-v04-short-story-01-s01",
        label: "Naaza encarga una misión a Bell",
        lineStart: 5491,
        lineEnd: 5564,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La historia comienza con Bell agotado por el tercer día de entrenamiento matutino con Aiz antes de explorar el Calabozo. En la Calle Principal del Oeste, Naaza, miembro de la Familia Miach, lo espera porque sabe que Bell pasa por allí. Le entrega un pergamino y solicita ayuda con una pequeña misión en nombre de ella y de Miach. Promete una recompensa adecuada y aclara que no hay una fecha límite, aunque preferiría que terminara pronto. Bell guarda el encargo y sigue hacia su encuentro con Lili.",
        evidenceRefs: [
          shortStoryV04_01Ref(5493, 5501, "Bloque 1 · mañana en Orario"),
          shortStoryV04_01Ref(5503, 5515, "Bloque 1 · cansancio y entrenamiento de Bell"),
          shortStoryV04_01Ref(5525, 5529, "Bloque 1 · encuentro con Naaza"),
          shortStoryV04_01Ref(5531, 5543, "Bloque 1 · motivo por el que Naaza esperaba a Bell"),
          shortStoryV04_01Ref(5545, 5557, "Bloque 1 · solicitud, recompensa y plazo"),
          shortStoryV04_01Ref(5559, 5563, "Bloque 1 · entrega del pergamino")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s02",
        label: "Lili sospecha del encargo y propone descansar",
        lineStart: 5565,
        lineEnd: 5628,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell le cuenta a Lili que Naaza le entregó una misión. Lili considera inusual que una Familia encomiende directamente un trabajo a un Aventurero de menor rango y sospecha que podrían estar aprovechándose de él porque aún desconoce la recompensa. Tras leer el pergamino, identifica las Alas de Mariposa Azul como parte del encargo. Recuerda que Eina había advertido a Bell que no aceptara misiones extrañas. Como Bell está agotado por entrenar con Aiz, Lili propone dedicar el día a misiones y tomarlo como descanso. Bell acepta y ambos se dirigen al Gremio para aprender cómo funcionan esos encargos.",
        evidenceRefs: [
          shortStoryV04_01Ref(5567, 5579, "Bloque 2 · sorpresa de Lili y encargos directos"),
          shortStoryV04_01Ref(5581, 5593, "Bloque 2 · revisión del pergamino y sospecha de explotación"),
          shortStoryV04_01Ref(5597, 5605, "Bloque 2 · advertencia previa y propuesta de Lili"),
          shortStoryV04_01Ref(5607, 5617, "Bloque 2 · descanso y aceptación de Bell"),
          shortStoryV04_01Ref(5619, 5627, "Bloque 2 · decisión de ir al Gremio")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s03",
        label: "Lili explica las misiones oficiales y las dudosas",
        lineStart: 5629,
        lineEnd: 5766,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Lili define una misión como una solicitud de un cliente a un Aventurero a cambio de una recompensa. En el Gremio, los pergaminos muestran el encargo, la recompensa y datos para identificar al cliente, como firma o emblema de Familia. Explica que muchas solicitudes se dirigen a los Pisos Intermedios o Inferiores, donde hay menos Aventureros capaces de llegar. También existen misiones no oficiales intermediadas por bares de Familias; algunas ocultan al cliente o presentan condiciones sospechosas. Lili recomienda evitar esas misiones incluso cuando proceden de una Familia conocida. Bell comprende que el encargo de Naaza no pasó por el Gremio y que pudo haber sido imprudente aceptarlo sin verificarlo. La misión requiere Alas de Mariposa Azul, botín de un monstruo raro del séptimo piso.",
        evidenceRefs: [
          shortStoryV04_01Ref(5631, 5641, "Bloque 3 · definición e intercambio de una misión"),
          shortStoryV04_01Ref(5645, 5667, "Bloque 3 · Gremio y datos de los pergaminos"),
          shortStoryV04_01Ref(5669, 5691, "Bloque 3 · ejemplos y distribución de las solicitudes"),
          shortStoryV04_01Ref(5693, 5707, "Bloque 3 · misiones con recompensa definida"),
          shortStoryV04_01Ref(5715, 5727, "Bloque 3 · intermediarios y misiones no oficiales"),
          shortStoryV04_01Ref(5729, 5741, "Bloque 3 · advertencia de Lili y reflexión de Bell"),
          shortStoryV04_01Ref(5745, 5765, "Bloque 3 · objetivo de la misión y plan de Lili")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s04",
        label: "La Despensa del séptimo piso y las Mariposas Azules",
        lineStart: 5767,
        lineEnd: 5974,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell recuerda que la Mariposa Azul aparece en el séptimo piso y es un monstruo raro, difícil de encontrar. Sus escamas azules tienen un efecto que cura heridas de otros monstruos. Lili conduce al grupo hacia una Despensa situada en la parte profunda del piso, donde un Cuarzo Reina libera un líquido que sirve de alimento a Hormigas Asesinas, Polillas Púrpuras y Conejos Aguja. Lili explica que los monstruos acuden allí para alimentarse y propone esperar escondidos en vez de buscar al azar. La Despensa es poco frecuentada por Aventureros porque llegar puede consumir horas y una emboscada de monstruos puede ser peligrosa. Lili cubre a ambos con una tela verde de camuflaje. Tras esperar, aparecen Mariposas Azules. Sus escamas curan heridas de monstruos; Bell supone que Naaza podría utilizarlas para desarrollar una poción. Siguiendo el plan de Lili, esperan a que salgan de la Despensa y las persiguen para recoger el botín.",
        evidenceRefs: [
          shortStoryV04_01Ref(5769, 5783, "Bloque 4 · descripción y rareza de la Mariposa Azul"),
          shortStoryV04_01Ref(5785, 5795, "Bloque 4 · recorrido hacia el séptimo piso"),
          shortStoryV04_01Ref(5797, 5817, "Bloque 4 · cambio del entorno y aproximación a la Despensa"),
          shortStoryV04_01Ref(5821, 5837, "Bloque 4 · Cuarzo Reina y monstruos que se alimentan"),
          shortStoryV04_01Ref(5839, 5861, "Bloque 4 · explicación de Lili y estrategia de espera"),
          shortStoryV04_01Ref(5863, 5885, "Bloque 4 · riesgo de la Despensa y camuflaje"),
          shortStoryV04_01Ref(5887, 5899, "Bloque 4 · ocultamiento bajo la tela"),
          shortStoryV04_01Ref(5903, 5921, "Bloque 4 · explicación de los hábitos alimenticios y riesgo"),
          shortStoryV04_01Ref(5923, 5943, "Bloque 4 · paisaje de la Despensa visto por Bell"),
          shortStoryV04_01Ref(5945, 5959, "Bloque 4 · aparición de las Mariposas Azules"),
          shortStoryV04_01Ref(5961, 5973, "Bloque 4 · escamas y seguimiento de las mariposas")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s05",
        label: "Entrega de las alas y descubrimiento de las pociones diluidas",
        lineStart: 5975,
        lineEnd: 6102,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell y Lili regresan a la superficie con cinco Alas de Mariposa Azul sin daños. Lili calcula que, si las vendieran al Gremio, podrían obtener alrededor de 9000 Varisu, aunque esa suma es una estimación y no la recompensa acordada. Naaza recibe el paquete en la sede de la Familia Miach y expresa alivio y gratitud. Ofrece dos docenas de pociones, que Bell valora en 120 000 Varisu según el precio habitual que paga. Antes de aceptar la entrega, Lili toma una muestra, examina su color y aroma y prueba una gota. Detecta que es una tintura diluida con menos de la mitad del efecto de la original y sabor añadido para disimularlo; estima que cada una vale como máximo 200 Varisu y que no alcanza para la recompensa.",
        evidenceRefs: [
          shortStoryV04_01Ref(5977, 5989, "Bloque 5 · regreso con cinco alas"),
          shortStoryV04_01Ref(5991, 5999, "Bloque 5 · estimación de Lili y descanso de Bell"),
          shortStoryV04_01Ref(6001, 6017, "Bloque 5 · entrega del botín a Naaza"),
          shortStoryV04_01Ref(6019, 6027, "Bloque 5 · reacción de Naaza"),
          shortStoryV04_01Ref(6029, 6045, "Bloque 5 · intervención de Lili antes de aceptar la recompensa"),
          shortStoryV04_01Ref(6047, 6057, "Bloque 5 · dos docenas de pociones y cálculo de Bell"),
          shortStoryV04_01Ref(6061, 6077, "Bloque 5 · inspección de la muestra"),
          shortStoryV04_01Ref(6079, 6099, "Bloque 5 · dilución, valoración y reclamación de Lili")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s06",
        label: "Miach reconoce el engaño y aparece Dian Cecht",
        lineStart: 6103,
        lineEnd: 6242,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Miach se disculpa profundamente ante Bell y promete devolver todo el dinero que la Familia Miach obtuvo engañándolo. Hestia acepta que asuma la responsabilidad y le pide que evite que vuelva a ocurrir. Miach no conocía las prácticas de Naaza, quien admite que las cuentas de la Familia estaban en una situación desesperada y que Bell fue un blanco fácil. Miach reprende a Naaza porque la fe y la confianza son esenciales para el comercio. Naaza responde que la generosidad de Miach, sus pociones gratuitas y los malentendidos que provoca con otras mujeres también perjudican las finanzas de la Familia; esto queda como su reproche. La discusión revela un préstamo pendiente. Dian Cecht llega a cobrar la cuota mensual y amenaza con desalojarlos y vender la casa si no pagan al día siguiente. Airmid lo acompaña.",
        evidenceRefs: [
          shortStoryV04_01Ref(6105, 6117, "Bloque 6 · disculpa y promesa de reembolso de Miach"),
          shortStoryV04_01Ref(6119, 6137, "Bloque 6 · Hestia acepta la disculpa y Miach reconoce la falta de supervisión"),
          shortStoryV04_01Ref(6139, 6159, "Bloque 6 · admisión de Naaza y reprensión de Miach"),
          shortStoryV04_01Ref(6161, 6173, "Bloque 6 · reproche de Naaza y presión financiera"),
          shortStoryV04_01Ref(6175, 6185, "Bloque 6 · revelación del préstamo"),
          shortStoryV04_01Ref(6187, 6217, "Bloque 6 · llegada de Dian Cecht y explicación de Lili"),
          shortStoryV04_01Ref(6219, 6231, "Bloque 6 · cuota mensual y amenaza de desalojo"),
          shortStoryV04_01Ref(6233, 6241, "Bloque 6 · salida de Dian Cecht acompañado por Airmid")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s07",
        label: "El pasado de Naaza y la deuda de la Familia Miach",
        lineStart: 6243,
        lineEnd: 6392,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Miach explica que Dian Cecht fue su rival desde el Cielo y que ambos compitieron después de llegar al Mundo Inferior. Naaza revela que fue Aventurera y que los monstruos le devoraron el brazo derecho; Miach consiguió para ella una prótesis de plata llamada Airgetlám a través de la Familia Dian Cecht. El costo obligó a Miach a tomar un préstamo y los antiguos miembros abandonaron la Familia al conocer la deuda. Naaza ya no puede combatir y trabaja fabricando pociones, pero se culpa por la situación y por no poder pagar. Hestia pregunta qué pueden hacer ante la amenaza sobre la casa. Con su permiso implícito, Bell ofrece aceptar más misiones. Él recuerda que una poción de Naaza los salvó a Lili y a él de las Hormigas Asesinas, por lo que no quiere abandonarla. Se formaliza otra misión para la Familia Miach: recolectar huevos de monstruo a cambio de un producto terminado de la nueva poción.",
        evidenceRefs: [
          shortStoryV04_01Ref(6245, 6255, "Bloque 7 · rivalidad de Miach y Dian Cecht"),
          shortStoryV04_01Ref(6257, 6279, "Bloque 7 · pasado de Naaza y brazo artificial"),
          shortStoryV04_01Ref(6281, 6293, "Bloque 7 · Airgetlám, préstamo y salida de miembros"),
          shortStoryV04_01Ref(6295, 6307, "Bloque 7 · trabajo de Naaza y culpa"),
          shortStoryV04_01Ref(6309, 6315, "Bloque 7 · perspectiva compasiva de Bell"),
          shortStoryV04_01Ref(6317, 6333, "Bloque 7 · amenaza financiera y dificultad para pedir ayuda"),
          shortStoryV04_01Ref(6335, 6343, "Bloque 7 · Bell busca la aprobación de Hestia"),
          shortStoryV04_01Ref(6345, 6359, "Bloque 7 · oferta de Bell y aceptación de Miach"),
          shortStoryV04_01Ref(6361, 6377, "Bloque 7 · razón de Bell para ayudar"),
          shortStoryV04_01Ref(6381, 6389, "Bloque 7 · registro escrito de la segunda misión")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s08",
        label: "Viaje a la Jungla de Theoro y preparación de la Poción Dual",
        lineStart: 6393,
        lineEnd: 6616,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Al día siguiente, Bell, Naaza, Miach, Hestia y Lili salen de Orario en un carro prestado para recolectar huevos de monstruo en la Jungla de Theoro. Naaza explica que planea desarrollar una nueva poción y venderla directamente a la Familia Dian Cecht para conseguir el dinero necesario. Durante el viaje, Lili pregunta por la Habilidad de Desarrollo Mezcla. Naaza confirma que la obtuvo cuando la experiencia de fabricar pociones se manifestó en su Estado; se explica que esa habilidad mejora la calidad de las pociones. Bell descubre que Naaza es nivel 2 y escucha su relato sobre el accidente que le dejó un trauma que le impide enfrentarse a monstruos. La Jungla de Theoro se encuentra al este de Orario, en la base de las montañas Alb. Allí, el grupo busca huevos de monstruos de superficie. Naaza separa a Bell, le entrega una Gran Espada y una mochila con un cebo oloroso. El objeto atrae a un Bradsaurus de cinco metros, asociado al piso 30 del Calabozo; Naaza dice que los monstruos de superficie son mucho más débiles que sus equivalentes del Calabozo.",
        evidenceRefs: [
          shortStoryV04_01Ref(6395, 6415, "Bloque 8 · salida de Orario y plan de Naaza"),
          shortStoryV04_01Ref(6417, 6431, "Bloque 8 · destino y viaje"),
          shortStoryV04_01Ref(6433, 6445, "Bloque 8 · Habilidad de Desarrollo Mezcla"),
          shortStoryV04_01Ref(6447, 6459, "Bloque 8 · nivel 2 y heridas de Naaza"),
          shortStoryV04_01Ref(6461, 6475, "Bloque 8 · trauma y advertencia sobre el peligro"),
          shortStoryV04_01Ref(6477, 6487, "Bloque 8 · prótesis y camino hacia la jungla"),
          shortStoryV04_01Ref(6489, 6501, "Bloque 8 · conversación durante el trayecto"),
          shortStoryV04_01Ref(6503, 6521, "Bloque 8 · ubicación y llegada a la Jungla de Theoro"),
          shortStoryV04_01Ref(6523, 6531, "Bloque 8 · huevos como ingrediente y reproducción de monstruos"),
          shortStoryV04_01Ref(6533, 6555, "Bloque 8 · formación y preparación del señuelo"),
          shortStoryV04_01Ref(6557, 6571, "Bloque 8 · Naaza deja a Bell con el cebo"),
          shortStoryV04_01Ref(6573, 6587, "Bloque 8 · aparición del Bradsaurus y cebo"),
          shortStoryV04_01Ref(6589, 6615, "Bloque 8 · persecución y evaluación de Naaza")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s09",
        label: "Recolección de huevos y combate contra los Bradsaurus",
        lineStart: 6617,
        lineEnd: 6694,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Naaza conduce a Hestia, Miach y Lili hasta un claro con el nido de los Bradsaurus, donde hay varias decenas de huevos. Explica que los monstruos de superficie se reproducen y que su núcleo mágico se divide entre descendientes, lo que reduce la fuerza individual respecto a los monstruos del Calabozo. Mientras Bell atrae a los Bradsaurus, los demás recogen huevos. Naaza usa su arco a distancia y dispara a los ojos de los monstruos con ayuda de su brazo artificial, derribando a dos. Bell se enfrenta al restante con la Gran Espada y lo corta con el apoyo de Naaza. Miach llama a Naaza cuando la recolección termina y el grupo regresa.",
        evidenceRefs: [
          shortStoryV04_01Ref(6619, 6633, "Bloque 9 · nido y recolección de huevos"),
          shortStoryV04_01Ref(6635, 6649, "Bloque 9 · explicación de reproducción y núcleo mágico"),
          shortStoryV04_01Ref(6651, 6667, "Bloque 9 · arco de Naaza y derribo de monstruos"),
          shortStoryV04_01Ref(6669, 6681, "Bloque 9 · Bell combate al Bradsaurus restante"),
          shortStoryV04_01Ref(6683, 6693, "Bloque 9 · final de la recolección y regreso")
        ]
      },
      {
        id: "dmr-065-v04-short-story-01-s10",
        label: "La Poción Dual y el cierre de la misión",
        lineStart: 6695,
        lineEnd: 6806,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Miach presenta a Dian Cecht el nuevo producto de la Familia Miach: una Poción Dual que cura el cuerpo y la mente. Airmid la prueba y confirma su eficacia. Miach ofrece veinte unidades para cubrir el pago que deben afrontar; Dian Cecht reconoce que el producto tiene valor comercial y las negociaciones concluyen favorablemente. El grupo espera fuera de la mansión. Naaza explica que la combinación de huevos de monstruos de superficie y Alas de Mariposa Azul permitió desarrollar la nueva poción. Miach regresa y confirma que ya no corre peligro de ser desalojado, aunque Hestia y Lili hablan de haber pagado parte de la deuda, no de haberla cancelado por completo. Miach le dice a Naaza que nunca la consideró inútil y que ella también lo ha salvado muchas veces. Naaza agradece a Bell y le entrega una Poción Dual adicional como recompensa. La misión concluye.",
        evidenceRefs: [
          shortStoryV04_01Ref(6697, 6717, "Bloque 10 · presentación y venta de la Poción Dual"),
          shortStoryV04_01Ref(6719, 6729, "Bloque 10 · resultado de la negociación"),
          shortStoryV04_01Ref(6731, 6743, "Bloque 10 · fabricación y combinación de ingredientes"),
          shortStoryV04_01Ref(6745, 6757, "Bloque 10 · regreso de Miach y alivio por la casa"),
          shortStoryV04_01Ref(6759, 6777, "Bloque 10 · Miach rechaza que Naaza sea inútil"),
          shortStoryV04_01Ref(6779, 6783, "Bloque 10 · respuesta emocional de Naaza"),
          shortStoryV04_01Ref(6785, 6803, "Bloque 10 · recompensa de Bell y cierre de la misión")
        ]
      }
    ],
    entityCandidates: [
      { id: "v04-short01-entity-bell", name: "Bell", category: "character-candidate-name-incomplete", sourceRef: shortStoryV04_01Ref(5515, 5523, "Bloque 1 · protagonista") },
      { id: "v04-short01-entity-lili", name: "Lili", category: "character-candidate-name-incomplete", sourceRef: shortStoryV04_01Ref(5567, 5573, "Bloque 2 · compañera de Bell") },
      { id: "v04-short01-entity-aiz", name: "Aizu-san", category: "character-name-variant-candidate", sourceRef: shortStoryV04_01Ref(5507, 5513, "Bloque 1 · mentora de Bell, forma escrita de la fuente") },
      { id: "v04-short01-entity-naaza", name: "Naaza", category: "character-candidate", sourceRef: shortStoryV04_01Ref(5525, 5545, "Bloque 1 · integrante de la Familia Miach") },
      { id: "v04-short01-entity-miach-familia", name: "Familia Miach", category: "organization-candidate", sourceRef: shortStoryV04_01Ref(5525, 5559, "Bloque 1 · afiliación de Naaza") },
      { id: "v04-short01-entity-miach", name: "Miach", category: "deity-candidate-name-variant", sourceRef: shortStoryV04_01Ref(5553, 5553, "Bloque 1 · referencia a Miach-sama") },
      { id: "v04-short01-entity-hestia", name: "Hestia", category: "deity-candidate-name-variant", sourceRef: shortStoryV04_01Ref(6123, 6127, "Bloque 6 · intervención de Hestia") },
      { id: "v04-short01-entity-dian-cecht", name: "Dian Cecht", category: "deity-candidate", sourceRef: shortStoryV04_01Ref(6193, 6203, "Bloque 6 · acreedor de Miach") },
      { id: "v04-short01-entity-dian-familia", name: "Familia Dian Cecht", category: "organization-candidate", sourceRef: shortStoryV04_01Ref(6211, 6217, "Bloque 6 · organización rival y proveedora médica") },
      { id: "v04-short01-entity-airmid", name: "Airmid", category: "character-candidate-name-incomplete", sourceRef: shortStoryV04_01Ref(6233, 6239, "Bloque 6 · acompañante de Dian Cecht") },
      { id: "v04-short01-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: shortStoryV04_01Ref(5625, 5667, "Bloque 3 · intermediación de misiones") },
      { id: "v04-short01-entity-orario", name: "Orario", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5495, 5501, "Bloque 1 · ciudad") },
      { id: "v04-short01-entity-west-street", name: "Calle Principal del Oeste", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5505, 5515, "Bloque 1 · ruta de Bell") },
      { id: "v04-short01-entity-northwest-street", name: "Calle Principal Noroeste", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5633, 5635, "Bloque 3 · ruta al Gremio") },
      { id: "v04-short01-entity-central-park", name: "Parque Central", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5571, 5573, "Bloque 2 · lugar de encuentro") },
      { id: "v04-short01-entity-babel", name: "Babel", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5571, 5571, "Bloque 2 · referencia al parque cercano") },
      { id: "v04-short01-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5507, 5515, "Bloque 1 · destino de exploración") },
      { id: "v04-short01-entity-blue-butterfly", name: "Mariposa Azul", category: "creature-candidate", sourceRef: shortStoryV04_01Ref(5583, 5583, "Bloque 2 · monstruo objetivo") },
      { id: "v04-short01-entity-blue-wings", name: "Alas de Mariposa Azul", category: "drop-item-candidate", sourceRef: shortStoryV04_01Ref(5583, 5583, "Bloque 2 · botín solicitado") },
      { id: "v04-short01-entity-rare-monster", name: "Monstruo Raro", category: "creature-class-concept-candidate", sourceRef: shortStoryV04_01Ref(5775, 5781, "Bloque 4 · clasificación de la Mariposa Azul") },
      { id: "v04-short01-entity-floor-seven", name: "Séptimo Piso", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5771, 5775, "Bloque 4 · hábitat de la Mariposa Azul") },
      { id: "v04-short01-entity-middle-floors", name: "Pisos Intermedios", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5677, 5679, "Bloque 3 · clases de misiones del Calabozo") },
      { id: "v04-short01-entity-lower-floors", name: "Pisos Inferiores", category: "location-candidate", sourceRef: shortStoryV04_01Ref(5677, 5689, "Bloque 3 · clases de misiones del Calabozo") },
      { id: "v04-short01-entity-queen-quartz", name: "Cuarzo Reina", category: "creature-environment-concept-candidate", sourceRef: shortStoryV04_01Ref(5827, 5835, "Bloque 4 · árbol de cristal y líquido") },
      { id: "v04-short01-entity-pantry", name: "Despensa", category: "dungeon-location-concept-candidate", sourceRef: shortStoryV04_01Ref(5797, 5803, "Bloque 4 · nombre de la zona profunda") },
      { id: "v04-short01-entity-killer-ant", name: "Hormiga Asesina", category: "creature-candidate", sourceRef: shortStoryV04_01Ref(5793, 5795, "Bloque 4 · monstruo del séptimo piso") },
      { id: "v04-short01-entity-purple-moth", name: "Polilla Púrpura", category: "creature-candidate", sourceRef: shortStoryV04_01Ref(5837, 5837, "Bloque 4 · criatura que bebe del manantial") },
      { id: "v04-short01-entity-needle-rabbit", name: "Conejo Aguja", category: "creature-candidate", sourceRef: shortStoryV04_01Ref(5837, 5837, "Bloque 4 · criatura que bebe del manantial") },
      { id: "v04-short01-entity-magic-stone", name: "Piedra Mágica", category: "material-candidate", sourceRef: shortStoryV04_01Ref(5795, 5795, "Bloque 4 · núcleo del monstruo") },
      { id: "v04-short01-entity-potion", name: "Poción", category: "consumable-concept-candidate", sourceRef: shortStoryV04_01Ref(5593, 5593, "Bloque 2 · compras previas de Bell") },
      { id: "v04-short01-entity-original-tincture", name: "Tintura original", category: "consumable-concept-candidate", sourceRef: shortStoryV04_01Ref(6085, 6085, "Bloque 5 · producto diluido") },
      { id: "v04-short01-entity-varisu", name: "Varisu", category: "currency-concept-candidate", sourceRef: shortStoryV04_01Ref(5991, 5991, "Bloque 5 · valoración de las alas") },
      { id: "v04-short01-entity-loan", name: "Préstamo de la Familia Miach", category: "financial-obligation-candidate", sourceRef: shortStoryV04_01Ref(6173, 6181, "Bloque 6 · deuda con Dian Cecht") },
      { id: "v04-short01-entity-airgetlam", name: "Airgetlám", category: "prosthetic-equipment-candidate", sourceRef: shortStoryV04_01Ref(6271, 6283, "Bloque 7 · prótesis de Naaza") },
      { id: "v04-short01-entity-mix", name: "Mezcla", category: "development-skill-candidate", sourceRef: shortStoryV04_01Ref(6433, 6445, "Bloque 8 · habilidad de fabricación de pociones") },
      { id: "v04-short01-entity-blacksmithing", name: "Herrería", category: "development-skill-candidate", sourceRef: shortStoryV04_01Ref(6441, 6445, "Bloque 8 · comparación de habilidades profesionales") },
      { id: "v04-short01-entity-experience", name: "Puntos de Experiencia", category: "system-concept-candidate", sourceRef: shortStoryV04_01Ref(6433, 6439, "Bloque 8 · manifestación de Mezcla") },
      { id: "v04-short01-entity-theoro", name: "Jungla de Theoro", category: "location-candidate", sourceRef: shortStoryV04_01Ref(6423, 6427, "Bloque 8 · destino de la segunda misión") },
      { id: "v04-short01-entity-alb-mountains", name: "Montañas Alb", category: "location-candidate", sourceRef: shortStoryV04_01Ref(6511, 6517, "Bloque 8 · ubicación geográfica de la jungla") },
      { id: "v04-short01-entity-monster-eggs", name: "Huevos de monstruo", category: "ingredient-candidate", sourceRef: shortStoryV04_01Ref(6381, 6389, "Bloque 7 · objetivo de la segunda misión") },
      { id: "v04-short01-entity-great-sword", name: "Gran Espada", category: "weapon-candidate", sourceRef: shortStoryV04_01Ref(6543, 6551, "Bloque 8 · arma entregada a Bell") },
      { id: "v04-short01-entity-bradsaurus", name: "Bradsaurus", category: "creature-candidate", sourceRef: shortStoryV04_01Ref(6601, 6607, "Bloque 8 · monstruo atraído por el cebo") },
      { id: "v04-short01-entity-bait", name: "Ítem trampa", category: "item-concept-candidate", sourceRef: shortStoryV04_01Ref(6583, 6587, "Bloque 8 · cebo oloroso") },
      { id: "v04-short01-entity-surface-monsters", name: "Monstruos de superficie", category: "creature-population-concept-candidate", sourceRef: shortStoryV04_01Ref(6611, 6611, "Bloque 8 · diferencia con monstruos del Calabozo") },
      { id: "v04-short01-entity-dual-potion", name: "Poción Dual", category: "consumable-name-candidate", sourceRef: shortStoryV04_01Ref(6711, 6711, "Bloque 10 · nuevo producto") }
    ],
    narrativeFindings: [
      { id: "v04-short01-f01", category: "character-perspective-and-training", statement: "Bell lleva tres días entrenando con Aiz antes del amanecer y llega agotado al recorrido por Orario; explica que busca hacerse más fuerte para alcanzar a su mentora.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5503, 5515, "Entrenamiento previo y motivación de Bell")] },
      { id: "v04-short01-f02", category: "mission-and-request", statement: "Naaza, integrante de la Familia Miach, espera a Bell en la Calle Principal del Oeste porque conoce su ruta habitual y le entrega un encargo en nombre de ella y de Miach.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5525, 5543, "Encuentro y motivo de la solicitud")] },
      { id: "v04-short01-f03", category: "mission-terms", statement: "Naaza promete una recompensa adecuada por la misión y aclara que no hay fecha límite, aunque agradecería que Bell terminara pronto.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5545, 5557, "Condiciones iniciales del encargo")] },
      { id: "v04-short01-f04", category: "risk-assessment", statement: "Lili considera inusual que una Familia encargue directamente una misión a un Aventurero de menor rango y sospecha que Naaza podría estar aprovechándose de Bell porque todavía no conoce la recompensa.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5575, 5593, "Sospecha de Lili ante el encargo")] },
      { id: "v04-short01-f05", category: "character-care-and-rest", statement: "Lili propone dedicar el día a misiones y tomarlo como descanso porque Bell parece agotado por sus entrenamientos matutinos; Bell acepta la propuesta.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5597, 5617, "Propuesta de descanso y aceptación")] },
      { id: "v04-short01-f06", category: "mission-system", statement: "Lili define una misión como una solicitud de un cliente a un Aventurero a cambio de una recompensa cuyo valor debería corresponder al trabajo realizado.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5631, 5641, "Definición de misión")] },
      { id: "v04-short01-f07", category: "guild-procedure", statement: "Los pergaminos del Gremio presentan el contenido de la misión, su recompensa y datos para acreditar al cliente, como una firma o el emblema de una Familia.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5663, 5667, "Información en los pergaminos")] },
      { id: "v04-short01-f08", category: "mission-economy", statement: "Lili explica que muchas solicitudes oficiales del Calabozo se dirigen a los Pisos Intermedios o Inferiores, donde hay menos Aventureros capaces de llegar; los encargos de los Pisos Superiores son menos necesarios porque muchos equipos pueden acceder a ellos.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5677, 5691, "Distribución de misiones por pisos")] },
      { id: "v04-short01-f09", category: "mission-risk-and-trust", statement: "Lili advierte que los encargos no aprobados por el Gremio y los intermediados por bares pueden ocultar al cliente o presentar condiciones sospechosas; recomienda evitarlos incluso cuando proceden de una Familia conocida.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5703, 5727, "Advertencia sobre misiones no oficiales")] },
      { id: "v04-short01-f10", category: "mission-and-attribution", statement: "Bell comprende que la solicitud de Naaza no fue gestionada por el Gremio y reconoce que quizá fue imprudente aceptarla sin verificar las condiciones.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5729, 5739, "Reflexión de Bell sobre el encargo")] },
      { id: "v04-short01-f11", category: "quest-objective", statement: "El encargo de Naaza requiere obtener Alas de Mariposa Azul, botín de un monstruo raro que aparece en los Pisos Superiores, concretamente en el séptimo piso.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5581, 5583, "Objetivo en el pergamino"), shortStoryV04_01Ref(5745, 5753, "Identificación del objetivo y ubicación")] },
      { id: "v04-short01-f12", category: "creature-and-item-properties", statement: "La narración describe a la Mariposa Azul como un monstruo raro y difícil de encontrar; sus escamas azules tienen un efecto que cura heridas de otros monstruos.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5769, 5781, "Rareza de la Mariposa Azul"), shortStoryV04_01Ref(5961, 5967, "Propiedades de sus escamas")] },
      { id: "v04-short01-f13", category: "strategy-and-dungeon-location", statement: "Lili propone buscar las Mariposas Azules en una Despensa del séptimo piso y esperar a que acudan allí, en lugar de rastrearlas al azar.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5853, 5861, "Estrategia de Lili")] },
      { id: "v04-short01-f14", category: "dungeon-ecology", statement: "En la Despensa, un Cuarzo Reina libera un líquido que atrae a Hormigas Asesinas, Polillas Púrpuras y Conejos Aguja; Lili explica que los monstruos lo consumen como fuente de alimento.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5827, 5837, "Cuarzo Reina y criaturas que se alimentan"), shortStoryV04_01Ref(5843, 5851, "Explicación de Lili sobre la Despensa")] },
      { id: "v04-short01-f15", category: "dungeon-risk", statement: "Las Despensas suelen encontrarse en zonas profundas; el tiempo de viaje y el riesgo de quedar rodeado por hordas hacen que los Aventureros no suelan elegirlas como campo de batalla.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5867, 5875, "Riesgo de ser descubierto"), shortStoryV04_01Ref(5915, 5921, "Distancia y riesgo de las Despensas")] },
      { id: "v04-short01-f16", category: "stealth-and-equipment", statement: "Lili utiliza una tela verde de camuflaje para ocultarse con Bell entre las paredes de la Despensa y evitar que los monstruos los detecten mientras esperan.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5873, 5885, "Tela de camuflaje y ocultamiento"), shortStoryV04_01Ref(5903, 5909, "Conversación mientras permanecen escondidos")] },
      { id: "v04-short01-f17", category: "mission-completion", statement: "Bell y Lili esperan a que las Mariposas Azules abandonen la Despensa, las siguen y obtienen cinco alas sin daños antes de regresar a la superficie.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5969, 5973, "Decisión de seguirlas"), shortStoryV04_01Ref(5981, 5989, "Regreso con cinco alas")] },
      { id: "v04-short01-f18", category: "reward-estimate", statement: "Lili estima que las cinco alas podrían venderse por unos 9000 Varisu en el Gremio si permanecen intactas; es una valoración hipotética, no una recompensa cobrada.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(5987, 5993, "Estimación de Lili sobre el botín")] },
      { id: "v04-short01-f19", category: "reward-and-inspection", statement: "Naaza ofrece dos docenas de pociones como recompensa por las alas; Bell calcula que valdrían 120 000 Varisu al precio habitual que paga por unidad.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6047, 6055, "Caja de recompensa y cálculo de Bell")] },
      { id: "v04-short01-f20", category: "fraud-detection", statement: "Lili inspecciona una poción y descubre que es una tintura diluida, con menos de la mitad del efecto de la original y sabor añadido para disimular la alteración; estima que vale como máximo 200 Varisu y que la cantidad ofrecida no cubre la recompensa.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6067, 6077, "Inspección de la muestra"), shortStoryV04_01Ref(6079, 6099, "Conclusión de Lili sobre la dilución y el valor")] },
      { id: "v04-short01-f21", category: "accountability-and-restitution", statement: "Miach se disculpa ante Bell y promete devolver todo el dinero que la Familia Miach le había obtenido mediante el engaño; afirma que no conocía esas prácticas y asume la responsabilidad de supervisión.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6105, 6117, "Disculpa y promesa de reembolso"), shortStoryV04_01Ref(6129, 6135, "Miach explica que desconocía la conducta")] },
      { id: "v04-short01-f22", category: "character-conflict-and-finances", statement: "Naaza reconoce que las cuentas de la Familia Miach estaban en una situación desesperada y que Bell fue un blanco fácil; Miach le reprocha haber sacrificado la confianza de los clientes por dinero.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6151, 6159, "Admisión de Naaza y respuesta de Miach")] },
      { id: "v04-short01-f23", category: "attributed-character-opinion", statement: "Naaza reprocha a Miach su generosidad con las pociones y que provoque malentendidos con otras mujeres sin darse cuenta; el pasaje conserva ese reclamo como perspectiva de Naaza.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6161, 6171, "Reproche de Naaza y respuesta de Miach")] },
      { id: "v04-short01-f24", category: "debt-and-risk", statement: "Dian Cecht llega a cobrar la cuota mensual de un préstamo y amenaza con desalojar a la Familia Miach y vender su casa si no reciben el pago al día siguiente; Airmid lo acompaña.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6173, 6183, "Revelación de la deuda"), shortStoryV04_01Ref(6193, 6203, "Llegada del acreedor"), shortStoryV04_01Ref(6221, 6239, "Amenaza y acompañante")] },
      { id: "v04-short01-f25", category: "history-and-rivalry", statement: "Miach cuenta que Dian Cecht fue su rival desde el Cielo y que la competencia entre ambas Familias continuó después de su llegada al Mundo Inferior.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6245, 6255, "Historia de la rivalidad")] },
      { id: "v04-short01-f26", category: "character-history-and-injury", statement: "Naaza había sido Aventurera; durante un encuentro con monstruos perdió el brazo derecho y otras extremidades resultaron dañadas. El brazo derecho no pudo recuperarse y fue sustituido por una prótesis de plata llamada Airgetlám.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6257, 6279, "Relato del accidente y prótesis"), shortStoryV04_01Ref(6281, 6283, "Nombre y uso de Airgetlám")] },
      { id: "v04-short01-f27", category: "debt-and-family-history", statement: "Miach compró la prótesis de Naaza mediante un préstamo con la Familia Dian Cecht; la deuda contribuyó a que los demás miembros abandonaran la Familia Miach.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6281, 6293, "Compra de la prótesis y salida de miembros")] },
      { id: "v04-short01-f28", category: "character-role-and-trauma", statement: "Después del accidente, Naaza dejó de poder luchar contra monstruos, desarrolla pociones y explica que el recuerdo del ataque le provoca un trauma y temblores ante enemigos.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6295, 6303, "Cambio de trabajo y culpa"), shortStoryV04_01Ref(6455, 6475, "Trauma y advertencia de Naaza")] },
      { id: "v04-short01-f29", category: "character-progression-and-skill", statement: "Naaza es nivel 2 y dice que tardó seis años en conseguir el Aumento de Nivel; durante su trabajo con pociones se manifestó la Habilidad de Desarrollo Mezcla a partir de sus Puntos de Experiencia.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6433, 6453, "Mezcla y nivel de Naaza"), shortStoryV04_01Ref(6473, 6475, "Tiempo que tardó en subir de nivel")] },
      { id: "v04-short01-f30", category: "party-decision-and-consent", statement: "Ante la deuda y la amenaza de perder la casa, Bell decide ofrecer más trabajo a la Familia Miach; busca la aprobación de Hestia antes de hablar y explica que Naaza ya los había ayudado a él y a Lili en una crisis anterior.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6317, 6343, "Situación y gesto de Hestia"), shortStoryV04_01Ref(6345, 6359, "Oferta de Bell y respuesta de Miach"), shortStoryV04_01Ref(6365, 6377, "Motivo de Bell para ayudar")] },
      { id: "v04-short01-f31", category: "second-mission", statement: "La segunda misión queda registrada a nombre de la Familia Miach: recolectar huevos de monstruo a cambio de un producto terminado de la nueva poción.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6381, 6389, "Registro escrito de la misión")] },
      { id: "v04-short01-f32", category: "journey-and-party", statement: "Al día siguiente, Bell, Naaza, Miach, Hestia y Lili salen de Orario en un carro prestado y viajan hacia la Jungla de Theoro para conseguir los ingredientes de la segunda misión.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6395, 6415, "Preparativos y salida de Orario"), shortStoryV04_01Ref(6423, 6429, "Destino y composición del carro")] },
      { id: "v04-short01-f33", category: "potion-development-plan", statement: "Naaza planea crear una nueva poción con los ingredientes recolectados y venderla directamente a la Familia Dian Cecht para conseguir el dinero que necesita la Familia Miach.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6409, 6421, "Plan de Naaza")] },
      { id: "v04-short01-f34", category: "location-and-geography", statement: "La Jungla de Theoro se encuentra al este de Orario, en la base de las montañas Alb, y el grupo llega allí después de atravesar las praderas.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6501, 6521, "Llegada y ubicación de la jungla")] },
      { id: "v04-short01-f35", category: "monster-ecology", statement: "La segunda misión requiere huevos de monstruos de superficie. La narración contrasta su reproducción natural con los monstruos que Bell suele encontrar naciendo del Calabozo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6523, 6531, "Huevos y reflexión sobre la reproducción")] },
      { id: "v04-short01-f36", category: "mission-tactics-and-risk", statement: "Naaza divide al grupo, deja a Hestia y Miach protegidos por Lili y conduce a Bell hacia un claro; allí le entrega una Gran Espada y una mochila con un cebo para atraer a los monstruos.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6533, 6555, "Formación y preparación"), shortStoryV04_01Ref(6557, 6571, "Cebo y separación de Bell")] },
      { id: "v04-short01-f37", category: "creature-and-threat", statement: "El cebo atrae a un Bradsaurus de unos cinco metros; Lili lo identifica como un monstruo del piso 30 y Naaza explica que las variantes de superficie son mucho más débiles que las del Calabozo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6573, 6615, "Aparición del Bradsaurus y comparación de fuerza")] },
      { id: "v04-short01-f38", category: "monster-biology-and-attribution", statement: "Naaza explica que los monstruos de superficie se reproducen y que, al compartir fragmentos de su Piedra Mágica con sus descendientes, reducen la fuerza individual de cada generación.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6635, 6649, "Explicación atribuida a Naaza")] },
      { id: "v04-short01-f39", category: "combat-and-support", statement: "Naaza usa el arco desde una posición distante y, con la ayuda de Airgetlám, dispara a los ojos de dos Bradsaurus; Bell combate al restante con la Gran Espada y logra abatirlo con el apoyo de Naaza.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6651, 6667, "Disparos de Naaza"), shortStoryV04_01Ref(6669, 6681, "Combate de Bell con la Gran Espada")] },
      { id: "v04-short01-f40", category: "crafting-and-commercial-outcome", statement: "Naaza combina huevos de monstruos de superficie y Alas de Mariposa Azul para desarrollar una Poción Dual que cura el cuerpo y la mente; Miach ofrece veinte unidades a Dian Cecht y la negociación termina favorablemente.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6697, 6717, "Presentación y oferta de la Poción Dual"), shortStoryV04_01Ref(6735, 6743, "Ingredientes combinados y desarrollo")] },
      { id: "v04-short01-f41", category: "debt-resolution-and-reward", statement: "La venta evita el desalojo inmediato de la Familia Miach y permite pagar parte de la deuda, no cancelarla por completo. Miach anima a Naaza a no considerarse inútil y ella entrega a Bell una Poción Dual adicional como recompensa final.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_01Ref(6721, 6729, "Resultado de la negociación"), shortStoryV04_01Ref(6745, 6757, "Regreso y alivio por la casa"), shortStoryV04_01Ref(6765, 6783, "Palabras de Miach a Naaza"), shortStoryV04_01Ref(6785, 6803, "Recompensa final de Bell")] }
    ],
    interpretationLimits: [
      "La sospecha inicial de Lili es una advertencia; el engaño se identifica después mediante la inspección de la poción.",
      "Los 9000 Varisu son una estimación de posible venta de las alas, no dinero recibido por Bell.",
      "La dilución, el efecto reducido y la valoración de 200 Varisu son conclusiones de Lili. No se afirma que Bell haya recibido ese valor.",
      "La promesa de Miach de devolver el dinero no se presenta como un reembolso ya ejecutado.",
      "El reproche de Naaza sobre Miach y otras mujeres queda atribuido a Naaza.",
      "La deuda procede de la compra de Airgetlám. La venta de la Poción Dual evita el desalojo inmediato y permite pagar parte de la deuda; no se confirma la cancelación total del préstamo.",
      "El accidente y el trauma de Naaza se registran sin añadir detalles médicos no expresados.",
      "La Habilidad Mezcla no implica que todas las pociones futuras tengan eficacia ilimitada.",
      "La explicación sobre la reproducción de monstruos de superficie y la fragmentación de su Piedra Mágica se atribuye a Naaza.",
      "Bell actúa como señuelo únicamente en esta misión.",
      "La comparación de fuerza de los Bradsaurus de superficie se mantiene dentro de la explicación de Naaza.",
      "La Poción Dual se describe con el efecto mencionado en la escena; no se inventan dosis ni duración.",
      "Las imágenes Base64 de las líneas 5901, 6379, 6391 y 6805 se preservan en el Markdown y no se utilizan como evidencia."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });


  const SHORT_STORY_V04_02_TITLE = "Historia Corta 02 – Una Campañilla para la Diosa";
  function shortStoryV04_02Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v04",
      path: "lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",
      expectedBlobSha: "5068001027434fde88a3973f458c8f7e4550698d",
      lineStart,
      lineEnd,
      chapter: SHORT_STORY_V04_02_TITLE,
      sectionPath: [SHORT_STORY_V04_02_TITLE, section]
    };
  }

  const SHORT_STORY_V04_02 = Object.freeze({
    id: "dmr-065-v04-short-story-02",
    volumeId: "v04",
    chapterNumber: 6,
    unitType: "short-story",
    unitNumber: 2,
    title: SHORT_STORY_V04_02_TITLE,
    lineStart: 6807,
    lineEnd: 7616,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: shortStoryV04_02Ref(6807, 7616, "Historia Corta 02 completa"),
    summary: "La historia comienza tres días después de la formación de la Familia Hestia, cuando Bell regresa orgulloso de haber derrotado a un Goblin y Hestia, sin querer, minimiza su logro. Después de reconciliarse, ambos comparten una cena y Bell habla de su deseo de vivir un encuentro como los héroes de sus historias. Hestia trabaja vendiendo croquetas, observa a Bell frente a una tienda de armas y descubre que no puede costear la daga que cree que él desea; también nota que sus propias cintas están gastadas. Una semana después Bell empieza a volver tarde y exhausto del Calabozo, ahorrando dinero para un secreto que no revela. Hestia actualiza su Estado y trata de interrogarlo, pero Bell mantiene que no oculta nada. Al día siguiente Miach visita a Hestia, le ofrece una poción y la acompaña al Gremio para registrar formalmente la Familia. Allí explica el rango de las Familias y Hestia ve a Bell consultando a una empleada semielfa sobre un objeto, lo que interpreta erróneamente como un regalo para ella. Finalmente Bell prepara comida para Hestia y le entrega las cintas que ella había mirado: tienen pétalos azules y pequeñas campanas plateadas. La empleada solo había revisado la calidad y el posible gusto de Hestia. Ambos expresan que están felices de haberse conocido, y el sonido de las campanas cierra la historia.",
    segments: [
      {
        id: "dmr-065-v04-short-story-02-s01",
        label: "El primer Goblin y la cena de celebración",
        lineStart: 6807,
        lineEnd: 6918,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Hestia lee en la sede cuando Bell entra orgulloso para anunciar que derrotó a un Goblin. Ella pregunta si solo derrotó a uno, y Bell interpreta la reacción como una crítica, se avergüenza y vuelve a salir hacia el Calabozo. Hestia se disculpa y ambos conversan después de que Bell regresa sano y salvo. El texto sitúa la escena tres días después de la formación de la Familia Hestia y señala que Bell completó el contrato y los trámites del Gremio para convertirse oficialmente en Aventurero. Comparten una cena sencilla con el dinero de su debut, y Bell explica que Goblins y Kobolds le resultan más fáciles después de haberlos derrotado. También habla de su deseo de tener un encuentro con una chica como los de las historias de héroes y cita un consejo de su abuelo.",
        evidenceRefs: [
          shortStoryV04_02Ref(6809, 6843, "Segmento 1 · victoria del Goblin y malentendido"),
          shortStoryV04_02Ref(6845, 6853, "Segmento 1 · tres días desde la formación y registro de Bell"),
          shortStoryV04_02Ref(6855, 6875, "Segmento 1 · reconciliación y cena"),
          shortStoryV04_02Ref(6885, 6917, "Segmento 1 · deseo de encuentro y relato del abuelo")
        ]
      },
      {
        id: "dmr-065-v04-short-story-02-s02",
        label: "El trabajo de Hestia y las cintas gastadas",
        lineStart: 6919,
        lineEnd: 7046,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Hestia trabaja vendiendo croquetas de patata y recibe 180 Varisu por seis horas a razón de 30 Varisu la hora; una pérdida anterior en el local había reducido gran parte de su salario. La mujer Beastman que la emplea vuelve a rechazar la invitación de Hestia para unirse a su Familia. De camino a casa, Hestia encuentra a Bell mirando una tienda de armas de la Calle de los Aventureros. Cree que él desea una daga blanca, pero el precio de ocho millones de Varisu le impide comprarla; reconoce que el local pertenece a la Familia Hefesto. Después nota que sus propias cintas están muy gastadas y mira unas cintas azules en una muñeca de exhibición, aunque decide no gastar dinero en ellas.",
        evidenceRefs: [
          shortStoryV04_02Ref(6921, 6943, "Segmento 2 · empleo y salario de Hestia"),
          shortStoryV04_02Ref(6945, 6955, "Segmento 2 · invitación rechazada y regreso"),
          shortStoryV04_02Ref(6961, 6977, "Segmento 2 · recorrido y Bell ante la tienda"),
          shortStoryV04_02Ref(6991, 7021, "Segmento 2 · daga, precio y Familia Hefesto"),
          shortStoryV04_02Ref(7023, 7045, "Segmento 2 · cintas deterioradas y deseo contenido")
        ]
      },
      {
        id: "dmr-065-v04-short-story-02-s03",
        label: "El secreto de Bell y la actualización de su Estado",
        lineStart: 7047,
        lineEnd: 7230,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Una semana después de la creación de la Familia Hestia, Bell vuelve repetidamente tarde y exhausto del Calabozo, con la ropa y la armadura deterioradas, y entrega a Hestia el dinero obtenido. Ella sospecha que está ahorrando para algo y le pregunta qué oculta; Bell se marcha a ducharse sin explicarlo. Hestia cocina y, después de la cena, actualiza su Estado: continúa en nivel 1; Fuerza pasa de I49 a I58, Destreza de I66 a I72 y Agilidad de I98 a H107; Resistencia queda en I5 y Magia en I0. Luego intenta interrogarlo sujetándolo y abrazándolo, pero Bell niega repetidamente que esté ocultando algo y no revela el motivo de sus ahorros.",
        evidenceRefs: [
          shortStoryV04_02Ref(7049, 7081, "Segmento 3 · cansancio, ingresos y ahorro"),
          shortStoryV04_02Ref(7083, 7133, "Segmento 3 · pregunta de Hestia y reacción de Bell"),
          shortStoryV04_02Ref(7135, 7175, "Segmento 3 · cena y actualización del Estado"),
          shortStoryV04_02Ref(7177, 7229, "Segmento 3 · intento de interrogatorio y negativa de Bell")
        ]
      },
      {
        id: "dmr-065-v04-short-story-02-s04",
        label: "Miach, el registro de Familias y el malentendido",
        lineStart: 7231,
        lineEnd: 7414,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Al día siguiente Hestia continúa molesta e imagina que Bell podría estar gastando dinero para agradar a otra mujer; la narración conserva la idea como una sospecha suya. Miach visita a Hestia, le entrega una poción de recuperación y le explica que la formación de una Familia debe notificarse y registrarse en el Gremio. La acompaña a completar el trámite y explica que el rango de una Familia refleja su tamaño, actividades y poder organizativo, influye en la confianza y los clientes, y afecta a los impuestos. Miach identifica el rango H de su Familia y el rango I de la nueva Familia Hestia. Durante el trámite ambos ven a Bell mostrando una caja a una empleada semielfa del Gremio; Hestia interpreta la escena como si Bell estuviera regalándole algo a la chica y se marcha disgustada. El texto describe sus celos y posesividad como sentimientos internos de Hestia.",
        evidenceRefs: [
          shortStoryV04_02Ref(7233, 7245, "Segmento 4 · sospechas imaginadas de Hestia"),
          shortStoryV04_02Ref(7255, 7285, "Segmento 4 · visita de Miach y poción"),
          shortStoryV04_02Ref(7287, 7319, "Segmento 4 · obligación y trámite de registro"),
          shortStoryV04_02Ref(7327, 7343, "Segmento 4 · rangos y tributación"),
          shortStoryV04_02Ref(7345, 7379, "Segmento 4 · Bell con la empleada y malentendido"),
          shortStoryV04_02Ref(7381, 7413, "Segmento 4 · posesividad de Hestia y regreso")
        ]
      },
      {
        id: "dmr-065-v04-short-story-02-s05",
        label: "El regalo de Bell y las campanillas",
        lineStart: 7415,
        lineEnd: 7616,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Hestia despierta y ve que Bell ha preparado una comida sencilla porque la encontró cansada. Él le entrega una caja con cintas para el cabello decoradas con pétalos azules y pequeñas campanas plateadas, y explica que se fijó en que las que ella llevaba estaban gastadas. La narración aclara que en el Gremio no estaba regalándole el objeto a la empleada semielfa: le había pedido que comprobara la calidad y si el regalo resultaría agradable para alguien de su mismo sexo. Bell confirma que pasó más tiempo explorando el Calabozo para reunir el dinero. Hestia le agradece y le pide que la ayude a colocarlas; ambos expresan que están felices de haberse conocido y el relato cierra con el sonido de una campana plateada. La imagen Base64 de la línea 7579 y las notas del traductor no se utilizan como evidencia.",
        evidenceRefs: [
          shortStoryV04_02Ref(7417, 7459, "Segmento 5 · Bell prepara comida y despierta a Hestia"),
          shortStoryV04_02Ref(7461, 7487, "Segmento 5 · presentación del regalo"),
          shortStoryV04_02Ref(7489, 7501, "Segmento 5 · explicación del encuentro con la empleada"),
          shortStoryV04_02Ref(7505, 7539, "Segmento 5 · esfuerzo de Bell y colocación de las cintas"),
          shortStoryV04_02Ref(7541, 7577, "Segmento 5 · agradecimiento, vínculo y campanilla final")
        ]
      }
    ],
    entityCandidates: [
      { id: "v04-short02-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: shortStoryV04_02Ref(6821, 6849, "Bell y su contrato con Hestia") },
      { id: "v04-short02-entity-hestia", name: "Hestia", category: "deity-candidate", sourceRef: shortStoryV04_02Ref(6813, 6821, "Hestia en la sede") },
      { id: "v04-short02-entity-hestia-familia", name: "Familia Hestia", category: "organization-candidate", sourceRef: shortStoryV04_02Ref(6817, 6849, "Sede y formación de la Familia Hestia") },
      { id: "v04-short02-entity-goblin", name: "Goblin", category: "creature-candidate", sourceRef: shortStoryV04_02Ref(6825, 6827, "Monstruo derrotado por Bell") },
      { id: "v04-short02-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: shortStoryV04_02Ref(6825, 6827, "Primera exploración de Bell") },
      { id: "v04-short02-entity-kobold", name: "Kobold", category: "creature-candidate", sourceRef: shortStoryV04_02Ref(6871, 6871, "Monstruos mencionados por Bell") },
      { id: "v04-short02-entity-varisu", name: "Varisu", category: "currency-concept-candidate", sourceRef: shortStoryV04_02Ref(6865, 6865, "Dinero obtenido en el debut de Bell") },
      { id: "v04-short02-entity-grandfather", name: "Abuelo de Bell", category: "character-candidate-unidentified", sourceRef: shortStoryV04_02Ref(6901, 6913, "Pariente mencionado por Bell y Hestia") },
      { id: "v04-short02-entity-adventurers", name: "Aventureros", category: "profession-candidate", sourceRef: shortStoryV04_02Ref(6849, 6849, "Alta de Bell como Aventurero") },
      { id: "v04-short02-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: shortStoryV04_02Ref(6849, 6849, "Trámites de Bell") },
      { id: "v04-short02-entity-orario", name: "Orario", category: "location-candidate", sourceRef: shortStoryV04_02Ref(6961, 6965, "Recorrido de Hestia") },
      { id: "v04-short02-entity-lower-world", name: "Mundo Inferior", category: "world-concept-candidate", sourceRef: shortStoryV04_02Ref(6923, 6923, "Descenso reciente de Hestia") },
      { id: "v04-short02-entity-heaven", name: "Cielo", category: "world-concept-candidate", sourceRef: shortStoryV04_02Ref(6923, 6923, "Origen de Hestia y Miach") },
      { id: "v04-short02-entity-beastwoman", name: "Mujer Beastman empleadora de Hestia", category: "character-candidate-unidentified", sourceRef: shortStoryV04_02Ref(6925, 6929, "Empleadora de Hestia") },
      { id: "v04-short02-entity-north-street", name: "Calle Principal del Norte", category: "location-candidate", sourceRef: shortStoryV04_02Ref(6931, 6931, "Lugar de trabajo de Hestia") },
      { id: "v04-short02-entity-croquette", name: "Croquetas de patata", category: "food-item-candidate", sourceRef: shortStoryV04_02Ref(6931, 6933, "Producto vendido por Hestia") },
      { id: "v04-short02-entity-northwest-street", name: "Calle Principal Noroeste", category: "location-candidate", sourceRef: shortStoryV04_02Ref(6961, 6965, "Camino de Hestia a casa") },
      { id: "v04-short02-entity-east-street", name: "Calle Principal del Este", category: "location-candidate", sourceRef: shortStoryV04_02Ref(6961, 6961, "Ubicación de la sede de la Familia Hestia") },
      { id: "v04-short02-entity-adventurer-street", name: "Calle de los Aventureros", category: "location-candidate", sourceRef: shortStoryV04_02Ref(6965, 6965, "Nombre de la gran calle") },
      { id: "v04-short02-entity-hephaistos-familia", name: "Familia Hefesto", category: "organization-candidate", sourceRef: shortStoryV04_02Ref(7015, 7019, "Identificación de la tienda de armas") },
      { id: "v04-short02-entity-hephaistos", name: "Hefesto (Ήφαιστος)", category: "deity-name-candidate", sourceRef: shortStoryV04_02Ref(7015, 7019, "Marca de la Familia Hefesto") },
      { id: "v04-short02-entity-white-dagger", name: "Daga blanca de la vitrina", category: "weapon-candidate", sourceRef: shortStoryV04_02Ref(6997, 7003, "Daga exhibida y precio marcado") },
      { id: "v04-short02-entity-hair-ribbons", name: "Cintas para el cabello", category: "personal-item-candidate", sourceRef: shortStoryV04_02Ref(7027, 7035, "Cintas gastadas y modelo azul") },
      { id: "v04-short02-entity-silver-bells", name: "Campanillas plateadas", category: "item-feature-candidate", sourceRef: shortStoryV04_02Ref(7477, 7479, "Adornos del regalo") },
      { id: "v04-short02-entity-miach", name: "Miach", category: "deity-candidate", sourceRef: shortStoryV04_02Ref(7257, 7267, "Visita de Miach") },
      { id: "v04-short02-entity-miach-familia", name: "Familia Miach", category: "organization-candidate", sourceRef: shortStoryV04_02Ref(7273, 7277, "Actividad de la Familia Miach") },
      { id: "v04-short02-entity-potion", name: "Poción de recuperación", category: "consumable-candidate", sourceRef: shortStoryV04_02Ref(7275, 7279, "Poción entregada por Miach") },
      { id: "v04-short02-entity-labyrinth-city", name: "Ciudad Laberinto", category: "location-candidate", sourceRef: shortStoryV04_02Ref(7287, 7291, "Jurisdicción del Gremio") },
      { id: "v04-short02-entity-sacred-text", name: "Texto Sagrado", category: "writing-system-candidate", sourceRef: shortStoryV04_02Ref(7313, 7319, "Firma en el registro") },
      { id: "v04-short02-entity-family-rank", name: "Rango de las Familias", category: "organization-system-concept-candidate", sourceRef: shortStoryV04_02Ref(7327, 7343, "Clasificación de las Familias e impuestos") },
      { id: "v04-short02-entity-half-elf", name: "Empleada semielfa del Gremio", category: "character-candidate-unidentified", sourceRef: shortStoryV04_02Ref(7359, 7367, "Atención a Bell en el Gremio") },
      { id: "v04-short02-entity-status", name: "Estado", category: "character-progression-system-candidate", sourceRef: shortStoryV04_02Ref(7145, 7171, "Actualización del Estado de Bell") },
      { id: "v04-short02-entity-magic-stone-lamp", name: "Lámpara de Piedra Mágica", category: "equipment-candidate", sourceRef: shortStoryV04_02Ref(6819, 6819, "Iluminación de la sede") }
    ],
    narrativeFindings: [
      { id: "v04-short02-f01", category: "first-dungeon-victory", statement: "Bell entra orgulloso a la sede para contarle a Hestia que derrotó a un Goblin; recuerda que de niño estuvo a punto de morir por ese monstruo y que siempre le tuvo miedo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", humanReviewStatus: "APPROVED", humanReview: { decision: "APPROVED", reviewedAt: "2026-12-22", reviewer: "user", channel: "ChatGPT conversation", note: "Aprobado expresamente sin cambios." }, sourceRefs: [shortStoryV04_02Ref(6809, 6827, "Anuncio de Bell y recuerdo del Goblin")] },
      { id: "v04-short02-f02", category: "misunderstanding-and-reconciliation", statement: "Hestia pregunta si Bell solo derrotó a un Goblin; él interpreta la pregunta como una descalificación, se avergüenza y vuelve al Calabozo. Hestia intenta disculparse y, después de su regreso, ambos conversan con tranquilidad.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(6829, 6843, "Reacción de Bell y disculpa de Hestia"), shortStoryV04_02Ref(6855, 6863, "Disculpa mutua después del regreso")] },
      { id: "v04-short02-f03", category: "family-timeline-and-adventurer-registration", statement: "La narración sitúa el episodio tres días después de la formación de la Familia Hestia y dice que Bell completó el contrato y los trámites del Gremio para convertirse oficialmente en Aventurero.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(6845, 6849, "Cronología local y alta de Bell")] },
      { id: "v04-short02-f04", category: "first-exploration-and-celebration", statement: "Hestia y Bell comparten una cena sencilla para celebrar la primera exploración; el texto indica que Bell había gastado rápidamente los 300 Varisu obtenidos y que ahora puede derrotar con más facilidad a Goblins y Kobolds.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(6863, 6875, "Cena y balance de la primera exploración")] },
      { id: "v04-short02-f05", category: "character-motivation-and-attribution", statement: "Bell explica que desea conocer a una chica mediante un encuentro como los de las historias de héroes y cita el consejo de su abuelo. Las conclusiones de Hestia sobre cómo ese pariente formó su personalidad son pensamientos de Hestia, no hechos independientes confirmados por el capítulo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(6885, 6893, "Deseo de Bell y referencia a historias"), shortStoryV04_02Ref(6901, 6913, "Reflexión de Hestia y frase atribuida al abuelo")] },
      { id: "v04-short02-f06", category: "work-and-income", statement: "Hestia trabaja en un local de la Calle Principal del Norte vendiendo croquetas de patata y recibe 180 Varisu por seis horas, calculadas a 30 Varisu por hora; una pérdida anterior en el local redujo gran parte de su salario.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(6931, 6941, "Trabajo, pago y descuento")] },
      { id: "v04-short02-f07", category: "family-recruitment", statement: "Hestia vuelve a invitar a la mujer Beastman que la emplea a unirse a su Familia, pero la mujer rechaza la propuesta; Hestia regresa a casa con una croqueta y unas palmaditas en la cabeza.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(6945, 6955, "Invitación rechazada y despedida")] },
      { id: "v04-short02-f08", category: "observation-and-gift-motivation", statement: "En la Calle de los Aventureros, Hestia ve a Bell detenido frente a la vitrina de una tienda de armas; él se marcha después de observarla durante un tiempo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(6961, 6977, "Bell frente a la vitrina")] },
      { id: "v04-short02-f09", category: "item-and-price", statement: "Hestia considera comprar para Bell una daga blanca de la vitrina, pero el precio mostrado es de ocho millones de Varisu, por lo que se retira; reconoce que la tienda pertenece a la Familia Hefesto.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(6991, 7021, "Daga, precio y tienda")] },
      { id: "v04-short02-f10", category: "personal-item-and-foreshadowing", statement: "Hestia nota que sus propias cintas para el cabello están muy gastadas y observa unas cintas azules en una muñeca de exhibición; decide no comprarlas porque considera que no debe gastar dinero de forma imprudente.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7023, 7045, "Cintas gastadas y decisión de no comprarlas")] },
      { id: "v04-short02-f11", category: "effort-and-hidden-intention", statement: "Una semana después de la creación de la Familia Hestia, Bell empieza a salir temprano al Calabozo y volver tarde, agotado y con el equipo deteriorado; entrega sus ganancias a Hestia y guarda dinero para una finalidad que no revela.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7049, 7081, "Rutina, cansancio y dinero entregado")] },
      { id: "v04-short02-f12", category: "relationship-and-concern", statement: "Hestia pregunta a Bell qué está ocultando; él evita responder y se va a duchar. Hestia se siente herida porque él no le cuenta el secreto, aunque el texto también describe su afecto y deseo de protegerlo.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7083, 7119, "Pregunta, evasión y sentimientos de Hestia"), shortStoryV04_02Ref(7121, 7133, "Afecto y decisión de Hestia")] },
      { id: "v04-short02-f13", category: "status-update", statement: "Hestia actualiza el Estado de Bell cuando sigue en nivel 1: Fuerza pasa de I49 a I58, Destreza de I66 a I72 y Agilidad de I98 a H107; Resistencia figura como I5 y Magia como I0.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7145, 7171, "Actualización del Estado y valores visibles")] },
      { id: "v04-short02-f14", category: "interrogation-and-character-interaction", statement: "Después de actualizar el Estado, Hestia intenta averiguar el secreto de Bell mediante un abrazo y preguntas insistentes; Bell niega estar ocultando algo y no revela para qué ahorra.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7177, 7229, "Interrogatorio y respuesta de Bell")] },
      { id: "v04-short02-f15", category: "attributed-jealousy-and-speculation", statement: "Al día siguiente Hestia sigue molesta e imagina que Bell podría estar ahorrando para una mujer que conoció en el Calabozo; la historia presenta esa idea como sospecha e imaginación de Hestia, no como un hecho.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7233, 7245, "Pensamientos y conjetura de Hestia")] },
      { id: "v04-short02-f16", category: "friendship-and-gift", statement: "Miach visita a Hestia tras enterarse de la formación de su Familia, recuerda la amistad que desarrollaron al llegar a Orario y le entrega una poción azul de recuperación como obsequio.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7255, 7280, "Visita, amistad y poción")] },
      { id: "v04-short02-f17", category: "guild-registration", statement: "Miach explica que una Familia recién formada debe informar y registrar su facción en el Gremio; acompaña a Hestia para completar la documentación y le recuerda que debe firmar con Texto Sagrado.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7281, 7293, "Obligación de informar y registrar"), shortStoryV04_02Ref(7301, 7319, "Acompañamiento y firma")] },
      { id: "v04-short02-f18", category: "family-ranking-and-taxation", statement: "Miach describe el rango de las Familias como una evaluación de su tamaño, actividades y poder organizativo, que influye en la confianza y los clientes; identifica a la Familia Miach como rango H y a la Familia Hestia como rango I, y dice que los impuestos aumentan con el rango.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7327, 7343, "Explicación de rango, ejemplos e impuestos")] },
      { id: "v04-short02-f19", category: "misunderstanding-at-the-guild", statement: "Durante el trámite Hestia ve a Bell mostrar una caja a una empleada semielfa del Gremio; Miach bromea con que Bell está entregando un objeto a una chica, y Hestia interpreta la escena como un regalo para la empleada.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7351, 7379, "Bell y la empleada vistos por Hestia")] },
      { id: "v04-short02-f20", category: "attributed-possessiveness", statement: "Hestia se describe a sí misma como posesiva con Bell, se pregunta por el origen de sus celos y regresa sola a la sede, donde se acuesta molesta; la posesividad queda atribuida a su estado interno.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7381, 7413, "Celos, posesividad y regreso de Hestia")] },
      { id: "v04-short02-f21", category: "care-and-domestic-scene", statement: "Cuando Hestia despierta, encuentra a Bell preparando silenciosamente ensalada, patatas y sopa porque la había visto cansada.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7417, 7459, "Bell prepara comida y despierta a Hestia")] },
      { id: "v04-short02-f22", category: "gift-and-personal-item", statement: "Bell entrega a Hestia un par de cintas para el cabello con pétalos azules y pequeñas campanas plateadas; explica que las eligió porque las cintas que ella llevaba parecían estar rotas.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7461, 7487, "Regalo y motivo expresado por Bell")] },
      { id: "v04-short02-f23", category: "clarification-of-misunderstanding", statement: "La caja que Bell mostró a la empleada semielfa no era un regalo para ella: Bell le pidió revisar la calidad del objeto y valorar si alguien del mismo sexo encontraría agradable el regalo. Hestia comprende que Bell la había visto observar las cintas en la vitrina.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7489, 7501, "Aclaración de la consulta y recuerdo de la vitrina")] },
      { id: "v04-short02-f24", category: "relationship-and-emotional-resolution", statement: "Bell confirma que pasó más tiempo explorando el Calabozo para reunir el dinero del regalo. Hestia le agradece, le pide que la ayude a colocar las cintas y se disculpa; ambos dicen estar felices de haberse conocido. El relato termina con el sonido de una campanilla plateada.", status: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [shortStoryV04_02Ref(7505, 7539, "Esfuerzo de Bell y colocación"), shortStoryV04_02Ref(7541, 7577, "Agradecimiento mutuo y cierre")] }
    ],
    interpretationLimits: [
      "Los marcadores temporales de la historia (tres días después de la formación y una semana después) se conservan como referencias locales de la narración y no se sincronizan automáticamente con otras unidades.",
      "La lectura de Hestia sobre la influencia del abuelo de Bell es una inferencia interna de Hestia; el texto solo atribuye a Bell la frase que recuerda de su abuelo.",
      "La daga blanca de ocho millones de Varisu es un objeto expuesto y no comprado; no se convierte en equipo de Bell.",
      "Los celos y la sospecha de que Bell busca agradar a otra mujer pertenecen a los pensamientos de Hestia y no describen una relación real.",
      "La empleada semielfa del Gremio revisa la calidad y posible aceptación del regalo; no es la destinataria de las cintas.",
      "La búsqueda de dinero y el cansancio de Bell se relacionan con la compra del regalo según su explicación final; no se agregan peligros concretos que la historia no describa.",
      "Los 300 Varisu del debut de Bell, los 180 Varisu del salario de Hestia y el precio de ocho millones de la daga son cantidades distintas y no deben combinarse.",
      "Los valores del Estado de Bell se registran tal como aparecen en esta actualización de nivel 1; no se extrapolan a unidades posteriores.",
      "La explicación del rango de las Familias, sus ejemplos y sus impuestos se atribuye a Miach dentro de esta conversación.",
      "La clasificación H de la Familia Miach y la clasificación I de la Familia Hestia quedan vinculadas al momento de la historia.",
      "La relación con Miach, la empleadora Beastman y la empleada semielfa se registra sin completar nombres que el texto no proporciona.",
      "La línea Base64 7579 se preserva y no se usa como evidencia. Las notas del traductor en las líneas 7581–7615 tampoco se utilizan como evidencia narrativa."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  const V01_PROLOGUE_TITLE = "Prologo - ¿Esta mal esperar un encuentro en el Calabozo?";
  function v01PrologueRef(lineStart, lineEnd, section) {
    return {
      volumeId: "v01",
      path: SOURCES.v01.path,
      expectedBlobSha: SOURCES.v01.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: V01_PROLOGUE_TITLE,
      sectionPath: [V01_PROLOGUE_TITLE, section]
    };
  }

  const PROLOGUE_V01 = Object.freeze({
    id: "dmr-066-v01-prologue",
    volumeId: "v01",
    chapterNumber: 0,
    unitType: "prologue",
    title: V01_PROLOGUE_TITLE,
    lineStart: 15,
    lineEnd: 177,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: v01PrologueRef(15, 177, "Prólogo completo"),
    summary: "La voz en primera persona expone su fantasía juvenil de convertirse en aventurero y vivir encuentros heroicos con chicas que necesiten ayuda. Después de preguntar si es incorrecto desear un encuentro y un harén, concluye que estaba equivocado cuando se ve perseguido por un Minotauro y queda acorralado. Una línea atraviesa al monstruo, que termina despedazado; el narrador queda cubierto de sangre y ve a una espadachina rubia, de ojos dorados y armadura azul. El propio relato la identifica como Aizu Wallenstein, Princesa Espada, aventurera de Loki Familia y nivel 5. El prólogo cierra con la reacción emocional del narrador, que describe haberse enamorado de ella.",
    segments: [
      {
        id: "dmr-066-v01-prologue-s01",
        label: "La fantasía heroica, el peligro del Minotauro y el encuentro con Aizu",
        lineStart: 15,
        lineEnd: 177,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "El texto pasa de la fantasía juvenil del narrador sobre encuentros heroicos a la persecución de un Minotauro. El narrador dice que sus ataques no tienen efecto, que está acorralado y que teme morir. Una línea atraviesa al monstruo y lo despedaza; a continuación aparece una joven espadachina. El narrador describe su armadura azul, cabello rubio y ojos dorados, la identifica como Aizu Wallenstein de Loki Familia, nivel 5 y Princesa Espada, y expresa una atracción amorosa desde su propia perspectiva.",
        evidenceRefs: [
          v01PrologueRef(17, 43, "Prólogo · fantasía y aspiraciones del narrador"),
          v01PrologueRef(45, 49, "Prólogo · pregunta y conclusión del narrador"),
          v01PrologueRef(55, 107, "Prólogo · persecución, acorralamiento y peligro"),
          v01PrologueRef(109, 127, "Prólogo · línea plateada y derrota del Minotauro"),
          v01PrologueRef(129, 149, "Prólogo · aparición y descripción de la espadachina"),
          v01PrologueRef(151, 157, "Prólogo · identificación, Familia y nivel"),
          v01PrologueRef(159, 171, "Prólogo · reacción emocional del narrador")
        ]
      }
    ],
    entityCandidates: [
      { id: "v01-prologue-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: v01PrologueRef(17, 17, "Escenario general descrito en la apertura") },
      { id: "v01-prologue-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: v01PrologueRef(37, 37, "Registro imaginado del narrador como Aventurero") },
      { id: "v01-prologue-entity-adventurer", name: "Aventureros", category: "profession-group-candidate", sourceRef: v01PrologueRef(19, 19, "Aventureros que buscan fama y fortuna") },
      { id: "v01-prologue-entity-minotaur", name: "Minotauro", category: "monster-candidate", sourceRef: v01PrologueRef(57, 61, "Monstruo que persigue al narrador") },
      { id: "v01-prologue-entity-aizu", name: "Aizu Wallenstein", category: "character-candidate-source-variant", sourceRef: v01PrologueRef(151, 157, "Identificación textual de la Princesa Espada") },
      { id: "v01-prologue-entity-loki-family", name: "Familia Loki", category: "organization-candidate", sourceRef: v01PrologueRef(153, 153, "Afiliación de la espadachina") },
      { id: "v01-prologue-entity-sword-princess", name: "Princesa Espada", category: "title-or-epithet-candidate", sourceRef: v01PrologueRef(157, 157, "Título atribuido a Aizu Wallenstein; no es otra entidad") },
      { id: "v01-prologue-entity-elves", name: "Elfos", category: "race-group-mention-candidate", sourceRef: v01PrologueRef(33, 33, "Raza mencionada dentro de la fantasía del narrador") },
      { id: "v01-prologue-entity-amazons", name: "Guerreras amazonas", category: "group-mention-candidate", sourceRef: v01PrologueRef(35, 35, "Grupo mencionado dentro de la fantasía del narrador") }
    ],
    narrativeFindings: [
      {
        id: "v01-prologue-f01",
        category: "narrator-aspiration",
        statement: "La voz en primera persona imagina una vida de aventuras en la que destaca rápidamente, rescata a chicas en peligro y forma vínculos con mujeres de distintas razas. El prólogo presenta estas escenas como fantasías y expectativas juveniles, no como acontecimientos ya ocurridos.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01PrologueRef(17, 43, "Fantasías heroicas y expectativas juveniles")]
      },
      {
        id: "v01-prologue-f02",
        category: "narrator-self-assessment",
        statement: "El narrador pregunta si está mal desear un encuentro en el Calabozo y un harén, y acto seguido concluye que estaba completamente equivocado. La valoración corresponde a su reflexión en primera persona en ese momento.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01PrologueRef(45, 49, "Pregunta y conclusión del narrador")]
      },
      {
        id: "v01-prologue-f03",
        category: "minotaur-encounter",
        statement: "El narrador dice que lo persigue un monstruo con cuerpo humano y cabeza de toro al que identifica como Minotauro. Afirma que sus ataques no tienen efecto y que está a punto de ser devorado. La formulación de la frase sobre nivel 1 es ambigua en esta traducción y no se utiliza aquí para asignar nivel al monstruo ni al narrador.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01PrologueRef(55, 61, "Identificación del Minotauro y amenaza")]
      },
      {
        id: "v01-prologue-f04",
        category: "combat-and-danger",
        statement: "El Minotauro acorrala al narrador en un espacio sin salida; los impactos de sus pasos lo obligan a rodar por el suelo y el narrador termina con la espalda contra una pared, convencido de que va a morir.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01PrologueRef(63, 107, "Persecución, callejón sin salida y desesperación")]
      },
      {
        id: "v01-prologue-f05",
        category: "minotaur-defeat",
        statement: "Una línea atraviesa el cuerpo del Minotauro y el narrador describe una luz plateada; el cuerpo del monstruo cae en partes y muere. El pasaje no nombra una técnica, habilidad o hechizo responsable del corte, por lo que no se le asigna uno.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01PrologueRef(109, 127, "Línea plateada y cuerpo del Minotauro despedazado")]
      },
      {
        id: "v01-prologue-f06",
        category: "rescuer-description",
        statement: "Después de la caída del Minotauro, el narrador ve a una joven espadachina con armadura ligera azul, cabello rubio, ojos dorados y una espada con sangre en la punta. La descripción procede de la percepción del narrador.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01PrologueRef(129, 149, "Aparición y descripción física de la espadachina")]
      },
      {
        id: "v01-prologue-f07",
        category: "rescuer-identity",
        statement: "El narrador identifica a la espadachina como Aizu Wallenstein, llamada Princesa Espada; la describe como aventurera destacada de la Familia Loki y nivel 5. Se conserva la grafía «Aizu» como forma de esta traducción, sin crear una identidad distinta de Ais.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01PrologueRef(151, 157, "Identificación como Aizu Wallenstein, Princesa Espada")]
      },
      {
        id: "v01-prologue-f08",
        category: "narrator-emotional-reaction",
        statement: "El narrador describe que queda profundamente impactado y que un sentimiento amoroso despierta en él después de conocer a la espadachina. Es una reacción unilateral expresada desde su punto de vista y no demuestra reciprocidad por parte de Ais.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01PrologueRef(159, 171, "Reacción emocional del narrador")]
      }
    ],
    interpretationLimits: [
      "El prólogo está narrado en primera persona, pero no nombra al narrador dentro de estas líneas. No añadir el nombre Bell a una afirmación cuya evidencia no lo nombra.",
      "La frase sobre nivel 1 en las líneas 59–61 tiene una construcción ambigua en esta traducción. No se asigna ese nivel al Minotauro ni se usa como nuevo snapshot del narrador.",
      "La secuencia presenta el corte y, a continuación, la aparición de la espadachina; no se inventa el nombre de una skill, técnica o hechizo.",
      "La grafía «Aizu» se conserva como variante escrita en la traducción privada; no se crea una ficha separada de Ais Wallenstein.",
      "La fantasía inicial de encuentros y harén queda superada por la reflexión del narrador; no se fija como motivación permanente.",
      "La atracción amorosa pertenece al narrador. No se interpreta como reciprocidad romántica de Ais.",
      "El prólogo no proporciona un piso exacto del Dungeon para el encuentro."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  const V01_CHAPTER_01_TITLE = "Capitulo 01 – El Mundo, Realidad y Aspiraciones.";
  function v01Chapter01Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v01",
      path: SOURCES.v01.path,
      expectedBlobSha: SOURCES.v01.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: V01_CHAPTER_01_TITLE,
      sectionPath: [V01_CHAPTER_01_TITLE, section]
    };
  }

  const CHAPTER_01_V01 = Object.freeze({
    id: "dmr-066-v01-ch01",
    volumeId: "v01",
    chapterNumber: 1,
    unitType: "chapter",
    title: V01_CHAPTER_01_TITLE,
    lineStart: 178,
    lineEnd: 825,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: v01Chapter01Ref(178, 825, "Capítulo completo"),
    summary: "Eina Tulle recuerda que Bell Cranel era un menor de 14 años cuando se registró en el Gremio y se alarma al verlo volver cubierto de sangre. Bell le cuenta que bajó del segundo al quinto piso, se encontró con un Minotauro y fue rescatado por Aizu Wallenstein; Eina le reprende por correr riesgos y le explica lo que conoce sobre el monstruo y la Princesa Espada. Bell reconoce su atracción por Aizu, pero también comprende que necesita sobrevivir y volverse más fuerte. Después regresa a la iglesia en ruinas donde vive con Hestia, recuerda la muerte de su abuelo y las fantasías que lo llevaron a Orario, y reafirma su compromiso de ayudar a la diosa que lo acogió. Hestia actualiza su Estado: los atributos aumentan y ella puede ver la habilidad oculta Deseo Inquebrantable, cuyos efectos dependen de la fuerza y estabilidad de sus sentimientos.",
    segments: [
      {
        id: "dmr-066-v01-ch01-s01",
        label: "Eina reconoce a Bell y escucha su petición sobre Aizu",
        lineStart: 178,
        lineEnd: 211,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Eina Tulle, asesora del Gremio, reconoce la voz de Bell y recuerda que se registró como Aventurero cuando tenía 14 años, casi dos semanas antes. Al comprobar que sigue vivo siente alivio; cuando lo ve cubierto de sangre negra, Bell le pide información sobre Aizu Wallenstein.",
        evidenceRefs: [
          v01Chapter01Ref(184, 200, "Segmento 1 · Eina, recuerdo del registro y edad de Bell"),
          v01Chapter01Ref(204, 210, "Segmento 1 · Bell llega cubierto de sangre y pregunta por Aizu")
        ]
      },
      {
        id: "dmr-066-v01-ch01-s02",
        label: "El relato del Minotauro, la información de Aizu y la vida de Bell con Hestia",
        lineStart: 212,
        lineEnd: 785,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell relata a Eina que descendió del segundo al quinto piso, encontró un Minotauro y fue salvado por Aizu; no pudo agradecerle porque se avergonzó al verla tenderle la mano. Eina le advierte que debe priorizar la preparación y la seguridad, explica que encontrar un Minotauro de nivel 2 en el quinto piso es inusual y le ofrece información que considera pública sobre Aizu. Bell admite su atracción, recibe una explicación atribuida a Eina sobre las dificultades entre Familias y cobra 1200 Varisu por las Piedras Mágicas de Goblins y Dríadas. Más tarde vuelve a la iglesia en ruinas, conversa con Hestia sobre la Familia y la Gracia, recuerda a su abuelo y su llegada a Orario, y reafirma la promesa de ayudar a Hestia. El segmento termina después de que Hestia actualiza el Estado de Bell y él se prepara para cocinar.",
        evidenceRefs: [
          v01Chapter01Ref(214, 246, "Segmento 2 · relato de Bell sobre el rescate"),
          v01Chapter01Ref(248, 263, "Segmento 2 · advertencia de Eina y Minotauro en el quinto piso"),
          v01Chapter01Ref(268, 314, "Segmento 2 · motivación de Bell e información atribuida a Eina sobre Aizu"),
          v01Chapter01Ref(352, 388, "Segmento 2 · intercambio de oro, gastos y consejo de Eina"),
          v01Chapter01Ref(402, 432, "Segmento 2 · pasado de Bell, su abuelo y cambio de objetivo"),
          v01Chapter01Ref(472, 486, "Segmento 2 · conversación de Bell y Hestia"),
          v01Chapter01Ref(530, 556, "Segmento 2 · explicación de Familias y Gracia"),
          v01Chapter01Ref(580, 606, "Segmento 2 · pasado de Hestia y promesa de Bell"),
          v01Chapter01Ref(710, 726, "Segmento 2 · actualización del Estado de Bell"),
          v01Chapter01Ref(760, 780, "Segmento 2 · sección de habilidades en blanco para Bell")
        ]
      },
      {
        id: "dmr-066-v01-ch01-s03",
        label: "Hestia observa la habilidad oculta de Bell",
        lineStart: 786,
        lineEnd: 825,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La perspectiva cambia a Hestia. Al comparar el Estado escrito con el de la espalda de Bell, observa la habilidad Deseo Inquebrantable y sus tres efectos descritos: acelera el crecimiento, dura mientras los sentimientos de Bell no cambien y su intensidad depende de la fuerza de esos sentimientos. El texto muestra esta lectura desde la perspectiva de Hestia; Bell había recibido una sección de Habilidades en blanco en la copia que consultó.",
        evidenceRefs: [
          v01Chapter01Ref(786, 810, "Segmento 3 · perspectiva de Hestia y observación del Estado"),
          v01Chapter01Ref(811, 824, "Segmento 3 · Deseo Inquebrantable y reflexión de Hestia")
        ]
      }
    ],
    entityCandidates: [
      { id: "v01-ch01-entity-eina", name: "Eina Tulle", category: "character-candidate", sourceRef: v01Chapter01Ref(184, 200, "Eina Tulle en el Gremio") },
      { id: "v01-ch01-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: v01Chapter01Ref(198, 200, "Identificación de Bell por Eina") },
      { id: "v01-ch01-entity-aizu", name: "Aizu Wallenstein", category: "character-candidate-source-variant", sourceRef: v01Chapter01Ref(240, 246, "Referencia al rescate y a Aizu") },
      { id: "v01-ch01-entity-loki-family", name: "Familia Loki", category: "organization-candidate", sourceRef: v01Chapter01Ref(286, 286, "Afiliación de Aizu según Eina") },
      { id: "v01-ch01-entity-minotaur", name: "Minotauro", category: "monster-candidate", sourceRef: v01Chapter01Ref(240, 263, "Encuentro y explicación de Eina") },
      { id: "v01-ch01-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: v01Chapter01Ref(184, 188, "Lugar de trabajo y asesoría de Eina") },
      { id: "v01-ch01-entity-orario", name: "Orario", category: "location-candidate", sourceRef: v01Chapter01Ref(398, 402, "Ciudad a la que llega Bell") },
      { id: "v01-ch01-entity-hestia", name: "Hestia", category: "deity-character-candidate", sourceRef: v01Chapter01Ref(472, 486, "Conversación y relación de Bell con Hestia") },
      { id: "v01-ch01-entity-hestia-familia", name: "Familia Hestia", category: "organization-candidate", sourceRef: v01Chapter01Ref(530, 540, "Explicación del concepto de Familia") },
      { id: "v01-ch01-entity-goblins", name: "Goblins", category: "monster-group-candidate", sourceRef: v01Chapter01Ref(358, 360, "Monstruos derrotados por Bell") },
      { id: "v01-ch01-entity-dryads", name: "Dríadas", category: "monster-group-candidate", sourceRef: v01Chapter01Ref(358, 360, "Monstruos derrotados por Bell") },
      { id: "v01-ch01-entity-magic-stone", name: "Piedras Mágicas", category: "resource-candidate", sourceRef: v01Chapter01Ref(358, 360, "Recompensa del intercambio de oro") },
      { id: "v01-ch01-entity-varisu", name: "Varisu", category: "currency-concept-candidate", sourceRef: v01Chapter01Ref(360, 362, "Ingreso obtenido por Bell") },
      { id: "v01-ch01-entity-grandfather", name: "Abuelo de Bell", category: "character-candidate-unidentified", sourceRef: v01Chapter01Ref(402, 408, "Pariente que crió a Bell y le contó historias") },
      { id: "v01-ch01-entity-unearthly-world", name: "Mundo Inferior", category: "world-concept-candidate", sourceRef: v01Chapter01Ref(516, 540, "Explicación atribuida a Hestia sobre la llegada de los Dioses") },
      { id: "v01-ch01-entity-grace", name: "Gracia", category: "power-system-concept-candidate", sourceRef: v01Chapter01Ref(540, 556, "Explicación de la Gracia de los Dioses") },
      { id: "v01-ch01-entity-state", name: "Estado", category: "character-progression-system-candidate", sourceRef: v01Chapter01Ref(710, 726, "Actualización del Estado de Bell") },
      { id: "v01-ch01-entity-unbreakable-desire", name: "Deseo Inquebrantable", category: "skill-candidate", sourceRef: v01Chapter01Ref(811, 824, "Habilidad visible desde la perspectiva de Hestia") }
    ],
    narrativeFindings: [
      {
        id: "v01-ch01-f01",
        category: "character-and-guild-registration",
        statement: "Eina Tulle trabaja como asesora del Gremio y recuerda que Bell Cranel se registró como Aventurero cuando tenía 14 años, casi dos semanas antes del momento en que lo ve regresar cubierto de sangre negra.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(184, 200, "Eina, el registro y la edad de Bell")]
      },
      {
        id: "v01-ch01-f02",
        category: "minotaur-rescue-recount",
        statement: "Bell cuenta a Eina que bajó del segundo al quinto piso, encontró un Minotauro y fue salvado por Aizu Wallenstein. Cuando ella le tendió la mano, Bell se avergonzó y salió corriendo antes de poder agradecerle.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(234, 246, "Relato de Bell sobre el descenso y el rescate")]
      },
      {
        id: "v01-ch01-f03",
        category: "adventurer-safety",
        statement: "Eina reprende a Bell por entrar solo y avanzar a pisos inferiores sin preparación; resume su consejo como que los Aventureros no deben lanzarse a la aventura y explica que deben tener cuidado, prepararse y priorizar la seguridad.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(248, 258, "Advertencia de Eina y sentido de su consejo")]
      },
      {
        id: "v01-ch01-f04",
        category: "monster-appearance-and-attribution",
        statement: "Eina considera extraordinario encontrar un Minotauro de nivel 2 en el quinto piso y dice que, según el conocimiento común, solo debería aparecer en el decimoquinto piso «o por debajo». La dirección exacta de esa última expresión se conserva ambigua en la traducción y la afirmación se mantiene atribuida a Eina.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(260, 263, "Explicación de Eina sobre la aparición del Minotauro")]
      },
      {
        id: "v01-ch01-f05",
        category: "character-motivation",
        statement: "Bell admite que originalmente quería convertirse en Aventurero para vivir un encuentro predestinado con chicas hermosas; después del rescate, dice que su objetivo ha cambiado e incluye volver a encontrarse con Aizu Wallenstein.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(268, 280, "Motivación inicial y deseo de conocer a Wallenstein"), v01Chapter01Ref(428, 432, "Cambio de objetivo de Bell")]
      },
      {
        id: "v01-ch01-f06",
        category: "attributed-public-information",
        statement: "Eina dice que solo puede compartir información conocida públicamente sobre Aizu: la nombra como espadachina y miembro principal de la Familia Loki, destaca su manejo de la espada y señala que derrotó sola a un grupo de monstruos de nivel 5; atribuye a ello el título de Princesa de la Espada.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(282, 290, "Información pública que Eina comparte sobre Aizu")]
      },
      {
        id: "v01-ch01-f07",
        category: "attributed-reputation",
        statement: "Eina añade que el nombre de Aizu se ha extendido entre los Dioses y le atribuye el elogio «Aizu no tiene paralelo en el mundo». La frase queda como alabanza reportada, no como un rango oficial independiente.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(288, 292, "Elogio atribuido a los Dioses y reputación de Aizu")]
      },
      {
        id: "v01-ch01-f08",
        category: "attributed-relationship-status",
        statement: "Eina dice a Bell que Aizu Wallenstein actualmente no está saliendo con nadie. La afirmación queda atribuida a lo que Eina comunica en esta conversación y no se convierte en un estado sentimental permanente.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(310, 318, "Respuesta de Eina sobre la situación actual de Aizu")]
      },
      {
        id: "v01-ch01-f09",
        category: "economy-and-experience",
        statement: "Bell entrega Piedras Mágicas obtenidas principalmente de Goblins y Dríadas y recibe 1200 Varisu. Explica que el ingreso fue bajo porque pasó menos tiempo en el Calabozo al huir de Aizu y porque debe cubrir reparaciones de su arma y comida.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(352, 362, "Intercambio de oro e ingresos de Bell")]
      },
      {
        id: "v01-ch01-f10",
        category: "family-background-and-memory",
        statement: "Bell cuenta que creció en una aldea rural cerca de Orario, que su abuelo lo crió y que, tras la muerte de este, tomó la riqueza restante y dejó la aldea. Recuerda que su abuelo le decía que un hombre no podía evitar desear un harén y que le contaba historias de héroes.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(402, 408, "Origen de Bell, muerte de su abuelo y consejo recordado"), v01Chapter01Ref(410, 422, "Historias de héroes y fantasía de Bell")]
      },
      {
        id: "v01-ch01-f11",
        category: "relationship-and-promise",
        statement: "Cuando Hestia pregunta por su regreso y expresa preocupación, Bell le asegura que no permitirá que termine viviendo en la calle. Más adelante recuerda que esa promesa hecha al conocerla quedó profundamente grabada en su corazón.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(472, 486, "Preocupación de Hestia y respuesta de Bell"), v01Chapter01Ref(600, 608, "Promesa de Bell a Hestia")]
      },
      {
        id: "v01-ch01-f12",
        category: "familia-and-grace-explanation",
        statement: "La narración explica que una Familia es la facción de un Dios y presenta la Gracia como un poder concedido a los miembros a cambio de que ayuden a sostener a la Familia. Bell resume la explicación de Hestia como un «Intercambio Equivalente»; la explicación se conserva atribuida a ella y a esta conversación.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(530, 556, "Explicación de Familias y Gracia atribuida a Hestia")]
      },
      {
        id: "v01-ch01-f13",
        category: "hestia-background",
        statement: "Bell cuenta que, según lo que Hestia le explicó, ella había descendido recientemente del Cielo y antes de conocerlo vivía en la Familia de una amiga, quien le facilitó la habitación situada bajo la iglesia. Estos datos quedan atribuidos a lo que Bell recuerda de la explicación de Hestia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(580, 586, "Pasado de Hestia según lo que cuenta a Bell")]
      },
      {
        id: "v01-ch01-f14",
        category: "status-update",
        statement: "Hestia actualiza el Estado de Bell, que permanece en nivel 1: Fuerza pasa de I77 a I82, Resistencia figura como I13, Destreza pasa de I93 a I96, Agilidad de H148 a H172 y Magia permanece en I0.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(706, 726, "Estado de Bell antes y después de la actualización")]
      },
      {
        id: "v01-ch01-f15",
        category: "hidden-skill-and-character-knowledge",
        statement: "Desde la perspectiva de Hestia aparece en el Estado de Bell la habilidad Deseo Inquebrantable, descrita como aceleradora del crecimiento, activa mientras los sentimientos de Bell no cambien y con efectos determinados por la fuerza de esos sentimientos. La copia que Bell consulta muestra la sección de Habilidades en blanco; no se afirma que él conozca el nombre o los efectos en ese momento.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter01Ref(760, 780, "Copia del Estado consultada por Bell"), v01Chapter01Ref(786, 824, "Perspectiva de Hestia y habilidad oculta")]
      }
    ],
    interpretationLimits: [
      "La frase de Eina sobre el piso 15 «o por debajo» se conserva sin normalizar la dirección de los pisos; esta unidad registra su explicación atribuida, no una regla de aparición independiente.",
      "El número de 1000 cortejos fallidos se formula como una impresión o récord aparente dentro de la conversación, no como estadística verificable.",
      "La frase de Eina sobre que Aizu no está saliendo con nadie se limita al momento de la conversación y a la información que ella dice conocer.",
      "El elogio «Aizu no tiene paralelo en el mundo» se atribuye a lo que se ha extendido entre los Dioses; no se convierte en título oficial adicional.",
      "La traducción escribe «Aizu»; no se crea una identidad distinta de Ais Wallenstein.",
      "La frase recordada del abuelo sobre desear un harén y las historias heroicas se atribuyen al recuerdo de Bell y no se elevan a regla cultural universal.",
      "Las explicaciones de Hestia sobre Familias, Gracia, mundo inferior y su pasado se conservan como información de esta conversación y no como una verificación externa independiente.",
      "Los valores de Estado son el snapshot de esta actualización de Bell; no reemplazan estados de otros momentos.",
      "Hestia puede ver la habilidad Deseo Inquebrantable en el Estado; la copia que Bell consulta muestra el bloque de Habilidades vacío. No se atribuye conocimiento de esos detalles a Bell.",
      "El prólogo y el capítulo narran el rescate del mismo Minotauro; el registro existente EVT-DM-BELL-AIS-MINOTAUR-001 debe reutilizarse y ampliarse, nunca duplicarse.",
      "La atracción de Bell por Aizu es unilateral en estas escenas; ni la información de Eina ni la conversación confirma reciprocidad."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  const V01_CHAPTER_02_TITLE = "Capitulo 02 – Y Entonces Corrí.";
  function v01Chapter02Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v01",
      path: SOURCES.v01.path,
      expectedBlobSha: SOURCES.v01.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: V01_CHAPTER_02_TITLE,
      sectionPath: [V01_CHAPTER_02_TITLE, section]
    };
  }

  const CHAPTER_02_V01 = Object.freeze({
    id: "dmr-066-v01-ch02",
    volumeId: "v01",
    chapterNumber: 2,
    unitType: "chapter",
    title: V01_CHAPTER_02_TITLE,
    lineStart: 826,
    lineEnd: 2055,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: v01Chapter02Ref(826, 2055, "Capítulo completo"),
    summary: "Bell despierta en la sede subterránea de la Familia Hestia y encuentra a Hestia dormida sobre él; sale temprano y, tras notar que tiene hambre, se encuentra con Seal Flover, quien le devuelve una Piedra Mágica que perdió y le ofrece pan y queso a cambio de que cene en el local donde trabaja. En el Calabozo, Bell recuerda que este existía antes del descenso de los Dioses, lucha solo contra una manada de Kobolds en el primer piso, recoge fragmentos de Piedra Mágica y una garra como botín, y continúa derrotando monstruos mientras carga el equipo sin un Ayudante. Su Estado muestra un aumento considerable de atributos. Hestia se marcha a una fiesta de su trabajo, por lo que Bell va a La Señora de la Abundancia, donde Seal trabaja para Mia. Allí coincide con un grupo de la Familia Loki; Bete ridiculiza el rescate del Minotauro y cuestiona si Bell merece ser Aventurero o estar cerca de Aizu. Riveria lo reprende, Aizu considera normal la reacción de Bell dadas las circunstancias y después observa su partida. Bell se aleja humillado y corre de regreso al Calabozo decidido a esforzarse para ser digno de estar frente a ella.",
    segments: [
      {
        id: "dmr-066-v01-ch02-s01",
        label: "La mañana en la sede y el encuentro con Seal",
        lineStart: 826,
        lineEnd: 1077,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell despierta alrededor de las cinco en la sede subterránea de la Familia Hestia y descubre que Hestia duerme apoyada sobre su pecho. Se separa de ella sin despertarla y sale temprano. En la calle siente que alguien podría estar observándolo, pero no confirma que sea una amenaza. Seal Flover, una empleada de una cafetería, le devuelve una Piedra Mágica que se le había caído. Al notar que Bell no desayunó, le entrega pan y queso y le propone que cene en el local donde trabaja a cambio de aceptar la comida. Ambos intercambian sus nombres.",
        evidenceRefs: [
          v01Chapter02Ref(830, 885, "Segmento 1 · Hestia duerme en el sofá y Bell sale de la sede"),
          v01Chapter02Ref(888, 924, "Segmento 1 · Bell sale temprano y percibe miradas"),
          v01Chapter02Ref(928, 974, "Segmento 1 · encuentro con Seal y devolución de la Piedra Mágica"),
          v01Chapter02Ref(976, 1074, "Segmento 1 · comida, invitación a cenar e intercambio de nombres")
        ]
      },
      {
        id: "dmr-066-v01-ch02-s02",
        label: "La manada de Kobolds, los recursos del Calabozo y la expedición",
        lineStart: 1078,
        lineEnd: 1383,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell recuerda que el Calabozo existía antes de que los Dioses descendieran y que, según el relato histórico que conoce, hubo personas que luchaban contra sus monstruos sin Gracia. En el primer piso lo persiguen seis Kobolds de un grupo inicial de ocho; ya había derrotado a dos antes de quedar rodeado. Usa su única daga de 20 centímetros, el terreno y una emboscada para derrotar a los perseguidores. Reflexiona que la Familia Hestia solo tiene un miembro y que no posee maestro ni compañeros que le enseñen a luchar. Extrae fragmentos de Piedra Mágica, recoge una garra como botín y recuerda las explicaciones de Eina sobre el núcleo del monstruo. También describe conocimientos y rumores sobre el Calabozo, derrota un Goblin y obtiene un diente como botín; cuando vuelve a aparecer un peligro, decide regresar a la superficie y aumentar sus ingresos.",
        evidenceRefs: [
          v01Chapter02Ref(1080, 1092, "Segmento 2 · Calabozo anterior a los Dioses y combatientes sin Gracia"),
          v01Chapter02Ref(1118, 1134, "Segmento 2 · seis Kobolds persiguen a Bell en el primer piso"),
          v01Chapter02Ref(1140, 1218, "Segmento 2 · emboscada, combate y derrota de los Kobolds"),
          v01Chapter02Ref(1220, 1224, "Segmento 2 · falta de maestro, compañeros y entrenamiento"),
          v01Chapter02Ref(1236, 1284, "Segmento 2 · extracción de piedras, garra como botín y falta de Ayudante"),
          v01Chapter02Ref(1294, 1324, "Segmento 2 · explicación y conocimientos de Bell sobre el Calabozo"),
          v01Chapter02Ref(1334, 1378, "Segmento 2 · Goblin, diente como botín y regreso a la superficie")
        ]
      },
      {
        id: "dmr-066-v01-ch02-s03",
        label: "La cena en La Señora de la Abundancia y la llegada de la Familia Loki",
        lineStart: 1384,
        lineEnd: 1939,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Después de actualizarse el Estado, Bell cuestiona el aumento de sus atributos y Hestia se enfada antes de salir a una fiesta de su lugar de trabajo. Bell va a La Señora de la Abundancia, donde Seal lo recibe y Mia, la dueña, bromea con servirle una gran cantidad de comida. Bell calcula sus gastos y su ingreso, mientras Seal le explica el ambiente del local y la política de Mia de emplear solo mujeres y dar la bienvenida a personas con diversas circunstancias. Más tarde entra un grupo de diez personas de la Familia Loki. Bell reconoce a Aizu y observa la celebración. Bete relata que el grupo había dejado escapar Minotauros durante el regreso desde el piso 17 y que Aizu mató al último en el quinto piso, donde encontró a Bell. Bete ridiculiza la reacción de Bell y lo llama débil y no apto; Riveria lo reprende y Aizu dice que, dadas las circunstancias, la reacción de Bell era normal. Bete continúa humillándolo y Bell abandona la tienda.",
        evidenceRefs: [
          v01Chapter02Ref(1386, 1428, "Segmento 3 · Estado actualizado y sorpresa de Bell"),
          v01Chapter02Ref(1458, 1480, "Segmento 3 · Hestia se marcha a la fiesta de su trabajo"),
          v01Chapter02Ref(1490, 1538, "Segmento 3 · llegada de Bell y bienvenida a La Señora de la Abundancia"),
          v01Chapter02Ref(1540, 1632, "Segmento 3 · comida, gastos, deuda y conversación con Seal"),
          v01Chapter02Ref(1668, 1708, "Segmento 3 · Mia, su política de contratación y Seal sobre el ambiente del local"),
          v01Chapter02Ref(1706, 1768, "Segmento 3 · llegada de la Familia Loki y reacción de Bell al ver a Aizu"),
          v01Chapter02Ref(1798, 1858, "Segmento 3 · relato del Minotauro y burla de Bete"),
          v01Chapter02Ref(1860, 1938, "Segmento 3 · reproche de Riveria, respuesta de Aizu y humillación de Bell")
        ]
      },
      {
        id: "dmr-066-v01-ch02-s04",
        label: "Aizu observa la partida de Bell",
        lineStart: 1940,
        lineEnd: 2013,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La escena cambia a la perspectiva de Aizu. Oye a Seal llamar a Bell y ve que él se aleja; intenta seguir con la mirada su figura, pero la pierde al final de la calle. Pronuncia su nombre y siente que le resuena de manera distinta a los nombres de sus compañeros. Loki se acerca físicamente y Aizu le retira las manos y la abofetea por tocarla de forma extraña; luego vuelve a mirar la calle, pero Bell ya no está.",
        evidenceRefs: [
          v01Chapter02Ref(1942, 1968, "Segmento 4 · Aizu observa salir a Bell y recuerda su nombre"),
          v01Chapter02Ref(1970, 2004, "Segmento 4 · interacción física entre Loki y Aizu y reacción de Aizu"),
          v01Chapter02Ref(2006, 2013, "Segmento 4 · Aizu vuelve a mirar la calle")
        ]
      },
      {
        id: "dmr-066-v01-ch02-s05",
        label: "La vergüenza de Bell y su determinación",
        lineStart: 2014,
        lineEnd: 2055,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell corre por la calle llorando y se reprocha haber sido débil y haber quedado como objeto de burla. Su frustración se dirige principalmente contra sí mismo por desear una recompensa sin haber hecho nada para merecerla. Concluye que debe esforzarse por completo para poder estar frente a una chica y corre hacia la entrada del Calabozo.",
        evidenceRefs: [
          v01Chapter02Ref(2016, 2040, "Segmento 5 · vergüenza, llanto y reproche hacia sí mismo"),
          v01Chapter02Ref(2042, 2055, "Segmento 5 · decisión de esforzarse y regreso al Calabozo")
        ]
      }
    ],
    entityCandidates: [
      { id: "v01-ch02-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: v01Chapter02Ref(828, 830, "Bell despierta en la sede") },
      { id: "v01-ch02-entity-hestia", name: "Hestia", category: "deity-character-candidate", sourceRef: v01Chapter02Ref(846, 885, "Hestia en la sede de la Familia") },
      { id: "v01-ch02-entity-hestia-familia", name: "Familia Hestia", category: "organization-candidate", sourceRef: v01Chapter02Ref(830, 830, "Base de la Familia Hestia") },
      { id: "v01-ch02-entity-seal", name: "Seal Flover", category: "character-candidate", sourceRef: v01Chapter02Ref(1072, 1074, "Presentación de Seal") },
      { id: "v01-ch02-entity-hostess", name: "La Señora de la Abundancia", category: "location-and-organization-candidate", sourceRef: v01Chapter02Ref(1512, 1512, "Nombre del establecimiento") },
      { id: "v01-ch02-entity-mia", name: "Mia", category: "character-candidate", sourceRef: v01Chapter02Ref(1600, 1600, "Dueña del establecimiento mencionada por Seal") },
      { id: "v01-ch02-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: v01Chapter02Ref(1118, 1126, "Exploración del primer piso") },
      { id: "v01-ch02-entity-kobold", name: "Kobold", category: "monster-candidate", sourceRef: v01Chapter02Ref(1126, 1130, "Manada de Kobolds") },
      { id: "v01-ch02-entity-goblin", name: "Goblin", category: "monster-candidate", sourceRef: v01Chapter02Ref(1334, 1348, "Goblin y diente como botín") },
      { id: "v01-ch02-entity-magic-stone", name: "Piedra Mágica", category: "resource-candidate", sourceRef: v01Chapter02Ref(956, 968, "Piedra Mágica devuelta por Seal") },
      { id: "v01-ch02-entity-magic-lamp", name: "Lámpara de Piedra Mágica", category: "equipment-candidate", sourceRef: v01Chapter02Ref(840, 842, "Lámpara en la sede") },
      { id: "v01-ch02-entity-varisu", name: "Varisu", category: "currency-concept-candidate", sourceRef: v01Chapter02Ref(1626, 1630, "Ingresos y gastos de Bell") },
      { id: "v01-ch02-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: v01Chapter02Ref(966, 968, "Intercambio de Piedras Mágicas") },
      { id: "v01-ch02-entity-dagger", name: "Daga de Bell", category: "weapon-candidate-existing-record-check", sourceRef: v01Chapter02Ref(1158, 1160, "Daga de veinte centímetros") },
      { id: "v01-ch02-entity-kobold-claw", name: "Garra de Kobold", category: "loot-item-candidate", sourceRef: v01Chapter02Ref(1262, 1276, "Garra que queda tras retirar la Piedra Mágica") },
      { id: "v01-ch02-entity-goblin-tooth", name: "Diente de Goblin", category: "loot-item-candidate", sourceRef: v01Chapter02Ref(1346, 1348, "Diente obtenido del Goblin") },
      { id: "v01-ch02-entity-aizu", name: "Aizu Wallenstein", category: "character-candidate-source-variant", sourceRef: v01Chapter02Ref(1726, 1726, "Bell reconoce a Aizu en la tienda") },
      { id: "v01-ch02-entity-loki", name: "Familia Loki", category: "organization-candidate", sourceRef: v01Chapter02Ref(1736, 1736, "Identificación del grupo que entra al bar") },
      { id: "v01-ch02-entity-bete", name: "Bete", category: "character-candidate", sourceRef: v01Chapter02Ref(1798, 1802, "Bete inicia el relato sobre el Minotauro") },
      { id: "v01-ch02-entity-riveria", name: "Riveria", category: "character-candidate", sourceRef: v01Chapter02Ref(1894, 1894, "Riveria reprende a Bete") },
      { id: "v01-ch02-entity-minotaur", name: "Minotauro", category: "monster-candidate", sourceRef: v01Chapter02Ref(1802, 1822, "Relato de la persecución desde el piso 17 hasta el quinto") },
      { id: "v01-ch02-entity-magic-fragment", name: "Fragmento de Piedra Mágica", category: "resource-candidate-distinct-size", sourceRef: v01Chapter02Ref(1248, 1250, "Fragmento de Kobold") },
      { id: "v01-ch02-entity-helper", name: "Ayudante", category: "profession-candidate", sourceRef: v01Chapter02Ref(1282, 1284, "Función de recuperación y transporte de botín") }
    ],
    narrativeFindings: [
      {
        id: "v01-ch02-f01",
        category: "morning-at-hestia-familia",
        statement: "Bell despierta temprano en la sede subterránea de la Familia Hestia y encuentra a Hestia dormida apoyada sobre su pecho. Se separa de ella sin despertarla y sale de la habitación.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(830, 885, "Bell encuentra a Hestia dormida y sale de la sede")]
      },
      {
        id: "v01-ch02-f02",
        category: "seal-returns-magic-stone",
        statement: "Seal Flover encuentra a Bell en la calle y le devuelve una Piedra Mágica que se le había caído de la riñonera; Bell reconoce que pudo haberla dejado suelta.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(956, 968, "Seal devuelve la Piedra Mágica")]
      },
      {
        id: "v01-ch02-f03",
        category: "seal-invites-bell-to-dinner",
        statement: "Al notar que Bell no desayunó, Seal le ofrece pan y queso y le pide que cene esa noche en el establecimiento donde trabaja. Bell acepta la invitación y ambos intercambian sus nombres.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(994, 1060, "Comida, intercambio y acuerdo para cenar"), v01Chapter02Ref(1072, 1074, "Presentación de Bell y Seal")]
      },
      {
        id: "v01-ch02-f04",
        category: "dungeon-pre-divine-history",
        statement: "Bell recuerda que el Calabozo existía antes del descenso de los Dioses y que, según la historia que conoce, personas del pasado combatieron a sus monstruos sin recibir la Gracia divina. Esta información se mantiene como relato histórico dentro de la narración, no como verificación independiente.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1080, 1092, "Historia del Calabozo y combatientes sin Gracia")]
      },
      {
        id: "v01-ch02-f05",
        category: "kobold-pack-and-first-floor",
        statement: "En el primer piso, Bell queda perseguido por seis Kobolds de un grupo inicial de ocho; había derrotado a dos antes de quedar rodeado. La narración considera inusual que los Kobolds formen un grupo de ese tamaño.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1118, 1134, "Número de Kobolds y persecución en el primer piso")]
      },
      {
        id: "v01-ch02-f06",
        category: "solo-combat-and-dagger",
        statement: "Bell lucha solo con su única daga, de unos veinte centímetros, y utiliza una emboscada en una esquina, el cuerpo de un Kobold como escudo y el terreno para evitar quedar rodeado y derrotar a los perseguidores.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1140, 1218, "Emboscada y combate contra Kobolds")]
      },
      {
        id: "v01-ch02-f07",
        category: "lack-of-training-support",
        statement: "Bell explica que, al ser el único miembro de la Familia Hestia, no tiene compañeros ni un aventurero veterano que le enseñe a luchar. Considera que pedir entrenamiento a otras Familias podría complicar la relación entre facciones.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1218, 1224, "Bell habla de la falta de compañeros y entrenamiento")]
      },
      {
        id: "v01-ch02-f08",
        category: "magic-stone-and-monster-remains",
        statement: "Bell extrae fragmentos de Piedra Mágica de los Kobolds y explica que, al retirar el núcleo, el cuerpo del monstruo se convierte en cenizas. Atribuye a Eina la explicación de que la Piedra Mágica es el núcleo y fuente de vida del monstruo, y que golpearla resulta eficaz, aunque romperla la inutiliza.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1236, 1258, "Extracción de las piedras y explicación atribuida a Eina")]
      },
      {
        id: "v01-ch02-f09",
        category: "kobold-claw-loot",
        statement: "Al retirar la Piedra Mágica de un Kobold queda una garra que no se convierte en cenizas. Bell la identifica como botín y la guarda en la mochila; el relato dice que este tipo de partes pueden valer más que una Piedra Mágica si sirven como material para armas o armaduras.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1262, 1276, "Garra de Kobold como botín")]
      },
      {
        id: "v01-ch02-f10",
        category: "dungeon-knowledge-and-hearsay",
        statement: "Bell describe lo que sabe o ha oído sobre el Calabozo: se repara a sí mismo, genera monstruos en sus paredes, produce cantidades limitadas por piso y los monstruos suelen permanecer en el nivel donde aparecen, aunque puede haber desplazamientos. También recuerda que la estructura y su material no han sido comprendidos por los estudiosos. Estos detalles se conservan como conocimiento narrado por Bell, no como conclusiones nuevas del programa.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1294, 1324, "Descripción del Calabozo y conocimiento atribuido a Bell")]
      },
      {
        id: "v01-ch02-f11",
        category: "goblin-and-loot",
        statement: "Bell derrota a un Goblin en el primer piso y obtiene un diente como botín. Poco después otro peligro lo sorprende mientras carga la mochila y considera regresar a la superficie para intercambiar sus recompensas y seguir ahorrando dinero.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1334, 1378, "Goblin, diente y decisión de volver a la superficie")]
      },
      {
        id: "v01-ch02-f12",
        category: "status-growth-after-expedition",
        statement: "Después de la expedición, el Estado de Bell continúa en nivel 1 y muestra: Fuerza I82→H120, Resistencia I13→I42, Destreza I96→H139, Agilidad H172→G225 y Magia I0. Bell se sorprende por la magnitud del aumento y cuestiona si la copia está equivocada; los valores se limitan a esta actualización.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1384, 1448, "Estado actualizado y reacción de Bell")]
      },
      {
        id: "v01-ch02-f13",
        category: "hestia-work-and-leaves",
        statement: "Hestia se enfada por la reacción de Bell ante el Estado actualizado y le dice que salga a relajarse y coma una comida de lujo solo, porque su lugar de trabajo organiza una fiesta. Sale de la sede sin mirarlo a la cara.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1458, 1480, "Hestia abandona la sede para asistir a una fiesta")]
      },
      {
        id: "v01-ch02-f14",
        category: "hostess-and-mia",
        statement: "Bell llega a La Señora de la Abundancia, donde Seal trabaja. La dueña es Mia, una enana que dirige el establecimiento y bromea con que Bell debe pagar por toda la comida que le sirvan; Seal admite que pidió a Mia que lo invitara para recibirlo con hospitalidad.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1490, 1538, "Llegada de Bell al establecimiento y bienvenida"), v01Chapter02Ref(1590, 1604, "Seal explica el arreglo con Mia")]
      },
      {
        id: "v01-ch02-f15",
        category: "bell-expenses-and-seal-workplace",
        statement: "Bell informa que obtuvo 4400 Varisu ese día, frente a unos 2000 habituales; una pasta cuesta 300 Varisu, una poción de recuperación al menos 500 y su daga costó 3600, comprada con préstamo del Gremio que ya terminó de pagar. Seal explica que el local emplea solo mujeres y que Mia recibe a trabajadoras con diversas circunstancias.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1618, 1632, "Ingresos, precios y deuda de Bell"), v01Chapter02Ref(1668, 1680, "Política de contratación de Mia")]
      },
      {
        id: "v01-ch02-f16",
        category: "seal-personality-and-interest",
        statement: "Seal dice que disfruta estar en contacto con personas desconocidas y que ese contacto se convirtió poco a poco en su interés. Bell relaciona ese sentimiento con su propia experiencia de llegar a Orario y descubrir cosas nuevas.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1682, 1702, "Seal explica su interés por conocer personas")]
      },
      {
        id: "v01-ch02-f17",
        category: "loki-familia-arrives",
        statement: "Un grupo de diez personas entra en La Señora de la Abundancia y Bell reconoce a Aizu Wallenstein. Los clientes identifican al grupo como miembros de la Familia Loki y reaccionan con respeto y atención.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1706, 1768, "Llegada de la Familia Loki y reconocimiento de Aizu")]
      },
      {
        id: "v01-ch02-f18",
        category: "minotaur-rescue-ridicule",
        statement: "Bete cuenta que, durante el regreso de una expedición desde el piso 17, varios Minotauros escaparon hacia los pisos superiores y el último fue derrotado por Aizu en el quinto piso, donde había encontrado a Bell. Bete se burla de Bell llamándolo «chico tomate» por la sangre del Minotauro y ridiculiza que huyera después del rescate.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1798, 1860, "Relato de Bete sobre los Minotauros y la burla a Bell")]
      },
      {
        id: "v01-ch02-f19",
        category: "loki-familia-rebukes-bete",
        statement: "Riveria reprende a Bete porque la Familia Loki fue responsable de dejar escapar al Minotauro y no tiene derecho a convertir al joven rescatado en tema de burla. Aizu dice que, dadas las circunstancias, la reacción de Bell fue normal; Bete insiste en que Bell no es digno de estar a su lado.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1860, 1938, "Intervención de Riveria, respuesta de Aizu y provocación de Bete")]
      },
      {
        id: "v01-ch02-f20",
        category: "aizu-notices-bell",
        statement: "La perspectiva cambia a Aizu, que ve a Bell alejarse cuando Seal lo llama y sigue su figura con la mirada. Aizu pronuncia su nombre y el narrador dice que ese nombre resuena en su corazón de manera distinta a los nombres de sus compañeros; no se define una relación romántica.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1942, 1968, "Aizu observa la partida y recuerda el nombre Bell")]
      },
      {
        id: "v01-ch02-f21",
        category: "loki-and-aizu-interaction",
        statement: "Loki se acerca físicamente a Aizu y la toca de una manera que ella considera extraña; Aizu le retira las manos y la abofetea. Después vuelve a mirar hacia la calle, pero Bell ya ha desaparecido.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(1970, 2013, "Interacción entre Loki y Aizu y búsqueda visual de Bell")]
      },
      {
        id: "v01-ch02-f22",
        category: "bell-humiliation-and-determination",
        statement: "Bell corre llorando y se reprocha haber sido débil y haber quedado como objeto de burla. Su frustración se dirige principalmente contra sí mismo por desear una recompensa sin haber hecho nada para merecerla; decide esforzarse para poder estar frente a una chica y corre hacia la entrada del Calabozo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter02Ref(2016, 2055, "Vergüenza, reproche interno y decisión de Bell")]
      }
    ],
    interpretationLimits: [
      "La mirada que Bell siente en la calle al inicio no identifica una persona ni una amenaza; no se añade un perseguidor.",
      "El sueño de Hestia junto a Bell se describe como una escena de madrugada; no se infiere intención consciente ni una nueva relación.",
      "El relato sobre personas que combatían sin Gracia y el origen del Calabozo se mantiene como conocimiento histórico narrado por Bell, no como verificación independiente.",
      "El grupo inicial de ocho Kobolds y los seis perseguidores se conservan como cifras de esa escena; no se generaliza el comportamiento de toda la especie a partir de un combate.",
      "Bell solo tiene una daga de veinte centímetros en esta escena; la garra y el diente son botines distintos.",
      "La explicación sobre la Piedra Mágica como núcleo y fuente de vida se atribuye a Eina según lo que Bell recuerda.",
      "Las descripciones de reparación, creación de monstruos, cantidad por piso y movimiento entre pisos se conservan como conocimiento o rumor que Bell relata; no se convierten en reglas nuevas del motor.",
      "El valor de Bell de 4400 Varisu, el ingreso habitual cercano a 2000, el precio de 300 de la pasta, al menos 500 por una poción y los 3600 de la daga corresponden a momentos/precios distintos y no se combinan.",
      "La invitación de Seal a cenar y la broma de Mia sobre servir comida no se convierten en deuda contractual ni en un evento laboral permanente.",
      "La historia de la persecución de los Minotauros desde el piso 17 hasta el quinto es información compartida por Bete durante la cena; se atribuye a su relato y no se usa para reescribir la escena original.",
      "La burla de Bete y la respuesta de Aizu son escenas distintas: Aizu dice que la reacción de Bell era normal dadas las circunstancias y no expresa reciprocidad romántica.",
      "La frase de Aizu al pronunciar «Bell» queda como atención o resonancia narrativa; no se convierte en confirmación de enamoramiento.",
      "La reacción de Bell al final se dirige contra sí mismo; no se registra como odio o intención de dañar a Bete u otro personaje."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  const V01_CHAPTER_03_TITLE = "Capítulo 03 - La Noche Antes del Despertar.";
  function v01Chapter03Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v01",
      path: SOURCES.v01.path,
      expectedBlobSha: SOURCES.v01.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: V01_CHAPTER_03_TITLE,
      sectionPath: [V01_CHAPTER_03_TITLE, section]
    };
  }

  const CHAPTER_03_V01 = Object.freeze({
    id: "dmr-066-v01-ch03",
    volumeId: "v01",
    chapterNumber: 3,
    unitType: "chapter",
    title: V01_CHAPTER_03_TITLE,
    lineStart: 2056,
    lineEnd: 2511,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: v01Chapter03Ref(2056, 2511, "Capítulo completo"),
    summary: "Eina trabaja horas extra en el Gremio durante la preparación del festival y revisa la ficha de Bell, donde consta que alcanzó el quinto piso en aproximadamente medio mes. Explica a su colega Misha que Bell avanzó imprudentemente y casi murió ante el Minotauro que la Familia Loki dejó escapar; Eina considera que no está preparado para explorar ese piso solo. Después, Bell continúa su descenso, agotado y sin armadura, derrota a un Frog Shooter y llega al sexto piso sin advertir plenamente cuánto ha avanzado. Allí aparecen War Shadows desde las paredes. Bell es superado inicialmente por dos criaturas, pierde su daga y queda herido; recuerda la sonrisa de Hestia, destruye el rostro espejado de una War Shadow con un golpe y luego utiliza su daga para derrotar a la segunda. Al intentar escapar encuentra cuatro War Shadows más y otros monstruos del quinto piso que cierran la salida. Recoge un dedo de War Shadow como botín y se prepara para continuar el combate, pero el capítulo termina sin narrar el desenlace de esa nueva situación.",
    segments: [
      {
        id: "dmr-066-v01-ch03-s01",
        label: "Eina revisa el expediente de Bell y se preocupa por su seguridad",
        lineStart: 2056,
        lineEnd: 2149,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Eina trabaja horas extra durante la preparación del festival y Misha descubre el expediente de Bell. La ficha indica que Bell llegó al quinto piso en aproximadamente medio mes. Eina aclara que no avanzó con cautela, sino que se lanzó imprudentemente y casi murió ante un Minotauro que la Familia Loki había dejado escapar. Considera que el equipo, la falta de compañeros y la poca experiencia de Bell lo hacen incapaz de explorar el quinto piso sin riesgo. Misha la provoca diciendo que se preocupa por él; Eina recuerda que Bell le dijo «te amo» dos días antes, se sonroja, pero concluye para sí que es un chico lindo como un hermano.",
        evidenceRefs: [
          v01Chapter03Ref(2060, 2088, "Segmento 1 · Eina, Misha y el expediente de Bell"),
          v01Chapter03Ref(2092, 2108, "Segmento 1 · identificación de Bell y Minotauro dejado escapar"),
          v01Chapter03Ref(2110, 2118, "Segmento 1 · riesgo del quinto piso y evaluación de Eina"),
          v01Chapter03Ref(2120, 2142, "Segmento 1 · Misha bromea y Eina reflexiona sobre Bell")
        ]
      },
      {
        id: "dmr-066-v01-ch03-s02",
        label: "Bell llega al sexto piso y aparecen las War Shadows",
        lineStart: 2150,
        lineEnd: 2313,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell continúa luchando después de abandonar el bar y entra al Calabozo sin armadura, con la ropa destrozada y su única daga. Derrota a un Frog Shooter y sigue avanzando en un estado de concentración obsesiva, sin pensar en regresar. Cuando recupera la conciencia de su ubicación, calcula que se encuentra en el sexto piso. En una sala sin salida observa cómo las criaturas nacen de una pared del Calabozo: War Shadows, humanoides negros con una cara en forma de espejo. Aparece una segunda War Shadow y Bell se encuentra en una situación desfavorable; el segmento termina con él preparándose para luchar contra ambas.",
        evidenceRefs: [
          v01Chapter03Ref(2152, 2174, "Segmento 2 · Bell derrota al Frog Shooter y continúa avanzando"),
          v01Chapter03Ref(2176, 2226, "Segmento 2 · equipo deteriorado y descenso hasta el sexto piso"),
          v01Chapter03Ref(2230, 2264, "Segmento 2 · sala sin salida y nacimiento de un monstruo"),
          v01Chapter03Ref(2266, 2312, "Segmento 2 · primera y segunda War Shadow")
        ]
      },
      {
        id: "dmr-066-v01-ch03-s03",
        label: "Bell lucha contra las War Shadows y queda rodeado",
        lineStart: 2314,
        lineEnd: 2511,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "El texto explica que las War Shadows tienen tres dedos afilados y que son adversarios especialmente peligrosos para un Aventurero novato. Bell es herido por los ataques coordinados, pierde la daga y llega a pensar que debería haber muerto. El recuerdo de Aizu y, sobre todo, la sonrisa de Hestia lo impulsan a reaccionar: rompe el rostro espejado de una War Shadow con un golpe y derrota a la segunda con la daga, aunque rompe la Piedra Mágica. Exhausto, intenta escapar, pero cuatro War Shadows nacen de las paredes y otros monstruos del quinto piso se acercan a la habitación. Bell recoge un dedo de War Shadow como botín, sujeta la daga sin empuñadura y se prepara para continuar. No se cuenta el resultado de la batalla.",
        evidenceRefs: [
          v01Chapter03Ref(2318, 2342, "Segmento 3 · dedos afilados, velocidad y ataques de War Shadow"),
          v01Chapter03Ref(2350, 2392, "Segmento 3 · Bell es herido, pierde la daga y recupera la conciencia de peligro"),
          v01Chapter03Ref(2396, 2446, "Segmento 3 · recuerda a Hestia y derrota a dos War Shadows"),
          v01Chapter03Ref(2448, 2474, "Segmento 3 · agotamiento y explicación de la frecuencia de aparición"),
          v01Chapter03Ref(2476, 2511, "Segmento 3 · aparecen más monstruos, Bell recoge un dedo y se prepara")
        ]
      }
    ],
    entityCandidates: [
      { id: "v01-ch03-entity-eina", name: "Eina Tulle", category: "character-candidate", sourceRef: v01Chapter03Ref(2060, 2118, "Eina revisa el expediente de Bell") },
      { id: "v01-ch03-entity-misha", name: "Misha", category: "character-candidate", sourceRef: v01Chapter03Ref(2072, 2080, "Colega de Eina") },
      { id: "v01-ch03-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: v01Chapter03Ref(2092, 2098, "Ficha de Bell") },
      { id: "v01-ch03-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: v01Chapter03Ref(2066, 2074, "Oficina del Gremio") },
      { id: "v01-ch03-entity-festival", name: "Festival de Orario", category: "event-or-period-candidate", sourceRef: v01Chapter03Ref(2076, 2088, "Trabajo extraordinario durante la preparación del festival") },
      { id: "v01-ch03-entity-minotaur", name: "Minotauro", category: "monster-candidate", sourceRef: v01Chapter03Ref(2104, 2108, "Minotauro dejado escapar por la Familia Loki") },
      { id: "v01-ch03-entity-loki-familia", name: "Familia Loki", category: "organization-candidate", sourceRef: v01Chapter03Ref(2104, 2106, "Responsabilidad atribuida por Misha") },
      { id: "v01-ch03-entity-frog-shooter", name: "Frog Shooter", category: "monster-candidate", sourceRef: v01Chapter03Ref(2156, 2166, "Monstruo derrotado al comienzo del descenso") },
      { id: "v01-ch03-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: v01Chapter03Ref(2168, 2174, "Exploración de Bell") },
      { id: "v01-ch03-entity-war-shadow", name: "War Shadow", category: "monster-candidate", sourceRef: v01Chapter03Ref(2282, 2288, "Monstruo que aparece en el sexto piso") },
      { id: "v01-ch03-entity-hestia", name: "Hestia", category: "deity-character-candidate", sourceRef: v01Chapter03Ref(2410, 2416, "Recuerdo de Bell durante el combate") },
      { id: "v01-ch03-entity-ais", name: "Aizu Wallenstein", category: "character-candidate-source-variant", sourceRef: v01Chapter03Ref(2398, 2412, "Recuerdo de la persona que Bell anhela alcanzar") },
      { id: "v01-ch03-entity-magic-stone", name: "Piedra Mágica", category: "resource-candidate", sourceRef: v01Chapter03Ref(2438, 2444, "Piedra Mágica de War Shadow destruida") },
      { id: "v01-ch03-entity-war-shadow-finger", name: "Dedo de War Shadow", category: "loot-item-candidate", sourceRef: v01Chapter03Ref(2490, 2496, "Parte del cuerpo que queda como botín") },
      { id: "v01-ch03-entity-dagger", name: "Daga de Bell", category: "weapon-candidate-existing-record-check", sourceRef: v01Chapter03Ref(2304, 2308, "Daga usada durante el combate") }
    ],
    narrativeFindings: [
      {
        id: "v01-ch03-f01",
        category: "guild-record-and-adventurer-experience",
        statement: "Eina revisa una ficha del Gremio que identifica a Bell Cranel y que recoge información básica como raza, lugar de nacimiento, experiencia y Familia. Misha resume que Bell llegó al quinto piso en aproximadamente medio mes; Eina aclara que lo hizo de forma imprudente y casi murió.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2084, 2100, "Expediente de Bell y corrección de Eina")]
      },
      {
        id: "v01-ch03-f02",
        category: "minotaur-release-attribution",
        statement: "Misha atribuye el encuentro de Bell con el Minotauro al monstruo que la Familia Loki dejó escapar. Eina admite que el Minotauro fue anormalmente peligroso, pero mantiene que el quinto piso seguía siendo demasiado para Bell.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2102, 2108, "Conversación entre Eina y Misha sobre el Minotauro")]
      },
      {
        id: "v01-ch03-f03",
        category: "eina-risk-assessment",
        statement: "Eina considera que Bell no está preparado para explorar el quinto piso: tiene poco equipo, no cuenta con compañeros y solo lleva alrededor de medio mes como Aventurero. Afirma que, si intenta avanzar más, probablemente morirá.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2110, 2118, "Evaluación de Eina sobre la preparación de Bell")]
      },
      {
        id: "v01-ch03-f04",
        category: "eina-personal-reaction",
        statement: "Misha sugiere que Eina se preocupa por Bell y recuerda que él le dijo «te amo» dos días antes. Eina se sonroja, pero en su reflexión concluye que Bell es un chico lindo como un hermano; la escena no establece una relación romántica entre ambos.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2120, 2142, "Broma de Misha y reflexión de Eina")]
      },
      {
        id: "v01-ch03-f05",
        category: "frog-shooter-defeat",
        statement: "Bell derrota a un Frog Shooter, descrito como un monstruo parecido a una rana de un solo ojo que utiliza una lengua larga para atacar a los Aventureros.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2156, 2166, "Bell derrota a un Frog Shooter")]
      },
      {
        id: "v01-ch03-f06",
        category: "bell-descends-exhausted",
        statement: "Después de salir del bar y entrar al Calabozo, Bell sigue luchando sin armadura personal, con la ropa destrozada y su daga. Continúa descendiendo impulsado por la humillación del episodio anterior y pierde la noción del tiempo y de la distancia recorrida.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2176, 2226, "Descenso agotado y equipo deteriorado")]
      },
      {
        id: "v01-ch03-f07",
        category: "floor-six-arrival",
        statement: "Bell calcula que ha llegado al sexto piso, un nivel que todavía no había alcanzado antes. Reconoce que su conciencia estaba embotada y que no contempló regresar.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2214, 2226, "Bell identifica el sexto piso")]
      },
      {
        id: "v01-ch03-f08",
        category: "war-shadow-emergence",
        statement: "En una habitación sin salida Bell observa cómo una criatura nace de una pared del Calabozo. La identifica como una War Shadow, un monstruo humanoide negro de aproximadamente 160 centímetros, con una cara en forma de espejo; aparece una segunda criatura poco después.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2238, 2296, "Nacimiento de War Shadows desde las paredes")]
      },
      {
        id: "v01-ch03-f09",
        category: "war-shadow-combat-profile",
        statement: "El texto describe a las War Shadows con tres dedos largos y afilados, gran velocidad y capacidad de atacar con brazos extensibles. Se las presenta como un enemigo de gran dificultad para un Aventurero novato en los pisos superiores.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2318, 2324, "Descripción y peligrosidad de War Shadow")]
      },
      {
        id: "v01-ch03-f10",
        category: "bell-initially-overwhelmed",
        statement: "Bell es herido por los ataques combinados de las dos War Shadows, pierde su daga y considera que no debería poder sobrevivir en el sexto piso con su experiencia de medio mes. Recuerda la advertencia de Eina sobre el peligro de avanzar tan profundo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2326, 2392, "Bell resulta herido y pierde la daga")]
      },
      {
        id: "v01-ch03-f11",
        category: "bell-motivation-under-pressure",
        statement: "Cuando Bell está a punto de recibir otro ataque, recuerda a Aizu y la sonrisa de Hestia. El recuerdo de Hestia le impulsa a reaccionar y recuperar la iniciativa del combate.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2396, 2416, "Recuerdos de Bell antes de reaccionar")]
      },
      {
        id: "v01-ch03-f12",
        category: "war-shadow-defeat",
        statement: "Bell rompe con un golpe el rostro en forma de espejo de una War Shadow, la deja sin fuerzas y la derrota. Luego recupera la daga caída y ataca a la segunda, cuyo cuerpo se convierte en cenizas después de que Bell rompe su Piedra Mágica.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2418, 2446, "Bell derrota a dos War Shadows")]
      },
      {
        id: "v01-ch03-f13",
        category: "state-growth-and-combat-result",
        statement: "Después de derrotar a las dos War Shadows, Bell se pregunta si pudo vencer a monstruos de nivel superior porque su Estado aumentó de forma extraordinaria. La fuente presenta esa explicación como una pregunta de Bell, no como una causalidad demostrada por otra voz.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2448, 2456, "Bell reflexiona sobre el aumento de su Estado")]
      },
      {
        id: "v01-ch03-f14",
        category: "war-shadow-reinforcements",
        statement: "Cuando Bell intenta escapar, cuatro War Shadows adicionales nacen de las paredes y otros monstruos del quinto piso se acercan a la habitación, cerrando la única salida. Bell queda rodeado.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2468, 2488, "Aparición de más War Shadows y llegada de monstruos")]
      },
      {
        id: "v01-ch03-f15",
        category: "war-shadow-loot-and-last-stand",
        statement: "Bell recoge un Dedo de War Shadow como botín y lo añade a su equipo junto con la daga dañada, que ya no tiene empuñadura. Sus manos se cortan y sangran; decide continuar el combate en lugar de rendirse. El capítulo termina sin revelar el resultado de esa nueva lucha.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter03Ref(2490, 2511, "Dedo de War Shadow y preparación para seguir luchando")]
      }
    ],
    interpretationLimits: [
      "Eina distingue explícitamente que Bell alcanzó el quinto piso por imprudencia y no mediante una exploración segura; no se trata como un logro de avance limpio.",
      "La responsabilidad de la Familia Loki por dejar escapar el Minotauro se presenta en el diálogo de Misha y se acepta parcialmente por Eina; se conserva la atribución de escena.",
      "La reacción de Eina ante la broma de Misha no establece una relación romántica con Bell; Eina se dice a sí misma que es como un hermano.",
      "El descenso de Bell al sexto piso se produce en un estado de agotamiento y atención reducida; no se afirma que elija conscientemente ese destino al salir del bar.",
      "Las características y clasificación de War Shadow se limitan a lo que la narración describe en el capítulo.",
      "La derrota de dos War Shadows no equivale a una victoria completa del encuentro: aparecen cuatro más y otros monstruos cierran la salida.",
      "Bell se pregunta si su crecimiento de Estado explica la victoria; la relación causal no se convierte en hecho confirmado.",
      "El dedo de War Shadow es un botín y no una habilidad o parte permanente del cuerpo de Bell.",
      "El capítulo termina con Bell preparándose para luchar contra los monstruos que lo rodean; no se inventa el resultado de esa batalla."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  const V01_CHAPTER_04_TITLE = "Capitulo 04 - Asi que quería convertirme en su fuerza.";
  function v01Chapter04Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v01",
      path: SOURCES.v01.path,
      expectedBlobSha: SOURCES.v01.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: V01_CHAPTER_04_TITLE,
      sectionPath: [V01_CHAPTER_04_TITLE, section]
    };
  }

  const CHAPTER_04_V01 = Object.freeze({
    id: "dmr-066-v01-ch04",
    volumeId: "v01",
    chapterNumber: 4,
    unitType: "chapter",
    title: V01_CHAPTER_04_TITLE,
    lineStart: 2512,
    lineEnd: 3673,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: v01Chapter04Ref(2512, 3673, "Capítulo completo"),
    summary: "Hestia pasa la noche buscando a Bell, que no vuelve después de entrar al Calabozo para perseguir su objetivo. Cuando regresa herido y exhausto, Hestia deja de regañarlo, lo ayuda y le pide que prometa no volver a sobreexigirse ni dejarla sola. Bell admite que quiere ser más fuerte. Al actualizar el Estado, Hestia observa los grandes aumentos de atributos y vuelve a ver Deseo Inquebrantable; por celos y temor a que otros dioses intenten apropiarse de Bell, decide no revelarle esa habilidad. Hestia le comunica solo que su crecimiento es anormalmente rápido, confía en él y luego asiste al Banquete de Ganesha. Bell vuelve a La Señora de la Abundancia, se disculpa con Seal por haberse marchado sin pagar y acepta una canasta de comida para el Calabozo. Mia le aconseja priorizar sobrevivir y regresar antes que intentar parecer heroico. En el banquete, Hestia se reúne con Hefesto, Freya y Loki, pregunta si Aizu tiene pareja y recibe de Loki una respuesta posesiva; tras una disputa cómica con Loki, Hestia pide a Hefesto que fabrique un arma para Bell.",
    segments: [
      {
        id: "dmr-066-v01-ch04-s01",
        label: "Hestia busca a Bell y él regresa herido",
        lineStart: 2512,
        lineEnd: 2695,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Hestia no encuentra a Bell al regresar a la sede, lo espera durante la noche y recorre las calles para buscarlo. Al volver a casa se encuentra con Bell cubierto de barro, sangre y heridas en la rodilla; él admite que estuvo toda la noche en el Calabozo. Hestia deja de regañarlo, le pide que se bañe y lo ayuda a caminar. Le cede la cama, bromea con dormir junto a él y se sonroja cuando Bell acepta sin entender del todo la insinuación por su agotamiento. Al final, Bell le dice que quiere ser más fuerte.",
        evidenceRefs: [
          v01Chapter04Ref(2518, 2550, "Segmento 1 · Hestia espera y busca a Bell durante la noche"),
          v01Chapter04Ref(2552, 2612, "Segmento 1 · Bell regresa herido y admite que entró al Calabozo"),
          v01Chapter04Ref(2614, 2668, "Segmento 1 · Hestia cuida a Bell y le cede la cama"),
          v01Chapter04Ref(2678, 2695, "Segmento 1 · Bell expresa que quiere ser más fuerte")
        ]
      },
      {
        id: "dmr-066-v01-ch04-s02",
        label: "La actualización de Estado y la decisión de Hestia",
        lineStart: 2696,
        lineEnd: 2957,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "A la mañana siguiente Hestia actualiza el Estado de Bell: Fuerza H123→G221, Resistencia I42→H101, Destreza H139→G232, Agilidad G225→F313 y Magia I0. También observa la habilidad Deseo Inquebrantable y sus tres efectos. Hestia siente celos de Aizu y teme que otros dioses descubran una habilidad rara y busquen reclutar a Bell; por ello decide no revelarle ese detalle. En cambio, le comunica que su crecimiento es anormalmente rápido y reconoce el talento y las decisiones de combate que Bell ha demostrado por sí mismo. Le pide prometer que no volverá a sobreesforzarse y que no la dejará sola; Bell acepta. Hestia se prepara para asistir al Banquete de Ganesha y le permite a Bell volver al Calabozo con la condición de que considere regresar.",
        evidenceRefs: [
          v01Chapter04Ref(2698, 2732, "Segmento 2 · actualización de atributos y habilidad visible a Hestia"),
          v01Chapter04Ref(2734, 2818, "Segmento 2 · valoración de Hestia sobre el crecimiento y decisión de ocultar la habilidad"),
          v01Chapter04Ref(2820, 2860, "Segmento 2 · Hestia sopesa confianza y protección"),
          v01Chapter04Ref(2862, 2908, "Segmento 2 · promesa de Bell y respuesta de Hestia"),
          v01Chapter04Ref(2910, 2956, "Segmento 2 · invitación al Banquete y salida de Hestia")
        ]
      },
      {
        id: "dmr-066-v01-ch04-s03",
        label: "Bell se disculpa con Seal y recibe el consejo de Mia",
        lineStart: 2958,
        lineEnd: 3149,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell sale hacia el Calabozo, pero antes visita La Señora de la Abundancia para disculparse con Seal por haberse marchado sin pagar. Le devuelve el dinero y Seal le dice que solo con verlo volver ya está feliz. Le entrega una canasta con comida preparada para que la lleve al Calabozo. Mia explica que Seal intentó buscarlo y que Ryu estuvo a punto de tomar medidas. Mia le aconseja que no intente hacerse el héroe: luchar desesperadamente por su propia vida y regresar es lo importante. Bell acepta la comida y decide fortalecerse sin forzarse, priorizando sobrevivir.",
        evidenceRefs: [
          v01Chapter04Ref(2962, 2998, "Segmento 3 · Bell visita el local antes de entrar al Calabozo"),
          v01Chapter04Ref(3000, 3040, "Segmento 3 · disculpa, devolución del dinero y respuesta de Seal"),
          v01Chapter04Ref(3042, 3072, "Segmento 3 · Seal entrega comida para la expedición"),
          v01Chapter04Ref(3074, 3112, "Segmento 3 · Mia explica la preocupación de Seal y la reacción de Ryu"),
          v01Chapter04Ref(3114, 3148, "Segmento 3 · consejo de Mia y nueva determinación de Bell")
        ]
      },
      {
        id: "dmr-066-v01-ch04-s04",
        label: "El Banquete de Ganesha y la petición a Hefesto",
        lineStart: 3150,
        lineEnd: 3673,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La narración describe Orario, Babel y el Banquete de Ganesha, una reunión de dioses a la que se invita según la capacidad de la Familia organizadora; Ganesha anuncia que Philia se celebrará en tres días. Hestia asiste, come para ahorrar dinero y se reúne con Hefesto, quien la había cuidado antes de que conociera a Bell y le proporcionó la iglesia y el trabajo que tiene. Más tarde llegan Freya y Loki. Hestia pregunta a Loki por la relación de Aizu; Loki responde que Aizu es su favorita y que ha rechazado a quienes intentaron acercarse. Hestia se pone celosa y discute con Loki, y los dioses alrededor convierten la disputa en entretenimiento. Freya escucha parte de la conversación y se retira tras decir que ya confirmó lo que quería saber. Hestia finalmente pide a Hefesto que fabrique un arma para Bell; el capítulo termina con la petición, no con la entrega del arma.",
        evidenceRefs: [
          v01Chapter04Ref(3152, 3190, "Segmento 4 · Orario, Babel y contexto de la ciudad"),
          v01Chapter04Ref(3192, 3256, "Segmento 4 · Banquete de Ganesha y anuncio de Philia"),
          v01Chapter04Ref(3258, 3288, "Segmento 4 · Hestia en el banquete y comentarios de otros dioses"),
          v01Chapter04Ref(3290, 3344, "Segmento 4 · reencuentro de Hestia y Hefesto y antecedentes"),
          v01Chapter04Ref(3346, 3388, "Segmento 4 · llegada de Freya y reacción de Hestia"),
          v01Chapter04Ref(3390, 3458, "Segmento 4 · llegada de Loki y pregunta de Hestia por Aizu"),
          v01Chapter04Ref(3460, 3554, "Segmento 4 · disputa entre Hestia y Loki"),
          v01Chapter04Ref(3556, 3612, "Segmento 4 · reacción de Freya y conversación sobre Bell"),
          v01Chapter04Ref(3616, 3670, "Segmento 4 · Hestia pide un arma para Bell")
        ]
      }
    ],
    entityCandidates: [
      { id: "v01-ch04-entity-hestia", name: "Hestia", category: "deity-character-candidate", sourceRef: v01Chapter04Ref(2518, 2550, "Hestia busca a Bell") },
      { id: "v01-ch04-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: v01Chapter04Ref(2552, 2612, "Bell regresa de la expedición") },
      { id: "v01-ch04-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: v01Chapter04Ref(2592, 2594, "Bell relata su entrada al Calabozo") },
      { id: "v01-ch04-entity-status", name: "Estado", category: "progression-system-candidate", sourceRef: v01Chapter04Ref(2698, 2732, "Actualización del Estado") },
      { id: "v01-ch04-entity-unbreakable-desire", name: "Deseo Inquebrantable", category: "skill-candidate", sourceRef: v01Chapter04Ref(2706, 2722, "Hestia observa la habilidad") },
      { id: "v01-ch04-entity-aizu", name: "Aizu Wallenstein", category: "character-candidate-source-variant", sourceRef: v01Chapter04Ref(2816, 2818, "Celos de Hestia por Aizu") },
      { id: "v01-ch04-entity-gods", name: "Dioses", category: "group-candidate", sourceRef: v01Chapter04Ref(2818, 2828, "Posible interés de otros Dioses en la habilidad") },
      { id: "v01-ch04-entity-ganesha-banquet", name: "Banquete de Ganesha", category: "event-candidate", sourceRef: v01Chapter04Ref(2914, 2918, "Invitación al Banquete") },
      { id: "v01-ch04-entity-seal", name: "Seal Flover", category: "character-candidate", sourceRef: v01Chapter04Ref(3000, 3040, "Disculpa a Seal") },
      { id: "v01-ch04-entity-mia", name: "Mia", category: "character-candidate", sourceRef: v01Chapter04Ref(3074, 3112, "Mia aconseja a Bell") },
      { id: "v01-ch04-entity-ryu", name: "Ryu", category: "character-candidate-source-variant", sourceRef: v01Chapter04Ref(3098, 3108, "Mia menciona a Ryu") },
      { id: "v01-ch04-entity-hostess", name: "La Señora de la Abundancia", category: "location-and-organization-candidate", sourceRef: v01Chapter04Ref(2968, 2982, "Bell vuelve al establecimiento") },
      { id: "v01-ch04-entity-orario", name: "Orario", category: "location-candidate", sourceRef: v01Chapter04Ref(3160, 3184, "Descripción de la ciudad") },
      { id: "v01-ch04-entity-babel", name: "Babel", category: "landmark-candidate", sourceRef: v01Chapter04Ref(3178, 3184, "Torre central de Orario") },
      { id: "v01-ch04-entity-ganesha", name: "Ganesha", category: "deity-character-candidate", sourceRef: v01Chapter04Ref(3224, 3248, "Organizador del Banquete") },
      { id: "v01-ch04-entity-ganesha-familia", name: "Familia Ganesha", category: "organization-candidate", sourceRef: v01Chapter04Ref(3226, 3254, "Familia organizadora del Banquete") },
      { id: "v01-ch04-entity-hephaestus", name: "Hefesto", category: "deity-character-candidate", sourceRef: v01Chapter04Ref(3290, 3326, "Reencuentro y antecedentes de Hefesto") },
      { id: "v01-ch04-entity-hephaestus-familia", name: "Familia Hefesto", category: "organization-candidate", sourceRef: v01Chapter04Ref(3318, 3326, "Familia de Hefesto") },
      { id: "v01-ch04-entity-freya", name: "Freya", category: "deity-character-candidate", sourceRef: v01Chapter04Ref(3344, 3388, "Freya llega al Banquete") },
      { id: "v01-ch04-entity-loki", name: "Loki", category: "deity-character-candidate", sourceRef: v01Chapter04Ref(3390, 3418, "Loki llega al Banquete") },
      { id: "v01-ch04-entity-loki-familia", name: "Familia Loki", category: "organization-candidate", sourceRef: v01Chapter04Ref(3430, 3458, "Familia y protección de Aizu") },
      { id: "v01-ch04-entity-philia", name: "Philia", category: "festival-event-candidate", sourceRef: v01Chapter04Ref(3242, 3246, "Festival anunciado para dentro de tres días") },
      { id: "v01-ch04-entity-hephaestus-weapon-request", name: "Arma solicitada para Bell", category: "weapon-request-candidate", sourceRef: v01Chapter04Ref(3666, 3670, "Petición de Hestia a Hefesto") }
    ],
    narrativeFindings: [
      {
        id: "v01-ch04-f01",
        category: "hestia-searches-for-bell",
        statement: "Después de regresar a la sede y no encontrar a Bell, Hestia espera hasta la medianoche y recorre las calles de Orario durante la noche para buscarlo. Se siente culpable por haberle dicho que comiera solo y teme que haya sufrido un incidente.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2518, 2552, "Hestia espera y busca a Bell")]
      },
      {
        id: "v01-ch04-f02",
        category: "bell-returns-injured",
        statement: "Bell regresa por la mañana con ropa y cuerpo cubiertos de barro y sangre, cicatrices de garras y una lesión importante en la rodilla derecha. Admite a Hestia que pasó la noche en el Calabozo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2554, 2612, "Bell vuelve herido y admite su expedición")]
      },
      {
        id: "v01-ch04-f03",
        category: "hestia-cares-for-bell",
        statement: "Hestia deja de regañar a Bell, le pide que se bañe para limpiar la sangre y le dice que luego curarán las heridas. Lo ayuda a caminar y le cede su cama para que descanse.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2614, 2668, "Hestia atiende a Bell y le cede la cama")]
      },
      {
        id: "v01-ch04-f04",
        category: "bell-wants-to-be-stronger",
        statement: "Cuando Bell expresa que quiere ser más fuerte, Hestia comprende que su objetivo nace de lo sucedido con Aizu y de su deseo de alcanzar a alguien que está muy lejos de su nivel.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2678, 2695, "Bell expresa su deseo de ser más fuerte")]
      },
      {
        id: "v01-ch04-f05",
        category: "status-update",
        statement: "Hestia actualiza el Estado de Bell: Fuerza H123→G221, Resistencia I42→H101, Destreza H139→G232, Agilidad G225→F313 y Magia I0. Los valores corresponden a este momento y no reemplazan otros snapshots.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2698, 2722, "Estado actualizado de Bell")]
      },
      {
        id: "v01-ch04-f06",
        category: "rare-skill-observed-by-hestia",
        statement: "Hestia vuelve a ver la habilidad Deseo Inquebrantable en el Estado de Bell y reconoce que acelera el crecimiento, que sus efectos duran mientras los sentimientos de Bell no cambien y que su intensidad depende de la fuerza de esos sentimientos.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2706, 2722, "Efectos de Deseo Inquebrantable")]
      },
      {
        id: "v01-ch04-f07",
        category: "hestia-keeps-skill-secret",
        statement: "Hestia decide no revelar a Bell la existencia de Deseo Inquebrantable. Reconoce que sus celos por Aizu influyen en su decisión, pero también teme que otros dioses se interesen por la habilidad y traten de atraer a Bell a otras Familias.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2800, 2828, "Hestia decide ocultar la habilidad")]
      },
      {
        id: "v01-ch04-f08",
        category: "hestia-explains-growth-period",
        statement: "Hestia comunica a Bell que su tasa de crecimiento es anormalmente rápida y la denomina un período de crecimiento. No le revela la habilidad oculta ni la causa específica que ella sospecha.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2828, 2858, "Hestia comunica el crecimiento sin revelar la habilidad")]
      },
      {
        id: "v01-ch04-f09",
        category: "hestia-acknowledges-bell-skill",
        statement: "Hestia reconoce que la habilidad no explica por sí sola el rendimiento de Bell: sus decisiones al atacar, defenderse y esquivar, además de su experiencia y condición física, también son parte de su propia fuerza.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2846, 2862, "Hestia reconoce la habilidad propia de Bell")]
      },
      {
        id: "v01-ch04-f10",
        category: "promise-not-to-overexert",
        statement: "Hestia pide a Bell que prometa no volver a sobreesforzarse de la manera en que lo hizo y que no la deje sola. Bell responde que se esforzará por ser fuerte, pero que no permitirá que Hestia quede sola ni tenga que preocuparse por él.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2868, 2908, "Hestia pide una promesa y Bell responde")]
      },
      {
        id: "v01-ch04-f11",
        category: "hestia-attends-ganesha-banquet",
        statement: "Hestia encuentra una invitación para el Banquete de Ganesha y decide asistir para reunirse con sus amigos, entre ellos Hefesto. Le informa a Bell que podría ausentarse una o dos noches y acepta que vaya al Calabozo, siempre que considere regresar y recuerde que todavía está herido.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2910, 2956, "Invitación, salida de Hestia y permiso condicionado")]
      },
      {
        id: "v01-ch04-f12",
        category: "bell-apologizes-to-seal",
        statement: "Antes de volver al Calabozo, Bell visita La Señora de la Abundancia y se disculpa con Seal por haberse marchado la noche anterior sin pagar. Le devuelve el dinero y Seal responde que ya está feliz con que haya regresado.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(2962, 3040, "Bell se disculpa con Seal y devuelve el dinero")]
      },
      {
        id: "v01-ch04-f13",
        category: "seal-gives-food",
        statement: "Seal prepara una canasta con comida para Bell y le pide que la lleve al Calabozo. Explica que quiere animarlo y compartir los platos que ella ayudó a preparar.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3042, 3072, "Seal entrega una canasta de comida")]
      },
      {
        id: "v01-ch04-f14",
        category: "mia-and-ryu-reaction",
        statement: "Mia explica a Bell que Seal intentó buscarlo después de que se marchó sin pagar y que una elfa llamada Ryu estuvo a punto de tomar medidas. Mia dice que tuvo que intervenir para evitarlo; el texto conserva la grafía «Ryu» como aparece en esta traducción.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3074, 3112, "Mia habla sobre Seal y Ryu")]
      },
      {
        id: "v01-ch04-f15",
        category: "mia-advice-survive",
        statement: "Mia aconseja a Bell que no intente hacerse el héroe: lo importante es luchar por su propia vida y regresar, porque la persona que sigue en pie es la que gana. Bell toma el consejo como una motivación para volverse más fuerte sin forzarse y sobrevivir.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3114, 3148, "Consejo de Mia y reacción de Bell")]
      },
      {
        id: "v01-ch04-f16",
        category: "orario-and-babel-setting",
        statement: "La narración describe Orario como una ciudad circular amurallada, con Lámparas de Piedra Mágica y Babel en el centro cubriendo el Calabozo. Presenta la existencia del Calabozo como razón central de la fama, los aventureros y la riqueza de la ciudad.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3152, 3190, "Descripción de Orario y Babel")]
      },
      {
        id: "v01-ch04-f17",
        category: "ganesha-banquet-and-philia",
        statement: "Ganesha organiza un Banquete de Dioses, una reunión a la que pueden asistir los dioses invitados; la cantidad de invitaciones depende de la capacidad de la Familia organizadora. Durante el discurso, Ganesha anuncia que Philia se celebrará dentro de tres días.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3224, 3256, "Banquete de Ganesha y anuncio de Philia")]
      },
      {
        id: "v01-ch04-f18",
        category: "hestia-and-hephaestus-history",
        statement: "Hestia se reúne con Hefesto, quien la cuidó antes de que conociera a Bell. La narración explica que Hefesto le proporcionó una casa oculta dentro de una iglesia y organizó su trabajo después de que Hestia fue expulsada del hogar de la Familia por no formar una Familia propia ni trabajar.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3290, 3344, "Hestia y Hefesto: antecedentes y ayuda recibida")]
      },
      {
        id: "v01-ch04-f19",
        category: "freya-and-loki-arrive",
        statement: "Freya y Loki llegan al Banquete. Hestia expresa incomodidad con Freya y hostilidad hacia Loki, mientras ambas diosas conversan con Hefesto. La narración presenta sus tensiones previas desde la perspectiva de Hestia y de los comentarios de las diosas.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3346, 3418, "Llegada de Freya y Loki al Banquete")]
      },
      {
        id: "v01-ch04-f20",
        category: "loki-answers-about-aizu",
        statement: "Hestia pregunta a Loki si Aizu Wallenstein tiene pareja. Loki responde que Aizu es su favorita, que no permitirá que se case y que las personas que han intentado acercarse a ella han sido rechazadas. Hestia reacciona con celos; la respuesta se conserva como declaración posesiva de Loki, no como un dato independiente sobre la voluntad de Aizu.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3436, 3458, "Hestia pregunta a Loki sobre Aizu")]
      },
      {
        id: "v01-ch04-f21",
        category: "hestia-and-loki-dispute",
        statement: "Hestia y Loki se provocan con bromas sobre su apariencia física y terminan forcejeando; los dioses que las rodean observan y hacen apuestas. La escena se presenta como una disputa cómica, no como una pelea formal ni como un cambio confirmado de relación entre ambas Familias.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3460, 3554, "Disputa entre Hestia y Loki")]
      },
      {
        id: "v01-ch04-f22",
        category: "freya-leaves-after-listening",
        statement: "Freya escucha parte de la conversación sobre Bell y se retira diciendo que ya confirmó lo que quería saber. Hefesto sospecha que pudo haber estado escuchando conversaciones ajenas; el texto no revela por completo qué información buscaba Freya.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3556, 3612, "Freya escucha y se retira")]
      },
      {
        id: "v01-ch04-f23",
        category: "hestia-requests-weapon",
        statement: "Hestia le pide a Hefesto que fabrique un arma para Bell. El capítulo registra la solicitud, pero no describe la aceptación final, la fabricación ni la entrega de esa arma.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter04Ref(3616, 3670, "Petición de Hestia a Hefesto")]
      }
    ],
    interpretationLimits: [
      "Los valores de Estado se transcriben como aparecen en el bloque del Volumen 01; el valor de Fuerza se muestra con la notación «H123 → 221 G» en esta traducción y se conserva como G221 solo como lectura de esa notación.",
      "Deseo Inquebrantable permanece oculta para Bell en esta escena; Hestia decide no revelar su existencia ni sus efectos.",
      "Hestia atribuye parte del crecimiento a la habilidad y a sus sentimientos por Aizu, pero también reconoce el talento, las decisiones y la experiencia de Bell. No se afirma que la habilidad sea la única causa.",
      "Hestia pide a Bell una promesa, y Bell promete no dejarla sola; no se convierte en un evento de abandono o separación.",
      "La salida de Hestia al Banquete puede durar una o dos noches, según lo que ella comunica; no se fija un intervalo exacto de regreso.",
      "La identidad de «Ryu» se conserva tal como se escribe en la traducción de este pasaje. No se crea una entidad separada de Ryuu Lion sin reconciliación de identidad.",
      "El Banquete de Ganesha es una reunión social de dioses; el texto anuncia Philia para tres días después, no afirma que el festival ya haya comenzado.",
      "Los comentarios de otros dioses sobre Hestia son burlas reportadas dentro del Banquete; no se convierten en hechos neutrales sobre su carácter o situación.",
      "La explicación sobre la expulsión de Hestia del hogar de Hefesto y la ayuda posterior se toma del relato narrativo de esta unidad; no se añade una razón no mencionada.",
      "La declaración de Loki sobre Aizu es posesiva y atribuida a Loki. No demuestra el consentimiento, preferencia o estado sentimental de Aizu.",
      "La disputa física entre Hestia y Loki se describe en el tono cómico del pasaje; no se convierte en conflicto bélico ni en cambio de relación entre las Familias.",
      "Freya abandona el Banquete tras decir que escuchó lo que quería. El motivo concreto no queda resuelto.",
      "La petición de fabricar un arma no significa que el arma ya exista ni que se haya entregado a Bell."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  const V01_CHAPTER_05_TITLE = "Capítulo 05 · La Broma de la Diosa";
  function v01Chapter05Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v01",
      path: SOURCES.v01.path,
      expectedBlobSha: SOURCES.v01.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: V01_CHAPTER_05_TITLE,
      sectionPath: [V01_CHAPTER_05_TITLE, section]
    };
  }

  const CHAPTER_05_V01 = Object.freeze({
    id: "dmr-066-v01-ch05",
    volumeId: "v01",
    chapterNumber: 5,
    unitType: "chapter",
    title: V01_CHAPTER_05_TITLE,
    lineStart: 3674,
    lineEnd: 5577,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: v01Chapter05Ref(3674, 5577, "Capítulo completo"),
    summary: "Bell continúa explorando el Calabozo y derrota Goblins y un Dungeon Lizard con la fuerza ganada, mientras Eina organiza el Festival de Monstruos en la superficie. Hestia pasa dos días insistiendo ante Hefesto para que fabrique un arma para Bell; le explica que quiere ser su fuerza y Hefesto acepta crear personalmente una daga de Mithril, con la condición de que Hestia pague la deuda. Bell sale a explorar y, tras devolver el monedero olvidado de Seal con la ayuda de Anya y Ryuu, conoce detalles del Festival de Monstruos. Freya y Loki se reúnen con Aizu y hablan sobre la persona en la que Freya se ha fijado; Freya reconoce que Bell es débil pero puro y atractivo, y lo ve dirigirse al coliseo. Hefesto entrega a Hestia una daga negra terminada, llamada Daga de Hestia, que ella desea mostrarle a Bell. Durante el Festival, Hestia y Bell se encuentran y pasan un rato juntos como una cita mientras buscan a Seal. En paralelo, Freya utiliza su Encanto para neutralizar a trabajadores y guardias, toma las llaves de los establos y libera un Silverback, al que envía tras una pequeña diosa. El capítulo termina cuando Bell y Hestia ven al Silverback correr hacia ellos; Bell reconoce la amenaza y retrocede para protegerla, sin que se narre el resultado del encuentro.",
    segments: [
      {
        id: "dmr-066-v01-ch05-s01",
        label: "Bell avanza por el Calabozo y derrota nuevos monstruos",
        lineStart: 3674,
        lineEnd: 3915,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell sigue avanzando por el Calabozo después del encuentro con Bete y vence monstruos usando el aumento de fuerza de su Estado. Derrota Goblins y un Dungeon Lizard, y aprovecha su mochila y el entorno para superar una situación difícil. El texto muestra que aún está aprendiendo a manejar el nuevo poder y que sigue explorando sin contar con armadura completa ni un Ayudante.",
        evidenceRefs: [
          v01Chapter05Ref(3676, 3758, "Segmento 1 · Bell continúa la exploración y combate"),
          v01Chapter05Ref(3760, 3844, "Segmento 1 · uso de fuerza y equipo contra monstruos"),
          v01Chapter05Ref(3846, 3913, "Segmento 1 · avance, botín y regreso a la superficie")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s02",
        label: "Hestia insiste ante Hefesto para conseguir un arma",
        lineStart: 3916,
        lineEnd: 4073,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Hestia permanece dos días en dogeza ante Hefesto después de que esta rechaza fabricar un arma sin pago apropiado. Hestia explica que quiere convertirse en la fuerza de Bell y darle un arma que le abra camino, porque él la ha sostenido y ella odia no poder hacer nada por él. Hefesto acepta hacerla personalmente, pero deja claro que será una deuda que Hestia deberá pagar. Elige Mithril y prepara su martillo, aunque considera el dilema de fabricar un arma poderosa para un Aventurero de 14 años que acaba de recibir la Gracia.",
        evidenceRefs: [
          v01Chapter05Ref(3924, 3974, "Segmento 2 · negativa inicial y petición persistente de Hestia"),
          v01Chapter05Ref(3976, 4016, "Segmento 2 · dogeza y explicación de la voluntad de Hestia"),
          v01Chapter05Ref(4018, 4054, "Segmento 2 · Hefesto acepta y fija la deuda"),
          v01Chapter05Ref(4056, 4073, "Segmento 2 · Hefesto selecciona Mithril y evalúa el arma")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s03",
        label: "Bell devuelve el monedero de Seal y conoce el Festival de Monstruos",
        lineStart: 4074,
        lineEnd: 4287,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell sale hacia el Calabozo el tercer día, pero Anya lo llama desde La Señora de la Abundancia y le pide que lleve a Seal su monedero olvidado. Ryuu aclara que Seal usó un día libre para visitar el Festival de Monstruos. Anya explica que el festival se celebra una vez al año, lo organiza la Familia Ganesha y consiste en domar monstruos capturados del Calabozo en el coliseo. Bell queda sorprendido por la idea de domar monstruos y decide entregar el monedero y conocer el evento.",
        evidenceRefs: [
          v01Chapter05Ref(4080, 4154, "Segmento 3 · Anya entrega el monedero para Seal"),
          v01Chapter05Ref(4156, 4218, "Segmento 3 · Ryuu explica la ausencia de Seal"),
          v01Chapter05Ref(4220, 4285, "Segmento 3 · Anya explica el Festival de Monstruos")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s04",
        label: "Freya y Loki conversan antes del Festival",
        lineStart: 4288,
        lineEnd: 4433,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "La Calle Principal del Este se llena de puestos y banderas por el Festival de Monstruos. Freya observa la multitud desde una cafetería y se reúne con Loki, quien llega acompañada por Aizu. Loki bromea con que quiere una cita con Aizu durante el festival y señala que esta debería descansar después de la expedición. Freya reconoce que la Princesa Espada es una integrante destacada de Loki Familia.",
        evidenceRefs: [
          v01Chapter05Ref(4292, 4342, "Segmento 4 · ambiente festivo de la Calle Principal del Este"),
          v01Chapter05Ref(4344, 4386, "Segmento 4 · Freya observa a la multitud y recibe a Loki"),
          v01Chapter05Ref(4388, 4431, "Segmento 4 · Aizu acompaña a Loki y conversación sobre el descanso")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s05",
        label: "Freya revela su interés por un joven aventurero",
        lineStart: 4434,
        lineEnd: 4697,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Freya y Loki hablan en privado sobre la actividad reciente de Freya y la razón por la que asistió al Banquete. Loki sospecha que Freya está interesada en un miembro de alguna Familia. Freya describe al joven como poco fuerte y poco fiable comparado con las Familias de ambas, pero también como encantador y puro, y dice que vio en él un brillo que nunca había visto. Al mirar hacia la calle reconoce a Bell, que se dirige al coliseo, y se marcha para seguirlo. Aizu también mira hacia la calle después de que Freya se retira.",
        evidenceRefs: [
          v01Chapter05Ref(4440, 4498, "Segmento 5 · Loki pregunta a Freya por su actividad"),
          v01Chapter05Ref(4500, 4582, "Segmento 5 · Freya habla del joven que le interesa"),
          v01Chapter05Ref(4584, 4658, "Segmento 5 · Freya recuerda su encuentro con el chico"),
          v01Chapter05Ref(4660, 4695, "Segmento 5 · Freya ve a Bell y se retira")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s06",
        label: "Hefesto entrega la Daga de Hestia",
        lineStart: 4698,
        lineEnd: 4869,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Hefesto entrega a Hestia una caja con una daga negra, incluida su vaina y empuñadura. Hestia propone llamarla Daga del Amor, pero Hefesto sugiere el nombre Daga de Hestia. La fabricación se presenta como una obra personal de Hefesto destinada a Bell. Hestia mantiene la deuda y sale emocionada para mostrársela. En el camino ve un folleto del Festival de Monstruos y decide ir al coliseo para encontrar a Bell.",
        evidenceRefs: [
          v01Chapter05Ref(4704, 4760, "Segmento 6 · entrega de la daga y propuesta de nombre"),
          v01Chapter05Ref(4762, 4814, "Segmento 6 · deuda y reacción de Hestia"),
          v01Chapter05Ref(4816, 4867, "Segmento 6 · Hestia sale y decide ir al Festival")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s07",
        label: "Hestia encuentra a Bell y lo invita a una cita",
        lineStart: 4870,
        lineEnd: 5077,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Hestia alcanza a Bell en la multitud y le propone una cita. Bell se sorprende, pues había ido al Festival para buscar a Seal y devolver su monedero, pero Hestia convierte ambas actividades en una salida conjunta. Caminan tomados de la mano, comparten crepes y se alimentan mutuamente; Bell se siente avergonzado, pero reconoce que disfruta verla feliz y comprende que rara vez habían podido pasar tiempo juntos fuera del trabajo y el Calabozo.",
        evidenceRefs: [
          v01Chapter05Ref(4874, 4922, "Segmento 7 · Hestia aparece y propone una cita"),
          v01Chapter05Ref(4924, 4988, "Segmento 7 · Bell intenta explicar su tarea y Hestia propone hacer ambas cosas"),
          v01Chapter05Ref(4990, 5036, "Segmento 7 · crepes y alimentación mutua"),
          v01Chapter05Ref(5038, 5075, "Segmento 7 · Bell reflexiona sobre pasar tiempo juntos")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s08",
        label: "El Festival de Monstruos comienza y Eina teme un incidente",
        lineStart: 5078,
        lineEnd: 5233,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "En el coliseo comienza el evento principal del Festival de Monstruos con una Battle Jabalí y una domadora de la Familia Ganesha. Eina y el personal del Gremio trabajan en la orientación y seguridad del público. Eina cuestiona el riesgo de trasladar monstruos desde el Calabozo a la superficie para un espectáculo. Bell y Hestia llegan buscando a Seal; Eina los encuentra, se presenta ante Hestia y esta la advierte de forma celosa para que mantenga sus asuntos personales separados de su trabajo. El personal informa que varios vigilantes de la entrada oeste han colapsado tras aparentes efectos de embriaguez, lo que aumenta la inquietud de Eina.",
        evidenceRefs: [
          v01Chapter05Ref(5082, 5138, "Segmento 8 · inicio del espectáculo y domadora de Ganesha Familia"),
          v01Chapter05Ref(5140, 5188, "Segmento 8 · trabajo del Gremio y preocupación de Eina por el riesgo"),
          v01Chapter05Ref(5190, 5218, "Segmento 8 · Bell y Hestia se encuentran con Eina"),
          v01Chapter05Ref(5220, 5231, "Segmento 8 · personal de la entrada oeste colapsado")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s09",
        label: "Freya invade los establos y libera un Silverback",
        lineStart: 5234,
        lineEnd: 5431,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "En el área de establos bajo el coliseo, una trabajadora de la Familia Ganesha encuentra a los empleados y guardias incapacitados. Freya aparece detrás de ella, usa su Encanto para dominar su voluntad y obtener el llavero de los establos. Tras neutralizarla, entra en el lugar, selecciona un Silverback y lo libera. Freya sabe que Bell se encuentra en el festival y desea observar su reacción heroica; le ordena al monstruo que persiga a una pequeña diosa. En su pensamiento reconoce que el chico podría morir, pero no abandona su decisión.",
        evidenceRefs: [
          v01Chapter05Ref(5240, 5298, "Segmento 9 · establos y empleados incapacitados"),
          v01Chapter05Ref(5300, 5348, "Segmento 9 · Freya usa Encanto y obtiene las llaves"),
          v01Chapter05Ref(5350, 5388, "Segmento 9 · Freya selecciona y libera al Silverback"),
          v01Chapter05Ref(5390, 5429, "Segmento 9 · Freya envía al Silverback tras una pequeña diosa")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s10",
        label: "El Silverback irrumpe en la calle",
        lineStart: 5432,
        lineEnd: 5491,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell y Hestia recorren el exterior del coliseo buscando a Seal. Hestia se molesta porque Bell ha hablado con Eina y el intercambio parece una reprimenda celosa. Bell percibe un sonido urgente distinto del ruido del festival; inmediatamente se oye el rugido del monstruo y el Silverback irrumpe por el camino que conduce desde el coliseo.",
        evidenceRefs: [
          v01Chapter05Ref(5436, 5470, "Segmento 10 · Bell y Hestia buscan a Seal"),
          v01Chapter05Ref(5472, 5491, "Segmento 10 · Hestia se molesta y aparece el rugido del Silverback")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s11",
        label: "El Silverback busca a la pequeña diosa",
        lineStart: 5492,
        lineEnd: 5545,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "El Silverback avanza con excitación, siguiendo el impulso que Freya le ha dejado: perseguir a una pequeña diosa. Derriba un carruaje y altera a la multitud. Cuando localiza a Hestia entre las personas reunidas, la identifica como el objetivo y se acerca a ella.",
        evidenceRefs: [
          v01Chapter05Ref(5494, 5528, "Segmento 11 · Silverback recorre la calle y causa daños"),
          v01Chapter05Ref(5530, 5543, "Segmento 11 · el monstruo identifica a Hestia y se acerca")
        ]
      },
      {
        id: "dmr-066-v01-ch05-s12",
        label: "Bell reconoce el peligro y protege a Hestia",
        lineStart: 5546,
        lineEnd: 5577,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Al ver al Silverback frente a ellos, Bell toma las manos de Hestia y retrocede. Reconoce la sensación de impotencia que experimentó ante el Minotauro; el capítulo cierra con Bell y Hestia frente al monstruo, sin contar todavía el desenlace del encuentro.",
        evidenceRefs: [
          v01Chapter05Ref(5548, 5577, "Segmento 12 · Bell percibe el peligro y retrocede con Hestia")
        ]
      }
    ],
    entityCandidates: [
      { id: "v01-ch05-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: v01Chapter05Ref(3676, 3700, "Bell explora el Calabozo") },
      { id: "v01-ch05-entity-hestia", name: "Hestia", category: "deity-character-candidate", sourceRef: v01Chapter05Ref(3950, 4016, "Hestia suplica a Hefesto") },
      { id: "v01-ch05-entity-hephaestus", name: "Hefesto", category: "deity-character-candidate", sourceRef: v01Chapter05Ref(3928, 3948, "Hefesto rechaza fabricar el arma") },
      { id: "v01-ch05-entity-hephaestus-familia", name: "Familia Hefesto", category: "organization-candidate", sourceRef: v01Chapter05Ref(3940, 3960, "Política de fabricación y venta de armas") },
      { id: "v01-ch05-entity-mithril", name: "Mithril", category: "material-candidate", sourceRef: v01Chapter05Ref(4056, 4066, "Material elegido por Hefesto") },
      { id: "v01-ch05-entity-hephaestus-hammer", name: "Martillo de Hefesto", category: "tool-candidate", sourceRef: v01Chapter05Ref(4056, 4060, "Herramienta que Hefesto prepara") },
      { id: "v01-ch05-entity-hephaestus-dagger", name: "Daga de Hestia", category: "weapon-candidate-existing-record-check", sourceRef: v01Chapter05Ref(4704, 4736, "Entrega y propuesta de nombre") },
      { id: "v01-ch05-entity-seal", name: "Seal Flover", category: "character-candidate", sourceRef: v01Chapter05Ref(4084, 4154, "Monedero que Bell debe entregar a Seal") },
      { id: "v01-ch05-entity-anya", name: "Anya", category: "character-candidate", sourceRef: v01Chapter05Ref(4084, 4154, "Empleada que entrega el monedero") },
      { id: "v01-ch05-entity-ryuu", name: "Ryuu", category: "character-candidate-source-variant", sourceRef: v01Chapter05Ref(4156, 4184, "Empleada elfa que explica la ausencia de Seal") },
      { id: "v01-ch05-entity-monster-festival", name: "Festival de Monstruos", category: "festival-event-candidate", sourceRef: v01Chapter05Ref(4220, 4258, "Festival anual organizado por Ganesha Familia") },
      { id: "v01-ch05-entity-ganesha-family", name: "Familia Ganesha", category: "organization-candidate", sourceRef: v01Chapter05Ref(4232, 4258, "Familia que organiza el festival") },
      { id: "v01-ch05-entity-coliseum", name: "Coliseo", category: "location-candidate", sourceRef: v01Chapter05Ref(4244, 4254, "Lugar del Festival de Monstruos") },
      { id: "v01-ch05-entity-freya", name: "Freya", category: "deity-character-candidate", sourceRef: v01Chapter05Ref(4344, 4380, "Freya observa el Festival") },
      { id: "v01-ch05-entity-loki", name: "Loki", category: "deity-character-candidate", sourceRef: v01Chapter05Ref(4358, 4386, "Loki se reúne con Freya") },
      { id: "v01-ch05-entity-ais", name: "Aizu Wallenstein", category: "character-candidate-source-variant", sourceRef: v01Chapter05Ref(4388, 4428, "Aizu acompaña a Loki") },
      { id: "v01-ch05-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: v01Chapter05Ref(5144, 5188, "Personal del Gremio trabaja en el festival") },
      { id: "v01-ch05-entity-battle-jabali", name: "Battle Jabalí", category: "monster-candidate", sourceRef: v01Chapter05Ref(5084, 5114, "Monstruo del espectáculo inicial") },
      { id: "v01-ch05-entity-eina", name: "Eina Tulle", category: "character-candidate", sourceRef: v01Chapter05Ref(5148, 5218, "Eina en el coliseo") },
      { id: "v01-ch05-entity-orario", name: "Orario", category: "location-candidate", sourceRef: v01Chapter05Ref(4292, 4308, "Calle Principal del Este") },
      { id: "v01-ch05-entity-babel", name: "Babel", category: "landmark-candidate", sourceRef: v01Chapter05Ref(4310, 4320, "Torre de Orario visible desde la calle") },
      { id: "v01-ch05-entity-monster-stables", name: "Establos de Monstruos", category: "facility-candidate", sourceRef: v01Chapter05Ref(5242, 5264, "Área de custodia de monstruos") },
      { id: "v01-ch05-entity-silverback", name: "Silverback", category: "monster-candidate", sourceRef: v01Chapter05Ref(5350, 5388, "Freya elige el monstruo") },
      { id: "v01-ch05-entity-dungeon-lizard", name: "Dungeon Lizard", category: "monster-candidate", sourceRef: v01Chapter05Ref(3760, 3844, "Monstruo derrotado por Bell") },
      { id: "v01-ch05-entity-hostess", name: "La Señora de la Abundancia", category: "location-and-organization-candidate", sourceRef: v01Chapter05Ref(4082, 4090, "Anya y Ryuu trabajan en el establecimiento") },
      { id: "v01-ch05-entity-taxi", name: "Carruaje de transporte", category: "transport-candidate", sourceRef: v01Chapter05Ref(4828, 4848, "Hestia toma un carruaje hacia el Festival") },
      { id: "v01-ch05-entity-philia", name: "Philia", category: "festival-event-candidate", sourceRef: v01Chapter05Ref(4798, 4808, "Hestia identifica el Festival anual de Philia") },
      { id: "v01-ch05-entity-encanto", name: "Encanto", category: "power-concept-candidate", sourceRef: v01Chapter05Ref(5300, 5348, "Freya domina a los trabajadores con Encanto") }
    ],
    narrativeFindings: [
      {
        id: "v01-ch05-f01",
        category: "bell-continues-dungeon-exploration",
        statement: "Bell continúa explorando el Calabozo después del encuentro con Bete y utiliza el aumento de fuerza de su Estado para enfrentar monstruos en los pisos superiores. El texto muestra que sigue aprendiendo a manejar ese nuevo poder mientras lucha sin apoyo de un Ayudante.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(3676, 3758, "Bell continúa explorando y combatiendo")]
      },
      {
        id: "v01-ch05-f02",
        category: "monster-combat-and-equipment",
        statement: "Bell derrota Goblins y un Dungeon Lizard; en una de las situaciones aprovecha su mochila y el entorno como parte de su estrategia. No se presenta el resultado como prueba de que ya domina por completo su nueva fuerza.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(3760, 3844, "Combates y uso del equipo")]
      },
      {
        id: "v01-ch05-f03",
        category: "hephaestus-initial-refusal",
        statement: "Hefesto rechaza inicialmente fabricar un arma para Bell sin una compensación apropiada. Explica que los productos de su Familia requieren un precio justo y que no puede devaluar el trabajo de sus herreros principales solo por su amistad con Hestia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(3928, 3974, "Hefesto explica su negativa")]
      },
      {
        id: "v01-ch05-f04",
        category: "hestia-asks-to-be-bells-strength",
        statement: "Hestia insiste ante Hefesto durante dos días y explica que quiere ser la fuerza de Bell: desea darle un arma que le abra camino porque él la ha ayudado y ella odia no poder hacer nada por él.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(3976, 4016, "Dogeza y confesión de Hestia")]
      },
      {
        id: "v01-ch05-f05",
        category: "hephaestus-accepts-with-debt",
        statement: "Hefesto acepta fabricar personalmente el arma para Bell, pero aclara que el costo seguirá siendo una deuda que Hestia deberá pagar, incluso si le toma décadas o cientos de años.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4018, 4054, "Hefesto acepta y fija la deuda")]
      },
      {
        id: "v01-ch05-f06",
        category: "mithril-weapon-design",
        statement: "Hefesto selecciona Mithril como material y prepara su martillo de herrería para fabricar el arma. La escena presenta una elección de material y preparación del trabajo, no una ficha técnica completa del arma.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4056, 4073, "Mithril y preparación de la forja")]
      },
      {
        id: "v01-ch05-f07",
        category: "seal-wallet-delivery",
        statement: "Anya llama a Bell y le entrega un monedero que Seal olvidó en La Señora de la Abundancia, pidiéndole que se lo devuelva porque Bell es amigo de Seal.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4084, 4154, "Anya pide a Bell llevar el monedero")]
      },
      {
        id: "v01-ch05-f08",
        category: "seal-attends-festival",
        statement: "Ryuu explica que Seal utilizó un día libre para visitar el Festival de Monstruos. La ausencia no se presenta como abandono del trabajo ni como un conflicto con Mia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4156, 4218, "Ryuu explica el día libre de Seal")]
      },
      {
        id: "v01-ch05-f09",
        category: "monster-festival-description",
        statement: "Anya describe el Festival de Monstruos como un evento anual organizado por la Familia Ganesha en el coliseo, donde domadores exhiben monstruos capturados del Calabozo y buscan volverlos dóciles ante el público.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4220, 4285, "Anya explica el Festival de Monstruos")]
      },
      {
        id: "v01-ch05-f10",
        category: "festival-crowd-and-freya",
        statement: "La Calle Principal del Este se llena de puestos, banderas y visitantes por el Festival. Freya observa la multitud desde una cafetería y se reúne allí con Loki.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4292, 4386, "Ambiente festivo y reunión de Freya con Loki")]
      },
      {
        id: "v01-ch05-f11",
        category: "loki-and-ais-at-festival",
        statement: "Loki llega acompañada de Aizu Wallenstein y comenta que quiere pasar una cita con ella durante el Festival, mientras considera que Aizu debería descansar después de una expedición. Freya identifica a Aizu como la Princesa de la Espada, integrante destacada de Loki Familia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4388, 4431, "Aizu acompaña a Loki y conversación sobre el descanso")]
      },
      {
        id: "v01-ch05-f12",
        category: "freya-interest-in-a-young-adventurer",
        statement: "Freya describe a Loki a un joven aventurero que le interesa: admite que no es fuerte ni fiable comparado con las Familias de ambas, pero lo considera puro, encantador y portador de un brillo que nunca había visto. La identidad del joven todavía no se nombra en esa parte de la conversación.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4500, 4582, "Freya describe al joven que le interesa")]
      },
      {
        id: "v01-ch05-f13",
        category: "freya-recognizes-bell",
        statement: "Freya ve a Bell entre la multitud mientras se dirige al coliseo y se marcha de la cafetería para seguirlo. Aizu también mira hacia la calle después de la partida de Freya.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4584, 4695, "Freya ve a Bell y se retira")]
      },
      {
        id: "v01-ch05-f14",
        category: "hestia-dagger-delivery",
        statement: "Hefesto entrega a Hestia una daga negra terminada, con vaina y empuñadura negras. Hefesto propone el nombre Daga de Hestia después de que Hestia sugiera en broma Daga del Amor; la entrega de la obra se presenta como producto de su trabajo personal.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4704, 4760, "Hefesto entrega y propone el nombre del arma")]
      },
      {
        id: "v01-ch05-f15",
        category: "hestia-weapon-debt",
        statement: "Hestia reconoce que la daga se le presta y que debe pagarla; no se cancela la deuda por la amistad con Hefesto.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4762, 4788, "Hefesto recuerda que el arma es una deuda")]
      },
      {
        id: "v01-ch05-f16",
        category: "hestia-goes-to-monster-festival",
        statement: "Hestia descubre un folleto del Festival de Monstruos, supone que Bell podría haber ido al coliseo y toma un carruaje hacia la Calle Principal del Este. Paga 90 Varisu por el viaje y deja el cambio como propina, aunque el conductor le indica que solo había entregado el importe exacto.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4790, 4867, "Hestia decide ir al Festival y toma un carruaje")]
      },
      {
        id: "v01-ch05-f17",
        category: "freya-misdirects-hestia",
        statement: "En un callejón Hestia se encuentra con Freya, le pregunta si ha visto a Bell y describe su cabello blanco y ojos rojos. Freya le indica una ruta hacia la Calle Principal del Este diciendo que lo vio dirigirse al coliseo; Hestia acepta esa indicación y se marcha.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4850, 4869, "Encuentro de Hestia y Freya") , v01Chapter05Ref(4870, 4888, "Hestia alcanza a Bell en la Calle Principal")]
      },
      {
        id: "v01-ch05-f18",
        category: "hestia-and-bell-date",
        statement: "Hestia encuentra a Bell entre la multitud, le toma la mano y le propone que disfruten juntos del Festival como una cita. Bell intenta explicar que buscaba a Seal para devolverle su monedero, pero Hestia convierte ambas tareas en una salida compartida.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4874, 4988, "Hestia propone una cita y Bell explica su tarea")]
      },
      {
        id: "v01-ch05-f19",
        category: "shared-festival-outing",
        statement: "Bell y Hestia recorren los puestos, comparten crepes y se alimentan mutuamente. Bell se siente avergonzado, pero reconoce que disfruta ver a Hestia feliz y piensa que rara vez habían podido hacer algo juntos fuera del trabajo y el Calabozo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(4990, 5075, "Comida compartida y reflexión de Bell")]
      },
      {
        id: "v01-ch05-f20",
        category: "battle-jabali-performance",
        statement: "El evento principal del Festival de Monstruos comienza con una Battle Jabalí y una domadora de la Familia Ganesha, que evita los ataques del monstruo y busca domarlo en lugar de derrotarlo ante aproximadamente cincuenta mil espectadores.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5082, 5138, "Inicio del espectáculo de domadura en el coliseo")]
      },
      {
        id: "v01-ch05-f21",
        category: "guild-safety-concern",
        statement: "Eina y otros empleados del Gremio trabajan en la orientación y gestión del público del Festival. Eina cuestiona el riesgo de transportar monstruos desde el Calabozo a la superficie para un espectáculo y teme que ocurra un incidente.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5140, 5188, "Eina evalúa el riesgo del festival")]
      },
      {
        id: "v01-ch05-f22",
        category: "bell-hestia-meet-eina",
        statement: "Bell y Hestia encuentran a Eina mientras buscan a Seal. Eina se presenta a Hestia como la asesora de Bell en el Gremio; Hestia le pregunta si ha utilizado su cargo para mirar a Bell por motivos personales y Eina responde que separa sus asuntos privados y oficiales.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5190, 5218, "Encuentro de Bell, Hestia y Eina")]
      },
      {
        id: "v01-ch05-f23",
        category: "festival-guards-incapacitated",
        statement: "El personal informa que varios vigilantes de la entrada oeste han colapsado y parecen intoxicados o debilitados, aunque no tienen lesiones visibles. Eina siente inquietud y teme que ocurra algo anormal durante el Festival.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5220, 5231, "Aviso sobre trabajadores de la entrada oeste")]
      },
      {
        id: "v01-ch05-f24",
        category: "monster-stables-breach",
        statement: "Una trabajadora de la Familia Ganesha entra en el área subterránea de establos de monstruos y encuentra incapacitados a los cuatro porteros del lugar. El espacio contiene monstruos capturados y es una zona de control para trasladarlos al coliseo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5240, 5298, "Establos de monstruos y guardias incapacitados")]
      },
      {
        id: "v01-ch05-f25",
        category: "freya-uses-charm-and-takes-keys",
        statement: "Freya aparece detrás de la trabajadora, usa su Encanto para privarla de voluntad y consigue que le entregue las llaves de los establos. La trabajadora queda incapacitada después de que Freya se aleja.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5300, 5348, "Freya domina a la trabajadora y obtiene las llaves")]
      },
      {
        id: "v01-ch05-f26",
        category: "freya-releases-silverback",
        statement: "Freya utiliza las llaves para liberar un Silverback y le ordena perseguir a una pequeña diosa. En sus pensamientos relaciona el acto con su deseo de provocar una reacción de Bell durante el Festival y reconoce que la situación podría ponerlo en peligro.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5350, 5429, "Freya elige al Silverback y lo envía tras una pequeña diosa")]
      },
      {
        id: "v01-ch05-f27",
        category: "silverback-enters-festival-street",
        statement: "Mientras Bell y Hestia buscan a Seal, escuchan un rugido urgente distinto del ruido del Festival y el Silverback irrumpe por el camino que conduce desde el coliseo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5436, 5491, "Bell y Hestia oyen el rugido y aparece el Silverback")]
      },
      {
        id: "v01-ch05-f28",
        category: "silverback-targets-hestia",
        statement: "El Silverback sigue el impulso que Freya le dejó de perseguir a una pequeña diosa, derriba un carruaje y termina identificando a Hestia entre la multitud como el objetivo al que debe acercarse.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5494, 5543, "El Silverback busca y encuentra a Hestia")]
      },
      {
        id: "v01-ch05-f29",
        category: "bell-protects-hestia-from-silverback",
        statement: "Al ver al Silverback frente a ellos, Bell toma las manos de Hestia y retrocede para protegerla. Reconoce la sensación de impotencia que experimentó ante el Minotauro; el capítulo termina con ambos frente al monstruo, sin narrar el resultado del encuentro.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter05Ref(5548, 5577, "Bell reconoce el peligro y retrocede con Hestia")]
      }
    ],
    interpretationLimits: [
      "La negativa inicial de Hefesto se refiere al precio y al trabajo de los herreros de su Familia; su aceptación posterior incluye una deuda que Hestia debe pagar.",
      "La solicitud de Hestia y la aceptación inicial de Hefesto aparecen antes de la entrega de la daga; la fabricación y entrega se documentan después en el mismo capítulo.",
      "La grafía «Daga de Hestia» se registra como nombre propuesto por Hefesto y entregado a Hestia en la escena; debe reconciliarse con el objeto existente sin crear un duplicado.",
      "Bell no compra la daga blanca de la tienda durante la escena anterior; la nueva Daga de Hestia es un objeto fabricado por Hefesto y entregado a Hestia.",
      "La salida de Bell a buscar a Seal y la propuesta de cita de Hestia ocurren en paralelo con el movimiento de Freya; no se atribuye a Bell conocimiento del plan de Freya.",
      "La información sobre el Festival y la domesticación de monstruos se conserva atribuida a Anya y Ryuu donde corresponde; la evaluación de riesgo se atribuye a Eina.",
      "Las variantes de escritura «Anya», «Ryu» y «Ryuu» se conservan como formas de la traducción; no se crean identidades duplicadas por diferencia ortográfica sin reconciliación.",
      "La conversación entre Freya y Loki sobre Aizu y el joven que interesa a Freya se conserva desde sus perspectivas; no se infiere relación romántica de Aizu con nadie.",
      "Freya usa Encanto para dominar al personal y liberar al Silverback; su motivación de provocar a Bell se conserva como pensamiento atribuido, no como conocimiento de Bell.",
      "El capítulo termina cuando el Silverback se acerca a Hestia y Bell retrocede con ella; no se añade un combate, rescate o resultado que el capítulo no narra."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });

  const V01_CHAPTER_06_TITLE = "Capitulo 06 - ¡Golpe de Pollo!";
  function v01Chapter06Ref(lineStart, lineEnd, section) {
    return {
      volumeId: "v01",
      path: SOURCES.v01.path,
      expectedBlobSha: SOURCES.v01.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: V01_CHAPTER_06_TITLE,
      sectionPath: [V01_CHAPTER_06_TITLE, section]
    };
  }

  const CHAPTER_06_V01 = Object.freeze({
    id: "dmr-066-v01-ch06",
    volumeId: "v01",
    chapterNumber: 6,
    unitType: "chapter",
    title: V01_CHAPTER_06_TITLE,
    lineStart: 5578,
    lineEnd: 7105,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: v01Chapter06Ref(5578, 7105, "Capítulo completo"),
    summary: "Durante el Festival de Monstruos, Ganesha recibe el aviso de que nueve monstruos escaparon de los establos y ordena responder sin provocar pánico entre el público. Eina identifica entre los fugitivos un Silverback, un Troll y un Sword Deer, y teme por Bell, que se encuentra en la Calle Principal del Este. El Silverback persigue a Bell y Hestia por Daedalus Street; Bell está en desventaja y Hestia decide actualizar su Estado y entregarle la Daga de Hestia. El Estado de Bell aumenta de forma extraordinaria: Fuerza E403, Resistencia H199, Destreza E412, Agilidad D512 y Magia I0. La daga tiene su propio Estado y crece con la experiencia del portador; el texto la vincula a la Familia Hestia. Bell atraviesa la Piedra Mágica del Silverback con la daga y lo derrota, pero Hestia se desploma después del esfuerzo. Freya observa la escena desde un tejado. Aizu y Loki intervienen en la búsqueda de los monstruos; Aizu reconoce que Bell derrotó al Silverback y quiere disculparse con él. En el aftermath, Seal ayuda a Bell y Hestia en La Señora de la Abundancia; se informa que no hubo muertos y que Bell fue el herido más grave. El autor del incidente no es identificado porque quienes sufrieron el Encanto no recuerdan al responsable. Hestia explica que se agotó tras permanecer unas treinta horas en dogeza ante Hefesto para conseguir el arma. Bell se emociona al descubrir que la daga fue hecha para él y abraza a Hestia; ella interpreta que el sentimiento es mutuo, pero el narrador indica que vuelve a equivocarse.",
    segments: [
      {
        id: "dmr-066-v01-ch06-s01",
        label: "Los monstruos escapan y el Gremio organiza la respuesta",
        lineStart: 5578,
        lineEnd: 5711,
        mappingStatus: "VERIFIED_UNIT_START",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Una integrante de Ganesha Familia informa que los establos están vacíos y que nueve monstruos capturados escaparon. Ganesha organiza la búsqueda y solicita ayuda de otras Familias sin detener el Festival ni alertar al público para evitar el pánico. En el Gremio, Eina coordina al personal de apoyo y recibe información sobre los monstruos fugados. Aizu y Loki llegan al lugar; Eina enumera entre los fugitivos un Sword Deer, un Troll y un Silverback. Al enterarse de que Bell está en la Calle Principal del Este, Eina teme que se encuentre con el Silverback.",
        evidenceRefs: [
          v01Chapter06Ref(5580, 5628, "Segmento 1 · aviso de los establos vacíos y nueve monstruos fugados"),
          v01Chapter06Ref(5630, 5668, "Segmento 1 · Ganesha organiza la respuesta y evita el pánico"),
          v01Chapter06Ref(5670, 5694, "Segmento 1 · Eina y el Gremio organizan apoyo"),
          v01Chapter06Ref(5696, 5711, "Segmento 1 · Aizu y Loki reciben información sobre los fugitivos")
        ]
      },
      {
        id: "dmr-066-v01-ch06-s02",
        label: "El Silverback persigue a Bell y Hestia",
        lineStart: 5712,
        lineEnd: 6601,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "El Silverback persigue a Bell y Hestia por las calles de Orario. Bell intenta protegerla y mantener distancia, pero la fuerza y velocidad del monstruo superan sus capacidades. Hestia comprende que Bell no puede continuar así y decide actualizar su Estado y entregarle la Daga de Hestia. Bell inicialmente duda porque considera la daga un objeto precioso, pero Hestia insiste en que la use. El pasaje conserva la presión del enfrentamiento y la transición desde la huida hacia la posibilidad de contraatacar.",
        evidenceRefs: [
          v01Chapter06Ref(5714, 5814, "Segmento 2 · el Silverback persigue a Bell y Hestia"),
          v01Chapter06Ref(5816, 5950, "Segmento 2 · Bell intenta proteger a Hestia y queda en desventaja"),
          v01Chapter06Ref(5952, 6120, "Segmento 2 · Hestia decide actualizar el Estado de Bell"),
          v01Chapter06Ref(6122, 6380, "Segmento 2 · entrega de la Daga de Hestia y dudas de Bell"),
          v01Chapter06Ref(6382, 6601, "Segmento 2 · Bell acepta el arma y se prepara para contraatacar")
        ]
      },
      {
        id: "dmr-066-v01-ch06-s03",
        label: "El nuevo Estado de Bell y las propiedades de la daga",
        lineStart: 6602,
        lineEnd: 6683,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "El Estado actualizado de Bell presenta nivel 1, Fuerza E403, Resistencia H199, Destreza E412, Agilidad D512 y Magia I0. La Daga de Hestia tiene su propio Estado y se describe como un arma de crecimiento que acumula experiencia con el uso y progresa con el portador. La explicación vincula su uso a un miembro de la Familia Hestia. Hestia considera que Deseo Inquebrantable puede contribuir al crecimiento de Bell, aunque el resultado dependerá también de él.",
        evidenceRefs: [
          v01Chapter06Ref(6604, 6630, "Segmento 3 · Estado actualizado de Bell"),
          v01Chapter06Ref(6632, 6660, "Segmento 3 · Estado propio y crecimiento de la Daga de Hestia"),
          v01Chapter06Ref(6662, 6681, "Segmento 3 · vínculo con la Familia Hestia y reflexión sobre Deseo Inquebrantable")
        ]
      },
      {
        id: "dmr-066-v01-ch06-s04",
        label: "Bell derrota al Silverback y Hestia se desploma",
        lineStart: 6684,
        lineEnd: 6795,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell decide luchar. Recuerda la explicación de Eina sobre las Piedras Mágicas y apunta al núcleo del Silverback. La Daga de Hestia adquiere un brillo rojo-violeta y atraviesa el pecho del monstruo; la Piedra Mágica se rompe y el Silverback cae y desaparece. Los habitantes celebran la victoria. Hestia sonríe y después se desploma; Bell la sostiene, recoge la daga y se aleja con ella entre los aplausos.",
        evidenceRefs: [
          v01Chapter06Ref(6686, 6724, "Segmento 4 · Bell decide atacar y apunta a la Piedra Mágica"),
          v01Chapter06Ref(6726, 6760, "Segmento 4 · la daga atraviesa el núcleo y el Silverback es derrotado"),
          v01Chapter06Ref(6762, 6793, "Segmento 4 · celebración, colapso de Hestia y retirada de Bell")
        ]
      },
      {
        id: "dmr-066-v01-ch06-s05",
        label: "Freya observa la victoria desde un tejado",
        lineStart: 6796,
        lineEnd: 6815,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Freya observa a Bell y Hestia desde un tejado. Reconoce que la situación que provocó fue dañina para Hestia, pero también siente celos y felicita a Bell por haber derrotado al monstruo. Después se retira.",
        evidenceRefs: [
          v01Chapter06Ref(6798, 6813, "Segmento 5 · Freya observa a Bell y Hestia y se retira")
        ]
      },
      {
        id: "dmr-066-v01-ch06-s06",
        label: "Aizu y Loki intervienen y Aizu quiere disculparse con Bell",
        lineStart: 6816,
        lineEnd: 6913,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Aizu y Loki participan en la búsqueda de los monstruos fugados; derrotan a un Troll y comprueban que el Silverback era el último de los monstruos que buscaban. Al oír a los residentes hablar de un joven de cabello blanco que derrotó al Silverback, Aizu reconoce que se trata de Bell. Se arrepiente de la forma en que lo trató antes y quiere encontrarlo para disculparse; Loki también se dirige hacia la multitud.",
        evidenceRefs: [
          v01Chapter06Ref(6818, 6850, "Segmento 6 · Aizu y Loki combaten contra un Troll"),
          v01Chapter06Ref(6852, 6884, "Segmento 6 · residentes informan de la victoria de Bell"),
          v01Chapter06Ref(6886, 6911, "Segmento 6 · Aizu reconoce a Bell y quiere disculparse")
        ]
      },
      {
        id: "dmr-066-v01-ch06-s07",
        label: "El aftermath y la explicación de Hestia",
        lineStart: 6914,
        lineEnd: 7105,
        mappingStatus: "VERIFIED_MARKDOWN_SEPARATOR",
        reviewStatus: "SOURCE_REVIEW_COMPLETE",
        humanReviewStatus: "PENDING_HUMAN_VALIDATION",
        summary: "Bell lleva a Hestia a La Señora de la Abundancia, donde Seal regresa del Festival y ayuda a atenderlos. Se informa que no hubo víctimas mortales y que Bell fue quien sufrió las lesiones más graves. El responsable de liberar a los monstruos no fue identificado; Ganesha, el Gremio y los trabajadores afectados no recuerdan al autor debido al Encanto. Seal elogia a Bell, aunque él dice que en realidad estaba huyendo. Hestia cae de la cama y no puede moverse; explica que permaneció unas treinta horas en dogeza ante Hefesto para conseguir la daga, y que su agotamiento se debe a ese esfuerzo. Bell descubre que la daga fue hecha para él, se emociona y abraza a Hestia. Ella expresa su afecto y piensa que el amor es mutuo, pero el narrador indica que se equivoca de nuevo.",
        evidenceRefs: [
          v01Chapter06Ref(6916, 6968, "Segmento 7 · Bell lleva a Hestia a La Señora de la Abundancia"),
          v01Chapter06Ref(6970, 7008, "Segmento 7 · balance del incidente y falta de memoria del responsable"),
          v01Chapter06Ref(7010, 7040, "Segmento 7 · Seal elogia a Bell y él minimiza su acción"),
          v01Chapter06Ref(7042, 7068, "Segmento 7 · Hestia explica su agotamiento y la dogeza de treinta horas"),
          v01Chapter06Ref(7070, 7103, "Segmento 7 · Bell reconoce la daga como regalo y abraza a Hestia")
        ]
      }
    ],
    entityCandidates: [
      { id: "v01-ch06-entity-ganesha", name: "Ganesha", category: "deity-character-candidate", sourceRef: v01Chapter06Ref(5584, 5628, "Ganesha recibe el informe de la fuga") },
      { id: "v01-ch06-entity-ganesha-familia", name: "Familia Ganesha", category: "organization-candidate", sourceRef: v01Chapter06Ref(5588, 5598, "Integrante de la Familia reporta la emergencia") },
      { id: "v01-ch06-entity-monster-festival", name: "Festival de Monstruos", category: "event-candidate-existing-record-check", sourceRef: v01Chapter06Ref(5578, 5586, "Festival en curso durante la fuga") },
      { id: "v01-ch06-entity-sword-deer", name: "Sword Deer", category: "monster-candidate", sourceRef: v01Chapter06Ref(5696, 5704, "Lista de monstruos fugados") },
      { id: "v01-ch06-entity-troll", name: "Troll", category: "monster-candidate", sourceRef: v01Chapter06Ref(5696, 5704, "Lista de monstruos fugados") },
      { id: "v01-ch06-entity-silverback", name: "Silverback", category: "monster-candidate", sourceRef: v01Chapter06Ref(5696, 5704, "Lista de monstruos fugados") },
      { id: "v01-ch06-entity-eina", name: "Eina Tulle", category: "character-candidate", sourceRef: v01Chapter06Ref(5670, 5694, "Eina coordina al personal del Gremio") },
      { id: "v01-ch06-entity-misha", name: "Misha", category: "character-candidate", sourceRef: v01Chapter06Ref(5688, 5704, "Misha comparte información sobre los monstruos") },
      { id: "v01-ch06-entity-ais", name: "Aizu Wallenstein", category: "character-candidate-source-variant", sourceRef: v01Chapter06Ref(5696, 5711, "Aizu llega para ayudar") },
      { id: "v01-ch06-entity-loki", name: "Loki", category: "deity-character-candidate", sourceRef: v01Chapter06Ref(5696, 5711, "Loki acompaña a Aizu") },
      { id: "v01-ch06-entity-loki-familia", name: "Familia Loki", category: "organization-candidate", sourceRef: v01Chapter06Ref(6818, 6850, "Aizu y Loki en la búsqueda") },
      { id: "v01-ch06-entity-guild", name: "Gremio", category: "organization-candidate", sourceRef: v01Chapter06Ref(5670, 5694, "El personal del Gremio responde a la emergencia") },
      { id: "v01-ch06-entity-bell", name: "Bell Cranel", category: "character-candidate", sourceRef: v01Chapter06Ref(5714, 5814, "Bell y Hestia perseguidos") },
      { id: "v01-ch06-entity-hestia", name: "Hestia", category: "deity-character-candidate", sourceRef: v01Chapter06Ref(5714, 5814, "Hestia huye con Bell") },
      { id: "v01-ch06-entity-dungeon", name: "Calabozo", category: "location-candidate", sourceRef: v01Chapter06Ref(6686, 6702, "Bell recuerda la explicación sobre las Piedras Mágicas") },
      { id: "v01-ch06-entity-daedalus-street", name: "Calle Daedalus", category: "location-candidate", sourceRef: v01Chapter06Ref(5816, 5950, "Persecución del Silverback") },
      { id: "v01-ch06-entity-status", name: "Estado", category: "progression-system-candidate", sourceRef: v01Chapter06Ref(6604, 6630, "Estado actualizado de Bell") },
      { id: "v01-ch06-entity-dagger", name: "Daga de Hestia", category: "weapon-candidate-existing-record-check", sourceRef: v01Chapter06Ref(6122, 6380, "Bell recibe la daga") },
      { id: "v01-ch06-entity-dagger-status", name: "Estado de la Daga de Hestia", category: "weapon-progression-system-candidate", sourceRef: v01Chapter06Ref(6632, 6660, "El arma tiene su propio Estado") },
      { id: "v01-ch06-entity-magic-stone", name: "Piedra Mágica", category: "resource-candidate", sourceRef: v01Chapter06Ref(6726, 6760, "Piedra Mágica del Silverback") },
      { id: "v01-ch06-entity-unbreakable-desire", name: "Deseo Inquebrantable", category: "skill-candidate", sourceRef: v01Chapter06Ref(6662, 6681, "Hestia considera la habilidad") },
      { id: "v01-ch06-entity-freya", name: "Freya", category: "deity-character-candidate", sourceRef: v01Chapter06Ref(6798, 6813, "Freya observa desde un tejado") },
      { id: "v01-ch06-entity-hostess", name: "La Señora de la Abundancia", category: "location-and-organization-candidate", sourceRef: v01Chapter06Ref(6916, 6968, "Seal ayuda a Bell y Hestia") },
      { id: "v01-ch06-entity-seal", name: "Seal Flover", category: "character-candidate", sourceRef: v01Chapter06Ref(6916, 6968, "Seal atiende a Bell y Hestia") },
      { id: "v01-ch06-entity-hephaestus", name: "Hefesto", category: "deity-character-candidate", sourceRef: v01Chapter06Ref(7042, 7068, "Hestia explica la dogeza") },
      { id: "v01-ch06-entity-encanto", name: "Encanto", category: "power-concept-candidate", sourceRef: v01Chapter06Ref(6970, 7008, "Los afectados no recuerdan al responsable") },
      { id: "v01-ch06-entity-excelia", name: "Excelia", category: "progression-system-candidate", sourceRef: v01Chapter06Ref(6632, 6660, "La daga progresa con experiencia") }
    ],
    narrativeFindings: [
      {
        id: "v01-ch06-f01",
        category: "monster-escape",
        statement: "Durante el Festival de Monstruos, una integrante de la Familia Ganesha informa a Ganesha de que los establos han quedado vacíos y nueve monstruos capturados han escapado.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(5588, 5628, "Informe de la fuga a Ganesha")]
      },
      {
        id: "v01-ch06-f02",
        category: "ganesha-response",
        statement: "Ganesha organiza la búsqueda de los monstruos fugados, solicita ayuda a otras Familias y ordena evitar que el público entre en pánico. Prioriza contener la emergencia y proteger a las personas antes que preservar la reputación del Festival.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(5630, 5668, "Respuesta de Ganesha a la fuga")]
      },
      {
        id: "v01-ch06-f03",
        category: "guild-coordination",
        statement: "Eina coordina al personal del Gremio para pedir ayuda a las Familias y aventureros cercanos, mientras intenta identificar las criaturas que escaparon y reducir el riesgo para los asistentes.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(5670, 5694, "Eina organiza la respuesta del Gremio")]
      },
      {
        id: "v01-ch06-f04",
        category: "escaped-monster-types",
        statement: "Eina identifica entre los monstruos escapados un Sword Deer, un Troll y un Silverback. La lista recoge las criaturas que se nombran en esta conversación, no la identidad de los nueve fugitivos completos.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(5696, 5704, "Eina enumera parte de los monstruos fugados")]
      },
      {
        id: "v01-ch06-f05",
        category: "eina-fears-for-bell",
        statement: "Al saber que Bell está en la Calle Principal del Este, Eina teme que se encuentre con el Silverback. La preocupación se atribuye a Eina y a su conocimiento del nivel de peligro del monstruo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(5704, 5711, "Eina piensa en la seguridad de Bell")]
      },
      {
        id: "v01-ch06-f06",
        category: "silverback-pursuit",
        statement: "El Silverback persigue a Bell y Hestia por las calles de Orario, acercándose a ellos pese a los intentos de Bell de escapar y proteger a Hestia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(5714, 5814, "Comienza la persecución")]
      },
      {
        id: "v01-ch06-f07",
        category: "bell-protects-hestia",
        statement: "Durante la persecución Bell prioriza mantener a Hestia a salvo y evita que ella quede expuesta al Silverback, aun cuando él mismo no puede igualar la fuerza del monstruo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(5816, 5950, "Bell intenta proteger a Hestia")]
      },
      {
        id: "v01-ch06-f08",
        category: "hestia-updates-bell-status",
        statement: "Hestia decide actualizar el Estado de Bell en medio de la persecución porque comprende que la situación exige aumentar sus posibilidades de sobrevivir.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(5952, 6120, "Hestia decide actualizar el Estado")]
      },
      {
        id: "v01-ch06-f09",
        category: "dagger-handover",
        statement: "Hestia entrega a Bell la Daga de Hestia y le pide que la utilice contra el Silverback. Bell duda inicialmente porque considera que el arma es demasiado valiosa para aceptarla, pero Hestia insiste.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6122, 6380, "Hestia entrega la daga y Bell duda")]
      },
      {
        id: "v01-ch06-f10",
        category: "bell-status-values",
        statement: "El Estado actualizado de Bell permanece en nivel 1 y muestra Fuerza E403, Resistencia H199, Destreza E412, Agilidad D512 y Magia I0. Estos valores pertenecen a este snapshot y no reemplazan los registros anteriores.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6604, 6630, "Valores del nuevo Estado de Bell")]
      },
      {
        id: "v01-ch06-f11",
        category: "dagger-own-status",
        statement: "La Daga de Hestia tiene su propio Estado y se describe como un arma de crecimiento: acumula experiencia con el uso y puede evolucionar a medida que progresa su portador.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6632, 6660, "Estado propio y crecimiento de la daga")]
      },
      {
        id: "v01-ch06-f12",
        category: "dagger-familia-restriction",
        statement: "La explicación de la Daga de Hestia vincula su uso a un miembro de la Familia Hestia. Se conserva como regla atribuida a la descripción de esta arma, no como una restricción general de todas las armas.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6632, 6660, "Condición de uso de la Daga de Hestia")]
      },
      {
        id: "v01-ch06-f13",
        category: "unbreakable-desire-and-weapon-growth",
        statement: "Hestia considera que Deseo Inquebrantable puede contribuir al crecimiento de Bell y de la daga, pero el pasaje no afirma que la habilidad por sí sola determine el resultado del combate.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6662, 6681, "Hestia reflexiona sobre la habilidad y el crecimiento")]
      },
      {
        id: "v01-ch06-f14",
        category: "silverback-core-attack",
        statement: "Bell decide contraatacar y recuerda que la Piedra Mágica es el núcleo del monstruo. Apunta al pecho del Silverback y utiliza la Daga de Hestia para atravesarlo.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6686, 6724, "Bell ataca al núcleo del Silverback")]
      },
      {
        id: "v01-ch06-f15",
        category: "silverback-defeat",
        statement: "La daga atraviesa la Piedra Mágica del Silverback, que se rompe; el monstruo cae y desaparece. Los residentes celebran la victoria de Bell.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6726, 6760, "Derrota del Silverback y reacción de los residentes")]
      },
      {
        id: "v01-ch06-f16",
        category: "hestia-collapse",
        statement: "Después de la derrota del Silverback, Hestia se desploma. Bell la sostiene y se retira con ella, mientras recoge la Daga de Hestia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6762, 6793, "Hestia se desploma y Bell la sostiene")]
      },
      {
        id: "v01-ch06-f17",
        category: "freya-observes-aftermath",
        statement: "Freya observa desde un tejado la victoria de Bell y la caída de Hestia. Reconoce que la situación que provocó dañó a Hestia, pero también expresa celos y felicita a Bell antes de retirarse.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6798, 6813, "Freya observa la escena")]
      },
      {
        id: "v01-ch06-f18",
        category: "ais-and-loki-hunt",
        statement: "Aizu y Loki participan en la búsqueda de monstruos fugados y derrotan a un Troll. Comprueban que el Silverback era el último de los monstruos que buscaban.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6818, 6850, "Aizu y Loki en la búsqueda y combate contra un Troll")]
      },
      {
        id: "v01-ch06-f19",
        category: "ais-wants-to-apologize",
        statement: "Al oír que un joven de cabello blanco derrotó al Silverback, Aizu reconoce que se trata de Bell y expresa que quiere encontrarlo para disculparse por la forma en que lo trató anteriormente.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6852, 6911, "Aizu reconoce a Bell y quiere disculparse")]
      },
      {
        id: "v01-ch06-f20",
        category: "festival-casualty-outcome",
        statement: "Después del incidente se informa que no hubo víctimas mortales y que Bell fue la persona que sufrió las lesiones más graves entre quienes participaron en el episodio narrado.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6970, 7008, "Balance del incidente del Festival")]
      },
      {
        id: "v01-ch06-f21",
        category: "perpetrator-memory-gap",
        statement: "El responsable de liberar a los monstruos no es identificado. Las personas afectadas por el Encanto, incluidos trabajadores y miembros de las organizaciones implicadas, no recuerdan quién provocó el incidente.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6970, 7008, "Falta de recuerdo del responsable")]
      },
      {
        id: "v01-ch06-f22",
        category: "seal-aids-bell",
        statement: "Bell lleva a Hestia herida a La Señora de la Abundancia, donde Seal los ayuda a atenderse después de regresar del Festival.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(6916, 6968, "Bell lleva a Hestia al establecimiento y Seal los atiende")]
      },
      {
        id: "v01-ch06-f23",
        category: "bell-minimizes-his-heroism",
        statement: "Seal elogia a Bell por haber derrotado al Silverback, pero Bell minimiza su acción y afirma que en realidad estaba huyendo. La diferencia entre la lectura de Seal y la explicación de Bell queda preservada.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(7010, 7040, "Seal elogia a Bell y él responde")]
      },
      {
        id: "v01-ch06-f24",
        category: "hestia-fatigue-explained",
        statement: "Hestia explica que permaneció alrededor de treinta horas en dogeza ante Hefesto para conseguir la Daga de Hestia. Atribuye su agotamiento a ese esfuerzo prolongado.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(7042, 7068, "Hestia explica la dogeza y el agotamiento")]
      },
      {
        id: "v01-ch06-f25",
        category: "dagger-made-for-bell",
        statement: "Bell reconoce que la Daga de Hestia fue fabricada para él y se emociona al comprender el esfuerzo que Hestia hizo para conseguirla. El arma se vincula con el trabajo personal de Hefesto y la insistencia de Hestia.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(7042, 7103, "Bell reconoce que la daga fue hecha para él")]
      },
      {
        id: "v01-ch06-f26",
        category: "bell-and-hestia-embrace",
        statement: "Bell abraza a Hestia conmovido y ella corresponde al abrazo y expresa su afecto por él. La escena muestra cercanía y cariño, pero la interpretación posterior de Hestia sobre la reciprocidad no debe elevarse a una relación romántica confirmada.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(7070, 7103, "Bell abraza a Hestia y ella responde")]
      },
      {
        id: "v01-ch06-f27",
        category: "hestia-misreads-mutual-love",
        statement: "Hestia interpreta internamente que el amor entre ambos es mutuo, pero la voz narrativa indica que vuelve a equivocarse. La creencia pertenece a Hestia y no constituye confirmación objetiva de reciprocidad.",
        status: "PENDING_HUMAN_VALIDATION",
        sourceReviewStatus: "SOURCE_BACKED",
        sourceRefs: [v01Chapter06Ref(7090, 7105, "Pensamiento final de Hestia y corrección del narrador")]
      }
    ],
    interpretationLimits: [
      "El aviso inicial cuantifica nueve monstruos escapados, pero Eina solo enumera algunos tipos; no se inventa una lista completa de los nueve.",
      "Las medidas de Ganesha y del Gremio se atribuyen a quienes organizan la respuesta; no se presentan como un cierre completo de la investigación.",
      "El Silverback supera inicialmente a Bell; la victoria solo ocurre después de la actualización del Estado y de la entrega de la Daga de Hestia.",
      "Los valores de Estado son un snapshot de este capítulo. No reemplazan las cifras de actualizaciones anteriores.",
      "La Daga de Hestia tiene un Estado propio y propiedades de crecimiento según la explicación del capítulo; no se extrapolan estas propiedades a todas las armas.",
      "La condición de uso de la daga se conserva como descripción atribuida al arma y a la Familia Hestia, no como regla universal.",
      "Hestia cree que Deseo Inquebrantable puede contribuir al crecimiento, pero el pasaje también reconoce la capacidad y decisión de Bell.",
      "La caída de Hestia después del combate y la explicación posterior de su agotamiento se mantienen como momentos separados; no se atribuye una causa médica no indicada.",
      "Freya observa el resultado desde fuera; sus pensamientos no se convierten en conocimiento de Bell o Hestia.",
      "Aizu desea disculparse con Bell; no se afirma que la disculpa ya haya ocurrido.",
      "El balance del Festival no informa víctimas mortales; no se generaliza a incidentes ajenos a este episodio.",
      "El responsable de la fuga no queda identificado porque las personas afectadas no recuerdan quién actuó; no se infiere su identidad.",
      "El abrazo y las expresiones de afecto no confirman por sí mismos una relación romántica recíproca; el narrador contradice expresamente la suposición final de Hestia."
    ],
    integration: {
      characterRecordsCreated: 0,
      eventRecordsCreated: 0,
      atlasLinksCreated: 0,
      continuityAssertionsCreated: 0
    },
    canonAssertions: []
  });


  const V01_EPILOGUE_TITLE = "Epílogo – El Mito de la Familia";
  function v01EpilogueRef(lineStart, lineEnd, section) {
    return {
      volumeId: "v01",
      path: SOURCES.v01.path,
      expectedBlobSha: SOURCES.v01.expectedBlobSha,
      lineStart,
      lineEnd,
      chapter: V01_EPILOGUE_TITLE,
      sectionPath: [V01_EPILOGUE_TITLE, section]
    };
  }
  const EPILOGUE_V01 = Object.freeze({
    id: "dmr-066-v01-epilogue",
    volumeId: "v01",
    chapterNumber: 7,
    unitType: "epilogue",
    unitNumber: 1,
    title: V01_EPILOGUE_TITLE,
    lineStart: 7106,
    lineEnd: 7234,
    status: "SOURCE_REVIEW_COMPLETE_PENDING_HUMAN_VALIDATION",
    sourceRef: v01EpilogueRef(7106, 7234, "Epílogo completo"),
    summary: "El epílogo vuelve al primer encuentro entre Hestia y Bell. Hestia, después de fracasar en reclutar a alguien para su Familia, observa a Bell, que ha sido rechazado por varias Familias y busca un lugar al que pertenecer. Tras conversar, ambos aceptan formar una Familia. Hestia lleva a Bell a una librería cuya biblioteca le presta el propietario y allí le concede la Gracia. La ceremonia registra el Estado de Bell y marca el comienzo de la historia compartida de la Familia Hestia.",
    segments: [{
      id: "dmr-066-v01-epilogue-s01",
      label: "El encuentro de Hestia y Bell y la fundación de la Familia",
      lineStart: 7106,
      lineEnd: 7234,
      mappingStatus: "VERIFIED_UNIT_START",
      reviewStatus: "SOURCE_REVIEW_COMPLETE",
      humanReviewStatus: "PENDING_HUMAN_VALIDATION",
      summary: "Hestia sigue a Bell, que busca ingresar en una Familia tras varios rechazos. Ambos se presentan, acuerdan formar la Familia Hestia y se dirigen a una librería. Con permiso del propietario, Hestia utiliza la biblioteca para concederle la Gracia a Bell y registrar su Estado. El cierre presenta el comienzo de la historia de ambos.",
      evidenceRefs: [
        v01EpilogueRef(7108, 7120, "Encuentro y situación de Bell"),
        v01EpilogueRef(7122, 7156, "Conversación y decisión de formar la Familia"),
        v01EpilogueRef(7162, 7176, "Librería y biblioteca prestada"),
        v01EpilogueRef(7178, 7206, "Ceremonia de concesión de la Gracia"),
        v01EpilogueRef(7208, 7234, "Estado y comienzo de la historia de la Familia")
      ]
    }],
    entityCandidates: [
      { id: "v01-epilogue-c01", name: "Hestia", category: "character", sourceRef: v01EpilogueRef(7108, 7158, "Hestia encuentra a Bell") },
      { id: "v01-epilogue-c02", name: "Bell Cranel", category: "character", sourceRef: v01EpilogueRef(7110, 7156, "Bell es rechazado y acepta la invitación") },
      { id: "v01-epilogue-c03", name: "Familia Hestia", category: "organization", sourceRef: v01EpilogueRef(7152, 7158, "Fundación de la Familia") },
      { id: "v01-epilogue-c04", name: "Gracia de Dios", category: "system", sourceRef: v01EpilogueRef(7182, 7206, "Ceremonia de concesión") },
      { id: "v01-epilogue-c05", name: "Estado", category: "system", sourceRef: v01EpilogueRef(7202, 7212, "Registro del Estado") },
      { id: "v01-epilogue-c06", name: "librería y biblioteca", category: "location", sourceRef: v01EpilogueRef(7162, 7176, "Biblioteca prestada") },
      { id: "v01-epilogue-c07", name: "Familias que rechazaron a Bell", category: "organization-group", sourceRef: v01EpilogueRef(7118, 7136, "Rechazos anteriores") }
    ],
    narrativeFindings: [
      { id: "v01-epilogue-f01", category: "character-situation", statement: "Hestia encuentra a Bell después de que él haya sido rechazado por varias Familias mientras busca un lugar al que pertenecer.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "APPROVED", humanReview: { decision: "APPROVED", reviewedAt: "2026-12-29", reviewer: "user", channel: "ChatGPT conversation", note: "Aprobado expresamente sin cambios." }, sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7108, 7120, "Encuentro y soledad de Bell"), v01EpilogueRef(7118, 7136, "Rechazos de Bell")] },
      { id: "v01-epilogue-f02", category: "character-action", statement: "Hestia sigue a Bell a cierta distancia, procurando no ser descubierta, porque se interesa por su situación.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "APPROVED", humanReview: { decision: "APPROVED", reviewedAt: "2026-12-29", reviewer: "user", channel: "ChatGPT conversation", note: "Aprobado expresamente sin cambios." }, sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7112, 7118, "Hestia sigue a Bell")] },
      { id: "v01-epilogue-f03", category: "character-description", statement: "Bell es descrito como un chico humano de cabello blanco que parece deprimido y busca ingresar en una Familia.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "APPROVED", humanReview: { decision: "APPROVED", reviewedAt: "2026-12-30", reviewer: "user", channel: "ChatGPT conversation", note: "Aprobado expresamente sin cambios." }, sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7110, 7118, "Descripción y objetivo de Bell")] },
      { id: "v01-epilogue-f04", category: "character-interaction", statement: "Hestia advierte a Bell que el callejón es peligroso; ambos conversan y Bell se disculpa después de descubrir que ella es una diosa.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7122, 7132, "Primer diálogo")] },
      { id: "v01-epilogue-f05", category: "organization-foundation", statement: "Bell acepta ingresar en la Familia de Hestia y ambos fundan la Familia Hestia, que hasta ese momento no contaba con otro miembro.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7144, 7156, "Invitación y fundación")] },
      { id: "v01-epilogue-f06", category: "location", statement: "Hestia lleva a Bell a una librería y solicita al propietario permiso para utilizar la biblioteca del segundo piso; el propietario se lo concede.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7162, 7176, "Acceso a la biblioteca")] },
      { id: "v01-epilogue-f07", category: "grace-ceremony", statement: "En la biblioteca, Hestia pide a Bell que se quite la parte superior de la ropa y le concede la Gracia de Dios, grabando su Estado en su espalda.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7178, 7206, "Ceremonia y Estado")] },
      { id: "v01-epilogue-f08", category: "character-motivation", statement: "Bell explica que desea ser aventurero por su anhelo de vivir un encuentro predestinado; atribuye a su abuelo la frase de que un harén es lo mejor.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7192, 7200, "Motivación de Bell y recuerdo del abuelo")] },
      { id: "v01-epilogue-f09", category: "narrative-theme", statement: "Hestia contempla el Estado como el registro de la historia de Bell y expresa que continuará escribiéndola mientras él recorre su camino.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7204, 7212, "Estado como registro")] },
      { id: "v01-epilogue-f10", category: "narrative-event", statement: "El epílogo presenta el inicio de la historia compartida de la Familia Hestia y deja el desarrollo posterior en manos de Bell y de los demás integrantes.", status: "PENDING_HUMAN_VALIDATION", humanReviewStatus: "PENDING_HUMAN_VALIDATION", sourceReviewStatus: "SOURCE_BACKED", sourceRefs: [v01EpilogueRef(7214, 7234, "Comienzo de la historia")] }
    ],
    openQuestions: [
      "Confirmar si la cifra de rechazos de Bell se refiere a diez Familias o a diez reuniones según la redacción de la traducción; no normalizarla sin revisión.",
      "Mantener la descripción de la soledad de Bell como pensamiento de Hestia, no como diagnóstico ni hecho objetivo.",
      "No atribuir al propietario de la librería una identidad nominal que el pasaje no proporciona.",
      "No convertir la metáfora narrativa del Estado como libro o historia en una mecánica adicional del sistema."
    ],
    integration: { characterRecordsCreated: 0, eventRecordsCreated: 0, atlasLinksCreated: 0, continuityAssertionsCreated: 0 },
    canonAssertions: []
  });

  const CHAPTERS = new Map([
    ["v01:0", PROLOGUE_V01],
    ["v01:1", CHAPTER_01_V01],
    ["v01:2", CHAPTER_02_V01],
    ["v01:3", CHAPTER_03_V01],
    ["v01:4", CHAPTER_04_V01],
    ["v01:5", CHAPTER_05_V01],
    ["v01:6", CHAPTER_06_V01],
    ["v01:7", EPILOGUE_V01],
    ["v03:1", CHAPTER],
    ["v03:2", CHAPTER_02],
    ["v03:3", CHAPTER_03],
    ["v03:4", CHAPTER_04],
    ["v03:5", CHAPTER_05],
    ["v04:0", PROLOGUE_V04],
    ["v04:1", CHAPTER_01_V04],
    ["v04:2", CHAPTER_02_V04],
    ["v04:3", CHAPTER_03_V04],
    ["v04:4", EPILOGUE_V04],
    ["v04:5", SHORT_STORY_V04_01],
    ["v04:6", SHORT_STORY_V04_02]
  ]);

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function getChapterReview(volumeId, chapterNumber) {
    const chapter = CHAPTERS.get(String(volumeId) + ":" + Number(chapterNumber));
    return chapter ? clone(chapter) : null;
  }

  function getChapterReviews(volumeId) {
    return [...CHAPTERS.values()]
      .filter((chapter) => chapter.volumeId === volumeId)
      .sort((a, b) => a.chapterNumber - b.chapterNumber)
      .map(clone);
  }

  function inspectChapter(chapter) {
    const issues = [];
    if (!chapter || typeof chapter !== "object") {
      return { valid: false, issues: ["CHAPTER_RECORD_MISSING"] };
    }
    const expectedChapter = CHAPTERS.get(String(chapter.volumeId) + ":" + Number(chapter.chapterNumber));
    if (!expectedChapter) {
      issues.push("UNKNOWN_CHAPTER_RECORD");
    }
    const expectedSource = SOURCES[chapter.volumeId];
    if (!expectedSource || chapter.sourceRef?.volumeId !== expectedSource.volumeId ||
        chapter.sourceRef?.path !== expectedSource.path ||
        chapter.sourceRef?.expectedBlobSha !== expectedSource.expectedBlobSha) {
      issues.push("SOURCE_IDENTITY_MISMATCH");
    }
    if (!expectedChapter || chapter.title !== expectedChapter.title ||
        !Number.isInteger(chapter.lineStart) || !Number.isInteger(chapter.lineEnd) ||
        chapter.lineStart !== expectedChapter.lineStart || chapter.lineEnd !== expectedChapter.lineEnd ||
        chapter.sourceRef?.lineStart !== expectedChapter.lineStart ||
        chapter.sourceRef?.lineEnd !== expectedChapter.lineEnd ||
        chapter.sourceRef?.chapter !== expectedChapter.title) {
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
      if (!ref || !expectedSource || ref.volumeId !== expectedSource.volumeId ||
          ref.path !== expectedSource.path || ref.expectedBlobSha !== expectedSource.expectedBlobSha ||
          ref.chapter !== chapter.title ||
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
      approvedNarrativeFindings: (chapter.narrativeFindings || []).filter((finding) => finding.humanReviewStatus === "APPROVED").length,
      pendingNarrativeFindings: (chapter.narrativeFindings || []).filter((finding) => finding.humanReviewStatus !== "APPROVED").length,
      entityCandidates: (chapter.entityCandidates || []).length,
      integratedAssertions: (chapter.canonAssertions || []).length,
      sourceReviewComplete: segments.length > 0 &&
        segments.every((segment) => segment.reviewStatus === "SOURCE_REVIEW_COMPLETE") &&
        (chapter.narrativeFindings || []).every((finding) => finding.sourceReviewStatus === "SOURCE_BACKED"),
      narrativeReviewComplete: segments.length > 0 &&
        segments.every((segment) => segment.humanReviewStatus === "APPROVED") &&
        (chapter.narrativeFindings || []).every((finding) => finding.humanReviewStatus === "APPROVED"),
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

  function inspectAllChapters(volumeId) {
    return getChapterReviews(volumeId).map((chapter) => inspectChapter(chapter));
  }

  return Object.freeze({
    getSource: (volumeId = "v03") => clone(SOURCES[volumeId] || null),
    getChapterReview,
    getChapterReviews,
    inspectChapter,
    inspectLedger,
    inspectAllChapters
  });
});
