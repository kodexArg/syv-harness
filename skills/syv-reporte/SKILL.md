---
name: syv-reporte
description: >-
  CONVERTÍ un markdown dado (prosa, listas, código, tablas, callouts estilo
  Obsidian, bloques ```mermaid) en UN HTML autocontenido, 100% mobile-first, con
  la estética "Diseño Verde" del syv-design-system y SIEMPRE arrancando con el
  logo (principal) de Subordinación y Valor. Es la variante SyV de
  kdx-report: más simple, plana y respetuosa del design system — sin las
  tarjetas con borde de aquella. CONVIERTE markdown→HTML en un formato fijo; NO
  escribe, resume ni investiga el contenido — el que llama provee el markdown y,
  si no hay, el skill lo pide. Usá cuando kodex pida "un reporte SyV en html",
  "/syv-reporte", "esto en html con el diseño verde / para el celular", una ficha
  del universo, un resumen de canon, o un estado en la estética de SyV.
---

# syv-reporte — markdown → HTML mobile-first (Diseño Verde)

Convierte un markdown **ya provisto** en **un** archivo `.html` autocontenido,
mobile-first, con la identidad de **Subordinación y Valor**: warm near-black,
verde olivo racionado, un único glow neón de fondo, Nunito + DM Mono + Saira
Stencil One, y el **logo arriba de todo**. Es la hermana SyV de
`kdx-report`, pero **más plana**: sin tarjetas con borde — la profundidad
la dan el glow, los hairlines y la tipografía (igual que el design system).

> [!important] Qué NO hace
> No redacta, no resume, no investiga. **Convierte** el markdown que te pasan.
> Si no te pasan markdown, pedilo en una línea y frená.

## Qué hay en el skill (todo listo)

```
syv-reporte/
├── templates/report.html       ← el artefacto canónico: CSS inlineado + brand + slot
├── references/
│   ├── components.md           ← catálogo de componentes (HTML para pegar)
│   ├── markdown-map.md         ← reglas md → HTML (incl. callouts Obsidian, frontmatter)
│   ├── mermaid-guide.md        ← tema mermaid verde + kit de classDef
│   └── icons.md                ← íconos lucide inline (currentColor)
└── assets/
    ├── logo-mark.svg           ← marca militar (PRINCIPAL) — ya inlineada en el template
    ├── logo-mark-argentina.svg ← variante institucional
    └── favicon.svg
```

El **CSS y el logo ya viven inlineados** en `templates/report.html`. No hay que
compilar nada ni linkear hojas externas.

## Flujo (determinista)

1. **¿Hay markdown?** Si no, pedilo y frená. No inventes contenido.
2. **Copiá** `templates/report.html` como base del nuevo artefacto.
3. **Brand** (siempre primero): el **lockup ORIGINAL del design system** —
   marca **militar** (cross + chevrons) a la **izquierda** + wordmark
   `SUBORDINACIÓN y VALOR` en una línea + sub-línea mono. Mobile-first y
   **ocupa el ancho de la pantalla** (el wordmark escala con `vw`). Para algo
   institucional/argento, recoloreá la marca a la variante `argentina` (cross
   `#8FB8D6`, chevrons `#EEE8DC` y `#8FB8D6`, sin opacidad). La sub-línea de la
   marca es **fija**: `diégesis · canon · cronología` (no por-reporte). El
   sector/fecha del reporte va en el **kicker antes del título**, no en la marca.
4. **Título / lead**: `{{TITLE}}` = `# h1` o `title` del frontmatter;
   `{{LEAD}}` = primer párrafo o `description`. **NO uses `<h1>` gigante**
   (kodex: «el # es muy grande») — el título va en `.doc-title` (tamaño h2,
   crema sólido, sin camo). El cuerpo arranca en `h2`.
5. **Renderizá el markdown** en el slot de contenido siguiendo
   `references/markdown-map.md`. **Plano por defecto** (h2/p/ul caen directo);
   usá componentes de `references/components.md` solo donde cargan significado
   (callout, chips, stat, kv, table-scroll, diagram). Íconos desde `icons.md`.
6. **Mermaid**: si hay diagramas, envolvé cada uno en `.diagram` y aplicá el
   tema de `mermaid-guide.md` (nunca `{{ }}` dentro del bloque). **Clasificá
   TODOS los nodos** para que ninguno salga claro y choque con el fondo. El
   frame ya garantiza **alto ~media pantalla + scroll horizontal** (no toques su
   CSS). Si **no** hay diagramas, borrá el `<script>` de mermaid del final.
7. **Fecha**: `{{DATE}}` con `date +%Y-%m-%d` (o el formato que pida kodex).
8. **Guardá** el `.html` (ver abajo) y reportá la ruta absoluta.

## Reglas de oro (no negociar)

- **100% mobile-first**: una columna; las tablas scrollean (`.table-scroll`), no
  rompen. Tipografía fluida con `clamp()`. Probá mentalmente a ~360px de ancho.
- **Respetá el design system**: paleta cerrada `--syv-*`. **Sin tarjetas con
  borde** alrededor de la prosa (esa es la diferencia con kdx-report). El
  único borde es el de `pre` (código), que viene del propio design system.
- **Neón solo en el glow.** `#34E867` jamás como texto/fill/borde de UI. Acento
  líder = verde olivo `#7B8A4E`.
- **Todo en minúscula** salvo el **kicker** (único uppercase).
- **Racioná el color**: ~un componente con acento por sección; el resto, prosa.
- **Self-contained**: un solo `.html`. Únicas dependencias externas = fuentes de
  Google y, si hay diagramas, el cdn de mermaid. Nada más.
- **Siempre con el logo arriba.** No quites el brand.

## Salida

- Guardá **siempre** una copia en `~/Documents/syv-reporte/<slug>-YYYYMMDD.html`
  (creá la carpeta si falta). `<slug>` = kebab-case del título.
- Si kodex nombró otra carpeta, guardá también ahí.
- **Enviar a Telegram/WhatsApp**: solo si lo pide. Si lo pide, usá el skill
  `kdx-send-to-telegram` (canal de reportes, @KdxHQBot) con el `.html`.
- Reportá la ruta absoluta del archivo (y el `message_id` si se envió).

> [!tip] Verificación rápida
> Abrí el `.html` y mirá: ¿arranca con el logo? ¿una sola columna en mobile?
> ¿nada de neón salvo el glow? ¿prosa sin cajas con borde? Si algo falla,
> corregilo antes de entregar.

## Gate de validación: drift de tokens (obligatorio)

Antes de entregar cualquier reporte, corré:

```
python3 scripts/check_drift_tokens.py
```

Compara los `--syv-*` inlineados en `templates/report.html` contra el SSOT
(`~/Dev/SyV/syv-design-system/astro+svelte/syv.tokens.css`) y deben ser
**byte-idénticos** (tras normalizar espacios). **Exit 1 bloquea la entrega**:
imprime el diff token por token (nombre · valor template · valor SSOT) más los
tokens presentes en un solo lado. Si falla, **no toques los valores vos** —
reportá el drift; la corrección del template contra el SSOT la decide kodex.
`--selftest` corre fixtures embebidos (uno OK, uno con drift forzado) para
validar el propio script.
