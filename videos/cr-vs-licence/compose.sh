#!/usr/bin/env bash
# Put the Meem graphics on top of real presenter footage.
# Usage: ./compose.sh footage.mp4 [output.mp4]
# Footage should be vertical (1080x1920), about 57 seconds, recorded to the script in README.md.
set -e
cd "$(dirname "$0")"
IN="$1"; OUT="${2:-meem-cr-vs-licence-final.mp4}"
node render.js frames
ffmpeg -y -i "$IN" -framerate 30 -i frames/%05d.png \
  -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30[v];[v][1]overlay=shortest=1,format=yuv420p" \
  -map 0:a? -c:v libx264 -crf 18 -c:a aac -movflags +faststart "$OUT"
rm -rf frames
echo "Done: $OUT"
