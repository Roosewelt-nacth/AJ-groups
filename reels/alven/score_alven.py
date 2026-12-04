"""Original soundtrack for the Alven Studio logo launch film (24 s, 120 bpm, D minor). No samples, no third-party music.
Every sound is placed on an event of film.html. Output: out/alven-score.wav (48 kHz stereo)."""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'audio'))
from score import SR, T, env, lp, hp, bp, Mix, pad, pluck, bell, marimba, sub, thump, whoosh, tick, shimmer, chord, hz, master, write_wav

DUR = 24.0
m = Mix(DUR)
rng = np.random.default_rng(4)
B = .5  # one beat

def kick(t0, g=1.0): m.add(thump(110, 46, .42, True), t0, .9 * g, 0, .05)
def hat(t0, g=1.0, pan=.25): m.add(tick(.045, 6500, int(t0 * 100)), t0, .22 * g, pan, .1)
def clap(t0, g=1.0):
    n = int(.18 * SR); x = bp(np.random.default_rng(int(t0 * 10)).standard_normal(n), 900, 3800) * np.exp(-np.arange(n) / (n * .16))
    m.add(x, t0, .35 * g, -.1, .35)
def bass(t0, note, dur=.45, g=1.0):
    t = T(dur); f = hz(note); x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 3.2) * env(len(t), .005, .08)
    m.add(lp(x, 900), t0, .55 * g, 0, .05)
def crash(t0, dur=2.2, g=1.0):
    n = int(dur * SR); x = hp(np.random.default_rng(31).standard_normal(n), 3000) * np.exp(-np.arange(n) / (n * .22))
    m.add(np.stack([x])[0], t0, .16 * g, .2, .5); m.add(hp(np.random.default_rng(32).standard_normal(n), 3000) * np.exp(-np.arange(n) / (n * .22)), t0, .16 * g, -.2, .5)
def reverse_swell(t1, dur, g=1.0):
    n = int(dur * SR); x = bp(np.random.default_rng(41).standard_normal(n), 1500, 9000) * (np.linspace(0, 1, n) ** 3)
    m.add(x, t1 - dur, .28 * g, 0, .6)

# ---------- 0 to 3 s: the blueprint (drone, ticks for handles, the pen) ----------
m.add(pad(chord(['D2', 'A2', 'F3']), 3.6, a=1.8, r=1.0, bright=700), 0.0, .55, 0, .5)
for k in range(9): m.add(tick(.03, 4200, k), .65 + k * .06, .35, -.6 + k * .15, .3)
for k in range(16): m.add(tick(.025, 7000, 50 + k), .5 + k * .12, .12, .5 * np.sin(k), .2)
for i, n in enumerate(['D5', 'F5', 'A5', 'C6']): m.add(pluck(hz(n), .9, 1.5, 6), 1.0 + i * .5, .16, -.3 + i * .2, .5)
m.add(shimmer(1.4, 400, 1800), 1.75, .1, 0, .7)
# the orb falls and lands on the beat (3.5 s)
m.add(whoosh(.55, 3000, 260, 7), 2.98, .45, 0, .3)
m.add(thump(90, 38, .9, True), 3.5, 1.1, 0, .2); m.add(sub(hz('D1'), 1.2, .005, 1.0), 3.5, .6, 0, 0)
m.add(bell(hz('D5'), 2.6, 1.2), 3.5, .32, .1, .7); m.add(bell(hz('A5'), 2.0, 1.6), 3.52, .14, -.2, .7)
m.add(pluck(hz('A5'), .6, 2.0, 8), 4.0, .2, 0, .4)                 # the orb becomes the dot
# ---------- 4.5 to 6.5 s: the wordmark, one note per letter ----------
for i, n in enumerate(['D5', 'F5', 'G5', 'A5', 'C6', 'D6', 'F6', 'G6', 'A6', 'C7', 'D7']):
    m.add(marimba(hz(n), .6), 4.75 + i * .1, .18, -.5 + i * .1, .35)
m.add(pad(chord(['D3', 'A3', 'C4', 'E4']), 2.4, a=.6, r=1.2, bright=1400), 4.6, .22, 0, .5)
# ---------- 6.5 to 10.5 s: the tile and the mosaic (the groove starts) ----------
m.add(whoosh(.4, 300, 2600, 9), 6.5, .3, 0, .3)
m.add(thump(120, 60, .35, True), 7.0, .55, 0, .2); m.add(pluck(hz('D6'), .8, 2.5, 6), 7.0, .2, 0, .5)
prog = [('D2', 'D2'), ('D2', 'C2'), ('A#1', 'A#1'), ('C2', 'A1'), ('D2', 'F2')]
for b in range(0, 6):
    t0 = 7.5 + b * B; kick(t0)
    if b >= 1: bass(t0, ['D2', 'D2', 'C2', 'A#1', 'C2', 'A1'][b])
    if b % 2 == 1: clap(t0)
for k in range(10): hat(8.0 + k * .25, .8 if k % 2 else 1.0, .25 if k % 2 else -.25)
for k in range(4): m.add(tick(.03, 3200, 70 + k), 8.25 + k * B, .25, .3, .2); m.add(pluck(hz(['F5', 'A5', 'C6', 'E6'][k]), .5, 1.2, 9), 8.25 + k * B, .1, -.3, .4)
m.add(pad(chord(['D3', 'F3', 'A3', 'C4', 'E4']), 3.2, a=.8, r=.8, bright=1800), 7.5, .2, 0, .5)
m.add(whoosh(.45, 600, 5000, 12), 10.0, .32, 0, .3)                # cards fly out
# ---------- 10.5 to 12.3 s: card, pill, circle, the avatars ----------
for i, (t0, n) in enumerate([(10.5, 'D5'), (10.8, 'F5'), (11.1, 'A5')]): m.add(pluck(hz(n), .7, 2.2, 6), t0, .26, 0, .45); m.add(thump(140, 80, .18, False), t0, .25, 0, .1)
for i, n in enumerate(['A5', 'C6', 'D6', 'F6']): m.add(marimba(hz(n), .5), 11.1 + i * .08, .2, -.6 + i * .4, .3)
m.add(whoosh(.45, 2500, 400, 13), 11.85, .25, 0, .3)
# ---------- 12.3 to 14 s: the feed (light) ----------
m.add(whoosh(.45, 400, 4000, 14), 12.3, .3, 0, .4); m.add(bell(hz('A5'), 1.8, 1.8), 12.75, .16, .2, .7)
m.add(shimmer(.7, 900, 2600, 5), 12.65, .08, 0, .6)
for k in range(26): m.add(tick(.018, 5000, 200 + k), 12.86 + k * .034 + rng.random() * .01, .09, .3, .1)    # typing
for i in range(6): m.add(marimba(hz(['D6', 'F6', 'A6', 'C7', 'D7', 'F7'][i]), .4), 13.1 + i * .07, .1, -.5 + i * .2, .3)
m.add(pad(chord(['F3', 'A3', 'C4', 'E4']), 1.8, a=.4, r=.8, bright=2200), 12.3, .16, 0, .5)
# ---------- 14 to 16 s: the voice (groove again, words roll on the beat) ----------
m.add(tick(.04, 2000, 300), 14.0, .4, 0, .2); m.add(thump(130, 70, .25, True), 14.0, .5, 0, .1)
for b in range(4):
    t0 = 14.0 + b * B; kick(t0, .9); bass(t0, ['D2', 'F2', 'G2', 'A2'][b]);
    if b % 2 == 1: clap(t0, .9)
for k in range(8): hat(14.0 + k * .25, .9 if k % 2 else 1.0, .25 if k % 2 else -.25)
for k, n in enumerate(['F5', 'A5', 'C6', 'E6']): m.add(pluck(hz(n), .6, 1.8, 7), 14.5 + k * B, .2, .2, .45); m.add(tick(.03, 3500, 400 + k), 14.5 + k * B, .2, -.2, .2)
# ---------- 16 to 18.5 s: the hero line and the phone ----------
m.add(thump(95, 40, .8, True), 16.0, .9, 0, .2); m.add(sub(hz('A#0'), 1.4, .01, 1.1), 16.0, .5, 0, 0)
m.add(pad(chord(['A#2', 'F3', 'A3', 'D4', 'C5']), 2.8, a=.3, r=1.4, bright=2400), 16.0, .32, 0, .6)
m.add(bell(hz('D6'), 2.2, 1.5), 16.0, .16, .3, .7)
m.add(whoosh(.55, 300, 3500, 15), 16.45, .3, 0, .3)
m.add(whoosh(.35, 1200, 3000, 16), 17.5, .18, .3, .2); m.add(whoosh(.35, 3000, 1200, 17), 18.08, .18, -.3, .2)
for k in range(8): m.add(tick(.02, 4500, 500 + k), 16.92 + k * .07, .1, .2, .1)    # the address being typed
# ---------- 18.4 to 20 s: zoom into the mark, the window, tension ----------
m.add(whoosh(.6, 500, 7000, 18, k=30), 18.38, .4, 0, .4); m.add(shimmer(.6, 600, 2400, 9), 18.4, .1, 0, .5)
m.add(thump(70, 35, .7, True), 18.95, .6, 0, .3)
m.add(pad(chord(['G2', 'D3', 'A#3', 'C4', 'F4']), 1.4, a=.5, r=.3, bright=1600), 18.95, .3, 0, .6)
reverse_swell(20.0, 1.0, 1.2)
# ---------- 20 s: the drop, through the dot ----------
m.add(thump(85, 32, 1.4, True), 20.0, 1.25, 0, .25); m.add(sub(hz('D1'), 3.5, .005, 2.5), 20.0, .75, 0, 0)
crash(20.0, 2.6, 1.0)
m.add(pad(chord(['D3', 'A3', 'E4', 'F4', 'A4', 'C5']), 4.0, a=.25, r=2.0, bright=2600), 20.0, .4, 0, .7)
m.add(bell(hz('D6'), 3.5, 1.0), 20.0, .2, -.2, .8); m.add(bell(hz('A6'), 3.0, 1.2), 20.02, .12, .3, .8)
m.add(shimmer(1.6, 800, 3200, 11), 20.4, .1, 0, .7)
m.add(bell(hz('F5'), 2.6, 1.4), 20.6, .14, 0, .7)                   # the logo resolves
arp = ['D5', 'A5', 'E6', 'F5', 'C6', 'A5', 'E6', 'D6']
for k in range(12): m.add(pluck(hz(arp[k % 8]), .7, 1.3, 7), 20.75 + k * .25, .1 * (1 - k / 14), -.4 + (k % 4) * .27, .55)
m.add(marimba(hz('A5'), .5), 21.3, .12, 0, .5); m.add(marimba(hz('D6'), .5), 21.6, .12, .2, .5); m.add(tick(.03, 3000, 600), 21.9, .15, 0, .3)

y = master(m, -16.0, fade_in=.05, fade_out=1.1)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'alven-score.wav')
os.makedirs(os.path.dirname(out), exist_ok=True); write_wav(out, y)
lvl = 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9)
win = int(.05 * SR); e = np.array([np.sqrt(np.mean(y[:, i:i + win] ** 2)) for i in range(0, y.shape[1] - win, win)])
print('wrote', out, f'rms {lvl:.1f} dBFS, peak {np.abs(y).max():.2f}')
print('loudest 50 ms windows (s):', sorted([round(i * .05, 2) for i in np.argsort(e)[-6:]]))
