# Mapeo markdown → HTML (Diseño Verde)

Reglas deterministas para convertir el markdown del autor al HTML estilado. Lo
**plano** es la regla; los componentes son la excepción justificada.

## Bloques base (caen planos, sin envoltura)

| Markdown | HTML | Notas |
|---|---|---|
| `# t` | `<h1>` | uno solo por reporte; ya va en el slot tras el brand |
| `## t` | `<h2>` | sección. Precedela de un `.kicker` si querés ritmo numerado |
| `### t` | `<h3>` | subsección (peso 500) |
| `#### t` | `<h4>` | rótulo menor (warm-200) |
| párrafo | `<p>` | el primero de una sección puede ir `.lead` |
| `**x**` | `<strong>` | sube a crema |
| `*x*` / `_x_` | `<em>` | itálica |
| `==x==` | `<mark>` | resaltado verde |
| `~~x~~` | `<del>` | tachado atenuado |
| `[t](u)` | `<a href="u">` | subrayado verde |
| `` `c` `` | `<code>` | inline mono verde |
| ```` ```lang ```` | `<pre><code>` | bloque; hairline (único borde permitido) |
| `> cita` | `<blockquote>` | barra izquierda, itálica |
| `- ` / `* ` | `<ul><li>` | marker verde |
| `1. ` | `<ol><li>` | |
| `- [ ]`/`- [x]` | `<ul class="task">` | ver componente task list |
| `\| a \| b \|` | `<div class="table-scroll"><table>` | **siempre** envolver en `.table-scroll` |
| `---` | `<hr>` | divisor |
| `![alt](src)` | `<figure><img>` | embebé base64 si querés portabilidad |
| ```` ```mermaid ```` | `<div class="diagram"><pre class="mermaid">` | ver `mermaid-guide.md` |

## Callouts estilo Obsidian (kodex vive en Obsidian)

El bloque de cita con cabecera `[!tipo]` se convierte en `.callout`:

```
> [!info] información        →  <div class="callout note">  + título con icon:info
> [!note]                    →  .callout note  (celeste)
> [!tip] / [!success] / [!ok]→  .callout ok    (verde) + icon:check-circle
> [!warning] / [!caution]    →  .callout warn  (ámbar) + icon:alert-triangle
> [!danger] / [!error] / [!bug] / [!stop] → .callout bad (rojo) + icon:octagon
```
El título del callout es el texto tras `[!tipo]` (o el nombre del tipo en
minúscula si no hay). El cuerpo son las líneas `>` siguientes.

## Frontmatter / metadatos del corpus

Si el markdown trae frontmatter YAML del vault SyV (`entidad`, `alcance`,
`estado`, `facciones`, `aliases`, `tags`…), **no lo imprimas crudo**:
- `entidad`, `alcance`, `estado` → `.chips` (alcance `secreto` → chip `stop`;
  `estado` `borrador`/`propuesta` → chip `work`).
- `facciones`/`related`/`ubicaciones` (wikilinks) → `.kv` o lista de enlaces.
- `title` → el `<h1>`; `description` → el `.lead`.
- `aliases` → chips `neutral` discretos, o nada.

## Wikilinks

`[[slug]]` o `[[slug|Texto]]` → `<a href="#">Texto-o-slug</a>` (el reporte es un
artefacto suelto; los wikilinks no resuelven, dejá `href="#"` o, si conocés el
destino publicado, la URL real). Mostrá el alias legible, no el slug.

## Reglas duras

1. **Mobile-first siempre**: una columna; las tablas scrollean, no rompen.
2. **Sin tarjetas con borde** alrededor de prosa. Borde solo en `pre` (código).
3. **Neón solo en el glow.** Nunca `#34E867` como texto/fill/borde.
4. **Minúscula** salvo el kicker.
5. **Racioná el acento**: ~un componente con color por sección. El resto, prosa.
6. El reporte **siempre arranca con el brand** (logo + wordmark). No lo quites.
