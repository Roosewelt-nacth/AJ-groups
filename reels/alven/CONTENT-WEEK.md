# Alven Studio: launch week on Instagram (Sun 6 to Sun 13 Dec 2026)

Everything for the week is ready. Images are in `reels/alven/stories/out/week/`; videos are in `reels/video/`.
Post in the evening, around **7:30 PM IST**, and change the time once Insights shows when your followers are online.
On every post: tag your city as the location, and reply to every comment and DM within the first hour.

| Day | Post | Files |
|---|---|---|
| Sun 6 | Promo reel (long) + story | `video/Alven-Studio-Promo-long-silent.mp4`, cover `stories/out/Alven-Promo-Reel-Cover.png`, story `stories/out/Alven-Promo-Story-Backdrop.png` |
| Mon 7 | Carousel: What we do (7 slides) | `Alven-Mon-Services-1.png` to `-7.png` |
| Tue 8 | Trial Reel: promo short cut | `video/Alven-Studio-Promo-short-silent.mp4` (same cover) |
| Wed 9 | Carousel: Selected work (6 slides) | `Alven-Wed-Work-1.png` to `-6.png` |
| Thu 10 | Reel: how our logo was built (12 s) | `video/Alven-Thu-Logo-Build-silent.mp4` |
| Fri 11 | Carousel: How we work (7 slides) | `Alven-Fri-Process-1.png` to `-7.png` |
| Sat 12 | Story: poll | `Alven-Sat-Story-Poll.png` |
| Sun 13 | Story: question box | `Alven-Sun-Story-Questions.png` |
| Any day | Share a new post to Stories | `Alven-Story-New-Post.png` (put the post in the middle) |

## Captions

### Sun 6: promo reel (long)
Song from Instagram's library, start at **0:00**. Invite AJ GROUPS as a Collab.
```
Alven Studio is now open.

Every brand starts as an idea. We help it get seen.

What we do:
• Branding
• Social media management
• Digital marketing
• Content creation
• Product shoots & videography

Have an idea? DM us or visit the link in bio.
📩 alven.studio2026@gmail.com

#AlvenStudio #Branding #DigitalMarketing #ContentCreation #ProductShoot
```

### Mon 7: What we do
```
Five services. One team.

Branding, social media, digital marketing, content and product shoots, all under one roof, so your brand looks and sounds the same everywhere.

Swipe to see what's inside each one. Save this for when you need it.

Not sure where to start? DM us.

#AlvenStudio #Branding #SocialMediaManagement #DigitalMarketing #ContentCreation
```

### Tue 8: Trial Reel (short cut)
Post as a **Trial Reel** (shown only to people who don't follow us yet). Song start at **0:03.8**.
```
Every brand starts as an idea. We help it get seen.

Alven Studio: branding, social media, content and product shoots. Link in bio.

#AlvenStudio #Branding #BrandIdentity #SmallBusiness
```

### Wed 9: Selected work
Collab: invite the client accounts only if they agree (Full House, Glavik Living, Bun Bun).
```
Brands we helped take shape.

Full House: a bold FH monogram in black and yellow.
Glavik Living: a G and L folded into the shape of a chair.
Bun Bun Bakes: a fine-line monogram as soft as the bakes.
ALVEN Studio: our own mark, one connected line.

Your brand could be next. DM us to start.

#AlvenStudio #BrandIdentity #LogoDesign #Branding #Portfolio
```

### Thu 10: how our logo was built
Song start at **0:31.7** (this clip is that part of the promo, so the build lands on the same beats).
For the cover, pick the last frame (the glowing logo).
```
From one line to our logo.

A baseline, a dot, two strokes and a wave. Every part of the Alven mark has a reason to be there.

A mark is 20% drawing, 80% meaning.

#AlvenStudio #LogoDesign #BrandIdentity #DesignProcess
```

### Fri 11: How we work
```
From first call to steady growth.

01 Listen: your business, your customers, your goals.
02 Plan: one plan across branding, social, ads, content and shoots.
03 Create: made by one team, in your brand's own voice.
04 Launch: we post, run the ads and watch the first numbers.
05 Grow: monthly reviews and honest reports.

Ready for step one? DM us.

#AlvenStudio #Branding #DigitalMarketing #MarketingAgency
```

## Stories

- **Sat 12, poll:** add a Poll sticker in the empty middle. Question already on the image; options (up to four):
  `A new logo` · `More Instagram reach` · `Better photos` · `Ads that sell`
- **Sun 13, questions:** add a Questions sticker in the middle with the prompt `Ask us anything`. Answer the best ones as Stories during the next week (each answer is free content).
- **After every post:** open the post, Share, Add to story, then place it on `Alven-Story-New-Post.png` (add the image from the camera roll as a sticker and send it to the back).
- Keep the launch stories in the **Launch** highlight, the carousels in **Services**, **Work** and **Process**.

## Checks before posting
- Bun Bun now uses a newer brand kit (the cream-and-green BunBun logo). The work carousel shows the **earlier Bun Bun Bakes identity**, as on the Alven website. Confirm with Allwyn that this is fine to show, or drop slide 4.
- The Full House slide shows business cards with the personal details blurred (same image as the website).
- Nothing here is boosted. After Wednesday, compare the long and short reels (watch time, sends, saves, non-follower reach) before spending on a boost.

## Remake or edit
- Slides and stories: `reels/alven/stories/week.html` (`?k=svc0..6`, `work0..5`, `proc0..6`, `poll`, `ask`, `newpost`, `bts`). Export all with `node reels/alven/stories/exp-week.cjs` (needs `python -m http.server 5173` at the repo root).
- Reel cover and story backdrop: `stories/cover.html`, export with `stories/exp-cover.cjs`.
- Thursday reel: cut from the long promo, 31.75 s to 43.3 s, with the title from `exp-bts.cjs` laid over the first three seconds.
