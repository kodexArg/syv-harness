---
name: syv-md-to-html
description: >-
  RENDERIZÁ de forma DETERMINISTA un archivo .md del corpus SyV (Obsidian
  Flavored Markdown: frontmatter, wikilinks [[...]], callouts > [!type], marcas
  <mark> de Highlightr, tablas, código) en UN .html autocontenido con la estética
  "Diseño Verde" del syv-design-system. A diferencia de /syv-reporte (que llena
  una plantilla con criterio del modelo), este skill NO interpreta ni resume: una
  biblioteca (Python `markdown`) hace el render, mismo input → mismo output byte a
  byte. Es el equivalente HTML del preview.css del proyecto. Usá cuando kodex pida
  "/syv-md-to-html", "renderizá este .md a html", "el mismo markdown pero en html",
  "una página del corpus para el navegador / determinista".
---

# syv-md-to-html — render determinista de Markdown → HTML (Diseño Verde)

Convierte **un** `.md` del corpus en **un** `.html` autocontenido, mobile-first,
con la identidad de **Subordinación y Valor**. **Determinista**: el render lo hace
la biblioteca `markdown` de Python — no hay modelo en el lazo. El mismo archivo
produce siempre el mismo HTML. Es la versión "página" del [`preview.css`] de
VSCode, pero exportable y con el **logo arriba**.

> [!important] Qué NO es
> No es `/syv-reporte`. Aquél **interpreta** el markdown y elige componentes con
> criterio (variable). Éste **transcribe** fielmente el markdown a HTML, siempre
> igual. Si querés un reporte curado → `/syv-reporte`. Si querés *este .md tal
> cual, pero en HTML lindo* → `/syv-md-to-html`.

## Qué hay en el skill

```
syv-md-to-html/
└── render.py    ← el motor: preprocesa OFM + render markdown + plantilla inline
```

Todo (CSS, logo, plantilla) vive **inlineado en `render.py`**. No hay archivos
externos que linkear; el `.html` que sale es autocontenido (fuentes desde Google
Fonts, nada más).

## El SSOT del diseño

Los tokens (`--syv-*`), la tipografía y las reglas de estética son espejo de
**`syv-design-system/INDEX.md`** (paleta verde olivo, un único glow neón de fondo,
Nunito + DM Mono + Saira Stencil One, todo en minúscula salvo el kicker, sin
tarjetas con borde). Si el design system cambia, actualizá los tokens dentro de
`render.py` y no derives valores nuevos acá.

## Uso

```bash
uv run --with markdown \
  ~/.claude/skills/syv-md-to-html/render.py <input.md> [-o <output.html>]
```

- Sin `-o`, escribe `<input>.html` al lado del `.md`.
- Imprime la ruta absoluta del `.html` generado (única salida en stdout).
- Requiere `uv` (Python 3.13+) y el paquete `markdown` (lo trae `--with markdown`).

## Qué traduce (OFM → HTML)

| Entrada (Obsidian Flavored Markdown) | Salida |
|---|---|
| frontmatter YAML | `kicker` (folder · entidad · fecha) + `.doc-title` + `.lead` (description) |
| `# / ##` … encabezados | `<h1>…<h6>` (minúscula vía CSS; `h1` = verde) |
| `[[ruta\|Etiqueta]]` · `[[slug]]` | `<a class="wikilink">` (celeste punteado, `href="#"`) |
| `> [!type]- Título` + cuerpo | `<aside class="callout note\|ok\|warn\|bad">` |
| `>` cita normal | `<blockquote>` (barra verde a la izquierda) |
| `<mark style="background:rgb(...)">` | mapeado al protocolo Highlightr (rojo/naranja/amarillo/gris/verde) |
| tablas | `<table>` envuelta en `.table-scroll` (scroll horizontal en mobile) |
| `` ``` `` código | `<pre><code>` con hairline |
| `---` | `<hr>` |

Tipos de callout reconocidos → clase: `info/note/abstract`→note · `tip/success/check`→ok ·
`warning/question/caution`→warn · `danger/error/bug`→bad · `important/quote/example`→neutro.

## Reglas de oro

- **Determinista**: no edites el HTML a mano ni "mejores" el contenido. Si el
  resultado no convence, se ajusta `render.py` (la plantilla) o el `.md` fuente,
  nunca el output.
- **Respetá el design system**: paleta cerrada `--syv-*`. Neón `#34E867` **solo**
  en el glow de fondo. Sin cajas con borde alrededor de la prosa.
- **Self-contained**: un solo `.html`; única dependencia externa = Google Fonts.
- **Siempre con el logo arriba** (marca militar + wordmark). No lo quites.
- **El corpus no se toca**: el `.md` fuente es de solo lectura; este skill solo
  **lee** y produce un `.html` derivado aparte.
- **Ubicar el archivo vía SSOT**: si no tenés ya la ruta exacta, resolvela con
  `mcp__markdown-vault-syv__search`/`list_documents` (nunca `grep`/`find` sobre
  el corpus como método de búsqueda — ver `.claude/rules/mcp-es-la-ssot.md`).
  Una vez tenés el path relativo, `render.py` lee el archivo directo del
  filesystem del vault (necesita el path real para el render determinista).

## Salida y verificación

1. Generá el `.html` con el comando de arriba.
2. Abrilo en el navegador (MCP `chrome-devtools`: `navigate_page` a la ruta
   `file://…`) y verificá: arranca con el logo, una sola columna en mobile,
   callouts/wikilinks/marcas bien, nada de neón salvo el glow de fondo.
3. Reportá la ruta absoluta del `.html`.
