---
name: syv-design-system-x
description: >-
  Implementá interfaces y assets con "Diseño Verde" — el sistema de diseño
  productivo de Subordinación y Valor (SyV), con tokens CSS, tipografía,
  fuentes, assets y componentes UI listos para usar. Invocá cuando kodex pida
  código/HTML/CSS/mockups concretos con la estética SyV: "hacé una interfaz
  con el diseño de SyV", "armá un mock/prototipo verde", "usá los tokens de
  SyV", "componentes UI kit de SyV", tanto para producción como para
  prototipos descartables. A diferencia de
  `syv-design-system-agnostic-version` (que carga la identidad visual en
  contexto sin sintaxis de ningún framework, para usar en prompts de imagen
  u otro target no-web), este skill trabaja directamente con `styles.css` y
  componentes listos para copiar. NO cubre convertir un `.md` del corpus a
  HTML (usá `syv-md-to-html` o `syv-reporte` para eso).
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and
create static HTML files for the user to view, linking `styles.css` for the tokens. If working
on production code, you can copy assets and read the rules here to become an expert in designing
with this brand.

Key rules to honor (full detail in README.md):
- **Everything lowercase** except the kicker eyebrow (mono, UPPERCASE, wide tracking).
- Warm near-black inks + the **two-green rule**: lead with `--syv-green-500 #54C26A`, reserve
  `--syv-green-deep #22C13F` for the single off-center radial glow + high emphasis.
- **No elevation shadows** — depth is glow + 1.5px hairline + radius. No emoji.
- Nunito (800 display / 400-500 body) + DM Mono (terminal + kicker only). Mobile-first.
- Spanish (rioplatense) copy; grave, archival, dossier voice.

If the user invokes this skill without any other guidance, ask them what they want to build or
design, ask a few questions, and act as an expert designer who outputs HTML artifacts _or_
production code, depending on the need.
