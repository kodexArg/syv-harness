#!/usr/bin/env python3
"""syv-md-to-html — deterministic Obsidian-Markdown → standalone HTML renderer.

Renders ONE `.md` of the SyV corpus into ONE self-contained `.html` styled with
the syv-design-system ("Diseño Verde": warm near-black, olive-drab lead, single
neon glow, Nunito + DM Mono + Saira Stencil One). Deterministic: the Python
`markdown` library does the rendering — no model in the loop, same input → same
output, byte for byte.

Handles Obsidian Flavored Markdown the stock library does not:
  - YAML frontmatter → kicker / doc-title / lead.
  - wikilinks  [[path|Label]] / [[slug]]      → styled <a class="wikilink">.
  - callouts   > [!type]- Title / body         → <aside class="callout type">.
  - Highlightr <mark style="background:rgb()"> → mapped to the review palette.

Run:  uv run --with markdown render.py <input.md> [-o <output.html>]
"""
from __future__ import annotations

import argparse
import html
import re
import sys
from pathlib import Path

import markdown

# ── design tokens / stylesheet (mirrored from syv-design-system) ──────────────
# Source of truth: syv-design-system/INDEX.md + astro+svelte/{syv.tokens,base}.css
# and the syv-reporte template. Marks mirror preview.css (Highlightr protocol).
STYLE = r"""
:root{
  --syv-ink-1000:#0C0B09; --syv-ink-900:#141210; --syv-ink-850:#1A1714;
  --syv-ink-600:#3A352F;  --syv-ink-500:#6B6358;
  --syv-cream-100:#F3EEE4; --syv-warm-200:#CDBFA8; --syv-white:#F3EEE4;
  --syv-green-300:#B4BE8E; --syv-green-400:#97A267; --syv-green-500:#7B8A4E;
  --syv-green-600:#5E6B3A; --syv-green-deep:#4A5530; --syv-green-neon:#34E867;
  --syv-celeste-500:#8FB8D6; --syv-celeste-300:#BCD6E8;
  --syv-moss-900:#1A201A; --syv-moss-700:#373D35; --syv-moss-500:#4E564A;
  --syv-amber-500:#E0A23C; --syv-amber-300:#EFC074;
  --syv-teal-500:#4FA6AB;  --syv-teal-300:#7CC4C8;
  --syv-good:var(--syv-green-500); --syv-warn:var(--syv-amber-500); --syv-bad:#D9694E;
  --syv-font-sans:'Nunito',system-ui,sans-serif;
  --syv-font-mono:'DM Mono',ui-monospace,monospace;
  --syv-font-logo:'Saira Stencil One','DM Mono',monospace;
  --syv-radius-sm:4px; --syv-radius-md:6px; --syv-radius-lg:12px; --syv-radius-pill:999px;
  --syv-hairline:1.5px solid var(--syv-ink-600);
  --syv-glow:radial-gradient(60% 40% at 78% 12%, rgba(52,232,103,.17) 0%, rgba(52,232,103,.05) 38%, transparent 70%);
  --syv-glow-desktop:radial-gradient(52% 40% at 82% 8%, rgba(52,232,103,.22) 0%, rgba(52,232,103,.06) 42%, transparent 72%);
  --syv-dur-slow:760ms; --syv-ease-settle:cubic-bezier(.16,1,.3,1);
}
*{box-sizing:border-box;}
html{-webkit-text-size-adjust:100%;}
body{
  margin:0; background:var(--syv-ink-1000); color:var(--syv-cream-100);
  font-family:var(--syv-font-sans); font-weight:400; line-height:1.6;
  letter-spacing:.01em; font-size:17px; overflow-x:hidden;
  -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
}
.syv-glow{position:fixed; inset:0; z-index:-1; pointer-events:none; background:var(--syv-glow);}
.report{max-width:720px; margin-inline:auto;
  padding:clamp(20px,6vw,40px) clamp(18px,5.5vw,44px) clamp(48px,12vw,80px);}

/* brand */
.brand{display:flex; align-items:center; gap:clamp(7px,2.2vw,11px);
  width:100%; margin:2px 0 clamp(30px,9vw,48px);}
.brand__mark{flex:none; display:block; width:clamp(40px,11vw,56px); height:auto;}
.brand__lockup{display:flex; flex-direction:column; gap:0; line-height:1; min-width:0;}
.brand__word{font-family:var(--syv-font-logo); font-size:clamp(16px,5.2vw,28px);
  line-height:1; letter-spacing:.004em; color:var(--syv-white);}
.brand__y{text-transform:none;}
.brand__sub{font-family:var(--syv-font-mono); font-size:clamp(8px,2.7vw,12px);
  line-height:1; letter-spacing:.18em; text-transform:uppercase;
  color:var(--syv-green-500); margin-top:.5em;}

/* document head */
.kicker{font-family:var(--syv-font-mono); font-size:.72rem; letter-spacing:.18em;
  text-transform:uppercase; color:var(--syv-green-500); margin:0 0 12px;
  display:flex; gap:8px; align-items:center; flex-wrap:wrap;}
.kicker .num{color:var(--syv-warm-200);}
.doc-title{font-weight:800; line-height:1.12; letter-spacing:-.02em; margin:0 0 .4em;
  text-transform:lowercase; overflow-wrap:anywhere; color:var(--syv-cream-100);
  font-size:clamp(1.7rem,7.5vw,2.4rem);}
.lead{font-size:clamp(1.05rem,4.6vw,1.22rem); line-height:1.5;
  color:var(--syv-cream-100); margin:0 0 1.4em;}

/* headings */
h1,h2,h3,h4,h5,h6{font-weight:800; line-height:1.1; letter-spacing:-.02em;
  margin:1.7em 0 .5em; text-transform:lowercase; overflow-wrap:anywhere;
  hyphens:auto; color:var(--syv-cream-100);}
h1{font-size:clamp(2rem,9vw,2.7rem); margin-top:0; color:var(--syv-green-400);}
h2{font-size:clamp(1.5rem,7vw,2rem); border-bottom:var(--syv-hairline); padding-bottom:.25em;}
h3{font-size:1.25rem; font-weight:500;}
h4{font-size:1.05rem; font-weight:500; letter-spacing:0; color:var(--syv-warm-200);}
h5,h6{font-size:.92rem; font-weight:500; color:var(--syv-ink-500);
  text-transform:uppercase; letter-spacing:.12em; font-family:var(--syv-font-mono);}

/* prose */
p{color:var(--syv-warm-200); margin:0 0 1.1em;}
strong{color:var(--syv-cream-100); font-weight:800;}
em{font-style:italic; color:var(--syv-cream-100);}
del{color:var(--syv-ink-500);}
a{color:var(--syv-green-500); text-decoration:none;
  border-bottom:1.5px solid rgba(123,138,78,.4);}
a:hover{color:var(--syv-green-400); border-bottom-color:var(--syv-green-400);}
a.wikilink{color:var(--syv-celeste-300); border-bottom:1.5px dotted rgba(143,184,214,.4);}
a.wikilink:hover{color:var(--syv-celeste-500); border-bottom-style:solid;}
hr{border:none; border-top:var(--syv-hairline); margin:clamp(28px,8vw,42px) 0;}

/* lists */
ul,ol{color:var(--syv-warm-200); margin:0 0 1.1em; padding-left:1.4em;}
li{margin:.3em 0;}
li::marker{color:var(--syv-green-500);}
ul ul,ol ol,ul ol,ol ul{margin:.3em 0;}

/* blockquote — left bar, no box */
blockquote{margin:1.2em 0; padding:.2em 0 .2em 1em;
  border-left:3px solid var(--syv-green-deep); color:var(--syv-warm-200);
  font-style:italic;}
blockquote p:last-child{margin-bottom:0;}
blockquote blockquote{border-left-color:var(--syv-moss-500);}

/* callouts (Obsidian > [!type]) — flat: accent bar + faint tint */
.callout{margin:1.2em 0; padding:13px 16px; border-left:3px solid var(--syv-green-500);
  border-radius:0 var(--syv-radius-md) var(--syv-radius-md) 0;
  background:rgba(123,138,78,.07); font-style:normal;}
.callout__title{display:flex; align-items:center; gap:.5em; font-weight:800;
  font-size:.95rem; color:var(--syv-cream-100); margin:0 0 .3em;
  text-transform:lowercase; letter-spacing:.02em;}
.callout p{font-style:normal;}
.callout p:last-child{margin-bottom:0;}
.callout.note{border-color:var(--syv-celeste-500); background:rgba(143,184,214,.07);}
.callout.note .callout__title{color:var(--syv-celeste-300);}
.callout.ok{border-color:var(--syv-green-500); background:rgba(123,138,78,.08);}
.callout.ok .callout__title{color:var(--syv-green-400);}
.callout.warn{border-color:var(--syv-amber-500); background:rgba(224,162,60,.08);}
.callout.warn .callout__title{color:var(--syv-amber-300);}
.callout.bad{border-color:var(--syv-bad); background:rgba(217,105,78,.08);}
.callout.bad .callout__title{color:var(--syv-bad);}

/* code */
code{font-family:var(--syv-font-mono); font-size:.9em; color:var(--syv-green-400);
  background:rgba(123,138,78,.08); padding:.12em .4em; border-radius:var(--syv-radius-sm);}
pre{font-family:var(--syv-font-mono); background:var(--syv-ink-1000);
  border:var(--syv-hairline); border-radius:var(--syv-radius-md); padding:16px;
  overflow-x:auto; line-height:1.6; color:var(--syv-cream-100); margin:1.2em 0;
  font-size:.9rem; -webkit-overflow-scrolling:touch;}
pre code{color:inherit; background:none; padding:0; border-radius:0; font-size:inherit;}

/* tables — flat, row hairlines, horizontal scroll */
.table-scroll{overflow-x:auto; margin:1.3em 0; -webkit-overflow-scrolling:touch;}
table{border-collapse:collapse; width:100%; min-width:320px; font-size:.92rem;}
th,td{text-align:left; padding:10px 16px 10px 0;
  border-bottom:1.5px solid var(--syv-ink-600); vertical-align:top;}
th{font-family:var(--syv-font-mono); font-size:.7rem; letter-spacing:.1em;
  text-transform:uppercase; color:var(--syv-green-500);
  border-bottom-color:var(--syv-green-deep); white-space:nowrap;}
td{color:var(--syv-warm-200);}
tr:last-child td{border-bottom:none;}

/* images */
img{max-width:100%; height:auto; display:block; border-radius:var(--syv-radius-lg); margin:1.2em 0;}
figure{margin:1.3em 0;}
figcaption{font-family:var(--syv-font-mono); font-size:.72rem; letter-spacing:.06em;
  color:var(--syv-ink-500); text-align:center;}

/* Highlightr marks — review protocol (mirror of preview.css) */
mark{border-radius:3px; padding:0 3px; color:var(--syv-ink-1000);}
mark[style*="rgb(255, 88, 88)"], mark.red{background:var(--syv-bad);}
mark[style*="rgb(255, 165, 0)"], mark.orange{background:var(--syv-amber-500);}
mark[style*="rgb(255, 235, 59)"], mark.yellow{background:var(--syv-amber-300);}
mark[style*="rgb(158, 158, 158)"], mark.gray{background:var(--syv-ink-500); color:var(--syv-cream-100);}
mark[style*="rgb(76, 175, 80)"], mark.green{background:var(--syv-green-500);}

/* footer */
.beat{font-family:var(--syv-font-mono); font-size:.74rem; letter-spacing:.06em;
  color:var(--syv-ink-500); margin-top:clamp(34px,9vw,52px);
  padding-top:clamp(20px,6vw,28px); border-top:var(--syv-hairline); text-align:center;}

@media (min-width:768px){ body{font-size:18px;} }
@media (min-width:1024px){ body{font-size:19px;} .syv-glow{background:var(--syv-glow-desktop);} }
"""

BRAND_SVG = """    <svg class="brand__mark" viewBox="0 0 96 96" role="img" aria-label="Subordinación y Valor">
      <g stroke="#F3EEE4" stroke-width="7" stroke-linecap="butt">
        <line x1="48" y1="11" x2="48" y2="41"/>
        <line x1="34" y1="23" x2="62" y2="23"/>
      </g>
      <polyline points="28,51 48,65 68,51" stroke="#97A267" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <polyline points="28,63 48,77 68,63" stroke="#34E867" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.55"/>
    </svg>"""

PAGE = """<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark">
<meta name="generator" content="syv-md-to-html">
<title>{title} · subordinación y valor</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;800&family=DM+Mono:ital,wght@0,400;0,500;1,400&family=Saira+Stencil+One&display=swap" rel="stylesheet">
<style>{style}</style>
</head>
<body>
<div class="syv-glow"></div>
<main class="report">
  <header class="brand">
{brand}
    <span class="brand__lockup">
      <span class="brand__word">SUBORDINACIÓN <span class="brand__y">y</span> VALOR</span>
      <span class="brand__sub">diégesis · canon · cronología</span>
    </span>
  </header>
{head}{body}
  <p class="beat">subordinación y valor{beat_extra}</p>
</main>
</body>
</html>
"""

CALLOUT_MAP = {
    "info": "note", "note": "note", "abstract": "note", "summary": "note",
    "tip": "ok", "hint": "ok", "success": "ok", "check": "ok", "done": "ok",
    "question": "warn", "warning": "warn", "caution": "warn", "attention": "warn",
    "danger": "bad", "error": "bad", "failure": "bad", "bug": "bad",
    "important": "", "quote": "", "cite": "", "example": "", "todo": "",
}

WIKILINK = re.compile(r"\[\[([^\]]+)\]\]")
FRONT_FIELD = re.compile(r"^([A-Za-z0-9_]+):\s*(.*)$")


def split_frontmatter(text: str) -> tuple[dict, str]:
    """Return (frontmatter dict of scalar fields, body)."""
    if not text.startswith("---"):
        return {}, text
    end = text.find("\n---", 3)
    if end == -1:
        return {}, text
    raw = text[3:end].strip("\n")
    body = text[end + 4:].lstrip("\n")
    meta: dict[str, str] = {}
    for line in raw.splitlines():
        if line.startswith(" ") or line.startswith("-"):  # skip nested list items
            continue
        m = FRONT_FIELD.match(line)
        if m and m.group(2):
            meta[m.group(1).lower()] = m.group(2).strip().strip('"')
    return meta, body


def repl_wikilink(m: re.Match) -> str:
    inner = m.group(1)
    if "|" in inner:
        target, label = inner.split("|", 1)
    else:
        target, label = inner, inner.split("/")[-1]
    return f'<a class="wikilink" href="#" title="{html.escape(target.strip())}">{html.escape(label.strip())}</a>'


def apply_wikilinks(text: str) -> str:
    """Replace wikilinks outside fenced code blocks."""
    out, fenced = [], False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            fenced = not fenced
            out.append(line)
            continue
        out.append(line if fenced else WIKILINK.sub(repl_wikilink, line))
    return "\n".join(out)


def process_callouts(text: str, md: markdown.Markdown) -> str:
    """Turn Obsidian `> [!type]` blockquote groups into .callout asides.
    Plain blockquotes are left untouched for the main markdown pass."""
    lines = text.splitlines()
    out: list[str] = []
    i, n = 0, len(lines)
    fenced = False
    while i < n:
        line = lines[i]
        if line.lstrip().startswith("```"):
            fenced = not fenced
            out.append(line)
            i += 1
            continue
        if not fenced and line.lstrip().startswith(">"):
            j = i
            group = []
            while j < n and (lines[j].lstrip().startswith(">") or lines[j].strip() == ""):
                # stop the group on a blank line that is NOT followed by another '>'
                if lines[j].strip() == "":
                    if j + 1 < n and lines[j + 1].lstrip().startswith(">"):
                        group.append(lines[j])
                        j += 1
                        continue
                    break
                group.append(lines[j])
                j += 1
            head = group[0].lstrip()[1:].lstrip()
            cm = re.match(r"\[!([A-Za-z]+)\]([+-]?)\s*(.*)$", head)
            if cm:
                ctype = cm.group(1).lower()
                title = cm.group(3).strip() or ctype
                cls = CALLOUT_MAP.get(ctype, "")
                inner_lines = []
                for g in group[1:]:
                    s = g.lstrip()
                    s = s[1:] if s.startswith(">") else s
                    inner_lines.append(s[1:] if s.startswith(" ") else s)
                md.reset()
                inner_html = md.convert("\n".join(inner_lines).strip())
                open_tag = f'<aside class="callout {cls}">' if cls else '<aside class="callout">'
                out.append("")
                out.append(open_tag)
                out.append(f'  <p class="callout__title">{html.escape(title)}</p>')
                out.append(inner_html)
                out.append("</aside>")
                out.append("")
            else:
                out.extend(group)
            i = j
            continue
        out.append(line)
        i += 1
    return "\n".join(out)


def render(src_path: Path) -> str:
    text = src_path.read_text(encoding="utf-8")
    meta, body = split_frontmatter(text)
    body = apply_wikilinks(body)

    md = markdown.Markdown(
        extensions=["extra", "sane_lists", "nl2br", "smarty"],
        output_format="html5",
    )
    body = process_callouts(body, md)
    md.reset()
    body_html = md.convert(body)
    # wrap tables for horizontal scroll
    body_html = body_html.replace("<table>", '<div class="table-scroll"><table>').replace(
        "</table>", "</table></div>"
    )

    # document head from frontmatter
    title = meta.get("title", src_path.stem.replace("-", " "))
    desc = meta.get("description", "")
    kicker_bits = []
    if meta.get("folder"):
        kicker_bits.append(meta["folder"].split("/")[-1])
    if meta.get("entidad"):
        kicker_bits.append(meta["entidad"])
    if meta.get("fecha"):
        kicker_bits.append(meta["fecha"])
    kicker = " · ".join(kicker_bits)
    head = ""
    if kicker:
        head += f'  <p class="kicker">{html.escape(kicker)}</p>\n'
    head += f'  <p class="doc-title">{html.escape(title)}</p>\n'
    if desc:
        head += f'  <p class="lead">{html.escape(desc)}</p>\n'

    beat_extra = f" · {html.escape(meta['fecha'])}" if meta.get("fecha") else ""
    return PAGE.format(
        title=html.escape(title), style=STYLE, brand=BRAND_SVG,
        head=head, body=body_html, beat_extra=beat_extra,
    )


def main() -> int:
    ap = argparse.ArgumentParser(description="SyV Obsidian-Markdown → standalone HTML (Diseño Verde).")
    ap.add_argument("input", type=Path, help="source .md file")
    ap.add_argument("-o", "--output", type=Path, help="output .html (default: alongside input)")
    args = ap.parse_args()
    if not args.input.is_file():
        print(f"error: not a file: {args.input}", file=sys.stderr)
        return 1
    out = args.output or args.input.with_suffix(".html")
    out.write_text(render(args.input), encoding="utf-8")
    print(out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
