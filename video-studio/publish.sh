#!/usr/bin/env bash
# Transcode a rendered film for the website and grab its poster frame.
# Usage: ./publish.sh <slug> [poster-seconds]
set -euo pipefail
slug="$1"; at="${2:-8.5}"
src="$(dirname "$0")/$slug/renders/$slug.mp4"
out="$(dirname "$0")/../public/videos"
mkdir -p "$out"
ffmpeg -y -loglevel error -i "$src" -an -vf "scale=720:1280:flags=lanczos" \
  -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart "$out/$slug.mp4"
ffmpeg -y -loglevel error -ss "$at" -i "$src" -frames:v 1 -vf "scale=720:1280:flags=lanczos" -q:v 4 "$out/$slug.jpg"
ls -la "$out/$slug.mp4" "$out/$slug.jpg"
