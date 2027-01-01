<!-- Purpose: Showcase and runnable guide for all 5am motion sample films, including 2D MotionDoc reels, all 8 retained Lottie presets, declarative and scripted Three.js WebGL2, procedural 3D Gaussian Splat generation, SparkJS choreography, and 5am motion explain. -->
# Motion films: samples for `5am motion`

Ten runnable MotionDoc films and pipelines for [`5am motion`](../../docs/motion.md) and
[Motion 3D & Gaussian Splats](../../docs/motion-3d.md).
Each film plays below as a silent animated WebP preview generated from an unmarked
`5am motion render` export, followed by a 12-frame contact sheet from `5am motion sheet`
(free, local). Lint them, inspect them, revise them, or export them yourself.

Every film here passes `5am motion lint --strict` with `fixes: 0` and zero warnings or
unknown fields. The four classic 2D/photo films work from CLI v1.5.0 (Native Skia from
v1.7.0); the Lottie, Three.js WebGL2, 3D Gaussian Splat, and `motion explain` examples
require CLI v1.9.0+ and the optional runtime (`5am update --runtime-only`).

## Classic 2D & photo films

### [`five-am-reel.motion.json`](five-am-reel.motion.json): 16:9, 15 s, 128 BPM

The 5AM showreel the engine was built to reproduce: a clock, kinetic type through a
circle reveal, a shape morphing in a live gizmo, a dot field that tilts into terrain,
a 3D point cloud, a ribbon writing a 5, text rings, and an end card whose dot hops
across the letters. Eight scenes, one per bar, with the designer HUD on.

[![five-am-reel playing: a silent preview, click for the MP4 with sound](previews/five-am-reel.webp)](https://assets.5am.app/blog-assets/cli-motion-five-am-reel.mp4)

Watch it with sound: [five-am-reel.mp4](https://assets.5am.app/blog-assets/cli-motion-five-am-reel.mp4) (1920x1080, 60 fps, 12 MB).

![Contact sheet: five-am-reel](sheets/five-am-reel.png)

### [`terminal-launch.motion.json`](terminal-launch.motion.json): 9:16, 12 s, 120 BPM

A vertical launch film: a three-beat headline, a counter, text rings, a progress
dial, a ribbon and an end card.

[![terminal-launch playing: a silent preview, click for the MP4 with sound](previews/terminal-launch.webp)](https://assets.5am.app/blog-assets/cli-motion-terminal-launch.mp4)

Watch it with sound: [terminal-launch.mp4](https://assets.5am.app/blog-assets/cli-motion-terminal-launch.mp4) (1080x1920, 60 fps, 5.3 MB).

![Contact sheet: terminal-launch](sheets/terminal-launch.png)

### [`data-story.motion.json`](data-story.motion.json): 1:1, 10 s, 120 BPM

A square data story: bars that grow with their values, a counter, an easing curve
with a playhead, a dial and an end card.

[![data-story playing: a silent preview, click for the MP4 with sound](previews/data-story.webp)](https://assets.5am.app/blog-assets/cli-motion-data-story.mp4)

Watch it with sound: [data-story.mp4](https://assets.5am.app/blog-assets/cli-motion-data-story.mp4) (1080x1080, 60 fps, 2 MB).

![Contact sheet: data-story](sheets/data-story.png)

### [`concert-promo.motion.json`](concert-promo.motion.json): 9:16, 10 s, 120 BPM

A film built around a photo: it enters in black and white with a slow push-in and
relights to colour, then returns as a framed print. The photo is the concert
photograph from the [image-edit examples](../image-edit/README.md#photo-and-license),
referenced from the film as `file:../image-edit/source.jpg` (paths are relative to
the film file, so keep this folder beside `image-edit/`).

[![concert-promo playing: a silent preview, click for the MP4 with sound](previews/concert-promo.webp)](https://assets.5am.app/blog-assets/cli-motion-concert-promo.mp4)

Watch it with sound: [concert-promo.mp4](https://assets.5am.app/blog-assets/cli-motion-concert-promo.mp4) (1080x1920, 60 fps, 4.1 MB).

![Contact sheet: concert-promo](sheets/concert-promo.png)

## Lottie, Three.js WebGL2, 3D Gaussian Splats & `motion explain` (from CLI v1.9.0)

### [`lottie-presets.motion.json`](lottie-presets.motion.json): 16:9, 12 s, 120 BPM (Native Skia)

Showcases all eight built-in retained `sksg` `lottie` (alias `skottie`) vector
animation presets across four scenes with `wipe`, `push`, and `circle` transitions:
`sparkle`, `confetti`, `check`, `flame`, `pulse-ring`, `equalizer`, `arrow-burst`,
and `star-burst`. Renders entirely on Native Skia with no browser required.

![lottie-presets animated preview](previews/lottie-presets.webp)

![Contact sheet: lottie-presets](sheets/lottie-presets.png)

### [`webgl-studio-orb.motion.json`](webgl-studio-orb.motion.json): 16:9, 8 s, 120 BPM (Chrome WebGL2)

A declarative Three.js `webgl` studio scene written purely in JSON: PMREM
`environment: "studio"`, `UnrealBloomPass` bloom, a physically transmissive clearcoat
glass `icosahedron`, a glowing emissive `torus` halo, a 1,200-point Gaussian particle
cloud, and a sibling 2D `note` pinned to the 3D core with `follow`.

![webgl-studio-orb animated preview](previews/webgl-studio-orb.webp)

![Contact sheet: webgl-studio-orb](sheets/webgl-studio-orb.png)

### [`webgl-neon-pillars.motion.json`](webgl-neon-pillars.motion.json) + [`scenes/neon-pillars.mjs`](scenes/neon-pillars.mjs): 16:9, 8 s, 120 BPM (Chrome WebGL2)

A custom Three.js ES module (`script: "file:scenes/neon-pillars.mjs"`) demonstrating
`info.studio.applyEnvironment`, `setToneMapping`, `createBloomComposer`, `glowLine`,
`info.addons.RoundedBoxGeometry`, and `frame.project()` publishing three live 3D
screen-space anchors (`p1`, `p2`, `p3`) tracked by sibling 2D labels.

![webgl-neon-pillars animated preview](previews/webgl-neon-pillars.webp)

![Contact sheet: webgl-neon-pillars](sheets/webgl-neon-pillars.png)

### Procedural 3D Gaussian Splats: [`splat-generate/`](splat-generate/) (`5am motion splat generate`, 0 credits)

`5am motion splat generate` deterministically compiles real audio waveforms, tabular
CSV/JSON datasets, parametric math formulas, or a JSON spec file into compressed
`.spz` (v2) or binary `.ply` 3D Gaussian Splats plus companion `.splat.json` manifests
(recommended camera, bounds, legend, and time-to-X mapping). All four inputs and
outputs live in [`splat-generate/`](splat-generate/):

| Mode | Source input | Output splat & manifest | Splats |
| --- | --- | --- | ---: |
| `--from-audio` | [`voice-sample.wav`](splat-generate/voice-sample.wav) | [`voice-waveform.spz`](splat-generate/voice-waveform.spz) + [`voice-waveform.splat.json`](splat-generate/voice-waveform.splat.json) | 13,982 |
| `--from-csv` | [`metrics.csv`](splat-generate/metrics.csv) | [`metrics-chart.spz`](splat-generate/metrics-chart.spz) + [`metrics-chart.splat.json`](splat-generate/metrics-chart.splat.json) | 10,100 |
| `--formula` | Parametric torus surface | [`torus.ply`](splat-generate/torus.ply) + [`torus.splat.json`](splat-generate/torus.splat.json) | 13,924 |
| `--spec` | [`waveform.spec.json`](splat-generate/waveform.spec.json) | Deterministic SHA-256 reproduction of `voice-waveform.spz` | 13,982 |

Reproduce all four locally for 0 credits from `examples/motion/splat-generate/`:

```sh
5am motion splat generate --from-audio voice-sample.wav --start 0 --duration 4.2 \
  --style ribbon --palette ocean --highlight "0..1.4:J-cut audio lead:#FF6B35" \
  -o voice-waveform.spz

5am motion splat generate --from-csv metrics.csv --x month --y revenue --z margin \
  --color region --style ribbon --palette sunset -o metrics-chart.spz

5am motion splat generate \
  --formula "x=cos(u)*(2.2+0.75*cos(v));y=0.75*sin(v);z=sin(u)*(2.2+0.75*cos(v))" \
  --u 0..6.283 --v 0..6.283 --style surface --palette emerald -o torus.ply

5am motion splat generate --spec waveform.spec.json -o /tmp/waveform-from-spec.spz
```

### [`splat-waveform.motion.json`](splat-waveform.motion.json): 16:9, 8 s, 120 BPM (Declarative 3D Gaussian Splat)

Loads [`splat-generate/voice-waveform.spz`](splat-generate/voice-waveform.spz)
declaratively (`kind: "splat"`) through `@sparkjsdev/spark`, animating the GPU Dyno
`unroll` reveal (`splatProgress`), 32-bit deterministic sorting, animated depth of
field (`splatFocalDistance`, `splatApertureAngle`), and a live anchor callout over
the highlighted 1.4-second J-cut audio lead. This film is also embedded directly on
a VEDL timeline in [VEDL Example 05](../vedl/05-motion-splat-overlay-master.vedl).

![splat-waveform animated preview](previews/splat-waveform.webp)

![Contact sheet: splat-waveform](sheets/splat-waveform.png)

### [`splat-spark-script.motion.json`](splat-spark-script.motion.json) + [`scenes/spark-orbit.mjs`](scenes/spark-orbit.mjs): 16:9, 8 s, 120 BPM (Custom SparkJS Script)

A custom `@sparkjsdev/spark` + Three.js ES module (`script: "file:scenes/spark-orbit.mjs"`)
combining `info.studio.createSparkRenderer`, `await info.studio.loadSplat('torus.ply', { effect: 'twister' })`,
`await info.studio.proceduralSplat({ shape: 'nebula', effect: 'magic' })`, and a
depth-composited Three.js `glowLine` orbit ring + moving beacon tracked live by a 2D
`follow` note.

![splat-spark-script animated preview](previews/splat-spark-script.webp)

![Contact sheet: splat-spark-script](sheets/splat-spark-script.png)

### [`explain-demo/`](explain-demo/): `5am motion explain` (16:9, 23.4 s, Single-Film Fast Path)

An end-to-end narrated explainer generated autonomously from a single 35-line Go file
([`explain-demo/src/token_bucket.go`](explain-demo/src/token_bucket.go)):

- **Grounded script & verification:** Factual Verification Gate verified all 3 beats
  directly against `token_bucket.go` (`passed: true`, verbatim Go code excerpts).
- **Automated Visual QA self-repair:** Initial chapter visual QA scored `0.84/3.00`,
  automatically triggered repair pass 1, and converged at `2.17/3.00` (`art_score: 2.25`,
  `lint_fixes: 0`, zero flagged defects) before delivery.
- **Single-film fast path (20 credits):** Because it is under 90 s with `--captions none`,
  it renders directly via Motion Studio with Kore TTS narration, a free local offline
  studio music loop ([`explain-demo/audio/bed.mp3`](explain-demo/audio/bed.mp3)), and
  a glowing 3D WebGL token bucket in Scene 1.

Included artifacts: [`src/token_bucket.go`](explain-demo/src/token_bucket.go),
[`explainer.plan.json`](explain-demo/explainer.plan.json),
[`style-bible.json`](explain-demo/style-bible.json), and the strict-linted
[`chapters/ch-01.motion.json`](explain-demo/chapters/ch-01.motion.json).

![explain-demo animated preview](previews/explain-demo.webp)

![Contact sheet: explain-demo](sheets/explain-demo.png)

Reproduce the full explainer pipeline from `examples/motion/explain-demo/`:

```sh
# 1. Generate a free draft with strict factual + visual QA (0 export credits)
5am motion explain src/token_bucket.go \
  --prompt "Explain how this Go token-bucket rate limiter works step by step: capacity, refill rate, mutex lock, and Allow()" \
  --duration 22 --style code-walkthrough --captions none --grounding off \
  --images off --citations-card off --synth --strict-qa --draft \
  -o /tmp/token-bucket.draft.mp4

# 2. Export the unmarked 1080p MP4 from the verified workspace (20 AI credits)
5am motion explain --from /tmp/token-bucket.draft.explainer --strict-qa \
  -o /tmp/token-bucket.mp4
```

## Try them

From `examples/motion/`:

```sh
5am motion doctor --pretty
5am motion lint lottie-presets.motion.json --strict
5am motion lint splat-waveform.motion.json --strict
5am motion sheet webgl-neon-pillars.motion.json -o /tmp/pillars.png --count 12
5am motion stills concert-promo.motion.json --times 1,5,9 --out-dir /tmp/stills

# Make it yours (uses Gemini access), then inspect again
5am motion revise terminal-launch.motion.json "make it about my bakery, Rise & Shine" -o /tmp/bakery.motion.json
5am motion sheet /tmp/bakery.motion.json -o /tmp/bakery.png

# Export (20 AI credits); --dry-run first shows the price and checks every asset
5am motion render splat-waveform.motion.json -o /tmp/splat.mp4 --dry-run
5am motion render splat-waveform.motion.json -o /tmp/splat.mp4 --fps 30
```

`--format` re-lays out a film for another aspect ratio without editing it:

```sh
5am motion sheet data-story.motion.json -o /tmp/data-wide.png --format 16:9
```

A revision written to another folder re-points a film's local relative asset paths, so
`concert-promo` or `splat-waveform` revised into another folder still finds its media.

## Rebuild the sheets and previews

The contact sheets are free. Animated previews come from unmarked exported MP4s (20 AI
credits per film):

```sh
# Use img2webp with -kmin 1 -kmax 1 (independent keyframes) to avoid lossy
# inter-frame delta ghosting on dark backgrounds and smooth transitions.
for f in five-am-reel terminal-launch data-story concert-promo \
         lottie-presets webgl-studio-orb webgl-neon-pillars \
         splat-waveform splat-spark-script; do
  5am motion sheet "$f.motion.json" -o "sheets/$f.png" --count 12 --overwrite
  5am motion render "$f.motion.json" -o "/tmp/$f.mp4" --fps 30 --overwrite
  rm -rf "/tmp/$f-frames" && mkdir -p "/tmp/$f-frames"
  ffmpeg -y -i "/tmp/$f.mp4" -an \
    -vf "fps=12,scale='if(gt(iw,ih),-2,360)':'if(gt(iw,ih),360,-2)':flags=lanczos" "/tmp/$f-frames/f%04d.png"
  img2webp -loop 0 -d 83 -kmin 1 -kmax 1 -lossy -q 82 -m 4 /tmp/"$f"-frames/f*.png -o "previews/$f.webp"
done
```

## License

The films, scripts, procedural splats, generated narration samples, and this guide are
examples under the repository's Apache 2.0 license. The concert photograph used by
`concert-promo` has separate rights: see its
[provenance note](../image-edit/README.md#photo-and-license).
