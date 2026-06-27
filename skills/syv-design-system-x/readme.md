# Subordinación y Valor — Diseño Verde

A design system for **Subordinación y Valor (SyV)** — kodexArg's fictional universe of
dystopian, apocalyptic, *regressive* science fiction: a 22nd-century Argentina where a
**military theocracy** rules, **digital technology is heresy**, and perpetual rain rots
everything. The brand voice is the *terminal* — clandestine, rationed, mono.

This is the **green variant** ("Diseño Verde") of the canonical SyV system ("Diseño Naranja"
/ *Presentation Orange*). It keeps the same warm near-black night, typography, spacing, glow
physics, and component contracts — but reworks the green to **matte military olive-drab
(Argentina, 1978)** joined by institutional **celeste y blanco**, while the amber, teal, and
warm-red voices of the original are kept untouched. The single luminous green survives only as
the **background glow spot** — the one exception of light in the dark.

> **Night vs. neon.** Subordinación y Valor is a contrast between *the night* (matte, military,
> regressive surfaces) and *the neon* (one luminous green halo over the sleeping city). The UI
> is matte; never fill UI with the neon green.

> The system is **mobile-first**, lowercase almost everywhere, with **no elevation shadows** —
> depth is one off-center radial glow + hairlines + radius.

## Sources

This system was built from kodexArg's repositories. Explore them for deeper fidelity:

- **`kodexArg/syv-design-system`** — the SSOT. `tokens/syv.tokens.json` (DTCG), with
  `astro+svelte/syv.tokens.css` and `flutter/syv_tokens.dart` generated outputs. The orange
  "Presentation" system this green variant derives from.
- **`kodexArg/syv-astro`** — the real lore-presentation website; `src/styles/global.css`
  is the rendered component vocabulary (`.po-glow`, `.card`, `.kicker`, `.chip`, `pre`) the
  Presentation UI kit recreates.
- **`kodexArg/syv-docs`** — the canon: world, factions, chronology, characters
  (`1_trasfondo/sinopsis.md`). All sample copy is drawn from here.
- Original orange reference artifact: `claude.ai/design` `71a4390d`.

The reader is encouraged to explore these repositories to build richer, more accurate SyV designs.

---

## CONTENT FUNDAMENTALS

**Language.** Primary copy is **Spanish (rioplatense)**. UI labels, body, headings all in
Spanish; English only in code/system identifiers.

**Casing.** **Everything is lowercase** — headings, buttons, chips, labels, body. The *only*
uppercase element is the **kicker eyebrow** (mono, wide-tracked). This is a hard rule; breaking
it breaks the brand.

**Voice & tone.** Grave, literary, dossier-like. Short declarative sentences, often dropped to
their own line for weight: *"sería permanente. sería global. sería absoluto."* The tone is the
**archivist's report** — cold, factual, foreboding. Religious + military register
("cirujanos del alma", "bisturí", "subordinación", "valor"). Damp, rusted, regressive imagery.

**Person.** Third person / impersonal institutional voice ("la herejía nunca duerme",
"compilado por el hermano archivista"). Direct second person ("vos/tú") is rare; reserve it
for in-world prompts.

**Numbers & dates.** Concrete and ritualized: "13 de marzo de 2061", "veinte metros",
"cinco millones de almas". Years double as section numbers in kickers ("2178 · el presente").

**Emoji.** **Never.** No emoji, anywhere. Iconography is restrained stroke glyphs or none.

**Examples (verbatim canon):**
- "la llovizna perpetua cae sobre dársena."
- "dios primero. la espada después."
- "la tecnología es herejía y la humedad lo pudre todo."
- "los cirujanos del alma. su bisturí corta profundo."
- "¿qué precio estamos dispuestos a pagar por nuestra libertad?"

---

## VISUAL FOUNDATIONS

**Mood.** Warm near-black void with a single, rationed phosphor-green glow — a clandestine
terminal humming in a flooded, lightless city. Restraint over decoration. One idea per block,
generous air.

**Color.** A closed palette (`tokens/colors.css`).
- *Foundation (the night):* warm near-black inks — `ink-1000 #0C0B09` (backdrop) → `ink-900`
  (body/card) → `ink-850` (raised) → `ink-600 #3A352F` (hairlines) → `ink-500` (muted). Warm,
  never neutral-grey.
- *Text:* `cream-100 #F3EEE4` primary, `warm-200 #CDBFA8` secondary.
- *Lead accent — matte military green (1978):* lead with **`green-500 #7B8A4E`** (olive drab)
  for default interactive + headings; `green-400 #97A267` hover, `green-600 #5E6B3A` press,
  `green-300 #B4BE8E` soft/chips, `green-deep #4A5530` emphasis hairline. Desaturated and matte —
  institutional, regressive, military. **Never luminous.**
- *The neon exception:* **`green-neon #34E867`** is used in exactly one place — the background
  glow spot (`--syv-glow`). It is the neon over the night city. Do not use it as a UI fill, text,
  or border.
- *Celeste y blanco (institutional):* `celeste-500 #8FB8D6`, `celeste-300 #BCD6E8`, and warm
  white `#F3EEE4`. The national/institutional pop of 1978 Argentina.
- *Military surfaces (moss):* `moss-900 #1A201A` (green-black band) and `moss-700 #373D35`
  (slate-green panel), with `moss-500 #4E564A` borders. Cool green-greys for headers, footers,
  and the `alt` card (`--syv-card-military`) — the military daylight against the warm-black night.
- *Second voices (kept from the original):* `amber-500 #E0A23C` (the SyV "naranja", incandescent
  other tool) and `teal-500 #4FA6AB` (petróleo). Used sparingly.
- *Semantic:* good = matte green, warn = amber, bad = `#D9694E` (warm red, **never pure red**).

**Type.** **Nunito** (400/500 body, **800** display) + **DM Mono** (code/terminal/kicker only).
Display/headline are 800, lowercase, tight (`-0.02em`), line-height 1.08, hyphenating. Body is
Nunito 400/17px, line-height 1.55. Mono is reserved for terminal/code and the kicker. Sizes are
mobile-first base; scale up with `clamp(...vw...)`.

> **The one type exception:** the brand wordmark in the `Logo` uses a **military stencil** font
> (`--syv-font-logo`, *Saira Stencil One*). It appears **only** in the logo lockup — never in
> headings, body, or UI.

**Backgrounds.** Flat warm-black — **no photographic imagery, no patterns, no textures**. The
only background event is **one off-center NEON-green glow spot** (`--syv-glow`), painted once per
surface behind content (`.syv-glow`, fixed, `z-index:-1`). This is the night's single exception
of light. Brighter/tighter on desktop. It is a *layer, not a shadow.*

**Shadows.** **None.** The system uses zero elevation shadows. Depth = glow + 1.5px hairline +
radius. Do not add `box-shadow` for elevation (focus rings using a green glow ring are the only
exception).

**Borders.** Hairlines: `1.5px solid ink-600`. Tinted to the accent on focus/hover/active.

**Cards.** Gradient warm-black surface (`linear-gradient(155deg, ink-850 → ink-900 → ink-1000)`),
1.5px hairline, **28px radius** (`radius-lg`). Variants: `alt` (cool teal-tinted surface),
`emphasis` (green-deep hairline). Optional internal glow. Never a flat fill, never a shadow.

**Radii.** **Squared controls — minimal rounding, proportional to element size.** `sm 4px`
(chips/badges), `md 6px` (buttons, inputs, switch), `lg 12px` (cards/large surfaces). `pill 999px`
is reserved for dots/avatars only. The corners are barely broken — austere and military, not soft.

**Spacing.** 4px base scale (`xs 4 → 7xl 64`). Generous vertical rhythm between sections (~56px).

**Motion.** Slow, settling, **never bouncy**. Duration `slow 760ms` / `medium 320ms` /
`fast 160ms`; easing `cubic-bezier(0.16, 1, 0.3, 1)` (gentle overshoot settle). Prefer fades and
height/opacity transitions over slides. No infinite decorative loops.

**Hover / press.** Hover = *lighten* toward `green-400` (fill) or light the hairline; press =
*deepen* toward `green-600` + a 1px downward nudge (`translateY(1px)`). Disabled = ~42% opacity.

**Transparency / blur.** Used only for the sticky header scrim (`rgba(12,11,9,.82)` +
`backdrop-filter: blur(10px)`) and the `alt` card tint. Sparing.

**Imagery vibe.** There is essentially none by design — the brand is text + void + glow. If a
product needs imagery, keep it cold, desaturated, rusted/damp; never bright or warm-lit.

---

## ICONOGRAPHY

The SyV product ships **no icon font and no SVG icon set** — the brand glyph is the
**logo emblem**: a **white ASCII cross** (the Church) crowning **two sergeant chevrons**
(military rank), in `assets/favicon.svg` and `assets/logo-mark.svg`. *Dios primero, la espada
después.* The full lockup (mark + military-stencil wordmark + mono underscore line) is the
`Logo` component — the unrepeatable aesthetic exception.

- **No emoji. Ever.**
- **No unicode pictographs** as icons. Occasional ascii/mono punctuation (`>`, `·`, `—`, `+`) is
  used as terminal-style affordance markers (e.g. `> status`, `+ abrir expediente`).
- When a real icon set is genuinely needed, use **[Lucide](https://lucide.dev)** from CDN — its
  thin (≈1.5px) stroke style matches the hairline system. **This is a substitution** (the
  original product has no icon set); keep usage minimal and stroke-only, never filled.
  ```html
  <script src="https://unpkg.com/lucide@latest"></script>
  ```
  Tint icons with `currentColor` so they inherit `cream-100` / `green-500`.

---

## INDEX (manifest)

**Root**
- `styles.css` — the global entry point (consumers link this one file; `@import` list only).
- `base.css` — element-level defaults (body, lowercase headings, kicker, code, links).
- `readme.md` — this file. · `SKILL.md` — Agent-Skills wrapper.

**Tokens** (`tokens/`)
- `fonts.css` (Nunito + DM Mono) · `colors.css` · `typography.css` · `spacing.css` · `effects.css`
  (radius, hairline, glow, card surface, motion).

**Foundations** (`guidelines/`, shown in the Design System tab)
- Colors: ink · green (matte military) · celeste y blanco · military surfaces (moss) · second voices · semantic & text.
- Type: display & headline · title & body · mono & kicker.
- Spacing: scale · radius & hairline · glow & card surface.
- Brand: logo & wordmark.

**Components** (`components/core/`) — `Button`, `Chip`, `Card`, `Kicker`, `Input`, `Switch`, `Logo`.
Each has `.jsx` + `.d.ts` + `.prompt.md` and its own focused `<Name>.card.html` specimen (one
control per card, all states). `Logo` has three variants — `militar` (olive/neon), `argentina`
(celeste), `clerical` (white). Consume via `const { Button } = window.<Namespace>` (run
`check_design_system` for the namespace).

**UI kits** (`ui_kits/`)
- `presentation/` — the SyV lore-presentation surface (hero, faction filter, timeline).
- `standards/` — three themed access screens from one base: **Clerical** (blanca / white),
  **Militar** (verde / green), **Argentina** (mixed standard — clerical logo, broad palette:
  oranges, neons, celeste). Themed by scoped token overrides on the same components.

**Assets** (`assets/`) — `favicon.svg`, `logo-mark.svg` (militar) and `logo-mark-argentina.svg`.

---

## CAVEATS

- **Fonts** (Nunito, DM Mono) load from the **Google Fonts CDN** (the SyV repos reference them
  the same way). To fully self-host, drop `.woff2` files in `assets/` and replace the `@import`
  in `tokens/fonts.css` with local `@font-face` rules.
- **Lucide icons are a substitution** — the source product has no icon set.
- The attached repo `syv-design-system-green` does not exist on GitHub; this green variant was
  derived from `syv-design-system` (the orange SSOT) per the brief.
