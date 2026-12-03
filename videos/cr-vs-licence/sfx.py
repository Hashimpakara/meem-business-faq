"""Synthesises the sound effects and a soft music bed for the CR short.

Event times are DESIGN times (the caption timeline in index.html). If timing.json exists
(real voice-over start of each caption line + total length), times are mapped onto it.

    python3 sfx.py            -> sfx.wav, music.wav
"""
import json, os, wave
import numpy as np

SR = 44100
HERE = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(7)

DESIGN_STARTS = [0.0, 1.8, 3.6, 5.2, 8.5, 11.0, 12.8, 15.8, 17.3, 19.6, 23.5, 26.0, 28.3, 31.8,
                 35.3, 39.5, 41.0, 42.4, 44.0, 45.4, 47.0, 49.5, 53.0]
DESIGN_TOTAL = 57.0

timing_path = os.path.join(HERE, "timing.json")
if os.path.exists(timing_path):
    tj = json.load(open(timing_path))
    REAL, TOTAL = tj["starts"], tj["total"]
else:
    REAL, TOTAL = DESIGN_STARTS, DESIGN_TOTAL

def warp(dt):
    d = DESIGN_STARTS + [DESIGN_TOTAL]
    r = REAL + [TOTAL]
    for i in range(len(d) - 1):
        if dt < d[i + 1]:
            return r[i] + (r[i + 1] - r[i]) * (dt - d[i]) / (d[i + 1] - d[i])
    return TOTAL

def t_(n): return np.arange(int(n * SR)) / SR

def lowpass(x, a):  # one-pole, a in (0,1): larger = brighter
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc); y[i] = acc
    return y

def env(n, attack, decay):
    t = t_(n); e = np.minimum(1, t / max(attack, 1e-4)) * np.exp(-t / decay); return e

# ---------- sounds ----------
def whoosh(dur=.45):
    n = rng.standard_normal(int(dur * SR))
    t = t_(dur)
    sweep = np.empty_like(n); acc = 0.0
    for i, v in enumerate(n):
        a = .02 + .25 * np.sin(np.pi * t[i] / dur) ** 2
        acc += a * (v - acc); sweep[i] = acc
    return sweep * np.sin(np.pi * t / dur) ** 2 * .9

def pop(f0=700):
    d = .12; t = t_(d); f = f0 * (1 + 1.2 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, .002, .035) * .6

def ding(f=1318.5):
    d = .7; t = t_(d)
    return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.01 * t) + .2 * np.sin(2 * np.pi * f * 3.02 * t)) * env(d, .003, .18) * .35

def tick():
    d = ding(1760) * .7; p = pop(1200) * .5
    d[:len(p)] += p
    return d

def buzz():
    d = .5; t = t_(d)
    sq = np.sign(np.sin(2 * np.pi * 130 * t)) * .5 + np.sign(np.sin(2 * np.pi * 138 * t)) * .5
    gate = ((t < .18) | ((t > .26) & (t < .44))).astype(float)
    return lowpass(sq, .25) * gate * env(d, .005, .5) * .32

def thud():
    d = .6; t = t_(d); f = 55 + 90 * np.exp(-t * 25)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, .002, .16)
    click = lowpass(rng.standard_normal(len(t)), .5) * env(d, .001, .02)
    return (body * 1.0 + click * .5) * .9

def boop():
    d = .35; t = t_(d); f = 900 * np.exp(-t * 4)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, .004, .12) * .45

def shutter():
    d = .9; t = t_(d)
    n = lowpass(rng.standard_normal(len(t)), .35)
    am = (np.sin(2 * np.pi * 38 * t) > .2).astype(float) * .7 + .3
    return n * am * np.minimum(1, t / .05) * np.exp(-((t - .45) / .45) ** 2 * 2) * .5 + np.pad(thud()[:int(.3 * SR)] * .5, (int(.6 * SR), 0))[:len(t)]

def clink():
    d = .4; t = t_(d)
    s = sum(np.sin(2 * np.pi * f * t) * a for f, a in [(2400, 1), (3610, .6), (5210, .3)])
    return s * env(d, .001, .07) * .25

def scribble(dur=1.2):
    t = t_(dur)
    n = rng.standard_normal(len(t))
    hp = n - lowpass(n, .3)
    jitter = (np.sin(2 * np.pi * 7 * t) * .5 + .5) * (np.sin(2 * np.pi * 2.3 * t) * .3 + .7)
    return hp * jitter * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .1) * .12

# ---------- event list (design time, sound, gain) ----------
EVENTS = [(x, whoosh, .55) for x in [0.15, 5.15, 10.95, 12.75, 19.55, 23.45, 25.95, 35.25, 39.45, 49.45]]
EVENTS += [(x, pop, 1) for x in [.9, 1.15, 1.7, 15.8, 17.3, 32.0, 32.4, 32.8, 38.0, 50.8]]
EVENTS += [(x, tick, 1) for x in [5.9, 7.0, 9.0, 35.9, 36.6, 37.3]]
EVENTS += [(x, ding, 1) for x in [8.2, 41.0, 42.4, 44.0, 45.4, 47.0]]
EVENTS += [(11.2, pop, .8), (26.0, buzz, 1), (28.3, thud, 1), (50.35, thud, 1.1), (13.45, boop, 1),
           (19.9, shutter, 1), (21.0, pop, .9), (26.4, scribble, 1)]
EVENTS += [(x, clink, 1) for x in [23.7, 24.05, 24.4]]

def build_sfx():
    out = np.zeros(int((TOTAL + 1) * SR))
    for dt, fn, g in EVENTS:
        s = fn() * g
        i = int(warp(dt) * SR)
        out[i:i + len(s)] += s[: max(0, len(out) - i)]
    return out[: int(TOTAL * SR)]

def build_music():
    # soft pad: Am - F - C - G, 4 s per chord, with a gentle pulse
    chords = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 261.63, 329.63], [196.0, 246.94, 293.66]]
    n = int(TOTAL * SR); t = np.arange(n) / SR
    out = np.zeros(n)
    for k in range(int(TOTAL // 4) + 1):
        a, b = int(k * 4 * SR), min(n, int((k + 1) * 4 * SR + .5 * SR))
        if a >= n: break
        tt = t[a:b] - k * 4
        e = np.minimum(1, tt / .8) * np.minimum(1, (4.5 - tt) / .8).clip(0)
        for f in chords[k % 4]:
            out[a:b] += (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * f * 2 * tt + .5)) * e * .05
        out[a:b] += np.sin(2 * np.pi * chords[k % 4][0] / 2 * tt) * e * .06
    pulse = .85 + .15 * (np.sin(2 * np.pi * 2 * t) > 0)
    out = lowpass(out * pulse, .08)
    fade = np.minimum(1, t / 1.5) * np.minimum(1, (TOTAL - t) / 2.0)
    return out * fade

def write(path, x):
    x = np.clip(x, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())

if __name__ == "__main__":
    write(os.path.join(HERE, "sfx.wav"), build_sfx())
    m = build_music(); m = m / (np.abs(m).max() + 1e-9) * .5
    write(os.path.join(HERE, "music.wav"), m)
    print("wrote sfx.wav and music.wav, length", TOTAL)
