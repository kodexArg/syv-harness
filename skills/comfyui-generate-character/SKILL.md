---
name: comfyui-generate-character
description: Genera el retrato ComfyUI (v7, Z-Image Turbo, sin LoRA de estilo) de un personaje SyV a partir de un slug, escribiendo un párrafo de prompt COMPLETAMENTE SUBJETIVO (no determinista, no tabla de pools) que capture la esencia del personaje y del universo Subordinación y Valor. Usar cuando kodex pida "generá el personaje X", "hacé el retrato de X", "corré /comfyui-generate-character X", o cuando el compilador determinista (sliders + lexicons) no alcance para capturar género/esencia/tono con claridad.
---

# comfyui-generate-character

Contraparte subjetiva de `sheet_to_comfy.py`. Donde el compilador determinista
arma el prompt por tablas (pools de atributos, lexicons ES→EN, ambience por
facción), este skill hace lo que una tabla no puede: **redactar un párrafo
único, específico, con voz**, que capture qué hace a este personaje él mismo
y no una plantilla — y lo alimenta directo al mismo backend de ComfyUI.

## Por qué existe (falla real que resuelve)

El compilador determinista falló en un caso real (2026-06-30/07-01): Sor
Sofía (mujer, `cuerpo: 5`, equipo `espada_consagrada` + `habito`) renderizó
**masculina** pese a dos refuerzos de género en texto ("a 25-year-old woman"
+ "clearly female face and body"). La causa no era falta de texto — era
**texto genérico apilado sobre una composición visual (espada + hábito +
hombros anchos) que este checkpoint asocia estadísticamente con hombres**, y
Z-Image Turbo corre a **CFG 1** (guidance casi nulo): el modelo obedece poco
al texto y cae en su default de composición. Bajar sliders y agregar más
adjetivos no alcanzó. La solución real es escribir un párrafo humano,
concreto, que ancle género con sustantivos físicos específicos desde la
primera frase — no una fórmula reutilizable.

## Cuándo se invoca

- "generá a X" / "hacé el retrato de X" / "corré comfyui-generate-character X"
- Cuando `syv-sheet-to-comfy`-style determinismo ya falló en algo (género,
  tono, esencia) y hace falta reescribir el prompt a mano.

## Cómo correrlo

### Paso 1 — Leer todo lo que existe del personaje

1. `~/Dev/SyV/syv-pj/resources/personajes/<slug>.md` — campos duros
   (genero, edad, atributos, faccion, equipo, apariencia) + la prosa corta.
2. Si el `slug` referencia canon (`Ficha SyV-pj basada en el canon [[...]]`),
   leer también ese documento en `syv-docs` vía `mcp__markdown-vault-syv__read`
   — ahí vive el trasfondo real, la personalidad, el porqué.
3. Memoria de sesión / handoffs previos si el personaje ya se retrató antes
   y hay una nota de qué falló (ver el caso Sofía arriba).

### Paso 2 — Escribir el párrafo (el corazón del skill)

Esto lo hacés vos (el modelo), no una tabla. Un párrafo largo, en inglés
fotográfico natural (Z-Image Turbo ignora tags booru, lee lenguaje natural),
que:

- **Ancla género en la primera cláusula con sustantivos concretos**, no
  adjetivos abstractos. No "clearly female" — sí "a woman's face, delicate
  jaw, feminine features" como parte de la descripción física real, antes de
  cualquier arma o prenda. Si el personaje es mujer y de complexión fuerte,
  describí el cuerpo como femenino-atlético explícitamente (busto, cadera,
  rasgos faciales) en vez de dejar que "muscular" cargue solo.
- **Prioriza composición sobre acumulación**: elegí UN objeto/gesto que
  defina la pose, no una lista de equipo. Si un arma arriesga leer como
  "guerrero genérico", que esté sostenida de forma pasiva o visible pero no
  central (a la cintura, apoyada) en vez de empuñada al frente.
- **Captura la esencia narrativa real** del personaje (de syv-docs/prosa
  syv-pj): qué lo mueve, qué oculta, qué contradice en su apariencia. Sofía
  no es "una guerrera con espada": es la disciplina fría de alguien que
  aprendió a no sentir. Marta no es "una anciana sanadora": en esta
  reinterpretación es hermosa y con porte de guerrera pese a su historia de
  curandera. Ese contraste es lo que hace la imagen específica.
- **Mundo SyV en lenguaje llano, nunca el nombre propio**: nunca escribir
  "Subordinación y Valor" en el prompt — es un nombre propio sin significado
  para el modelo. Describí el mundo (lluvia gris perpetua, hormigón húmedo,
  teocracia militar-católica de baja tecnología, paleta olive-drab/celeste/
  crema) en prosa, no como etiqueta.
- **Fondo y encuadre compartidos** si se genera una serie comparable: medio
  cuerpo, fondo de pared de hormigón desnuda, luz de estudio nublada pareja,
  encuadre a la altura de los ojos — igual para los 5 si es una serie, para
  que sean comparables entre sí.
- Un párrafo, no viñetas. 80-150 palabras aprox. Sin negativo (Z-Image Turbo
  usa `ConditioningZeroOut`, no hace falta listar qué evitar).

### Paso 3 — Generar

```bash
cd ~/Dev/SyV/syv-image-generation
python3 scripts/sheet_to_comfy.py <slug> "<párrafo completo>" --timestamp <YYYYMMDD-HHMMSS>
```

El script (simplificado, ya no compila nada determinista):
lee `edad`/`atributos.cuerpo`/`genero` del sheet solo para los 3 sliders
(age/fat/muscle), arma el grafo API v7 **sin LoRAs de estilo**, lo manda a
`http://127.0.0.1:8188/prompt`, espera el resultado. Devuelve el/los nombres
de archivo en `~/ComfyUI/output/`.

Para una serie de varios personajes, correr el mismo comando por cada slug
con el **mismo `--timestamp`** (mismo lote, nombres de archivo agrupables).

### Paso 4 — Verificar antes de entregar

Leer la imagen generada (`Read` sobre el PNG) y confirmar visualmente que
género/tono/esencia salieron bien ANTES de mandarla a ningún lado. Si falló
(como Sofía), no agregues más adjetivos al mismo párrafo — reescribilo desde
cero cambiando qué sustantivo ancla la composición.

### Paso 5 — Entrega

Uno por uno si kodex pide una serie (nunca un batch dump), vía el skill
`kdx-send-to-telegram`: imagen + el párrafo usado como caption.

## Requisitos previos

- ComfyUI corriendo (`comfyctl status` / `comfyctl start`).
- Los 3 LoRA slider en `~/ComfyUI/models/loras/`: `ZIT-age-slider.safetensors`,
  `ZIT-skinny-fat-slider.safetensors`, `ZIT-hulking-muscular-slider.safetensors`.
- `~/Dev/SyV/syv-pj/resources/personajes/<slug>.md` debe existir (crear la
  ficha primero si el personaje solo vive en `syv-docs` — ver `syv-personajes`).
