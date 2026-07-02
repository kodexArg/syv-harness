---
name: comfyui-research
description: >
  Investigá modelos, técnicas y novedades recientes de ComfyUI (canales de
  YouTube, repos de GitHub, HuggingFace) y actualizá `references/models.md`
  con hallazgos fechados. Usar en pedidos como "¿hay algo nuevo en ComfyUI?",
  "investigá modelos de video nuevos", "¿este modelo sigue siendo el mejor
  para X?", "chequeá si mi info de ComfyUI está desactualizada". Existe
  precisamente para que no vuelva a pasar lo de Z-Image Turbo (SyV cambió de
  modelo canónico en jun-2026 y el conocimiento viejo quedó ciego al cambio).
  NO cubre generación de imágenes/video en sí, ni troubleshooting de errores
  ya ocurridos (`comfyui-troubleshooter`).
metadata: {"openclaw":{"emoji":"🔬","os":["darwin","linux","win32"]}}
---

# comfyui-research — vigilancia de novedades ComfyUI

Mantiene el conocimiento de ComfyUI al día monitoreando fuentes reales,
extrayendo hallazgos y marcando qué puede estar desactualizado — para no
repetir el caso Z-Image Turbo (SyV migró de FLUX/Family-A-vintage al modelo
canónico vigente y el conocimiento viejo no se enteró).

## Cuándo se invoca

- A pedido: "investigá novedades de ComfyUI", "¿qué hay nuevo en modelos de video?"
- Antes de recomendar un modelo/técnica que no se revisó en los últimos 2-3 meses
- Cuando algo del stack SyV (Z-Image Turbo, Wan, AnimateDiff) parece haber
  cambiado y hace falta confirmar

## Fuentes a monitorear

Ver `references/watch-list.yaml` para la lista completa y editable de
canales/repos/fuentes. No hardcodear la lista en este SKILL.md — el YAML es
la fuente viva, se edita ahí cuando cambian los canales relevantes.

Tres tipos de fuente:
- **YouTube** (extracción de técnicas): canales de tutoriales/deep-dives de
  ComfyUI. Usar `WebSearch`/`WebFetch` para transcripciones o resúmenes
  recientes — no asumir un skill `youtube-video-analyst` disponible salvo
  que esté instalado en este harness.
- **GitHub** (`comfyanonymous/ComfyUI` y custom_nodes relevantes): releases,
  breaking changes, nuevos modelos soportados.
- **HuggingFace** (`huggingface.co/models?sort=trending`, filtro
  diffusers/video/audio/text-to-image): nuevos checkpoints, variantes,
  requisitos de VRAM.

## Proceso

1. **Descubrir**: buscar en las tres fuentes novedades de los últimos 30
   días (WebSearch, con el año actual en la query).
2. **Extraer**: por cada hallazgo — nombre del modelo/técnica, fuente,
   requisitos (VRAM, dependencias), y si ya hay nodo ComfyUI que lo soporte.
3. **Comparar contra el stack SyV vigente**: el modelo canónico de imagen es
   Z-Image Turbo (ver `comfyui-generate-character` /
   `comfyui-workflow-builder`); de video, Wan 2.2 / AnimateDiff (ver
   `comfyui-video-pipeline`). Si el hallazgo supera o reemplaza algo del
   stack actual, señalarlo explícitamente — no como nota al pie.
4. **Reportar**: resumen directo a kodex de qué cambió y qué acción sugiere
   (actualizar un skill, probar el modelo nuevo, ignorar por ahora). No
   existe un archivo de caché de "última corrida" — cada invocación es una
   búsqueda fresca; mantener el estado en la conversación/handoff, no en un
   JSON de estado que nadie lee después.

## Auditoría de vigencia (staleness)

Antes de recomendar un modelo/técnica en cualquier otro skill ComfyUI del
harness, preguntarse: ¿esto se confirmó en los últimos 2-3 meses? Si no,
correr una investigación puntual sobre ese ítem específico antes de dar la
recomendación por buena. Umbral más laxo para técnicas de composición
(6 meses), más estricto para nombres de modelo/checkpoint concretos
(2-3 meses, dado el ritmo de releases 2026).

## Integración con otros skills

| Skill | Qué aporta la investigación |
|-------|-------------------|
| `comfyui-workflow-builder` | Confirma que modelos/nodos recomendados siguen vigentes |
| `comfyui-generate-character` | Alerta si aparece un método de identidad mejor que el actual |
| `comfyui-video-pipeline` | Señala nuevos modelos de video (updates de Wan, motores nuevos) |
| `comfyui-voice-pipeline` | Rastrea releases de herramientas de voz |
| `comfyui-troubleshooter` | Suma workarounds descubiertos por la comunidad |

## Referencia

- `references/watch-list.yaml` — fuentes monitoreadas (única fuente viva de la lista)
