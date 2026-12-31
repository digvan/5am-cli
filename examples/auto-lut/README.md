<!-- Purpose: Runnable offline auto color grading and 3D LUT examples for `5am media edit auto-lut` covering tagged Rec.709, explicit REDWideGamutRGB/Log3G10, Apple Log ProRes, Sony XAVC S-Log3, and Canon EOS C50 Canon Log 2. -->
# Offline Auto Color Grading & LUTs (`5am media edit auto-lut`)

From CLI **v1.9.0**, `5am media edit auto-lut` samples 11 evenly spaced frames offline with FFmpeg (0 AI credits, no login, no upload, no Python/FFprobe required) and writes a shot-specific creative 33³ `.cube` LUT (`look-709.cube`), `measurements.json`, and a ready-to-render `grade.vedl` into a new output directory. For supported camera Log inputs, it also exports 65³ base and combined `.cube` LUTs for external editors.

Every sample in this folder was generated directly with the released **CLI v1.9.0** binary and runs offline with `check`, `sheet`, and `render --draft`.

## Example 1: REDWideGamutRGB / Log3G10 (`--input-profile log3g10`)

When a full-range 10-bit HEVC MOV/MP4 export (`yuv420p10le` or `yuv422p10le`, Rec.709 YUV matrix, unspecified transfer and primaries) is known to be REDWideGamutRGB / Log3G10, pass `--input-profile log3g10` explicitly. The CLI never guesses camera profiles from filenames or directories.

- **Input:** [`log3g10-shot.mov`](log3g10-shot.mov) (3.0 s, 10-bit full-range HEVC, untagged transfer/primaries)
- **Generated edit:** [`log3g10-grade/grade.vedl`](log3g10-grade/grade.vedl) — preserves `source "../log3g10-shot.mov" profile=log3g10` so VEDL runs the Log3G10 → Rec.709 camera transform automatically *before* applying `grade lut "look-709.cube" mix=1`
- **Generated look & stats:** [`log3g10-grade/look-709.cube`](log3g10-grade/look-709.cube) (33³ creative LUT with automatic midtone cast balance `balance_r` / `balance_b`) and [`log3g10-grade/measurements.json`](log3g10-grade/measurements.json)

![Before and after: Raw Log3G10 vs profile=log3g10 + auto-lut](sheets/log3g10-before-after.jpg)

![Log3G10 graded preview](previews/log3g10-graded.webp)

Run it yourself from `examples/auto-lut/`:

```sh
# 1. Regenerate the full bundle (writes 33³ look-709.cube plus 65³ external-editor LUTs)
5am media edit auto-lut log3g10-shot.mov --input-profile log3g10 -o /tmp/log3g10-fresh

# 2. Check and render the committed portable edit directly (0 credits, offline)
5am media edit check log3g10-grade/grade.vedl
5am media edit render log3g10-grade/grade.vedl --draft -o /tmp/log3g10.draft.mp4

# 3. For a subtler look, lower mix=1 to mix=0.7 in grade.vedl and re-render
```

*(The two 65³ external-editor LUTs — `log3g10-rwg-to-base-709.cube` and `log3g10-rwg-to-graded-709.cube`, ~8 MB each — are omitted from git to keep the repository lightweight; Step 1 above regenerates both locally in ~1 second.)*

## Example 2: Tagged Limited-Range Rec.709 (`bt709`)

On display-referred Rec.709 footage, `auto-lut` preserves encoded black (`keep_black: true`) and checks P90 alongside P50 and P99 so a small white title or logo alone cannot trigger a broad exposure pull-down.

- **Input:** [`rec709-shot.mp4`](rec709-shot.mp4) (3.0 s, tagged limited-range `bt709/bt709/bt709`)
- **Generated edit:** [`rec709-grade/grade.vedl`](rec709-grade/grade.vedl)
- **Generated look & stats:** [`rec709-grade/look-709.cube`](rec709-grade/look-709.cube) and [`rec709-grade/measurements.json`](rec709-grade/measurements.json)

![Before and after: Original Rec.709 vs 5am media edit auto-lut](sheets/rec709-before-after.jpg)

![Rec.709 graded preview](previews/rec709-graded.webp)

```sh
5am media edit auto-lut rec709-shot.mp4 -o /tmp/rec709-fresh
5am media edit check rec709-grade/grade.vedl
5am media edit render rec709-grade/grade.vedl --draft -o /tmp/rec709.draft.mp4
```

## Supported Camera & Color Profiles (CLI v1.9.0)

| Source Profile | Detection / Flag | Required Stream Metadata | External-Editor 65³ LUT Prefix |
| --- | --- | --- | --- |
| **Rec.709 SDR** | Automatic | Limited-range (`tv`) `bt709/bt709/bt709` MOV or MP4 | *(none — 33³ `look-709.cube` only)* |
| **Apple Log** | Automatic (QuickTime `logs` sample entry) | Original ProRes MOV with `com.apple.rec2020.apple-log` and limited-range `bt2020nc`/`bt2020` | `apple-log-to-{base,graded}-709.cube` |
| **Sony XAVC S-Log3** | Automatic (top-level `XAVC` + `nrtm` XML metadata) | Full-range (`pc`) 10-bit 4:2:2 AVC MP4 confirming `s-log3`, `s-gamut3`, `rec709` (excludes `S-Gamut3.Cine`) | `s-log3-s-gamut3-to-{base,graded}-709.cube` |
| **Canon EOS C50 Log 2** *(experimental)* | Automatic (MXF KLV header or MP4 `XFVC` + timed `cndm` track) | Full-range (`pc`) 10-bit 4:2:2 Rec.709 coding (`XF-AVC` `.MXF` or `XF-HEVC` `.MP4` with camera metadata intact) | `canon-log2-cinema-gamut-to-{base,graded}-709.cube` |
| **REDWideGamutRGB / Log3G10** | Explicit `--input-profile log3g10` | Full-range (`pc`) 10-bit 4:2:0 or 4:2:2 HEVC MOV/MP4 with Rec.709 matrix and unspecified transfer/primaries | `log3g10-rwg-to-{base,graded}-709.cube` |

> **Important:** In VEDL renders (`5am media edit render`), the source reader automatically converts confirmed Apple Log, Sony S-Log3, Canon Log 2, and explicit `profile=log3g10` inputs to Rec.709 *before* grading. Always place only the creative `look-709.cube` in `grade lut` — never stack a `*-to-base-709.cube` or `*-to-graded-709.cube` inside VEDL, or the camera conversion would apply twice.

## Combining with Primary Grading & Neutral Chroma

From CLI v1.9.0, VEDL primary `grade` also supports white-balance `warmth` (`-1` cool blue to `+1` warm golden) and routes primary `saturation` through FFmpeg's `hue` filter after tone adjustments so neutral grays stay centered rather than drifting green/magenta. See [`examples/vedl/04-grade-lut-hsl-color.vedl`](../vedl/04-grade-lut-hsl-color.vedl) for per-clip grading + `grade lut` + `grade hsl`, and [`examples/agentic-video/`](../agentic-video/README.md) for automatic multi-camera reference exposure matching.

Full reference: [VEDL: Generate a LUT from a shot](https://5am.app/cli/docs/vedl#generate-a-lut-from-a-shot).
