# SyV Harness — MANIFEST de consolidación

Origen de cada artefacto consolidado en el harness.

> **Estado: archivo histórico, repo sin mantenimiento.** Las Etapas 1–6 se
> ejecutaron en el monorepo local de SyV (`~/SyV/`), cuyos subproyectos no se
> publican todos; las rutas de origen de abajo (`SyV/...`, `~/.agents/skills/...`)
> describen ese entorno y no existen en este repo. Esta tabla queda como
> registro de dónde vino cada skill/agente. El gate
> `python3 scripts/check_harness_integrity.py` valida la sincronía entre esta
> lista y `skills/`.

## Skills (35 en disco) → `skills/<name>/`

| Skill | Origen |
|---|---|
| `comfyui` | `SyV/.agents/skills/comfyui` |
| `syv-md-to-html` | `SyV/.agents/skills/syv-md-to-html` |
| `syv-personaje` | `SyV/.agents/skills/syv-personaje` |
| `syv-reporte` | `SyV/.agents/skills/syv-reporte` |
| `style-gallery` | `SyV/syv-image-generation/.agents/skills/style-gallery` |
| `syv-design-system-agnostic-version` | `SyV/syv-pj/.claude/skills/syv-design-system-agnostic-version` |
| `03-estilo-literario` | `SyV/syv-frontend/syv-docs/_skills/03-estilo-literario` |
| `04-crear-diegesis` | `SyV/syv-frontend/syv-docs/_skills/04-crear-diegesis` |
| `syv-design-system-x` | `SyV/syv-design-system/subordinacion-y-valor-claude-design-system/_x` (renombrado de `_x`) |
| `flutter-add-integration-test` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-add-widget-preview` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-add-widget-test` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-apply-architecture-best-practices` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-build-responsive-layout` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-fix-layout-issues` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-implement-json-serialization` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-setup-declarative-routing` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-setup-localization` | `SyV/syv-pj-flutter/.agents/skills/` |
| `flutter-use-http-package` | `SyV/syv-pj-flutter/.agents/skills/` |
| `maplibre-tile-sources` | agregado después de la consolidación (referencia MapLibre GL JS) |
| `maplibre-pmtiles-patterns` | agregado después de la consolidación (referencia MapLibre GL JS) |
| `maplibre-mapbox-migration` | agregado después de la consolidación (referencia MapLibre GL JS) |

**Nota:** `syv-design-system-agnostic-version` existe también en
`SyV/syv-pj-api/vendor/syv-pj/` — pero eso es un **submódulo git** (`kodexArg/syv-pj`),
NO una copia manual. NO se consolidó desde ahí ni se tocó ese submódulo.

## Subagents (24 en disco) → `agents/<name>.md`

Fuente canónica única: `syv-docs/.claude/agents/` (repo `syv-docs.git`, el SSOT
del universo). Los 17 originales son byte-idénticos a syv-docs standalone.

La "divergencia" detectada en Etapa 1 entre `syv-docs` y
`syv-frontend/syv-docs/.claude/agents/` **NO era un conflicto de dos fuentes**:
`syv-frontend` incrusta `syv-docs` como **submódulo** pineado a un commit viejo
(`377e2dd`); los 5 archivos que diferían (`syv-canon`, `syv-narrativa`,
`syv-narrativa-prosa`, `syv-personajes`, `syv-scout`) eran simplemente la versión
anterior de los de syv-docs standalone (`757e715`+). Se descartó la variante
vieja y se promovieron los 5 de syv-docs a canónicos. `agents/_divergent/`
eliminado.

`syv-frontend` obtiene estos agents vía su propio submódulo `syv-docs` — no
necesita el harness para ellos (basta actualizar el puntero del submódulo).

## Cableado a proyectos

Cada repo git monta el harness como submódulo en `.agents/harness/` y expone lo
que usa vía symlinks relativos en `.claude/skills/` y/o `.claude/agents/`. La
raíz SyV (no-git) usa symlink relativo directo a `syv-harness/`.

## Etapa 4 — consolidación ComfyUI (2026-07-01)

**Rename:** el repo antes conocido por su nombre viejo (histórico:
`syv-image-prompts`) es ahora **`syv-image-generation`** — nombre canónico
actual; SSOT única de imágenes/prompts/workflows generados del ecosistema
SyV. Todas las referencias cruzadas en el harness fueron actualizadas al
nombre nuevo (cero ocurrencias del nombre viejo fuera de este párrafo
histórico y de cachés auto-generadas como `.markdown_vault_mcp/state.json` /
`.obsidian/workspace.json`, que se regeneran solas).

Se migraron 7 skills de ComfyUI desde el harness global (`~/.agents/skills/`,
fuera de SyV) al harness SyV, adaptando prosa a español y removiendo
contenido no relevante para SyV (p. ej. el `eval/` de scoring genérico de
`comfyui-workflow-builder`, pensado para el harness global, no para acá):

| Skill (harness SyV) | Origen | Nota |
|---|---|---|
| `comfyui` | `~/.agents/skills/comfyui` (reemplaza el stub previo, más completo: scripts `find_comfy.py`/`comfyctl` incluidos) | control de servidor + mcp-check obligatorio |
| `comfyui-api` | `~/.agents/skills/comfyui-api` | API REST directa |
| `comfyui-prompt-engineer` | `~/.agents/skills/comfyui-prompt-engineer` | prompting por modelo, agregada sección Z-Image Turbo |
| `comfyui-troubleshooter` | `~/.agents/skills/comfyui-troubleshooter` | diagnóstico |
| `comfyui-video-pipeline` | `~/.agents/skills/comfyui-video-pipeline` | Wan/FramePack/AnimateDiff |
| `comfyui-workflow-builder` | `~/.agents/skills/comfyui-workflow-builder` | JSON de workflow; se quitó `eval/` (infra de scoring no-SyV) |
| `kdx-comfyui-telegram` | `~/.agents/skills/kdx-comfyui-telegram` | entrega a Telegram, ahora primero entrega al inbox de `syv-image-generation` |

Los 7 originales fueron **borrados** de `~/.agents/skills/` (cero copias
duplicadas). Symlinks colgantes en `~/.hermes/skills/` y `~/.continue/skills/`
que apuntaban a los originales también se removieron.

El skill `syv-reporte` ya cumplía el pedido de "syv-report" (modelado en
`kdx-report` — renombrado desde `kdx-reporte-html` en el harness global —,
estética **verificada byte-a-byte contra
`syv-design-system/astro+svelte/syv.tokens.css`** (paleta verde/celeste/crema,
sin naranja ni Presentation Orange), español-first, autocontenido). Se
refrescó `SKILL.md` para citar `kdx-report` (nombre actual) en vez del
nombre viejo `kdx-reporte-html`. No se creó un duplicado.

## Etapa 5 — layout cleanup Family A (`SyV/.agents/skills`) (2026-07-01)

Ejecutado contra `docs/comfy-divergence-decision-20260701.md`. Los 5 skills
con overlap directo (`comfyui-api`, `comfyui-prompt-engineer`,
`comfyui-troubleshooter`, `comfyui-video-pipeline`, `comfyui-workflow-builder`)
ya estaban resueltos por otro worker vía keep-B/merge desde el harness global
(ver Etapa 4) — se **borraron** sus copias en `SyV/.agents/skills/` (Family A,
dead weight, sin contenido nuevo que injertar más allá de lo que el doc de
divergencia ya listó).

**Migrados tal cual (layout only, sin reescritura de contratos fantasma)** a
`skills/<name>/`: `comfyui-inventory`, `comfyui-prompt-interview` (incl.
`eval/`), `comfyui-research` (incl. `references/watch-list.yaml`),
`comfyui-video-production` (incl. `references/` y `eval/`),
`comfyui-voice-pipeline`, `video-assembly`. **Pendiente de seguimiento**: su
prosa sigue en inglés y varios contratos (`state/inventory.json`,
`projects/{project}/`) son scaffolding fantasma — el doc de divergencia
recomienda reescribirlos contra `comfyctl`/`syv-image-generation` real; no se
hizo en esta pasada (fuera de alcance de "layout cleanup").

**Retirados** (superseded, borrados sin migrar): `comfyui-character-gen`
(reemplazado por `comfyui-generate-character` de B) y `project-manager`
(scaffold `projects/{project}/` fantasma, reemplazado por la convención real
`syv-image-generation/`).

**Cuarentena resuelta (2026-07-01): eliminación por orden explícita de kodex.**
`comfyui-lora-training` y `video-publisher` fueron borrados directamente de
`SyV/.agents/skills/` (sin migrar) — kodex confirmó que no ameritaban
conservarse. `.agents/skills/` quedó vacío y también se eliminó; solo persiste
`.agents/mcp_config.json` en la raíz de SyV.

**Injertos aplicados (2026-07-02, actualización de esta nota)**: el doc de
divergencia recomendaba injertos de contenido en los 3 skills "merge"
(`comfyui-prompt-engineer`, `comfyui-video-pipeline`,
`comfyui-workflow-builder`) — ejemplos good/bad de prompt, sección
AnimateDiff, tabla de Motion LoRAs, tabla VRAM extendida. Estos injertos ya
**fueron aplicados** por otro worker: los 3 `SKILL.md` crecieron a 122/119/118
líneas (desde 74/94/113) y contienen las secciones correspondientes
(ejemplos good/bad por modelo, Motion LoRAs de cámara + AnimateDiff V3,
estimación de VRAM). Nota: se reconstruyeron desde el propio doc de
divergencia, no copiados verbatim de la fuente Family A original (irrecuperable).

## Etapa 6 — limpieza de residuos raíz (2026-07-02)

Limpieza conservadora de `SyV/{foundation,references,.migration}/`: cada
candidato se verificó con `grep -r` (raíz SyV, `syv-harness/`, todos los
`AGENTS.md`/`CLAUDE.md` de subproyectos) antes de tocarlo. Cero referencias
vivas encontradas para lo borrado.

| Candidato | Acción | Evidencia |
|---|---|---|
| `SyV/references/*.md` (9 archivos: models, lora-training, staleness-report, prompt-templates, research-log, troubleshooting, voice-synthesis, workflows, evolution) | **Borrado** | Contenido de Family A pre-Z-Image-Turbo (InstantID/PuLID como "estado del arte", sin mención de Z-Image Turbo). `diff` contra `skills/comfyui-video-production/references/evolution.md` y `skills/comfyui-research/references/models.md` confirma que son versiones **completamente distintas y ya reescritas** en el harness (stubs fechados vigentes vs. prosa genérica de 2026-02/03). Sin backlinks en ningún `.md` del árbol. |
| `SyV/foundation/agent-persona.md` | **Borrado** | Persona "VideoAgent" de Family A, sin referencias; superseded por el house style real de los skills B. |
| `SyV/foundation/api-quick-ref.md` | **Borrado** | Duplica 1:1 el contrato HTTP ya documentado en `skills/comfyui-api/SKILL.md` (B). Sin backlinks. |
| `SyV/foundation/model-landscape.md` | **Borrado** | Landscape de modelos con fecha 2026-03-18, anterior a la adopción de Z-Image Turbo (jun-2026); referencia `references/models.md` (ya borrado). Sin backlinks. |
| `SyV/foundation/skill-registry.md` | **Borrado** | Registro de dependencias de skills de Family A completa (incluye `project-manager`, `comfyui-character-gen` — ambos ya retirados según el doc de divergencia). Sin backlinks. |
| `SyV/foundation/hardware-profile.md` | **Movido** → `syv-harness/docs/hardware-profile-rtx5090.md` | Único archivo con datos reales de máquina (RTX 5090, 32GB VRAM, flags de lanzamiento). `comfy-divergence-decision-20260701.md:75,179` cita explícitamente esta ruta como "scaffold fantasma que no existe" — la referencia describe su ausencia, no una dependencia viva; se preserva por su contenido único, no por esa cita. |
| `SyV/.migration/migration-index.md` | **Borrado** | Instrucciones de migración de metadata YAML (tags→taxonomía, wikilinks) para workers del corpus Obsidian. Verificado: `alerta-spoiler*` (legacy) ya no aparece en contenido activo de `syv-docs/` (solo en tests/tools/docs que documentan el término legacy) → migración cerrada. Sin referencias vivas en el árbol. |
| `SyV/.migration/PENDIENTES-REVISION.md` | **Conservado intacto** | Decisiones de canon pendientes de revisión con kodex (identidades duplicadas, clasificación de `los-criptografos`, entidades sin ficha). Excluido explícitamente del dispatch. |
| `syv-harness/docs/comfy-divergence-decision-20260701.md` | **Marcado como ejecutado** (línea de estado al tope, sin mover) | Los 3 merges de contenido que reportaba (ver nota "Injertos aplicados" arriba) fueron completados por otro worker el 2026-07-02; junto con los injertos evaluables por este worker (retiros, migraciones de skill), el doc queda íntegramente ejecutado; se anota el estado en vez de borrar el registro de decisión. |

**Conflictos/dudas — ninguno.** Todos los candidatos tuvieron evidencia
concluyente (grep vacío + diff de contenido); nada quedó en zona gris.

Posteriormente se sumaron los teammates `syv-comfy`, `syv-diseno`,
`syv-frontend`, `syv-frontend-astro`, `syv-frontend-flutter` (ver `CHANGELOG.md`,
grupo `agent-team-syv`), `syv-resolver` y `syv-triage`, además de los
especialistas `syv-canon-*`, `syv-juez-*`, `syv-scout-*`, `syv-narrativa-prosa`.
