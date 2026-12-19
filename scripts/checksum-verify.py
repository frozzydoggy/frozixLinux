#!/usr/bin/env python3
"""Verify a frozixLinux ISO against SHA256SUMS."""
import argparse
import hashlib
from pathlib import Path

def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("iso", type=Path)
    parser.add_argument("sums", type=Path)
    args = parser.parse_args()

    actual = sha256_file(args.iso)
    table = {}
    for line in args.sums.read_text(encoding="utf-8").splitlines():
        parts = line.strip().split()
        if len(parts) >= 2:
            table[parts[1].lstrip("*")] = parts[0]

    expected = table.get(args.iso.name)
    if not expected:
        print(f"No entry for {args.iso.name} in {args.sums}")
        return 1
    if actual != expected:
        print(f"MISMATCH: got {actual}, expected {expected}")
        return 1
    print(f"OK: {args.iso.name}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
