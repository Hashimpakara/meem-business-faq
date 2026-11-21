# Meem Business Services – PRO services ad

35-second vertical ad (1080 × 1920, 9:16) for Instagram Reels, Facebook Reels and Meta Ads.

## Deliverables (`output/`)

| File | What it is |
| --- | --- |
| `meem-pro-services-ad-1080x1920.mp4` | Final ad: H.264, 30 fps, AAC 48 kHz, about −14 LUFS |
| `voiceover-only.wav` | Voice-over stem, for re-mixing or swapping music |
| `music-bed-only.wav` | Music bed stem (original, generated in code, so no licensing issues) |
| `end-frame.png` | Closing CTA frame, which also works as a thumbnail |

## Timeline

| Scene | Time | On-screen text (sentence case) |
| --- | --- | --- |
| 1 Hook | 0.0 – 7.1 s | CR renewal coming up? / Employee visas to process? / Who’s handling your PRO work? |
| 2 Services | 7.1 – 14.4 s | CR & trade license renewals · Computer cards · QIDs · Labour approvals (checklist) |
| 3 Solution | 14.4 – 21.0 s | Meem Business Services → 01 Document preparation → 02 Government applications → 03 Regular follow-ups |
| 4 Trust | 21.0 – 26.4 s | 500+ / Businesses supported in Qatar / Across our corporate services |
| 5 CTA | 26.4 – 35.0 s | Need PRO support? / WhatsApp us today / Meem Business Services · +974 7178 1944 · meembusiness.com |

Each on-screen line appears as the voice-over says it.

### Departures from the brief

- **Scene timing:** the scene 1 voice-over takes about 6.5 s to read at a calm pace, so it can’t fit in 5 s. Scene 1 runs to 7.1 s and scene 2 to 14.4 s. Scenes 3 to 5 stay close to the brief (21 s, 26.4 s, 35 s), and the total is still 35 s.
- **Sentence case:** the brief asks for sentence case, so title-case lines were converted (for example, “Document Preparation” became “Document preparation”). Acronyms stay as written: CR, PRO, QIDs.
- **No logo or client visuals:** none were supplied, so the company name is set in DM Sans Bold. There are no testimonials, logos, badges or claims beyond the brief.

## Design system

- Font: DM Sans only, at weight 700 for headlines, stats and CTA, 500 for supporting text and 400 for body text.
- Colours: off-white `#F7F8FA` background, navy `#0B1F3A`, dark grey `#2B3340`, grey `#6B7280`, accent blue `#2F6FDE`, light tint `#EAF0FB`. WhatsApp green is used only on the small phone icon.
- Motion: fade-in with a 30 px slide-up (0.55 s ease-out) and a 0.35 s fade-out. The checklist ticks draw in, and the workflow connector lines draw downward. Nothing bounces, spins or zooms.
- Safe area: all text and icons sit between y ≈ 420 and 1300 px and x ≈ 110 and 970 px, clear of the Reels profile, caption and button overlays.

## Rebuilding

Requirements: Node with Playwright and Chromium, ffmpeg, and Python with `numpy`, `soundfile` and `kokoro-onnx`.

```bash
# 1. Voice-over: Kokoro open-weight TTS, voice "af_heart", speed 1.1
#    Model files: github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
KOKORO_DIR=./models/ python3 tts.py af_heart 1.1 vo/final     # writes vo/final_s1..s5.wav

# 2. Soundtrack: music bed + voice-over placement + ducking
python3 audio.py vo mix.wav

# 3. Video frames → silent MP4 (index.html is driven by window.render(t))
node render.js video_silent.mp4

# 4. Mux and loudness-normalise
ffmpeg -i video_silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -movflags +faststart \
  output/meem-pro-services-ad-1080x1920.mp4
```

To preview a frame, open `index.html` in a browser and call `render(12.5)` in the console. To change the text, edit `index.html`. To change the voice-over timing, edit `VO_STARTS` in `audio.py` and the matching `data-in` and `data-out` times in `index.html`.

The voice-over is synthetic (neural TTS). If you want a human voice artist, record the same script, export one clip per scene, and drop the clips into `vo/` with the same names. The visuals are already timed to the start offsets in `audio.py`.
