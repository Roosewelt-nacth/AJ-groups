"""Original synthesised launch score (no samples or licensed music). 120 BPM, A minor, 34 s."""
import sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR, DUR, B = 44100, 34.0, .5
N = int(SR * DUR); rng = np.random.default_rng(7)
def bus(): return np.zeros((N, 2))
def f(x, kind, c, o=2): return sosfilt(butter(o, c, kind, fs=SR, output='sos'), x, axis=0)
def put(b, t, s, g=1., pan=0.):
    i = int(t * SR)
    if i >= N: return
    s = s[:N - i]; b[i:i + len(s), 0] += s * g * (1 - max(pan, 0)); b[i:i + len(s), 1] += s * g * (1 + min(pan, 0))
def tt(d): return np.arange(int(d * SR)) / SR
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def kick(g=1):
    x = tt(.42); return g * np.sin(2 * np.pi * (48 * x + 24 * (1 - np.exp(-x * 32)))) * np.exp(-x * 8.5)
def clap():
    x = tt(.28); return f(rng.normal(size=len(x)), 'bandpass', [900, 4200]) * np.exp(-x * 20)
def hat(d=30):
    x = tt(.09); return f(rng.normal(size=len(x)), 'highpass', 7500) * np.exp(-x * d)
def impact(d=4.5):
    x = tt(d); sub = np.sin(2 * np.pi * (31 * x + 28 * (1 - np.exp(-x * 9)) / 9)) * np.exp(-x * 1.25)
    return sub + .45 * f(rng.normal(size=len(x)), 'lowpass', 2600) * np.exp(-x * 5)
def riser(d):
    x = tt(d); k = x / d; nz = rng.normal(size=len(x)); hi = f(nz, 'highpass', 1800) * k ** 3
    sw = np.sin(2 * np.pi * np.cumsum(120 * 2 ** (k * 4.2)) / SR) * k ** 2.5
    return .5 * hi + .22 * sw
def saw(fr, x, det=(-.09, 0, .09)):
    return sum(2 * ((x * fr * 2 ** (c / 12) + i * .31) % 1) - 1 for i, c in enumerate(det)) / len(det)
def stab(ms, d):
    x = tt(d); s = sum(saw(hz(m), x) for m in ms) / len(ms)
    return f(s, 'lowpass', 3400) * np.minimum(x / .006, 1) * np.exp(-x * 3.2)
CH = [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]]; ROOT = [33, 29, 26, 28]
D, BS, SY, FX = bus(), bus(), bus(), bus()
x = np.arange(N) / SR
dr = .10 * (np.sin(2 * np.pi * 55 * x) + .5 * np.sin(2 * np.pi * 55.3 * x)) * np.minimum(x / 2, 1) * (x < 4)
SY[:, 0] += dr; SY[:, 1] += dr
for t in (0, 1, 2, 3): put(D, t, kick(), .5)
for t in (.5, 1.5, 2.75): put(FX, t, impact(1.4), .42); put(SY, t, stab([45, 57, 60, 64], .8), .22)
put(FX, 1.0, riser(2.75), .75)
put(FX, 4, impact(), 1.0); put(SY, 4, stab([33, 45, 57, 60, 64, 69], 2.2), .55)
for b in range(int(4 / B), int(26 / B)):
    t = b * B; bar = int((t - 4) // 2) % 4
    put(D, t, kick(), .92)
    if b % 2: put(D, t, clap(), .34)
    put(D, t + B / 2, hat(), .13, .3); put(D, t + B * .75, hat(45), .06, -.3)
    for k in (0, .25, .5, .75):
        if t >= 6 or k == 0:
            d = B * .25; y = tt(d); bn = f(saw(hz(ROOT[bar] + (12 if k == .75 else 0)), y, (-.04, .04)), 'lowpass', 520 + (t > 14) * 320) * np.minimum((d - y) / .006, 1)
            put(BS, t + k * B, bn, .42)
    if int((t - 4) * 2) % 4 == 0 and t >= 6: put(SY, t, stab(CH[bar], 1.1), .3)
    if t >= 14:
        for s in range(2):
            m = CH[bar][(b * 2 + s) % 3] + 24; y = tt(.14)
            put(SY, t + s * B / 2, np.sin(2 * np.pi * hz(m) * y + 2 * np.sin(2 * np.pi * hz(m) * 2 * y)) * np.exp(-y * 22), .12, .45 if (b + s) % 2 else -.45)
for t in (14, 20): put(FX, t, impact(1.8), .55); put(FX, t - 2, riser(2), .34)
for t in (20, 21, 22, 23, 24, 24.5, 25, 25.5): put(FX, t, stab([69, 76, 81], .3), .2)
for t in (26, 27): put(FX, t, impact(1.1), .5); put(SY, t, stab([45, 57, 60, 65 if t == 27 else 64], .9), .34)
put(FX, 26, riser(1.96), 1.0)
step = .25
t = 26.0
while t < 27.92:
    put(D, t, clap(), .08 + .26 * (t - 26) / 2); step = .125 if t >= 27 else .25; t += step
put(FX, 28, impact(5.5), 1.15)
put(SY, 28, stab([33, 45, 57, 60, 64, 69, 72, 76], 5.5), .62)
for i, m in enumerate((81, 84, 88, 93)): put(SY, 29 + i * .25, stab([m], 1.6), .13, .4 if i % 2 else -.4)
for k in range(12): put(FX, 4 + k * .125, hat(38), .22, .35 if k % 2 else -.35)
# sidechain pump
pump = np.ones(N)
for b in range(int(4 / B), int(26 / B)):
    i = int(b * B * SR); L = int(.32 * SR); e = N - i; pump[i:i + L] = (1 - .62 * np.exp(-np.arange(L) / (SR * .075)))[:e]
BS *= pump[:, None]; SY *= (.45 + .55 * pump)[:, None]
d = int(2.4 * SR); ir = rng.normal(size=(d, 2)) * np.exp(-np.arange(d)[:, None] / (SR * .48)); ir = f(ir, 'highpass', 260); ir /= np.sqrt((ir ** 2).sum(0))
wet = np.stack([fftconvolve((SY + FX * .45 + D * .05)[:, c], ir[:, c])[:N] for c in range(2)], 1)
mix = D + BS + SY * .9 + FX * .8 + wet * .5
fade = np.ones(N); a = int(33.1 * SR); fade[a:] = np.linspace(1, 0, N - a) ** 1.5
mix *= fade[:, None]; mix /= np.percentile(np.abs(mix), 99.7); mix = np.tanh(mix * 1.15); mix = mix / np.abs(mix).max() * .94
wavfile.write(sys.argv[1], SR, (mix * 32767).astype(np.int16)); print('peak', np.abs(mix).max(), 'rms dB', 20 * np.log10(np.sqrt((mix ** 2).mean())))
