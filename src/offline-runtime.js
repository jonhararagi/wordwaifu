(function(root,factory){
"use strict";
const api=factory();
if(typeof module==="object"&&module.exports)module.exports=api;
if(root)root.WordWaifuOfflineRuntime=api;
if(root&&root.document&&root.WORDWAIFU_DESKTOP_BUILD)api.install(root);
})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function resolveUrl(value,location,URLType){const candidate=value&&typeof value==="object"&&"url"in value?value.url:value;return new URLType(String(candidate),location.href);}
function createGuardedFetch(nativeFetch,location,URLType){
 if(typeof nativeFetch!=="function")throw new TypeError("fetch no está disponible.");
 const Url=URLType||URL;
 return function(input,init){
  let target;try{target=resolveUrl(input,location,Url);}catch(error){return Promise.reject(error);}
  if(target.protocol!=="blob:"&&target.protocol!=="data:"&&target.origin!==location.origin)
   return Promise.reject(new TypeError("WordWaifu Desktop está sin conexión: se bloqueó una solicitud fuera de los archivos locales."));
  return nativeFetch.call(this,input,init);
 };
}
function isExternalUrl(value,location,URLType){
 let target;try{target=resolveUrl(value,location,URLType||URL);}catch(_){return true;}
 if(["blob:","data:","mailto:"].includes(target.protocol))return false;
 return target.origin!==location.origin;
}
function install(target){
 if(!target||!target.document||!target.location)return false;
 if(target.WORDWAIFU_OFFLINE_RUNTIME_INSTALLED)return true;
 target.WORDWAIFU_DESKTOP_OFFLINE=true;target.WORDWAIFU_RUNTIME_MODE="desktop-offline";target.WORDWAIFU_OFFLINE_RUNTIME_INSTALLED=true;
 if(typeof target.fetch==="function")target.fetch=createGuardedFetch(target.fetch,target.location,target.URL||URL);
 const xhr=target.XMLHttpRequest;
 if(xhr&&xhr.prototype&&typeof xhr.prototype.open==="function"&&!xhr.prototype.__wordWaifuOfflineGuard){
  const original=xhr.prototype.open;
  xhr.prototype.open=function(method,url){if(isExternalUrl(url,target.location,target.URL||URL))throw new TypeError("WordWaifu Desktop bloqueó una conexión externa.");return original.apply(this,arguments);};
  xhr.prototype.__wordWaifuOfflineGuard=true;
 }
 function notice(){const pill=target.document.querySelector(".offline-pill");if(pill){pill.textContent="Escritorio · sin conexión";pill.title="WordWaifu no abre sitios externos ni realiza conexiones de red.";pill.setAttribute("aria-label",pill.title);}}
 if(typeof target.open==="function")target.open=function(){notice();return null;};
 const doc=target.document;doc.documentElement.dataset.runtime="desktop-offline";
 doc.addEventListener("click",event=>{
  const anchor=event.target&&event.target.closest?event.target.closest("a[href]"):null;
  if(anchor&&isExternalUrl(anchor.href||anchor.getAttribute("href"),target.location,target.URL||URL)){event.preventDefault();event.stopImmediatePropagation();notice();}
 },true);
 function shell(){
  const legacy=doc.querySelector('.nav-item[data-view="lore"]');if(legacy)legacy.hidden=true;
  const legacyView=doc.querySelector("#lore-view");if(legacyView)legacyView.hidden=true;
  const web=doc.querySelector("#lore-web-search-button");if(web)web.hidden=true;
  const sourceDirectory=doc.querySelector("#lore-source-directory");if(sourceDirectory)sourceDirectory.hidden=true;
  const volume=doc.querySelector('.nav-item[data-view="volumes"]');if(volume)volume.textContent="▤ Cerebro documental · 5 MD";
  const footer=doc.querySelector(".sidebar-foot");if(footer)footer.textContent="APLICACIÓN DE ESCRITORIO · TODO LOCAL";
  const pill=doc.querySelector(".offline-pill");if(pill){pill.textContent="Escritorio · sin conexión";pill.title="Documentos y proyectos se almacenan localmente en esta PC.";}
  const copy=doc.querySelector(".offline-card small");if(copy)copy.textContent="Sin web, APIs ni servicios remotos";
  doc.title="WordWaifu · Escritorio offline";
 }
 if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",shell,{once:true});else shell();
 return true;
}
return Object.freeze({createGuardedFetch,isExternalUrl,install});
});