# WordWaifu · Separación entre preview y producción

Estado: **NOT_VERIFIED**. Este documento prepara la separación; no publica la aplicación ni cambia la visibilidad del repositorio.

## Entornos

| Entorno | Uso | Acceso | Estado |
| --- | --- | --- | --- |
| Preview Codespaces | Verificar cambios de ramas y PR | Privado | Configuración existente |
| Producción | Acceso estable a una versión aprobada | Hosting/dominio por decidir | No desplegado ni verificado |

## Requisitos antes de activar producción

1. Elegir hosting y dominio estable; no reutilizar el puerto efímero del preview.
2. Revisar qué archivos formarían parte del build público, incluidos contenido y restricciones de derechos.
3. No exponer proyectos locales, backups, snapshots, perfiles, secretos, archivos de trabajo ni directorios internos.
4. Definir versionado, rollback, health check, caché y respuesta a incidentes.
5. Probar la URL desde una sesión limpia, sin Codespaces ni credenciales de desarrollo.
6. Aprobar expresamente la publicación. CI por sí sola no equivale a despliegue.

## Separación operativa

- El preview continúa servido por `scripts/preview_server.py`, con allowlist explícita y visibilidad privada de Codespaces.
- No se añade un workflow que publique automáticamente desde ramas de desarrollo.
- No se habilita Pages ni otro hosting público por inferencia.
- Una futura publicación debe salir de una versión aprobada de `main`, con artefacto reproducible y un entorno de producción independiente.

## Criterios de cierre

Producción será **PASS** cuando exista URL estable, despliegue trazable a un SHA aprobado, prueba limpia de acceso, rollback ensayado y revisión de contenido/derechos documentada.
