# Pony Diffusion V6 XL - Config for SyV (8GB RTX 2060 SUPER)

## Model Prep
- Checkpoint: ponyDiffusionV6XL_v6StartWithThisOne.safetensors (already installed)
- VAE: **MUST use external** ponyDiffusionV6XL_vae.safetensors (load separately, do not rely on baked)
- Launch ComfyUI with: `--lowvram --force-fp16` (critical for 8GB)
- Optional: Install ComfyUI-EasyPony custom node for easier score tag handling: `cd custom_nodes && git clone https://github.com/regiellis/ComfyUI-EasyPony && restart`

## Key Pony Settings
- **CLIP Skip**: -2 (use CLIPSetLastLayer node)
- **Resolution for SyV portraits**: 832x1344 (Fibonacci 13:21 vertical, low VRAM friendly)
- **Sampler**: dpmpp_2m or euler_ancestral , scheduler karras
- **Steps**: 20-30
- **CFG**: 5-8 (start 7)
- **Positive prompt MUST start with**:
  `score_9, score_8_up, score_7_up, source_pony, rating_safe, solo, 1boy/1girl, [rest of detailed description]`

## Workflow
Saved:
- `versatile-pony.json` (full featured from GitHub search)
- `syv_pony_portrait.json` (simple txt2img tailored for SyV + Pony, vertical low res, with CLIP skip and VAE)

Drag the JSON into ComfyUI to load.

## SyV Adapted Prompt Example (for character)
score_9, score_8_up, score_7_up, source_pony, rating_safe, solo, 1man, [age] year old wiry [build] man, [specific traits from tags: scars, expression, clothing based on faction/rango], tenebrist oil painting, Caravaggio Rembrandt chiaroscuro, single dramatic side light, deep black shadows, dark background, old master portrait, (reduced limited color palette), somber muted earth tones, [full character desc from historia and tags]

Negative: standard low quality + deformed, plus avoid modern styles if needed.

This pairs perfectly with the syv-personaje harness for generating illustrated characters.
