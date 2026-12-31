# 3D, Three.js and Gaussian Splatting (`5am motion`)

Motion films support native **Three.js / WebGL2** scenes and full **3D Gaussian Splatting** via `@sparkjsdev/spark` on the exact same beat clock, camera timeline, and frame pass as Motion's 2D kinetic typography, charts, and audio. Every 3D layer composites cleanly with 2D titles, handwritten callouts, and `follow` anchors, with no separate screen-capture pipeline required.

- Declarative Three.js (`kind: "webgl"`, `scene`) and custom `.mjs` scripts (`script`) are available **from CLI v1.8.103**.
- Studio PBR lighting (`environment: "studio"`), `UnrealBloomPass`, PBR glass/clearcoat, GPU Gaussian `particles`, `info.studio`, and full `@sparkjsdev/spark` 3D Gaussian Splatting (`kind: "splat"`, `.spz`/`.ply`/`.splat`/`.ksplat`/`.sog`/`.rad`, and 7 GPU Dyno reveal shaders) are available **from CLI v1.9.0**.

> [!TIP]
> Looking for the full `5am motion` command list, audio score options, or 2D layer catalog? Start with the main [Motion Films guide](motion.md).

## Choosing a 3D mode

Motion gives you four 3D workflows depending on whether you need pure-CPU Skia rendering, portable Web + CLI JSON scenes, volumetric Gaussian splat captures, or custom Three.js shaders:

| Mode | Layer syntax | Motion Studio (Web) | `5am motion` (Skia) | `5am motion` (Chrome) | Best for |
|---|---|---|---|---|---|
| **Pure-2D shaded 3D** | `kind: "mesh"` | Yes (live preview + export) | **Yes** (no Chrome needed) | Yes | Lightweight point clouds, shaded voxels, rigid `.obj`/`.glb` wireframe or flat-shaded models |
| **Declarative Three.js** | `kind: "webgl"` with `scene` | **Yes** (lazy WebGL2 preview + browser MP4 export) | Auto-switches to Chrome | **Yes** (GPU or SwiftShader) | Studio PBR product cards, 3D bar charts (`instancedBoxes`), glass primitives, bloom, GPU particle fields, zero custom JS |
| **Declarative Gaussian Splats** | `kind: "webgl"` with `objects: [{ kind: "splat", src }]` | Declarative URL scenes only (`file:` local paths are CLI) | Auto-switches to Chrome | **Yes** (lazy `@sparkjsdev/spark`) | Dropping `.spz`, `.ply`, `.splat`, `.ksplat`, `.sog`, or `.rad` captures straight into a film with animated camera moves and GPU Dyno reveals |
| **Custom Three.js + SparkJS script** | `kind: "webgl"` with `script: "file:scene.mjs"` | CLI only (view locally via `5am motion preview`) | Auto-switches to Chrome | **Yes** (sandboxed iframe) | Bespoke multi-splat scenes, custom Three.js meshes + `Line2` + `InstancedMesh` sharing depth with splats, custom shaders, procedural `SplatMesh` |

Whenever a film contains any `webgl` layer (including `kind: "splat"`), `5am motion` automatically routes `stills`, `sheet`, and `render` to headless Chrome WebGL2 (hardware GPU on macOS Metal / desktop GPUs, with automatic SwiftShader software fallback on CPU-only Linux machines). Only explicitly forcing `--engine skia` refuses a `webgl` film.

## Motion Studio (Web) vs CLI

Both [Motion Studio](https://5am.app/ai-studio?mode=motion) on 5am.app and the `5am motion` CLI share the exact same `MotionRenderer` compositor and Three.js WebGL2 stage runtime. The differences come from browser security boundaries:

- **In Motion Studio (Web):**
  - `MotionPlayer` and browser MP4 export (`renderMotionToMp4`) lazily load `ThreeStageManager({ allowScripts: false })` only when a film contains declarative `webgl` layers, keeping 2D films lightweight.
  - Declarative `scene` objects (primitives, `torus`, `cone`, `icosahedron`, `tube`, `instancedBoxes`, `particles`, studio `RoomEnvironment` PBR reflections, `UnrealBloomPass`, shadows, fog, and live 2D `follow` anchors) render directly in live preview and 1080p/1440p browser exports.
  - Local disk paths (`file:scene.mjs`, `file:capture.spz`, `file:model.glb`) are intentionally blocked in web sessions (`allowScripts: false`).
- **In `5am motion` (CLI):**
  - Supports **both** portable declarative JSON scenes and local `file:` scripts/assets (`.mjs`, `.spz`, `.ply`, `.splat`, `.ksplat`, `.sog`, `.rad`, `.glb`).
  - Runs `.mjs` scripts inside an isolated sandboxed iframe with no network access, serving declared local `assets` from the runner's localhost asset server and SHA-256 hashing scripts and assets into the export receipt.
  - Use `5am motion preview film.motion.json` to play local splat and `.mjs` films interactively in your browser at 60 fps while iterating, and `5am motion stills` to inspect full 1920x1080 frames for free before exporting.

## Showcase examples

Every film below was rendered directly with `5am motion` (no external screen recorder or compositing tool):

| Example | Technique | Watch |
|---|---|---|
| **Einstein in Your Pocket: GPS and Relativity** (full 107s explainer) | Multi-chapter `5am motion explain` combining `.spz`, `.ply`, and `.splat` Gaussian splats, GPU Dyno `magic` / `unroll` / `twister` reveals, Three.js satellites, Kore narration, and lookahead-ducked Lyria music | [1080p MP4](https://assets.5am.app/blog-assets/cli-motion-spark-gps-relativity.mp4) |
| **Volumetric Earth + Trilateration** (`.spz` + `magic` reveal) | 13,700-splat SPZ v2 Earth with tangent-aligned continents, clouds, and coastal lights depth-composited with gold-foil satellites and additive laser beams | [1080p MP4](https://assets.5am.app/blog-assets/cli-motion-spark-earth-magic.mp4) |
| **Relativistic Spacetime Gravity Well** (`.ply` + `.spz` + `unroll`) | 11,600-splat binary 3DGS PLY Flamm's paraboloid scanning up from the throat around a spinning `.spz` Earth and an emerald-ringed MEO satellite | [1080p MP4](https://assets.5am.app/blog-assets/cli-motion-spark-gravity-unroll.mp4) |
| **31-Satellite MEO Constellation** (`.splat` + `.spz` + `twister`) | 6 real 55-degree inclined GPS orbital planes assembling via GPU Dyno `twister` vortex with 31 `InstancedMesh` satellites and dynamic mesh links | [1080p MP4](https://assets.5am.app/blog-assets/cli-motion-spark-constellation-twister.mp4) |
| **Declarative Three.js 3D Bars** (pure JSON, Web + CLI) | `instancedBoxes`, animated camera and lights, zero custom JavaScript, live `follow` callouts | [MP4, 0.9 MB](https://assets.5am.app/blog-assets/cli-motion-webgl-bars.mp4) |
| **Custom Three.js Pillars Script** (`.mjs` + live anchors) | Sandboxed Three.js `.mjs` module (`setup` + `draw` + `frame.project()`) with neon `GridHelper` and `units: "screen"` overlays | [MP4, 2.7 MB](https://assets.5am.app/blog-assets/cli-motion-webgl-script-pillars.mp4) |
| **Pure-2D Shaded Voxels** (`mesh`, Skia-compatible) | Zero-WebGL software-shaded 3D voxel podium with CRT scanlines and `chiptune` audio | [MP4, 1.5 MB](https://assets.5am.app/blog-assets/cli-motion-mesh-voxels.mp4) |

Watch: [Einstein in Your Pocket: Full 1080p GPS Relativity explainer powered by Three.js and @sparkjsdev/spark (MP4)](https://assets.5am.app/blog-assets/cli-motion-spark-gps-relativity.mp4).

## Declarative Three.js scenes (Web and CLI)

Declarative `webgl` scenes require zero JavaScript and work identically in Motion Studio on the web and in `5am motion` in your terminal. Every camera vector (`pos`, `lookAt`), light position/intensity, and object `pos`, `rot` (`[rx, ry, rz]` in **degrees**), `scale`, or `opacity` accepts standard Motion keyframes, oscillators, or film-wide tracks. `scale` takes one number for every axis (`2`, or `[[0, 1], [8, 2]]` to grow over 8 beats) or one per axis (`[1, 2, 1]`).

### Supported scene properties

| Property | Values | Notes |
|---|---|---|
| `background` | hex colour or `"transparent"` | Defaults to `"transparent"` so the scene's 2D backdrop, gradient, or atmosphere shows behind your 3D objects |
| `environment` | `"studio"` or `"none"` | From CLI v1.9.0: generates a procedural PMREM `RoomEnvironment` reflection map for realistic metallic and glass highlights |
| `bloom` | `true` or `{ strength, threshold, radius }` | From CLI v1.9.0: runs `EffectComposer` + `UnrealBloomPass` inside the WebGL2 pass |
| `shadows` | `true` or `false` | Enables `PCFSoftShadowMap` on directional lights and objects with `castShadow` / `receiveShadow` |
| `toneMapping` | `"none"` or `"aces"` | Optional tone mapping override (`"none"` preserves linear/legacy WebGL color; `"aces"` applies ACESFilmic highlight rolloff, enabled automatically when `environment: "studio"`, `bloom`, or `toneMappingExposure` is set) |
| `toneMappingExposure` | `0.2` to `3` | ACESFilmic tone mapping exposure (default `1.12` when ACES is active) |
| `camera` | `{ fov, pos, lookAt }` | `fov` 10 to 150; `pos` and `lookAt` are animatable `[Num, Num, Num]` |
| `lights` | up to 8 `{ kind, color, intensity, pos }` | `kind`: `ambient`, `directional`, `point` |
| `objects` | up to 256 items | `box`, `sphere`, `cylinder`, `plane`, `torus`, `cone`, `icosahedron`, `tube`, `particles`, `instancedBoxes` (up to 4,096 instances), `gltf`, `splat` |
| `fog` | `{ color, near, far }` | Optional linear depth fog |

Materials on primitive objects support `color`, `emissive`, `emissiveIntensity`, `metalness`, `roughness`, `transmission` (physical glass), `clearcoat`, `ior`, `opacity`, `flatShading`, and `wireframe`. Every object or instance with an `"id"` automatically publishes a live 2D screen-space anchor (`"<layerId>:<objectId>"`) that sibling `text` or `note` layers can track via `follow`.

Watch: [Declarative Three.js 3D bar chart rendered with 5am motion (MP4)](https://assets.5am.app/blog-assets/cli-motion-webgl-bars.mp4).

### Minimal studio PBR + GPU particle example

Save as `studio-orb.motion.json` (runs in both Motion Studio and the CLI):

```json
{
  "version": 1,
  "title": "Studio PBR Glass and Particles",
  "format": "16:9",
  "duration": 8,
  "tempo": 120,
  "palette": {
    "bg": "#060B14",
    "ink": "#F2F1EC",
    "paper": "#F2F1EC",
    "accent": "#38BDF8",
    "accent2": "#F59E0B"
  },
  "sound": { "style": "ambient" },
  "scenes": [
    {
      "id": "orb",
      "beats": 16,
      "bg": "#060B14",
      "layers": [
        {
          "kind": "webgl",
          "id": "stage",
          "scene": {
            "background": "transparent",
            "environment": "studio",
            "bloom": { "strength": 0.3, "threshold": 0.85, "radius": 0.4 },
            "camera": {
              "fov": 42,
              "pos": [[[0, -2.5], [16, 2.5, "smooth"]], 1.8, 7.2],
              "lookAt": [0, 0, 0]
            },
            "lights": [
              { "kind": "ambient", "color": "#4B74A8", "intensity": 0.7 },
              { "kind": "directional", "color": "#FFFFFF", "intensity": 2.0, "pos": [6, 8, 6] },
              { "kind": "point", "color": "#38BDF8", "intensity": 4.0, "pos": [-4, 2, -3] }
            ],
            "objects": [
              {
                "kind": "icosahedron",
                "id": "core",
                "radius": 1.4,
                "color": "#38BDF8",
                "transmission": 0.88,
                "roughness": 0.08,
                "ior": 1.45,
                "clearcoat": 1.0,
                "rot": [0, [[0, 0], [16, 180]], 0]
              },
              {
                "kind": "torus",
                "id": "halo",
                "radius": 2.35,
                "tubeRadius": 0.045,
                "color": "#F59E0B",
                "emissive": "#F59E0B",
                "emissiveIntensity": 1.6,
                "rot": [63, [[0, 0], [16, -240]], 17]
              },
              {
                "kind": "particles",
                "count": 1200,
                "shape": "sphere",
                "radius": 3.4,
                "color": "#38BDF8",
                "color2": "#F59E0B"
              }
            ]
          }
        },
        {
          "kind": "text",
          "text": "PHYSICAL GLASS + BLOOM",
          "x": -0.82,
          "y": -0.76,
          "align": "left",
          "size": 44,
          "color": "paper",
          "unitEnter": "mask-up"
        },
        {
          "kind": "note",
          "text": "live 3D anchor",
          "color": "accent2",
          "size": 30,
          "follow": { "anchor": "stage:core", "dx": 140, "dy": -95 }
        }
      ]
    }
  ]
}
```

```sh
5am motion lint studio-orb.motion.json --strict
5am motion stills studio-orb.motion.json --times 2,4,6 --out-dir stills
5am motion render studio-orb.motion.json --draft
```

## Declarative 3D Gaussian Splatting (`kind: "splat"`)

From CLI v1.9.0, `webgl.scene.objects` supports `kind: "splat"` (aliases `gsplat`, `gaussian-splat`), powered by `@sparkjsdev/spark`. The Spark runtime (`motion/spark-stage.js`) is lazy-loaded only when a film uses splats, and shares Three.js's WebGL2 context and depth buffer so splats occlude and interpenetrate cleanly with regular Three.js meshes.

### Supported Gaussian splat formats

| Format | Extension | `fileType` value | Recommended use |
|---|---|---|---|
| **Niantic SPZ** | `.spz` | `"spz"` | Best default: gzipped quantized splats, 8 to 12x smaller than `.ply` |
| **3DGS PLY** | `.ply` | `"ply"` | Standard output from Nerfstudio, Postshot, Brush, Polycam, and custom generators |
| **Antimatter15 Splat** | `.splat` | `"splat"` | Simple 32-byte per-splat binary format |
| **GaussianSplats3D KSplat** | `.ksplat` | `"ksplat"` | Compressed spatial-block splat captures |
| **PlayCanvas SOG** | `.sog`, `.pcsogs` | `"pcsogs"` / `"pcsogszip"` | Ultra-compact image-packed splat archives |
| **Spark RAD** | `.rad` | `"rad"` | Spark-native progressive splat container |

Format detection is automatic from file extension or magic bytes; set `fileType` only for a web address that ends in none of these. A file on your computer needs one of the extensions above (or `.glb`, `.gltf`, `.obj` for a model): any other, `.zip` included, is refused wherever a film names it. Rename a zipped capture to `.sog`.

### GPU Dyno reveal and dissolve shaders

Set `splatEffect` on any declarative `splat` object (or pass `effect` to `info.studio.loadSplat(...)` in a `.mjs` script) to animate splats in and out on the GPU via Spark's Dyno shader graph. Drive it with `splatProgress` (`0` to `1`, animatable with keyframes or tracks; when omitted and `splatEffect` is set, reveals default to `0 -> 1` over the first 42% of the layer's life, and `"dissolve"` runs over the last 45%):

| `splatEffect` | Visual motion | Great for |
|---|---|---|
| `"fade"` | Smooth opacity + scale fade-in | Clean editorial reveals and background props |
| `"magic"` | Sparkling spiral energy assembly with emissive accent tint | Hero objects materializing in space (used on Earth in GPS Beat 2) |
| `"spread"` | Radial wave expanding outward from center | Maps, terrains, and spatial diagrams |
| `"unroll"` | Vertical scan plane sweeping upward with luminous leading edge | Architectural scans, cutaway anatomy, and gravity wells (used in GPS Beat 4) |
| `"twister"` | Helical vortex twisting particles into orbital alignment | Galaxies, particle fields, and satellite cages (used in GPS Finale) |
| `"rain"` | Falling stream settling into place from above | Data cascades and playful builds |
| `"dissolve"` | Controlled dispersion breaking a settled splat apart | End-of-scene transitions out of a 3D capture |

### Declarative `.spz` showcase with Depth of Field

Save as `splat-showcase.motion.json` alongside any `capture.spz` file:

```json
{
  "version": 1,
  "title": "Gaussian Splat Flythrough",
  "format": "16:9",
  "duration": 10,
  "tempo": 120,
  "palette": {
    "bg": "#050914",
    "ink": "#F2F1EC",
    "paper": "#F2F1EC",
    "accent": "#38BDF8",
    "accent2": "#F59E0B"
  },
  "sound": { "style": "ambient" },
  "scenes": [
    {
      "id": "capture",
      "beats": 20,
      "bg": "#050914",
      "layers": [
        {
          "kind": "webgl",
          "id": "splat_stage",
          "antialias": false,
          "scene": {
            "background": "#050914",
            "splatSortPrecision": 32,
            "splatFocalDistance": [[0, 6.2], [12, 4.4, "smooth"], [20, 5.2]],
            "splatApertureAngle": [[0, 0.014], [10, 0.004, "smooth"], [20, 0.01]],
            "camera": {
              "fov": 45,
              "pos": [[[0, -3.2], [10, 0.6, "smooth"], [20, 3.4]], 1.4, [[0, 6.4], [12, 4.6, "smooth"], [20, 5.4]]],
              "lookAt": [0, 0, 0]
            },
            "objects": [
              {
                "kind": "splat",
                "id": "hero",
                "src": "file:capture.spz",
                "splatEffect": "unroll",
                "splatProgress": [[0, 0.05], [8, 1.0, "outExpo"]],
                "maxSh": 3,
                "pos": [0, 0, 0],
                "rot": [0, [[0, 0], [20, 52]], 0]
              }
            ]
          }
        },
        {
          "kind": "text",
          "text": "3D GAUSSIAN SPLAT CAPTURE",
          "x": -0.82,
          "y": -0.76,
          "align": "left",
          "size": 44,
          "color": "paper",
          "unitEnter": "mask-up"
        },
        {
          "kind": "note",
          "text": "real-time volumetric depth",
          "color": "accent",
          "size": 30,
          "follow": { "anchor": "splat_stage:hero", "dx": 150, "dy": -80 }
        }
      ]
    }
  ]
}
```

```sh
5am motion preview splat-showcase.motion.json
5am motion stills splat-showcase.motion.json --times 1.5,4.5,8 --out-dir stills
5am motion render splat-showcase.motion.json -o splat-showcase.mp4 --fps 30
```

Additional splat tuning knobs: per-splat `recolor` (hex tint multiplied onto splat RGB in sRGB space) and `maxSh` (`0` to `3`, spherical harmonics bands); scene-wide `SparkRenderer` settings `splatFalloff` (`0` to `1`) and `maxStdDev` (`1.5` to `4`, read from the first `splat` object), plus scene-level `splatSortPrecision` (`16` or `32`) and `splatBlurAmount` (`0` to `2`). Note: SparkJS enforces uniform scaling on `kind: "splat"` (averaging per-axis `[sx, sy, sz]` arrays into `(sx + sy + sz) / 3`), so pass a scalar `scale` for splats.

## Custom Three.js and SparkJS `.mjs` scripts (CLI)

When you want custom camera paths, multi-splat choreography, procedural `SplatMesh` geometry, or Three.js meshes depth-composited around splats, write a local ES module beside your film and reference it via `"script": "file:scene.mjs"`.

Watch: [Custom Three.js neon pillars script rendered with 5am motion (MP4)](https://assets.5am.app/blog-assets/cli-motion-webgl-script-pillars.mp4).

### Wiring `script`, `assets`, and `spark` in MotionDoc

```json
{
  "id": "stage_ch-01-b-04",
  "kind": "webgl",
  "spark": true,
  "assets": [
    "file:../assets/splats/spacetime_well.ply",
    "file:../assets/splats/earth_globe.spz"
  ],
  "script": "file:../assets/webgl/ch-01-b-04-spark-gravity-well.mjs",
  "anchors": ["gravity_well", "meo_satellite"]
}
```

- `assets` declares up to 32 local 3D models (`.glb`, `.gltf`, `.obj`) or splat captures (`.spz`, `.ply`, `.splat`, `.ksplat`, `.sog`, `.pcsogs`, `.rad`). The CLI validates them, hashes them into the receipt, and serves them to the sandbox via `info.loadAsset(name)` / `info.loadAssetBytes(name)`.
- **What a script can read:** only the files its own layer names, in `assets` or as `file:` models in `params`. Any other type of file is refused, so a film someone sends you cannot draw your documents, and a file another layer names is not found. The sandbox has no network access. Look over a script you did not write before you run it, as you would any code.
- **Large captures:** there is no size limit, but each render worker loads every capture whole, and preparing a scene has 3 minutes to finish. Prefer `.spz` (compressed) to `.ply`, and thin out a capture that runs to hundreds of megabytes.
- `spark: true` preloads `@sparkjsdev/spark` as `info.spark` (auto-enabled whenever `assets` includes a splat extension, `objects` includes `kind: "splat"`, or your script references `info.spark` / `loadSplat` / `createSparkRenderer` / `proceduralSplat`).

### What `setup(THREE, info)` and `draw(state, frame)` receive

Every `.mjs` script exports `setup(THREE, info)` (async, runs once per worker) and `draw(state, frame)` (runs on every rendered frame and motion-blur subframe):

- **`info.addons`**: `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass`, `RoomEnvironment`, `Line2`, `LineGeometry`, `LineMaterial`, `RoundedBoxGeometry`, `GLTFLoader` (`.glb`, `.gltf`), `OBJLoader` (`.obj`).
- **`info.studio` (Three.js studio helpers)**:
  - `applyEnvironment(scene, intensity)` - attaches a procedural PMREM `RoomEnvironment`.
  - `setToneMapping('aces' | 'none', exposure)` - enables or disables ACESFilmic tone mapping on the renderer (scripted layers start at `'none'` unless you opt in).
  - `createBloomComposer(renderer, scene, camera, { strength, radius, threshold })` - builds an `EffectComposer` + `RenderPass` + `UnrealBloomPass` + `OutputPass` (pair with `setToneMapping('aces', 1.12)` if you want ACESFilmic highlight rolloff).
  - `fresnelMaterial({ color, rimColor, power, opacity, additive })` - smooth atmospheric limb shader.
  - `glassMaterial({ color, ior, thickness, roughness, clearcoat, opacity })` - `MeshPhysicalMaterial` glass preset (`transmission` is fixed at `0.88`).
  - `wireframeRevealMaterial(...)`, `particleField(...)`, `glowLine(points, { color, width, opacity, dashed })`, and `easeCamera(camera, keyframes, progress)`.
- **`info.studio` (`@sparkjsdev/spark` helpers)**:
  - `createSparkRenderer(scene, opts)` - creates and attaches a deterministic `SparkRenderer` (`autoUpdate: false`); the Motion runtime automatically awaits `spark.update({ scene, camera })` (including LoD settlement) after `draw()` and before `composer.render()` on every subframe so depth sorting never races.
  - `updateSpark(scene, camera)` - explicitly awaits Spark sorting and LoD settlement when a self-rendering script calls `composer.render()` or `renderer.render()` inside `draw()` and returns `{ rendered: true }`.
  - `loadSplat(srcOrBytes, { scene, effect, accent, maxSh, recolor, opacity, fileType })` - loads a splat asset this layer declares (by basename like `'earth_globe.spz'` or full asset path) and returns `{ mesh, bounds, center, radius, reveal, setProgress(p), setTime(t), autoFrame(camera, padding, elevation) }`.
  - `splatRevealModifier(effect, { accent, center, radius })` - builds a Dyno reveal shader controller (`{ modifier, setProgress, setTime, setEffect, setBounds }`) to attach to your own `SplatMesh`.
  - `proceduralSplat({ count, shape, radius, splatScale, color, color2, seed, effect, accent, scene, construct })` - constructs a `SplatMesh` purely in code (no binary file needed; `shape`: `'sphere' | 'ring' | 'helix' | 'nebula'`, or supply a custom `construct(splats, THREE)` callback) and returns `{ mesh, bounds, reveal, setProgress(p), setTime(t) }`.
  - `loadSpark()` / `info.spark` - direct access to `SparkRenderer`, `SplatMesh`, `dyno`, and `SplatFileType`.
- **`frame` inside `draw(state, frame)`**:
  - `{ t, beat, sceneBeat, life, progress, frame, fps, width, height, params, renderer, project }` (plus convenience aliases `filmBeat` = `beat` and `age` = `progress * life`).
  - `frame.project(worldVec3)` updates `camera.matrixWorld` and projects any 3D point to a normalized `[sx, sy]` screen tuple (`0..1` left-to-right, `0..1` top-to-bottom). Return `{ anchors: { my_point: frame.project(worldPos) } }` to lock sibling 2D `text` or `note` layers onto moving 3D objects with zero frame lag!

## Case study: GPS Relativity in three splat formats

To test the full pipeline under real editorial conditions, we upgraded our 107.3-second GPS and Relativity explainer (`5am motion explain`) with three bespoke Gaussian splat scenes, each exercising a different binary format and GPU Dyno reveal shader while sharing the scene depth buffer with Three.js satellites, `Line2` orbits, and live 2D callouts.

### 1. Beat 2: Volumetric `.spz` Earth with GPU Dyno `magic` reveal

Watch: [Beat 2: 13,700-splat .spz Earth revealing via GPU Dyno magic shader with 4 GPS satellites and trilateration beams (MP4)](https://assets.5am.app/blog-assets/cli-motion-spark-earth-magic.mp4).

A 151 KB Niantic SPZ v2 file (`earth_globe.spz`, 13,700 tangent-aligned Gaussians covering sapphire oceans, emerald/ochre continents, golden coastal city lights, clouds, and atmospheric scattering) materializes via `effect: 'magic'` while 4 gold-foil Three.js satellites orbit on `Line2` MEO rings and converge additive timing beams onto the receiver beacon:

```js
export async function setup(THREE, info) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x060b14);
  info.studio.applyEnvironment(scene, 0.9);

  const camera = new THREE.PerspectiveCamera(44, info.width / info.height, 0.1, 120);
  const { composer } = info.studio.createBloomComposer(info.renderer, scene, camera, {
    strength: 0.24,
    radius: 0.35,
    threshold: 0.88,
  });

  // Deterministic per-subframe SparkJS renderer (Motion awaits spark.update before render)
  const spark = info.studio.createSparkRenderer(scene);

  const earthGroup = new THREE.Group();
  earthGroup.position.set(1.55, -0.05, 0);
  scene.add(earthGroup);

  const earthSplat = await info.studio.loadSplat('earth_globe.spz', {
    scene: earthGroup,
    effect: 'magic',
    accent: '#38BDF8',
  });

  // Add Fresnel limb halo, RoundedBoxGeometry satellites, Line2 orbits, and laser beams...
  return { scene, camera, composer, spark, info, THREE, earthGroup, earthSplat, satellites, receiverMesh };
}

export function draw(state, frame) {
  const { earthGroup, earthSplat, satellites, receiverMesh, THREE } = state;
  earthSplat.setProgress(Math.min(1, 0.14 + frame.progress / 0.34));
  earthSplat.setTime(frame.t);
  earthGroup.rotation.y = frame.t * 0.18;
  earthGroup.updateMatrixWorld(true);

  // Pick the rightmost visible satellite ([sx, sy] in [0..1]) so the callout never collides with left titles
  const satWorld = new THREE.Vector3();
  let bestSatProj = null;
  let bestX = -Infinity;
  for (const s of satellites) {
    s.mesh.getWorldPosition(satWorld);
    const proj = frame.project(satWorld);
    if (proj[0] > 0.45 && proj[0] < 0.94 && proj[0] > bestX) {
      bestX = proj[0];
      bestSatProj = proj;
    }
  }
  const recWorld = new THREE.Vector3();
  receiverMesh.getWorldPosition(recWorld);
  return { anchors: { satellite_orbit: bestSatProj, receiver_point: frame.project(recWorld) } };
}
```

### 2. Beat 4: Binary `.ply` Gravity Well (`unroll`) + `.spz` Earth in one scene

Watch: [Beat 4: 11,600-splat .ply Flamm's paraboloid spacetime gravity well unrolling around a spinning .spz Earth (MP4)](https://assets.5am.app/blog-assets/cli-motion-spark-gravity-unroll.mp4).

One `SparkRenderer` seamlessly sorts multiple `SplatMesh` objects together, even across different file formats. Here `spacetime_well.ply` (11,600 curved Flamm's paraboloid Gaussians, 635 KB) sweeps upward from the throat via `effect: 'unroll'` while `earth_globe.spz` spins nestled inside the gravitational throat and a high-altitude GPS satellite hovers on the shallow emerald MEO rim:

```js
const wellSplat = await info.studio.loadSplat('spacetime_well.ply', {
  scene: rig,
  effect: 'unroll',
  accent: '#10B981',
});

const earthSplat = await info.studio.loadSplat('earth_globe.spz', {
  scene: earthGroup,
  effect: 'fade',
  accent: '#38BDF8',
});
earthSplat.mesh.scale.setScalar(0.56);
```

### 3. Finale: 6-Plane 55-Degree `.splat` Constellation with Dyno `twister` vortex

Watch: [Chapter 2 Finale: 6-plane 55-degree inclined GPS .splat constellation assembling via GPU Dyno twister vortex around .spz Earth (MP4)](https://assets.5am.app/blog-assets/cli-motion-spark-constellation-twister.mp4).

All 6 real 55-degree inclined GPS Walker orbital planes plus 650 pinpoint background stars (`orbital_constellation.splat`, 170 KB) spiral into alignment via `effect: 'twister'` while an `InstancedMesh` animates all 31 operational satellites and connects nearby planes with additive `LineSegments`. Aiming `camera.lookAt` slightly left of `rootGroup` pushes the entire orbital cage cleanly into the right two-thirds of the frame so the bold left-aligned `31 SATELLITES` typography sits over crisp dark cosmos.

## Procedural Gaussian Splats from Audio, Data and Math

From CLI v1.9.0, `5am motion splat generate` (also available in MCP as `motion_splat_generate`, 100% local and offline, **0 AI credits**) compiles real audio recordings, tabular CSV/JSON datasets, or parametric math formulas directly into Niantic `.spz` v2 or binary 3DGS `.ply` Gaussian splats ready for Motion Studio and `@sparkjsdev/spark`:

```sh
# 3D waveform sculpture from a real video/audio slice, highlighting a J-cut audio lead
5am motion splat generate \
  --from-audio clip.mov --start 101.625 --duration 5.0 \
  --style ribbon --palette ocean \
  --highlight "0..1.25:J-cut audio lead:#FF6B35" \
  -o voice-waveform.spz

# 3D volumetric chart from CSV/JSON data (scatter, ribbon, or bars)
5am motion splat generate \
  --from-csv metrics.csv --x date --y revenue --z margin --color region \
  --style ribbon --palette sunset \
  -o revenue-chart.spz

# 3D parametric surface or curve (pure-Go safe math AST: no eval, no shell)
5am motion splat generate \
  --formula "x=cos(u)*(3+cos(v)); y=sin(v); z=sin(u)*(3+cos(v))" \
  --u 0..6.283 --v 0..6.283 --style surface --palette emerald \
  -o torus.ply

# Or pass a reusable SplatSpec JSON file
5am motion splat generate --spec waveform.spec.json -o waveform.spz
```

**Built-in engines & manifest sidecar (`<stem>.splat.json`)**

- **`audio_waveform` (`--from-audio`):** Decodes real mono PCM (`--start`, `--duration`, up to 60 s via FFmpeg or native WAV), computes Hann-window FFT spectral bands and p95-normalized RMS envelopes, and builds `ribbon`, `spectrogram`, or `radial` 3D splat sculptures. Repeatable `--highlight "start..end:label[:#RRGGBB]"` flags (and `highlight_ranges` in `--spec` and the agent planner schema, with optional `"origin": "excerpt" | "source"`) tint editorial time ranges and insert luminous timeline divider planes. Clock precedence: explicit `"source"` or `"excerpt"` is honored strictly; when `"origin"` is omitted and `start_s > 0`, an interval fitting inside `[start_s..start_s+duration_s]` is interpreted in source-media time and translated once into excerpt-relative `[0..duration_s]` (pass `"origin": "excerpt"` to force excerpt-relative timing when ranges overlap), and out-of-range highlights fail fast instead of silently disappearing.
- **`data_points` (`--from-csv` or `--formula`):** Maps CSV/JSON columns (numbers, ISO dates, or categories) into `scatter`, `ribbon` (Catmull-Rom 3D spline), or `bars` sculptures, or evaluates safe parametric math (`sin`, `cos`, `tan`, `exp`, `log`, `sqrt`, `pow`, `abs`, `atan2`, `clamp`, `lerp`, `pi`, `tau`, `e`) over 2D `surface` (`--u`, `--v`) or 1D `curve` (`--t`) domains with tangent/normal-aligned Gaussians.
- **Companion manifest, collision protection & verified content-hash cache:** Every run writes `<stem>.splat.json` beside the output (e.g., `voice.spz` -> `voice.splat.json`, or `<stem>.manifest.json` automatically if an input `--spec` already occupies `<stem>.splat.json`, so an input spec or data file is never overwritten) containing `content_hash` (SHA-256 of the spec plus actual source PCM/CSV bytes), `output_sha256` (SHA-256 of the encoded `.spz`/`.ply` binary), `splat_count`, `bounds`, `recommended_camera` (`position`, `target`, `fov`), `legend`, `time_to_x` / `highlights` (for audio), and `axes` (for data). Output extensions must match `--format` (`.spz` vs `.ply`), and cache hits verify both the file's magic header and `output_sha256` before reusing cached bytes so corrupted or truncated binaries regenerate cleanly.

## Using splats with `5am motion explain`

From CLI v1.9.0, `5am motion explain` accepts `.spz`, `.ply`, `.splat`, `.ksplat`, `.sog`, and `.rad` files directly as positional inputs alongside photos, videos, and documents. The pipeline inspects each splat's binary header (`format`, `splatCount`), exposes it to the planner and visual director, and automatically routes chapters that use it through Chrome WebGL2 + `@sparkjsdev/spark`:

```sh
5am motion explain \
  ./earth_globe.spz \
  ./spacetime_well.ply \
  ./orbital_constellation.splat \
  --prompt "Explain how Einstein's relativity keeps GPS accurate to within meters" \
  --duration 105 \
  --webgl on \
  -o gps-relativity.mp4
```

You can also inspect or hand-edit any generated chapter under `<out>.explainer/chapters/*.motion.json` and `assets/webgl/*.mjs`, verify individual frames at full 1080p for free with `5am motion stills`, render free drafts with `--draft`, and export once ready.

## Craft, performance and troubleshooting

- **Avoid double-blooming splats:** If your MotionDoc sets document-level `effects.bloom` **and** your `.mjs` script also enables `UnrealBloomPass`, bright clouds or white highlights get bloomed twice and wash out. Keep Three.js bloom restrained (`strength: 0.24` to `0.28`, `threshold: 0.85` to `0.88`) and set MotionDoc `effects.bloom.threshold` to `0.85` (or omit it on scenes that run their own composer).
- **Keep `antialias: false` on splat scenes:** Motion automatically defaults `antialias` to `false` whenever a `webgl` layer uses splats, matching SparkJS's recommendation (hardware MSAA degrades soft Gaussian alpha edges and costs GPU fill rate with no visual gain).
- **Remember `frame.project()` returns `[sx, sy]` tuples in `[0..1, 0..1]`:** `sx = 0` is the left edge, `sx = 1` is the right edge, `sy = 0` is the top edge, `sy = 1` is the bottom edge. When picking a dynamic anchor from an orbiting cluster, filter on `proj[0]` and `proj[1]` so your callout stays inside the frame and clear of left-aligned headlines.
- **Keep background stardust subtle:** Large translucent splats near the camera turn into bright bokeh disks behind text. Place cosmic dust splats on a distant shell (`r > 8`) with tiny radii (`0.009` to `0.017`) and low alpha (`0.18` to `0.38`).
- **Iterate with free 1080p stills first:** Run `5am motion stills chapter.motion.json --times 12,17,38.5,45.5 --resolution 1080p --engine chrome --out-dir stills` (0 credits, ~8 seconds for 4–6 frames) to check framing, contrast, and label clearance before paying for a full 1080p export.
- **Deterministic multi-worker rendering:** Never store frame-to-frame physics accumulation in script globals (`x += dt`). Compute every position, rotation, and Dyno `progress` purely from `frame.t` or `frame.progress`, because full exports render frames across 4 parallel Chrome workers and 6 to 8 motion-blur subframes out of order.
- **CPU-only / headless Linux machines:** Chrome automatically falls back to SwiftShader WebGL2 when no GPU is present. Keep splat counts around 10,000 to 50,000 for fast SwiftShader renders, or use a GPU host (such as macOS Metal ANGLE) for dense 200,000+ splat captures.
