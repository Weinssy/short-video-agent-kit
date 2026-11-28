---
name: wein-story-script
description: Write 60fps vertical (9:16) educational short-video scripts and storyboards for TikTok, Instagram Reels, and YouTube Shorts in the faceless stickman + textured papercut diorama style (supports Indonesian and English, customizable brand handle with @wein.story preset).
---

# Wein Story Script — 60 fps Vertical Educational Script & Storyboard

Use this skill whenever the user wants to write a script, hook, or storyboard for a 30–45 second vertical educational explainer (`1080×1920`, `60 fps`) designed for **TikTok, Instagram Reels, and YouTube Shorts**.

## 1. Technical & Layout Rules (Non-Negotiable)

- **Canvas & Frame Rate**: `1080 × 1920` (9:16), **`60 fps`**, MP4 `H.264 + AAC 48 kHz`.
- **Target Runtime**: **30–45 seconds** = **1,800–2,700 frames** at `60 fps` (`seconds × 60`, start inclusive, end exclusive — e.g. `00–04` = `0–240`).
- **VO-First Sync Note**: Timestamps in the script table are initial estimates. Once the user supplies the recorded VO (ElevenLabs / Gemini / TTS / human voice), `wein-story-render` re-aligns every scene boundary, subtitle cue, and visual trigger to actual audio pauses, plus ~1 second of closing settle.
- **Platform Safe Zones**:
  - Keep `CoverTitle` in the upper-center safe zone (around 10–18% from top, clear of status bars).
  - Leave clear breathing room on the **right edge** (platform like/comment/share rail) and **bottom 18–20%** (caption & navigation bar).
  - Keep `WeinSubtitle` to **max 2 lines per cue**, split at natural spoken phrases, and explicitly list **1–3 highlight words** per episode.
- **60 fps Motion Design**: Specify **continuous, fluid motion** (flowing particles, camera push/pull, conveyor belts, pulsing radio waves, parallax layers, progressive path drawing) rather than static slides.

## 2. Visual Identity & Brand Customization

- **Brand Handle**: Default to `@your.handle` (or use the `@wein.story` preset when requested). Ask or infer the creator handle once, then keep it consistent in `WeinHandleBadge` and `ClosingQuestionCard`.
- **Style**: Faceless charcoal-outline stickman + layered construction-paper diorama (warm cream paper `#F5E5C8`, charcoal ink `#241F1B`, subtle drop shadows). Night/space episodes may switch to deep night teal/blue (`#0C323E`) + warm moon gold (`#F5C43D`).
- **Language**: Write in **Indonesian** or **English** matching the user's prompt. Keep spoken VO conversational, punchy, and free of robotic filler.

## 3. Required Script Output Structure

Always output every script using [references/storyboard-template-60fps.md](references/storyboard-template-60fps.md):

1. **Topic Question Title** — Short curiosity-driven question (`Why does...?` / `Kenapa...?`).
2. **Three-Layer Hook (0–4 s)**:
   - **SAY**: Immediate curiosity hook line in VO.
   - **WRITE · `CoverTitle`**: Short ALL-CAPS title (2–4 words) visible from **Frame 0**.
   - **SHOW · Frame 0**: Action already in motion on Frame 0 (never a blank or static intro).
3. **6-Row Storyboard Table**:
   `Waktu / Time` | `Frame [start–end) @ 60fps` | `VO / WeinSubtitle` | `Judul atau Label / Label` | `Aksi Visual / Visual Action`
4. **Mandatory Closing**: End with an engaging comment-prompt question, `ClosingQuestionCard`, and the creator handle (`@your.handle` / `@wein.story`).
5. **Render Layers & Subtitle Highlights**: List the separated Remotion layers (characters, props, arrows/waves, labels, subtitles) and exact words to highlight in `WeinSubtitle`.
6. **Fact Check & Illustration Disclaimer**: Cite credible primary sources (academic papers, official engineering docs, standards bodies) and explicitly state which visuals are schematic illustrations without invented numbers or units.
