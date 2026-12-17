const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");
const { validateAndNormalizeProject } = require("../src/project-schema.js");
require("./test_story_outline.cjs");
require("./test_story_forge.cjs");

const root = path.resolve(__dirname, "..");
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8"
};

function createServer() {
  return http.createServer((request, response) => {
    const url = new URL(request.url, "http://127.0.0.1");
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      response.writeHead(400).end("Invalid path");
      return;
    }
    const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    const filePath = path.resolve(root, relative);
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    fs.readFile(filePath, (error, data) => {
      if (error) {
        response.writeHead(error.code === "ENOENT" ? 404 : 500).end("File unavailable");
        return;
      }
      response.writeHead(200, {
        "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      response.end(data);
    });
  });
}

async function run() {
  const server = createServer();
  let browser;
  const pageErrors = [];
  const consoleErrors = [];
  try {
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", resolve);
    });
    const address = server.address();
    browser = await chromium.launch({ headless: true });
    // Exercise the real app recovery path with a partially migrated local backup.
    // IndexedDB is deliberately disabled so initializeApplication must recover the
    // compatibility copy and run ensureRelationshipStore before persisting it.
    const legacyRecoveryContext = await browser.newContext();
    const legacyRecoveryFixture = {
      schemaVersion: 1,
      project: { id: "legacy-relationship-recovery", name: "Respaldo con relaciones heredadas", description: "Recovery regression fixture." },
      locations: [{
        id: "legacy-recovery-location", name: "Plaza de Prueba", type: "Ciudad", parentId: null,
        description: "Lugar de prueba para la recuperación.", tags: ["test"], population: "", government: "",
        climate: "", marker: [100, 100], characters: ["legacy-char-a", "legacy-char-b"], events: []
      }],
      characters: [
        {
          id: "legacy-char-a", name: "Alba Heredada", age: 20, species: "Humana", role: "Exploradora",
          personality: ["Prudente"], description: "Personaje A del respaldo antiguo.", motivation: "Recuperar sus vínculos.",
          flaw: "Confía en formatos antiguos.", locationHistory: [{ locationId: "legacy-recovery-location", from: "chapter1", to: "now" }],
          relationships: ["legacy-char-b"], status: "canon"
        },
        {
          id: "legacy-char-b", name: "Beto Heredado", age: 22, species: "Humano", role: "Cartógrafo",
          personality: ["Metódico"], description: "Personaje B del respaldo antiguo.", motivation: "Conservar los registros.",
          flaw: "Evita cambiar procedimientos.", locationHistory: [{ locationId: "legacy-recovery-location", from: "chapter1", to: "now" }],
          relationships: ["legacy-char-a"], status: "canon"
        }
      ],
      events: [], organizations: [], relationships: [], stories: [], settings: { time: "now" }
    };
    await legacyRecoveryContext.addInitScript((fixture) => {
      if (location.protocol !== "http:" || location.hostname !== "127.0.0.1") return;
      try {
        Object.defineProperty(window, "indexedDB", { configurable: true, writable: true, value: null });
      } catch {
        try { window.indexedDB.open = () => { throw new Error("IndexedDB deliberately disabled for legacy-recovery regression."); }; } catch { /* The test asserts the fallback outcome below. */ }
      }
      localStorage.setItem("wordwaifu.project.v1", JSON.stringify(fixture));
    }, legacyRecoveryFixture);
    const legacyRecoveryPage = await legacyRecoveryContext.newPage();
    legacyRecoveryPage.on("pageerror", (error) => pageErrors.push("legacy recovery pageerror: " + error.message));
    legacyRecoveryPage.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push("legacy recovery console: " + message.text());
    });
    legacyRecoveryPage.on("requestfailed", (request) => pageErrors.push("legacy recovery request failed: " + request.url() + " · " + request.failure()?.errorText));
    await legacyRecoveryPage.goto("http://127.0.0.1:" + address.port + "/", { waitUntil: "networkidle" });
    try {
      await legacyRecoveryPage.waitForFunction(() => {
        const name = document.querySelector("#project-name")?.textContent || "";
        const status = document.querySelector("#save-status")?.textContent || "";
        return name === "Respaldo con relaciones heredadas" &&
          (status.includes("Proyecto recuperado") || status.includes("Modo de recuperación"));
      }, null, { timeout: 10000 });
    } catch (error) {
      const diagnostic = await legacyRecoveryPage.evaluate(() => ({
        projectName: document.querySelector("#project-name")?.textContent || "",
        saveStatus: document.querySelector("#save-status")?.textContent || "",
        bodyText: document.body.innerText.slice(0, 1200),
        backupPresent: Boolean(localStorage.getItem("wordwaifu.project.v1")),
        hasWorkspace: Boolean(window.WordWaifuProjectWorkspace),
        hasRepository: Boolean(window.WordWaifuProjectRepository),
        hasSchema: Boolean(window.WordWaifuProjectSchema),
        hasEvidenceDock: Boolean(window.WordWaifuEvidenceDock),
        hasContinuityWorkbench: Boolean(window.WordWaifuContinuityWorkbench)
      }));
      throw new Error("Legacy recovery startup timed out. Diagnostic=" + JSON.stringify(diagnostic) +
        " pageErrors=" + pageErrors.join(" | ") + " consoleErrors=" + consoleErrors.join(" | ") +
        " original=" + error.message);
    }
    const legacyRecoveryReport = await legacyRecoveryPage.evaluate(() => {
      const project = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      return {
        name: project.project.name,
        relationships: project.relationships,
        characterLinks: project.characters.map((character) => ({ id: character.id, relationships: character.relationships })),
        status: document.querySelector("#save-status")?.textContent || ""
      };
    });
    assert.equal(legacyRecoveryReport.name, "Respaldo con relaciones heredadas");
    assert.equal(legacyRecoveryReport.relationships.length, 1,
      "An empty central relationship array must not erase reciprocal links during local-backup recovery.");
    assert.equal(legacyRecoveryReport.relationships[0].id, "rel-legacy-legacy-char-a-legacy-char-b");
    assert.deepEqual(
      [legacyRecoveryReport.relationships[0].sourceCharacterId, legacyRecoveryReport.relationships[0].targetCharacterId],
      ["legacy-char-a", "legacy-char-b"]
    );
    assert.deepEqual(legacyRecoveryReport.characterLinks.find((character) => character.id === "legacy-char-a").relationships, ["legacy-char-b"]);
    assert.deepEqual(legacyRecoveryReport.characterLinks.find((character) => character.id === "legacy-char-b").relationships, ["legacy-char-a"]);
    assert.match(legacyRecoveryReport.status, /respaldo local|Modo de recuperación|Proyecto recuperado/i);
    process.stdout.write("PASS app recovery migration: empty central store preserves legacy character links in the local backup.\\n");
    await legacyRecoveryContext.close();

    // Command list output must display imported project strings as text, never parse them as markup.
    const xssFixture = JSON.parse(JSON.stringify(legacyRecoveryFixture));
    xssFixture.project.id = "command-xss-regression";
    xssFixture.project.name = "Command XSS Regression";
    const xssCharacterPayload = '<img src=x onerror="window.__wordwaifuXssExecuted=1">';
    const xssLocationPayload = '<svg onload="window.__wordwaifuXssExecuted=2"></svg>';
    xssFixture.characters[0].name = xssCharacterPayload;
    xssFixture.characters[0].role = xssLocationPayload;
    xssFixture.locations[0].name = xssLocationPayload;
    xssFixture.locations[0].type = xssCharacterPayload;
    const xssContext = await browser.newContext();
    await xssContext.addInitScript((fixture) => {
      window.__wordwaifuXssExecuted = 0;
      try {
        Object.defineProperty(window, "indexedDB", { configurable: true, writable: true, value: null });
      } catch {
        try { window.indexedDB.open = () => { throw new Error("IndexedDB disabled for command XSS regression."); }; } catch { /* localStorage fallback is asserted below */ }
      }
      localStorage.setItem("wordwaifu.project.v1", JSON.stringify(fixture));
    }, xssFixture);
    const xssPage = await xssContext.newPage();
    await xssPage.goto("http://127.0.0.1:" + address.port + "/", { waitUntil: "networkidle" });
    await xssPage.waitForFunction(() => document.querySelector("#project-name")?.textContent === "Command XSS Regression", { timeout: 10000 });
    await xssPage.locator('.nav-item[data-view="commands"]').click();
    await xssPage.locator("#command-input").fill("listar personajes");
    await xssPage.locator("#command-form button[type=submit]").click();
    await xssPage.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const characterCommandReport = await xssPage.evaluate(() => ({
      text: document.querySelector("#command-log").textContent,
      injectedElements: document.querySelectorAll("#command-log img, #command-log svg, #command-log script").length,
      executed: window.__wordwaifuXssExecuted
    }));
    assert.ok(characterCommandReport.text.includes(xssCharacterPayload));
    assert.ok(characterCommandReport.text.includes(xssLocationPayload));
    assert.equal(characterCommandReport.injectedElements, 0, "Character list must not parse project names, roles or locations as HTML.");
    assert.equal(characterCommandReport.executed, 0, "Character list must not execute imported event-handler markup.");

    await xssPage.locator("#command-input").fill("listar lugares");
    await xssPage.locator("#command-form button[type=submit]").click();
    await xssPage.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const locationCommandReport = await xssPage.evaluate(() => ({
      text: document.querySelector("#command-log").textContent,
      injectedElements: document.querySelectorAll("#command-log img, #command-log svg, #command-log script").length,
      executed: window.__wordwaifuXssExecuted
    }));
    assert.ok(locationCommandReport.text.includes(xssLocationPayload));
    assert.ok(locationCommandReport.text.includes(xssCharacterPayload));
    assert.equal(locationCommandReport.injectedElements, 0, "Location list must not parse project names or types as HTML.");
    assert.equal(locationCommandReport.executed, 0, "Location list must not execute imported event-handler markup.");
    process.stdout.write("PASS command output XSS regression: imported character/location markup stays inert text.\\n");
    await xssContext.close();


    const context = await browser.newContext();
    const page = await context.newPage();
    page.on("pageerror", (error) => pageErrors.push(error.stack || error.message));
    page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
    await page.goto("http://127.0.0.1:" + address.port + "/", { waitUntil: "networkidle" });
    const scriptSources = await page.evaluate(() =>
      Array.from(document.querySelectorAll("script[src]"))
        .map(script => new URL(script.src, document.baseURI).pathname)
    );
    const duplicateScriptSources = scriptSources.filter((source, index) => scriptSources.indexOf(source) !== index);
    assert.deepEqual(duplicateScriptSources, [], "Each classic script must be included only once; duplicate tags initialize modules and event handlers more than once.");
    assert.equal(scriptSources.filter(source => source === "/src/art-studio.js").length, 1,
      "Art Studio must initialize exactly once.");
    try {
      await page.waitForFunction(() => {
        const status = document.querySelector("#save-status")?.textContent || "";
        return [
          "Proyecto recuperado y guardado en IndexedDB", "Proyecto cargado desde IndexedDB",
          "Proyecto recuperado desde el respaldo local", "Guardado en IndexedDB",
          "Respaldo local disponible", "No se pudo guardar: exportá una copia"
        ].some(message => status.includes(message)) ||
          status.startsWith("Proyecto recuperado ·") || status.startsWith("Modo de recuperación");
      }, { timeout: 10000 });
    } catch (error) {
      const diagnostics = await page.evaluate(() => ({
        saveStatus: document.querySelector("#save-status")?.textContent || null,
        shellInert: document.querySelector(".app-shell")?.inert ?? null,
        appModuleLoaded: Boolean(window.WordWaifuLoreCorpus),
        repositoryLoaded: Boolean(window.WordWaifuProjectRepository)
      }));
      process.stdout.write("BOOT_DIAGNOSTICS: " + JSON.stringify({ diagnostics, pageErrors, consoleErrors }) + "\n");
      throw error;
    }

    assert.match(await page.title(), /WordWaifu/);
    assert.equal(await page.locator("#project-name").innerText(), "Las Crónicas de Asteria");
    assert.equal(await page.locator("#home-view").isVisible(), true);
    assert.match(await page.locator("#home-view").innerText(), /De la idea a la novela/);

    // The app now opens on the start center after every reload; existing legacy smoke
    // scenarios explicitly resume the Atlas before using Atlas-only controls or details.
    const reopenAtlasAfterReload = async () => {
      await page.waitForFunction(() => {
        const shell = document.querySelector(".app-shell");
        return Boolean(shell && !shell.inert);
      }, null, { timeout: 10000 });
      await page.locator('.nav-item[data-view="atlas"]').click();
    };
    await page.locator('.nav-item[data-view="volumes"]').click();
    await page.waitForFunction(() => document.querySelector("#volume-library-status")?.dataset.state === "ready", { timeout: 20000 });
    await page.locator('[data-role="volume"]').selectOption("v02");
    await page.waitForFunction(() => document.querySelector("#volume-library-status")?.dataset.volumeId === "v02", { timeout: 20000 });
    assert.match(await page.locator('[data-role="content"]').innerText(), /Pr[oó]logo/i);
    assert.equal((await page.locator('[data-role="content"]').innerText()).includes("iVBORw"), false);
    await page.locator('[data-role="query"]').fill("Prólogo");
    await page.locator('[data-role="search"]').click();
    assert.ok(Number(await page.locator('[data-role="count"]').innerText()) > 0);

    // Shared evidence dock is available while navigating modules and opens a real Markdown locator.
    await page.locator("#evidence-dock [data-evidence-query]").fill("Bell Cranel");
    await page.locator("#evidence-dock form button[type=submit]").click();
    await page.waitForFunction(() =>
      document.querySelector("#evidence-dock [data-evidence-status]")?.textContent.includes("5/5 volúmenes examinados"),
      null, { timeout: 60000 });
    assert.ok(await page.locator("#evidence-dock .evidence-dock-result").count() > 0);
    await page.evaluate(() => {
      window.__wordWaifuSourceOpenRequest = null;
      window.__wordWaifuSourceOpen = null;
      document.addEventListener("wordwaifu:open-source-request", (event) => {
        window.__wordWaifuSourceOpenRequest = event.detail || null;
      });
      document.querySelector("#volume-library-view")?.addEventListener("wordwaifu:open-source", (event) => {
        window.__wordWaifuSourceOpen = event.detail || null;
      });
    });
    await page.locator("#evidence-dock .evidence-dock-result").first().click();
    try {
      await page.waitForFunction(() =>
        document.querySelector("#volume-library-status")?.dataset.state === "ready" &&
        /Bell Cranel/i.test(document.querySelector('[data-role="content"]')?.textContent || ""),
        null, { timeout: 30000 });
    } catch (error) {
      const diagnostic = await page.evaluate(() => ({
        request: window.__wordWaifuSourceOpenRequest,
        openEvent: window.__wordWaifuSourceOpen,
        selectedVolume: document.querySelector('[data-role="volume"]')?.value || "",
        title: document.querySelector('[data-role="title"]')?.textContent || "",
        status: document.querySelector("#volume-library-status")?.textContent || "",
        statusState: document.querySelector("#volume-library-status")?.dataset.state || "",
        statusVolumeId: document.querySelector("#volume-library-status")?.dataset.volumeId || "",
        page: document.querySelector('[data-role="page"]')?.textContent || "",
        contentStart: (document.querySelector('[data-role="content"]')?.textContent || "").slice(0, 300),
        contentHasBell: /Bell Cranel/i.test(document.querySelector('[data-role="content"]')?.textContent || "")
      }));
      throw new Error("Markdown source navigation timed out. Diagnostic=" + JSON.stringify(diagnostic) +
        " pageErrors=" + pageErrors.join(" | ") + " original=" + error.message);
    }

    // Create a confirmed, source-backed event-order assertion in the active project.
    await page.locator('.nav-item[data-view="continuity"]').click();
    await page.locator('#continuity-view [data-field="kind"]').selectOption("event-order");
    const eventIds = await page.locator('#continuity-view [data-field="beforeEventId"] option').evaluateAll(items =>
      items.map(item => item.value).filter(Boolean));
    assert.ok(eventIds.length >= 2, "Continuity Guard needs at least two project events for the temporal test.");
    await page.locator('#continuity-view [data-field="beforeEventId"]').selectOption(eventIds[0]);
    await page.locator('#continuity-view [data-field="afterEventId"]').selectOption(eventIds[1]);
    await page.locator('#continuity-view [data-source-volume]').selectOption("v01");
    await page.locator('#continuity-view [data-source-query]').fill("Bell Cranel");
    await page.locator('#continuity-view [data-source-search]').click();
    await page.waitForFunction(() =>
      document.querySelectorAll("#continuity-view .continuity-source-result").length > 0,
      null, { timeout: 30000 });
    await page.locator("#continuity-view .continuity-source-result").first().click();
    assert.notEqual(await page.locator("#continuity-view [data-source-selected]").innerText(), "Sin referencias adjuntas.");
    await page.locator("#continuity-view [data-continuity-form] button[type=submit]").click();
    await page.waitForFunction(() =>
      document.querySelectorAll("#continuity-view .continuity-assertion-card").length === 1,
      null, { timeout: 10000 });
    await page.locator("#continuity-view [data-continuity-run]").click();
    assert.equal(await page.locator("#continuity-view [data-continuity-status]").innerText(), "PASS");
    assert.match(await page.locator("#continuity-view [data-continuity-report]").innerText(), /No se detectaron contradicciones/);

    // Responsive regression at compact phone, common phone and tablet widths.
    for (const viewport of [{width:360,height:800},{width:390,height:844},{width:768,height:1024}]) {
      await page.setViewportSize(viewport);
      assert.equal(await page.locator("#continuity-view").evaluate(e => e.scrollWidth <= e.clientWidth + 2), true,
        "Continuity view should not overflow horizontally at " + viewport.width + " px.");
      assert.equal(await page.locator("#evidence-dock").evaluate(e => e.scrollWidth <= e.clientWidth + 2), true,
        "Shared evidence dock should not overflow horizontally at " + viewport.width + " px.");
    }
    await page.locator('.nav-item[data-view="home"]').click();
    await page.setViewportSize({width:390,height:844});
    assert.equal(await page.locator("#home-view").evaluate(e=>e.scrollWidth<=e.clientWidth+2),true);
    await page.setViewportSize({width:1280,height:900});
    await page.locator('.nav-item[data-view="atlas"]').click();
    const assistantStorageBefore = await page.evaluate(() => ({
      localStorage: Object.entries(localStorage).sort(([a], [b]) => a.localeCompare(b)),
      sessionStorage: Object.entries(sessionStorage).sort(([a], [b]) => a.localeCompare(b))
    }));
    const assistantExternalRequests = [];
    page.on("request", (request) => {
      if (!request.url().startsWith("http://127.0.0.1:")) assistantExternalRequests.push(request.url());
    });
    await page.locator("#narrative-assistant-open").click();
    assert.equal(await page.locator("#narrative-assistant-dialog").getAttribute("data-open"), "true");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "na-task", "Opening the dialog should move keyboard focus inside it.");
    await page.keyboard.press("Shift+Tab");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "na-close", "Shift+Tab from the first control must wrap to the last control.");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "na-task", "Tab from the last control must wrap to the first control.");
    assert.equal(await page.locator("#na-copy").isDisabled(), true, "Prompt copying must be disabled before explicit consent.");
    await page.locator("#na-source").fill("Fragmento de prueba, sin datos privados.");
    await page.locator("#na-consent").check();
    assert.equal(await page.locator("#na-copy").isDisabled(), false, "Explicit consent plus a non-empty fragment should enable copying.");
    await page.locator("#na-context").fill("Contexto modificado después del consentimiento.");
    assert.equal(await page.locator("#na-consent").isChecked(), false, "Editing context must revoke consent for the previous prompt.");
    assert.equal(await page.locator("#na-copy").isDisabled(), true, "Editing context must disable sharing until consent is given again.");
    await page.locator("#na-consent").check();
    await page.locator("#na-task").selectOption("continuity");
    assert.equal(await page.locator("#na-consent").isChecked(), false, "Changing the task must revoke consent.");
    await page.locator("#na-consent").check();
    await page.locator("#na-source").fill("A different fragment.");
    assert.equal(await page.locator("#na-consent").isChecked(), false, "Editing the fragment must revoke consent.");
    assert.equal(await page.locator("#na-chatgpt").isDisabled(), true, "Provider handoff must stay disabled after an edit until re-consent.");
    await page.locator("#na-consent").check();
    await page.locator("#na-close").click();
    assert.equal(await page.locator("#na-consent").isChecked(), false, "Closing the micro-window must revoke the transient consent.");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "narrative-assistant-open", "Closing the dialog must restore focus to its opener.");
    const assistantStorageAfter = await page.evaluate(() => ({
      localStorage: Object.entries(localStorage).sort(([a], [b]) => a.localeCompare(b)),
      sessionStorage: Object.entries(sessionStorage).sort(([a], [b]) => a.localeCompare(b))
    }));
    assert.deepEqual(assistantStorageAfter, assistantStorageBefore, "The assistant must not persist fragment/context/task or consent in web storage.");
    assert.deepEqual(assistantExternalRequests, [], "Editing and closing the assistant must not make external network requests.");
    process.stdout.write("PASS narrative assistant: sharing controls require explicit consent and reset on close.\\n");
    process.stdout.write("PASS browser load: application renders in Chromium.\n");
    const appPersistence = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const recovery = await repository.loadActive();
      const project = recovery.project;
      const backup = repository.readBackup().project;
      const record = project ? await repository.read("projects", project.project.id) : null;
      const metadata = await repository.read("metadata", "activeProjectId");
      repository.close();
      return {
        backend: recovery.backend,
        projectName: project?.project.name,
        backupName: backup?.project.name,
        recordName: record?.data?.project?.name,
        activeProjectId: metadata?.value
      };
    });
    assert.equal(appPersistence.projectName, "Las Crónicas de Asteria");
    assert.equal(appPersistence.recordName, appPersistence.projectName, "The app boot must persist the initial project to IndexedDB.");
    assert.equal(appPersistence.activeProjectId, "project-asteria");
    assert.equal(appPersistence.backupName, appPersistence.projectName, "The local backup must match the loaded project.");
    process.stdout.write("PASS app persistence boot: IndexedDB record, active pointer and local backup agree.\n");

    // Selectively ported universe explorer: real current DanMachi registry + researched Code Geass graph.
    assert.equal(scriptSources.filter(source => source === "/src/universe-graph.js").length, 1);
    assert.equal(scriptSources.filter(source => source === "/src/universe-explorer.js").length, 1);
    await page.locator('.nav-item[data-view="universes"]').click();
    await page.locator("#universe-search").waitFor();
    await page.locator("#universe-search").fill("Lelouch");
    await page.locator('#universe-search-results [data-explorer-open="CG-CHAR-LELOUCH"]').click();
    assert.match(await page.locator("#universe-entity-panel").innerText(), /Lelouch/i);
    await page.locator('[data-explorer-action="open:CG-CHAR-CC"]').first().click();
    assert.match(await page.locator("#universe-entity-panel").innerText(), /C\.C\./i);
    await page.locator("#universe-search").fill("Ryu Lion");
    await page.locator('#universe-search-results [data-explorer-open="CHAR-RYUU-LION"]').click();
    assert.match(await page.locator("#universe-entity-panel").innerText(), /Ryu Lion/i);
    assert.ok(await page.locator("#universe-entity-panel").innerText().then(text => text.includes("Astrea Familia")));
    process.stdout.write("PASS universe explorer: search, source-aware details and relationship navigation work for Code Geass and DanMachi.\\n");

    // Mythic catalog: monster forms expose the three mandatory design pillars and are searchable by form details.
    await page.locator('.nav-item[data-view="mythic-catalog"]').click();
    await page.locator("#mythic-search").fill("Hidra de Lerna");
    await page.locator('#mythic-catalog-content [data-open-entity="GRC-HYDRA-LERNAEAN"]').click();
    const hydraDossier = await page.locator("#mythic-catalog-content").innerText();
    assert.match(hydraDossier, /Manifestaciones heroicas/);
    assert.match(hydraDossier, /Arma característica \/ arma natural/);
    assert.match(hydraDossier, /Vestimenta \/ símbolo del mito/);
    assert.match(hydraDossier, /Ataque que resume el mito/);
    assert.match(hydraDossier, /Hidra · Larva/);
    assert.match(hydraDossier, /Hidra · Épica/);
    assert.match(hydraDossier, /Hidra · Dark/);
    process.stdout.write("PASS mythic catalog: Hydra dossier renders four forms and the three weapon/outfit/myth-attack pillars.\\n");
    await page.locator("#mythic-draft-title").fill("Prueba de manifestación editable");
    await page.locator("#mythic-draft-manifestation-name").fill("Hidra · Prueba");
    await page.locator("#mythic-draft-manifestation-stage").fill("Épica");
    await page.locator("#mythic-draft-weapon").fill("Cabezas regenerativas");
    await page.locator("#mythic-draft-outfit").fill("Escamas de Lerna");
    await page.locator("#mythic-draft-totality-attack").fill("La regeneración obliga a resolver la raíz del mal");
    await page.locator("#mythic-save-draft").click();
    await page.waitForFunction(() => document.querySelector("#mythic-generator-status")?.textContent.includes("Propuesta guardada en el proyecto"), { timeout: 5000 });
    const savedManifestation = await page.locator("#mythic-saved-proposals").innerText();
    assert.match(savedManifestation, /Cabezas regenerativas/);
    assert.match(savedManifestation, /Escamas de Lerna/);
    assert.match(savedManifestation, /La regeneración obliga a resolver la raíz del mal/);
    process.stdout.write("PASS mythic editor: weapon, mythic outfit and totality attack are independently editable and saved in the project.\\n");
    // Story Foundry: create, edit, persist, import the repository's complete Markdown novel, and verify chapter text survives.
    await page.locator('.nav-item[data-view="stories"]').click();
    const storyViewState = await page.evaluate(() => ({
      title: document.querySelector("#view-title")?.textContent,
      directoryHidden: document.querySelector("#directory-view")?.classList.contains("hidden"),
      activeStoriesNav: document.querySelector('.nav-item[data-view="stories"]')?.classList.contains("active"),
      createButtonPresent: Boolean(document.querySelector("#story-create-button")),
      directoryHeading: document.querySelector("#directory-view .directory-heading")?.innerText || null,
      directoryHtml: document.querySelector("#directory-view")?.innerHTML.slice(0, 500) || null
    }));
    storyViewState.pageErrors = pageErrors.slice();
    storyViewState.consoleErrors = consoleErrors.slice();
    assert.equal(storyViewState.title, "Historias y novelas",
      "Story navigation must render the stories view: " + JSON.stringify(storyViewState));
    assert.equal(storyViewState.directoryHidden, false,
      "The directory must be visible before creating a story: " + JSON.stringify(storyViewState));
    assert.equal(storyViewState.createButtonPresent, true,
      "Stories view must expose its create action after navigation: " + JSON.stringify(storyViewState));
    await page.locator("#story-create-button").click();
    await page.locator("#story-meta-form").waitFor();
    // Story concept and character generators must be wired to the current editor and persist non-destructive suggestions.
    await page.locator("#story-meta-form [name='storyWorldType']").selectOption("cyberpunk-dystopia");
    await page.locator("#story-generate-concept-button").click();
    try {
      await page.waitForFunction(() =>
        (document.querySelector("#story-concept-status")?.textContent || "").includes("Concepto generado y guardado") &&
        (document.querySelector("#story-meta-form [name='storyPremise']")?.value || "").length > 40,
        { timeout: 10000 });
    } catch (error) {
      const conceptDiagnostic = await page.evaluate(() => ({
        status: document.querySelector("#story-concept-status")?.textContent || null,
        premiseLength: (document.querySelector("#story-meta-form [name='storyPremise']")?.value || "").length,
        forgeAvailable: typeof window.WordWaifuStoryForge?.generateConcept === "function",
        reviewPanelExists: Boolean(document.querySelector(".story-review-panel")),
        metaFormExists: Boolean(document.querySelector("#story-meta-form")),
        consoleState: document.querySelector("#story-editor-status")?.textContent || null
      }));
      throw new Error("Story concept diagnostic: " + JSON.stringify({ conceptDiagnostic, pageErrors, consoleErrors }) + "; " + error.message);
    }
    const generatedPremise = await page.locator("#story-meta-form [name='storyPremise']").inputValue();
    assert.ok(generatedPremise.length > 40, "Concept generator must fill a substantive premise.");
    assert.ok((await page.locator("#story-meta-form [name='storyWorldRules']").inputValue()).length > 30, "Concept generator must populate world rules.");
    assert.ok((await page.locator("#story-meta-form [name='storyRevealSecret']").inputValue()).length > 20, "Concept generator must populate a mystery/reveal seed.");
    await page.locator("#story-character-role").selectOption("antagonist");
    const castBeforeGenerator = await page.locator("#story-meta-form [name='storyCastPlan']").inputValue();
    await page.locator("#story-generate-character-button").click();
    await page.waitForFunction(() => (document.querySelector("#story-character-generator-status")?.textContent || "").includes("Personaje añadido y guardado"), { timeout: 10000 });
    const castAfterGenerator = await page.locator("#story-meta-form [name='storyCastPlan']").inputValue();
    const personalityAfterGenerator = await page.locator("#story-meta-form [name='storyPersonalityPlan']").inputValue();
    assert.ok(castAfterGenerator.length > castBeforeGenerator.length, "Character generator must append to the existing cast text.");
    assert.ok(castAfterGenerator.includes("Antagonista"), "Selected character role must be reflected in the generated cast entry.");
    assert.ok(personalityAfterGenerator.includes("Límite/coste:"), "Character generation must include a capacity limitation or cost.");
    assert.equal(await page.locator("#story-meta-form [name='storyPremise']").inputValue(), generatedPremise, "Adding a character must not overwrite the generated premise.");
    // The companion action must fill gaps without overwriting user-authored fields.
    await page.locator("#story-meta-form [name='storyPremise']").fill("Premisa manual que no debe sustituirse.");
    await page.locator("#story-meta-form [name='storyWorldRules']").fill("");
    await page.locator("#story-meta-form [name='storyWorldDynamics']").fill("");
    await page.locator("#story-meta-form [name='storyRevealSecret']").fill("");
    await page.locator("#story-bible-generate-button").click();
    await page.waitForFunction(() => (document.querySelector("#story-concept-status")?.textContent || "").includes("Completados") &&
      (document.querySelector("#story-meta-form [name='storyWorldRules']")?.value || "").length > 30, { timeout: 10000 });
    assert.equal(await page.locator("#story-meta-form [name='storyPremise']").inputValue(), "Premisa manual que no debe sustituirse.");
    assert.ok((await page.locator("#story-meta-form [name='storyWorldDynamics']").inputValue()).length > 30, "Bible fill must populate empty world dynamics.");
    assert.ok((await page.locator("#story-meta-form [name='storyRevealSecret']").inputValue()).length > 20, "Bible fill must populate an empty reveal secret.");
    process.stdout.write("PASS story bible generator: fills empty fields only and preserves user-authored text.\\n");
    // Clear only temporary test content so the existing persistence/import scenario keeps its established assertions.
    await page.evaluate(() => {
      const form = document.querySelector("#story-meta-form");
      ["storyDescription","storyPremise","storyConflict","storyCastPlan","storyPersonalityPlan","storyAntagonistPlan","storyRomancePlan","storyTraumaPlan","storyWorldRules","storyWorldDynamics","storyRevealSecret","storyRevealClues","storyRevealTiming","storyRevealConsequences","storyPowerCatalog","storyPantheon","storyEnsemble","storyArcs"].forEach(name => {
        const field = form?.elements.namedItem(name);
        if (field) field.value = "";
      });
      const reveal = form?.elements.namedItem("storyRevealType");
      if (reveal) reveal.value = "none";
      const world = form?.elements.namedItem("storyWorldType");
      if (world) world.value = "unspecified";
    });
    process.stdout.write("PASS story generators: UI creates and saves a concept, appends a role-specific character, and preserves the concept when adding the character.\n");
    await page.locator("#story-meta-form [name='storyName']").fill("Historia de prueba");
    await page.locator("#story-meta-form [name='storyDescription']").fill("Sinopsis de prueba para comprobar el guardado.");
    await page.locator("#story-meta-form [name='storyPremise']").fill("Una premisa editable.");
    await page.locator("#story-meta-form [name='storyConflict']").fill("Un conflicto verificable.");
    await page.locator("#story-meta-form [name='storyArcs']").fill("Protagonista: miedo → decisión → cambio");
    await page.locator("#story-meta-form [name='storyWorldType']").selectOption("active-apocalypse-military-sf");
    await page.locator("#story-meta-form [name='storyWorldRules']").fill("La humanidad vive tras defensas; las salidas consumen recursos escasos.");
    await page.locator("#story-meta-form [name='storyWorldDynamics']").fill("Cada derrota reduce el territorio seguro y aumenta la presión sobre civiles y soldados.");
    await page.locator("#story-meta-form [name='storyRevealType']").selectOption("card-contract-game");
    await page.locator("#story-meta-form [name='storyRevealSecret']").fill("Las dos cartas centrales son entidades mitológicas creadas por la misma autora.");
    await page.locator("#story-meta-form [name='storyRevealClues']").fill("Las cartas comparten un símbolo antiguo y reaccionan antes de que se anuncie cada duelo.");
    await page.locator("#story-meta-form [name='storyRevealTiming']").fill("Final del segundo arco, tras descubrirse el archivo original.");
    await page.locator("#story-meta-form [name='storyRevealConsequences']").fill("Las reglas del juego cambian y los rivales deben decidir si cooperan.");
    await page.locator("#story-meta-form [name='storyPantheon']").fill("Diosa A: quiere recuperar su libertad, discute con el protagonista y protege a una amiga por una deuda antigua.");
    await page.locator("#story-meta-form [name='storyEnsemble']").fill("Piloto: teme fallar | rivalidad con el equipo | salva a un compañero | aprende a confiar | capítulos 2 y 5.");
    await page.locator("#story-meta-form [name='storyPowerCatalog']").fill("Nombre: Geas de mandato\nCategoría: mental / contrato\nPotencia: 4/5 · Técnica: alta\nActivación: contacto visual directo y orden verbal\nPrecio: erosiona la identidad\nLímites: una orden por objetivo\nEvolución: I control breve → II compulsión → III ya no puede desactivarse\nConsecuencias: el poder altera las relaciones.");
    await page.locator("#story-meta-form button[type='submit']").click();
    await page.waitForFunction(() => document.querySelector("#story-editor-status")?.textContent.includes("Historia guardada en el proyecto local."), { timeout: 10000 });
    assert.equal(await page.locator("#story-meta-form [name='storyWorldType']").inputValue(), "active-apocalypse-military-sf");
    assert.equal(await page.locator("#story-meta-form [name='storyWorldRules']").inputValue(), "La humanidad vive tras defensas; las salidas consumen recursos escasos.");
    assert.equal(await page.locator("#story-meta-form [name='storyWorldDynamics']").inputValue(), "Cada derrota reduce el territorio seguro y aumenta la presión sobre civiles y soldados.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealType']").inputValue(), "card-contract-game");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealSecret']").inputValue(), "Las dos cartas centrales son entidades mitológicas creadas por la misma autora.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealClues']").inputValue(), "Las cartas comparten un símbolo antiguo y reaccionan antes de que se anuncie cada duelo.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealTiming']").inputValue(), "Final del segundo arco, tras descubrirse el archivo original.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealConsequences']").inputValue(), "Las reglas del juego cambian y los rivales deben decidir si cooperan.");
    assert.equal(await page.locator("#story-meta-form [name='storyPantheon']").inputValue(), "Diosa A: quiere recuperar su libertad, discute con el protagonista y protege a una amiga por una deuda antigua.");
    assert.equal(await page.locator("#story-meta-form [name='storyEnsemble']").inputValue(), "Piloto: teme fallar | rivalidad con el equipo | salva a un compañero | aprende a confiar | capítulos 2 y 5.");
    assert.ok((await page.locator("#story-meta-form [name='storyPowerCatalog']").inputValue()).includes("III ya no puede desactivarse"), "power evolution and irreversible stage must persist");
    // Power idea generator appends varied proposals without overwriting the user's hand-written Geass.
    await page.locator("#story-power-generate-button").click();
    await page.waitForFunction(() => document.querySelector("#story-power-generator-status")?.textContent.includes("Idea añadida:"), { timeout: 10000 });
    const firstGeneratedCatalog = await page.locator("#story-meta-form [name='storyPowerCatalog']").inputValue();
    await page.locator("#story-power-generate-button").click();
    await page.waitForFunction((previous) => {
      const current = document.querySelector("#story-meta-form [name='storyPowerCatalog']")?.value || "";
      return current.length > previous.length && (document.querySelector("#story-power-generator-status")?.textContent || "").includes("Idea añadida:");
    }, firstGeneratedCatalog, { timeout: 10000 });
    const generatedCatalog = await page.locator("#story-meta-form [name='storyPowerCatalog']").inputValue();
    const generatedNames = generatedCatalog.split("\n").filter(line => line.startsWith("Nombre: ")).map(line => line.slice("Nombre: ".length));
    assert.ok(generatedCatalog.includes("Geas de mandato"), "generator must preserve the user's existing power");
    assert.ok(generatedNames.length >= 3, "both generated proposals should be appended alongside the user's existing power");
    assert.equal(new Set(generatedNames).size, generatedNames.length, "generator must not duplicate names already in the catalog or earlier proposals");
    assert.ok(generatedCatalog.includes("Evolución:") && generatedCatalog.includes("Consecuencias:"), "generated ideas must include progression and narrative consequences");
    process.stdout.write("PASS power generator: appends varied powers, preserves manual entries, and includes evolution and consequences.\\n");
    // Synonym/antonym helper finds Spanish and English entries and replaces selected manuscript text without losing the draft.
    const premiseField = page.locator("#story-meta-form [name='storyPremise']");
    await premiseField.fill("El bosque era oscuro.");
    await premiseField.evaluate((node) => node.setSelectionRange(10, 13));
    await page.locator("#story-word-query").fill("era");
    await page.locator("#story-word-search-button").click();
    await page.getByRole("button", { name: "resultaba", exact: true }).click();
    assert.equal(await premiseField.inputValue(), "El bosque resultaba oscuro.", "clicking a synonym must replace the selected word in the active text field");
    await page.locator("#story-word-query").fill("grow");
    await page.locator("#story-word-search-button").click();
    assert.ok(await page.locator("#story-word-results").getByRole("button", { name: "flourish", exact: true }).count(), "word helper must support English input with Spanish alternatives");
    assert.ok(await page.locator("#story-word-results").getByRole("button", { name: "wither", exact: true }).count(), "word helper must display antonyms/contrasts");
    process.stdout.write("PASS word alternatives: searches synonyms/antonyms and replaces selected text.\\n");
    await page.locator("#story-add-chapter-button").click();
    await page.waitForFunction(() => document.querySelectorAll(".story-chapter-form").length === 1, { timeout: 5000 });
    assert.equal(await page.locator(".story-chapter-form").count(), 1, "The editor must add a chapter to a story.");
    await page.locator(".story-chapter-form [name='chapterTitle']").fill("Capítulo de prueba");
    await page.locator(".story-chapter-form [name='chapterContent']").fill("Texto de capítulo que debe persistir íntegro.");
    await page.locator(".story-chapter-form button[type='submit']").click();
    await page.waitForFunction(() => document.querySelectorAll(".story-chapter-form").length === 1);
    assert.equal(await page.locator(".story-chapter-form [name='chapterContent']").inputValue(), "Texto de capítulo que debe persistir íntegro.");
    page.once("dialog", dialog => dialog.accept());
    await page.locator("#story-import-file").setInputFiles({
      name: "las-campanas-de-asteria.md",
      mimeType: "text/markdown",
      buffer: fs.readFileSync(path.join(root, "stories", "original", "las-campanas-de-asteria.md"))
    });
    await page.waitForFunction(() => document.querySelectorAll(".story-chapter-form").length === 4, { timeout: 5000 });
    assert.equal(await page.locator("#story-meta-form [name='storyName']").inputValue(), "Las campanas de Asteria");
    assert.ok((await page.locator(".story-chapter-form [name='chapterContent']").first().inputValue()).length > 500,
      "Markdown import must preserve the full chapter body, not just its first paragraph.");
    assert.ok((await page.locator("#story-meta-form [name='storyArcs']").inputValue()).split("\n").length >= 4,
      "Markdown import must preserve the protagonist arcs, not stop at the first character. Actual: " + JSON.stringify(await page.locator("#story-meta-form [name='storyArcs']").inputValue()));
    assert.ok((await page.locator(".story-chapter-form [name='chapterTitle']").nth(3).inputValue()).includes("Un lugar en el mapa"));
    page.once("dialog", dialog => dialog.accept());
    await page.locator("#story-import-file").setInputFiles({ name: "twist-roundtrip.md", mimeType: "text/markdown", buffer: Buffer.from("# Prueba de revelación\n\n## Sinopsis\n\nUna partida altera el mundo.\n\n## Conflicto central\n\nDescubrir el origen del juego.\n\n## Cantidad de capítulos\n\n12\n\n## Tipo de final\n\nopen\n\n## Personajes centrales y objetivos\n\nMara protege el barrio y aprende a delegar.\n\n## Personalidades y voces del elenco\n\nMara usa humor defensivo; Ivo habla con precisión.\n\n## Antagonista o fuerza opositora\n\nLa directora controla la energía.\n\n## Romance y vínculos afectivos\n\nMara e Ivo construyen confianza lentamente.\n\n## Traumas, heridas y recuperación\n\nMara aprende a pedir apoyo tras una pérdida.\n\n## Tipo de mundo\n\nurban-supernatural\n\n## Reglas del mundo\n\nCada carta cobra un precio.\n\n## Dinámica del mundo\n\nLas derrotas alteran la ciudad.\n\n## Motor de revelación\n\ncard-contract-game\n\n## Secreto central\n\nLas cartas son entidades mitológicas.\n\n## Pistas y falsas interpretaciones\n\nComparten el mismo sello.\n\n## Momento de revelación\n\nFinal del segundo arco.\n\n## Consecuencias del giro\n\nLos antiguos rivales cooperan.\n\n## Panteón y papel de las diosas\n\nLa diosa quiere recuperar su libertad y protege a una amiga por una deuda antigua.\n\n## Reparto coral y arcos individuales\n\nPiloto: miedo al fracaso | rivalidad con el equipo | aprende a confiar.\n\n## Catálogo de poderes y evolución\n\nNombre: Geas de mandato\nCategoría: mental / contrato\nPotencia: 4/5\nActivación: contacto visual directo\nPrecio: erosiona la identidad\nEvolución: I control breve → III ya no puede desactivarse\n\n## Capítulo 1 — El primer duelo\n\nLa carta pronunció un nombre olvidado.", "utf8") });
    await page.waitForFunction(() => document.querySelector("#story-meta-form [name='storyName']")?.value === "Prueba de revelación", { timeout: 5000 });
    assert.equal(await page.locator("#story-meta-form [name='storyWorldType']").inputValue(), "urban-supernatural");
    assert.equal(await page.locator("#story-meta-form [name='storyWorldRules']").inputValue(), "Cada carta cobra un precio.");
    assert.equal(await page.locator("#story-meta-form [name='storyChapterCount']").inputValue(), "12", "Markdown import must preserve planned chapter count");
    assert.equal(await page.locator("#story-meta-form [name='storyEndingType']").inputValue(), "open", "Markdown import must preserve ending mode");
    assert.equal(await page.locator("#story-meta-form [name='storyCastPlan']").inputValue(), "Mara protege el barrio y aprende a delegar.");
    assert.equal(await page.locator("#story-meta-form [name='storyPersonalityPlan']").inputValue(), "Mara usa humor defensivo; Ivo habla con precisión.");
    assert.equal(await page.locator("#story-meta-form [name='storyAntagonistPlan']").inputValue(), "La directora controla la energía.");
    assert.equal(await page.locator("#story-meta-form [name='storyRomancePlan']").inputValue(), "Mara e Ivo construyen confianza lentamente.");
    assert.equal(await page.locator("#story-meta-form [name='storyTraumaPlan']").inputValue(), "Mara aprende a pedir apoyo tras una pérdida.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealType']").inputValue(), "card-contract-game");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealSecret']").inputValue(), "Las cartas son entidades mitológicas.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealClues']").inputValue(), "Comparten el mismo sello.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealTiming']").inputValue(), "Final del segundo arco.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealConsequences']").inputValue(), "Los antiguos rivales cooperan.");
    assert.ok((await page.locator("#story-meta-form [name='storyPowerCatalog']").inputValue()).includes("III ya no puede desactivarse"), "Markdown import must preserve power evolution rules");
    assert.equal(await page.locator("#story-meta-form [name='storyPantheon']").inputValue(), "La diosa quiere recuperar su libertad y protege a una amiga por una deuda antigua.");
    assert.equal(await page.locator("#story-meta-form [name='storyEnsemble']").inputValue(), "Piloto: miedo al fracaso | rivalidad con el equipo | aprende a confiar.");
    process.stdout.write("PASS reveal framework: Markdown import preserves world rules, clues, reveal timing and consequences.\\n");
    // Full-story planner: requested chapter count, ending contract, cast/antagonist fields and six-phase index persist.
    await page.locator("#story-meta-form [name='storyChapterCount']").fill("12");
    await page.locator("#story-meta-form [name='storyEndingType']").selectOption("open");
    await page.locator("#story-meta-form [name='storyCastPlan']").fill("Mara quiere salvar el barrio; Ivo, coprotagonista, busca exponer a la corporación.");
    await page.locator("#story-meta-form [name='storyPersonalityPlan']").fill("Mara usa humor defensivo y evita pedir ayuda; Ivo habla con precisión y desconfía de las instituciones.");
    await page.locator("#story-meta-form [name='storyAntagonistPlan']").fill("La directora quiere mantener el orden a cualquier precio y controla el suministro de energía.");
    await page.locator("#story-meta-form [name='storyRomancePlan']").fill("Mara e Ivo aprenden a confiar pese a sus métodos opuestos.");
    await page.locator("#story-meta-form [name='storyTraumaPlan']").fill("Mara evita pedir ayuda tras una pérdida; el arco debe mostrar apoyo y recaídas.");
    page.once("dialog", dialog => dialog.accept());
    await page.locator("#story-generate-outline-button").click();
    await page.waitForFunction(() => document.querySelectorAll(".story-chapter-form").length === 12, { timeout: 10000 });
    const phaseSummary = await page.locator("#story-outline-preview .story-outline-phase").allInnerTexts();
    assert.ok(phaseSummary.length >= 5, "The phase preview should compact the novel into its major phases: " + JSON.stringify(phaseSummary));
    assert.ok(phaseSummary[0].includes("Presentación"), "Phase preview must begin with story presentation.");
    assert.ok(phaseSummary.some(item => item.includes("Falsa seguridad y caída")), "Phase preview must expose the false-security/decline section.");
    assert.ok(phaseSummary[phaseSummary.length - 1].includes("Desenlace"), "Phase preview must finish with the resolution phase.");
    assert.equal(await page.locator("#story-meta-form [name='storyChapterCount']").inputValue(), "12");
    assert.equal(await page.locator("#story-meta-form [name='storyEndingType']").inputValue(), "open");
    assert.equal(await page.locator("#story-meta-form [name='storyCastPlan']").inputValue(), "Mara quiere salvar el barrio; Ivo, coprotagonista, busca exponer a la corporación.");
    assert.equal(await page.locator("#story-meta-form [name='storyPersonalityPlan']").inputValue(), "Mara usa humor defensivo y evita pedir ayuda; Ivo habla con precisión y desconfía de las instituciones.");
    assert.equal(await page.locator("#story-meta-form [name='storyAntagonistPlan']").inputValue(), "La directora quiere mantener el orden a cualquier precio y controla el suministro de energía.");
    assert.equal(await page.locator("#story-meta-form [name='storyRomancePlan']").inputValue(), "Mara e Ivo aprenden a confiar pese a sus métodos opuestos.");
    assert.equal(await page.locator("#story-meta-form [name='storyTraumaPlan']").inputValue(), "Mara evita pedir ayuda tras una pérdida; el arco debe mostrar apoyo y recaídas.");
    assert.equal(await page.locator("#story-meta-form [name='storyWorldType']").inputValue(), "urban-supernatural");
    assert.equal(await page.locator("#story-meta-form [name='storyWorldRules']").inputValue(), "Cada carta cobra un precio.");
    assert.equal(await page.locator("#story-meta-form [name='storyWorldDynamics']").inputValue(), "Las derrotas alteran la ciudad.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealType']").inputValue(), "card-contract-game");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealSecret']").inputValue(), "Las cartas son entidades mitológicas.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealClues']").inputValue(), "Comparten el mismo sello.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealTiming']").inputValue(), "Final del segundo arco.");
    assert.equal(await page.locator("#story-meta-form [name='storyRevealConsequences']").inputValue(), "Los antiguos rivales cooperan.");
    assert.ok((await page.locator("#story-meta-form [name='storyPowerCatalog']").inputValue()).includes("III ya no puede desactivarse"));
    assert.equal(await page.locator("#story-meta-form [name='storyPantheon']").inputValue(), "La diosa quiere recuperar su libertad y protege a una amiga por una deuda antigua.");
    assert.equal(await page.locator("#story-meta-form [name='storyEnsemble']").inputValue(), "Piloto: miedo al fracaso | rivalidad con el equipo | aprende a confiar.");
    assert.ok((await page.locator(".story-chapter-form [name='chapterSummary']").first().inputValue()).includes("presentar el mundo"), "opening chapters should introduce the world and premise");
    const declineTitle = await page.locator(".story-chapter-form [name='chapterTitle']").nth(7).inputValue();
    const declineSummary = (await page.locator(".story-chapter-form [name='chapterSummary']").nth(7).inputValue()).toLocaleLowerCase("es");
    assert.ok(declineTitle.toLocaleLowerCase("es").includes("falsa seguridad") || declineSummary.includes("falsa seguridad") || declineSummary.includes("victoria") || declineSummary.includes("seguridad recién ganada"),
      "middle-late chapters should include the false-security/decline phase; title=" + declineTitle + "; summary=" + declineSummary.slice(0, 450));
    assert.ok((await page.locator(".story-chapter-form [name='chapterSummary']").last().inputValue()).includes("dejar una pregunta central"), "open ending should deliberately leave a question while closing the immediate arc");
    await page.locator("#story-audit-outline-button").click();
    assert.ok((await page.locator("#story-outline-status").textContent()).includes("Auditoría"), "outline audit should report its result");
    process.stdout.write("PASS story outline planner: chapter count, six-phase structure, cast, antagonist, romance, trauma, ending type and audit.\\n");
    // Local fanfiction review flags a possible characterization drift, preserves manuscript text, and remembers an intentional divergence.
    const reviewScene = "Eina Tulle le dijo «Vete de una vez a la Dungeon, no hace falta que te quedes a registrarte».";
    await page.locator(".story-chapter-form [name='chapterContent']").first().fill(reviewScene);
    await page.locator(".story-chapter-form button[type='submit']").first().click();
    await page.waitForFunction(() => document.querySelector("#story-editor-status")?.textContent.includes("Capítulo guardado en el proyecto local."), { timeout: 10000 });
    await page.locator("#story-review-continuity").selectOption("CONT-MAIN-LN");
    await page.locator("#story-review-button").click();
    await page.waitForFunction(() => (document.querySelector("#story-review-results")?.textContent || "").includes("Posible desviación de caracterización"), { timeout: 10000 });
    assert.ok((await page.locator("#story-review-results").innerText()).includes("Eina Tulle"), "the reviewer should attach its warning to the referenced character");
    assert.equal(await page.locator(".story-chapter-form [name='chapterContent']").first().inputValue(), reviewScene, "reviewing must not mutate manuscript text");
    const intentionalButton = page.locator("#story-review-results [data-fanfic-review-exception]").first();
    assert.equal(await intentionalButton.count(), 1, "a review-level warning should offer an intentional-divergence override");
    await intentionalButton.click();
    await page.waitForFunction(() => (document.querySelector("#story-review-status")?.textContent || "").includes("Divergencia intencional guardada."), { timeout: 10000 });
    assert.ok(!(await page.locator("#story-review-results").innerText()).includes("Posible desviación de caracterización"), "a saved intentional divergence should be excluded on the next review");
    assert.equal(await page.locator(".story-chapter-form [name='chapterContent']").first().inputValue(), reviewScene, "marking a warning intentional must still preserve the manuscript");
    process.stdout.write("PASS fanfiction reviewer: reports a cautious character-drift hypothesis, preserves text, and saves an intentional-divergence exception.\\n");

    process.stdout.write("PASS story editor: metadata, chapters, persistence and full Markdown import.\\n");
    // Normal global search discovers an archive character outside the demo project and displays its local portrait.
    await page.locator('.nav-item[data-view="atlas"]').click();
    await page.locator("#global-search").fill("Ryu");
    await page.keyboard.press("Enter");
    try {
      await page.waitForFunction(() =>
        document.querySelector("#view-title")?.textContent === "Enciclopedia de personajes" &&
        document.querySelector("#character-archive-query")?.value === "Ryu" &&
        document.querySelectorAll('#character-archive-results [data-archive-open="CHAR-RYUU-LION"]').length === 1,
        null,
        { timeout: 12000 }
      );
    } catch (error) {
      const diagnostic = await page.evaluate(() => ({
        viewTitle: document.querySelector("#view-title")?.textContent || null,
        globalQuery: document.querySelector("#global-search")?.value || null,
        archiveQuery: document.querySelector("#character-archive-query")?.value || null,
        directoryStatus: document.querySelector("#archive-directory-status")?.textContent || null,
        visibleCards: document.querySelectorAll("#character-archive-results [data-archive-open]").length,
        pageErrors: window.__wordwaifuTestPageErrors || []
      }));
      process.stdout.write("GLOBAL_SEARCH_DIAGNOSTICS: " + JSON.stringify(diagnostic) + "\\n");
      throw error;
    }
    await page.waitForFunction(() => {
      const img = document.querySelector("#character-archive-results .archive-portrait-art");
      return !!img && img.complete && img.naturalWidth > 0;
    }, null, { timeout: 5000 });
    const archiveThemeBg = await page.locator("body").evaluate(el => getComputedStyle(el).backgroundColor);
    assert.equal(archiveThemeBg, "rgb(33, 30, 26)", "The warm night palette must be active.");
    // Character archive: compact search, profile navigation, evidence and temporal separation.
    await page.locator('.nav-item[data-view="lore"]').click();
    // In-app dossier navigation: a family/member/source route must not leave the encyclopedia.
    await page.waitForFunction(() => document.querySelector("#danmachi-entity-count")?.textContent.includes("registros"), null, { timeout: 10000 });
    await page.locator("#danmachi-entity-query").fill("DM-FAM-ASTREA");
    await page.waitForFunction(() => !!document.querySelector('#danmachi-entity-results [data-dossier-open="DM-FAM-ASTREA"]'), null, { timeout: 5000 });
    await page.locator('#danmachi-entity-results [data-dossier-open="DM-FAM-ASTREA"]').click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-dialog")?.open === true && document.querySelector("#danmachi-dossier-body")?.textContent.includes("Deidad principal"), null, { timeout: 10000 });
    assert.ok((await page.locator("#danmachi-dossier-title").innerText()).includes("Familia Astrea"), "Astrea Familia opens as an in-app dossier.");
    assert.ok((await page.locator("#danmachi-dossier-body").innerText()).includes("Astrea"), "The family dossier exposes its named deity.");
    await page.waitForFunction(() => !!document.querySelector('#danmachi-dossier-related .danmachi-dossier-explicit-relationship [data-dossier-open="CHAR-RYUU-LION"]'), null, { timeout: 5000 });
    const relationshipPanel = await page.locator("#danmachi-dossier-related").innerText();
    assert.match(relationshipPanel, /Relaciones documentadas/);
    assert.match(relationshipPanel, /CONT-ANIME/);
    assert.match(relationshipPanel, /DMR-007-CLM-001/);
    await page.locator('#danmachi-dossier-related [data-relationship-claim="DMR-007-CLM-001"]').click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-body")?.textContent.includes("DMR-007-CLM-001"), null, { timeout: 10000 });
    await page.locator("#danmachi-dossier-back").click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-title")?.textContent.includes("Familia Astrea"), null, { timeout: 10000 });
    await page.locator('#danmachi-dossier-related .danmachi-dossier-explicit-relationship [data-dossier-open="CHAR-RYUU-LION"][title*="CONT-ANIME"]').click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-title")?.textContent.includes("Ryu Lion"), null, { timeout: 10000 });
    await page.locator("#danmachi-dossier-back").click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-title")?.textContent.includes("Familia Astrea"), null, { timeout: 10000 });
    await page.locator("#danmachi-dossier-forward").click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-title")?.textContent.includes("Ryu Lion"), null, { timeout: 10000 });
    assert.equal(await page.locator("#danmachi-dossier-open-character").isVisible(), true, "The dossier can open the richer continuity-aware character profile.");
    await page.locator("#danmachi-dossier-open-character").click();
    await page.waitForFunction(() => document.querySelector("#archive-profile-name")?.textContent === "Ryu Lion", null, { timeout: 10000 });
    await page.locator("#archive-return-dossier").click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-dialog")?.open === true && document.querySelector("#danmachi-dossier-title")?.textContent.includes("Ryu Lion"), null, { timeout: 10000 });
    await page.locator("#danmachi-dossier-sources").click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-body")?.textContent.includes("Registro maestro de fuentes"), null, { timeout: 10000 });
    await page.locator("#danmachi-dossier-home").click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-body")?.textContent.includes("Índice maestro"), null, { timeout: 10000 });
    await page.locator("#danmachi-dossier-close").click();
    assert.equal(await page.locator("#danmachi-dossier-dialog").evaluate(dialog => dialog.open), false, "Closing a dossier returns to the same encyclopedia view.");

    // Hestia Familia supporting characters have full, navigable dossiers and factual relation edges.
    await page.locator("#danmachi-entity-query").fill("CHAR-LILIRUCA-ARDE");
    await page.waitForFunction(() => !!document.querySelector('#danmachi-entity-results [data-dossier-open="CHAR-LILIRUCA-ARDE"]'), null, { timeout: 5000 });
    await page.locator('#danmachi-entity-results [data-dossier-open="CHAR-LILIRUCA-ARDE"]').click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-body")?.textContent.includes("Liliruca Arde"), null, { timeout: 10000 });
    const liliDossier = await page.locator("#danmachi-dossier-body").innerText();
    assert.match(liliDossier, /Nivel 2/i);
    assert.match(liliDossier, /DMR-006-CLM-010/);
    const liliEdges = await page.locator("#danmachi-dossier-related").innerText();
    assert.match(liliEdges, /Bell Cranel/);
    assert.match(liliEdges, /Hestia Familia/);
    await page.locator("#danmachi-dossier-close").click();

    // Loki Familia graph: open an individual supporting character and jump back to its evidence claim.
    await page.locator("#danmachi-entity-query").fill("DM-FAM-LOKI");
    await page.waitForFunction(() => !!document.querySelector('#danmachi-entity-results [data-dossier-open="DM-FAM-LOKI"]'), null, { timeout: 5000 });
    await page.locator('#danmachi-entity-results [data-dossier-open="DM-FAM-LOKI"]').click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-body")?.textContent.includes("Familia Loki"), null, { timeout: 10000 });
    await page.waitForFunction(() => !!document.querySelector('#danmachi-dossier-related .danmachi-dossier-explicit-relationship [data-dossier-open="CHAR-RIVERIA-LJOS-ALF"]'), null, { timeout: 5000 });
    const lokiEdges = await page.locator("#danmachi-dossier-related").innerText();
    assert.match(lokiEdges, /Relaciones documentadas/);
    assert.match(lokiEdges, /CONT-SO/);
    assert.match(lokiEdges, /DMR-005-CLM-003/);
    await page.locator('#danmachi-dossier-related .danmachi-dossier-explicit-relationship [data-dossier-open="CHAR-RIVERIA-LJOS-ALF"]').click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-title")?.textContent.includes("Riveria Ljos Alf"), null, { timeout: 10000 });
    await page.locator("#danmachi-dossier-back").click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-title")?.textContent.includes("Familia Loki"), null, { timeout: 10000 });
    await page.locator("#danmachi-dossier-close").click();
    process.stdout.write("PASS Loki graph: family → Riveria dossier → back preserves context and source-scoped relation.\\n");

    // Security regression: Markdown content stays inert; unsafe protocols and out-of-corpus paths are not navigable.
    await page.route("**/lore/danmachi/familias/astrea-familia.md", route => route.fulfill({
      status: 200,
      contentType: "text/markdown; charset=utf-8",
      body: "# Visor seguro\\n\\n<script>window.__dossierXss = true</script>\\n\\n[protocolo ejecutable](javascript:window.__dossierXss=true)\\n\\n[protocolo de datos](data:text/html,unsafe)\\n\\n[ruta fuera del corpus](../../../README.md)"
    }));
    await page.locator("#danmachi-entity-query").fill("DM-FAM-ASTREA");
    await page.waitForFunction(() => !!document.querySelector('#danmachi-entity-results [data-dossier-open="DM-FAM-ASTREA"]'), null, { timeout: 5000 });
    await page.locator('#danmachi-entity-results [data-dossier-open="DM-FAM-ASTREA"]').click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-body")?.textContent.includes("Visor seguro"), null, { timeout: 10000 });
    assert.equal(await page.locator("#danmachi-dossier-body script").count(), 0, "Markdown script tags must remain plain text.");
    assert.notEqual(await page.evaluate(() => window.__dossierXss === true), true, "Markdown must not execute script payloads.");
    assert.equal(await page.locator('#danmachi-dossier-body a[href^="javascript:"], #danmachi-dossier-body a[href^="data:"]').count(), 0,
      "Unsafe protocols must not become clickable links.");
    assert.equal(await page.locator('#danmachi-dossier-body button[data-dossier-path*="README"]').count(), 0,
      "Relative links escaping the lore corpus must not become navigable buttons.");
    await page.locator("#danmachi-dossier-close").click();
    await page.unroute("**/lore/danmachi/familias/astrea-familia.md");


    await page.waitForFunction(() => document.querySelector("#archive-directory-status")?.textContent.includes("ficha(s) disponibles"), { timeout: 10000 });
    assert.equal(await page.locator("#archive-quick-filters [data-archive-scope]").count(), 3);
    await page.locator('#archive-quick-filters [data-archive-scope="CONT-AR"]').click();
    assert.equal(await page.locator("#archive-continuity").inputValue(), "CONT-AR", "Quick filter should apply Astrea Record without opening the select.");
    assert.equal(await page.locator('#archive-quick-filters [data-archive-scope="CONT-AR"]').getAttribute("aria-pressed"), "true");
    await page.locator("#archive-clear-filters").click();
    assert.equal(await page.locator("#character-archive-query").inputValue(), "");
    assert.equal(await page.locator("#archive-continuity").inputValue(), "ALL");
    assert.equal(await page.locator("#archive-spoiler").inputValue(), "all");
    assert.equal(await page.locator('#archive-quick-filters [data-archive-scope="ALL"]').getAttribute("aria-pressed"), "true");
    await page.waitForFunction(() => document.querySelectorAll("#character-archive-results [data-archive-open]").length >= 12, { timeout: 5000 });
    await page.locator("#character-archive-query").fill("");
    await page.waitForFunction(() => document.querySelectorAll("#character-archive-results [data-archive-open]").length >= 12, { timeout: 5000 });
    await page.locator("#character-archive-query").fill("Ryu");
    await page.waitForFunction(() => document.querySelectorAll("#character-archive-results [data-archive-open]").length === 1, { timeout: 5000 });
    assert.equal(await page.locator("#character-archive-results [data-archive-open]").getAttribute("data-archive-open"), "CHAR-RYUU-LION");
    await page.locator('#character-archive-results [data-archive-open="CHAR-RYUU-LION"]').click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion");
    assert.equal(await page.locator("#archive-profile-continuity").inputValue(), "CONT-AR");
    assert.equal(await page.locator("#archive-profile-tabs [role=tab]").count(), 6);
    const ryuHistoricalPortrait = await page.locator("#archive-profile-portrait .archive-portrait-art").getAttribute("src");
    assert.ok(ryuHistoricalPortrait.includes("danmachi4/character/images/chara_tachi_15.png"),
      "Historical Ryu should use the official character reference from the Astrea Record adaptation era.");
    await page.waitForFunction(() => {
      const img = document.querySelector("#archive-profile-portrait .archive-portrait-art");
      return !!img && img.complete && img.naturalWidth > 0;
    }, null, { timeout: 5000 });
    assert.ok((await page.locator("#archive-profile-portrait .archive-portrait-caption").innerText()).includes("NO ESPECÍFICA DE ÉPOCA"),
      "Historical reference art must be clearly labeled as not era-specific.");
    await page.locator("#archive-tab-summary").click();
    assert.equal(await page.locator("#archive-profile-panel .archive-official-reference").count(), 0,
      "DanMachi V character data must not leak into the historical Astrea Record dossier.");
    assert.equal(await page.locator("#archive-profile-panel .archive-continuity-dossier").count(), 1,
      "The selected Astrea Record profile should expose its continuity-scoped research dossier.");
    assert.ok((await page.locator("#archive-profile-panel .archive-continuity-dossier").innerText()).includes("Fuente secundaria de consulta"),
      "A community research dossier must be labeled secondary and must not be presented as verified primary canon.");
    // Expanded reading must open a modal with a Spanish community reference and preserve continuity context.
    await page.locator("#archive-profile-panel [data-archive-more-info]").click();
    await page.waitForFunction(() => document.querySelector("#archive-more-info-dialog")?.open === true, { timeout: 3000 });
    assert.ok((await page.locator("#archive-more-info-title").innerText()).includes("Ryu Lion"));
    assert.ok((await page.locator("#archive-more-info-content").innerText()).includes("Referencias para seguir leyendo"));
    assert.ok(await page.locator("#archive-more-info-content a[href*='danmachi.fandom.com/es/wiki/Ryuu_Lion']").count() > 0);
    const expandedRyuText = await page.locator("#archive-more-info-content").innerText();
    assert.ok(expandedRyuText.includes("Estado temporal A"), "More Info must recover the existing historical Ryu dossier.");
    assert.ok(expandedRyuText.includes("Preguntas abiertas"), "More Info must preserve open research questions from the existing dossier.");
    assert.ok(!expandedRyuText.includes('Estado temporal B'), "The historical summary must not mix in Ryu's later anime state.");
    await page.locator("#archive-more-info-close").click();
    // The visible rights note correctly says that attribution is not a license.
    await page.locator("#content-rights-open").click();
    assert.equal(await page.locator("#content-rights-dialog").evaluate(el => el.open), true);
    assert.ok((await page.locator("#content-rights-dialog").innerText()).includes("ni concede una licencia"));
    await page.locator("#content-rights-close").click();
    await page.locator("#archive-tab-personality").click();
    const personalityText = await page.locator("#archive-profile-panel").innerText();
    assert.ok(personalityText.toLocaleLowerCase("es").includes("justicia"), "The personality tab must render evidence-backed motivation. Panel text: " + personalityText);
    assert.ok((await page.locator("#archive-profile-panel").innerText()).includes("Sin información suficiente"));
    await page.locator("#archive-tab-moments").click();
    const historicalMomentCount = await page.locator("#archive-profile-panel [data-moment-id]").count();
    assert.ok(historicalMomentCount >= 3);
    assert.equal(await page.locator("#archive-profile-panel .archive-moment-art").count(), 0,
      "Historical moments must not present generic placeholder illustrations as scene art.");
    assert.equal(await page.locator("#archive-profile-panel .archive-moment-visual-reference").count(), historicalMomentCount,
      "Every historical moment should show one sourced character-reference strip, even as the dossier grows.");
    assert.ok((await page.locator("#archive-profile-panel").innerText()).includes("NO ES UNA IMAGEN DE LA ESCENA"),
      "Reference portraits must not be mistaken for images of a specific canon event.");
    await page.waitForFunction(() => {
      const images = Array.from(document.querySelectorAll("#archive-profile-panel .archive-moment-character .archive-portrait-art"));
      return images.length >= 3 && images.every(img => img.complete && img.naturalWidth > 0 &&
        img.currentSrc.includes("danmachi.com/"));
    }, null, { timeout: 10000 });
    const momentPortraitUrls = await page.locator("#archive-profile-panel .archive-moment-character .archive-portrait-art").evaluateAll(images => images.map(img => img.currentSrc));
    assert.ok(momentPortraitUrls.every(url => url.includes("/danmachi4/character/images/chara_tachi_")),
      "Historical character-reference strips must use the official DanMachi IV/Astrea Record-era portraits.");
    await page.locator('#archive-profile-panel [data-moment-id="ryu-seven-days"] > summary').click();
    assert.ok(await page.locator('#archive-profile-panel [data-moment-id="ryu-seven-days"] .archive-evidence').count() >= 1);
    await page.locator("#archive-tab-relationships").click();
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-ALISE-LOVELACE"]').count() > 0);
    await page.locator('#archive-profile-panel [data-character-link="CHAR-ALISE-LOVELACE"]').first().click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Alise Lovelace");
    assert.equal(await page.locator("#archive-profile-continuity").inputValue(), "CONT-AR");
    assert.ok((await page.locator("#archive-profile-portrait .archive-portrait-art").getAttribute("src")).includes("chara_tachi_17.png"));
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-RYUU-LION"]:visible').count() > 0,
      "Alise's historically sourced guide relationship should navigate back to Ryu in CONT-AR.");
    await page.locator('#archive-profile-panel [data-character-link="CHAR-RYUU-LION"]:visible').first().click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion");
    assert.equal(await page.locator("#archive-profile-continuity").inputValue(), "CONT-AR");
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-ASTREA"]:visible').count() > 0,
      "Ryu's documented Astrea Record relationship should expose Astrea in CONT-AR.");
    await page.locator('#archive-profile-panel [data-character-link="CHAR-ASTREA"]:visible').first().click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Astrea");
    assert.ok((await page.locator("#archive-profile-portrait .archive-portrait-art").getAttribute("src")).includes("chara_tachi_16.png"));
    await page.locator("#archive-profile-back").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion");
    assert.equal(await page.locator("#archive-profile-continuity").inputValue(), "CONT-AR");
    await page.locator("#archive-profile-back").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Alise Lovelace");
    await page.locator("#archive-profile-back").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion");
    await page.locator("#archive-profile-continuity").selectOption("CONT-MAIN-LN");
    await page.locator("#archive-tab-timeline").click();
    assert.ok((await page.locator("#archive-profile-panel").innerText()).includes("Viaje para visitar a Astrea"),
      "The later novel continuity should show Ryu's journey to see Astrea in the timeline.");
    await page.locator("#archive-tab-relationships").click();
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-ASTREA"]:visible').count() > 0);
    await page.locator('#archive-profile-panel [data-character-link="CHAR-ASTREA"]:visible').first().click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Astrea");
    assert.equal(await page.locator("#archive-profile-continuity").inputValue(), "CONT-MAIN-LN");
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-CECIL-BLACKLIZA"]').count() > 0,
      "Astrea's later-family roster should expose the new captain as a provisional, source-tagged node.");
    await page.locator('#archive-profile-panel [data-character-link="CHAR-CECIL-BLACKLIZA"]').first().click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Cecil Blackliza");
    await page.locator("#archive-profile-back").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Astrea");
    await page.locator("#archive-profile-back").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion");
    await page.locator("#archive-profile-continuity").selectOption("CONT-AR");
    await page.locator("#archive-tab-summary").click();
    // The summary itself now exposes more than two related people, with a navigable roster graph.
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-KAGUYA"]').count() > 0);
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-LYRA"]').count() > 0);
    await page.locator('#archive-profile-panel [data-character-link="CHAR-KAGUYA"]').first().click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Gojouno Kaguya");
    assert.ok((await page.locator("#archive-profile-portrait .archive-portrait-art").getAttribute("src")).includes("chara_tachi_18.png"));
    await page.locator("#archive-profile-back").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion");
    await page.locator("#archive-profile-continuity").selectOption("CONT-ANIME");
    assert.ok((await page.locator("#archive-profile-summary").innerText()).includes("Hostess of Fertility"));
    const ryuAnimePortrait = await page.locator("#archive-profile-portrait .archive-portrait-art").getAttribute("src");
    assert.ok(ryuAnimePortrait.includes("danmachi5/character/images/chara_tachi_18.png"), "Ryu's anime state should use the official DanMachi V image.");
    await page.locator("#archive-tab-summary").click();
    assert.equal(await page.locator("#archive-profile-panel .archive-official-reference").count(), 1,
      "Official adaptation details should appear only in the anime continuity.");
    await page.locator("#archive-tab-relationships").click();
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-ALISE-LOVELACE"]').count() > 0,
      "Anime-continuity relationships should expose Alise as Ryu's formative captain.");
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-KAGUYA"]').count() > 0,
      "Anime-continuity relationships should expose the documented Ryu–Kaguya friction/respect dynamic.");
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-LYRA"]').count() > 0,
      "Anime-continuity relationships should expose Lyra's strategic support.");
    const ryuWarGameDossier = page.locator('#archive-profile-panel button[data-dossier-record="EVT-DM-RYUU-ASTREA-RETURN-ANIME-001"]');
    assert.ok(await ryuWarGameDossier.count() > 0, "Ryu's catalog relationship should open its event dossier.");
    await ryuWarGameDossier.click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-title")?.textContent.includes("Ryu vuelve con Bell"));
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-body")?.innerText.includes("Regreso desde las profundidades"));
    assert.ok((await page.locator("#danmachi-dossier-meta").innerText()).includes("EVT-DM-RYUU-ASTREA-RETURN-ANIME-001"));
    await page.locator("#danmachi-dossier-close").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion", "Closing the linked event dossier should return to the character profile.");
    assert.ok(await page.locator('#archive-profile-panel [data-character-link="CHAR-ISKA-BRA"]').count() > 0,
      "Ryu's network should open a named member of the historic Astrea Familia roster.");
    await page.locator('#archive-profile-panel [data-character-link="CHAR-ISKA-BRA"]').first().click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Iska Bra");
    assert.equal(await page.locator("#archive-profile-continuity").inputValue(), "CONT-ANIME");
    assert.ok((await page.locator("#archive-profile-portrait .archive-portrait-art").getAttribute("src")).includes("chara_tachi_25.png"),
      "Iska should use the linked official DanMachi IV portrait.");
    await page.locator("#archive-profile-back").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion");
    assert.ok(!(await page.locator("#archive-profile-panel").innerText()).includes("La sinopsis presenta a Ryu buscando su idea de justicia"));
    await page.locator("#archive-profile-continuity").selectOption("CONT-AR");
    await page.locator("#archive-tab-relationships").click();
    const astreaRecordDossier = page.locator('#archive-profile-panel button[data-dossier-record="EVT-DM-ASTREA-RECORD-FOUNDATIONS-001"]');
    assert.ok(await astreaRecordDossier.count() > 0, "Ryu's historical justice/Alise story should expose the new Astrea Record dossier.");
    await astreaRecordDossier.click();
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-title")?.textContent.includes("Astrea Record: justicia"));
    await page.waitForFunction(() => document.querySelector("#danmachi-dossier-body")?.innerText.includes("siete años antes"));
    assert.ok((await page.locator("#danmachi-dossier-meta").innerText()).includes("EVT-DM-ASTREA-RECORD-FOUNDATIONS-001"));
    await page.locator("#danmachi-dossier-close").click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Ryu Lion", "Closing Astrea Record route must return to Ryu without losing navigation context.");
    await page.locator("#archive-profile-spoiler").selectOption("safe-only");
    await page.locator("#archive-tab-moments").click();
    assert.equal(await page.locator('#archive-profile-panel [data-moment-id="ryu-seven-days"]').count(), 0);
    await page.locator("#archive-profile-spoiler").selectOption("all");
    await page.locator("#archive-tab-sources").click();
    const firstSourceEvidence = page.locator('#archive-profile-panel details.archive-evidence').first();
    await firstSourceEvidence.locator("summary").click();
    assert.ok(await firstSourceEvidence.locator(".archive-source-links a").count() > 0);
    const sourceGroupLabels = await firstSourceEvidence.locator(".archive-source-group-label").allTextContents();
    assert.ok(sourceGroupLabels[0]?.includes("Lectura en español"),
      "Spanish-language community reading should appear before primary-language sources.");
    assert.ok(sourceGroupLabels.some(label => label.includes("Fuentes originales y oficiales")),
      "Primary and official sources should be identified separately, including Japanese pages.");
    await page.locator("#archive-tab-moments").click();
    const screenshotDirectory = path.join(root, "artifacts");
    fs.mkdirSync(screenshotDirectory, { recursive: true });
    await page.screenshot({ path: path.join(screenshotDirectory, "character-archive-ryu.png"), fullPage: true });
    await page.locator("#archive-return-search").click();
    assert.equal(await page.locator("#character-archive-query").inputValue(), "Ryu");
    assert.equal(await page.locator("#character-archive-results [data-archive-open]").count(), 1);

    // DMR-045 regression: the community ability notes must be reachable from each real archive profile,
    // explicitly tagged as secondary, and available only in the Astrea Record continuity.
    await page.locator("#character-archive-query").fill("Alfia");
    await page.waitForFunction(() => document.querySelectorAll('#character-archive-results [data-archive-open="CHAR-DARK-ALFIA"]').length === 1, null, { timeout: 5000 });
    await page.locator('#character-archive-results [data-archive-open="CHAR-DARK-ALFIA"]').click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Alfia");
    await page.locator("#archive-profile-continuity").selectOption("CONT-AR");
    await page.locator("#archive-profile-panel [data-archive-more-info]").click();
    await page.waitForFunction(() => document.querySelector("#archive-more-info-dialog")?.open === true, null, { timeout: 3000 });
    const alfiaArchiveNotes = await page.locator("#archive-more-info-content").innerText();
    assert.ok(alfiaArchiveNotes.includes("campana gris plateada") && alfiaArchiveNotes.includes("superior a 100 metros"),
      "Opening Alfia's interactive expanded info must reveal the Genos Angelus report.");
    assert.ok(alfiaArchiveNotes.includes("afirmaciones secundarias") || alfiaArchiveNotes.includes("pendientes de cotejo"),
      "Alfia's expanded info must keep a visible warning that ability details are secondary/unverified.");
    assert.ok(await page.locator("#archive-more-info-content a[href='https://danmachi.fandom.com/es/wiki/Alfia/Habilidades']").count() > 0,
      "Alfia's expanded info must provide a direct, typed community source link.");
    assert.ok((await page.locator("#archive-more-info-content").innerText()).includes("CONT-MAIN-LN"),
      "Alfia's research note must explicitly keep volume-20 leads outside the CONT-AR dossier.");
    await page.locator("#archive-more-info-close").click();

    await page.locator("#archive-return-search").click();
    await page.locator("#character-archive-query").fill("Zald");
    await page.waitForFunction(() => document.querySelectorAll('#character-archive-results [data-archive-open="CHAR-DARK-ZALD"]').length === 1, null, { timeout: 5000 });
    await page.locator('#character-archive-results [data-archive-open="CHAR-DARK-ZALD"]').click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Zald");
    await page.locator("#archive-profile-continuity").selectOption("CONT-AR");
    await page.locator("#archive-profile-panel [data-archive-more-info]").click();
    await page.waitForFunction(() => document.querySelector("#archive-more-info-dialog")?.open === true, null, { timeout: 3000 });
    const zaldArchiveNotes = await page.locator("#archive-more-info-content").innerText();
    assert.ok(zaldArchiveNotes.includes("nivel 7") && zaldArchiveNotes.includes("nivel 10"),
      "Opening Zald's interactive expanded info must reveal the Deus Ambrosia limitation example.");
    assert.ok(zaldArchiveNotes.includes("no es una fórmula universal verificada"),
      "Zald's expanded info must not turn a community example into a universal system rule.");
    assert.ok(await page.locator("#archive-more-info-content a[href='https://danmachi.fandom.com/es/wiki/Zald']").count() > 0,
      "Zald's expanded info must provide a direct community source link.");
    await page.locator("#archive-more-info-close").click();

    await page.locator("#archive-return-search").click();
    await page.locator("#character-archive-query").fill("Meteria");
    await page.waitForFunction(() => document.querySelectorAll('#character-archive-results [data-archive-open="CHAR-METERIA"]').length === 1, null, { timeout: 5000 });
    await page.locator('#character-archive-results [data-archive-open="CHAR-METERIA"]').click();
    assert.equal(await page.locator("#archive-profile-name").innerText(), "Meteria");
    await page.locator("#archive-profile-continuity").selectOption("CONT-MAIN-LN");
    await page.locator("#archive-profile-panel [data-archive-more-info]").click();
    await page.waitForFunction(() => document.querySelector("#archive-more-info-dialog")?.open === true, null, { timeout: 3000 });
    const meteriaMainNotes = await page.locator("#archive-more-info-content").innerText();
    assert.ok(meteriaMainNotes.includes("no la nombra como Meteria") && meteriaMainNotes.includes("No se asignan diagnóstico médico"),
      "Meteria's main-novel note must preserve the unresolved identity/biography caveats.");
    assert.ok(meteriaMainNotes.includes("ENTREVISTA AUTORAL · DECLARACIÓN DEL AUTOR"),
      "The LN News author interview must be identified as an author statement, not as a primary novel page.");
    assert.ok(await page.locator("#archive-more-info-content a[href='https://ln-news.com/articles/109766']").count() > 0,
      "Meteria's expanded note must link the interview that does not name her.");
    await page.locator("#archive-more-info-close").click();

    await page.locator("#archive-profile-continuity").selectOption("CONT-GAME");
    await page.locator("#archive-profile-panel [data-archive-more-info]").click();
    await page.waitForFunction(() => document.querySelector("#archive-more-info-dialog")?.open === true, null, { timeout: 3000 });
    const meteriaGameNotes = await page.locator("#archive-more-info-content").innerText();
    assert.ok(meteriaGameNotes.includes("supporter de Zeus Familia") && meteriaGameNotes.includes("no pronuncia el nombre Meteria"),
      "Meteria's game-origin note must expose what Omori confirmed while preserving her unresolved name in that interview.");
    assert.ok(meteriaGameNotes.includes("ENTREVISTA AUTORAL · DECLARACIÓN DEL AUTOR"),
      "The interview must be labeled as author testimony, separate from a novel passage.");
    assert.ok(await page.locator("#archive-more-info-content a[href='https://ln-news.com/articles/109766']").count() > 0,
      "Meteria's game-origin note must link its author interview.");
    await page.locator("#archive-more-info-close").click();

    await page.locator("#archive-return-search").click();
    await page.locator("#character-archive-query").fill("Erebus");
    await page.waitForFunction(() => document.querySelectorAll('#character-archive-results [data-archive-open="CHAR-DARK-EREBUS"]').length === 1, null, { timeout: 5000 });
    await page.locator('#character-archive-results [data-archive-open="CHAR-DARK-EREBUS"]').click();
    await page.locator("#archive-profile-continuity").selectOption("CONT-GAME");
    await page.locator("#archive-profile-panel [data-archive-more-info]").click();
    await page.waitForFunction(() => document.querySelector("#archive-more-info-dialog")?.open === true, null, { timeout: 3000 });
    const erebusGameNotes = await page.locator("#archive-more-info-content").innerText();
    assert.ok(erebusGameNotes.includes("Eren") && erebusGameNotes.includes("no se incorpora como alias canónico"),
      "Erebus's game continuity note must keep the alias unresolved.");
    assert.ok(erebusGameNotes.includes("PIE EDITORIAL · FUENTE SECUNDARIA"),
      "The game's editorial character caption must be labelled separately from Omori's interview.");
    await page.locator("#archive-more-info-close").click();

    await page.locator("#archive-return-search").click();
    await page.locator("#character-archive-query").fill("Rudra");
    await page.waitForFunction(() => document.querySelectorAll('#character-archive-results [data-archive-open="CHAR-DARK-RUDRA"]').length === 1, null, { timeout: 5000 });
    await page.locator('#character-archive-results [data-archive-open="CHAR-DARK-RUDRA"]').click();
    await page.locator("#archive-profile-continuity").selectOption("CONT-MAIN-LN");
    await page.locator("#archive-profile-panel [data-archive-more-info]").click();
    await page.waitForFunction(() => document.querySelector("#archive-more-info-dialog")?.open === true, null, { timeout: 3000 });
    const rudraMainNotes = await page.locator("#archive-more-info-content").innerText();
    assert.ok(rudraMainNotes.includes("no demuestra que Rudra") && rudraMainNotes.includes("Rudra Familia"),
      "Rudra's dialog must separate family action from personal responsibility.");
    assert.ok(rudraMainNotes.includes("FICHA EDITORIAL · METADATOS"),
      "The vol. 14 publisher product page must be labelled metadata, not a narrative passage.");
    assert.ok(rudraMainNotes.includes("Ruta adicional de consulta licenciada") && rudraMainNotes.includes("no páginas de la muestra"),
      "Rudra's UI must explain that the additional sample routes remain metadata-only.");
    assert.ok(await page.locator("#archive-more-info-content a[href='https://play.google.com/store/books/details/Fujino_Omori_Is_It_Wrong_to_Try_to_Pick_Up_Girls_i?id=PLS9DwAAQBAJ']").count() > 0,
      "Rudra's expanded dossier must link the Google Play Books sample route.");
    assert.ok(await page.locator("#archive-more-info-content a[href='https://bookwalker.jp/deb74ef953-7194-47cb-8abb-7453a4b2e353/?sample=1']").count() > 0,
      "Rudra's expanded dossier must expose the existing BOOK☆WALKER sample route.");
    await page.locator("#archive-more-info-close").click();
    await page.locator("#archive-return-search").click();
    await page.locator("#character-archive-query").fill("Ryu");
    await page.waitForFunction(() => document.querySelectorAll('#character-archive-results [data-archive-open="CHAR-RYUU-LION"]').length === 1, null, { timeout: 5000 });

    // Request anime continuity explicitly: main-novel context correctly uses original, non-official placeholder art.
    await page.locator("#archive-continuity").selectOption("CONT-ANIME");
    // Preserve the canonical image URL while avoiding a live publisher-site dependency in CI.
    const bellOfficialImageUrl = "https://danmachi.com/danmachi5/character/images/chara_tachi_01.png";
    await page.route(bellOfficialImageUrl, route => route.fulfill({
      status: 200,
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1" fill="#fff"/></svg>'
    }));
    await page.locator("#character-archive-query").fill("Bell Cranel");
    await page.waitForFunction(() => document.querySelectorAll("#character-archive-results [data-archive-open]").length === 1, null, { timeout: 5000 });
    const bellCardSelector = "#character-archive-results .archive-character-card:has([data-archive-open='DM-CHAR-BELL'])";
    const bellPortrait = page.locator(bellCardSelector + " .archive-portrait-art");
    assert.equal(await bellPortrait.count(), 1);
    assert.equal(await bellPortrait.getAttribute("src"), bellOfficialImageUrl,
      "Bell's card must retain the canonical official portrait URL even when CI intercepts its response.");
    await page.waitForFunction(() => {
      const button = document.querySelector("#character-archive-results [data-archive-open='DM-CHAR-BELL']");
      const img = button?.closest(".archive-character-card")?.querySelector(".archive-portrait-art");
      return !!img && img.complete && img.naturalWidth > 0;
    }, null, { timeout: 5000 });
    process.stdout.write("PASS character archive: compact search, tabs, links, continuity separation, spoiler filtering, evidence and screenshot.\\n");
    await page.locator("#lore-research-panel > summary").click();

// DanMachi lore retrieval: a single UI query must preserve temporal continuity.
    await page.locator('.nav-item[data-view="lore"]').click();
    await page.waitForFunction(() => document.querySelector("#lore-search-status")?.textContent.includes("Leídas"), { timeout: 5000 });
    await page.locator("#lore-character").selectOption("CHAR-RYUU-LION");
    await page.locator("#lore-continuity").selectOption("CONT-AR");
    await page.locator("#lore-period").selectOption("ASTREA_RECORD");
    await page.locator("#lore-aspect").selectOption("all");
    await page.locator("#lore-spoiler").selectOption("all");
    await page.locator("#lore-search-form button[type='submit']").click();
    await page.waitForFunction(() => document.querySelectorAll(".lore-result").length > 0, { timeout: 5000 });
    const ryuAr = await page.locator(".lore-result").evaluateAll(nodes => nodes.map(n => ({ claimId:n.dataset.claimId, entryId:n.dataset.entryId, continuity:n.dataset.continuity, text:n.innerText })));
    assert.ok(ryuAr.some(item => item.claimId === "DMR-002-CLM-015"));
    assert.ok(ryuAr.every(item => item.continuity === "CONT-AR"));
    process.stdout.write("PASS lore UI: Ryu in CONT-AR is retrieved separately.\n");
    await page.locator("#lore-continuity").selectOption("CONT-ANIME");
    await page.locator("#lore-period").selectOption("ALL");
    await page.locator("#lore-search-form button[type='submit']").click();
    await page.waitForFunction(() => document.querySelectorAll(".lore-result").length > 0, { timeout: 5000 });
    const ryuAnime = await page.locator(".lore-result").evaluateAll(nodes => nodes.map(n => ({ claimId:n.dataset.claimId, entryId:n.dataset.entryId, continuity:n.dataset.continuity, text:n.innerText })));
    assert.ok(ryuAnime.some(item => item.entryId.endsWith("--CONT-ANIME") || item.text.includes("Hostess of Fertility")));
    assert.ok(ryuAnime.every(item => item.continuity === "CONT-ANIME"));
    process.stdout.write("PASS lore UI: Ryu in CONT-ANIME is retrieved separately.\n");
    await page.locator("#lore-query").fill("Bell superficie");
    await page.locator("#lore-search-form button[type='submit']").click();
    await page.waitForFunction(() => document.querySelectorAll(".lore-result").length > 0, { timeout: 5000 });
    const liveRyuBell = await page.locator(".lore-result").evaluateAll(nodes => nodes.map(n => ({ claimId:n.dataset.claimId, continuity:n.dataset.continuity, text:n.innerText })));
    assert.ok(liveRyuBell.some(item => item.claimId === "DMR-013-CLM-001" && item.continuity === "CONT-ANIME"), "The live loader must expose the new Ryu-Bell source claim, not only tests built with a hand-picked document list.");
    await page.locator("#lore-character").selectOption("DM-CHAR-EINA");
    await page.locator("#lore-query").fill("asesora Bell Guild");
    await page.locator("#lore-search-form button[type='submit']").click();
    await page.waitForFunction(() => document.querySelectorAll(".lore-result").length > 0, { timeout: 5000 });
    const liveEina = await page.locator(".lore-result").evaluateAll(nodes => nodes.map(n => ({ claimId:n.dataset.claimId, continuity:n.dataset.continuity })));
    assert.ok(liveEina.some(item => item.claimId === "DMR-016-CLM-001" && item.continuity === "CONT-ANIME"), "The live loader must retrieve Eina's advisor claim in the anime continuity.");
    process.stdout.write("PASS lore UI: new Ryu and Eina source packs load into the live search.\\n");

    await page.locator("#lore-character").selectOption("DM-CHAR-AIS");
    await page.locator("#lore-continuity").selectOption("ALL");
    await page.locator("#lore-aspect").selectOption("likes");
    await page.locator("#lore-search-form button[type='submit']").click();
    await page.waitForFunction(() => document.querySelector("#lore-search-status")?.textContent.includes("No se encontró evidencia"), { timeout: 5000 });
    assert.equal(await page.locator(".lore-result").count(), 0);
    process.stdout.write("PASS lore UI: undocumented Ais likes produce explicit abstention.\n");
    await page.route("https://danmachi.fandom.com/api.php**", route => {
      const url = new URL(route.request().url());
      const action = url.searchParams.get("action");
      const prop = url.searchParams.get("prop");
      if(action==="parse") return route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({parse:{text:{"*":"<aside><p>Hide infobox.</p></aside><p>Ryuu Lion is an elven adventurer whose history spans Astrea Familia and the main story of DanMachi.</p><p>She later works at the Hostess of Fertility.</p>"}}})});
      if(action==="query"&&prop==="pageimages|info") return route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({query:{pages:{"2264":{pageid:2264,title:"Ryuu Lion",canonicalurl:"https://danmachi.fandom.com/wiki/Ryuu_Lion",thumbnail:{source:"https://static.wikia.nocookie.net/dungeon-ni-deai-o-motemeru/images/3/33/Ryuu.png"}}}}})});
      return route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({query:{search:[{pageid:2264,title:"Ryuu Lion",snippet:'<span class="searchmatch">Ryuu Lion</span> profile and timeline.'}]}})});
    });
    await page.route("https://en.wikipedia.org/w/api.php**", route => {
      const url = new URL(route.request().url());
      const action = url.searchParams.get("action");
      const prop = url.searchParams.get("prop");
      if(action==="parse") return route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({parse:{text:{"*":"<p>DanMachi is a Japanese light novel series written by Fujino Omori.</p>"}}})});
      if(action==="query"&&prop==="pageimages|info") return route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({query:{pages:{"100":{pageid:100,title:"DanMachi",canonicalurl:"https://en.wikipedia.org/wiki/Is_It_Wrong_to_Try_to_Pick_Up_Girls_in_a_Dungeon",thumbnail:{source:"https://upload.wikimedia.org/wikipedia/en/a/a2/Danmachi.jpg"}}}}})});
      return route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({query:{search:[{pageid:100,title:"DanMachi",snippet:"A Japanese light novel series."}]}})});
    });
    await page.route("https://static.wikia.nocookie.net/**", route => route.fulfill({status:200,contentType:"image/png",body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j8Z0AAAAASUVORK5CYII=","base64")}));
    await page.locator("#lore-query").fill("Ryu Lion");
    await page.locator("#lore-web-search-button").click();
    await page.waitForFunction(() => document.querySelectorAll("#lore-online-results .lore-online-result-card").length >= 2, {timeout:5000});
    assert.ok((await page.locator("#lore-online-status").innerText()).includes("pistas secundarias"));
    assert.ok((await page.locator("#lore-online-results").innerText()).includes("Ryuu Lion"));
    assert.ok(!((await page.locator("#lore-online-results").innerText()).includes("<span")));
    assert.ok(await page.locator("#lore-online-results .lore-online-preview img").count() >= 1,"External research should display a source-attributed thumbnail where the wiki provides one.");
    assert.ok((await page.locator("#lore-online-results .lore-online-extract").first().innerText()).includes("elven adventurer"),
      "External research should show a useful lead excerpt, not only the page search snippet.");
    assert.ok((await page.locator("#lore-online-results .lore-online-image-credit").first().innerText()).includes("No se guarda"));
    await page.locator("#lore-source-directory-details > summary").click();
    assert.ok((await page.locator("#lore-source-directory").innerText()).includes("GA Bunko"));
    assert.ok((await page.locator("#lore-source-directory").innerText()).includes("DanMachi Wiki"));
    process.stdout.write("PASS web UI: mocked wiki lookup, secondary-source warning and official-source directory.\n");
    await page.locator('.nav-item[data-view="atlas"]').click();

    const assertSnapshotContains = async (entityId, collection, reason) => {
      const evidence = await page.evaluate(async ({ entityId, collection, reason }) => {
        const project = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
        const repository = new window.WordWaifuProjectRepository.ProjectRepository();
        const summaries = await repository.listSnapshots(project.project.id);
        const summary = summaries.find((item) => item.reason === reason && item.valid);
        const snapshot = summary ? await repository.read("snapshots", summary.snapshotId) : null;
        repository.close();
        return {
          exists: Boolean(summary && snapshot),
          retained: Boolean(snapshot?.data?.[collection]?.some((item) => item.id === entityId))
        };
      }, { entityId, collection, reason });
      assert.equal(evidence.exists, true, "Expected a verified pre-delete snapshot for " + entityId + ".");
      assert.equal(evidence.retained, true, "The snapshot must preserve the prior " + collection + " record.");
      process.stdout.write("PASS pre-delete snapshot: " + reason + " preserves " + entityId + ".\\n");
    };


    // A successful import must snapshot the previous active project before replacing it.
    const preImportExportPromise = page.waitForEvent("download");
    await page.locator("#export-button").click();
    const preImportExport = await preImportExportPromise;
    const preImportExportPath = await preImportExport.path();
    assert.ok(preImportExportPath);
    const preImportAlertPromise = page.waitForEvent("dialog");
    const preImportSelection = page.locator("#import-file").setInputFiles(preImportExportPath);
    const preImportAlert = await preImportAlertPromise;
    assert.match(preImportAlert.message(), /Proyecto importado correctamente/i);
    await preImportAlert.accept();
    await preImportSelection;
    const preImportSnapshots = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const snapshots = await repository.listSnapshots("project-asteria");
      repository.close();
      return snapshots.map((snapshot) => ({ id: snapshot.snapshotId, reason: snapshot.reason, valid: snapshot.valid }));
    });
    assert.ok(preImportSnapshots.some((snapshot) => snapshot.reason === "before-import" && snapshot.valid),
      "Successful import must leave a verified snapshot of the pre-import project.");
    const preImportSnapshotId = preImportSnapshots.find((snapshot) => snapshot.reason === "before-import" && snapshot.valid).id;
    process.stdout.write("PASS import safety: valid import creates a verified snapshot before replacement.\\n");

    // Upgrade a real v1 database without losing its projects, then exercise versioned snapshots.
    const snapshotRepositoryEvidence = await page.evaluate(async () => {
      const databaseName = "wordwaifu.snapshot-migration." + Date.now().toString(36);
      const storageKey = databaseName + ".backup";
      const baseProject = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const projectA = JSON.parse(JSON.stringify(baseProject));
      projectA.project = { ...projectA.project, id: "snapshot-project-a", name: "Universo Snapshot A" };
      const projectB = JSON.parse(JSON.stringify(baseProject));
      projectB.project = { ...projectB.project, id: "snapshot-project-b", name: "Universo Snapshot B" };

      await new Promise((resolve, reject) => {
        const openRequest = indexedDB.open(databaseName, 1);
        openRequest.onupgradeneeded = () => {
          openRequest.result.createObjectStore("projects", { keyPath: "projectId" });
          openRequest.result.createObjectStore("metadata", { keyPath: "key" });
        };
        openRequest.onerror = () => reject(openRequest.error || new Error("Could not create v1 test database."));
        openRequest.onsuccess = () => {
          const database = openRequest.result;
          const tx = database.transaction(["projects", "metadata"], "readwrite");
          tx.objectStore("projects").put({ projectId: projectA.project.id, data: projectA });
          tx.objectStore("projects").put({ projectId: projectB.project.id, data: projectB });
          tx.objectStore("metadata").put({ key: "activeProjectId", value: projectA.project.id });
          tx.oncomplete = () => { database.close(); resolve(); };
          tx.onerror = () => reject(tx.error || new Error("Could not seed v1 projects."));
          tx.onabort = () => reject(tx.error || new Error("v1 seed transaction aborted."));
        };
      });

      const repository = new window.WordWaifuProjectRepository.ProjectRepository({ databaseName, storageKey });
      const database = await repository.open();
      const migration = {
        version: database.version,
        hasSnapshots: database.objectStoreNames.contains("snapshots"),
        hasProjects: database.objectStoreNames.contains("projects"),
        hasMetadata: database.objectStoreNames.contains("metadata"),
        hasTrash: database.objectStoreNames.contains("trash"),
        nameA: (await repository.read("projects", projectA.project.id))?.data?.project?.name,
        nameB: (await repository.read("projects", projectB.project.id))?.data?.project?.name
      };

      const snapshotA = await repository.createSnapshot(projectA, { reason: "manual-test" });
      const snapshotB = await repository.createSnapshot(projectB, { reason: "isolation-test" });
      const limitProject = JSON.parse(JSON.stringify(projectA));
      limitProject.project = { ...limitProject.project, id: "snapshot-project-limit", name: "Universo límite de snapshots" };
      for (let index = 0; index < 25; index += 1) {
        await repository.createSnapshot(limitProject, { reason: "limit-test-" + index });
      }
      let snapshotLimitRejected = false;
      try { await repository.createSnapshot(limitProject, { reason: "limit-overflow" }); }
      catch (error) { snapshotLimitRejected = /límite de 25 snapshots/i.test(error.message); }
      const limitSnapshots = await repository.listSnapshots(limitProject.project.id);
      const listA = await repository.listSnapshots(projectA.project.id);
      const listB = await repository.listSnapshots(projectB.project.id);

      const invalidSnapshot = {
        snapshotId: "snapshot-invalid-" + Date.now().toString(36),
        projectId: projectA.project.id,
        createdAt: new Date().toISOString(),
        reason: "corrupted-test",
        data: { schemaVersion: 99, project: projectA.project, locations: [], characters: [], events: [], organizations: [], relationships: [], stories: [] }
      };
      await new Promise((resolve, reject) => {
        const tx = database.transaction("snapshots", "readwrite");
        tx.objectStore("snapshots").add(invalidSnapshot);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed invalid snapshot."));
        tx.onabort = () => reject(tx.error || new Error("Invalid snapshot seed aborted."));
      });
      const listAfterInvalid = await repository.listSnapshots(projectA.project.id);
      let invalidRestoreRejected = false;
      try { await repository.restoreSnapshot(invalidSnapshot.snapshotId, projectA.project.id); }
      catch { invalidRestoreRejected = true; }

      const changedA = JSON.parse(JSON.stringify(projectA));
      changedA.project.description = "Mutated after the backup.";
      await repository.write(changedA);
      const restored = await repository.restoreSnapshot(snapshotA.snapshotId, projectA.project.id);
      const storedA = await repository.read("projects", projectA.project.id);
      const storedB = await repository.read("projects", projectB.project.id);
      const active = await repository.read("metadata", "activeProjectId");
      const snapshotsA = await repository.listSnapshots(projectA.project.id);
      let crossProjectDeleteRejected = false;
      try { await repository.deleteSnapshot(snapshotB.snapshotId, projectA.project.id); }
      catch { crossProjectDeleteRejected = true; }
      const snapshotBStillExists = Boolean(await repository.read("snapshots", snapshotB.snapshotId));
      const deleteResult = await repository.deleteSnapshot(snapshotA.snapshotId, projectA.project.id);
      const snapshotADeleted = !(await repository.read("snapshots", snapshotA.snapshotId));
      const rollbackSnapshotExists = Boolean(await repository.read("snapshots", restored.rollbackSnapshotId));
      const localBackupMatches = repository.readBackup().project?.project?.id === projectA.project.id &&
        repository.readBackup().project?.project?.description === storedA.data.project.description;
      const deletedProjectB = await repository.deleteProject(projectB.project.id);
      const snapshotBRemovedWithProject = !(await repository.read("snapshots", snapshotB.snapshotId));
      const projectBRemoved = !(await repository.read("projects", projectB.project.id));

      let activeProjectTrashRejected = false;
      try { await repository.moveProjectToTrash(projectA.project.id); }
      catch (error) { activeProjectTrashRejected = /proyecto activo/i.test(error.message); }
      const projectC = JSON.parse(JSON.stringify(projectA));
      projectC.project = { ...projectC.project, id: "trash-project-c", name: "Universo Papelera C" };
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").add({ projectId: projectC.project.id, data: projectC });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed project C for trash test."));
        tx.onabort = () => reject(tx.error || new Error("Project C seed transaction aborted."));
      });
      const trashSnapshot = await repository.createSnapshot(projectC, { reason: "trash-retention-test" });
      const trashMove = await repository.moveProjectToTrash(projectC.project.id);
      const trashList = await repository.listTrash();
      const projectCAbsent = !(await repository.read("projects", projectC.project.id));
      const snapshotCAbsentWhileTrashed = !(await repository.read("snapshots", trashSnapshot.snapshotId));
      const trashRecord = await repository.read("trash", projectC.project.id);
      const trashRetainsSnapshot = Boolean(trashRecord?.snapshots?.some((item) => item.snapshotId === trashSnapshot.snapshotId));
      const projectCHiddenFromCatalog = !(await repository.listProjects()).some((item) => item.projectId === projectC.project.id);
      const collisionProject = JSON.parse(JSON.stringify(projectC));
      collisionProject.project.name = "Colisión que debe conservarse";
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").add({ projectId: collisionProject.project.id, data: collisionProject });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed restoration ID collision."));
        tx.onabort = () => reject(tx.error || new Error("Restoration collision seed aborted."));
      });
      let trashRestoreCollisionRejected = false;
      try { await repository.restoreTrashedProject(projectC.project.id); }
      catch (error) { trashRestoreCollisionRejected = /ya existe un proyecto con ese ID/i.test(error.message); }
      const collisionDataPreserved = (await repository.read("projects", projectC.project.id))?.data?.project?.name === "Colisión que debe conservarse";
      const trashPreservedAfterCollision = Boolean(await repository.read("trash", projectC.project.id));
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").delete(projectC.project.id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not remove restoration collision fixture."));
        tx.onabort = () => reject(tx.error || new Error("Restoration collision cleanup aborted."));
      });
      const trashRestore = await repository.restoreTrashedProject(projectC.project.id);
      const projectCRestored = Boolean(await repository.read("projects", projectC.project.id));
      const snapshotCRestored = Boolean(await repository.read("snapshots", trashSnapshot.snapshotId));
      const trashEntryRemovedOnRestore = !(await repository.read("trash", projectC.project.id));
      const trashAgain = await repository.moveProjectToTrash(projectC.project.id);
      // Simulate a stale duplicate active-store record beside a valid trash tombstone.
      // Activation must reject the trashed ID atomically rather than switching active metadata.
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").put({ projectId: projectC.project.id, data: projectC });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed stale project record beside trash tombstone."));
        tx.onabort = () => reject(tx.error || new Error("Stale project record seed was aborted."));
      });
      const activeIdBeforeRejectedTrashActivation = (await repository.read("metadata", "activeProjectId"))?.value || null;
      let trashedProjectActivationRejected = false;
      try { await repository.activateProject(projectC.project.id); }
      catch (error) { trashedProjectActivationRejected = /está en la papelera/i.test(error.message); }
      const activeIdAfterRejectedTrashActivation = (await repository.read("metadata", "activeProjectId"))?.value || null;
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").delete(projectC.project.id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not clean stale project record fixture."));
        tx.onabort = () => reject(tx.error || new Error("Stale project record cleanup was aborted."));
      });
      // A stale compatibility backup must not make a trashed universe searchable.
      const trashedBackupForSearchWritten = repository.saveBackup(projectC).written;
      const trashSearchReport = await repository.searchAcrossProjects("Mira", { entityType: "character" });
      const trashedProjectSearchExcluded = !trashSearchReport.results.some((item) => item.projectId === projectC.project.id);
      const unrelatedBackupProject = JSON.parse(JSON.stringify(projectC));
      unrelatedBackupProject.project = { ...unrelatedBackupProject.project, id: "trash-not-present-" + Date.now().toString(36) };
      const unrelatedBackupWritten = repository.saveBackup(unrelatedBackupProject).written;
      let missingTrashRejected = false;
      try { await repository.permanentlyDeleteTrashedProject(unrelatedBackupProject.project.id); }
      catch (error) { missingTrashRejected = /ya no está en la papelera/i.test(error.message); }
      const unrelatedBackupPreserved = repository.readBackup().project?.project?.id === unrelatedBackupProject.project.id;
      // Simulate a stale local backup left behind by an earlier cleanup failure.
      const residualBackupWritten = repository.saveBackup(projectC).written;
      // If the trash store cannot be read, the project catalog must fail closed
      // instead of presenting a stale localStorage backup as an active universe.
      const originalReadAllForCatalog = repository.readAll;
      repository.readAll = async function (storeName) {
        if (storeName === "trash") throw new Error("Simulated unreadable trash store.");
        return originalReadAllForCatalog.call(this, storeName);
      };
      let catalogBlockedOnUnreadableTrash = false;
      try { await repository.listProjects(); }
      catch (error) { catalogBlockedOnUnreadableTrash = /no se pudo verificar la papelera/i.test(error.message); }
      repository.readAll = originalReadAllForCatalog;
      const originalReadForProject = repository.read;
      repository.read = async function (storeName, key) {
        if (storeName === "trash") throw new Error("Simulated unreadable project tombstone.");
        return originalReadForProject.call(this, storeName, key);
      };
      const getProjectWhenTrashUnreadable = await repository.getProject(projectC.project.id);
      repository.read = originalReadForProject;
      const getProjectBlockedOnUnreadableTrash = getProjectWhenTrashUnreadable === null;
      const permanentDelete = await repository.permanentlyDeleteTrashedProject(projectC.project.id);
      const permanentMarker = await repository.read("trash", projectC.project.id);
      const permanentMarkerRetained = Boolean(permanentMarker?.permanentlyDeleted &&
        permanentMarker.projectData === undefined && permanentMarker.snapshots === undefined);
      const permanentMarkerHiddenFromTrashList = !(await repository.listTrash()).some(item => item.projectId === projectC.project.id);
      let permanentSaveRejected = false;
      try { await repository.saveActive(projectC); }
      catch (error) { permanentSaveRejected = error.code === "PROJECT_PERMANENTLY_DELETED"; }
      let permanentWriteRejected = false;
      try { await repository.write(projectC); }
      catch (error) { permanentWriteRejected = error.code === "PROJECT_PERMANENTLY_DELETED"; }
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").put({ projectId: projectC.project.id, data: projectC });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed stale record beside permanent tombstone."));
        tx.onabort = () => reject(tx.error || new Error("Stale permanent-delete fixture aborted."));
      });
      let permanentActivationRejected = false;
      try { await repository.activateProject(projectC.project.id); }
      catch (error) { permanentActivationRejected = /borrado permanentemente/i.test(error.message); }
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").delete(projectC.project.id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not clean permanent-delete fixture."));
        tx.onabort = () => reject(tx.error || new Error("Permanent-delete fixture cleanup aborted."));
      });
      const residualBackupRemoved = localStorage.getItem(storageKey) === null;

      repository.close();
      await new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(databaseName);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error("Snapshot test cleanup failed."));
        request.onblocked = () => reject(new Error("Snapshot test cleanup blocked."));
      });
      localStorage.removeItem(storageKey);
      return {
        migration, listAIds: listA.map((item) => item.projectId), listBIds: listB.map((item) => item.projectId),
        snapshotLimitRejected, limitSnapshotCount: limitSnapshots.length,
        invalidMarked: listAfterInvalid.some((item) => item.snapshotId === invalidSnapshot.snapshotId && !item.valid),
        invalidRestoreRejected,
        restoredDescription: storedA.data.project.description, expectedDescription: projectA.project.description,
        otherProjectUnchanged: storedB.data.project.description === projectB.project.description,
        activeProjectId: active.value, snapshotsAAfterRestore: snapshotsA.length,
        crossProjectDeleteRejected, snapshotBStillExists, deleteResult, snapshotADeleted,
        rollbackSnapshotExists, localBackupMatches, deletedProjectB, snapshotBRemovedWithProject, projectBRemoved,
        activeProjectTrashRejected, trashMove, trashListed: trashList.some((item) => item.projectId === projectC.project.id),
        projectCAbsent, snapshotCAbsentWhileTrashed, trashRetainsSnapshot, projectCHiddenFromCatalog,
        trashRestoreCollisionRejected, collisionDataPreserved, trashPreservedAfterCollision,
        trashRestore, projectCRestored, snapshotCRestored, trashEntryRemovedOnRestore, trashAgain,
        trashedProjectActivationRejected, activeIdBeforeRejectedTrashActivation, activeIdAfterRejectedTrashActivation,
        trashedBackupForSearchWritten, trashedProjectSearchExcluded, trashSearchComplete: trashSearchReport.complete,
        unrelatedBackupWritten, missingTrashRejected, unrelatedBackupPreserved, residualBackupWritten,
        catalogBlockedOnUnreadableTrash, getProjectBlockedOnUnreadableTrash,
        permanentDelete, permanentMarkerRetained, permanentMarkerHiddenFromTrashList, permanentSaveRejected, permanentWriteRejected, permanentActivationRejected, residualBackupRemoved
      };
    });
    assert.equal(snapshotRepositoryEvidence.migration.version, 3);
    assert.equal(snapshotRepositoryEvidence.migration.hasSnapshots, true);
    assert.equal(snapshotRepositoryEvidence.migration.hasProjects, true);
    assert.equal(snapshotRepositoryEvidence.migration.hasMetadata, true);
    assert.equal(snapshotRepositoryEvidence.migration.hasTrash, true);
    assert.equal(snapshotRepositoryEvidence.migration.nameA, "Universo Snapshot A");
    assert.equal(snapshotRepositoryEvidence.migration.nameB, "Universo Snapshot B");
    assert.deepEqual(snapshotRepositoryEvidence.listAIds, ["snapshot-project-a"]);
    assert.deepEqual(snapshotRepositoryEvidence.listBIds, ["snapshot-project-b"]);
    assert.equal(snapshotRepositoryEvidence.snapshotLimitRejected, true, "The 26th snapshot must be rejected without deleting prior copies.");
    assert.equal(snapshotRepositoryEvidence.limitSnapshotCount, 25, "The snapshot cap must preserve exactly 25 existing copies.");
    assert.equal(snapshotRepositoryEvidence.invalidMarked, true);
    assert.equal(snapshotRepositoryEvidence.invalidRestoreRejected, true);
    assert.equal(snapshotRepositoryEvidence.restoredDescription, snapshotRepositoryEvidence.expectedDescription);
    assert.equal(snapshotRepositoryEvidence.otherProjectUnchanged, true);
    assert.equal(snapshotRepositoryEvidence.activeProjectId, "snapshot-project-a");
    assert.equal(snapshotRepositoryEvidence.snapshotsAAfterRestore, 3);
    assert.equal(snapshotRepositoryEvidence.crossProjectDeleteRejected, true);
    assert.equal(snapshotRepositoryEvidence.snapshotBStillExists, true);
    assert.equal(snapshotRepositoryEvidence.deleteResult.deleted, true);
    assert.equal(snapshotRepositoryEvidence.snapshotADeleted, true);
    assert.equal(snapshotRepositoryEvidence.rollbackSnapshotExists, true);
    assert.equal(snapshotRepositoryEvidence.localBackupMatches, true);
    assert.equal(snapshotRepositoryEvidence.deletedProjectB.deleted, true);
    assert.equal(snapshotRepositoryEvidence.snapshotBRemovedWithProject, true);
    assert.equal(snapshotRepositoryEvidence.projectBRemoved, true);
    assert.equal(snapshotRepositoryEvidence.activeProjectTrashRejected, true, "The active universe must not be moved to trash.");
    assert.equal(snapshotRepositoryEvidence.trashMove.moved, true);
    assert.equal(snapshotRepositoryEvidence.trashListed, true);
    assert.equal(snapshotRepositoryEvidence.projectCAbsent, true);
    assert.equal(snapshotRepositoryEvidence.snapshotCAbsentWhileTrashed, true);
    assert.equal(snapshotRepositoryEvidence.trashRetainsSnapshot, true, "Trash must retain the complete snapshot payload.");
    assert.equal(snapshotRepositoryEvidence.projectCHiddenFromCatalog, true, "A stale local backup must not resurrect a trashed ID.");
    assert.equal(snapshotRepositoryEvidence.trashRestoreCollisionRejected, true);
    assert.equal(snapshotRepositoryEvidence.collisionDataPreserved, true);
    assert.equal(snapshotRepositoryEvidence.trashPreservedAfterCollision, true);
    assert.equal(snapshotRepositoryEvidence.trashRestore.restored, true);
    assert.equal(snapshotRepositoryEvidence.projectCRestored, true);
    assert.equal(snapshotRepositoryEvidence.snapshotCRestored, true);
    assert.equal(snapshotRepositoryEvidence.trashEntryRemovedOnRestore, true);
    assert.equal(snapshotRepositoryEvidence.trashAgain.moved, true);
    assert.equal(snapshotRepositoryEvidence.trashedProjectActivationRejected, true,
      "A stale duplicate projects record must not allow activation when the trash tombstone exists.");
    assert.equal(snapshotRepositoryEvidence.activeIdAfterRejectedTrashActivation,
      snapshotRepositoryEvidence.activeIdBeforeRejectedTrashActivation,
      "Rejected activation must leave the previously active project unchanged.");
    assert.equal(snapshotRepositoryEvidence.trashedBackupForSearchWritten, true);
    assert.equal(snapshotRepositoryEvidence.trashedProjectSearchExcluded, true,
      "Multiverse search must not resurrect a trashed project from a stale localStorage backup.");
    assert.equal(snapshotRepositoryEvidence.trashSearchComplete, true,
      "Trash filtering should remain complete when the trash store is readable.");
    assert.equal(snapshotRepositoryEvidence.permanentDelete.permanentlyDeleted, true);
    assert.equal(snapshotRepositoryEvidence.permanentMarkerRetained, true, "Permanent deletion must retain a minimal anti-resurrection marker.");
    assert.equal(snapshotRepositoryEvidence.permanentMarkerHiddenFromTrashList, true, "Purged tombstones must not appear as recoverable trash entries.");
    assert.equal(snapshotRepositoryEvidence.permanentSaveRejected, true, "A stale tab must not recreate a permanently deleted project via saveActive.");
    assert.equal(snapshotRepositoryEvidence.permanentWriteRejected, true, "Atomic writes must reject a permanently deleted ID.");
    assert.equal(snapshotRepositoryEvidence.permanentActivationRejected, true, "A stale duplicate project record must not reactivate a permanently deleted ID.");
    assert.equal(snapshotRepositoryEvidence.residualBackupWritten, true);
    assert.equal(snapshotRepositoryEvidence.catalogBlockedOnUnreadableTrash, true,
      "The project catalog must fail closed when IndexedDB opens but trash cannot be read.");
    assert.equal(snapshotRepositoryEvidence.getProjectBlockedOnUnreadableTrash, true,
      "getProject must not recover a stale backup when its tombstone cannot be checked.");
    assert.equal(snapshotRepositoryEvidence.residualBackupRemoved, true, "Permanent deletion must remove a stale backup with the exact same project ID.");
    assert.equal(snapshotRepositoryEvidence.unrelatedBackupWritten, true);
    assert.equal(snapshotRepositoryEvidence.missingTrashRejected, true);
    assert.equal(snapshotRepositoryEvidence.unrelatedBackupPreserved, true, "An ID absent from trash must not trigger deletion of any local backup.");
    process.stdout.write("PASS trash repository: v1->v3 migration, active-project guard, snapshot retention, restore and permanent delete verified.\\n");

    // Visible snapshot controls create, restore and delete while preserving the active universe ID.
    await page.locator("#manage-projects-button").click();
    await page.locator("#project-dialog").waitFor({state:"visible"});
    await page.locator("#project-list").selectOption("project-asteria");
    await page.locator("#snapshot-create-button").click();
    await page.waitForFunction(() => Array.from(document.querySelectorAll("#snapshot-list option"))
      .some((option) => option.dataset.reason === "manual"));
    const uiSnapshotId = await page.locator('#snapshot-list option[data-reason="manual"]').first().getAttribute("value");
    assert.ok(uiSnapshotId);
    process.stdout.write("PASS snapshot UI create: a verified project snapshot appears in the project manager.\\n");
    await page.locator("#project-close-button").click();

    await page.locator("#add-button").click();
    await page.locator("#entity-name").fill("Temporal de snapshot");
    await page.locator("#entity-description").fill("Este registro debe desaparecer tras la restauración.");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.waitForFunction(() => document.querySelector("#character-count")?.textContent === "5");
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).characters.some((item) => item.name === "Temporal de snapshot")), true);

    await page.locator("#manage-projects-button").click();
    await page.locator("#project-list").selectOption("project-asteria");
    await page.locator("#snapshot-list").selectOption(uiSnapshotId);
    assert.equal(await page.locator("#snapshot-restore-button").isEnabled(), true);
    const restoreUiDialogPromise = page.waitForEvent("dialog");
    const restoreUiClick = page.locator("#snapshot-restore-button").click();
    const restoreUiDialog = await restoreUiDialogPromise;
    assert.equal(restoreUiDialog.type(), "confirm");
    assert.match(restoreUiDialog.message(), /copia automática del estado actual/);
    await restoreUiDialog.accept();
    await restoreUiClick;
    await page.waitForFunction(() => document.querySelector("#character-count")?.textContent === "4");
    const restoredUiState = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")));
    assert.equal(restoredUiState.project.id, "project-asteria");
    assert.equal(restoredUiState.characters.some((item) => item.name === "Temporal de snapshot"), false);
    const automaticSnapshotId = await page.locator('#snapshot-list option[data-reason="before-restore"]').getAttribute("value");
    assert.ok(automaticSnapshotId, "Restore must keep an automatic snapshot of the previous state.");
    process.stdout.write("PASS snapshot UI restore: active project ID stays stable and a pre-restore snapshot is retained.\\n");

    for (const snapshotId of [uiSnapshotId, automaticSnapshotId]) {
      await page.locator("#snapshot-list").selectOption(snapshotId);
      const deleteUiDialogPromise = page.waitForEvent("dialog");
      const deleteUiClick = page.locator("#snapshot-delete-button").click();
      const deleteUiDialog = await deleteUiDialogPromise;
      assert.equal(deleteUiDialog.type(), "confirm");
      assert.match(deleteUiDialog.message(), /proyecto y los demás snapshots se conservarán/);
      await deleteUiDialog.accept();
      await deleteUiClick;
      await page.waitForFunction((deletedId) =>
        !Array.from(document.querySelectorAll("#snapshot-list option")).some((option) => option.value === deletedId),
      snapshotId);
    }
    await page.waitForFunction((ids) => {
      const options = Array.from(document.querySelectorAll("#snapshot-list option"));
      return options.some((option) => option.value === ids[0]) &&
        ids.slice(1).every((deletedId) => !options.some((option) => option.value === deletedId));
    }, [preImportSnapshotId, uiSnapshotId, automaticSnapshotId]);
    assert.equal(await page.locator('#snapshot-list option[value="' + preImportSnapshotId + '"]').count(), 1);
    assert.equal(await page.locator('#snapshot-list option[value="' + uiSnapshotId + '"]').count(), 0);
    assert.equal(await page.locator('#snapshot-list option[value="' + automaticSnapshotId + '"]').count(), 0);
    await page.locator("#project-close-button").click();
    process.stdout.write("PASS snapshot UI delete: selected copies require confirmation; older snapshots and the project survive.\\n");


    const backupOnlyDeleteGuard = await page.evaluate(async () => {
      const storageKey = "wordwaifu.delete-test.local-only";
      const databaseName = "wordwaifu.delete-test.local-only";
      const projectId = "backup-only-project";
      const backupProject = {
        schemaVersion: 1,
        project: { id: projectId, name: "Solo respaldo", description: "" },
        locations: [], characters: [], events: [], organizations: [], relationships: [], stories: [],
        settings: { time: "now" }
      };
      localStorage.setItem(storageKey, JSON.stringify(backupProject));
      const repository = new window.WordWaifuProjectRepository.ProjectRepository({ storageKey, databaseName });
      const catalog = await repository.listProjects();
      let rejection = "";
      try { await repository.deleteProject(projectId); } catch (error) { rejection = error.message; }
      const backupRetained = repository.readBackup().project?.project.id === projectId;
      repository.close();
      await new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(databaseName);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error("Backup-only test database cleanup failed."));
        request.onblocked = () => reject(new Error("Backup-only test database cleanup was blocked."));
      });
      localStorage.removeItem(storageKey);
      return { candidateSource: catalog.find((item) => item.projectId === projectId)?.source, rejection, backupRetained };
    });
    assert.equal(backupOnlyDeleteGuard.candidateSource, "localStorage");
    assert.match(backupOnlyDeleteGuard.rejection, /no tiene un registro verificado en IndexedDB/);
    assert.equal(backupOnlyDeleteGuard.backupRetained, true);
    process.stdout.write("PASS project delete guard: localStorage-only candidate cannot be falsely reported as deleted.\n");

    await page.locator("#manage-projects-button").click();
    await page.locator("#project-dialog").waitFor({state:"visible"});
    await page.locator("#project-list").selectOption("project-asteria");
    await page.locator("#create-project-name").fill("Universo Multiverso QA");
    await page.locator("#project-create-button").click();
    await page.waitForFunction(() => {
      const name = document.querySelector("#project-name")?.textContent || "";
      const status = document.querySelector("#project-list-status")?.textContent || "";
      return name === "Universo Multiverso QA" || status.includes("No se pudo crear el proyecto:");
    }, { timeout: 8000 });
    assert.equal(
      await page.locator("#project-name").innerText(),
      "Universo Multiverso QA",
      "Project creation failed: " + await page.locator("#project-list-status").innerText()
    );
    const createdUniverse = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      const catalog = await repository.listProjects();
      repository.close();
      return { id: active?.value || null, name: catalog.find((item) => item.projectId === active?.value)?.name || null, ids: catalog.map((item) => item.projectId), names: catalog.map((item) => item.name) };
    });
    assert.ok(createdUniverse.id && createdUniverse.id !== "project-asteria", "New projects need distinct stable IDs.");
    assert.ok(createdUniverse.ids.includes("project-asteria"), "The original universe must remain in the catalog.");
    assert.ok(createdUniverse.ids.includes(createdUniverse.id), "The new universe must be listed after persistence.");
    assert.ok(createdUniverse.names.includes("Universo Multiverso QA"));
    process.stdout.write("PASS project catalog/create: distinct project IDs coexist in IndexedDB.\n");

    await page.locator("#manage-projects-button").click();
    await page.locator("#project-list").selectOption(createdUniverse.id);
    const projectDeletionSnapshotId = await page.evaluate(async (projectId) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const project = await repository.getProject(projectId);
      const snapshot = await repository.createSnapshot(project, { reason: "project-delete-policy-test" });
      repository.close();
      return snapshot.snapshotId;
    }, createdUniverse.id);
    assert.ok(projectDeletionSnapshotId, "Precondition: a snapshot exists for the project targeted for deletion.");

    assert.equal(await page.locator("#project-delete-button").isDisabled(), true, "The active project must not expose deletion.");
    const activeDeleteGuard = await page.evaluate(async (projectId) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      let rejection = "";
      try { await repository.deleteProject(projectId); } catch (error) { rejection = error.message; }
      const active = await repository.read("metadata", "activeProjectId");
      const record = await repository.read("projects", projectId);
      repository.close();
      return { rejection, activeId: active?.value, recordId: record?.projectId };
    }, createdUniverse.id);
    assert.match(activeDeleteGuard.rejection, /No se puede borrar el proyecto activo/);
    assert.equal(activeDeleteGuard.activeId, createdUniverse.id);
    assert.equal(activeDeleteGuard.recordId, createdUniverse.id);
    process.stdout.write("PASS project delete guard: active universe is blocked at UI and repository layers.\n");
    await page.locator("#project-list").selectOption("project-asteria");
    await page.locator("#project-open-button").click();
    await page.locator("#project-name").getByText("Las Crónicas de Asteria").waitFor();
    assert.equal(await page.locator("#character-count").innerText(), "4");
    const activeDemoProject = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      repository.close();
      return active?.value;
    });
    assert.equal(activeDemoProject, "project-asteria");
    process.stdout.write("PASS project switch: existing universe restored and active pointer follows its ID.\n");

    // Two separate universes may legally contain the same entity ID.
    const multiverseSearchFixture = await page.evaluate(async (projectId) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const project = await repository.getProject(projectId);
      project.locations = [];
      project.characters = [{
        id: "char-mira", name: "Mira de Niebla", age: 22, species: "Humana", role: "Investigadora",
        personality: ["Curiosa"], description: "Busca archivos escondidos entre universos.",
        motivation: "Encontrar testimonios perdidos.", flaw: "No comparte todos sus hallazgos.",
        locationHistory: [], relationships: [], status: "canon"
      }];
      project.events = [];
      project.organizations = [];
      project.relationships = [];
      project.stories = [];
      const db = await repository.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction("projects", "readwrite");
        tx.objectStore("projects").put({ projectId, data: project });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Master search fixture write failed."));
        tx.onabort = () => reject(tx.error || new Error("Master search fixture was aborted."));
      });
      const active = await repository.read("metadata", "activeProjectId");
      repository.close();
      return { projectId, activeId: active?.value || null, characterId: project.characters[0].id };
    }, createdUniverse.id);
    assert.equal(multiverseSearchFixture.activeId, "project-asteria", "The fixture must not change the active project.");
    const masterSearchApiEvidence = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const report = await repository.searchAcrossProjects("Mira", { entityType: "character" });
      repository.close();
      return {
        complete: report.complete, totalMatches: report.totalMatches,
        scannedProjects: report.scannedProjects, warning: report.warning,
        results: report.results.map((item) => ({ projectId: item.projectId, name: item.name, entityId: item.entityId }))
      };
    });
    assert.equal(masterSearchApiEvidence.totalMatches, 2, "Direct multiverse search diagnostic: " + JSON.stringify(masterSearchApiEvidence));
    assert.equal(masterSearchApiEvidence.complete, true, "Search should be complete before injecting the read error: " + JSON.stringify(masterSearchApiEvidence));

    await page.locator("#manage-projects-button").click();
    await page.locator("#master-search-query").fill("Mira");
    await page.locator("#master-search-type").selectOption("character");
    await page.locator("#master-search-button").click();
    await page.waitForFunction(() => {
      const status = document.querySelector("#master-search-status")?.textContent || "";
      return status.includes("Búsqueda completa") || status.startsWith("BÚSQUEDA PARCIAL") || status.startsWith("No se pudo consultar");
    }, null, { timeout: 5000 });
    const masterSearchUiCount = await page.locator("#master-search-results .master-search-result").count();
    assert.equal(masterSearchUiCount, 2, "Master search UI result count mismatch; status: " + await page.locator("#master-search-status").innerText());
    const multiverseSearchResults = await page.locator("#master-search-results .master-search-result").evaluateAll((cards) => cards.map((card) => ({
      projectId: card.dataset.projectId, entityId: card.dataset.entityId, entityType: card.dataset.entityType, text: card.textContent
    })));
    assert.deepEqual(new Set(multiverseSearchResults.map((item) => item.projectId)), new Set(["project-asteria", createdUniverse.id]));
    assert.deepEqual(multiverseSearchResults.map((item) => item.entityId), ["char-mira", "char-mira"]);
    assert.ok(multiverseSearchResults.some((item) => item.text.includes("Mira Solenne")));
    assert.ok(multiverseSearchResults.some((item) => item.text.includes("Mira de Niebla")));
    assert.ok(multiverseSearchResults.every((item) => item.entityType === "character"));
    const afterMasterSearch = await page.evaluate(async (projectId) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      const asteria = await repository.getProject("project-asteria");
      const other = await repository.getProject(projectId);
      repository.close();
      return { activeId: active?.value, asteriaCount: asteria?.characters?.length, otherCount: other?.characters?.length, otherName: other?.project?.name };
    }, createdUniverse.id);
    assert.equal(afterMasterSearch.activeId, "project-asteria");
    assert.equal(afterMasterSearch.asteriaCount, 4);
    assert.equal(afterMasterSearch.otherCount, 1);
    assert.equal(afterMasterSearch.otherName, "Universo Multiverso QA");
    assert.match(await page.locator("#master-search-status").innerText(), /Búsqueda completa/);
    process.stdout.write("PASS master index: duplicate entity IDs in separate universes return distinct project-scoped hits without changing or mutating the active project.\\n");

    // Search selected fields, not only entity names; diacritics should not block matching.
    await page.locator("#master-search-query").fill("cartografa");
    await page.locator("#master-search-type").selectOption("character");
    await page.locator("#master-search-button").click();
    await page.waitForFunction(() => document.querySelectorAll("#master-search-results .master-search-result").length === 1, null, { timeout: 5000 });
    assert.match(await page.locator("#master-search-results .master-search-result").innerText(), /Mira Solenne/);
    process.stdout.write("PASS master index selected fields: role search is accent-insensitive.\\n");

    await page.locator("#master-search-query").fill("capital");
    await page.locator("#master-search-type").selectOption("location");
    await page.locator("#master-search-button").click();
    await page.waitForFunction(() => document.querySelectorAll("#master-search-results .master-search-result").length === 1);
    assert.match(await page.locator("#master-search-results .master-search-result").innerText(), /Asteria/);
    assert.match(await page.locator("#master-search-status").innerText(), /Búsqueda completa/);
    process.stdout.write("PASS master index type filter: location tags and categories are searchable.\\n");

    await page.locator("#master-search-query").fill("termino-imposible-sin-resultados");
    await page.locator("#master-search-type").selectOption("all");
    await page.locator("#master-search-button").click();
    await page.waitForFunction(() => document.querySelector("#master-search-status")?.textContent.includes("0 coincidencia"), null, { timeout: 5000 });
    assert.match(await page.locator("#master-search-results").innerText(), /No se encontraron coincidencias/);
    assert.match(await page.locator("#master-search-status").innerText(), /Búsqueda completa/);
    process.stdout.write("PASS master index empty result: zero matches are reported only after a complete scan.\\n");

    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      window.__masterSearchOriginalOpen = prototype.open;
      prototype.open = async function () { throw new Error("Simulated IndexedDB index read failure."); };
    });
    await page.locator("#master-search-type").selectOption("character");
    await page.locator("#master-search-query").fill("Mira");
    await page.locator("#master-search-button").click();
    await page.waitForFunction(() => document.querySelector("#master-search-status")?.textContent.includes("BÚSQUEDA PARCIAL"), null, { timeout: 5000 });
    const partialMasterResults = await page.locator("#master-search-results .master-search-result").evaluateAll((cards) => cards.map((card) => ({
      projectId: card.dataset.projectId, source: card.dataset.source, text: card.textContent
    })));
    assert.equal(partialMasterResults.length, 1, "Only the active local backup should be available when IndexedDB fails.");
    assert.equal(partialMasterResults[0].projectId, "project-asteria");
    assert.equal(partialMasterResults[0].source, "localStorage");
    assert.equal(await page.locator("#master-search-results [data-master-open]").isDisabled(), true,
      "A backup-only result must not be offered as a verified destination.");
    assert.match(await page.locator("#master-search-status").innerText(), /Simulated IndexedDB index read failure/);
    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      prototype.open = window.__masterSearchOriginalOpen;
      delete window.__masterSearchOriginalOpen;
    });
    const activeAfterPartialSearch = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      repository.close();
      return active?.value;
    });
    assert.equal(activeAfterPartialSearch, "project-asteria");
    process.stdout.write("PASS master index partial failure: IndexedDB read failure is explicit and never claims full coverage.\\n");

    const performMiraSearch = async () => {
      await page.locator("#master-search-query").fill("Mira");
      await page.locator("#master-search-type").selectOption("character");
      await page.locator("#master-search-button").click();
      await page.waitForFunction(() => {
        const status = document.querySelector("#master-search-status")?.textContent || "";
        return status.includes("Búsqueda completa") || status.startsWith("BÚSQUEDA PARCIAL");
      }, null, { timeout: 5000 });
    };

    // Simulate a stale search hit whose destination project was deleted after the query.
    await performMiraSearch();
    const vanishedProjectCard = page.locator('#master-search-results .master-search-result[data-project-id="' + createdUniverse.id + '"]');
    await vanishedProjectCard.evaluate((card) => { card.dataset.projectId = "project-removed-after-search"; });
    await page.locator('#master-search-results .master-search-result[data-project-id="project-removed-after-search"] [data-master-open]').click();
    await page.waitForFunction(() => (document.querySelector("#master-search-status")?.textContent || "").toLowerCase().includes("proyecto destino ya no existe"), null, { timeout: 5000 });
    const activeAfterMissingDestination = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      repository.close();
      return active?.value;
    });
    assert.equal(activeAfterMissingDestination, "project-asteria");
    process.stdout.write("PASS master index stale destination: missing project is refused and active universe is preserved.\\n");

    // Simulate a stale entity ID from a hit cached before the record changed.
    await performMiraSearch();
    const vanishedEntityCard = page.locator('#master-search-results .master-search-result[data-project-id="project-asteria"]');
    await vanishedEntityCard.evaluate((card) => { card.dataset.entityId = "char-removed-after-search"; });
    await vanishedEntityCard.locator("[data-master-open]").click();
    await page.waitForFunction(() => (document.querySelector("#master-search-status")?.textContent || "").toLowerCase().includes("ficha exacta ya no existe"), null, { timeout: 5000 });
    const activeAfterMissingEntity = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      repository.close();
      return active?.value;
    });
    assert.equal(activeAfterMissingEntity, "project-asteria");
    process.stdout.write("PASS master index stale entity: missing ID is refused without opening a similarly named record.\\n");

    // Simulate a target write that can only fall back to localStorage. Switching must roll back.
    await performMiraSearch();
    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      window.__originalSaveActiveForContextOpen = prototype.saveActive;
      prototype.saveActive = async function (project) {
        if (project.project.id !== "project-asteria") return { backend: "localStorage", backupWritten: true, warning: "Simulated persistence failure." };
        return window.__originalSaveActiveForContextOpen.call(this, project);
      };
    });
    const failedSaveCard = page.locator('#master-search-results .master-search-result[data-project-id="' + createdUniverse.id + '"]');
    await failedSaveCard.locator("[data-master-open]").click();
    await page.waitForFunction(() => (document.querySelector("#master-search-status")?.textContent || "").toLowerCase().includes("no se pudo persistir y verificar"), null, { timeout: 5000 });
    const activeAfterSaveFailure = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      repository.close();
      return active?.value;
    });
    assert.equal(activeAfterSaveFailure, "project-asteria");
    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      prototype.saveActive = window.__originalSaveActiveForContextOpen;
      delete window.__originalSaveActiveForContextOpen;
    });
    process.stdout.write("PASS master index persistence failure: switching is rolled back to the previous universe.\\n");

    // A valid result from the active project opens its exact ID without switching universes.
    await performMiraSearch();
    const currentUniverseCard = page.locator('#master-search-results .master-search-result[data-project-id="project-asteria"]');
    await currentUniverseCard.locator("[data-master-open]").click();
    await page.locator("#details-panel h2").getByText("Mira Solenne").waitFor();
    const focusedCurrentEntity = await page.evaluate(() => ({
      tag: document.activeElement?.tagName,
      text: document.activeElement?.textContent?.trim(),
      inDetails: Boolean(document.activeElement?.closest("#details-panel"))
    }));
    assert.equal(focusedCurrentEntity.tag, "H2");
    assert.equal(focusedCurrentEntity.text, "Mira Solenne");
    assert.equal(focusedCurrentEntity.inDetails, true);
    process.stdout.write("PASS master index focus: exact active-project character receives keyboard focus.\\n");
    const activeAfterCurrentOpen = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      repository.close();
      return active?.value;
    });
    assert.equal(activeAfterCurrentOpen, "project-asteria");
    process.stdout.write("PASS master index contextual open: active-project result focuses its exact character ID.\\n");

    // The second universe reuses the same character ID but stores a different character.
    await page.locator("#manage-projects-button").click();
    await performMiraSearch();
    const otherUniverseCard = page.locator('#master-search-results .master-search-result[data-project-id="' + createdUniverse.id + '"]');
    await otherUniverseCard.locator("[data-master-open]").click();
    await page.locator("#project-name").getByText("Universo Multiverso QA").waitFor();
    await page.locator("#details-panel h2").getByText("Mira de Niebla").waitFor();
    const focusedOtherEntity = await page.evaluate(() => ({
      tag: document.activeElement?.tagName,
      text: document.activeElement?.textContent?.trim(),
      inDetails: Boolean(document.activeElement?.closest("#details-panel"))
    }));
    assert.equal(focusedOtherEntity.tag, "H2");
    assert.equal(focusedOtherEntity.text, "Mira de Niebla");
    assert.equal(focusedOtherEntity.inDetails, true);
    process.stdout.write("PASS master index focus: exact character in a second universe receives keyboard focus.\\n");
    const activeAfterOtherOpen = await page.evaluate(async (createdId) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const active = await repository.read("metadata", "activeProjectId");
      const original = await repository.getProject("project-asteria");
      const target = await repository.getProject(createdId);
      repository.close();
      return { activeId: active?.value, originalCharacterCount: original?.characters?.length, targetName: target?.project?.name };
    }, createdUniverse.id);
    assert.equal(activeAfterOtherOpen.activeId, createdUniverse.id);
    assert.equal(activeAfterOtherOpen.originalCharacterCount, 4);
    assert.equal(activeAfterOtherOpen.targetName, "Universo Multiverso QA");
    process.stdout.write("PASS master index contextual open: matching entity IDs in separate universes open the correct project-scoped character.\\n");

    await page.locator("#manage-projects-button").click();
    await page.locator("#project-close-button").click();

    await page.locator("#manage-projects-button").click();
    await page.locator("#project-list").selectOption(createdUniverse.id);
    await page.locator("#project-open-button").click();
    await page.locator("#project-name").getByText("Universo Multiverso QA").waitFor();
    await page.locator("#details-panel h2").getByText("Mira de Niebla").waitFor();
    const projectSwitchIntegrity = await page.evaluate(async (createdId) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const original = await repository.getProject("project-asteria");
      const active = await repository.read("metadata", "activeProjectId");
      const selected = await repository.getProject(createdId);
      repository.close();
      return { originalCharacterCount: original?.characters?.length, activeId: active?.value, selectedId: selected?.project?.id };
    }, createdUniverse.id);
    assert.equal(projectSwitchIntegrity.originalCharacterCount, 4, "Switching projects must not overwrite the original universe.");
    assert.equal(projectSwitchIntegrity.activeId, createdUniverse.id);
    assert.equal(projectSwitchIntegrity.selectedId, createdUniverse.id);
    process.stdout.write("PASS project isolation: switching back preserves both universes and their own data.\n");

    await page.locator("#manage-projects-button").click();
    await page.locator("#project-list").selectOption("project-asteria");
    await page.locator("#project-open-button").click();
    await page.locator("#project-name").getByText("Las Crónicas de Asteria").waitFor();

    const neighborProject = await page.evaluate(async (sourceId) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const source = await repository.getProject(sourceId);
      const neighborId = sourceId + "-neighbor";
      const neighbor = { ...source, project: { ...source.project, id: neighborId, name: "Universo Multiverso QA vecino" } };
      const db = await repository.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction("projects", "readwrite");
        tx.objectStore("projects").put({ projectId: neighborId, data: neighbor });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Neighbor project fixture failed."));
        tx.onabort = () => reject(tx.error || new Error("Neighbor project fixture was aborted."));
      });
      repository.close();
      return { id: neighborId, name: neighbor.project.name };
    }, createdUniverse.id);

    await page.locator("#manage-projects-button").click();
    await page.locator("#project-list").selectOption(createdUniverse.id);
    assert.equal(await page.locator("#project-delete-button").isDisabled(), false, "An inactive IndexedDB project should be deletable.");
    const cancelProjectDeletePromise = page.waitForEvent("dialog");
    const cancelProjectDeleteClick = page.locator("#project-delete-button").click();
    const cancelProjectDeleteDialog = await cancelProjectDeletePromise;
    assert.equal(cancelProjectDeleteDialog.type(), "confirm");
    assert.match(cancelProjectDeleteDialog.message(), new RegExp(createdUniverse.id));
    await cancelProjectDeleteDialog.dismiss();
    await cancelProjectDeleteClick;
    const afterCancelDelete = await page.evaluate(async (ids) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const catalog = await repository.listProjects();
      const neighbor = await repository.getProject(ids.neighbor);
      const active = await repository.read("metadata", "activeProjectId");
      repository.close();
      return { catalogIds: catalog.map((item) => item.projectId), neighborName: neighbor?.project.name, activeId: active?.value };
    }, { target: createdUniverse.id, neighbor: neighborProject.id });
    assert.ok(afterCancelDelete.catalogIds.includes(createdUniverse.id), "Dismissing confirmation must not remove the project.");
    assert.equal(afterCancelDelete.neighborName, neighborProject.name);
    assert.equal(afterCancelDelete.activeId, "project-asteria");
    process.stdout.write("PASS project delete cancel: both IDs remain intact when confirmation is dismissed.\n");

    const snapshotsBeforeTrash = await page.evaluate(async (id) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const snapshots = await repository.listSnapshots(id);
      repository.close();
      return snapshots.length;
    }, createdUniverse.id);
    await page.locator("#project-list").selectOption(createdUniverse.id);
    const acceptProjectDeletePromise = page.waitForEvent("dialog");
    const acceptProjectDeleteClick = page.locator("#project-delete-button").click();
    const acceptProjectDeleteDialog = await acceptProjectDeletePromise;
    assert.match(acceptProjectDeleteDialog.message(), /papelera/i);
    assert.match(acceptProjectDeleteDialog.message(), /snapshots/i);
    assert.match(acceptProjectDeleteDialog.message(), new RegExp(createdUniverse.id));
    await acceptProjectDeleteDialog.accept();
    await acceptProjectDeleteClick;
    await page.waitForFunction((id) => !Array.from(document.querySelector("#project-list").options).some((option) => option.value === id), createdUniverse.id, { timeout: 8000 });
    await page.waitForFunction((id) => Array.from(document.querySelector("#trash-list").options).some((option) => option.value === id), createdUniverse.id, { timeout: 8000 });

    const afterProjectDelete = await page.evaluate(async (ids) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const catalog = await repository.listProjects();
      const deletedRecord = await repository.read("projects", ids.target);
      const remainingSnapshots = await repository.listSnapshots(ids.target);
      const trashRecord = await repository.read("trash", ids.target);
      const neighbor = await repository.getProject(ids.neighbor);
      const active = await repository.read("metadata", "activeProjectId");
      const original = await repository.getProject("project-asteria");
      const compatibilityBackup = repository.readBackup().project;
      repository.close();
      return {
        listedTarget: catalog.some((item) => item.projectId === ids.target),
        deletedRecord: Boolean(deletedRecord),
        remainingSnapshotCount: remainingSnapshots.length,
        trashedRecord: Boolean(trashRecord),
        trashedProjectName: trashRecord?.projectData?.project?.name,
        trashedSnapshotCount: trashRecord?.snapshots?.length,
        trashFormatVersion: trashRecord?.formatVersion,
        neighborId: neighbor?.project.id,
        neighborName: neighbor?.project.name,
        activeId: active?.value,
        originalCharacterCount: original?.characters?.length,
        compatibilityBackupId: compatibilityBackup?.project?.id,
        compatibilityBackupName: compatibilityBackup?.project?.name,
        compatibilityBackupCharacters: compatibilityBackup?.characters?.length
      };
    }, { target: createdUniverse.id, neighbor: neighborProject.id });
    assert.equal(afterProjectDelete.listedTarget, false);
    assert.equal(afterProjectDelete.deletedRecord, false);
    assert.equal(afterProjectDelete.remainingSnapshotCount, 0, "Snapshots should move out of the active store with the project.");
    assert.equal(afterProjectDelete.trashedRecord, true, "Normal project deletion must move the universe to trash instead of destroying it.");
    assert.equal(afterProjectDelete.trashFormatVersion, 1, "Trash records must carry an explicit format version.");
    assert.equal(afterProjectDelete.trashedProjectName, createdUniverse.name);
    assert.equal(afterProjectDelete.trashedSnapshotCount, snapshotsBeforeTrash, "The exact snapshot collection must survive the move to trash.");
    assert.equal(afterProjectDelete.neighborId, neighborProject.id, "A similar ID must not be moved accidentally.");
    assert.equal(afterProjectDelete.neighborName, neighborProject.name);
    assert.equal(afterProjectDelete.activeId, "project-asteria", "Moving an inactive project must not change the active pointer.");
    assert.equal(afterProjectDelete.originalCharacterCount, 4, "The active universe's data must remain intact.");
    assert.equal(afterProjectDelete.compatibilityBackupId, "project-asteria", "Moving an unrelated project to trash must preserve the active project's local backup.");
    assert.equal(afterProjectDelete.compatibilityBackupName, "Las Crónicas de Asteria");
    assert.equal(afterProjectDelete.compatibilityBackupCharacters, 4, "The unrelated backup must not be replaced with the deleted project's contents.");
    process.stdout.write("PASS project trash action: exact ID moved to trash, snapshots and unrelated backup retained, neighbor and active universe preserved.\\n");
    await page.locator("#project-close-button").click();

    const initialPanel = await page.locator("#details-panel").innerHTML();
    if (!initialPanel.trim()) {
      throw new Error("Initial render diagnostic: " + JSON.stringify({ pageErrors, consoleErrors }));
    }

    // Exercise migration, recovery and fallback in isolated storage names.
    const repositoryReport = await page.evaluate(async () => {
      const api = window.WordWaifuProjectRepository;
      if (!api || typeof api.ProjectRepository !== "function") throw new Error("ProjectRepository script not loaded.");
      const storageKey = "wordwaifu.repository-test.legacy.v1";
      const databaseName = "wordwaifu.repository-test.v1";
      const seed = {
        schemaVersion: 1,
        project: { id: "repository-test-project", name: "Legacy Recovery Project", description: "Migration fixture." },
        locations: [], characters: [], events: [], organizations: [], relationships: [], stories: [],
        settings: { time: "now" }
      };
      localStorage.setItem(storageKey, JSON.stringify(seed));
      const migrationRepository = new api.ProjectRepository({ storageKey, databaseName });
      const migrated = await migrationRepository.loadActive();
      const migrationKeepsBackup = JSON.parse(localStorage.getItem(storageKey)).project.name === "Legacy Recovery Project";
      const changed = { ...migrated.project, project: { ...migrated.project.project, name: "Newest Local Backup" } };
      // Simulate a close between the verified local recovery write and its IndexedDB mirror.
      localStorage.setItem(storageKey, JSON.stringify(changed));
      const recoveryRepository = new api.ProjectRepository({ storageKey, databaseName });
      const recovered = await recoveryRepository.loadActive();
      const verificationRepository = new api.ProjectRepository({ storageKey, databaseName });
      const verified = await verificationRepository.loadActive();

      const memory = new Map();
      const fallbackStorage = {
        getItem: (key) => memory.has(key) ? memory.get(key) : null,
        setItem: (key, value) => memory.set(key, String(value))
      };
      const fallbackRepository = new api.ProjectRepository({ indexedDB: null, localStorage: fallbackStorage, storageKey: "fallback-project" });
      const fallbackSaved = await fallbackRepository.saveActive(seed);
      const fallbackLoaded = await fallbackRepository.loadActive();

      // A stale compatibility backup must not resurrect a project already in trash.
      const tombstoneStorageKey = "wordwaifu.repository-test.trashed.v1";
      const tombstoneDatabaseName = "wordwaifu.repository-test.trashed.v1";
      localStorage.setItem(tombstoneStorageKey, JSON.stringify(seed));
      const tombstoneRepository = new api.ProjectRepository({
        storageKey: tombstoneStorageKey,
        databaseName: tombstoneDatabaseName
      });
      const tombstoneDb = await tombstoneRepository.open();
      await new Promise((resolve, reject) => {
        const tx = tombstoneDb.transaction(["trash", "metadata"], "readwrite");
        tx.objectStore("trash").put({
          projectId: seed.project.id,
          formatVersion: 1,
          projectData: seed,
          snapshots: []
        });
        tx.objectStore("metadata").put({ key: "activeProjectId", value: seed.project.id });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Tombstone fixture failed."));
        tx.onabort = () => reject(tx.error || new Error("Tombstone fixture was aborted."));
      });
      const tombstonedCandidate = {
        ...seed,
        project: { ...seed.project, name: "No debe resucitarse mediante escritura" }
      };
      let tombstoneSaveActiveRejected = false, tombstoneSaveActiveError = "";
      try { await tombstoneRepository.saveActive(tombstonedCandidate); }
      catch (error) { tombstoneSaveActiveRejected = true; tombstoneSaveActiveError = error.message; }
      let tombstoneDirectWriteRejected = false, tombstoneDirectWriteError = "";
      try { await tombstoneRepository.write(tombstonedCandidate); }
      catch (error) { tombstoneDirectWriteRejected = true; tombstoneDirectWriteError = error.message; }
      const tombstoneLoad = await tombstoneRepository.loadActive();
      const tombstoneProject = await tombstoneRepository.read("projects", seed.project.id);
      const tombstoneCatalog = await tombstoneRepository.listProjects();
      const tombstoneBackup = JSON.parse(localStorage.getItem(tombstoneStorageKey));
      const tombstoneBackupPreserved = tombstoneBackup.project.name === seed.project.name;

      // Simulate a trash move winning after saveActive's preflight but before its write transaction.
      const raceStorageKey = "wordwaifu.repository-test.race.v1";
      const raceDatabaseName = "wordwaifu.repository-test.race.v1";
      const raceSeed = {
        ...seed,
        project: { ...seed.project, id: "repository-race-project", name: "Respaldo previo intacto" }
      };
      localStorage.setItem(raceStorageKey, JSON.stringify(raceSeed));
      const raceRepository = new api.ProjectRepository({ storageKey: raceStorageKey, databaseName: raceDatabaseName });
      const originalRaceWrite = raceRepository.write.bind(raceRepository);
      raceRepository.write = async function (candidate) {
        const db = await this.open();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(["trash"], "readwrite");
          tx.objectStore("trash").put({
            projectId: candidate.project.id, formatVersion: 1,
            projectData: candidate, snapshots: []
          });
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error || new Error("Race tombstone fixture failed."));
          tx.onabort = () => reject(tx.error || new Error("Race tombstone fixture aborted."));
        });
        return originalRaceWrite(candidate);
      };
      let raceSaveRejected = false;
      try {
        await raceRepository.saveActive({
          ...raceSeed, project: { ...raceSeed.project, name: "No debe quedar como respaldo fantasma" }
        });
      } catch (error) { raceSaveRejected = error.code === "PROJECT_IN_TRASH"; }
      const raceBackup = JSON.parse(localStorage.getItem(raceStorageKey));
      const raceBackupRestored = raceBackup.project.name === "Respaldo previo intacto";

      migrationRepository.close();
      recoveryRepository.close();
      verificationRepository.close();
      fallbackRepository.close();
      tombstoneRepository.close();
      raceRepository.close();
      await new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(raceDatabaseName);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error("Race test database cleanup failed."));
        request.onblocked = () => reject(new Error("Race test database cleanup was blocked."));
      });
      localStorage.removeItem(raceStorageKey);
      await new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(databaseName);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error("Test database cleanup failed."));
        request.onblocked = () => reject(new Error("Test database cleanup was blocked."));
      });
      localStorage.removeItem(storageKey);
      localStorage.removeItem(tombstoneStorageKey);
      await new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(tombstoneDatabaseName);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error("Tombstone test database cleanup failed."));
        request.onblocked = () => reject(new Error("Tombstone test database cleanup was blocked."));
      });
      return {
        migrationBackend: migrated.backend, migrated: migrated.migrated, migrationKeepsBackup,
        recoveryBackend: recovered.backend, recoveredBackup: recovered.recoveredBackup,
        verifiedName: verified.project && verified.project.project.name,
        fallbackBackend: fallbackSaved.backend, fallbackLoadedName: fallbackLoaded.project && fallbackLoaded.project.project.name,
        tombstoneLoadReturnedProject: Boolean(tombstoneLoad.project),
        tombstoneSaveActiveRejected, tombstoneSaveActiveError,
        tombstoneDirectWriteRejected, tombstoneDirectWriteError,
        tombstoneProjectWasNotResurrected: !tombstoneProject,
        tombstoneCatalogExcludedProject: !tombstoneCatalog.some((item) => item.projectId === seed.project.id),
        tombstoneBackupPreserved,
        raceSaveRejected, raceBackupRestored,
        tombstoneWarning: tombstoneLoad.warning
      };
    });
    assert.equal(repositoryReport.migrationBackend, "indexeddb");
    assert.equal(repositoryReport.migrated, true);
    assert.equal(repositoryReport.migrationKeepsBackup, true, "Migration must keep the localStorage recovery copy.");
    assert.equal(repositoryReport.recoveryBackend, "indexeddb");
    assert.equal(repositoryReport.recoveredBackup, true, "A newer local copy must repair stale IndexedDB.");
    assert.equal(repositoryReport.verifiedName, "Newest Local Backup");
    assert.equal(repositoryReport.fallbackBackend, "localStorage");
    assert.equal(repositoryReport.fallbackLoadedName, "Legacy Recovery Project");
    assert.equal(repositoryReport.tombstoneLoadReturnedProject, false, "A tombstoned active project must not load from its stale backup.");
    assert.equal(repositoryReport.tombstoneSaveActiveRejected, true, "saveActive must reject a project ID in trash before touching local backup.");
    assert.match(repositoryReport.tombstoneSaveActiveError, /está en la papelera/i);
    assert.equal(repositoryReport.tombstoneDirectWriteRejected, true, "The IndexedDB transaction must reject writes that race with a trash move.");
    assert.match(repositoryReport.tombstoneDirectWriteError, /está en la papelera/i);
    assert.equal(repositoryReport.tombstoneProjectWasNotResurrected, true, "Startup must not recreate a project that has a trash record.");
    assert.equal(repositoryReport.tombstoneCatalogExcludedProject, true, "A tombstoned project must remain absent from the normal catalog.");
    assert.equal(repositoryReport.tombstoneBackupPreserved, true, "Rejected writes must not replace the compatibility backup for a tombstoned ID.");
    assert.equal(repositoryReport.raceSaveRejected, true, "A tombstone created after preflight must reject the racing save.");
    assert.equal(repositoryReport.raceBackupRestored, true, "A racing tombstone must restore the exact previous compatibility backup.");
    assert.match(repositoryReport.tombstoneWarning, /papelera/i);
    process.stdout.write("PASS repository migration: localStorage stays as backup until IndexedDB is verified.\\n");
    process.stdout.write("PASS repository recovery: newest local backup repairs stale IndexedDB.\\n");
    process.stdout.write("PASS repository fallback: localStorage works when IndexedDB is unavailable.\\n");

    // A local-storage cleanup failure must never be reported as a permanent delete.
    const trashFailureReport = await page.evaluate(async () => {
      const api = window.WordWaifuProjectRepository;
      const source = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const candidate = JSON.parse(JSON.stringify(source));
      candidate.project = { ...candidate.project, id: "trash-failure-" + Date.now().toString(36), name: "Universo Respaldo Bloqueado" };
      const backupMemory = new Map([["trash-failure-backup", JSON.stringify(candidate)]]);
      const failingStorage = {
        getItem: (key) => backupMemory.has(key) ? backupMemory.get(key) : null,
        setItem: (key, value) => backupMemory.set(key, String(value)),
        removeItem: () => { throw new Error("simulated storage cleanup denial"); }
      };
      const databaseName = "wordwaifu.trash-failure-test." + Date.now().toString(36);
      const repository = new api.ProjectRepository({
        databaseName,
        storageKey: "trash-failure-backup",
        localStorage: failingStorage
      });
      const db = await repository.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction("projects", "readwrite");
        tx.objectStore("projects").put({ projectId: candidate.project.id, data: candidate });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed failure-test project."));
        tx.onabort = () => reject(tx.error || new Error("Failure-test seed aborted."));
      });
      const move = await repository.moveProjectToTrash(candidate.project.id);
      let permanentDeleteRejected = false;
      try { await repository.permanentlyDeleteTrashedProject(candidate.project.id); }
      catch (error) { permanentDeleteRejected = /no se pudo retirar el respaldo local/i.test(error.message); }
      const trashRecord = await repository.read("trash", candidate.project.id);
      const activeRecord = await repository.read("projects", candidate.project.id);
      repository.close();
      await new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(databaseName);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error("Failure-test database cleanup failed."));
        request.onblocked = () => reject(new Error("Failure-test database cleanup blocked."));
      });
      return {
        moved: move.moved,
        backupCleanupWarning: !move.backupRemoved && Boolean(move.warning),
        permanentDeleteRejected,
        trashRecordPreserved: Boolean(trashRecord),
        activeRecordRemoved: !activeRecord,
        backupPreserved: backupMemory.has("trash-failure-backup")
      };
    });
    assert.equal(trashFailureReport.moved, true, "Moving to trash should retain the durable tombstone even if legacy-backup cleanup fails.");
    assert.equal(trashFailureReport.backupCleanupWarning, true, "Backup cleanup failure must be surfaced as a warning.");
    assert.equal(trashFailureReport.permanentDeleteRejected, true, "Permanent deletion must reject if a matching backup cannot be removed.");
    assert.equal(trashFailureReport.trashRecordPreserved, true, "A failed permanent delete must preserve the trash entry.");
    assert.equal(trashFailureReport.activeRecordRemoved, true);
    assert.equal(trashFailureReport.backupPreserved, true, "The failing storage fixture must not silently drop the backup.");
    process.stdout.write("PASS trash failure boundary: backup cleanup denial preserves trash and rejects permanent deletion.\\n");

    // Corrupt a trash snapshot deliberately to force an abort after the project and first snapshot have been queued.
    const trashAbortReport = await page.evaluate(async () => {
      const api = window.WordWaifuProjectRepository;
      const source = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const candidate = JSON.parse(JSON.stringify(source));
      candidate.project = { ...candidate.project, id: "trash-abort-" + Date.now().toString(36), name: "Universo Transacción Atómica" };
      const projectId = candidate.project.id;
      const firstSnapshotId = "trash-abort-snapshot-" + Date.now().toString(36);
      const databaseName = "wordwaifu.trash-abort-test." + Date.now().toString(36);
      const repository = new api.ProjectRepository({ databaseName, localStorage: null });
      const db = await repository.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction("trash", "readwrite");
        tx.objectStore("trash").put({
          projectId,
          deletedAt: new Date().toISOString(),
          projectData: candidate,
          snapshots: [
            { snapshotId: firstSnapshotId, projectId, createdAt: new Date().toISOString(), data: candidate },
            { snapshotId: "trash-abort-invalid", projectId: "wrong-project-id", createdAt: new Date().toISOString(), data: candidate }
          ]
        });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed atomic-restore fixture."));
        tx.onabort = () => reject(tx.error || new Error("Atomic-restore fixture seed aborted."));
      });
      let restoreRejected = false;
      try { await repository.restoreTrashedProject(projectId); }
      catch (error) { restoreRejected = /snapshot inconsistente/i.test(error.message); }
      const projectAfterAbort = await repository.read("projects", projectId);
      const firstSnapshotAfterAbort = await repository.read("snapshots", firstSnapshotId);
      const trashAfterAbort = await repository.read("trash", projectId);
      repository.close();
      await new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(databaseName);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error("Atomic-restore database cleanup failed."));
        request.onblocked = () => reject(new Error("Atomic-restore database cleanup blocked."));
      });
      return {
        restoreRejected,
        projectWriteRolledBack: !projectAfterAbort,
        snapshotWriteRolledBack: !firstSnapshotAfterAbort,
        trashPreserved: Boolean(trashAfterAbort)
      };
    });
    assert.equal(trashAbortReport.restoreRejected, true, "An inconsistent snapshot must abort restoration.");
    assert.equal(trashAbortReport.projectWriteRolledBack, true, "An aborted restoration must not leave a partial project.");
    assert.equal(trashAbortReport.snapshotWriteRolledBack, true, "An aborted restoration must roll back earlier snapshot writes in the same transaction.");
    assert.equal(trashAbortReport.trashPreserved, true, "An aborted restoration must keep the original trash entry recoverable.");
    process.stdout.write("PASS trash atomicity: malformed snapshot abort rolls back project and snapshots, preserving trash.\\n");

    // A malformed local backup cannot be safely assigned to any project ID.
    const malformedBackupReport = await page.evaluate(async () => {
      const api = window.WordWaifuProjectRepository;
      const source = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const candidate = JSON.parse(JSON.stringify(source));
      candidate.project = { ...candidate.project, id: "trash-malformed-backup-" + Date.now().toString(36), name: "Universo Respaldo Ilegible" };
      const storageKey = "trash-malformed-backup";
      const memory = new Map([[storageKey, "{not-json"]]);
      const storage = {
        getItem: (key) => memory.has(key) ? memory.get(key) : null,
        setItem: (key, value) => memory.set(key, String(value)),
        removeItem: (key) => memory.delete(key)
      };
      const databaseName = "wordwaifu.trash-malformed-test." + Date.now().toString(36);
      const repository = new api.ProjectRepository({ databaseName, storageKey, localStorage: storage });
      const db = await repository.open();
      await new Promise((resolve, reject) => {
        const tx = db.transaction("projects", "readwrite");
        tx.objectStore("projects").put({ projectId: candidate.project.id, data: candidate });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed malformed-backup fixture."));
        tx.onabort = () => reject(tx.error || new Error("Malformed-backup seed aborted."));
      });
      const move = await repository.moveProjectToTrash(candidate.project.id);
      let permanentDeleteRejected = false;
      try { await repository.permanentlyDeleteTrashedProject(candidate.project.id); }
      catch (error) { permanentDeleteRejected = /no se puede verificar el respaldo local/i.test(error.message); }
      const trashRecord = await repository.read("trash", candidate.project.id);
      const malformedBackupPreserved = memory.get(storageKey) === "{not-json";
      repository.close();
      await new Promise((resolve, reject) => {
        const request = indexedDB.deleteDatabase(databaseName);
        request.onsuccess = resolve;
        request.onerror = () => reject(request.error || new Error("Malformed-backup database cleanup failed."));
        request.onblocked = () => reject(new Error("Malformed-backup database cleanup blocked."));
      });
      return {
        moved: move.moved,
        warning: !move.backupRemoved && Boolean(move.warning),
        permanentDeleteRejected,
        trashPreserved: Boolean(trashRecord),
        malformedBackupPreserved
      };
    });
    assert.equal(malformedBackupReport.moved, true);
    assert.equal(malformedBackupReport.warning, true, "Malformed backup data must surface a warning during reversible trash movement.");
    assert.equal(malformedBackupReport.permanentDeleteRejected, true, "Permanent deletion must stop if a local backup cannot be parsed and attributed.");
    assert.equal(malformedBackupReport.trashPreserved, true);
    assert.equal(malformedBackupReport.malformedBackupPreserved, true, "Unknown backup data must not be silently removed.");
    process.stdout.write("PASS trash malformed backup: unknown backup preserved and permanent deletion blocked.\\n");

    const forestMarker = page.locator('g.map-marker[data-location="loc-velado"]').first();
    await forestMarker.click();
    const forestSelected = await page.waitForFunction(
      () => document.querySelector("#details-panel h2")?.textContent === "Bosque Velado",
      { timeout: 2500 }
    ).then(() => true).catch(() => false);
    if (!forestSelected) {
      const diagnostic = await page.evaluate(() => ({
        heading: document.querySelector("#details-panel h2")?.textContent || null,
        activeView: document.querySelector(".nav-item.active")?.dataset.view || null,
        mapVisible: !document.querySelector("#atlas-layout").classList.contains("hidden"),
        markers: Array.from(document.querySelectorAll('g.map-marker[data-location="loc-velado"]')).map((marker) => ({
          className: marker.getAttribute("class"),
          transform: marker.getAttribute("transform"),
          rect: (() => { const box = marker.getBoundingClientRect(); return { x: box.x, y: box.y, width: box.width, height: box.height }; })()
        })),
        headingHtml: document.querySelector("#details-panel").innerHTML.slice(0, 450)
      }));
      throw new Error("Marker click diagnostic: " + JSON.stringify(diagnostic));
    }
    process.stdout.write("PASS atlas navigation: selecting a map marker opens its location.\n");

    const asteriaMarker = page.locator('g.map-marker[data-location="loc-asteria"]').first();
    await page.locator("#layers-button").click();
    await page.locator('[data-layer="places"]').uncheck();
    assert.equal(await asteriaMarker.evaluate((node) => node.classList.contains("hidden")), true);
    await page.locator('[data-layer="places"]').check();
    assert.equal(await asteriaMarker.evaluate((node) => node.classList.contains("hidden")), false);
    await asteriaMarker.focus();
    await asteriaMarker.press("Enter");
    assert.equal(await page.locator("#details-panel h2").innerText(), "Asteria");
    await page.locator("#global-search").fill("Puerto Umbría");
    assert.equal(await page.locator("#details-panel h2").innerText(), "Puerto Umbría");
    await page.locator("#global-search").fill("Mira");
    assert.equal(await page.locator("#details-panel h2").innerText(), "Mira Solenne");
    process.stdout.write("PASS controls: layer filtering, keyboard marker activation and global search work.\n");

    await page.locator("#time-select").selectOption("chapter1");
    await page.locator('g.map-marker[data-location="loc-asteria"]').first().click();
    assert.match(await page.locator("#related-list").innerText(), /Mira Solenne/);
    await page.locator('#related-list [data-character="char-mira"]').click();
    assert.equal(await page.locator("#details-panel h2").innerText(), "Mira Solenne");
    await page.locator("#back-to-location").click();
    assert.equal(await page.locator("#details-panel h2").innerText(), "Asteria");
    await page.locator("#time-select").selectOption("chapter5");
    assert.match(await page.locator("#related-list").innerText(), /Kael Veyran/);
    await page.locator("#time-select").selectOption("chapter12");
    await page.locator('g.map-marker[data-location="loc-umbria"]').first().click();
    assert.match(await page.locator("#related-list").innerText(), /Mira Solenne/);
    process.stdout.write("PASS timeline: character presence follows chapter-specific location history.\n");

    const confirmPromise = page.waitForEvent("dialog");
    const newProjectClick = page.locator("#new-project-button").click();
    const confirmDialog = await confirmPromise;
    assert.equal(confirmDialog.type(), "confirm");
    await confirmDialog.accept();
    await newProjectClick;
    assert.equal(await page.locator("#global-search").inputValue(), "");
    assert.equal(await page.locator("#time-select").inputValue(), "now");
    await page.locator("#details-panel").getByText(/Todavía no hay lugares/).waitFor();
    process.stdout.write("PASS empty state: a new empty project renders without stale locations.\n");

    await page.locator("#add-button").click();
    await page.locator("#entity-type").selectOption("location");
    await page.locator("#entity-name").fill("Ciudad de Prueba");
    await page.locator("#entity-description").fill("Lugar creado por la prueba automatizada.");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator('[data-view="places"]').click();
    await page.locator("#directory-view h3").filter({ hasText: "Ciudad de Prueba" }).waitFor();
    await page.locator('[data-view="atlas"]').click();
    await page.locator("g.map-marker.custom-marker").click();
    await page.locator("#details-panel h2").getByText("Ciudad de Prueba").waitFor();
    const targetLocationId = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).locations.find((item) => item.name === "Ciudad de Prueba").id);
    process.stdout.write("PASS create/select: a new location appears in the directory and atlas.\n");

    await page.locator("#edit-location-button").click();
    assert.equal(await page.locator("#entity-name").inputValue(), "Ciudad de Prueba");
    await page.locator("#entity-name").fill("Ciudad Renombrada");
    await page.locator("#location-type").fill("Ciudad independiente");
    await page.locator("#entity-description").fill("Descripción actualizada desde la ficha del atlas.");
    await page.locator('#entity-form button[type="submit"]').click();
    assert.equal(await page.locator("#details-panel h2").innerText(), "Ciudad Renombrada");
    assert.equal(await page.locator("#details-panel .detail-type").innerText(), "CIUDAD INDEPENDIENTE");
    process.stdout.write("PASS edit: name, category and description update while preserving the ID.\n");

    const markerBeforeDrag = await page.evaluate((id) => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).locations.find((item) => item.id === id).marker, targetLocationId);
    const draggableMarker = page.locator('g.map-marker[data-location="' + targetLocationId + '"]').first();
    const dragHandle = draggableMarker.locator(".marker-drag-handle");
    const markerBox = await dragHandle.boundingBox();
    assert.ok(markerBox, "The created location marker should be visible for dragging.");
    await page.mouse.move(markerBox.x + markerBox.width/2, markerBox.y + markerBox.height/2);
    await page.mouse.down();
    await page.mouse.move(markerBox.x + markerBox.width/2 + 42, markerBox.y + markerBox.height/2 + 26, { steps: 8 });
    await page.mouse.up();
    const markerAfterDrag = await page.evaluate((id) => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).locations.find((item) => item.id === id).marker, targetLocationId);
    assert.ok(Math.hypot(markerAfterDrag[0]-markerBeforeDrag[0],markerAfterDrag[1]-markerBeforeDrag[1]) > 10, "Dragging should persist a new map position.");
    assert.ok(markerAfterDrag[0]>=12&&markerAfterDrag[0]<=888&&markerAfterDrag[1]>=12&&markerAfterDrag[1]<=588);
    process.stdout.write("PASS move: dragging a marker stores bounded SVG coordinates.\n");

    await page.reload({ waitUntil: "networkidle" });
    await reopenAtlasAfterReload();
    await page.locator("#project-name").getByText("Mi nuevo universo").waitFor();
    // A returning session opens the start center; resume the Atlas before checking its selected detail.
    await page.locator('.nav-item[data-view="atlas"]').click();
    await page.locator("#details-panel h2").getByText("Ciudad Renombrada").waitFor();
    const markerAfterReload = await page.evaluate((id) => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).locations.find((item) => item.id === id).marker, targetLocationId);
    assert.deepEqual(markerAfterReload, markerAfterDrag, "Moved marker coordinates should survive a reload.");
    process.stdout.write("PASS persistence: edited location and marker coordinates survive a reload.\n");

    // Blob URLs must stay alive through the initiating click task. Firefox has
    // reported that synchronous revokeObjectURL() can prevent the download.
    await page.evaluate(() => {
      const nativeRevoke = URL.revokeObjectURL.bind(URL);
      window.__wordWaifuOriginalRevokeObjectURL = URL.revokeObjectURL;
      window.__wordWaifuRevokeCalls = [];
      window.__wordWaifuRevokeDuringClick = false;
      window.__wordWaifuExportClickActive = false;
      URL.revokeObjectURL = function(url) {
        if (window.__wordWaifuExportClickActive) window.__wordWaifuRevokeDuringClick = true;
        window.__wordWaifuRevokeCalls.push(url);
        return nativeRevoke(url);
      };
      document.querySelector("#export-button").addEventListener("click", () => {
        window.__wordWaifuExportClickActive = true;
        queueMicrotask(() => { window.__wordWaifuExportClickActive = false; });
      }, { capture: true });
    });
    const downloadPromise = page.waitForEvent("download");
    await page.locator("#export-button").click();
    const download = await downloadPromise;
    await page.waitForFunction(() => (window.__wordWaifuRevokeCalls || []).length === 1, null, { timeout: 5000 });
    const revocationTiming = await page.evaluate(() => ({
      duringClick: window.__wordWaifuRevokeDuringClick,
      calls: window.__wordWaifuRevokeCalls.length
    }));
    assert.equal(revocationTiming.duringClick, false, "Export blob URL must not be revoked inside the initiating click task.");
    assert.equal(revocationTiming.calls, 1, "Export blob URL must be revoked after the download is scheduled.");
    await page.evaluate(() => {
      URL.revokeObjectURL = window.__wordWaifuOriginalRevokeObjectURL;
      delete window.__wordWaifuOriginalRevokeObjectURL;
      delete window.__wordWaifuRevokeCalls;
      delete window.__wordWaifuRevokeDuringClick;
      delete window.__wordWaifuExportClickActive;
    });
    const exportedPath = await download.path();
    assert.ok(exportedPath, "Export should produce a local JSON download.");
    const exportedProject = JSON.parse(fs.readFileSync(exportedPath, "utf8"));
    const exportValidation = validateAndNormalizeProject(exportedProject);
    assert.equal(exportValidation.valid, true, exportValidation.errors.join("\n"));
    process.stdout.write("PASS export: downloaded project is valid JSON with intact references.\n");

    const validImportAlertPromise = page.waitForEvent("dialog");
    const validImportSelection = page.locator("#import-file").setInputFiles(exportedPath);
    const validImportAlert = await validImportAlertPromise;
    assert.equal(validImportAlert.type(), "alert");
    assert.match(validImportAlert.message(), /Proyecto importado correctamente/i);
    await validImportAlert.accept();
    await validImportSelection;
    await page.locator("#details-panel h2").getByText("Ciudad Renombrada").waitFor();
    process.stdout.write("PASS round-trip: an exported project imports back successfully.\n");

    const invalidProject = {
      schemaVersion: 1,
      project: { id: "bad-project", name: "Importación inválida" },
      locations: [{ id: "duplicate-id", name: "Lugar" }],
      characters: [{ id: "duplicate-id", name: "Personaje" }],
      events: []
    };
    const alertPromise = page.waitForEvent("dialog");
    const importFileSelection = page.locator("#import-file").setInputFiles({
      name: "invalid-wordwaifu-project.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(invalidProject), "utf8")
    });
    const alertDialog = await alertPromise;
    assert.equal(alertDialog.type(), "alert");
    assert.match(alertDialog.message(), /no supera la validación/i);
    await alertDialog.accept();
    await importFileSelection;
    await page.locator("#project-name").getByText("Mi nuevo universo").waitFor();
    await page.locator("#details-panel h2").getByText("Ciudad Renombrada").waitFor();
    process.stdout.write("PASS safe import: malformed project is rejected without replacing active data.\n");

    const referenceFixture = JSON.parse(JSON.stringify(exportedProject));
    referenceFixture.locations.push({ id:"wf-test-child-location",name:"Distrito de Prueba",type:"Distrito",parentId:targetLocationId,
      description:"Ubicación hija creada para probar la limpieza de referencias.",tags:[],population:"Sin datos",government:"Sin datos",climate:"Sin datos",
      marker:[235,255],characters:["wf-test-resident","wf-test-witness"],events:["wf-test-event"] });
    referenceFixture.locations.push({ id:"wf-test-other-location",name:"Archivo de Prueba",type:"Archivo",parentId:null,
      description:"Ubicación adicional para verificar que editar un acontecimiento cambia sus referencias sin borrar otros lugares.",tags:[],population:"Sin datos",
      government:"Sin datos",climate:"Sin datos",marker:[820,500],characters:[],events:[] });
    referenceFixture.characters.push({ id:"wf-test-resident",name:"Habitante de Prueba",age:30,species:"Humana",role:"Habitante",personality:[],
      description:"Personaje vinculado al lugar que se borrará.",motivation:"",flaw:"",
      locationHistory:[{locationId:targetLocationId,from:"chapter1",to:"chapter5"},{locationId:"wf-test-child-location",from:"chapter5",to:"now"}],relationships:[],status:"proposal" });
    referenceFixture.characters.push({ id:"wf-test-witness",name:"Testigo de Prueba",age:26,species:"Humana",role:"Testigo",personality:["Atenta"],
      description:"Debe sobrevivir al borrado de otro personaje.",motivation:"",flaw:"",
      locationHistory:[{locationId:"wf-test-child-location",from:"chapter5",to:"now"}],relationships:["wf-test-resident"],status:"canon" });
    // Keep this fixture link in the canonical graph; character-local arrays are only a compatibility projection.
    referenceFixture.relationships = (referenceFixture.relationships || []).concat([{
      id:"wf-test-relationship",name:"Vínculo de prueba",sourceCharacterId:"wf-test-resident",
      targetCharacterId:"wf-test-witness",relationshipType:"friendship",
      description:"Fixture para comprobar la limpieza de relaciones al borrar un personaje.",status:"canon"
    }]);
    referenceFixture.events.push({ id:"wf-test-event",title:"Evento de Prueba",position:"chapter1",description:"Debe conservarse sin el lugar eliminado.",
      locationIds:[targetLocationId,"wf-test-child-location"],characterIds:["wf-test-resident","wf-test-witness"] });
    const fixtureImportPromise=page.waitForEvent("dialog");
    const fixtureImportSelection=page.locator("#import-file").setInputFiles({name:"wordwaifu-delete-reference-fixture.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(referenceFixture),"utf8")});
    const fixtureImportAlert=await fixtureImportPromise;
    assert.equal(fixtureImportAlert.type(),"alert");
    assert.match(fixtureImportAlert.message(),/Proyecto importado correctamente/i);
    await fixtureImportAlert.accept();
    await fixtureImportSelection;
    const markerDrawOrder = await page.locator("#dynamic-markers g.map-marker.custom-marker").evaluateAll((markers) =>
      markers.map((marker) => marker.dataset.location));
    assert.ok(markerDrawOrder.lastIndexOf(targetLocationId) > markerDrawOrder.indexOf("wf-test-child-location"),
      "The selected parent marker must be painted over an imported overlapping child marker.");
    await page.locator('g.map-marker[data-location="' + targetLocationId + '"]').first().click();
    await page.locator("#details-panel h2").getByText("Ciudad Renombrada").waitFor();

    const deleteDialogPromise=page.waitForEvent("dialog");
    const deleteClick=page.locator("#delete-location-button").click();
    const deleteDialog=await deleteDialogPromise;
    assert.equal(deleteDialog.type(),"confirm");
    assert.match(deleteDialog.message(),/ubicación\(es\) hija\(s\)/);
    assert.match(deleteDialog.message(),/historial de personajes/);
    assert.match(deleteDialog.message(),/acontecimiento\(s\)/);
    await deleteDialog.accept();
    await deleteClick;
    await page.waitForFunction((id) => !JSON.parse(localStorage.getItem("wordwaifu.project.v1")).locations.some((item) => item.id === id), targetLocationId, { timeout: 5000 });
    await assertSnapshotContains(targetLocationId, "locations", "before-delete-location");

    const afterDeletion=await page.evaluate(()=>JSON.parse(localStorage.getItem("wordwaifu.project.v1")));
    assert.equal(afterDeletion.locations.some((item)=>item.id===targetLocationId),false);
    const survivingChild=afterDeletion.locations.find((item)=>item.id==="wf-test-child-location");
    assert.ok(survivingChild);
    assert.equal(survivingChild.parentId,null);
    const survivingCharacter=afterDeletion.characters.find((item)=>item.id==="wf-test-resident");
    assert.ok(survivingCharacter);
    assert.equal(survivingCharacter.locationHistory.some((entry)=>entry.locationId===targetLocationId),false);
    const survivingEvent=afterDeletion.events.find((item)=>item.id==="wf-test-event");
    assert.ok(survivingEvent);
    assert.equal(survivingEvent.locationIds.includes(targetLocationId),false);
    process.stdout.write("PASS delete: confirmation, child reparenting and reference cleanup work.\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    await page.locator("#details-panel h2").getByText("Distrito de Prueba").waitFor();
    const finalDownloadPromise=page.waitForEvent("download");
    await page.locator("#export-button").click();
    const finalDownload=await finalDownloadPromise, finalPath=await finalDownload.path();
    assert.ok(finalPath);
    const finalProject=JSON.parse(fs.readFileSync(finalPath,"utf8"));
    const finalValidation=validateAndNormalizeProject(finalProject);
    assert.equal(finalValidation.valid,true,finalValidation.errors.join("\n"));
    assert.equal(finalProject.locations.some((item)=>item.id==="wf-test-child-location"&&item.parentId===null),true);
    assert.equal(finalProject.characters.find((item)=>item.id==="wf-test-resident").locationHistory.length,1);
    assert.equal(finalProject.characters.find((item)=>item.id==="wf-test-resident").locationHistory[0].locationId,"wf-test-child-location");
    assert.deepEqual(finalProject.events.find((item)=>item.id==="wf-test-event").locationIds,["wf-test-child-location"]);
    const finalRoundTripAlertPromise=page.waitForEvent("dialog");
    const finalImportSelection=page.locator("#import-file").setInputFiles(finalPath);
    const finalRoundTripAlert=await finalRoundTripAlertPromise;
    assert.match(finalRoundTripAlert.message(),/Proyecto importado correctamente/i);
    await finalRoundTripAlert.accept();
    await finalImportSelection;
    await page.locator("#details-panel h2").getByText("Distrito de Prueba").waitFor();
    process.stdout.write("PASS post-delete round-trip: valid state survives reload, export and import.\n");

    // Character CRUD: edit canonical fields without changing the stable ID.
    await page.locator('#related-list [data-character="wf-test-resident"]').click();
    const residentIdBefore = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).characters.find((item) => item.id === "wf-test-resident").id);
    await page.locator("#edit-character-button").click();
    await page.locator("#entity-name").fill("Habitante Renombrado");
    await page.locator("#entity-description").fill("Ficha editada por Chromium.");
    await page.locator("#character-species").fill("Elfa");
    await page.locator("#character-age").fill("35");
    await page.locator("#character-role").fill("Archivista");
    await page.locator("#character-personality").fill("Analítica, Persistente");
    await page.locator("#character-motivation").fill("Conservar las rutas.");
    await page.locator("#character-flaw").fill("Desconfía de los mapas.");
    await page.locator("#character-status").selectOption("canon");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#details-panel h2").getByText("Habitante Renombrado").waitFor();
    const editedResident = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).characters.find((item) => item.id === "wf-test-resident"));
    assert.equal(editedResident.id, residentIdBefore, "Character editing must preserve its stable ID.");
    assert.equal(editedResident.age, 35);
    assert.equal(editedResident.species, "Elfa");
    assert.equal(editedResident.role, "Archivista");
    assert.deepEqual(editedResident.personality, ["Analítica", "Persistente"]);
    assert.equal(editedResident.status, "canon");
    process.stdout.write("PASS character edit: canonical fields update without changing the ID.\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    const residentAfterReload = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).characters.find((item) => item.id === "wf-test-resident"));
    assert.equal(residentAfterReload.name, "Habitante Renombrado");
    assert.equal(residentAfterReload.id, residentIdBefore);
    process.stdout.write("PASS character persistence: edited character survives reload.\n");

    // Character creation uses the same project schema and remains offline.
    await page.locator("#add-button").click();
    await page.locator("#entity-type").selectOption("character");
    await page.locator("#entity-name").fill("Personaje Creado por Prueba");
    await page.locator("#entity-description").fill("Ficha nueva creada desde el formulario.");
    await page.locator("#character-species").fill("Humana");
    await page.locator("#character-age").fill("21");
    await page.locator("#character-role").fill("Cronista");
    await page.locator("#character-personality").fill("Atenta, Metódica");
    await page.locator("#character-motivation").fill("Registrar lo ocurrido.");
    await page.locator("#character-flaw").fill("Se demora en decidir.");
    await page.locator("#character-status").selectOption("proposal");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#directory-view h3").getByText("Personaje Creado por Prueba").waitFor();
    const createdCharacter = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).characters.find((item) => item.name === "Personaje Creado por Prueba"));
    assert.ok(createdCharacter.id.startsWith("local-character-"));
    assert.equal(createdCharacter.age, 21);
    assert.deepEqual(createdCharacter.personality, ["Atenta", "Metódica"]);
    process.stdout.write("PASS character create: new character fields are saved to the project.\n");

    await page.locator("#add-button").click();
    await page.locator("#entity-type").selectOption("character");
    await page.locator("#entity-name").fill("Personaje de Edad Desconocida");
    await page.locator("#entity-description").fill("La edad no ha sido establecida.");
    await page.locator("#character-age").fill("");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#directory-view .entity-card").filter({hasText:"Personaje de Edad Desconocida"}).getByText("Edad sin definir").waitFor();
    const unknownAgeCharacter = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).characters.find((item) => item.name === "Personaje de Edad Desconocida"));
    assert.equal(unknownAgeCharacter.age, null);
    assert.doesNotMatch(await page.locator("#directory-view").innerText(), /null años/);
    process.stdout.write("PASS character unknown age: empty age is stored as null and rendered without leaking null into the UI.\n");

    // Deleting a character cleans incoming references but preserves other records.
    await page.locator('.nav-item[data-view="atlas"]').click();
    await page.locator('#related-list [data-character="wf-test-resident"]').click();
    const characterDeleteDialogPromise = page.waitForEvent("dialog");
    const characterDeleteClick = page.locator("#delete-character-button").click();
    const characterDeleteDialog = await characterDeleteDialogPromise;
    const characterDeleteDialogType = characterDeleteDialog.type();
    const characterDeleteDialogMessage = characterDeleteDialog.message();
    // Resolve the dialog before assertions so a mismatch cannot strand Chromium.
    await characterDeleteDialog.accept();
    await characterDeleteClick;
    await page.waitForFunction((id) => !JSON.parse(localStorage.getItem("wordwaifu.project.v1")).characters.some((item) => item.id === id), "wf-test-resident", { timeout: 5000 });
    await assertSnapshotContains("wf-test-resident", "characters", "before-delete-character");
    assert.equal(characterDeleteDialogType, "confirm", characterDeleteDialogMessage);
    assert.match(characterDeleteDialogMessage, /relación\(es\)/);
    assert.match(characterDeleteDialogMessage, /referencia\(s\) en lugares/);
    assert.match(characterDeleteDialogMessage, /referencia\(s\) en acontecimientos/);
    const afterCharacterDelete = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")));
    assert.equal(afterCharacterDelete.characters.some((item) => item.id === "wf-test-resident"), false);
    assert.equal(afterCharacterDelete.characters.some((item) => item.id === "wf-test-witness"), true);
    assert.equal(afterCharacterDelete.characters.some((item) => item.name === "Personaje Creado por Prueba"), true);
    assert.deepEqual(afterCharacterDelete.characters.find((item) => item.id === "wf-test-witness").relationships, []);
    assert.equal(afterCharacterDelete.locations.some((item) => (item.characters || []).includes("wf-test-resident")), false);
    assert.equal(afterCharacterDelete.locations.some((item) => (item.characters || []).includes("wf-test-witness")), true);
    assert.equal(afterCharacterDelete.events.some((item) => (item.characterIds || []).includes("wf-test-resident")), false);
    assert.equal(afterCharacterDelete.events.some((item) => (item.characterIds || []).includes("wf-test-witness")), true);
    process.stdout.write("PASS character delete: relations, location links and event references are cleaned selectively.\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    const deletedRoundTripDownloadPromise = page.waitForEvent("download");
    await page.locator("#export-button").click();
    const deletedRoundTripDownload = await deletedRoundTripDownloadPromise;
    const deletedRoundTripPath = await deletedRoundTripDownload.path();
    const deletedRoundTripProject = JSON.parse(fs.readFileSync(deletedRoundTripPath, "utf8"));
    const deletedRoundTripValidation = validateAndNormalizeProject(deletedRoundTripProject);
    assert.equal(deletedRoundTripValidation.valid, true, deletedRoundTripValidation.errors.join("\n"));
    assert.equal(deletedRoundTripProject.characters.some((item) => item.id === "wf-test-resident"), false);
    assert.equal(deletedRoundTripProject.characters.some((item) => item.id === "wf-test-witness"), true);
    const deletedRoundTripImportPromise = page.waitForEvent("dialog");
    const deletedRoundTripImport = page.locator("#import-file").setInputFiles(deletedRoundTripPath);
    const deletedRoundTripAlert = await deletedRoundTripImportPromise;
    assert.match(deletedRoundTripAlert.message(), /Proyecto importado correctamente/i);
    await deletedRoundTripAlert.accept();
    await deletedRoundTripImport;
    await page.locator("#details-panel h2").getByText("Distrito de Prueba").waitFor();
    process.stdout.write("PASS character export/import: the deleted reference graph remains valid after round-trip.\n");

    // Event CRUD: create, select, edit stable ID and synchronize both sides of location links.
    await page.locator('.nav-item[data-view="timeline"]').click();
    await page.locator("#add-button").click();
    assert.equal(await page.locator("#entity-type").inputValue(), "event");
    await page.locator("#entity-name").fill("Acontecimiento de Prueba");
    await page.locator("#entity-description").fill("El equipo encuentra una ruta desconocida.");
    await page.locator("#event-position").fill("chapter5");
    await page.locator("#event-locations").selectOption(["wf-test-child-location"]);
    await page.locator("#event-characters").selectOption(["wf-test-witness"]);
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-event-details h2").getByText("Acontecimiento de Prueba").waitFor();
    const createdEvent = await page.evaluate(() => {
      const project = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      return { event: project.events.find((item) => item.title === "Acontecimiento de Prueba"), child: project.locations.find((item) => item.id === "wf-test-child-location") };
    });
    assert.ok(createdEvent.event.id.startsWith("local-event-"));
    assert.equal(createdEvent.event.position, "chapter5");
    assert.deepEqual(createdEvent.event.locationIds, ["wf-test-child-location"]);
    assert.deepEqual(createdEvent.event.characterIds, ["wf-test-witness"]);
    assert.ok(createdEvent.child.events.includes(createdEvent.event.id));
    process.stdout.write("PASS event create: event fields and location reverse reference are saved.\n");

    const eventIdBeforeEdit = createdEvent.event.id;
    await page.locator('[data-event="' + eventIdBeforeEdit + '"]').click();
    await page.locator("#selected-event-details h2").getByText("Acontecimiento de Prueba").waitFor();
    await page.locator("#edit-event-button").click();
    await page.locator("#entity-name").fill("Acontecimiento Renombrado");
    await page.locator("#entity-description").fill("La ruta se registra en los archivos.");
    await page.locator("#event-position").fill("chapter12");
    await page.locator("#event-locations").selectOption(["wf-test-other-location"]);
    await page.locator("#event-characters").selectOption(["wf-test-witness", createdCharacter.id]);
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-event-details h2").getByText("Acontecimiento Renombrado").waitFor();
    const editedEventGraph = await page.evaluate((id) => {
      const project = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      return {
        event: project.events.find((item) => item.id === id),
        otherLocation: project.locations.find((item) => item.id === "wf-test-other-location"),
        child: project.locations.find((item) => item.id === "wf-test-child-location")
      };
    }, eventIdBeforeEdit);
    assert.equal(editedEventGraph.event.id, eventIdBeforeEdit, "Editing an event must preserve its ID.");
    assert.equal(editedEventGraph.event.title, "Acontecimiento Renombrado");
    assert.equal(editedEventGraph.event.position, "chapter12");
    assert.deepEqual(editedEventGraph.event.locationIds, ["wf-test-other-location"]);
    assert.deepEqual(editedEventGraph.event.characterIds, ["wf-test-witness", createdCharacter.id]);
    assert.ok(editedEventGraph.otherLocation.events.includes(eventIdBeforeEdit));
    assert.equal(editedEventGraph.child.events.includes(eventIdBeforeEdit), false, "Changing linked locations must remove the old reverse link.");
    process.stdout.write("PASS event edit/select: ID stays stable and location/participant references update selectively.\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    await page.locator('.nav-item[data-view="timeline"]').click();
    await page.locator('[data-event="' + eventIdBeforeEdit + '"]').click();
    await page.locator("#selected-event-details h2").getByText("Acontecimiento Renombrado").waitFor();
    const persistedEvent = await page.evaluate((id) => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).events.find((item) => item.id === id), eventIdBeforeEdit);
    assert.equal(persistedEvent.position, "chapter12");
    process.stdout.write("PASS event persistence: edited event survives a reload and remains selectable.\n");

    const deleteEventDialogPromise = page.waitForEvent("dialog");
    const deleteEventClick = page.locator("#delete-event-button").click();
    const deleteEventDialog = await deleteEventDialogPromise;
    assert.equal(deleteEventDialog.type(), "confirm");
    assert.match(deleteEventDialog.message(), /referencia\(s\) de lugar/);
    await deleteEventDialog.accept();
    await deleteEventClick;
    await page.waitForFunction((id) => !JSON.parse(localStorage.getItem("wordwaifu.project.v1")).events.some((item) => item.id === id), eventIdBeforeEdit, { timeout: 5000 });
    await assertSnapshotContains(eventIdBeforeEdit, "events", "before-delete-event");
    const afterEventDelete = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")));
    assert.equal(afterEventDelete.events.some((item) => item.id === eventIdBeforeEdit), false);
    assert.equal(afterEventDelete.locations.some((item) => (item.events || []).includes(eventIdBeforeEdit)), false);
    assert.ok(afterEventDelete.events.some((item) => item.id === "wf-test-event"), "Unrelated events must survive the delete.");
    assert.ok(afterEventDelete.locations.find((item) => item.id === "wf-test-child-location").events.includes("wf-test-event"));
    assert.equal(validateAndNormalizeProject(afterEventDelete).valid, true, "Event deletion should leave a valid project graph.");
    process.stdout.write("PASS event delete: confirmation removes only the event and its incoming location references.\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    const eventExportPromise = page.waitForEvent("download");
    await page.locator("#export-button").click();
    const eventExport = await eventExportPromise;
    const eventExportPath = await eventExport.path();
    assert.ok(eventExportPath);
    const eventExportProject = JSON.parse(fs.readFileSync(eventExportPath, "utf8"));
    const eventExportValidation = validateAndNormalizeProject(eventExportProject);
    assert.equal(eventExportValidation.valid, true, eventExportValidation.errors.join("\n"));
    assert.equal(eventExportProject.events.some((item) => item.id === eventIdBeforeEdit), false);
    const eventRoundTripAlertPromise = page.waitForEvent("dialog");
    const eventRoundTripImport = page.locator("#import-file").setInputFiles(eventExportPath);
    const eventRoundTripAlert = await eventRoundTripAlertPromise;
    assert.match(eventRoundTripAlert.message(), /Proyecto importado correctamente/i);
    await eventRoundTripAlert.accept();
    await eventRoundTripImport;
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).events.some((item) => item.id === "wf-test-event")), true);
    process.stdout.write("PASS event export/import: valid references and unrelated events survive round-trip.\n");

    // Organization CRUD: use stable IDs for leaders, members and the base location.
    await page.locator('.nav-item[data-view="organizations"]').click();
    await page.locator("#add-button").click();
    assert.equal(await page.locator("#entity-type").inputValue(), "organization");
    await page.locator("#entity-name").fill("Orden del Archivo Vivo");
    await page.locator("#entity-description").fill("Custodia rutas y testimonios.");
    await page.locator("#organization-type").fill("Orden");
    await page.locator("#organization-ideology").fill("El conocimiento se comparte.");
    await page.locator("#organization-goals").fill("Preservar mapas, Formar aprendices");
    await page.locator("#organization-leaders").selectOption(["wf-test-witness"]);
    await page.locator("#organization-members").selectOption(["wf-test-witness", createdCharacter.id]);
    await page.locator("#organization-base-location").selectOption("wf-test-other-location");
    await page.locator("#organization-history").fill("Fundada tras una expedición.");
    await page.locator("#organization-status").selectOption("canon");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-organization-details h2").getByText("Orden del Archivo Vivo").waitFor();
    const createdOrganization = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).organizations.find((item) => item.name === "Orden del Archivo Vivo"));
    assert.ok(createdOrganization.id.startsWith("local-organization-"));
    assert.equal(createdOrganization.organizationType, "Orden");
    assert.deepEqual(createdOrganization.goals, ["Preservar mapas", "Formar aprendices"]);
    assert.deepEqual(createdOrganization.leaderCharacterIds, ["wf-test-witness"]);
    assert.deepEqual([...createdOrganization.memberCharacterIds].sort(), [createdCharacter.id, "wf-test-witness"].sort());
    assert.equal(createdOrganization.baseLocationId, "wf-test-other-location");
    const createdOrganizationValidation = validateAndNormalizeProject(await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1"))));
    assert.equal(createdOrganizationValidation.valid, true, createdOrganizationValidation.errors.join("\n"));
    process.stdout.write("PASS organization create: fields reference existing people and locations by stable ID.\n");

    // Include a separate organization in this test project so deletion proves it does not touch unrelated records.
    await page.locator("#add-button").click();
    await page.locator("#entity-name").fill("Gremio Independiente");
    await page.locator("#entity-description").fill("Organización que debe sobrevivir al borrado de otra.");
    await page.locator("#organization-type").fill("Colectivo");
    await page.locator("#organization-goals").fill("Conservar sus propios archivos");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-organization-details h2").getByText("Gremio Independiente").waitFor();
    const unrelatedOrganization = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).organizations.find((item) => item.name === "Gremio Independiente"));
    assert.ok(unrelatedOrganization);
    const unrelatedOrganizationId = unrelatedOrganization.id;
    process.stdout.write("PASS organization isolation fixture: unrelated organization exists before deletion.\n");

    const organizationIdBeforeEdit = createdOrganization.id;
    await page.locator('[data-organization="' + organizationIdBeforeEdit + '"]').click();
    await page.locator("#edit-organization-button").click();
    await page.locator("#entity-name").fill("Orden del Archivo Vivo Renovada");
    await page.locator("#organization-type").fill("Orden archivística");
    await page.locator("#organization-goals").fill("Conservar testimonios");
    await page.locator("#organization-members").selectOption(["wf-test-witness"]);
    await page.locator("#organization-base-location").selectOption("wf-test-child-location");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-organization-details h2").getByText("Orden del Archivo Vivo Renovada").waitFor();
    const editedOrganization = await page.evaluate((id) => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).organizations.find((item) => item.id === id), organizationIdBeforeEdit);
    assert.equal(editedOrganization.id, organizationIdBeforeEdit, "Organization editing must preserve the ID.");
    assert.equal(editedOrganization.organizationType, "Orden archivística");
    assert.deepEqual(editedOrganization.goals, ["Conservar testimonios"]);
    assert.deepEqual(editedOrganization.memberCharacterIds, ["wf-test-witness"]);
    assert.equal(editedOrganization.baseLocationId, "wf-test-child-location");
    process.stdout.write("PASS organization edit: stable ID and existing entity references update correctly.\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    await page.locator('.nav-item[data-view="organizations"]').click();
    await page.locator('[data-organization="' + organizationIdBeforeEdit + '"]').click();
    await page.locator("#selected-organization-details h2").getByText("Orden del Archivo Vivo Renovada").waitFor();
    process.stdout.write("PASS organization persistence: changes survive a browser reload.\n");

    const deleteOrganizationDialogPromise = page.waitForEvent("dialog");
    const deleteOrganizationClick = page.locator("#delete-organization-button").click();
    const deleteOrganizationDialog = await deleteOrganizationDialogPromise;
    assert.equal(deleteOrganizationDialog.type(), "confirm");
    assert.match(deleteOrganizationDialog.message(), /No se borrará ningún personaje ni lugar/);
    await deleteOrganizationDialog.accept();
    await deleteOrganizationClick;
    await page.waitForFunction((id) => !JSON.parse(localStorage.getItem("wordwaifu.project.v1")).organizations.some((item) => item.id === id), organizationIdBeforeEdit, { timeout: 5000 });
    await assertSnapshotContains(organizationIdBeforeEdit, "organizations", "before-delete-organization");
    const afterOrganizationDelete = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")));
    assert.equal(afterOrganizationDelete.organizations.some((item) => item.id === organizationIdBeforeEdit), false);
    assert.ok(afterOrganizationDelete.organizations.some((item) => item.id === unrelatedOrganizationId), "Unrelated organizations must survive deletion.");
    assert.ok(afterOrganizationDelete.characters.some((item) => item.id === "wf-test-witness"), "Referenced characters must survive organization deletion.");
    assert.ok(afterOrganizationDelete.locations.some((item) => item.id === "wf-test-child-location"), "The base location must survive organization deletion.");
    const afterOrganizationDeleteValidation = validateAndNormalizeProject(afterOrganizationDelete);
    assert.equal(afterOrganizationDeleteValidation.valid, true, afterOrganizationDeleteValidation.errors.join("\n"));
    process.stdout.write("PASS organization delete: only the organization is deleted; linked records survive.\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    const orgExportPromise = page.waitForEvent("download");
    await page.locator("#export-button").click();
    const orgExport = await orgExportPromise;
    const orgExportPath = await orgExport.path();
    const orgExportProject = JSON.parse(fs.readFileSync(orgExportPath, "utf8"));
    const orgExportValidation = validateAndNormalizeProject(orgExportProject);
    assert.equal(orgExportValidation.valid, true, orgExportValidation.errors.join("\n"));
    assert.equal(orgExportProject.organizations.some((item) => item.id === organizationIdBeforeEdit), false);
    const orgImportAlertPromise = page.waitForEvent("dialog");
    const orgImportSelection = page.locator("#import-file").setInputFiles(orgExportPath);
    const orgImportAlert = await orgImportAlertPromise;
    assert.match(orgImportAlert.message(), /Proyecto importado correctamente/i);
    await orgImportAlert.accept();
    await orgImportSelection;
    assert.equal(await page.evaluate((id) => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).organizations.some((item) => item.id === id), unrelatedOrganizationId), true);
    process.stdout.write("PASS organization export/import: references remain valid after round-trip.\n");

    // Dedicated relationship CRUD: canonical records stay synchronized with old character-local lists.
    await page.locator('.nav-item[data-view="relationships"]').click();
    await page.locator("#add-button").click();
    assert.equal(await page.locator("#entity-type").inputValue(), "relationship");
    await page.locator("#entity-name").fill("Confianza recuperada");
    await page.locator("#relationship-source").selectOption("wf-test-witness");
    await page.locator("#relationship-target").selectOption(createdCharacter.id);
    await page.locator("#relationship-type").selectOption("friendship");
    await page.locator("#relationship-description").fill("Después de una discusión aprenden a confiar.");
    await page.locator("#relationship-status").selectOption("canon");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-relationship-details h2").getByText("Confianza recuperada").waitFor();
    const firstRelationship = await page.evaluate((targetId) => {
      const project = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      return {
        relationship: project.relationships.find((item) => item.name === "Confianza recuperada"),
        source: project.characters.find((item) => item.id === "wf-test-witness"),
        target: project.characters.find((item) => item.id === targetId)
      };
    }, createdCharacter.id);
    assert.ok(firstRelationship.relationship.id.startsWith("local-relationship-"));
    assert.equal(firstRelationship.relationship.relationshipType, "friendship");
    assert.equal(firstRelationship.relationship.status, "canon");
    assert.ok(firstRelationship.source.relationships.includes(createdCharacter.id));
    assert.ok(firstRelationship.target.relationships.includes("wf-test-witness"));
    process.stdout.write("PASS relationship create: canonical record and reciprocal projection are saved.\\n");

    // Same pair + same type is blocked; a distinct type between that pair is allowed.
    await page.locator("#add-button").click();
    await page.locator("#entity-name").fill("Duplicado que no debe guardarse");
    await page.locator("#relationship-source").selectOption("wf-test-witness");
    await page.locator("#relationship-target").selectOption(createdCharacter.id);
    await page.locator("#relationship-type").selectOption("friendship");
    const duplicateRelationshipAlertPromise = page.waitForEvent("dialog");
    const duplicateRelationshipSubmit = page.locator('#entity-form button[type="submit"]').click();
    const duplicateRelationshipAlert = await duplicateRelationshipAlertPromise;
    assert.equal(duplicateRelationshipAlert.type(), "alert");
    assert.match(duplicateRelationshipAlert.message(), /Ya existe una relación/);
    await duplicateRelationshipAlert.accept();
    await duplicateRelationshipSubmit;
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).relationships.filter((item) => item.relationshipType === "friendship").length), 1);
    await page.locator("#relationship-type").selectOption("rivalry");
    await page.locator("#entity-name").fill("Rivalidad todavía viva");
    await page.locator("#relationship-description").fill("Compiten por motivos distintos.");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-relationship-details h2").getByText("Rivalidad todavía viva").waitFor();
    const secondRelationship = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).relationships.find((item) => item.name === "Rivalidad todavía viva"));
    assert.ok(secondRelationship);
    process.stdout.write("PASS relationship uniqueness: duplicate pair/type rejected; another type accepted.\\n");

    const relationshipIdBeforeEdit = firstRelationship.relationship.id;
    await page.locator('[data-relationship="' + relationshipIdBeforeEdit + '"]').click();
    await page.locator("#edit-relationship-button").click();
    await page.locator("#entity-name").fill("Alianza reconstruida");
    await page.locator("#relationship-type").selectOption("alliance");
    await page.locator("#relationship-description").fill("Ahora coordinan sus esfuerzos.");
    await page.locator("#relationship-status").selectOption("canon");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-relationship-details h2").getByText("Alianza reconstruida").waitFor();
    const editedRelationship = await page.evaluate((id) => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).relationships.find((item) => item.id === id), relationshipIdBeforeEdit);
    assert.equal(editedRelationship.id, relationshipIdBeforeEdit, "Editing a relationship must preserve its ID.");
    assert.equal(editedRelationship.relationshipType, "alliance");
    process.stdout.write("PASS relationship edit: stable ID and canonical fields update.\\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    await page.locator('.nav-item[data-view="relationships"]').click();
    await page.locator('[data-relationship="' + relationshipIdBeforeEdit + '"]').click();
    await page.locator("#selected-relationship-details h2").getByText("Alianza reconstruida").waitFor();
    process.stdout.write("PASS relationship persistence: edits survive reload.\\n");

    const deleteRelationshipDialogPromise = page.waitForEvent("dialog");
    const deleteRelationshipClick = page.locator("#delete-relationship-button").click();
    const deleteRelationshipDialog = await deleteRelationshipDialogPromise;
    assert.equal(deleteRelationshipDialog.type(), "confirm");
    assert.match(deleteRelationshipDialog.message(), /Los dos personajes se conservarán/);
    await deleteRelationshipDialog.accept();
    await deleteRelationshipClick;
    await page.waitForFunction((id) => !JSON.parse(localStorage.getItem("wordwaifu.project.v1")).relationships.some((item) => item.id === id), relationshipIdBeforeEdit, { timeout: 5000 });
    await assertSnapshotContains(relationshipIdBeforeEdit, "relationships", "before-delete-relationship");
    const afterRelationshipDelete = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")));
    assert.equal(afterRelationshipDelete.relationships.some((item) => item.id === relationshipIdBeforeEdit), false);
    assert.ok(afterRelationshipDelete.relationships.some((item) => item.id === secondRelationship.id), "A relation of another type must survive.");
    assert.ok(afterRelationshipDelete.characters.some((item) => item.id === "wf-test-witness"), "The source character must survive.");
    assert.ok(afterRelationshipDelete.characters.some((item) => item.id === createdCharacter.id), "The target character must survive.");
    assert.equal(validateAndNormalizeProject(afterRelationshipDelete).valid, true, "Deleting a relationship should leave a valid graph.");
    process.stdout.write("PASS relationship delete: one edge removed; both character records survive.\\n");

    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    const relationshipExportPromise = page.waitForEvent("download");
    await page.locator("#export-button").click();
    const relationshipExport = await relationshipExportPromise;
    const relationshipExportPath = await relationshipExport.path();
    const relationshipExportProject = JSON.parse(fs.readFileSync(relationshipExportPath, "utf8"));
    const relationshipExportValidation = validateAndNormalizeProject(relationshipExportProject);
    assert.equal(relationshipExportValidation.valid, true, relationshipExportValidation.errors.join("\\n"));
    assert.ok(relationshipExportProject.relationships.some((item) => item.id === secondRelationship.id));
    const relationshipImportAlertPromise = page.waitForEvent("dialog");
    const relationshipImport = page.locator("#import-file").setInputFiles(relationshipExportPath);
    const relationshipImportAlert = await relationshipImportAlertPromise;
    assert.match(relationshipImportAlert.message(), /Proyecto importado correctamente/i);
    await relationshipImportAlert.accept();
    await relationshipImport;
    assert.ok(await page.evaluate((id) => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).relationships.some((item) => item.id === id), secondRelationship.id));
    process.stdout.write("PASS relationship export/import: IDs and graph survive round-trip.\\n");

    // IndexedDB must restore the app even if the local compatibility backup is absent.
    const persistedBeforeBackupRemoval = await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")));
    await page.evaluate(() => localStorage.removeItem("wordwaifu.project.v1"));
    await page.reload({waitUntil:"networkidle"});
    await reopenAtlasAfterReload();
    await page.waitForFunction(() => {
      const shell = document.querySelector(".app-shell");
      return Boolean(shell && !shell.inert);
    }, { timeout: 5000 });
    assert.equal(await page.locator("#project-name").innerText(), persistedBeforeBackupRemoval.project.name);
    const databaseOnlyRecovery = await page.evaluate(async (relationshipId) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const recovered = await repository.loadActive();
      repository.close();
      return {
        backend: recovered.backend,
        projectId: recovered.project?.project.id,
        relationshipFound: recovered.project?.relationships?.some((item) => item.id === relationshipId)
      };
    }, secondRelationship.id);
    assert.equal(databaseOnlyRecovery.backend, "indexeddb");
    assert.equal(databaseOnlyRecovery.projectId, persistedBeforeBackupRemoval.project.id);
    assert.equal(databaseOnlyRecovery.relationshipFound, true);
    process.stdout.write("PASS app persistence recovery: IndexedDB restores the current project and relationships without localStorage backup.\\n");

    // Slow consecutive IndexedDB writes to ensure the queue persists the newest state last.
    await page.locator('.nav-item[data-view="organizations"]').click();
    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      window.__wordWaifuOriginalRepositoryWrite = prototype.write;
      prototype.write = async function (project) {
        await new Promise((resolve) => setTimeout(resolve, 150));
        return window.__wordWaifuOriginalRepositoryWrite.call(this, project);
      };
    });
    await page.locator('.nav-item[data-view="organizations"]').click();
    await page.locator("#add-button").click();
    await page.locator("#entity-name").fill("Guardado rápido A");
    await page.locator("#entity-description").fill("Primera escritura del lote.");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-organization-details h2").getByText("Guardado rápido A").waitFor();
    await page.locator("#add-button").click();
    await page.locator("#entity-name").fill("Guardado rápido B");
    await page.locator("#entity-description").fill("Última escritura del lote.");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-organization-details h2").getByText("Guardado rápido B").waitFor();
    await page.waitForFunction(() => document.querySelector("#save-status")?.textContent.includes("Guardado en IndexedDB"), { timeout: 5000 });
    const burstPersistence = await page.evaluate(async () => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const backup = repository.readBackup().project;
      const metadata = await repository.read("metadata", "activeProjectId");
      const record = metadata ? await repository.read("projects", metadata.value) : null;
      repository.close();
      const names = ["Guardado rápido A", "Guardado rápido B"];
      return {
        backupHasBoth: names.every((name) => backup.organizations.some((item) => item.name === name)),
        indexedDBHasBoth: Boolean(record && names.every((name) => record.data.organizations.some((item) => item.name === name))),
        backupName: backup.project.name,
        indexedDBName: record?.data?.project?.name
      };
    });
    assert.equal(burstPersistence.backupHasBoth, true);
    assert.equal(burstPersistence.indexedDBHasBoth, true, "The serialized queue must leave IndexedDB at the newest project snapshot.");
    assert.equal(burstPersistence.indexedDBName, burstPersistence.backupName);
    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      prototype.write = window.__wordWaifuOriginalRepositoryWrite;
      delete window.__wordWaifuOriginalRepositoryWrite;
    });
    process.stdout.write("PASS persistence burst: consecutive writes leave local backup and IndexedDB at the newest snapshot.\\n");

    // A real integrated write failure must preserve the immediate local backup and report fallback honestly.
    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      window.__wordWaifuOriginalRepositoryWrite = prototype.write;
      prototype.write = async function () { throw new Error("Simulated IndexedDB transaction failure."); };
    });
    await page.locator("#add-button").click();
    await page.locator("#entity-name").fill("Solo en respaldo local");
    await page.locator("#entity-description").fill("Este registro sobrevive a un fallo de IndexedDB.");
    await page.locator('#entity-form button[type="submit"]').click();
    await page.locator("#selected-organization-details h2").getByText("Solo en respaldo local").waitFor();
    await page.waitForFunction(() => document.querySelector("#save-status")?.textContent.includes("Respaldo local disponible"), { timeout: 5000 });
    const failedWriteEvidence = await page.evaluate(async () => {
      const backup = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const metadata = await repository.read("metadata", "activeProjectId");
      const record = metadata ? await repository.read("projects", metadata.value) : null;
      repository.close();
      return {
        backupHasNewRecord: backup.organizations.some((item) => item.name === "Solo en respaldo local"),
        indexedDBHasNewRecord: Boolean(record && record.data.organizations.some((item) => item.name === "Solo en respaldo local")),
        status: document.querySelector("#save-status").textContent,
        activeName: backup.project.name
      };
    });
    assert.equal(failedWriteEvidence.backupHasNewRecord, true);
    assert.equal(failedWriteEvidence.indexedDBHasNewRecord, false, "Injected transaction failure should leave IndexedDB unchanged.");
    assert.match(failedWriteEvidence.status, /Respaldo local disponible/);
    process.stdout.write("PASS integrated write failure: local backup survives and the UI reports fallback instead of claiming IndexedDB success.\\n");

    // If neither backend accepts an import, the active project must remain unchanged.
    const unpersistableCandidate = await page.evaluate(() => {
      const project = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      project.project = { ...project.project, name: "Importación no persistible" };
      return project;
    });
    const activeNameBeforeRejectedImport = failedWriteEvidence.activeName;
    await page.evaluate((names) => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      window.__wordWaifuOriginalSaveBackup = prototype.saveBackup;
      prototype.saveBackup = () => ({ written: false, warning: "Simulated local backup write failure." });
      // Permit the pre-import snapshot flush, then fail the candidate write itself.
      prototype.write = async function (project) {
        if (project && project.project && project.project.name === names.oldName) {
          return window.__wordWaifuOriginalRepositoryWrite.call(this, project);
        }
        if (project && project.project && project.project.name === names.newName) {
          throw new Error("Simulated candidate write failure.");
        }
        throw new Error("Unexpected project write during import failure test.");
      };
    }, { oldName: activeNameBeforeRejectedImport, newName: unpersistableCandidate.project.name });
    const rejectedImportAlertPromise = page.waitForEvent("dialog");
    const rejectedImportTask = page.locator("#import-file").setInputFiles({
      name: "unpersistable-project.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(unpersistableCandidate))
    });
    const rejectedImportAlert = await rejectedImportAlertPromise;
    assert.equal(rejectedImportAlert.type(), "alert");
    assert.match(rejectedImportAlert.message(), /Fallaron IndexedDB y localStorage/);
    await rejectedImportAlert.accept();
    await rejectedImportTask;
    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      prototype.write = window.__wordWaifuOriginalRepositoryWrite;
      prototype.saveBackup = window.__wordWaifuOriginalSaveBackup;
      delete window.__wordWaifuOriginalRepositoryWrite;
      delete window.__wordWaifuOriginalSaveBackup;
    });
    assert.equal(await page.locator("#project-name").innerText(), activeNameBeforeRejectedImport);
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("wordwaifu.project.v1")).project.name), activeNameBeforeRejectedImport);
    process.stdout.write("PASS rejected import: if both persistence backends fail, active state and backup remain unchanged.\\n");

    const failedStorageExportPromise = page.waitForEvent("download");
    await page.locator("#export-button").click();
    const failedStorageExport = await failedStorageExportPromise;
    const failedStorageExportPath = await failedStorageExport.path();
    const failedStorageExportProject = JSON.parse(fs.readFileSync(failedStorageExportPath, "utf8"));
    const failedStorageExportValidation = validateAndNormalizeProject(failedStorageExportProject);
    assert.equal(failedStorageExportValidation.valid, true, failedStorageExportValidation.errors.join("\\n"));
    assert.equal(failedStorageExportProject.project.name, activeNameBeforeRejectedImport);
    assert.ok(failedStorageExportProject.organizations.some((item) => item.name === "Solo en respaldo local"));
    process.stdout.write("PASS export after storage failure: valid active project remains downloadable from memory.\\n");

    const deleteProtectionAtCap = await page.evaluate(async () => {
      const project = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      let snapshots = await repository.listSnapshots(project.project.id);
      while (snapshots.length < 25) {
        await repository.createSnapshot(project, { reason: "delete-protection-cap-test" });
        snapshots = await repository.listSnapshots(project.project.id);
      }
      repository.close();
      return { projectId: project.project.id, count: snapshots.length };
    });
    assert.equal(deleteProtectionAtCap.count, 25);

    await page.locator('.nav-item[data-view="relationships"]').click();
    await page.locator('[data-relationship="' + secondRelationship.id + '"]').click();
    const capDeleteConfirmPromise = page.waitForEvent("dialog");
    const capDeleteClick = page.locator("#delete-relationship-button").click();
    const capDeleteConfirm = await capDeleteConfirmPromise;
    assert.equal(capDeleteConfirm.type(), "confirm");
    assert.match(capDeleteConfirm.message(), /copia recuperable antes de borrar/);
    const capDeleteFailurePromise = page.waitForEvent("dialog");
    await capDeleteConfirm.accept();
    const capDeleteFailure = await capDeleteFailurePromise;
    assert.equal(capDeleteFailure.type(), "alert");
    assert.match(capDeleteFailure.message(), /La eliminación se canceló para proteger el universo/);
    assert.match(capDeleteFailure.message(), /límite de 25 snapshots/i);
    await capDeleteFailure.accept();
    await capDeleteClick;
    const relationshipPreservedAtCap = await page.evaluate((id) =>
      JSON.parse(localStorage.getItem("wordwaifu.project.v1")).relationships.some((item) => item.id === id), secondRelationship.id);
    assert.equal(relationshipPreservedAtCap, true, "A full snapshot store must block a relationship deletion.");
    process.stdout.write("PASS fail-closed deletion: reaching 25 snapshots preserves the entity and explains the refusal.\\n");

    // Exercise the actual trash controls, including restore and permanent deletion.
    const trashUiSeed = await page.evaluate(async () => {
      const source = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const candidate = JSON.parse(JSON.stringify(source));
      candidate.project = { ...candidate.project, id: "trash-ui-" + Date.now().toString(36), name: "Universo Papelera UI" };
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const compatibilityBackupBefore = repository.readBackup().project;
      const database = await repository.open();
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").put({ projectId: candidate.project.id, data: candidate });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed the inactive UI test project."));
        tx.onabort = () => reject(tx.error || new Error("UI seed transaction aborted."));
      });
      await repository.moveProjectToTrash(candidate.project.id);
      repository.close();
      return {
        projectId: candidate.project.id,
        name: candidate.project.name,
        backupProjectId: compatibilityBackupBefore?.project?.id || null,
        backupProjectName: compatibilityBackupBefore?.project?.name || null
      };
    });
    await page.locator("#manage-projects-button").click();
    await page.locator("#project-dialog").waitFor({ state: "visible" });
    await page.locator("#trash-list option").filter({ hasText: trashUiSeed.projectId }).waitFor();
    await page.locator("#trash-list").selectOption(trashUiSeed.projectId);
    assert.equal(await page.locator("#trash-restore-button").isEnabled(), true);
    const trashRestoreDialogPromise = page.waitForEvent("dialog");
    const trashRestoreClickPromise = page.locator("#trash-restore-button").click();
    const trashRestoreConfirm = await trashRestoreDialogPromise;
    assert.equal(trashRestoreConfirm.type(), "confirm");
    assert.match(trashRestoreConfirm.message(), new RegExp(trashUiSeed.projectId));
    await trashRestoreConfirm.accept();
    await trashRestoreClickPromise;
    await page.waitForFunction((id) => document.querySelector("#trash-status").textContent.includes("Restauración verificada") &&
      Array.from(document.querySelectorAll("#project-list option")).some((option) => option.value === id),
      trashUiSeed.projectId);
    const projectRestoredInCatalog = await page.locator("#project-list option").evaluateAll((options, id) =>
      options.some((option) => option.value === id), trashUiSeed.projectId);
    assert.equal(projectRestoredInCatalog, true, "UI restore must return the exact ID to the project catalog.");
    const moveBackToTrash = await page.evaluate(async (id) => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const result = await repository.moveProjectToTrash(id);
      repository.close();
      return result.moved;
    }, trashUiSeed.projectId);
    assert.equal(moveBackToTrash, true);
    await page.locator("#trash-refresh-button").click();
    await page.locator("#trash-list option").filter({ hasText: trashUiSeed.projectId }).waitFor();
    await page.locator("#trash-list").selectOption(trashUiSeed.projectId);
    const permanentUiDialog = page.waitForEvent("dialog");
    const permanentUiClick = page.locator("#trash-delete-button").click();
    const permanentUiConfirm = await permanentUiDialog;
    assert.equal(permanentUiConfirm.type(), "confirm");
    assert.match(permanentUiConfirm.message(), /no se puede deshacer/i);
    await permanentUiConfirm.accept();
    await permanentUiClick;
    await page.waitForFunction((id) => document.querySelector("#trash-status").textContent.includes("Borrado permanente verificado") &&
      !Array.from(document.querySelectorAll("#trash-list option")).some((option) => option.value === id),
      trashUiSeed.projectId);
    const backupAfterPermanentDelete = await page.evaluate(() => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const backup = repository.readBackup().project;
      repository.close();
      return { projectId: backup?.project?.id, name: backup?.project?.name };
    });
    assert.equal(backupAfterPermanentDelete.projectId, trashUiSeed.backupProjectId, "Permanent deletion of a trashed universe must preserve a backup owned by another universe.");
    assert.equal(backupAfterPermanentDelete.name, trashUiSeed.backupProjectName);
    process.stdout.write("PASS trash UI: list, restore by exact ID, permanent deletion, and preservation of an unrelated local backup.\\n");

    // Same display name must never collapse identity across trash operations.
    const duplicateNameEvidence = await page.evaluate(async () => {
      const source = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const suffix = Date.now().toString(36);
      const leftId = "same-name-left-" + suffix;
      const rightId = "same-name-right-" + suffix;
      const left = JSON.parse(JSON.stringify(source));
      const right = JSON.parse(JSON.stringify(source));
      left.project = { ...left.project, id: leftId, name: "Universo Nombre Duplicado" };
      right.project = { ...right.project, id: rightId, name: "Universo Nombre Duplicado" };
      const database = await repository.open();
      await new Promise((resolve, reject) => {
        const tx = database.transaction("projects", "readwrite");
        tx.objectStore("projects").put({ projectId: leftId, data: left });
        tx.objectStore("projects").put({ projectId: rightId, data: right });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error("Could not seed duplicate-name projects."));
        tx.onabort = () => reject(tx.error || new Error("Duplicate-name seed transaction aborted."));
      });
      await repository.createSnapshot(left, { reason: "duplicate-name-trash-isolation" });
      await repository.createSnapshot(right, { reason: "duplicate-name-trash-isolation" });
      const leftMoved = await repository.moveProjectToTrash(leftId);
      const rightMoved = await repository.moveProjectToTrash(rightId);
      const listed = await repository.listTrash();
      const sameNameEntries = listed.filter((item) => item.name === "Universo Nombre Duplicado");
      if (!leftMoved.moved || !rightMoved.moved) throw new Error("Both duplicate-name projects must move independently.");
      if (sameNameEntries.filter((item) => item.projectId === leftId || item.projectId === rightId).length !== 2) {
        throw new Error("Trash listing must retain both duplicate-name IDs.");
      }
      const restored = await repository.restoreTrashedProject(leftId);
      const afterRestore = await repository.listTrash();
      const leftRecord = await repository.read("projects", leftId);
      const rightRecord = await repository.read("projects", rightId);
      if (!restored.restored || !leftRecord || leftRecord.data.project.id !== leftId) throw new Error("Restore must recover the selected ID.");
      if (rightRecord || !afterRestore.some((item) => item.projectId === rightId) || afterRestore.some((item) => item.projectId === leftId)) {
        throw new Error("Restoring one duplicate-name project must not affect its sibling.");
      }
      const permanentlyDeleted = await repository.permanentlyDeleteTrashedProject(rightId);
      const afterDelete = await repository.listTrash();
      const leftAfterDelete = await repository.read("projects", leftId);
      const rightTrashAfterDelete = await repository.read("trash", rightId);
      const rightPermanentMarkerRetained = Boolean(rightTrashAfterDelete?.permanentlyDeleted &&
        rightTrashAfterDelete.projectData === undefined && rightTrashAfterDelete.snapshots === undefined);
      const leftSnapshots = await repository.listSnapshots(leftId);
      if (!permanentlyDeleted.permanentlyDeleted || !rightPermanentMarkerRetained || !leftAfterDelete ||
          leftAfterDelete.data.project.id !== leftId || afterDelete.some((item) => item.projectId === rightId) ||
          leftSnapshots.length !== restored.snapshotCount) {
        throw new Error("Permanent deletion must affect only the selected duplicate-name ID and preserve the restored project's snapshots.");
      }
      // Clean up the surviving test project without touching the active universe.
      await repository.moveProjectToTrash(leftId);
      await repository.permanentlyDeleteTrashedProject(leftId);
      repository.close();
      return {
        leftId, rightId, sameName: left.project.name,
        restoredSnapshotCount: restored.snapshotCount,
        trashIdsAfterRestore: afterRestore.map((item) => item.projectId),
        rightPermanentMarkerRetained: true,
        leftSurvivedRightDelete: true
      };
    });
    assert.equal(duplicateNameEvidence.sameName, "Universo Nombre Duplicado");
    assert.notEqual(duplicateNameEvidence.leftId, duplicateNameEvidence.rightId);
    assert.equal(duplicateNameEvidence.leftSurvivedRightDelete, true);
    assert.equal(duplicateNameEvidence.rightPermanentMarkerRetained, true, "Permanent deletion keeps a minimal marker without recoverable payload.");
    assert.ok(duplicateNameEvidence.restoredSnapshotCount >= 1, "Restore must preserve the selected project's snapshots.");
    process.stdout.write("PASS duplicate-name trash isolation: same-name projects remain distinct by ID across move, restore, and permanent deletion.\\n");

    // Mythic catalog: close any dialog left by earlier CRUD scenarios, then verify the expanded real catalog.
    const expectedMythicEntityCount = JSON.parse(fs.readFileSync(path.join(root, "data/catalog/mythic-arsenal.json"), "utf8")).entities.length;
    await page.evaluate(() => { for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close(); });
    await page.locator('.nav-item[data-view="mythic-catalog"]').click();
    // Navigation preserves catalog filters; reset them explicitly before asserting the full count.
    await page.locator("#mythic-search").fill("");
    await page.locator("#mythic-kind").selectOption("");
    await page.locator("#mythic-tradition").selectOption("");
    await page.locator("#mythic-status").selectOption("");
    await page.locator("#mythic-sort").selectOption("name");
    await page.waitForFunction(expectedCount => {
      const label = document.querySelector("#mythic-catalog-count")?.textContent || "";
      return label.startsWith(expectedCount + " / " + expectedCount + " fichas");
    }, expectedMythicEntityCount, { timeout: 10000 });
    const firstNameAscending = await page.locator("#mythic-catalog-content .mythic-card h3").first().innerText();
    await page.locator("#mythic-sort").selectOption("name-desc");
    const firstNameDescending = await page.locator("#mythic-catalog-content .mythic-card h3").first().innerText();
    assert.notEqual(firstNameDescending, firstNameAscending, "sorting Z–A should change the first catalog result");
    await page.locator("#mythic-sort").selectOption("name");
    await page.locator("#mythic-search").fill("Pombero");
    await page.locator('#mythic-catalog-content [data-open-entity="LAT-GUA-POMBERO"]').click();
    assert.ok((await page.locator("#mythic-catalog-content").innerText()).includes("Pombero"),
      "The mythic catalog should open the selected entity dossier.");
    await page.locator('#mythic-catalog-content [data-open-entity="SYS-CARD-PACT"]').click();
    await page.waitForFunction(() => (document.querySelector("#mythic-catalog-content")?.innerText || "").includes("Contrato de Invocación"), null, { timeout: 5000 });
    await page.locator("#mythic-catalog-content [data-catalog-back]").click();
    await page.waitForFunction(() => (document.querySelector("#mythic-catalog-content")?.innerText || "").includes("Pombero"), null, { timeout: 5000 });
    process.stdout.write("PASS mythic catalog: search, entity dossier, relation navigation and backtracking work.\\n");

    // Generator proposals persist in the active project, survive reload, and remain editable/deletable.
    await page.locator("#mythic-generate").click();
    await page.locator("#mythic-draft-title").fill("Propuesta de prueba guardable");
    await page.locator("#mythic-draft-concept").fill("Personaje original para comprobar persistencia e importación.");
    await page.locator("#mythic-save-draft").click();
    await page.waitForFunction(() => (document.querySelector("#mythic-generator-status")?.textContent || "").includes("Propuesta guardada"), null, { timeout: 10000 });
    await page.waitForFunction(() => (document.querySelector("#mythic-saved-proposals")?.innerText || "").includes("Propuesta de prueba guardable"), null, { timeout: 5000 });
    await page.reload();
    await reopenAtlasAfterReload();
    await page.waitForFunction(() => Boolean(document.querySelector("#project-name")?.textContent), null, { timeout: 10000 });
    await page.locator('.nav-item[data-view="mythic-catalog"]').click();
    await page.waitForFunction(() => (document.querySelector("#mythic-saved-proposals")?.innerText || "").includes("Propuesta de prueba guardable"), null, { timeout: 10000 });
    await page.locator('#mythic-saved-proposals [data-edit-proposal]').click();
    await page.locator("#mythic-draft-title").fill("Propuesta editada de prueba");
    await page.locator("#mythic-save-draft").click();
    await page.waitForFunction(() => (document.querySelector("#mythic-saved-proposals")?.innerText || "").includes("Propuesta editada de prueba"), null, { timeout: 10000 });
    await page.locator('#mythic-saved-proposals [data-promote-proposal]').click();
    await page.waitForFunction(() => (document.querySelector("#directory-view")?.innerText || "").includes("Propuesta editada de prueba"), null, { timeout: 10000 });
    await page.locator('.nav-item[data-view="mythic-catalog"]').click();
    await page.waitForFunction(() => (document.querySelector("#mythic-saved-proposals")?.innerText || "").includes("Propuesta editada de prueba"), null, { timeout: 10000 });
    await page.locator('#mythic-saved-proposals [data-delete-proposal]').click();
    await page.waitForFunction(() => !(document.querySelector("#mythic-saved-proposals")?.innerText || "").includes("Propuesta editada de prueba"), null, { timeout: 10000 });
    process.stdout.write("PASS mythic generator: editable proposals persist across reload and support delete.\\n");

    // Project-level mythic relation creation, edit and deletion must not mutate the source catalog.
    await page.locator("#mythic-search").fill("Pombero");
    await page.locator('#mythic-catalog-content [data-open-entity="LAT-GUA-POMBERO"]').click();
    await page.locator("#mythic-relation-target").selectOption("WEAPON-MACUAHUITL");
    await page.locator("#mythic-relation-type").selectOption("inspired_by");
    await page.locator("[data-save-relation]").click();
    await page.waitForFunction(() => (document.querySelector("#mythic-catalog-content")?.innerText || "").includes("Macuahuitl"), null, { timeout: 10000 });
    await page.reload();
    await reopenAtlasAfterReload();
    await page.waitForFunction(() => Boolean(document.querySelector("#project-name")?.textContent), null, { timeout: 10000 });
    await page.locator('.nav-item[data-view="mythic-catalog"]').click();
    // Navigation preserves catalog filters; reset them explicitly before asserting the full count.
    await page.locator("#mythic-search").fill("");
    await page.locator("#mythic-kind").selectOption("");
    await page.locator("#mythic-tradition").selectOption("");
    await page.locator("#mythic-status").selectOption("");
    await page.locator("#mythic-sort").selectOption("name");
    await page.waitForFunction(expectedCount => {
      const label = document.querySelector("#mythic-catalog-count")?.textContent || "";
      return label.startsWith(expectedCount + " / " + expectedCount + " fichas");
    }, expectedMythicEntityCount, { timeout: 10000 });
    await page.locator("#mythic-search").fill("Pombero");
    await page.locator('#mythic-catalog-content [data-open-entity="LAT-GUA-POMBERO"]').click();
    await page.waitForFunction(() => (document.querySelector("#mythic-catalog-content")?.innerText || "").includes("Macuahuitl"), null, { timeout: 10000 });
    await page.locator('#mythic-catalog-content [data-edit-relation]').click();
    await page.locator("#mythic-relation-type").selectOption("contracts_with");
    await page.locator("[data-save-relation]").click();
    await page.waitForFunction(() => (document.querySelector("#mythic-catalog-content")?.innerText || "").includes("contracts with"), null, { timeout: 10000 });
    await page.locator('#mythic-catalog-content [data-delete-relation]').click();
    await page.waitForFunction(() => !(document.querySelector("#mythic-catalog-content")?.innerText || "").includes("contracts with"), null, { timeout: 10000 });
    process.stdout.write("PASS mythic relations: project-only link create/edit/delete and reverse navigation work.\\n");

    // Art Studio: generate a prompt, upload an image, persist the assignment, and apply it to the character portrait.
    await page.evaluate(() => {
      for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close();
    });
    await page.locator('.nav-item[data-view="art"]').click();
    await page.waitForFunction(() => Boolean(window.WordWaifuArtStudio && window.WordWaifuCharacterDossiers), { timeout: 5000 });
    await page.locator("#art-target-type").selectOption("character");
    await page.locator("#art-target-character").selectOption("DM-CHAR-BELL");
    await page.locator("#art-generate-prompt").click();
    const generatedPrompt = await page.locator("#art-prompt").inputValue();
    assert.ok(generatedPrompt.includes("Bell Cranel") && generatedPrompt.includes("DM-CHAR-BELL"),
      "The prompt generator must use the selected character identity.");
    const tinyPng = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a5ioAAAAASUVORK5CYII=", "base64");
    await page.locator("#art-image-file").setInputFiles({ name: "bell-test.png", mimeType: "image/png", buffer: tinyPng });
    await page.locator("#art-save").click();
    await page.waitForFunction(() =>
      (document.querySelector("#art-status")?.textContent || "").includes("Se asignó a Bell Cranel") &&
      (document.querySelector("#art-assignment-count")?.textContent || "").trim() === "1",
      { timeout: 10000 });
    assert.equal(await page.locator("#art-assignment-count").innerText(), "1");
    const customAsset = await page.evaluate(async () => window.WordWaifuArtStudio.getAsset("character", "DM-CHAR-BELL"));
    assert.ok(customAsset.src.startsWith("data:image/png"), "Uploaded art must persist in the local asset library.");
    assert.ok(customAsset.prompt.includes("Bell Cranel"), "The saved prompt must remain attached to its character.");
    const unassignedCharacterId = await page.evaluate(async () => {
      const options = Array.from(document.querySelectorAll("#art-target-character option"));
      for (const option of options) {
        if (!option.value || option.value === "DM-CHAR-BELL") continue;
        if (!await window.WordWaifuArtStudio.getAsset("character", option.value)) return option.value;
      }
      return "";
    });
    assert.ok(unassignedCharacterId, "The roster should contain a character without a custom art assignment.");
    await page.locator("#art-target-character").selectOption(unassignedCharacterId);
    await page.waitForFunction(() => document.querySelector("#art-preview-wrap")?.classList.contains("hidden"), { timeout: 5000 });
    assert.equal(await page.locator("#art-image-url").inputValue(), "", "Selecting a character without art must not retain the prior character's image URL.");
    assert.equal(await page.locator("#art-prompt").inputValue(), "", "Selecting a character without art must not retain the prior character's prompt.");
    // Non-character assets use the same stable-ID assignment path.
    await page.locator("#art-target-type").selectOption("background");
    await page.locator("#art-target-id").fill("bg-orario-night");
    await page.locator("#art-target-name").fill("Orario nocturno");
    await page.locator("#art-prompt").fill("Panorámica nocturna de Orario, luces cálidas y cielo profundo.");
    await page.locator("#art-save").click();
    await page.waitForFunction(() => document.querySelector("#art-assignment-count")?.textContent === "2", { timeout: 5000 });
    const backgroundAsset = await page.evaluate(async () => window.WordWaifuArtStudio.getAsset("background", "bg-orario-night"));
    assert.ok(backgroundAsset.prompt.includes("Panorámica nocturna"), "Background prompts must be saved against their own stable ID.");

    // A successful delete must release its tombstone; otherwise ordinary cleanup makes
    // the localStorage marker list grow without bound over the lifetime of the app.
    const cleanupCheckKey = "background:bg-tombstone-cleanup-check";
    await page.locator("#art-target-id").fill("bg-tombstone-cleanup-check");
    await page.locator("#art-target-name").fill("Temporal para probar borrado");
    await page.locator("#art-prompt").fill("Registro efímero para comprobar la limpieza de la marca.");
    await page.locator("#art-save").click();
    await page.waitForFunction(() => document.querySelector("#art-assignment-count")?.textContent === "3", { timeout: 5000 });
    await page.locator('#art-assignments [data-art-key="background:bg-tombstone-cleanup-check"]:visible').first().getByRole("button", { name: "Eliminar" }).first().click();
    await page.waitForFunction(() => document.querySelector("#art-assignment-count")?.textContent === "2", { timeout: 5000 });
    assert.equal(await page.evaluate(async key => window.WordWaifuArtStudio.getAsset("background", "bg-tombstone-cleanup-check"), cleanupCheckKey), null,
      "A successfully deleted assignment must stay absent.");
    assert.equal(await page.evaluate(key => {
      const keys = JSON.parse(localStorage.getItem("wordwaifu.art.deleted.v1") || "[]");
      return keys.includes(key);
    }, cleanupCheckKey), false, "Successful deletion must remove its no-longer-needed tombstone.");

    // IndexedDB CRUD and reload: edit an existing assignment, reload the app, then delete it.
    const backgroundCard = page.locator('#art-assignments [data-art-key="background:bg-orario-night"]:visible').first();
    await backgroundCard.getByRole("button", { name: "Editar" }).first().click();
    const editFormState = await page.evaluate(() => ({
      category: document.querySelector("#art-target-type")?.value,
      id: document.querySelector("#art-target-id")?.value,
      name: document.querySelector("#art-target-name")?.value
    }));
    assert.deepEqual(editFormState, { category: "background", id: "bg-orario-night", name: "Orario nocturno" },
      "The edit action must load the exact assignment identity before saving.");
    const originalBackgroundUpdatedAt = backgroundAsset.updatedAt;
    await page.locator("#art-prompt").fill("Panorámica revisada de Orario bajo la lluvia.");
    assert.equal(await page.locator("#art-prompt").inputValue(), "Panorámica revisada de Orario bajo la lluvia.");
    await page.locator("#art-save").click();
    await page.waitForFunction(async (previousUpdatedAt) => {
      const asset = await window.WordWaifuArtStudio.getAsset("background", "bg-orario-night");
      return Boolean(asset && asset.prompt.includes("revisada") && asset.updatedAt !== previousUpdatedAt);
    }, originalBackgroundUpdatedAt, { timeout: 5000 });
    const immediateEditEvidence = await page.evaluate(async () => {
      const asset = await window.WordWaifuArtStudio.getAsset("background", "bg-orario-night");
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open("wordwaifu-art-studio", 1);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      const indexedRecord = await new Promise((resolve, reject) => {
        const request = db.transaction("assignments", "readonly").objectStore("assignments").get("background:bg-orario-night");
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error);
      });
      db.close();
      return { assetPrompt: asset?.prompt, indexedPrompt: indexedRecord?.prompt, status: document.querySelector("#art-status")?.textContent };
    });
    assert.ok(immediateEditEvidence.indexedPrompt?.includes("revisada"),
      "The IndexedDB transaction must durably store the edited prompt before reload.");
    assert.ok(immediateEditEvidence.status?.includes("biblioteca local del navegador"),
      "The edit must report the primary IndexedDB backend, not silently fall back.");
    await page.reload({ waitUntil: "networkidle" });
    await reopenAtlasAfterReload();
    await page.locator('.nav-item[data-view="art"]').click();
    await page.waitForFunction(() => document.querySelector("#art-assignment-count")?.textContent === "2", null, { timeout: 5000 });
    const persistedEditEvidence = await page.evaluate(async () => {
      const asset = await window.WordWaifuArtStudio.getAsset("background", "bg-orario-night");
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open("wordwaifu-art-studio", 1);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
      const indexedRecord = await new Promise((resolve, reject) => {
        const request = db.transaction("assignments", "readonly").objectStore("assignments").get("background:bg-orario-night");
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error);
      });
      db.close();
      const fallback = JSON.parse(localStorage.getItem("wordwaifu.art.assignments.v1") || "{}");
      return { assetPrompt: asset?.prompt, indexedPrompt: indexedRecord?.prompt, fallbackPrompt: fallback["background:bg-orario-night"]?.prompt };
    });

    assert.ok(persistedEditEvidence.assetPrompt?.includes("revisada") && persistedEditEvidence.indexedPrompt?.includes("revisada"),
      "Editing an IndexedDB assignment must update its saved prompt and survive a full page reload.");
    // Seed a stale fallback copy, then force its cleanup to fail after IndexedDB deletion.
    // The persisted localStorage tombstone must prevent this stale copy reappearing after reload.
    await page.evaluate(async () => {
      const key = "background:bg-orario-night";
      const asset = await window.WordWaifuArtStudio.getAsset("background", "bg-orario-night");
      const fallback = JSON.parse(localStorage.getItem("wordwaifu.art.assignments.v1") || "{}");
      fallback[key] = { ...asset };
      localStorage.setItem("wordwaifu.art.assignments.v1", JSON.stringify(fallback));
      const nativeSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function(storageKey, value) {
        if (storageKey === "wordwaifu.art.assignments.v1") {
          throw new DOMException("Simulated fallback cleanup failure", "QuotaExceededError");
        }
        return nativeSetItem.call(this, storageKey, value);
      };
    });
    await page.locator('#art-assignments [data-art-key="background:bg-orario-night"]:visible').first().getByRole("button", { name: "Eliminar" }).first().click();
    await page.waitForFunction(() => document.querySelector("#art-assignment-count")?.textContent === "1", { timeout: 5000 });
    assert.equal(await page.evaluate(async () => window.WordWaifuArtStudio.getAsset("background", "bg-orario-night")), null,
      "Deleting an IndexedDB assignment must remove it from active storage.");
    assert.ok(await page.evaluate(() => {
      const fallback = JSON.parse(localStorage.getItem("wordwaifu.art.assignments.v1") || "{}");
      return Boolean(fallback["background:bg-orario-night"]?.prompt?.includes("revisada"));
    }), "The failure simulation must leave the stale fallback copy in place.");
    assert.ok(await page.evaluate(() => {
      const tombstones = JSON.parse(localStorage.getItem("wordwaifu.art.deleted.v1") || "[]");
      return tombstones.includes("background:bg-orario-night");
    }), "Deletion must persist a tombstone before relying on fallback cleanup.");

    await page.reload({ waitUntil: "networkidle" });
    await reopenAtlasAfterReload();
    await page.locator('.nav-item[data-view="art"]').click();
    await page.waitForFunction(() => document.querySelector("#art-assignment-count")?.textContent === "1", null, { timeout: 5000 });
    assert.equal(await page.evaluate(async () => window.WordWaifuArtStudio.getAsset("background", "bg-orario-night")), null,
      "A stale localStorage copy must not resurrect an IndexedDB-deleted assignment after reload.");
    assert.ok(await page.evaluate(() => {
      const tombstones = JSON.parse(localStorage.getItem("wordwaifu.art.deleted.v1") || "[]");
      return tombstones.includes("background:bg-orario-night");
    }), "The deletion tombstone must survive the full page reload.");
    // Keep this regression isolated from the following mock-storage scenario.
    await page.evaluate(() => {
      const fallback = JSON.parse(localStorage.getItem("wordwaifu.art.assignments.v1") || "{}");
      delete fallback["background:bg-orario-night"];
      localStorage.setItem("wordwaifu.art.assignments.v1", JSON.stringify(fallback));
    });
    process.stdout.write("PASS art deletion tombstone: stale fallback cleanup failure cannot resurrect a deleted assignment.\\n");

    // A localStorage-only art assignment remains visible even if IndexedDB opens but the write fell back.
    const fallbackArtRecord = { key: "background:art-fallback-only", category: "background", entityId: "art-fallback-only", entityName: "Fallback solo local", imageUrl: "", fileDataUrl: "", prompt: "Registro de respaldo local.", updatedAt: new Date().toISOString() };
    await page.evaluate(record => {
      const key = "wordwaifu.art.assignments.v1";
      const existing = JSON.parse(localStorage.getItem(key) || "{}");
      existing[record.key] = record;
      localStorage.setItem(key, JSON.stringify(existing));
    }, fallbackArtRecord);
    const fallbackArtVisible = await page.evaluate(async key => (await window.WordWaifuArtStudio.listAssignments()).some(record => record.key === key), fallbackArtRecord.key);
    assert.equal(fallbackArtVisible, true, "The gallery reader must merge fallback records even when IndexedDB itself is readable.");
    await page.evaluate(key => {
      const storeKey = "wordwaifu.art.assignments.v1";
      const existing = JSON.parse(localStorage.getItem(storeKey) || "{}");
      delete existing[key];
      localStorage.setItem(storeKey, JSON.stringify(existing));
    }, fallbackArtRecord.key);
    process.stdout.write("PASS art fallback merge: localStorage-only assignments remain visible when IndexedDB reads succeed.\\n");
    await page.screenshot({ path: path.join(root, "artifacts", "art-studio.png"), fullPage: true });
    // A user-assigned portrait takes precedence over the linked reference art in the archive.
    await page.locator('.nav-item[data-view="lore"]').click();
    const profileBack = page.locator("#archive-profile-back");
    if (await profileBack.isVisible().catch(() => false)) await profileBack.click();
    await page.locator("#archive-clear-filters").click();
    await page.locator("#character-archive-query").fill("Bell");
    await page.waitForFunction(() => document.querySelectorAll('#character-archive-results [data-archive-open="DM-CHAR-BELL"]').length === 1, { timeout: 5000 });
    await page.locator('#character-archive-results [data-archive-open="DM-CHAR-BELL"]').click();
    await page.waitForFunction(() => {
      const image = document.querySelector("#archive-profile-portrait .archive-portrait-art");
      return !!image && image.src.startsWith("data:image/png");
    }, null, { timeout: 5000 });
    // The family network must use the novel continuity, where the extended member dossiers provide evidence.
    await page.locator("#archive-profile-continuity").selectOption("CONT-MAIN-LN");
    await page.locator('#archive-profile-tabs [data-profile-tab="relationships"]').click();
    await page.waitForFunction(() => (document.querySelector("#archive-profile-panel")?.innerText || "").includes("Explorar Hestia Familia"), null, { timeout: 10000 });
    assert.ok((await page.locator("#archive-profile-panel").innerText()).includes("Afiliación de Familia"), "The relationship tab should distinguish family membership from personal relationships.");
    // Return to the novel continuity to verify the fuller wiki-referenced dossier separately.
    await page.locator("#archive-profile-continuity").selectOption("CONT-MAIN-LN");
    await page.locator("#archive-tab-summary").click();
    await page.waitForFunction(() => (document.querySelector("#archive-profile-panel")?.innerText || "").includes("Expediente de continuidad"), null, { timeout: 10000 });
    assert.ok((await page.locator("#archive-profile-panel").innerText()).includes("Expediente de continuidad"),
      "The profile must show the substantial dossier rather than only the short official synopsis.");
    const dossierLength = await page.locator("#archive-profile-panel .archive-dossier-detail p").evaluateAll(nodes => nodes.reduce((sum,node)=>sum+node.innerText.length,0));
    assert.ok(dossierLength > 1200, "The expanded dossier must contain substantial content.");
    process.stdout.write("PASS art studio: uploaded art persists by entity ID, prompts generate from character data, and custom portraits override the reference image.\\n");
    process.stdout.write("PASS dossiers: the Bell profile renders extended researched content.\\n");

    // Structured power workbench: create a record, save, reload, and recover it.
    await page.locator('[data-view="powers"]').click();
    await page.locator("#power-record-form").waitFor({ state: "visible" });
    await page.locator('#power-record-form [name="name"]').fill("Smoke power persistence");
    await page.locator('#power-record-form [name="family"]').selectOption("mental");
    await page.locator('#power-record-form [name="category"]').fill("Mental / percepción");
    await page.locator('#power-record-form [name="description"]').fill("Registro de prueba para validar persistencia estructurada.");
    await page.locator('#power-record-form [name="activation"]').fill("Concentrarse durante un instante.");
    await page.locator('#power-record-form [name="cost"]').fill("Fatiga breve.");
    await page.locator('#power-record-form button[type="submit"]').click();
    await page.waitForFunction(() => document.querySelector("#power-record-list")?.textContent.includes("Smoke power persistence"), null, { timeout: 10000 });
    await page.reload({ waitUntil: "networkidle" });
    await reopenAtlasAfterReload();
    await page.waitForFunction(() => (document.querySelector("#save-status")?.textContent || "").length > 0, null, { timeout: 10000 });
    await page.locator('[data-view="powers"]').click();
    await page.waitForFunction(() => document.querySelector("#power-record-list")?.textContent.includes("Smoke power persistence"), null, { timeout: 10000 });

    // Performance regression: populate a temporary, valid universe with many locations,
    // then verify atlas drawing queries the existing-marker set only once per render.
    const markerPerformanceFixture = await page.evaluate(async () => {
      const original = JSON.parse(localStorage.getItem("wordwaifu.project.v1"));
      const candidate = structuredClone(original);
      for (let i = 0; i < 120; i += 1) {
        candidate.locations.push({
          id: "perf-location-" + String(i).padStart(3, "0"),
          name: "Performance location " + i,
          type: "Lugar de prueba",
          parentId: null,
          description: "Ubicación temporal de la prueba de escalado.",
          tags: [],
          population: "Sin datos",
          government: "Sin datos",
          climate: "Sin datos",
          marker: [20 + (i % 85) * 10, 20 + (Math.floor(i / 85) % 50) * 10],
          characters: [],
          events: []
        });
      }
      const validation = window.WordWaifuProjectSchema.validateAndNormalizeProject(candidate);
      if (!validation.valid) throw new Error("Performance fixture inválido: " + validation.errors.join(" | "));
      const repository = new window.WordWaifuProjectRepository.ProjectRepository({ storageKey: "wordwaifu.project.v1" });
      const saved = await repository.saveActive(validation.project);
      repository.close();
      if (saved.backend !== "indexeddb") throw new Error("Performance fixture no se guardó en IndexedDB.");
      return { expectedLocations: validation.project.locations.length };
    });
    await page.reload({ waitUntil: "networkidle" });
    await reopenAtlasAfterReload();
    await page.waitForFunction((expected) => document.querySelector("#stat-locations")?.textContent === String(expected),
      markerPerformanceFixture.expectedLocations, { timeout: 10000 });
    await page.evaluate(() => {
      const originalQuerySelectorAll = Document.prototype.querySelectorAll;
      window.__wordWaifuOriginalQuerySelectorAll = originalQuerySelectorAll;
      window.__wordWaifuMarkerSetQueries = 0;
      Document.prototype.querySelectorAll = function(selector) {
        if (selector === ".map-marker:not(.event-marker)") window.__wordWaifuMarkerSetQueries += 1;
        return originalQuerySelectorAll.call(this, selector);
      };
    });
    await page.locator('[data-view="atlas"]').click();
    const mapQueryCount = await page.evaluate(() => {
      const count = window.__wordWaifuMarkerSetQueries;
      Document.prototype.querySelectorAll = window.__wordWaifuOriginalQuerySelectorAll;
      delete window.__wordWaifuOriginalQuerySelectorAll;
      delete window.__wordWaifuMarkerSetQueries;
      return count;
    });
    assert.equal(mapQueryCount, 1,
      "Atlas rendering should query pre-existing non-event markers once, independent of the number of locations.");
    process.stdout.write("PASS map performance: " + markerPerformanceFixture.expectedLocations +
      " locations rendered with one existing-marker query per atlas render.\n");

    // Read-only browser quota diagnostics are available inside the project manager.
    await page.locator("#manage-projects-button").click();
    await page.locator("#storage-health-check").click();
    await page.waitForFunction(() => {
      const status = document.querySelector("[data-storage-health-status]");
      return status && (status.dataset.state === "ready" || status.dataset.state === "unavailable");
    }, null, { timeout: 10000 });
    const storageDiagnostic = await page.locator("[data-storage-health-status]").innerText();
    assert.match(storageDiagnostic, /Uso:|API Storage Manager no está disponible|No se pudo consultar/);
    await page.locator("#project-close-button").click();

    // Fault-injection regression for storage exhaustion: the browser write path must
    // report the failed IndexedDB write and retain the verified local compatibility backup.
    await page.evaluate(() => {
      const prototype = window.WordWaifuProjectRepository.ProjectRepository.prototype;
      window.__wordWaifuNativeProjectWrite = prototype.write;
      prototype.write = async function () {
        throw new DOMException("Injected project-store quota exhaustion", "QuotaExceededError");
      };
    });
    page.once("dialog", (dialog) => dialog.accept());
    await page.locator("#new-project-button").click();
    await page.waitForFunction(() =>
      (document.querySelector("#save-status")?.textContent || "").includes("Respaldo local disponible"),
      null, { timeout: 10000 });
    const simulatedQuotaReport = await page.evaluate(() => {
      const repository = new window.WordWaifuProjectRepository.ProjectRepository();
      const backup = repository.readBackup();
      return {
        status: document.querySelector("#save-status")?.textContent || "",
        projectName: backup.project?.project?.name || "",
        projectId: backup.project?.project?.id || "",
        continuityAssertions: backup.project?.continuityAssertions
      };
    });
    assert.match(simulatedQuotaReport.status, /Respaldo local disponible/);
    assert.equal(simulatedQuotaReport.projectName, "Mi nuevo universo");
    assert.ok(simulatedQuotaReport.projectId);
    await page.evaluate(() => {
      window.WordWaifuProjectRepository.ProjectRepository.prototype.write =
        window.__wordWaifuNativeProjectWrite;
      delete window.__wordWaifuNativeProjectWrite;
    });
    process.stdout.write("PASS simulated QuotaExceededError: save is not reported as IndexedDB success and local backup remains readable.\\n");

    assert.deepEqual(pageErrors, [], "Unexpected browser page errors: " + pageErrors.join("; "));
    process.stdout.write("PASS_REAL: Chromium browser smoke test completed without page errors.\n");
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((error) => {
  console.error("FAIL_REAL: " + (error && error.stack ? error.stack : error));
  process.exitCode = 1;
});