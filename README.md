# Short Video Agent Kit

An agent-ready skill pack, 60 fps Remotion starter template, and curated skill installer for producing high-craft **9:16 vertical short-form videos** (TikTok, Instagram Reels, YouTube Shorts).

Built from real production workflows for faceless **stickman + papercut educational shorts** and **GitHub repository showcase reels**, with native **60 fps** motion, FFmpeg VO silence-sync, and `-14 LUFS` audio normalization.

---

> **Ringkasan Bahasa Indonesia:**  
> Repo ini berisi 3 *custom agent skills* (`wein-story-script`, `wein-story-render`, `repo-showcase-video`), template proyek Remotion **60 fps** (`starter-remotion/`), serta skrip installer & katalog skill pendamping (`Remotion`, `Papercut Explainer`, `Motion Director`, `HyperFrames`, dan *Full Pack* opsional) agar siapa saja bisa langsung membuat video edukasi maupun showcase repo secara konsisten.

---

## Quickstart

### 1. Install the Custom Skills

```bash
npx skills add Weinssy/short-video-agent-kit
```

### 2. Install Companion Render Skills (Core or Full Pack)

**Windows (PowerShell):**
```powershell
.\scripts\install-skills.ps1           # Core: Remotion + Papercut + Motion Director + HyperFrames
.\scripts\install-skills.ps1 -Full     # Full Pack: + herk-edit-kit, Manim, Cartoon 3D, Shotcraft/Explainer
```

**macOS / Linux (Bash):**
```bash
bash scripts/install-skills.sh --core
bash scripts/install-skills.sh --full
```

See [SKILLS_CATALOG.md](SKILLS_CATALOG.md) for every individual skill and upstream repository link.

---

## What's Inside

```text
short-video-agent-kit/
├── skills/
│   ├── wein-story-script/       # 60 fps vertical script & storyboard writer (EN/ID, customizable handle)
│   ├── wein-story-render/       # 60 fps stickman + papercut Remotion renderer, VO sync & -14 LUFS guide
│   └── repo-showcase-video/     # GitHub repo -> 10-beat vertical showcase with live screenshot proof
├── starter-remotion/            # Minimal 1080x1920 @ 60 fps Remotion starter (WeinPaperKit + fps60 helpers)
├── scripts/
│   ├── install-skills.ps1       # PowerShell installer (--Core / -Full)
│   └── install-skills.sh        # Bash installer (--core / --full)
├── SKILLS_CATALOG.md            # Full curated catalog of custom & upstream video skills
└── LICENSE                      # MIT
```

---

## 60 fps Production Pipeline

1. **Write Script & Storyboard (`wein-story-script`)**
   - Uses a **3-layer hook** (`SAY`, `WRITE · CoverTitle`, `SHOW · Frame 0`), 60 fps frame estimates (`seconds × 60`), platform safe zones (leaving room on right & bottom 18–20% for TikTok/Reels/Shorts UI), and source citations.
   - Customizable creator handle (`@your.handle`, with `@wein.story` as a built-in example preset).
2. **Record / Generate VO**
   - Record or synthesize voiceover separately (ElevenLabs, Gemini TTS, Qwen3-TTS, or microphone) and export to `48 kHz` mono WAV.
3. **Render at Native 60 fps (`wein-story-render` + `starter-remotion/`)**
   - Uses FFmpeg `silencedetect` to snap scene transitions, visual triggers, and 2-line `WeinSubtitle` cues to real speech pauses.
   - Uses `src/shared/fps60.ts` (`useTime()`, `interpolateSec()`, `springAtSec()`, `sec()`) so animations stay true-to-life at 60 fps while `PaperBoil` holds a tactile 15 Hz stop-motion feel.
   - Normalizes final audio to `-14 LUFS` (`TP=-1.0`, `+faststart`) for crisp mobile playback.

### Run the Starter Template Locally

```bash
cd starter-remotion
npm install
npm run dev
```

---

## Credits & Upstream Ecosystem

This kit builds upon and curates incredible open-source skills from the community:
- [remotion-dev/skills](https://github.com/remotion-dev/skills)
- [0xS4N4TG/papercut-explainer](https://github.com/0xS4N4TG/papercut-explainer)
- [frankxai/awesome-motion-design-agent-skills](https://github.com/frankxai/awesome-motion-design-agent-skills)
- [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- [nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit)
- [Yusuke710/manim-skill](https://github.com/Yusuke710/manim-skill)
- [Vincentwei1021](https://github.com/Vincentwei1021) (`anything2explainer`, `video-shotcraft`, `video-talkcraft`)
- [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)

## License

MIT — see [LICENSE](LICENSE).
