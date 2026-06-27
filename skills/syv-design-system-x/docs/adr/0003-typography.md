# ADR 0003 — Typography

**Status:** ✅ Accepted · **Date:** 2026-06 · **Scope:** type tokens

## Context
The voice is the archivist's dossier — grave, literary, terminal. Casing and font roles are
load-bearing brand rules, not stylistic preferences.

## Decision
1. **Nunito** — body (400/500) and display (**800**). Headlines are 800, lowercase, tight
   (`-0.02em`), line-height ~1.08, hyphenating.
2. **DM Mono** — code/terminal, the kicker eyebrow, chips, and input fields (typewriter).
3. **Saira Stencil One** (`--syv-font-logo`) — the logo wordmark ONLY (see ADR 0001).
4. **Casing rule** — everything is **lowercase** except: the mono kicker eyebrow (UPPERCASE,
   wide-tracked) and the logo wordmark (`SUBORDINACIÓN y VALOR`).
5. **Language** — Spanish (rioplatense); English only in code/system identifiers. No emoji, ever.

## Consequences
- Fonts load from Google Fonts CDN (as the source repos do); self-hosting is a later option.
- The lowercase rule is absolute; breaking it breaks the brand.
