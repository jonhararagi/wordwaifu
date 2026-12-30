(function(global){
"use strict";
const PAGE=120;
const V=Object.freeze([
{id:"v01",label:"Volumen 01 · Historia principal",path:"lore/danmachi/volumes/main/Volumen [01] • DanMachi.md",bytes:4035130,sha:"d2b3306b1661584d9a42d651f57dca8a6814b20b"},
{id:"v02",label:"Volumen 02 · Historia principal",path:"lore/danmachi/volumes/main/Volumen [02] • DanMachi.md",bytes:7600599,sha:"9b884520a3b5aa30d25b8b2dfc8721d54b52464e"},
{id:"v03",label:"Volumen 03 · Historia principal",path:"lore/danmachi/volumes/main/Volumen [03] • DanMachi.md",bytes:7024658,sha:"574be0e9d7009a5ec4af26ce55dc31d071f3a620"},
{id:"v04",label:"Volumen 04 · Historia principal",path:"lore/danmachi/volumes/main/Volumen [04] • DanMachi.md",bytes:4594251,sha:"5068001027434fde88a3973f458c8f7e4550698d"},
{id:"v05",label:"Volumen 05 · Historia principal",path:"lore/danmachi/volumes/main/Volumen [05] • DanMachi.md",bytes:7293882,sha:"709c73c30f9960378659f7102a5d6d7282d7ac3a"}
]);
function getRequestUrl(path){if(!V.some(v=>v.path===path))throw Error("Solo se admiten los cinco Markdown principales.");return "./"+path.split("/").map(encodeURIComponent).join("/");}
function getVolumes(){return V.map(v=>({...v}));}
function parseDocument(raw){
 if(typeof raw!=="string")throw TypeError("El volumen debe ser texto Markdown.");let images=0;
 const text=raw.replace(/!\[[^\]]*\]\(\s*data:image\/[a-z0-9.+-]+;base64,[\s\S]*?\)/gi,()=>{images++;return "[Imagen Base64 omitida en la vista; archivo original intacto]";});
 const lines=text.split(/\r?\n/),headings=[];lines.forEach((line,i)=>{const m=line.match(/^\s{0,3}(#{1,4})\s+(.+?)\s*#*\s*$/);if(m)headings.push({level:m[1].length,title:m[2].trim(),line:i+1});});
 return {lines,headings,images,lineCount:lines.length};
}
function normalize(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}
function findMatches(doc,q,limit){const term=normalize(q),matches=[];let total=0;if(!doc||!term)return {total,matches};doc.lines.forEach((line,i)=>{if(normalize(line).includes(term)){total++;if(matches.length<(limit||60))matches.push({line:i+1,text:line.slice(0,250)});}});return {total,matches};}
function getPage(doc,index,size){const n=size||PAGE,lines=doc&&doc.lines||[],pages=Math.max(1,Math.ceil(lines.length/n)),i=Math.max(0,Math.min(pages-1,index||0)),start=i*n;return {index:i,pages,start:start+1,end:Math.min(start+n,lines.length),lines:lines.slice(start,start+n)};}
let mounted=null;
function mount(options){
 const root=options&&options.root;if(!root)return null;if(root.dataset.volumeReaderMounted)return mounted;root.dataset.volumeReaderMounted="1";
 root.innerHTML=[
 '<div class="volume-library-shell"><header class="volume-library-heading"><div><p class="eyebrow">WORDWAIFU · BIBLIOTECA DE FUENTES</p><h2>Volúmenes Markdown</h2><p>Lectura de solo lectura de los cinco archivos principales.</p></div><span>5 archivos · carga por demanda</span></header>',
 '<section class="volume-library-controls"><label>Volumen<select data-role="volume" aria-label="Elegir volumen"></select></label><label>Capítulo o sección<select data-role="heading" disabled><option>Esperando volumen…</option></select></label><label>Buscar<input data-role="query" type="search" placeholder="Palabra, nombre o frase…"></label><button class="outline-button" data-role="search">Buscar</button></section>',
 '<p id="volume-library-status" class="volume-library-status" data-state="idle" role="status" aria-live="polite">Elegí un volumen para cargar el Markdown original.</p>',
 '<div class="volume-library-layout"><aside class="volume-library-results"><strong>Coincidencias · <span data-role="count">0</span></strong><div data-role="results">Los resultados aparecerán acá.</div></aside><section class="volume-reader"><header><strong data-role="title">Sin volumen cargado</strong><small data-role="meta"></small></header><pre data-role="content" tabindex="0">El contenido se carga al abrir la biblioteca.</pre><footer><button class="outline-button" data-role="prev" disabled>← Anterior</button><span data-role="page">Página 0</span><button class="outline-button" data-role="next" disabled>Siguiente →</button></footer></section></div>',
 '<section class="narrative-extraction-audit" aria-labelledby="narrative-extraction-title"><h3 id="narrative-extraction-title">Inventario narrativo · DMR-065 / DMR-066</h3><p>Inventario estructural verificable del Volumen 01 y de los volúmenes 03–05. El Volumen 02 conserva su expediente DMR-063. Los nombres detectados son candidatos, no canon confirmado.</p><button class="outline-button" type="button" data-role="extract-audit">Generar inventario verificable</button><p class="volume-library-status" data-role="extract-status" role="status" aria-live="polite">Pendiente · requiere verificar cuatro Git blob SHA.</p><div data-role="extract-results" aria-live="polite"></div></section><section class="narrative-extraction-audit" aria-labelledby="chapter-review-title"><h3 id="chapter-review-title">Reconstrucción documental · Volumen 01 y volúmenes 03–04</h3><p>Unidades revisadas por bloques, con referencias a los Markdown originales. La revisión de fuente no equivale a aprobación humana ni crea canon automáticamente.</p><p data-role="chapter-review-status" class="volume-library-status" role="status" aria-live="polite">Cargando registro de revisión…</p><div data-role="chapter-review-results"></div></section><p class="volume-library-note">El visor usa textContent y no ejecuta HTML. Las imágenes Base64 solo se ocultan en esta vista; los Markdown originales no se modifican.</p></div>'
 ].join("");
 const $=s=>root.querySelector(s),select=$('[data-role="volume"]'),heading=$('[data-role="heading"]'),query=$('[data-role="query"]'),results=$('[data-role="results"]'),count=$('[data-role="count"]'),content=$('[data-role="content"]'),status=$("#volume-library-status"),title=$('[data-role="title"]'),meta=$('[data-role="meta"]'),pageLabel=$('[data-role="page"]'),prev=$('[data-role="prev"]'),next=$('[data-role="next"]');
 V.forEach(v=>{const o=document.createElement("option");o.value=v.id;o.textContent=v.label;select.appendChild(o);});
 let doc=null,volume=null,page=0,seq=0;
 function draw(){const p=getPage(doc,page,PAGE);content.textContent=p.lines.join("\n");pageLabel.textContent="Página "+(p.index+1)+" de "+p.pages+" · líneas "+p.start+"–"+p.end;prev.disabled=p.index===0;next.disabled=p.index===p.pages-1;}
 function jump(line){page=Math.floor((line-1)/PAGE);draw();let n=-1;doc.headings.forEach((h,i)=>{if(h.line<=line)n=i;});heading.value=n<0?"":String(n);content.focus({preventScroll:true});}
 async function load(id){const v=V.find(x=>x.id===id);if(!v||volume&&volume.id===id&&doc)return;const token=++seq;doc=null;volume=null;status.dataset.state="loading";status.textContent="Cargando "+v.label+"…";content.textContent="Cargando Markdown…";title.textContent=v.label;
 try{const response=await global.fetch(getRequestUrl(v.path),{cache:"no-store"});if(!response.ok)throw Error("HTTP "+response.status);const raw=await response.text(),parsed=parseDocument(raw);if(token!==seq)return;doc=parsed;volume=v;page=0;heading.replaceChildren();const first=document.createElement("option");first.value="";first.textContent="Ir a una sección…";heading.appendChild(first);parsed.headings.forEach((h,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=h.title+" · línea "+h.line;heading.appendChild(o);});heading.disabled=!parsed.headings.length;draw();query.value="";results.textContent="Sin búsqueda";count.textContent="0";meta.textContent=parsed.lineCount.toLocaleString("es-AR")+" líneas · "+(v.bytes/1048576).toFixed(1)+" MB · SHA "+v.sha.slice(0,8);status.dataset.state="ready";status.dataset.volumeId=v.id;status.textContent=v.label+" listo · Markdown original"+(parsed.images?" · "+parsed.images+" imagen(es) omitida(s) de la vista":"");}
 catch(e){if(token!==seq)return;status.dataset.state="error";status.textContent="No se pudo cargar "+v.label+": "+e.message;content.textContent="Revisá el preview local y la disponibilidad del Markdown.";}
 }
 function search(){if(!doc)return;const report=findMatches(doc,query.value,80);count.textContent=String(report.total);results.replaceChildren();if(!report.total){results.textContent="Sin coincidencias.";return;}report.matches.forEach(m=>{const b=document.createElement("button");b.type="button";b.className="volume-search-result";b.dataset.line=String(m.line);b.textContent="Línea "+m.line+" · "+m.text;results.appendChild(b);});}
 const extractButton=root.querySelector('[data-role="extract-audit"]'),extractStatus=root.querySelector('[data-role="extract-status"]'),extractResults=root.querySelector('[data-role="extract-results"]');const chapterReviewStatus=root.querySelector('[data-role="chapter-review-status"]'),chapterReviewResults=root.querySelector('[data-role="chapter-review-results"]');if(global.WordWaifuNarrativeReviewLedger&&chapterReviewStatus&&chapterReviewResults){
  const reviewApi=global.WordWaifuNarrativeReviewLedger;
  const reviewVolumes=["v01","v03","v04"];
  const chapters=typeof reviewApi.getChapterReviews==="function"
    ? reviewVolumes.flatMap(volumeId=>reviewApi.getChapterReviews(volumeId))
    : reviewVolumes.flatMap(volumeId=>[reviewApi.getChapterReview(volumeId,1)].filter(Boolean));
  const labelForUnit=chapter=>chapter.unitType==="prologue"?"Prólogo":chapter.unitType==="epilogue"?"Epílogo":chapter.unitType==="short-story"?"Historia corta "+String(chapter.unitNumber||0).padStart(2,"0"):"Capítulo "+String(chapter.chapterNumber).padStart(2,"0");
  chapterReviewResults.replaceChildren();
  chapterReviewStatus.textContent=chapters.map(chapter=>{
    const audit=reviewApi.inspectChapter(chapter);

    return audit.valid
      ? chapter.volumeId.toUpperCase()+" · "+labelForUnit(chapter)+" · revisión de fuente "+audit.sourceReviewedSegments+"/"+audit.segmentCount+" segmentos · "+audit.sourceBackedFindings+"/"+chapter.narrativeFindings.length+" hallazgos respaldados · aprobación humana pendiente · "+audit.integratedAssertions+" afirmaciones integradas."
      : labelForUnit(chapter)+" · registro inválido: "+audit.issues.join(", ");
  }).join(" | ");
  chapters.forEach(chapter=>{
    const summary=root.ownerDocument.createElement("p");
    summary.textContent=chapter.title+" · líneas "+chapter.lineStart+"–"+chapter.lineEnd+" · "+chapter.segments.length+" segmentos · "+chapter.narrativeFindings.length+" hallazgos pendientes de aprobación humana · "+chapter.entityCandidates.length+" candidatos de entidades.";
    chapterReviewResults.appendChild(summary);
    chapter.segments.forEach(segment=>{
      const item=root.ownerDocument.createElement("article");
      const button=root.ownerDocument.createElement("button");
      const description=root.ownerDocument.createElement("p");
      button.type="button";
      button.className="outline-button";
      button.dataset.reviewVolume=chapter.volumeId;
      button.dataset.reviewLine=String(segment.lineStart);
      button.textContent=chapter.volumeId.toUpperCase()+" · "+labelForUnit(chapter)+" · "+segment.label+" · líneas "+segment.lineStart+"–"+segment.lineEnd;
      description.textContent=segment.summary;
      item.append(button,description);
      chapterReviewResults.appendChild(item);
    });
  });
  chapterReviewResults.addEventListener("click",event=>{
    const button=event.target.closest("button[data-review-volume][data-review-line]");
    if(!button||!chapterReviewResults.contains(button))return;
    const view=root.ownerDocument.defaultView;
    root.dispatchEvent(new view.CustomEvent("wordwaifu:open-source",{
      detail:{volumeId:button.dataset.reviewVolume,line:Number(button.dataset.reviewLine)}
    }));
  });
}if(extractButton&&global.WordWaifuNarrativeExtraction){extractButton.addEventListener("click",async()=>{extractButton.disabled=true;extractResults.replaceChildren();extractStatus.textContent="Verificando SHA y analizando los volúmenes 01, 03, 04 y 05 secuencialmente…";try{const report=await global.WordWaifuNarrativeExtraction.analyzeAll();extractStatus.textContent=report.complete?"Inventario generado · "+report.volumesVerified+"/"+report.volumesRequested+" fuentes verificadas.":"Inventario parcial · "+report.volumesVerified+"/"+report.volumesRequested+" fuentes verificadas; revisá los errores.";const summary=document.createElement("p");summary.textContent=report.totals.units+" unidades · "+report.totals.words.toLocaleString("es-AR")+" palabras aproximadas · "+report.totals.candidates+" candidatos pendientes · "+report.totals.images+" imágenes Base64 detectadas.";extractResults.appendChild(summary);report.reports.forEach(item=>{const section=document.createElement("section"),heading=document.createElement("h4"),list=document.createElement("ul");heading.textContent=item.volumeId+" · "+item.unitCount+" unidades · "+item.totals.words.toLocaleString("es-AR")+" palabras";item.units.forEach(unit=>{const li=document.createElement("li");li.textContent=unit.title+" · líneas "+unit.lineStart+"–"+unit.lineEnd+" · "+unit.candidateCount+" candidatos · revisión humana pendiente";list.appendChild(li);});section.append(heading,list);extractResults.appendChild(section);});report.errors.forEach(error=>{const p=document.createElement("p");p.textContent=error.volumeId+": "+error.message;extractResults.appendChild(p);});const note=document.createElement("p");note.textContent=report.warning;extractResults.appendChild(note);}catch(error){extractStatus.textContent="No se pudo generar el inventario: "+String(error.message||error);}finally{extractButton.disabled=false;}});}select.addEventListener("change",()=>load(select.value));heading.addEventListener("change",()=>{const h=doc&&doc.headings[Number(heading.value)];if(h)jump(h.line);});$('[data-role="search"]').addEventListener("click",search);query.addEventListener("keydown",e=>{if(e.key==="Enter")search();});prev.addEventListener("click",()=>{if(page>0){page--;draw();}});next.addEventListener("click",()=>{if(doc&&page<Math.ceil(doc.lineCount/PAGE)-1){page++;draw();}});root.addEventListener("click",e=>{const b=e.target.closest("button[data-line]");if(b&&root.contains(b))jump(Number(b.dataset.line));});
 root.addEventListener("wordwaifu:open-source",async event=>{const detail=event.detail||{};if(!V.some(item=>item.id===detail.volumeId)||!Number.isInteger(detail.line)||detail.line<1)return;select.value=detail.volumeId;await load(detail.volumeId);if(doc&&volume&&volume.id===detail.volumeId&&detail.line<=doc.lineCount)jump(detail.line);});
 mounted={activate:()=>load(select.value)};if(global.WordWaifuNarrativeIndex)global.WordWaifuNarrativeIndex.mount(root);return mounted;
}
function activate(){return mounted?mounted.activate():Promise.resolve();}
const api={volumes:V,getVolumes,getRequestUrl,parseDocument,normalize,findMatches,getPage,mount,activate};global.WordWaifuVolumeLibrary=api;if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
