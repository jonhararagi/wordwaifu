(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordWaifuNarrativeExtraction = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";
  const UNIT_RE = /^#{1,4}\s+(.+?)\s*#*\s*$/;
  const UNIT_KIND = [
    ["prologue", /\bpr[oó]logo\b/i],
    ["epilogue", /\bep[ií]logo\b/i],
    ["chapter", /\bcap[ií]tulo\b|\bchapter\b/i]
  ];
  const COMMON_STARTS = new Set(["El","La","Los","Las","Un","Una","En","De","Del","Al","A","Y","Pero","Cuando","Mientras","Después","Antes","Durante","Sin","Con","Por","Para","The","A","An"]);
  function classifyUnit(title) {
    for (const [kind, pattern] of UNIT_KIND) if (pattern.test(title)) return kind;
    return null;
  }
  function collectUnitMarkers(document) {
    const markers = new Map();
    for (const heading of document.headings || []) {
      const kind = classifyUnit(heading.title);
      if (kind) markers.set(heading.line, { ...heading, kind, markerType: "markdown-heading" });
    }
    (document.lines || []).forEach((line, index) => {
      const match = String(line || "").match(/^\\s*\\*\\*((?:Cap[ií]tulo|Chapter|Pr[oó]logo|Ep[ií]logo)\\b.*?)\\*\\*\\s*$/i);
      if (!match) return;
      const title = match[1].trim();
      const kind = classifyUnit(title);
      if (!kind) return;
      markers.set(index + 1, { line: index + 1, level: 2, title, kind, markerType: "bold-heading" });
    });
    return [...markers.values()].sort((a, b) => a.line - b.line);
  }
  function cleanLine(line) {
    return String(line || "")
      .replace(/!\[[^\]]*\]\(\s*data:image\/[^;]+;base64,[\s\S]*?\)/gi, " ")
      .replace(/\[Imagen Base64 omitida en la vista; archivo original intacto\]/gi, " ")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*_~`>#|]/g, " ").replace(/\s+/g, " ").trim();
  }
  function isSceneSeparator(title) {
    return /^(?:×\s*){3,}$/.test(String(title || "").trim());
  }
  function buildSegments(document, unit, source) {
    const separators = document.headings
      .filter((heading) => heading.line > unit.lineStart && heading.line <= unit.lineEnd &&
        isSceneSeparator(heading.title))
      .map((heading) => heading.line)
      .filter((line, index, all) => all.indexOf(line) === index)
      .sort((a, b) => a - b);
    const starts = [unit.lineStart, ...separators];
    return starts.map((lineStart, index) => {
      const lineEnd = index + 1 < starts.length ? starts[index + 1] - 1 : unit.lineEnd;
      return {
        id: unit.id + "-segment-" + (index + 1),
        index: index + 1,
        lineStart,
        lineEnd,
        boundary: index === 0 ? "unit-start" : "markdown-separator-heading",
        sourceRef: {
          volumeId: source.volumeId, path: source.path, expectedBlobSha: source.expectedBlobSha,
          lineStart, lineEnd, chapter: unit.title, sectionPath: [unit.title]
        }
      };
    });
  }
  function candidateMentions(lines, source, unit) {
    const found = new Map();
    const pattern = /\b[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ]+(?:\s+(?:(?:de|del|la|las|los|y|el)\s+)?[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ]+){1,3}\b/g;
    for (let i = unit.lineStart - 1; i < unit.lineEnd; i += 1) {
      const raw = lines[i] || "";
      if (/^\s*(!?\[.*base64,)/i.test(raw)) continue;
      const text = cleanLine(raw);
      for (const match of text.matchAll(pattern)) {
        const label = match[0].replace(/\s+/g, " ").trim();
        if (COMMON_STARTS.has(label.split(" ")[0]) || label.length < 4) continue;
        const key = label.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
        const line = i + 1;
        if (!found.has(key)) found.set(key, {
          id: "candidate-" + source.volumeId + "-" + line + "-" + found.size,
          label, classification: "unclassified-entity-candidate",
          reviewStatus: "pending-human-review",
          sourceRef: { volumeId: source.volumeId, path: source.path, expectedBlobSha: source.expectedBlobSha,
            lineStart: line, lineEnd: line, chapter: unit.title, sectionPath: [unit.title] },
          excerpt: text.slice(0, 260)
        });
      }
    }
    return [...found.values()];
  }
  function analyzeDocument(raw, source, dependencies = {}) {
    const library = dependencies.library || root.WordWaifuVolumeLibrary;
    const index = dependencies.index || root.WordWaifuNarrativeIndex;
    if (!library || !index || typeof index.gitBlobSha !== "function") throw new Error("El lector y el índice documental deben estar cargados.");
    if (!source || !source.volumeId || !source.path || !source.expectedBlobSha) throw new TypeError("Fuente Markdown incompleta.");
    return index.gitBlobSha(raw).then((actual) => {
      if (actual !== source.expectedBlobSha) {
        const error = new Error("El Git blob SHA no coincide. Se cancela la extracción y no se emite evidencia.");
        error.code = "SOURCE_BLOB_SHA_MISMATCH";
        throw error;
      }
      const document = library.parseDocument(raw);
      const rawLines = raw.split(/\r?\n/);
      const headingsByLine = new Map((document.headings || []).map(heading => [heading.line, heading]));
      const unitMarkers = collectUnitMarkers(document);
      const markersByLine = new Map(unitMarkers.map(marker => [marker.line, marker]));
      const sourceLineCount = document.lines.length - (document.lines[document.lines.length - 1] === "" ? 1 : 0);
      const units = [];
      let active = null;
      const startUnit = (title, kind, startLine, headingLevel) => {
        if (active) active.lineEnd = Math.max(active.lineStart, startLine - 1);
        active = { id: source.volumeId + "-" + kind + "-" + (units.filter(x => x.kind === kind).length + 1),
          volumeId: source.volumeId, title, kind, headingLevel, lineStart: startLine, lineEnd: sourceLineCount,
          headingCount: 0, paragraphCount: 0, wordCount: 0, imageCount: 0, candidates: [] };
        units.push(active);
      };
      for (let i = 0; i < document.lines.length; i += 1) {
        const lineNumber = i + 1, line = document.lines[i];
        const heading = headingsByLine.get(lineNumber);
        const marker = markersByLine.get(lineNumber);
        if (marker) startUnit(marker.title, marker.kind, marker.line, marker.level);
        else if (heading && !active && heading.level <= 2) startUnit(heading.title, "front-matter", heading.line, heading.level);
        if (!active) startUnit("Contenido inicial", "front-matter", 1, 1);
        if (heading || marker && marker.markerType === "bold-heading") active.headingCount += 1;
        if (line.trim() && !/^\s*#/ .test(line) && !/^\s*!\[/.test(line) &&
            !/^\[Imagen Base64 omitida en la vista; archivo original intacto\]$/i.test(line.trim()) &&
            (i === 0 || !document.lines[i - 1].trim())) active.paragraphCount += 1;
      }
      for (const unit of units) {
        const slice = document.lines.slice(unit.lineStart - 1, unit.lineEnd);
        const rawSlice = rawLines.slice(unit.lineStart - 1, unit.lineEnd);
        unit.wordCount = slice.reduce((sum, line) => sum + cleanLine(line).split(/\s+/).filter(Boolean).length, 0);
        unit.imageCount = rawSlice.reduce((count, line) =>
          count + (/(?:!\[[^\]]*\]\(\s*data:image\/)/i.test(line) ? 1 : 0), 0);
        unit.segments = buildSegments(document, unit, source);
        unit.segmentCount = unit.segments.length;
        unit.candidates = candidateMentions(document.lines, source, unit);
        unit.candidateCount = unit.candidates.length;
        unit.reviewStatus = "inventory-generated-not-canon";
        unit.sourceRef = { volumeId: source.volumeId, path: source.path, expectedBlobSha: source.expectedBlobSha,
          lineStart: unit.lineStart, lineEnd: unit.lineEnd, chapter: unit.title, sectionPath: [unit.title] };
      }
      const totals = units.reduce((acc, unit) => {
        acc.words += unit.wordCount; acc.lines += unit.lineEnd - unit.lineStart + 1;
        acc.candidates += unit.candidateCount; acc.images += unit.imageCount; return acc;
      }, { words: 0, lines: 0, candidates: 0, images: 0 });
      return { volumeId: source.volumeId, path: source.path, expectedBlobSha: source.expectedBlobSha,
        actualBlobSha: actual, verified: true, lineCount: document.lineCount, sourceLineCount, unitCount: units.length,
        units, totals, generatedAt: null, policy: "Candidates are discovery aids only; they are not confirmed canon and require human review against the cited Markdown." };
    });
  }
  async function analyzeAll(options = {}) {
    const library = options.library || root.WordWaifuVolumeLibrary;
    const index = options.index || root.WordWaifuNarrativeIndex;
    const fetcher = options.fetcher || (root.fetch && root.fetch.bind(root));
    if (!library || !index || !fetcher) throw new Error("Biblioteca, índice y transporte local no disponibles.");
    const sources = index.getSources().filter(source => ["v01","v03","v04","v05"].includes(source.volumeId));
    const reports = [], errors = [];
    for (const source of sources) {
      try {
        const response = await fetcher(library.getRequestUrl(source.path), { cache: "no-store" });
        if (!response || !response.ok) throw new Error("HTTP " + (response ? response.status : "sin respuesta"));
        reports.push(await analyzeDocument(await response.text(), source, { library, index }));
      } catch (error) {
        errors.push({ volumeId: source.volumeId, code: error.code || "SOURCE_READ_FAILED", message: String(error.message || error) });
      }
    }
    return { complete: errors.length === 0 && reports.length === sources.length,
      volumesRequested: sources.length, volumesVerified: reports.length, reports, errors,
      totals: reports.reduce((sum, report) => ({ units: sum.units + report.unitCount,
        words: sum.words + report.totals.words, lines: sum.lines + report.totals.lines,
        candidates: sum.candidates + report.totals.candidates, images: sum.images + report.totals.images }),
        { units: 0, words: 0, lines: 0, candidates: 0, images: 0 }),
      warning: "Inventario heurístico. Ninguna mención, relación, habilidad o acontecimiento se confirma automáticamente como canon." };
  }
  return Object.freeze({ classifyUnit, collectUnitMarkers, isSceneSeparator, buildSegments, analyzeDocument, analyzeAll });
});
