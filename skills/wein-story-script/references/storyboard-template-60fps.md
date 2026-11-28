# 60 fps Vertical Storyboard Template

Use this exact structure when delivering a script to be rendered by `wein-story-render`:

```markdown
# @your.handle — <Topic Question?>

**Format** 9:16 · 1080 × 1920 · 60 fps · <NN> detik · <NN * 60> frame  
**Gaya / Style** Stickman faceless & papercut diorama  
**Palet / Palette** <Cream paper, charcoal ink, + 1-2 semantic accent colors>

## Hook Tiga Lapis / Three-Layer Hook

- **SAY** “<0–4s spoken hook line>”
- **WRITE · CoverTitle** `<2–4 WORD ALL-CAPS TITLE>`
- **SHOW · Frame 0** <Action already happening at frame 0>

## Storyboard (60 fps)

| Detik | Frame [awal, akhir) | VO / WeinSubtitle | Label Layar | Aksi Visual & Kata Pemicu |
|---|---|---|---|---|
| 00–04 | 0–240 | <Hook VO> | `<COVER TITLE>` | <Action triggered on specific spoken words> |
| 04–10 | 240–600 | <Setup VO> | `<Label 1>` | <Continuous 60fps transition/motion> |
| 10–18 | 600–1080 | <Mechanism 1 VO> | `<Label 2>` | <Visual comparison / schematic diagram> |
| 18–25 | 1080–1500 | <Mechanism 2 VO> | `<Label 3>` | <Second factor or limit> |
| 25–31 | 1500–1860 | <Nuance / Proof VO> | `<Label 4>` | <Side-by-side comparison or real-world context> |
| 31–38 | 1860–2280 | <Experiment + Question VO> | `<CLOSING PROMPT>` | <Stickman action + ClosingQuestionCard + @your.handle> |

## Layer Render & Sorotan Subtitle

- **Layers**: <Background, Prop A, Prop B, Arrows/Waves (distinct colors per concept), Stickman, Labels, WeinSubtitle>
- **Sorot di `WeinSubtitle`**: `<keyword 1>`, `<keyword 2>`, `<keyword 3>`

## Catatan Fakta & Uji

- <Clarify what is schematic/illustrative without fake scale/numbers>
- **Sumber**: [<Source Title>](https://...)
```
