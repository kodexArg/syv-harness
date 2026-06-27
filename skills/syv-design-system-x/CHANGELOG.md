# Changelog — Subordinación y Valor · Diseño Verde

All notable changes to this design system. Format follows [Keep a Changelog](https://keepachangelog.com);
versioning is [SemVer](https://semver.org). Pre-1.0: the component API may still change between minors.

## [0.1.0] — 2026-06-17

First tagged release. Foundations accepted; component set functional; `Button` color API still
under discussion (see [ADR 0004](docs/adr/0004-components.md)).

### Accepted (ADR)
- **Logo system** ([ADR 0001](docs/adr/0001-logo-system.md)) — cross + sergeant chevrons; three
  variants `militar` / `argentina` / `clerical`; base-top lockup; stencil wordmark firewalled to the logo.
- **Color palette** ([ADR 0002](docs/adr/0002-color-palette.md)) — matte military green lead,
  single neon background-glow exception, celeste y blanco, military moss surfaces, second voices.
- **Typography** ([ADR 0003](docs/adr/0003-typography.md)) — Nunito (body/display 800) + DM Mono
  (terminal/kicker/input) + Saira Stencil One (logo only); lowercase rule.

### Added
- Tokens: 84 custom properties across `tokens/{colors,typography,spacing,effects,fonts}.css`.
- Components: `Logo`, `Button`, `Chip`, `Card`, `Kicker`, `Input`, `Switch` — each in its own
  directory under `components/core/<Name>/` with `.jsx` + `.d.ts` + `.prompt.md` + `<Name>.card.html`.
- `Button` gained a `color` prop (olive · celeste · amber · teal · neon · white · bad) and a `mono` flag.
- `Input` typewriter treatment (mono, block caret, platen underline, `›` prompt).
- 20 Design System specimen cards (Brand, Colors, Components, Spacing, Type, Presentation).
- UI kits: `ui_kits/presentation/` (lore surface) and `ui_kits/standards/` (Clerical / Militar /
  Argentina — three themed access screens from one base).
- Assets: `logo-mark.svg` (militar), `logo-mark-argentina.svg`, `favicon.svg`.

### Fixed
- Per-component specimen cards no longer fall back to the Button thumbnail — each component now
  lives in its own directory so the compiler assigns it a distinct `@dsCard` thumbnail.

### Source
Derived from `kodexArg/syv-design-system` (Presentation Orange SSOT). See `readme.md`.
