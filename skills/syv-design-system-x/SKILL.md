---
name: syv-verde-design
description: Use this skill to generate well-branded interfaces and assets for Subordinación y Valor (SyV) — Diseño Verde, the clandestine phosphor-green variant of the kodexArg SyV design system — either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping a dystopian, regressive sci-fi terminal aesthetic.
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
