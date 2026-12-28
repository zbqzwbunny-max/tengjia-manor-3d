"""Check a production Sites checkout against the local, photo-free web build."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def check(site):
    manifest = ".openai/hosting.json"
    if json.loads((site / manifest).read_text("utf8")) != json.loads((ROOT / manifest).read_text("utf8")):
        raise SystemExit("Hosting configuration mismatch")
    local = (ROOT / "dist/index.html").read_text("utf8")
    public = (site / "dist/index.html").read_text("utf8")
    marker = "\nconst photos="
    if local.count(marker + "{};") != 1 or public.count(marker) != 1:
        raise SystemExit("Expected a clean local build and one production photo map")
    photos, _ = json.JSONDecoder().raw_decode(public.split(marker)[1])
    if not isinstance(photos, dict) or len(photos) != 120:
        raise SystemExit("Expected 120 production photo links")
    for key, path in photos.items():
        if not key.isdecimal() or path != f"photos/{key}.jpg":
            raise SystemExit(f"Unexpected production photo link for {key}")
        file = site / "dist" / path
        if not file.is_file() or not file.stat().st_size:
            raise SystemExit(f"Missing or empty production photo: {path}")
    expected = local.replace(marker + "{};", marker + json.dumps(photos) + ";")
    if expected != public:
        raise SystemExit("Homepage differs beyond the production photo map")
    print("OK: hosting configuration, homepage and 120 production photo links")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site", type=Path, help="Production Sites repository root")
    check(parser.parse_args().site)
