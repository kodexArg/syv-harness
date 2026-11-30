---
name: kdx-comfyui-telegram
description: Usar al encolar workflows de ComfyUI, aplicar cambios de prompt/LoRA, pollear el estado con loops y mandar resultados a Telegram vía kdx-send-to-telegram.
---

# kdx-comfyui-telegram — ComfyUI → Telegram

Correr workflows de ComfyUI, aplicar cambios (prompts, pesos, LoRAs),
monitorear ejecución con loops (nunca `sleep` ciego sin condición de
salida) y mandar resultados a Telegram.

## 1. Verificar ComfyUI y el MCP

```bash
~/SyV/syv-harness/skills/comfyui/scripts/comfyctl status
~/SyV/syv-harness/skills/comfyui/scripts/comfyctl mcp-check   # obligatorio antes de tools MCP
```

## 2. Cargar y preparar el workflow

```bash
ls -la ~/ComfyUI/user/default/workflows/    # o el root detectado por comfyctl find
```
Traé el workflow en **formato API** (referencias compactas) vía el tool MCP
`get_workflow` (`format: "api"`) si el MCP está vivo, o leyendo el `.json`
directo desde `syv-image-generation/workflows/`.

## 3. Modificar nodos de prompt y LoRA

- **Prompt**: nodos `CLIPTextEncode` / `PrimitiveStringMultiline` (revisar
  IDs en el workflow cargado).
- **LoRA**: nodos `LoraLoader`. Togglear `_meta.mode` (`0`=Always,
  `4`=Bypass). Setear `lora_name` y `strength_model` — chequear
  `docs/z-image-turbo.md` de `syv-image-generation` para triggers y rangos.

## 4. Encolar y pollear con loops

1. Encolar (`enqueue_workflow` MCP o `POST /prompt` directo) → `prompt_id`.
2. **Nunca** `sleep` ni timers ciegos en el contexto del agente. Loop de
   polling condicional:
   ```bash
   prompt_id="<PROMPT_ID>"
   while true; do
     res=$(curl -s "http://127.0.0.1:8188/history/$prompt_id")
     if [ "$res" != "{}" ] && [ -n "$res" ]; then echo "$res"; break; fi
     sleep 2
   done
   ```
   (el `sleep 2` interno del loop es polling normal, no una pausa ciega del
   agente — la condición de salida es real).
3. Al completar, parsear el JSON del historial: filename en
   `outputs -> <NodeId> -> images -> [0] -> filename`.

## 5. Entregar

**Si es un personaje/imagen SyV**: primero copiar a
`~/SyV/syv-image-generation/prompts/inbox/<slug>/preview.png` (SSOT de
imágenes) con `entry.md` (ver AGENTS.md del repo) — recién después mandar a
Telegram.

**Envío a Telegram** — `@KdxHQBot` (reportes) o `@KdxTuringBot` (logs), vía
`kdx-send-to-telegram`:
```bash
TOKEN=...   # token del bot, leído de un archivo de entorno fuera del repo; nunca se commitea
CHAT_ID=... # id del chat destino
API="https://api.telegram.org/bot${TOKEN}"
curl -s -F chat_id="$CHAT_ID" -F caption="Descripción de la imagen generada" \
  -F photo=@<ruta_al_archivo> "$API/sendPhoto"
```
Verificar que la respuesta traiga `ok: true`.
