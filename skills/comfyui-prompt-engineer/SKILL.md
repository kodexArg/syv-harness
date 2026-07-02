---
name: comfyui-prompt-engineer
description: Redactá prompts optimizados por checkpoint/modelo (FLUX, SDXL, SD1.5, Z-Image Turbo, Wan video) con la sintaxis, tags de calidad y negativos correctos. Usar al generar o refinar prompts para workflows de ComfyUI que no sean retratos de personaje SyV (para eso, usar `comfyui-generate-character`).
---

# comfyui-prompt-engineer — prompts por modelo

Reglas de prompting específicas por arquitectura de modelo. Cada modelo
"escucha" distinto al texto.

## Z-Image Turbo (modelo canónico SyV, jun 2026+)

- **CFG 1, sin negativo** (`ConditioningZeroOut`, no hay nodo de negative).
- **NO usar** tags booru ni `score_9`/`masterpiece`/`best quality` — el text
  encoder es Qwen3-4B, entiende lenguaje natural y esos tags son ruido.
- **SÍ usar**: lenguaje fotográfico natural — lente, película, fuente de luz,
  textura de piel, grade de color.
- Ejemplo: `cinematic portrait, tired soldier woman, 35mm film, harsh side
  lighting, concrete wall background, worn military uniform, film grain,
  teal-amber grade, shallow depth of field, photorealistic skin texture`
- Ver `comfyui-generate-character` para el flujo completo de retrato SyV
  (párrafo subjetivo + anclaje de género + esencia narrativa).

## FLUX.1 (dev/schnell/Kontext)

- Lenguaje natural, CFG 3.5-4, tags de calidad mínimos, 50-100 palabras.
- Estructura: `{sujeto}, {escena}, {luz}, {cámara/estilo}`.
- FLUX Kontext (edición): describí el CAMBIO, no la imagen completa —
  "cambiá el outfit a un vestido negro formal, mantené cara/pelo/pose".

## SDXL / Pony (legacy en SyV, ver AGENTS.md de syv-image-generation)

- Tags de calidad al frente ayudan: `masterpiece, best quality,
  photorealistic`. CFG 7-9. Sintaxis con peso soportada: `(importante:1.3)`.
- Estructura: `{calidad}, {trigger}, {sujeto}, {detalle}, {escena}, {estilo}`.

## SD 1.5

- Basado en tags, CFG 7-8, tags de calidad esenciales, 30-80 palabras.

## Wan 2.1/2.2 (video)

- Descripciones de movimiento concisas, CFG 5-7, tags mínimos, 20-50 palabras.
- Foco en la acción/movimiento, no solo apariencia.

## AnimateDiff

- Motion module + sliding context window: describí acción/movimiento
  primero, apariencia después — el motion module reacciona más a verbos de
  movimiento ("walking forward", "turning head slowly") que a adjetivos
  estáticos.
- **Standard**: CFG 7-8, 20-25 steps, sampler `euler_ancestral`. Prompt como
  SD1.5 (tags + descripción), 30-60 palabras.
- **Lightning (4-8 steps)**: CFG 1.5-2.0, sampler `lcm`. Bajá la carga de
  detalle del prompt — a tan pocos steps el modelo no alcanza a resolver
  descripciones muy densas; priorizá 1-2 rasgos + el movimiento.
- Motion LoRAs (pan/zoom/tilt/roll) se controlan por nodo, no por texto — no
  hace falta describir el movimiento de cámara en el prompt si ya hay un
  Motion LoRA cargado con ese propósito.
- Ver `comfyui-video-pipeline` para la tabla completa de parámetros y el
  pipeline de talking head.

## Con métodos de identidad

- **InstantID**: no describir rasgos faciales (el modelo los provee); sí
  describir ropa/pose/escena/luz. CFG 4-5 (subir a 6-7 quema la cara). Peso
  de identidad típico 0.6-0.8; más de 0.8 rigidiza la expresión.
- **PuLID**: tolera algo de descripción facial (edad aproximada, expresión
  general: "confident smile", "tired eyes") sin que compita con la
  identidad — a diferencia de InstantID, no hace falta omitirla del todo.
  CFG 5-7. Peso de identidad 0.7-0.9; funciona mejor que InstantID en CFG
  medio-alto porque su inyección es menos rígida.
- **IP-Adapter FaceID**: describir el estilo deseado, no la cara. Peso
  0.5-0.7 para no sobre-condicionar pose/expresión desde la referencia.
- **Con LoRA de personaje**: trigger word siempre primero; no describir
  rasgos que el LoRA ya aprendió; variar pose/ropa/escena/luz.

## Ejemplos good/bad por modelo

**Z-Image Turbo** — bad: `1girl, masterpiece, best quality, detailed face,
score_9` (tags booru, el text encoder Qwen3-4B los ignora como ruido). good:
`cinematic portrait, tired soldier woman in her thirties, 35mm film, harsh
side lighting, concrete wall background, film grain, photorealistic skin
texture` (prosa fotográfica natural).

**FLUX**: bad: `(masterpiece:1.4), (best quality:1.4), 1woman` (peso de
sintaxis Pony/SDXL, FLUX no lo necesita y puede degradar coherencia). good:
`a woman in her thirties standing in a rain-soaked alley, neon reflections
on wet pavement, cinematic lighting, shot on 50mm lens` (lenguaje natural,
estructura sujeto→escena→luz→cámara).

**SDXL/Pony**: bad: `woman standing` (sin tags de calidad ni peso, el
modelo rinde peor sin ellos). good: `masterpiece, best quality,
photorealistic, (detailed skin texture:1.2), woman standing in a garden,
soft afternoon light, shot on DSLR`.

**InstantID**: bad: `a woman with green eyes and freckles, sharp jawline,
looking at camera` (describe la cara, compite con la referencia de
identidad). good: `wearing a worn leather jacket, standing in a rain-soaked
street, cinematic lighting` (solo ropa/escena/luz, la cara la aporta la
referencia).

## Negativos (solo Pony/SDXL/SD1.5 — Z-Image Turbo no usa negativo)

**Universal**: `(worst quality:1.4), (low quality:1.4), blurry, deformed, bad
anatomy, bad hands, extra fingers, missing fingers, extra limbs, fused
fingers, text, watermark, signature, jpeg artifacts`

**Fotorrealismo**: `3d render, cartoon, anime, illustration, painting,
plastic skin, smooth skin, airbrushed, oversaturated`

**Video**: `static, frozen, jerky motion, distorted face, glitch, flickering,
jittery, unnatural movement`

## Flujo de construcción

1. Perfil del sujeto (ficha de personaje si es SyV, o descripción directa).
2. Modelo/checkpoint objetivo → aplicar reglas de arriba.
3. Método de identidad si aplica (trigger word si hay LoRA).
4. Par positivo + negativo (o solo positivo en Z-Image Turbo).
5. Revisar contra `prompts/whitelist.md` de `syv-image-generation` si es un
   personaje SyV — reforzar lo que funcionó, evitar lo que no.
