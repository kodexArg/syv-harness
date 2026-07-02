#!/usr/bin/env python3
"""check_negations.py — deterministic lint for Canon de Estilo SyV, Rule 6
(Afirmacion Constante: describe what IS, avoid negative constructions).

This is NOT a full style checker (rhythm/Fibonacci/metaphor mapping require
judgment and stay with the model). It only catches the one rule that is
mechanically checkable: sentences built around negation markers
("no ", "nunca", "jamas", "sin ", "tampoco") which Rule 6 forbids.

Usage:
    python3 check_negations.py <file.md>
    python3 check_negations.py --selftest

Exit codes:
    0  no negation hits (or --selftest passed)
    1  negation hits found — prints line:col + offending sentence
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

NEGATION_MARKERS = [
    r"\bno\s+ten[ií]a\b",
    r"\bno\s+hab[ií]a\b",
    r"\bno\s+era\b",
    r"\bnunca\b",
    r"\bjam[aá]s\b",
    r"\btampoco\b",
    r"\bsin\s+\w+\b",
]
PATTERN = re.compile("|".join(NEGATION_MARKERS), re.IGNORECASE)

# Lines that are structural, not prose (Rule 6 does not apply)
SKIP_LINE = re.compile(r"^\s*(#|```|\||>\s*\[!|---\s*$)")


def scan(text: str) -> list[tuple[int, str]]:
    hits = []
    in_code = False
    for i, line in enumerate(text.splitlines(), start=1):
        if line.strip().startswith("```"):
            in_code = not in_code
            continue
        if in_code or SKIP_LINE.match(line):
            continue
        if PATTERN.search(line):
            hits.append((i, line.strip()))
    return hits


def selftest() -> int:
    bad = "El cuarto no tenia luz.\nNunca hablaba de eso."
    good = "La oscuridad colmaba el cuarto. Guardaba silencio sobre eso."
    assert len(scan(bad)) == 2, "selftest: expected 2 hits on bad sample"
    assert len(scan(good)) == 0, "selftest: expected 0 hits on good sample"
    print("selftest OK")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("file", nargs="?", help="archivo .md a revisar")
    ap.add_argument("--selftest", action="store_true")
    args = ap.parse_args()

    if args.selftest:
        return selftest()

    if not args.file:
        ap.error("falta <file.md> (o usa --selftest)")

    path = Path(args.file)
    text = path.read_text(encoding="utf-8")
    hits = scan(text)
    if not hits:
        print(f"OK: sin negaciones detectadas en {path}")
        return 0

    print(f"Regla 6 (Afirmacion Constante) — {len(hits)} posible(s) violacion(es):")
    for lineno, content in hits:
        print(f"  {path}:{lineno}: {content}")
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
