#!/usr/bin/env python3
"""syv-personaje — orquestador: crea N personajes AL AZAR y los ilustra en ComfyUI.

Cadena completa, determinista por semilla:

  1. Motor procedural de syv-pj-api  → personaje aleatorio (stats, facción, rango,
     aspectos, rasgos, equipo, nombre).
  2. portrait_prompt.build_prompt    → par de prompts ComfyUI (estilo SyV).
  3. POST /prompt a ComfyUI          → genera la imagen y espera en /history.
  4. GET /view                       → baja el PNG.
  5. Escribe character.json, prompt.txt, generation.json, card.html (self-contained).

Salida: ~/Documents/SyV-Personajes/<fecha>-<slug>/

Uso:
    python3 generate_random_personajes.py            # 5 personajes al azar, genera en ComfyUI
    python3 generate_random_personajes.py -n 3       # 3 personajes
    python3 generate_random_personajes.py --dry-run  # arma todo menos la generación de imagen
    python3 generate_random_personajes.py --seed deadbeef --faccion fuerzas_armadas
"""
from __future__ import annotations

import argparse
import asyncio
import base64
import html
import json
import secrets
import sys
import time
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path
from typing import Any

# --------------------------------------------------------------------------- #
# Paths to the sibling SyV repos (no hardcoded user dir beyond the SyV root).
# --------------------------------------------------------------------------- #
SYV_ROOT = Path("/home/kodex/Dev/SyV")
API_SRC = SYV_ROOT / "syv-pj-api" / "src"
IMG_SCRIPTS = SYV_ROOT / "syv-image-prompts" / "scripts"
OUTPUT_BASE = Path.home() / "Documents" / "SyV-Personajes"
COMFY_OUTPUT = Path.home() / "ComfyUI" / "output"
COMFYUI_API = "http://127.0.0.1:8188"
POLL_INTERVAL = 2.0
POLL_TIMEOUT = 600.0

sys.path.insert(0, str(API_SRC))
sys.path.insert(0, str(IMG_SCRIPTS))

# syv-pj-api procedural engine
from personajes.adapters.catalog.files import FileCatalog            # noqa: E402
from personajes.adapters.prose.stub import StubProseProvider         # noqa: E402
from personajes.generation.pipeline import generate_character        # noqa: E402

# syv-image-prompts prompt brain + workflow graph
from portrait_prompt import build_prompt                             # noqa: E402
from generate_portraits import build_comfyui_workflow                # noqa: E402

# Playable, combat-relevant factions: rich portrait mappings + clean lealtad.
MILITARY_FACCIONES = [
    "fuerzas_armadas",
    "resistencia_subterranea",
    "iglesia",
    "punteros",
]

# Engine lealtad slug  →  portrait_prompt army vocabulary (_ARMY_CLAUSES keys).
LEALTAD_TO_ARMY = {
    "fuerzas_armadas": "confederacion",
    "resistencia_subterranea": "ejercito_rojo",
    "iglesia": "confederacion",
    "punteros": "punteros",
    "confederacion": "confederacion",
    "ejercito_rojo": "ejercito_rojo",
}


def slugify(name: str) -> str:
    import re
    import unicodedata
    norm = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", norm.lower()).strip("-") or "personaje"


def gender_atom(gender: str) -> str:
    """Engine gender (masculino/femenino/no_binario/otro) → portrait 'm'/'f'."""
    return "f" if str(gender).lower().startswith("fem") else "m"


async def make_character(catalog, prose, faccion: str | None, semilla: str | None) -> dict[str, Any]:
    """Run the procedural engine and shape its output into a portrait_prompt record."""
    char, seed = await generate_character(
        catalog=catalog, prose_provider=prose, faccion=faccion, semilla=semilla
    )
    idt, attrs = char.identity, char.attributes
    name = idt.name
    slug = idt.slug or slugify(name)

    tags = list(char.tags)
    # Bridge the lealtad vocabulary so portrait_prompt picks the right army clause.
    bridged = []
    for t in tags:
        if t.startswith("lealtad/"):
            mapped = LEALTAD_TO_ARMY.get(t.split("/", 1)[1], "confederacion")
            bridged.append(f"lealtad/{mapped}")
        else:
            bridged.append(t)

    # faccion/subfaccion for the inquisition supplement in portrait_prompt.
    record_faccion = faccion or ""
    subfaccion = ""
    rangos = [t.split("/", 1)[1] for t in tags if t.startswith("rango/")]
    if record_faccion == "iglesia" and any(r in ("novicio", "inquisidor") for r in rangos):
        subfaccion = "inquisicion"

    record = {
        "slug": slug,
        "nombre": name,
        "edad": idt.age,
        "genero": gender_atom(idt.gender),
        "faccion": record_faccion,
        "subfaccion": subfaccion,
        "atributos": {"cuerpo": attrs.cuerpo, "mente": attrs.mente, "alma": attrs.alma},
        "tags": bridged,
        "aspectos": [],
        "rasgos": [],
    }
    return {
        "seed": seed,
        "record": record,
        "engine_gender": idt.gender,
        "engine_tags": tags,
        "story_stub": (char.story or "")[:400],
    }


def post_workflow(job: dict[str, Any]) -> str:
    workflow = build_comfyui_workflow(job)
    payload = json.dumps({"prompt": workflow}).encode()
    req = urllib.request.Request(
        f"{COMFYUI_API}/prompt", data=payload,
        headers={"Content-Type": "application/json"}, method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = json.loads(resp.read())
    pid = data.get("prompt_id")
    if not pid:
        raise RuntimeError(f"No prompt_id: {data}")
    return pid


def wait_for_image(pid: str) -> dict[str, str]:
    deadline = time.monotonic() + POLL_TIMEOUT
    while time.monotonic() < deadline:
        time.sleep(POLL_INTERVAL)
        with urllib.request.urlopen(f"{COMFYUI_API}/history/{pid}", timeout=10) as resp:
            history = json.loads(resp.read())
        if pid in history:
            for node_out in history[pid].get("outputs", {}).values():
                imgs = node_out.get("images", [])
                if imgs:
                    return imgs[0]  # {filename, subfolder, type}
            raise RuntimeError(f"prompt {pid} finished with no image")
    raise TimeoutError(f"timeout waiting for {pid}")


def fetch_image_bytes(img: dict[str, str]) -> bytes:
    # Prefer the local file; fall back to the /view HTTP endpoint.
    local = COMFY_OUTPUT / (img.get("subfolder") or "") / img["filename"]
    if local.is_file():
        return local.read_bytes()
    q = urllib.parse.urlencode({
        "filename": img["filename"],
        "subfolder": img.get("subfolder", ""),
        "type": img.get("type", "output"),
    })
    with urllib.request.urlopen(f"{COMFYUI_API}/view?{q}", timeout=30) as resp:
        return resp.read()


CARD_CSS = """
body{margin:0;background:#0C0B09;color:#F3EEE4;font-family:'Nunito',system-ui,sans-serif}
.wrap{max-width:760px;margin:0 auto;padding:24px}
.card{background:#15130f;border:1px solid #2a2620;border-radius:14px;overflow:hidden}
.card img{width:100%;display:block}
h1{font-size:1.5rem;margin:.2rem 0;color:#8FB8D6}
.sub{color:#7B8A4E;font-weight:700;letter-spacing:.04em;text-transform:uppercase;font-size:.8rem}
.body{padding:20px}
.grid{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;font-size:.95rem;margin:14px 0}
.grid b{color:#8FB8D6}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.tag{background:#22201a;border:1px solid #34302a;border-radius:6px;padding:2px 8px;font-size:.78rem;color:#cfc9bd}
pre{white-space:pre-wrap;background:#100e0b;border:1px solid #2a2620;border-radius:8px;padding:12px;font-family:'DM Mono',monospace;font-size:.74rem;color:#9c958a;overflow-x:auto}
h2{color:#7B8A4E;font-size:.9rem;text-transform:uppercase;letter-spacing:.05em;margin-top:22px}
"""


def build_card_html(rec: dict[str, Any], job: dict[str, Any], img_b64: str, meta: dict[str, Any]) -> str:
    r = rec
    a = r["atributos"]
    tags = "".join(f'<span class="tag">{html.escape(t)}</span>' for t in r["tags"])
    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(r['nombre'])} — SyV</title><style>{CARD_CSS}</style></head>
<body><div class="wrap"><div class="card">
<img src="data:image/png;base64,{img_b64}" alt="retrato">
<div class="body">
<div class="sub">{html.escape(r['faccion'] or job['army'])} · {html.escape(meta['army'])}</div>
<h1>{html.escape(r['nombre'])}</h1>
<div class="grid">
<b>Edad</b><span>{r['edad']}</span>
<b>Género</b><span>{html.escape(meta['engine_gender'])}</span>
<b>Atributos</b><span>cuerpo {a['cuerpo']} · mente {a['mente']} · alma {a['alma']}</span>
<b>Semilla</b><span>{html.escape(meta['seed'])}</span>
</div>
<div class="tags">{tags}</div>
<h2>Historia (stub procedural)</h2>
<p>{html.escape(meta['story_stub'])}</p>
<h2>Generación</h2>
<pre>model: {job['model']}
size:  {job['width']}x{job['height']}  steps: {job['steps']}  cfg: {job['cfg']}
sampler: {job['sampler']} / {job['scheduler']}  img-seed: {job['seed']}
fecha: {meta['fecha']}

POSITIVE
{html.escape(job['positive'])}

NEGATIVE
{html.escape(job['negative'])}</pre>
</div></div></div></body></html>"""


async def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("-n", "--count", type=int, default=5)
    ap.add_argument("--faccion", default=None, help="fija la facción (default: al azar entre las militares)")
    ap.add_argument("--seed", default=None, help="semilla fija para 1 personaje (reproducible)")
    ap.add_argument("--dry-run", action="store_true", help="no genera imagen; solo arma prompts")
    args = ap.parse_args()

    catalog = FileCatalog()
    prose = StubProseProvider()
    today = date.today().isoformat()
    OUTPUT_BASE.mkdir(parents=True, exist_ok=True)

    # Random factions per character (true "al azar"), unless pinned.
    rng = secrets.SystemRandom()
    results = []
    for i in range(args.count):
        faccion = args.faccion or rng.choice(MILITARY_FACCIONES)
        semilla = args.seed if (args.seed and args.count == 1) else None

        built = await make_character(catalog, prose, faccion, semilla)
        rec = built["record"]
        job = build_prompt(rec)
        meta = {
            "seed": built["seed"],
            "engine_gender": built["engine_gender"],
            "story_stub": built["story_stub"],
            "army": job["army"],
            "fecha": today,
        }

        out_dir = OUTPUT_BASE / f"{today}-{rec['slug']}"
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "character.json").write_text(
            json.dumps({"record": rec, "engine_tags": built["engine_tags"], "seed": built["seed"]},
                       indent=2, ensure_ascii=False), encoding="utf-8")
        (out_dir / "prompt.txt").write_text(
            f"POSITIVE\n{job['positive']}\n\nNEGATIVE\n{job['negative']}\n", encoding="utf-8")
        (out_dir / "generation.json").write_text(
            json.dumps({k: job[k] for k in
                        ("model", "width", "height", "steps", "cfg", "sampler", "scheduler", "denoise", "seed")},
                       indent=2), encoding="utf-8")

        print(f"[{i+1}/{args.count}] {rec['nombre']}  ({faccion} → {job['army']})  seed={built['seed']}")

        if args.dry_run:
            results.append((rec["nombre"], out_dir, None))
            continue

        try:
            pid = post_workflow(job)
            print(f"      queued {pid} … generando")
            img = wait_for_image(pid)
            data = fetch_image_bytes(img)
            (out_dir / "personaje.png").write_bytes(data)
            b64 = base64.b64encode(data).decode()
            (out_dir / "card.html").write_text(build_card_html(rec, job, b64, meta), encoding="utf-8")
            print(f"      ✓ {img['filename']} → {out_dir}/card.html")
            results.append((rec["nombre"], out_dir, img["filename"]))
        except Exception as exc:
            print(f"      ✗ ERROR: {exc}", file=sys.stderr)
            results.append((rec["nombre"], out_dir, f"ERROR: {exc}"))

    print("\n=== RESUMEN ===")
    for name, d, status in results:
        print(f"  {name:32} {d}  [{status}]")


if __name__ == "__main__":
    asyncio.run(main())
