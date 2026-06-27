# ADR 0004 — Component set

**Status:** 🟡 In progress · **Date:** 2026-06 · **Scope:** components & specimens

## Context
Review of the Design System tab: foundations (colors, type through *Mono & kicker*) and the
logos render correctly and are **accepted**. The per-control component specimen cards rendered
duplicated/incorrect content and were removed.

## Decision
1. **Accepted controls** — `Logo`, `Kicker`, `Chip`, `Card`, `Input`, `Switch` ship as
   components (`.jsx` + `.d.ts` + `.prompt.md`). They remain consumable via
   `window.<Namespace>` even without a specimen card.
2. **Button — under discussion.** Essentially right (badge-sized solid, squared, Nunito with an
   optional `mono` treatment). Extended with a **`color`** prop offering seven accent options:
   `olive` (default), `celeste`, `amber`, `teal`, `neon`, `white`, `bad`. Applies to `primary`,
   `secondary`, and `ghost` variants.
3. **Specimen cards** — only kept where they render cleanly: `Button.card.html` (Components),
   `Logo.card.html` (Brand). React cards are IIFE-wrapped with unique root ids to avoid
   shared-scope collisions in the Design System grid. The duplicated cards
   (`Chip/Card/Kicker/Input/Switch.card.html`) were deleted.

## Open questions
- Final set/semantics of Button color options (this is the active discussion).
- Whether to re-introduce clean specimen cards for the other controls.

## Consequences
- The Components group currently shows one clean card (Button); other controls are documented
  via their `.d.ts`/`.prompt.md` and used in the `ui_kits/` screens.
