> **EJECUTADA (2026-07-02):** los injertos recomendados en este reporte ya
> fueron aplicados. Se conserva como registro de la decisión.

# Divergencia ComfyUI: Family A (`SyV/.agents/skills`) vs Family B (`syv-harness/skills`)

Reporte de solo-lectura para la decisión de merge de kodex. No se modificó
ningún archivo fuera de este reporte.

**Conjunto de overlap real (mismo dirname en ambas familias):**
`comfyui-api`, `comfyui-prompt-engineer`, `comfyui-troubleshooter`,
`comfyui-video-pipeline`, `comfyui-workflow-builder`.

(Nota: el nombre `comfyui-character-gen` de A NO es el mismo skill que
`comfyui-generate-character` de B — dirnames distintos, no se tratan como
overlap aquí; ver §2 y §3.)

---

## 1. Los 5 skills con overlap directo

### 1.1 `comfyui-api`

| | A | B |
|---|---|---|
| Tamaño | 173 líneas | 79 líneas |
| Idioma | Inglés | Español (SyV house style) |
| Estructura | Config, modos online/offline, operaciones API, polling, **validación de workflow contra inventory**, tabla de errores | Config, operaciones API (idéntico contrato HTTP), polling, tabla de errores, **sección "Dónde entregar en SyV"** |

- **Solo en A**: sección de validación pre-queue contra `comfyui-inventory`
  (leer `state/inventory.json`) — pero ese contrato es **fantasma**: no existe
  `state/inventory.json` en ningún lado de `~/Dev/SyV` (verificado). Es un
  scaffold genérico nunca cableado a la realidad del proyecto.
- **Solo en B**: complementariedad explícita con el skill `comfyui`
  (`comfyctl url`, gestión de servidor) — ese skill sí existe, con scripts
  reales (`comfyctl`, `find_comfy.py`). También fija el destino real de
  entrega: `syv-image-generation/prompts/inbox/<slug>/preview.png`.
- **Señal de staleness en A**: `client_id: "video-agent"` (nombre de un
  proyecto/agente que no está en ningún lado de SyV hoy). B usa `"syv-agent"`.
- **Recomendación**: **keep-B**, injertar de A solo el bloque de operaciones
  puntuales que B omite (`/free` con detalle de `unload_models`, ya está;
  nada crítico falta). Nada de A vale la pena traer — el "faltante" (inventory
  check) es dead code, no una capacidad real.

### 1.2 `comfyui-prompt-engineer`

| | A | B |
|---|---|---|
| Tamaño | 185 líneas | 74 líneas |
| Modelos cubiertos | FLUX, SDXL, SD1.5, Wan, AnimateDiff | FLUX, SDXL/Pony, SD1.5, Wan, **Z-Image Turbo** |
| Identidad | InstantID, PuLID, IP-Adapter FaceID, FLUX Kontext, LoRA — con **ejemplos de prompt completos** para cada uno | Mismos métodos, resumidos a 1-2 líneas cada uno, sin ejemplos largos |

- **Falta crítica en A**: cero mención de **Z-Image Turbo**, el modelo
  canónico de SyV desde junio 2026 (CFG 1 sin negativo, text encoder Qwen3-4B,
  nada de tags booru). Esto no es un detalle menor — es el modelo que SyV usa
  HOY. A quedó desactualizado apenas cambió el stack.
- **Fuerte en A**: ejemplos de prompt "good vs bad" concretos por modelo
  (útil como material de referencia/entrenamiento), y notas más ricas sobre
  AnimateDiff que B omite del todo.
- B enlaza correctamente al flujo real (`comfyui-generate-character`,
  `prompts/whitelist.md` de `syv-image-generation`) — A enlaza a
  `projects/{project}/characters/{name}/profile.yaml`, que tampoco existe.
- **Recomendación**: **merge** — base B (tiene el modelo vigente y los
  enlaces reales) + injertar de A: (1) los ejemplos concretos "good/bad
  prompt" por modelo como bloque de referencia opcional, (2) la sección
  AnimateDiff completa, (3) el detalle de pesos/CFG de PuLID/IP-Adapter que A
  tiene más desarrollado.

### 1.3 `comfyui-troubleshooter`

| | A | B |
|---|---|---|
| Tamaño | 156 líneas | 75 líneas |
| Contenido | Prácticamente 1:1 — B es una traducción condensada fiel de A | — |

- Única diferencia sustantiva: B reemplaza el chequeo "¿ComfyUI está
  corriendo?" por `comfyctl status` (real, vivo) en vez del genérico
  `/system_stats` de A. B es estrictamente igual o mejor aquí.
- A tiene una referencia a `foundation/hardware-profile.md` que no existe en
  el filesystem real (otro scaffold fantasma).
- **Recomendación**: **keep-B**. No hay nada en A que valga la pena traer;
  es el par con menor divergencia real de todo el lote.

### 1.4 `comfyui-video-pipeline`

| | A | B |
|---|---|---|
| Tamaño | 207 líneas | 94 líneas |
| Contenido | Traducción condensada fiel, igual que el caso anterior | — |

- **Solo en A**: tabla de "frame count guide" (duración→frames a 16fps) y
  tabla completa de Motion LoRAs de cámara (Zoom/Pan/Tilt/Roll) — detalle
  útil y no obsoleto, se perdió en la condensación de B.
- **Solo en A**: pipeline de "Talking Head" referencia
  `comfyui-voice-pipeline` y `video-assembly` — ambos skills SOLO existen en
  A (ver §2), así que ese enlace es válido únicamente si se migran esos dos.
- B reemplaza correctamente la entrega a `video-assembly` (skill de A, no
  migrado) por la convención real `syv-image-generation/prompts/inbox/`.
- **Recomendación**: **merge** — base B + injertar de A: (1) tabla de frame
  count por duración, (2) tabla de Motion LoRAs de cámara. Ambas son tablas
  de referencia estáticas, cero riesgo de estar obsoletas, alto valor.

### 1.5 `comfyui-workflow-builder`

| | A | B |
|---|---|---|
| Tamaño | 182 líneas SKILL.md + **837 líneas de `eval/`** (arnés de test: EVAL.md, test-cases.yaml, benchmark.yaml, run-eval.sh, trigger-tests.yaml) | 113 líneas, sin eval/ |
| Plantilla base | FLUX (txt2img completo, JSON válido) | **Z-Image Turbo** (txt2img completo, JSON válido, con nodos reales: `UnetLoaderGGUF`, `ModelSamplingAuraFlow`, `qwen_3_4b.safetensors`) |
| Patrón "Talking Head" | Sí (en la tabla de patrones) | No (correctamente omitido — depende de skills que no existen en B) |

- **La diferencia decisiva**: B tiene la plantilla JSON ejecutable del modelo
  vigente de SyV (Z-Image Turbo) con nombres de nodo/archivo reales y
  enlaza a `workflows/syv_zimage_turbo.json` como referencia versionada real.
  A no tiene ni idea de que Z-Image Turbo existe — su única plantilla es
  FLUX, que en SyV hoy es legacy.
- **Único activo grande y real de A**: el arnés de `eval/` (837 líneas) —
  esto SÍ es una capacidad de verdad (test cases, benchmark, script de
  ejecución), no scaffold fantasma. Vale la pena revisarlo aparte para ver
  si es genérico (portable a B) o está atado a los nombres de nodo de FLUX.
- **Recomendación**: **merge** — base B (plantilla Z-Image Turbo vigente) +
  injertar de A: (1) la tabla completa de VRAM estimation (A tiene más filas
  — FaceDetailer, AnimateDiff — que B recortó), (2) evaluar migrar el arnés
  `eval/` completo como mejora aparte (no bloquea el merge de contenido, es
  trabajo adicional).

---

## 2. Skills exclusivos de Family A — veredicto candidato

| Skill | Propósito (1 línea) | Veredicto candidato |
|---|---|---|
| `comfyui-character-gen` | Generación de personaje con preservación de identidad (InstantID/PuLID/IP-Adapter/Kontext), multi-referencia, edición iterativa | **Retire** — superseded por `comfyui-generate-character` de B, que ya cubre el flujo real de personajes SyV con Z-Image Turbo (modelo vigente); A no lo sabe usar. |
| `comfyui-inventory` | Descubrir/cachear modelos, custom nodes y capacidades instaladas (online/offline) | **Migrate-to-harness** (con reescritura) — la idea es sana (nadie en B resuelve "qué está instalado"), pero su contrato `state/inventory.json` es dead code; si se migra, reimplementar contra `comfyctl`/`/object_info` real, no el JSON fantasma. |
| `comfyui-lora-training` | Preparar datasets y configurar entrenamiento de LoRA (FLUX: AI-Toolkit/SimpleTuner/FluxGym; SDXL: Kohya_ss) | **Genuinely project-private / evaluar vigencia** — SyV migró a Z-Image Turbo que no usa LoRA de personaje del mismo modo (ver `comfyui-generate-character`, "sin LoRA de estilo"). Antes de migrar, confirmar con kodex si el entrenamiento LoRA sigue en el roadmap. |
| `comfyui-prompt-interview` | Entrevista guiada (4-7 turnos) para sintetizar prompt antes de generar | **Migrate-to-harness** — capacidad real y sin equivalente en B; útil como flujo conversacional previo a `comfyui-prompt-engineer`. Sin señales de staleness obvias en lo revisado. |
| `comfyui-research` | Monitorea YouTube/GitHub/HuggingFace por modelos/técnicas nuevas, flags staleness | **Migrate-to-harness** — utilidad genérica de mantenimiento, no específica de SyV; valdría la pena tenerla para evitar que vuelva a pasar lo de Z-Image Turbo (A quedó ciego al cambio de modelo). |
| `comfyui-video-production` (539 líneas) | Orquestación end-to-end de producción de video con gates de validación y recovery (img2vid/txt2vid/vid2vid/multi-shot) | **Migrate-to-harness (revisar tamaño)** — es la pieza más grande y más "de producto" de A; puede solapar en intención con `comfyui-video-pipeline` de B pero a nivel de orquestación superior, no de motor. Revisar si vale fusionar en vez de copiar entero. |
| `comfyui-voice-pipeline` | TTS/voice cloning/lip-sync (Chatterbox, F5-TTS, RVC, ElevenLabs) | **Migrate-to-harness** — sin equivalente en B, capacidad real y no trivial de recrear. |
| `project-manager` | Gestión de proyectos de producción de video: perfiles de personaje, manifests, historial de workflow | **Retire (probable)** — depende del scaffold `projects/{project}/` fantasma; su reemplazo natural en SyV es la convención real `syv-image-generation/` (AGENTS.md + carpetas por entrega), que ya gobierna sin necesidad de este skill. |
| `video-assembly` | Ensamblado final de video (FFmpeg/Remotion): concat, mezcla de audio, transiciones, export | **Migrate-to-harness** — capacidad real, sin equivalente en B, necesaria en cuanto haya pipeline de video de punta a punta. |
| `video-publisher` | Publicar a YouTube, orquesta youtube-uploader/strategy/plan-new-video | **Genuinely project-private / verificar dependencias** — orquesta OTROS skills (`youtube-uploader`, etc.) que no fueron parte de este análisis; antes de migrar, confirmar que esos skills dependientes existen y dónde viven. |

---

## 3. Skills exclusivos de Family B (contexto, no pedido explícitamente pero relevante)

- **`comfyui`**: control de ciclo de vida del servidor (`comfyctl`
  start/stop/status/restart, detección de root, MCP health-check). Sin
  equivalente en A. Es la base que `comfyui-api` y `comfyui-troubleshooter`
  de B ya asumen — **cualquier plan de merge debe preservarlo intacto**.
- **`comfyui-generate-character`**: el flujo real de retrato de personaje SyV
  (Z-Image Turbo, prompt subjetivo). Es el reemplazo funcional de
  `comfyui-character-gen` de A.
- **`kdx-comfyui-telegram`**: encolar + pollear + mandar resultado a
  Telegram. Sin equivalente en A.

---

## 4. Tabla resumen (lectura < 1 minuto)

| Skill | Veredicto | Injertar de A |
|---|---|---|
| `comfyui-api` | keep-B | nada relevante |
| `comfyui-prompt-engineer` | **merge** | ejemplos good/bad por modelo, sección AnimateDiff, detalle PuLID/IP-Adapter |
| `comfyui-troubleshooter` | keep-B | nada relevante |
| `comfyui-video-pipeline` | **merge** | tabla frame-count por duración, tabla Motion LoRAs de cámara |
| `comfyui-workflow-builder` | **merge** | tabla VRAM extendida (FaceDetailer/AnimateDiff); evaluar migrar `eval/` (837 líneas) aparte |
| `comfyui-character-gen` (solo A) | retire | — |
| `comfyui-inventory` (solo A) | migrate (reescribir) | — |
| `comfyui-lora-training` (solo A) | confirmar vigencia con kodex | — |
| `comfyui-prompt-interview` (solo A) | migrate | — |
| `comfyui-research` (solo A) | migrate | — |
| `comfyui-video-production` (solo A) | migrate (revisar solapamiento) | — |
| `comfyui-voice-pipeline` (solo A) | migrate | — |
| `project-manager` (solo A) | retire (probable) | — |
| `video-assembly` (solo A) | migrate | — |
| `video-publisher` (solo A) | verificar dependencias antes de migrar | — |

**Patrón general**: Family A es más rica en detalle de referencia estático
(tablas, ejemplos de prompt, arnés de eval) pero **estructuralmente
desactualizada** — no conoce Z-Image Turbo (el modelo canónico vigente de
SyV desde junio 2026) y varios de sus contratos (`state/inventory.json`,
`projects/{project}/`, `foundation/hardware-profile.md`) son scaffolding que
nunca se materializó en el filesystem real. Family B está alineada al modelo
vigente y a las convenciones reales de `syv-image-generation/` y `comfyctl`,
pero es más lacónica y perdió detalle de referencia útil al condensar/traducir.

### Estimación de esfuerzo del merge recomendado

- 3 merges de contenido (`comfyui-prompt-engineer`, `comfyui-video-pipeline`,
  `comfyui-workflow-builder`): injertos puntuales de tablas/ejemplos ya
  identificados arriba, sin reescritura estructural → **~1-1.5h** en total
  (20-30 min por skill: copiar sección, traducir/adaptar tono, verificar que
  no reintroduce referencias fantasma).
- 2 keep-B sin cambios (`comfyui-api`, `comfyui-troubleshooter`) → 0h.
- Migración de los 6 skills "migrate-to-harness" de A (inventory,
  prompt-interview, research, video-production, voice-pipeline,
  video-assembly): cada uno requiere traducción a español + reescritura de
  cualquier contrato fantasma contra la realidad (`comfyctl`,
  `syv-image-generation/`) → **~30-45 min por skill** → **~3-4.5h** en total,
  siendo `comfyui-video-production` (539 líneas) el más costoso.
- 2 decisiones pendientes de kodex antes de tocar código
  (`comfyui-lora-training` vigencia, `video-publisher` dependencias): 0h de
  código, solo una conversación.
- **Total estimado del paquete completo (merges + migraciones "seguras”):
  ~4.5-6h**, sin contar `eval/` (harness de test, esfuerzo aparte a estimar
  si kodex decide portarlo).
