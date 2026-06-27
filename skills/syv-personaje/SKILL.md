---
name: syv-personaje
description: |
  Genera un personaje completo y canónico del universo Subordinación y Valor (SyV):
  1. Usa el motor procedural de syv-pj-api / syv-pj (o sampling fiel a las reglas) para stats, facción, rango, equipo, aspectos, etc.
  2. Enriquece con lore real de syv-docs (facciones, atlas, diegesis, relatos).
  3. Escribe historia completa en el estilo de los personajes del vault.
  4. Construye prompt de imagen detallado estilo tenebrista/chiaroscuro (como en syv-image-prompts).
  5. Genera imagen en ComfyUI (baja resolución, vertical proporción Fibonacci 13:21 o 832x1344 aprox, apto 8GB).
  6. Produce una card HTML autocontenida con kdx-reporte-html (o syv-reporte) que muestra la imagen + ficha completa + datos de generación.
  7. Guarda todo en ~/Documents/SyV-Personajes/ (html + imagen + json + prompt).
  8. Abre el HTML en el navegador (chrome-devtools) para que se vea la card.
  Reutilizable como skill. Todo determinista/reproducible por semilla donde aplique.
---

# syv-personaje — Harness completo para generar personajes ilustrados de SyV

Este skill implementa un **nuevo flujo de trabajo** para producir personajes jugables + ilustrados del universo *Subordinación y Valor* de forma reproducible y de alta calidad.

## Principios del harness

- **Procedural primero**: usa las reglas y catálogos oficiales de `syv-pj` / `syv-pj-api` (generacion-procedural.md + recursos).
- **Lore real**: la historia y detalles visuales salen de `syv-docs/` (nunca inventes facciones, ciudades, credos).
- **Imagen fiel**: prompt construido para el estilo característico del proyecto (tenebrist oil painting, chiaroscuro, paleta reducida, retrato bust, proporciones verticales Fibonacci).
- **Baja resolución por defecto**: 768x1248 o 832x1344 (Fib 13:21), apto para GPUs de 8 GB con --lowvram.
- **Entregable único y bonito**: una card HTML autocontenida (kdx-reporte-html o syv-reporte) con la foto + stats + historia + metadatos completos de generación.
- **Archivado**: siempre guarda en `~/Documents/SyV-Personajes/<fecha>-<slug>/` (html, png, json, prompt.txt).
- **Reutilizable**: todo está documentado aquí para que se pueda invocar de nuevo fácilmente.

## Requisitos / herramientas que usa este skill

- Python + el código de `Dev/SyV/syv-pj-api` y `syv-pj` (catálogos en vendor o resources).
- Acceso a `syv-docs/` (markdown-vault-syv o lectura directa) para lore.
- ComfyUI skill (`~/.agents/skills/comfyui` o `comfyctl`).
- Workflow de retrato de `Dev/SyV/syv-image-prompts/workflows/` (o uno compatible).
- kdx-reporte-html (o syv-reporte para estética SyV "Diseño Verde/Naranja").
- chrome-devtools MCP para abrir el HTML en el navegador controlado.
- Opcional: cuenta HF/Civitai para bajar modelos extra si se quiere.

## Modelos disponibles en ComfyUI (actualizado 2026-06-27)

**Checkpoints listos para generación de retratos SyV (low-res ~640px vertical, estilo tenebrist):**

- `zavyfantasiaxlPDXL_v20.safetensors` (6.7 GB) — **Recomendado principal**. Mejor match para tenebrist oil painting, chiaroscuro, old master portraits, paleta reducida y humanos dramáticos. Menos sesgo estilizado.
- `ponyDiffusionV6XL_v6StartWithThisOne.safetensors` (6.5 GB) — Fuerte en anatomía y prompting por tags, pero con bias muy marcado a estética pony/anime/furry. Solo usar con negativos anti-pony agresivos ("human only, no equine, realistic painting") y CFG bajo.
- `voidmixFp16Bf16_v4.safetensors` (2.0 GB) — Merge reciente (agregado hoy). Probar para ver si da buen balance realista para el estilo SyV.
- `flux_dev_fp8_scaled_diffusion_model.safetensors` (12 GB) — En diffusion_models/FLUX1/. No recomendado para este flujo (demasiado pesado, estética muy distinta a tenebrist clásico).

**VAE:**
- `ponyDiffusionV6XL_vae.safetensors` (320 MB) — Cargar explícitamente con Pony o merges.

**Limpieza:** Se eliminó el archivo parcial `Unconfirmed 835111.crdownload`.

**Consejo para harness:** En `scripts/build_image_prompt.py` y workflows, default a Zavy para el look deseado. Actualizar si se agregan más modelos.

## Flujo completo (invocable paso a paso o como orquestador)

### 1. Generar base procedural (stats + tags)

Ejecuta el helper:

```bash
python3 Dev/SyV/.agents/skills/syv-personaje/scripts/generate_base_character.py \
  --faccion ejercito_rojo \
  --semilla <opcional>
```

O usa directamente el pipeline de syv-pj-api (ver generate_base_character.py).

Salida esperada: JSON con:
- seed
- faccion, rango (o inferido), especialidad
- atributos (cuerpo/mente/alma según tabla de rango en generacion-procedural.md)
- tags completos (aspecto/*, equipo/*, lealtad/*, entrenamiento/*, etc.)
- identidad básica (nombre lo genera el helper o lo samplea de resources/nombres)

Si el pipeline da datos limitados, el script enriquece sampleando de catálogos (nombres, reglas, catalogos/aspecto etc.) respetando las cuotas y pesos del generacion-procedural.md.

Guarda el JSON como `base.json`.

### 2. Completar identidad + historia rica

- Lee el base.
- Lee lore relevante:
  - Facción: `Dev/SyV/syv-docs/1_trasfondo/facciones/`
  - Subfacción / especialidad si aplica.
  - Ciudad/barrio si aparece (ej. Dársena).
  - Ejemplos de prosa: `Dev/SyV/syv-docs/3_personajes/` y `4_diegesis/relatos/`.
- Escribe `historia` (300-700 palabras) en primera o tercera persona, en el tono de los secundarios/principales (seco, poético, cargado de detalles sensoriales y subordinación/valor).
- Completa o corrige:
  - Nombre completo + sobrenombre si corresponde.
  - Edad, género coherentes con rango (ver reglas en generacion-procedural).
  - Atributos si no vinieron (usa la tabla exacta del doc).
- Guarda `character.json` con la hoja completa estilo `hoja-personaje.md` (identidad, atributos, tags, historia).

### 3. Prompt de imagen (ComfyUI)

Usa `scripts/build_image_prompt.py character.json` (o hazlo manual siguiendo el patrón).

Reglas duras:
- **Estilo**: tenebrist oil painting, Caravaggio/Rembrandt chiaroscuro, single dramatic side light, deep black shadows, dark background, old master portrait, solemn religious gravity, reduced limited color palette, somber muted earth tones, cracked varnish.
- **Sujeto**: edad, complexión, expresión, cicatrices/rasgos de los aspectos, uniforme según facción (rojo para Ejército Rojo, gris/negro para Confederación/Inquisición, etc.), equipo visible (arma, galera, radio, etc.).
- **Composición**: bust or medium close-up portrait, vertical, fondo oscuro o ambiente mínimo coherente (barrios del muro, trincheras, basílica, etc.).
- **Resolución baja + Fibonacci vertical**: 832x1344 o 768x1248 (relación ~13:21). Prioriza que entre en 8 GB.
- Negative: el estándar del proyecto (glossy, plastic, modern, anime, photoreal, etc.) + "multiple people, text, watermark".

Guarda `prompt.txt` (positivo + negativo) + `generation.json` (workflow usado, seed, model, steps, cfg, sampler).

### 4. Generar la imagen con ComfyUI

1. Asegúrate que ComfyUI esté arriba (skill comfyui):
   `~/.agents/skills/comfyui/scripts/comfyctl start -- --lowvram --force-fp16`

2. Carga un workflow de retrato (ej. `Dev/SyV/syv-image-prompts/workflows/syv_pixel_art_portrait.json` o uno realista compatible; ajusta para low VRAM).

3. Pega el prompt positivo/negativo.
4. Fija resolución (832x1344 o similar), sampler (dpmpp o euler), steps 20-30, cfg 5-7, seed del generation.json.
5. Genera. Exporta el PNG (usa el export.py del image-prompts o copia manual).

Guarda la imagen como `personaje.png` junto a los archivos.

### 5. Card HTML (reporte)

Prepara un markdown corto pero completo:

```md
# Nombre Completo (Sobrenombre)

![Retrato](personaje.png)

## Ficha
- Facción: ...
- Rango / Especialidad: ...
- Atributos: cuerpo X / mente Y / alma Z
- Tags clave: ...

## Historia
(la prosa completa)

## Generación de la imagen
- Prompt positivo: ...
- Negative: ...
- Workflow / seed / resolución / modelo
- Fecha: ...
```

Invoca kdx-reporte-html (o syv-reporte si querés estética SyV más pura) pasándole ese markdown + la imagen.

El resultado es un HTML autocontenido oscuro, mobile-first, con la imagen destacada en card + toda la info.

Guarda como `card.html`.

### 6. Guardar y abrir

Estructura recomendada:

```
~/Documents/SyV-Personajes/
  2026-06-27-<slug-corto>-<nombre-normalizado>/
    character.json
    prompt.txt
    generation.json
    personaje.png
    card.html
    README.md (breve)
```

Abre en navegador:

Usa chrome-devtools:
- new_page con url `file:///home/kodex/Documents/SyV-Personajes/.../card.html`
- O simplemente indica el path al usuario.

Toma captura de la card si querés registro visual.

## Archivos del skill (harness)

- `SKILL.md` (este)
- `scripts/generate_base_character.py` — wrapper del procedural
- `scripts/build_image_prompt.py` (recomendado) — helper para prompt
- `references/` (puede copiar templates de kdx-reporte o syv-reporte)
- `examples/` (un ejemplo completo generado)

## Convenciones

- Semilla siempre registrada.
- Todo archivo de salida lleva fecha + slug legible.
- La imagen es de **uso local** en el HTML salvo que se embeba base64.
- Para series: genera N con distintas semillas y usa style-gallery si querés comparar.

## Invocación típica de usuario

```
/syv-personaje --faccion ejercito_rojo --estilo tenebrista
```

O paso a paso siguiendo este SKILL.

El agente que ejecuta este skill **no inventa canon** y respeta las fases del generacion-procedural.md.

## Futuro / extensiones

- Integración directa con /generar del API cuando esté levantado.
- Soporte para canonizar (POST /canonizar) y persistir en la DB del pj.
- Batch de varios personajes + gallery HTML.
- ControlNet / pose para consistencia de personajes recurrentes.

Este harness es la forma recomendada de producir "personajes listos para ilustrar y jugar" en el ecosistema SyV.
