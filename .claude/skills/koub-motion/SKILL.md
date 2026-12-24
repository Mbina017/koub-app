---
name: koub-motion
description: Make KOUB motion-graphics videos (Reels, Stories, TikTok, feed posts) with Remotion in motion/. Use when asked for a موشن جرافيك, video, reel, explainer, ad or animated post for KOUB or koubbh.com, or to change an existing one (text, timing, music, sound, size).
---

# KOUB motion graphics

Videos are Remotion projects in `motion/` (React → MP4). Everything is code, so every change is reviewable and re-renderable.

## Layout

```
motion/
  src/Root.tsx                     every composition is registered here
  src/brand/tokens.ts              colors, fonts, sizes (reel 1080×1920, square, portrait), FPS 30
  src/brand/fonts.ts               loads IBM Plex Sans Arabic, Cormorant, Manrope, Noto Sans Arabic
  src/lib/anim.ts                  time helpers: seg, easeOut, back, press, typed, inOut…
  src/components/                  Stage (background + vignette), Heading (+ StepProgress), Phone (+ devToStage), Camera, Finger, Sound (Music, Cues)
  src/compositions/HowToOrder/     reference video: how to order on koubbh.com
    timeline.ts                    the script: every time in story seconds, WARP (story → real clock), taps, sound cues
    copy.ts                        on-screen text, products, bhd() money format
    screens/                       phone pages (shop, product, bag, details, payment, thank you)
  src/compositions/Opening/        opening-soon reel (after a save-the-date reel): a man, back to camera, straightens the
                                   owner's crooked poster (8 s AI clip), push-in on a sharp plate of the real poster, logo
  src/compositions/MenuOrder/      ordering drinks from koubbh.com/shop/menu: real app screenshots (menu, item sheet, basket, car pickup), pay, order page
  public/                          fonts, brand/logo.png, img/mugs (cutouts), img/product, img/menu (drink photos), audio
  scripts/sfx.py                   synthesizes all sound effects and music beds into public/audio
  scripts/render.mjs               renders to motion/out/<Id>.mp4 (git-ignored)
```

## Commands (run inside motion/)

```bash
npm install                         # first time in a session
npm run typecheck
npm run sfx -- 60                   # regenerate audio (60 s of music)
npm run render -- HowToOrder        # → out/HowToOrder.mp4 (~1 min for the 30 s cut)
npm run render -- HowToOrder out/x.mp4 --frames=300-420   # render part of it while iterating
npm run studio                      # live preview with a timeline (needs a browser)
```

`render.mjs` uses the Chromium in `/opt/pw-browsers` on cloud sessions; elsewhere Remotion downloads its own.

## Making a new video

1. Agree the script first: scenes, on-screen text, length, size. Arabic first; English only if asked.
2. Copy `src/compositions/HowToOrder` to `src/compositions/<Name>`, keep what fits, register it in `Root.tsx` with the size from `SIZES`.
3. Put every time in `timeline.ts`. To make a cut faster or slower, change `WARP` (story keyframes → real seconds), not the scenes: the screens read `toStory(frame / fps)`, sound cues go through `toReal()`, and the composition length is `REAL_LENGTH`. Put the real keyframes on the music's beat grid (0.5 s at 120 bpm) so scene changes hit the beat. Scenes use `seg()`/easings on that t. No CSS transitions or `Math.random()`: each frame must render the same every time.
4. Look: headings wipe in right-to-left with a step pill, `StepProgress` shows where we are, `Camera` gives the phone a slow 3D drift and a small push on taps; keep finger and flying elements inside `Camera` so their coordinates stay right.
5. Sound: add `Cues` at the moments things happen (tap, whoosh on page change, tick while typing, pop when something lands, success, notify) and one `Music` bed at volume 0.4–0.6.
6. Render, then check frames before sending (see Verify).

## Brand rules

- Palette and fonts only from `src/brand/tokens.ts`. Video framing (titles, accents, buttons, backgrounds, progress bar) uses the brand identity colours from the website theme: espresso `#2B211B`, copper `#805139`, gold `#A47A48`, brass `#C49A68`, ivory/sand/gold-soft (`color.espresso` etc.). The app green `#2F6B4F` is only for screens that show the app; checkout screens keep the site's own colours. Titles: IBM Plex Sans Arabic 700, key words in `<em>` (copper). `koubbh.com` and other latin brand words: Cormorant.
- Numbers are Western digits; money is `bhd(8.5)` → `8.5 د.ب` (mirrors `src/lib/format.ts` / `koub_ui_num()`).
- Layout for 9:16: heading block top 120–560px, phone from 560px, keep 120px clear at the bottom for platform UI.
- Logo: `public/brand/logo.png` (dark on cream). Don't recolor or stretch it.

## Real content, never invented store facts

- Product names, prices, stock: the public store API `https://koubbh.com/wp-json/wc/store/v1/products?per_page=100` (prices are in fils: `9500` = 9.5 BHD). The browser storefront shows a bot check to automated browsers; do not try to get around it.
- Product photos, scenes, button labels, checkout steps, payment methods, WhatsApp template text: `Mbina017/koub-site` (`wp-content/themes/koub-exact-woo/assets/`, `wp-content/plugins/koub-tap/`). Attach it with add_repo if it isn't in the session. Copy labels exactly and note the source file in `copy.ts`.
- Café menu: the approved menu is **koubbh.com/shop/menu**, the app's own screen (koub-app-private `src/app/shop/menu.tsx`, served by its web build; `/menu` redirects there). The theme's `/menu` page (`menu-page.php`, `.m-v3`) is the OLD menu: never draw from it. Get the screens by running the app's web build locally and screenshotting it (`motion/scripts/app-menu/README.md`), never by placing an order. Pay goes to the payment provider's own page: don't draw or imitate it, use a plain KOUB-styled stand-in. The order page after paying is koub-site `shop-bar.php` `/o/`. Drink photos: `assets/koub-menu-photos-stone-v2/`. Menu prices come from the same store API (`MENU-*` SKUs) and show with 3 decimals (`1.800 د.ب`), as the menu page does. Online menu ordering is behind owner switches (`koub_menu_open`, `koub_menu_to_loyalty`, `koub_ahead`); check it is open before publishing a menu video. Never show bean names (customers see origins), owner/POS controls or the cash test link.
- `koub-exact-scenes--*.webp` carry a "KOUB WEB PREVIEW" watermark: don't use them in videos.
- Delivery facts in use: free Bahrain delivery from 17 BHD (`delivery.bh_free_from`), free pickup at the Riffa kiosk, GCC delivery by weight. Re-check before reusing.

- Higgsfield spending rule (the owner's standing instruction): every new video is a draft first, at the lowest resolution and the cheapest model that can do the shot (one take, `count: 1`), and you say its cost before generating. Only after the owner approves the draft, make the final (higher resolution or 1080p). Never generate a video without telling the owner the cost first. The plan's unlimited models (Nano Banana, Seedream, GPT Image) are image models only: use them for stills; video always spends credits.
- AI footage (Higgsfield, spends the owner's credits: quote first, say the cost): use it only for scenes, never for text or the logo. Pin the first and last frames (`start_image`/`end_image`) to composites you made, so every word on screen is ours and sharp, and cut to a sharp version before the camera gets close (Opening: the clip's last frame with the owner's poster warped onto it). People stay faceless (back to camera). The Opening wall is AI-made: never present it as the real kiosk. Costs: seedance 480p draft about 24 credits (start + end frames), 1080p about 128; grok_video_v15_lite 8 s 480p about 8 (start frame only).

## Privacy (from AGENTS.md)

- No real customer names, phone numbers, addresses or orders on screen. Use invented ones (the reference uses «سارة أحمد», order #1048) and show phone numbers as `3XXX XXXX`.
- Never place real orders, fill real checkout forms or fire Meta/analytics events to get footage.

## Music and sound

- All audio is synthesized by `scripts/sfx.py`: no licensing questions. Beds: `music-howto.mp3` (120 bpm house-pop written for the 30 s how-to cut: riser, drop at 2 s, outro stab at 25.5 s, used now), `music-cafe.mp3` (78 bpm lo-fi) and `music-upbeat.mp3` (112 bpm loop). Transition sounds: `riser`, `impact`, `swish`, `sparkle`.
- The owner did not like the synthesized beds: HowToOrder now runs on sound effects only, no music. Don't add a bed to a video unless asked; if music is wanted, offer a track they hold the rights to or Higgsfield (ask first).
- A bed written for one cut (like `howto()` in `sfx.py`) has its hits listed in seconds; if you change that cut's `WARP`, move the hits to match. Change the bed in one line: `<Music file="audio/music-upbeat.mp3" />`.
- A track from the user is fine if they hold the rights: put it in `public/audio/` and point `Music` at it. Never pull music from the web.
- The Higgsfield connector can generate music or find sound effects if the user wants something richer; it spends their credits, so ask first.

## Verify before sending

1. `npm run typecheck` in `motion/`; `npm run typecheck` and `npm test` at the repo root if anything outside `motion/` changed.
2. Extract frames at every scene change and tap with ffmpeg (`ffmpeg -ss <t> -i out/X.mp4 -frames:v 1 f.png`), tile them into a contact sheet and look: overlapping text, clipped Arabic, finger off target, blank frames.
3. Check audio: `ffmpeg -i out/X.mp4 -af volumedetect -vn -f null -` (mean about −20 dB, max ≤ 0). You can't listen; say so and ask the user to.
4. Send the MP4 with SendUserFile. Deliverables go to `docs/marketing/` only when the user wants them in the repo.

## Sound design pass (owner's video-sound skill)

The owner supplied `.claude/skills/video-sound` (hits + a soft synthesized bed, mixed with ffmpeg). For a KOUB video: build the hit list from the composition's own cues (step heading lands → `boof`, page change → `low`, tap → `tick`, badge/upsell → `pop`, success/notification → `note`; no whoosh), mix `fx.wav` + `bed.wav` onto the silent-or-existing render (use `alimiter=...:level=disabled`, or it normalizes back to 0 dB), check `analyze.py` shows no silent gaps and max volume stays below 0 dB. Example: `docs/marketing/koub-how-to-order-dark-sound.mp4`.

## Other video skills from the owner (ghalebgi.com, MIT)

- `video-ad-editor` (ghalebgi.com/free/ghalebgi-free-video-skill.zip, 50 MB, so it is not in the repo): talking-head video → 9:16 reel with silences cut and word-timed Arabic captions; also footage montage on the beat and text-to-motion explainers. In a cloud session it lives in `~/.claude/skills/` and is gone with the container: re-download it (unzip, then unzip the inner `video-ad-editor.zip`) into `~/.claude/skills/`. Its AI steps (fal.run, `FAL_KEY`) and Meta hook stats (`META_IG_TOKEN`) are optional and spend/need the owner's keys: ask first.
- `find-skills` (in `.claude/skills/`): search and install skills from skills.sh; read each skill before installing.

## Hooks and Trial Reels (owner's chosen method)

- Every reel has five parts: hook (0–3 s, no greeting, moving first frame with text), one clear value, one open question, the payoff in the last third, one call to action.
- Trial Reels: Instagram shows them to non-followers first. For a reel that works, make 5 versions that differ only in the first 3 s hook (question, number, shock, story, challenge), post one per day as Trial, compare after ~24 h, share the winner to followers.
- KOUB hook ideas (check every fact before use): «هدية بحرينية بـ 8.5 د.ب؟» · «أي مدينة أنت؟ المحرق ولا الرفاع؟» · «كوبك يوصلك لين بيتك» · «لكل كوب حكاية، وهذي حكايتك» · «اطلب من تلفونك بـ 4 خطوات».

## Motion films with the video-ad-editor engine (no filming)

- Project: `motion/engine/koub-cities/` (project.json, scenes/s1.js, assets). Renders are git-ignored.
- Render in a cloud session: install the skill (see above), add `--no-sandbox` to Chrome's args in `motion/render.js` when running as root, then
  `CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome node render.js <project> all --fresh` (30 fps × 30 s ≈ 1 min here).
- Sound: video-sound `sound.py` hits on each move + the mix line above. No voice unless the owner asks.
