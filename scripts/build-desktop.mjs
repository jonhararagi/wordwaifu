import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const dist=path.join(root,"desktop-dist");
const require=createRequire(import.meta.url);
const library=require("../src/volume-library.js");
function fail(message){throw new Error("[desktop-package] "+message);}
function sha(buffer){const header=Buffer.from("blob "+buffer.length+"\0","utf8");return createHash("sha1").update(Buffer.concat([header,buffer])).digest("hex");}
async function copy(relative){const from=path.join(root,relative),to=path.join(dist,relative);await fs.mkdir(path.dirname(to),{recursive:true});await fs.copyFile(from,to);}
async function walk(dir,prefix=""){const out=[];for(const entry of await fs.readdir(dir,{withFileTypes:true})){const rel=path.posix.join(prefix,entry.name);if(entry.isDirectory())out.push(...await walk(path.join(dir,entry.name),rel));else if(entry.isFile())out.push(rel);else fail("entrada no regular: "+rel);}return out;}
const html=await fs.readFile(path.join(root,"index.html"),"utf8");
const scripts=[...html.matchAll(/<script\b[^>]*\bsrc=["']\.\/([^"']+)["'][^>]*>/gi)].map(m=>m[1]);
const styles=[...html.matchAll(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']\.\/([^"']+)["'][^>]*>/gi)].map(m=>m[1]);
if(scripts[0]!=="src/offline-runtime.js")fail("offline-runtime.js debe ejecutarse primero.");
if(!styles.includes("src/styles.css"))fail("falta styles.css.");
await fs.rm(dist,{recursive:true,force:true});await fs.mkdir(dist,{recursive:true});await copy("index.html");
for(const rel of [...scripts,...styles]){try{await fs.access(path.join(root,rel));}catch{fail("recurso local inexistente: "+rel);}await copy(rel);}
await fs.cp(path.join(root,"assets"),path.join(dist,"assets"),{recursive:true,force:true});
await copy("data/catalog/mythic-arsenal.json");
const volumes=library.getVolumes();if(volumes.length!==5||volumes.map(v=>v.id).join(",")!=="v01,v02,v03,v04,v05")fail("manifiesto de cinco volúmenes inválido.");
const included=[];
for(const volume of volumes){
 const bytes=await fs.readFile(path.join(root,volume.path)),actual=sha(bytes);
 if(bytes.length!==volume.bytes)fail(volume.id+": tamaño distinto del manifiesto.");
 if(actual!==volume.sha)fail(volume.id+": Git blob SHA incorrecto; build cancelado.");
 await copy(volume.path);included.push({id:volume.id,path:volume.path,bytes:bytes.length,gitBlobSha:actual});
}
const packageFiles=await walk(dist),markdown=packageFiles.filter(p=>p.toLowerCase().endsWith(".md")).sort(),expected=volumes.map(v=>v.path).sort();
if(JSON.stringify(markdown)!==JSON.stringify(expected))fail("el paquete solo puede incluir los cinco Markdown primarios. Encontrados: "+markdown.join(", "));
if(packageFiles.some(p=>/\.(pdf|epub)$/i.test(p)))fail("no se admiten PDF/EPUB.");
await fs.writeFile(path.join(dist,"desktop-package.json"),JSON.stringify({product:"WordWaifu Desktop",runtime:"offline-only",networkPolicy:"same-origin-only",primaryNarrativeSources:included},null,2)+"\n");
console.log("PASS desktop package: "+scripts.length+" scripts, local assets, local mythic JSON, exactly five SHA-verified primary Markdown volumes.");
for(const item of included)console.log("  "+item.id+" "+item.gitBlobSha+" "+item.bytes+" bytes");