"""Builds the soundtrack: a soft, low-level corporate music bed plus the voice-over
clips placed on the timeline, with gentle ducking under the voice.

Usage: python3 audio.py <vo_dir> <out.wav>
Expects vo_dir/final_s1.wav ... final_s5.wav (24 kHz mono, from tts.py).
"""
import sys
import numpy as np
import soundfile as sf

SR = 48000
DUR = 35.0
N = int(SR * DUR)

# Voice-over start times (seconds) for each scene's clip.
VO_STARTS = {"s1": 0.30, "s2": 7.30, "s3": 14.50, "s4": 21.10, "s5": 26.50}


def resample(x, sr_in, sr_out):
    t_in = np.arange(len(x)) / sr_in
    t_out = np.arange(int(len(x) * sr_out / sr_in)) / sr_out
    return np.interp(t_out, t_in, x)


def note_hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def ep_tone(freq, length, amp=1.0):
    """Soft electric-piano-like tone: a few sine partials with exponential decay."""
    n = int(SR * length)
    t = np.arange(n) / SR
    env = np.exp(-t * 2.2) * (1 - np.exp(-t * 400))
    sig = (np.sin(2 * np.pi * freq * t)
           + 0.28 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 3)
           + 0.08 * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t * 5))
    return amp * env * sig


def pad_tone(freqs, length):
    n = int(SR * length)
    t = np.arange(n) / SR
    att = np.clip(t / 0.8, 0, 1)
    rel = np.clip((length - t) / 0.8, 0, 1)
    sig = sum(np.sin(2 * np.pi * f * t + i) + 0.5 * np.sin(2 * np.pi * f * 1.003 * t)
              for i, f in enumerate(freqs))
    return att * rel * sig / len(freqs)


def music():
    bpm = 92
    beat = 60 / bpm
    bar = 4 * beat
    # Cmaj9 - Am7 - Fmaj7 - G6 (calm, neutral, no drama)
    chords = [
        [48, 55, 64, 67, 71, 74],  # C
        [45, 52, 60, 64, 67, 71],  # Am
        [41, 48, 57, 60, 64, 69],  # F
        [43, 50, 59, 62, 64, 67],  # G
    ]
    out = np.zeros(N + SR * 4)
    n_bars = int(DUR / bar) + 2
    for b in range(n_bars):
        ch = chords[b % 4]
        t0 = b * bar
        # pad
        p = pad_tone([note_hz(m) for m in ch[1:4]], bar + 0.4) * 0.22
        i0 = int(t0 * SR)
        out[i0:i0 + len(p)] += p[: len(out) - i0]
        # bass on beat 1 and 3
        for k in (0, 2):
            tone = ep_tone(note_hz(ch[0]), 1.6, 0.30)
            i = int((t0 + k * beat) * SR)
            out[i:i + len(tone)] += tone[: len(out) - i]
        # gentle eighth-note arpeggio
        arp = [ch[2], ch[3], ch[4], ch[5], ch[4], ch[3], ch[2], ch[3]]
        for k, m in enumerate(arp):
            tone = ep_tone(note_hz(m), 1.2, 0.16 if k % 2 == 0 else 0.11)
            i = int((t0 + k * beat / 2) * SR)
            out[i:i + len(tone)] += tone[: len(out) - i]
    out = out[:N]
    # simple reverb: convolve with decaying noise
    rng = np.random.default_rng(7)
    ir_len = int(SR * 1.6)
    ir = rng.standard_normal(ir_len) * np.exp(-np.arange(ir_len) / SR * 3.5)
    ir /= np.sqrt(np.sum(ir ** 2))
    wet = np.fft.irfft(np.fft.rfft(out, N + ir_len) * np.fft.rfft(ir, N + ir_len))[:N]
    out = 0.75 * out + 0.35 * wet
    # one-pole low-pass for warmth
    a = np.exp(-2 * np.pi * 4500 / SR)
    y = np.zeros_like(out)
    acc = 0.0
    for i in range(len(out)):  # fine for 35 s
        acc = (1 - a) * out[i] + a * acc
        y[i] = acc
    # fades
    t = np.arange(N) / SR
    y *= np.clip(t / 1.0, 0, 1) * np.clip((DUR - t) / 2.0, 0, 1)
    return y / np.max(np.abs(y))


def main():
    vo_dir, out_path = sys.argv[1], sys.argv[2]
    voice = np.zeros(N)
    for key, start in VO_STARTS.items():
        x, sr = sf.read(f"{vo_dir}/final_{key}.wav")
        x = resample(x, sr, SR)
        i = int(start * SR)
        voice[i:i + len(x)] += x[: N - i]
    voice = voice / np.max(np.abs(voice)) * 0.89  # ~ -1 dBFS peak

    # Ducking envelope from voice activity (smoothed).
    win = int(SR * 0.05)
    env = np.sqrt(np.convolve(voice ** 2, np.ones(win) / win, mode="same"))
    active = (env > 0.02).astype(float)
    k = int(SR * 0.35)
    smooth = np.convolve(active, np.ones(k) / k, mode="same")
    duck = 1 - 0.45 * np.clip(smooth * 1.5, 0, 1)

    m = music()
    bed_gain = 10 ** (-15 / 20)  # music sits far below the voice
    mix = voice + m * bed_gain * duck
    mix = mix / max(1.0, np.max(np.abs(mix)) / 0.95)
    sf.write(out_path, np.stack([mix, mix], axis=1), SR, subtype="PCM_24")
    sf.write(out_path.replace(".wav", "_music.wav"), np.stack([m * 0.5] * 2, axis=1), SR, subtype="PCM_24")
    sf.write(out_path.replace(".wav", "_vo.wav"), np.stack([voice] * 2, axis=1), SR, subtype="PCM_24")


if __name__ == "__main__":
    main()
