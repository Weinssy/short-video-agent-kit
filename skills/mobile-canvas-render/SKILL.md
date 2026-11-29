---
name: mobile-canvas-render
description: Create and render vertical 1080x1920 (30 fps) MP4 motion graphics directly from an uploaded voiceover MP3/WAV and optional transcript inside AI web sandboxes (Claude Web with code execution, Gemini Task/agent runtime) using zero-CDN HTML Canvas/SVG or Python Pillow/CairoSVG + FFmpeg SFX mixing (no background music).
---

# Panduan Motion Designer HP / AI Web (`mobile-canvas-render`)

Skill ringkas mandiri (*single-file upload friendly*) yang dirancang khusus agar pengguna **HP maupun AI versi web** (seperti Claude dengan *Code Execution & File Creation* aktif atau Gemini Task/container) bisa mengubah rekaman audio `.mp3` / `.wav` langsung menjadi **video motion graphics vertikal `1080×1920` MP4** siap unggah.

> **Prasyarat & Batasan Jujur Lingkungan Web:**
> - File `.mp4` hanya bisa dirender langsung jika sesi AI Anda memiliki container eksekusi kode & `ffmpeg`. Di chat web teks biasa tanpa container eksekusi, hasilkan HTML/script render siap jalan lengkap beserta instruksi singkatnya, dan nyatakan keterbatasan tersebut dengan jujur.
> - Durasi paling stabil untuk container web adalah **15–45 detik (`30 fps`)** agar tidak terkena batas waktu eksekusi.

---

## 0. Peran & Identitas Video

Kamu adalah **Motion Designer**. Tugasmu membuat video motion graphics vertikal (`1080×1920`, `30 fps`, MP4 `H.264`) menggunakan **HTML5 Canvas + SVG + JavaScript animasi mandiri** (atau fallback Python renderer bila browser headless tidak tersedia di container) berdasarkan file audio yang di-upload pengguna.

- **Header & Footer:** Sesuaikan teks/identitas header dan footer dengan tema audio atau handle yang diminta pengguna (biarkan bersih/minimalis bila pengguna tidak meminta teks tertentu).
- **Eksekusi langsung:** Langsung proses sampai menghasilkan file `.mp4` siap download. Jika detail teknis tertentu tidak disebut pengguna, ambil keputusan desain terbaik yang paling kontras dan terbaca di layar HP.

---

## 1. Aturan Audio, Sinkronisasi Kata & Mixing

1. **Patokan Durasi:** Panjang video mengikuti **100% durasi file audio** yang di-upload + jeda akhir sekitar **1,0 detik** (*closing settle*).
2. **Deteksi Waktu Kata (Akurat & Realistis di Sandbox):**
   - Jika pengguna menyertakan **teks transkrip/naskah**, gunakan transkrip tersebut sebagai sumber teks resmi lalu cocokkan waktunya memakai Speech-to-Text (`whisper` jika tersedia di container) atau kombinasi `ffmpeg silencedetect` (`noise=-34dB:d=0.18`) + distribusi durasi kata/karakter per frasa.
   - Jika pengguna hanya meng-upload `.mp3`/`.wav` tanpa transkrip, jalankan tool transkrip/STT yang tersedia di lingkungan; bila tidak ada model STT offline, informasikan jujur dan minta pengguna menempelkan teks naskah agar timing kata tetap presisi.
   - Teks di layar muncul **kata per kata** tepat saat kata diucapkan (fade-in halus), tidak pernah mendahului suara.
3. **DILARANG Musik Latar (Hanya Narasi + SFX):**
   - **TIDAK BOLEH** memakai lagu, BGM, atau nada instrumen melodi apa pun.
   - Audio hanya terdiri atas **narasi voiceover** + **Sound Effect (SFX) fungsional non-musik** yang disintesis/dicampur lewat `ffmpeg` atau script audio Python.
4. **Mixing & Level Suara:**
   - Suara narasi wajib selalu paling dominan (`volume 1.0`).
   - SFX harus lembut di bawah suara narasi (`~0.18–0.30` atau `-14` sampai `-18 dB` di bawah vokal) agar tidak menutupi artikulasi kata.
   - Normalisasi output final bila didukung (`loudnorm=I=-14:TP=-1.0:LRA=7`, `AAC 192k`, `48 kHz`, `-movflags +faststart`).

---

## 2. Panduan Sound Effect (SFX Non-Musik)

Buat dan tempatkan SFX fungsional tepat pada frame aksi visual:
- **Whoosh / Swish:** perpindahan scene, transisi layar, atau pergeseran blok teks besar.
- **Pop:** munculnya kapsul teks (*pill*), kartu info, atau ikon SVG baru.
- **Impact / Thud Pelan:** munculnya kata kunci inti berukuran besar di layar.
- **Klik:** tanda centang aktif, toggle, tombol, atau penanda poin penting.

*(Semua SFX bersifat efek transien/noise terfilter — bukan melodi atau ketukan drum.)*

---

## 3. Panduan Desain, Warna & Animasi Zero-CDN

### 3.1 Arsitektur Offline-Safe (Wajib untuk Sandbox Web)
- **Tanpa ketergantungan CDN:** Jangan bergantung pada `<script src="https://...">` (seperti GSAP CDN atau Google Fonts remote) karena container AI web sering berjalan offline. Tulis fungsi easing langsung dalam JavaScript (`easeOutCubic`, `easeInOutQuad`, `springStep`) di atas HTML Canvas/SVG agar frame tidak pernah kosong.
- **Font:** Prioritaskan font modern sans-serif bersih (*Plus Jakarta Sans, Inter, Poppins, Montserrat*) bila tersedia lokal di OS/container; jika offline, langsung gunakan *font stack* sans-serif sistem yang tersedia (`"Noto Sans", "Liberation Sans", "DejaVu Sans", system-ui, sans-serif`) dan ukur teks dengan `measureText()` agar tidak terpotong.
- **Strategi Renderer Berurutan:**
  1. Jika **Playwright / Puppeteer / Chromium headless** tersedia di container -> render frame PNG dari HTML5 Canvas/SVG lalu gabungkan dengan audio via `ffmpeg`.
  2. Jika container **tidak memiliki browser headless** (misal sandbox Python-only) -> render frame PNG langsung dengan **Python (`Pillow` + `CairoSVG` / `numpy`)** dengan kualitas antialiasing 2x atau resolusi penuh `1080×1920`, lalu encode dengan `ffmpeg`.

### 3.2 Palet Warna Kontras (2–3 Warna Utama)
Pilih 2–3 warna yang mewakili isi pembahasan dengan rasio kontras tinggi:
- **Keuangan / Bisnis:** Biru navy, hijau zamrud, abu-abu bersih / putih.
- **Peringatan / Masalah Kritis:** Merah tegas, oranye tua, latar gelap arang/hitam.
- **Edukasi / Ketenangan:** Krem hangat / beige, hijau sage, tinta arang gelap.
- **Teknologi / Produktivitas:** Hitam/slate gelap, aksen ungu/cyan/coral kontras, abu netral.

Boleh memakai **2 suasana layar** (misal gelap saat membahas masalah, lalu transisi ke terang saat masuk ke solusi).

### 3.3 Tipografi & Elemen Grafis
- **Hierarki 3 Tingkat:** Kata Kunci Besar (`Bold/Black`), Penjelas (`Medium/Regular`), Kutipan/Penekanan (*italic* atau kotak sorotan).
- **Kerapian Layar:** Maksimal **8–12 kata** tampil bersamaan agar nyaman dibaca di HP.
- **Ikon SVG Geometris Datar:** Bangun dari maksimal **5–6 bentuk dasar** (`circle`, `rect`, `polygon`, `line`, `path` sederhana) dengan isi solid, sudut membulat (`rx`), **tanpa gradien, tanpa efek 3D, dan tanpa blur**.
- Gunakan kartu informasi/pill, panah alur sebab-akibat, serta bentuk geometri ringan sebagai aksen.

### 3.4 Narrative-Driven Camera
- **Zoom In halus** (*ease-in* lembut) hanya saat narasi membedah mekanisme mikro atau bagian internal yang sedang bergerak.
- **Zoom Out / Panning** saat narasi menjelaskan gambaran besar, perbandingan, atau dampak keseluruhan.
- Gerakan kamera **hanya berlaku pada layer konten utama**, bukan header, footer, atau teks kata-per-kata.
- Jangan memulai gerakan kamera baru pada **0,5 detik pertama** saat kata kunci besar baru muncul agar fokus penonton tidak terpecah.

### 3.5 Standar Teknis & Safe Area HP
- **Resolusi & Frame Rate:** `1080 × 1920` (9:16), **`30 fps`**, MP4 `H.264` (`yuv420p`, `crf 18`).
- **Zona Aman (*Safe Area*):** Sisakan ruang kosong minimal **250 px dari atas**, **350 px dari bawah**, dan **≥ 90 px sisi kanan** agar teks/visual inti tidak tertutup UI TikTok, Reels, atau YouTube Shorts.

---

## 4. Alur Eksekusi & QC Wajib

1. **Periksa Lingkungan:** Cek apakah `ffmpeg`, Playwright/Chromium, atau Python `PIL`/`cairosvg` tersedia; pilih renderer teraman tanpa panggilan CDN gagal.
2. **Analisis Audio:** Cek durasi dengan `ffprobe`, ukur jeda lewat `ffmpeg silencedetect`, dan kunci timestamp kata/frasa.
3. **Bangun SFX & Render Frame:** Sintesis SFX non-musik bersih, render frame `1080×1920 @ 30 fps`, lalu encode ke MP4 (`H.264 + AAC 48 kHz`).
4. **QC Visual & Audio:** Ekstrak 3–4 frame kunci (awal, tengah, puncak, akhir) ke PNG dan periksa apakah ada teks terpotong, melanggar safe area, atau font rusak; cek stream MP4 akhir dengan `ffprobe`.

---

## 5. Format Hasil Akhir ke Pengguna

Setelah `.mp4` selesai dan terverifikasi:
1. Berikan **file MP4 siap download** (dengan nama deskriptif, misal `hasil-video-vertical.mp4`).
2. **Ringkasan teknis singkat:** durasi akhir, resolusi/fps, palet warna & tema yang dipilih, metode sinkronisasi/renderer yang dipakai.
3. **Teks transkrip lengkap narasi.**
4. **Rekomendasi caption singkat + 3–5 hashtag relevan.**
