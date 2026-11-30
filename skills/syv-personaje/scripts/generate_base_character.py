#!/usr/bin/env python3
"""
syv-personaje skill helper.
Tries the official syv-pj-api procedural pipeline first.
Falls back to faithful sampling from catalogs + rules in generacion-procedural.md.
Outputs clean JSON ready for historia enrichment and image prompt.
"""
import sys
import json
import random
import secrets
import os
from pathlib import Path

SYV_ROOT = Path(os.environ.get("SYV_ROOT", Path.home() / "SyV"))
API_SRC = SYV_ROOT / "syv-pj-api" / "src"
RESOURCES = SYV_ROOT / "syv-pj" / "vendor" / "syv-pj" / "resources"
sys.path.insert(0, str(API_SRC))

def try_official_pipeline(faccion=None, rango=None, semilla=None):
    try:
        import asyncio
        from personajes.adapters.catalog.files import FileCatalog
        from personajes.adapters.prose.stub import StubProseProvider
        from personajes.generation.pipeline import generate_character

        catalog = FileCatalog()
        prose = StubProseProvider()

        async def _run():
            s = semilla or secrets.token_hex(8)
            char, seed = await generate_character(
                catalog=catalog, prose_provider=prose,
                faccion=faccion or "ejercito_rojo", semilla=s
            )
            tags = sorted(list(getattr(char, "tags", [])))
            idt = getattr(char, "identity", None)
            attrs = getattr(char, "attributes", None)
            return {
                "seed": seed,
                "identity": {"nombre": getattr(idt, "nombre", None) if idt else None},
                "attributes": {"cuerpo": getattr(attrs, "cuerpo", 3), "mente": getattr(attrs, "mente", 2), "alma": getattr(attrs, "alma", 3)} if attrs else {"cuerpo":3,"mente":2,"alma":3},
                "tags": tags,
                "story_stub": (getattr(char, "story", "") or "")[:200],
            }
        return asyncio.run(_run())
    except Exception as e:
        print("Official pipeline partial:", e, file=sys.stderr)
        return None

def sample_fallback(faccion="ejercito_rojo"):
    # Faithful to generacion-procedural rules + resources
    seed = secrets.token_hex(8)
    random.seed(int(seed, 16) % (2**32))

    nombres_f = (RESOURCES / "nombres_mujeres.yaml").read_text().splitlines() if (RESOURCES / "nombres_mujeres.yaml").exists() else []
    nombres_m = (RESOURCES / "nombres_varones.yaml").read_text().splitlines() if (RESOURCES / "nombres_varones.yaml").exists() else ["Nahuel", "Ezequiel", "Tobias", "Luciano"]
    apellidos = (RESOURCES / "nombres/apellidos.txt").read_text().splitlines() if (RESOURCES / "nombres/apellidos.txt").exists() else ["Maidana", "Antieco", "Vera", "Roldan"]

    nombre = f"{random.choice(nombres_m).strip()} {random.choice(apellidos).strip()}"
    edad = random.randint(18, 32)
    genero = "m"

    rango = random.choice(["militante", "fusilero", "recluta"])
    especialidad = "combate/asalto" if rango in ["militante","fusilero"] else "soporte"

    atributos = {"cuerpo": 3, "mente": 2, "alma": 3}

    tags = [
        f"faccion/{faccion}",
        f"rango/{rango}",
        f"especialidad/{especialidad}",
        "aspecto/terco",
        "aspecto/instinto",
        "rasgo/cicatriz_bifida",
        "equipo/arma/subfusil",
        "equipo/vestidura/chaleco_asalto",
        "equipo/utilitario/granada",
        f"lealtad/{faccion}",
        "estado/disponible"
    ]

    return {
        "seed": seed,
        "identity": {"nombre": nombre, "edad": edad, "genero": genero},
        "attributes": atributos,
        "tags": tags,
        "story_stub": "Placeholder - enriquecer con lore de syv-docs.",
        "faccion": faccion,
        "rango": rango,
        "especialidad": especialidad
    }

def main():
    import argparse
    p = argparse.ArgumentParser()
    p.add_argument("--faccion", default="ejercito_rojo")
    p.add_argument("--semilla", default=None)
    args = p.parse_args()

    data = try_official_pipeline(faccion=args.faccion, semilla=args.semilla)
    if not data or len(data.get("tags", [])) < 5:
        data = sample_fallback(faccion=args.faccion)

    print(json.dumps(data, indent=2, ensure_ascii=False))

if __name__ == "__main__":
    main()
