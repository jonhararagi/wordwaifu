import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "desktop-dist");
const require = createRequire(import.meta.url);
const library = require("../src/volume-library.js");

function fail(message) {
  throw new Error("[desktop-package] " + message);
}

function gitBlobSha(bytes) {
  const header = Buffer.from("blob " + bytes.length + "\0", "utf8");
  return createHash("sha1").update(Buffer.concat([header, bytes])).digest("hex");
}

async function copyFile(relativePath) {
  const source = path.join(root, relativePath);
  const target = path.join(dist, relativePath);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.copyFile(source, target);
}

async function walk(directory, prefix = "") {
  const output = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const relative = path.posix.join(prefix, entry.name);
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...await walk(absolute, relative));
    else if (entry.isFile()) output.push(relative);
    else fail("entrada no regular: " + relative);
  }
  return output;
}

const sourceHtml = await fs.readFile(path.join(root, "index.html"), "utf8");
if (sourceHtml.includes("./src/offline-runtime.js") || sourceHtml.includes("./src/desktop-entry.js")) {
  fail("el modo escritorio no debe alterar el preview; sus scripts se inyectan solo en desktop-dist.");
}
const appBootstrap = '  <script src="./src/project-schema.js" defer></script>';
if (!sourceHtml.includes(appBootstrap)) fail("no se encontró el punto de inserción de scripts.");

const desktopBootstrap =
  '  <script src="./src/desktop-entry.js" defer></script>\n' +
  '  <script src="./src/offline-runtime.js" defer></script>\n';
const desktopHtml = sourceHtml.replace(appBootstrap, desktopBootstrap + appBootstrap);

const scripts = [...desktopHtml.matchAll(/<script\b[^>]*\bsrc=["']\.\/([^"']+)["'][^>]*>/gi)].map(match => match[1]);
const styles = [...desktopHtml.matchAll(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']\.\/([^"']+)["'][^>]*>/gi)].map(match => match[1]);

if (scripts[0] !== "src/desktop-entry.js" || scripts[1] !== "src/offline-runtime.js") {
  fail("desktop-entry.js y offline-runtime.js deben ejecutarse antes de todos los módulos.");
}
if (!styles.includes("src/styles.css")) fail("falta styles.css.");

await fs.rm(dist, { recursive: true, force: true });
await fs.mkdir(dist, { recursive: true });
await fs.writeFile(path.join(dist, "index.html"), desktopHtml, "utf8");

for (const relativePath of [...scripts, ...styles]) {
  try {
    await fs.access(path.join(root, relativePath));
  } catch {
    fail("recurso local inexistente: " + relativePath);
  }
  await copyFile(relativePath);
}

await fs.cp(path.join(root, "assets"), path.join(dist, "assets"), { recursive: true, force: true });
await copyFile("data/catalog/mythic-arsenal.json");

const volumes = library.getVolumes();
if (volumes.length !== 5 || volumes.map(volume => volume.id).join(",") !== "v01,v02,v03,v04,v05") {
  fail("manifiesto de cinco volúmenes inválido.");
}

const included = [];
for (const volume of volumes) {
  const workingCopy = await fs.readFile(path.join(root, volume.path));
  // Git stores the primary Markdown with LF. Windows checkouts can expose CRLF,
  // so canonicalize to the Git blob representation before hashing/copying.
  const canonicalBytes = Buffer.from(workingCopy.toString("utf8").replace(/\r\n/g, "\n"), "utf8");
  const actualSha = gitBlobSha(canonicalBytes);

  if (canonicalBytes.length !== volume.bytes) {
    fail(volume.id + ": tamaño Git distinto del manifiesto (esperado " + volume.bytes + ", recibido " + canonicalBytes.length + ").");
  }
  if (actualSha !== volume.sha) {
    fail(volume.id + ": Git blob SHA incorrecto; se cancela el empaquetado.");
  }

  const target = path.join(dist, volume.path);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, canonicalBytes);
  included.push({
    id: volume.id,
    path: volume.path,
    bytes: canonicalBytes.length,
    gitBlobSha: actualSha
  });
}

const packageFiles = await walk(dist);
const markdownFiles = packageFiles.filter(file => file.toLowerCase().endsWith(".md")).sort();
const expectedMarkdown = volumes.map(volume => volume.path).sort();
if (JSON.stringify(markdownFiles) !== JSON.stringify(expectedMarkdown)) {
  fail("el paquete debe incluir únicamente los cinco Markdown principales. Encontrados: " + markdownFiles.join(", "));
}
if (packageFiles.some(file => /\.(pdf|epub)$/i.test(file))) fail("no se admiten PDF/EPUB.");

await fs.writeFile(
  path.join(dist, "desktop-package.json"),
  JSON.stringify({
    product: "WordWaifu Desktop",
    runtime: "offline-only",
    networkPolicy: "same-origin-only",
    primaryNarrativeSources: included
  }, null, 2) + "\n",
  "utf8"
);

console.log("PASS desktop package: " + scripts.length + " scripts, local assets, local mythic JSON and exactly five SHA-verified primary Markdown volumes.");
for (const source of included) {
  console.log("  " + source.id + " " + source.gitBlobSha + " " + source.bytes + " bytes");
}
