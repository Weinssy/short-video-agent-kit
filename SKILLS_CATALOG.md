# Curated Video & Render Skills Catalog

This catalog documents all custom skills included in `Weinssy/short-video-agent-kit` plus the verified upstream open-source agent skills used in our production workflow.

---

## 1. Custom Skills (Included in This Repo)

| Skill | Purpose | Install |
|---|---|---|
| `mobile-canvas-render` | Phone / AI-Web mode: create & render `1080×1920 @ 30 fps` MP4 directly from uploaded `.mp3`/`.wav` VO + transcript using zero-CDN HTML Canvas/SVG (or Pillow/CairoSVG fallback) + FFmpeg SFX without BGM. | Upload `skills/mobile-canvas-render/SKILL.md` to AI Web or `npx skills add Weinssy/short-video-agent-kit --skill mobile-canvas-render` |
| `wein-story-script` | Write 60 fps vertical (`1080×1920`) educational short scripts & storyboards (3-layer hook, platform safe zones, fact-check template). Supports Indonesian & English. | `npx skills add Weinssy/short-video-agent-kit --skill wein-story-script` |
| `wein-story-render` | Build & render 60 fps stickman + papercut educational shorts in Remotion, synced to VO pauses via FFmpeg `silencedetect` and normalized to `-14 LUFS`. | `npx skills add Weinssy/short-video-agent-kit --skill wein-story-render` |
| `repo-showcase-video` | Turn a GitHub repository + VO into a 10-beat vertical papercut product showcase with real browser screenshot proof and word-tag captions. | `npx skills add Weinssy/short-video-agent-kit --skill repo-showcase-video` |

---

## 2. Core Companion Stack (Installed by Default in `install-skills`)

| Pack / Repo | Skills Included | Role in Workflow | Install Command |
|---|---|---|---|
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | `remotion-best-practices`, `remotion-create`, `remotion-markup`, `remotion-captions`, `remotion-render`, `remotion-studio`, `remotion-maps`, `remotion-multimedia`, `remotion-interactivity`, `remotion-docs`, `remotion-saas`, `remotion-upgrade`, `remotion-license` | Official Remotion React video rendering, captions, fonts, transitions, and CLI export | `npx skills add remotion-dev/skills` |
| [0xS4N4TG/papercut-explainer](https://github.com/0xS4N4TG/papercut-explainer) | `papercut-explainer`, `papercut-strategy`, `papercut-hook`, `papercut-script`, `papercut-storyboard`, `papercut-voice`, `papercut-build`, `papercut-qa`, `papercut-setup` | Cut-paper visual DNA, taped banners, torn word tags, 15 Hz paper boil, and multi-stage reel pipeline | `npx skills add 0xS4N4TG/papercut-explainer` |
| [frankxai/awesome-motion-design-agent-skills](https://github.com/frankxai/awesome-motion-design-agent-skills) | `motion-director`, `web-motion-auditor` | Motion choreography, timing/easing tokens, anticipation & settle, and visual motion QA | `npx skills add frankxai/awesome-motion-design-agent-skills` |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `figma`, `slideshow`, `style-sampling`, `remotion-to-hyperframes`, `reverse-any-video` | Alternative HTML/GSAP video rendering engine & composition registry | `npx skills add heygen-com/hyperframes` |

---

## 3. Full Pack Extras (`--full` Flag)

| Pack / Repo | Skills Included | Best For | Install Command |
|---|---|---|---|
| [nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit) | `edit-video`, `short-form-edit`, `cut-silences`, `cut-mistakes`, `video-storytelling`, `hyperframes-video-beats` | Talking-head video editing, automatic silence & mistake trimming, beat pacing | `npx skills add nateherkai/herk-edit-kit` |
| [Yusuke710/manim-skill](https://github.com/Yusuke710/manim-skill) | `manim-skill` | Mathematical equations, geometric proofs, and STEM animations | `npx skills add Yusuke710/manim-skill` |
| [Vincentwei1021/anything2explainer](https://github.com/Vincentwei1021/anything2explainer) | `anything2explainer` | Turning docs, papers, or URLs into structured explainer outlines | `npx skills add Vincentwei1021/anything2explainer` |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | `video-shotcraft` | Shot composition and visual framing guidance | `npx skills add Vincentwei1021/video-shotcraft` |
| [Vincentwei1021/video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft) | `video-talkcraft` | Spoken narration pacing and delivery scripts | `npx skills add Vincentwei1021/video-talkcraft` |
| [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) | `cartoon-3d-short` | Stylized 3D animated short-form workflows | `npx skills add mromidev/claude-animated-shorts` |
