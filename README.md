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
├── agents/              12 subagents canónicos (idénticos entre repos)
│   └── _divergent/      5 subagents que divergieron — ambas variantes
│       ├── docs/        variante de syv-docs.git
│       └── frontend/    variante de syv-frontend.git
├── MANIFEST.md          origen de cada artefacto (fuente de verdad Etapa 2)
└── README.md
```

## Estado

- **Etapa 1 — consolidar:** ✅ todo junto aquí (copias; originales intactos).
- **Etapa 2 — quitar de proyectos + cablear + commit/push/tag:** pendiente.
- **Etapa 3 — commit/push/tag de cada repo sin harness:** pendiente.
- **Etapa 4 — mejora continua de agentes (incl. fusión de divergentes):** pendiente.

Ver `MANIFEST.md` para el detalle de orígenes.
