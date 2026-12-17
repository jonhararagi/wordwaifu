(function (global) {
  "use strict";
  global.WordWaifuDemoProject = {
    schemaVersion: 1,
    project: { id: "project-asteria", name: "Las Crónicas de Asteria", description: "Universo de demostración original." },
    locations: [
      { id: "loc-asteria", name: "Asteria", type: "Ciudad capital", parentId: null, description: "Una capital levantada alrededor de un observatorio antiguo. Sus gremios comercian con mapas celestes y cristales de memoria.", tags: ["Capital", "Comercio", "Política"], population: "120.000 aprox.", government: "Consejo de Gremios", climate: "Templado", marker: [298, 158], characters: ["char-mira", "char-kael"], events: ["event-arrival", "event-alarm"] },
      { id: "loc-velado", name: "Bosque Velado", type: "Región natural", parentId: null, description: "Un bosque de árboles pálidos donde los senderos cambian después del anochecer. Los exploradores dejan cintas en las ramas para marcar rutas seguras.", tags: ["Bosque", "Ruinas", "Misterio"], population: "Asentamientos dispersos", government: "Sin gobierno único", climate: "Húmedo", marker: [170, 224], characters: ["char-sakura"], events: ["event-rupture"] },
      { id: "loc-azur", name: "Fortaleza Azur", type: "Fortaleza fronteriza", parentId: null, description: "Una fortaleza que vigila el paso montañoso. Sus campanas sirven como sistema de alarma para las aldeas de ambos lados de la cordillera.", tags: ["Militar", "Frontera", "Montaña"], population: "2.400 aprox.", government: "Guardia de la Cordillera", climate: "Frío", marker: [477, 143], characters: ["char-kael"], events: ["event-alarm"] },
      { id: "loc-umbria", name: "Puerto Umbría", type: "Ciudad portuaria", parentId: null, description: "Puerto comercial construido sobre terrazas de piedra negra. Sus capitanes conocen rutas marítimas que no aparecen en los mapas oficiales.", tags: ["Puerto", "Comercio", "Rumores"], population: "38.000 aprox.", government: "Liga Mercante", climate: "Costero", marker: [651, 351], characters: ["char-noa"], events: ["event-arrival"] },
      { id: "loc-lunaria", name: "Santuario Lunaria", type: "Santuario", parentId: null, description: "Un santuario aislado dedicado a conservar testimonios de acontecimientos que los reinos prefieren olvidar.", tags: ["Santuario", "Historia", "Archivo"], population: "Guardianes residentes", government: "Custodios de Lunaria", climate: "Montañoso", marker: [340, 424], characters: ["char-sakura"], events: ["event-rupture"] }
    ],
    characters: [
      { id: "char-mira", name: "Mira Solenne", age: 24, species: "Humana", role: "Cartógrafa", personality: ["Curiosa", "Observadora", "Terco optimismo"], description: "Cartógrafa que cree que todo territorio puede comprenderse si se escuchan las historias de quienes lo habitan.", motivation: "Completar un atlas que no oculte los caminos olvidados.", flaw: "Confía demasiado en sus propios mapas.", locationHistory: [{ locationId: "loc-asteria", from: "chapter1", to: "chapter5" }, { locationId: "loc-umbria", from: "chapter12", to: "now" }], relationships: ["char-kael"], status: "canon" },
      { id: "char-kael", name: "Kael Veyran", age: 31, species: "Humano", role: "Capitán de guardia", personality: ["Reservado", "Leal", "Pragmático"], description: "Capitán que carga con la responsabilidad de una frontera que nadie recuerda haber trazado.", motivation: "Evitar que una vieja guerra vuelva a empezar.", flaw: "Confunde la prudencia con el silencio.", locationHistory: [{ locationId: "loc-azur", from: "chapter1", to: "chapter5" }, { locationId: "loc-asteria", from: "chapter5", to: "now" }], relationships: ["char-mira"], status: "canon" },
      { id: "char-sakura", name: "Sakura Hinomoto", age: 22, species: "Elfa", role: "Exploradora de la Orden del Viento", personality: ["Orgullosa", "Disciplinada", "Autocrítica"], description: "Discípula de una orden legendaria. Sigue rastros que otros consideran simples supersticiones.", motivation: "Descubrir por qué su orden borró una ruta de sus propios archivos.", flaw: "Le cuesta admitir que necesita ayuda.", locationHistory: [{ locationId: "loc-velado", from: "chapter1", to: "chapter5" }, { locationId: "loc-lunaria", from: "chapter12", to: "now" }], relationships: [], status: "proposal" },
      { id: "char-noa", name: "Noa Brisamar", age: 27, species: "Humana", role: "Capitana mercante", personality: ["Ingeniosa", "Sociable", "Calculadora"], description: "Capitana mercante que recuerda cada deuda y cada favor, aunque finja no hacerlo.", motivation: "Comprar la libertad de su tripulación mediante un último gran contrato.", flaw: "Guarda información incluso cuando compartirla ayudaría.", locationHistory: [{ locationId: "loc-umbria", from: "chapter1", to: "now" }], relationships: [], status: "canon" }
    ],
    events: [
      { id: "event-arrival", title: "Llegada de los cartógrafos", position: "chapter1", description: "Mira llega a Asteria con un mapa que contradice las rutas oficiales.", locationIds: ["loc-asteria", "loc-umbria"], characterIds: ["char-mira", "char-noa"] },
      { id: "event-alarm", title: "Las campanas de Azur", position: "chapter5", description: "La fortaleza envía una señal que no figura en ningún protocolo vigente.", locationIds: ["loc-azur", "loc-asteria"], characterIds: ["char-kael", "char-mira"] },
      { id: "event-rupture", title: "La ruta borrada", position: "chapter12", description: "Sakura encuentra en Lunaria una copia de la ruta que su orden negó conocer.", locationIds: ["loc-lunaria", "loc-velado"], characterIds: ["char-sakura"] }
    ],
    organizations: [{
      id: "org-cartographers",
      name: "Archivo de Cartógrafos",
      organizationType: "Gremio de exploración",
      description: "Conserva mapas y testimonios de rutas olvidadas.",
      ideology: "Ningún mapa debe ocultar la historia de quienes lo recorren.",
      goals: ["Preservar rutas olvidadas", "Compartir atlas verificados"],
      leaderCharacterIds: ["char-mira"],
      memberCharacterIds: ["char-mira", "char-noa"],
      baseLocationId: "loc-asteria",
      history: "Nació para preservar rutas que los reinos dejaron de reconocer.",
      status: "canon"
    }],
    stories: [],
    settings: { time: "now" }
  };
})(window);
