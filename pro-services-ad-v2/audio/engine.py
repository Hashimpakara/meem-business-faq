"""Soundtrack engine: original music track + sound design + voice-over, all driven
by the same cue sheet (src/cues.json) as the visuals, so every hit is frame-locked.

Usage: python3 audio/engine.py <out_dir>
Writes mix.wav (stereo 48 kHz), plus music.wav, sfx.wav and vo.wav stems.
"""
import json
import os
import sys

import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, sosfilt, sosfilt_zi

HERE = os.path.dirname(os.path.abspath(__file__))
CUES = json.load(open(os.path.join(HERE, '..', 'src', 'cues.json')))
SR = 48000
DUR = CUES['duration']
N = int(SR * DUR)
BEAT = 60 / CUES['bpm']
BAR = CUES['bar']
SIX = BEAT / 4
rng = np.random.default_rng(11)


# ----------------------------------------------------------------- helpers
def buf():
    return np.zeros((N + SR * 3, 2))


def place(bus, sig, t, gain=1.0, pan=0.0):
    """Add mono or stereo `sig` into `bus` at time t (s), equal-power pan."""
    i = int(round(t * SR))
    if i >= len(bus):
        return
    if sig.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        sig = np.stack([sig * l * 1.414, sig * r * 1.414], axis=1)
    j = min(len(bus), i + len(sig))
    if i < 0:
        sig = sig[-i:]
        i = 0
    bus[i:j] += sig[: j - i] * gain


def sos(kind, f, order=2):
    if kind == 'bp':
        return butter(order, [f[0] / (SR / 2), f[1] / (SR / 2)], btype='band', output='sos')
    return butter(order, f / (SR / 2), btype=kind, output='sos')


def filt(x, kind, f, order=2):
    return sosfilt(sos(kind, f, order), x, axis=0)


def sweep_filter(x, kind, f0, f1, block=256, curve=1.0):
    """Time-varying filter by block processing (state carried across blocks)."""
    out = np.zeros_like(x)
    n = len(x)
    zi = None
    for s in range(0, n, block):
        p = (s / max(1, n - 1)) ** curve
        f = f0 * (f1 / f0) ** p
        if kind == 'bp':
            sc = sos('bp', (f / 1.6, min(f * 1.6, SR / 2 - 100)))
        else:
            sc = sos(kind, min(f, SR / 2 - 100))
        if zi is None or zi.shape[0] != sc.shape[0]:
            zi = sosfilt_zi(sc) * 0
        out[s:s + block], zi = sosfilt(sc, x[s:s + block], zi=zi)
    return out


def env_ad(n, a, d):
    t = np.arange(n) / SR
    return np.clip(t / max(a, 1e-4), 0, 1) * np.exp(-np.maximum(0, t - a) / d)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(dur):
    return np.arange(int(dur * SR)) / SR


def reverb(x, seconds=2.2, decay=3.0, predelay=0.02):
    n = int(SR * seconds)
    t = np.arange(n) / SR
    irs = []
    for ch in range(2):
        ir = rng.standard_normal(n) * np.exp(-t * decay)
        ir = filt(ir, 'lowpass', 7000)
        ir[: int(predelay * SR)] = 0
        irs.append(ir / np.sqrt(np.sum(ir ** 2)))
    return np.stack([fftconvolve(x[:, c], irs[c])[: len(x)] for c in range(2)], axis=1)


# ----------------------------------------------------------------- instruments
def kick(gain=1.0):
    t = tt(0.55)
    f = 48 + 95 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-t * 6.5)
    click = filt(rng.standard_normal(len(t)), 'highpass', 2500) * np.exp(-t * 300) * 0.25
    return np.tanh((body + click) * 1.6) * 0.8 * gain


def clap(gain=1.0):
    t = tt(0.35)
    n = rng.standard_normal(len(t))
    e = np.zeros_like(t)
    for k, off in enumerate([0, 0.011, 0.022]):
        e += np.exp(-np.maximum(0, t - off) * 180) * (t >= off) * (0.8 if k < 2 else 1)
    e += np.exp(-t * 18) * 0.35
    x = filt(n * e, 'bp', (900, 3200))
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 40) * 0.3
    return (x * 0.9 + body) * gain


def hat(open_=False, gain=1.0):
    t = tt(0.3 if open_ else 0.06)
    x = filt(rng.standard_normal(len(t)), 'highpass', 7500)
    return x * np.exp(-t * (14 if open_ else 70)) * 0.35 * gain


def shaker(gain=1.0):
    t = tt(0.07)
    x = filt(rng.standard_normal(len(t)), 'bp', (4500, 9000))
    return x * np.sin(np.pi * np.clip(t / 0.07, 0, 1)) ** 2 * 0.16 * gain


def pluck(m, dur=0.32, bright=1.0, gain=1.0):
    t = tt(dur + 0.3)
    f = hz(m)
    x = np.zeros_like(t)
    for h in range(1, 14):
        if f * h > 12000:
            break
        x += (1 / h) * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (6 + h * 5.5 / bright))
    return x * env_ad(len(t), 0.003, dur * 0.9) * 0.5 * gain


def marimba(m, gain=1.0):
    t = tt(1.2)
    f = hz(m)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 5) + 0.35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 22)
    x += 0.12 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60)
    return x * env_ad(len(t), 0.002, 10) * 0.55 * gain


def bell(m, dur=2.5, gain=1.0):
    t = tt(dur)
    f = hz(m)
    mod = np.sin(2 * np.pi * f * 1.4 * t) * 2.2 * np.exp(-t * 3)
    x = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 1.8)
    x += 0.3 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 4)
    return x * env_ad(len(t), 0.003, 10) * 0.4 * gain


def pad(notes, dur, cutoff=1800, gain=1.0):
    t = tt(dur)
    out = np.zeros((len(t), 2))
    for m in notes:
        f = hz(m)
        for c, det in enumerate((-0.07, 0.07)):
            ff = f * 2 ** (det / 12)
            x = np.zeros_like(t)
            for h in range(1, 9):
                x += (1 / h) * np.sin(2 * np.pi * ff * h * t + h * c)
            out[:, c] += x
    out = filt(out, 'lowpass', cutoff)
    a = np.clip(t / 0.6, 0, 1) * np.clip((dur - t) / 0.5, 0, 1)
    return out * a[:, None] * 0.07 * gain / max(1, len(notes) / 3)


def bass(m, dur, gain=1.0):
    t = tt(dur)
    f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t) + 0.08 * np.sin(2 * np.pi * 3 * f * t)
    return np.tanh(x * 1.3) * env_ad(len(t), 0.006, dur * 0.7) * 0.42 * gain


# ----------------------------------------------------------------- sfx
def whoosh(dur, f0=300, f1=3500, peak=0.75, gain=1.0):
    n = int(dur * SR)
    x = rng.standard_normal(n)
    y = sweep_filter(x, 'bp', f0, f1)
    t = np.arange(n) / n
    e = np.where(t < peak, (t / peak) ** 2.2, np.exp(-(t - peak) / (1 - peak) * 4))
    return y * e * 0.9 * gain


def whoosh_st(dur, pan0, pan1, **kw):
    y = whoosh(dur, **kw)
    p = np.linspace(pan0, pan1, len(y))
    l, r = np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)
    return np.stack([y * l, y * r], axis=1) * 1.414


def riser(dur, gain=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = sweep_filter(rng.standard_normal(n), 'bp', 400, 9000, curve=1.6) * 0.6
    f = 180 * (6 ** ((t / dur) ** 1.5))
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.12
    e = (t / dur) ** 2.5
    return (noise + tone) * e * gain


def impact(gain=1.0, sub=50):
    t = tt(2.5)
    f = sub + 40 * np.exp(-t * 10)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2)
    n = filt(rng.standard_normal(len(t)), 'lowpass', 2500) * np.exp(-t * 9) * 0.5
    return np.tanh((s + n) * 1.4) * 0.8 * gain


def blip(f0, f1, dur=0.09, gain=1.0):
    t = tt(dur)
    f = f0 * (f1 / f0) ** (t / dur)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(t), 0.002, dur / 3) * 0.4 * gain


def click(gain=1.0, f=3200):
    t = tt(0.03)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 260) + filt(rng.standard_normal(len(t)), 'highpass', 4000) * np.exp(-t * 500) * 0.4) * 0.35 * gain


def paper(gain=1.0, dur=0.18):
    t = tt(dur)
    x = filt(rng.standard_normal(len(t)), 'bp', (1500, 7000))
    e = np.exp(-t * 26) * (1 + 0.6 * np.sin(2 * np.pi * 45 * t))
    return x * e * 0.5 * gain


def thock(gain=1.0):
    t = tt(0.25)
    x = np.sin(2 * np.pi * 320 * t) * np.exp(-t * 30) + 0.5 * np.sin(2 * np.pi * 820 * t) * np.exp(-t * 55)
    return x * 0.5 * gain


def zip_up(dur=0.45, gain=1.0):
    t = tt(dur)
    f = 500 * (4 ** (t / dur))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) ** 2
    return x * 0.12 * gain


# ----------------------------------------------------------------- music
CHORDS = [  # (bass root, pad notes, arp tones)
    (45, [57, 60, 64, 67], [57, 60, 64, 67, 69, 72]),  # Am7
    (41, [57, 60, 64, 65], [53, 57, 60, 64, 65, 69]),  # Fmaj7
    (48, [55, 60, 62, 64], [55, 60, 62, 64, 67, 72]),  # Cadd9
    (43, [55, 59, 62, 64], [55, 59, 62, 64, 67, 71]),  # G6
]
ARP = [1, 3, 4, 2, 5, 3, 4, 1, 2, 4, 5, 3, 4, 2, 3, 0]


def section(b):
    t0 = b * BAR
    if t0 < 7:
        return 'hook'
    if t0 < 12.2:
        return 'groove'
    if t0 < 14:
        return 'pre'
    if t0 < 15.7:
        return 'brand'
    if t0 < 19.2:
        return 'light'
    if t0 < 21:
        return 'build'
    if t0 < 22.7:
        return 'count'
    if t0 < 33.2:
        return 'full'
    return 'end'


def music():
    drums, inst, padbus = buf(), buf(), buf()
    kicks = []
    n_bars = int(np.ceil(DUR / BAR))
    for b in range(n_bars):
        t0 = b * BAR
        sec = section(b)
        root, pnotes, arp = CHORDS[b % 4]
        if sec == 'end':
            break
        # ---------- drums
        def K(beat, g=1.0):
            place(drums, kick(g), t0 + beat * BEAT)
            kicks.append(t0 + beat * BEAT)
        if sec == 'hook':
            K(0); K(2, 0.85)
            if b >= 1:
                place(drums, clap(0.7), t0 + 2 * BEAT, pan=0.05)
                for k in range(8):
                    place(drums, hat(gain=0.6 if k % 2 else 0.35), t0 + k * BEAT / 2, pan=0.25)
            if b == 3:
                for k in range(8):  # snare roll into scene 2
                    place(drums, clap(0.25 + k * 0.08), t0 + 2 * BEAT + k * SIX, pan=-0.1)
        elif sec in ('groove', 'full', 'light'):
            K(0); K(1.5, 0.8)
            if sec != 'light' or b % 2:
                K(3.5, 0.6)
            place(drums, clap(0.9 if sec != 'light' else 0.6), t0 + 2 * BEAT, pan=0.05)
            for k in range(8):
                place(drums, hat(open_=(k == 7 and sec == 'full'), gain=0.75 if k % 2 else 0.4), t0 + k * BEAT / 2, pan=0.25)
            for k in range(16):
                place(drums, shaker(1.0 if k % 4 == 2 else 0.6), t0 + k * SIX + 0.008, pan=-0.35)
        elif sec == 'pre':
            K(0); K(1.5, 0.7)
            for k in range(8):
                place(drums, hat(gain=0.5), t0 + k * BEAT / 2, pan=0.25)
        elif sec == 'build':
            K(0); K(1, 0.7); K(2, 0.8); K(3, 0.9)
            for k in range(16):
                place(drums, clap(0.15 + k * 0.035), t0 + k * SIX, pan=-0.1)
        elif sec == 'count':
            for k in range(16):  # accelerating roll
                place(drums, clap(0.1 + k * 0.04), t0 + k * SIX, pan=0.1)
        # ---------- bass
        if sec not in ('brand', 'count'):
            pattern = [0, 0.5, 1.5, 2, 2.5, 3.5] if sec in ('groove', 'full') else [0, 2]
            for beat in pattern:
                if sec == 'pre' and beat >= 2:
                    continue
                place(inst, bass(root, BEAT * (0.45 if len(pattern) > 2 else 1.8)), t0 + beat * BEAT, gain=0.9)
        # ---------- arp
        if sec != 'brand':
            prog_hook = np.clip(t0 / 7, 0, 1)
            for k in range(16):
                if sec == 'count' and k % 2:
                    continue
                m = arp[ARP[k]] + (12 if sec == 'full' and k % 8 == 4 else 0)
                bright = 0.5 + prog_hook * 0.6 if sec == 'hook' else 1.2
                acc = 1.0 if k % 4 == 0 else 0.7 if k % 2 == 0 else 0.5
                place(inst, pluck(m, 0.22, bright, acc * (0.8 if sec == 'hook' else 0.95)), t0 + k * SIX, pan=0.3 if k % 2 else -0.3)
        # ---------- pad
        pad_gain = {'hook': 0.5, 'groove': 0.8, 'pre': 1.0, 'light': 0.8, 'build': 1.0, 'count': 1.2, 'full': 0.9}.get(sec, 0)
        if pad_gain:
            place(padbus, pad(pnotes, BAR + 0.5, 1500 if sec == 'hook' else 2200, pad_gain), t0)

    # brand moment (bar at 14.0): open chord + bell sting
    place(padbus, pad([53, 57, 60, 64, 69], BAR + 1.0, 2600, 1.8), 14.0)
    place(inst, bass(41, 1.6, 0.9), 14.0)
    for k, m in enumerate([72, 76, 79, 84]):
        place(inst, bell(m, gain=0.55), cues_s['brand'] + 0.1 + k * SIX, pan=(-0.4 + k * 0.27))
    # final hit
    tf = CUES['cta']['final']
    for m in [48, 55, 60, 64, 67, 74]:
        place(inst, pluck(m, 1.6, 1.0, 0.5), tf)
    place(padbus, pad([55, 60, 64, 67, 74], 2.0, 2400, 1.6), tf)
    place(inst, bass(36, 1.6, 1.0), tf)
    place(drums, kick(1.0), tf)
    kicks.append(tf)
    for k, m in enumerate([79, 84, 88]):
        place(inst, bell(m, 2.0, 0.35), tf + 0.05 + k * 0.08, pan=-0.3 + k * 0.3)

    # sidechain from kicks onto pad + inst
    tline = np.arange(len(padbus)) / SR
    sc = np.ones(len(padbus))
    for tk in kicks:
        i = int(tk * SR)
        seg = np.arange(len(padbus) - i) / SR
        seg = seg[: int(0.4 * SR)]
        sc[i:i + len(seg)] = np.minimum(sc[i:i + len(seg)], 1 - 0.55 * np.exp(-seg / 0.11))
    padbus *= sc[:, None]
    inst_sc = inst * (0.6 + 0.4 * sc)[:, None]
    wet = reverb(inst_sc * 0.35 + padbus * 0.4 + drums * 0.08, 2.4, 2.6)
    return drums * 0.85 + inst_sc + padbus + wet * 0.55


cues_s = CUES['solution']


def sfx():
    bus = buf()
    H, S, SO, T, K = CUES['hook'], CUES['services'], CUES['solution'], CUES['trust'], CUES['cta']
    # hook
    place(bus, impact(0.55, 46), 0.0)
    place(bus, paper(0.9, 0.3), 0.02)
    place(bus, blip(700, 1100, 0.1, 0.5), 0.3)
    place(bus, whoosh_st(0.45, 0.8, -0.8, f0=500, f1=4500, peak=0.7, gain=0.9), H['q2'] - 0.3)
    for i in range(3):
        place(bus, paper(0.8), H['q2'] + 0.08 + i * 0.13, pan=(-0.5 + i * 0.5))
    place(bus, whoosh(0.55, 200, 2400, 0.8, 1.0), H['q3'] - 0.4, pan=0)
    place(bus, impact(0.35, 42), H['q3'] + 0.05)
    for i in range(16):
        place(bus, paper(0.35 + rng.random() * 0.25, 0.22), H['q3'] - 0.05 + rng.random() * 0.9, pan=rng.uniform(-0.8, 0.8))
    place(bus, whoosh(0.35, 1200, 4000, 0.5, 0.35), 4.45, pan=0.2)  # marker swipe
    for i in range(14):
        tt_ = H['chaos'] + (i / 14) ** 0.7 * 1.25
        place(bus, paper(0.3 + i * 0.03, 0.2), tt_, pan=rng.uniform(-0.9, 0.9))
    place(bus, riser(1.6, 0.5), H['end'] - 1.6)
    place(bus, whoosh_st(0.6, -0.3, 0.3, f0=150, f1=2500, peak=0.85, gain=1.1), H['end'] - 0.52)
    place(bus, impact(0.45, 44), H['end'])
    place(bus, paper(0.7, 0.3), H['end'] + 0.01)
    # services
    notes = [76, 79, 81, 84]
    for i, tr in enumerate(S['rows']):
        place(bus, whoosh(0.32, 800, 3500, 0.75, 0.35), tr - 0.2, pan=0.3)
        place(bus, marimba(notes[i], 0.75), tr + S['checkDelay'] + 0.05, pan=0.15)
        place(bus, click(0.7), tr + S['checkDelay'] + 0.05)
    place(bus, whoosh(1.3, 120, 1200, 0.6, 0.7), S['pullback'] - 0.1)
    place(bus, riser(1.6, 0.55), S['end'] - 1.6)
    rev = whoosh(0.5, 4000, 300, 0.92, 1.0)
    place(bus, rev, S['collapse'])
    place(bus, blip(500, 1400, 0.12, 0.6), S['collapse'] + 0.27)
    # solution
    place(bus, impact(0.7, 40), SO['wipe'])
    place(bus, whoosh(0.7, 100, 900, 0.35, 0.8), SO['wipe'] - 0.05)
    place(bus, whoosh_st(0.75, 0.0, -0.4, f0=2500, f1=250, peak=0.6, gain=0.75), SO['contract'] - 0.05)
    place(bus, thock(0.9), SO['contract'] + 0.68)
    for i, tl in enumerate(SO['lines']):
        place(bus, zip_up(0.5, 1.0), tl)
    for i, tn in enumerate(SO['nodes'][1:]):
        place(bus, thock(0.8), tn)
        place(bus, marimba([81, 84][i], 0.6), tn + 0.05, pan=0.1)
        place(bus, click(0.5, 2600), tn + 0.2)
    place(bus, whoosh(0.5, 900, 2500, 0.5, 0.25), SO['nodes'][2] + 0.95)
    place(bus, riser(1.3, 0.5), SO['end'] - 1.3)
    place(bus, whoosh(0.65, 200, 4000, 0.9, 1.1), SO['exit'] - 0.05)
    # trust: odometer ticks, then the landing
    last = -1
    for k in range(int((T['land'] - T['countStart']) * SR / 64)):
        tk = T['countStart'] + k * 64 / SR
        p = np.clip((tk - T['countStart']) / (T['land'] - T['countStart']), 0, 1)
        v = 500 * (1 - (1 - p) ** 5)  # matches the quint-out curve closely enough
        step = int(v // 10)
        if step != last:
            place(bus, click(0.35 + 0.3 * p, 2400 + 1200 * p), tk, pan=rng.uniform(-0.2, 0.2))
            last = step
    place(bus, riser(T['land'] - T['start'] + 0.2, 0.6), T['start'] - 0.2)
    place(bus, impact(1.0, 42), T['land'])
    place(bus, blip(600, 1500, 0.14, 0.6), T['land'] + 0.02)
    place(bus, whoosh(0.4, 900, 3200, 0.7, 0.3), T['l1'] - 0.15, pan=-0.2)
    place(bus, whoosh(0.4, 900, 3200, 0.7, 0.25), T['l2'] - 0.15, pan=0.2)
    place(bus, whoosh(0.5, 3500, 300, 0.9, 0.8), T['exit'] - 0.1)
    # CTA
    for i, tw in enumerate(K['words']):
        place(bus, whoosh(0.25, 1000, 4000, 0.7, 0.35), tw - 0.12, pan=(-0.3 + i * 0.3))
    place(bus, blip(400, 700, 0.09, 0.5), K['typing'])
    for i in range(6):
        place(bus, click(0.25, 1800 + (i % 3) * 300), K['typing'] + 0.15 + i * 0.12)
    place(bus, blip(520, 1250, 0.16, 0.8), K['pill'])
    place(bus, whoosh(0.35, 600, 3000, 0.6, 0.45), K['pill'] - 0.15)
    place(bus, whoosh(0.6, 200, 2000, 0.8, 0.6), K['card'] - 0.4)
    for i, tr in enumerate(K['rows']):
        place(bus, click(0.45, 2200 + i * 300), tr + 0.05)
    place(bus, impact(0.6, 40), K['final'])
    return bus + reverb(bus, 1.6, 3.5) * 0.25


def voice():
    bus = buf()
    vo_dir = os.path.join(HERE, 'vo')
    for key, start in CUES['vo'].items():
        x, sr = sf.read(os.path.join(vo_dir, f'final_{key}.wav'))
        tin = np.arange(len(x)) / sr
        tout = np.arange(int(len(x) * SR / sr)) / SR
        y = np.interp(tout, tin, x)
        y = filt(y, 'highpass', 80)
        # gentle presence lift
        y = y + 0.25 * filt(y, 'bp', (2500, 5000))
        place(bus, y, start)
    return bus / np.max(np.abs(bus)) * 0.9


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    m, fx, vo = music(), sfx(), voice()
    m, fx, vo = m[:N], fx[:N], vo[:N]
    # duck music under the voice
    env = np.sqrt(np.convolve(vo[:, 0] ** 2, np.ones(2400) / 2400, mode='same'))
    act = np.convolve((env > 0.02).astype(float), np.ones(9600) / 9600, mode='same')
    duck = 1 - 0.5 * np.clip(act * 1.4, 0, 1)
    # fade the music tail
    t = np.arange(N) / SR
    tail = np.clip((DUR - t) / 1.6, 0, 1)
    m_mix = m * duck[:, None] * tail[:, None]
    mpk = np.max(np.abs(m_mix))
    music_bus = m_mix / mpk * 10 ** (-9 / 20)
    sfx_bus = fx / np.max(np.abs(fx)) * 10 ** (-7 / 20)
    mix = vo + music_bus + sfx_bus
    mix = np.tanh(mix * 1.1) / np.tanh(1.1)
    sf.write(os.path.join(out, 'mix.wav'), mix, SR, subtype='PCM_24')
    sf.write(os.path.join(out, 'music.wav'), music_bus, SR, subtype='PCM_24')
    sf.write(os.path.join(out, 'sfx.wav'), sfx_bus, SR, subtype='PCM_24')
    sf.write(os.path.join(out, 'vo.wav'), vo, SR, subtype='PCM_24')
    print('ok')


if __name__ == '__main__':
    main()
