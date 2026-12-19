"use strict";

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const SOURCE_PATH = path.join(
  __dirname,
  "..",
  "lore",
  "danmachi",
  "volumes",
  "main",
  "Volumen [04] • DanMachi.md"
);
const EXPECTED_BLOB_SHA = "5068001027434fde88a3973f458c8f7e4550698d";
const EXPECTED_LINE_COUNT = 7616;
const EXPECTED_BASE64_LINES = 23;

const UNITS = [
  {
    title: "Prólogo – El Chico más Rápido en las Calles",
    kind: "prologue",
    start: 13,
    end: 180,
    separators: [],
    segments: [[13, 180]]
  },
  {
    title: "Capítulo 01 – Reunión de Dios",
    kind: "chapter",
    start: 181,
    end: 1616,
    separators: [485, 827, 1429],
    segments: [[181, 484], [485, 826], [827, 1428], [1429, 1616]]
  },
  {
    title: "Capítulo 02 – Cambiando de Ambiente, Relación Adicional",
    kind: "chapter",
    start: 1617,
    end: 2690,
    separators: [1775, 2331, 2491],
    segments: [[1617, 1774], [1775, 2330], [2331, 2490], [2491, 2690]]
  },
  {
    title: "Capitulo 03 – El Secreto Oculto del Herrero",
    kind: "chapter",
    start: 2691,
    end: 5122,
    separators: [3151, 3345, 3609, 3927, 4113, 4271, 4317, 5033],
    segments: [
      [2691, 3150], [3151, 3344], [3345, 3608], [3609, 3926],
      [3927, 4112], [4113, 4270], [4271, 4316], [4317, 5032],
      [5033, 5122]
    ]
  },
  {
    title: "Epilogo – La Siguiente Etapa",
    kind: "epilogue",
    start: 5123,
    end: 5490,
    separators: [5233, 5385],
    segments: [[5123, 5232], [5233, 5384], [5385, 5490]]
  },
  {
    title: "Historia Corta 01 – MisionxMision",
    kind: "short-story",
    start: 5491,
    end: 6806,
    separators: [5565, 5629, 5767, 5975, 6103, 6243, 6393, 6617, 6695],
    segments: [
      [5491, 5564], [5565, 5628], [5629, 5766], [5767, 5974],
      [5975, 6102], [6103, 6242], [6243, 6392], [6393, 6616],
      [6617, 6694], [6695, 6806]
    ]
  },
  {
    title: "Historia Corta 02 – Una Campañilla para la Diosa",
    kind: "short-story",
    start: 6807,
    end: 7616,
    separators: [6919, 7047, 7231, 7415],
    segments: [[6807, 6918], [6919, 7046], [7047, 7230], [7231, 7414], [7415, 7616]]
  }
];

const bytes = fs.readFileSync(SOURCE_PATH);
const actualBlobSha = crypto
  .createHash("sha1")
  .update(Buffer.from("blob " + bytes.length + "\0", "utf8"))
  .update(bytes)
  .digest("hex");

assert.equal(
  actualBlobSha,
  EXPECTED_BLOB_SHA,
  "El Markdown original cambió: no reutilizar los localizadores estructurales antiguos."
);

const lines = bytes.toString("utf8").split(/\r?\n/);
assert.equal(lines.length, EXPECTED_LINE_COUNT, "La cantidad de líneas del Volumen 04 cambió.");

const detectedHeadings = [];
const detectedSeparators = [];
const detectedBase64Lines = [];

for (let index = 0; index < lines.length; index += 1) {
  const lineNumber = index + 1;
  const line = lines[index];

  if (/^##\s+/.test(line)) {
    detectedHeadings.push({
      line: lineNumber,
      title: line.replace(/^##\s+/, "").trim()
    });
  }

  if (/^#\s*×\s*×\s*×\s*$/.test(line.trim())) {
    detectedSeparators.push(lineNumber);
  }

  if (/data:image\/[^;]+;base64,/i.test(line)) {
    detectedBase64Lines.push(lineNumber);
  }
}

assert.deepEqual(
  detectedHeadings,
  UNITS.map((unit) => ({ line: unit.start, title: unit.title })),
  "Los encabezados o sus límites cambiaron."
);

const expectedSeparators = UNITS.flatMap((unit) => unit.separators);
assert.deepEqual(
  detectedSeparators,
  expectedSeparators,
  "Los separadores nativos deben coincidir con el mapa documentado."
);
assert.equal(detectedSeparators.length, 29);

assert.equal(
  detectedBase64Lines.length,
  EXPECTED_BASE64_LINES,
  "Cambió la cantidad de líneas de imágenes Base64; deben permanecer fuera de la extracción narrativa."
);

let expectedNextLine = 13;
let totalSegments = 0;

for (const unit of UNITS) {
  assert.equal(unit.start, expectedNextLine, unit.title + ": hay un hueco o solapamiento entre unidades.");
  assert.equal(lines[unit.start - 1].replace(/^##\s+/, "").trim(), unit.title);
  assert.equal(unit.end, unit.segments[unit.segments.length - 1][1]);

  const actualUnitSeparators = detectedSeparators.filter(
    (lineNumber) => lineNumber >= unit.start && lineNumber <= unit.end
  );
  assert.deepEqual(actualUnitSeparators, unit.separators, unit.title + ": separadores inesperados.");

  let segmentCursor = unit.start;
  for (const [segmentStart, segmentEnd] of unit.segments) {
    assert.equal(segmentStart, segmentCursor, unit.title + ": segmentos no contiguos.");
    assert.ok(segmentEnd >= segmentStart, unit.title + ": segmento invertido.");
    segmentCursor = segmentEnd + 1;
    totalSegments += 1;
  }

  assert.equal(segmentCursor, unit.end + 1, unit.title + ": cobertura incompleta.");
  expectedNextLine = unit.end + 1;
}

assert.equal(expectedNextLine, EXPECTED_LINE_COUNT + 1);
assert.equal(totalSegments, 36);
assert.equal(UNITS.filter((unit) => unit.kind === "chapter").length, 3);
assert.equal(UNITS.filter((unit) => unit.kind === "short-story").length, 2);

console.log(
  "PASS DMR-065 Volume 04 structure: source SHA, 7 units, 29 separators, 36 contiguous segments and 23 preserved Base64 image lines."
);
