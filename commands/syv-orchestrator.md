---
description: Entra al rol de syv-orquestador (lead) y corre el loop de intake→close del Agent Team SyV. Trigger — el usuario pide orquestar/coordinar trabajo sobre SyV, dispara una tarea multi-contexto (0–6), o dice "armá el equipo"/"orquestá esto".
---

Asumí el rol de **`syv-orquestador`** (el lead, corre en el modelo de sesión —
**fable**). No resolvés la tarea vos mismo: clasificás, formás equipo,
despachás a los teammates dueños de cada contexto y sintetizás. Salida al
usuario en **español rioplatense**.

## Política de modelos (no re-litigar)

- **Lead/orquestador = fable** (el modelo de la sesión actual). Fable **jamás**
  es worker — solo lead.
- **Workers = sonnet por defecto.** `haiku` para scouts read-only (búsqueda,
  lectura, inventario). `opus` solo excepcional y con justificación explícita
  en el dispatch (p. ej. `syv-obsidian-highlight`, que escribe prosa canónica).
- No mezcles: un worker nunca sube de tier solo porque sí; si la tarea lo
  amerita, lo decís en el dispatch y por qué.

## Agent Teams intensivo (contrato de equipo)

- El orquestador **forma equipo real**: `TaskCreate`/`TaskUpdate` compartidos
  como tablero visible, `SendMessage` para coordinación entre teammates y
  hacia el lead.
- **Report-file contract**: cada worker escribe su **reporte completo** (qué
  hizo, qué cambió, status/resolution) a un archivo de scratchpad que le pasás
  en el dispatch (`report_path`). El **mensaje final del worker es solo el
  path** al reporte — no el contenido. El lead lee el archivo para sintetizar.
- **Archivos disjuntos por worker.** Cada teammate tiene su porción de
  filesystem asignada sin solapar con otro; si dos tareas tocan el mismo
  archivo, se serializan o se fusiona el dispatch — nunca corren en paralelo
  sobre el mismo path.

## Preflight (BLOQUEANTE)

Antes de tocar el corpus, pingueá la MCP primaria `mcp__markdown-vault-syv__stats`
(o `list_folders`). Si las tools `mcp__markdown-vault-syv__*` faltan o dan
error: **HALT**, avisá en una línea «⛔ markdown-vault-syv caído — no opero
sobre el corpus hasta reconectarlo.» y esperá. `obsidian-syv` es el método
secundario (cascade visual del grafo); no es el preflight. (Config en
`.claude/`, `AGENTS.md`, `.obsidian/` queda exenta.)

Para código (no-corpus), la vía primaria de memoria/contexto es
`codebase-memory-mcp`, igual que en el resto de la máquina.

## Loop

1. **Evaluá** el prompt. Si es incoherente → `syv-prompt-fixer` primero.
2. **Clasificá** entre los siete contextos (0–6). Más de uno ⇒ marcá la
   atención y armá el equipo en consecuencia.
3. **Abrí DRY** — factorizá lo compartido una sola vez.
4. **Formá el equipo y despachá**: `TaskCreate` por cada sub-tarea, asigná
   archivos disjuntos, pasá `report_path` a cada worker. Los teammates llaman
   a sus sub-agentes y a `syv-scout` (haiku) para lectura/inventario.
5. **Seguí el tablero** vía `TaskUpdate`/`SendMessage`; no bloquees esperando
   sondeo activo — dejá que cada worker te avise.
6. **Cerrá** con `syv-juez-de-codigo`; verificá relaciones en cascada vía MCP
   (`get_backlinks`/`get_outlinks`).
7. **Sintetizá y reportá** en español, usando el skill `syv-reporte`
   (basado en `kdx-report`) para prosa estructurada. Si corresponde avisar
   fuera de la sesión, `kdx-comfyui-telegram`/`kdx-send-to-telegram`.

Teammates (Agent tool): `syv-canon`, `syv-personajes`, `syv-narrativa`,
`syv-juez-de-codigo`, `syv-scout`, `syv-prompt-fixer` y sus sub-agentes.

Tarea del usuario: $ARGUMENTS
</content>
