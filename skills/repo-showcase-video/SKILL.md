---
name: repo-showcase-video
description: Turn any GitHub repository or live web app into a high-craft vertical (9:16) papercut product showcase reel for TikTok, Instagram Reels, and YouTube Shorts using Remotion, real browser screenshot proof, rubber stamps, and word-by-word torn-paper captions.
---

# Repo Showcase Video — GitHub Project to Vertical Reel

Use this skill when the user wants a vertical product showcase video (`1080×1920`, `30 fps` or `60 fps`) for a GitHub repository, web tool, or side project, combining papercut craft with authentic UI demos and a real live screenshot proof beat.

## 1. Research the Real Repository First

Never invent features, copy, or UI colors:
1. Fetch `README.md`, `DESIGN.md` (if present), `index.html`, `style.css`, and app icon (`icon.svg` / logo) from the target repository.
2. Extract the repo's real color tokens (background, ink, accent, error/success states) and harmonize them with your papercut palette.
3. Capture **1 real live screenshot** of the deployed demo or local server using headless browser tooling (`obscura` or `playwright`) with realistic sample data loaded, so the showcase includes an undeniable proof beat.

## 2. 10-Beat Narrative Structure (35–55 s)

1. **S01 Hook (0–5 s)**: Full-bleed relatable problem visual or cover art + rising notification/badge counter + whip-pan carry-through exit.
2. **S02 Problem / Chaos**: Show the manual pain point with a rubber stamp slam (`BEDA LAGI!` / `RIBET!`).
3. **S03 Browser Solution**: Papercut browser window typing the real live URL + 3 crisp advantage pills (`TANPA LOGIN`, `TANPA INSTALL`, `GRATIS`).
4. **S04 Name Reveal**: Official app icon + hero card reveal with sparkle burst.
5. **S05 Core Demo**: Interactive UI mockup with animated cursor clicking the signature feature and numbers updating live.
6. **S06 Feature Trio**: 3 stacked feature cards synced to VO pauses (e.g., tax/discount, mark-paid stamp, share link).
7. **S07 Live Proof Beat**: The **real captured screenshot** taped onto a kraft backing card with a hand-drawn red marker ellipse animating around the key result.
8. **S08 Honest Limitation**: Acknowledge one real scope boundary transparently (builds huge creator trust).
9. **S09 Callback**: Return to S01's problem setting — now calm and resolved.
10. **S10 CTA**: Kraft `TapePullWipe` transition into an interactive comment box typing the CTA keyword (e.g. `PATUNGAN`, `LINK`, `REPO`) + repo URL pill.

## 3. Component Kit & Visual Rules

- Starter components are in [references/PaperKit.tsx](references/PaperKit.tsx): `VignetteBg`, `Boil`, `PopIn`, `CameraMove`, `MaskingTape`, `TapeBanner`, `ReceiptPaper`, `RubberStamp`, `SparkleBurst`, `RedMarkerCircle`, `CursorPointer`, `TapePullWipe`, and `WordTagCaptions`.
- Sync scene cuts and word-tag captions directly to FFmpeg `silencedetect` timestamps on the user's VO audio.
- Keep `TapeBanner` around `top: 10–14%` and `WordTagCaptions` around `bandY: 0.76` (above platform bottom chrome).
- Render 1 QA still per scene before encoding the full MP4, then normalize audio to `-14 LUFS`.
