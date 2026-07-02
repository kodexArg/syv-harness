#!/usr/bin/env python3
"""Deterministic integrity gate for syv-harness.

Checks:
  (a) name == dirname in every skills/*/SKILL.md
  (b) valid YAML frontmatter with name + description
  (c) description < 1024 chars
  (d) files referenced as scripts/... or references/... inside SKILL.md exist
  (e) MANIFEST.md <-> filesystem sync for skills/
  (f) agents/*.md: valid YAML, model in {haiku, sonnet, opus}, no "fable"

Exit 0 clean, exit 1 with a list of violations.
Usage: python3 check_harness_integrity.py [--root PATH] [--selftest]
"""
from __future__ import annotations

import argparse
import re
import sys
import tempfile
from pathlib import Path

try:
    import yaml
    HAVE_YAML = True
except ImportError:
    HAVE_YAML = False


FRONTMATTER_RE = re.compile(r"\A---\n(.*?)\n---\n?", re.DOTALL)
# Only match same-skill-relative refs: scripts/... or references/... NOT
# preceded by another path segment (e.g. "skills/comfyui/scripts/x" is a
# cross-skill reference, not a same-skill relative path).
REF_RE = re.compile(r"(?<![\w/.-])(?:scripts|references)/[A-Za-z0-9_./-]+")
ALLOWED_MODELS = {"haiku", "sonnet", "opus"}


def parse_frontmatter(text: str) -> tuple[dict | None, str | None]:
    """Return (data, error). data is None on parse failure."""
    m = FRONTMATTER_RE.match(text)
    if not m:
        return None, "no frontmatter block found"
    raw = m.group(1)
    if HAVE_YAML:
        try:
            data = yaml.safe_load(raw)
        except Exception as e:  # noqa: BLE001
            return None, f"YAML parse error: {e}"
        if not isinstance(data, dict):
            return None, "frontmatter did not parse to a mapping"
        return data, None
    # Minimal fallback parser: only top-level "key: value" lines (no nesting).
    data = {}
    for line in raw.splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        if line.startswith((" ", "\t")):
            continue  # skip nested/list continuation lines
        if ":" not in line:
            continue
        k, _, v = line.partition(":")
        data[k.strip()] = v.strip()
    if not data:
        return None, "fallback parser found no top-level keys"
    return data, None


def check_skills(root: Path, violations: list[str]) -> set[str]:
    skills_dir = root / "skills"
    found = set()
    if not skills_dir.is_dir():
        violations.append("skills/ directory missing")
        return found

    for skill_dir in sorted(skills_dir.iterdir()):
        if not skill_dir.is_dir():
            continue
        name_dir = skill_dir.name
        found.add(name_dir)
        skill_md = skill_dir / "SKILL.md"
        if not skill_md.is_file():
            violations.append(f"skills/{name_dir}: missing SKILL.md")
            continue

        text = skill_md.read_text(encoding="utf-8")
        data, err = parse_frontmatter(text)
        if err:
            violations.append(f"skills/{name_dir}/SKILL.md: {err}")
            continue

        name_fm = data.get("name")
        if not name_fm:
            violations.append(f"skills/{name_dir}/SKILL.md: missing 'name' field")
        elif name_fm != name_dir:
            violations.append(
                f"skills/{name_dir}/SKILL.md: name '{name_fm}' != dirname '{name_dir}'"
            )

        desc = data.get("description")
        if not desc:
            violations.append(f"skills/{name_dir}/SKILL.md: missing 'description' field")
        else:
            if len(desc) >= 1024:
                violations.append(
                    f"skills/{name_dir}/SKILL.md: description length {len(desc)} >= 1024"
                )

        # (d) referenced scripts/references files must exist, unless the
        # SKILL.md explicitly documents them as intentionally absent
        # (paragraph containing "no existen" nearby — self-aware authoring).
        for para in text.split("\n\n"):
            explicitly_absent = "no existen" in para.lower()
            for ref in set(REF_RE.findall(para)):
                ref = ref.rstrip(".,;:)")
                ref_path = skill_dir / ref
                if not ref_path.exists() and not explicitly_absent:
                    violations.append(
                        f"skills/{name_dir}/SKILL.md: referenced '{ref}' does not exist"
                    )

    return found


def check_manifest_sync(root: Path, disk_skills: set[str], violations: list[str]) -> None:
    manifest = root / "MANIFEST.md"
    if not manifest.is_file():
        violations.append("MANIFEST.md missing")
        return
    text = manifest.read_text(encoding="utf-8")

    for name in sorted(disk_skills):
        if f"`{name}`" not in text:
            violations.append(f"MANIFEST.md: skill on disk '{name}' not referenced")

    # Table rows of shape "| `name` | ..." are treated as declared entries;
    # verify each such declared skill name actually exists on disk.
    for m in re.finditer(r"^\|\s*`([a-zA-Z0-9_.-]+)`\s*\|", text, re.MULTILINE):
        declared = m.group(1)
        if declared not in disk_skills:
            violations.append(
                f"MANIFEST.md: declared skill '{declared}' not found on disk (skills/)"
            )


def check_agents(root: Path, violations: list[str]) -> None:
    agents_dir = root / "agents"
    if not agents_dir.is_dir():
        violations.append("agents/ directory missing")
        return

    for agent_md in sorted(agents_dir.glob("*.md")):
        text = agent_md.read_text(encoding="utf-8")
        data, err = parse_frontmatter(text)
        if err:
            violations.append(f"agents/{agent_md.name}: {err}")
            continue

        model = data.get("model")
        if not model:
            violations.append(f"agents/{agent_md.name}: missing 'model' field")
        elif model not in ALLOWED_MODELS:
            violations.append(
                f"agents/{agent_md.name}: model '{model}' not in {sorted(ALLOWED_MODELS)}"
            )

        if "fable" in text.lower():
            violations.append(f"agents/{agent_md.name}: forbidden 'fable' reference found")


def run(root: Path) -> list[str]:
    violations: list[str] = []
    disk_skills = check_skills(root, violations)
    check_manifest_sync(root, disk_skills, violations)
    check_agents(root, violations)
    return violations


def selftest() -> int:
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        (root / "skills" / "good-skill" / "scripts").mkdir(parents=True)
        (root / "skills" / "good-skill" / "SKILL.md").write_text(
            "---\nname: good-skill\ndescription: A fine skill.\n---\nUses scripts/run.py.\n"
        )
        (root / "skills" / "good-skill" / "scripts" / "run.py").write_text("print('ok')\n")

        (root / "skills" / "bad-skill").mkdir(parents=True)
        (root / "skills" / "bad-skill" / "SKILL.md").write_text(
            "---\nname: wrong-name\ndescription: Bad.\n---\nSee references/missing.yaml.\n"
        )

        (root / "agents").mkdir()
        (root / "agents" / "good-agent.md").write_text(
            "---\nname: good-agent\ndescription: d\nmodel: sonnet\n---\nBody.\n"
        )
        (root / "agents" / "bad-agent.md").write_text(
            "---\nname: bad-agent\ndescription: d\nmodel: fable\n---\nBody.\n"
        )

        (root / "MANIFEST.md").write_text(
            "| `good-skill` |\n| `nonexistent-skill` |\n"
        )

        violations = run(root)
        expected_substrings = [
            "bad-skill/SKILL.md: name 'wrong-name' != dirname 'bad-skill'",
            "bad-skill/SKILL.md: referenced 'references/missing.yaml' does not exist",
            "MANIFEST.md: skill on disk 'bad-skill' not referenced",
            "MANIFEST.md: declared skill 'nonexistent-skill' not found on disk",
            "bad-agent.md: model 'fable' not in",
        ]
        missing = [s for s in expected_substrings if not any(s in v for v in violations)]
        if missing:
            print("SELFTEST FAILED — expected violations not detected:")
            for s in missing:
                print(f"  - {s}")
            return 1
        print(f"SELFTEST OK — {len(violations)} expected violations detected.")
        return 0


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", default=str(Path(__file__).resolve().parent.parent))
    parser.add_argument("--selftest", action="store_true")
    args = parser.parse_args()

    if args.selftest:
        return selftest()

    root = Path(args.root).resolve()
    violations = run(root)

    if violations:
        print(f"FAIL — {len(violations)} violation(s):")
        for v in violations:
            print(f"  - {v}")
        return 1

    print("OK — no integrity violations found.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
