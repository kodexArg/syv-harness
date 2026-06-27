# Íconos — Lucide inline (self-contained)

SVG inline (no CDN) para portabilidad total. Cada ícono usa
`stroke="currentColor"`, así **hereda el color** del callout/chip/lista donde
vive — no le pongas color fijo. El tamaño lo da el CSS del contenedor
(`.callout__title svg`, `.chip svg`, `.task__box svg`).

Reemplazá los placeholders `<!--icon:nombre-->` de `components.md` por el SVG
correspondiente. Plantilla común:

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
     stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><!--PATHS--></svg>
```

## Set base (PATHS por nombre)

| nombre | uso típico | paths |
|---|---|---|
| `info` | callout note | `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>` |
| `check` | task hecho / chip ok | `<path d="M20 6 9 17l-5-5"/>` |
| `check-circle` | callout ok | `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>` |
| `alert-triangle` | callout warn | `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>` |
| `octagon` | callout bad / bloqueo | `<path d="M2.6 16.7A2 2 0 0 1 2 15.3V8.7a2 2 0 0 1 .6-1.4l4.7-4.7A2 2 0 0 1 8.7 2h6.6a2 2 0 0 1 1.4.6l4.7 4.7a2 2 0 0 1 .6 1.4v6.6a2 2 0 0 1-.6 1.4l-4.7 4.7a2 2 0 0 1-1.4.6H8.7a2 2 0 0 1-1.4-.6z"/><path d="M12 8v4"/><path d="M12 16h.01"/>` |
| `x` | descartado | `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>` |
| `arrow-right` | transformación → | `<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>` |
| `chevron-right` | siguiente | `<path d="m9 18 6-6-6-6"/>` |
| `clock` | tiempo / vencimiento | `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>` |
| `map-pin` | ubicación (atlas) | `<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>` |
| `users` | facción / grupo | `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>` |
| `book-open` | lore / relato | `<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>` |
| `flag` | hito / facción | `<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>` |
| `git-branch` | rama / cambio | `<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>` |
| `terminal` | comando | `<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>` |
| `zap` | acción / energía | `<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>` |
| `file-text` | documento / ficha | `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>` |

## Ejemplo armado (callout ok con check-circle)
```html
<div class="callout ok">
  <p class="callout__title">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
    resuelto
  </p>
  <p>lo que quedó cerrado.</p>
</div>
```

> ¿Falta un ícono? Tomá el path de lucide.dev (viewBox 0 0 24 24, stroke) y
> pegalo con la misma plantilla. No uses íconos rellenos (fill): el sistema es
> de trazo.
