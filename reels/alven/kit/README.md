# Alven promo element kit (after promo-ref-1 and promo-ref-2)

These graphics are ready to lay over footage. If there is no shoot, they also run over a stand-in background.
Source: `kit.html?k=<element>`. Add `&bg=0` for a transparent background, `&layer=front|back` for the carousel.
Renders go to `reels/alven/out/kit/` (local, not committed). The `*-alpha.mov` files are ProRes 4444 with a transparent background, 30 fps, 1080x1920.

| Element | File | Length | Where it goes on POWER | Reference |
|---|---|---|---|---|
| Spaced "AJ GROUPS / PRESENTS", letters light up in typing order | `alven-presents-alpha.mov` | 3.0 s | 0:00 | ref 1, text over the keyboard |
| Spaced "SOMETHING NEW / IS COMING" | `alven-coming-alpha.mov` | 3.5 s | 0:03 | ref 1, text by the glasses |
| Carousel: the six service cards (Brand strategy, Social campaigns, Performance ads, Content and video, Brand identity and packaging, Analytics and reporting, in the website's card gradients) burst out of the phone, orbit the head, speed up on the rise | `alven-carousel-back-alpha.mov` (goes *under* the person) and `alven-carousel-front-alpha.mov` (goes *over* the person) | 5.3 s | 0:06.5 | ref 1, cards out of the phone |
| Giant typed service words, one per beat | `alven-words-alpha.mov` | 3.5 s | 0:11.8, the drums | ref 2, big words beside the team |
| "WE PLAN / WE DESIGN / WE DELIVER" for a three-way split | `alven-split-alpha.mov` | 1.2 s | 0:15.3 | ref 2, triptych |
| "Ideas that get SEEN." (script and heavy caps) | `alven-line-alpha.mov` | 1.9 s | spare: end card, Story or post | ref 2, "We're NOT asleep" card |

Preview of everything on the song over a stand-in room and silhouette: `Alven-Kit-Preview-standin-silent.mp4`. With the reveal and the song (review only, never post or commit): `Alven-Kit-Preview-plus-Reveal-REVIEW-with-song.mp4`.

## Layering when there is footage
- **Carousel:** footage → `carousel-back` → the person cut out (SAM 2 matte, as in the studio's P1 work) → `carousel-front`. The cards then pass behind the head and in front of it.
- **Words behind the head:** footage → `words` → the person cut out.
- **Fit to the footage:** the head centre, phone position and ring size are settings (`&hx=540&hy=820&px=540&py=1350&r=420`). Once footage exists, I measure the head and phone positions and re-render.
- No grade, darkening or crop is applied to footage until you choose one.

## Fonts
- Inter, Instrument Serif and DM Mono, as before.
- **Anton** for the giant words (`kit/fonts/Anton-Regular.ttf`, OFL licence, copied from the studio catalogue). It is the closest match to ref 2's condensed caps. It is new to the Alven look: swap it if you want Inter only.


## Wording (5 Dec 2026)
No websites are offered by Alven (that work belongs to another venture): the giant words end on BRANDING, the carousel shows services only, and no names appear in the kit or the intro demos.
