#!/usr/bin/env python3
"""
run_workflow.py - Enqueue a ComfyUI API-format workflow, poll until done
(conditional loop, no blind sleep), and fetch the resulting image(s).

Part of the `comfyui-api` skill. stdlib-only (urllib), no deps.

Usage:
  python3 run_workflow.py WORKFLOW.json [--url http://127.0.0.1:8188] \
      [--timeout 900] [--interval 5] [--out-dir ./out] [--client-id syv-agent]

Exit codes:
  0  success, image(s) downloaded
  1  bad args / workflow file
  2  server unreachable
  3  execution error reported by ComfyUI
  4  timeout waiting for completion
"""
import argparse
import json
import sys
import time
import urllib.request
import urllib.error
from pathlib import Path


def http_json(url, data=None, timeout=30):
    req = urllib.request.Request(
        url,
        data=json.dumps(data).encode() if data is not None else None,
        headers={"Content-Type": "application/json"},
        method="POST" if data is not None else "GET",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("workflow", help="Path to API-format workflow JSON")
    ap.add_argument("--url", default="http://127.0.0.1:8188")
    ap.add_argument("--timeout", type=int, default=900, help="Max seconds to poll (default 15min)")
    ap.add_argument("--interval", type=float, default=5.0, help="Poll interval seconds")
    ap.add_argument("--out-dir", default=".")
    ap.add_argument("--client-id", default="syv-agent")
    args = ap.parse_args()

    wf_path = Path(args.workflow)
    if not wf_path.is_file():
        print(f"ERROR: workflow file not found: {wf_path}", file=sys.stderr)
        return 1

    try:
        workflow = json.loads(wf_path.read_text())
    except json.JSONDecodeError as e:
        print(f"ERROR: invalid JSON in {wf_path}: {e}", file=sys.stderr)
        return 1

    base = args.url.rstrip("/")

    # health check first
    try:
        http_json(f"{base}/system_stats")
    except Exception as e:
        print(f"ERROR: ComfyUI not reachable at {base}: {e}", file=sys.stderr)
        print("Hint: comfyctl start (skill 'comfyui')", file=sys.stderr)
        return 2

    # enqueue
    try:
        resp = http_json(f"{base}/prompt", {"prompt": workflow, "client_id": args.client_id})
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")
        print(f"ERROR: /prompt rejected the workflow ({e.code}): {body}", file=sys.stderr)
        return 3

    prompt_id = resp.get("prompt_id")
    if not prompt_id:
        print(f"ERROR: no prompt_id in response: {resp}", file=sys.stderr)
        return 3
    print(f"Queued: prompt_id={prompt_id}")

    # conditional polling loop — bounded by --timeout, never a blind sleep
    deadline = time.monotonic() + args.timeout
    history = None
    while time.monotonic() < deadline:
        try:
            hist = http_json(f"{base}/history/{prompt_id}")
        except Exception as e:
            print(f"WARN: poll failed ({e}), retrying...", file=sys.stderr)
            time.sleep(args.interval)
            continue

        if prompt_id in hist:
            history = hist[prompt_id]
            status = history.get("status", {})
            if status.get("completed") or history.get("outputs"):
                break
            if status.get("status_str") == "error":
                print(f"ERROR: execution failed: {status}", file=sys.stderr)
                return 3
        time.sleep(args.interval)
    else:
        print(f"ERROR: timeout after {args.timeout}s waiting for prompt_id={prompt_id}", file=sys.stderr)
        return 4

    if not history:
        print("ERROR: no history returned before timeout", file=sys.stderr)
        return 4

    # collect + download images from all output nodes
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    saved = []
    for node_id, node_out in history.get("outputs", {}).items():
        for img in node_out.get("images", []):
            filename = img["filename"]
            subfolder = img.get("subfolder", "")
            img_type = img.get("type", "output")
            q = f"filename={filename}&subfolder={subfolder}&type={img_type}"
            url = f"{base}/view?{q}"
            dest = out_dir / filename
            with urllib.request.urlopen(url, timeout=30) as r, open(dest, "wb") as f:
                f.write(r.read())
            saved.append(str(dest))
            print(f"Saved: {dest}")

    if not saved:
        print("WARN: execution completed but no images found in outputs", file=sys.stderr)

    print(json.dumps({"prompt_id": prompt_id, "files": saved}))
    return 0


if __name__ == "__main__":
    sys.exit(main())
