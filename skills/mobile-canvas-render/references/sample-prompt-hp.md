# Prompt Siap Salin untuk Pengguna HP (Claude Web / Gemini Web)

Untuk hasil paling stabil dan akurat dari HP:
1. Upload file **[SKILL.md](../SKILL.md)** (dari folder `skills/mobile-canvas-render/SKILL.md`).
2. Upload file **rekaman suara `.mp3` / `.wav`** Anda (disarankan berdurasi **15–45 detik**).
3. Tempel teks naskah + prompt singkat di bawah ini agar sinkronisasi kata tidak meleset:

```text
Ikuti seluruh instruksi di file SKILL.md yang saya lampirkan untuk mengubah file audio VO ini menjadi video vertikal 1080x1920 MP4 siap download.

Identitas video:
- Header: [NAMA HEADER / KOSONGKAN]
- Footer: @[handle_kamu]
- Nuansa topik: [mis. Keuangan / Teknologi / Edukasi]

Teks naskah VO (untuk sinkronisasi kata presisi):
"[TEMPEL TEKS NARASI AUDIO DI SINI]"
```

> **Catatan Penting:**
> - Pastikan fitur **eksekusi kode / pembuatan file** di akun AI web Anda aktif. Jika Anda memakai chat web mode teks saja tanpa container eksekusi, AI hanya bisa memberi kode/storyboard-nya dan belum bisa mengekspor `.mp4` langsung.
> - Jika audio berdurasi lebih dari 45–60 detik, pertimbangkan membaginya atau memakai **Mode PC (`wein-story-render` + Remotion 60 fps)** supaya lebih cepat dan bebas batas waktu server web.
