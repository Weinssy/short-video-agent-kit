# Audio Sync, Foley SFX & Loudness Guide

## 1. Convert VO to 48 kHz Mono WAV & Detect Pauses

```bash
ffmpeg -y -i input-vo.mp3 -ar 48000 -ac 1 public/audio/episode-vo.wav
ffmpeg -i public/audio/episode-vo.wav -af silencedetect=noise=-34dB:d=0.18 -f null -
```

Map each spoken sentence/clause from `silence_end` → next `silence_start` to build:
- `SCENES` boundaries (`secRange(startSec, endSec)`)
- `SUBTITLES` cues (`startSec`, `endSec`, max 2 lines, `highlight` word)
- `SFX` cues (`sfxAtSec(id, file, triggerSec, volume)`)

## 2. Clean Accidental TTS Artifacts (If Any)

If a TTS read an unintended table header/frame number between `T1` and `T2`:

```bash
ffmpeg -y -i raw-vo.mp3 \
  -filter_complex "[0:a]atrim=0:T1,asetpts=PTS-STARTPTS[a];[0:a]atrim=T2,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.04:c1=tri:c2=tri[out]" \
  -map "[out]" -ar 48000 -ac 1 public/audio/episode-vo.wav
```

## 3. Mixing Balance in Remotion

- **Voiceover**: `volume={1.0}`
- **Ambient music bed**: `volume` ducked to `0.12–0.14` under speech, smooth fade-in (`0.5s`) and fade-out (`1.2s`).
- **Tactile SFX** (`pop`, `click`, `ping`, `whoosh`, `chime`): `volume` `0.24–0.34`, placed strictly on key visual triggers so VO remains crisp and dominant.

## 4. Final Broadcast Loudness Normalization

```bash
ffmpeg -y -i out/episode-raw.mp4 \
  -c:v copy \
  -af "loudnorm=I=-14:TP=-1.0:LRA=7" \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart \
  out/episode-final.mp4
```

Verify output streams and peak levels:

```bash
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,codec_type,width,height,r_frame_rate,sample_rate,channels -of compact out/episode-final.mp4
ffmpeg -i out/episode-final.mp4 -af volumedetect -f null -
```
