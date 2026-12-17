# WordWaifu · Protocolo manual de almacenamiento · Windows 11

Estado inicial: **NOT_RUN**. Esta guía no es evidencia de que las pruebas se hayan realizado.

## Preparación segura

1. Usar Windows 11 y un perfil de navegador desechable, separado del perfil personal.
2. Exportar el proyecto de prueba antes de empezar y conservar el archivo fuera del repositorio.
3. Crear un universo de prueba con datos sintéticos. No usar el canon ni el proyecto principal como material de estrés.
4. Registrar navegador, versión, espacio libre, tamaño del proyecto y resultado de `navigator.storage.estimate()`.
5. No llenar el disco del sistema. Detener la prueba ante riesgo para datos o espacio libre del equipo.

## Casos obligatorios

| ID | Acción | Resultado esperado | Evidencia |
| --- | --- | --- | --- |
| WIN-ST-01 | Crear proyecto, guardar, cerrar pestaña y reabrir | Se recuperan el mismo ID y contenido desde IndexedDB | Captura, consola y export JSON |
| WIN-ST-02 | Crear y enumerar snapshots | IDs únicos, orden estable y límite de retención respetado | Lista antes/después |
| WIN-ST-03 | Restaurar un snapshot | Se crea rollback previo y se verifica el contenido restaurado | IDs y comparación |
| WIN-ST-04 | Mover proyecto a papelera y restaurarlo | Desaparece de activos y vuelve con el mismo ID | Estado antes/después |
| WIN-ST-05 | Borrado permanente | El tombstone impide recrear el mismo ID | Error esperado y lectura IndexedDB |
| WIN-ST-06 | En perfil desechable, provocar una escritura real hasta recibir `QuotaExceededError` | No se informa guardado correcto; se conserva o identifica con claridad la última copia recuperable | DOMException real, estimate antes/después y export |
| WIN-ST-07 | Reiniciar navegador y repetir guardado/snapshot/recuperación | Los datos persisten tras reinicio | Capturas y export JSON |

## Reglas de interpretación

- Una excepción simulada o una cuota fijada por mock no equivale a agotamiento real.
- Asignar **PASS** al agotamiento de cuota solo ante una excepción real producida por una escritura del perfil desechable.
- No usar el perfil personal ni llenar el disco del sistema.
- Anotar condiciones del navegador, permisos, cuota del origen y cualquier política del dispositivo antes de clasificar un fallo.

## Acta de ejecución

Registrar fecha, navegador/versión, perfil desechable, caso, PASS/FAIL/BLOCKED, evidencia, SHA de la aplicación y observaciones. Hasta ejecutar los casos, todos permanecen **NOT_RUN**.
