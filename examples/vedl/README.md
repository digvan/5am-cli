<!-- Purpose: Runnable VEDL example gallery demonstrating cuts, animated zoom/pan, transitions, text/cards, J/L-cuts, voice cleanup, bilingual captions, look-ahead music ducking, timed SFX, per-clip/LUT/HSL color grading, and embedded Motion Studio 3D Gaussian Splats and transparent overlays. -->
# VEDL video editing: samples for `5am media edit`

Five self-contained, runnable VEDL scripts covering every major capability of
[`5am media edit`](https://5am.app/cli/docs/vedl) — from animated punch-ins,
transitions, lower thirds, and J/L-cuts to voice cleanup, stacked bilingual RTL/LTR
captions, look-ahead music ducking, timed SFX, 3D `.cube` LUT + HSL color grading, and
unified Motion Studio 3D Gaussian Splats + transparent overlays.

Every media file in [`media/`](media/) is self-contained and Apache 2.0 licensed, so
you can run `check`, `sheet`, `render --draft`, `render`, `measure`, and
`export-fcpxml` directly from this folder. Features introduced in CLI v1.9.0
(`zoom`/`zoom_end`, per-clip `grade`/`gain`, `warmth` and neutral-chroma `saturation`,
`audio_lead`/`audio_trail`, `audio`, `sfx`, stacked bilingual captions, `motion`, and
`.motion.json` `insert ... mode=overlay`) require CLI v1.9.0+ (plus the optional
runtime for Example 05's Motion compositions).

Looking for autonomous prompt-driven editing or offline camera LUT generation?
- **[Agentic Video & Sound Editing (`examples/agentic-video/`)](../agentic-video/README.md)** — `5am media edit agent`, multi-camera reference exposure matching, subject highlight protection, and `--contract` invariants
- **[Offline Auto Color Grading & LUTs (`examples/auto-lut/`)](../auto-lut/README.md)** — `5am media edit auto-lut` for Rec.709, Apple Log, Sony S-Log3, Canon Log 2, and `--input-profile log3g10`
- **[Offline Music Studio, Broadcast Ducking & Local Reels (`examples/music-and-reels/`)](../music-and-reels/README.md)** — `media generate music --engine local`, `media mix`, and `media reel --local --save-vedl`

## Capability map

| Example | Key VEDL operations demonstrated |
| --- | --- |
| [`01-cuts-zoom-transitions-text.vedl`](01-cuts-zoom-transitions-text.vedl) | `source`, `cut`, `clip`, `focus`/`focus_end` pan, `zoom`/`zoom_end` animated punch-in, `transition xfade`, `text` (`at`), `card lower_third` (`atsrc`), `card callout`, `fade in`/`out` |
| [`02-jcut-lcut-voice-captions.vedl`](02-jcut-lcut-voice-captions.vedl) | `clip` with `audio_lead` (J-cut) and `audio_trail` (L-cut), `audio ... role=ambience`, `still` Ken Burns (`motion=zoomout`), `voice clean=auto`, `captions style=clean` with stacked bilingual English/Persian RTL+LTR cues, `normalize` |
| [`03-music-sfx-sound-design.vedl`](03-music-sfx-sound-design.vedl) | `still` (`motion=zoom`), `transition fadeblack`, `music` with look-ahead voice ducking, timed `sfx` (`impact.wav`, `whoosh.wav` with `at`/`for`/`gain`/`fade_in`/`fade_out`), hand-written `caption` (`captions style=pop`, no transcript), `normalize` |
| [`04-grade-lut-hsl-color.vedl`](04-grade-lut-hsl-color.vedl) | Per-clip `grade="..."` and `gain=±dB` shot matching, document-wide primary `grade`, 3D LUT `grade lut "media/warm-film.cube" mix=0.8`, selective `grade hsl blues` and `grade hsl yellows`, `transition xfade`, `normalize` |
| [`05-motion-splat-overlay-master.vedl`](05-motion-splat-overlay-master.vedl) | Unified Motion + VEDL pipeline: live `clip` + transparent `.motion.json` `insert ... mode=overlay` + embedded 3D Gaussian Splat `motion "../motion/splat-waveform.motion.json"` + `audio_lead` J-cut + `sfx` + `music` + `normalize` |

## The edits

### 01. [`01-cuts-zoom-transitions-text.vedl`](01-cuts-zoom-transitions-text.vedl) — Cuts, animated zoom/pan, crossfade, titles & cards (10.1 s)

Cuts smoothly across Cam A with a continuous animated push-in (`zoom=1.0 zoom_end=1.32`)
and crop pan (`focus=0.5,0.5 focus_end=0.38,0.48`), joins into Cam B with a 0.5-second
`transition xfade`, layers a top `text` title, a broadcast `card lower_third`, and a
`card callout`, and finishes with edge fades. Passes `media edit measure --strict`
(303/303 frames, 0 checks).

![01-cuts-zoom-transitions-text animated preview](previews/01-cuts-zoom-transitions-text.webp)

![Contact sheet: 01-cuts-zoom-transitions-text](sheets/01-cuts-zoom-transitions-text.jpg)

```sh
5am media edit check 01-cuts-zoom-transitions-text.vedl
5am media edit sheet 01-cuts-zoom-transitions-text.vedl -o /tmp/01.jpg
5am media edit render 01-cuts-zoom-transitions-text.vedl -o /tmp/01.draft.mp4 --draft
5am media edit measure /tmp/01.draft.mp4 --doc 01-cuts-zoom-transitions-text.vedl --strict
```

### 02. [`02-jcut-lcut-voice-captions.vedl`](02-jcut-lcut-voice-captions.vedl) — J-cut, L-cut, room tone, voice cleanup & bilingual captions (12.8 s)

Opens on a muted Cam B reaction shot while Cam A's voice enters 1.2 seconds early via
`audio_lead=1.2` (J-cut), then carries Cam B's voice 0.9 seconds past the cut into the
closing studio still via `audio_trail=0.9` (L-cut). Layers a speech-free room-tone bed
on the non-ducking ambience bus (`audio ... role=ambience`), cleans each speaker
independently (`voice clean=auto`), masters to `-16 LUFS / -1.5 dBTP`, and burns
stacked bilingual English (LTR) + Persian (RTL) captions from
[`02-jcut-lcut-voice-captions.bilingual.json`](02-jcut-lcut-voice-captions.bilingual.json)
(an English-only [`02-jcut-lcut-voice-captions.srt`](02-jcut-lcut-voice-captions.srt) is
also provided for zero-flag auto-discovery). Passes `media edit measure --strict`
(384/384 frames, 0 checks).

![02-jcut-lcut-voice-captions animated preview](previews/02-jcut-lcut-voice-captions.webp)

![Contact sheet: 02-jcut-lcut-voice-captions](sheets/02-jcut-lcut-voice-captions.jpg)

```sh
# Render with stacked bilingual RTL/LTR captions
5am media edit render 02-jcut-lcut-voice-captions.vedl \
  --transcript 02-jcut-lcut-voice-captions.bilingual.json \
  --transcript-timeline output \
  -o /tmp/02.draft.mp4 --draft

# Verify frames, loudness, and burned caption presence
5am media edit measure /tmp/02.draft.mp4 \
  --doc 02-jcut-lcut-voice-captions.vedl \
  --transcript 02-jcut-lcut-voice-captions.bilingual.json \
  --transcript-timeline output --strict
```

### 03. [`03-music-sfx-sound-design.vedl`](03-music-sfx-sound-design.vedl) — Look-ahead music ducking, timed SFX & kinetic captions (10.1 s)

Opens on a Ken Burns `still` (`motion=zoom`) with a cinema sub-drop (`sfx "media/impact.wav"`),
cuts through `transition fadeblack 0.4` accented by stereo filtered-noise transition
whooshes (`sfx "media/whoosh.wav"`), mixes an offline-generated local studio music bed
(`media/bed.mp3`) with automatic look-ahead voice ducking, and burns hand-written
kinetic `captions style=pop` cues with no transcript file required. Passes
`media edit measure --strict` (303/303 frames, `-16.0 LUFS`, `-2.4 dBTP`, 0 checks).

![03-music-sfx-sound-design animated preview](previews/03-music-sfx-sound-design.webp)

![Contact sheet: 03-music-sfx-sound-design](sheets/03-music-sfx-sound-design.jpg)

```sh
5am media edit check 03-music-sfx-sound-design.vedl
5am media edit render 03-music-sfx-sound-design.vedl -o /tmp/03.draft.mp4 --draft
5am media edit measure /tmp/03.draft.mp4 --doc 03-music-sfx-sound-design.vedl --strict
```

### 04. [`04-grade-lut-hsl-color.vedl`](04-grade-lut-hsl-color.vedl) — Per-clip shot matching, 3D `.cube` LUT & HSL grading (8.4 s)

Demonstrates the full three-stage VEDL color pipeline: per-clip `grade="..."` and
`gain=` match the cooler, darker Cam B (`exposure=0.45,contrast=1.08,saturation=1.18,gamma=1.06`)
to the warmer Cam A before the `xfade` join; document-wide primary `grade` sets the
master contrast and saturation; `grade lut "media/warm-film.cube" mix=0.8` applies a
17×17×17 Rec.709 warm-cinema 3D LUT; and `grade hsl blues` / `grade hsl yellows` tune
individual color bands. Passes `media edit measure --strict` (252/252 frames,
`-15.8 LUFS`, `-2.5 dBTP`, 0 checks).

![04-grade-lut-hsl-color animated preview](previews/04-grade-lut-hsl-color.webp)

![Contact sheet: 04-grade-lut-hsl-color](sheets/04-grade-lut-hsl-color.jpg)

```sh
5am media edit check 04-grade-lut-hsl-color.vedl
5am media edit render 04-grade-lut-hsl-color.vedl -o /tmp/04.draft.mp4 --draft
5am media edit measure /tmp/04.draft.mp4 --doc 04-grade-lut-hsl-color.vedl --strict
```

### 05. [`05-motion-splat-overlay-master.vedl`](05-motion-splat-overlay-master.vedl) — Unified Motion 3D Gaussian Splat + transparent overlay + VEDL (15.8 s)

Combines live footage with declarative Motion Studio compositions directly on one VEDL
timeline: plays Cam A under a transparent ProRes 4444 Motion insert
(`insert "media/overlay-callout.motion.json" at 0.1 for 6.0 mode=overlay`), cuts
directly into the 13,982-splat 3D audio waveform composition
(`motion "../motion/splat-waveform.motion.json" for 6 frame=fill audio=mute`, cached by
deep SHA-256 content hash across the `.motion.json` and its `.spz` splat), leads Cam B's
voice out of the 3D graphic via `audio_lead=0.8`, and finishes with timed SFX,
look-ahead documentary music, and `-16 LUFS / -1.5 dBTP` loudness mastering.

![05-motion-splat-overlay-master animated preview](previews/05-motion-splat-overlay-master.webp)

![Contact sheet: 05-motion-splat-overlay-master](sheets/05-motion-splat-overlay-master.jpg)

*(Note: free `5am media edit sheet` pre-renders referenced `.motion.json` compositions
in free draft mode for 0 credits; paid `5am media edit render` exports clean unmarked
frames as shown in the animated preview above, caching each composition by deep content
hash so subsequent renders pay 0 extra Motion credits.)*

```sh
# Validate instantaneously without invoking Chrome or Skia
5am media edit check 05-motion-splat-overlay-master.vedl

# Preview combined export pricing (50 VEDL + 20 per uncached Motion composition)
5am media edit render 05-motion-splat-overlay-master.vedl -o /tmp/05.mp4 --dry-run
5am media edit export-fcpxml 05-motion-splat-overlay-master.vedl -o /tmp/05.fcpxml --dry-run

# Free marked draft (0 credits)
5am media edit render 05-motion-splat-overlay-master.vedl -o /tmp/05.draft.mp4 --draft
```

## Included sample media ([`media/`](media/))

| File | Description |
| --- | --- |
| [`interview-a.mp4`](media/interview-a.mp4) | 1280×720 30 fps warm-studio clip (6.96 s) with spoken dialogue |
| [`interview-b.mp4`](media/interview-b.mp4) | 1280×720 30 fps cool/darker studio clip (7.08 s) with spoken dialogue (deliberately darker to demonstrate per-clip shot matching) |
| [`photo-studio.jpg`](media/photo-studio.jpg) | 1280×720 architectural studio still for Ken Burns `still` scenes |
| [`bed.mp3`](media/bed.mp3) | 16 s offline local studio music bed (`5am media generate music --engine local --style melodic-house --seed 42 --synth`) |
| [`whoosh.wav`](media/whoosh.wav) | 0.9 s stereo filtered-noise transition whoosh (48 kHz PCM16) |
| [`impact.wav`](media/impact.wav) | 0.75 s cinema sub-drop impact SFX (48 kHz PCM16) |
| [`room-tone.wav`](media/room-tone.wav) | 6.0 s speech-free low-level studio room ambience (48 kHz PCM16) |
| [`warm-film.cube`](media/warm-film.cube) | 17×17×17 Rec.709 3D cinema look LUT |
| [`overlay-callout.motion.json`](media/overlay-callout.motion.json) | 6 s transparent Motion Studio badge (`transparent: true`, `profile: "insert"`, `lottie` `pulse-ring` + `mono` pill) |

## Rebuild the sheets and previews

Contact sheets and `--draft` renders are free. Unmarked MP4 exports cost 50 AI credits
per VEDL edit (plus 20 AI credits per uncached `.motion.json` composition in Example 05):

```sh
# Use img2webp with -kmin 1 -kmax 1 (independent keyframes) so smooth fades and
# dark-to-dark crossfades never accumulate lossy delta-frame ghosting.
for f in 01-cuts-zoom-transitions-text 03-music-sfx-sound-design \
         04-grade-lut-hsl-color 05-motion-splat-overlay-master; do
  5am media edit sheet "$f.vedl" -o "sheets/$f.jpg" --overwrite
  5am media edit render "$f.vedl" -o "/tmp/$f.mp4"
  rm -rf "/tmp/$f-frames" && mkdir -p "/tmp/$f-frames"
  ffmpeg -y -i "/tmp/$f.mp4" -an \
    -vf "fps=12,scale='if(gt(iw,ih),-2,360)':'if(gt(iw,ih),360,-2)':flags=lanczos" "/tmp/$f-frames/f%04d.png"
  img2webp -loop 0 -d 83 -kmin 1 -kmax 1 -lossy -q 82 -m 4 /tmp/"$f"-frames/f*.png -o "previews/$f.webp"
done

# Example 02 with stacked bilingual captions:
5am media edit sheet 02-jcut-lcut-voice-captions.vedl \
  --transcript 02-jcut-lcut-voice-captions.bilingual.json --transcript-timeline output \
  -o sheets/02-jcut-lcut-voice-captions.jpg --overwrite
5am media edit render 02-jcut-lcut-voice-captions.vedl \
  --transcript 02-jcut-lcut-voice-captions.bilingual.json --transcript-timeline output \
  -o /tmp/02-jcut-lcut-voice-captions.mp4
rm -rf /tmp/02-frames && mkdir -p /tmp/02-frames
ffmpeg -y -i /tmp/02-jcut-lcut-voice-captions.mp4 -an \
  -vf "fps=12,scale='if(gt(iw,ih),-2,360)':'if(gt(iw,ih),360,-2)':flags=lanczos" /tmp/02-frames/f%04d.png
img2webp -loop 0 -d 83 -kmin 1 -kmax 1 -lossy -q 80 -m 4 /tmp/02-frames/f*.png -o previews/02-jcut-lcut-voice-captions.webp
```

## License

All VEDL scripts, sample media, LUTs, captions, overlays, contact sheets, animated
previews, and this guide are provided under the repository's Apache 2.0 license.
