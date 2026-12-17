const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),{execFileSync}=require("node:child_process");
const root=path.resolve(__dirname,"..");execFileSync(process.execPath,[path.join(root,"scripts/build-desktop.mjs")],{cwd:root,stdio:"inherit"});
const dist=path.join(root,"desktop-dist"),html=fs.readFileSync(path.join(dist,"index.html"),"utf8"),volumes=require("../src/volume-library.js").getVolumes();
const scripts=[...html.matchAll(/<script\b[^>]*\bsrc=["']\.\/([^"']+)["']/gi)].map(m=>m[1]),styles=[...html.matchAll(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']\.\/([^"']+)["']/gi)].map(m=>m[1]);
assert.equal(scripts[0],"src/offline-runtime.js");
for(const p of [...scripts,...styles])assert.ok(fs.existsSync(path.join(dist,p)),"recurso faltante: "+p);
assert.ok(fs.existsSync(path.join(dist,"assets")));assert.ok(fs.existsSync(path.join(dist,"data/catalog/mythic-arsenal.json")));
function walk(dir,prefix=""){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const rel=path.posix.join(prefix,e.name);return e.isDirectory()?walk(path.join(dir,e.name),rel):[rel];});}
const all=walk(dist),md=all.filter(p=>p.toLowerCase().endsWith(".md")).sort();
assert.deepEqual(md,volumes.map(v=>v.path).sort());assert.ok(!all.some(p=>/research|\/characters\/|catalog\.json|timeline\/|\.pdf$/i.test(p)));
const manifest=JSON.parse(fs.readFileSync(path.join(dist,"desktop-package.json"),"utf8"));assert.equal(manifest.runtime,"offline-only");assert.equal(manifest.primaryNarrativeSources.length,5);
const config=JSON.parse(fs.readFileSync(path.join(root,"src-tauri/tauri.conf.json"),"utf8"));
assert.ok(config.security.csp.includes("connect-src 'self'"));assert.ok(!/connect-src[^;]*(https?:|wss?:)/i.test(config.security.csp));assert.equal(config.build.frontendDist,"../desktop-dist");
const runtime=require("../src/offline-runtime.js"),calls=[],origin="https://tauri.localhost",location={href:origin+"/index.html",origin};
const guarded=runtime.createGuardedFetch(input=>{calls.push(String(input));return Promise.resolve("local");},location,URL);
(async()=>{assert.equal(await guarded("./src/app.js"),"local");await assert.rejects(guarded("https://example.com/x"),/se bloqueó una solicitud fuera de los archivos locales/);assert.equal(calls.length,1);assert.equal(runtime.isExternalUrl("https://example.com",location,URL),true);assert.equal(runtime.isExternalUrl("./lore/a.md",location,URL),false);
const timeline=fs.readFileSync(path.join(root,"src/danmachi-timeline.js"),"utf8");assert.ok(timeline.includes("!root.WORDWAIFU_DESKTOP_OFFLINE"));const app=fs.readFileSync(path.join(root,"src/app.js"),"utf8");assert.ok(app.includes("openPrimarySourceSearch"));console.log("PASS desktop offline policy: local resources only, cross-origin fetch rejected, auxiliary lore excluded.");})().catch(error=>{console.error(error);process.exitCode=1;});