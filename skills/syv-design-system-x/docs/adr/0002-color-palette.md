# ADR 0002 — Color palette

**Status:** ✅ Accepted · **Date:** 2026-06 · **Scope:** color tokens

## Context
Derived from the SyV "Presentation Orange" SSOT (`kodexArg/syv-design-system`). The brief asked
for a *green* variant, then refined it toward a matte, military, Argentina-1978 register —
"a contrast between the night and the neon".

## Decision
1. **Night (foundation)** — warm near-black inks (`ink-1000 → ink-500`), unchanged from SSOT.
2. **Lead accent — matte military green**, olive-drab and desaturated: `green-500 #7B8A4E`
   (+ 300/400/600/deep). **Never luminous.**
3. **The neon exception** — `green-neon #34E867` is used in exactly one place: the single
   background glow spot (`--syv-glow`). Never a UI fill.
4. **Celeste y blanco** — institutional `celeste-500 #8FB8D6` (+ 300) and warm white, for the
   1978-Argentina register.
5. **Military surfaces (moss)** — `moss-900 #1A201A`, `moss-700 #373D35`, `moss-500 #4E564A`
   for bands, panels and the `alt` card (`--syv-card-military`). (From user reference.)
6. **Second voices (kept from SSOT)** — `amber-500 #E0A23C`, `teal-500 #4FA6AB`. Semantic bad =
   warm red `#D9694E`, never pure red.
7. **No elevation shadows.** Depth = glow + 1.5px hairline + radius.

## Consequences
- A closed palette; new colors come via `oklch` harmonies, not invention.
- Buttons may opt into any accent (olive/celeste/amber/teal/neon/white/bad) — see ADR 0004.
