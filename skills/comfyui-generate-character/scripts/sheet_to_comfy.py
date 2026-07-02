#!/usr/bin/env python3
"""
STUB — sheet_to_comfy.py

Referenced by SKILL.md as the deterministic counterpart (tables/pools/
lexicons) this skill's subjective paragraph-writing complements. Not yet
implemented — materialize against the real syv-pj-api character sheet schema
when this is prioritized.

Usage (intended):
  python3 sheet_to_comfy.py <slug> "<full paragraph>" --timestamp <YYYYMMDD-HHMMSS>
"""
import sys


def main() -> int:
    print(
        "STUB: sheet_to_comfy.py is not yet implemented. "
        "See SKILL.md 'Por qué existe' for the intended deterministic "
        "compiler contract (pools/lexicons/ambience por facción).",
        file=sys.stderr,
    )
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
