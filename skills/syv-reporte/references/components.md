# Componentes — catálogo mobile-first (Diseño Verde)

Todos los estilos ya están inlineados en `templates/report.html`. Acá está el
**HTML listo para pegar** dentro del slot de contenido. Filosofía: **plano**.
Sin tarjetas con borde alrededor de la prosa — la profundidad la dan el glow,
los hairlines y la tipografía. Usá un componente solo cuando *carga significado*;
si es prosa, dejá que el markdown caiga plano (`<h2>`, `<p>`, `<ul>`).

> Acento líder = verde olivo `--syv-green-500`. El neón `#34E867` **solo** vive en
> el glow de fondo: nunca lo uses como fill/texto/borde. Segundas voces: ámbar
> (`warn`/herramienta), celeste (institucional), petróleo (teal). Todo en
> minúscula salvo el **kicker** (único uppercase).

---

## brand — logo arriba de todo (siempre)
Ya viene en el template y es **grande**: la marca (cruz + dos cheurones) +
`SUBORDINACIÓN` ocupan el ancho completo del mobile; `y VALOR` cae en la línea
de abajo, alineado al wordmark. Solo tocás `{{SUBTITLE}}` (mono, uppercase: el
kicker/fecha del reporte). Para institucional/argento, recoloreá la marca:
cross `#8FB8D6`, cheurón 1 `#EEE8DC`, cheurón 2 `#8FB8D6` (sin `opacity`).
```html
<header class="brand">
  <svg class="brand__mark" viewBox="0 0 96 96" role="img" aria-label="Subordinación y Valor">
    <g stroke="#F3EEE4" stroke-width="7" stroke-linecap="butt" style="transform:translateY(3px)">
      <line x1="48" y1="11" x2="48" y2="41"/><line x1="34" y1="23" x2="62" y2="23"/>
    </g>
    <polyline points="28,51 48,65 68,51" stroke="#97A267" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <polyline points="28,63 48,77 68,63" stroke="#34E867" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.55"/>
  </svg>
  <span class="brand__lockup">
    <span class="brand__word">SUBORDINACIÓN</span>
    <span class="brand__word"><span class="brand__y">y</span> VALOR</span>
    <span class="brand__sub">atlas · dársena</span>
  </span>
</header>
```

## kicker — eyebrow (único uppercase)
Etiqueta de sección. Numerá para dar ritmo (`01 · …`).
```html
<p class="kicker"><span class="num">01</span> · estado de la operación</p>
```

## títulos y prosa (markdown plano)
`#`→`<h1>`, `##`→`<h2>`, `###`→`<h3>`, `####`→`<h4>`. Todos en minúscula por CSS.
El primer párrafo grande va con `.lead`.

**Camo en el h1 (solo el hero):** poné `class="camo"` en el `<h1>` para el relleno
de camuflaje verde muy suave (manchas claras clipeadas al texto, aprovechando las
curvas de Nunito). Tiene fallback a crema sólido. **Solo el h1**, nunca en h2/h3.
```html
<h1 class="camo">las tuberías</h1>
```
```html
<h2>qué cambió</h2>
<p class="lead">una línea que abre la sección, más grande y en crema.</p>
<p>cuerpo normal en <strong>crema cálido</strong> sobre warm-200. enlaces como
<a href="#">este</a>. resaltado con <mark>marca verde</mark>.</p>
```

## callout — aviso plano (barra izquierda, sin caja)
4 tonos: `note` (celeste · institucional/dato), `ok` (verde · hecho/seguro),
`warn` (ámbar · cuidado), `bad` (rojo tierra · bloqueo/peligro). El ícono va
inline (ver `icons.md`).
```html
<div class="callout note">
  <p class="callout__title"><!--icon:info-->información</p>
  <p>dato institucional o contexto que conviene encuadrar.</p>
</div>

<div class="callout ok">
  <p class="callout__title"><!--icon:check-circle-->resuelto</p>
  <p>lo que quedó cerrado.</p>
</div>

<div class="callout warn">
  <p class="callout__title"><!--icon:alert-triangle-->cuidado</p>
  <p>una advertencia, sin alarmismo.</p>
</div>

<div class="callout bad">
  <p class="callout__title"><!--icon:octagon-->bloqueo</p>
  <p>algo que frena o es peligroso.</p>
</div>
```

## chips / tags — pastillas chicas
Para estados, etiquetas, taxonomía. Tonos: (default verde), `work` (ámbar),
`stop` (rojo), `celeste`, `neutral`. Agrupá en `.chips`.
```html
<p class="chips">
  <span class="chip"><!--icon:check-->canon</span>
  <span class="chip work">borrador</span>
  <span class="chip celeste">institucional</span>
  <span class="chip neutral">#táctica</span>
</p>
```

## stat — número clave (KPI)
Cifra grande + etiqueta mono. Varias en fila con `.stats` (envuelven en mobile).
La unidad chica con `.unit`.
```html
<div class="stats">
  <div class="stat">
    <span class="stat__value">3<span class="unit">facciones</span></span>
    <span class="stat__label">en conflicto</span>
  </div>
  <div class="stat">
    <span class="stat__value">12</span>
    <span class="stat__label">ubicaciones</span>
  </div>
</div>
```

## kv — pares clave/valor (metadatos)
Para fichas: atributo → valor. Grilla de 2 columnas que respira.
```html
<dl class="kv">
  <dt>facción</dt><dd><a href="#">inquisición</a></dd>
  <dt>alcance</dt><dd>secreto</dd>
  <dt>estado</dt><dd>canon</dd>
</dl>
```

## tabla — plana, scroll horizontal en mobile
**Siempre** envolvé en `.table-scroll` (mobile-first: scroll en vez de romper).
Solo hairlines entre filas, sin caja.
```html
<div class="table-scroll">
  <table>
    <thead><tr><th>entidad</th><th>tipo</th><th>alcance</th></tr></thead>
    <tbody>
      <tr><td>Sofía</td><td>personaje</td><td>público</td></tr>
      <tr><td>Las Tuberías</td><td>ubicación</td><td>secreto</td></tr>
    </tbody>
  </table>
</div>
```

## código (inline y bloque)
Inline con `` `code` ``. Bloque con hairline (único borde "permitido", viene del
design system). Para diffs, envolvé líneas en `<span class="add">`/`<span class="del">`.
```html
<pre><code>gamemoderun %command% -dx12 -USEALLAVAILABLECORES</code></pre>
<pre class="diff"><code><span class="del">- FullscreenMode=0</span>
<span class="add">+ FullscreenMode=1</span></code></pre>
```

## blockquote — cita
Markdown `>` plano. Barra izquierda verde profundo, en itálica.
```html
<blockquote><p>subordinación y valor.</p></blockquote>
```

## task list — checklist
Markdown `- [ ]` / `- [x]`. Caja cuadrada; el ítem hecho se atenúa.
```html
<ul class="task">
  <li class="done"><span class="task__box"><!--icon:check--></span><span>migrar frontmatter</span></li>
  <li><span class="task__box"></span><span>revisar wikilinks rotos</span></li>
</ul>
```

## imagen / figura
Bordes redondeados, responsiva. Caption opcional en mono.
```html
<figure>
  <img src="data:image/...;base64,..." alt="mapa de la dársena">
  <figcaption>fig 01 · la dársena</figcaption>
</figure>
```
> Para artefacto autocontenido y portable (WhatsApp/Telegram), embebé la imagen
> como data-URI base64. Una URL externa también sirve si hay red al abrir.

## divisor
`---` de markdown → `<hr>`. Versión punteada decorativa: `<hr class="dot">`.
```html
<hr>
<hr class="dot">
```

## diagrama (mermaid)
Envolvé en `.diagram`. Tema y kit de clases en `mermaid-guide.md`.
```html
<div class="diagram"><pre class="mermaid">
%%{init:{'theme':'base','fontFamily':"'Nunito',sans-serif"}}%%
flowchart TD
  A([inicio]) --> B[paso]
  classDef step fill:#1A1714,stroke:#3A352F,color:#F3EEE4,rx:10,ry:10;
  class A,B step
</pre></div>
```

## entrada escalonada (opcional, sutil)
Agregá `rise d1`…`d5` a las primeras secciones para un fade-up gateado por
`prefers-reduced-motion`. No lo apliques a todo — solo al arranque.
```html
<h1 class="rise d1">título</h1>
<p class="lead rise d1">apertura</p>
<div class="callout ok rise d2">…</div>
```
