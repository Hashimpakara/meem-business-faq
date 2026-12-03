# Meem short: "CR is not your licence"

57-second vertical video (1080x1920, 30fps) in Meem purple and orange.

- `meem-cr-vs-licence-purple.mp4`: graphics-only version on the brand purple background (add a voice-over).
- `meem-cr-vs-licence-presenter-layout.mp4`: same graphics over a grey placeholder showing where presenter footage sits.
- `index.html`: the animation. Brand colours are the CSS variables at the top; caption timings are in `CAPTIONS`.
- `render.js`: renders the HTML with Chromium. `compose.sh footage.mp4` puts the graphics on real presenter footage.

Script (spoken lines and timings) is the `CAPTIONS` list in `index.html`.

## Version 2: illustrated scenes, sound effects, music
- `art.js`: illustrated scenes for each line (certificate, shopfront, permit, shutter, coins, lease stamp, approvals, checklist, step icons).
- `sfx.py`: synthesises the sound effects (`sfx.wav`) and a soft music bed (`music.wav`).
- `meem-cr-vs-licence-sfx-only.mp4`: full video with sound effects and music, no voice yet.
- Voice-over: once it exists, `timing.json` / `timing.js` hold the real start time of each line; the animation and sound effects stretch to match it.
