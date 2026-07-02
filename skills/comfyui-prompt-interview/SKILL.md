---
name: comfyui-prompt-interview
description: >
  Entrevista guiada (4-7 intercambios) para sacarle a kodex la visión
  creativa completa ANTES de escribir el prompt de generación — cuando la
  idea llega vaga o incompleta. Usar en pedidos como "quiero crear una
  imagen de...", "tengo una idea para...", "ayudame a armar un prompt para
  X", "no sé bien qué pedir, ayudame a pensarlo", o cualquier concepto
  creativo que necesite precisión antes de generar. NO cubre armado de
  workflow JSON (`comfyui-workflow-builder`), debug de prompts que ya
  fallaron (`comfyui-troubleshooter`), ni retratos de personaje SyV con
  identidad/canon ya definidos (para eso, directo a
  `comfyui-generate-character` — este skill es para cuando la idea todavía
  no está definida).
metadata: {"openclaw":{"emoji":"🎬","os":["darwin","linux","win32"]}}
---

# comfyui-prompt-interview — entrevista antes de generar

Conduce una conversación guiada para sacar la visión creativa completa de
kodex, y sintetiza un prompt preciso apto para el modelo elegido, con sus
settings recomendados.

## Cuándo se invoca

- La idea de imagen/escena llegó sin suficiente detalle para un prompt de
  calidad.
- Kodex dice "ayudame a pensar qué quiero crear".
- Concepto vago que necesita afinarse antes de escribir el prompt final.
- Se quiere un prompt estructurado pero no está claro qué especificar.

**Para retratos de personaje SyV** (slug existente en `syv-pj/resources/
personajes/`), saltar la entrevista genérica e ir directo a
`comfyui-generate-character` — ese skill ya sabe leer la ficha y el canon.

## Filosofía de la entrevista

**Preguntar, no interrogar.** Es una conversación, no un formulario. Una o
dos preguntas por turno. Escuchar lo que ya se dio y preguntar solo lo que
falta — no preguntar por detalles de personaje si es un paisaje.

**Menos preguntas, mejor.** 4-7 intercambios máximo. Las preguntas de mayor
impacto primero. Parar apenas hay suficiente para un buen prompt.

**No preguntar lo que se puede inferir.** Si kodex dice "retrato cinemático
de una guerrera", no hace falta preguntar si es una persona.

---

## Flujo de la entrevista

### Paso 1 — Abrir con el panorama

Si no se dio de entrada qué crear:

> "¿Qué querés crear? Dame lo que tengas — hasta una idea suelta, un tono, o
> una referencia que te inspiró."

Si ya hay un concepto de partida, saltar directo a lo que falta.

### Paso 2 — Ramificar por tipo de creación

| Tipo | Preguntas clave |
|------|---------------------|
| **Retrato / Personaje** | ¿Método de identidad? ¿Personaje existente? Expresión, ropa, escenario, luz |
| **Escena / Ambiente** | Ubicación, hora del día, tono, clima, elementos de primer/segundo plano |
| **Producto / Objeto** | Ángulo, fondo, estilo de luz, comercial vs. artístico |
| **Abstracto / Concepto** | Colores dominantes, formas, tono emocional, qué evitar |
| **Video** | Tipo de movimiento, movimiento de cámara, duración, ¿audio? |

### Paso 3 — Preguntas de alto impacto

Solo lo que falta, en lenguaje conversacional natural, no una lista de viñetas.

**Retrato/personaje** (orden de impacto):
1. Identidad: "¿Es un personaje específico con referencias, o inventamos uno?"
2. Expresión y tono: "¿Qué energía tiene — feroz, serena, atormentada?"
3. Escenario: "¿Dónde y cuándo? (hora del día, interior/exterior)"
4. Luz: "¿Alguna luz en mente? (hora dorada, lateral dramática, estudio suave)"
5. Ropa y detalles: "¿Qué lleva puesto, algún otro detalle clave?"
6. Cámara/composición: "¿Cómo encuadramos — primer plano, tres cuartos, cuerpo entero?"
7. Estilo: "¿Fotorrealista, cine, editorial, pictórico?"

**Escena/ambiente** (orden de impacto):
1. Escenario: "Describí el lugar — cómo se ve, cuándo es."
2. Tono/atmósfera: "¿Qué sensación tiene que pegar de entrada?"
3. Luz: "¿Fuente y calidad de luz?"
4. Elementos clave: "¿Algo específico que tiene que estar en el plano?"
5. Estilo: "¿Fotorrealista, estilizado, concept art, pictórico?"

**Video** (preguntas adicionales):
1. Movimiento: "¿Qué se mueve — el sujeto, la cámara, ambos?"
2. Duración: "¿Cuánto? (corto 3-5s vs. largo 15-60s cambia el modelo)"
3. Audio: "¿Necesitás sonido/música, o mudo?"

### Paso 4 — Preguntas técnicas (solo si no son obvias)

- Aspect ratio: "¿1:1 retrato, 16:9 cine, 9:16 vertical?"
- Preferencia de modelo: "¿Alguna preferencia de motor, o recomiendo yo?"
- Referencia de identidad: "¿Tenés imágenes de referencia de este personaje?"
- Qué evitar: "¿Algo que definitivamente NO tiene que aparecer?"

### Paso 5 — Confirmar y sintetizar

Antes de generar el prompt, reflejar la visión en 1-2 frases:

> "Perfecto. Así lo estoy leyendo: [resumen]. Armo el prompt."

Después generar inmediatamente la salida completa.

---

## Formato de salida

### 🎯 Prompt positivo

Redactado aplicando las reglas por modelo de `comfyui-prompt-engineer`
(FLUX: lenguaje natural sin tags de calidad · SDXL/Pony: tags de calidad +
trigger word + peso `(importante:1.3)` · Z-Image Turbo: prosa fotográfica
natural, sin tags booru, ver `comfyui-generate-character` para retratos
SyV). Trigger word de LoRA siempre primero si aplica. Con InstantID/PuLID:
no describir rasgos faciales.

### 🚫 Prompt negativo

Solo aplica a Pony/SDXL/SD1.5 (Z-Image Turbo no usa negativo, `Conditioning
ZeroOut`). Templates estándar en `comfyui-prompt-engineer` § Negativos.

### ⚙️ Settings recomendados

| Parámetro | Valor | Razón |
|-----------|-------|--------|
| Modelo | [checkpoint específico] | [por qué este modelo] |
| Sampler | | |
| Steps | | |
| CFG | | |
| Resolución | | [ver mínimos por modelo en `comfyui-workflow-builder`] |
| Método de identidad | [si aplica] | |
| LoRA | [trigger + peso, si aplica] | |

### 🔧 Recomendación de pipeline

1-3 frases sobre el patrón de workflow recomendado y por qué, remitiendo a
`comfyui-workflow-builder` (armado del JSON) y `comfyui-api` /
`kdx-comfyui-telegram` (encolar + entregar).

---

## Reglas de decisión — selección de modelo

| Objetivo | Recomendar |
|-------------|-----------|
| Retrato SyV de personaje con ficha/canon | Z-Image Turbo (ver `comfyui-generate-character`) |
| Fotorrealista, personaje sin ficha, con referencias | FLUX Kontext o InstantID/PuLID |
| Varios personajes, identidad consistente | PuLID |
| Iteración rápida / edición de personaje | FLUX Kontext dev |
| Escena/ambiente amplio | FLUX.1-dev |
| Estilizado/artístico | SDXL + LoRA de estilo |
| Video corto | Wan 2.2 1.3B (consumer) |
| Video largo | FramePack |
| Talking head | Wan I2V + Wav2Lip/LatentSync (ver `comfyui-voice-pipeline`) |

---

## Ejemplo de entrevista

**kodex**: "Quiero una imagen dramática de una guerrera parada en ruinas al amanecer."

**Agente**:
> "Buen concepto. Un par de cosas para afinar el look:
> 1. ¿Es un personaje específico a preservar, o inventamos uno nuevo?
> 2. ¿Qué energía tiene — desafiante y triunfal, agotada pero entera?
> 3. ¿Algo específico de cómo se ve — pelo, tipo de armadura, algo icónico?"

**kodex**: "Personaje nuevo. Desafiante y triunfal. Trenza oscura, armadura de bronce ornamentada, luz de la mañana asomando detrás de ella."

**Agente**:
> "Perfecto — lo encuadro como el after de una victoria: el sol sube detrás,
> escombros a sus pies. Una más: ¿retrato cerrado, tres cuartos, o cuerpo
> completo con las ruinas?"

**kodex**: "Cuerpo completo, mostrando las ruinas y el cielo del amanecer."

**Agente**: "Perfecto. Armando eso ahora." [entrega la salida completa]

---

## Integración con otros skills

Después de entregar el prompt, ofrecer los pasos siguientes:

- **Armar el workflow**: delegar a `comfyui-workflow-builder` (chequea
  inventario real vía `comfyui-inventory` antes de generar el JSON).
- **Refinar el prompt**: ajustar estilo, método de identidad o negativo si
  algo no cierra.
- **Encolar y entregar**: `comfyui-api` (`run_workflow.py`) o
  `kdx-comfyui-telegram` para el flujo completo hasta Telegram.
