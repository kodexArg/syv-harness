# SyV Harness — MANIFEST de consolidación (Etapa 1)

Origen de cada artefacto consolidado. Esta tabla es la fuente de verdad para la
**Etapa 2** (quitar los skills/agentes de los proyectos donde estaban).

> Consolidación = **copia** desde los orígenes. Los originales **siguen en su
> lugar** hasta la Etapa 2. Nada se movió ni borró todavía.

## Skills (19) → `skills/<name>/`

| Skill | Origen |
|---|---|
| `comfyui` | `SyV/.agents/skills/comfyui` |
| `syv-md-to-html` | `SyV/.agents/skills/syv-md-to-html` |
| `syv-personaje` | `SyV/.agents/skills/syv-personaje` |
| `syv-reporte` | `SyV/.agents/skills/syv-reporte` |
| `style-gallery` | `SyV/syv-image-prompts/.agents/skills/style-gallery` |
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
NO una copia manual. NO se consolida desde ahí y NO se toca en Etapa 2.

## Subagents canónicos (12) → `agents/<name>.md`

Idénticos byte-a-byte entre `syv-docs/.claude/agents/` y
`syv-frontend/syv-docs/.claude/agents/`. Una sola fuente canónica:

`syv-canon-codex`, `syv-canon-credos`, `syv-canon-cronologia`,
`syv-canon-facciones`, `syv-canon-hitos`, `syv-juez-de-codigo`,
`syv-juez-obsidian`, `syv-juez-reglas`, `syv-prompt-fixer`,
`syv-scout-filesystem`, `syv-scout-internet`, `syv-scout-mermaid`.

Origen (idéntico en ambos): `syv-docs/.claude/agents/` y
`syv-frontend/syv-docs/.claude/agents/`.

## Subagents DIVERGENTES (5) → `agents/_divergent/{docs,frontend}/<name>.md`

Estos **difieren** entre los dos repos. Se preservan **ambas variantes** para
fusión consciente en la **Etapa 4** (mejora continua). NO elegir fuente todavía.

| Subagente | `docs/` (repo `syv-docs.git`) | `frontend/` (repo `syv-frontend.git`) |
|---|---|---|
| `syv-canon.md` | conservado | conservado |
| `syv-narrativa.md` | conservado | conservado |
| `syv-narrativa-prosa.md` | conservado | conservado |
| `syv-personajes.md` | conservado | conservado |
| `syv-scout.md` | conservado | conservado |

## Pendiente Etapa 2 (NO ejecutado aún)

Quitar de cada proyecto su `.agents/skills`, `.claude/skills`, `_skills`, `_x`,
y `.claude/agents` correspondiente; cablear cada proyecto a este harness;
commit + push + tag por repo.
