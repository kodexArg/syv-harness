#!/usr/bin/env python3
"""
STUB — build_image_prompt.py

Referenced by SKILL.md as the "recomendado" helper to compile a character.json
into an image prompt for ComfyUI (Zavy/Z-Image Turbo default). Not yet
implemented — materialize against the real syv-pj-api character schema and
`comfyui-prompt-engineer` conventions when this is prioritized.

Usage (intended): python3 build_image_prompt.py character.json
"""
import json
import sys


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: build_image_prompt.py character.json", file=sys.stderr)
        return 2
    path = sys.argv[1]
    with open(path, encoding="utf-8") as f:
        character = json.load(f)
    print(
        "STUB: build_image_prompt.py is not yet implemented — "
        "compile the prompt manually following the pattern in SKILL.md "
        f"for character: {character.get('slug', '<unknown>')}",
        file=sys.stderr,
    )
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
