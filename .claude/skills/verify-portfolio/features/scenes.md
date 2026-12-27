# 3D scenes

One avatar moves through three scenes as the visitor scrolls.

## Sub-features

- `scene-hero`: avatar typing at the desk, with whiteboard, books, crest and posters.
- `scene-about`: avatar turning into a hologram on a pedestal.
- `scene-contact`: avatar awake with arms crossed beside the server racks.

## How to get to it (user POV)

- Load `/` for the hero, then scroll, or use the header links.

## Driving it with drive

Preconditions: Doctor passes.

- **Hero.** `drive hero`. The desk scene fills the right side.
- **About.** `drive about --section about`. The avatar stands on the pedestal.
- **Contact.** `drive contact --section contact`. Racks, laptop and envelopes are visible.
- **Phone.** Repeat each with `--size 390x844`.

## Gotchas

- The hero wave, blinking and typing are random, so two screenshots never match exactly.
- `avatar.glb`, `head.webp` and `face-spritesheet.png` are shared by all three scenes. Check all three after changing any.
- The picture frame is cut off at 1500px wide. Use `--size 1920x1000` to see it.
- Shadows are baked in `room-shadow.webp` and `contact-shadow.webp`. Moving an object does not move its shadow.
