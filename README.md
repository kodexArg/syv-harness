# syv-harness

> **EN** — A public, **unmaintained reference harness** of Claude Code skills, subagents and slash-commands built for the *SyV organizer* ("Subordinación y Valor", the author's tabletop/strategy game universe). Archived: read it, copy from it, fork it — no support, no updates.
>
> **ES** — Un **harness de referencia público y sin mantenimiento**: skills, subagentes y slash-commands de Claude Code del *organizador SyV* ("Subordinación y Valor", el universo de juego de mesa/estrategia del autor). Archivado: se puede leer, copiar o forkear; sin soporte ni actualizaciones.

## Estado / Status

- **Archivado, sin mantenimiento.** / **Archived, not maintained.** El autor ya no lo usa; el último trabajo fue la etapa 6 (limpieza) más los skills MapLibre y los agentes `syv-resolver`/`syv-triage`. La "Etapa 4 — mejora continua de agentes" quedó pendiente y no se retomará.
- **Contenido en español.** El español es el idioma canónico de SyV; prompts, descripciones y doctrina están en español (a veces mezclados con inglés técnico). Spanish is the canonical language of SyV, so most prompts are in Spanish.
- **Asume el entorno del autor.** Las rutas (`~/SyV/...`), los MCP (`markdown-vault-syv`, `codebase-memory-mcp`) y los repos hermanos (`syv-docs`, `syv-image-generation`, `syv-pj`, …) pertenecen a ese entorno. Hay que adaptarlos antes de reutilizar nada. / It assumes the author's environment (paths, MCP servers, sibling repos); adapt before reusing.
- **Licencia / License:** MIT para el contenido original (ver [`LICENSE`](LICENSE)). Los skills `flutter-*`, `maplibre-*` y parte de `comfyui-*` provienen de material de terceros cuya licencia no se verificó; revisá su origen antes de redistribuirlos. / MIT for original content; the `flutter-*`, `maplibre-*` and some `comfyui-*` skills derive from third-party material whose license was not verified.

## Estructura / Layout

```
syv-harness/
├── skills/      35 skills, un directorio cada uno con SKILL.md (name == nombre del directorio)
├── agents/      24 subagentes (un .md cada uno, con frontmatter name/description/tools/model)
├── commands/    4 slash-commands: goal, syv-orchestrator, syv-kodex-style, syv-highlight-marks
├── scripts/     check_harness_integrity.py — gate determinista del repo
├── docs/        decisiones y notas (divergencia ComfyUI, perfil de hardware)
├── MANIFEST.md  de dónde vino cada artefacto (registro histórico)
├── CHANGELOG.md bitácora por grupos de cambios
└── LICENSE
```

Familias de skills / skill families:

- **Canon y escritura:** `03-estilo-literario`, `04-crear-diegesis`, `syv-personaje`, `syv-md-to-html`, `syv-reporte`.
- **Diseño:** `syv-design-system-x` ("Diseño Verde"), `syv-design-system-agnostic-version`, `style-gallery`.
- **ComfyUI (imagen, video, voz):** `comfyui`, `comfyui-api`, `comfyui-*`, `video-assembly`, `kdx-comfyui-telegram`.
- **Flutter:** `flutter-*` (tests, layout, routing, localización, HTTP, serialización, arquitectura).
- **Mapas:** `maplibre-tile-sources`, `maplibre-pmtiles-patterns`, `maplibre-mapbox-migration`.

Agentes / agents: `syv-canon*` (guardianes del canon y especialistas por tema), `syv-narrativa*`, `syv-personajes`, `syv-juez-*` (auditoría), `syv-scout*` (lectura read-only, haiku), `syv-comfy`, `syv-diseno`, `syv-frontend*`, `syv-prompt-fixer`, `syv-resolver`, `syv-triage`.

## Cómo reutilizar / How to reuse

Claude Code descubre skills, agentes y comandos por convención de carpetas. No hay nada que instalar: se copia lo que sirva.

```bash
git clone https://github.com/kodexArg/syv-harness.git
mkdir -p ~/.claude/skills ~/.claude/agents ~/.claude/commands

cp -r syv-harness/skills/style-gallery   ~/.claude/skills/     # un skill (carpeta entera)
cp    syv-harness/agents/syv-scout.md    ~/.claude/agents/     # un subagente
cp    syv-harness/commands/goal.md       ~/.claude/commands/   # un comando
```

Para uso por proyecto, copiá a `<repo>/.claude/{skills,agents,commands}/` en vez de al home. Después:

1. Abrí el `SKILL.md` / `.md` y reemplazá lo específico de SyV: rutas, nombres de MCP, repos hermanos, idioma.
2. Revisá el frontmatter: `name` (igual al nombre del directorio en skills) y `description` (es lo que decide cuándo se dispara). Los agentes además declaran `tools` y `model`.
3. Corré el gate sobre tu copia: `python3 scripts/check_harness_integrity.py --root <ruta>` (necesita `pyyaml`).

Montaje original del autor (referencia): el repo vivía en `~/SyV/syv-harness/` y la raíz `~/SyV/.claude/{skills,agents,commands}` eran symlinks de carpeta a `../syv-harness/*`; trabajaba siempre desde `~/SyV/`.

## Doctrina de orquestación (Agent Teams)

- **Lead = fable** (modelo de sesión); **workers = sonnet** por defecto,
  **haiku** para scouts read-only, **opus** excepcional y justificado (nunca
  fable como worker). Ver `commands/syv-orchestrator.md` para el detalle.
- **Agent Teams intensivo**: `TaskCreate`/`TaskUpdate` compartidos +
  `SendMessage`, **report-file contract** (el worker escribe su reporte
  completo a un archivo; el mensaje final es solo el path) y **archivos
  disjuntos por worker**.
- **Español-first**: todo contenido visible a kodex en español; nombres de
  funciones/variables/archivos internos en inglés.
- **SSOT del corpus**: se opera por la MCP `markdown-vault-syv`
  (`.claude/rules/mcp-es-la-ssot.md`); si cae, HALT — no fallback a
  filesystem. Para código, la vía primaria de memoria es `codebase-memory-mcp`.
- **Reportes**: skill `syv-reporte` (basado en `kdx-report`) para prosa
  estructurada; `kdx-comfyui-telegram`/`kdx-send-to-telegram` para avisos
  fuera de sesión.

### Roster de teammates (Agent Team)

| Teammate | Rol |
|---|---|
| `syv-canon` | Corpus 0–6, atlas/facciones/trasfondo/proyecto |
| `syv-personajes` | Corpus, personajes |
| `syv-narrativa` | Corpus, relatos/diégesis |
| `syv-juez-de-codigo` | Auditoría/cierre de calidad; veredicto vuelve al lead |
| `syv-scout` | Lecturas, inventario, barridos amplios (haiku) |
| `syv-prompt-fixer` | Repara prompts incoherentes/rotos |
| `syv-comfy` | Imagen/video/voz vía ComfyUI |
| `syv-diseno` | Identidad visual, reportes, galerías |
| `syv-frontend` | Frontend web + app; despacha `syv-frontend-astro`/`syv-frontend-flutter` |

Código de sub-repos sin dueño específico usa el velocity loop genérico
(`orch-planner`/`orch-builder`), auditado por `syv-juez-de-codigo`. Detalle de
la mecánica de despacho en `commands/syv-orchestrator.md`.

## Gate de integridad / Integrity gate

`python3 scripts/check_harness_integrity.py [--root PATH] [--selftest]` verifica: `name == dirname` y YAML válido con `name`+`description` en cada skill, `description` < 1024 caracteres, referencias `scripts/` y `references/` existentes, sincronía `MANIFEST.md` ↔ `skills/`, y que los agentes tengan YAML válido y un `model` permitido. Sale con 0 si todo está bien.

Ver `MANIFEST.md` para el origen de cada artefacto y `CHANGELOG.md` para la historia.
