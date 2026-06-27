# ADR 0001 — Logo system

**Status:** ✅ Accepted · **Date:** 2026-06 · **Scope:** brand identity

## Context
SyV is a dystopian, technologically-regressive universe: a 22nd-century Argentine military
theocracy. The mark must read as *church + military rank* at a glance and survive being the
single "unrepeatable aesthetic exception" of an otherwise austere, lowercase system.

## Decision
1. **Emblem** — a **cross** (the Church) crowning **two sergeant chevrons** (military rank).
   *Dios primero, la espada después.* Both chevrons share one identical shape; variants only
   recolor (never reshape).
2. **Variants** (`Logo` component `variant` prop):
   - `militar` — white cross + olive/neon chevrons (default).
   - `argentina` — celeste cross + white & celeste chevrons (the flag).
   - `clerical` — all white: white cross + cream chevrons (the Church).
3. **Wordmark** — `SUBORDINACIÓN y VALOR` in the military stencil font (*Saira Stencil One*,
   `--syv-font-logo`). This is the ONLY use of the stencil font, and the only mixed-case text
   in the system.
4. **Lockup** — base-top aligned: wordmark + mono kicker line rise to the cross; the chevrons
   "fall" below the text. The mono kicker sits directly **below** the wordmark, almost
   underlining it.

## Consequences
- The stencil font ships globally but is firewalled to the logo.
- Three variants map 1:1 to the three product "standards" (clerical / militar / argentina).
- Assets: `assets/logo-mark.svg` (militar), `assets/logo-mark-argentina.svg`, `assets/favicon.svg`.
