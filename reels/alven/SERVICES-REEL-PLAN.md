# Alven Studio services reel: plan for approval (5 Dec 2026)

No real footage. The three reference videos are used **for ideas only**: no frames, music, logos, maps, wording or graphics are taken from them. Everything in the reel is built from our own brand kit plus open-source (CC0, public-domain or open-licence) assets, and graded with the studio colour playbook (`video-studio/00_knowledge/color/COLOR.md`).

Analysis sheets: `video-studio/01_references/analysis/reel-refs-dec5/` (dense timed sheets plus cut and tempo data).

## 1. What each reference teaches (the idea only)

| Ref | What happens | Pace | The idea we take |
|---|---|---|---|
| **1** (14 s) | A brand's own object (a black card with gold foil) is held up, very close, in a dark teal room, under one soft light. Then an inverted flash cuts to the name, set **vertically** along the long edge with a glitch, and an ember end card. | 13 shots, 152 bpm | **A physical brand object as the hero, shot like a product**, then a hard flash cut to a vertical wordmark. |
| **2** (16 s) | White paper with kinetic type ("a new chapter… something new is coming"), then a cut to black: a dark 3D map whose network lines light up in gold from one point. "A new era begins" appears, a light streak ignites the logo, data panels float behind, and it ends on a reflective lock-up. | 9 shots, 129 bpm | **A light-to-dark contrast opener, then a network spreading out from home**, and a golden ignite for the reveal. |
| **3** (39 s) | Textured red ground with one cream circle that stays throughout. On each beat a service icon stamps into the circle with a short line ("we shoot & edit reels…", "we design branding…"). Then team portraits, and "We are team M". | 33 shots, 126 bpm | **One repeating circle carrying a service per beat.** For us the circle is the dot of the Alven mark. The team part is skipped (no names for now). |

**What all three share:** dark grounds with one warm accent, type running along the long edge, and a cut on every beat at 126 to 152 bpm.

## 2. Treatment (recommended): "From the dot"

About **24 s**, 1080x1920, 60 fps, on a grid of about 124 bpm (0.484 s a beat; it moves to the real song once the music is chosen).

| Time | Scene | Visual | Text | Idea from |
|---|---|---|---|---|
| 0.0 to 2.4 | **Paper tease** | Warm cream paper (CC0 paper texture); ink bleeds in, word by word, with a slight paper lift. | "Something new" / "is being made." (Instrument Serif italic + Anton) | Ref 2 |
| 2.4 to 6.2 | **The object** | A 3D Alven card (matte black, gold-foil mark, a thin teal edge) turns slowly in a dark teal room. One softbox reflection sweeps across the foil on the beat; macro depth of field. Built in three.js with a CC0 studio HDRI. No hands, because there is no footage. | none (the card carries the mark) | Ref 1 |
| 6.2 to 7.0 | **Flash cut** | One-frame inverted flash, then "ALVEN STUDIO" set vertically along the long edge with a short scan-line glitch. | ALVEN STUDIO | Ref 1 |
| 7.0 to 10.4 | **Home network** | A dark, gently extruded map (Natural Earth, public domain). Gold lines light up from our home city to points around it; small icons ride the lines (post, play, chart, megaphone). | "Ideas that get *seen*." | Ref 2 |
| 10.4 to 19.0 | **Services from the dot** | The mark's dot grows into a cream circle on a textured dark-teal ground (CC0 texture). On each beat one line icon stamps in (Lucide, ISC licence), with one short line set vertically: **01 Brand strategy · 02 Social campaigns · 03 Performance ads · 04 Content and video · 05 Brand identity and packaging · 06 Analytics and reporting.** About 1.4 s each; the circle stays put while the icons swap with a stamp-and-ink settle (no shake). | service names only | Ref 3 |
| 19.0 to 21.2 | **The work, floating** | Our five portfolio covers (our own images) drift as glass panels in depth behind "Brand to shelf." | "Brand to shelf." | Ref 2 |
| 21.2 to 24.0 | **Ignite and lock-up** | A gold light streak crosses the frame; embers resolve into the Alven lock-up with a soft floor reflection; the end card fades in (no hard cut). | "Alven Studio · A venture by AJ Groups" + date line (see Q3) | Refs 1 and 2 |

**Left out on purpose:** the team portraits (no names for now), any website mention (Alven does not build websites), and the references' own fire stock and map style. The embers and map are drawn by us.

**Shorter cut, if wanted:** 15 s (paper tease, card, services at 1 s each, lock-up) for Stories.

## 3. Open-source assets (all free for commercial use)

| Need | Source | Licence |
|---|---|---|
| Paper and textured ground | ambientCG (paper, plaster, concrete sets) | CC0 |
| Studio lighting and reflections for the 3D card | Poly Haven studio HDRIs | CC0 |
| Map outline (India / state / city) | Natural Earth | Public domain |
| Service and network icons | Lucide icons | ISC (MIT-style) |
| Embers, streaks and grain | Drawn procedurally in the film page | Our own |
| 3D engine | three.js 0.170 (already used on the site) | MIT |
| Fonts | Inter, Instrument Serif, DM Mono, Anton (already in the kit) | OFL |
| Sound effects (whoosh, paper, stamp) | Freesound, CC0 filter only | CC0 |
| Music | See Q1 | n/a |

Every asset goes into an asset register (`reels/alven/kit/ASSETS.md`) with its link and licence before use.

## 4. Colour (studio playbook: Fix → Match → Look → Finish)

- **Fix:** CG has no exposure faults, but each scene is checked on the waveform: blacks 16 to 30, whites at most 230, no clipped foil highlights (the 80 % roll-off LUT rule).
- **Match:** the paper scene is the only light one, so the dark scenes are matched to each other (same black level and teal shadow hue) to keep one colour pattern.
- **Look:** one look on the whole timeline: teal shadows and warm gold highlights, built from the playbook's `teal_orange` LUT at about 50 % (no skin to protect). Then **verify the brand colours after the grade** (teal `#5fe0cd`, orange `#ff7a45`, gold `#debd87`, within a few points).
- **Instagram rule:** the references are very dark; the playbook warns that dark scenes crush to mush after Instagram compression. Mid-tone median is kept at 40 to 50 % on the dark scenes, shadows are lifted slightly, and the final is checked at 50 % phone brightness.
- **Finish:** halation at 0.3 on gold highlights only, grain 6 (survives recompression, hides banding in the dark gradients), grain last. Export BT.709 with the colour tags (`export_video.py`).
- **Review before the final render:** before/after frames plus waveform and vectorscope for each scene.

## 5. Build and delivery

1. Build `reels/alven/services-reel.html` as a pure `render(t)` film (same engine as the reveal and teaser), including a WebGL card scene and a map scene. Record it with `rec.cjs`.
2. Show a frame sheet of every scene first (about 12 frames), then the full silent render.
3. Grade it with the studio tools, run QC (last half second frame by frame, no near-identical frames), then a fresh-eyes critic pass and one rebuild.
4. **Deliver:**
   - silent master, 1080x1920, 60 fps;
   - a review copy with music (never committed if the song is copyrighted);
   - a 15 s Stories cut, if wanted;
   - a poster frame;
   - a caption and the time to start the song in Instagram.

## 6. Questions before building

1. **Music:** the POWER cover added in Instagram (silent master timed to it), an original score I synthesise (like the logo film), or a CC0 track?
2. **Map:** India with a home pin, Tamil Nadu, or a city (which one)? Or no map, with the network drawn on an abstract grid instead?
3. **End line:** "Launching 06.12 · 6 PM IST" (post before launch) or "Now open" (post after launch)?
4. **Length:** 24 s master only, or the 15 s Stories cut as well?

---

# Update, 5 Dec 2026 evening: one combined reel on "Veezha Veera"

**Owner's decisions:**
- **One well-defined reel** that combines everything: the glass-orb hook, the services reel, the kit pieces and the logo reveal.
- **Music:** "Veezha Veera" (Sai Abhyankkar, Tippu, Arun Srinivasan). It is a local timing reference only and is never committed; the song is added in Instagram.
- **The orb is a zoom-only opener.** The services keep line icons in the circle.
- **The paper tease is dropped** because the orb is now the hook.
- **The POWER logo reveal stays as it is:** commit `88d714f`, tag `alven-reveal-power-v1`, with its outputs in `out/`.

**Song, measured** (`reels/alven/song/grid.json`):
- **Tempo:** 126 bpm, so one bar is 1.905 s.
- **Shape:** quiet intro to 16.3 s; drum hits at 16.3, 18.2 and 20.1; a short stop at 22 to 24; a build from 24 to 33; fills at 33.3, 33.95 and 34.4; **the drop at 35.18**; full energy to 56.
- **A one-bar dropout at 55.98 to 57.86, then the re-entry at 57.86.** This matches how the reveal was cut on POWER: the window slows into the dropout and the camera flies through the dot on the re-entry.

**Song window 0:27.66 to 0:62.3, so the reel is about 34.6 s:**

| Video | Song | Bars | Scene |
|---|---|---|---|
| 0.00 to 3.76 | 27.66 to 31.42 | 2 | **Orb hook.** The website's glass orb (same shader: it refracts the Alven colour field) appears small and centred, with "Ideas that get *seen*." visible only inside the glass. It zooms in until it fills the frame, and we pass into the glass. |
| 3.76 to 7.52 | 31.42 to 35.18 | 2 | **Inside the glass (kit pieces).** "AJ GROUPS presents" lands, then the kit's giant words hit the fills (33.3 / 33.95 / 34.4): STRATEGY · SOCIAL · ADS, ending on a white flash into the drop. |
| 7.52 to 11.33 | 35.18 to 38.98 | 2 | **The card, on the drop.** The 3D Alven card turns in a dark teal room; the foil catches the light on 37.08. |
| 11.33 to 12.27 | 38.98 to 39.93 | ½ | **Flash cut:** "ALVEN STUDIO" set vertically, with a short scan glitch. |
| 12.27 to 15.08 | 39.93 to 42.74 | 1½ | **Home network:** a dark India map (Natural Earth) with gold lines spreading from home to small icons; "Brands that get *found*." |
| 15.08 to 26.51 | 42.74 to 54.09 | 6 | **Services, one per bar, in the circle:** 01 Brand strategy, 02 Social campaigns, 03 Performance ads, 04 Content and video, 05 Brand identity and packaging, 06 Analytics and reporting (Lucide line icons). |
| 26.51 to 34.6 | 54.09 to 62.3 | about 4 | **Logo reveal finale.** The reveal film from the phone moment onwards, re-timed with WARP: zoom into the mark, the window slows into the dropout, **fly through the dot at 57.86**, the logo resolves, then the end card. |

**Build:**
- `reels/alven/reel.html` holds the new scenes as one `render(t)` film.
- The finale is `film.html` recorded with WARP onto this song.
- The two are joined with ffmpeg, then the whole timeline gets one grade (studio playbook).
- Outputs: a silent master plus a review copy with the song.

**Not decided, so placeholders are used:** the home city on the map (a pin with no city name) and the end-card date line (the reveal film's own end card is kept).

## Revision, 5 Dec 2026: our own look, not the references'
The owner asked not to copy the references. The card in a dark room (ref 1), the gold map network (ref 2) and the stamped circle (ref 3) are **removed**. Every scene now uses Alven's own visual language: the website's glass lens, its flowing colour field, the hairline construction lines from the logo film, and the service-card gradients.

| Video | Song | Scene |
|---|---|---|
| 0.00 to 3.76 | 27.66 to 31.42 | **Orb hook:** the site's glass lens, small and centred, with "Ideas that get *seen*." showing only inside it. It zooms in until we are inside the glass. |
| 3.76 to 7.52 | 31.42 to 35.18 | **Inside the glass:** the colour field fills the frame. "AJ GROUPS presents", then giant cut-out words on the fills (STRATEGY · SOCIAL · ADS), with the field showing through the letters. A white flash into the drop. |
| 7.52 to 13.20 | 35.18 to 40.86 | **The system, on the drop:** hairline grid lines draw themselves, and six service tiles (the website's card gradients) fly in from depth and lock into a mosaic, one on each beat. "One studio. Six ways to get seen." Then the camera dives into tile 01. |
| 13.20 to 24.54 | 40.86 to 52.20 | **Six services, one bar each:** the tile fills the frame with its living gradient, a large number, the service name, three included items typed in DM Mono and a line icon (Lucide) drawn on. The next service is revealed inside the glass lens as it sweeps across on the downbeat. |
| 24.54 to 26.43 | 52.20 to 54.09 | "Ideas that get **SEEN.**" over the field, with the lens reading the word. |
| 26.43 to 34.6 | 54.09 to 62.3 | **Logo reveal finale** (`film.html`, re-timed with WARP); it flies through the dot on the re-entry at 57.86. |

**Assets dropped:** the map, the HDRI and the plaster texture are no longer needed.

---

# v2, 5 Dec 2026 night: the kit approach with real people, plus ideas from the three references

**Owner's feedback on v1:** it was not what the client wants. The client wants something **innovative, built like the kit preview** (a person in a room, cards bursting from the phone and orbiting the head, giant words, a split screen, then the logo reveal). It should also use ideas from the three references and open-source assets wherever possible, to hype more and make people connect.

**Real footage (Pexels License, free for commercial use; clips stay local in `reel/f/` and are never committed):**

| Role | Clip |
|---|---|
| Hero (replaces the stand-in) | 7942761, a man lit by his phone at night |
| 01 Brand strategy | 7140117, sketching |
| 02 Social campaigns | 6586070, a phone |
| 03 Performance ads | 39425771, a laptop in low light |
| 04 Content and video | 30251886, a gimbal |
| 05 Brand identity and packaging | 29557199, hand block printing |
| 06 Analytics and reporting | 8348727, data screens |
| Split, "We deliver" | 6963413, labelling a package |
| Sparks | 12298312, 34326290 and 29936066 |

**Person cut-out:** SAM 2 matte (`reel/f/hero-matte.mp4`), so cards and words pass behind his head.

**Song:** Veezha Veera from 0:14.43. The reel is about 47.8 s.

| Video | Song | Scene | Idea from |
|---|---|---|---|
| 0 to 1.86 | 14.43 to 16.29 | **Orb hook:** the glass orb holds the real person; it zooms until we are in his room on the first drum hit. | ours |
| 1.86 to 7.57 | 16.29 to 22.0 | **Room:** spaced type "AJ GROUPS PRESENTS", then "SOMETHING NEW IS COMING", on the hits. | kit, ref 2 |
| 7.57 to 9.57 | 22.0 to 24.0 | **The song's stop:** an inverted flash, the frame frozen in negative, and a vertical glitch "ALVEN STUDIO" along the edge. | ref 1 |
| 9.57 to 18.87 | 24.0 to 33.3 | **Build:** the six service cards burst out of his phone and orbit his head (behind and in front), faster as the song rises. | kit |
| 18.87 to 20.75 | 33.3 to 35.18 | **Fills:** STRATEGY · SOCIAL · ADS, huge, set behind his head; a white flash. | kit |
| 20.75 to 24.55 | 35.18 to 38.98 | **Drop:** a dot-matrix map of India (Natural Earth, India point of view) where light lines link cities across the country, with a burst of sparks. "Made in India. Seen *everywhere*." No home city is claimed. | ref 2 |
| 24.55 to 32.10 | 38.98 to 46.53 | **Services:** one glass orb in the centre holds each service's real clip, flipping on the beat; the name is set vertically, with one line under the orb. | ref 3 |
| 32.10 to 33.98 | 46.53 to 48.41 | **Split:** WE PLAN · WE DESIGN · WE DELIVER over three real clips. | kit |
| 33.98 to 35.88 | 48.41 to 50.31 | "Ideas that get **SEEN.**", with SEEN behind his head. | kit |
| 35.88 to 41.55 | 50.31 to 55.98 | **Logo build:** the reveal's blueprint construction and the orb dropping into the dot. | reveal |
| 41.55 to 47.81 | 55.98 to 62.24 | **Finale:** the window slows into the dropout and the camera flies through the dot on the re-entry, then the logo resolves as sparks rise around it, then the end card. | reveal, ref 2 |
