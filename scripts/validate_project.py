from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
errors = []

def require(condition, message):
    if not condition:
        errors.append(message)

html_path = ROOT / "index.html"
js_path = ROOT / "src" / "app.js"
css_path = ROOT / "src" / "styles.css"
schema_path = ROOT / "src" / "project-schema.js"
schema_test_path = ROOT / "tests" / "test_project_schema.cjs"
browser_test_path = ROOT / "tests" / "browser_smoke.cjs"
repository_path = ROOT / "src" / "project-repository.js"
art_studio_path = ROOT / "src" / "art-studio.js"
dossier_path = ROOT / "src" / "character-dossiers.js"
start_path = ROOT / "src" / "start-center.js"
volume_path = ROOT / "src" / "volume-library.js"
demo_path = ROOT / "src" / "demo-project.js"
workspace_path = ROOT / "src" / "project-workspace.js"
narrative_path = ROOT / "src" / "narrative-index.js"
guard_path = ROOT / "src" / "continuity-guard.js"
workbench_path = ROOT / "src" / "continuity-workbench.js"
atlas_path = ROOT / "src" / "atlas-model.js"
storage_health_path = ROOT / "src" / "storage-health.js"
evidence_dock_path = ROOT / "src" / "evidence-dock.js"

require(html_path.is_file(), "Falta index.html")
require(js_path.is_file(), "Falta src/app.js")
require(css_path.is_file(), "Falta src/styles.css")
require(schema_path.is_file(), "Falta src/project-schema.js")
require(schema_test_path.is_file(), "Falta tests/test_project_schema.cjs")
require(browser_test_path.is_file(), "Falta tests/browser_smoke.cjs")
require(repository_path.is_file(), "Falta src/project-repository.js")
require(art_studio_path.is_file(), "Falta src/art-studio.js")
require(dossier_path.is_file(), "Falta src/character-dossiers.js")
require(start_path.is_file(), "Falta src/start-center.js")
require(volume_path.is_file(), "Falta src/volume-library.js")
require(demo_path.is_file(), "Falta src/demo-project.js")
require(workspace_path.is_file(), "Falta src/project-workspace.js")
require((ROOT / "tests" / "test_project_workspace.cjs").is_file(), "Falta el test del espacio de proyecto")
require(narrative_path.is_file(), "Falta src/narrative-index.js")
require(guard_path.is_file(), "Falta src/continuity-guard.js")
require(workbench_path.is_file(), "Falta src/continuity-workbench.js")
require(atlas_path.is_file(), "Falta src/atlas-model.js")
require(storage_health_path.is_file(), "Falta src/storage-health.js")
require((ROOT / "tests" / "test_storage_health.cjs").is_file(), "Falta el test de diagnóstico de almacenamiento")
require((ROOT / "tests" / "test_atlas_model.cjs").is_file(), "Falta el test del modelo temporal del Atlas")
require(evidence_dock_path.is_file(), "Falta src/evidence-dock.js")
require((ROOT / "tests" / "test_continuity_workbench.cjs").is_file(), "Falta el test del Continuity Workbench")
require((ROOT / "tests" / "test_narrative_index.cjs").is_file(), "Falta el test del índice narrativo")
require((ROOT / "tests" / "test_continuity_guard.cjs").is_file(), "Falta el test del Continuity Guard")
require((ROOT / "tests" / "test_volume_library.cjs").is_file(), "Falta el test de biblioteca Markdown")

if html_path.is_file():
    html = html_path.read_text(encoding="utf-8")
    require('./src/styles.css' in html, "index.html no enlaza src/styles.css")
    require('./src/project-schema.js' in html, "index.html no enlaza src/project-schema.js")
    require('./src/project-repository.js' in html, "index.html no enlaza src/project-repository.js")
    require('./src/app.js' in html, "index.html no enlaza src/app.js")
    require('./src/art-studio.js' in html, "index.html no enlaza src/art-studio.js")
    require('./src/character-dossiers.js' in html, "index.html no enlaza src/character-dossiers.js")
    require('./src/demo-project.js' in html and './src/project-workspace.js' in html and './src/start-center.js' in html and './src/narrative-index.js' in html and './src/continuity-guard.js' in html and './src/evidence-dock.js' in html and './src/continuity-workbench.js' in html and './src/volume-library.js' in html, "Faltan módulos de inicio y volúmenes")
    require('id="home-view"' in html and 'id="volume-library-view"' in html and 'id="continuity-view"' in html and 'id="evidence-dock"' in html and 'id="storage-health-widget"' in html, "Faltan vistas de inicio, Markdown, continuidad o panel documental")
    require('id="art-view"' in html and 'id="art-save"' in html, "Falta el panel funcional de arte")
    require('data-view="art"' in html, "El panel de arte debe estar disponible desde la navegación")
    require('lang="es"' in html, "La interfaz debe declarar idioma español")
    schema_script_position = html.find('./src/project-schema.js')
    repository_script_position = html.find('./src/project-repository.js')
    dossier_script_position = html.find('./src/character-dossiers.js')
    art_script_position = html.find('./src/art-studio.js')
    demo_script_position = html.find('./src/demo-project.js')
    start_script_position = html.find('./src/start-center.js')
    narrative_script_position = html.find('./src/narrative-index.js')
    guard_script_position = html.find('./src/continuity-guard.js')
    evidence_dock_script_position = html.find('./src/evidence-dock.js')
    workbench_script_position = html.find('./src/continuity-workbench.js')
    atlas_script_position = html.find('./src/atlas-model.js')
    storage_health_script_position = html.find('./src/storage-health.js')
    volume_script_position = html.find('./src/volume-library.js')
    app_script_position = html.find('./src/app.js')
    require(schema_script_position >= 0 and repository_script_position >= 0 and app_script_position >= 0 and
            schema_script_position < repository_script_position < dossier_script_position < art_script_position < demo_script_position < html.find("./src/project-workspace.js") < start_script_position < narrative_script_position < guard_script_position < evidence_dock_script_position < workbench_script_position < atlas_script_position < storage_health_script_position < volume_script_position < app_script_position,
            "project-schema.js y project-repository.js deben cargarse antes de app.js")
    ids = re.findall(r'\bid="([^"]+)"', html)
    duplicates = sorted({item for item in ids if ids.count(item) > 1})
    require(not duplicates, "IDs HTML duplicados: " + ", ".join(duplicates))
    for required_id in ("world-map", "details-panel", "time-select", "global-search", "export-button", "import-file", "command-form", "manage-projects-button", "project-dialog", "project-list", "project-create-button", "create-project-name", "master-search-form", "master-search-query", "master-search-results", "master-search-status"):
        require(required_id in ids, "Falta control esencial en index.html: " + required_id)

if js_path.is_file():
    js = js_path.read_text(encoding="utf-8")
    for required in ("STORAGE_KEY", "ProjectRepository", "WordWaifuAtlasModel.characterLocationAt", "initializeApplication", "enqueueRepositoryOperation", "charactersAt", "renderDetails", "exportProject", "importProject", "executeCommand", "validateAndNormalizeProject", "WordWaifuProjectSchema", "WordWaifuProjectWorkspace.ensureRelationshipStore", '$(".map-marker").forEach'):
        require(required in js, "Falta componente esperado en src/app.js: " + required)
    require("localStorage." not in js, "src/app.js no debe acceder directamente a localStorage; usar ProjectRepository")
    require("projectRepository.write(snapshot)" in js, "El guardado normal debe persistir mediante ProjectRepository")

if schema_path.is_file():
    schema = schema_path.read_text(encoding="utf-8")
    require("validateAndNormalizeProject" in schema, "Falta el validador de importación")

if repository_path.is_file():
    repository = repository_path.read_text(encoding="utf-8")
    require("class ProjectRepository" in repository, "Falta el adaptador ProjectRepository")
    require("loadActive" in repository and "saveActive" in repository and "saveBackup" in repository and "write" in repository, "El repositorio debe exponer carga, guardado, respaldo y verificación del proyecto activo")
    require("listProjects" in repository and "getProject" in repository and "activateProject" in repository, "El repositorio debe enumerar, leer y activar proyectos por ID")
    require("searchAcrossProjects" in repository, "Falta el índice maestro de búsqueda entre proyectos")
    require("recoveredBackup" in repository, "Falta la ruta de recuperación del respaldo local")

if schema_test_path.is_file():
    tests = schema_test_path.read_text(encoding="utf-8")
    require("testRejectsDuplicateIdsAcrossEntityTypes" in tests, "Falta prueba de IDs duplicados")
    require("testRejectsLocationHierarchyCycles" in tests, "Falta prueba de ciclos de ubicaciones")

if browser_test_path.is_file():
    browser_test = browser_test_path.read_text(encoding="utf-8")
    require("PASS_REAL" in browser_test, "La prueba del navegador debe reportar su nivel de evidencia")
    require("safe import" in browser_test, "La prueba del navegador debe verificar imports seguros")
    require("PASS app persistence boot" in browser_test, "Falta prueba de integración del arranque con IndexedDB")
    require("PASS app persistence recovery" in browser_test, "Falta prueba de recuperación desde IndexedDB sin respaldo local")
    require("PASS project catalog/create" in browser_test and "PASS project isolation" in browser_test, "Falta cobertura de catálogo, creación y aislamiento de proyectos")

if volume_path.is_file():
    volume_source = volume_path.read_text(encoding="utf-8")
    require("Volumen [01] • DanMachi.md" in volume_source and "Volumen [05] • DanMachi.md" in volume_source, "Faltan volúmenes Markdown")
    require("catalog.json" not in volume_source and ".pdf" not in volume_source.lower(), "La biblioteca no debe usar JSON ni PDF como fuente narrativa")

if narrative_path.is_file():
    narrative_source = narrative_path.read_text(encoding="utf-8")
    for forbidden in ("catalog.json", ".pdf", "wiki", "research/inbox", "/characters/"):
        require(forbidden not in narrative_source.lower(), "El índice narrativo contiene una fuente no autorizada: " + forbidden)
    require("lineStart" in narrative_source and "expectedBlobSha" in narrative_source and "literal-line-match" in narrative_source, "El índice debe conservar localizadores y coincidencias literales")

if storage_health_path.is_file():
    storage_source = storage_health_path.read_text(encoding="utf-8")
    require("navigator.storage" in storage_source and "estimate" in storage_source and "persist" in storage_source,
            "El inspector de almacenamiento debe consultar estimación y persistencia del origen")

if atlas_path.is_file():
    atlas_source = atlas_path.read_text(encoding="utf-8")
    for required in ("timeOrder", "characterLocationAt", "charactersAt", "characterCountsByLocation"):
        require(required in atlas_source, "Falta función del modelo Atlas: " + required)

if guard_path.is_file():
    guard_source = guard_path.read_text(encoding="utf-8")
    for required in ("NO_SOURCE_BACKED_ASSERTIONS", "TEMPORAL_ORDER_CYCLE", "KNOWLEDGE_AFTER_USE", "CONFLICTING_PRESENCE", "CONFLICTING_RELATIONSHIP"):
        require(required in guard_source, "Falta regla del Continuity Guard: " + required)

if workbench_path.is_file():
    workbench_source = workbench_path.read_text(encoding="utf-8")
    require("createAssertion" in workbench_source and "Guardar afirmación" in workbench_source and "Ejecutar auditoría" in workbench_source,
            "El Continuity Workbench debe permitir registrar y auditar afirmaciones")

if evidence_dock_path.is_file():
    dock_source = evidence_dock_path.read_text(encoding="utf-8")
    require("findEvidence" in dock_source and "wordwaifu:open-source-request" in dock_source,
            "El panel documental debe consultar Markdown y abrir referencias")

if css_path.is_file():
    css = css_path.read_text(encoding="utf-8")
    require(".atlas-layout" in css, "Falta estilo del atlas")
    require("@media" in css, "Faltan reglas de adaptación a pantallas pequeñas")
    require(".narrative-index-panel" in css, "Falta estilo del índice documental")
    require(".evidence-dock" in css and ".continuity-workbench-shell" in css, "Faltan estilos de evidencia o Continuity Guard")

if errors:
    print("FAIL_STATIC")
    for error in errors:
        print("- " + error)
    sys.exit(1)

print("PASS_STATIC: estructura, enlaces locales, IDs únicos y controles esenciales verificados.")
