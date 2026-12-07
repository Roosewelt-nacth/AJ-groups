# RESUME.md: pick up from here (written 7 Dec 2026)

This is a short handoff for a new Claude Code account. Read it with `CLAUDE.md`: that file has the full project history and the rules. This file only covers where the last session stopped.

A good first message in the new account:
> Read CLAUDE.md and RESUME.md, then tell me what is waiting and what to do first.

## 1. Before you switch accounts: move the work across
Much of the recent work is **not committed** (about 70 changed or new files, mostly under `reels/`). Cloning the repo on another account will **not** bring it. Pick one:
- **Same computer:** open this same folder in the new account. Nothing needs to move.
- **Another computer:** commit and push to the testing repo first (`origin`, Roosewelt-nacth/AJ-groups), or copy the whole folder across (USB or cloud drive).

Files that stay **local only and are never committed** (copy them by hand if you need them): songs (`reels/alven/song/`), every `*with-song*` or `*REVIEW*` video in `reels/alven/out/`, the raw footage and mattes in `reels/alven/promo/f/`, and the two brand zips in the repo root.

Claude's saved memory does not move between accounts. The one memory saved is: **the Alven Instagram handle is `studio.alven`** (not `alven.studio`).

## 2. Urgent, still open
- **Alven link previews still show the teaser.** Alven opened on Sun 6 Dec, 6 PM IST, but `alven/index.html` (line 9) still has `og:image` = `og-alven-teaser.jpg` and `og:title` = "Alven Studio · Coming soon, 06.12 · 6 PM IST". To do: change `og:image` from `https://ajgroups.co/assets/alven/og-alven-teaser.jpg` to `https://ajgroups.co/assets/alven/og-alven.jpg`, set a normal title (for example "Alven Studio · Branding, social media and content"), push to testing, then to `official` **only with the owner's go**. The countdown gate can stay in the file because it does nothing after the opening time.
- The official repo may still have the old Alven page. Check `https://ajgroups.co/alven/` and push the live Alven files (never reels, review pages or `/software/`) when the owner says so.

## 3. Instagram launch week for Alven (6 to 13 Dec)
Everything is ready. The full plan, captions and sticker notes are in **`reels/alven/CONTENT-WEEK.md`**.

| Day | Post | File |
|---|---|---|
| Sun 6 | Promo reel (long) + story | `reels/video/Alven-Studio-Promo-long-silent.mp4`, cover `reels/alven/stories/out/Alven-Promo-Reel-Cover.png`, story `.../Alven-Promo-Story-Backdrop.png` |
| Mon 7 | Carousel: What we do | `reels/alven/stories/out/week/Alven-Mon-Services-1..7.png` |
| Tue 8 | Trial Reel (short cut) | `reels/video/Alven-Studio-Promo-short-silent.mp4` |
| Wed 9 | Carousel: Selected work | `.../week/Alven-Wed-Work-1..6.png` |
| Thu 10 | Reel: logo build | `reels/video/Alven-Thu-Logo-Build-silent.mp4` (song from 0:31.7) |
| Fri 11 | Carousel: How we work | `.../week/Alven-Fri-Process-1..7.png` |
| Sat 12 | Story poll | `.../week/Alven-Sat-Story-Poll.png` |
| Sun 13 | Story questions | `.../week/Alven-Sun-Story-Questions.png` |

Checks still open: confirm with Allwyn that the **old Bun Bun Bakes identity** may appear in the work carousel (slide 4); nothing is boosted yet.

Other Instagram material from that session:
- Bio, captions and highlight covers: `reels/alven/INSTAGRAM-PLAN.md`, `reels/alven/stories/out/Alven-Highlight-*.png`, profile pictures `Alven-Profile-A-dark.png` / `-B-light.png`.
- **Logo reel to POWER** (logo fixed in the centre, background changes on every beat, all backgrounds made by us): `reels/video/Alven-Logo-Reel-POWER-silent.mp4` (16 s, song from **0:28.1**).
- **6 second loop for reach** (owner's pick): `reels/video/Alven-Logo-Loop-POWER-silent.mp4` (6.23 s, song from **0:37.5**). A copy with the song is in `reels/alven/out/Alven-Logo-Loop-POWER-with-song.mp4` (local only). The song is the Dmitry.R cover of "POWER" (Kanye West, not Kendrick); pick it in Instagram's library.
- Always post the **silent** files and add the song in Instagram; with-song files are for review only.

## 4. Instagram plugins (owner asked)
Install offers were shown for: **instagram** by RIA Systems (DMs and comments, replies only after approval), **Posty** (schedule and publish), and **Social Media Skills** (advice only). Not installed yet as far as this session knows. The owner signs in personally; Claude never enters the Instagram password. Songs still have to be added in the Instagram app. Instagram's connection may need a Business or Creator account.

## 5. How to re-render or edit
- Start the local server at the repo root: `python -m http.server 5173`.
- Week slides: `reels/alven/stories/week.html?k=...`, export all with `node reels/alven/stories/exp-week.cjs`.
- Reel cover / story backdrop: `reels/alven/stories/cover.html?k=cover|share`, export with `exp-cover.cjs`.
- Logo reel: `PNG=1 BUILD_TIMEOUT=180000 FILM=http://localhost:5173/reels/alven/logo-reel/index.html node reels/alven/rec.cjs video <out.mp4> 60` (add `?cut=loop` to the address for the 6 s loop). About 10 minutes; needs Node, Puppeteer and ffmpeg.

## 6. Waiting on people (not code)
- Allwyn: approve the Bun Bun work slide, the "A mark is 20% drawing, 80% meaning" copy on the Alven site, and the placeholder stats in the launch film.
- Still from `CLAUDE.md`: Cloudflare backend for Bun Bun orders, UPI id, real photos, founder portrait, lawyer review of the legal pages, real-phone testing.

## 7. Rules that carry over
Push only when asked; official only with the owner's go and only live site files. Never commit songs, with-song videos, footage, secrets or passwords. Show a local preview first, bump `?v=` when a script changes, say plainly what was not checked, keep it simple and premium.
