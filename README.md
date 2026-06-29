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
├── commands/            4 slash-commands (goal, syv-orchestrator, syv-kodex-style, syv-obsidian-highlight)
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

## Estado

- **Etapa 1 — consolidar:** ✅ skills + agents + commands en este repo.
- **Etapa 2 — montar en la raíz:** ✅ symlinks `.claude/{skills,agents,commands}` → `../syv-harness/*`.
- **Etapa 3 — quitar de los sub-repos:** ✅ submódulos `.agents/harness` y `.claude/skills` eliminados (commits locales).
- **Etapa 4 — mejora continua de agentes:** pendiente.

Ver `MANIFEST.md` para el detalle de orígenes.
