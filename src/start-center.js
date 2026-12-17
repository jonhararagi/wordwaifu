(function(global){
"use strict";
let instance=null;
function refresh(project){
 if(!instance)return;const r=instance.root,p=project||{},info=p.project||{},count=k=>Array.isArray(p[k])?p[k].length:0;
 r.querySelector('[data-role="project-name"]').textContent=info.name||"Sin proyecto activo";
 r.querySelector('[data-role="project-id"]').textContent=info.id?"ID · "+info.id:"";
 ["characters","locations","events","stories"].forEach(k=>{const n=count(k);r.querySelector('[data-role="'+k+'"]').textContent=String(n);const s=r.querySelector('[data-role="'+k+'-step"]');if(s){s.textContent=n?n+" registros":"Sin registros todavía";s.closest(".start-center-step").classList.toggle("is-complete",n>0);}});
 r.querySelector('[data-role="demo-note"]').hidden=info.id!=="project-asteria";
}
function mount(options){
 const c=options||{},root=c.root;if(!root)return null;if(root.dataset.startCenterMounted)return instance;root.dataset.startCenterMounted="1";
 root.innerHTML=[
 '<div class="start-center-shell"><section class="start-center-hero"><div class="start-center-hero-copy"><p class="eyebrow">WORDWAIFU · WORLD & STORY FOUNDRY</p><h2>Tu universo empieza acá.</h2><p>Un recorrido para diseñar el mundo, registrar personajes, conectar acontecimientos y construir una historia.</p><div class="start-center-actions"><button class="primary-button" data-start-action="create">＋ Crear universo</button><button class="outline-button" data-start-action="manage">Abrir o recuperar proyecto</button></div></div>',
 '<aside class="start-center-project"><p class="eyebrow">PROYECTO ACTIVO</p><h3 data-role="project-name">Cargando…</h3><small data-role="project-id"></small><div class="start-center-metrics"><div><strong data-role="characters">0</strong><span>Personajes</span></div><div><strong data-role="locations">0</strong><span>Lugares</span></div><div><strong data-role="events">0</strong><span>Acontecimientos</span></div><div><strong data-role="stories">0</strong><span>Historias</span></div></div><p data-role="demo-note" hidden>Demostración original: Las Crónicas de Asteria. No es lore de DanMachi.</p><button class="start-center-link" data-start-action="atlas">Continuar en Atlas ↗</button></aside></section>',
 '<section class="start-center-workflow"><header><div><p class="eyebrow">RECORRIDO RECOMENDADO</p><h2>De la idea a la novela</h2></div><p>Entrá en cualquier etapa y volvé al mismo proyecto.</p></header><div class="start-center-steps">',
 '<button class="start-center-step" data-start-action="create"><b>01</b><strong>Crear universo</strong><small>Iniciá un proyecto independiente.</small></button>',
 '<button class="start-center-step" data-start-view="characters"><b>02</b><strong>Personajes</strong><small>Construí el elenco y sus fichas.</small><em data-role="characters-step">Sin registros</em></button>',
 '<button class="start-center-step" data-start-view="places"><b>03</b><strong>Lugares</strong><small>Definí ciudades y regiones.</small><em data-role="locations-step">Sin registros</em></button>',
 '<button class="start-center-step" data-start-view="relationships"><b>04</b><strong>Relaciones</strong><small>Conectá personajes existentes.</small></button>',
 '<button class="start-center-step" data-start-view="timeline"><b>05</b><strong>Acontecimientos</strong><small>Ordená sucesos y fechas.</small><em data-role="events-step">Sin registros</em></button>',
 '<button class="start-center-step" data-start-view="atlas"><b>06</b><strong>Atlas</strong><small>Explorá el mundo conectado.</small></button>',
 '<button class="start-center-step" data-start-view="stories"><b>07</b><strong>Novela</strong><small>Construí premisas y capítulos.</small><em data-role="stories-step">Sin registros</em></button>',
 '<button class="start-center-step" data-start-view="commands"><b>08</b><strong>Continuidad</strong><small>Usá las comprobaciones locales.</small></button></div></section>',
 '<section class="start-center-library"><div><p class="eyebrow">FUENTE DOCUMENTAL</p><h3>Volúmenes Markdown</h3><p>Lectura directa de los cinco archivos originales, sin modificarlos.</p></div><button class="outline-button" data-start-action="volumes">Abrir biblioteca ↗</button></section>',
 '<p class="start-center-footnote">Usá el gestor de proyectos para abrir otro universo o recuperar una copia de la papelera.</p></div>'
 ].join("");
 root.addEventListener("click",e=>{const b=e.target.closest("button[data-start-action],button[data-start-view]");if(!b||!root.contains(b))return;const a=b.dataset.startAction;if(a==="create"&&c.createProject)c.createProject();else if(a==="manage"&&c.openProjects)c.openProjects();else if(a==="atlas"&&c.navigate)c.navigate("atlas");else if(a==="volumes"&&c.navigate)c.navigate("volumes");else if(b.dataset.startView&&c.navigate)c.navigate(b.dataset.startView);});
 instance={root};refresh(c.getProject?c.getProject():null);return instance;
}
global.WordWaifuStartCenter={mount,refresh};
})(window);
