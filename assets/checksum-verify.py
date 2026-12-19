#!/usr/bin/env python3
"""Verify frozixLinux ISO SHA256 checksums before publishing a release."""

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
    parser.add_argument("iso", type=Path, help="Path to frozixLinux .iso")
    parser.add_argument("sums", type=Path, help="Path to SHA256SUMS file")
    args = parser.parse_args()

    actual = sha256_file(args.iso)
    expected_lines = {
        line.strip().split()[1]: line.strip().split()[0]
        for line in args.sums.read_text(encoding="utf-8").splitlines()
        if len(line.strip().split()) >= 2
    }
    expected = expected_lines.get(args.iso.name)
    if not expected:
        print(f"Missing entry for {args.iso.name} in {args.sums}")
        return 1
    if actual != expected:
        print(f"MISMATCH: actual={actual} expected={expected}")
        return 1
    print(f"OK: {args.iso.name} ({actual})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
