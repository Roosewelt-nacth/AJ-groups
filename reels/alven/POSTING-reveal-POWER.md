# Alven Studio logo reveal, cut to "POWER": how to post (Sun 6 Dec, 6:00 PM IST)

## Files (in `reels/alven/out/`)
- `Alven-Studio-Logo-Reveal-POWER-silent.mp4`: **post this one.** 24.4 s, 1080x1920, 60 fps, no audio.
- `Alven-Studio-Logo-Reveal-POWER-REVIEW-with-song.mp4`: review copy with the song baked in. Do not post or commit it.
- The song file (`reels/alven/song/power.mp3`, Dmitry.R's cover of Kanye West "POWER") is a local timing reference only and is never committed.

## How it was cut
The film is re-timed so its moments land on the song (render command below). Song section **0:17.52 to 0:41.90**:

| Video | Film moment | Song |
|---|---|---|
| 3.6 s | the orb drops into the dot | 0:21.14 |
| 6.7 s | the logo becomes a tile | 0:24.26 |
| 10.6 s | the mosaic flies out | 0:28.16 |
| 15.7 s | hero line "Ideas that get seen" | 0:33.24 |
| 17.7 s | zoom into the phone's logo | 0:35.18 |
| 18.2 to 20.0 s | the logo becomes a window, slowed into the song's dropout | 0:35.70 to 0:37.52 |
| **20.0 s** | **fly through the dot** | **0:37.52, the re-entry** |
| 20.8 s | the logo resolves | 0:38.30 |

## Adding the song in Instagram
1. Upload the silent video as a Reel, at 6:00 PM on Sunday.
2. Add music: search **"POWER"**. If Dmitry.R's cover is in the library, start it at **0:17.5**. If you use **Kanye West's original**, its timings are different: play it and slide the start until the song's big re-entry after the short dropout lands as the camera **flies through the dot (20 s)**.
3. Change the profile picture to `reels/alven/stories/out/Alven-Profile-A-dark.png` at the same moment.

## Caption
The mark is out. ✦
Alven Studio: strategy, social, ads, content and websites. Ideas that get seen.
Link in bio · ajgroups.co/alven
A venture by AJ Groups
#AlvenStudio #LogoReveal #BrandIdentity #DigitalMarketing #CreativeStudio #AJGroups

## Re-render
`WARP="17.52:0,21.14:3.5,24.26:7.0,28.16:10.5,29.72:12.3,31.28:14.0,33.24:16.0,35.18:18.5,35.70:19.05,37.52:20.0,38.30:20.6,41.90:24.0" node reels/alven/rec.cjs video <out.mp4> 60` (pairs are song seconds : film seconds).

## Not checked
I could not listen to it: the sync comes from measured hits and the dropout. Business accounts have a limited music library, so search for "POWER" before Sunday.
