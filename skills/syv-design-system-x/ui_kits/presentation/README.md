# presentation — UI kit

A faithful recreation of the **Subordinación y Valor** lore-presentation surface (the
real product is `kodexArg/syv-astro`, a mobile-first lore site), recolored to the
**Diseño Verde** phosphor-green accent. This is what a SyV "expediente" / presentation
page looks like.

## Screens (`index.html`)

Mobile-first, single scrollable surface composed from the core primitives:

- **Header** — sticky logo + wordmark, mono nav (desktop), `Button` CTA (mobile).
- **Hero** — `Kicker`, big lowercase `h1`, lead paragraph, two `Button`s, status `Chip`s.
- **Facciones** — interactive faction filter (`todas / leal / proscrito`) over a grid of
  expanding `Card`s, each with a `Kicker`, faction name, allegiance `Chip`, and dossier body.
- **Cronología** — a mono terminal block, a `Switch` that condenses the timeline, and the
  2030→2178 milestone list.

### Interactions
- Filter chips re-render the faction grid by allegiance.
- Faction cards expand/collapse (one open at a time) with the slow settle easing.
- The timeline `Switch` toggles condensed vs. full mode.

## Files
- `index.html` — entry; loads `styles.css` + `_ds_bundle.js`, mounts `PresentationApp`.
- `screens.jsx` — all screen components (`Header`, `Hero`, `Factions`, `Timeline`), composing
  `Button / Chip / Card / Kicker / Switch` from the bundle.

## Notes
Layout/section scaffolding is local; every interactive primitive comes from the design-system
bundle. Content is drawn from the SyV canon (`kodexArg/syv-docs`). All copy is lowercase except
the kicker eyebrows.
