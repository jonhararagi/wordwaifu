const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
execFileSync(process.execPath, [path.join(root, "scripts/build-desktop.mjs")], { cwd: root, stdio: "inherit" });

const dist = path.join(root, "desktop-dist");
const html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const sourceHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const volumes = require("../src/volume-library.js").getVolumes();
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']\.\/([^"']+)["']/gi)].map(match => match[1]);
const styles = [...html.matchAll(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']\.\/([^"']+)["']/gi)].map(match => match[1]);

assert.equal(scripts[0], "src/desktop-entry.js");
assert.equal(scripts[1], "src/offline-runtime.js");
assert.ok(!sourceHtml.includes("./src/offline-runtime.js"), "normal preview must not activate the desktop runtime");

for (const relativePath of [...scripts, ...styles]) {
  assert.ok(fs.existsSync(path.join(dist, relativePath)), "recurso faltante: " + relativePath);
}
assert.ok(fs.existsSync(path.join(dist, "assets")));
assert.ok(fs.existsSync(path.join(dist, "data/catalog/mythic-arsenal.json")));

const desktopEntry = fs.readFileSync(path.join(dist, "src/desktop-entry.js"), "utf8");
const desktopContext = {};
vm.runInNewContext(desktopEntry, desktopContext);
assert.equal(desktopContext.WORDWAIFU_DESKTOP_BUILD, true, "desktop-only marker is enabled in the packaged app");

function walk(directory, prefix = "") {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const relative = path.posix.join(prefix, entry.name);
    return entry.isDirectory() ? walk(path.join(directory, entry.name), relative) : [relative];
  });
}

const packageFiles = walk(dist);
const markdownFiles = packageFiles.filter(file => file.toLowerCase().endsWith(".md")).sort();
assert.deepEqual(markdownFiles, volumes.map(volume => volume.path).sort(), "only the five primary Markdown sources may ship");
assert.ok(!packageFiles.some(file => /research|\/characters\/|catalog\.json|timeline\/|\.pdf$|\.epub$/i.test(file)));

const bundledManifest = JSON.parse(fs.readFileSync(path.join(dist, "desktop-package.json"), "utf8"));
assert.equal(bundledManifest.runtime, "offline-only");
assert.equal(bundledManifest.primaryNarrativeSources.length, 5);

const config = JSON.parse(fs.readFileSync(path.join(root, "src-tauri/tauri.conf.json"), "utf8"));
assert.ok(config.app.security.csp.includes("connect-src 'self'"));
assert.ok(!/connect-src[^;]*(https?:|wss?:)/i.test(config.app.security.csp));
assert.equal(config.build.frontendDist, "../desktop-dist");
assert.equal(config.build.beforeBuildCommand, "node scripts/build-desktop.mjs");
assert.ok(fs.existsSync(path.join(root, "scripts/build-desktop.mjs")));

const runtime = require("../src/offline-runtime.js");
const calls = [];
const origin = "https://tauri.localhost";
const location = { href: origin + "/index.html", origin };
const guardedFetch = runtime.createGuardedFetch(input => {
  calls.push(String(input));
  return Promise.resolve("local-resource");
}, location, URL);

(async () => {
  assert.equal(await guardedFetch("./src/app.js"), "local-resource");
  assert.equal(calls.length, 1);
  await assert.rejects(
    guardedFetch("https://example.com/lore.md"),
    /se bloqueó una solicitud fuera de los archivos locales/
  );
  assert.equal(calls.length, 1);
  assert.equal(runtime.isExternalUrl("https://example.com", location, URL), true);
  assert.equal(runtime.isExternalUrl("./lore/local.md", location, URL), false);

  const timeline = fs.readFileSync(path.join(root, "src/danmachi-timeline.js"), "utf8");
  assert.ok(timeline.includes("globalThis.WORDWAIFU_DESKTOP_OFFLINE"));
  const app = fs.readFileSync(path.join(root, "src/app.js"), "utf8");
  assert.ok(app.includes("openPrimarySourceSearch"));
  console.log("PASS desktop offline policy: Tauri-only activation, preview preserved, local resources allowed, external fetch rejected.");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
