#!/usr/bin/env bash
# Full build: soundtrack → motion-blurred video → mux + master.
set -euo pipefail
cd "$(dirname "$0")"
BROWSER=${BROWSER:-/opt/pw-browsers/chromium_headless_shell}
mkdir -p out output
python3 audio/engine.py out/audio
npx remotion render src/index.ts MeemAd out/video.mp4 --browser-executable="$BROWSER" \
  --codec=h264 --crf=14 --pixel-format=yuv420p --concurrency=4 --muted
ffmpeg -y -loglevel error -i out/video.mp4 -i out/audio/mix.wav -map 0:v -map 1:a -c:v copy \
  -af "highpass=f=30,loudnorm=I=-14:TP=-1.0:LRA=9" -ar 48000 -c:a aac -b:a 256k -movflags +faststart -shortest \
  output/meem-pro-services-ad-v2-1080x1920.mp4
echo "done → output/meem-pro-services-ad-v2-1080x1920.mp4"
