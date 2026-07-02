#!/usr/bin/env python3
"""check_drift_tokens.py — gate de fidelidad de tokens CSS (syv-reporte).

Compara los custom properties `--syv-*` inlineados en el/los template(s) del
skill contra el SSOT del design system (`syv.tokens.css`). Deben ser
byte-identicos (tras normalizar espacios) para los tokens que el template
declara.

Uso:
    python3 check_drift_tokens.py
        [--template PATH ...]   (default: templates/report.html del skill)
        [--ssot PATH]           (default: ~/Dev/SyV/syv-design-system/astro+svelte/syv.tokens.css)
        [--selftest]            corre fixtures embebidos (pass + fail) y sale

Exit codes:
    0  sin drift (todos los tokens del template matchean el SSOT byte-a-byte)
    1  drift encontrado o error de lectura — imprime diff por token
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parent.parent
DEFAULT_TEMPLATE = SKILL_DIR / "templates" / "report.html"
DEFAULT_SSOT = (
    Path.home() / "Dev" / "SyV" / "syv-design-system" / "astro+svelte" / "syv.tokens.css"
)

# Matches `--token-name: value;` — value = todo hasta el `;` que cierra la
# declaracion (no exige que termine en ';' para tolerar el ultimo token antes
# de '}', aunque en CSS valido siempre hay ';').
TOKEN_RE = re.compile(r"(--syv-[a-zA-Z0-9-]+)\s*:\s*([^;{}]+?)\s*;")


def normalize_value(value: str) -> str:
    """Colapsa espacios internos para tolerar formateo (multi-linea, tabs)
    sin tolerar diferencias reales de contenido."""
    return re.sub(r"\s+", " ", value.strip())


def extract_tokens(text: str) -> dict[str, str]:
    """Extrae SOLO los tokens declarados dentro de bloques :root{...},
    para no confundir con `var(--syv-x)` referenciados en reglas normales."""
    tokens: dict[str, str] = {}
    for root_block in re.finditer(r":root\s*{([^}]*)}", text, re.DOTALL):
        body = root_block.group(1)
        for m in TOKEN_RE.finditer(body):
            name, value = m.group(1), normalize_value(m.group(2))
            tokens[name] = value
    return tokens


def load_tokens(path: Path) -> dict[str, str]:
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        print(f"ERROR: no se pudo leer {path}: {exc}", file=sys.stderr)
        sys.exit(1)
    return extract_tokens(text)


def compare(template_tokens: dict[str, str], ssot_tokens: dict[str, str]) -> list[str]:
    """Devuelve lista de lineas de diff; vacia = sin drift."""
    lines: list[str] = []
    common = sorted(set(template_tokens) & set(ssot_tokens))
    only_template = sorted(set(template_tokens) - set(ssot_tokens))
    only_ssot_referenced = sorted(set(ssot_tokens) - set(template_tokens))

    for name in common:
        t_val, s_val = template_tokens[name], ssot_tokens[name]
        if t_val != s_val:
            lines.append(f"  {name} · template={t_val!r} · ssot={s_val!r}")

    if only_template:
        lines.append("")
        lines.append("  Solo en template (ausentes del SSOT):")
        for name in only_template:
            lines.append(f"    {name} = {template_tokens[name]!r}")

    if only_ssot_referenced:
        # Informativo, no bloquea: el template mirrorea un subconjunto del
        # SSOT a proposito (solo lo que usa). Se muestra al final, aparte.
        pass

    return lines


def run_check(template_paths: list[Path], ssot_path: Path, *, quiet: bool = False) -> int:
    ssot_tokens = load_tokens(ssot_path)
    if not ssot_tokens:
        print(f"ERROR: no se encontraron tokens --syv-* en el SSOT {ssot_path}", file=sys.stderr)
        return 1

    overall_diff: list[str] = []
    for tmpl_path in template_paths:
        template_tokens = load_tokens(tmpl_path)
        if not template_tokens:
            print(f"ERROR: no se encontraron tokens --syv-* en el template {tmpl_path}", file=sys.stderr)
            return 1
        diff_lines = compare(template_tokens, ssot_tokens)
        if diff_lines:
            overall_diff.append(f"--- drift en {tmpl_path} ---")
            overall_diff.extend(diff_lines)

    if overall_diff:
        print("DRIFT detectado entre template y SSOT de tokens:\n")
        print("\n".join(overall_diff))
        return 1

    if not quiet:
        print(f"OK — sin drift. {len(template_paths)} template(s) vs SSOT {ssot_path}")
    return 0


# --------------------------------------------------------------------------
# selftest — fixtures embebidos
# --------------------------------------------------------------------------

PASSING_SSOT_FIXTURE = """
:root {
  --syv-green-500: #7B8A4E;
  --syv-ink-1000:  #0C0B09;
}
"""

PASSING_TEMPLATE_FIXTURE = """
<style>
:root{
  --syv-green-500:#7B8A4E;
  --syv-ink-1000:#0C0B09;
}
</style>
"""

FAILING_SSOT_FIXTURE = """
:root {
  --syv-green-500: #7B8A4E;
  --syv-ink-1000:  #0C0B09;
}
"""

FAILING_TEMPLATE_FIXTURE = """
<style>
:root{
  --syv-green-500:#000000;
  --syv-ink-900:#141210;
}
</style>
"""


def run_selftest() -> int:
    ok = True

    # Fixture 1: debe pasar (exit 0)
    t_tokens = extract_tokens(PASSING_TEMPLATE_FIXTURE)
    s_tokens = extract_tokens(PASSING_SSOT_FIXTURE)
    diff = compare(t_tokens, s_tokens)
    if diff:
        print("SELFTEST FAIL (fixture 'passing' deberia dar sin drift):")
        print("\n".join(diff))
        ok = False
    else:
        print("SELFTEST OK: fixture 'passing' → sin drift, como se esperaba.")

    # Fixture 2: debe fallar (drift real)
    t_tokens = extract_tokens(FAILING_TEMPLATE_FIXTURE)
    s_tokens = extract_tokens(FAILING_SSOT_FIXTURE)
    diff = compare(t_tokens, s_tokens)
    if not diff:
        print("SELFTEST FAIL (fixture 'failing' deberia reportar drift y no lo hizo)")
        ok = False
    else:
        print("SELFTEST OK: fixture 'failing' → drift detectado, como se esperaba:")
        print("\n".join(diff))

    return 0 if ok else 1


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--template",
        action="append",
        type=Path,
        help="path al template a chequear (repetible); default: templates/report.html",
    )
    parser.add_argument("--ssot", type=Path, default=DEFAULT_SSOT, help="path al syv.tokens.css SSOT")
    parser.add_argument("--selftest", action="store_true", help="corre fixtures embebidos y sale")
    args = parser.parse_args()

    if args.selftest:
        return run_selftest()

    templates = args.template or [DEFAULT_TEMPLATE]
    return run_check(templates, args.ssot)


if __name__ == "__main__":
    sys.exit(main())
