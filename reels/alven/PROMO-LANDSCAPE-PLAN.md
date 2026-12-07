# Alven Studio landscape promo: plan (6 Dec 2026, for agreement before building)

## Decisions so far (6 Dec)
- **Grade: A Neutral** (`eq=gamma=1.08:contrast=1.06` after the HLG to SDR tonemap). Rounds 1 and 2 below are kept for reference.
- **Brand logos:** only the NIKE word and swoosh on the red box (front and side) are painted out of the pan footage itself (`f/pan-clean.mp4`, tracked with template matching). No blackouts, no blur patches; everything else in the room stays as shot.
- **Direction from the owner: "human made", reel-first.** The whole film should feel like real footage with a human touch, and the logo reveal must continue that pattern instead of switching to a fully computer-drawn film. The end goal is neat, high-reach reel content.

Landscape 1920x1080, 30 fps (the footage is 30 fps). Song: Anirudh Ravichander, "Roddy Theme" (1:51), kept local, never committed.

## The material
| Clip | Length | What it is | Use |
|---|---|---|---|
| IMG_8791 | 5.9 s | Dark room, the camera moves in on the laptop showing "Ideas that get seen" | 1. Intro zoom |
| IMG_8782 | 3.7 s | Low angle, the person leaning back in the chair, face hidden by a book, hand on the pink keyboard | 2. Stable chair shot |
| IMG_8800 | 9.9 s | From behind, the person at the lit desk, slow pan | 3. Pan shot: person cut out (SAM 2), carousel round the head, the build-up |

The clips are iPhone HDR (HLG). They are converted to normal video first, then graded (see "Grade").

## The song, measured
Quiet intro 0:00 to 0:08 · first lift **0:08.2** · build to 0:22 · short breath 0:22 to 0:24.6 · **drop 0:24.7** · main section to 0:42 · break 0:42 to 0:44 · bigger section 0:44 to 1:01 · **breakdown 1:01 to 1:08.3** · **second drop 1:08.3** · loud to 1:24 · break 1:24 to 1:26 · final section to 1:43 · fade 1:44 to 1:51. About 115 bpm.

## The cut (full song, 1:51)
| Song | Shot | What happens |
|---|---|---|
| 0:00 to 0:05.6 | **the hook:** the website's glass orb on black | the orb pops in and drifts, holding the intro zoom footage alive inside it as a lens (same shader as the 30 s reel and the site); "AJ GROUPS / PRESENTS" spaced type beside it |
| 0:05.6 | first beat | the orb zooms open until it fills the frame and we are in the room |
| 0:05.6 to 0:08.2 | **1. Intro zoom**, real speed (it has been playing inside the orb since 0:02.3) | the move into the laptop and "Ideas that get seen"; the screen glow carries the frame |
| 0:08.2 to 0:11.8 | **2. Chair shot**, cut on the lift | "SOMETHING NEW / IS COMING" (kit) |
| 0:11.8 to 0:21.7 | **3. Pan shot**, person cut out | the six service cards come out of the monitor and orbit the head, passing behind and in front of it, speeding up with the build; giant service words behind the head on the hits |
| 0:21.7 to 0:24.7 | pan shot, last frames held and pushed in | the cards at full speed in the breath before the drop, then a flash |
| **0:24.7 to 0:42** | the drop: kit on the footage | STRATEGY / SOCIAL / ADS / CONTENT / BRANDING one per beat; then **WE PLAN / WE DESIGN / WE DELIVER as a triptych of the three clips** |
| 0:42 to 0:44 | break | "Ideas that get SEEN." |
| 0:44 to 1:08.3 | **the logo reveal, in the room** (revised 6 Dec, see below) | the mark is built on top of the real footage, as if drawn by hand at that desk; the "window" moment sits in the breakdown |
| **1:08.3** | second drop | fly through the dot, the logo resolves |
| 1:08.3 to 1:43 | services and end | the six services, one per four bars, as landscape cards; then the end card: logo, "Ideas that get seen", ajgroups.co/alven, "A venture by AJ Groups" |
| 1:44 to 1:51 | fade with the song | logo holds |

The orb comes back at the very end as a bookend: the end card's logo sits behind the orb's lens for its last beat before the fade.

**Shorter option (1:12):** stop after the logo resolves at 1:08.3, hold 4 s, fade. Same build, no services section.

## As built (6 Dec, overnight): `promo/promo.html`, 1:51, the whole song
Render: `SIZE=1920x1080 FILM=http://localhost:5174/reels/alven/promo/promo.html node rec.cjs video <out.mp4> 30`, then add `song/roddy.mp3` for a review copy.
| Song | Scene |
|---|---|
| 0:00 to 0:08.2 | hook: the website's glass orb holds the intro zoom, "AJ GROUPS / presents"; the orb opens into the room on the beat at 0:05.6 |
| 0:08.2 to 0:11.8 | chair shot, "SOMETHING NEW / is coming." with a hand-drawn underline |
| 0:11.8 to 0:24.7 | pan shot (NIKE painted out), person cut out, the six service cards burst from the monitor and orbit his head, faster each bar, push-in and flash on the drop |
| 0:24.7 to 0:37.1 | the drop: STRATEGY, SOCIAL, ADS, CONTENT, BRANDING, ANALYTICS, one per bar, cut on the footage (words behind him in the pan shots) |
| 0:37.1 to 0:42 | triptych of the three clips: WE PLAN / WE DESIGN / WE DELIVER |
| 0:42 to 0:44 | "Ideas that get seen." with a hand-drawn underline |
| 0:44 to 1:08.3 | **the logo drawn by hand in the room:** construction lines on the beats over the laptop scene, the outline traced like a marker, in the breakdown the mark becomes a window onto the real laptop screen, the wordmark sets itself; then the room goes dark and the outline settles |
| **1:08.3 to 1:29.3** | **the committed POWER reveal, recomposed in landscape** (`film-land.html`, the portrait `film.html` untouched): fill and the orb landing in the dot, wordmark in kerning boxes, tile, mosaic, avatars, the profile page (studio.alven), "Ideas that get ___" pills and services marquee, the real site in a phone, the window, the fly through the dot at 1:26.2 (after the break), the logo resolves |
| 1:29.3 to 1:41.8 | the six services, one per bar, cards over the footage, logo in the corner |
| 1:41.8 to 1:51 | end card: logo, "Ideas that get seen" (hand underline), ajgroups.co/alven, "A venture by AJ Groups", the orb rests on the mark, fade with the song |

Changes from the plan above: "websites" replaced by "branding" in the reveal (Alven does not build websites); the handle is **studio.alven**.

## Logo reveal, revised for the human-made direction (to agree after the demo shot)
The POWER reveal (tag `alven-reveal-power-v1`) stays untouched as its own piece. For this promo the reveal moves into the footage:
- **Hand-drawn build over the room:** the last frame of the pan (or the chair shot) holds; the mark's construction (circle, A, dot, wave) is drawn on top as pencil or marker strokes with a slightly uneven, hand-timed line, on the beats.
- **On the laptop screen:** the intro zoom ends on the laptop; the mark builds on that real screen (tracked into the screen corners), screen glow lighting the room, before we push through it.
- **Paper and print feel:** grain, a little camera shake on the holds, a real-feeling focus pull on the logo; no glossy 3D for its own sake.
- **Second drop (1:08.3):** we fly through the dot back into the room footage; the wordmark sets itself over the desk.
- **Reel cut:** the same pieces exported 9:16 as a short reel (hook, pan with cards, drop, reveal) for Instagram, since reach is the goal.

## Reusing the committed assets (tag `alven-reveal-power-v1`)
- The kit (`kit/kit.html`: presents, coming, carousel front/back, words, split, line) and the reveal film (`film.html`) are drawn at 1080x1920. I add a **landscape mode** to both (1920x1080) and re-compose each moment for the wide frame, not a crop. The portrait versions stay untouched.
- Carousel and words are measured to the real head position from the matte, frame by frame, as in the 30 s reel.

## Grade, round 2: website colours through the references (`promo-grade-demo-2.jpg`)
What the references do: **ref 2** (the landscape agency promo) washes every shot in one brand colour over deep blacks, with white type on top, and floods the frame on the word hits. **Ref 1** is low-key, lit only by warm practicals. The site is dark teal (#050a0a) with teal (#5fe0cd) and an orange accent (#ff7a45) over a blue-and-orange colour field.
- **E Teal wash (recommended for the film):** ref 2's method in Alven teal: deep teal-black shadows, teal mids, mint highlights, fine grain. White and teal type and the coloured service cards read cleanly on it.
- **G Orange wash (recommended for the hits):** the same method in the orange accent, used only on the drop: a frame flash of orange on each giant word and on the triptych, as ref 2 does with its red.
- **F Night split:** ref 1's warm practicals on teal-black, about a third of the real colour kept. Closer to a natural look.
Plan: E for the footage throughout, G cut in on the beats of the drop (0:24.7 to 0:42) and the second drop (1:08.3). Graphics keep the exact brand colours.

## Grade, round 1 (for reference)
See `promo-grade-demo.jpg`: one frame of each clip in four looks.
- **A Neutral:** clean, true colours.
- **B Alven Night (recommended):** deep blacks, cool teal shadows, warm highlights, fine grain. It matches the site (dark teal with a warm accent), keeps the desk lamp amber and the laptop screen glowing, and makes the cards and type stand out.
- **C Mono Signal:** nearly black and white with only blue kept. Graphic, but the room goes muddy.
- **D Warm Film:** soft, warm, lifted blacks. Cosy, less "studio".
Only the footage is graded; the graphics keep the exact brand colours.

## Before the full build: one demo shot
The pan shot (0:11.8 to 0:24.7 of the song, about 13 s) with the cut-out, the carousel round the head, the words behind him and the chosen grade, on the song. Once you approve it, the rest follows.

## Things to settle
1. **Nike logos:** two shoe boxes on the shelf in the pan shot show the Nike logo clearly. I would darken and soften them (tracked through the pan) so no brand shows.
2. The laptop screen shows the Alven site: fine after today's launch.
3. The face is hidden by the book in the chair shot: kept as shot.
4. The song: the review copy has it baked in; for posting, add it in the app, or check the rights for YouTube.

## Not verified yet
The beat map comes from measurement, not listening. The cut-out takes about 45 minutes to compute on this computer.
