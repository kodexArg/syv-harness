---
name: comfyui-troubleshooter
description: Diagnosticá errores de ComfyUI, fallas de workflow y problemas de calidad. Sugiere fixes basados en patrones de error conocidos, dependencias faltantes y workarounds de la comunidad. Usar cuando un workflow de ComfyUI falla o el resultado no es el esperado.
---

# comfyui-troubleshooter — diagnóstico de ComfyUI

Cuatro categorías: servidor, workflow, calidad, rendimiento.

## Proceso

### 1. Clasificar el error

| Categoría | Síntomas | Primer chequeo |
|---|---|---|
| Servidor | connection refused, timeout, crash | `comfyctl status` (skill `comfyui`) |
| Workflow | node errors, inputs faltantes, type mismatch | validar `class_type` y conexiones |
| Calidad | artefactos, identidad incorrecta, blur | revisar CFG, pesos, resolución |
| Rendimiento | OOM, generación lenta, errores de VRAM | uso de VRAM, tamaño de modelos |

### 2. Reunir contexto

Mensaje exacto de error · workflow ejecutado · modelos involucrados
(checkpoint/LoRA/ControlNet) · settings (CFG, steps, resolución, sampler) ·
hardware.

## Top 10 errores más comunes

1. **"CUDA out of memory"** → FP8 (`--fp8_e4m3fn-unet`), VAE tileado, bajar
   resolución, reiniciar ComfyUI (limpia fragmentación).
2. **"Node type not found"** → instalar el paquete vía ComfyUI-Manager.
3. **"Expected scalar type BFloat16 but found Float"** → mismatch de
   precisión, usar `--force-fp16` o nodos con precisión consistente.
4. **Caras quemadas/sobreexpuestas** → bajar CFG (InstantID: 4-5), reducir
   peso del método de identidad.
5. **"No model found at path"** → verificar nombre exacto y subcarpeta.
6. **Watermark a 1024x1024** → usar 1016x1016 o 1020x1020.
7. **Identidad no matchea la referencia** → mejor imagen de referencia
   (clara, de frente), subir peso de IP-Adapter a 0.8+.
8. **Flicker en video** → bajar denoise de FaceDetailer a 0.3, deflicker,
   subir overlap de AnimateDiff a 4+.
9. **Cola trabada** → `POST /interrupt` → `POST /free` → reiniciar.
10. **Generación lenta** → sacar `--lowvram` si sobra VRAM, usar
    `--highvram`, SageAttention para Wan.

## Árbol de decisión — calidad

```
SALIDA RARA
├─ Caras mal
│  ├─ plástica/muy suave → LoRA de textura de piel (0.2-0.4)
│  ├─ identidad incorrecta → subir peso, mejor referencia
│  ├─ quemada → CFG 4-5, bajar peso InstantID
│  └─ deformada → agregar "bad anatomy, deformed" al negativo
├─ Colores mal
│  ├─ sobresaturado → bajar CFG, negativo "oversaturated"
│  └─ lavado → confirmar VAE cargado, probar otro scheduler
└─ Composición
   ├─ ignora el prompt → subir CFG un poco, simplificar prompt
   └─ pose incorrecta → ControlNet OpenPose con referencia
```

## Dependencias faltantes

- **Nodo faltante**: identificar paquete por `class_type`, instalar vía
  ComfyUI-Manager o `git clone` en `custom_nodes/`, reiniciar.
- **Modelo faltante**: nombre exacto + URL + carpeta destino; para modelos
  grandes (>10GB) usar `huggingface-cli download`.
- **Incompatibilidad de versión**: `git pull` en el root de ComfyUI, o
  pinnear la versión del nodo si la última rompe algo.

## Escalamiento

Si nada de esto resuelve: buscar en GitHub Issues de ComfyUI o del paquete
del nodo específico, o r/comfyui.
