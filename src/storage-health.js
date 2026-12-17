(function (root, factory) {
  "use strict";
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordWaifuStorageHealth = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (root) {
  "use strict";
  function formatBytes(value) {
    if (!Number.isFinite(value) || value < 0) return "No disponible";
    if (value < 1024) return Math.round(value) + " B";
    const units = ["KiB", "MiB", "GiB", "TiB"];
    let size = value / 1024, unit = units[0];
    for (let index = 1; size >= 1024 && index < units.length; index += 1) { size /= 1024; unit = units[index]; }
    return size.toFixed(size >= 100 ? 0 : size >= 10 ? 1 : 2) + " " + unit;
  }
  async function inspectStorage(storage = root.navigator && root.navigator.storage) {
    if (!storage || typeof storage.estimate !== "function") {
      return { supported: false, usage: null, quota: null, available: null, usagePercent: null, persisted: null };
    }
    let estimate = {}, persisted = null, estimateError = null;
    try { estimate = await storage.estimate(); } catch (error) { estimateError = String(error && error.message || error); }
    if (typeof storage.persisted === "function") { try { persisted = await storage.persisted(); } catch { persisted = null; } }
    const usage = Number.isFinite(estimate.usage) ? estimate.usage : null;
    const quota = Number.isFinite(estimate.quota) ? estimate.quota : null;
    return {
      supported: true, usage, quota,
      available: usage !== null && quota !== null ? Math.max(0, quota - usage) : null,
      usagePercent: usage !== null && quota > 0 ? Math.min(100, usage / quota * 100) : null,
      persisted, estimateError
    };
  }
  function formatReport(report) {
    if (!report.supported) return "La API Storage Manager no está disponible en este navegador u origen.";
    if (report.estimateError) return "No se pudo consultar el almacenamiento: " + report.estimateError;
    const durability = report.persisted === true ? "Conservación persistente concedida"
      : report.persisted === false ? "Almacenamiento persistente no concedido" : "Estado de persistencia no disponible";
    const percentage = Number.isFinite(report.usagePercent) ? report.usagePercent.toFixed(1) + "%" : "No disponible";
    return "Uso: " + formatBytes(report.usage) + " · Cuota estimada: " + formatBytes(report.quota) +
      " · Disponible estimado: " + formatBytes(report.available) + " · Ocupación: " + percentage +
      " · " + durability + ". La cuota puede cambiar y esta consulta no prueba agotamiento real.";
  }
  async function requestPersistence(storage = root.navigator && root.navigator.storage) {
    if (!storage || typeof storage.persist !== "function") return {
      supported: false, granted: false, message: "Este navegador no permite solicitar almacenamiento persistente."
    };
    try {
      const granted = await storage.persist();
      return { supported: true, granted: Boolean(granted), message: granted
        ? "El navegador concedió almacenamiento persistente para este origen."
        : "El navegador no concedió almacenamiento persistente. Se mantienen IndexedDB y el respaldo local." };
    } catch (error) {
      return { supported: true, granted: false, message: "No se pudo solicitar persistencia: " + String(error && error.message || error) };
    }
  }
  function mount(options = {}) {
    const host = options.root;
    if (!host || host.dataset.storageHealthMounted) return null;
    host.dataset.storageHealthMounted = "1";
    host.innerHTML =
      '<div class="storage-health-card"><div><p class="eyebrow">DIAGNÓSTICO DEL NAVEGADOR</p><strong>Almacenamiento de este origen</strong>' +
      '<p class="field-help">Consulta de solo lectura sobre uso, cuota estimada y persistencia. No escribe datos para llenar el disco.</p></div>' +
      '<div class="storage-health-actions"><button type="button" id="storage-health-check" class="outline-button" data-storage-health-check>Consultar uso y cuota</button>' +
      '<button type="button" class="quiet-button" data-storage-persist-request>Solicitar almacenamiento persistente</button></div>' +
      '<p class="storage-health-status" data-storage-health-status data-state="idle" role="status" aria-live="polite">Consulta no iniciada. El agotamiento real de cuota requiere una prueba separada y controlada.</p></div>';
    const status = host.querySelector("[data-storage-health-status]");
    const check = host.querySelector("[data-storage-health-check]");
    const persist = host.querySelector("[data-storage-persist-request]");
    let lastReport = null;
    async function refresh() {
      check.disabled = true; status.dataset.state = "loading"; status.textContent = "Consultando estimación del navegador…";
      try {
        lastReport = await inspectStorage();
        status.textContent = formatReport(lastReport);
        status.dataset.state = lastReport.supported && !lastReport.estimateError ? "ready" : "unavailable";
      } finally { check.disabled = false; }
      return lastReport;
    }
    check.addEventListener("click", () => { void refresh(); });
    persist.addEventListener("click", async () => {
      persist.disabled = true; status.dataset.state = "loading"; status.textContent = "Solicitando persistencia al navegador…";
      const result = await requestPersistence();
      status.textContent = result.message;
      status.dataset.state = result.granted ? "ready" : "unavailable";
      try { lastReport = await inspectStorage(); status.textContent += " " + formatReport(lastReport); } catch { /* report remains visible */ }
      persist.disabled = false;
    });
    return Object.freeze({ refresh, inspect: () => lastReport });
  }
  return Object.freeze({ formatBytes, inspectStorage, formatReport, requestPersistence, mount });
});
