---
name: comfyui-api
description: >
  Encolá un workflow ComfyUI en formato API, esperá a que termine (polling
  condicionado, con timeout) y bajá la(s) imagen(es) resultante(s) — todo con
  un solo script determinista, sin curl manual. Usar cuando el pedido es
  "corré este workflow", "encolá esto en comfy", "generá con este JSON",
  "mandá este prompt a comfyui y traeme el resultado", o cuando falla el MCP
  y hace falta hablarle a la API REST directo. Cubre también diagnóstico de
  servidor (`/system_stats`) y cancelación/liberación de VRAM. NO cubre
  arrancar/parar el servidor (ver skill `comfyui`) ni redactar el prompt en sí
  (ver `comfyui-prompt-engineer` / `comfyui-generate-character`).
---

# comfyui-api — API REST directa de ComfyUI

Complementa al skill `comfyui` (que resuelve el root y el ciclo de vida del
servidor): este skill cubre el **contrato HTTP** para encolar, pollear y
recuperar resultados.

## Script determinista (preferido sobre curl manual)

```bash
python3 ~/Dev/SyV/syv-harness/skills/comfyui-api/scripts/run_workflow.py \
  WORKFLOW.json --url http://127.0.0.1:8188 --timeout 900 --interval 5 \
  --out-dir ~/Dev/SyV/syv-image-generation/prompts/inbox/<slug>/
```

Hace las 4 cosas en un solo paso: health-check, `POST /prompt`, loop de
polling **condicionado y con timeout** (nunca `sleep` ciego — cada iteración
chequea `/history/<id>` y sale por completado, error o timeout), y descarga
de cada imagen de salida vía `/view`. Devuelve JSON `{prompt_id, files}` por
stdout. Exit codes: `0` ok · `1` args/archivo inválido · `2` server
inalcanzable · `3` error de ejecución reportado por ComfyUI · `4` timeout.

Preferí este script sobre armar curl a mano — ya contempla el caso de
servidor caído, workflow inválido y timeout largo (video puede tardar
15-30 min, default `--timeout 900`).

## Configuración

- **URL por defecto**: `http://127.0.0.1:8188` (usar `comfyctl url` del
  skill `comfyui` para confirmar el puerto real).
- **Timeout**: 30s para llamadas de API; sin timeout fijo para el polling de
  generación (usar loop condicional, nunca `sleep` ciego).

## Operaciones

### Estado del servidor
```bash
curl http://127.0.0.1:8188/system_stats
```
Campos clave: `system.os`, `system.comfyui_version`, `devices[0].name`,
`devices[0].vram_total`, `devices[0].vram_free`.

### Encolar un workflow
```bash
curl -X POST http://127.0.0.1:8188/prompt \
  -H "Content-Type: application/json" \
  -d '{"prompt": WORKFLOW_JSON, "client_id": "syv-agent"}'
```
`WORKFLOW_JSON` es un dict con nodos por id string. Los inputs conectados
referencian otros nodos como `["{node_id}", {output_index}]`.

Respuesta: `{"prompt_id": "abc-123", "number": 1}`.

### Poll hasta completar
```bash
curl http://127.0.0.1:8188/history/abc-123
```
Incompleto → `{}`. Completo → incluye `outputs` con `images: [{filename,
subfolder, type}]` y `status.completed`.

**Estrategia de polling**: loop condicional cada ~5s, nunca timer ciego.
Avisar si pasan 10 minutos (video puede tardar 15-30 min).

### Recuperar imagen
```bash
curl "http://127.0.0.1:8188/view?filename=X.png&subfolder=&type=output" -o output.png
```

### Subir imagen de referencia
```bash
curl -X POST http://127.0.0.1:8188/upload/image \
  -F "image=@reference.png" -F "subfolder=input" -F "type=input"
```

### Cancelar / liberar VRAM
```bash
curl -X POST http://127.0.0.1:8188/interrupt
curl -X POST http://127.0.0.1:8188/free -H "Content-Type: application/json" -d '{"unload_models": true}'
```

## Errores comunes

| Error | Causa | Acción |
|-------|-------|--------|
| Connection refused | ComfyUI no está corriendo | `comfyctl start` (skill `comfyui`) |
| 400 Bad Request | Workflow JSON inválido | Validar conexiones/índices |
| 500 Internal Error | Crash de ComfyUI | Ver `comfyui-troubleshooter` |
| Timeout sin respuesta | Servidor sobrecargado | Esperar y reintentar una vez |

## Dónde entregar en SyV

Para generación de personajes SyV, la imagen final va a
`~/Dev/SyV/syv-image-generation/prompts/inbox/<slug>/preview.png` — este
skill solo cubre el transporte HTTP, no la entrega.
