#!/usr/bin/env python3
"""
find_comfy.py - Robust, path-agnostic ComfyUI root detector.
Used by the global comfyui skill.

Returns the first plausible ComfyUI installation root.
Markers: main.py + (comfy/ dir or server.py or folder_paths.py)

Priority:
1. $COMFYUI_PATH or $COMFYUI_DIR (if valid)
2. Walk up from CWD (and $PWD) for ancestor that matches markers
3. Common well-known locations under $HOME and a few system dirs
4. If exactly one valid candidate under common locations, pick it

Prints the absolute path to stdout on success.
Writes ~/.config/comfyui/last_root for session sticky-ness.
Exits 0 on success, 1 if none found.
Supports --json, --quiet, COMFYUI_PORT passthrough hint.
"""

import os
import sys
import json
from pathlib import Path

MARKERS = ["main.py"]
SUB_MARKERS = ["comfy", "server.py", "folder_paths.py", "custom_nodes"]


def is_comfy_root(p: Path) -> bool:
    if not p.is_dir():
        return False
    if not (p / "main.py").is_file():
        return False
    # strong signal
    if (p / "comfy").is_dir() or (p / "server.py").is_file():
        return True
    # weaker but still good
    if (p / "folder_paths.py").is_file() or (p / "custom_nodes").is_dir():
        return True
    return False


def candidate_score(p: Path) -> int:
    """Higher is better. Prefer ones with venv, recent activity, etc."""
    score = 0
    if (p / ".venv" / "bin" / "python3").exists() or (p / ".venv" / "bin" / "python").exists():
        score += 10
    if (p / "uv.lock").exists():
        score += 3
    if (p / "models" / "checkpoints").exists() and any((p / "models" / "checkpoints").iterdir()):
        score += 5
    if (p / "user").is_dir():
        score += 1
    # penalize if looks like source tree without models
    if not (p / "models").exists():
        score -= 2
    return score


def find_by_env() -> Path | None:
    for var in ("COMFYUI_PATH", "COMFYUI_DIR", "COMFYUI_ROOT"):
        val = os.environ.get(var)
        if val:
            p = Path(val).expanduser().resolve()
            if is_comfy_root(p):
                return p
    return None


def walk_up_for_root(start: Path) -> Path | None:
    p = start.resolve()
    for _ in range(8):  # don't walk too far
        if is_comfy_root(p):
            return p
        parent = p.parent
        if parent == p:
            break
        p = parent
    return None


def common_locations() -> list[Path]:
    home = Path.home()
    locs = [
        home / "ComfyUI",
        home / "comfyui",
        home / ".local" / "share" / "ComfyUI",
        home / "comfy",
        Path("/opt/ComfyUI"),
        Path("/opt/comfyui"),
        Path("/usr/local/ComfyUI"),
        home / "projects" / "ComfyUI",
        home / "src" / "ComfyUI",
    ]
    # also any direct child of home that looks plausible
    try:
        for child in home.iterdir():
            if child.is_dir() and ("comfy" in child.name.lower() or "ui" in child.name.lower()):
                if child not in locs:
                    locs.append(child)
    except Exception:
        pass
    return [p.resolve() for p in locs if p.exists() or True]  # existence checked later


def find_common() -> Path | None:
    candidates = []
    for loc in common_locations():
        p = loc.resolve()
        if is_comfy_root(p):
            candidates.append((p, candidate_score(p)))
    if not candidates:
        return None
    # best score, stable sort
    candidates.sort(key=lambda x: (-x[1], str(x[0])))
    return candidates[0][0]


def find_comfy_root() -> Path | None:
    # 1. explicit env
    root = find_by_env()
    if root:
        return root

    # 2. cwd ancestry (most common when user is inside or near the project)
    cwd = Path.cwd()
    root = walk_up_for_root(cwd)
    if root:
        return root

    # Also try PWD env in case cwd is weird
    pwd = os.environ.get("PWD")
    if pwd:
        root = walk_up_for_root(Path(pwd))
        if root:
            return root

    # 3. common locations (best effort)
    root = find_common()
    if root:
        return root

    return None


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", action="store_true", help="Output JSON with more info")
    ap.add_argument("--quiet", "-q", action="store_true")
    ap.add_argument("--write-state", action="store_true", default=True, help="Write last known root")
    args = ap.parse_args()

    root = find_comfy_root()

    state_dir = Path.home() / ".config" / "comfyui"
    state_file = state_dir / "last_root"

    if root:
        root = root.resolve()
        if args.write_state:
            try:
                state_dir.mkdir(parents=True, exist_ok=True)
                state_file.write_text(str(root) + "\n")
            except Exception:
                pass

        if args.json:
            data = {
                "root": str(root),
                "has_venv": (root / ".venv" / "bin" / "python3").exists(),
                "has_models": (root / "models").exists(),
                "port_hint": os.environ.get("COMFYUI_PORT", "8188"),
            }
            print(json.dumps(data, indent=2))
        else:
            if not args.quiet:
                print(str(root))
            else:
                print(str(root))
        return 0
    else:
        if not args.quiet:
            print("No ComfyUI root detected. Set COMFYUI_PATH or cd near a ComfyUI install.", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
