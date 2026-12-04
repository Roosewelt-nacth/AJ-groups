"""Original soundtrack for the Alven Studio teaser v2 (20 s, 120 bpm, D minor), timed to teaser2.html. No samples, no third-party music.
Slow and cinematic: room tone and real-feeling key clicks, a typewriter, hairline strikes, a white-flash swell, deep hits under each word,
three construction hits, then a typewriter ending and one final chord. Output: out/teaser2-score.wav"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'audio'))
from score import SR, T, env, lp, hp, bp, Mix, pad, pluck, bell, sub, thump, whoosh, tick, shimmer, chord, hz, master, write_wav

m = Mix(20.0)
rng = np.random.default_rng(5)

def key(t0, g=1.0, seed=0):            # a laptop key: click, body, a tiny rattle
    m.add(tick(.025, 3200, seed), t0, .34 * g, .1, .06); m.add(lp(tick(.07, 300, seed + 1), 1100), t0 + .004, .55 * g, .05, .04); m.add(tick(.012, 6000, seed + 2), t0 + .05, .08 * g, -.1, .03)
def type_(t0, n, cps, g=.7, seed=0):   # a typewriter-style run, slightly uneven
    for i in range(n): key(t0 + i / cps + rng.random() * .012, g * (.8 + .4 * rng.random()), seed + i * 3)
def scratch(t0, d=.22, g=1.0, seed=0):  # a hairline strike: a fast bright sweep
    m.add(whoosh(d, 2500, 9000, seed, q=3.0), t0, .28 * g, .6 * np.sin(seed), .3)
def hit(t0, f0=80, g=1.0, note='D1', d=1.6):
    m.add(thump(f0, 32, 1.1, True), t0, 1.0 * g, 0, .25); m.add(sub(hz(note), d, .005, d * .7), t0, .5 * g, 0, 0)
def swell(t1, dur, g=1.0):
    n = int(dur * SR); x = bp(np.random.default_rng(9).standard_normal(n), 1000, 8000) * np.linspace(0, 1, n) ** 3; m.add(x, t1 - dur, .26 * g, 0, .6)

m.add(lp(np.random.default_rng(1).standard_normal(int(20 * SR)) * .028, 450), 0.0, .5, 0, 0)        # room tone, the whole way
# 0 to 3 s: the keyboard, A L V E N
m.add(pad(chord(['D2', 'A2']), 3.6, a=1.6, r=1.2, bright=420), 0.0, .45, 0, .5)
for i, t0 in enumerate([.55, 1.0, 1.45, 1.9, 2.35]): key(t0, 1.15, 10 + i * 5)
m.add(thump(60, 30, .8, False), 2.95, .4, 0, .3)                                                  # into black
# 3 to 5 s: the typewriter line
type_(3.25, 26, 18, .6, 100)
# 5 to 6.5 s: strikes and the question
for k, d in enumerate([5.0, 5.08, 5.16, 5.24, 5.32, 5.4]): scratch(d, .22, 1.0, 20 + k)
m.add(bell(hz('A5'), 1.8, 1.6), 5.45, .16, .2, .7); m.add(pad(chord(['D3', 'F3', 'A3', 'C4']), 1.6, a=.3, r=.6, bright=1500), 5.2, .2, 0, .5)
swell(6.6, 1.1, 1.1)
# 6.6: the white flash and the name
m.add(whoosh(.5, 600, 7000, 31), 6.38, .35, 0, .3)
hit(6.65, 85, 1.0, 'D1', 1.8); m.add(bell(hz('D6'), 2.2, 1.2), 6.65, .2, 0, .8)
m.add(pad(chord(['D3', 'A3', 'E4', 'F4']), 2.0, a=.15, r=1.0, bright=2000), 6.65, .3, 0, .6)
# 8.5 to 14 s: one deep hit per word, a slow pulse underneath
for t0, note in [(8.5, 'D1'), (9.0, 'D1'), (10.0, 'F1'), (11.0, 'A#0'), (11.5, 'C1')]: hit(t0, 75, .85, note, 1.2)
for b in range(11): m.add(thump(55, 30, .35, False), 8.5 + b * .5 + .25, .22, 0, .1)
m.add(pad(chord(['D3', 'F3', 'A3', 'C4', 'E4']), 5.6, a=1.0, r=1.0, bright=1600), 8.5, .26, 0, .6)
for i, n in enumerate(['A5', 'D6', 'F6', 'E6', 'C6', 'A5']): m.add(pluck(hz(n), .8, 1.0, 5), 9.0 + i * .75, .07, -.3 + i * .12, .6)
m.add(bell(hz('A5'), 2.0, 1.2), 11.0, .14, .2, .8)
swell(14.0, .6, .8)
# 14 to 15.5 s: three construction hits and clock ticks
for k in range(3):
    t0 = 14.0 + k * .5; m.add(thump(70 - k * 5, 30, .55, True), t0, .9, 0, .2); m.add(tick(.04, 2500, 300 + k), t0, .35, 0, .2); m.add(tick(.03, 4500, 310 + k), t0 + .25, .14, .3, .1)
m.add(shimmer(.4, 900, 2600, 3), 15.0, .08, 0, .5)
# 15.5 to 20 s: silence but the room, the typewriter, then the date
type_(15.65, 23, 22, .6, 400); type_(16.8, 14, 20, .6, 500)
hit(17.7, 85, 1.3, 'D1', 2.2)
m.add(pad(chord(['D3', 'A3', 'E4', 'F4', 'A4']), 2.3, a=.1, r=1.6, bright=2400), 17.7, .36, 0, .7)
m.add(bell(hz('D6'), 2.2, 1.2), 17.7, .2, 0, .8); m.add(bell(hz('A5'), 2.2, 1.4), 17.75, .12, .2, .8)

y = master(m, -16.5, fade_in=.05, fade_out=.9)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'teaser2-score.wav'); os.makedirs(os.path.dirname(out), exist_ok=True); write_wav(out, y)
win = int(.05 * SR); e = np.array([np.sqrt(np.mean(y[:, i:i + win] ** 2)) for i in range(0, y.shape[1] - win, win)])
print('wrote', out, 'peak', round(float(np.abs(y).max()), 2), 'loudest at', sorted(round(i * .05, 2) for i in np.argsort(e)[-6:]))
