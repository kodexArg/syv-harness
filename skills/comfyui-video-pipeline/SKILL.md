---
name: comfyui-video-pipeline
description: Generá video con ComfyUI usando Wan 2.2, FramePack o AnimateDiff. Cubre image-to-video, text-to-video, talking heads y animación con control de movimiento. Usar al crear cualquier contenido de video a partir de imágenes de personaje o descripciones de texto.
---

# comfyui-video-pipeline — video con ComfyUI

Orquesta tres motores de video, eligiendo el mejor según requisitos y
recursos disponibles.

## Selección de motor

```
PEDIDO DE VIDEO
├─ ¿Calidad cine? → 24GB+ VRAM: Wan 2.2 MoE 14B · 8GB: Wan 2.2 1.3B
├─ ¿Video largo (>10s)? → FramePack (60s en 6GB)
├─ ¿Iteración rápida? → AnimateDiff Lightning (4-8 steps)
├─ ¿Control de cámara/movimiento? → AnimateDiff V3 + Motion LoRAs
├─ ¿Control de primer+último frame? → Wan 2.2 MoE (exclusivo)
└─ Default → Wan 2.2 (mejor calidad general)
```

## Pipeline 1 — Wan 2.2 MoE (máxima calidad)

**Image-to-Video**, prerequisitos: `wan2.1_i2v_720p_14b_bf16.safetensors`
(`diffusion_models/`), `umt5_xxl_fp8_e4m3fn_scaled.safetensors` (`clip/`),
`open_clip_vit_h_14.safetensors` (`clip_vision/`), `wan_2.1_vae.safetensors`
(`vae/`).

| Parámetro | Valor | Nota |
|---|---|---|
| Resolución | 1280x720 / 720x1280 | resolución de entrenamiento |
| Frames | 81 (~5s @16fps) | múltiplos de 4 + 1 |
| Steps | 30-50 | más = mejor calidad |
| CFG | 5-7 | |
| Sampler | uni_pc | recomendado para Wan |

**Text-to-Video**: igual pero `wan2.1_t2v_14b_bf16.safetensors` +
`EmptySD3LatentImage` en vez de condicionar con imagen.

**Primer+último frame** (exclusivo Wan 2.2 MoE): generar dos imágenes hero
con personaje consistente, usar como frame inicial/final, Wan interpola.

### Frame count por duración (a 16fps, múltiplos de 4+1)

| Duración | Frames |
|---|---|
| 1s | 17 |
| 2s | 33 |
| 3s | 49 |
| 5s | 81 |
| 8s | 129 |
| 10s | 161 |

## Pipeline 2 — FramePack (video largo, VRAM baja)

VRAM invariante a la duración — hasta 60s @30fps en 6GB. Compresión de
contexto dinámica + memoria bidireccional. Resolución 640x384 a 1280x720.
Usar cuando: video >10s, VRAM limitada, o generación batch.

## Pipeline 3 — AnimateDiff V3 (rápido, controlable)

Motion LoRAs para cámara (pan/zoom/tilt/roll), sliding context window para
duración infinita, muy rápido con Lightning (4-8 steps).

### Motion LoRAs de cámara

| Movimiento | LoRA | Peso típico | Nota |
|---|---|---|---|
| Zoom in | `v2_lora_ZoomIn.ckpt` | 0.6-0.8 | combina bien con push hacia el sujeto |
| Zoom out | `v2_lora_ZoomOut.ckpt` | 0.6-0.8 | revela contexto/escena |
| Pan left/right | `v2_lora_PanLeft.ckpt` / `PanRight.ckpt` | 0.5-0.7 | pesos altos generan jitter lateral |
| Tilt up/down | `v2_lora_TiltUp.ckpt` / `TiltDown.ckpt` | 0.5-0.7 | útil para reveal de personaje de pies a cabeza |
| Roll (clockwise/counter) | `v2_lora_RollingClockwise.ckpt` / `RollingAnticlockwise.ckpt` | 0.4-0.6 | efecto fuerte, usar con moderación |

Combinar dos Motion LoRAs (p.ej. zoom + pan) rara vez rinde bien — el peso
combinado suele superar 1.0 efectivo y generar movimiento errático; preferir
uno dominante (0.7+) y el segundo muy bajo (≤0.3) si hace falta mezclar.

| Parámetro | Standard | Lightning |
|---|---|---|
| Motion Module | `v3_sd15_mm.ckpt` | `animatediff_lightning_4step.safetensors` |
| Steps | 20-25 | 4-8 |
| CFG | 7-8 | 1.5-2.0 |
| Sampler | euler_ancestral | lcm |

## Post-procesamiento

1. **Interpolación de frames (RIFE)**: 16fps → 32fps (2x) o 64fps (4x).
2. **Face enhancement**: FaceDetailer, denoise 0.3-0.4 (más bajo que
   imagen fija, preserva consistencia temporal).
3. **Deflicker**: reduce inconsistencias temporales entre frames.
4. **Video Combine (VHS)**: `frame_rate: 16` (nativo) o `24/30` (post-
   interpolación), `format: video/h264-mp4`, `crf: 19-23`.

## Pipeline de talking head

```
1. Audio → skill de voz (fuera de este skill)
2. Video base → Wan I2V o AnimateDiff, prompt "hablando naturalmente,
   leve movimiento de cabeza", duración = duración del audio
3. Lip-sync → Wav2Lip o LatentSync
4. Enhance → FaceDetailer + CodeFormer
```

## Checklist antes de entregar

- [ ] Identidad del personaje consistente entre frames
- [ ] Sin flicker ni artefactos temporales
- [ ] Movimiento natural (no jerky/congelado)
- [ ] Face enhancement aplicado si es personaje
- [ ] Frame rate fluido (24+ fps para entrega)
- [ ] Audio sincronizado (si es talking head)

## SyV

Si el video es de un personaje SyV, entregá siguiendo la misma convención
de `syv-image-generation/prompts/inbox/` (carpeta por entrega, metadatos +
preview) — adaptá `preview.png` a `preview.mp4`.
