<!-- Purpose: Runnable offline examples for local Music Studio generation (`5am media generate music --engine local`), look-ahead broadcast music ducking (`5am media mix`), and offline local short-form reels (`5am media reel --local`). -->
# Offline Music Studio, Broadcast Ducking & Local Reels

Three major local-first workflows in the `5am` CLI that run **completely offline** with zero AI credits and no login (once the optional runtime is installed with `5am update --runtime-only`):

1. **`5am media generate music --engine local`** — Composes mastered instrumental tracks locally (`melodic-house`, `jazz`, `hiphop`, `classical-piano`, `classical-guitar`, etc.) with optional `--match-audio <ref>` key/BPM extraction and `--synth` for zero-download pure synthesis.
2. **`5am media mix`** — Broadcast-grade voice + music mixer with look-ahead speech VAD ducking and a 250 Hz–4 kHz speech-band EQ pocket (`podcast`, `documentary`, `promo`, `ambient`).
3. **`5am media reel --local`** — Assembles a folder or list of local clips and photos into a paced short-form reel (9:16, 1:1, or 16:9) with optional opening title, captions, local music, and a portable `--save-vedl` script.

## 1. Local Music Studio (`5am media generate music --engine local`)

Generate a 12-second mastered loop with explicit BPM, key, and deterministic `--seed` (pass `--synth` to synthesize purely offline without downloading studio sample packs, or omit `--synth` once `~/.5am/studio-samples/` is populated for real studio recordings):

```sh
# Pure-synth offline electronic bed (0 credits, 0 downloads)
5am media generate music "warm focused ambient electronic pulse for a product walkthrough" \
  --engine local --synth --style melodic-house \
  --duration 12 --bpm 118 --key "A minor" --seed 42 \
  -o /tmp/studio-bed.wav

# Solo fingerstyle acoustic guitar (from CLI v1.8.111; default 88 BPM)
5am media generate music "intimate solo acoustic guitar underscoring a founder story" \
  --engine local --synth --style classical-guitar \
  --duration 15 --seed 7 \
  -o /tmp/guitar-bed.wav

# Analyze a reference track locally and lock key + BPM automatically
5am media generate music "matching upbeat documentary underscore" \
  --engine local --synth --match-audio ../vedl/media/bed.mp3 \
  --duration 12 --seed 42 \
  -o /tmp/matched-bed.wav
```

Full music engine documentation (studio sample packs, wind/horn prompt cues, EBU R128 mastering, and Lyria fallback): [Music Generation Guide](https://5am.app/cli/docs/music).

## 2. Broadcast Music Ducking (`5am media mix`)

Stage a music bed under spoken dialogue using look-ahead VAD ducking (`--duck-mode lookahead`, default) so the music dips cleanly *before* each sentence and opens a speech-band EQ pocket:

```sh
5am media mix \
  --voice ../motion/splat-generate/voice-sample.wav \
  --music /tmp/studio-bed.wav \
  --style podcast \
  --output /tmp/broadcast-mix.wav
```

*(Signed-out runs append a short spoken "Powered by 5AM" tag at the end; `5am login` removes it for free.)*

## 3. Offline Local Reels (`5am media reel --local`)

Assemble real clips and photos ([`footage/`](footage/): three coffee roastery videos + three editorial stills) into a vertical 9:16 draft reel with automatic crossfades, opening title, timed captions, music bed, and a saved portable `.vedl` script:

- **Saved script:** [`studio-reel.vedl`](studio-reel.vedl) (generated directly by **CLI v1.9.0** `5am media reel --local --save-vedl`)
- **Preview & contact sheet:** rendered directly from `studio-reel.vedl`

![Offline local reel animated preview](previews/studio-reel.webp)

![Offline local reel contact sheet](sheets/studio-reel.jpg)

Run it from `examples/music-and-reels/`:

```sh
# Build a fresh 12s 9:16 offline reel directly from the included footage/ clips + photos
5am media reel --local \
  footage/01-latte-pour.mp4 \
  footage/02-roaster-drum.mp4 \
  footage/03-pourover-brew.mp4 \
  footage/04-storefront.jpg \
  footage/05-window-table.jpg \
  --duration 12 --aspect 9:16 \
  --title "Otterbloom Coffee" \
  --caption "Small-batch roasted every morning" \
  --caption "Offline local reel — zero credits" \
  --captions-style bold \
  --music ../vedl/media/bed.mp3 \
  --save-vedl /tmp/studio-reel.vedl \
  -o /tmp/studio-reel.mp4

# Preview the plan for an entire folder without rendering
5am media reel --local --folder ./footage --duration 12 --dry-run -o /tmp/preview.mp4

# Check or re-render the committed studio-reel.vedl directly
5am media edit check studio-reel.vedl
5am media edit render studio-reel.vedl --aspect 9:16 --draft -o /tmp/studio-reel.draft.mp4
```

Full reference: [Offline Local Reels](https://5am.app/cli/docs/ai-video-clip#offline-local-reels-media-reel---local) and [Automatic Music Ducking](https://5am.app/cli/docs/ai-video-clip#automatic-music-ducking-media-mix).
