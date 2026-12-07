"""Original synthesised hybrid-trailer score for the 70 s film (no samples, no licensed music). 144 BPM half-time, A minor."""
import sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR, DUR = 44100, 70.; N = int(SR * DUR); BEAT = 60 / 144; BAR = BEAT * 4; rng = np.random.default_rng(22)
W, M, R_, V, E, D, END = BAR * 4, BAR * 9, BAR * 14, BAR * 19, BAR * 33, BAR * 37, 67.5
bus = lambda: np.zeros((N, 2)); tt = lambda d: np.arange(int(d * SR)) / SR; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def fl(x, k, c, o=2): return sosfilt(butter(o, c, k, fs=SR, output='sos'), x, axis=0)
def put(b, t, s, g=1., pan=0.):
    i = int(t * SR)
    if i >= N: return
    s = s[:N - i]; b[i:i + len(s), 0] += s * g * (1 - max(pan, 0)); b[i:i + len(s), 1] += s * g * (1 + min(pan, 0))
def kick(): x = tt(.5); return np.sin(2 * np.pi * (44 * x + 30 * (1 - np.exp(-x * 30)))) * np.exp(-x * 7)
def snare(): x = tt(.42); return .75 * fl(rng.normal(size=len(x)), 'bandpass', [850, 5200]) * np.exp(-x * 11) + .45 * np.sin(2 * np.pi * 185 * x) * np.exp(-x * 20)
def tick(d=45): x = tt(.08); return fl(rng.normal(size=len(x)), 'highpass', 6500) * np.exp(-x * d)
def impact(d=5.):
    x = tt(d); return np.sin(2 * np.pi * (29 * x + 34 * (1 - np.exp(-x * 8)) / 8)) * np.exp(-x * 1.05) + .42 * fl(rng.normal(size=len(x)), 'lowpass', 2300) * np.exp(-x * 4.2)
def riser(d, top=4.3):
    x = tt(d); k = x / d; return .5 * fl(rng.normal(size=len(x)), 'highpass', 1500) * k ** 3 + .24 * np.sin(2 * np.pi * np.cumsum(105 * 2 ** (k * top)) / SR) * k ** 2.4
def whoosh(d=.7):
    x = tt(d); return fl(rng.normal(size=len(x)), 'bandpass', [500, 5200]) * np.sin(np.pi * x / d) ** 3
def saw(f, x, det=(-.08, 0, .08)): return sum(2 * ((x * f * 2 ** (c / 12) + i * .37) % 1) - 1 for i, c in enumerate(det)) / len(det)
def brass(ms, d, c=2300, dec=2.2):
    x = tt(d); s = sum(saw(hz(m), x) for m in ms) / len(ms); return fl(s, 'lowpass', c) * np.minimum(x / .018, 1) * np.exp(-x * dec) * np.minimum((d - x) / .05, 1)
def pad(ms, d):
    x = tt(d); s = sum(saw(hz(m), x, (-.05, .05)) for m in ms) / len(ms); return fl(s, 'lowpass', 900) * np.sin(np.pi * np.minimum(x / d, 1)) ** .7
CH = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; RT = [33, 29, 36, 31]
K, BS, SY, FX = bus(), bus(), bus(), bus(); x = np.arange(N) / SR
dr = .08 * (np.sin(2 * np.pi * 55 * x) + .55 * np.sin(2 * np.pi * 55.25 * x)) * np.minimum(x / 3, 1) * (x < M + 3); SY[:, 0] += dr; SY[:, 1] += dr * .96
put(FX, 1.9, impact(2.2), .28); put(FX, 4.05, impact(2.2), .34); put(FX, 3.2, riser(W - 3.2, 3.5), .52); put(SY, 1.9, pad([57, 64], W - 1.9), .18); put(SY, 4.05, pad([53, 60, 69], W - 4.05), .16)
put(FX, W, impact(2.4), .58)
for b in range(int((M - W) / BEAT)):
    t = W + b * BEAT; c = int(b // 4) % 4; put(BS, t, fl(saw(hz(RT[c]), tt(BEAT * .86), (-.04, .04)), 'lowpass', 430) * np.exp(-tt(BEAT * .86) * 4), .42)
    if b % 8 == 0: put(K, t, kick(), .75); put(SY, t, pad(CH[c], BAR * 2), .25)
    if b % 8 == 4: put(K, t, snare(), .22)
    for s in range(2): put(K, t + s * BEAT / 2, tick(), .05 + .05 * (b / ((M - W) / BEAT)), .3 if s else -.3)
put(FX, M - BAR, riser(BAR, 3.8), .5); put(FX, M, impact(3.), .78); put(SY, M, brass([45, 57, 64], 2.6), .38)
for b in range(int((R_ - M) / BEAT)):
    t = M + b * BEAT; c = int(b // 4) % 4
    for s in range(2 if b < 12 else 4):
        d = BEAT / (2 if b < 12 else 4); put(BS, t + s * d, fl(saw(hz(RT[c]), tt(d * .82), (-.05, .05)), 'lowpass', 360 + b * 26), .34 + b * .006)
    if b % 4 == 0: put(K, t, kick(), .8); put(SY, t, pad(CH[c] + [CH[c][0] + 12], BAR), .3)
put(FX, R_ - BAR * 2, riser(BAR * 2), .95)
for k in range(16): put(K, R_ - BAR + k * BEAT / 4, snare(), .05 + .018 * k)
put(FX, R_, impact(7.), 1.25); put(SY, R_, brass([33, 45, 57, 60, 64, 69], 6.8, 2800, .55), .68); put(SY, R_ + BAR * 2, pad([45, 57, 64, 72], BAR * 3), .32)
put(FX, V - BAR, riser(BAR, 3.6), .62)
for b in range(int((E - V) / (BEAT / 2))):
    t = V + b * BEAT / 2; bb = b // 2; c = int(bb // 4) % 4
    if b % 8 in (0, 3, 6): put(K, t, kick(), .95)
    if b % 8 == 4: put(K, t, snare(), .5)
    put(K, t + BEAT / 4, tick(), .1, .3 if b % 2 else -.3)
    if b % 16 in (13, 15): put(K, t + BEAT / 4, snare(), .14)
    d = BEAT / 2; put(BS, t, fl(saw(hz(RT[c] + (12 if b % 8 == 7 else 0)), tt(d * .78), (-.05, .05)), 'lowpass', 620) * np.minimum((d * .78 - tt(d * .78)) / .006, 1), .36)
    if b % 4 == 0: put(SY, t, brass(CH[c], BEAT * 1.6, 2600, 3.4), .26)
    m = CH[c][(b * 2) % 3] + 24; y = tt(.16); put(SY, t, np.sin(2 * np.pi * hz(m) * y + 2.2 * np.sin(2 * np.pi * hz(m) * 2 * y)) * np.exp(-y * 20), .075, .45 if b % 2 else -.45)
for i in range(9): q = V + BAR / 2 + i * 2.5; put(FX, q, whoosh(.62), .3, .4 if i % 2 else -.4); put(FX, q, impact(1.15), .34)
put(FX, E - BAR, riser(BAR, 3.2), .55); put(FX, E, impact(3.), .58)
for i in range(4):
    t = E + i * BAR; put(SY, t, pad(CH[[0, 1, 2, 3][i]] + [CH[i][0] + 12, CH[i][1] + 12], BAR * 1.2), .42); put(K, t, kick(), .75); put(K, t + BEAT * 2, snare(), .3); put(SY, t, brass(CH[i], BAR, 2500, 1.7), .28)
    for s in range(8): put(K, t + s * BEAT / 2, tick(), .08, .3 if s % 2 else -.3)
put(FX, D - BAR, riser(BAR, 4.1), .86)
for k in range(8): put(K, D - BEAT * 2 + k * BEAT / 4, snare(), .08 + .035 * k)
put(FX, D, impact(3.4), 1.1); put(SY, D, brass([33, 45, 57, 60, 64, 69], 3.2, 2800, 1.0), .52)
for b in range(int((END - D) / (BEAT / 2))):
    t = D + b * BEAT / 2; c = int(b // 8) % 4
    if b % 4 == 0: put(K, t, kick(), .75)
    if b % 8 == 4: put(K, t, snare(), .32)
    put(K, t, tick(), .08); put(BS, t, fl(saw(hz(RT[c]), tt(BEAT * .38), (-.05, .05)), 'lowpass', 680), .3)
put(FX, 65.1, whoosh(.8), .46); put(FX, END - BAR * .9, riser(BAR * .9, 3.8), .76)
put(FX, END, impact(5.), 1.35); put(SY, END, brass([33, 45, 57, 60, 64, 69, 72, 76], 2.5, 3000, .8), .74)
for i, m in enumerate((81, 84, 88, 93)): put(SY, 68.25 + i * .18, brass([m], 1.25, 3600, 2.5), .13, .4 if i % 2 else -.4)
pump = np.ones(N)
for b in range(int(V / (BEAT * 2)), int(END / (BEAT * 2))):
    i = int(b * BEAT * 2 * SR); L = int(.34 * SR); pump[i:i + L] = (1 - .55 * np.exp(-np.arange(L) / (SR * .085)))[:max(0, N - i)]
BS *= pump[:, None]; SY *= (.5 + .5 * pump)[:, None]
d = int(2.8 * SR); ir = rng.normal(size=(d, 2)) * np.exp(-np.arange(d)[:, None] / (SR * .56)); ir = fl(ir, 'highpass', 240); ir /= np.sqrt((ir ** 2).sum(0))
wet = np.stack([fftconvolve((SY + FX * .55 + K * .045)[:, c], ir[:, c])[:N] for c in range(2)], 1)
mix = K + BS + SY * .9 + FX * .82 + wet * .5; fade = np.ones(N); a = int(69.0 * SR); fade[a:] = np.linspace(1, 0, N - a) ** 1.6; mix *= fade[:, None]
mix /= np.percentile(np.abs(mix), 99.75); mix = np.tanh(mix * 1.1); mix = mix / np.abs(mix).max() * .94
wavfile.write(sys.argv[1], SR, (mix * 32767).astype(np.int16)); print('score rms dB', round(20 * np.log10(np.sqrt((mix ** 2).mean())), 1))
