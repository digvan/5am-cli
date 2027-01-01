<!-- Purpose: Real 5-camera offline auto color grading and 3D LUT showcase and runnable examples for `5am media edit auto-lut` covering Apple Log ProRes, Sony XAVC S-Log3, Canon EOS C50 Canon Log 2 (MXF/MP4), REDWideGamutRGB/Log3G10, and tagged Rec.709. -->
# Offline Auto Color Grading & LUTs (`5am media edit auto-lut`)

From CLI **v1.9.0**, `5am media edit auto-lut` samples 11 evenly spaced frames offline with FFmpeg (**0 AI credits**, no login, no upload, no Python/FFprobe required) and writes a shot-specific creative 33³ `.cube` LUT (`look-709.cube`), `measurements.json`, and a ready-to-render `grade.vedl` into a new output directory. For supported camera Log inputs, it also exports 65³ base and combined `.cube` LUTs for external editors.

Below are real before/after results across **all 5 supported camera profiles**, followed by two self-contained photographic clips checked directly into this folder so you can run `auto-lut`, `check`, and `render --draft` offline immediately.

---

## Real Camera Showcase (All 4 Log Profiles)

### 1. Apple Log ProRes (automatic QuickTime `logs` detection)

Auto-detected from original 4K ProRes MOV (`com.apple.rec2020.apple-log`, limited-range BT.2020). Measured stats: [`cameras/apple-log.measurements.json`](cameras/apple-log.measurements.json).

![Apple Log before and after auto-lut](sheets/apple-log-comparison.jpg)

![Apple Log animated before/after comparison](previews/apple-log-comparison.webp)

```sh
5am media edit auto-lut apple-log-shot.MOV -o apple-log-grade
5am media edit render apple-log-grade/grade.vedl --draft -o apple-log.draft.mp4
```

### 2. Sony XAVC S-Log3 / S-Gamut3 (automatic `XAVC` + `nrtm` XML detection)

Auto-detected from original full-range 10-bit 4:2:2 AVC MP4 with `s-log3` / `s-gamut3` / `rec709` metadata intact (excludes `S-Gamut3.Cine`). Measured stats: [`cameras/sony-slog3-floral.measurements.json`](cameras/sony-slog3-floral.measurements.json), [`cameras/sony-slog3-portrait.measurements.json`](cameras/sony-slog3-portrait.measurements.json).

![Sony S-Log3 floral portrait animated before/after comparison](previews/sony-slog3-floral-comparison.webp)

![Sony S-Log3 portraits before and after auto-lut](sheets/sony-slog3-comparison.jpg)

```sh
5am media edit auto-lut sony-slog3.MP4 -o sony-grade
5am media edit render sony-grade/grade.vedl --draft -o sony.draft.mp4
```

### 3. Canon EOS C50 Canon Log 2 — MXF & MP4 *(experimental)*

Auto-detected from full-range 10-bit 4:2:2 `XF-AVC` `.MXF` (KLV header) or `XF-HEVC` `.MP4` (`XFVC` + timed `cndm` metadata track). Measured stats: [`cameras/canon-log2-mxf.measurements.json`](cameras/canon-log2-mxf.measurements.json), [`cameras/canon-log2-mp4.measurements.json`](cameras/canon-log2-mp4.measurements.json).

![Canon EOS C50 MXF studio cyclist animated before/after comparison](previews/canon-log2-mxf-comparison.webp)

![Canon EOS C50 MP4 alpine meadow animated before/after comparison](previews/canon-log2-mp4-comparison.webp)

![Canon EOS C50 MXF before and after auto-lut](sheets/canon-log2-mxf-comparison.jpg)

![Canon EOS C50 MP4 alpine meadow before and after auto-lut](sheets/canon-log2-mp4-comparison.jpg)

```sh
5am media edit auto-lut CANON_C50.MXF -o canon-mxf-grade
5am media edit auto-lut CANON_C50.MP4 -o canon-mp4-grade
```

### 4. REDWideGamutRGB / Log3G10 (`--input-profile log3g10`)

For full-range 10-bit HEVC MOV/MP4 exports with a Rec.709 matrix and unspecified transfer/primaries, pass `--input-profile log3g10` explicitly. Midtone measurements automatically apply bounded color-cast balance (`balance_r` / `balance_b`) while retaining warm ambient lighting in tungsten scenes (C319). Measured stats: [`cameras/log3g10-c304.measurements.json`](cameras/log3g10-c304.measurements.json), [`cameras/log3g10-c319.measurements.json`](cameras/log3g10-c319.measurements.json), [`cameras/log3g10-c297.measurements.json`](cameras/log3g10-c297.measurements.json).

![REDWideGamutRGB Log3G10 C304 courtyard animated before/after comparison](previews/log3g10-c304-comparison.webp)

![REDWideGamutRGB Log3G10 C319 tungsten bedroom animated before/after comparison](previews/log3g10-c319-comparison.webp)

![REDWideGamutRGB Log3G10 ColorChecker shots C297, C304, C319 before and after auto-lut](sheets/log3g10-cameras-comparison.jpg)

```sh
5am media edit auto-lut shot.MOV --input-profile log3g10 -o log3g10-grade
```

---

## Try It Offline Right Now (Included Photographic Clips)

To keep the repository fast to clone without multi-gigabyte 4K camera originals, two compact real photographic clips are checked directly into this folder and pre-verified with **CLI v1.9.0**:

### Runnable Example A: REDWideGamutRGB / Log3G10 (`log3g10-shot.mov`)

- **Input:** [`log3g10-shot.mov`](log3g10-shot.mov) (3.0 s, 10-bit full-range HEVC Log3G10 / REDWideGamutRGB, untagged transfer/primaries)
- **Generated edit:** [`log3g10-grade/grade.vedl`](log3g10-grade/grade.vedl) (`source "../log3g10-shot.mov" profile=log3g10` + `grade lut "look-709.cube" mix=1`)
- **Generated look & stats:** [`log3g10-grade/look-709.cube`](log3g10-grade/look-709.cube) (33³ creative LUT with bounded midtone balance `balance_r=-0.09`, `balance_b=+0.16`) and [`log3g10-grade/measurements.json`](log3g10-grade/measurements.json)

![Runnable Log3G10 roaster before and after](sheets/log3g10-before-after.jpg)

![Runnable Log3G10 animated side-by-side preview](previews/log3g10-graded.webp)

```sh
# 1. Regenerate the full bundle (writes 33³ look-709.cube plus 65³ external-editor LUTs)
5am media edit auto-lut log3g10-shot.mov --input-profile log3g10 -o /tmp/log3g10-fresh

# 2. Check and render the committed portable edit directly (0 credits, offline)
5am media edit check log3g10-grade/grade.vedl
5am media edit render log3g10-grade/grade.vedl --draft -o /tmp/log3g10.draft.mp4

# 3. For a subtler look, lower mix=1 to mix=0.7 in grade.vedl and re-render
```

*(The two 65³ external-editor LUTs — `log3g10-rwg-to-base-709.cube` and `log3g10-rwg-to-graded-709.cube`, ~8 MB each — are omitted from git; Step 1 regenerates both locally in ~1 second.)*

### Runnable Example B: Tagged Limited-Range Rec.709 (`rec709-shot.mp4`)

On display-referred Rec.709 footage, `auto-lut` preserves encoded black (`keep_black: true`) and checks P90 alongside P50 and P99 so a small white title or highlight alone cannot trigger a broad exposure pull-down.

- **Input:** [`rec709-shot.mp4`](rec709-shot.mp4) (3.0 s, tagged limited-range `bt709/bt709/bt709`)
- **Generated edit:** [`rec709-grade/grade.vedl`](rec709-grade/grade.vedl)
- **Generated look & stats:** [`rec709-grade/look-709.cube`](rec709-grade/look-709.cube) and [`rec709-grade/measurements.json`](rec709-grade/measurements.json)

![Runnable Rec.709 latte pour before and after](sheets/rec709-before-after.jpg)

![Runnable Rec.709 animated side-by-side preview](previews/rec709-graded.webp)

```sh
5am media edit auto-lut rec709-shot.mp4 -o /tmp/rec709-fresh
5am media edit check rec709-grade/grade.vedl
5am media edit render rec709-grade/grade.vedl --draft -o /tmp/rec709.draft.mp4
```

---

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
