(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordWaifuNarrativeIndex = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";
  function getLibrary() {
    const library = root.WordWaifuVolumeLibrary;
    if (!library || typeof library.getVolumes !== "function" ||
        typeof library.parseDocument !== "function" || typeof library.getRequestUrl !== "function") {
      throw new Error("La biblioteca Markdown todavía no está disponible.");
    }
    return library;
  }
  function normalize(value) {
    return String(value ?? "").normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
  }
  async function gitBlobSha(raw) {
    if (typeof raw !== "string") throw new TypeError("El contenido del Markdown debe ser texto UTF-8.");
    const cryptoProvider = root.crypto && root.crypto.subtle ? root.crypto : null;
    if (!cryptoProvider) throw new Error("WebCrypto no está disponible; no se puede verificar el SHA del Markdown.");
    const encoder = new TextEncoder();
    const body = encoder.encode(raw);
    const header = encoder.encode("blob " + body.length + String.fromCharCode(0));
    const bytes = new Uint8Array(header.length + body.length);
    bytes.set(header, 0);
    bytes.set(body, header.length);
    const digest = await cryptoProvider.subtle.digest("SHA-1", bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  function getSources() {
    return getLibrary().getVolumes().map((volume) => ({
      volumeId: volume.id, label: volume.label, path: volume.path,
      expectedBlobSha: volume.sha, bytes: volume.bytes
    }));
  }
  function isValidLocator(locator) {
    if (!locator || typeof locator !== "object") return false;
    const source = getSources().find((item) => item.volumeId === locator.volumeId);
    return Boolean(source && locator.path === source.path &&
      locator.expectedBlobSha === source.expectedBlobSha &&
      Number.isInteger(locator.lineStart) && locator.lineStart > 0 &&
      Number.isInteger(locator.lineEnd) && locator.lineEnd >= locator.lineStart &&
      (locator.chapter === null || typeof locator.chapter === "string") &&
      Array.isArray(locator.sectionPath) &&
      locator.sectionPath.every((part) => typeof part === "string"));
  }
  function formatCitation(locator) {
    if (!isValidLocator(locator)) return "Referencia Markdown no válida";
    const source = getSources().find((item) => item.volumeId === locator.volumeId);
    const section = locator.chapter || locator.sectionPath[locator.sectionPath.length - 1] || "sección sin título";
    const range = locator.lineStart === locator.lineEnd
      ? "línea " + locator.lineStart : "líneas " + locator.lineStart + "–" + locator.lineEnd;
    return source.label.replace(" · Historia principal", "") + " · " + section + " · " + range;
  }
  async function findEvidence(rawQuery, options = {}) {
    const library = getLibrary();
    const query = normalize(rawQuery);
    const limit = Number.isInteger(options.limit) ? Math.max(1, Math.min(options.limit, 100)) : 60;
    if (query.length < 2) return {
      query, complete: false, volumesScanned: 0, volumesRequested: 0,
      totalMatches: 0, results: [], errors: [],
      warning: "Escribí al menos dos caracteres para buscar en los cinco volúmenes."
    };
    const allSources = getSources();
    const requestedIds = Array.isArray(options.volumeIds) ? new Set(options.volumeIds) : null;
    const sources = requestedIds ? allSources.filter((item) => requestedIds.has(item.volumeId)) : allSources;
    const fetcher = typeof options.fetcher === "function"
      ? options.fetcher : (root.fetch ? root.fetch.bind(root) : null);
    if (!fetcher) throw new Error("No hay un transporte fetch disponible para leer los Markdown.");
    const results = [], errors = [];
    let totalMatches = 0, volumesScanned = 0;
    for (const source of sources) {
      try {
        const response = await fetcher(library.getRequestUrl(source.path), { cache: "no-store" });
        if (!response || !response.ok) throw new Error("HTTP " + (response ? response.status : "sin respuesta"));
        const raw = await response.text();
        const actualBlobSha = await gitBlobSha(raw);
        if (actualBlobSha !== source.expectedBlobSha) {
          const integrityError = new Error("El contenido no coincide con el blob SHA del manifiesto (" +
            source.expectedBlobSha + " ≠ " + actualBlobSha + "). No se emitirán citas para este archivo.");
          integrityError.code = "SOURCE_BLOB_SHA_MISMATCH";
          throw integrityError;
        }
        const document = library.parseDocument(raw);
        volumesScanned += 1;
        const headingStack = [];
        let headingCursor = 0;
        for (let index = 0; index < document.lines.length; index += 1) {
          const lineNumber = index + 1;
          while (headingCursor < document.headings.length &&
                 document.headings[headingCursor].line <= lineNumber) {
            const heading = document.headings[headingCursor++];
            while (headingStack.length && headingStack[headingStack.length - 1].level >= heading.level) headingStack.pop();
            headingStack.push(heading);
          }
          const line = document.lines[index];
          if (!normalize(line).includes(query)) continue;
          totalMatches += 1;
          if (results.length >= limit) continue;
          const sectionPath = headingStack.map((item) => item.title);
          const chapter = [...headingStack].reverse().find((item) => /cap[ií]tulo|chapter/i.test(item.title));
          const locator = {
            volumeId: source.volumeId, path: source.path, expectedBlobSha: source.expectedBlobSha,
            lineStart: lineNumber, lineEnd: lineNumber,
            chapter: chapter ? chapter.title : null, sectionPath
          };
          results.push({ matchType: "literal-line-match", locator, citation: formatCitation(locator), excerpt: line.trim().slice(0, 320) });
        }
      } catch (error) {
        errors.push({ volumeId: source.volumeId, code: error && error.code || "SOURCE_READ_FAILED", message: String(error && error.message || error) });
      }
    }
    const complete = errors.length === 0 && volumesScanned === sources.length;
    return {
      query, complete, volumesScanned, volumesRequested: sources.length, totalMatches, results, errors,
      warning: complete
        ? "Coincidencias literales. Una coincidencia no confirma por sí sola un dato de canon."
        : "Búsqueda parcial: uno o más volúmenes no pudieron leerse. No se interpreta como ausencia de evidencia."
    };
  }
  function mount(rootElement) {
    if (!rootElement || rootElement.dataset.narrativeIndexMounted) return null;
    const host = rootElement.querySelector(".volume-library-shell");
    if (!host) return null;
    rootElement.dataset.narrativeIndexMounted = "1";
    const panel = rootElement.ownerDocument.createElement("section");
    panel.className = "narrative-index-panel";
    panel.setAttribute("aria-labelledby", "narrative-index-title");
    panel.innerHTML =
      '<header><p class="eyebrow">CEREBRO DOCUMENTAL</p><h3 id="narrative-index-title">Buscar evidencia en los cinco Markdown</h3>' +
      '<p>Busca texto literal y devuelve volumen, capítulo, sección y línea. No crea fichas ni convierte coincidencias en canon.</p></header>' +
      '<form class="narrative-index-form" role="search" aria-label="Buscar evidencia en los cinco volúmenes">' +
      '<label>Palabra o frase<input type="search" data-narrative-query minlength="2" required placeholder="Ej.: Bell Cranel"></label>' +
      '<button class="outline-button" type="submit">Buscar en los cinco volúmenes</button></form>' +
      '<p class="narrative-index-status" data-narrative-status role="status" aria-live="polite">Índice disponible · carga secuencial y de solo lectura.</p>' +
      '<div class="narrative-index-results" data-narrative-results aria-label="Resultados documentales"></div>';
    host.appendChild(panel);
    const form = panel.querySelector("form");
    const input = panel.querySelector("[data-narrative-query]");
    const status = panel.querySelector("[data-narrative-status]");
    const resultsNode = panel.querySelector("[data-narrative-results]");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const query = input.value.trim();
      if (query.length < 2) { status.textContent = "Escribí al menos dos caracteres."; return; }
      const submit = form.querySelector("button[type=submit]");
      submit.disabled = true;
      resultsNode.replaceChildren();
      status.textContent = "Buscando secuencialmente en los cinco archivos Markdown…";
      try {
        const report = await findEvidence(query, { limit: 80 });
        status.textContent = report.totalMatches + " coincidencias · " +
          report.volumesScanned + "/" + report.volumesRequested + " volúmenes examinados. " + report.warning;
        report.errors.forEach((failure) => {
          const note = panel.ownerDocument.createElement("p");
          note.className = "field-help"; note.textContent = failure.volumeId + ": " + failure.message;
          resultsNode.appendChild(note);
        });
        report.results.forEach((item) => {
          const button = panel.ownerDocument.createElement("button");
          button.type = "button"; button.className = "narrative-index-result";
          button.dataset.volumeId = item.locator.volumeId;
          button.dataset.line = String(item.locator.lineStart);
          button.textContent = item.citation + " · " + item.excerpt;
          resultsNode.appendChild(button);
        });
        if (!report.results.length && !report.errors.length) {
          resultsNode.textContent = "No se encontraron coincidencias literales. Esto no demuestra que el dato esté ausente si se usan otras formas de escritura.";
        }
      } catch (error) {
        status.textContent = "No se pudo completar la búsqueda: " + String(error && error.message || error);
      } finally { submit.disabled = false; }
    });
    resultsNode.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-volume-id][data-line]");
      if (!button || !resultsNode.contains(button)) return;
      const view = rootElement.ownerDocument.defaultView;
      rootElement.dispatchEvent(new view.CustomEvent("wordwaifu:open-source", {
        detail: { volumeId: button.dataset.volumeId, line: Number(button.dataset.line) }
      }));
    });
    return { panel };
  }
  return Object.freeze({ normalize, gitBlobSha, getSources, isValidLocator, formatCitation, findEvidence, mount });
});
