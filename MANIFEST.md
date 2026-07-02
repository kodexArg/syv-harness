# SyV Harness — MANIFEST de consolidación

Origen de cada artefacto consolidado en el harness.

> **Estado: migración completa.** Las Etapas 1–3 están ejecutadas y pusheadas.
> Cada proyecto consume el harness vía submódulo `.agents/harness/` + symlinks en
> `.claude/`; los originales fueron removidos de los proyectos y los repos están
> tagueados `harness-migration`. Esta tabla queda como registro histórico de
> dónde vino cada skill/agente. Pendiente solo la Etapa 4 (mejora continua).

## Skills (19) → `skills/<name>/`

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

**Nota:** `syv-design-system-agnostic-version` existe también en
`SyV/syv-pj-api/vendor/syv-pj/` — pero eso es un **submódulo git** (`kodexArg/syv-pj`),
NO una copia manual. NO se consolidó desde ahí ni se tocó ese submódulo.

## Subagents (17) → `agents/<name>.md`

Fuente canónica única: `syv-docs/.claude/agents/` (repo `syv-docs.git`, el SSOT
del universo). Los 17 son byte-idénticos a syv-docs standalone.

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
