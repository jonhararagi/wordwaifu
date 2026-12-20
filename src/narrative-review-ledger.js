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

  const CHAPTERS = new Map([
    ["v03:1", CHAPTER],
    ["v03:2", CHAPTER_02],
    ["v03:3", CHAPTER_03],
    ["v03:4", CHAPTER_04],
    ["v03:5", CHAPTER_05],
    ["v04:1", CHAPTER_01_V04],
    ["v04:2", CHAPTER_02_V04]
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
