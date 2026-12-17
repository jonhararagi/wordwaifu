(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordWaifuContinuityWorkbench = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";
  let sequence = 0;
  const VALID_KINDS = new Set(["event-order", "knowledge", "presence", "relationship"]);
  const VALID_STATUSES = new Set(["confirmed", "hypothesis", "planned", "unknown"]);

  function createAssertion(draft, project, sourceIndex) {
    const id = typeof draft.id === "string" && draft.id.trim()
      ? draft.id.trim()
      : "assertion-" + Date.now().toString(36) + "-" + (++sequence).toString(36);
    const assertion = {
      id,
      kind: draft.kind,
      status: draft.status,
      sourceRefs: Array.isArray(draft.sourceRefs) ? draft.sourceRefs.slice() : []
    };
    const characters = new Set((project.characters || []).map((item) => item.id));
    const locations = new Set((project.locations || []).map((item) => item.id));
    const events = new Set((project.events || []).map((item) => item.id));
    const required = (value, label) => {
      if (typeof value !== "string" || !value.trim()) throw new Error("Completá " + label + ".");
      return value.trim();
    };
    if (!VALID_KINDS.has(assertion.kind)) throw new Error("Seleccioná un tipo de afirmación válido.");
    if (!VALID_STATUSES.has(assertion.status)) throw new Error("Seleccioná un estado de canon válido.");

    if (assertion.kind === "event-order") {
      assertion.beforeEventId = required(draft.beforeEventId, "el acontecimiento anterior");
      assertion.afterEventId = required(draft.afterEventId, "el acontecimiento posterior");
      if (assertion.beforeEventId === assertion.afterEventId) throw new Error("El acontecimiento anterior y posterior deben ser distintos.");
      if (!events.has(assertion.beforeEventId) || !events.has(assertion.afterEventId)) throw new Error("Los dos acontecimientos deben existir en el proyecto activo.");
    } else if (assertion.kind === "knowledge") {
      assertion.characterId = required(draft.characterId, "el personaje");
      assertion.factId = required(draft.factId, "el conocimiento o hecho");
      assertion.knownAtEventId = required(draft.knownAtEventId, "el acontecimiento en que conoce el dato");
      assertion.requiredAtEventId = required(draft.requiredAtEventId, "el acontecimiento en que utiliza el dato");
      if (!characters.has(assertion.characterId) || !events.has(assertion.knownAtEventId) || !events.has(assertion.requiredAtEventId)) {
        throw new Error("El personaje y los dos acontecimientos deben existir en el proyecto activo.");
      }
    } else if (assertion.kind === "presence") {
      assertion.characterId = required(draft.characterId, "el personaje");
      assertion.eventId = required(draft.eventId, "el acontecimiento");
      assertion.locationId = required(draft.locationId, "el lugar");
      assertion.momentId = required(draft.momentId, "el identificador del momento");
      assertion.continuityScope = required(draft.continuityScope, "la continuidad");
      if (!characters.has(assertion.characterId) || !events.has(assertion.eventId) || !locations.has(assertion.locationId)) {
        throw new Error("El personaje, acontecimiento y lugar deben existir en el proyecto activo.");
      }
    } else if (assertion.kind === "relationship") {
      assertion.sourceCharacterId = required(draft.sourceCharacterId, "el personaje de origen");
      assertion.targetCharacterId = required(draft.targetCharacterId, "el personaje de destino");
      assertion.predicate = required(draft.predicate, "el tipo de vínculo");
      assertion.value = required(draft.value, "el valor del vínculo");
      assertion.momentId = required(draft.momentId, "el identificador del momento");
      assertion.continuityScope = required(draft.continuityScope, "la continuidad");
      if (assertion.sourceCharacterId === assertion.targetCharacterId) throw new Error("Una relación no puede apuntar al mismo personaje.");
      if (!characters.has(assertion.sourceCharacterId) || !characters.has(assertion.targetCharacterId)) {
        throw new Error("Los dos personajes deben existir en el proyecto activo.");
      }
    }
    if (assertion.status === "confirmed" && assertion.sourceRefs.length === 0) {
      throw new Error("Una afirmación confirmada necesita al menos una referencia a los Markdown.");
    }
    if (sourceIndex && assertion.sourceRefs.some((item) => !sourceIndex.isValidLocator(item))) {
      throw new Error("Una referencia documental no coincide con el manifiesto de los cinco Markdown.");
    }
    return assertion;
  }

  function mount(options) {
    const host = options && options.root;
    if (!host || host.dataset.continuityWorkbenchMounted) return null;
    host.dataset.continuityWorkbenchMounted = "1";
    host.innerHTML =
      '<div class="continuity-workbench-shell">' +
      '<header class="continuity-workbench-hero"><div><p class="eyebrow">WORDWAIFU · CONTROL DE CANON</p><h2>Continuity Guard</h2>' +
      '<p>Registrá afirmaciones con procedencia en los cinco Markdown y comprobá cronología, conocimiento, presencia y relaciones. El guard no inventa datos: audita lo que está declarado.</p></div>' +
      '<div class="continuity-status-card"><span>Estado de la auditoría</span><strong data-continuity-status>NOT_READY</strong><small data-continuity-count>0 afirmaciones registradas</small></div></header>' +
      '<div class="continuity-workbench-grid">' +
      '<section class="continuity-editor-card"><div class="section-title"><strong>Nueva afirmación</strong><span class="detail-type">CON FUENTE</span></div>' +
      '<form data-continuity-form>' +
      '<label>Tipo<select data-field="kind"><option value="event-order">Orden de acontecimientos</option><option value="knowledge">Conocimiento de un personaje</option><option value="presence">Presencia en un lugar</option><option value="relationship">Estado de una relación</option></select></label>' +
      '<label>Estado de canon<select data-field="status"><option value="confirmed">Confirmado</option><option value="hypothesis">Hipótesis</option><option value="planned">Planeado</option><option value="unknown">Desconocido</option></select></label>' +
      '<div data-kind-fields="event-order" class="continuity-field-grid"><label>Acontecimiento anterior<select data-field="beforeEventId"></select></label><label>Acontecimiento posterior<select data-field="afterEventId"></select></label></div>' +
      '<div data-kind-fields="knowledge" class="continuity-field-grid hidden"><label>Personaje<select data-field="characterId"></select></label><label>Hecho que conoce<input data-field="factId" maxlength="180" placeholder="Identidad, secreto, ubicación…"></label><label>Lo conoce en<select data-field="knownAtEventId"></select></label><label>Lo utiliza en<select data-field="requiredAtEventId"></select></label></div>' +
      '<div data-kind-fields="presence" class="continuity-field-grid hidden"><label>Personaje<select data-field="characterId"></select></label><label>Acontecimiento<select data-field="eventId"></select></label><label>Lugar<select data-field="locationId"></select></label><label>Momento / escena<input data-field="momentId" maxlength="120" placeholder="v01-cap01-escena02"></label><label>Continuidad<input data-field="continuityScope" maxlength="80" value="CONT-MAIN-LN"></label></div>' +
      '<div data-kind-fields="relationship" class="continuity-field-grid hidden"><label>Personaje de origen<select data-field="sourceCharacterId"></select></label><label>Personaje de destino<select data-field="targetCharacterId"></select></label><label>Predicado del vínculo<input data-field="predicate" maxlength="100" placeholder="confianza, parentesco, alianza…"></label><label>Valor o estado<input data-field="value" maxlength="160" placeholder="confía, desconoce, aliado…"></label><label>Momento / escena<input data-field="momentId" maxlength="120" placeholder="v01-cap01-escena02"></label><label>Continuidad<input data-field="continuityScope" maxlength="80" value="CONT-MAIN-LN"></label></div>' +
      '<section class="continuity-source-picker"><strong>Referencias documentales</strong><p>Buscá una frase o nombre en los cinco Markdown y adjuntá la línea exacta a esta afirmación.</p>' +
      '<div class="continuity-source-search"><select data-source-volume aria-label="Volumen de origen"><option value="">Los cinco volúmenes</option></select><input data-source-query type="search" minlength="2" placeholder="Buscar en los cinco volúmenes"><button type="button" class="outline-button" data-source-search>Buscar</button></div>' +
      '<p class="field-help" data-source-status role="status" aria-live="polite">Ninguna referencia adjunta todavía.</p><div data-source-results class="continuity-source-results"></div><div data-source-selected class="continuity-source-selected"></div></section>' +
      '<div class="continuity-form-actions"><button type="submit" class="primary-button">Guardar afirmación</button><button type="button" class="outline-button" data-continuity-reset>Limpiar formulario</button></div>' +
      '<p class="field-help" data-continuity-feedback role="status" aria-live="polite"></p></form></section>' +
      '<aside class="continuity-review-card"><div class="section-title"><strong>Afirmaciones del proyecto</strong><button type="button" class="outline-button" data-continuity-run>Ejecutar auditoría</button></div>' +
      '<div data-continuity-assertions class="continuity-assertions"></div><div data-continuity-report class="continuity-report" aria-live="polite"><p class="field-help">Ejecutá la auditoría para ver el resultado.</p></div></aside></div></div>';

    const $ = (selector) => host.querySelector(selector);
    const $$ = (selector) => Array.from(host.querySelectorAll(selector));
    const form = $("[data-continuity-form]");
    const feedback = $("[data-continuity-feedback]");
    const kindSelect = $('[data-field="kind"]');
    const sourceQuery = $("[data-source-query]");
    const sourceVolume = $("[data-source-volume]");
    const sourceStatus = $("[data-source-status]");
    const sourceResults = $("[data-source-results]");
    const sourceSelected = $("[data-source-selected]");
    let projectSnapshot = null;
    let draftSources = [];
    let searchResults = [];
    let latestReport = null;

    function selected(field) {
      const activeGroup = host.querySelector('[data-kind-fields="' + kindSelect.value + '"]');
      const control = (activeGroup && activeGroup.querySelector('[data-field="' + field + '"]')) ||
        $('[data-field="' + field + '"]');
      return control ? control.value.trim() : "";
    }
    function fillSelect(field, records, labelOf) {
      $$("[data-field=\"" + field + "\"]").forEach((control) => {
        const previous = control.value;
        control.replaceChildren();
        const placeholder = host.ownerDocument.createElement("option");
        placeholder.value = "";
        placeholder.textContent = records.length ? "Seleccionar…" : "No hay registros en este proyecto";
        control.appendChild(placeholder);
        records.forEach((record) => {
          const option = host.ownerDocument.createElement("option");
          option.value = record.id;
          option.textContent = labelOf(record);
          control.appendChild(option);
        });
        if (records.some((record) => record.id === previous)) control.value = previous;
      });
    }
    function syncKindFields() {
      const kind = kindSelect.value;
      $$("[data-kind-fields]").forEach((group) => group.classList.toggle("hidden", group.dataset.kindFields !== kind));
    }
    function renderDraftSources() {
      sourceSelected.replaceChildren();
      if (!draftSources.length) {
        sourceSelected.textContent = "Sin referencias adjuntas.";
        return;
      }
      draftSources.forEach((locator, index) => {
        const row = host.ownerDocument.createElement("div");
        row.className = "continuity-source-chip";
        const label = host.ownerDocument.createElement("span");
        label.textContent = root.WordWaifuNarrativeIndex.formatCitation(locator);
        const remove = host.ownerDocument.createElement("button");
        remove.type = "button"; remove.textContent = "Quitar"; remove.dataset.removeDraftSource = String(index);
        row.append(label, remove); sourceSelected.appendChild(row);
      });
    }
    function renderAssertionList() {
      const project = options.getProject();
      const records = Array.isArray(project.continuityAssertions) ? project.continuityAssertions : [];
      const list = $("[data-continuity-assertions]");
      list.replaceChildren();
      $("[data-continuity-count]").textContent = records.length + " afirmaciones registradas";
      if (!records.length) {
        const empty = host.ownerDocument.createElement("p");
        empty.className = "field-help";
        empty.textContent = "Todavía no hay afirmaciones. El guard se mantiene en NOT_READY hasta registrar evidencia.";
        list.appendChild(empty);
        return;
      }
      records.forEach((record) => {
        const card = host.ownerDocument.createElement("article");
        card.className = "continuity-assertion-card";
        const heading = host.ownerDocument.createElement("div");
        heading.className = "continuity-assertion-heading";
        const name = host.ownerDocument.createElement("strong");
        name.textContent = record.id + " · " + record.kind;
        const state = host.ownerDocument.createElement("span");
        state.className = "continuity-assertion-state";
        state.textContent = record.status;
        heading.append(name, state);
        const source = host.ownerDocument.createElement("p");
        source.className = "field-help";
        const refs = Array.isArray(record.sourceRefs) ? record.sourceRefs : [];
        source.textContent = refs.length
          ? refs.map((item) => root.WordWaifuNarrativeIndex.formatCitation(item)).join(" · ")
          : "Sin referencia documental";
        const remove = host.ownerDocument.createElement("button");
        remove.type = "button"; remove.className = "quiet-button";
        remove.dataset.deleteAssertion = record.id; remove.textContent = "Eliminar afirmación";
        card.append(heading, source, remove);
        list.appendChild(card);
      });
    }
    function showReport(report) {
      latestReport = report;
      $("[data-continuity-status]").textContent = report.status;
      const output = $("[data-continuity-report]");
      output.replaceChildren();
      if (!report.issues.length) {
        const pass = host.ownerDocument.createElement("p");
        pass.className = "continuity-report-ok";
        pass.textContent = "No se detectaron contradicciones entre las afirmaciones confirmadas registradas.";
        output.appendChild(pass);
      } else {
        report.issues.forEach((issue) => {
          const item = host.ownerDocument.createElement("article");
          item.className = "continuity-issue continuity-issue-" + issue.severity;
          const title = host.ownerDocument.createElement("strong");
          title.textContent = issue.code + (issue.assertionId ? " · " + issue.assertionId : "");
          const message = host.ownerDocument.createElement("p");
          message.textContent = issue.message;
          item.append(title, message);
          output.appendChild(item);
        });
      }
    }
    async function commit(next) {
      feedback.textContent = "Guardando en el proyecto local…";
      try {
        const result = await options.onChange(next);
        if (result === false) {
          feedback.textContent = "No se confirmó el guardado. La afirmación permanece visible para que puedas exportar o reintentar.";
        } else {
          feedback.textContent = "Afirmaciones guardadas en el proyecto.";
          refresh();
        }
      } catch (error) {
        feedback.textContent = "No se pudo guardar: " + String(error && error.message || error);
      }
    }

    kindSelect.addEventListener("change", syncKindFields);
    $("[data-continuity-reset]").addEventListener("click", () => {
      form.reset();
      draftSources = [];
      renderDraftSources();
      syncKindFields();
      feedback.textContent = "Formulario limpio. No se modificaron afirmaciones guardadas.";
    });
    $("[data-source-search]").addEventListener("click", async () => {
      const query = sourceQuery.value.trim();
      if (query.length < 2) { sourceStatus.textContent = "Escribí al menos dos caracteres."; return; }
      const button = $("[data-source-search]");
      button.disabled = true;
      sourceStatus.textContent = sourceVolume.value ? "Buscando en el volumen seleccionado…" : "Buscando en los cinco Markdown…";
      sourceResults.replaceChildren();
      try {
        const searchOptions = { limit: 30 };
        if (sourceVolume.value) searchOptions.volumeIds = [sourceVolume.value];
        const report = await root.WordWaifuNarrativeIndex.findEvidence(query, searchOptions);
        searchResults = report.results;
        sourceStatus.textContent = report.totalMatches + " coincidencias · " +
          report.volumesScanned + "/" + report.volumesRequested + " archivos. " + report.warning;
        report.results.forEach((item, index) => {
          const result = host.ownerDocument.createElement("button");
          result.type = "button"; result.className = "continuity-source-result";
          result.dataset.sourceIndex = String(index);
          result.textContent = item.citation + " · " + item.excerpt;
          sourceResults.appendChild(result);
        });
        report.errors.forEach((failure) => {
          const note = host.ownerDocument.createElement("p");
          note.className = "field-help"; note.textContent = failure.volumeId + ": " + failure.message;
          sourceResults.appendChild(note);
        });
      } catch (error) {
        sourceStatus.textContent = "Error de búsqueda: " + String(error && error.message || error);
      } finally { button.disabled = false; }
    });
    sourceResults.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-source-index]");
      if (!button || !sourceResults.contains(button)) return;
      const result = searchResults[Number(button.dataset.sourceIndex)];
      if (!result || !root.WordWaifuNarrativeIndex.isValidLocator(result.locator)) return;
      if (!draftSources.some((item) => item.volumeId === result.locator.volumeId &&
          item.lineStart === result.locator.lineStart && item.expectedBlobSha === result.locator.expectedBlobSha)) {
        draftSources.push(result.locator);
      }
      renderDraftSources();
      sourceStatus.textContent = "Referencia adjunta: " + result.citation;
    });
    sourceSelected.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-remove-draft-source]");
      if (!button) return;
      draftSources.splice(Number(button.dataset.removeDraftSource), 1);
      renderDraftSources();
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const project = options.getProject();
      const draft = {
        kind: selected("kind"), status: selected("status"), sourceRefs: draftSources,
        beforeEventId: selected("beforeEventId"), afterEventId: selected("afterEventId"),
        characterId: selected("characterId"), factId: selected("factId"),
        knownAtEventId: selected("knownAtEventId"), requiredAtEventId: selected("requiredAtEventId"),
        eventId: selected("eventId"), locationId: selected("locationId"), momentId: selected("momentId"),
        continuityScope: selected("continuityScope"), sourceCharacterId: selected("sourceCharacterId"),
        targetCharacterId: selected("targetCharacterId"), predicate: selected("predicate"), value: selected("value")
      };
      try {
        const assertion = createAssertion(draft, project, root.WordWaifuNarrativeIndex);
        const records = Array.isArray(project.continuityAssertions) ? project.continuityAssertions : [];
        await commit(records.concat(assertion));
        draftSources = [];
        renderDraftSources();
        form.reset();
        syncKindFields();
      } catch (error) {
        feedback.textContent = String(error && error.message || error);
      }
    });
    $("[data-continuity-run]").addEventListener("click", () => {
      const report = root.WordWaifuContinuityGuard.inspect(options.getProject());
      showReport(report);
      feedback.textContent = "Auditoría ejecutada sobre " + report.assertionCount + " afirmaciones.";
    });
    $("[data-continuity-assertions]").addEventListener("click", async (event) => {
      const button = event.target.closest("button[data-delete-assertion]");
      if (!button) return;
      const id = button.dataset.deleteAssertion;
      const project = options.getProject();
      const records = Array.isArray(project.continuityAssertions) ? project.continuityAssertions : [];
      await commit(records.filter((item) => item.id !== id));
    });
    function refresh() {
      const project = options.getProject();
      const previousVolume = sourceVolume.value;
      sourceVolume.replaceChildren();
      const allVolumesOption = host.ownerDocument.createElement("option");
      allVolumesOption.value = "";
      allVolumesOption.textContent = "Los cinco volúmenes";
      sourceVolume.appendChild(allVolumesOption);
      root.WordWaifuNarrativeIndex.getSources().forEach((source) => {
        const option = host.ownerDocument.createElement("option");
        option.value = source.volumeId;
        option.textContent = source.label;
        sourceVolume.appendChild(option);
      });
      if ([...sourceVolume.options].some((item) => item.value === previousVolume)) sourceVolume.value = previousVolume;
      projectSnapshot = project;
      fillSelect("beforeEventId", project.events || [], (item) => item.title || item.name || item.id);
      fillSelect("afterEventId", project.events || [], (item) => item.title || item.name || item.id);
      fillSelect("knownAtEventId", project.events || [], (item) => item.title || item.name || item.id);
      fillSelect("requiredAtEventId", project.events || [], (item) => item.title || item.name || item.id);
      fillSelect("eventId", project.events || [], (item) => item.title || item.name || item.id);
      fillSelect("characterId", project.characters || [], (item) => item.name || item.id);
      fillSelect("sourceCharacterId", project.characters || [], (item) => item.name || item.id);
      fillSelect("targetCharacterId", project.characters || [], (item) => item.name || item.id);
      fillSelect("locationId", project.locations || [], (item) => item.name || item.id);
      renderAssertionList();
      if (!latestReport) $("[data-continuity-status]").textContent = project.continuityAssertions?.length ? "PENDIENTE" : "NOT_READY";
    }
    syncKindFields();
    refresh();
    return Object.freeze({ refresh, run: () => showReport(root.WordWaifuContinuityGuard.inspect(options.getProject())) });
  }
  return Object.freeze({ createAssertion, mount });
});
