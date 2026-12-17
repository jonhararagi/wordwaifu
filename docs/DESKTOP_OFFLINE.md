# WordWaifu Desktop · Windows y funcionamiento offline

## Decisión de producto

WordWaifu se distribuye como programa de escritorio para Windows mediante Tauri 2. La interfaz HTML/CSS/JavaScript queda empaquetada y se muestra en la ventana integrada de WebView2. **No es un sitio web**, no necesita abrir Chrome y no inicia un servidor HTTP.

El servidor Python de preview queda reservado a desarrollo; no forma parte del arranque de la aplicación instalada.

## Modo sin conexión

- Interfaz, módulos, estilos e imágenes incluidos en el paquete.
- CSP con `connect-src 'self'`; runtime rechaza `fetch`/XMLHttpRequest a otros orígenes y bloquea la apertura de enlaces externos.
- La búsqueda DanMachi usa exclusivamente los cinco Markdown principales. La búsqueda web y la navegación de investigación quedan desactivadas.
- El módulo de cronología heredado que solicita un JSON auxiliar no se monta en modo escritorio.
- El empaquetador copia exactamente los cinco Markdown principales, verifica tamaño y Git blob SHA-1, y rechaza cualquier otro Markdown de lore, PDF o EPUB.
- El catálogo mítico independiente se incluye como JSON local; no es fuente de canon DanMachi.

## Persistencia

Esta primera conversión conserva `ProjectRepository` con IndexedDB/localStorage en el perfil local persistente de WebView2. Proyectos, snapshots, papelera y preferencias quedan en la PC. **Todavía no se ha migrado a SQLite nativo**. El perfil de almacenamiento de Tauri es distinto del perfil del navegador/preview anterior: los proyectos existentes no aparecen automáticamente al instalar la versión de escritorio. Antes del primer inicio, exportá cada proyecto como JSON desde la versión anterior e importalo en WordWaifu Desktop. No hay sincronización ni nube. Exportá copias JSON antes de actualizar o reinstalar.

## Compilación en Windows 11 x64

Requisitos: Windows 11 x64, Node.js 22+, Rust estable, Visual Studio Build Tools con MSVC/Windows SDK y WebView2 Runtime. La primera compilación necesita conexión para descargar dependencias de Rust/Tauri; el programa instalado no necesita Internet.

Desde PowerShell en la raíz del repositorio:

```powershell
cargo install tauri-cli --version "^2.0.0" --locked
Set-Location .\src-tauri
cargo tauri build
```

Para omitir MSI: `cargo tauri build --no-bundle`. El comando previo ejecuta `node ../scripts/build-desktop.mjs` y prepara `desktop-dist/`. El MSI queda en `src-tauri\target\release\bundle\msi\`.

## Verificación pendiente

`node tests/test_desktop_bundle.cjs` valida el paquete y la política offline. El workflow `Desktop Windows Build` compila el ejecutable Windows sin publicarlo. La prueba manual final debe comprobar primer inicio sin Internet, cierre/reapertura, persistencia, exportación y recuperación en la PC del usuario. Este cambio no crea un release ni publica un instalador.