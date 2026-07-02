---
name: comfyui-api
description: Conectate a una instancia de ComfyUI corriendo, encolá workflows, monitoreá la ejecución y recuperá resultados vía la API REST directa. Usar cuando ejecutás workflows de ComfyUI o chequeás el estado del servidor sin pasar por el MCP.
---

# comfyui-api — API REST directa de ComfyUI

Complementa al skill `comfyui` (que resuelve el root y el ciclo de vida del
servidor): este skill cubre el **contrato HTTP** para encolar, pollear y
recuperar resultados.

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
