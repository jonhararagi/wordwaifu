(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordWaifuEvidenceDock = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";
  function mount(element) {
    if (!element || element.dataset.evidenceDockMounted) return null;
    const index = root.WordWaifuNarrativeIndex;
    if (!index || typeof index.findEvidence !== "function") return null;
    element.dataset.evidenceDockMounted = "1";
    element.className = "evidence-dock";
    element.innerHTML =
      '<div class="evidence-dock-heading"><div><p class="eyebrow">FUENTE PRIMARIA COMPARTIDA</p>' +
      '<strong>Cerebro documental · cinco Markdown</strong><p>Disponible desde Atlas, personajes, lugares, cronología, organizaciones e historias. Las coincidencias son evidencia, no canon automático.</p></div>' +
      '<button type="button" class="quiet-button" data-evidence-reset>Usar selección actual</button></div>' +
      '<form class="evidence-dock-form" role="search" aria-label="Buscar en los cinco Markdown">' +
      '<label>Entidad, palabra o frase<input data-evidence-query type="search" minlength="2" maxlength="160" placeholder="Ej.: Bell Cranel, Hestia, una frase…"></label>' +
      '<button class="outline-button" type="submit">Buscar en las fuentes</button></form>' +
      '<p class="evidence-dock-status" data-evidence-status role="status" aria-live="polite">Buscador listo · lectura de solo lectura y por demanda.</p>' +
      '<div class="evidence-dock-results" data-evidence-results></div>';
    const query = element.querySelector("[data-evidence-query]");
    const form = element.querySelector("form");
    const status = element.querySelector("[data-evidence-status]");
    const results = element.querySelector("[data-evidence-results]");
    const reset = element.querySelector("[data-evidence-reset]");
    let contextQuery = "";
    let contextLabel = "";
    let manuallyEdited = false;
    let lastResults = [];

    query.addEventListener("input", () => { manuallyEdited = true; });
    reset.addEventListener("click", () => {
      manuallyEdited = false;
      query.value = contextQuery;
      query.focus();
      status.textContent = contextQuery
        ? "Búsqueda preparada para " + contextLabel + ". Podés cambiar el texto antes de buscar."
        : "No hay una entidad seleccionada en el proyecto actual. Escribí una búsqueda.";
    });
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const term = query.value.trim();
      if (term.length < 2) {
        status.textContent = "Escribí al menos dos caracteres.";
        query.focus();
        return;
      }
      const submit = form.querySelector("button[type=submit]");
      submit.disabled = true;
      results.replaceChildren();
      status.textContent = "Leyendo los cinco Markdown de forma secuencial…";
      try {
        const report = await index.findEvidence(term, { limit: 40 });
        lastResults = report.results;
        status.textContent = report.totalMatches + " coincidencias · " +
          report.volumesScanned + "/" + report.volumesRequested + " volúmenes examinados. " + report.warning;
        report.errors.forEach((failure) => {
          const note = element.ownerDocument.createElement("p");
          note.className = "field-help";
          note.textContent = failure.volumeId + ": " + failure.message;
          results.appendChild(note);
        });
        report.results.forEach((item, resultIndex) => {
          const button = element.ownerDocument.createElement("button");
          button.type = "button";
          button.className = "evidence-dock-result";
          button.dataset.resultIndex = String(resultIndex);
          button.textContent = item.citation + " · " + item.excerpt;
          results.appendChild(button);
        });
        if (!report.results.length && !report.errors.length) {
          results.textContent = "No se encontraron coincidencias literales. Esto no demuestra que el concepto no aparezca expresado de otra manera.";
        }
      } catch (error) {
        status.textContent = "No se pudo consultar el cerebro documental: " + String(error && error.message || error);
      } finally {
        submit.disabled = false;
      }
    });
    results.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-result-index]");
      if (!button || !results.contains(button)) return;
      const item = lastResults[Number(button.dataset.resultIndex)];
      if (!item) return;
      element.ownerDocument.dispatchEvent(new element.ownerDocument.defaultView.CustomEvent(
        "wordwaifu:open-source-request", { detail: item.locator }
      ));
    });

    return Object.freeze({
      setContext(value, label) {
        const next = typeof value === "string" ? value.trim().slice(0, 160) : "";
        contextQuery = next;
        contextLabel = typeof label === "string" && label.trim() ? label.trim() : "la selección actual";
        if (!manuallyEdited) query.value = next;
      },
      clearContext() {
        contextQuery = "";
        contextLabel = "";
        if (!manuallyEdited) query.value = "";
      },
      element
    });
  }
  return Object.freeze({ mount });
});
