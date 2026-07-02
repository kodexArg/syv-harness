# syv-harness

Harness **privado** de skills y subagents compartidos del organizador **SyV**.

Fuente única (SSOT) de todos los skills y agentes de los proyectos internos de
SyV. Pensado para compartir **hacia adentro** de SyV únicamente — nunca se
expone al harness global de la máquina (`~/.agents/skills`) ni a otros
proyectos fuera de `~/Dev/SyV`.

## Estructura

```
syv-harness/
├── skills/              19 skills consolidados (nombre plano, sin colisión)
├── agents/              17 subagents canónicos (divergentes ya fusionados)
├── commands/            4 slash-commands (goal, syv-orchestrator, syv-kodex-style, syv-highlight-marks)
├── MANIFEST.md          origen de cada artefacto
└── README.md
```

## Modelo de montaje — PATH ÚNICO en la raíz de SyV

El harness es la **fuente real** (git-tracked) pero ya **no se monta por
proyecto** vía submódulo. El **único punto de montaje** es la raíz
`~/Dev/SyV/.claude`, que expone todo el harness con tres symlinks de carpeta:

```
~/Dev/SyV/.claude/skills   -> ../syv-harness/skills
~/Dev/SyV/.claude/agents   -> ../syv-harness/agents
~/Dev/SyV/.claude/commands -> ../syv-harness/commands
```

Se trabaja **desde la raíz** `~/Dev/SyV/`: ahí están disponibles todos los
skills/agents/commands de todos los sub-proyectos. Los sub-repos ya **no** llevan
`.agents/harness` ni `.claude/skills` propios. Lo único que conservan bajo
`.claude/` es lo que les pertenece: `rules/` (ADRs, nunca consolidados),
`settings*.json` y locks/worktrees locales.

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

## Estado

- **Etapa 1 — consolidar:** ✅ skills + agents + commands en este repo.
- **Etapa 2 — montar en la raíz:** ✅ symlinks `.claude/{skills,agents,commands}` → `../syv-harness/*`.
- **Etapa 3 — quitar de los sub-repos:** ✅ submódulos `.agents/harness` y `.claude/skills` eliminados (commits locales).
- **Etapa 4 — mejora continua de agentes:** pendiente.

Ver `MANIFEST.md` para el detalle de orígenes.
