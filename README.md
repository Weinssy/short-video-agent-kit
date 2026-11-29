# Short Video Agent Kit

An agent-ready skill pack, **Dual-Track production kit (Phone/AI Web + Desktop Remotion 60 fps)**, and curated skill installer for producing high-craft **9:16 vertical short-form videos** (`1080×1920`) for TikTok, Instagram Reels, and YouTube Shorts.

> **Ringkasan Bahasa Indonesia:**  
> Repo ini sekarang mendukung **2 jalur produksi**:
> 1. **Mode HP / AI Web (`mobile-canvas-render`):** Cukup dari HP lewat browser/aplikasi **Claude Web** atau **Gemini** (yang mengaktifkan *code execution / file creation*) — upload 1 file [`skills/mobile-canvas-render/SKILL.md`](skills/mobile-canvas-render/SKILL.md) + rekaman suara `.mp3`/`.wav` (+ teks naskah) untuk langsung merender MP4 `1080×1920 @ 30 fps` tanpa install Node.js/Remotion.
> 2. **Mode PC / Coding Agent (`wein-story-script`, `wein-story-render`, `repo-showcase-video` + `starter-remotion/`):** Produksi **60 fps** penuh dengan komponen React Remotion, sinkronisasi jeda VO `ffmpeg silencedetect`, dan normalisasi audio `-14 LUFS`.

---

## Choose Your Workflow

| Track | Best For | Requirements | Output |
|---|---|---|---|
| **Mobile / AI Web (`mobile-canvas-render`)** | Creators with **phone only** (no laptop) | AI Web chat with **code execution + file creation** enabled + `.mp3`/`.wav` (+ transcript text) | `1080×1920` @ `30 fps` MP4 (HTML Canvas/SVG or Pillow + FFmpeg SFX, no BGM) |
| **Desktop / Agent (`wein-story-*` & `repo-showcase-video`)** | Creators using local PC + coding agents (Antigravity, Claude Code, Codex, Cursor) | Node.js 20+, `ffmpeg` + `ffprobe`, `starter-remotion/` | `1080×1920` @ `60 fps` Remotion MP4 normalized to `-14 LUFS` |

> **Honest Note for Phone/Web Users:**  
> Rendering an actual `.mp4` inside web AI requires a session with a working code-execution sandbox (not plain text-only chat). Keep clips around **15–45 seconds** (`30 fps`) and paste your script text alongside the `.mp3` so word timing stays locked without needing external cloud APIs.

---

## Quickstart

### Option A — Use from Your Phone (Zero Setup)

1. Download or copy [`skills/mobile-canvas-render/SKILL.md`](skills/mobile-canvas-render/SKILL.md).
2. Open your AI web chat (**Claude Web** with Code Execution / File Creation enabled, or **Gemini** agent/task container).
3. Attach **`SKILL.md`** + your **`.mp3` / `.wav` voiceover**, paste your script using [`sample-prompt-hp.md`](skills/mobile-canvas-render/references/sample-prompt-hp.md), and download the rendered `.mp4`.

### Option B — Install Skills for Local Coding Agents

```bash
# Project-local install
npx skills add Weinssy/short-video-agent-kit

# Global install across all detected/supported agents
npx skills add Weinssy/short-video-agent-kit -g -a "*" -y
```

**Install Companion Render Skills (Windows PowerShell):**
```powershell
.\scripts\install-skills.ps1                 # Core: Remotion + Papercut + Motion Director + HyperFrames
.\scripts\install-skills.ps1 -Full           # Full Pack: + herk-edit-kit, Manim, Cartoon 3D, Shotcraft/Explainer
.\scripts\install-skills.ps1 -Global         # Install globally across all supported agents (-g -a *)
```

**macOS / Linux (Bash):**
```bash
bash scripts/install-skills.sh --core
bash scripts/install-skills.sh --full
bash scripts/install-skills.sh --core --global
```

See [SKILLS_CATALOG.md](SKILLS_CATALOG.md) for every individual skill and upstream repository link.

---

## What's Inside

```text
short-video-agent-kit/
├── skills/
│   ├── mobile-canvas-render/    # Phone / AI-Web 30 fps zero-CDN Canvas/SVG + FFmpeg MP4 skill
│   ├── wein-story-script/       # 60 fps vertical script & storyboard writer (EN/ID, customizable handle)
│   ├── wein-story-render/       # 60 fps stickman + papercut Remotion renderer, VO sync & -14 LUFS guide
│   └── repo-showcase-video/     # GitHub repo -> 10-beat vertical showcase with live screenshot proof
├── starter-remotion/            # Minimal 1080x1920 @ 60 fps Remotion starter (WeinPaperKit + fps60 helpers)
├── scripts/
│   ├── install-skills.ps1       # PowerShell installer (-Full / -Global)
│   └── install-skills.sh        # Bash installer (--core / --full / --global)
├── SKILLS_CATALOG.md            # Full curated catalog of custom & upstream video skills
└── LICENSE                      # MIT
```

---

## 60 fps Desktop Pipeline

1. **Write Script & Storyboard (`wein-story-script`)**
   - Uses a **3-layer hook** (`SAY`, `WRITE · CoverTitle`, `SHOW · Frame 0`), 60 fps frame estimates (`seconds × 60`), platform safe zones (leaving room on right & bottom 18–20% for TikTok/Reels/Shorts UI), and source citations.
   - Customizable creator handle (`@your.handle`, with `@wein.story` as a built-in example preset).
2. **Record / Generate VO**
   - Record or synthesize voiceover separately (ElevenLabs, Gemini TTS, Qwen3-TTS, Edge TTS, or microphone) and export to `48 kHz` mono WAV.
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

This kit builds upon and curates open-source skills from the community:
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
