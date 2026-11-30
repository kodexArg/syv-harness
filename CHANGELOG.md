# Changelog

## [Unreleased]

- group: archive-cleanup
  priority: normal
  changes:
    - docs(README): reescrito como referencia pública y sin mantenimiento (bilingüe ES/EN): estructura, cómo reutilizar un skill/agente/comando, estado y licencias
    - fix(agents): descripción de syv-triage entrecomillada (YAML inválido)
    - docs(manifest): skills maplibre-* y agentes nuevos registrados; encabezado marcado como histórico
    - fix: rutas /home/kodex reemplazadas por ~ / Path.home() (SYV_ROOT); chat_id de Telegram parametrizado
    - chore: LICENSE MIT; gate de integridad en verde

- group: agent-team-syv
  priority: high
  commit: 60bdb44
  changes:
    - feat(commands): syv-orchestrator.md reescrito — mecánica endurecida portada de kdx-orchestrator (formación real de equipo TaskCreate/Agent/TaskUpdate/SendMessage/shutdown, escalera de stall, confianza asimétrica read/write, recon acotado, re-entrada con hard stops, señal ->), tabla de ruteo contexto→teammate, cierre estandarizado (gate + juez + changelog + syv-reporte)
    - feat(agents): 5 teammates nuevos sonnet — syv-comfy (dueño ComfyUI), syv-diseno (identidad visual), syv-frontend (coordinador) + especialistas syv-frontend-astro (Astro 6.4/Cloudflare, syv.kodexarg.com) y syv-frontend-flutter (Dart 3.12, capa de presentación)
    - docs(README): roster de 9 teammates

- group: etapa6-limpieza-raiz
  priority: normal
  commit: 0cf4b3b
  changes:
    - chore: borrados residuos huérfanos de la raíz SyV (references/ 9 archivos, foundation/ 4 archivos, .migration/migration-index.md) — evidencia por grep+diff; hardware-profile movido a docs/hardware-profile-rtx5090.md; PENDIENTES-REVISION.md conservado
    - docs: comfy-divergence-decision marcado ejecutado; MANIFEST Etapa 6 + corrección de la nota stale de injertos (aplicados 2026-07-02)
    - chore(subproyectos): cruft removido (worktrees huérfano en syv-pj-flutter, lock muerto en syv-design-system); AGENTS.md de syv-image-generation corregido en su propio repo (86b8cd4, local)
    - test: verificación completa en verde — gate de integridad, 3 selftests, YAML de los 5 agents nuevos, smoke del motor highlight-marks

- group: syv-highlight-marks
  priority: high
  commit: 6df6868
  changes:
    - refactor(commands): /syv-obsidian-highlight renombrado a /syv-highlight-marks; generalizado a cualquier <mark> (hex desconocido → paleta más cercana, mark pelado → severidad media, {nota} manda); motor renombrado en syv-docs/_tools (commit 0d29370 de syv-docs, ya pusheado allá)

- group: integrity-fix
  priority: high
  commit: add26a5
  changes:
    - fix(skills): name==dir reconciliado en 03-estilo-literario, 04-crear-diegesis, syv-design-system-x; dir syv-character-prompt renombrado a syv-personaje (+ cross-refs)
    - feat(scripts): check_harness_integrity.py — gate determinista (name/dir, YAML, descriptions, referencias, MANIFEST↔fs, agents sin fable), selftest + run real exit 0; 4 referencias colgantes resueltas con stubs explícitos
    - chore: cuarentena eliminada por orden de kodex (comfyui-lora-training, video-publisher); SyV/.agents/skills removido; MANIFEST Etapa 5 actualizado

- group: harness-modernization-agents
  priority: high
  commit: 3688508
  changes:
    - refactor(agents): 17 subagents migrados de mcp__obsidian-syv__* a mcp__markdown-vault-syv__* como vía primaria; descriptions con triggers proactivos; política sonnet-first (opus solo justificado: canon, narrativa, prosa, prompt-fixer); cero fable

- group: skills-descriptions-determinismo
  priority: high
  commit: 3688508
  changes:
    - feat(03-estilo-literario): scripts/check_negations.py — lint determinista Regla 6, selftest OK
    - feat(comfyui-api): scripts/run_workflow.py — encolar+polling condicionado+descarga, selftest OK
    - docs(skills): descriptions reescritas con triggers ES/EN y deslindes en 03-estilo-literario, 04-crear-diegesis, syv-character-prompt, syv-design-system-agnostic-version, syv-design-system-x, style-gallery, comfyui-api; referencias SSOT markdown-vault-syv reforzadas en 04-crear-diegesis, syv-character-prompt, syv-md-to-html

- group: doctrina-orquestacion
  priority: high
  commit: 3688508
  changes:
    - docs(commands): syv-orchestrator.md reescrito — lead fable, workers sonnet, Agent Teams + report-file contract, preflight markdown-vault-syv con HALT, cierre con syv-reporte; triggers en goal/syv-kodex-style/syv-obsidian-highlight; README con sección de doctrina

- group: etapa5-layout-cleanup
  priority: normal
  commit: 3688508
  changes:
    - feat(skills): migradas al harness comfyui-inventory, comfyui-prompt-interview, comfyui-research, comfyui-video-production, comfyui-voice-pipeline, video-assembly (desde SyV/.agents/skills, Family A); las 6 iteradas: español-first, triggers, contratos fantasma eliminados, sleep incondicional corregido en instance-management.md
    - feat(skills): injertos del doc de divergencia reconstruidos en comfyui-prompt-engineer (AnimateDiff, good/bad, PuLID), comfyui-video-pipeline (frame-count, Motion LoRAs), comfyui-workflow-builder (VRAM extendida)
    - docs(MANIFEST): Etapa 5 registrada; en SyV/.agents/skills quedan en cuarentena comfyui-lora-training y video-publisher (decisión de kodex pendiente)

- group: syv-reporte-hardening
  priority: high
  commit: a1aec02
  changes:
    - feat(syv-reporte): new scripts/check_drift_tokens.py gate (selftest + real run)
    - docs(syv-reporte): SKILL.md gate note (Spanish)
    - refactor(syv-reporte): template tokens normalized byte-exact to syv-design-system SSOT (7 minified values fixed after gate caught them)

- group: comfy-divergence-documentation
  priority: normal
  commit: 11217a1
  changes:
    - docs(syv-harness): add docs/comfy-divergence-decision-20260701.md (read-only per-skill merge recommendations for kodex's decision)
