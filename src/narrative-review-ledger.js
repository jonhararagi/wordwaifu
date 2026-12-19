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
      { id: "v03-ch02-entity-dungeon", name: "Calabozo · pisos 10 y 17", category: "location-candidate", sourceRef: sourceRef(1580, 1595, "Piso 17 y exploración de Ottar", CHAPTER_02_TITLE) },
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

  const CHAPTERS = new Map([
    ["v03:1", CHAPTER],
    ["v03:2", CHAPTER_02]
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
    if (chapter.volumeId !== SOURCE.volumeId || chapter.sourceRef?.path !== SOURCE.path ||
        chapter.sourceRef?.expectedBlobSha !== SOURCE.expectedBlobSha) {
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
      if (!ref || ref.volumeId !== SOURCE.volumeId || ref.path !== SOURCE.path ||
          ref.expectedBlobSha !== SOURCE.expectedBlobSha || ref.chapter !== chapter.title ||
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
    getSource: () => clone(SOURCE),
    getChapterReview,
    getChapterReviews,
    inspectChapter,
    inspectLedger,
    inspectAllChapters
  });
});
