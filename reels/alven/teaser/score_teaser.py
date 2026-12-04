"""Original soundtrack for the Alven Studio teaser (20 s, 120 bpm, D minor), timed to teaser.html. No samples, no third-party music.
Output: out/teaser-score.wav"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'audio'))
from score import SR, T, env, lp, hp, bp, Mix, pad, pluck, bell, sub, thump, whoosh, tick, shimmer, chord, hz, master, write_wav

m = Mix(20.0)

def key(t0, g=1.0, seed=0):            # a laptop key: a short click and a soft body
    m.add(tick(.03, 3000, seed), t0, .32 * g, .15, .08); m.add(lp(tick(.06, 400, seed + 1), 1200), t0 + .004, .5 * g, .1, .05)
def kick(t0, g=1.0): m.add(thump(105, 44, .42, True), t0, .9 * g, 0, .05)
def hat(t0, g=1.0, pan=.2): m.add(tick(.04, 7000, int(t0 * 97)), t0, .2 * g, pan, .1)
def clap(t0, g=1.0):
    n = int(.2 * SR); x = bp(np.random.default_rng(int(t0 * 13)).standard_normal(n), 900, 4000) * np.exp(-np.arange(n) / (n * .15)); m.add(x, t0, .36 * g, -.1, .35)
def bass(t0, note, d=.42, g=1.0):
    t = T(d); f = hz(note); x = (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 3) * env(len(t), .004, .06); m.add(lp(x, 800), t0, .6 * g, 0, .05)
def blip(t0, f, g=1.0):                # a digital glitch blip for the masked letters
    t = T(.09); x = np.sign(np.sin(2 * np.pi * f * t)) * np.exp(-t * 40); m.add(lp(x, 5000), t0, .12 * g, .3 * np.sin(t0 * 7), .2)
def swell(t1, dur, g=1.0):
    n = int(dur * SR); x = bp(np.random.default_rng(7).standard_normal(n), 1200, 8000) * np.linspace(0, 1, n) ** 3; m.add(x, t1 - dur, .26 * g, 0, .6)

# 0 to 2.6 s: a quiet dark room, the name typed on the keyboard
m.add(pad(chord(['D2', 'A2', 'F3']), 7.0, a=2.0, r=1.5, bright=600), 0.0, .5, 0, .5)
m.add(lp(np.random.default_rng(1).standard_normal(int(20 * SR)) * .03, 500), 0.0, .5, 0, 0)          # room tone
for i in range(5): key(.55 + i * .27, 1.0, 10 + i)
m.add(whoosh(.3, 4000, 500, 3), 2.36, .35, -.3, .2)                                                   # whip to the screen
# 2.7 to 5 s: the search, typed fast; the suggestion; enter
for i in range(12): key(2.72 + i * .115, .8, 40 + i)
m.add(pluck(hz('A5'), .5, 1.2, 8), 3.9, .1, .2, .5)
key(4.72, 1.6, 90); m.add(thump(160, 90, .2, False), 4.72, .35, 0, .1)
# 5 to 7 s: the page loading, rising tension
m.add(shimmer(1.6, 300, 1500, 4), 4.95, .1, 0, .6)
m.add(pad(chord(['D3', 'G3', 'C4']), 2.2, a=1.4, r=.4, bright=1400), 4.9, .22, 0, .5)
for k in range(10): m.add(tick(.02, 5200, 120 + k), 5.0 + k * .15, .08, .4, .1)
m.add(bell(hz('D6'), 1.6, 1.8), 6.45, .14, 0, .7)                                                    # the site appears
m.add(whoosh(.3, 600, 5000, 6), 6.72, .3, 0, .3)
# 7 to 8.5 s: "please rotate your phone", a held breath
m.add(thump(60, 32, .9, True), 7.0, .55, 0, .2); m.add(sub(hz('D1'), 1.4, .02, .9), 7.0, .4, 0, 0)
m.add(thump(70, 40, .5, False), 7.5, .3, 0, .1); m.add(thump(70, 40, .5, False), 8.0, .35, 0, .1)
m.add(whoosh(.5, 900, 3000, 8), 7.75, .25, .4, .3)                                                    # the phone turns
swell(8.5, 1.0, 1.1)
# 8.5 to 14 s: the drop and the fly-through
m.add(thump(90, 36, 1.0, True), 8.5, 1.1, 0, .2)
seq = ['D2', 'D2', 'F2', 'D2', 'C2', 'C2', 'A#1', 'C2', 'D2', 'D2', 'F2', 'G2']
for b in range(11):
    t0 = 8.5 + b * .5; kick(t0)
    bass(t0, seq[b % len(seq)]); bass(t0 + .25, seq[b % len(seq)], .2, .5)
    if b % 2 == 1: clap(t0)
for k in range(22): hat(8.5 + k * .25 + .125, .7 if k % 2 else 1.0, .25 if k % 2 else -.25)
for c in [9.2, 9.85, 10.55, 11.2, 11.85, 12.55, 13.25]: m.add(whoosh(.18, 5000, 900, int(c * 10)), c - .06, .22, .3, .15)    # each cut
m.add(pad(chord(['D3', 'F3', 'A3', 'C4', 'E4']), 5.6, a=.4, r=.6, bright=2000), 8.5, .2, 0, .5)
for i, n in enumerate(['A5', 'C6', 'D6', 'F6', 'E6', 'D6', 'C6', 'A5'] * 2):
    m.add(pluck(hz(n), .45, 1.0, 9), 8.5 + i * .34, .07, -.4 + (i % 4) * .27, .5)
# 14 to 15.5 s: the countdown, one heavy hit per number, a clock tick between, a riser into COMING SOON
for k in range(3):
    t0 = 14.0 + k * .5
    m.add(thump(75 - k * 6, 30, .6, True), t0, 1.0, 0, .2); m.add(sub(hz(['D1', 'C1', 'A#0'][k]), .45, .005, .3), t0, .5, 0, 0)
    m.add(tick(.04, 2500, 300 + k), t0, .4, 0, .2); m.add(tick(.03, 4500, 310 + k), t0 + .25, .18, .3, .1)
m.add(whoosh(.5, 400, 6000, 21), 15.0, .3, 0, .3)
# 15.5 to 20 s: COMING SOON, letters blink on the beat; the date lands at 17.7
m.add(thump(80, 34, .9, True), 15.5, .9, 0, .25); m.add(sub(hz('D1'), 2.0, .01, 1.5), 15.5, .45, 0, 0)
for b in range(4):
    t0 = 15.5 + b * .5; m.add(thump(70, 40, .4, False), t0, .35, 0, .1)
    for j in range(3): blip(t0 + j * .045, 900 + 300 * ((b + j) % 3))
swell(17.7, .8, 1.0)
m.add(thump(85, 34, 1.3, True), 17.7, 1.35, 0, .25); m.add(sub(hz('D1'), 1.6, .01, 1.2), 17.7, .5, 0, 0)
m.add(pad(chord(['D3', 'A3', 'E4', 'F4', 'A4']), 2.3, a=.1, r=1.6, bright=2400), 17.7, .36, 0, .7)
m.add(bell(hz('D6'), 2.2, 1.2), 17.7, .2, 0, .8); m.add(bell(hz('A5'), 2.2, 1.4), 17.75, .12, .2, .8)

y = master(m, -16.0, fade_in=.05, fade_out=.9)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'teaser-score.wav'); os.makedirs(os.path.dirname(out), exist_ok=True); write_wav(out, y)
win = int(.05 * SR); e = np.array([np.sqrt(np.mean(y[:, i:i + win] ** 2)) for i in range(0, y.shape[1] - win, win)])
print('wrote', out, 'peak', round(float(np.abs(y).max()), 2), 'loudest at', sorted(round(i * .05, 2) for i in np.argsort(e)[-5:]))
