<!-- Purpose: Public repository overview and user guide for the 5am CLI, covering installation, agentic video editing, offline auto color grading & LUTs, VEDL timelines, IEDL image editing (Native Skia default engine), 5am motion & 3D Gaussian Splats, offline local music & reels, AI agents/workflows, and server agents. -->
# 5am CLI — recipes, examples & guides

Use the [5AM CLI](https://5am.app/cli) to manage media, edit images, create video/audio pipelines, and automate work through AI agents and managed workflows. This repository contains public documentation, agent skills, and runnable examples; it is not the CLI source distribution.

**[Agentic video & sound editing with `5am media edit agent`](examples/agentic-video/README.md)** (from v1.9.0): turn a folder of raw clips and photos into a finished, editable `.vedl` cut from a plain-English brief, with multi-camera reference exposure matching, subject highlight protection, `--contract` invariants, 3-tier sound design, and post-render Semantic QA — with [runnable Apache 2.0 multi-camera footage, contracts, and before/after renders](examples/agentic-video/README.md).

**[Offline auto color grading & LUTs with `5am media edit auto-lut`](examples/auto-lut/README.md)** (from v1.9.0): sample 11 frames offline with FFmpeg (0 credits, no login) to generate shot-specific 33³ `.cube` LUTs, `grade.vedl`, and external-editor 65³ Log-to-Rec.709 LUTs for Rec.709, Apple Log, Sony S-Log3, Canon EOS C50 Log 2, and explicit `--input-profile log3g10` — with [runnable Rec.709 and Log3G10 examples](examples/auto-lut/README.md).

**[Motion graphics & 3D Gaussian Splats with `5am motion`](docs/motion.md)** (from v1.5.0; [3D & Splats guide](docs/motion-3d.md) from v1.9.0): films from a brief (kinetic type, counters, charts, all 8 Native Skia Lottie presets, Three.js WebGL2 with studio PBR/bloom, procedural & SparkJS 3D Gaussian Splats, grounded `motion explain` videos, your photos and clips, a narrator) by Motion Studio's engine, with a live preview, free contact sheets and [ten runnable sample films & pipelines](examples/motion/README.md). From v1.7.0 2D films render on Native Skia, with no browser.

**[VEDL video editing with `5am media edit`](examples/vedl/README.md)**: text-based timelines for cuts, animated zoom/pan, transitions, J/L-cuts, voice cleanup, bilingual captions, look-ahead music ducking, timed SFX, primary `warmth` + neutral-chroma `saturation` + 3D `.cube` LUT + HSL grading, and embedded Motion Studio 3D splats and transparent overlays, with [five self-contained sample edits](examples/vedl/README.md).

**[Offline Music Studio, broadcast ducking & local reels](examples/music-and-reels/README.md)**: zero-credits local studio music composition (`5am media generate music --engine local`), look-ahead speech-pocket ducking (`5am media mix`), and offline short-form reels (`5am media reel --local --save-vedl`).

**[IEDL visual field guide](examples/image-edit/GALLERY.md)** — 113 examples using one concert photograph: before/after comparisons, 20 presets, mask previews, and downloadable recipes. Browse the Markdown gallery directly on GitHub. For interactive sliders, clone the repo and open [`examples/image-edit/index.html`](examples/image-edit/index.html) in a browser; GitHub itself shows HTML source.

The gallery uses **`iedl-1.1.0`** on the default **Native Skia (`@napi-rs/canvas` 1.0.11, `skia/simd`)** engine, shipped with the optional image-edit runtime. It includes conservative auto white balance. See [runtime compatibility](examples/image-edit/README.md#runtime-compatibility) and [`engine_benchmark.md`](examples/image-edit/engine_benchmark.md) before replaying its resolved bundles.

![A concert photograph edited through IEDL](examples/image-edit/images/stage-balance.jpg)

## Install and update

**Current release: [v1.9.0](https://cli.5am.app/cli/v1.9.0/manifest.json)** (December 2026). Since v1.5.0:

- **v1.7.0**: image edits and Motion films render on Native Skia by default, with no browser (`--engine chrome` remains as the alternative); `5am motion doctor`.
- **v1.8.0**: a video edit (`5am media edit render`) is a free draft with a small mark, and the unmarked export costs AI credits; agents can ask the account owner for credits or pay with a Link token.
- **v1.8.4**: `5am motion podcast` clips, narration from a recording (`--audio`), and films fitted to a soundtrack.
- **v1.8.6**: `5am doctor` (what is ready on this computer), album names in `media list`, `media upload --skip-existing`.
- **v1.8.8**: a do-not-contact list for outreach (`5am pipeline suppress`), `5am credits history`, paged draft lists, and VEDL title `size` that means the same font size on every render path.
- **v1.8.9**: `media collage` with Ken Burns and crossfades on ffmpeg 7, `media edit measure` that checks each title, caption and card on its own, absolute album cover URLs, a clearer message when the runtime's folder is not writable, and an outreach email about a new episode by default.
- **v1.8.91**: server-agent capabilities for chosen characters only (`allowed_character_ids`), a skill's arguments as one JSON object on stdin (`stdin_json`), and who asked for each command (its origin) in the skill's environment. See [docs/server-agent.md](docs/server-agent.md).
- **v1.8.92**: `5am motion podcast clip` asks 5AM to clip an episode of a show you subscribe to in [Episode Clips](https://5am.app/episode-clips) now, and `5am motion podcast episodes` lists the show's episodes and their ids. See [docs/motion.md](docs/motion.md).
- **v1.8.94**: Motion films written by hand: `5am motion inspect` (each scene's beats, seconds and frames, and every layer's box, visibility and text lines at chosen moments), `lint --strict` and the fields the engine ignores, `stills` and `sheet --boxes`, and a free 360p draft with the sound (`render --draft`, as every render is while signed out); tables, tracks and overlays on the film's own beats, `list`, `bar` and `drawing` (SVG paths, flat or on a globe) layers, exact text layout (`valign`, `fit`, `box`) and font files beside the film. `5am motion podcast subscribe`, `shows`, `pause`, `resume` and `unsubscribe` run [Episode Clips](https://5am.app/episode-clips) from the terminal. Over MCP, `motion_render` makes free drafts too (`options.draft`, in the `local` preset). `playground task --auto-approve-proposals` stops with exit code 2 when a proposal needs your own login. See [docs/motion.md](docs/motion.md).
- **v1.8.95**: transparent Motion films (`5am motion render --alpha`, ProRes 4444 in a `.mov`, also kept and paid with `finalize`) to lay over a video, `sheet --times`, `stills --boxes --compact`, `revise` keeping a film's tables, font files from your account, and a `podcast` script cut off at Gemini's length limit asked for again. VEDL edits cut between 2 to 4 cameras (`angle`, synced by `5am media sync`), name people with a `lower_third` card, lay a transparent graphic over the picture (`insert ... mode=overlay`), and export to Final Cut Pro or DaVinci Resolve (`5am media edit export-fcpxml`, multi-cam as a multicam clip), one fee covering a clip version's MP4 and its XML; a clip in a Clip Maker project folder renders on the project's canvas. In `5am studio`, Clip Maker adds motion graphics made from what is said. `5am outreach engaged` lists the prospects who played their clip, for a nudge that `prepare --follow-up` checks against the email it follows. The Claude Desktop bundle (below) starts on the `local` tools, and so does an empty `5am mcp --tools`; `5am login` prints where to make a token. See [docs/motion.md](docs/motion.md) and the [VEDL guide](https://5am.app/cli/docs/vedl).
- **v1.8.96**: when a token cannot read the keys saved in your account, the CLI says why (`this token has read scope`, or `this token belongs to an AI character or a workflow run`) and `5am keys list` prints `keys_hidden_reason`; `--provider openai` reads `OPENAI_API_KEY` from the environment first, for a CLI that runs on a read-only token or an AI character's token. See the [CLI guide](https://5am.app/cli/docs) and the [AI character guide](https://5am.app/cli/docs/ai-character).
- **v1.8.97**: `5am media generate video` makes clips with `gemini-omni-1.2-flash` by default (any length from 3 to 15 seconds, reference images named in words), and `gemini-4-hydrogen` joins the text models. Motion films draw emoji in colour in every face, take colours with an alpha (`#rgba`, `#rrggbbaa`), and `lint` reads the words on a faint text box as the box shows. Outreach counts a watch beside a play (about 10 seconds of the clip in a visible tab, with the sound on or off), in `5am outreach engaged` and `5am pipeline outreach list`. In VEDL exports, each clip of a combined Clip Maker project keeps its own captions, and Fill scales a source of any shape to fill the frame exactly in Final Cut Pro. See [docs/motion.md](docs/motion.md), the [outreach guide](https://5am.app/cli/docs/outreach) and the [VEDL guide](https://5am.app/cli/docs/vedl).
- **v1.8.98**: `5am characters notice` posts an answer from your own agent (a coding agent, a script, a scheduled job) into one of your character chats: a card with a `--title`, the markdown of `--text-file` and, with `--html-file`, an HTML report in the chat's sandboxed preview. It is labelled "From your agent" (or your `--source`), shows live on the web, iOS and Android, and never enters the character's history or memory; `--key` makes a retry safe. See the [AI character guide](https://5am.app/cli/docs/ai-character).
- **v1.8.99**: `5am outreach prepare --real-clips` gives each podcast prospect a clip of their own episode, a moment where the guest or host speaks, with captions, instead of the template's title card. It asks first, with an estimate of the Gemini access it spends, and a real clip renders at 100 credits. The sign-off card names the listening app for a YouTube, Spotify or Apple Podcasts link ("LISTEN ON YOUTUBE"), or reads "LISTEN WHEREVER YOU GET PODCASTS", and the outreach emails offer a video where they offered a teaser. See the [outreach guide](https://5am.app/cli/docs/outreach).
- **v1.8.100**: `5am reels list`, `publish` and `unpublish` put a reel you made in [Reel Studio](https://5am.app/reel-studio) on the public [reels feed](https://5am.app/reels), or take it off, from a script or an agent. `--json` on any command asks for JSON even when `--pretty` or `FIVEAM_PRETTY` is set, the installer ends with your next steps, and deleting an album moves other members' media to an album of their own instead of refusing. In Motion: `render --dry-run` needs no `-o` and prints what your account can spend on the export, a draft without `-o` is `<film>.draft.mp4`, `render --audio-only` writes the film's sound alone for free, `--true-peak -1.5` re-encodes the sound until it is under the limit, and `render --alpha` takes films up to 15 seconds. `lint` lists the face each font role draws, names the characters a face cannot draw, gives a move fix in both `dy` and `y`, treats a chart's plot as solid, lets words sit on a full-frame photo, and flags a "made with" line of your own. Films gain a counter's `step` and a `K` kept as written, a chart's `format` and `labelSize`, `"sound": { "intro": false }` for Shorts, `maxWidth` up to 1.2, `stills -o` and `--out` on every command, and a warning naming the clips beyond the fourth (join them with `5am media concat`). See [docs/motion.md](docs/motion.md) and the [CLI guide](https://5am.app/cli/docs).
- **v1.8.101**: `5am reels create --media <id>` turns any video in your library into a reel, and `reels publish --media <id>` publishes one, creating the reel when there is none (for 0 AI credits); `reels update` and `publish` set the feed title (up to 48 characters) and mood. In Motion: a Short with `"sound": { "intro": false }` lands its first scene's layers settled on frame 0, and a `pop` entrance there starts at 65% so the hook is visible at once; a photo `morph` interpolates the crop between `contain` and `cover` and carries `focus`, `zoom`, `scrim` and `grade` across the cut; an `image` with `bleed: true` fills the frame and `scrim` lays the background over it so words read; a `dial` takes `max` and a `/10` readout; a `graph` highlights a bar by label, value or index and draws a `log` y-axis; and text without `fit` wraps at `maxWidth` while `"fit": "shrink"` keeps each line whole. See [docs/motion.md](docs/motion.md) and the [CLI guide](https://5am.app/cli/docs).
- **v1.8.102**: Motion films go 3D. A `webgl` layer (it renders from v1.8.103) draws Three.js, from a `scene` written in JSON or your own `.mjs` script, and renders in Chrome, which the CLI switches to on its own; a `mesh` draws shaded boxes, voxels and `.obj` or `.glb` models on Skia too. Anchors pin 2D words to a point in 3D (`follow`), and `units` places layers in screen or pixel coordinates. Films gain retro looks (`effects`: pixelate, posterize, palette, dither and `crt`; `grain` and `motionBlur` off; `pixelated` images), a `chiptune` score, a music bed of your own (`sound.src`) and sound effects without music, a `rect` shape, `blocks` charts, a box behind a counter, a dial's `readoutScale` and the corner the mark sits in (`watermarkCorner`). A film plays up to 12 clips, reads a local clip's size and length itself, and drafts from 2 seconds; `lint --strict` catches more collisions and missing files. `5am credits` adds exact `*_credits_exact` amounts when a balance is fractional. See [docs/motion.md](docs/motion.md) and the [CLI guide](https://5am.app/cli/docs).
- **v1.8.103**: `webgl` layers render. v1.8.102's runtime left out the file they load, so every WebGL still, draft and render failed on it; run `5am update` to get v1.8.103. `stills` and `render` now report the engine that drew the film (`chrome` for a film with a `webgl` layer). See [docs/motion.md](docs/motion.md).
- **v1.8.104**: Nano Banana 3 in `5am media generate image` (`--model gemini-nano-banana-3`): 1K to 8K, `--background transparent` for a real cutout, `--thinking`, `--task upscale` and `--task svg_layering` (an editable layered SVG), `--mask` edits, `--video` references and `--media-resolution`, with `--grounding-images` too. `5am media publish --youtube` publishes a library video to a connected YouTube channel (several channels with `--list-channels` and `--channel`, private by default, vertical clips as Shorts, `--publish-at`, `--dry-run`); agents get it over MCP as `media_publish`. `motion lint --qa` and `media edit check --qa` (MCP `edit_check` with `qa: true`) render a contact sheet and add an AI visual check (clipped text, overlaps, weak contrast, blank frames). `albums list --search` also matches an album's description and location. See [SKILL.md](SKILL.md), [docs/motion.md](docs/motion.md) and the [CLI guide](https://5am.app/cli/docs).
- **v1.8.105**: `5am media publish --instagram` publishes a library photo or video (Reel) to a connected Instagram Business/Creator account (`--caption`, `--caption-file`, `--tags`, `--share-to-feed`, `--dry-run`, `--no-wait`); agents get it over MCP as `media_publish_instagram`. `5am media generate music` adds a free offline local studio engine (`--engine auto|local|lyria`, Electronic Studio and Classical Studio styles, `--bpm`, `--key`, `--seed`, `--synth`, used automatically when signed out and installed via `5am update --runtime-only`); agents get it over MCP as `media_generate_music` (also in the `local` preset, now 29 tools; 92 total). Pass `--signed-out` (or `FIVEAM_SIGNED_OUT=1`) on any command — including `5am --signed-out mcp` — to run signed out without logging out. In VEDL and CLI UX: `frame=blur` and `--fit blur` (blurred-backdrop fill across `render`, `inspect`, `stills`, `sheet`, `measure` and MCP `options.fit`), `text font=` with short-edge `min(w, h) / 1080` font sizing, hand-written captions without a transcript, `snake_case` `inspect` JSON, `edit_render` top-level `ok: true`, and `-o` shorthand on `media edit stills`, `media concat` and `media generate`. See [SKILL.md](SKILL.md), the [CLI guide](https://5am.app/cli/docs), the [VEDL guide](https://5am.app/cli/docs/vedl) and the [MCP guide](https://5am.app/cli/docs/mcp).
- **v1.8.106**: `5am media reel --local` turns up to 60 local videos and photos into a paced, zero-credits offline short-form reel (free watermarked draft, no login or uploads; `--folder` EXIF/creation-time sorting, `--duration`/`--clip-duration`, `--aspect 9:16|1:1|16:9`, `--fit blur|cover|contain`, `--title`, `--caption`/`--captions-file`, `--captions-style`, `--transition fade|cut`, `--font`, `--music auto|none|<file>` with `--music-style`, `--synth`, `--save-vedl` keeping `.music.wav` and `render_argv`, `--dry-run`, `--yes`). Local studio music (`5am media generate music --engine local`) adds EBU R128 loudness mastering (`-14 LUFS` Electronic Studio, `-16 LUFS` Classical Studio, `-1.5 dBTP` limiter target) and reports pre-encode `peak`, `rms_db` and `lufs` in JSON; MCP `media_generate_music` exposes `engine` and all 9 styles as schema enums. In VEDL and MCP: `--font <path>` propagates through libass in `render` and is accepted on `stills`, `sheet`, `check` and `measure` (and MCP `options.font`); `--force-fit` (with `--fit`, and MCP `options.force_fit`) overrides per-cut `frame=fill`/`fit`/`blur` (and unresolved `frame=face`) while preserving `frame=split`, and passing `--fit` with explicit per-cut `frame=` warns (`--font` and `--force-fit` each create a separate render version from FCPXML); `captions size=` aligns with `text size=` on short-edge `min(w, h) / 1080` scaling across libass burn, web export and lower-third clearance. See [SKILL.md](SKILL.md), the [AI video editing guide](https://5am.app/cli/docs/ai-video-clip), the [VEDL guide](https://5am.app/cli/docs/vedl), the [MCP guide](https://5am.app/cli/docs/mcp) and the [CLI guide](https://5am.app/cli/docs).
- **v1.8.107**: Local Music Studio (`5am media generate music --engine local`) adds five new band and dance styles (`jazz`, `rock`, `pop`, `hiphop`, `dance` — 14 styles in all), lazy on-demand studio sample packs (`band/v1`, `winds/v1`, `drums-acoustic/v2`, `vocals/v1`: when run online without `--synth`, `5am media generate music --engine local --style <style>` checks `~/.5am/studio-samples/` or `FIVEAM_STUDIO_SAMPLES_DIR` first, then automatically downloads only the packs that track needs from `https://assets.5am.app/studio-samples/` and caches them atomically for future offline runs; missing required `classical/v3` or `band/v1` samples fail with an error naming the sample instead of falling back to synth unless `--synth` is passed, and `media reel --local --music auto` runs strictly offline so warm the cache once online or pass `--synth`), prompt cues for Jazz wind leads and Classical French horn harmonies, tuned house kicks and new room effects, sample-exact seamless loops (`--loop` / `--bars 2|4|8|16`, `.wav`/`.flac`), per-instrument `--stems`, and `--vocals auto|none|choir|chops|both` choir pads and vocal chops. MCP adds `media_reel` (93 tools total; 30 in `--tools local`, with `media_reel` and `media_generate_music` using the server's configured FFmpeg, Node and runtime) and splits `cli_help` for `media_publish` (YouTube) and `media_publish_instagram` (Instagram). In VEDL, reels and Motion: `--aspect 16:9` unifies to `1920×1080` across `media edit` and `media reel --local`; `--font <path>` propagates through libass to captions, cards, speaker chips and titles (including `media clips --font`) while keeping the draft "Powered by 5AM" mark in Inter; `media reel --local` uses explicit `size=44` captions with 2–4.5s reading holds and writes `<output-stem>.preview.mp4` in `render_argv`; `motion render --deterministic` produces bit-exact MP4/MOV output; `motion lint` emits single-pass stacked-text shifts; `motion lint --qa` and `media edit check --qa` run automated visual QA (~0.08–0.17 credits / under 1 credit, or 0 with your own Gemini key); `reels list --limit` and `reels create|publish --media --wait` (`--wait-timeout`) handle feed paging and transcoding waits; `5am update` reports `previous_version`, updated `current_version` and `update_available: false` after install; and `SKILL.md` gains a capability map and quick cost/update/auth guides. See [SKILL.md](SKILL.md), [docs/motion.md](docs/motion.md), the [Music guide](https://5am.app/cli/docs/music), the [AI video editing guide](https://5am.app/cli/docs/ai-video-clip), the [VEDL guide](https://5am.app/cli/docs/vedl), the [MCP guide](https://5am.app/cli/docs/mcp) and the [CLI guide](https://5am.app/cli/docs).
- **v1.8.108**: a maintenance release with no new commands or flags; run `5am update` to get it. The [server agent runbook](docs/server-agent.md) now gives the exact result limits (32 KB from the agent, 32,768 characters at 5AM, 8,192 characters for the character) and explains that a result 5AM accepted still reaches the character, late if need be, rather than as an `agent_timeout`.
- **v1.8.109**: [Local product demos](SKILL.md#local-product-demos) use **0 AI credits**. Capture a public page with `5am media capture-url`, frame it with `5am media mockup` or put it on a moving device in a video with `5am media screen-replace`.

  `5am characters chat`, `characters eval` and `outreach draft --personalize` now wait for replies through short status requests (showing live progress on web and mobile with Stop cancellation); `5am characters skills execute` waits for background jobs by default and adds `--async` (for `research_brand`, `generate_image`, `generate_motion_clip`, `produce_video_clip`, `render_vedl_clip`), plus `characters skills status` and `wait` (35-minute wait, safe to resume without re-charging); `characters eval` defaults to `--concurrency 1`, runs each test from a fresh context (no prior conversation or session memory; core memory kept) and cancels timed-out chats on the server, and `outreach draft --personalize` likewise writes each body from a fresh context. See [SKILL.md](SKILL.md), the [AI character guide](https://5am.app/cli/docs/ai-character) and the [outreach guide](https://5am.app/cli/docs/outreach).
- **v1.8.110**: [Local product demos](SKILL.md#local-product-demos) refine all three commands (still **0 AI credits**): `5am media screen-replace` tracks the device rim from a reference frame (probing later frames when needed), waits for three stable tracked frames under `--fade-in auto` (leaving the original screen visible when none lock; `--fade-in 0` disables the wait and fade), and adds `--fit cover|contain` (default `cover`; MCP `options.fit`); `5am media mockup --frame thumbnail` fits the entire screenshot beside up to three headline lines and supports text-only thumbnails (omit the screenshot and pass `--headline`, up to four lines; subtitles capped at two lines; MCP `frame: "thumbnail"` with `options.headline` and no `screenshot`); `5am media capture-url` reserves `--allow-localhost` for trusted development servers (loopback bypasses the egress proxy) and managed workflows accept only public HTTPS targets; and `--qa-sheet` / `options.qa_sheet` overwrites an existing file without `--yes` / `yes`.

  `5am media generate music` adds `--match-audio <path>` (MCP `options.match_audio`; Node.js 20+ and the optional runtime; `.wav` native including extensible PCM24, lossy/FLAC via `ffmpeg`) to analyze a reference track locally—locking key/BPM on the local engine (failing if detected BPM is outside 70–155 electronic or 44–132 classical unless `--bpm` overrides it) or enriching the Lyria prompt, returning `matched_audio` (`bar_chords`, `progression`, `beats_per_bar`, `sample_rate`). Local music outputs also embed summary metadata (`style`, `studio`, `bpm`, `key`, `seed` — never raw prompt text or reference filenames) in trailing RIFF `LIST`/`INFO` on `.wav` and FFmpeg tags on transcoded formats (`.aac` via `-write_id3v2 1`); save the prompt, flags, runtime version, sample cache, and JSON stdout for exact reproducibility, and pass an explicit independent `--seed` for sensitive work.

  In [Motion](docs/motion.md), `5am motion generate` now runs deterministic layout cleanup in code before asking for an AI repair (saving a repair call when code clears everything; `revise` still runs repair first). Adds `gemini-helium` (Gemini 4; accepts `--thinking minimal`, unlike `gemini-4-hydrogen`) for `5am ai ask` and visual clip selection. Marketing Director skills (`generate_motion_clip`, `produce_video_clip`, `render_vedl_clip`) require `creative_plan`, `business_name` (except `custom_doc`) and user media, with `style` rotation (`headline`, `cinematic`, `ask`, `quiet`), free music from `creative_plan.audio`, structured refusal codes, and claim/number verification (`needs_owner_check`). Also in v1.8.110, `5am media capture-url` adds `--allow-private-network` on the local CLI only (for trusted pages behind a VPN or fake-IP DNS proxy; never combined with `--allow-localhost`, rejected by MCP and managed workflows) and names the private range without listing individual DNS answers. See [SKILL.md](SKILL.md), [docs/motion.md](docs/motion.md), the [Music guide](https://5am.app/cli/docs/music), the [MCP guide](https://5am.app/cli/docs/mcp) and the [CLI guide](https://5am.app/cli/docs).
- **v1.8.111**: `5am characters history <characterId>` reads a character's recent server-side conversation newest first (`--limit` 1–200, `--offset`, `--include-notices`, `--pretty`; character-bound tokens read only their own character). In `5am media screen-replace` (MCP `media_screen_replace`), `--fade-in SEC` waits for an opening lid too (`0` shows the screen at once, without a fade), and a phone filmed with its screen on is followed by its bezel's inner edge (pulling slightly off `--corners` onto it and keeping its own notch visible). In `5am media generate music`, `classical-guitar` plays solo fingerstyle (88 BPM default, major unless a minor-mood cue appears, without strings or French horns), `--match-audio` prints the detected key and BPM on stderr before composing and avoids doubling eighth-note tempos, every local style (including `melodic-house`) fails when required recordings are missing (warm `~/.5am/studio-samples/` with the printed command, or pass `--engine local --synth`; note `--synth` skips sample downloads only and does not override `--engine auto`, disable `npm` `node-web-audio-api` setup, or silence CLI update checks unless `FIVEAM_NO_UPDATE_CHECK=1`), and `5am media reel --local --music auto` likewise requires cached recordings for every style (or `--synth`). In `5am media edit measure`, frame counts come from decoded, presented frames (`showinfo`, avoiding off-by-one banners and preroll/corrupt packet inflation), and `fade-to-black` joins and `card` windows are exempt from `black_frames`. See [SKILL.md](SKILL.md), the [AI character guide](https://5am.app/cli/docs/ai-character), the [Music guide](https://5am.app/cli/docs/music), the [VEDL guide](https://5am.app/cli/docs/vedl), the [MCP guide](https://5am.app/cli/docs/mcp) and the [CLI guide](https://5am.app/cli/docs).
- **v1.9.0**: **Agentic video & sound editing** (`5am media edit agent`, MCP `edit_agent`): turns a folder of raw clips and photos into a finished `.vedl` cut from a plain-English `--prompt`, optional `--duration`, `--sounds-prompt`, and strict `--contract` JSON invariants, with multi-camera reference exposure matching (named reference clip, automatic `A → B → A` return-cut anchoring, or `preserve`), foreground subject highlight protection, automatic headroom-aware framing when focus is unset, 3-tier sound design (source footage → local DSP for transitions/impacts/whooshes → Lyria with `--sfx-diagnostics`), context-aware bilingual subtitle translation, and Stage 6/7 visual + post-render multimodal Semantic QA (`~/.5am/cache/edit-analysis` caching). **Offline auto color grading & LUTs** (`5am media edit auto-lut`, 0 credits): samples 11 frames locally with FFmpeg to fit a shot-specific 33³ `look-709.cube`, `measurements.json`, and `grade.vedl` (plus 65³ external-editor Log-to-Rec.709 LUTs) across tagged Rec.709, Apple Log ProRes, Sony XAVC S-Log3 (`S-Gamut3`), experimental Canon EOS C50 Canon Log 2 (MXF/MP4), and explicit `--input-profile log3g10` (REDWideGamutRGB/Log3G10), with automatic camera Log-to-Rec.709 conversion on VEDL renders; primary `grade` adds `warmth` (`-1..+1`), `gamma` in `media edit generate`, and neutral-chroma `saturation` via FFmpeg `hue`. **VEDL v2 timeline**: `clip`/`cut` `zoom`/`zoom_end` & `focus_end`, per-clip `grade`/`gain`, `audio_lead` (J-cut) / `audio_trail` (L-cut), `audio` (up to 32 overlapping tracks), `sfx`, `motion` embedded Motion Studio compositions, `.motion.json` `insert ... mode=overlay`, stacked bilingual captions, and caption `background`/`outline` styling with safe-edge wrapping. **Motion Studio, 3D & Explain**: `5am motion explain` (MCP `motion_explain`) generates grounded 10–595 s narrated explainers from source files with factual verification and visual QA self-repair; `5am motion splat generate` (MCP `motion_splat_generate`, 0 credits offline; `--tools local` now serves 31 tools) compiles audio, CSV/JSON, math formulas, or specs into `.spz`/`.ply` 3D Gaussian Splats; WebGL2 adds `@sparkjsdev/spark` `kind: "splat"`, `environment: "studio"`, `UnrealBloomPass` bloom, PBR glass/clearcoat, `particles`, `info.studio`, and `info.addons`; Native Skia adds all 8 retained `lottie` presets, analytic `spring*` easings, `atmosphere`, `blendMode`, `shadow`, `blur`, `fillGradient`, `backdropBlur`, `syntax` highlighting, `hudStyle: "editorial"`, and `effects` `bloom`/`grade`. Also adds `5am mcp --allow-private-network` for `media_capture_url`, `198.18.0.0/15` fake-IP DNS guidance, and explicit transcript verification in `edit_validate`. See [SKILL.md](SKILL.md), [docs/motion.md](docs/motion.md), [docs/motion-3d.md](docs/motion-3d.md), [`examples/agentic-video/`](examples/agentic-video/README.md), [`examples/auto-lut/`](examples/auto-lut/README.md), [`examples/vedl/`](examples/vedl/README.md), and [`examples/motion/`](examples/motion/README.md).

macOS and Linux:

```sh
curl -fsSL https://cli.5am.app/cli/latest/install.sh | sh
5am --version
5am update --check
5am update
```

Windows PowerShell:

```powershell
Invoke-WebRequest https://cli.5am.app/cli/latest/5am-windows-amd64.exe -OutFile 5am.exe
.\5am.exe --version
```

Release checksums and metadata are available in the [release manifest](https://cli.5am.app/cli/latest/manifest.json). Core CLI installation needs no Node.js, Chromium, or image-edit runtime. Individual media tools have their own dependencies, such as FFmpeg for video.

For library access, create a personal access token in [Settings → CLI Access Tokens](https://5am.app/settings#keys), then run:

```sh
5am login
5am whoami
```

From v1.8.95, `5am login` without `--token` first prints where to make one (`https://5am.app/settings?utm_source=cli&utm_medium=login_handoff#keys`), and a command refused for a missing scope names the same page.

Choose scopes for the work: server-agent queries can use `read`; library writes, AI credits and Motion exports require `write`. Local image validation and local-only rendering do not require login. Gemini features use the normal access resolver: the user's own Gemini key where configured, else the account's AI credits. A credits refusal is not a reason to bypass account limits.

### Claude Desktop and the MCP Registry

From v1.8.95, `5am mcp` is in the official [MCP Registry](https://registry.modelcontextprotocol.io) as `app.5am/cli`, and every release on [this repository's Releases page](https://github.com/digvan/5am-cli/releases/latest) carries one MCP bundle per platform (`5am-<os>-<arch>.mcpb`). Double-click the one for your computer to add 5AM to Claude Desktop (or install it from Claude's Settings, Extensions). The bundle runs its own `5am mcp` and starts on the `local` tools, which need no account. To add your library, albums and the AI tools, set its "Toolsets or preset" setting to `all`, then sign in with `5am login` (or paste a personal access token into its optional token setting). Setup for every client: [5am.app/cli/docs/mcp](https://5am.app/cli/docs/mcp).

## Image editing: generate → validate → render

Image editing is optional. Update the CLI first, install Node.js 20+, then install the runtime matched to your CLI release (which installs `@napi-rs/canvas@1.0.11` for the default Native Skia engine and also carries motion graphics and offline local music). To upgrade an existing installation and enable image editing:

```sh
5am update
5am update --runtime-only
5am media image-edit generate \
  --brief "Warm portrait, gentle contrast, 4:5 crop. Local adjustments only; no AI selections or generative edits." \
  -o portrait.iedl
5am media image-edit validate portrait.iedl
5am media image-edit render portrait.iedl --input photo.jpg \
  -o edited.jpg --resolved edited.iedl-resolved.json --bundle edited.iedl.zip
```

`generate` uses model quota. Go handles the Gemini request and credentials; the shared JS runtime prepares the prompt/schema and validates/prints the recipe. `generate` and `validate` need Node and the runtime, and no browser. Rendering and input-bound `inspect` run on the **Native Skia (`@napi-rs/canvas` 1.0.11, `skia/simd`)** engine in Node worker threads by default without needing a browser (or on Headless Chrome when `--engine chrome` or `FIVEAM_IEDL_ENGINE=chrome` is set). Runtime installation provisions `@napi-rs/canvas@1.0.11` next to the runtime; it does not download Node or Chrome. Normal updates keep an opted-in managed runtime synchronized with the CLI.

To edit entirely locally, start from one of the checked-in recipes:

```sh
cd examples/image-edit
5am media image-edit render recipes/stage-balance.iedl --input source.jpg \
  -o concert.jpg --bundle concert.iedl.zip
5am media image-edit render concert.iedl.zip --input source.jpg -o replay.jpg
```

IEDL supports adjustments, curves/HSL, masks, editable layers, retouching, liquify, presets, local analysis, and smart baseline edits. See the [language reference](docs/iedl.md), [visual gallery guide](examples/image-edit/README.md), [engine benchmark](examples/image-edit/engine_benchmark.md), and [focused authoring skill](skills/iedl/SKILL.md).

- Use `--runtime`/`IEDL_RUNTIME`, `--node`, `--engine skia|chrome`/`FIVEAM_IEDL_ENGINE`, or `--browser`/`CHROME_PATH` (when `--engine chrome`) for explicit overrides.
- Reusable recipes resolve edits for each input. Resolved bundles preserve one result and require its matching source.
- Hand-drawn masks transfer geometry, not subject recognition. Review them on every new photograph.
- AI selections and masked generative edits use `--media-id` instead of `--input`, with authenticated backend access. They may incur credits. Do not automatically repeat an ambiguous paid edit.
- Rendering writes local files. Uploading them is a separate operation. Existing output files require `--overwrite`.

Directory batches are nonrecursive and accept PNG/JPEG/WebP. They process up to four images concurrently in isolated Node worker threads on Native Skia (`skia`) by default (or share one Chrome browser across isolated contexts when `--engine chrome` is selected), saving resolved sidecars and per-image results:

```sh
5am media image-edit batch portrait.iedl --input-dir photos --output-dir edited --report batch.json
```

Set `--concurrency 1` through `4` to control memory and CPU use; `--concurrency 1` processes images serially. Use local-only recipes for directory batches. `--media-id` is not supported by `batch`. Results remain in input order, and processing continues after per-image failures. Inspect the report before publishing results; the command exits nonzero if any image fails.

## Make your own visual gallery

The Apache 2.0 gallery builder accepts your own photo and creates a standalone HTML gallery with local renders and editable recipes:

```sh
python3 examples/image-edit/build_gallery.py \
  --input "/path/to/photo.jpg" --output-dir /tmp/my-iedl-gallery
```

Open `/tmp/my-iedl-gallery/index.html`. See the [builder guide](examples/image-edit/README.md#build-a-gallery-with-your-own-image) for setup, preview size, selective rendering, and adapting the sample masks.

## Motion graphics: generate → check → render

`5am motion` turns a brief into a motion-graphics film: kinetic type, shapes, counters, dials, charts, 3D point clouds and your own photos and video clips, cut on a beat grid with a composed score and an optional narrator. A film is a small JSON file (a MotionDoc) that you can revise in plain language or edit by hand. It uses the optional runtime above, plus FFmpeg for stills and renders.

```sh
5am update --runtime-only
5am motion generate --brief "A 10 second launch film for a coffee app: bold type, a counter to 10,000 cups, an end card" \
  --format 9:16 --duration 10 -o coffee.motion.json
5am motion lint coffee.motion.json                     # free: layout issues, size, fonts
5am motion sheet coffee.motion.json -o coffee.png      # free contact sheet
5am motion revise coffee.motion.json "warmer colours, slower ending" --in-place
5am motion narrate coffee.motion.json --script "Mornings, sorted."   # a voice track beside the film
5am motion preview coffee.motion.json                  # free: plays in your browser, updates on save
5am motion render coffee.motion.json -o draft.mp4 --draft      # free: 360p, the sound, a DRAFT mark
5am motion render coffee.motion.json -o coffee.mp4 --dry-run    # price and checks, no charge
5am motion render coffee.motion.json -o coffee.mp4 --fps 30     # 20 AI credits
5am motion render lower-third.motion.json -o lower-third.mov --alpha   # from v1.8.95: transparent ProRes 4444, to lay over a video
```

- **Costs.** `generate` and `revise` use model quota: one call, or two when the
  layout needs a repair; `narrate` makes one speech call. `lint`, `inspect`, `stills`, `sheet`
  and `preview` are free, and so is a 360p draft with a DRAFT mark (`render --draft`). Each MP4 export
  costs 20 AI credits on every account, including accounts with their own Gemini key.
- **No charge for a film that cannot render.** Every font, photo and clip loads
  before anything is charged; the charge comes after the last frame.
- **A refused charge keeps the render.** If the charge is refused, the MP4 is kept
  for 24 hours, and `5am motion finalize <requestId>` pays for it once you have
  bought credits (`5am credits buy` makes a payment link you can pay on your phone,
  without signing in, and waits for it).
  Never render again to recover: that is a second export.
- **Your photos and clips.** `--photo` takes files (JPEG, PNG, WebP, GIF, HEIC) or
  `media:<id>` from your library, up to 12; `--clip` takes videos the same way, up
  to 4 (clips are decoded with FFmpeg).
- **Speed.** Renders on the default Native Skia (`@napi-rs/canvas` 1.0.11) engine in parallel worker threads (`--engine skia|chrome`).

![Contact sheet of a sample film](examples/motion/sheets/terminal-launch.png)

See the [motion guide](docs/motion.md) and [3D & Gaussian Splats guide](docs/motion-3d.md) for every command, the film format and troubleshooting, and [`examples/motion/`](examples/motion/README.md) for ten runnable sample films and pipelines: classic 2D/photo reels, all 8 Native Skia Lottie presets, declarative and scripted Three.js WebGL2, procedural 3D Gaussian Splats, SparkJS choreography, and an autonomous `5am motion explain` code walkthrough.

## Agentic video editing & offline auto color grading (from v1.9.0)

Build multi-camera edits from a plain-English brief with `5am media edit agent` (with automatic reference exposure matching, subject highlight protection, `--contract` invariants, and 3-tier sound design), or generate shot-specific 3D `.cube` LUTs offline with `5am media edit auto-lut`:

```sh
# 1. Validate footage and an EditorialContract offline (0 credits, no login)
cd examples/agentic-video
5am media edit agent ./footage \
  --prompt "9s return cut matching exposure to cam-a-reference.mp4" \
  --contract contracts/return-cut.contract.json --draft --dry-run -o /tmp/agent-dry.mp4

# 2. Check, render a free draft, and run strict QA measurement on the reference-matched cut
5am media edit render return-cut-matched.vedl --draft \
  --transcript return-cut-matched.captions.json --transcript-timeline output \
  -o /tmp/return-cut.draft.mp4
5am media edit measure /tmp/return-cut.draft.mp4 --doc return-cut-matched.vedl \
  --transcript return-cut-matched.captions.json --transcript-timeline output --strict

# 3. Generate shot-specific Rec.709 and Log3G10 3D LUTs offline (0 credits)
cd ../auto-lut
5am media edit auto-lut rec709-shot.mp4 -o /tmp/rec709-grade
5am media edit auto-lut log3g10-shot.mov --input-profile log3g10 -o /tmp/log3g10-grade
```

![Sony S-Log3 auto-lut before and after](examples/auto-lut/previews/sony-slog3-floral-comparison.webp)

![REDWideGamutRGB Log3G10 auto-lut before and after](examples/auto-lut/previews/log3g10-c304-comparison.webp)

![Exposure match comparison: Cam A reference vs Cam B before and after](examples/agentic-video/sheets/exposure-match-comparison.jpg)

Explore the full runnable suites in [`examples/agentic-video/`](examples/agentic-video/README.md), [`examples/auto-lut/`](examples/auto-lut/README.md), [`examples/vedl/`](examples/vedl/README.md), and [`examples/music-and-reels/`](examples/music-and-reels/README.md).

## What's here

| Path | Purpose |
| --- | --- |
| [`SKILL.md`](SKILL.md) | Current CLI command guidance for agents and workflow generation. |
| [`skills/iedl/SKILL.md`](skills/iedl/SKILL.md) | Focused IEDL authoring instructions, with the portable language specification. |
| [`docs/iedl.md`](docs/iedl.md) | IEDL grammar, capabilities, presets, coordinate semantics, and runtime contract. |
| [`docs/motion.md`](docs/motion.md) | `5am motion`: commands, costs, clips, narration, `motion explain`, the preview, the export sequence, the film format, and troubleshooting. |
| [`docs/motion-3d.md`](docs/motion-3d.md) | Three.js WebGL2, studio PBR/bloom, procedural `5am motion splat generate`, and `@sparkjsdev/spark` 3D Gaussian Splats. |
| [`examples/agentic-video/`](examples/agentic-video/README.md) | Runnable `5am media edit agent` multi-camera exposure matching, subject highlight guardrails, validated `--contract` JSON files, before/after VEDL timelines, and contact sheets. |
| [`examples/auto-lut/`](examples/auto-lut/README.md) | Runnable offline `5am media edit auto-lut` Rec.709 and REDWideGamutRGB/Log3G10 3D `.cube` LUT + `grade.vedl` bundles, before/after comparisons, and supported camera profile matrix. |
| [`examples/vedl/`](examples/vedl/README.md) | Five self-contained VEDL video-editing examples (cuts, zoom/pan, transitions, titles/cards, J/L-cuts, voice cleanup, bilingual captions, look-ahead music, SFX, per-clip/LUT/HSL color grading, and embedded Motion splats/overlays) with Apache 2.0 sample media, previews, and contact sheets. |
| [`examples/music-and-reels/`](examples/music-and-reels/README.md) | Offline local Music Studio (`media generate music --engine local`), broadcast look-ahead ducking (`media mix`), and zero-credits offline reels (`media reel --local --save-vedl`). |
| [`examples/motion/`](examples/motion/README.md) | Ten runnable MotionDoc films and pipelines (2D/photo reels, all 8 Lottie presets, declarative and scripted Three.js WebGL2, procedural 3D Gaussian Splat generation, SparkJS choreography, and `motion explain`) with previews and contact sheets. |
| [`examples/image-edit/`](examples/image-edit/README.md) | Interactive HTML field guide, sample image, 113 recipes, real renders, masks, reports, [`engine_benchmark.md`](examples/image-edit/engine_benchmark.md), and rebuild script. |
| [`docs/server-agent.md`](docs/server-agent.md) | Server-agent architecture, datasets, query operations, systemd deployment, and security. |
| [`examples/install-agent.sh`](examples/install-agent.sh) | Install a persistent server agent under systemd. |
| [`examples/sysmetrics.sh`](examples/sysmetrics.sh) | Linux/macOS CPU, memory, and disk samples as JSON lines. |
| [`examples/sysmetrics.schema.json`](examples/sysmetrics.schema.json) | Schema for the system metrics sampler. |
| [`examples/nginx-requests.schema.json`](examples/nginx-requests.schema.json) | Schema for nginx/Apache access logs. |
| [`examples/podcast_to_video.py`](examples/podcast_to_video.py) | Podcast audio → MP4 using a waveform or AI b-roll, with optional captions. |
| [`examples/test_podcast_to_video.py`](examples/test_podcast_to_video.py) | Offline tests for the podcast example. |

## AI agents and managed workflows

Use [`SKILL.md`](SKILL.md) to teach an agent how to invoke `5am`, or serve its tools over MCP with `5am mcp` (see [Claude Desktop and the MCP Registry](#claude-desktop-and-the-mcp-registry)). Download the current release copy of the skill with:

```sh
curl -fsSL https://cli.5am.app/cli/latest/SKILL.md -o SKILL.md
```

For direct IEDL authoring, provide the entire [`skills/iedl/`](skills/iedl/SKILL.md) directory, including `references/`; the entrypoint alone is not the full specification. Add it through your agent's supported skill mechanism, or reference it from project instructions.

**Workflow Python should delegate recipe creation to `5am media image-edit generate --brief …`.** It then validates and renders through subprocess argument lists, checking each exit status. It does not need the full IEDL spec. When a user supplies an approved recipe, preserve it unchanged rather than generating a replacement.

Managed runs need an explicitly provisioned image-edit runner. Machine size alone does not install Node, Native Skia, or the runtime. Missing capabilities should produce diagnostics, not dependency installation or a substitute rendering engine during the run.

For motion films, an agent should iterate on the film with `lint`, `sheet` and `revise` (free or cheap), hear it with a free `render --draft`, and `render` once at the end; a failed export is recovered with `5am motion finalize`, never a second render. `5am motion preview` is for people: it never exits on its own, so scripts look at a film with `sheet`. See [agents and scripts](docs/motion.md#agents-and-scripts).

Most CLI commands return JSON on stdout; progress and errors use stderr. Some commands, such as `--version`, help, and default character chat, return text. Check the individual command contract in the skill rather than treating every stdout stream as JSON.

## Server agents: make logs askable

Server agents answer structured queries over data stored locally; they return results instead of uploading raw logs. Use a read-scoped token for this role.

From this repository's root, on your server:

```sh
5am data ingest --dataset requests \
  --schema examples/nginx-requests.schema.json \
  --file /var/log/nginx/access.log --format combined
5am data query --dataset requests --op count_distinct --field ip --since -24h
sudo AGENT_NAME=web-1 ./examples/install-agent.sh
```

Enable **Query Server Agent** on your character in the web UI, then ask about the data. [`docs/server-agent.md`](docs/server-agent.md) covers deployment and custom datasets.

`5am serve agent` is a foreground daemon; use systemd for persistence. Datasets retain their schemas. Changing fields requires an explicit rebuild with `--replace`, not a silent schema merge.

## Podcast audio → shareable video

The Python example is standard-library-only and requires FFmpeg. Its b-roll mode also needs Gemini access:

```sh
# Animated waveform and captions; no AI generation.
python3 examples/podcast_to_video.py -i episode.wav --visualize \
  --cover cover.jpg -s episode.srt

# AI b-roll; uses model quota.
python3 examples/podcast_to_video.py -i episode.wav -s episode.srt -a 9:16

python3 examples/test_podcast_to_video.py
```

See [Podcast Studio](https://5am.app/podcast) and the [public CLI docs](https://5am.app/cli/docs) for related workflows, video clips/highlights, VEDL, and audio tools.

## License

Code and documentation: Apache 2.0; see [LICENSE](LICENSE). The supplied photograph has separate rights; see [photo provenance](examples/image-edit/README.md#photo-and-license).
