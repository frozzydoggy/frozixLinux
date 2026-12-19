#!/usr/bin/env bash
set -euo pipefail
DIR="${1:-.}"
cd "$DIR"
sha256sum *.iso > SHA256SUMS
cat SHA256SUMS
