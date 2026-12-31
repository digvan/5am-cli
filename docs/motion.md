# Motion graphics with `5am motion`

`5am motion` makes motion-graphics films from a brief: kinetic type, shapes, counters, dials, charts, 3D point clouds, shaded voxels, native WebGL / Three.js 3D scenes, 3D Gaussian Splats (`.spz`, `.ply`, `.splat`), and your own photos and video clips, cut on a beat grid with a composed score and, if you like, a narrator. It runs the same engine as [Motion Studio](https://5am.app/ai-studio?mode=motion) on 5am.app, so a film made in the terminal is the same document, and renders the same pixels, as one made on the web.

> [!TIP]
> Building Three.js scenes or 3D Gaussian Splats? See the dedicated [3D, Three.js and Gaussian Splatting guide](motion-3d.md) for side-by-side Motion Studio vs CLI workflows, GPU Dyno reveal shaders, `.mjs` script patterns, and full 1080p SparkJS video examples.

A film is a **MotionDoc**: a small JSON file (`*.motion.json`). You can generate one, revise it in plain language, edit it by hand, narrate it, watch it play in your browser and look at it frame by frame for free, and export it as an MP4. Sample films with contact sheets: [`examples/motion/`](../examples/motion/README.md).

Requires CLI **v1.5.0** or later. Skia, `motion doctor`, `--engine` and the `lottie` layer are **from CLI v1.7.0**; earlier releases draw every still, sheet and render with Chrome or Chromium.

## Setup

```sh
5am update                    # the CLI
5am update --runtime-only     # the optional runtime (shared with image editing), then Skia, which draws the films
5am login                     # a token with write scope to export
5am motion doctor             # from CLI v1.7.0: checks Skia, the engine, and reports Chrome; free
```

| Command | Needs |
|---|---|
| `lint`, `fonts` | the runtime and Node.js 20+ |
| `generate`, `revise`, `narrate` | the above, a login, and Gemini access (your own key or AI credits); `--clip` also Skia and FFmpeg |
| `stills`, `sheet` | the runtime, Node.js 20+, Skia and FFmpeg (a login only for library photos and clips) |
| `preview` | the runtime, Node.js 20+, and a browser to watch in; films with video clips also Chrome or Chromium |
| `doctor` | the runtime and Node.js 20+; it checks Skia and Chrome, and needs Chrome only with `FIVEAM_MOTION_ENGINE=chrome` |
| `splat generate` | from CLI v1.9.0: works locally and offline with no runtime or login (FFmpeg needed only when `--from-audio` reads non-WAV video/audio) |
| `render`, `finalize` | what `stills` needs, and a login with **write** scope |
| `podcast clip`, `podcast episodes` | from CLI v1.8.92: a login (**write** scope for `clip`) and a show subscribed on [Episode Clips](https://5am.app/episode-clips); nothing else, since the clip is made on 5AM's servers |
| `podcast subscribe`, `shows`, `pause`, `resume`, `unsubscribe` | from CLI v1.8.94: a login (**write** scope for all but `shows`); nothing else |

The CLI finds FFmpeg through `--ffmpeg`, `$FFMPEG` or `PATH`, and Chrome through `--browser`, `CHROME_PATH` or the usual install locations. It downloads neither. On Linux as root (cloud agent VMs and containers), it starts Chrome without Chrome's own sandbox, which Chrome requires there.

### Engines

**Skia draws the films** (from CLI v1.7.0; before it, read Chrome wherever this page says Skia). Stills, sheets and renders are drawn by Skia, a native graphics library that needs no browser. `5am update --runtime-only` installs it for your computer right after the runtime, with the npm that comes with Node.js, and prints what it installed. When it cannot (npm is missing, the computer is offline, or there is no prebuilt Skia for the platform), the runtime is still installed and the command says why and exits 1. Each still, sheet and render then tries the install once more itself, and if that fails too it stops before anything is charged with:

```
Skia isn't installed: <reason>. Run `5am update --runtime-only` again, or render with --engine chrome.
```

Fix the reason and run `5am update --runtime-only` again. Nothing switches to Chrome on its own.

**Chrome is the fallback — and required for `webgl` layers.** `--engine chrome` on `stills`, `sheet` and `render`, or `FIVEAM_MOTION_ENGINE=chrome` for every command (the flag wins), draws with headless Chrome instead, as CLI v1.6.2 and earlier did. `skia` and `chrome` are the only engines. From CLI v1.8.103, [`webgl`](#webgl-3d-and-threejs-scenes) layers **do not run on Skia** (Skia is a 2D CPU canvas with no WebGL2 context): when a film includes a `webgl` layer, the CLI automatically switches that render to headless Chrome WebGL2 (using GPU when available, or SwiftShader on CPU-only machines) — including when `FIVEAM_MOTION_ENGINE=skia` is set in workflow environments. Only passing `--engine skia` explicitly refuses the render with an actionable error. If you need a Skia-only 3D render with no Chrome, use [`mesh`](#mesh-3d-point-clouds-voxels-and-models) instead:

| Layer kind | What it uses | Runs on Skia? | Runs on Chrome? |
|---|---|---|---|
| `webgl` (`three`, `threejs`, `canvas`) | Real Three.js / WebGL2 (declarative JSON scenes or local `.mjs` scripts) | **No** (auto-switches to Chrome; refused if `--engine skia` is passed) | **Yes** (GPU or SwiftShader CPU fallback) |
| `mesh` (`boxes`, `voxels`, `.obj`/`.glb` `model`) | Software-projected 2D polygons with flat directional shading | **Yes** | **Yes** |

Whatever the engine, `5am motion preview` plays the film in your browser and opens its video clips in Chrome. Otherwise a computer that renders 2D and `mesh` films with Skia needs no Chrome at all.

Fonts download from the 5AM fonts CDN on first use, checked against a hash, and are cached in `~/.5am/cache/motion/fonts`. To render without a network connection, download them all once and name the folder:

```sh
5am motion fonts --dir ~/motion-fonts            # every font a film can use, about 45 MB
export FIVEAM_MOTION_FONTS=~/motion-fonts
```

## Quick start

```sh
5am motion generate --brief "A 10 second launch film for a coffee app: bold type, a counter to 10,000 cups, an end card" \
  --format 9:16 --duration 10 -o coffee.motion.json
5am motion lint coffee.motion.json
5am motion sheet coffee.motion.json -o coffee.png
5am motion revise coffee.motion.json "warmer colours, slower ending" --in-place
5am motion narrate coffee.motion.json --script "Mornings, sorted. Order ahead and skip the line."
5am motion podcast episode.mp3 --brief "A minute for people who build with AI agents" -o clip.motion.json
5am motion preview coffee.motion.json
5am motion render coffee.motion.json -o coffee.mp4 --dry-run
5am motion render coffee.motion.json -o coffee.mp4 --fps 30
```

Every command prints one JSON document on stdout; progress goes to stderr. No command overwrites a file without `--overwrite`.

## What it costs

| Command | Cost |
|---|---|
| `generate`, `revise` | Gemini access (AI credits or your own key): one model call, plus at most one layout repair (from CLI v1.8.110, new films settle mechanical defects in code first, so many stay at one call) and one more try when a reply is cut off or is not valid JSON |
| `narrate` | Gemini access: one speech call |
| `lint`, `inspect`, `stills`, `sheet`, `preview`, `fonts`, `splat generate` | free (`lint --qa` adds one AI visual QA call: ~0.08–0.17 credits / under 1 credit, or 0 with a saved Gemini key; `splat generate` is 100% local & offline from CLI v1.9.0) |
| `render --draft` | free: a 360p draft with the sound and a DRAFT mark, made on your computer (from CLI v1.8.94) |
| `render --alpha` | from CLI v1.8.95: a transparent film costs what `render` costs (an export is 6 seconds or longer); with `--draft`, free |
| `render` | **20 AI credits** per export, on every account, including accounts with their own Gemini key; a podcast clip from `podcast` is **100 AI credits** (from CLI v1.8.4) |
| `podcast clip`, `podcast episodes` | from CLI v1.8.92: `episodes` is free; `clip` costs what an Episode Clips clip costs on 5am.app, and its result's `version.estimateCredits` is the estimate |
| `podcast subscribe`, `shows`, `pause`, `resume`, `unsubscribe` | from CLI v1.8.94: free. Each clip a show makes costs what an Episode Clips clip costs; `subscribe --dry-run` prints the estimate, and `--clip-latest` makes one right away |

Local photos are described with Gemini once (one small call each, cached), unless you pass `--no-describe`.

On AI credits, each model call first reserves the most it could cost and then settles at what it used; `5am credits` shows what calls still running have reserved, and `5am credits history` lists each call.

**Looking is free; the MP4 is what you pay for.** `stills` and `sheet` draw frames exactly as the export does, with the same "Made with 5AM.app" mark, and `preview` plays the film with its sound. From CLI v1.8.94, `render --draft` writes a free MP4 to check timing and sound: 360 pixels on the short side, no motion blur, and DRAFT across the frame. What the export adds is the full-size MP4 file itself: every frame encoded, with the composed score and the narration mixed into its sound track. Every `5am motion` CLI render keeps the small "Made with 5AM.app" mark (`watermarkCorner` moves it to another corner). `render --dry-run` checks the film and prints the price without charging anything.

## Sample films

Ten runnable showcase films and pipelines (kinetic type, charts, Lottie presets, Three.js WebGL2, SparkJS 3D Gaussian Splats, `splat generate`, and `motion explain`), each with its MotionDoc, animated preview, and contact sheet, are in [`examples/motion/`](../examples/motion/README.md). The three specs below, `mesh-voxels` from CLI v1.8.102 and the two `webgl` films from CLI v1.8.103, show the 3D and WebGL layers; copy them as they are. Every one passes `5am motion lint --strict`.

### Example: Pure-2D shaded 3D voxels (`mesh`)

From CLI v1.8.102. Uses `kind: "mesh"` with `render: "shaded"`, directional lighting, instanced `boxes`, CRT scanlines, a `chiptune` score, and `follow` text labels anchored to each bar's projected top (`podium:y24`, `podium:y25`, `podium:y26`). Because `mesh` is pure 2D math, this renders on **Skia** by default with zero GPU or Chrome required.

Watch it with sound: [MP4, 1.5 MB](https://assets.5am.app/blog-assets/cli-motion-mesh-voxels.mp4).

Save as `mesh-voxels.motion.json`:

```json
{
  "version": 1,
  "title": "3D Voxels in Skia",
  "format": "1:1",
  "duration": 8,
  "tempo": 120,
  "grain": false,
  "motionBlur": false,
  "watermarkCorner": "top-right",
  "palette": {
    "bg": "#0A0E1A",
    "ink": "#FFFFFF",
    "paper": "#0A0E1A",
    "accent": "#55FFFF",
    "accent2": "#FF55FF"
  },
  "fonts": {
    "display": "press-start-2p",
    "body": "jetbrains-mono",
    "mono": "jetbrains-mono"
  },
  "sound": { "style": "chiptune" },
  "effects": { "crt": { "scanlines": 0.14, "vignette": 0.2 } },
  "scenes": [
    {
      "id": "voxels",
      "beats": 16,
      "bg": "#0A0E1A",
      "layers": [
        {
          "kind": "mesh",
          "id": "podium",
          "render": "shaded",
          "x": 0,
          "y": 0.24,
          "size": 145,
          "tilt": 18,
          "spinY": 5,
          "light": [0.45, -0.75, -0.5],
          "ambient": 0.34,
          "stroke": "#05070E",
          "boxes": [
            { "id": "y24", "x": -1.35, "y": 0.45, "z": 0, "w": 0.72, "h": 0.9, "d": 0.72, "color": "#55FFFF" },
            { "id": "y25", "x": 0, "y": 0.1, "z": 0, "w": 0.72, "h": 1.6, "d": 0.72, "color": "#FF55FF" },
            { "id": "y26", "x": 1.35, "y": -0.35, "z": 0, "w": 0.72, "h": 2.5, "d": 0.72, "color": "#FFFF55" }
          ]
        },
        {
          "kind": "text",
          "text": "3D VOXELS IN SKIA",
          "x": 0,
          "y": -0.78,
          "size": 36,
          "fit": "shrink",
          "color": "#55FFFF",
          "unitEnter": "none"
        },
        {
          "kind": "text",
          "text": "PURE-2D SHADED MESH · ZERO WEBGL",
          "font": "mono",
          "x": 0,
          "y": -0.64,
          "size": 20,
          "fit": "shrink",
          "color": "#AAAAAA",
          "unitEnter": "none"
        },
        {
          "kind": "text",
          "text": "2024",
          "font": "mono",
          "size": 24,
          "color": "#55FFFF",
          "follow": { "anchor": "podium:y24", "dy": -50 },
          "unitEnter": "none"
        },
        {
          "kind": "text",
          "text": "2025",
          "font": "mono",
          "size": 24,
          "color": "#FF55FF",
          "follow": { "anchor": "podium:y25", "dy": -52 },
          "unitEnter": "none"
        },
        {
          "kind": "text",
          "text": "2026",
          "font": "mono",
          "size": 28,
          "color": "#FFFF55",
          "follow": { "anchor": "podium:y26", "dy": -58 },
          "unitEnter": "none"
        }
      ]
    }
  ]
}
```

```sh
5am motion lint mesh-voxels.motion.json --strict
5am motion render mesh-voxels.motion.json --draft
```

### Example: Declarative Three.js 3D bars (`webgl`)

From CLI v1.8.103. Uses `kind: "webgl"` with a pure-JSON `scene` (`camera`, `lights`, a wireframe `plane`, and `instancedBoxes` rendered via `THREE.InstancedMesh`). Each bar's height and position animate on the beat clock while exporting live screen-space anchors (`stage:q1` through `stage:q4`) for crisp 2D labels. Automatically routes to headless Chrome WebGL2 (with SwiftShader fallback when no GPU is present).

Watch it with sound: [MP4, 0.9 MB](https://assets.5am.app/blog-assets/cli-motion-webgl-bars.mp4).

Save as `webgl-bars.motion.json`:

```json
{
  "version": 1,
  "title": "Declarative Three.js 3D Bars",
  "format": "16:9",
  "duration": 8,
  "tempo": 120,
  "grain": false,
  "motionBlur": false,
  "watermarkCorner": "top-right",
  "palette": {
    "bg": "#080C18",
    "ink": "#F8FAFC",
    "paper": "#080C18",
    "accent": "#2DD4BF",
    "accent2": "#F472B6"
  },
  "sound": { "style": "house" },
  "scenes": [
    {
      "id": "bars3d",
      "beats": 16,
      "bg": "#080C18",
      "layers": [
        {
          "kind": "webgl",
          "id": "stage",
          "scene": {
            "background": "transparent",
            "camera": {
              "fov": 40,
              "pos": [
                [[0, -3.0], [16, 3.0]],
                [[0, 4.8], [16, 5.2]],
                [[0, 12.6], [16, 12.0]]
              ],
              "lookAt": [0, 2.3, 0]
            },
            "lights": [
              { "kind": "ambient", "color": "#FFFFFF", "intensity": 0.55 },
              { "kind": "directional", "color": "#FFFFFF", "intensity": 1.3, "pos": [6, 10, 8] },
              { "kind": "point", "color": "#2DD4BF", "intensity": 1.2, "pos": [-5, 4, 4] }
            ],
            "objects": [
              {
                "kind": "plane",
                "pos": [0, 0, 0],
                "rot": [-90, 0, 0],
                "size": [18, 18, 1],
                "color": "#1E293B",
                "wireframe": true
              },
              {
                "kind": "instancedBoxes",
                "instances": [
                  { "id": "q1", "x": -3.0, "y": [[0, 0.2], [6, 0.55]], "z": 0, "w": 1.05, "h": [[0, 0.4], [6, 1.1]], "d": 1.05, "color": "#38BDF8" },
                  { "id": "q2", "x": -1.0, "y": [[0, 0.2], [8, 0.95]], "z": 0, "w": 1.05, "h": [[0, 0.4], [8, 1.9]], "d": 1.05, "color": "#2DD4BF" },
                  { "id": "q3", "x": 1.0, "y": [[0, 0.2], [10, 1.35]], "z": 0, "w": 1.05, "h": [[0, 0.4], [10, 2.7]], "d": 1.05, "color": "#F472B6" },
                  { "id": "q4", "x": 3.0, "y": [[0, 0.2], [12, 1.8]], "z": 0, "w": 1.05, "h": [[0, 0.4], [12, 3.6]], "d": 1.05, "color": "#FACC15" }
                ]
              }
            ]
          }
        },
        {
          "kind": "text",
          "text": "DECLARATIVE THREE.JS IN JSON",
          "x": 0,
          "y": -0.80,
          "size": 50,
          "fit": "shrink",
          "color": "#F8FAFC",
          "unitEnter": "none"
        },
        {
          "kind": "text",
          "text": "LIVE 3D-PROJECTED ANCHORS · ZERO CUSTOM JS",
          "font": "mono",
          "x": 0,
          "y": -0.65,
          "size": 21,
          "fit": "shrink",
          "color": "#94A3B8",
          "unitEnter": "none"
        },
        { "kind": "text", "text": "Q1 · 1.4M", "font": "mono", "size": 23, "color": "#38BDF8", "follow": { "anchor": "stage:q1", "dy": -44 }, "unitEnter": "none" },
        { "kind": "text", "text": "Q2 · 2.3M", "font": "mono", "size": 23, "color": "#2DD4BF", "follow": { "anchor": "stage:q2", "dy": -44 }, "unitEnter": "none" },
        { "kind": "text", "text": "Q3 · 3.2M", "font": "mono", "size": 23, "color": "#F472B6", "follow": { "anchor": "stage:q3", "dy": -44 }, "unitEnter": "none" },
        { "kind": "text", "text": "Q4 · 4.5M", "font": "mono", "size": 26, "color": "#FACC15", "follow": { "anchor": "stage:q4", "dy": -48 }, "unitEnter": "none" }
      ]
    }
  ]
}
```

```sh
5am motion lint webgl-bars.motion.json --strict
5am motion render webgl-bars.motion.json --draft
```

### Example: Custom Three.js script with live anchors (`webgl` and `.mjs`)

From CLI v1.8.103. Pairs `"units": "screen"` (`0..1` coordinates) with a CLI-local ES module (`"script": "file:scenes/neon_pillars.mjs"`) that runs inside an isolated WebGL2 sandbox on Motion's exact frame clock. The script exports `setup(THREE, info)` and `draw(state, frame)` and calls `project([x, y, z])` to publish live 2D anchors (`stage:a`, `stage:b`, `stage:c`) for Motion's 2D text layers.

Watch it with sound: [MP4, 2.7 MB](https://assets.5am.app/blog-assets/cli-motion-webgl-script-pillars.mp4).

Save as `webgl-script-pillars.motion.json`:

```json
{
  "version": 1,
  "title": "Custom Three.js Script Pillars",
  "format": "9:16",
  "duration": 8,
  "tempo": 120,
  "units": "screen",
  "grain": false,
  "motionBlur": false,
  "watermarkCorner": "top-right",
  "palette": {
    "bg": "#060814",
    "ink": "#FFFFFF",
    "paper": "#060814",
    "accent": "#55FFFF",
    "accent2": "#FF55FF"
  },
  "fonts": {
    "display": "press-start-2p",
    "body": "jetbrains-mono",
    "mono": "jetbrains-mono"
  },
  "sound": { "style": "chiptune" },
  "scenes": [
    {
      "id": "neon",
      "beats": 16,
      "bg": "#060814",
      "layers": [
        {
          "kind": "webgl",
          "id": "stage",
          "script": "file:scenes/neon_pillars.mjs"
        },
        {
          "kind": "text",
          "text": "CUSTOM THREE.JS HOOK",
          "x": 0.5,
          "y": 0.11,
          "size": 34,
          "fit": "shrink",
          "color": "#55FFFF",
          "unitEnter": "none"
        },
        {
          "kind": "text",
          "text": "SANDBOXED WEBGL2 + LIVE 2D ANCHORS",
          "font": "mono",
          "x": 0.5,
          "y": 0.16,
          "size": 20,
          "fit": "shrink",
          "color": "#AAAAAA",
          "unitEnter": "none"
        },
        { "kind": "text", "text": "2024", "font": "mono", "size": 24, "color": "#55FFFF", "follow": { "anchor": "stage:a", "dy": -28 }, "unitEnter": "none" },
        { "kind": "text", "text": "2025", "font": "mono", "size": 24, "color": "#FF55FF", "follow": { "anchor": "stage:b", "dy": -28 }, "unitEnter": "none" },
        { "kind": "text", "text": "2026", "font": "mono", "size": 30, "color": "#FFFF55", "follow": { "anchor": "stage:c", "dy": -36 }, "unitEnter": "none" }
      ]
    }
  ]
}
```

Save beside it as `scenes/neon_pillars.mjs`:

```js
export function setup(THREE, { width, height }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 1.35);
  key.position.set(6, 12, 9);
  scene.add(key);

  const grid = new THREE.GridHelper(24, 24, 0xff55ff, 0x1e293b);
  scene.add(grid);

  const specs = [
    { id: 'a', x: -1.6, target: 1.7, color: 0x55ffff },
    { id: 'b', x: 0.0, target: 2.8, color: 0xff55ff },
    { id: 'c', x: 1.6, target: 4.2, color: 0xffff55 },
  ];
  const geo = new THREE.BoxGeometry(0.95, 1, 0.95);
  const bars = specs.map((s) => {
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: s.color, roughness: 0.35, metalness: 0.2 }));
    mesh.position.set(s.x, 0.5, 0);
    scene.add(mesh);
    return { ...s, mesh };
  });

  const crown = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.38, 0),
    new THREE.MeshStandardMaterial({ color: 0xffff55, emissive: 0xaa5500, roughness: 0.25 }),
  );
  scene.add(crown);

  return { scene, camera, bars, crown };
}

export function draw(state, { t, life, project }) {
  const p = Math.min(1, Math.max(0, t / 3.5));
  const ease = 1 - (1 - p) ** 3;
  const angle = -0.3 + (t / (life || 8)) * 0.6;
  state.camera.position.set(Math.sin(angle) * 13.8, 5.2, Math.cos(angle) * 13.8);
  state.camera.lookAt(0, 2.7, 0);
  state.camera.updateMatrixWorld();

  const anchors = {};
  for (const b of state.bars) {
    const h = Math.max(0.15, b.target * ease);
    b.mesh.scale.y = h;
    b.mesh.position.y = h / 2;
    anchors[b.id] = project([b.x, h + 0.15, 0]);
  }
  const topC = Math.max(0.15, state.bars[2].target * ease);
  state.crown.position.set(1.6, topC + 0.65, 0);
  state.crown.rotation.y = t * 2.4;
  anchors.c = project([1.6, topC + 1.25, 0]);
  return { anchors };
}
```

```sh
5am motion lint webgl-script-pillars.motion.json --strict
5am motion render webgl-script-pillars.motion.json --draft
```

## Commands

### `generate`

```sh
5am motion generate --brief "..." [--format 16:9|9:16|1:1] [--duration 6-90] \
  [--sound pulse|house|chiptune|ambient|minimal|none] [--tempo 84-160] [--photo ...] \
  [--cues cues.json] [--audio voice.m4a] -o film.motion.json
```

Writes a new film. The brief can come from `--brief-file` instead (`-` reads stdin). The model composes the film; a checker then looks for layout problems (text running into text or photos, unreadable timing, low contrast). From CLI v1.8.110, deterministic cleanup runs in code first on new films (saving a paid repair call when it clears everything), followed by at most one AI repair for problems code cannot fix, and a final cleanup pass. On `revise`, the AI repair runs before cleanup so hand-placed layout is not shifted before the model sees it. The result reports what is left:

```json
{ "output": "coffee.motion.json", "title": "…", "format": "9:16", "duration": 10, "scenes": 5,
  "photos": 0, "model": "gemini-3.8-flash", "calls": 1, "repaired": false, "tidied": [],
  "fixes": 0, "issues": [], "warnings": [] }
```

A film with `fixes` left still renders; a `revise` that names the issues usually clears them.

### `revise`

```sh
5am motion revise film.motion.json "make the headline shorter and the colours warmer" -o v2.motion.json
5am motion revise film.motion.json "slower ending" --in-place
```

Sends the film and your request to the model. `--format` and `--duration` re-lay out or retime the film (positions are relative, so a 16:9 film becomes a 9:16 one without edits). `--sound` swaps the music bed. From CLI v1.8.4, `--cues cues.json` keeps a film on its soundtrack ([On a soundtrack](#on-a-soundtrack-cues-and-fit)). From CLI v1.8.94, a film with tables, film tracks, overlays, lists or bars ([The film timeline](#the-film-timeline-tables-tracks-and-overlays)) is refused when the answer drops them, since the model was not taught them: edit such a film by hand, or pass `--force`.

### Photos

`--photo` adds your photos to a film (up to 12), on `generate` or `revise`:

```sh
5am motion generate --brief "Our wedding day in five beats" --photo ./ceremony.jpg --photo ./dance.heic -o wedding.motion.json
5am motion generate --brief "Trip highlights" --photo media:<library-media-id> -o trip.motion.json
```

- **Formats:** JPEG, PNG, WebP, GIF and HEIC (HEIC is converted on your machine).
- **Local photos** are stored in the film as paths relative to it (`"src": "file:photos/ceremony.jpg"`): keep them beside the film when you move it.
- **Library photos** (`media:<id>`) are stored by their library id, as Motion Studio stores them, and downloaded when the film renders.
- **On `revise`**, `--photo` replaces the film's photos. A photo already in the film keeps its place in the layers.

### Video clips

`--clip` adds video clips (up to 12 from CLI v1.8.102; 4 before), on `generate` or `revise`, from files or your library:

```sh
5am motion generate --brief "A product demo built around the screen recording" --clip ./demo.mov -o demo.motion.json
5am motion revise demo.motion.json "open on the dashboard close-up" --clip ./demo.mov --clip media:<library-media-id> --in-place
```

- **Any format FFmpeg reads.** Skia reads each clip through FFmpeg and the `ffprobe` beside it, ProRes and HEVC included. With `--engine chrome`, the CLI opens each clip in Chrome first, and a clip Chrome cannot play as it is (ProRes, some HEVC, an unusual sound track) gets a copy made with FFmpeg, cached in `~/.5am/cache/motion/proxies`; the film still names your file.
- **Stored like photos:** local clips as paths relative to the film, library clips by their id.
- **Auto-probed dimensions and duration (from CLI v1.8.102):** for hand-written `file:` clips, `width`, `height`, and `duration` may be omitted — `lint`, `inspect`, `stills`, `sheet`, and `render` auto-fill them with `ffprobe` and warn when hand-written values disagree with the file on disk.
- **On `revise`**, `--clip` replaces the film's clips.
- **Twelve at most.** A film plays up to 12 clips (from CLI v1.8.102; 4 before), and `lint` warns about the rest, which are dropped with every layer that plays them (from CLI v1.8.100, the warning names them). For even more footage, join clips into one file with `5am media concat a.mp4 b.mp4 ... --output all.mp4`, cast that one file, and give each video layer its part with `in` and `out`, in seconds into the joined file.
- **Their sound** is muted unless the clip's layer sets a `volume` (0 to 1), as in Motion Studio: ask for it in the brief or a `revise`, or edit the film.

### `narrate`

```sh
5am motion narrate film.motion.json --script "..." [--voice Kore] [--mood "bright and quick"]
5am motion narrate film.motion.json --script-file script.txt --overwrite
```

Speaks the script with the same voices and speech model as Motion Studio's Sound tab, and saves the take beside the film: `film.narration.wav` and `film.narration.json`. From then on `lint`, `stills`, `sheet`, `preview` and `render` include it (pass `--no-narration` to leave it out, or `--narration other.narration.json` for another take). The music lowers under the voice in the export, as on the web.

- **Fit the film.** A take longer than the film is refused, never cut or sped up: shorten the script or lengthen the film. About 45 to 65 words fill 30 seconds. The speech call is made either way.
- **Settle the film's length first.** After a `revise`, the old take still plays; narrate again with `--overwrite` if the words should change.
- **Voices:** Kore (the default), Puck, Charon, Zephyr, Aoede, Sulafat and the other Gemini voices; a wrong name lists them all.
- **A recording instead** (from CLI v1.8.4): `--audio voice.m4a` uses a recording you have (any audio or video file) as the take, with no speech call. It stays in stereo at 48 kHz and is mixed the same way.

### On a soundtrack: cues and `fit`

From CLI v1.8.4. When the audio comes first (a voice-over with clips of a podcast between its lines), lay the film out on it instead of timing scenes by hand:

```sh
5am motion generate --brief "A clip for episode 781" --format 9:16 --cues cues.json --audio voice.m4a -o clip.motion.json
5am motion fit clip.motion.json --cues cues.json --in-place
```

The cue sheet says when each scene starts and what it shows; `say` (optional) is what is heard then:

```json
{ "cues": [
  { "at": 0, "show": "Cover: the podcast, episode 781" },
  { "at": 10.3, "show": "Airbnb is building a company brain for AI agents" },
  { "at": 23.4, "show": "EVEREST: the company brain", "say": "we call it Project Everest" }
] }
```

- `generate --cues` writes one scene per cue and starts each exactly on its second (to the frame); `revise --cues` keeps a revision on them. `--audio` makes the recording the film's take and its length (up to 90 seconds).
- `fit` moves an existing film's scenes onto a sheet for free, with no model call; it needs one scene per cue. Its result lists the scenes it stretched by more than half. From CLI v1.8.94, a film it writes to another folder (`-o`) still finds its font files, photos and clips: their paths are rewritten from there.
- The first cue is at 0; a scene runs at least 1 second and at most 64 beats (about 30 seconds at 128 BPM). Do not render a fitted film with `--duration`: that retimes every scene evenly, off the cues.
- A film on a soundtrack shows only what the cues give: no number, statistic or name they do not state.

### `podcast`: a clip of an episode in one command

From CLI v1.8.4. Real clips of the conversation, joined by narrator lines, with a film laid out on them:

```sh
5am motion podcast episode.mp3 --brief "A minute for people who build with AI agents" -o clip.motion.json
5am motion podcast episode.mp3 --script-only -o clip.motion.json        # write the script and stop
5am motion podcast episode.mp3 --script clip.script.json -o clip.motion.json --overwrite
5am motion render clip.motion.json -o clip.mp4
```

Gemini reads the episode's transcript (made and cached if you do not pass `--transcript`), picks the guest's strongest moments by transcript line, so every cut lands on what was said, and writes a few narrator lines between them, each part with what the screen shows. The narrator lines are spoken (`--voice`, `--mood`), the clips are cut at word boundaries, every part is brought to the same loudness, and the film's scenes start as their parts are heard. The episode's cover art becomes the film's photo when the file has one.

- **The script is yours to edit.** `clip.script.json` lists the parts in seconds: change a narrator line, move a clip's `clip: [from, to]`, reorder, then run again with `--script`. Only the lines whose words changed are spoken again.
- **Beside the film:** the script, the cue sheet (`clip.cues.json`), `clip.parts/` (spoken lines and `soundtrack.wav`) and the take.
- **Cost:** the transcription when it is not cached, one call for the script, one speech call per new line, and the film, all on your Gemini access. The export is **100 AI credits**: `render` prices a film as a podcast clip while its `clip.script.json` is beside it. It carries the "Made with 5AM.app" mark, as every CLI film does.
- **A script cut off is asked for again (from CLI v1.8.95).** The script call has room for a long answer, and one that still stops at Gemini's length limit is asked for again with less thinking, without using up the one retry for a script that runs too long: at most three calls for the script. On AI credits you are charged only for what is used.

From CLI v1.8.5:

- **An episode link works too.** Give an HTTPS link to the audio, such as the MP3 in your RSS feed, and it is downloaded first. Links to private addresses, responses that are not audio, files over 512 MB and episodes over three hours are refused.
- **Ask for a change in plain words.** `--from` and `--revise` make a new version of a film you already have:

  ```sh
  5am motion podcast --from clip.motion.json --revise "Use the later version of that quote" -o v2.motion.json
  ```

  A change to the look ("bigger cards") keeps the soundtrack and does not fetch the episode again. A change to the quotes or the narration rewrites the script from the same transcript, and only the lines that changed are spoken again. Ask for a new narrator ("use Puck", "sound brighter") and every line is spoken again in the new voice.
- **Your look.** `--brand-kit default`, or a kit's name or ID, dresses the film in your account's brand kit, its logo included.
- **Never past 90 seconds.** A soundtrack that runs past the film's 90 seconds is planned again once, shorter, and the result says how long the first one ran (`shortenedFrom`).

From CLI v1.8.6:

- **Names spelled as the episode spells them.** A transcript can mishear a name. `--episode-info episode.json` gives the script writer the episode's own facts: `show`, `title`, `number`, `author`, `people` (`[{"name": "...", "role": "guest"}]`) and `notes` (the show notes as text). Without it, the file's own tags stand in (an MP3's title, album, artist and comment). Names are spelled from these facts; every other fact still comes from what is said in the episode, because show notes carry sponsor reads and offer codes. The facts used are saved beside the film as `clip.episode.json`.
- **A fact check before you pay.** The result's `factCheck` lists what the film shows that the episode does not give: a number nobody says (a counter or a dial is read where it lands, and a number said in words, like "two point four million", counts as said), or a name spelled unlike the episode's. It changes nothing: fix the script, or ask for a change with `--revise`, before `motion render`.

  ```json
  "factCheck": {"numbers": 3, "names": 2, "findings": [
    {"kind": "number", "scene": 5, "layer": "dial", "text": "84%", "value": "84%"},
    {"kind": "name", "scene": 1, "layer": "text", "text": "DR. ALISON REYES", "value": "ALISON", "expected": "Allison"}]}
  ```

### `podcast subscribe` and `podcast shows`: Episode Clips from the terminal

From CLI v1.8.94. Subscribe to a podcast without opening the website: 5AM then checks its feed every hour and clips each new episode on its servers, and each clip arrives in the show's Producer chat and your library.

```sh
5am motion podcast subscribe --feed https://feeds.example.com/show.xml --dry-run       # the show, its newest episode and a clip's price; saves nothing
5am motion podcast subscribe --feed https://feeds.example.com/show.xml --clip-latest   # subscribe, and clip the newest episode now
5am motion podcast shows                                                               # your shows: ids, status, the URL each was subscribed with
5am motion podcast pause --feed <show>                                                 # and: resume --feed <show>
5am motion podcast unsubscribe --feed <show> --yes
```

- **Subscribing is free.** Episodes already out are not clipped, unless `--clip-latest` asks for the newest one now. It has to be one the show could clip by itself (an audio link, at most two weeks old, at most three hours long), and it starts within a couple of minutes. If no episode qualifies, the result says so and points to `episodes` and `clip`.
- **`--dry-run` first** to see the show's name, its newest episode and what a clip costs (`estimateCredits`, and `requiredCredits`, what to keep available to start one). Nothing is saved.
- **A show you already have** is reported, not added again (`alreadySubscribed: true`). `--clip-latest` then does nothing, so use `clip`.
- **The show's settings** shape every clip it makes, and all of them are optional: `--brief`, `--voice` (a voice name, as `podcast --voice` takes), `--mood`, `--format` (9:16, 16:9 or 1:1), `--length` (15 to 90 seconds), `--brand-kit` (`default`, or a kit's name or ID) and `--cta` (the line each clip ends with; by default "Listen to" and the show's name).
- **`shows`** lists your shows with their `id`, `title`, `status` (active or paused), the `feedUrl` each was subscribed with, and its `settings`. Pass an id or that URL as `--feed` to the other commands. A feed URL can hold a private subscriber's token: the table hides its query, the JSON keeps it, so don't post the JSON.
- **`pause`** stops new clips until **`resume`**. A clip already waiting to start gives its slot back. Resuming checks the feed at once, but episodes that came out during the pause are not clipped by themselves; clip one with `clip --episode`.
- **`unsubscribe --yes`** removes the show and its Producer chat, and every clip not yet delivered is cancelled and refunded. Clips already delivered, their pages and the show's album stay in your library. If it stops part way while refunds are checked, run it again later. To stop new clips without removing anything, use `pause`.
- **The limits are the web's:** a few shows per account (the refusal says how many), a public `https` feed, and the clip rules below. Each refusal says why and what to do next.
- `subscribe`, `shows`, `pause`, `resume` and `unsubscribe` are subcommands, so an episode file with one of those names is given to `motion podcast` as `./<name>`.

### `podcast clip` and `podcast episodes`: clip a show you subscribe to, now

From CLI v1.8.92. For a show you subscribe to (on [Episode Clips](https://5am.app/episode-clips), or with `podcast subscribe` from CLI v1.8.94), `clip` asks 5AM to clip one of its episodes right away instead of waiting for the next new episode. Nothing renders on your computer: the clip is made on 5AM's servers, the same clip the show's Producer makes for a new episode, and it arrives in the show's Producer chat. `episodes` lists the show's episodes with their ids.

```sh
5am motion podcast episodes --feed https://feeds.example.com/show.xml   # episodes and their ids, 20 a page, newest first
5am motion podcast clip --feed https://feeds.example.com/show.xml       # the newest episode, never an older one
5am motion podcast clip --feed <show id> --episode <episode id>
5am motion podcast clip --episode <episode id>                          # the show is found for you
```

- **Name the show** with `--feed`: its id, or the feed URL you subscribed with. The command never subscribes: a URL that matches none of your shows is refused and nothing is queued. Upper or lower case in the address, `http://` for `https://` and a default port make no difference. A trailing slash does, because the server keeps it: `/show.xml` and `/show.xml/` can be two different shows.
- **Without `--episode`, only the newest episode.** A clip costs credits and one of the show's two episodes a day, so `clip` never moves on to an older episode you did not name. If the newest cannot be clipped, it stops and names that episode, its id and the reason. To clip an older one, find its id with `episodes` and pass `--episode`.
- **`episodes` is free and only reads.** Each episode has its `id`, `title`, `canCreateClip`, `clipUnavailableReason` (set when it cannot be clipped; `canCreateClip` false without a reason means it already has a clip) and `estimateCredits`. `--page 2` lists older ones.
- **An episode is clipped once.** If it already has a clip, nothing new is queued: the result says `alreadyClipped: true` and shows that clip with its real progress, such as running or "Show paused".
- **The rules are the web's:** two episodes per show a day, a paused show, episodes that cannot be clipped, and your AI credits (a clip short of credits waits for them in the Producer chat). Each refusal says why and what to do next.
- **For scripts:** `clip` prints `{feedId, showTitle, episodeId, episodeTitle, alreadyClipped, version, next}`, where `version` has `id`, `version`, `status`, `estimateCredits`, `requiredCredits`, `url` and `progress`. `--json` prints only the `version` object, with `created` (false: the episode already had this clip).
- `clip` and `episodes` are subcommands, so an episode file literally named `clip` or `episodes` is given to `motion podcast` as `./clip` or `./episodes`.

### `explain`: grounded animated explanatory videos

From CLI v1.9.0. `5am motion explain` turns any idea — scientific concepts, facts, tutorials, local codebases, documents, PDFs, photos, videos, or public HTTPS pages (`--url`) — into a verified, animated explanatory video under 10 minutes (`10` to `595` seconds) with optional narration and/or synced captions.

```sh
# Conceptual / scientific explainer with Google Search grounding + hybrid 2D/3D/WebGL + Nano Banana illustrations
5am motion explain --prompt "How CRISPR-Cas9 edits DNA step by step" --duration 180 --style science --draft -o crispr.mp4

# Codebase walkthrough (strictly skips .env*, keys, credentials, and .gitignore paths)
5am motion explain ./cli/internal/vedl --prompt "How VEDL compiles edits" --style code-walkthrough --duration 120 --script-only -o vedl.mp4

# Resume after reviewing/editing the script, or revise an existing workspace
5am motion explain --from vedl.explainer --draft -o vedl.draft.mp4
5am motion explain --from vedl.explainer --revise "Slow down chapter 2 and add a 3D diagram" -o vedl-v2.mp4

# Captions-only silent explainer (no voice-over) with free local studio music
5am motion explain --prompt "5 surprising facts about neutron stars" --narration off --captions pop --duration 60 --draft -o stars.mp4

# Zero-cost preflight: check engines, chapter count, and export credit breakdown
5am motion explain --prompt "How GPS uses general relativity" --duration 240 --dry-run --pretty
```

From CLI v1.9.0, `5am motion explain --max-repair-rounds 1` allows one model repair per chapter after the initial generation. Visual and semantic checks share that limit. Set it to `0` to disable repairs. For quiet dialogue, a boost requires matching source audio and applies only where the approved beat and the visible video layer overlap.

From CLI v1.9.0, the explainer skips a directory scan with a warning when an applicable `.gitignore` cannot be read safely or exceeds the `1 MiB` limit (explicitly named files still work, subject to the sensitive-file guard). Companion splat manifests (`.splat.json`, falling back to `.manifest.json`) supply authoritative facts and cut times only when both their recorded byte count and `output_sha256` digest match the asset. Duration labels across seconds, milliseconds, minutes (`min`/`mins`/`minutes`), and hours (`hr`/`hrs`/`hours`) keep their units during grounding and alignment so values like `1.5 mins` evaluate to 90 seconds and cannot authorize unrelated bare table metrics.

- **Accuracy first:** Local inputs are scanned into `evidence.json` (never reading `.env*`, private keys, or credential files). Naming a file yourself overrides `.gitignore`, but never that guard: a file inside a `secrets`, `.ssh`, `.aws`, `.gnupg`, `.kube`, or `.docker` folder, or a link to one, is skipped with a warning. `evidence.json` keeps excerpts of the files it read, so check the `.explainer` folder before you share it. External facts are verified with Gemini Google Search grounding (`--grounding auto|on|off`) into `facts.json` with web citations. A two-layer **Claim Verification Gate** checks verbatim code snippets, unit-, sign-, role-, and media-scoped on-screen and table numbers (retaining units, signs, and common punctuation such as `:` and `-` across both corpus and output so long-form clip durations like `"5.6-second"` or `"5.6 seconds"` stay unit-bound, never authorize unrelated percentages or bare table metrics, and stay scoped to their own clip `media_id`), typed role-bound and media-scoped `BoundFact` numbers (pinning durations per semantic role such as `audio_lead`, `clip_duration`, and `target_duration`, preserving explicit `0` values distinct from unknown probe durations, and scoping per clip `media_id` while retaining global facts), and bilingual (English + Persian) directional causality across narration, on-screen copy, and data tables before spending audio or render credits, and locks on-screen Motion layers to verified facts. **A paid export needs a script that passed this check**, before any export credit is spent. Errors stay on record when you resume, revise or edit: they clear only when the changed script passes a new check. If Gemini cannot be reached to check it (or returns a malformed audit response), the export waits too, and so does a previously required `facts.json` or `evidence.json` that is missing or cannot be read. Changing any words in the film counts as a changed script, the Sources card included. `--allow-unverified` exports it as it is. A `--draft` still renders, and its report lists the errors.
- **Editing and resuming a script:** `--from <folder>` (or `--script <plan.json>`) makes the film the script describes. A `--format`, `--narration`, `--voice`, `--mood`, `--captions` or `--citations-card` you type always wins over it. The project keeps its settings, so the printed next command does not repeat them, and your edits stand. Its sources go with the script: resumed into another folder (`--work-dir`), it is still checked against them (an occupied destination project requires `--overwrite` / `--yes`, and early refusals before workspace mutation leave existing destination files and any prior `report.json` unchanged). Files you name on a resume are merged into `evidence.json` (preserving prior stable `E*`/`M*` IDs, refreshing edited files in place, assigning new unique IDs for added files, and remapping fresh `BoundFact` `media_id` references to those resolved stable IDs so repeated merges stay idempotent), and `--dry-run` counts the Sources card they add. `--duration`, `--style` and `--audience` shape the writing, so they need `--revise`. `--music` changes the soundtrack without redrawing the picture. Every chapter and beat needs its own `id` (letters, digits, `-` and `_`), or none at all to have one filled in.
- **Audio-first, dialogue-preserving footage, forced-aligned captions & deep caching:** Narration (`--narration on|off`, `--voice`, `--mood`) is spoken per beat first (cached by content hash in `<work-dir>/audio/tts/`) so every animated scene cut lands on exact spoken cadence. On fresh runs and `--revise` (not on plain `--from`/`--script` resumes), when projected narration exceeds `--duration` by more than 10%, a pre-render budgeting pass automatically tightens non-protected narrator beats (leaving `clip_audio_mode: "keep"` dialogue untouched while enforcing word budgets, original language/script, bound-fact retention, and a fresh factual audit against sources, reverting if remeasured TTS runtime does not improve) before composing Motion scenes. Chapters past 84 seconds auto-split cleanly at a beat boundary to stay under Motion Studio's 90-second cap. When captions are enabled (disable with `--captions none`), `--align-words` (`stt` default via `gemini-3.5-transcribe`, or `proportional` for deterministic script-only word timing) controls narrator word timestamps: in `stt` mode, forced alignment keeps approved script wording verbatim with measured STT timestamps, falls back to `proportional` timing with a warning if STT fails or returns no usable words, and flags `narration_alignment_mismatch` (triggering review and blocking `--strict-qa`) when STT diverges past the `15%` WER threshold, drops a spoken beat, or omits, alters, changes the unit of (including seconds vs milliseconds, minutes, hours, or non-duration units such as percent), or swaps the role of any media-scoped bound fact regardless of WER (while accepting equivalent units such as `2300 milliseconds` and `2.3 seconds` and retaining approved wording; the pre-render rewrite guard applies the same unit- and role-preserving check). Beats demonstrating real spoken dialogue or audio/editing concepts (`clip_audio_mode: "keep"`, or `"duck_under_narrator"` to talk quietly over footage) preserve original clip audio (>= `-42 dBFS` verified on the final MP4, including when reusing a cached single-film render). Automatic preserved-dialogue subtitle projection targets `clip_audio_mode: "keep"` beats only: for each referenced clip, implicit sibling sidecars are searched in order — `<stem>.captions.en.json`, `<stem>.captions.json`, then `<stem>.transcript.json` — applying the directory scan's current `.gitignore` policy (including nested `.gitignore` rules, negations, and resolved symlink targets, failing closed if an applicable `.gitignore` is non-regular or unreadable; `evidence.json` records `explicit_input` provenance so only files directly named by the caller—never prior directory-scan entries or legacy catalogs without provenance—override `.gitignore`, and never the sensitive-file guard), the sensitive-file guard (including resolved symlinks and `--exclude`), non-blocking regular-file/size bounds (rejecting FIFOs and special files prior to open for sidecars, `.gitignore`, and companion `.splat.json` manifests), and beat-window overlap validation (preserving authored segment text verbatim when all words survive uncropped, and rebuilding from retained words only when cropped or empty) before falling back to bracketed transcript lines (or `on_screen_text` with a notice on silent explainers when no transcript exists). A beat's `caption_override` takes precedence whenever it differs from the source transcript (e.g., a translation, mapped line-by-line onto source timestamps when line counts align); all sidecar/transcript timestamps are source-clip seconds relative to beat start, trimmed to the beat window and shifted onto the output timeline. The final projected caption stream carries each beat's clip identity (`media_refs`) and is verified against media-scoped `BoundFacts` without altering verbatim dialogue, surfacing contradictions (`caption_fact_mismatch`) for review and blocking `--strict-qa`. Chapter checkpoint records store both the deep content hash (covering the `.motion.json` and the actual bytes of every referenced `.spz`/`.ply`/`.splat` Gaussian splat, script, image, video clip, and narration WAV) and the rendered output's SHA-256 digest and byte size so replacing either an input asset or an output file immediately invalidates the checkpoint on `--from` resume. When resuming into a separate `--work-dir`, both the destination and source checkpoints (and validated source chapter `.motion.json` files) are checked so unchanged verified chapters are reused without overwriting destination renders or double-charging. Paid checkpoint reuse requires a verifiable recorded output digest (and corrupt checkpoints stop paid exports — even after `--draft` or `--script-only` previews — instead of silently dropping source requirements): if a legacy checkpoint lacks an output SHA-256 digest, `--from` stops before rendering with the complete re-render credit cost (including the VEDL master fee when applicable) and recovery instructions — passing a fresh `--work-dir` preserves verification metadata and any verified chapters while re-rendering only legacy chapters.
- **3D visibility on resume.** From CLI v1.9.0, when a chapter requires 3D, its stage must be renderable (`scene` or `script`, not an empty stub, bare top-level `splat`, or dropped overlay `group`) and visibly active (positive clamped `scale` and eased `opacity > 0.002`) for part of the chapter, matching the Motion Studio engine. A missing, empty, or hidden stage triggers `missing_required_3d_stage`, while custom script injection replaces declarative stages even inside nested groups. With `--webgl off`, the explainer regenerates cached chapters that contain WebGL layers, even hidden ones. Unchanged chapters (including PR H resumes, preserving persisted Visual QA reports) that satisfy the current setting remain eligible for reuse.
- **Hybrid visual mix & studio audio:** Motion 2D kinetic graphics (`drawing` SVG diagrams/globes, `graph`, `counter`, `note` arrows, `cursor`, `mono` code plates) + pure-Skia `mesh` 3D + sandbox-tested Three.js `webgl` 3D scenes (`--webgl auto|on|off`, gracefully falling back to Skia `mesh` when Chrome is absent) + Style-Bible-matched Nano Banana illustrations/cutouts (`--images auto|off`, `--max-images 8`) + opt-in Omni 1.2 Flash video b-roll (`--ai-video`, `--max-ai-videos 2`). Free local studio music (`--music-engine local`) ducks under narration automatically (`--music none` or `--music-engine lyria` also supported). Timed sound effects (`--sfx auto|subtle|balanced|rich|off`) use VEDL's dedicated `sfx` bus (local DSP or complex Lyria foley + RMS onset trim + `gemini-decision-2` audio QA, isolated from voice loudness and music ducking) instead of Motion's procedural bleeps.
- **Caption-safe layouts, semantic & Visual QA & single corner mark:** When `--captions` (`auto|clean|bold|minimal|karaoke|pop|none`) is active, Motion chapters automatically reserve the exact VEDL subtitle band (`--caption-pos bottom|top|center`) so burned captions never collide with headlines, charts, or labels. Each chapter runs both deterministic **MotionDoc semantic linting** (auto-stripping parenthetical hex color tokens from viewer text and flagging exposed hex/CSS tokens, cut-phase timing mismatches under Motion's normalized half-beat scene clock and transition reveal windows, media-scoped bound-fact contradictions resolved by scene ID or beat timing window, and `scene_overcrowded` simultaneous visible text-layer violations — from CLI v1.9.0, max `4` simultaneous visible text/badge/note/pill-text layers on requested or rendered 3D/WebGL/splat chapters including nested groups and film overlays, and max `5` on standard 2D chapters, enforced consistently across initial synthesis, repair rounds, and all `--from` resume paths (current digests, legacy digests, and cross-directory resumes) alongside active 3D stage verification (`missing_required_3d_stage`, rejecting dropped or `opacity: 0` stages when 3D is requested, while `--webgl off` recursively strips all 3D/WebGL/splat layers and aliases across groups and film overlays); single-headline, >=35% open-space, and single-marker composition targets are prompt guidance while `scene_overcrowded` is the deterministic sweep check; consolidate or stagger labels to resolve it) and contact-sheet Visual QA (`--max-repair-rounds`, retaining the highest-scoring clean round); from CLI v1.9.0, any unresolved chapter visual/semantic QA, alignment, or factual verification failure stops **before** spending paid export credits under `--strict-qa` (exit non-zero, `0` export credits charged), setting `review_required: true` with explicit `review_reasons` in `report.json`. On assembled VEDL exports, post-render `media edit measure` can only inspect the finished file: when `measure` flags a defect or cannot run (or when post-render dialogue QA flags silent demonstration audio), `review_required: true` is recorded and `--strict-qa` exits non-zero (keeping the rendered file and its export fee). Any outcome with `review_required: true` skips `--album` / `--new-album` upload, including on non-strict runs. The `"Made with 5AM.app"` mark is placed strictly in the bottom-left corner without duplicate VEDL corner marks.
- **Length:** plans run 10 to 595 seconds. If the spoken narration really comes to 10 minutes or more, the run stops before any illustration or export and says how much to cut; lines you leave alone are not spoken again.
- From CLI v1.9.0, `5am motion explain` checks the selected renderer before spending on a render job, including drafts. `--script-only` skips this check. Run `5am motion doctor` to diagnose Skia. For a manually selected checkout runtime, set `MOTION_SKIA_CANVAS` to the absolute path of the `package.json` where you installed `@napi-rs/canvas`.
- From CLI v1.9.0, simple whooshes, impacts and transitions use local DSP. A complex cue can incur one metered Lyria generation, even if QA rejects it. The fallback is a quiet local accent or room tone. Use `--sfx off` to disable sound effects or `--sfx-diagnostics` to save rejected WAVs and QA reports under `<work-dir>/assets/sfx/rejected-sfx-*`. These files are private and off by default.
- **What it costs:** `--dry-run`, `--script-only` / `--plan-only`, and `--draft` spend **0 export credits** (Gemini calls use your key or AI credits; local studio music is free). Paid exports reuse existing Motion + VEDL pricing: a short single-film explainer (`<= 90 s`, `--captions none`, and no `--sfx subtle`, `balanced` or `rich`) renders directly via Motion (**20 AI credits**); multi-chapter or captioned explainers, and any with those sound effects, render checkpointed chapters sequentially (**20 AI credits per chapter**; unchanged chapters with a verified checkpoint output digest are reused without double-charging on `--from` resume) plus one VEDL master export (**50 AI credits**). With `--from`, `--dry-run` quotes the saved script with the same settings and timing the run will use. Speech can only be timed once it is spoken: if it makes the export cost more than quoted, the run stops before charging any export credits and says the new price, and running it again goes ahead. That covers the export only: the Gemini calls made up to then (planning, speech) are metered as they happen, and lines already spoken are not spoken again.

### `splat generate`

From CLI v1.9.0. Compiles real audio recordings (`--from-audio`), CSV/JSON datasets (`--from-csv`), safe parametric math formulas (`--formula`), or a generic `SplatSpec` JSON (`--spec`) into Niantic `.spz` v2 or binary 3DGS `.ply` Gaussian splats plus a companion `<stem>.splat.json` manifest — 100% local and offline, **0 AI credits** (also available in MCP as `motion_splat_generate`).

```sh
5am motion splat generate --from-audio clip.mov --start 101.625 --duration 5 \
  --highlight "0..1.25:J-cut audio lead:#FF6B35" -o voice.spz
5am motion splat generate --from-csv metrics.csv --x date --y revenue --z margin \
  --color region --style ribbon -o chart.spz
5am motion splat generate --formula "x=cos(u)*(3+cos(v));y=sin(v);z=sin(u)*(3+cos(v))" \
  --u 0..6.283 --v 0..6.283 --style surface -o torus.ply
5am motion splat generate --spec waveform.spec.json -o waveform.spz
```

Key flags: `-o`/`--output`, `--spec`, `--from-audio` (`--start`, `--duration`, `--highlight`), `--from-csv` (`--x`, `--y`, `--z`, `--color`, `--size`, `--opacity`), `--formula` (`--t`, `--u`, `--v`, `--span`), `--style`, `--palette`, `--budget` (default `14000`), `--seed`, `--format spz|ply`, `--force` (bypass verified SHA-256 cache), and `--ffmpeg`. See [Procedural Gaussian Splats from Audio, Data and Math](https://5am.app/cli/docs/motion-3d#procedural-gaussian-splats-from-audio-data-and-math) in the 3D guide for full spec and manifest details.

### `lint`

```sh
5am motion lint film.motion.json [--format 9:16] [--duration 12] [--fps 30] [--resolution 1440p] [--strict] [--qa]
```

Free and offline. It prints:

- what the normalizer would change (`warnings`);
- the fields the engine ignores (`unknown`, from CLI v1.8.94): a misspelt field, or one the engine does not have, with the field meant when it looks like a typo, for example `scenes[0].layers[2].sise: unknown field, ignored (did you mean "size"?)`;
- layout issues: `issues`, each of level `fix` or `note`, and `fixes`, the count of `fix` ones. A layer is named by its place in your film (`scenes[0].layers[7]`), even when the normalizer dropped one before it (from CLI v1.8.94; before, the numbering skipped the dropped layer);
- the frame count and the render size;
- `fonts`, the face each font role draws with, one entry per face with its `roles` (from CLI v1.8.100: Inter and JetBrains Mono are listed too, and the `hand` face only when the film writes in it, in a note, a chapter name or a layer set in `"hand"`; before, it listed the catalog faces a render downloads), and `fontFiles` (from CLI v1.8.94), the font files the film names by path, each with its roles and the file it found;
- `timeline` (from CLI v1.8.94): each scene's first beat, seconds and frames, as `inspect` prints it.

A fix that moves a layer names both fields that place it (from CLI v1.8.100): `dx`/`dy` in design units and `x`/`y` in half-frames, with the value to set, for example `move it down 64 units, "dy" +64 (to 64) or "y" +0.072 (to 0.322) (y counts half-frames: y 1 is 889 units in 9:16)`. See [Units and coordinates](#units-and-coordinates).

From CLI v1.8.100, a `note` names the characters a layer's face cannot draw, as drawn (a text in capitals checks the capitals), for example `"✓" (U+2713) is not in Anton (the display font), so it draws in Inter; set fonts.display to a face that has it (inter, ...)`. The character still draws, in Inter (JetBrains Mono for the mono role), or as an empty box when no face the film loads has it. Emoji are never named, and a font file only once the CLI has read it.

From CLI v1.8.102, `lint` also checks:

- **Bar-chart category label collisions (`fix`):** flags adjacent chart labels under `bars`/`blocks` that touch or overlap, naming both labels, the overlap in units, and a suggested `labelSize` or chart `width`.
- **Missing local `file:` assets (`fix`):** verifies local `file:` clips, photos, `webgl` scripts, `mesh` models, `sound.src` audio beds, and `anchorsSrc` sidecars on disk so `lint --strict` catches broken paths before rendering.
- **Mid-scene text swaps (`fix`):** flags any two overlapping text layers whose on-screen windows overlap by more than 0 beats (previously a 0.25-beat grace hid accidental swap collisions).
- **Dial-ring collisions (`fix`):** checks text boxes against a dial's actual ring circle (`radius` + ring thickness), not just its readout.
- **Stacked text.** From CLI v1.8.107, `lint` suggests a single shift per affected layer, including neighbours a move would push into. Apply the shifts together and run `lint` again. If layers push in opposite directions and the shifts cannot clear the stack, a note suggests spreading the layers out, reducing text sizes or staggering their timing.
- **Headline wraps and shrink scaling (`note`):** reports when a headline at `size >= 40` wraps to 2+ lines (using the real font metrics) or when `fit: "shrink"` scales text down below 98%.
- **Watermark safe area (`fix`/`note`):** flags layers overlapping the reserved "Made with 5AM.app" corner box (respecting `watermarkCorner`).

From CLI v1.8.104, pass `--qa` to render a temporary 12-frame contact sheet and run automated visual QA, adding `visual_qa` (calibrated defect probabilities for clipped text, overlapping layers, weak contrast, blank frames, and a 0–3 composition score) to the JSON output (typically **~0.08–0.17 credits**, under 1 credit per check, or `0` 5AM credits with a saved Gemini key). Without `--qa`, `lint` stays free and offline.

It exits 0 even with issues; read `fixes`. With `--strict` (from CLI v1.8.94; also on `inspect` and `render`) it prints the same and exits 3 when there is any unknown field, any warning or any `fix` issue, so a script stops before an export of a film that is not what you wrote. A `note` passes.

### `inspect`

From CLI v1.8.94. Free; it draws nothing.

```sh
5am motion inspect film.motion.json                    # the timeline
5am motion inspect film.motion.json --times 2,4.5      # every layer at 2 s and 4.5 s
5am motion inspect film.motion.json --frames 120 --fps 30
```

Without `--times` or `--frames` it prints the film's `timeline`, offline: the tempo, the length of a beat (`beatSec`), and each scene's start and end in beats, in seconds and in frames (`startFrame` is the first frame drawn in the scene, `endFrame` the first frame of the next), with the transition that plays over the end of the scene before. Use it to lay a film on a reference video's timestamps.

With moments (up to 48) it measures every layer there as the export draws it:

| Field | What it says |
|---|---|
| `path` | where the layer is in the film: `scenes[2].layers[1]`, with a group's layers below it |
| `label` | what it shows: a text's words as drawn there (a table's row filled in), a photo's description, a list's active row (from CLI v1.8.95; before, `list`), else its `id` or its kind |
| `visible`, `hidden` | whether it shows, and if not why: `before-start`, `after-end`, `transparent` (under 5% opacity), `off-frame`, or `empty` (text whose table row leaves its words empty) |
| `box`, `corners` | its footprint in the export's pixels (`x`, `y`, `w`, `h`), and its four corners only when it is turned (from CLI v1.8.94; before, always) |
| `frame` | `inside`, `partial` or `outside` the frame |
| `opacity` | how opaque it is there, groups and fades included |
| `text` | for text: the `font` drawn (`family`, `weight`, `sizePx`, `capPx`), `fitScale` (below 1: the text was shrunk to fit its width), `overflow`, and each line's words and box |

While a transition plays, both scenes' layers are listed, each where the transition has it: a push or a whip moves its scene, a zoom scales it, and a fly sends its biggest words through the lens. A scene the transition is not showing (the new one before an iris opens, the old one once a zoom has passed it) reads `transparent`. A wipe, circle, blinds, tiles, split or glitch uncovers the new scene in place, so both keep their boxes. `stills --boxes` draws the same boxes on the frames.

### `stills` and `sheet`

```sh
5am motion stills film.motion.json --times 0.5,4,9.5 --out-dir stills
5am motion stills film.motion.json --frames 0,120,240 -o stills --fps 30
5am motion sheet film.motion.json -o sheet.png --count 24
5am motion sheet film.motion.json -o moments.png --times 1.5,4,9.25
```

Free PNGs drawn exactly as the export would draw them, watermark included and with the export's motion blur: chosen frames (up to 48 per call), or a contact sheet of evenly spaced ones (`--count`, 24 by default, up to 48; frame i of n sits in the middle of the i-th of n equal stretches of the film, at (i + 0.5) / n of it). Neither replaces an existing file without `--overwrite`. `stills` writes into the folder `--out-dir` names, or `-o` (from CLI v1.8.100); every `motion` command takes `--out` for its output too (from CLI v1.8.100). Look at a sheet before you export. A checker cannot judge a weak contrast, a word on a busy part of a photo or a fact the brief never gave; your eyes can.

`--boxes` (from CLI v1.8.94) draws each visible layer's box and a label naming it, and each line of text, and prints the layers as [`inspect`](#inspect) does under `inspect`. With `--compact` (from CLI v1.8.95) it prints, for each frame, only the visible layers, each with its `path`, `label` and `box`: the part you read to place things, at a fraction of the size.

`sheet --times` (from CLI v1.8.95) draws a sheet of chosen moments in seconds (up to 48) instead of evenly spaced frames, each on the frame it falls on: lay your film's sheet beside a reference video's stills taken at the same moments. Pass `--count` or `--times`, not both.

### `preview`

```sh
5am motion preview film.motion.json [--no-open]
```

Opens the film in your browser with its sound: play, pause, scrub and loop (space and the arrow keys work too). Leave it open while you edit: whenever you save the film, or narrate it again, the page updates in place. A save that does not load keeps the last good film playing and shows the error. The preview draws at your window's size, without the export's motion blur; `sheet` shows exact frames. Stop it with Ctrl-C.

### `render`

```sh
5am motion render film.motion.json -o film.mp4 [--fps 60|30] [--resolution 1080p|1440p] [--album <name-or-id> | --new-album <name>]
5am motion render film.motion.json --dry-run
5am motion render film.motion.json -o draft.mp4 --draft [--deterministic]
5am motion render film.motion.json -o film.mp4 --true-peak -1.5
5am motion render film.motion.json --audio-only [-o film.m4a | -o film.wav]
5am motion render overlay.motion.json -o overlay.mov --alpha
```

**A free draft** (from CLI v1.8.94): `--draft` writes an MP4 to check timing and sound, and so does every render while the CLI is not signed in (`note` says so). It is 360 pixels on the short side at 30 fps, without motion blur or grain, with the film's whole sound and "DRAFT" across the frame; it reaches no server and costs nothing. `--resolution`, `--fps`, `--dry-run` and the album flags are for exports and are refused with it. The result has `draft: true`, the normalizer's `warnings`, and, under `next`, the command for the export. Without `-o` (from CLI v1.8.100) the draft is `<film>.draft.mp4` beside the film (`<film>.draft.mov` for a transparent film), replaced by every draft; a named `-o` is never replaced without `--overwrite`, since it could be a paid export. From CLI v1.8.100 its sound is encoded as the export's (AAC at 192 kb/s), so its peak and loudness predict the export's; before, it was encoded at a lower bitrate, which measured a higher peak than the export.

An export, in this order:

1. The CLI loads every font, photo, clip and the narration. A film that cannot render stops here, and nothing is charged.
2. It reserves the export (20 AI credits; 100 for a podcast clip). Without enough credits it stops here, and nothing is rendered.
3. It renders every frame and composes the sound.
4. It charges the reservation and writes the MP4. `--album` / `--new-album` also upload it to your library.

Ctrl-C, a stop signal (SIGTERM) or a failed render releases the reservation. A render killed outright (a command timeout that kills the process, a restart) cannot, so its reservation stays for 24 hours; see [`finalize`](#finalize) for releasing it sooner.

`--dry-run` does step 1 and prints the price, size, frame count and whether the film has sound, without rendering or charging anything. It needs no `-o` (from CLI v1.8.100); with one, it also checks that the file is free to write. From CLI v1.8.100 it also prints the normalizer's `warnings` and `balanceCredits`, what the account can spend on one export (an export is paid from a single credit bucket: the plan's allowance or purchased credits). From CLI v1.8.102 it also prints the full bucket breakdown (`totalCredits`, `allowanceCredits`, `purchasedCredits`, `lifetimeCredits`, `maxSingleChargeCredits`, and `canAfford`) so it reconciles directly with `5am credits` (which also emits additive `*_credits_exact` and `summary_exact` fields whenever balances are fractional from CLI v1.8.102). When `maxSingleChargeCredits` is less than the price, `note` explains the single-bucket rule and `next` is `5am credits buy`. With `--alpha`, a film longer than 15 seconds is refused (pass `--duration 15` to retime it) instead of being squeezed to 15 seconds.

The MP4 is H.264 and AAC, 1080 pixels on the short side by default (1440 with `--resolution 1440p`), at 60 fps by default. Every frame has motion blur (disable with `"motionBlur": false` from CLI v1.8.102), film grain (disable with `"grain": false` or set a custom intensity `0..0.15` from CLI v1.8.102) and a small "Made with 5AM.app" mark in the bottom-right corner (move to any corner with `"watermarkCorner"` from CLI v1.8.102). Don't add a "made with" line of your own: the film would show two, and `lint` flags one. With Skia on an Apple M1 Max, a 15-second 9:16 film at 1080x1920 rendered in 42 to 54 seconds at 60 fps (17 to 22 frames a second) and in about 33 seconds at 30 fps, measured while other work was running on the computer; a smaller computer takes longer. `--workers` sets how many workers draw at once (Skia's threads, or Chrome's pages with `--engine chrome`); the default suits the machine's cores and memory. From CLI v1.8.107, pass `--deterministic` on `render` (including with `--draft`) for bit-exact, hash-repeatable MP4/MOV output across runs (single-threaded libx264 without VBV, bitexact mux/filter flags, and software AAC; slower than the default multi-threaded encode).

**The sound's peak.** The mix is limited to -2 dBTP before it is encoded; AAC's encode then lands it at about -1 dBTP. `--true-peak` (from CLI v1.8.100), a limit from -9 to -0.1 dBTP such as `--true-peak -1.5`, measures the encoded file itself and, when its sound peaks higher, encodes the sound again a little quieter (the picture is copied as it is, so nothing else changes), until it is at or under the limit. The result's `truePeak` says what happened: `limitDbtp`, `encodedDbtp` (before), `finalDbtp` (delivered) and `trimDb` (how far the sound was turned down; 0 when it was already under). It works on an export, a draft and `--audio-only`, and changes nothing about the price.

**The sound alone** (from CLI v1.8.100): `--audio-only` writes the film's sound without its picture: the score, the narration and the clips' sound, mixed exactly as the export mixes them, as AAC in an `.m4a` (192 kb/s, as the export) or as a `.wav`. It is free and local, like a draft: no frames are drawn, the film's fonts and photos are never read, nothing is charged, and nothing reaches the server unless a clip comes from your library. Without `-o` it writes `<film>.m4a` beside the film, replaced each time. A film with no sound (`"sound": "none"`, no narration and no clip sound) or a transparent film has none to write, and the video flags (`--dry-run`, `--draft`, `--alpha`, `--fps`, `--resolution`, the album flags) are refused with it.

**Repeatable renders.** From CLI v1.8.107, use `--deterministic` to compare Skia drafts or exports by hash. Keep the film, assets, machine, runtime and FFmpeg version the same. This option decodes clips in frame order, uses one encoder thread, strips input metadata and enables bit-exact encoding for MP4 and transparent ProRes MOV. MP4 uses software AAC and drops the bitrate cap. Rendering can take longer. Chrome and WebGL can still produce different pixels across runs.

**A transparent film** (from CLI v1.8.95): `--alpha`, or `"transparent": true` in the film, renders it with an alpha channel, to lay over a video in an editor (Final Cut Pro, DaVinci Resolve, ffmpeg's `overlay`). Nothing is drawn behind the layers: the scenes' backgrounds, gradients and vignettes are left out, so the video shows through. The file is ProRes 4444 with its alpha in a `.mov` (name the output `.mov`), without sound. A transparent film is an *insert*: 1.5 to 15 seconds, no score, no narration, no film grain, and clips play muted. The "Made with 5AM.app" mark is a small badge in the top-right corner (top left when the film's own `mark` logo is top right). `stills` and `sheet` take `--alpha` too: stills are PNGs with transparency, and a sheet shows the frames on a checkerboard.

- Put words on a plate: a text layer's `box`, or a shape behind them. The video under a transparent film can be any colour, so `lint` reads words against their own plate, and words with nothing of the film's own under them are a fix.
- A scene's `bg` is not drawn, but it is still the colour the graphic is designed against: text without a `color` takes ink or paper against it, as in any film.
- An export is 6 seconds or longer; render a shorter transparent film with `--draft` (free, 360p, with the DRAFT mark and the badge).
- ProRes 4444 is large: about 3 MB a second for a lower third at 1080x1920 and 30 fps, and up to 28 MB a second for a film whose whole frame is busy (twice that at 60 fps).

### `finalize`

If the charge in step 4 is refused (credits ran out while rendering), the film (an MP4, or a `.mov` for a transparent film) is kept for 24 hours and the error names the command that pays for it:

```sh
5am credits buy                          # a payment link (pay on any device), then waits
5am motion finalize <requestId>          # pays and saves the film (-o puts it elsewhere)
5am motion finalize                      # lists the renders kept on this computer
5am motion finalize --unfinished         # releases the reservations of renders that stopped partway
```

Do not render again to recover: a second render is a second export. `finalize` never charges twice, so it is also safe after an uncertain outcome.

From CLI v1.8.95, a transparent film is finalized to a `.mov` (any case, `.MOV` too): `finalize <requestId> -o overlay.mp4`, or an `-o` with no extension, is refused with the name to use instead (`overlay.mov`).

From CLI v1.6.1, the list gives each kept render a `state` and what to do next:

| `state` | Meaning | What to do |
|---|---|---|
| `rendered` | every frame is in the kept file, waiting for payment | `5am motion finalize <requestId>` |
| `rendering` | another process is still on it | wait for it to finish |
| `stopped` | it ended before its last frame (killed or crashed): there is nothing to pay for | `5am motion finalize --unfinished` releases its reservation |

**Unfinished exports.** An account can hold at most 10 reserved, unpaid exports at a time. Renders that finish, fail or are stopped with Ctrl-C never get near that, but each render killed partway keeps one for 24 hours, and an 11th export is refused with `too_many_pending_exports`. From CLI v1.6.1 the error says how many are held and when the oldest clears; run `5am motion finalize --unfinished` on the computer that made them, or wait for that time.

### `doctor`

```sh
5am motion doctor [--browser /path/to/chrome]
```

From CLI v1.7.0. Free, and it renders nothing. It checks the engine your renders use first, then the other one: it loads Skia and draws one pixel with it, and launches Chrome the way `--engine chrome` does. On a computer with Skia and no Chrome:

```json
{ "browser": "", "ok": true, "engine": "skia",
  "chrome": { "ok": false, "error": "No executable Chrome/Chromium found. ..." },
  "skia": { "ok": true, "nativeCanvasVersion": "1.0.11" } }
```

`engine` is the engine renders use on this computer: `skia`, or `chrome` with `FIVEAM_MOTION_ENGINE=chrome`. Only that engine decides `ok` and the exit code: with Skia, a Chrome that does not launch is reported in `chrome` (and on stderr) and the check still passes; with Chrome, a missing Skia is reported and passes. When the engine renders use fails, `ok` is `false`, its block has the reason in `error`, and the command exits 1. `browser` is the Chrome that launched, or `""`. Run it on a new computer, or in the environment a scheduler or an agent renders in.

## The film file

A MotionDoc is plain JSON, saved as `*.motion.json`. `generate` and `revise` write one; this section is the whole format, so a person or an agent can write or edit a film by hand. Every field is optional unless its table says **required**, and a field left out means its default. After each edit, run `5am motion lint`: it prints what the engine repaired and the layout problems left (see [What the engine repairs](#what-the-engine-repairs)). The [sample films](../examples/motion/README.md) are worked examples.

```json
{
  "version": 1,
  "title": "Quarter in motion",
  "format": "1:1",
  "duration": 6,
  "tempo": 120,
  "palette": { "bg": "#060D0C", "ink": "#060D0C", "paper": "#EFEAE0", "accent": "#EA580C", "accent2": "#5EEAD4", "muted": "#0D9488" },
  "fonts": { "display": "inter", "body": "inter", "mono": "jetbrains-mono" },
  "sound": { "style": "minimal" },
  "scenes": [
    { "id": "bars", "beats": 12, "bg": "bg", "layers": [
      { "kind": "graph", "style": "bars", "values": [12, 19, 27, 41], "labels": ["Q1", "Q2", "Q3", "Q4"], "draw": [0.3, 1.8] }
    ] }
  ]
}
```

(That palette is the built-in `dawn`, the one the sample films use. Six seconds at 120 BPM is 3 bars, so the one scene is 12 beats.)

### Units and coordinates

- **Beats.** Time is counted in beats, four to a bar, and each scene counts its own beats from 0. A beat lasts 60 / BPM seconds (0.5 s at 120 BPM).
- **Tempo.** `tempo` is a target (84 to 160 BPM). From CLI v1.8.102, if your hand-authored scenes add up to a non-whole number of bars (for example 22 beats in 10 s at 132 BPM = 5.5 bars) whose implied BPM sits within `84..160` and within 4.5 BPM of `tempo`, the engine preserves every scene's exact beat count without rescaling. Otherwise it snaps to the nearest whole number of bars (`duration x tempo / 240`), stretches or squeezes scenes on a half-beat grid, and names the scenes causing the gap in a warning.
- **Design units.** Sizes, widths, radii and offsets are design units, where the frame's short side is always **1000** (`U = min(widthPx, heightPx) / 1000`, so `U = 1.08` at 1080p and `1.44` at 1440p). Because `9:16` is `1000 x 1777.78` design units, its half-height is **888.89** (not 960):

  | Format | 1080p pixels | Design box (`2*hw x 2*hh`) | Half-frame (`hw, hh`) | 1 design unit at 1080p (`U`) | Safe wrap width (`2*(hw-70)`) |
  |---|---|---|---|---|---|
  | `9:16` | `1080 x 1920` | `1000 x 1777.78` | `500, 888.89` | `1.08 px` | `860` |
  | `16:9` | `1920 x 1080` | `1777.78 x 1000` | `888.89, 500` | `1.08 px` | `1637.78` |
  | `1:1` | `1080 x 1080` | `1000 x 1000` | `500, 500` | `1.08 px` | `860` |

  The export's resolution never changes a layout.
- **Positions & `units`.** By default (`"units": "frame"`), `x` and `y` are fractions of the half-frame from the centre: `x: -1` is the left edge, `x: 1` the right, `y: -1` the top and `y: 1` the bottom. From CLI v1.8.102, set `"units"` on the document or on any layer to:
  - `"frame"` (default): `-1..1` from centre (`x * hw, y * hh`),
  - `"screen"`: `0..1` from top-left (`(x - 0.5) * 2 * hw, (y - 0.5) * 2 * hh`), matching browser/WebGL normalized coordinates,
  - `"px"`: 1080p reference pixels from top-left (`1080x1920`, `1920x1080`, or `1080x1080`), scaled cleanly at any export resolution.
- **Offsets.** `dx` and `dy` add design units after `x` and `y`. Stack lines with them (`"dy": -90` and `"dy": 90`): units keep the same spacing in every format. A `dx` or `dy` between -1 and 1 would move nothing you could see, so the engine reads it as a fraction added to `x` or `y`, with a warning.
- **Safe area & watermark box.** Text wraps inside the frame less 70 units on each side. Keep anything that matters within 0.85 of the centre in `x` and `y`. The mandatory "Made with 5AM.app" mark reserves a `226 x 20` design-unit box inset `44` units from its corner (`bottom-right` by default; movable via `watermarkCorner` from CLI v1.8.102). In `9:16` bottom-right, that covers roughly `x: +230..+456, y: +835..+855` (design units).
- **Scene beats and layer beats.** Some beat fields count from the scene's first beat, the others from the layer's own `start` (for a layer that starts at 0 they are the same):
  - **Scene beats:** `start` and `end`; the keyframes of positions, `scale`, `rotate`, `opacity`, a picture's `zoom` and `amount`, the camera and a gradient; the camera's `focus[].at` and `shake.beats`; a pill's `states[].at`, a cursor's `moves[].at`, a picture's `frame.at` and a photo set's `reflow[].at`. A click and the change it causes share one clock that way.
  - **Layer beats:** everything else, such as `draw`, `erase`, `count`, `fill`, `sweep`, `write`, `strike`, `playhead`, `morphAt`, `dissolve`, `collapse` and `flyThrough`; the `at` of particles, lines and grid waves, of a text's `dot` and `highlight` and of a note's `arrow`; every `motion` timing; and the keyframes of a grid's `tilt`, `yaw` and `zoom` and of the rings' `bend`.
  - **Seconds:** a video layer's `in` and `out` count seconds of footage, so a tempo change never retimes a clip.

### Animating values

A field whose value is marked *Num* in the tables takes one of three forms:

| Form | Example | What it does |
|---|---|---|
| A number | `"opacity": 0.6` | Holds that value. |
| Keyframes | `"x": [[0, -1.4], [1, 0, "outBack"]]` | Up to 32 `[beat, value, ease]` entries. Before the first key the value is the first key's; after the last, the last key's. |
| An oscillator | `"y": { "osc": "sine", "amp": 0.05, "period": 4 }` | Swings for as long as the layer shows. |

**Keyframes.** The ease belongs to the key it arrives at: it shapes the move from the key before. A key without one eases `inOut`. Keys are sorted by beat and their values clamped to the field's range.

| Ease | The move into the key |
|---|---|
| `linear` | at a constant speed |
| `in`, `out`, `inOut` | starts gently, ends gently, or both (`inOut` is the default) |
| `inExpo`, `outExpo`, `inOutExpo` | the same, much sharper |
| `outQuart` | a long, firm settle |
| `inOutSine` | the softest start and end |
| `outBack` | overshoots and settles back |
| `inBack` | pulls back before it leaves |
| `outElastic` | springs past the value and wobbles in |
| `outBounce` | bounces on arrival |
| `hold` | stays on the previous value, then jumps at the key (a step). From CLI v1.8.94 a step lands on a frame of the export: before, the frame it fell in showed both values faintly, through the motion blur |
| `smooth` | from CLI v1.5.1: see below |
| `springSnappy`, `springSmooth`, `springBouncy`, `springGentle` | from CLI v1.9.0: analytic damped-spring physics curves (`f(0)=0`, `f(1)=1`) for keyframes and `camera.focus[].ease` |

Most eases stop at every key. From CLI v1.5.1, `smooth` on every key after the first joins those keys into one continuous move that never stops at the keys in between, never overshoots, and only starts and ends gently: use it for a camera move through three or more keys (`generate` adds it to such camera moves when the model names no ease). On a single key it is a gentle ease in and out.

**Oscillators** are `{ "osc", "base", "amp", "period", "phase" }`, and run on scene beats (on layer beats for a grid's `tilt`, `yaw` and `zoom` and a ring's `bend`, as keys do there):

| Field | Value | Default |
|---|---|---|
| `osc` | `sine`, `triangle`, `saw`, `square` | `sine` |
| `base` | the value it swings around | 0 |
| `amp` | how far it swings either way (**required**) | |
| `period` | beats per cycle, 0.125 to 64 (**required**) | |
| `phase` | the fraction of a cycle it starts at (0.25 is a quarter on) | 0 |

`base` is 0 unless you set it, so an oscillating `scale` needs `"base": 1`.

```json fragment
{ "kind": "shape", "shapes": ["circle"], "size": 24,
  "x": [[0, -1.3], [1.5, 0, "outBack"]],
  "y": { "osc": "sine", "amp": 0.06, "period": 2 },
  "scale": { "osc": "triangle", "base": 1, "amp": 0.1, "period": 1 } }
```

### The document

| Field | Value | Default | What it does |
|---|---|---|---|
| `version` | `1` | `1` | The format's version. |
| `title` | text, up to 80 characters | `Untitled motion` | The film's name. The HUD shows it, and it seeds the randomness when there is no `seed`. |
| `format` | `16:9`, `9:16`, `1:1` | `16:9` | The frame. `revise --format` re-lays a film out. |
| `duration` | seconds, 2 to 90 for lint/stills/sheet/preview/`--draft` (from CLI v1.8.102; paid exports remain 6 to 90; 6 to 60 before CLI v1.8.4); an insert 1.5 to 15 | 15 (an insert: 4) | The length; the tempo snaps to it. |
| `transparent` | `true` | none | From CLI v1.8.95: the film has an alpha channel and no background, and `render` writes ProRes 4444 in a `.mov` (see [`render`](#render)). Makes the film an insert. |
| `profile` | `insert` | none | From CLI v1.8.95: a graphic for someone else's video: 1.5 to 15 seconds, no sound, no grain. A transparent film is always one. |
| `tempo` | BPM, 84 to 160 | 128 | The target tempo (see [Units and coordinates](#units-and-coordinates)). |
| `units` | `frame`, `screen`, `px` | `frame` | From CLI v1.8.102: default coordinate space for layer `x`/`y` across the film (overrideable per layer). |
| `watermarkCorner` | `bottom-right`, `top-right`, `bottom-left`, `top-left` | `bottom-right` | From CLI v1.8.102: which corner holds the mandatory "Made with 5AM.app" mark, so it never collides with bottom-right status chrome. |
| `grain` | `false`, `true`, or `0` to `1` | `0.28` (exports) | From CLI v1.8.102: film grain intensity (`true` uses the `0.28` baseline); set `false` for crisp pixel art, UI demos, or 3D renders. |
| `motionBlur` | `false`, `true` | `true` (exports) | From CLI v1.8.102: set `false` to disable multi-sample shutter blur for crisp pixel/retro frames (also speeds up renders). |
| `effects` | `{ "pixelate", "posterize", "palette", "dither", "crt", "bloom", "grade" }` | none | From CLI v1.8.102 (and `bloom` / `grade` from CLI v1.9.0): deterministic post-processing pass applied before overlays (also available per scene): retro `pixelate` (block size 2–32), `posterize` (2–16), `palette`, `dither` (`"none"`, `"bayer4"`, `"bayer8"`), `crt`, plus 2D cinematic `bloom` (`true` or `{ "strength", "threshold", "radius" }`) and filmic `grade` (`{ "contrast", "saturation", "temperature", "vignette" }`). |
| `anchors` | `{ "<name>": { "units", "clock", "samples": [{ "at", "x", "y", "visible" }] } }` | none | From CLI v1.8.102: named 2D anchor tracks sampled over film seconds or beats for layers with `follow` (can also come from `anchorsSrc` or live `webgl`/`mesh` layers). |
| `anchorsSrc` | `file:<path>.json` | none | From CLI v1.8.102: local JSON sidecar containing named anchor tracks (merged into `anchors` and hashed into the export receipt). |
| `seed` | a whole number | taken from the title | Seeds everything random (particles, jitter, the score): the same seed draws the same frames. |
| `palette` | a preset's name, or six colours | `dawn` | See [Palettes](#palettes). |
| `fonts` | a face per role | see [Fonts](#fonts) | |
| `sound` | `{ "style": ... }`, or the style's name | `pulse` | The score, sound effects, or custom audio bed. See [Sound](#sound). |
| `feel` | a feel's name | `punchy` | How every action motion moves. See [Feel](#feel). |
| `hud` | `true`, `false` | `false` | A designer HUD over the film: title, bar counter, timecode and crop marks. From CLI v1.8.4, `generate` leaves it off unless the brief asks for a HUD, a timecode or a bar counter. |
| `hudStyle` | `default`, `editorial` | `default` | From CLI v1.9.0: when `hud` is `true`, `editorial` draws delicate 4-corner registration brackets, a top-left mono scene/chapter index, and a thin top-right progress rule. |
| `chapters` | `true`, `false` | `false` | A chapter scrubber along the bottom: a diamond per chapter, a tick per bar, a playhead, and the current chapter's name written in the `hand` face. Name chapters on the scenes that start them (`chapter`); 3 to 8 short lowercase names suit explainers and tutorials. |
| `photos` | up to 12 photos | none | The photos the film may show. See [Photos and clips](#photos-and-clips). |
| `clips` | up to 12 clips (4 before CLI v1.8.102) | none | The video clips it may play. |
| `mark` | `{ "photo", "corner", "size" }` (`photo` **required**) | none | A logo held in a corner of every frame, drawn whole (never cropped or graded): `photo` is a photo's id from `photos`, `corner` is `top-left` (the default), `top-right`, `bottom-left` or `bottom-right`, and `size` the height of its box, 40 to 240 units (default 90; a wide logo stops at 320 across). On 5am.app a brand kit sets it. |
| `scenes` | 1 to 48 scenes (24 before CLI v1.8.4) | a title card of the `title` | The film, scene after scene. See [Scenes](#scenes). |

Narration is not part of the film file: `narrate` saves the take beside it. The "Made with 5AM.app" mark is drawn by the renderer on every frame (bottom-right by default, or whichever corner `watermarkCorner` names from CLI v1.8.102), and no field turns it off. Words of your own that say it again are a `lint` fix (from CLI v1.8.100).

#### Palettes

A palette is six colours, named by token. Wherever a colour goes, give a token or a hex value (`#rgb` or `#rrggbb`); tokens keep a film recolourable with one edit. From CLI v1.8.97 a layer's colours may carry an alpha, `#rgba` or `#rrggbbaa` (`"#FFFFFF22"` is white at 13%; before, such a colour was dropped with a warning). The values inside a `palette` object itself are hex only, and opaque, as are a scene's `bg` and `gradient`: everything else is read against them, so an alpha there is dropped with a warning.

| Token | Used for |
|---|---|
| `bg` | the default scene background |
| `ink` | the dark colour, for text and lines on light backgrounds |
| `paper` | the light colour, for text and lines on dark backgrounds |
| `accent` | the main highlight: dots, highlighted words, the first shape |
| `accent2` | a second highlight |
| `muted` | a quiet colour, for soft surfaces and gradients |

Text, counters, dials, clocks, rings, grids, lines and meshes without a `color` take `ink` or `paper`, whichever reads on the scene's background. `"palette": "neon"` names a preset; an object sets the tokens itself, and any token it leaves out comes from `dawn`.

| Preset | `bg` | `ink` | `paper` | `accent` | `accent2` | `muted` |
|---|---|---|---|---|---|---|
| `dawn` | #060D0C | #060D0C | #EFEAE0 | #EA580C | #5EEAD4 | #0D9488 |
| `paper` | #EFEAE0 | #111111 | #FBF7EF | #E8453C | #3B3FF0 | #F2C230 |
| `neon` | #0A0A12 | #0A0A12 | #F5F5FF | #FF3D81 | #3DFFD0 | #6B5BFF |
| `mono` | #0E0E0E | #0E0E0E | #F4F4F2 | #F4F4F2 | #9A9A96 | #3A3A38 |
| `citrus` | #FFF4D6 | #1B1A17 | #FFFDF6 | #FF6B1A | #2F6BFF | #FFC21A |
| `ocean` | #04162B | #04162B | #EAF6FF | #35C2FF | #FFB23F | #1B4B8A |

#### Fonts

`fonts` names a face for each of four roles:

| Role | Draws | Default |
|---|---|---|
| `display` | text and counters (their default role) | `inter` |
| `body` | text with `"font": "body"`, and pill labels | `inter` |
| `mono` | text with `"font": "mono"`, and counter labels | `jetbrains-mono` |
| `hand` | notes and the chapter scrubber's names | `caveat-bold` |

A face is a font id, or the face's name as written (`"Bebas Neue"`); anything else falls back to the role's default, with a warning. Two faces are built in: `inter` (a bold grotesk, the default) and `jetbrains-mono` (technical, weights 400 to 600). Every other face is one of the 5AM catalog's, each with one weight: a layer's `weight` cannot make it bolder or lighter. Italic text in `instrument-serif` draws `instrument-serif-italic`; other faces are slanted. `5am motion fonts --dir` downloads them all.

| Category | Font ids |
|---|---|
| Display | `bebas-neue`, `anton` (a tall condensed poster face), `archivo-black`, `bungee`, `russo-one`, `righteous` |
| Sans | `oswald-bold`, `montserrat-extrabold`, `poppins-bold`, `rubik-extrabold` |
| Rounded | `fredoka-bold`, `nunito-black`, `lilita-one` |
| Serif | `playfair-display-extrabold`, `dm-serif-display`, `abril-fatface`, `cinzel-bold`, `instrument-serif` (editorial), `instrument-serif-italic` |
| Script | `pacifico`, `caveat-bold` (handwriting), `permanent-marker`, `kaushan-script` |
| Comic | `bangers`, `luckiest-guy` |
| Retro and tech | `press-start-2p`, `space-mono-bold`, `orbitron-extrabold` |
| Japanese | `noto-sans-jp-black`, `zen-maru-gothic-bold`, `dela-gothic-one`, `mochiy-pop-one`, `reggae-one`, `kosugi-maru`, `yusei-magic`, `shippori-mincho-extrabold`, `hachi-maru-pop` |
| Arabic and Persian | `vazirmatn-extrabold`, `cairo-extrabold`, `rakkas` |
| Korean | `black-han-sans`, `jua` |

**A font file** (from CLI v1.8.94, the CLI only): a role may name a `.ttf` or `.otf` file by its path relative to the film, `"display": "file:fonts/Brand-Bold.ttf"` (at most 10 MB; a WOFF or a `.ttc` collection is refused: convert it). The CLI loads it for every render, still and preview, and a text's `size` is then that face's real cap height. Its weight is the file's: one file is one face. `lint` reads its widths from the file, and never judges its scripts. Motion Studio on the web cannot load it and draws the role's default face. A revision written to another folder keeps pointing at the file.

**A font file in your account** (from CLI v1.8.95): a film from the web may name one of your own font files, `"display": "file:brand-fonts/<id>.ttf"` (the fonts you upload under Your fonts, or a brand kit's font file). The CLI downloads it from your account the first time a film needs it, and keeps it in `~/.5am/cache/motion/brand-fonts`; a file at that path beside the film is used instead. Signed out, put the file beside the film or sign in with `5am login`. A film written to another folder keeps naming it.

**Emoji** (from CLI v1.8.97): every role falls back to Noto Color Emoji, so emoji, flags and keycaps (`"👆 Tap"`) draw in colour in every render, still and preview; before, the CLI drew an empty box. A film with emoji downloads the face (about 5 MB) once, and `5am motion fonts --dir` includes it. Text split by letter, notes, counters and rings treat an emoji as one letter. An emoji whose character the face also has as text, such as `❤️`, draws in the face's own glyph. Motion Studio on the web draws your browser's emoji.

Match the face to the brief's voice (a poster face for hype, a serif for editorial, rounded or comic for playful, retro for games and tech); most films need only a display face, with `inter` as body. Text in Japanese, Korean, Arabic or Persian needs a face made for that script in the role that draws it (the display face for a headline in it, the body face for smaller lines): `lint` reports a face that cannot draw its text as a fix. Arabic and Persian run right to left and animate word by word. From CLI v1.8.102, `press-start-2p` measures its true 1.0-em cap height so `size` and `box` padding fit accurately without clipping, and `×` (U+00D7) in `anton` gets an optical vertical lift so multipliers like `4×` sit centered on the digits (for a heavier cross glyph, use `✕` U+2715 or `x`).

#### Sound

`sound.style` is the music bed the score is composed in. In every style but `none` the score also follows the film: hits on entrances, a thump on each bounce, a blip per dial marker.

| Style | Sound |
|---|---|
| `pulse` (default) | a driving four-on-the-floor |
| `house` | fuller and busier; from CLI v1.8.102 starts with an immediate frame-0 downbeat (no 0.4 s fade-in gap) |
| `chiptune` | from CLI v1.8.102: deterministic 8-bit pulse/triangle/LFSR-noise arpeggio and drum score with an immediate frame-0 downbeat |
| `minimal` | half-time and sparse |
| `ambient` | no drums |
| `none` | no music bed; narration and clip sound still play (add `"sfx": true` from CLI v1.8.102 to keep transition whooshes, counter ticks, and dial/impact SFX without music) |

`generate --sound` and `revise --sound` set it.

**Custom music bed & SFX controls (from CLI v1.8.102):** pass `"sound": { "style": "none", "src": "file:track.wav", "loop": true, "volume": 0.9, "lufs": -14, "in": 0, "offset": 0, "sfx": true }` to supply your own `.wav`/`.mp3`/`.m4a` bed (CLI local file). The engine normalizes the bed to `lufs` (default `-14`), scales it by `volume` (`0` to `2`), loops or trims it to the film's duration, optionally layers Motion's beat-synced SFX (`sfx`, default `true` with `src`), and ducks under narration automatically. `offset` (`0` to `60` s) shifts beat-synced synth events earlier by `offset` seconds.

**The intro.** A film of 3 scenes or more whose first scene is 4 beats or shorter opens with a quiet intro over that scene: a pad fades in and the drums start on the next scene (about 2 seconds at 120 BPM). From CLI v1.8.102, `house` and `chiptune` always hit immediately on frame 0 without the quiet intro. For a Short in another style that must grab at once, `"sound": { "style": "pulse", "intro": false }` (from CLI v1.8.100) starts the groove on the first beat with a hit there, and (from CLI v1.8.101) lands the opening scene's `start: 0` layers settled on frame 0 so the hook shows immediately instead of fading or rising in from blank. Independently (from CLI v1.8.101), a `"pop"` entrance on scene 0 at `start: 0` starts from 65% scale rather than 0, so a pop-in hook stays visible on frame 0 while still punching into place.

#### Feel

`feel` is how every action motion moves: entrances, slides, morphs and landings.

| Feel | Motion |
|---|---|
| `punchy` (default) | quick settle, small overshoot, hard slams |
| `snappy` | fast and crisp, no overshoot |
| `bouncy` | big overshoot, springy drops, playful |
| `smooth` | slow eased glides, no overshoot, calm |
| `mechanical` | stop-motion steps, rigid, techy |
| `cinematic` | slow, short travel, long settles, premium |

Pick it from the brief's energy: playful is `bouncy`, calm or luxury `smooth` or `cinematic`, tech `mechanical` or `snappy`. A layer can take its own (see [Layers](#layers)); mix a different one into one layer only, for contrast.

### Scenes

| Field | Value | Default | What it does |
|---|---|---|---|
| `id` | text, up to 40 characters | `s1`, `s2`, ... | Names the scene; a repeated id gets a suffix. |
| `beats` | 0.5 to 64 | 4 | Its length. |
| `bg` | colour | `bg` | Its background. |
| `gradient` | a gradient (below) | none | Blends the background into a second colour. |
| `atmosphere` | `"none"`, `"aurora"`, `"perspective-grid"`, `"contours"`, `"paper"`, or `{ "type", "color", "color2", "opacity", "speed" }` | `"none"` | From CLI v1.9.0: deterministic animated studio backdrop rendered behind scene layers. |
| `vignette` | 0 to 1, or `true` (0.35) | none | Darkens the edges toward the background's own hue: 0.2 is subtle on a light scene, 0.5 on a dark one. |
| `chapter` | text, up to 24 characters | none | With `chapters`, the chapter that starts here; scenes without one continue the last. |
| `enter` | a transition | a cut | How this scene arrives over the end of the one before. See [Transitions](#transitions); the first scene's is ignored. |
| `camera` | a camera | still | Moves, zooms and shakes the whole scene. See [Camera](#camera). |
| `effects` | `{ "pixelate", "posterize", "palette", "dither", "crt", "bloom", "grade" }` | inherits doc `effects` | From CLI v1.8.102 (and `bloom` / `grade` from CLI v1.9.0): per-scene post-processing override. |
| `layers` | up to 64 layers (24 before CLI v1.8.102) | none | What the scene draws, in order: later layers draw over earlier ones. See [Layers](#layers). |

A **gradient** is `{ "type", "from", "to", "angle", "x", "y" }`:

| Field | Value | Default |
|---|---|---|
| `type` | `linear`, `radial` | `linear` |
| `from` | colour: the side the angle starts from (linear), or the centre (radial) | the scene's `bg` |
| `to` | colour: the far side, or the edges (**required**) | |
| `angle` | *Num*, degrees: 0 runs left to right, 90 top to bottom (linear) | 90 |
| `x`, `y` | *Num*, the radial centre in half-frame fractions, -1.5 to 1.5 | 0 |

A colour alone is short for `{ "to": colour }`, and `[from, to]` for both. Keep the two colours close in lightness so text reads everywhere on them; a radial gradient from a lighter colour (`paper` on a light scene, `muted` on a dark one) is a soft light behind the subject.

```json fragment
{ "id": "glow", "beats": 4, "bg": "bg", "gradient": { "type": "radial", "from": "muted", "to": "bg" }, "vignette": 0.5, "layers": [] }
```

### Transitions

A scene's `enter` reveals it over the end of the scene before, landing on its first beat: `{ "type", "beats", ... }`, or just the type's name. `beats` is 0.125 to 4 (default 0.5, and 1 for `fly`); 0.25 to 1.6 reads best, and one longer than the scene before it is a lint note. `direction` is the direction of travel: `left`, `right`, `up` or `down`.

| Type | What it does | Options |
|---|---|---|
| `cut` | a plain cut (the default). From CLI v1.8.95 it lands on a frame of the export: before, the frame it fell in showed both scenes faintly, through the motion blur | |
| `circle` | a circle opens from a point, with a fading ring | `x`, `y` (default the centre), `color` (the ring, default `paper`) |
| `wipe` | a hard edge sweeps across, with a bar on it | `direction` (default `left`), `color` (the bar, default `accent`) |
| `push` | the new scene pushes the old one out | `direction` (default `left`) |
| `whip` | a whip pan: a push that streaks with a heavy motion smear and lands sharp (0.3 to 0.5 beats); energetic, between two ideas that continue each other | `direction` (default `left`) |
| `zoom` | the old scene rushes at the camera and the new one settles in from big: big reveals | |
| `split` | the old scene splits into halves that slide apart: top and bottom with `left` or `right` (the default), left and right with `up` or `down` | `direction` |
| `blinds` | slats open one after another: `left` or `right` sweeps vertical slats that way (default `right`), `up` or `down` horizontal ones | `direction`, `color` (an edge on every moving slat) |
| `tiles` | square tiles pop in from the top-left corner | |
| `shutter` | two bars close from the top and bottom and open on the new scene | `color` (default `accent`) |
| `glitch` | bands of the frame jump between the two scenes | |
| `morph` | one continuous take: every layer with the same `id` as a layer of the previous scene turns into it (a shape into the other shape; anything else moves and resizes into place), and the others leave or arrive on their own. A morph with no shared id is a lint fix | |
| `flood` | a solid shape grows out of a layer until it fills the frame, holds, then contracts into a layer of this scene (1.2 to 1.6 beats) | `from` (a layer's id in the previous scene), `into` (one in this scene), `x`, `y` (where it grows from without `from`), `color` (default `ink`) |
| `iris` | six camera blades close, then open on the new scene (about 1 beat, often right after a click) | `x`, `y` (default the centre), `color` (default `ink`) |
| `fly` | from CLI v1.5.1: one layer of the previous scene flies through the camera while this scene is already in place underneath, so the headline or the logo becomes the cut (0.8 to 1.2 beats) | `from` (the id of a top-level layer of the previous scene; by default its biggest words) |

Give a flying layer room to grow (centred, big) and the new scene something to land on. Morphs and floods carry photos too: an image of the same photo as an image or a tile of the previous scene glides out of it (from CLI v1.8.101, photo morphs smoothly interpolate the crop between `contain` and `cover`, carry outgoing `focus`, `zoom`, `scrim` and `grade` across the transition, and scale tile corner radius with the tile), and a flood `into` a framed image lands as the finished print. Use transitions on about half the scenes; plain cuts are strong.

### Camera

| Field | Value | Default | What it does |
|---|---|---|---|
| `zoom` | *Num*, 0.1 to 20 | 1 | Scales the scene around the frame's centre. |
| `x`, `y` | *Num*, half-frame fractions, -3 to 3 | 0 | The point of the scene at the frame's centre: a pan. |
| `rotate` | *Num*, degrees | 0 | Turns the view. |
| `shake` | `{ "beats": [...], "amount" }` | none | A jolt on each listed scene beat (up to 16); `amount` is 0 to 80 units (default 14; 4 to 30 reads well). |
| `focus` | up to 16 `{ "at", "to", "zoom", "beats", "ease" }` (`at` and `to` **required** in each) | none | Flights to a layer or a point, screen-recording style. |

Each `focus` key flies the camera to `to` and arrives at scene beat `at`, after a flight of `beats` (0.1 to 8, default 0.6), zoomed to `zoom` (0.2 to 12; default 1.5 on a layer, 1 on a point). `to` is a layer's id (followed while it moves, a cursor for instance), `"<photo set id>:<photo id>"` for one tile, or `[x, y]`. The camera stays there until the next key; `{ "at": 6, "to": [0, 0], "zoom": 1 }` flies back out. A word d units from the target lands d x zoom from the middle, so end the words a zoom would push past the frame's edge before the flight, or zoom less: `lint` reports them.

```json fragment
{ "camera": { "x": [[0, -0.3], [4, 0, "smooth"], [8, 0.3, "smooth"]], "zoom": [[0, 1.2], [8, 1, "smooth"]], "shake": { "beats": [4], "amount": 12 } } }
```

### Layers

Every layer is an object with a `kind`. A scene keeps at most 64 layers (24 before CLI v1.8.102), and so does a group; a `group` counts as one, so put related layers in one. The warning for a layer past the cap names it (from CLI v1.8.94). These fields work on every kind:

| Field | Value | Default | What it does |
|---|---|---|---|
| `kind` | one of the kinds below (**required**) | | What it draws. |
| `id` | text, up to 40 characters | none | Names it for `morph`, `flood` and `fly`, cursor moves, camera focus and a grid's `repel` wave. |
| `start`, `end` | scene beats | the whole scene | When it shows; `end` must come after `start`. Nothing draws before its `start` (from CLI v1.8.94; before, a layer could show up to 0.75 beat early), except while a transition reveals its scene early: then the layers that start on the scene's first beats show ahead of the downbeat. From CLI v1.8.95 a `start` and an `end` land on a frame of the export, as a step does. |
| `units` | `frame`, `screen`, `px` | inherits doc `units` (`frame`) | From CLI v1.8.102: coordinate space for `x` and `y`. |
| `x`, `y` | *Num*, -3 to 3 (`frame`), `0..1` (`screen`), or 1080p pixels (`px`) | 0 | Its anchor. |
| `dx`, `dy` | *Num*, design units | 0 | Offsets after `x` and `y` (or after `follow`). |
| `follow` | `{ "anchor": "<name>", "dx": 0, "dy": 0 }` | none | From CLI v1.8.102: pins this layer to a named 2D anchor exported by a `webgl` or `mesh` layer earlier in the scene, or defined in `doc.anchors` / `anchorsSrc`. |
| `scale` | *Num*, 0 to 40 | 1 | Its size. |
| `scaleX`, `scaleY` | *Num*, -40 to 40 | 1 | A per-axis scale on top of `scale`: squash and stretch (1.35 and 0.65 on an impact), anticipation, or a mirror (negative). |
| `rotate` | *Num*, degrees | 0 | Its turn. |
| `opacity` | *Num*, 0 to 1 | 1 | |
| `color` | colour | per kind | Its main colour (each kind says what it colours). |
| `enter`, `exit` | `{ "type", "beats" }`, or the type's name | none | A move in at `start`, and out just before `end`; `beats` is 0.05 to 8 (default 0.5). |
| `pulse` | `{ "every", "amount" }` | none | A scale bump every `every` beats (0.25 to 8, default 1) of `amount` (0 to 0.5, default 0.06; 0.02 to 0.2 reads well). |
| `feel` | a feel's name, or `{ "preset", "intensity", "bounce", "speed" }` | the film's | This layer's own feel, tuned: `intensity` (0 to 3) scales travel and wobble, `bounce` (0 to 4) overshoot, and `speed` (0.25 to 4) durations, so 2 is twice as slow. A group passes its feel to its layers. |
| `trail` | `{ "type", "count", "spacing", "color" }`, or the type's name | none | Copies left behind a layer that moves. |
| `motion` | a path or a bounce (below) | none | Moves the layer; the engine does the physics. |
| `blendMode` | `source-over`, `screen`, `lighter`, `multiply`, `overlay` | `source-over` | From CLI v1.9.0: canvas compositing mode for glowing accents, particles, or editorial depth. |
| `shadow` | `true`, `false`, or `{ "x", "y", "blur", "color" }` | none (`true` on `image`/`video`/`path`) | From CLI v1.9.0: resolution-independent soft drop shadow or outer glow on any layer. |
| `blur` | *Num*, 0 to 40 | none | From CLI v1.9.0: real optical Gaussian blur in design units (animatable for rack-focus pulls). |
| `fillGradient` | `{ "type"?: "linear"\|"radial", "angle"?: Num, "stops": [[0..1, color], ...] }` | none | From CLI v1.9.0: multi-stop linear or radial gradient fill for `shape`, `text`, `bar`, and `graph`. |

**`enter` and `exit` moves.** A directional move names the side the layer comes from, or leaves back through.

| Move | What it does |
|---|---|
| `fade` | fades |
| `pop` | grows from nothing |
| `rise` | moves up into place |
| `drop` | falls in from above, with a bounce |
| `from-left`, `from-right`, `from-top`, `from-bottom` | enters from that edge of the frame; as an exit, leaves through it |
| `zoom` | shrinks in from big |
| `spin` | spins in |
| `wipe` | is revealed left to right |
| `blur` | settles in from soft (real Gaussian optical blur from CLI v1.9.0) |
| `mask-up`, `mask-down` | from CLI v1.9.0: glides cleanly out of an invisible baseline clip slot |
| `none` | no move |

**Trails** draw the layer at earlier beats: `ghosts` (onion-skin outlines; 6 copies 0.12 beats apart by default), `comet` (a tail of shrinking copies; 14 copies 0.055 beats apart) or `path` (the dashed route it travelled). `count` is 1 to 40, `spacing` 0.01 to 2 beats, and `color` defaults to the layer's. A video cannot leave one.

**Motions** move a layer; their beats count from the layer's `start`.

- `{ "type": "bounce", "from", "to", "floor", "bounces", "elasticity", "squash", "at", "beats" }` drops the layer from `from` (`[x, y]`, default `[-0.8, -0.9]`) onto the ground line `floor` (a `y`, -1.5 to 1.5, default 0.55; a shape's edge lands on it) and bounces `bounces` times (0 to 8, default 3) while it drifts to the `x` of `to`. Each bounce rises `elasticity` (0.05 to 0.9, default 0.45) as high as the one before, and `squash` (0 to 0.6, default 0.35) squashes it on each landing and stretches it in flight. It starts `at` (default 0) and takes `beats` (0.25 to 64, default the rest of the layer), with real falling-body timing and a thump on each landing.
- `{ "type": "path", "path", "points", "scale", "from", "to", "ease", "orient", "loop" }` travels around the layer's own `x`/`y` along a path preset (`path`, below; default `circle`) or `points` (2 to 64 `[x, y]`, where -1 to 1 spans the frame's short side), resized by `scale` (0.05 to 5). It runs from beat `from` to beat `to` (default the layer's whole life), eased by `ease` (default `inOut`); `orient` turns the layer along its direction of travel, and `loop` repeats it.

Pair a motion with a trail: a bouncing ball with ghosts and a path trail, a comet on an infinity path.

```json fragment
{ "kind": "shape", "shapes": ["circle"], "size": 40, "fills": ["accent"],
  "motion": { "type": "bounce", "from": [-0.7, -0.8], "to": [0.6, 0], "floor": 0.5, "bounces": 4 },
  "trail": { "type": "ghosts", "count": 8 } }
```

The kinds follow; `image`, `photos` and `video` are under [Photos and clips](#photos-and-clips). A table lists a kind's own fields: its common ones are above.

#### `text`: kinetic type

Big type that animates by letter, word or line: headlines, subheads, labels and end cards. The workhorse of most films.

| Field | Value | Default | What it does |
|---|---|---|---|
| `text` | up to 160 characters (**required**) | | The words. |
| `font` | `display`, `body`, `mono`, `hand` | `display` | The role whose face draws it. |
| `weight` | 100 to 900 | 900 (`display`), 600 | The weight, where the face has it. |
| `size` | 10 to 600 | 120 | The cap height in units: about 100 to 160 for a headline, 40 to 70 for a subhead, 14 to 26 for a label. |
| `tracking` | em, -0.2 to 1 | -0.025 (`display`), 0.02 | Letter spacing. |
| `lineHeight` | 0.7 to 2.2 | 0.98 (`display`), 1.25 | Line spacing, as a multiple of the font size. |
| `align` | `left`, `center`, `right` | `center` | The edge the layer's point anchors. |
| `maxWidth` | 0.1 to 1.5 (0.2 to 1.2 before CLI v1.8.102) | 0.94 | The longest line, as a fraction of the safe width (the frame less 70 units a side); longer text wraps. Values above 1 reach into the side margins up to the frame's edge and never past it (`lint` still wants words 16 units clear of the edge). |
| `case` | `upper`, `lower`, `none` | `upper` | `none` keeps the text as written. |
| `italic`, `outline` | `true`, `false` | `false` | Italic; letters drawn as outlines. |
| `split` | `chars`, `words`, `lines`, `none` | `chars` | The unit that animates. |
| `stagger` | beats, 0 to 2 | at most 0.05 (`chars`), 0.25 (`words`), 0.5 (`lines`) | The time between units. |
| `unitEnter` | a unit move (below) | `rise` | How each unit arrives. |
| `unitExit` | a unit move | `none` | How each unit leaves, at the end. |
| `unitBeats` | 0.05 to 4 | 0.5 (0.45 for `from-left` and `from-right`, 0.7 for `drop`) | Each unit's move. |
| `mask` | `true`, `false` | `true` with `rise` | Clips units to their line, so they rise out of the baseline. |
| `highlight` | `{ "word", "style", "color", "at" }` (`word` **required**) | none | Marks one word (`word` counts from 0) with `brackets` (the default), a `box`, a `pill` capsule (from CLI v1.9.0), an `underline` or its `color`, from beat `at`. The colour defaults to `accent`, except that `brackets` take the text's own colour. |
| `syntax` | `auto`, `go`, `ts`, `js`, `py`, `rust`, `json`, `bash`, `none` | none | From CLI v1.9.0: palette-aware syntax highlighting for `mono` code blocks (raises text cap to 480 characters). |
| `dot` | `{ "color", "at", "hop" }`, or `true` | none | A round period that drops in after the text (default `accent`). With `"hop": true` (one line only) it hops across the letters, each letter entering as the dot reaches it, and lands as the period. |
| `backColor` | colour | | The back face of letters that `spin-y`. |
| `valign` | `top`, `middle`, `baseline`, `bottom` | `middle` | From CLI v1.8.94: which point of the block sits at the layer's `y`: its cap-height top, its middle, its first line's baseline, or its last line's. With `align`, one of nine anchors. |
| `fit` | `shrink`, `none` | omit (wrap) | From CLI v1.8.94 (refined in CLI v1.8.101): omitted wraps at `maxWidth` and shrinks only unbreakable words or height overflow; explicit `"fit": "shrink"` keeps each line intact (no auto-wrapping; use `\n` for explicit breaks) and shrinks `size` to fit `maxWidth` and the frame (`fitScale < 1`); `"none"` keeps `size` exact and `lint` reports an overflow as a fix. |
| `box` | `true`, or `{ "color", "padding", "radius", "opacity", "borderColor", "borderWidth", "backdropBlur" }` | none | From CLI v1.8.94 (`borderColor`, `borderWidth`, `backdropBlur` frosted glass from CLI v1.9.0): a plate behind the block (default `paper`), `padding` design units around its cap-height box (one number, or `[x, y]`; default 45% of the cap height); the words take the ink that reads on its colour, whatever its opacity (on a faint box, set the text's `color`). From CLI v1.8.97 `lint` reads the words on the box as it shows, its colour at its `opacity` (and the colour's own alpha) over what is behind it, and never on the scene behind the box; before, a box under 0.5 opacity was ignored and its words were judged on the scene. In a transparent film a box counts at 0.5 or more. |
| `data`, `row` | a table, its row | none | From CLI v1.8.94: `{field}` in `text` takes that row's field (see [The film timeline](#the-film-timeline-tables-tracks-and-overlays)). |

`5am motion inspect --times` (from CLI v1.8.94) shows the size each text is drawn at (`fitScale` below 1 when it was shrunk) and every line's box in pixels.

**Spaces.** A run of spaces is one break between words. To hold a gap, or to keep words on one line, use no-break spaces (U+00A0, `\u00a0` in JSON; from CLI v1.8.94): each is as wide as a space and never breaks the line, so `"01\u00a0/\u00a008\u00a0\u00a0\u00a0JUPITER"` keeps its gaps. Before CLI v1.8.94 they collapsed like spaces.

**How words arrive.** Text enters unit by unit: letter by letter by default (`split`: `chars`), each rising (`unitEnter`: `rise`). `"unitEnter": "none"` shows the words at once.

The unit moves, for `unitEnter` and `unitExit`:

| Move | What each unit does |
|---|---|
| `rise` | rises out of its own baseline |
| `drop` | falls from the top and bounces into place |
| `tumble` | flips and rotates up into place |
| `from-left`, `from-right` | slams in from that edge |
| `scale` | pops up from nothing |
| `type` | appears, one by one, like a typewriter |
| `blur` | settles in from soft and large |
| `flip` | flips open vertically |
| `fade` | fades in |
| `mask-up`, `mask-down` | reveals or hides each unit through a crisp baseline clip mask (from CLI v1.9.0) |
| `stretch` | arrives stretched wide and snaps back |
| `spin-y` | turns like a card around its vertical axis, its back face in `backColor` |
| `squeeze` | exit only: the letters close into the period like an accordion (give the text a `dot`), then the period glides to the layer's `x`/`y`; start a pill there as the text ends and the dot grows into it |
| `none` | no move |

#### `shape`: morphing shapes

A filled vector shape that morphs from one shape to the next on the beat. For one accent, a logo mark, a ball that bounces, or a tile a cursor clicks (a grid of tiles is several shape layers, each with its own `id`).

| Field | Value | Default | What it does |
|---|---|---|---|
| `shapes` | up to 8 of `circle`, `square`, `rounded`, `rect` (from CLI v1.8.102), `triangle`, `play`, `diamond`, `star4`, `star5`, `hexagon`, `heart`, `blob`, `ring`, `cross`, `pill` | `["circle"]` | The shapes it morphs through. A standalone `rect` draws a crisp axis-aligned rounded rectangle with zero default spin/drift (ideal for cards, frames, and HUD chrome). |
| `morphAt` | beats | 1, 2, 3, ... | The beat each morph lands on. |
| `fills` | colours (or `"none"` for an outline-only `rect`, from CLI v1.8.102), one per shape | `color`, else `accent` then `accent2` | Their fills. |
| `size` | radius, 10 to 700 | 130 | 60 to 260 reads well as a shape; 10 to 20 is a dot. |
| `width`, `height`, `radius` | 4 to 2400; 4 to 2400; 0 to 400 | `2 * size`, `2 * size`, `0` | From CLI v1.8.102: exact dimensions and corner radius for `rect`. |
| `stroke`, `strokeWidth` | colour; 0.5 to 80 units | none; 4% of the radius | An outline. |
| `spin` | degrees per morph, -360 to 360 | 60 | The turn at each morph. |
| `drift` | degrees per beat, -180 to 180 | 11 | A slow turn. |
| `squash` | `true`, `false` | `true` | A wobble on each morph. |
| `ghost` | `true`, `false` | `true` | A faint outline trailing each morph. |
| `gizmo` | `true`, `false` | `false` | An After Effects style bounding box, handles and a live rotation readout. |
| `dissolve` | a beat | none | When it dissolves into a sunflower of dots. |
| `backdropBlur` | 0 to 48 design units | none | From CLI v1.9.0: frosted-glass backdrop blur sampling the scene rendered behind a card or shape. |

#### `path`: ribbons

A striped ribbon whose head writes a stroke, then runs off.

| Field | Value | Default | What it does |
|---|---|---|---|
| `preset` | `glyph-5`, `loop`, `wave`, `s-curve`, `spiral`, `infinity`, `zigzag`, `heart`, `underline`, `circle`, `arc` | `loop` | The stroke's shape. |
| `points` | 2 to 64 `[x, y]`, where -1 to 1 spans the frame's short side | none | A shape of your own, smoothed (in place of `preset`). |
| `width` | 4 to 200 | 62 | The stroke's width. |
| `stripes` | up to 6 colours, outermost first | `ink`, `accent`, `paper`, `accent2`, `paper` | Concentric stripes. |
| `draw` | `[start, end]` beats | from 0, for 2 beats or half the layer if that is shorter | The head writes the shape. |
| `erase` | `[start, end]` beats | none (the stroke stays) | Head and tail run off. |
| `shadow` | `true`, `false` | | A soft shadow. |

#### `grid`: dot fields

A field of dots (or squares, crosses, lines) that waves ripple through, and that tilts into 3D terrain.

| Field | Value | Default | What it does |
|---|---|---|---|
| `style` | `dots`, `squares`, `crosses`, `lines` | `dots` | What each point is. |
| `spacing` | 14 to 160 | 37 | Between points. |
| `dot` | radius, 0.5 to 20 | 3 | Each point's size. |
| `heat` | colour | `accent` | The colour the field takes where waves lift it. |
| `waves` | up to 8 waves (below) | none | What moves through it. |
| `tilt` | *Num*, degrees, -85 to 85 (layer beats) | 0 | Lays the field down into 3D. |
| `yaw` | *Num*, degrees, -180 to 180 (layer beats) | 0 | Turns it. |
| `zoom` | *Num*, 0.1 to 6 (layer beats) | 1 | Scales it. |
| `intro` | `burst`, `scan`, `fade`, `none` | `burst` | How it appears; with `none` it is drawn during the scene's transition, so a push or a whip shows it streaking in. |
| `introBeats` | 0.1 to 8 | 0.55 | The intro's length. |

A wave is `{ "type", "at", "beats", "x", "y", "amp", "direction" }`: a `plane` (a band sweeping across in `direction`, default `right`, over `beats`, default 1.5), a `ripple` (a ring spreading from `x`, `y`), `noise` (a churning field) or `terrain` (rolling hills, which read as a landscape once tilted). `amp` is its height, 0 to 300 units (default 70), and `at` its start. Or `{ "type": "repel", "target", "radius", "strength" }`: the dots part around a moving layer of the scene (`target`, its `id`) and heat up; `radius` 20 to 1200 (default 190), `strength` -400 to 400 (default 70).

#### `mesh`: 3D point clouds, voxels and models

A turning 3D form drawn as points, wires, both, or (from CLI v1.8.102) depth-sorted flat-shaded solid polygons: point-cloud morphs, instanced 3D voxel/box scenes (such as 3D bar races), or custom `.obj` / rigid `.glb` meshes. Runs natively in both **Skia** and **Chrome** (no GPU required).

| Field | Value | Default | What it does |
|---|---|---|---|
| `shapes` | up to 6 of `sphere`, `torus`, `cube`, `cylinder`, `helix`, `plane`, `cone`, `octahedron`, or `text:WORD` (1 to 12 characters) | `["sphere"]` | The forms it morphs through (used when `boxes`, `voxels`, and `model` are omitted). |
| `morphAt` | beats | 1, 2, 3, ... | The beat each morph lands on. |
| `points` | 120 to 3200 | 1400 | How many points (400 to 2400 reads well). |
| `render` | `points`, `wire`, `both`, `shaded` (from CLI v1.8.102), `solid` (from CLI v1.8.102) | `both` (`shaded` for `boxes`/`voxels`/`model`) | How it is drawn. `shaded` draws directional-lit back-to-front polygons; `solid` draws flat unlit fills. |
| `boxes` | up to 512 `{ "x", "y", "z", "w", "h", "d", "color", "id" }` (positions/sizes are *Num*) | none | From CLI v1.8.102: instanced 3D boxes/bars drawn with depth-sorted shading. Each box with an `id` publishes its projected top-center 2D anchor for sibling `follow` layers. |
| `voxels` | up to 1024 `[x, y, z, color?]` tuples | none | From CLI v1.8.102: shorthand for unit cubes on a voxel grid. |
| `voxelSize` | 0.02 to 5 | `0.22` | From CLI v1.8.102: side length of each cube in `voxels`. |
| `model` | `{ "src": "file:model.obj" \| "file:model.glb" }` or `{ "vertices": [[x,y,z], ...], "faces": [[i,j,k], ...], "colors": [...] }` | none | From CLI v1.8.102: custom rigid 3D mesh (local `.obj` or binary `.glb`, or inline vertices/faces, up to 4,000 each), normalized to unit radius and rendered shaded or wireframe. |
| `size` | radius/scale, 40 to 900 | 280 | 180 to 340 reads well. |
| `pointSize` | 0.5 to 10 | 2.4 | Each point's size. |
| `spinX`, `spinY`, `spinZ` | degrees per beat, -360 to 360 | 0, 55, 0 | Its turn (`spinZ` from CLI v1.8.102). |
| `tilt` | degrees, -90 to 90 | 22 | A fixed tilt toward the viewer. |
| `light` | `[x, y, z]` | `[0.4, -0.7, 0.6]` | From CLI v1.8.102: directional light vector for `shaded` mode. |
| `ambient` | 0.05 to 1 | `0.32` | From CLI v1.8.102: ambient lighting floor for `shaded` mode. |
| `stroke`, `strokeWidth` | colour; 0.25 to 20 units | none; `1.2` | From CLI v1.8.102: optional edge outline colour and width on `shaded`/`solid` faces. |
| `focal` | 200 to 6000 | `1400` | From CLI v1.8.102: perspective focal length. |
| `accent` | colour | `accent` | The colour of some of its points. |
| `flyThrough` | `[start, end]` beats | none | The camera flies through it. |

#### `webgl`: 3D and Three.js scenes

From CLI v1.8.103 (aliases: `three`, `threejs`, `canvas`; v1.8.102 shipped without the file this layer loads, so its renders fail). A native Three.js / WebGL2 (or custom 2D `<canvas>`) layer drawn in the same frame pass and on the same beat/second clock as Motion's kinetic type, charts, and score, with no external headless-Chrome mp4 capture pipeline required. Films containing a `webgl` layer automatically route to headless Chrome's WebGL2 renderer (with SwiftShader software fallback when no GPU is present) unless `--engine skia` is explicitly forced.

Two authoring modes:

1. **Declarative `scene` (portable across CLI and Web Studio):** JSON camera, lights, primitives, `instancedBoxes` (up to 4,096 instances via `THREE.InstancedMesh`), and `.glb`/`.gltf` models, with any camera/object `pos`, `rot`, `scale`, or box dimensions animatable via Motion keyframes, oscillators, or tracks.
2. **Local JS `script` hook (CLI only, alias `src`):** `"script": "file:scene.mjs"` (or `"src": "scenes/voxel_bars.js"`) pointing to an ES module beside the film. Supports two module shapes:
   - `export async function setup(THREE, { width, height, fps, duration, params, renderer, canvas, loadAsset })` returning `{ scene, camera, ... }` + `export function draw(state, { t, filmBeat, sceneBeat, age, life, frame, fps, params, renderer, project })` optionally returning `{ anchors: { bar_2026: project([x, y, z]) } }`, **or**
   - `export async function init(THREE, { width, height, canvas, fps, duration, params, loadAsset })` returning `{ render(t), anchors?(t) }` (owns its own `new THREE.WebGLRenderer({ canvas })` or `canvas.getContext('2d')`; nested anchor objects like `{ "2016": { top: [x, y], base: [x, y] } }` are flattened to `"2016.top"` / `"2016.base"` for sibling `follow` layers).
   Script files are SHA-256 hashed into the export receipt.

| Field | Value | Default | What it does |
|---|---|---|---|
| `scene` | `{ "background", "environment", "bloom", "shadows", "toneMapping", "toneMappingExposure", "splatSortPrecision", "splatBlurAmount", "splatFocalDistance", "splatApertureAngle", "camera", "lights", "objects", "fog" }` | none | Declarative Three.js studio cinema scene (from CLI v1.8.103; PBR `environment: "studio"\|"none"`, `bloom`, `shadows`, `toneMapping: "none"\|"aces"`, `toneMappingExposure`, `torus`, `cone`, `icosahedron`, `tube`, GPU Gaussian `particles`, `emissive`, `transmission`, `clearcoat`, `ior`, `doubleSide`, plus full `@sparkjsdev/spark` 3D Gaussian Splatting `kind: "splat"` with `.spz`/`.ply`/`.splat`/`.ksplat`/`.sog`/`.rad`, GPU Dyno `splatEffect` reveals `fade`/`magic`/`spread`/`unroll`/`twister`/`rain`/`dissolve`, `splatProgress`, `recolor`, `maxSh`, `splatFalloff`, `maxStdDev`, `splatSortPrecision`, `splatBlurAmount`, and animatable DoF `splatFocalDistance`/`splatApertureAngle` from CLI v1.9.0). `background` is a colour or `"transparent"` (default). `camera` has `fov` (10–150), `pos`, `lookAt` (`[Num, Num, Num]`). `lights` (up to 8): `kind` (`ambient`, `directional`, `point`), `color`, `intensity`, `pos`. `objects` (up to 256): `kind` (`box`, `sphere`, `cylinder`, `plane`, `torus`, `cone`, `icosahedron`, `tube`, `particles`, `instancedBoxes`, `gltf`, `splat`), `id`, `src` (for `gltf`: `file:model.glb`, `.gltf`, or `.obj`; for `splat`: `file:scene.spz`), `fileType`, `splatEffect`, `splatProgress`, `recolor`, `maxSh`, `splatFalloff`, `maxStdDev`, `pos`, `rot` (degrees), `scale`, `size`, `radius`, `tubeRadius`, `height`, `points`, `count`, `shape`, `color`, `color2`, `emissive`, `emissiveIntensity`, `metalness`, `roughness`, `transmission`, `clearcoat`, `ior`, `opacity`, `doubleSide`, `flatShading`, `wireframe`, `castShadow`, `receiveShadow`, `instances` (up to 4,096 `{ x, y, z, w, h, d, color, id }`). Every object or instance with an `id` exports a live 2D anchor. |
| `script` | `file:<path>.mjs` | none | Local ES module exporting `setup(THREE, info)` and `draw(state, frame)`. From CLI v1.9.0, `info` also injects `info.addons` (`EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass`, `RoomEnvironment`, `Line2`, `LineGeometry`, `LineMaterial`, `RoundedBoxGeometry`, `GLTFLoader`, `OBJLoader`), `info.studio` (`applyEnvironment`, `setToneMapping`, `createBloomComposer`, `fresnelMaterial`, `glassMaterial`, `wireframeRevealMaterial`, GLSL Gaussian `particleField`, `glowLine`, `easeCamera`, plus `@sparkjsdev/spark` helpers `createSparkRenderer`, `updateSpark`, `loadSplat`, `splatRevealModifier`, `proceduralSplat`, `loadSpark`), `info.spark`, and `info.loadAssetBytes(path)`, awaits deterministic `SparkRenderer.update()` before rendering, respects `state.composer.render()` or `{ rendered: true }`, and renders on macOS Metal ANGLE GPU with automatic SwiftShader fallback. Return `{ anchors }` to publish live 2D `[0..1, 0..1]` anchors via `frame.project([x, y, z])`. |
| `assets` | list of `file:` paths (up to 32) | none | From CLI v1.9.0: local 3D models (`.glb`, `.gltf`, `.obj`) or Gaussian splat captures (`.spz`, `.ply`, `.splat`, `.ksplat`, `.sog`, `.pcsogs`, `.rad`), preloaded and SHA-256 hashed for `script` modules via `info.loadAsset` / `info.loadAssetBytes`. Any other file is refused, and a script reaches only its own layer's files: these, and models its `params` name. |
| `spark` | `true`, `false` | auto | From CLI v1.9.0: explicitly preload lazy `motion/spark-stage.js` (`@sparkjsdev/spark`) as `info.spark` for procedural `SplatMesh` scripts without file assets (auto-enabled whenever a `splat` object, `.spz`/`.ply`/`.splat` asset, or Spark API reference is detected). |
| `params` | JSON object | none | Arbitrary data passed to `script` (`setup` and `draw`). |
| `anchors` | list of strings (up to 64) | none | Optional declaration of anchor names published by `script` for sibling `follow` layers. |
| `width`, `height` | 32 to 4000 design units | full frame | Viewport size of the 3D stage. |
| `dpr` | 0.5 to 2 | `1` | Device pixel ratio cap for the WebGL canvas. |
| `antialias` | `true`, `false` | `true` (`false` for splat scenes) | WebGL MSAA antialiasing (defaults to `false` on Gaussian Splat scenes as recommended by SparkJS). |

```json fragment
[
  { "kind": "webgl", "script": "file:voxel-race.mjs", "params": { "years": [2016, 2025, 2026] }, "anchors": ["bar_2026"] },
  { "kind": "text", "text": "2026 PEAK", "size": 52, "follow": { "anchor": "bar_2026", "dy": -48 } }
]
```

For full runnable specs, Motion Studio vs CLI behavior, `@sparkjsdev/spark` 3D Gaussian Splatting walkthroughs, and 1080p showcase videos, see the dedicated [3D, Three.js and Gaussian Splatting guide](motion-3d.md), plus [Example: Pure-2D shaded 3D voxels (`mesh`)](#example-pure-2d-shaded-3d-voxels-mesh), [Example: Declarative Three.js 3D bars (`webgl`)](#example-declarative-threejs-3d-bars-webgl), and [Example: Custom Three.js script with live anchors (`webgl` and `.mjs`)](#example-custom-threejs-script-with-live-anchors-webgl-and-mjs) under [Sample films](#sample-films).

#### `particles`

Deterministic particle systems.

| Field | Value | Default | What it does |
|---|---|---|---|
| `emitter` | `burst`, `fountain`, `orbit`, `rain`, `confetti`, `swarm`, `sunflower` | `burst` | The system. |
| `count` | 1 to 2000 | 120 (`rain` 160, `sunflower` 700) | How many. |
| `colors` | up to 6 colours | `accent`, `accent2`, `paper` | Their colours. |
| `size` | 0.5 to 40 | 7 | Each particle's size. |
| `speed` | 0 to 4000 units a second | 900 | How fast they leave. |
| `gravity` | -4000 to 4000 | 1400 (`confetti`), 500 (`burst`), 0 | The pull down. |
| `at` | a beat | 0 | When a burst goes off. |
| `spread` | degrees, 0 to 360 | 360 | The cone they leave in. |

#### `rings`: text rings

Rows of words turning on concentric rings around a dot.

| Field | Value | Default | What it does |
|---|---|---|---|
| `rows` | 1 to 6 rows (**required**): `{ "text", "size", "weight", "outline" }`, or the text alone | | Short phrases such as `PHOTOS • VIDEO • CLIPS`; 2 or 3 rows read best. `size` 8 to 120 (default 34, smaller for each inner row), `weight` (default 800). |
| `radius` | 80 to 900 | 80% of the short half-frame | The outer ring's radius. |
| `bend` | *Num*, 0 to 1 (layer beats) | opens from marquee rows into rings over its beats 1 to 2 | 0 is straight marquee rows, 1 full rings. |
| `spin` | units of scroll per beat, -2000 to 2000 | 150 | How fast they turn. |
| `collapse` | `[start, end]` beats | none | The rings spin up and implode into the centre dot. |
| `dot` | colour, or `false` | `accent` | The centre dot. |

Set `"bend": 1` unless you want a ticker: below 1 the rows run off both frame edges. Keep the rows solid (an `outline` row is a hairline nobody can read) and the scene free of other words, since the rings fill the middle of the frame. Rings set each letter on its own, which breaks Arabic and Persian: put those words in a text layer.

#### `counter`

A number that counts on the beat, on fixed digit slots so it never jitters.

| Field | Value | Default | What it does |
|---|---|---|---|
| `to` | a number (**required**, unless `data` and `field` give the number) | | Where it lands. |
| `from` | a number | 0 | Where it starts. |
| `format` | `0`, `0.0`, `0.##` (optional decimals from CLI v1.8.102), `0%`, `00:00`, `$0,000`, `0k` and the like, then a unit if any (`0.00 AU`, `0 km`) | `0` | The zeros after the point are fixed decimals (`#` trims trailing zeros, so `0.##` prints `99` as `99` and `5.7` as `5.7`), a comma groups thousands, `%` adds a percent sign, `$`, `€` or `£` leads, and `00:00` shows seconds as minutes and seconds. A `k` or `K` right after the zeros counts thousands: the number is divided by 1000 and the letter written as you wrote it (from CLI v1.8.100; before, always a lowercase `k`), so `"to": 400000` with `000K` lands on `400K`, and `"to": 400` with it lands on `0K` (a `lint` fix). Any other letter after the pattern is a unit, kept as written and never scaled (up to 12 characters, no digits; from CLI v1.8.94): `"to": 1.2` with `0.0M` shows `1.2M`. To show `400K` from `"to": 400`, write `"format": "000", "suffix": "K"`. Zeros before the point don't pad the number. |
| `group` | `true`, `false` | `false` | From CLI v1.8.102: shorthand to enable thousands separators (`,`) even when `format` has no comma. |
| `maxWidth` | 0.1 to 1.5 | safe width | From CLI v1.8.102: constrains the counter's fitted width as a fraction of the safe frame width. |
| `box` | `true`, or `{ "color", "padding", "radius", "opacity" }` | none | From CLI v1.8.102: a plate behind the counter (like `text.box`), included in `lint` bounds and contrast checks. |
| `data`, `row`, `field` | a table, its row, a field of it | none | From CLI v1.8.94: the number is that field of the row, gliding between rows as the row's track glides; no count-up (see [The film timeline](#the-film-timeline-tables-tracks-and-overlays)). |
| `prefix`, `suffix` | up to 6 and 14 characters | none | Text around the number. |
| `font` | `display`, `body`, `mono`, `hand` | `display` | The role whose face draws it. |
| `weight` | 100 to 900 | 900 | |
| `size` | 20 to 700 | 200 | The cap height. |
| `count` | `[start, end]` beats from the layer's own `start` | from 0 to 60% of the layer | When it counts. Like every layer beat, it counts from when the layer starts, not from the scene: a counter with `"start": 2, "count": [0, 1]` counts over the scene's beats 2 to 3. |
| `step` | a number above 0 | none | From CLI v1.8.100: while it counts, the number moves in steps of this size from `from` (`1` for whole numbers, `1000` for 3,000 then 4,000), and always lands exactly on `to`. Without it every value in between shows. |
| `ease` | an ease | `outExpo` | How it counts. |
| `label` | up to 40 characters | none | A line under the number, in capitals in the mono face. |
| `labelColor` | colour | the number's, at 70% | From CLI v1.8.94: the label's colour. |
| `labelSize` | 8 to 200 design units | 16% of `size` | From CLI v1.8.94: the label's size, before the counter shrinks to fit; it hangs a clear gap under the number. |
| `labelTracking` | ems, -0.1 to 1 | 0.25 | From CLI v1.8.94: the label's letter spacing. |

#### `clock`

An analog clock whose markers split out of the centre and whose hands sweep between two times.

| Field | Value | Default | What it does |
|---|---|---|---|
| `from`, `to` | `"H:MM"` | `4:15`, `5:00` | The times it sweeps between. |
| `sweep` | `[start, end]` beats | `[2, 3]` | When the hands move. |
| `radius` | 40 to 480 | 190 | Its size. |
| `readout` | `true`, `false` | `true` | The time, in digits, under it. |
| `accentHour` | 0 to 11 | the hour it lands on | The marker that turns `accent` when the sweep lands. |
| `split` | `true`, `false` | `true` | The markers split out of the centre beat by beat. |

#### `lines`

Graphic line systems that frame or energise a scene.

| Field | Value | Default | What it does |
|---|---|---|---|
| `pattern` | `rays`, `burst`, `stripes`, `scanlines`, `grid`, `corners`, `circles` (**required**) | | Rays from the centre, a burst of dashes, diagonal stripes, travelling scanlines, a grid, crop corners, or circles on the beat. |
| `count` | 1 to 200 | per pattern | How many lines. |
| `width` | 0.5 to 60 | 3 | Line width. |
| `length` | 1 to 2000 | per pattern | Ray, dash or corner length. |
| `at` | a beat | 0 | When it starts. |
| `beats` | 0.1 to 32 | 1 | How long it grows (or a circle's period). |
| `spin` | degrees per beat, -360 to 360 | 6 | The rays' turn. |

#### `wave`: soundwaves

From CLI v1.6.0. A soundwave breathing with its own rhythm, centred on the layer's `x`/`y`: for podcasts, music, a voice, "now playing", a recording. One per scene is plenty; give it room, with no words across its band.

| Field | Value | Default | What it does |
|---|---|---|---|
| `style` | one of the styles below | `ribbon` | Its look. |
| `width` | 40 to 4000 | 820 | Its width in units. |
| `height` | 10 to 1200 | 160 | The band's height; everything scales with it. |
| `colors` | up to 4 colours | per style | The ribbons, or the liquid gradient's stops; the one-colour styles take the first (else the layer's colour), the machines an accent second. |
| `intensity` | 0.15 to 1 | 0.75 | How loud the signal plays. |
| `speed` | 0.1 to 4 | 1 | How fast it moves. |

| Set | Styles |
|---|---|
| Spectrum | `ribbon` (four translucent ribbons, the default), `mono` (a line with its traces), `silk` (eight silk layers), `liquid` (one liquid band), `spectrum` (fine bars) |
| One colour | `sweep` (a phosphor scan), `dust` (a point cloud), `braid` (two strands), `terminal` (box-drawing characters), `contour` (stacked ridges), `teletext` (a mosaic), `scope` (an oscilloscope), `wireframe` (a wire terrain), `ascii` (a text stream), `spectral` (pixel columns) |
| With an accent | `motor` (a harmonic motor whose arms draw the wave), `horizons` (a calibrated floor), `vernier` (two sliding rulers), `broken` (a plotter grid) |

#### `figure`: drawn characters

From CLI v1.6.0. A drawn character moving to the film's beat, centred on the layer's `x`/`y`: for podcasts, music, voice and listening. One per scene; keep words off it.

| Field | Value | Default | What it does |
|---|---|---|---|
| `figure` | one of the figures below (**required**) | | Who. |
| `size` | 40 to 2400 | 480 | Its width in units (the listener is a little taller than wide). |
| `colors` | up to 7 colours, in the figure's own order | its own | Creatures: white, red, blue, mint, violet, dim, tan. Heads: outline, feature, voice, ear, quiet, white. The songbird: bird, branch, sound. The listener: face, earbud, glow. |
| `intensity` | 0.25 to 1.5 | 1 | How hard the music hits it. |
| `speed` | 0.25 to 3 | 1 | Its clock. |
| `mode` | `voice`, `listen` | `voice` | The heads: speaking, or listening. |
| `clip` | `true`, `false` | `true` | The round figures clip to their circle. |

The figures: ten playback creatures, each limb on a drum (`goblin`, a tape goblin; `boxer`, a punch-clock boxer; `eater`, a tape eater; `octopus`; `bird`, a resonant bird; `astronaut`, moonwalking; `moth`, a moth choir; `hound`, an x-ray hound; `snail`, a reel-riding snail; `conductor`, a ghost conductor), two voice heads (`phoneme` leaves a sound packet for each syllable, `echo` excites a resonating cavity), `choir` (a songbird on a branch) and `listener` (a traced profile nodding to the beat, its earbud pulsing).

#### `lottie`: vector animations

From CLI v1.7.0. A small animated accent centred on the layer's `x`/`y`: one of eight built-in presets, or your own Bodymovin (Lottie) JSON.

| Field | Value | Default | What it does |
|---|---|---|---|
| `preset` | one of the presets below | `sparkle` (without `data`) | The built-in animation. |
| `data` | a Bodymovin v5 JSON object | none | Your own animation, drawn in place of the preset. |
| `width`, `height` | 24 to 2400 | 320, and `height` the width | Its box; `data` is fitted inside it, centred. |
| `speed` | 0.1 to 6 | 1 | A preset: how many times it plays between `start` and `end`. `data`: a multiple of its own frame rate. |
| `loop` | `true`, `false` | `true` | `false` plays it once and holds the last pose. |
| `primaryColor`, `secondaryColor` | colours | `color`, else `accent`; `accent2` | A preset's two colours (`data` keeps its own). |

| Preset | What it shows | For |
|---|---|---|
| `sparkle` | a four-point star twinkling with three small ones | new, magic, a launch |
| `confetti` | pieces burst out and fall away | a celebration, a milestone |
| `check` | a ring draws round, then a tick | done, approved, sent |
| `flame` | a flickering flame | hot, trending, a streak |
| `pulse-ring` | rings radiating from a dot | live, recording, a notification |
| `equalizer` | five bouncing bars | music, audio, now playing |
| `arrow-burst` | eight rays shooting out | emphasis, a reveal |
| `star-burst` | a turning twelve-point burst | a badge, a price, "new" |

A preset plays **once across the layer's window**, from `start` to `end`; `speed` repeats it (`"speed": 3` plays it three times). Give the one-shot presets (`confetti`, `check`, `arrow-burst`) a short window at their moment (`"start": 2, "end": 3.5`), and a looping one (`sparkle`, `flame`, `pulse-ring`, `equalizer`, `star-burst`) on a long window a `speed` of about one cycle per two beats (`generate` sets it so). Each looping preset ends its cycle where it began, so repeats never jump. Keep it beside what it accents (width 120 to 320), never under text, at most one per scene, and only when the subject calls for one (a celebration, a launch, music, something live): most films need none.

**Your own Lottie.** `data` is drawn by the engine, not a Lottie player, and takes a subset of Bodymovin v5, with lottie-web's semantics:

- **Layers:** shape (`ty` 4) and solid (`ty` 1) layers, with their transform and in and out points. The composition is clipped to its `w` x `h` and plays at its frame rate `fr` from the layer's `start`, looping unless `loop` is `false`.
- **Shape items:** `gr` (group), `rc` (rectangle), `el` (ellipse), `sr` (star and polygon), `sh` (path; keyframed vertices too, when every keyframe has as many), `fl` (fill; `r: 2` fills even-odd), `st` (stroke, with its caps, joins and miter limit), `tm` (trim paths) and `tr` (group transform).
- **Keyframes:** both forms (a value `s` on every keyframe, and older exports' end values `e`), hold keyframes and per-dimension easing.
- **Not supported:** gradients and every other shape item, masks, mattes, parenting, effects, time remapping, 3D layers and rotations, expressions, blend modes other than normal, time stretch, start offsets, skew, spatial tangents, polystar roundness, stroke dashes, image and text layers. Nor more than 64 nested groups, 100 star points, 20,000 layers and shape items, 100,000 path segments drawn a frame, or numbers past 1,000,000.

A `data` document with anything unsupported is dropped with a warning naming the first problem; the layer then draws its `preset`, or is dropped when it names none.

```json
{
  "version": 1,
  "title": "On air",
  "format": "1:1",
  "duration": 6,
  "tempo": 120,
  "palette": "neon",
  "scenes": [
    { "id": "live", "beats": 12, "bg": "bg", "layers": [
      { "kind": "text", "text": "ON AIR", "size": 130, "dy": -150 },
      { "kind": "lottie", "width": 220, "dy": 170, "data": {
        "v": "5.7.4", "fr": 30, "ip": 0, "op": 60, "w": 200, "h": 200,
        "layers": [{
          "ty": 4, "ip": 0, "op": 60,
          "ks": {
            "p": { "k": [100, 100, 0] },
            "s": { "a": 1, "k": [
              { "t": 0, "s": [60, 60, 100], "o": { "x": [0.4], "y": [0] }, "i": { "x": [0.6], "y": [1] } },
              { "t": 30, "s": [100, 100, 100], "o": { "x": [0.4], "y": [0] }, "i": { "x": [0.6], "y": [1] } },
              { "t": 60, "s": [60, 60, 100] }
            ] }
          },
          "shapes": [
            { "ty": "el", "p": { "k": [0, 0] }, "s": { "k": [140, 140] } },
            { "ty": "fl", "c": { "k": [1, 0.24, 0.5, 1] }, "o": { "k": 100 } }
          ]
        }]
      } }
    ] }
  ]
}
```

#### `note`: handwritten notes

A designer's margin note in the `hand` face: it writes itself on, can point at something with a hand-drawn arrow, strike itself out or underline itself. Annotate a moment ("squash!"), point at what it explains, or cross out a wrong idea and write the right one.

| Field | Value | Default | What it does |
|---|---|---|---|
| `text` | up to 80 characters (**required**) | | The words, in their own case. |
| `size` | 12 to 200 | 44 | 36 to 60 reads well. |
| `align` | `left`, `center`, `right` | `left` | A note runs right from its `x` (about 0.36 x size per character) unless it is centred or right-aligned. |
| `write` | `[start, end]` beats | quick, by its length | When it writes on. |
| `arrow` | `{ "x", "y", "dx", "dy", "bend", "at" }` (`x` and `y` **required**) | none | A hand-drawn arrow to a point (`x`, `y` in half-frame fractions, -1.5 to 1.5, plus unit offsets), curving by `bend` (-1.5 to 1.5), drawn at beat `at` (default when the writing ends). |
| `strike` | a beat | none | A line crosses it out. |
| `underline` | `true`, `false` | `false` | |
| `boil` | `true`, `false` | `true` | A hand-drawn jitter, a few times a second. |

Its `color` defaults to `accent`.

#### `dial`: progress dials

An arc that fills across a `0..max` scale, with markers inside that light up in turn, a fine tick ring, a centre dot and a readout: loading, uploads, goals, "almost there".

| Field | Value | Default | What it does |
|---|---|---|---|
| `to` | value, -1,000,000 to 1,000,000 | `max` | Where the fill ends (defaults to `max`, e.g. `10` for `readout: "0.0/10"`, else `100`). |
| `from` | value | 0 | Where it starts. |
| `max` | > 0 up to 1,000,000 | denominator of `readout` (e.g. `10` for `0.0/10`), else `100` | From CLI v1.8.101: the full-circle value, so `to: 5.7, readout: "0.0/10"` fills 57% of the ring and displays `5.7/10`. |
| `fill` | `[start, end]` beats | from 0.5 to 80% of the layer | When it fills. |
| `ease` | an ease | `inOut` | How it fills. |
| `radius` | 60 to 480 | 230 | 150 to 320 reads well. |
| `markers` | 0 to 48 (rounded) | 12 | Markers that light in turn (0 hides them). |
| `ticks` | 0 to 180 (rounded) | 72 | The fine ticks (0 hides them). |
| `readout` | a counter format (including `/10` denominators from CLI v1.8.101), or `false` | `0%` (or `0.# / <readoutScale>`) | The number under the dial. |
| `readoutScale` | > 0 up to 1,000,000 | none | From CLI v1.8.102: displays the readout on a different scale from `max` (for example `to: 57, max: 100, readoutScale: 10` fills 57% of the ring and reads `5.7 / 10`). |
| `label` | up to 40 characters | none | A line under the readout. |
| `dot` | colour, or `false` | `accent` | The centre dot. |
| `accent` | colour | `accent` | The progress arc, head, and lit markers. From CLI v1.8.102, partial dials always draw their progress arc in `accent` (previously only 100% dials switched to `accent`), keep a minimum visible sweep even at small values like 7%, and light marker 0 from 4% onward. |

#### `graph`: curves and charts

Two modes: easing curves in a curve editor (`curves`, morphing one into the next, with bezier handles and a playhead), to explain motion ("linear is robotic, ease in-out feels natural"); or a small data chart (`values`, as a line, an area or bars), to show growth or compare numbers. With both, `curves` wins.

| Field | Value | Default | What it does |
|---|---|---|---|
| `curves` | up to 6 ease names | none | The curves it shows, one after another. |
| `morphAt` | beats | 1, 2, 3, ... | When each curve morphs into the next. |
| `values` | up to 24 numbers | none | The data. |
| `labels` | up to 24, of 32 characters (14 before CLI v1.8.102) | none | A label under each value. |
| `labelSize` | 8 to 80 design units | 15, grown with the chart | From CLI v1.8.100: the size of the labels under the chart; the values over the bars are a little larger, in step. Without it, a chart larger than 640 x 400 grows its words with it (by the smaller of its width over 640 and its height over 400), so a big 9:16 chart's labels stay readable; a chart at the default size draws as before. |
| `format` | a counter's number pattern (`0.00`, `0.##`, `0%`, `$0,000`, `0.0k`), or a per-value array of patterns (from CLI v1.8.102) | `0` for whole numbers, `0.##` for others, `0,000` from 1000 | From CLI v1.8.100 (per-value array and `#` optional decimals from CLI v1.8.102): how the values over the bars (or a line's last point) are written, so `format: ["0", "0.0"]` renders `[99, 5.7]` as `99` and `5.7`. See the counter's `format`. |
| `data`, `field`, `labelField` | a table and two of its fields | none | From CLI v1.8.94: the values are `field` of every row, the labels `labelField`. |
| `highlight` | a track's name, matching label (exact then case-insensitive, matched against untruncated labels first from CLI v1.8.102), matching value, or 0-based index | none | From CLI v1.8.94 (label and value matching from CLI v1.8.101): that row's bar (or a dot on the line) and label take `accent`, gliding as a track glides. Precedence: strings check `tracks`, then exact label, then case-insensitive label; finite numbers check an exact value in `values` before falling back to a 0-based position `0..n-1` (so `highlight: 2` on `[1, 2, 3]` marks value `2` at index `1`; use a label or track when a value collides with a bar index). |
| `yScale` | `linear`, `log` | `linear` | From CLI v1.8.101: base-10 logarithmic y-axis for positive values (`log: true` and `logScale: true` are accepted aliases), so wide spans like 17,000 vs 1,000,000 stay readable. |
| `style` | `line`, `area`, `bars`, `blocks` (from CLI v1.8.102) | `line` | How values are drawn. `blocks` renders discrete stacked bricks/blocks per bar (`blockUnit`, `blockGap`, `blockRadius`, `blockStyle: "stack" | "drop"`). |
| `width`, `height` | 120 to 1800, 80 to 1600 | 640, 400 | The chart's box. |
| `draw` | `[start, end]` beats | `[0.3, 1.3]` | The line draws on, or the bars grow. |
| `playhead` | `[start, end]` beats | none | A dot rides the curve, with a time cursor. |
| `handles` | `true`, `false` | `true` | Bezier handles on easing curves. |
| `axes`, `grid` | `true`, `false` | | Axes and grid lines. |
| `xLabel`, `yLabel` | up to 24 characters | `time` and `position` for curves | Axis titles; leave them out of a chart unless it needs them. |
| `accent` | colour | `accent2` | The handles and the playhead. |
| `lineWidth` | 1 to 24 | 4.5 | |

Its `color` is the curve or the bars (default `accent`).

A chart's plot is solid to `lint` (from CLI v1.8.100): words over the bars or the line are a fix ("runs into the graph"), moved above or below it, never into its middle; before, only the chart's own labels and values were checked against other words.

#### `pill`: buttons and chips

One shape that keeps morphing: a button or a status chip. It grows out of a dot, its width springs to fit each state, labels swap inside its own mask, and every later state reads as a click: "Order print", then "Ordered" with a check, "Printing" with a progress bar, "On its way", and a circle with a check.

| Field | Value | Default | What it does |
|---|---|---|---|
| `states` | 1 to 12 states (**required**) | | Each `{ "at", "text", "icon", "progress", "circle" }`, below. |
| `height` | 24 to 400 | 72 | 110 to 150 for the button a story is about. |
| `size` | 8 to 120 | 24 | The label's cap height (34 to 44 on a hero pill). |
| `fill` | colour | `ink` or `paper`, whichever reads | The pill. |
| `textColor` | colour | whichever reads on the fill | The label. |
| `font` | `display`, `body`, `mono`, `hand` | `body` | The label's role. |

A state: `at` is the **scene** beat it takes over (like cursor clicks; default its index in the list: 0, 1, 2, ...), `text` its label (up to 48 characters, cut at a word), `icon` one of `check`, `spinner`, `arrow`, `play`, `plus`, `dot`, `route` or `none`, `progress: true` fills a thin bar and a percent readout until the next state, and `circle: true` collapses the pill to a circle around the icon. A state needs a label or an icon.

#### `cursor`: a pointer

A pointer that drives the story: it travels to things, clicks, long-presses and drags. Always drawn on top.

| Field | Value | Default | What it does |
|---|---|---|---|
| `moves` | 1 to 32 moves (**required**) | | Each `{ "at", "to", "dx", "dy", "click", "hold", "drag" }` (`at` and `to` **required**), below. |
| `size` | 12 to 120 | 34 | Its height. |
| `style` | `arrow`, `touch` | `arrow` | `touch` is a translucent fingertip, for phone demos. |

A move arrives at **scene** beat `at` on `to`: a layer's id (its anchor at that beat), `"<photo set id>:<photo id>"` for a tile, or `[x, y]`, plus `dx`/`dy` units. `click: true` clicks on arrival, `hold` keeps the button down that many beats (a long press, 0.05 to 8), and `drag: true` holds it while travelling there from the move before. Click exactly when the thing changes: a click at beat 3 means the pill state, the layer `start` or the camera flight it causes is at 3 too, or `lint` reports an idle click. Give the cursor the same `id` in scenes joined by a `morph`, so it glides across the cut.

#### `connector`: cubic-Bezier node-graph wires

From CLI v1.9.0 (aliases: `wire`, `link`, `edge`). Clean technical diagram connectors linking two frame-fraction coordinates or sibling layer / 3D anchor IDs (`"stage:sat"`), with circular socket ports (`o---o`), optional directional arrowheads, draw-on animation, and luminous traveling data pulses.

| Field | Value | Default | What it does |
|---|---|---|---|
| `from`, `to` | `[x, y]` or sibling layer/anchor id (**required**) | | Endpoints in frame fractions or resolved layer/3D anchor coordinates. |
| `curve` | `s-horizontal`, `s-vertical`, `arc`, `straight` | `s-horizontal` | Cubic-Bezier routing style. |
| `width` | 0.5 to 40 design units | 2.5 | Stroke width. |
| `dash` | `[dash, gap, ...]` | solid | Optional dashed stroke pattern. |
| `ports` | `true`, `false` | `true` | Draws crisp circular socket ports at endpoints. |
| `arrow` | `true`, `false` | `false` | Draws a directional arrowhead at the destination tip. |
| `draw` | `[start, end]` beats | drawn | Arc-length stroke draw-on window. |
| `pulse`, `pulseColor`, `pulseCount`, `pulseSpeed` | `boolean`; colour; 1–8; 0.05–4 | `false`, `accent`, `2`, `0.55` | Animates luminous signal beads with comet tails along the drawn wire. |

#### `group`

`{ "kind": "group", "layers": [...] }`: up to 64 layers (24 before CLI v1.8.102) that share one transform (position, scale, rotation, opacity, entrances) and pass down their `feel`. Groups nest at most 3 deep, and an empty group is dropped. A `fly` takes a top-level layer, never one inside a group.

#### A film that uses them

A 10-second vertical film: a stacked headline, a counter on an accent scene that the headline flies into, a dial under a slow camera, and an end card with a hopping dot and a sparkle (a `lottie` layer, from CLI v1.7.0).

```json
{
  "version": 1,
  "title": "Brew",
  "format": "9:16",
  "duration": 10,
  "tempo": 120,
  "seed": 7,
  "palette": "citrus",
  "fonts": { "display": "anton", "body": "inter", "mono": "jetbrains-mono" },
  "sound": { "style": "house" },
  "feel": "snappy",
  "scenes": [
    { "id": "hook", "beats": 4, "bg": "bg", "layers": [
      { "kind": "text", "text": "SKIP THE", "size": 150, "dy": -120, "unitEnter": "from-left" },
      { "kind": "text", "id": "line", "text": "LINE", "size": 150, "dy": 120, "start": 0.5, "unitEnter": "rise", "highlight": { "word": 0, "style": "underline" } }
    ] },
    { "id": "cups", "beats": 4, "bg": "accent", "enter": { "type": "fly", "from": "line" }, "layers": [
      { "kind": "counter", "from": 0, "to": 10000, "format": "0,000", "size": 220, "count": [0.3, 2.5], "label": "cups this morning" }
    ] },
    { "id": "ready", "beats": 4, "bg": "ink", "enter": { "type": "circle", "beats": 0.75 },
      "camera": { "zoom": [[0, 1.15], [4, 1, "out"]] },
      "layers": [
        { "kind": "dial", "to": 100, "fill": [0.3, 2.6], "radius": 310, "label": "ready in 3 min", "dy": -80 }
      ] },
    { "id": "end", "beats": 8, "bg": "bg", "enter": { "type": "zoom", "beats": 0.5 }, "layers": [
      { "kind": "text", "text": "BREW", "size": 170, "dy": -40, "dot": { "hop": true } },
      { "kind": "text", "text": "Order ahead", "font": "body", "case": "none", "size": 44, "dy": 140, "start": 1.5 },
      { "kind": "lottie", "preset": "sparkle", "width": 160, "x": 0.55, "y": -0.3, "start": 2, "speed": 3 }
    ] }
  ]
}
```

And a product story told as one continuous take: a cursor clicks a button on the beat its state changes, and a morph carries the button into the next scene while the camera flies in.

```json
{
  "version": 1,
  "title": "Order flow",
  "format": "16:9",
  "duration": 8,
  "tempo": 120,
  "palette": "paper",
  "sound": { "style": "minimal" },
  "feel": "smooth",
  "scenes": [
    { "id": "order", "beats": 8, "bg": "bg", "layers": [
      { "kind": "text", "text": "ONE TAP", "size": 110, "dy": -230 },
      { "kind": "pill", "id": "button", "height": 130, "size": 40, "dy": 60, "states": [
        { "at": 0, "text": "Order print" },
        { "at": 3, "text": "Ordered", "icon": "check" },
        { "at": 5, "text": "Printing", "progress": true },
        { "at": 7, "text": "On its way", "icon": "route" }
      ] },
      { "kind": "cursor", "moves": [
        { "at": 1, "to": [0.6, 0.7] },
        { "at": 3, "to": "button", "click": true }
      ] }
    ] },
    { "id": "done", "beats": 8, "bg": "bg", "enter": { "type": "morph", "beats": 1 },
      "camera": { "focus": [{ "at": 2, "to": "button", "zoom": 1.3 }, { "at": 6, "to": [0, 0], "zoom": 1 }] },
      "layers": [
        { "kind": "pill", "id": "button", "height": 130, "size": 40, "dy": 60, "states": [{ "at": 0, "icon": "check", "circle": true }] },
        { "kind": "text", "text": "DELIVERED", "size": 110, "dy": -230, "start": 1, "unitEnter": "type" }
      ] }
  ]
}
```

### The film timeline: tables, tracks and overlays

From CLI v1.8.94, for films written by hand (`5am motion generate` does not write these; `5am motion revise` keeps a film's tables exactly as they are (from CLI v1.8.95) and refuses an answer that drops its tracks or overlays, unless `--force`). Scenes keep their own beats; these run on the **film's** beats, where film beat = the scene's first beat + its beat (`5am motion inspect` prints each scene's first beat, seconds and frames).

| Document field | Value | What it does |
|---|---|---|
| `data` | `{ "<table>": [ { "<field>": text or number, ... }, ... ] }` | Up to 8 tables of up to 64 rows and 16 fields. |
| `tracks` | `{ "<track>": a Num, or { "at", "glide", "ease", "swap" } }` | Up to 16 numbers on the film's clock. A Num's keyframe beats are film beats (the `hold` ease steps). In the step form row `i` lands on film beat `at[i]` (0 before `at[0]`), gliding into it over the `glide` beats before (0 to 16, eased by `ease`, default `inOut`), so its value is fractional while it glides. `swap` (from CLI v1.8.94) says when words bound to the track change: `land` (the default) as the row lands, or `glide` as its glide starts, so the words, a list and a counter all move together. |
| `overlays` | layers, up to 24 (12 before CLI v1.8.102) | Drawn over every scene and its transition, outside the camera, under the HUD and the mark. Their `start`, `end` and keyframes are film beats (default: the whole film). Any kind but `group`, `video` and `cursor`. |

**A track in any value.** Anywhere a *Num* goes, `{ "track": "<track>", "scale": 1, "offset": 0 }` is the track's value times `scale` plus `offset`, read on the film's clock: `"x": { "track": "progress" }`, a camera's `zoom`.

**Films written by hand, in short:** `data`, `tracks`, `overlays`, `list`, `bar`, `drawing`, `connector`, `webgl`, `anchors`, and `anchorsSrc` are not taught to `5am motion generate` yet.

**A table on a layer.** `data` names a table and `row` the row to show: a track's name, or a row number. Then:

- words in `text`, `note` and `pill` states take `{field}` placeholders, filled from the row (`{{...}}` is left for outreach templates). On a step track, text and notes enter again with each row (their `unitEnter`; `"none"` swaps the words in place);
- a `counter` shows `field` of the row, gliding between rows;
- words change when their row lands on a step track (`at[i]`), never during the glide, unless the track says `"swap": "glide"` (then they change as the glide starts); a counter and a list move with the track's fraction while it glides. To change a number in one frame, bind it to a step track with no `glide`. Either way the change lands on a frame of the export, never showing both sides faintly (from CLI v1.8.94);
- a row that leaves a layer's words empty draws nothing while it is on (`inspect` says `hidden: "empty"`). Two layers bound to the same table and row that are never both filled (a label for some rows, another for the rest) may sit in the same place: `lint` does not call that a collision (from CLI v1.8.94);
- a `graph` takes its values from `field` and its labels from `labelField`; `highlight` marks a row;
- a `list` shows every row (below).

`5am motion lint` checks every `{field}`, `field`, track and row a layer names, row by row: a row the layer shows while it is on (a list or a graph: every row) must have the field, a number for a counter. A row that leaves a layer's words empty is a note: nothing shows while it is on.

#### `list`

A scrolling list of a table: the row `row` names sits at the layer's point, the others above and below it (or beside it), fading with distance. A track's fraction moves every row, so a step track's `glide` reads as a roll.

| Field | Value | Default | What it does |
|---|---|---|---|
| `data`, `field` | a table and one of its fields (**required**) | | What each row shows. |
| `row` | a track's name, or a row number | 0 | The active row. |
| `show` | 1 to 15 | 5 | Rows visible at once. |
| `layout` | `column`, `row` | `column` | One under the other, or side by side. |
| `focus` | `center`, `start` | `center` | Where the active row sits: the middle of the list, or its first place (only upcoming rows after it). |
| `font`, `weight` | a role, 100 to 900 | `display`, 800 | |
| `size` | 10 to 400 | 56 | The cap height. |
| `gap` | 0 to 800 | the size | The clear space between rows: rows are `size` + `gap` apart, each row's point the middle of its capitals. |
| `align` | `left`, `center`, `right` | `center` | The edge of each row at the layer's point. |
| `case` | `upper`, `lower`, `none` | `none` | As written by default. |
| `activeColor` | colour | `accent` | The active row's colour. |
| `activeScale` | 0.5 to 3 | 1.25 | The active row's size. |
| `activeWeight` | 100 to 900 | the `weight` | From CLI v1.8.94: the active row's weight, so it can be bold over regular rows. |
| `activeFont` | a role | the `font` | From CLI v1.8.95: the active row's font role, so it can be set in another face than the other rows. |
| `marker` | up to 4 characters | none | From CLI v1.8.94: drawn before the active row in its colour, like `>`. |
| `markerColor` | colour | the active row's | From CLI v1.8.95: the marker's colour. |
| `fade` | 0 to 1 | 0.35 | How much each row away from the active one fades. |
| `box` | `true`, or `{ "color", "padding", "radius", "opacity", "width" }` | none | A plate behind the active row; its words take the ink that reads on it. From CLI v1.8.95, `width` sets how wide it is: design units (placed as the list aligns), or `"full"`, across the whole list (the marker, the widest row and the second column), for a leaderboard's highlight bar. By default it is as wide as the words passing through it. |
| `detail` | `{ "field", "x", "y", "align", "size", "font", "weight", "color", "activeColor", "format" }` | none | From CLI v1.8.94: a second column, another field of each row (`field`, **required**), `x`/`y` design units from the row's point (default one size past the widest row), on the row's baseline; `align` (`left`), `size` (the list's), `color` and `activeColor` (the list's), and `format`, a counter's number pattern (`"0,000.0 h"`). |

Its `color` is the other rows (default: the ink that reads on the scene). `lint` measures a list by its words, so two lists a row apart are as close as their letters (from CLI v1.8.94; before, by their row slots, so they always touched), and from CLI v1.8.95 by its plate, which is drawn too.

#### `bar`

A progress bar that fills frame by frame. As an overlay with no `start` or `end` it fills across the whole film: frame f of n is f/n full.

| Field | Value | Default | What it does |
|---|---|---|---|
| `value` | *Num*, 0 to 1 | a linear fill over the layer's life | How full it is: keyframes, or a track. |
| `width`, `height` | 4 to 4000, 1 to 600 | 800, 14 | Its size. |
| `radius` | 0 to 300 | half the height | Its corners. |
| `from` | `left`, `right`, `center` | `left` | Where the fill starts. |
| `trackColor` | colour | the ink at 18% | The unfilled track behind it. |

Its `color` is the fill (default `accent`).

#### `drawing`

From CLI v1.8.94: your own vector art from SVG path data, flat or on a globe. (`path` is something else: a striped ribbon.)

| Field | Value | Default | What it does |
|---|---|---|---|
| `paths` | up to 64 paths, 40,000 characters of path data in all (**required**, except with a `sphere`, whose graticule and fill are a drawing on their own) | | Drawn in order. |
| `view` | `[width, height]` of the path data | `[1000, 1000]` | Flat: the box the path data is drawn in. On a sphere: an equirectangular map that size. |
| `width`, `height` | 4 to 4000 design units | 600, the view's aspect | The drawing's size (a sphere's diameter is `width`). |
| `sphere` | `true`, or `{ "spin", "lon", "tilt", "graticule", "back", "color", "fill", "lineWidth" }` | none | A globe: `spin` degrees a beat (20), from `lon` (a *Num*: the longitude facing you, 0), leaning its north pole toward you by `tilt` (15), a graticule every `graticule` degrees (15; 0 for none) in `color`, the globe filled with `fill` (none), the far side's strokes at `back` opacity (0.25; 0 hides them). |

Each path:

| Field | Value | Default | What it does |
|---|---|---|---|
| `d` | SVG path data: `M L H V C S Q T A Z`, absolute or relative (**required**) | | The shape, in the `view`'s units; on a sphere, `[longitude, latitude]` in degrees (east and north positive) unless there is a `view`. A path that does not parse is dropped, and the warning says where it stops. |
| `fill`, `stroke` | colours | the layer's `color` outline when neither is given | |
| `width` | 0 to 200 design units | 3 | The outline's width, whatever the view. |
| `opacity` | *Num*, 0 to 1 | 1 | |
| `draw` | `[start, end]` beats from the layer's start | drawn | Draws the outline on along its length; the fill fades in with it. |
| `cap`, `join` | `butt`, `round`, `square`; `miter`, `round`, `bevel` | `round` | The outline's ends and corners. |
| `miter` | 1 to 100 | 10 | How far a `miter` corner may reach, in outline widths, before it is cut flat (SVG's own default is 4: an imported SVG says so). |
| `dash` | up to 16 lengths (an odd list counts twice), 0 to 4000 design units | solid | The outline as dashes and gaps, `[dash, gap, ...]`, in design units like `width`. An odd list repeats; each subpath starts the pattern again, and a drawing on draws its dashes on. |
| `dashOffset` | -4000 to 4000 design units | 0 | Where along `dash` the outline starts. |
| `fillRule` | `nonzero`, `evenodd` | `nonzero` | How overlapping parts fill (`evenodd` cuts holes). |

On a sphere, a shape that crosses the horizon is cut there and closed along the globe's edge; only the near side is filled.

A drawing with a fill is a panel: words anywhere fully inside it are its label, and `lint` passes them. Words partly over it are a fix, and the message says which edge they cross and by how much.

#### A film on its own timeline

Four planets, one every 8 beats (3.75 s at 128 BPM): a list that rolls to each, its name, its distance and a chart that follow it, and the film's progress along the bottom. The scenes only change the background; everything else is an overlay.

```json
{
  "version": 1, "title": "The inner planets", "format": "16:9", "duration": 15, "tempo": 128, "seed": 7,
  "palette": "ocean", "fonts": { "display": "inter", "body": "inter", "mono": "jetbrains-mono" },
  "sound": { "style": "minimal" }, "hud": false,
  "data": { "planets": [
    { "name": "Mercury", "au": 0.39 },
    { "name": "Venus", "au": 0.72 },
    { "name": "Earth", "au": 1.0 },
    { "name": "Mars", "au": 1.52 }
  ] },
  "tracks": { "planet": { "at": [0, 8, 16, 24], "glide": 1 } },
  "overlays": [
    { "kind": "list", "data": "planets", "row": "planet", "field": "name", "show": 5, "x": -0.62, "size": 52, "align": "left" },
    { "kind": "text", "data": "planets", "row": "planet", "text": "{name}", "x": 0.25, "y": -0.55, "size": 110 },
    { "kind": "counter", "data": "planets", "row": "planet", "field": "au", "format": "0.00 AU", "x": 0.25, "y": -0.15, "size": 90, "label": "from the sun" },
    { "kind": "graph", "data": "planets", "field": "au", "labelField": "name", "highlight": "planet", "style": "bars", "x": 0.3, "y": 0.42, "width": 760, "height": 300 },
    { "kind": "bar", "y": 0.86, "width": 1700, "height": 10 }
  ],
  "scenes": [
    { "id": "first", "beats": 16, "bg": "bg", "layers": [] },
    { "id": "second", "beats": 16, "bg": "bg", "enter": { "type": "push", "beats": 1 }, "layers": [] }
  ]
}
```

### Photos and clips

A film can show your own photos and video clips. Each is listed once in a table on the document, under an id, and layers name it by that id; a layer that names one the table does not have is dropped. `--photo` and `--clip` on `generate` and `revise` write these tables for you, measuring each file; by hand, give the same fields.

**`photos`**, up to 12:

| Field | Value | What it is |
|---|---|---|
| `id` | text, up to 24 characters (**required**) | What layers call it: `p1`, `p2`, ... as the CLI numbers them. |
| `src` | `file:<path>` | A local photo (JPEG, PNG, WebP, GIF or HEIC), relative to the film file; keep it beside the film when you move it. |
| `mediaId` | a library media id | A library photo, with `src` its library path (`/api/images/...`): what `--photo media:<id>` writes. |
| `width`, `height` | pixels, as displayed (after EXIF rotation) (**required**) | The photo's shape, which sets its box. |
| `description` | up to 400 characters | What it shows, for the model to cast it by. |

**`clips`**, up to 12 (4 before CLI v1.8.102), are listed the same way (`v1`, `v2`, ...), plus `duration` (seconds) and `audio` (`true` when it has a sound track; a clip without one cannot play sound). `width` and `height` are its size after rotation, and `poster` a still shown until its first frame decodes. From CLI v1.8.102, local `file:` clips may omit `width`, `height`, and `duration` (auto-probed via `ffprobe`), and missing `file:` paths are caught by `lint --strict`. Clips are a cast of their own: a photo set, a photo morph or a `mark` never shows one.

#### `image`: one photo

A photo in a rounded box: a hero shot, a print on a wall, a before and after, or, with `bleed: true` (from CLI v1.8.101), filling the whole frame as the scene's backdrop.

A photo (or a photo set) that covers the whole frame is the scene's backdrop: words may sit on it (from CLI v1.8.100; before, `lint` made every caption on it a fix). From CLI v1.8.101, add `scrim` (0.3 to 0.5) so words read on it cleanly; without a scrim of at least 0.25, `lint` names as a `note` any words with nothing of their own under them (no text `box`, no shape, pill or bar behind them).

| Field | Value | Default | What it does |
|---|---|---|---|
| `photo` | a photo's id (**required**) | | Which photo. |
| `bleed` | `true`, `false` | `false` | From CLI v1.8.101: fills the whole frame (then no box, radius, frame or shadow; only `fit`, `focus`, `zoom`, `grade`, `amount` and `scrim` apply). Photo `morph` transitions into or out of a `bleed` or `scrim` photo interpolate smoothly with no boundary jump. |
| `scrim` | 0 to 1 | none | From CLI v1.8.101: lays the scene's background over the photo so words on it read (0.3 to 0.5). |
| `width`, `height` | 40 to 2400 | 560 on the long side | Its box; give one side and the other follows the photo (a hero is 800 to 1000 wide where the frame allows). |
| `fit` | `cover`, `contain` | `cover` | How the photo fills the box. From CLI v1.8.101, photo `morph` transitions between `contain` and `cover` interpolate the drawn crop smoothly from the outgoing frame to the incoming frame. |
| `radius` | 0 to 400 | 18 | Corner radius. |
| `focus` | `[fx, fy]`, 0 to 1 across and down | `[0.5, 0.5]` | The point kept in view when the box crops it, a face for instance. |
| `zoom` | *Num*, 0.2 to 6 | 1 | The photo inside its box: `[[0, 1], [8, 1.08]]` is a slow push-in. |
| `grade` | `golden`, `mono`, `cool`, `fade` | none | A colour grade: `golden` relights it toward golden hour, `mono` is black and white. |
| `amount` | *Num*, 0 to 1 | 1 | How much of the grade: `[[1, 0], [3, 1, "inOut"]]` relights it on screen. |
| `frame` | `{ "at", "mat", "molding", "matColor", "color" }`, or `true` | none | A framed print: from scene beat `at` a mat (0 to 400 units, `matColor` default `paper`) and a molding (0 to 200, `color` default `ink`) grow out of the photo's edge. |
| `shadow` | `true`, `false` | `true` | A soft shadow. |
| `pixelated` | `true`, `false` | `false` | From CLI v1.8.102: nearest-neighbor scaling (`imageSmoothingEnabled = false`) for crisp pixel art and retro sprites. |

#### `photos`: a photo set

Several photos laid out together as tiles. Each tile is addressable as `"<layer id>:<photo id>"` (for a cursor move or a camera focus), and an `image` of the same photo in the next scene, joined by a `morph`, opens out of its tile: click a tile, then morph into its hero.

| Field | Value | Default | What it does |
|---|---|---|---|
| `photos` | up to 12 photo ids (**required**) | | The tiles, in order. |
| `layout` | `grid`, `bento`, `row`, `stack` | `grid` | A grid; a bento (the first photo big); a row (a film strip); a stack (a loose pile). |
| `reflow` | `[{ "at", "layout" }]` (`at` **required** in each; `layout` defaults to `bento`) | none | At each scene beat `at`, every tile glides to its place in another layout. |
| `width` | 100 to 3000 | 1.5 x the short half-frame | The whole set's width. |
| `gap` | 0 to 200 | 2.5% of the width | Between tiles. |
| `radius` | 0 to 200 | 14 | Tile corners. |
| `intro` | `unfold`, `pop`, `none` | `unfold` | `unfold` opens from the centre tile like a paper map. |

#### `video`: a clip

A clip playing in a box like an image or, with `bleed`, filling the frame as the scene's footage. It plays at real speed from `in` as the layer starts.

| Field | Value | Default | What it does |
|---|---|---|---|
| `clip` | a clip's id (**required**) | | Which clip. |
| `in` | seconds into the clip | 0 | Where it starts playing. |
| `out` | seconds | the clip's end | Where it stops. |
| `speed` | 0.25 to 4 | 1 | 0.5 is slow motion; sound plays only at 1. |
| `after` | `hold`, `loop` | `hold` | Past `out`: hold the last frame, or play again from `in`. |
| `volume` | 0 to 1 | muted | The clip's own sound; leave it out and the clip is silent under the music. |
| `bleed` | `true`, `false` | `false` | Fills the whole frame (then no box, radius, frame or shadow). |
| `scrim` | 0 to 1 | none | Lays the scene's background over full-frame footage so words on it read (0.3 to 0.5). |
| `width`, `height`, `fit`, `radius`, `focus`, `zoom`, `grade`, `amount`, `frame`, `shadow`, `pixelated` | as for `image` | | A clip in a box; with `bleed`, only `fit`, `focus`, `zoom`, `grade`, `amount`, and `pixelated` apply. |

A clip that opens its scene is revealed by the scene's transition, so it needs no `enter` of its own, and a video cannot leave a `trail`.

```json
{
  "version": 1,
  "title": "Weekend",
  "format": "9:16",
  "duration": 10,
  "tempo": 120,
  "palette": "mono",
  "fonts": { "display": "instrument-serif", "body": "inter", "mono": "jetbrains-mono" },
  "sound": { "style": "ambient" },
  "feel": "cinematic",
  "photos": [
    { "id": "p1", "src": "file:photos/dunes.jpg", "width": 4032, "height": 3024 },
    { "id": "p2", "src": "file:photos/campfire.jpg", "width": 3024, "height": 4032 },
    { "id": "p3", "src": "file:photos/stars.jpg", "width": 4032, "height": 3024 }
  ],
  "clips": [
    { "id": "v1", "src": "file:clips/drive.mov", "width": 1080, "height": 1920, "duration": 12.5, "audio": true }
  ],
  "scenes": [
    { "id": "set", "beats": 4, "bg": "bg", "layers": [
      { "kind": "photos", "id": "trip", "photos": ["p1", "p2", "p3"], "layout": "row", "width": 900, "dy": -80 },
      { "kind": "text", "text": "Out west", "case": "none", "italic": true, "size": 90, "dy": 330, "start": 1 }
    ] },
    { "id": "hero", "beats": 8, "bg": "bg", "enter": { "type": "morph", "beats": 1 }, "layers": [
      { "kind": "image", "photo": "p2", "width": 640, "dy": -120,
        "zoom": [[0, 1], [8, 1.08, "linear"]], "grade": "golden", "amount": [[1, 0], [3, 1, "inOut"]], "frame": { "at": 4 } },
      { "kind": "text", "text": "golden hour", "case": "none", "italic": true, "size": 70, "dy": 640, "start": 2 }
    ] },
    { "id": "road", "beats": 8, "bg": "bg", "enter": { "type": "push", "direction": "up" }, "layers": [
      { "kind": "video", "clip": "v1", "in": 2, "bleed": true, "scrim": 0.4 },
      { "kind": "text", "text": "Next stop", "case": "none", "italic": true, "size": 110, "start": 1 }
    ] }
  ]
}
```

### Craft

The rules `generate` follows, for a film that reads well:

- **One idea per bar.** Most scenes are 4 beats; 2-beat scenes make a punchy run, and 8 a hold (usually the end card). Every scene starts on a downbeat, and every bar of a scene brings something new (a click and its change, a pill state, a note, a morph, a camera move).
- **Contrast between scenes.** Alternate the backgrounds (dark, light, accent) so each cut reads as a hit. Text is `ink` on light backgrounds and `paper` on dark ones, and needs at least 3:1 contrast.
- **Huge type, few words.** A headline has at most 4 words, in capitals, weight 900, size 100 to 160 (100 or more even in a UI story; UI labels 20 to 28). Split a long message across scenes, or stack 2 or 3 text layers with `dy` offsets and staggered starts (0, 1, 2).
- **Count the characters.** At size S a line holds about 900 / S characters in 9:16 and 1:1, and 1800 / S in 16:9; about 40% more in a condensed face (`anton`, `bebas-neue`, `instrument-serif`), fewer in a wide one (`archivo-black`). Big type wraps to 3 lines at most.
- **Space stacked words.** A text layer's `y`/`dy` is the centre of its block, and each extra line grows it up and down by 1.35 x size (1.7 x in the body and mono faces). Words on screen together need clear space of at least 0.35 x the bigger size: one-line layers of size S sit at least 1.35 x S apart in `dy` (at size 120, `dy` -85 and 85), and a line of size s under a headline of size H sits at least 0.85 x H + 0.5 x s below it. Widgets draw words of their own: a dial's readout and label reach about 1.5 x its radius below its centre, a clock's time its radius + 100, and a counter's label about its size. Keep other words below those, or use the widget's own `label`.
- **Give words time.** About 0.35 s plus 0.22 s a word on screen before a text leaves.
- **One accent per scene:** a highlighted word, a dot, or one accent-coloured shape.
- **Transitions that fit the energy:** `circle` and `zoom` for big reveals, `fly` when a claim or a logo should carry the cut, `push` and `wipe` for flow, `whip` for speed, `glitch` and `shutter` for tech.
- **The brand early and last:** the message in the first two bars, and an end card (a wordmark with a hopping dot, a tagline, a small credit line) in the last one or two. Never add a "made with" line: the renderer draws its own mark.
- **Keep it light:** 3 or 4 layers a scene.
- **Product and UI stories in one take:** join scenes with `morph` (shared ids), `flood` and `iris` instead of cuts, and let a cursor's clicks trigger each change on its beat.
- **Inside the safe area:** keep what matters within 0.85 of the centre, and words clear of shapes, pills, dials and photos (beside them, or centred inside).
- **Photos breathe:** the hero on screen at least a bar, big, with a slow push-in or a grade move; never text over a face; short words (1 to 4, size 40 to 90) beside or below a photo.
- **Clips are the proof:** a clip that is the point gets its own scene, usually full frame, for long enough to show what it shows; hold any clip at least 2 s; words on full-frame footage are short, over a `scrim`.

### What the engine repairs

The engine turns any JSON into a film it can render and never fails on a document. Before it draws:

- **Unknown fields are dropped.** A misspelt field (`"szie": 90`) does nothing. From CLI v1.8.94 `lint` lists it under `unknown`, with the field meant, and `--strict` fails on it; before, check names against the tables above.
- **Unknown values are dropped or replaced by the default:** a kind, a transition, a colour or a font with a warning; an ease (except in a graph's `curves`), a palette name or a mesh shape without one. A layer that cannot draw without one is dropped: text without `text`, a counter without `to`, a graph with neither `curves` nor `values`, a pill without states, a cursor without moves, rings without rows, lines without a `pattern`, a figure without a `figure`, a picture whose photo or clip is not in the film's tables.
- **Numbers are clamped** to their field's range. A plain number field says so in a warning, but a number in keys or an oscillator's `amp`, a `[start, end]` pair and an `[x, y]` target are clamped without one: check those against the tables. A pair whose end is not after its start becomes `[start, start + 0.5]`.
- **Beats are rescaled** only when hand-authored scene totals fall outside the valid tempo window (from CLI v1.8.102, fractional-bar hand-authored totals whose implied BPM sits within `84..160` and within 4.5 BPM of `tempo` are kept as written; when rescaled, the warning names the non-bar scenes).
- **Limits:** 48 scenes (24 before CLI v1.8.4), 64 layers a scene (24 before CLI v1.8.102), 24 overlays (12 before CLI v1.8.102), groups 3 deep, 32 keyframes a value, 12 photos and 12 clips (4 before CLI v1.8.102); the rest is dropped.
- **Plain-language names** are read as the engine's: `chart` as `graph`, `button` as `pill`, `photo` as `image`, `clip` as `video`, `skottie` as `lottie` (from CLI v1.7.0), `three` / `threejs` as `webgl` (from CLI v1.8.103), `magic-move` as `morph`, `ease-in-out` as `inOut` (in keys), `typewriter` as `type`, `slide-left` as `from-right`, `calm` as `smooth`. They are there for the model; write the names in the tables.

`5am motion lint` prints the repairs that warn under `warnings` (not the silent ones above), and the layout problems left under `issues` (`fix` or `note`): text on screen too briefly to read, text under 3:1 contrast, big type that wraps past 3 lines, words that collide or crowd, words past the frame's edge (or pushed past it by a camera zoom), words that run into a photo, clip, shape, pill or dial, letters that drop through the words above them, a `morph` with no shared id, a `fly` or `flood` naming a missing layer, a click that changes nothing, words on full-frame footage without a scrim, words on the chapter scrubber, a face that cannot draw its text, more scenes than the eye can follow, and (from CLI v1.8.95) a layer drawn in nearly its scene's own background color, so it can hardly be seen: a ribbon, a progress bar, a list, a drawing, a soundwave or particles that look the same as the background, or lines, a grid or 3D points in exactly its color (faint textures are fine). Hue counts, so an orange bar on a cyan scene of the same lightness reads, and a layer's opacity is never held against it. A film with fixes left still renders. `lint` changes nothing; `generate` and `revise` also tidy what the model wrote (words moved clear of photos, clicks snapped to their changes, and from CLI v1.7.0 Lottie loops paced).

## Agents and scripts

- **Iterate on the film, not the MP4.** `lint` and `sheet` are free; `revise` makes changes; `render` once at the end. To hear it first, `render --draft` is free.
- **Edit the film directly when you know the change.** [The film file](#the-film-file) lists every field with its range and default. Lint after each edit: `.warnings` lists the repairs that warn (clamps in keys, pairs and targets do not: see [What the engine repairs](#what-the-engine-repairs)), `.unknown` the misspelt fields, `.fixes` the layout problems left. `lint --strict` exits 3 while any of those is left.
- **Place things exactly with `inspect`.** Its timeline maps seconds to beats and frames; `--times` gives every layer's box in pixels, whether it shows, and the size its text was drawn at. Over MCP (from CLI v1.8.94), `motion_lint` returns the same timeline, and `motion_stills` with `options.boxes` returns each layer at those moments. The server's `motion://reference` is this page.
- **Read the JSON.** For `generate`, the film path is `.output`. For `render`, the MP4 path is `.output` and the charge is `.credits`. A dry run has `.dryRun: true` and no `.output`.
- **Never repeat a paid render after an error.** A refused final charge is recovered with `5am motion finalize <requestId>`.
- **Let a render finish.** A minute or two is normal. Give it a timeout that does not kill it, or run it in the background and check on it: a render killed partway keeps its reservation for a day, and ten of them stop every export (see [`finalize`](#finalize)).
- **AI-character tokens cannot export.** Use a personal access token with write scope.
- **Never run `preview` unattended.** It waits for a person and never exits on its own; look at a film with `sheet`.
- **Check a new machine with `doctor`.** It is free and exits 1 when the engine renders use is missing (Skia unless `FIVEAM_MOTION_ENGINE=chrome`); read `.skia.error` or `.chrome.error` for why. A missing Chrome alone does not fail it on a Skia machine.
- **Managed cloud workflows** have the runtime, Skia and every font installed: generate, narrate, check and render there as anywhere else.

## Not in the CLI

Exports without the "Made with 5AM.app" mark ([Ad Maker](https://5am.app/ad-maker) on 5am.app), and sending a film to Motion Studio on the web.

## Troubleshooting

| Message | What to do |
|---|---|
| `Motion needs the image-edit runtime` | `5am update --runtime-only` |
| `the installed runtime has no Motion support` / `incompatible motion runtime` | Update the CLI and the runtime together: `5am update`, then `5am update --runtime-only` |
| `Motion Studio is not enabled on this server` | Motion Studio is not available on that server |
| `insufficient_scope` | Your token is read-only; create one with write scope in [Settings → Keys](https://5am.app/settings#keys) under CLI Access Tokens |
| `not enough AI credits: this export costs 20 credits and you have …` | `5am credits buy` (a payment link you can pay on your phone without signing in), then render; nothing was rendered or charged |
| `AI credits are paused right now, so exports cannot be paid for` | AI credits are paused for a while on 5am.app; nothing was charged, try again later |
| `ffmpeg not found` | Install FFmpeg, or pass `--ffmpeg /path/to/ffmpeg` |
| `No folder for the stills` | Create the `--out-dir` folder first; from CLI v1.7.0, `stills` creates it |
| `too_many_pending_exports`, or `… unfinished exports are reserved on this account` | Renders were killed partway: `5am motion finalize --unfinished` on the computer that ran them (CLI v1.6.1 or later), or wait 24 hours from the oldest |
| `Skia isn't installed: …` | Run `5am update --runtime-only` again: it says why it could not install Skia (no npm beside Node.js, no network, or no prebuilt Skia for the platform). Nothing was charged. To draw with Chrome meanwhile, pass `--engine chrome` or set `FIVEAM_MOTION_ENGINE=chrome` |
| `unknown motion engine "…": use skia or chrome` | Unset `FIVEAM_MOTION_ENGINE`, or set it to `skia` or `chrome` (there is no `auto`) |
| `this motion runtime predates the skia engine` | The runtime is older than the CLI: `5am update --runtime-only` |
| Chrome not found | Chrome is needed only for `--engine chrome` (or `FIVEAM_MOTION_ENGINE=chrome`) and `preview` with video clips; `doctor` reports it otherwise. Install Chrome or Chromium, or pass `--browser` / set `CHROME_PATH`. On Debian, `apt install chromium`; on Ubuntu, `chromium-browser` is only a Snap stub that does not run in containers, so install Google Chrome's .deb instead |
| `Motion needs Node.js 20 or newer` | Install Node.js 20 or newer (Ubuntu 24.04 and Debian 12 ship 18 through `apt`) |
| `video clips in Motion films are not enabled on this server` | Video clips are not available on that server yet; use photos |
| `video clips are read with ffmpeg and the ffprobe beside it` (Skia), or `a clip this browser cannot decode needs a proxy made with ffmpeg` (`--engine chrome`) | Install FFmpeg, or pass `--ffmpeg` |
| `The voice is …s long. Shorten the script to fit …s` | Shorten the script, or lengthen the film, and narrate again |
| `The narration is …s long and the film …s` | The film got shorter after the take: `narrate --overwrite`, or `--no-narration` |
| Frames with wrong colours or stripes with `--engine chrome` | A graphics driver problem: render with `FIVEAM_MOTION_PIXELS=rgba`, or with Skia, the default |
