---
name: comfyui-workflow-builder
description: Generá/armá JSON de workflow de ComfyUI a partir de una descripción en lenguaje natural. Produce grafos de nodos válidos con class_types, conexiones e índices de salida correctos. Cubre txt2img, img2img, inpainting, ControlNet, stacking de LoRAs, upscaling y face detailing. No cubre instalación de ComfyUI, custom nodes, entrenamiento de modelos ni hardware.
---

# comfyui-workflow-builder — de lenguaje natural a workflow JSON

Traduce un pedido en JSON ejecutable de ComfyUI. Siempre valida contra el
inventario real antes de generar.

## Proceso

### 1. Entender el pedido

Parseá: tipo de salida (imagen/video/audio) · material fuente (solo texto,
imagen(es) de referencia, video existente) · método de identidad (ninguno,
zero-shot InstantID/PuLID, LoRA, Kontext) · nivel de calidad (draft vs
producción) · requisitos especiales (ControlNet, inpainting, upscaling).

### 2. Chequear inventario

Antes de armar nada, confirmar en la instalación real: checkpoints
disponibles, modelos de identidad, ControlNet, custom nodes instalados,
VRAM disponible. Usar `comfyui-api` (`GET /object_info`) o el MCP si está
vivo (ver skill `comfyui`, sección de mcp-check).

### 3. Elegir patrón de pipeline

| Patrón | Cuándo | Nodos clave |
|---|---|---|
| Text-to-Image | Generación simple | Checkpoint → CLIP → KSampler → VAE |
| Identidad preservada | Consistencia de personaje | + InstantID/PuLID/IP-Adapter |
| LoRA de personaje | Personaje entrenado | + LoRA Loader |
| Image-to-Video (Wan) | Video de alta calidad | Diffusion Model → Wan I2V → Video Combine |
| Image-to-Video (AnimateDiff) | Video rápido, control de movimiento | + AnimateDiff Loader + Motion LoRAs |
| Upscale | Mejorar resolución | Image → UltimateSDUpscale → Save |
| Inpainting | Editar regiones | Image + Mask → Inpaint Model → KSampler |

### 4. Generar el JSON

```json
{
  "{node_id}": {
    "class_type": "{NodeClassName}",
    "inputs": {
      "{param}": "{valor}",
      "{param_conectado}": ["{source_node_id}", {output_index}]
    }
  }
}
```

Reglas: IDs de nodo como strings ("1", "2"...); conexiones como array
`["source_id", output_index]` (0-indexed); filenames exactos al inventario;
seed aleatorio grande o fijo para reproducibilidad.

### 5. Validar

Antes de entregar: cada `class_type` existe en el inventario · cada
filename de modelo existe · sin inputs colgantes · estimación de VRAM no
excede lo disponible · resolución compatible con el modelo elegido (512
SD1.5, 1024 SDXL/FLUX, 704×960 mín. Z-Image Turbo).

### 6. Salida

**Online**: encolar vía `comfyui-api` (`POST /prompt`).
**Offline**: guardar en `syv-image-generation/workflows/` con nombre
descriptivo (`.json` UI + `_api.json` API si aplica).

## Plantilla base — Text-to-Image (Z-Image Turbo, canónico SyV)

```json
{
  "1": {"class_type": "UnetLoaderGGUF", "inputs": {"unet_name": "zimageTurboByStable_2602Q8.gguf"}},
  "2": {"class_type": "ModelSamplingAuraFlow", "inputs": {"shift": 3.0, "model": ["1", 0]}},
  "3": {"class_type": "CLIPLoader", "inputs": {"clip_name": "qwen_3_4b.safetensors", "type": "lumina2"}},
  "4": {"class_type": "CLIPTextEncode", "inputs": {"text": "{prompt}", "clip": ["3", 0]}},
  "5": {"class_type": "ConditioningZeroOut", "inputs": {"conditioning": ["4", 0]}},
  "6": {"class_type": "EmptySD3LatentImage", "inputs": {"width": 704, "height": 960, "batch_size": 1}},
  "7": {"class_type": "KSampler", "inputs": {"seed": 42, "steps": 8, "cfg": 1, "sampler_name": "res_multistep", "scheduler": "simple", "denoise": 1.0, "model": ["2", 0], "positive": ["4", 0], "negative": ["5", 0], "latent_image": ["6", 0]}},
  "8": {"class_type": "VAELoader", "inputs": {"vae_name": "ae.safetensors"}},
  "9": {"class_type": "VAEDecode", "inputs": {"samples": ["7", 0], "vae": ["8", 0]}},
  "10": {"class_type": "SaveImage", "inputs": {"filename_prefix": "output", "images": ["9", 0]}}
}
```

Ver `syv-image-generation/AGENTS.md` § Modelo canónico para la receta
completa (steps/cfg/scheduler/resolución) y `workflows/syv_zimage_turbo.json`
como referencia versionada.

## Estimación de VRAM

| Componente | VRAM aprox. |
|---|---|
| Z-Image Turbo GGUF Q8 | ~8-10GB |
| FLUX FP8 | 8GB |
| SDXL | 6GB |
| SD1.5 | 4GB |
| InstantID | +4GB |
| IP-Adapter | +2GB |
| ControlNet (c/u) | +1.5GB |
| Wan 14B | 20GB |
| Wan 1.3B | 5GB |
| FaceDetailer (pasada extra sobre cara) | +2-3GB |
| AnimateDiff (motion module + sliding window) | +3-4GB |
| AnimateDiff Lightning | +2GB |
| Upscale (UltimateSDUpscale, por tile) | +1-2GB por tile activo |
| VAE tileado (mitigación OOM) | reduce, no suma — usar si el VAE decode solo satura |

## Errores comunes a evitar

1. Índice de salida incorrecto — CheckpointLoader da `[model, clip, vae]` en `[0,1,2]`.
2. CFG muy alto para InstantID — usar 4-5, no 7-8.
3. Resolución incorrecta para el modelo (FLUX/SDXL=1024, SD1.5=512, Z-Image
   Turbo=704×960 mín).
4. VAE faltante — FLUX necesita `ae.safetensors` explícito.
5. Loader equivocado — diffusion models (GGUF/UNet) van con
   `UnetLoaderGGUF`/`LoadDiffusionModel`, no `LoadCheckpoint`.
