---
name: comfyui
description: >
  Controla cualquier instalación de ComfyUI (start/stop/status/restart, cola,
  workflows, modelos, imágenes). Verificación de vida del MCP OBLIGATORIA antes
  de usar tools de comfyui-mcp. Path-agnostic — detecta el root dinámicamente
  desde CWD, env o ubicaciones comunes; nunca hardcodea rutas. Usar para
  "arrancá comfy", "estado de comfy", "pará comfyui", "¿el mcp de comfy está
  vivo?", "generá con comfy", "cola de comfy", "cargá un workflow en comfy".
---

# comfyui — control global de ComfyUI

Este skill le permite a cualquier agente gestionar **una o más instancias de
ComfyUI** y su integración **comfyui-mcp** **desde cualquier working
directory**, sin asumir rutas fijas.

**Reglas centrales**
- **Siempre detectá primero.** Nunca hardcodees rutas como `/home/kodex/ComfyUI`.
- **El chequeo de salud del MCP es OBLIGATORIO** antes de invocar cualquier
  tool MCP de comfyui vía `search_tool` / `use_tool`.
- Preferí los tools MCP cuando estén conectados. Si no, caé a la API HTTP
  directa + `comfyctl`.
- El skill funciona incluso si el servidor comfyui-mcp **no** está registrado
  todavía (funcionalidad completa vía HTTP + scripts).
- **SSOT de salida en el ecosistema SyV:** imágenes, prompts y workflows
  generados para *Subordinación y Valor* viven SIEMPRE en
  `~/Dev/SyV/syv-image-generation/` (ver su `AGENTS.md`). Este skill controla
  el **servidor**; no decide dónde se guardan los artefactos SyV.

## 1. Localizar el root de ComfyUI (siempre primero)

```bash
# Desde el skill
python3 ~/Dev/SyV/syv-harness/skills/comfyui/scripts/find_comfy.py --json
# o el wrapper cómodo
~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl find
```

Orden de detección (sin hardcodear):
1. Variables de entorno `$COMFYUI_PATH` / `$COMFYUI_DIR` / `$COMFYUI_ROOT`
2. Subir desde el working directory actual (o `$PWD`)
3. Ubicaciones conocidas (`~/ComfyUI`, `~/comfyui`, `~/.local/share/ComfyUI`,
   `/opt/ComfyUI`, etc.)
4. El primer match válido gana. Escribe `~/.config/comfyui/last_root`.

Con el root detectado, todos los comandos siguientes usan rutas absolutas
derivadas de él. También podés `export COMFYUI_PATH=...` para el resto de la
sesión.

## 2. Ciclo de vida: start / stop / status / restart

Usá el script de control (es la única fuente de verdad de este skill):

```bash
# Estado completo (proceso + HTTP + cola + cantidad de modelos)
~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl status

# Arrancar (defaults sensatos + sin auto-launch de browser)
~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl start --listen 0.0.0.0 --port 8188 --enable-manager

# O con args extra pasados a main.py
~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl start -- --highvram

# Parar (TERM gracioso, luego KILL; solo procesos cuyo cwd matchea el root)
~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl stop

# Reiniciar
~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl restart

# Solo la URL
~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl url
```

**Flags recomendados al arrancar** (el script ya agrega `--disable-auto-launch`):
- `--listen 0.0.0.0` para acceso remoto/browser (si no, `127.0.0.1`)
- `--port 8188`
- `--enable-manager` (ComfyUI-Manager)
- `--preview-method auto` o `latent2rgb`

El script:
- Usa `$ROOT/.venv/bin/python3` cuando existe (muy común con uv).
- Loguea a `$ROOT/user/comfyui.log`.
- Escribe un pid file best-effort.
- Poll de HTTP en loop (nunca `sleep` fijo sin condición) hasta que el
  health check responde.

Después de arrancar: `status` o poll de `curl http://127.0.0.1:8188/system_stats`.

## 3. Chequeo de vida del MCP — OBLIGATORIO

Antes de hacer `search_tool({query: "..."})` buscando tools de comfy **o**
`use_tool`, tenés que ejecutar y reportar el chequeo de vida del MCP.

```bash
~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl mcp-check
```

Qué cubre:

1. **Visibilidad de proceso** — busca `node ...comfyui-mcp...`, `npx.*comfyui-mcp`, etc.
2. **Tools visibles para el agente** (la señal real). Ejecutá en la sesión:
   - `search_tool({ query: "comfyui" })`
   - `search_tool({ query: "generate-image" })`
   - `search_tool({ query: "health-check" })`
   - `search_tool({ query: "queue" })`
   - `search_tool({ query: "workflow" })`

   Si aparece algún tool con "comfy" en el nombre, o server "comfyui", o
   nombres como `generate-image`, `generate-conditioned`, `health-check`,
   `workflow-*`, `node-*`, `image-management`, `process-control` →
   **el MCP está vivo**. Llamalos directo con `use_tool`.
3. **Prerequisito HTTP de ComfyUI** (el MCP habla con el servidor).

Si los tools NO aparecen: el servidor comfyui-mcp no está registrado en la
config del host. Mostrá el snippet de registro (el propio `mcp-check` lo
imprime) y seguí con API directa + comfyctl (perfectamente funcional).

## 4. Control HTTP/API directo (siempre funciona)

Base URL tras la detección: `http://127.0.0.1:${PORT}` (default 8188).

Endpoints útiles (`curl` o Python `requests`/`urllib`):

- `GET /` — la UI está arriba
- `GET /system_stats`
- `GET /queue`, `GET /history`
- `GET /object_info` (todos los node types, 700+)
- `POST /prompt` con body `{"prompt": <workflow dict>, "client_id": "..."}`
- `POST /upload/image` (multipart)
- `GET /view?filename=...&type=output`

```bash
curl -s http://127.0.0.1:8188/system_stats | python3 -m json.tool
```

## 5. Usar tools de comfyui-mcp cuando están conectados

Con las búsquedas del punto 3 exitosas, tenés ~89 tools de alta calidad.
Los más potentes:

**Generación:** `generate-image`, `generate-conditioned`, `generate-audio`
**Operaciones:** cola/historial, `health-check`, `diagnostics`,
`image-management`, `workflow-executor`, `workflow-validator`
**Nodos y modelos:** node-management, model-resolver + Civitai, `manager-config`

```js
// primero verificar
search_tool({ query: "generate-image" })
// después, con el tool_name exacto devuelto
use_tool({ tool_name: "generate-image", tool_input: { prompt: "..." } })
```

## 6. Automatización de browser (chrome-devtools MCP)

- `chrome-devtools__navigate_page` url="http://127.0.0.1:8188"
- `chrome-devtools__take_snapshot` (uids de Run, prompts, selectores de modelo,
  badge de cola, alertas de error)
- `chrome-devtools__click` sobre el uid de "Run"
- `chrome-devtools__take_screenshot`

## 7. Flujos comunes

**"arrancá comfyui"**: find → status → si no corre, `start --listen 0.0.0.0
--enable-manager` → poll de status hasta OK → `mcp-check` + probes →
reportar URL + resultado de vida del MCP.

**"estado de comfy"**: `comfyctl status` + curl rápido + probe MCP opcional.

**"parar/matar comfy"**: `comfyctl stop` (seguro, scoped al root detectado).

**"generá una imagen de X con comfy"**: si hay tools MCP visibles tras
mcp-check → usar `generate-image`. Si no: elegir checkpoint de
`models/checkpoints`, armar/cargar un workflow mínimo txt2img, `POST /prompt`,
seguir `/queue` + `/history` en loop (nunca `sleep` sin condición de salida),
reportar filenames de salida. Para retratos SyV, delegar el prompt/flujo a
`comfyui-generate-character` y entregar en `syv-image-generation`.

## 8. Troubleshooting

- Múltiples ComfyUI: la detección prioriza la ancestría del CWD. Forzá con
  `export COMFYUI_PATH=...`.
- Sin `.venv`: el ctl cae a `python3` global; puede requerir
  `uv pip install -r requirements.txt`.
- Puerto ocupado: `--port 8189` + `export COMFYUI_PORT=8189`.
- Logs: `comfyctl logs` o `tail -f "$ROOT/user/comfyui.log"`.

## 9. Archivos de este skill

```
syv-harness/skills/comfyui/
├── SKILL.md
└── scripts/
    ├── find_comfy.py     # detector robusto (solo stdlib)
    └── comfyctl          # start|stop|status|restart|mcp-check|url|logs|find
```

## 10. Registrar el MCP (una vez, para tools ricos)

Ver la salida de `comfyctl mcp-check`. Registro típico:

```json
{
  "mcpServers": {
    "comfyui": {
      "command": "npx",
      "args": ["-y", "comfyui-mcp"],
      "env": { "CIVITAI_API_TOKEN": "" }
    }
  }
}
```

Tras agregarlo, reiniciar/recargar el host del agente para que los tools
aparezcan en futuros `search_tool`.
