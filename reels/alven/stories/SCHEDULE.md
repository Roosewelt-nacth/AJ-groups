# Alven Studio: pre-launch posting schedule (launch Sun 6 Dec 2026, 6:00 PM IST)

All files are in `reels/alven/stories/out/` (1080x1920). `stories.html?k=<name>` re-makes any frame; `node export.cjs` exports them all.

| When | Post | File | Sticker / note |
|---|---|---|---|
| Fri night / Sat 9 AM | Story: guess the mark, 1 of 3 | `frag1.png` | Poll or question sticker in the dashed box: "What is it?" |
| Sat 1 PM | Story: guess the mark, 2 of 3 | `frag2.png` | Same sticker |
| Sat 6 PM | Story: guess the mark, 3 of 3 | `frag3.png` | Same sticker |
| Sat (any time) | Story: set a reminder | `remind.png` | **Countdown sticker** in the dashed box: name "Alven Studio", ends Sun 6 Dec, 6:00 PM |
| Sat 7 to 9 PM | Reel: keycaps micro-reel (7 s) | `Alven-Keycaps-Micro-Reel-silent.mp4` | Add "tv off" in Instagram starting at **0:19** (the keycaps lift on its hits). Caption: "five keys. one studio. sunday, 6 PM." |
| Sun 12 PM | Story | `h6.png` | 6 hours to go |
| Sun 3 PM | Story | `h3.png` | 3 hours to go |
| Sun 5 PM | Story | `h1.png` | 1 hour to go |
| Sun 5:50 PM | Story | `m10.png` | 10 minutes to go |
| Sun 6 PM | Reel: the logo reveal film | `reels/alven/out/Alven-Studio-Logo-Launch.mp4` | Change the profile picture to the new mark, reveal the guesses |

## The website gate (`alven/index.html`)
- Until **Sun 6 Dec, 6:00 PM IST** the Alven page shows only a countdown (orb in an empty logo box, COMING SOON, 06.12, days/hours/min/sec). The logo, header and the rest of the page are hidden, and the tab icon is a plain teal dot. At 6 PM it reloads itself into the full page. `?preview` skips the gate.
- Link previews (WhatsApp, Instagram, X) use `assets/alven/og-alven-teaser.jpg` (COMING SOON · 06.12) so the logo is not spoiled. **After 6 PM on 6 Dec, switch `og:image` back to `og-alven.jpg` and `og:title` back to "Alven Studio | Digital marketing that gets seen", then push** (previews are cached by the apps, so this cannot switch by itself).
- The home page's Alven card turns from "Coming soon" to "Visit Alven Studio" at the same moment (already in `index.html`).
