---
name: comfyui-inventory
description: >
  Descubrí qué modelos, LoRAs, custom nodes y capacidades tiene instaladas
  la ComfyUI real de esta máquina, online (vía API) u offline (escaneo de
  directorios), sin depender de ningún caché fantasma. Usar antes de armar un
  workflow nuevo cuando hace falta confirmar "¿qué checkpoints/LoRAs hay
  disponibles?", "¿está instalado tal custom node?", "¿cuánta VRAM libre
  tengo ahora?", "listame los modelos de comfy", "check inventory before
  generating". NO cubre arrancar/parar el servidor (skill `comfyui`) ni
  encolar workflows (`comfyui-api`).
---

# comfyui-inventory — inventario real de ComfyUI

Descubre qué está instalado en la instancia de ComfyUI y lo reporta para
validar workflows antes de encolarlos. Complementa a `comfyui-workflow-builder`
(que arma el JSON) y a `comfyui` (que resuelve el root/ciclo de vida vía
`comfyctl`).

## Por qué importa

Armar un workflow sin confirmar el inventario real produce errores tardíos:
referenciar un checkpoint que no está descargado, un nodo de un custom_node
no instalado, o exceder la VRAM disponible. Un chequeo de inventario antes de
generar evita las tres cosas.

## Modo online (servidor corriendo)

Confirmar primero que el servidor está arriba con `comfyctl status`
(skill `comfyui`), después consultar:

```bash
curl http://127.0.0.1:8188/system_stats     # GPU, VRAM total/libre, versión
curl http://127.0.0.1:8188/object_info      # todos los class_type de nodos registrados (700+)
curl http://127.0.0.1:8188/models/checkpoints
curl http://127.0.0.1:8188/models/loras
curl http://127.0.0.1:8188/models/vae
curl http://127.0.0.1:8188/models/controlnet
curl http://127.0.0.1:8188/models/clip
curl http://127.0.0.1:8188/models/diffusion_models
```

## Modo offline (servidor caído — escaneo de filesystem)

Usar `comfyctl find` (skill `comfyui`) para obtener el root real detectado
dinámicamente — **nunca** hardcodear una ruta. Con el root en mano:

```bash
ROOT="$(~/Dev/SyV/syv-harness/skills/comfyui/scripts/comfyctl find)"
find "$ROOT/models/checkpoints" -maxdepth 1 -name '*.safetensors' -o -name '*.ckpt'
find "$ROOT/models/loras" -maxdepth 1 -name '*.safetensors'
find "$ROOT/models/vae" -maxdepth 1 \( -name '*.safetensors' -o -name '*.pt' \)
find "$ROOT/models/controlnet" -maxdepth 1 \( -name '*.safetensors' -o -name '*.pth' \)
ls "$ROOT/custom_nodes/"    # nombre de carpeta = paquete de nodos
```

Directorios de modelos adicionales a revisar según el pipeline: `clip/`,
`clip_vision/`, `upscale_models/`, `diffusion_models/`, `ipadapter/`,
`instantid/`, `insightface/`, `facerestore_models/`, `ultralytics/bbox/`.

## Validar un workflow contra el inventario

Para cada nodo del JSON: confirmar que su `class_type` existe en
`/object_info` (online) o que el paquete correspondiente está en
`custom_nodes/` (offline). Para cada modelo referenciado: confirmar que el
filename existe en el directorio de modelos correspondiente. Si falta algo,
reportar exactamente qué falta y de qué paquete/descarga depende — no asumir
un caché previo, siempre re-consultar en el momento.

## Mapeo nodo → paquete (custom nodes comunes)

| Node Class | Paquete |
|-----------|---------|
| ApplyInstantID | ComfyUI_InstantID |
| IPAdapterUnifiedLoader | ComfyUI_IPAdapter_plus |
| FaceDetailer | ComfyUI-Impact-Pack |
| ReactorFaceSwap | ComfyUI-ReActor |
| AnimateDiffLoaderWithContext | ComfyUI-AnimateDiff-Evolved |
| VideoHelper* / VHS_* | ComfyUI-VideoHelperSuite |
| ControlNetApply* | comfyui_controlnet_aux |
| UltimateSDUpscale | ComfyUI_UltimateSDUpscale |
| RIFE* | ComfyUI-Frame-Interpolation |
| UnetLoaderGGUF | ComfyUI-GGUF (canónico para Z-Image Turbo en SyV) |

## Nota sobre estado/caché

No existe ni se recomienda un archivo de caché tipo `state/inventory.json`:
la instancia de ComfyUI puede cambiar entre sesiones (nuevos modelos, nodos
actualizados) y un caché desincronizado es peor que ninguno. Re-consultar
online/offline en cada uso es barato (segundos) — preferir siempre la
verificación en vivo sobre un snapshot guardado.

## Integración

- Usado por `comfyui-workflow-builder` antes de generar workflows.
- Usado por `comfyui-generate-character` para confirmar LoRAs slider
  disponibles (`ZIT-age-slider`, `ZIT-skinny-fat-slider`,
  `ZIT-hulking-muscular-slider`).
- Usado por `comfyui-troubleshooter` al diagnosticar errores de modelo/nodo
  faltante.
