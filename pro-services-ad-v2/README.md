# Meem Business Services – PRO services ad (v2)

35-second vertical ad (1080 × 1920, 30 fps) for Instagram Reels, Facebook Reels and Meta Ads. It was built in **Remotion** (React, frame-accurate) and rendered with real camera motion blur (7 sub-frame samples, 200° shutter). The soundtrack is an original score with full sound design, generated from the same cue sheet as the visuals, so every cut and hit lands on the same frame.

**Final file:** `output/meem-pro-services-ad-v2-1080x1920.mp4` (H.264, AAC 256k, −14 LUFS)

## The story in five moves

The whole piece sits on a 137 BPM grid: one bar is 1.75 s, and every scene change falls on a bar line.

| Bars | Time | Scene | What happens |
| --- | --- | --- | --- |
| 1–4 | 0–7 s | **Pressure** | Frame 0 already has motion: a CR card tilts up with a deadline ring sweeping around it. A whip pan brings in passports, dealt like cards. Pushing through them opens a 2.5D field of drifting paperwork with depth of field. The paper accelerates toward the lens until one sheet fills the frame. |
| 5–8 | 7–14 s | **Load** | That sheet becomes the page. The services arrive as a live feed, and each check plays a rising marimba note. The camera pulls back to show a wall of other pending pages, then everything collapses into a single blue dot. |
| 9–12 | 14–21 s | **Solution** | The dot blooms into a navy field: “Meem Business Services”. The field contracts, clipping the white name over a navy copy beneath, and lands as node 01 of the workflow (a match cut). The steps light up in sequence while a pulse travels down the connector. A vertical whip leads out. |
| 13–15 | 21–26.25 s | **Proof** | An odometer rolls to 500 while a field of exactly 500 dots fills outward. It lands with an impact on the downbeat, as the voice says “five hundred”. |
| 16–20 | 26.25–35 s | **Action** | “Need PRO support?” lands word by word on the beat. A typing indicator morphs into the WhatsApp pill, then the contact card rises. A final chord hits on the last bar, and the end card holds for about 1.75 s. |

## Sound

- **Music:** A minor (Am7, Fmaj7, Cadd9, G6). The arrangement follows the story: filtered tension in the hook, a full groove for the services, a drop-out with a bell sting for the brand reveal, a drum roll and riser under the count-up, and a full groove for proof and CTA, ending on a resolving C chord.
- **Sound design:** whooshes panned with each camera move, paper flicks and flutters, risers into every transition, sub impacts on the scene downbeats, rising marimba notes for each check, odometer ticks that slow down as the count lands, a message-sent sound on the pill, and soft clicks for the contact rows.
- **Mix:** the voice-over leads, the music is ducked under the voice, and the master is −14 LUFS with true peak ≤ −1 dBTP.

## Brand rules kept

- DM Sans only. On-screen text is in sentence case and is exactly the approved copy.
- Off-white background with navy, dark grey and blue accents. WhatsApp green appears only on the phone icon.
- No logo, testimonials, badges or claims beyond the brief. All text sits inside Reels safe margins.

## Rebuild

```bash
npm install
./build.sh          # audio engine → motion-blurred render → mux + master
npm run studio      # live preview and scrubbing in Remotion Studio
```

- All timing lives in `src/cues.json`. If you move a cue, the visuals and the audio both follow.
- Voice-over clips are in `audio/vo/`. They were generated with Kokoro TTS (`audio/tts.py`, voice `af_heart`). To use a human voice artist, replace the clips with recordings of the same script, one per scene, and keep the file names.
