---
name: 5am
description: Reference for the `5am` CLI — the command-line client and MCP server (`5am mcp`) for the 5AM Media Hub (`https://5am.app`). Use when the user asks to sign in/out (`5am login`, `5am logout`, `5am whoami`), check or buy AI credits (`5am credits`), check for or install CLI/runtime updates (`5am update`), upload/download/organize media, publish videos or photos to YouTube, Instagram, or the 5AM Reels feed, manage albums, generate AI media (image/video/music/audio/text) or free offline local music (`media generate music --engine local`), build deterministic offline reels from local clips/photos (`media reel --local`), edit videos with VEDL (`media edit`), run agentic multi-clip video & sound editing (`media edit agent`), cut a long video into short clips for Shorts/Reels/TikTok (subtitles + AI titles burned in), build an AI highlight reel, transcribe a video or podcast, build a memory collage / photo-montage video (Ken Burns + crossfades), generate and render reusable image-edit recipes (IEDL), AI smart-crop photos, make Motion Studio 2D/3D/WebGL & 3D Gaussian Splat motion graphics films from a brief (`5am motion`), build grounded multi-chapter explanatory videos (`5am motion explain`), generate offline 3D Gaussian splats from audio/CSV/math (`5am motion splat generate`), render a podcast WAV into a video, mix voice over music with automatic ducking, create or chat with AI characters, manage webhooks, run multi-character orchestration in the Playground, drive clip-outreach batches and pipelines, or do anything via the `5am` binary. Trigger on phrases like "5am", "5am login", "5am logout", "5am credits", "5am update", "5am mcp", "upload to 5am", "5am album", "5am character", "publish to YouTube with 5am", "publish to Instagram with 5am", "5am reels", "offline reel", "media reel --local", "generate an image with 5am", "generate a video with 5am", "local music with 5am", "vedl", "iedl", "media edit agent", "agentic video editor", "turn this video into shorts", "make tiktoks from", "make reels from", "clip maker", "5am studio", "highlight reel", "transcribe this video", "memory collage", "smart crop", "5am characters chat", "5am characters webhooks", "5am playground", "wrap audio as video", "podcast to mp4", "mix voice over music", "motion graphics", "kinetic typography", "5am motion", "motion explain", "motion splat generate", "gaussian splat", "motion studio", "5am pipeline", "5am outreach".
when_to_use: User mentions the `5am` CLI, `5am mcp`, 5AM Media Hub, `5am.app`, or wants to perform any media, music-generation, video-editing, motion-graphics, image-editing, publishing, credits, or AI-character workflow from the terminal. Also invoke when the user pastes a `5am ...` command, asks how to update/login/logout/check credits, or asks to script against 5AM.
---

# 5am CLI Reference

The `5am` binary is a Go CLI (and MCP server via `5am mcp`) for the 5AM Media Hub (`https://5am.app`). It is **JSON-by-default** on stdout and **agent-optimized** — pipe stdout to `jq`, branch on exit codes, and run non-interactively unless explicitly prompted.

## Capability map (what `5am` can do)

| Area | Primary commands | Auth & cost | Where to read |
|---|---|---|---|
| **Setup, login, logout & updates** | `5am login`, `5am logout`, `5am whoami`, `5am account`, `5am doctor`, `5am update` | Free | [Setup, login & logout](#setup-login--logout), [Checking for updates](#checking-for-updates-cli--runtime) |
| **AI credits & BYOK keys** | `5am credits`, `5am credits history`, `5am credits buy`, `5am keys list\|set\|delete` | Login required | [Credits & costs](#credits--costs-quick-guide), [API keys](#api-keys-third-party-providers) |
| **Media library, albums & social publishing** | `5am media list\|semantic-search\|upload\|download\|update\|delete`, `5am media publish --youtube\|--instagram`, `5am albums ...`, `5am reels ...` | Login required; uploads, YouTube/Instagram/Reels publishing = **0 AI credits** | [Albums](#albums), [Media](#media), [Reels](#reels-on-the-public-feed-5am-reels-from-cli-v18100-library-videos--titles-from-v18101) |
| **Video editing (VEDL) & offline local reels** | `5am media edit agent\|auto-lut\|check\|inspect\|stills\|sheet\|render\|finalize\|measure\|tighten\|export\|export-fcpxml`, `5am media reel --local`, `5am media clips`, `5am media highlight`, `5am media transcribe` | **Works offline / signed out** for local reels, checks, stills, sheets & free watermarked drafts (`"Powered by 5AM"`); paid unmarked export = **50 AI credits** | [Video editing & VEDL](#ai-highlight-reels--the-video-edit-dsl--media-edit--media-transcribe--media-highlight), https://5am.app/cli/docs/vedl |
| **Motion Studio films (2D / 3D / WebGL)** | `5am motion generate\|revise\|narrate\|podcast\|explain\|splat generate\|lint\|inspect\|stills\|sheet\|preview\|render\|finalize\|doctor` | **Works offline / signed out** for `splat generate`, `lint`, `inspect`, `stills`, `sheet`, `render --draft`; paid export = **20 AI credits** (100 for podcast clip; `explain` = 20 cr single-film or N×20 + 50 VEDL master); includes the `"Made with 5AM.app"` mark | [Motion Studio](#motion-studio-films--5am-motion), https://5am.app/cli/docs/motion |
| **Image editing (IEDL)** | `5am media image-edit validate\|inspect\|render\|batch\|generate` | Local recipes free & offline; AI generation/selection uses Gemini access | [Image editing](#image-editing-through-the-cli), https://5am.app/cli/docs/iedl |
| **AI media generation & local ffmpeg tools** | `5am media generate image\|video\|music\|audio\|text`, `5am media convert\|resize\|smartcrop\|concat\|mix\|visualize\|collage` | Local tools & `media generate music --engine local` are **free & offline**; Gemini models use AI credits or BYOK key | [Media generation](#media-generation-text--media), https://5am.app/cli/docs/music, https://5am.app/cli/docs/ai-video-clip |
| **AI Characters, Playground & Server Agents** | `5am characters`, `5am characters chat`, `5am characters webhooks`, `5am skills`, `5am playground`, `5am data`, `5am agent` | Login required | [AI Characters](#ai-characters), https://5am.app/cli/docs/ai-character |
| **Clip outreach & pipeline** | `5am outreach ...`, `5am pipeline ...`, `5am media public-link ...` | Login required; 20 AI credits per rendered outreach clip | [Pipeline](#pipeline-5am-pipeline), [Clip outreach](#clip-outreach-5am-outreach), https://5am.app/cli/docs/outreach |
| **MCP server for AI agents** | `5am mcp` (`--tools all\|local\|podcast\|edit,media,...`) | Six toolsets (`--tools local` serves 31 offline tools signed out; 99 total) | https://5am.app/cli/docs/mcp |

## Public docs, changelists & feedback

- **Public documentation (live guides — fetch or link these for full syntax, flags, and examples):**
  - Main CLI guide: https://5am.app/cli/docs
  - Motion Studio films (`5am motion`): https://5am.app/cli/docs/motion
  - 3D, Three.js & Gaussian Splatting (`5am motion` & Motion Studio): https://5am.app/cli/docs/motion-3d
  - Video Edit DSL (`5am media edit` / VEDL): https://5am.app/cli/docs/vedl
  - Image Edit DSL (`5am media image-edit` / IEDL): https://5am.app/cli/docs/iedl
  - AI video clips, podcasts, collages & offline local reels: https://5am.app/cli/docs/ai-video-clip
  - Music generation (`5am media generate music` — local studio & Lyria): https://5am.app/cli/docs/music
  - AI Agents / MCP server (`5am mcp`): https://5am.app/cli/docs/mcp
  - AI Characters, Playground & Server Agents: https://5am.app/cli/docs/ai-character
  - Clip Outreach & Pipeline: https://5am.app/cli/docs/outreach
- **Public repository, release notes & diffs (changelists):**
  - https://github.com/digvan/5am-cli/ — public CLI docs, example films/scripts, release tags, and commit/release diffs showing exact changes between CLI versions. Check commits and release diffs there when verifying version-specific flags or recent behavior changes.
- **Feedback, bug reports & support:**
  - For CLI issues, draft a report for **support@5am.app** with `5am --version`, a minimal command that reproduces the issue, and the relevant error. Redact tokens, API keys, signed URLs, personal data and private paths or content from commands and logs. Show the user the sanitized report and get their approval before sending it.

## Operating principles

- **stdout = JSON, stderr = progress/footers.** Always pipe stdout to `jq` when consuming output. Never grep stderr for results.
- **Exit codes are meaningful** — branch on them: `0` ok, `1` generic, `2` auth (401/403/missing token), `3` validation (4xx, and a command line the CLI refuses: an unknown command, subcommand or flag, a bad flag value, a missing argument or required flag, an input path that does not exist), `4` network/timeout, `5` server (5xx), `6` CLI version below the supported floor (run `5am update`).
- **Errors are JSON on stderr**: `{"error", "category", "hint"}`. Category `not_found` (exit `3`) is a 404: the id does not exist or this account cannot see it. Category `credits` means AI credits stopped the command (exit `3` when they ran out, `5` when credits are paused platform-wide); its `credits` object says `reason` (`exhausted` | `paused`), `needed` / `available` (credits, when known) and `export: true` for an export, which a Gemini key does not pay for. Tell the user; never retry it in a loop. Category `network` with an error that starts "the network proxy at … refused to connect to 5am.app" (exit `4`) means this computer's own proxy (`HTTPS_PROXY`, an agent sandbox's egress) blocked the request before it left: 5AM never saw it, so neither your token nor the account is the problem. Tell the user the computer's network has to allow 5am.app; it is not an auth failure, and `5am login` will not fix it.
- **Offline / signed-out vs signed-in commands.** Many local workflows need **no login and 0 credits**: `media edit` (auto-lut, check, inspect, stills, sheet, measure, free watermarked `--draft` renders), `media reel --local`, `media generate music --engine local`, `motion lint|inspect|stills|sheet|render --draft`, local `media image-edit` recipes, `media convert|resize|concat|mix|visualize|collage`, and `5am mcp --tools local`. Everything touching the 5AM library, albums, publishing, AI credits, characters, or paid exports requires auth: if `5am whoami` fails with exit `2`, run `5am login` (or set `FIVEAM_TOKEN`) first.
- **Pass `--yes` for destructive ops in scripts.** Without it, `delete` commands prompt.
- **Use `--pretty` only for human display.** Never parse `--pretty` output.
- **Use `--json` on `chat` to get structured tool-call / media-URL data.** Default chat mode prints text to stdout and footers to stderr.

## Install (if the binary is missing)

Install or upgrade the `5am` CLI on macOS and Linux with a single command:

```sh
curl -fsSL https://cli.5am.app/cli/latest/install.sh | sh
```

For Windows:

```powershell
Invoke-WebRequest https://cli.5am.app/cli/latest/5am-windows-amd64.exe -OutFile 5am.exe
./5am.exe --version
```

Release manifest (sizes + sha256 hashes): `https://cli.5am.app/cli/latest/manifest.json`.

The installer writes to `/usr/local/bin` (with sudo when that folder is not
writable); `FIVEAM_INSTALL_DIR="$HOME/.local/bin"` before `sh` installs without
sudo. `5am update --runtime-only` (image edits, Motion, local music studio) puts the runtime beside
the binary (`.5am-runtimes/<version>`), so it needs the same write access: after
a sudo install, run it with sudo, or reinstall with `FIVEAM_INSTALL_DIR`. From
CLI v1.8.9 it says so when it cannot write that folder.

The installer ends with "Next steps": a `PATH` line when the install folder is
not on it, an ffmpeg install command when ffmpeg is missing, the optional
runtime (`5am update --runtime-only`) when it was not installed, `5am login`,
`5am doctor --pretty`, and links to https://5am.app/cli/docs, the MCP guide
(https://5am.app/cli/docs/mcp) and this skill.

## Checking for updates (CLI & runtime)

Keep both the main `5am` binary and its managed Node/Skia runtime in sync (especially if a command exits with code `6`, or before using `media image-edit`, `motion`, or `media generate music --engine local` / `media reel --local --music auto`):

```sh
5am update                  # download + install the latest release in place
5am update --check          # just print whether a newer version is available
5am update --runtime-only   # install the matching runtime
```

- **`5am update`** checks `https://cli.5am.app/cli/latest/manifest.json`, verifies sha256, atomically replaces the `5am` executable, and — if a managed runtime is already installed — automatically stages the matching runtime version (IEDL, Motion, Skia `@napi-rs/canvas`, and local Music Studio audio samples). Pass `--force` to reinstall even when already on the latest version.
- **`5am update --check`** prints JSON (`current_version`, `latest_version`, `update_available`, `installed: false`) without modifying disk. After an install (`installed: true`), from CLI v1.8.107, `current_version` reports the newly installed version, `previous_version` records the replaced version, and `update_available` is `false`.
- **`5am update --runtime-only`** provisions or repairs the version-matched runtime beside the binary (requires Node.js 20+; Chrome/Chromium is only needed for `--engine chrome`). If `skia` installation fails (offline / no npm), the JSON reports the error under `.skia` and exits non-zero.
- To see what changed between releases, inspect commit diffs and changelists in the public repo: https://github.com/digvan/5am-cli/.

## Setup, login & logout

```sh
5am --version                          # confirm version and baked-in BASE_URL
5am doctor                             # setup check: version, ffmpeg, login, Node, runtime; .ready says what can run
5am login                              # interactive: prints token URL, prompts for personal access token
5am login --token <TOKEN>              # non-interactive login (saves token locally; never prints it back)
5am whoami                             # verify active login & scopes; exit 2 if signed out or bad token
5am logout                             # remove saved token from local config (does NOT revoke server-side)
```

- **Getting a token:** Mint personal access tokens at `https://5am.app/settings?utm_source=cli&utm_medium=login_handoff#keys` (**Settings → CLI Access Tokens → Generate token**). Scopes are `read`, `write`, `admin`. Each token is shown once. From CLI v1.8.95, `5am login` without `--token` prints that URL first.
- **Logging out vs revoking vs temporary signed-out runs:**
  - `5am logout` clears the saved local credential only; it prints a reminder on stderr to revoke the token in **Settings → CLI Access Tokens** if you want to invalidate it server-side. If `FIVEAM_TOKEN` or `5AM_TOKEN` is exported in the shell, unset it too (`unset FIVEAM_TOKEN 5AM_TOKEN`).
  - **Signed-out mode (From CLI v1.8.105):** pass `--signed-out` (or set `FIVEAM_SIGNED_OUT=1`) on any command — including `5am --signed-out mcp` — to ignore saved logins, token env vars, AI credits, and saved/environment Gemini or OpenAI credentials (`GEMINI_API_KEY`, `GOOGLE_GEMINI_BASE_URL`, `OPENAI_API_KEY`) for that single run without logging out.

`whoami` nests the account under `user` — the email is **`.user.email`**, not a
top-level `.email`, and reading the wrong key yields a silently empty string
rather than an error:

```json
{
  "user": { "id": "1176...", "email": "you@example.com", "name": "Your Name" },
  "auth_method": "cli",
  "scopes": ["read", "write"],
  "token_id": "459830b3-..."
}
```

```sh
EMAIL=$(5am whoami | jq -r .user.email)
SCOPES=$(5am whoami | jq -r '.scopes | join(",")')
```

Token sources (in precedence order):

1. `--token` flag (on any command; on `login` it is the token to save)
2. `5AM_TOKEN` env var, then `FIVEAM_TOKEN` (the spelling a shell can set: `export FIVEAM_TOKEN=…`)
3. Stored credential from `5am login`

Base URL override (default is baked in at build time):

```sh
5am --base-url http://localhost:8080 whoami
FIVEAM_BASE_URL=http://localhost:8080 5am whoami
```

## Credits & costs (quick guide)

Check balances, inspect spend, or create a user-approved payment link before running paid commands (see [API keys (third-party providers)](#api-keys-third-party-providers) below for full JSON schemas, Link wallet SPTs, `--ask-owner`, and BYOK key precedence):

```sh
5am credits                                         # AI credit balance, open holds, packs on sale, buy_url
5am credits --pretty                                # human-readable summary
5am credits history --limit 50                      # credit ledger grouped by request
5am credits buy --pack <id> --no-wait --reason "…"  # payment link for the user (never charges until they pay)
5am keys list                                       # shows gemini_access.mode (byok | credits | none) + ai_credits
```

- **Always free (0 AI credits):** `login`, `logout`, `whoami`, `account`, `doctor`, `update`, `credits`, album and media listing, upload, download and metadata updates without AI options, `media publish` (YouTube/Instagram), `reels create|publish|unpublish`, `media convert|resize|concat|mix|visualize|collage` with local inputs and no AI options, `media capture-url`, `media mockup`, `media screen-replace`, `media generate music --engine local`, `media reel --local`, `media edit check|inspect|stills|sheet|measure` (without `--qa`), `motion splat generate`, and `motion lint|inspect|stills|sheet|preview` (without `--qa`). A draft waives the export fee. `media clips --draft`, `media highlight --draft`, `media edit agent --draft`, and `motion explain --draft` can still spend credits on Gemini/Lyria calls.
- **Gemini model calls (AI credits OR your own Gemini API key):** `media generate`, `media transcribe`, `media clips`, `media highlight`, `media edit agent`, `media smartcrop`, `media semantic-search`, `ai ask`, `motion generate|revise|narrate|podcast|explain`, and `--qa` visual checks (~`0.08–0.17` credits / under 1 credit). No Gemini key is needed while the account has AI credits; with a saved BYOK Gemini key (`GEMINI_API_KEY` or `5am keys set gemini`), Gemini calls spend `0` 5AM credits.
- **Flat-fee exports (AI credits on every account, even with a BYOK Gemini key):**
  - **VEDL / Clip Maker unmarked export** (`media edit render`, `media edit agent`, `media highlight`, `media clips`, `media edit export-fcpxml`): **50 AI credits per newly exported clip** (plus **20 AI credits** per uncached `.motion.json` composition referenced by `motion` / `insert` from CLI v1.9.0; 0 extra when cached). For example, five new clips cost 250 credits plus any model calls.
  - **Motion export** (`motion render`, `motion explain`): **20 AI credits** (**100** for a `motion podcast` clip; `motion explain` costs 20 cr single-film or `N × 20 + 50` for multi-chapter/captioned VEDL masters; keeps the `"Made with 5AM.app"` mark on all CLI exports by design).
  - **Agent best practice:** Iterate with free `--draft` / `stills` / `sheet`, run `--dry-run` to inspect price and balance, ask the user before exporting or buying credits, and if an export's payment is refused after rendering, recover it with `5am media edit finalize <id>` or `5am motion finalize <requestId>` (never render again).

## Account

```sh
5am account                            # JSON: storage, plan, subscription
5am account --pretty                   # human summary
```

## Albums

```sh
5am albums list                                    # albums OWNED by the user — JSON array of every one
5am albums list --search trip --limit 50           # one page (--search: name, description or location): {total, offset, next_offset, albums}; --offset <next_offset> for more
5am albums list-shared                             # albums shared WITH the user by others (with price, payment status, access)
5am albums get <albumId>
5am albums create --name "Trip 2026" --description "..."
5am albums update <albumId> --name "..." --description "..."
5am albums delete <albumId> --yes                  # admin scope; refused (400, exit 3) while your own media is in it, members' media moves to an album of theirs; --yes required in scripts
```

**`list` vs `list-shared`** — they're distinct endpoints, not a flag on one
command. `list` returns owned-only; `list-shared` returns the albums others
have shared with the user, with extra fields (`sharePrice`, `shareCurrency`,
`sharePaymentStatus`, `shareAccessControl`). Pick by intent. The shared
endpoint is **slower** (server-side Stripe payment-status reconciliation
per pending share) — don't poll it tightly. To get the user's complete
album set, call both and merge client-side.

From CLI v1.8.9, `albums list`, `list-shared`, `get`, `create` and `update`
print `albumCoverUrl` as an absolute URL, as `media list` prints its URLs
(earlier releases printed the server-relative `/api/...` path).

### Sharing an album (owner-only)

Owners can grant other users access — free or paid, read-only or contributor —
and can optionally publish a public link. All sharing commands require the
caller to own the album; the backend returns 403 otherwise. Direct shares
trigger an email notification to the recipient.

```sh
# `--share` is repeatable. Format: 'email[:price[:access]]'.
# access is 'read' (default) or 'read_and_write'. Empty/zero price = free.
5am albums share <albumId> --share alice@example.com                       # free, read-only
5am albums share <albumId> --share bob@example.com:9.99                    # $9.99, read-only
5am albums share <albumId> --share carol@example.com:0:read_and_write      # free contributor
5am albums share <albumId> \
  --share dan@example.com:19.99:read_and_write \
  --share eve@example.com                                                   # mix free + paid

# Batch from JSON file (or '-' for stdin). Mutually exclusive with --share.
# File shape: [{email, price?, currency?, access_control?}, ...]
5am albums share <albumId> --shares-file ./shares.json
cat shares.json | 5am albums share <albumId> --shares-file -

# View all shares: direct + pending email invites + public link token
5am albums shares <albumId>

# Revoke
5am albums unshare <albumId> --user <email> --yes              # revoke a share (direct or pending)

# Public link — separate subcommands. Returns publicUrl, the link to post
# (https://5am.app/album/<id>?shareToken=<token>), plus publicShareToken.
# Viewers without a 5AM account sign up (free) before the album opens.
5am albums public-link enable <albumId>
5am albums public-link disable <albumId>
5am albums public-link get <albumId>
```

Sharing nuances:

- **Currency default is `USD`** for any `--share` spec that includes a price. Override with `--currency EUR` (etc.). The flag applies to all `--share` specs in that invocation; for per-recipient currency, use `--shares-file`.
- **Existing user vs new email**: `5am albums share` handles both. If the email matches a registered user, the recipient gets a direct share and an email; if not, the backend creates a 7-day pending invite with a unique share token (the email contains the claim link).
- **Max 20 recipients per call** (backend enforces; exceeding returns 400 / exit 3).
- **Paid shares and public link are mutually exclusive.** `public-link enable` is rejected (400 / exit 3) if the album has any paid direct shares. Going the other way: adding a paid share to an album with public sharing on is also rejected — disable the public link first.
- **Cannot unshare a contributor.** If the recipient has uploaded media to the album, `unshare --user` returns 400 with `"You cannot unshare someone who contributed to the album."` Move/delete their contributions first.
- **All write commands require `write` scope.** `5am albums shares` (read-only listing) requires `read` scope. A read-scoped PAT trying to share/unshare/toggle public link gets HTTP 403 `insufficient_scope` (exit code `2`, like every 403). Deleting an album or media item (`albums delete`, `media delete`) and `characters delete` need the `admin` scope: a read/write token gets the same 403.

## Media

```sh
5am media list --album <albumId> --type image --search "sunset"   # lexical/full-text (filename, captions, EXIF text)
5am media list --album <albumId> --type video
5am media list --album <albumId> --type audio

# "Everything added since X": filter server-side with --added-after /
# --added-before (ISO 8601). These filter UPLOAD time — when the item entered
# the library — not the EXIF capture date; results page newest-upload first.
# The server rejects an unparseable date (400) rather than silently ignoring
# the filter.
5am media list --added-after 2026-08-01
5am media list --added-after 2026-07-02 --added-before 2026-08-01 --type image

# Listing is PAGED, with or without --album: 20 per call by default. A bare
# `media list` returns ONLY the newest 20 — a script that filters the whole
# library client-side over it silently misses the rest. Prefer the date
# window above to narrow server-side; to walk more, pass --limit (server
# caps at 100) and step --offset until a call returns fewer than the limit:
5am media list --limit 100
5am media list --limit 100 --offset 100

# Order: --sort taken (the default: capture date, newest first, undated items
# last) or uploaded. date_taken is the capture date only (absent when the file
# has none; created_at is the upload time), both RFC 3339 (from CLI v1.8.9
# created_at has no fractional seconds, like date_taken). URLs are whole but
# signed-in: fetch with `media download`. --album takes an id or a name.
5am media list --album "Trip 2026" --sort uploaded

# Semantic search — match by meaning, not literal tokens. Backed by Gemini
# embeddings over images.ai_description. Distinct from `--search` above:
# use this when the user describes what they want ("sunsets at the beach")
# rather than text they expect in the filename.
5am media semantic-search "sunsets at the beach"
5am media semantic-search "wedding photos" --album <albumId> --limit 20 --min-score 0.65
5am media semantic-search "a dog on the beach" --rank-with-model   # a model keeps only FULL matches, best first (a few credits)
# Read `similarity` on each match: only matches >= min_similarity (0.6) come
# back, but a PARTIAL match passes too ("a dog on the beach" can return a beach
# with no dog at ~0.62). `status`: ok | no_match (best_similarity = how close)
# | not_indexed. `index.unindexed` counts items a search cannot find yet (a new
# upload is indexed once it has a description: `media upload --describe` or
# `albums generate-summary <id>`); `hint` says so. `cost`: under 1 AI credit
# (paid_with ai_credits) or the user's own key.

# A file already in the library (same content, any album) uploads AGAIN as a
# second copy: its result has `duplicate_of` and stderr warns. Pass
# --skip-existing to leave such files out (status skipped). --album with a name
# two albums share is refused (exit 3): pass the id.
5am media upload ./photos/*.jpg --album <albumId> --concurrency 8
5am media upload ./photos -r --album <albumId>                            # walk a directory
5am media upload ./photos -r --include '*.jpg,*.mp4' --album <albumId>    # filter by basename glob
5am media upload ./photos -r --exclude '*.tmp,backup_*' --album <albumId>

5am media download <mediaId> --output ./photo.jpg

# Edit a media item's metadata. Only the flags you pass change; omitted fields
# are left alone. Clearing is explicit (--clear-*), never an empty string.
# Changing --description re-indexes the item for SEMANTIC search in the
# background (the JSON result reports `reembedding`); lexical search updates
# immediately either way.
5am media update <mediaId> --tags "Instagram, Vertical"
5am media update <mediaId> --description "a 30s vertical cut of the product demo"
5am media update <mediaId> --name "demo-vertical.mp4" --date-taken 2026-08-10T09:00:00Z
5am media update <mediaId> --clear-tags

5am media delete <mediaId> --yes    # admin scope (a read/write token gets 403); without --yes and no terminal: exit 3

# A no-login page for one VIDEO (https://5am.app/c/<token>): the link to send
# someone without a 5AM account. Private by its token and never indexed.
5am media public-link enable <mediaId> --title "Clip for Sam" [--preview <gifMediaId>]   # idempotent; prints publicUrl (send that) and previewUrl (the GIF for an email)
5am media public-link get <mediaId>                 # link, preview, counts (views, opens, plays, shares, downloads, clicks, sign-ups), text, the episode link, items, publish state (`indexable`), `claimed`/`role` (the prospect who claimed the page edits it beside the creator)
5am media public-link disable <mediaId>             # the old link stops working at once

# The same page, PUBLISHED: a readable URL (https://5am.app/clips/<slug>), a template,
# text search engines read, extra media beside the clip. A page ranks only when
# published, and publishing is a deliberate act: publish only pages meant for the
# public, never a prospect's outreach page (the outreach flow never publishes).
5am media public-link set <mediaId> --template episode --headline "Ten minutes on Rust tooling for Python developers" \
  --description "What ruff, uv and Polars change for a Python team in 2026, in one clip." --body-file page.txt \
  --item <imageId>:"The cold open" --item <videoId>       # only the flags passed change; --item replaces the list (max 12); --clear-items empties it
5am media public-link set <mediaId> --source-url https://pod.example/ep/41 --source-title "Episode 41: ..."   # what the clip is about: the page links back to it, the writer writes about it
5am media public-link draft <mediaId> [--notes "show notes..."|--notes-file notes.txt] [--apply]   # Gemini writes headline, description, body (300+ chars) ABOUT the episode/show (source link + notes; the clip is only the teaser); --apply saves (never publishes); spends Gemini access
5am media public-link publish <mediaId> [--slug rust-for-python-devs]   # needs headline >= 10, description >= 40; indexable (sitemap, no noindex) whatever the body, which is optional (`indexable` in the answer); slug_taken -> pick another --slug
5am media public-link unpublish <mediaId>            # leaves search again; the slug is kept, so publishing again restores the URL

# From CLI v1.8.107, ask MCP cli_help for media_publish (YouTube) or
# media_publish_instagram (Instagram) to get that platform’s flags and result.
# Publish a library video directly to a connected YouTube channel (From CLI v1.8.104).
# Multi-channel aware: connect channels at https://5am.app/settings#youtube, list them with
# --list-channels, and pick one with --channel <id|@handle|title>. Without --channel it publishes to
# your default channel (Settings "Set default"), or the only one connected; several and no default: 409.
# Library mediaId only (upload local files first with `5am media upload`).
# Defaults to --privacy private; vertical clips <= 180s auto-detect as Shorts unless --short/--no-short.
5am media publish --youtube --list-channels
5am media publish <mediaId> --youtube --channel @mychannel --title "Launch clip" --dry-run
5am media publish <mediaId> --youtube --channel @mychannel --title "Launch clip" --description "Demo" --tags "demo,launch" --privacy private
5am media publish <mediaId> --youtube --channel @mychannel --title "Scheduled drop" --publish-at 2026-12-20T18:00:00Z --no-wait

# Publish a library photo or video (Reel) directly to a connected Instagram Business/Creator account (From CLI v1.8.105).
# Connect your account at https://5am.app/settings#instagram first.
# Library mediaId only (upload local files first with `5am media upload`).
5am media publish <mediaId> --instagram --caption "New 3D cartoon" --tags "storybook,5am" --dry-run
5am media publish <mediaId> --instagram --caption-file ./caption.txt --share-to-feed=true

# AI video editing. Two DIFFERENT jobs — see the sections further down.
#   clips     → N standalone shorts from one video (subtitles, titles, 9:16)
#   highlight → ONE composed reel summarizing the whole video
# Never loop `highlight` to produce several clips: `clips` does it in one
# transcription and one model call.
5am media clips talk.mp4 --count 5 --aspect 9:16 --style bold
5am media clips rally.mp4 --visual                              # pick from frames, not speech
5am media highlight talk.mp4 --output reel.mp4 --target-duration 60
5am media transcribe talk.mp4                                   # → talk.transcript.json

# View media as a full-screen, browser-based slideshow
# Launches a local server and opens the default browser automatically.
# Serves images, videos, and audio with cross-fade transitions.
5am media slideshow --folder ./photos --delay 5s                # Local files
5am media slideshow --album <albumId> --delay 10s --metadata    # Remote album, with metadata overlay

# Convert a local image. Inputs: PNG, JPEG, WebP, HEIF/HEIC. Outputs: PNG, JPEG, WebP.
# Two modes:
#
# SINGLE-FILE: one input arg + --output. Target format inferred from --output
# extension (.jpg/.jpeg, .png, .webp). --quality 1–100 (default 90) applies to
# JPEG output only — ignored for PNG and WebP (both lossless in this CLI). Input
# format detected from file header, NOT extension. JPEG targets flatten alpha.
5am media convert input.png --output out.jpg --quality 90
5am media convert input.jpg --output out.png
5am media convert input.png --output out.webp             # lossless WebP
5am media convert IMG_4421.HEIC --output out.jpg          # iPhone HEIC

# BATCH: multiple inputs, a directory, or -r. --output-dir + --to required.
# Output filename = <basename>.<target-ext> in --output-dir. Per-file failures
# appear in the manifest with status="error"; the batch keeps going.
# Output collisions (two inputs sharing a basename) are flagged as errors on
# the second file rather than overwriting silently.
5am media convert ./photos/*.heic --output-dir ./out --to jpg --concurrency 8
5am media convert ./photos -r --include '*.heic,*.png' --output-dir ./out --to webp
# Filter: --include / --exclude are comma-separated basename globs.
# When scripting partial-failure-tolerant flows, filter the manifest:
#   5am media convert ./pics -r --include '*.png' --output-dir ./out --to jpg \
#     | jq '.[] | select(.status=="error")'
# Exit is 0 even with per-file failures (same as `media upload`) — branch on the
# manifest, not the exit code.

# HEIF/HEIC input requires a platform helper (CLI shells out to it):
#   macOS:    `sips` — built into macOS, no install needed.
#   Linux:    `heif-convert` — apt install libheif-examples (Debian/Ubuntu).
#   Windows:  NOT SUPPORTED. The CLI returns an error pointing to macOS/Linux.
# Missing helper on a supported platform → exit 1 with install instructions.
# HEIF output is not supported on any platform.

# Resize a local image. PNG/JPEG/WebP in, same format out. Pass exactly one of
# --width or --height; the other is derived from the source aspect ratio.
# Aspect-ratio is always preserved (no cropping, no distortion). Upscaling is
# allowed without warning. Uses pure-Go CatmullRom (Lanczos-quality).
# HEIF input is NOT supported by resize — pipe through `media convert` first.
5am media resize input.png --output thumb.png --width 800
5am media resize input.jpg --output small.jpg --height 600
# JSON output includes: format, sourceWidth, sourceHeight, outputWidth, outputHeight.

# AI smart-crop a photo (photos only, pure Go, no ffmpeg): Gemini Vision
# locates the main subject and the crop keeps it fully in frame. Same detector
# and on-disk subject cache as `media collage --smart-crop` (shared hits;
# override the cache path with --cache). Needs a Gemini key.
#
# Target — exactly one of:
#   --size WxH    exact output pixels: crop to that aspect around the subject,
#                 then scale (upscales small sources with a warning). Add
#                 --no-scale to cut a literal WxH window (error if src smaller).
#   --aspect W:H  any integer ratio (4:5, 3:2, ...): largest matching region
#                 at native resolution, never resampled.
# --clue "free text" optionally steers the detector; it overrides the default
# face-first preference ("focus on the red car", "keep both people").
# No subject found / detection failed → heuristic crop (centered X, top-biased
# Y), never aborts. AGENTS: always pass --size/--aspect — on a TTY missing
# flags prompt interactively, headless they error.
5am media smartcrop photo.jpg --clue "make sure faces are in the frame" \
  --size 1080x1350 --output crop.jpg
5am media smartcrop photo.jpg --aspect 4:5 --output crop.jpg
# Batch (multiple paths, --folder, or --album): files land in --output-dir as
# <name>-smartcrop.<ext>; per-file failures don't abort the batch.
5am media smartcrop --folder ./photos --aspect 1:1 --output-dir ./cropped
5am media smartcrop --album "Trip 2026" --size 1080x1350 --output-dir ./cropped
# PNG/JPEG/WebP in, same format out (--quality = JPEG only, default 90).
# HEIF/HEIC → `media convert` first. JSON result per file: input, output,
# format, sourceWidth/Height, crop {x,y,width,height}, outputWidth/Height,
# subject ("detected"|"heuristic"), upscaled, status (batch prints an array).

# Render an MP4 from a local audio file with a Winamp-style animated waveform
# overlay. Optional cover image is letterboxed onto a slate-950 (#020617)
# canvas; without --cover the canvas is solid slate-950. Use for posting
# podcast WAVs (or any audio) to platforms that prefer video — YouTube, X,
# Instagram, TikTok. Pure file-in, file-out: no backend calls, no auth.
#
# Requires a local ffmpeg binary. Resolution order:
#   1. --ffmpeg <path> flag
#   2. $FFMPEG env var
#   3. PATH lookup ("ffmpeg")
# Missing binary returns an error with platform-specific install hints
# (`brew install ffmpeg`, `apt install ffmpeg`, `winget install ffmpeg`).
#
# Visualization style is one of ffmpeg's built-in audio-visualization filters.
# Default is `showwaves` (scrolling oscilloscope line). Others: `showfreqs`
# (frequency bars), `showcqt` (constant-Q transform), `showspectrum`
# (waterfall). Unknown styles error out client-side.
5am media visualize episode.wav --output episode.mp4
5am media visualize episode.wav --cover cover.jpg --output episode.mp4
5am media visualize episode.wav --cover cover.jpg --style showfreqs --output episode.mp4

# Burn in captions with --subtitles <file.srt|.vtt>. Pair it with the .srt/.vtt
# the Podcast Studio exports — timestamps are synced to the WAV. Only .srt and
# .vtt are accepted (the Studio's .json transcript is rejected with a hint).
# Captions are styled white-on-translucent-box and positioned just above the
# waveform strip so the visualization never covers the text.
5am media visualize episode.wav --cover cover.jpg --subtitles episode.srt --output episode.mp4

# Aspect-ratio presets via --aspect:
#   16:9 (default, 1280x720)  — YouTube landscape, X, generic
#   1:1  (1080x1080)          — IG feed, square crops
#   9:16 (1080x1920)          — IG Stories/Reels, TikTok, YouTube Shorts
# Explicit --width AND --height override --aspect; setting only one side
# derives the other from the aspect ratio (rounded to even for libx264).
5am media visualize episode.wav --cover cover.jpg --aspect 1:1 --output episode-square.mp4
5am media visualize episode.wav --cover cover.jpg --aspect 9:16 --output episode-vertical.mp4
5am media visualize episode.wav --aspect 9:16 --width 720 --output episode-720p-vertical.mp4   # → 720x1280
5am media visualize episode.wav --width 800 --height 800 --output episode-800.mp4              # explicit, --aspect ignored

# Custom ffmpeg path:
5am media visualize episode.wav --ffmpeg /opt/ffmpeg/bin/ffmpeg --output episode.mp4
FFMPEG=/opt/ffmpeg/bin/ffmpeg 5am media visualize episode.wav --output episode.mp4

# Overwrite an existing output file (default refuses):
5am media visualize episode.wav --output episode.mp4 --yes

# Free/unauthenticated runs include a small "Powered by 5AM" watermark in
# the bottom-left corner. Rendering works fully offline, logged in or not.
# When the watermark is rendered, the CLI prints a one-line "[5am]
# watermark added" hint to stderr; suggest `5am login` (free) when the
# user wants it gone.
#
# JSON output includes: input, cover (empty string if unset), output,
# style, aspect, width, height, ffmpeg (resolved binary path), watermark
# (bool), loggedIn (bool). ffmpeg's own progress (`time=… bitrate=…`)
# streams to stderr — do not parse it; rely on the JSON result and the
# exit code. Output container is MP4 with H.264 + AAC 128k and +faststart
# (QuickTime/iOS/YouTube-friendly).
#
# HEIF/HEIC covers are NOT supported — convert first with `5am media convert`.
# Any audio format ffmpeg understands works as input (WAV, MP3, M4A, FLAC, OGG).

# Download every media item in an album to a directory (paginates internally)
5am albums download <albumId> --output ./trip --concurrency 8
5am albums download <albumId> --output ./videos --type video
```

Upload notes:

- **HEIC/HEIF files are pre-converted to JPEG locally** before upload, using `sips` (macOS, built-in) or `heif-convert` (Linux, `apt install libheif-examples`). The server treats the upload as `image/jpeg` and skips its own conversion step — saves backend CPU. Quality is 100 to match the backend's own converter. On Windows, or on Linux without the helper, the HEIC is sent as-is (silent fallback). Original files on disk are never modified.
- **Every upload requires an album** — pass `--album <id-or-name>` or `--new-album <name>`. Applies to images, videos, and audio (the backend rejects uploads with no album for all media types). Without one, the CLI fails fast with a list of the user's albums; never let a script invoke `5am media upload` without picking one.
- **`--new-album` creates an album EVERY time it runs — never put it inside a per-item loop.** Uploading N files with `--new-album "Deliverables"` in the loop body creates N albums all named "Deliverables". Create-or-reuse ONCE up front (`5am albums list` to find it, `5am albums create` if missing — or `--album <name>`, which resolves an existing album by name), then upload with `--album <id>`.
- **Batch uploads.** `media upload` takes MANY paths in one invocation (plus `-r`, globs and `--concurrency`); uploading a processed batch is ONE command, not a per-file loop. One call per file forfeits the CLI's own parallelism and multiplies startup/auth overhead.
- Bare directory args require `-r/--recursive` — without it the command errors with a hint.
- Glob expansion: the shell expands first; the CLI also globs anything that survives. Quote the pattern (`'./photos/*.jpg'`) to force CLI-side globbing.
- `--include` / `--exclude` take comma-separated globs matched against the **basename** only. Exclude beats include. Hidden files (`.DS_Store`, `.git/...`) are always skipped during recursive walks and `*` glob expansion.
- Explicit file args bypass `--include` / `--exclude` filters — if you name a file directly, it uploads.
- Per-file progress lines stream to **stderr**; the final JSON manifest is on **stdout**.
- `--concurrency` defaults are conservative; bump to 8–16 for many small files.
- Videos use a presigned-URL flow internally. Video/audio ≥ 64 MB goes up as 16 MB multipart parts, several in parallel per file (`--part-concurrency`, default 4).
- **Interrupted multipart uploads resume**: re-running the SAME upload command within ~6 days reuses already-uploaded parts, the transcoded proxy, and a captured `--describe` result — only missing parts move. Never tell a user to delete `~/.5am/uploads/` after a failed large upload; that's the resume state.
- **`--describe` generates an AI description at upload time**, computed locally with the user's Gemini key. Requires a configured Gemini key, plus ffmpeg when the batch has video/audio (the command fails fast if a prerequisite is missing); a describe failure warns but never fails the upload. Opt-in because it spends the user's Gemini quota.
- **Videos up to 10 GB are CLI-only** (web/mobile cap at 2 GB) and **require a Premium or Ultra plan** — the backend rejects >2 GB videos with `402 paid_plan_required` before any byte moves. Anything **over 2 GB also requires ffmpeg locally** (`--ffmpeg` / `$FFMPEG` / PATH): the server doesn't transcode files that large, so the CLI extracts the poster + metadata itself and — when the source isn't web-safe (HEVC/10-bit/4K/non-AAC/.mov) — encodes a 1080p H.264 playback proxy before uploading the untouched original plus derivatives. Without ffmpeg, a batch containing a >2 GB video fails fast with an install hint. File-level concurrency auto-drops to 1 for such batches (one transcode at a time) unless `--concurrency` is set explicitly.

Update notes (`media update`):

- **Owner-only.** A sharee with write access can add media to an album but cannot rewrite the owner's metadata (403).
- Editable: `--name`, `--description`, `--tags`, `--date-taken`. Anything else in the body is ignored, and a request with no editable field is a 400 — you cannot move an item between albums this way (use `media move`).
- **Only the flags you pass are written.** Setting tags never blanks the description by omission.
- **An empty value is rejected, not treated as "clear"** — `--description "$SUMMARY"` with an unset shell variable is a normal scripting accident, and silently wiping a description over it is not a failure mode worth having. Use `--clear-description` / `--clear-tags` / `--clear-date-taken`.
- Tags are normalized the same way the AI classifier normalizes them (trim, dedupe, `, `-joined), so hand-set and AI-set tags are indistinguishable downstream.
- Changing the description enqueues a **re-embed** so `media semantic-search` reflects the edit; it lands within seconds-to-minutes, not instantly. Editing tags or the name does not re-embed (it would spend Gemini quota for nothing).

Download notes:

- `albums download` paginates through the album server-side (fixed pageSize=20) and downloads concurrently.
- Output dir is created if missing.
- Filename collisions (two media items with the same `fileName`) get `_<id-prefix-8>` spliced before the extension. Items with no `fileName` save as `<id>.bin`.
- Path-traversal in server-supplied filenames is sanitized to basename — files always land inside `--output`.

## Local product demos

From CLI v1.8.109, all three commands run locally for **0 AI credits**. Capture visits a public HTTPS page signed out. Managed workflow compute, AI generation and paid exports have separate costs. Choose a fresh output path unless the user has approved overwriting it with `--yes`, and always choose a fresh `--qa-sheet` path since it overwrites without `--yes`.

```sh
5am media capture-url https://example.com -o page.png --viewport desktop
5am media mockup page.png -o browser.png --frame browser --url-bar example.com
5am media screen-replace laptop.mp4 --screen page.png -o demo.mp4 --device laptop --chrome macos --qa-sheet check.png
```

- **Capture** requires Node.js 22+ and Chrome or Chromium (`--browser` or `CHROME_PATH`). Choose `--viewport desktop|mobile|WxH`, `--wait-ms 0..5000`, `--selector`, `--full-page`, `--dark` or `--hide-selectors`. Inspect the PNG for sign-in, consent or CAPTCHA screens.
  - From CLI v1.8.110, if the initial DNS check finds a private address, the error names its range without listing the individual DNS answers. Managed workflows accept only public HTTPS targets on port 443.
  - On the local CLI, reserve `--allow-localhost` for trusted development servers because loopback captures bypass the proxy.
  - From CLI v1.8.110, use `--allow-private-network` for trusted pages behind a VPN or fake-IP DNS proxy. **Never retry automatically with this flag.** The page, embedded resources and third-party scripts can reach `10/8`, `172.16/12`, `192.168/16`, `100.64/10`, `198.18/15` and `fc00::/7`. HTTPS on port 443 is still required. Loopback, link-local and known metadata addresses stay blocked. Never combine this flag with `--allow-localhost`.
  - From CLI v1.9.0, a refusal for `198.18.0.0/15` mentions fake-IP DNS as a possible cause. Verify the destination and trust in all subresources. Ask the user before retrying. Over MCP, only the user starting `5am mcp --allow-private-network` can enable this for every capture in the session.
- **Mockup** requires Node.js 22+ and Skia (`5am update --runtime-only`). Use `--frame browser|iphone|split-iphone|thumbnail|endcard` with `--aspect 16:9|9:16|1:1`. Thumbnails are 1280×720. Omit the screenshot for an endcard. From CLI v1.8.110, thumbnails fit the whole screenshot beside up to three headline lines. For a text-only thumbnail, omit the screenshot and supply `--headline` (up to four lines). Both layouts cap subtitles at two lines. Branding options include `--url-bar`, `--clock`, `--headline`, `--sub`, `--cta`, `--brand-name`, `--logo`, `--bg`, `--accent`, `--accent2`, `--paper` and `--font`.
- **Screen replacement** requires FFmpeg and Python 3.10+ with `opencv-python-headless`, `numpy` and `Pillow`. Supply a local clip (up to 4K and 900 frames) and a photo, screenshot or recording for `--screen`. Use `--device auto|laptop|phone`, `--chrome auto|macos|iphone|none` (`none` for a photo), `--corners auto|x1,y1,...,x4,y4` (normalized), `--url-bar`, `--clock`, `--hand-mask auto|skin|none`, `--lighting auto|warm|neutral|none`, `--grain`, `--fade-in auto|SEC` and `--qa-sheet`. Inspect the contact sheet for alignment, especially when `tracking.frames_tracked` is below `tracking.frames_total`. From CLI v1.8.110, tracking uses the device rim in a reference frame and can probe later frames. When the lid opens or tracking starts late, `--fade-in auto` waits for three stable tracked frames. If there are none, the original screen stays visible. From CLI v1.8.111, `--fade-in SEC` waits too: `0` then shows the screen at once, without a fade. From CLI v1.8.111, a phone with a lit screen is followed by its bezel's inner edge, `--corners` a little off are pulled onto it, and its own notch stays visible: film the phone with its screen on and bright. From CLI v1.9.0, each side of `--corners` is corrected on its own, a thin dark app header or footer and the bright display around a narrow notch are replaced too, a dim photo at the top of the old screen or a bright window behind the phone no longer shifts or squares off the new one, and a warm photo beside a finger is replaced with the rest, while the finger stays whole where a shadow falls across it. Check the QA sheet when two fingers touch under a tinted shadow (part of one can be covered), when an app bar is as black as the bezel, the bezels are of unequal width, or the background is as dark as the bezel, and give exact corners there: place the corners on the edge of the display, not of the phone. `--fit cover` crops to fill the screen by default and `--fit contain` shows the whole image with black bars.
- **MCP** exposes `media_capture_url`, `media_mockup` and `media_screen_replace` with `--tools media` or `--tools all`. The `local` preset omits them. From CLI v1.8.110, use `options.fit` for the screen fit. For a text-only thumbnail, set `frame` to `thumbnail`, pass `options.headline` and omit `screenshot`. See [tool arguments](https://5am.app/cli/docs/mcp#local-product-demos).

## Media generation (text → media)

Gemini models run on 5AM AI credits or your own saved API key (`5am keys set`, see API Keys); `media generate music --engine local` (`--local`) runs completely free and offline with no login or API key. All generators write the resulting file locally **and** return a JSON manifest on stdout (`media generate text` is the exception — it prints the text itself).

**Take the next step's input path from the manifest's `output`, never from the string you passed to `--output`.** `media generate image` keeps a `.png`, `.jpg`/`.jpeg` or `.webp` `--output` and converts the provider's bytes to that format when they differ (Gemini answers JPEG; the JSON then carries `converted_from`), but any other extension, or none, takes the bytes' own, so `--output cover` writes `cover.jpg` (or `cover_1.jpg` beside an existing `cover.jpg`, never over it). The stderr line says which happened, and `output` is always the path that exists:

```sh
path=$(5am media generate image --prompt "a cybernetic owl" --output owl.png | jq -r .output)
5am media generate video --prompt "gentle motion" --image "$path" --output owl.mp4
```

Reusing `owl.png` on the second line is the bug this note exists to prevent: it names a file that may never have been written.

```sh
5am media generate image --prompt "a cybernetic owl" --provider gemini --output owl.png
5am media generate video --prompt "a flowing river in autumn" --output river.mp4
5am media generate music --prompt "lo-fi hip hop for studying" -o chill.mp3
# From CLI v1.8.105: --engine auto (default: Lyria signed in, free local studio signed out), local (shorthand: --local), or lyria.
# From CLI v1.8.106, local music reports pre-encode peak, rms_db and lufs.
# Local styles (also exposed as enums on MCP media_generate_music; jazz/rock/pop/hiphop/dance from CLI v1.8.107):
#   Electronic & Band Studio (-14 LUFS): melodic-house, progressive-house, tech-house, classic-house, jazz, rock, pop, hiphop, dance
#   Classical Studio (-16 LUFS): classical-piano, classical-violin, classical-cello, classical-guitar
# From CLI v1.8.109, --style auto: "acoustic", "folk", "unplugged" or "ukulele" picks classical-guitar and a calm "beat" or "groove"
#   picks hiphop, unless the prompt names a genre or another instrument.
# From CLI v1.8.111, classical-guitar is a solo fingerstyle guitar (bass, picked chords and tune; 88 BPM by default).
# From CLI v1.8.107, the updated local runtime adds tuned house kicks, new room
# effects, and more expressive piano and strings. Sample packs are downloaded
# automatically and lazily on first use (not upfront during `5am update --runtime-only`):
# - Online (`5am media generate music --engine local --style <style>` without --synth):
#   checks ~/.5am/studio-samples/ (or FIVEAM_STUDIO_SAMPLES_DIR) first, then automatically
#   downloads only the pack(s) that track needs from https://assets.5am.app/studio-samples/
#   and caches them atomically in ~/.5am/studio-samples/ for future offline runs.
# - Missing/offline: from CLI v1.8.111 every style fails when a recording it needs is missing
#   (drum kit, classical/v3, solo violin/cello, band/v1), naming the style and the instruments,
#   and writes no file; pass --synth to skip all downloads and cached samples completely.
#   Optional packs (bass, winds, drums-acoustic, vocals) still fall back.
# - Exception (`5am media reel --local --music auto`): runs strictly offline (no downloads),
#   so for any style (the default melodic-house included) run the command its error prints once
#   while online to populate ~/.5am/studio-samples/ (it repeats the length, tempo, key and seed,
#   which decide the instruments; --style alone can miss some; its output is a new sample-cache-*.wav),
#   or pass --synth. A damaged cached recording is downloaded again online, and named offline.
# For repeatable audio, keep the same runtime, seed, prompt, settings and sample cache, or reuse the rendered WAV.
# From CLI v1.8.107: --loop / --bars (2|4|8|16) write a sample-exact seamless loop (.wav or .flac only), --stems one file per instrument in <name>-stems/ that add up to the mix (local engine).
# From CLI v1.8.107: --vocals (auto|none|choir|chops|both) adds Tier 1 choir pads and key-synced vocal chops (local engine).
# From CLI v1.8.110: --match-audio <path> analyzes a reference track locally (locks key/BPM on local engine — failing if detected BPM is outside 70-155 electronic or 44-132 classical unless --bpm overrides it — or enriches the prompt on Lyria; needs Node.js 20+ and the optional runtime; .wav native incl. extensible PCM24, lossy/FLAC via ffmpeg). From CLI v1.8.111 stderr says what it read before composing, e.g. "[5am] reference: Bb, 96 BPM", also when the tempo is then refused.
# From CLI v1.8.110: local outputs embed summary metadata (style, studio, bpm, key, seed — never raw prompt text or reference filename) in trailing RIFF LIST/INFO on .wav and FFmpeg tags on transcoded formats (.aac via -write_id3v2 1). Tags alone are not enough for exact reproducibility (also keep prompt, flags, runtime version, sample cache, and JSON stdout). Omitted --seed hashes prompt/settings; pass an explicit independent --seed for sensitive work.
# From CLI v1.8.107: recorded studio packs (band/v1, bass/v1 optional on jazz, winds/v1, drums-acoustic/v2, vocals/v1) stream on demand and cache locally; prompt cues (whole words, the prompt only) select a Jazz wind lead (sax/trumpet/flute/clarinet/french horn) or Classical French horn harmonies (horn/brass/winds/symphonic/orchestral). Full guide: https://5am.app/cli/docs/music
5am media generate music --prompt "warm melodic house for travel reel" --engine local --duration 30 -o bed.mp3
5am media generate music --engine local --style dance --loop --bars 8 --stems --vocals chops -o dance-loop.wav
5am media generate music --engine local --style classical-piano --key Dm --bpm 68 --duration 20 --synth -o piano.wav
5am media generate audio --text "Hello, I am your AI assistant" --voice Puck --output hello.wav
5am media generate text --prompt "Write 3 b-roll scene ideas, one per line"   # → stdout
```

### Gemini image models (Nano Banana) — `media generate image`

The Gemini provider supports the native image models below via `--model`.
Default (when `--model` is omitted) is `gemini-3.1-flash-image`. The model is
**validated** — an unsupported value exits `3` with the accepted list.

| `--model`                          | Nickname        | Notes                                                                          |
| ---------------------------------- | --------------- | ------------------------------------------------------------------------------ |
| `gemini-2.5-flash-image`           | Nano Banana     | Fastest/cheapest. Fixed 1024px — `--resolution` is ignored.                    |
| `gemini-3.1-flash-image` (default) | Nano Banana 2   | Speed/cost balance. Adds 512px + extra aspect ratios + image-search grounding. |
| `gemini-3-pro-image`               | Nano Banana Pro | Professional output, advanced "thinking", up to 4K.                            |
| `gemini-nano-banana-3`             | Nano Banana 3   | From CLI v1.8.104. Interactions API; 1K–8K; `--background`; `--thinking`; `--task` (`upscale`, `svg_layering`); `--mask`; `--video`; `--media-resolution`; `--grounding-images`; multi-layer & SVG outputs. |

Optional generation controls (**Gemini provider only** — the OpenAI provider
ignores all of them):

- `--aspect-ratio <ratio>` — `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`,
  `9:16`, `16:9`, `21:9` (and `1:4`/`4:1`/`1:8`/`8:1` on `gemini-3.1-flash-image` and `gemini-nano-banana-3`).
- `--resolution <size>` — `512` (3.1 Flash only), `1K`, `2K`, `4K`. Uppercase
  `K`. 3.x models only; `gemini-2.5-flash-image` ignores it (always 1024px).
  `gemini-nano-banana-3` takes `1K` (default), `2K`, `4K` or `8K` and refuses `512`
  (or `2K`/`4K`/`8K` for `--task upscale`).
- `--background <mode>` — From CLI v1.8.104 (`gemini-nano-banana-3` only):
  `auto`, `transparent` (native RGBA PNG), or `opaque`. Refused on other models.
- `--thinking <level>` — From CLI v1.8.104 (`gemini-nano-banana-3` only):
  `minimal`, `medium`, or `high` reasoning effort. Refused on other models.
- `--task <task>` — From CLI v1.8.104 (`gemini-nano-banana-3` only):
  `upscale` (direct 2K/4K/8K upsampling of 1–14 `--image` inputs, omit `--prompt`,
  0 thinking tokens) or `svg_layering` (editable layered `.svg` + free flattened
  `.png` preview). Refused on other models.
- `--mask <path>` — From CLI v1.8.104 (`gemini-nano-banana-3` only): lossless
  binary `.png` mask (white=edit, black=keep) paired with the first `--image`
  as `base_image` (opaque ≤2K; omit 4K/8K). Refused on other models.
- `--media-resolution <level>` — From CLI v1.8.104 (`gemini-nano-banana-3` only):
  `low`, `medium`, `high`, or `ultra_high` per-reference input token budget.
- `--image <path>` — **repeatable** reference/input image for editing,
  composition, or style transfer (up to 14 on 3.x / Nano Banana 3). Must be `.png`,
  `.jpg`/`.jpeg`, or `.webp`; a bad type exits `3`.
- `--video <path>` — From CLI v1.8.104 (`gemini-nano-banana-3` only):
  **repeatable** reference/input video (`.mp4`/`.mov`/`.webm`, up to 10).
- `--grounding` — enable Google Search grounding (web) so the image reflects
  real-time facts (weather, scores, current events).
- `--grounding-images` — additionally use web image-search results as visual
  context. Supported by `gemini-3.1-flash-image` and (From CLI v1.8.104)
  `gemini-nano-banana-3`. Implies `--grounding`.

```sh
# Pick a model
5am media generate image --prompt "a cybernetic owl" --model gemini-3-pro-image --output owl.png

# Aspect ratio + resolution (3.x)
5am media generate image --prompt "a desert highway at golden hour" \
  --model gemini-3.1-flash-image --aspect-ratio 16:9 --resolution 2K --output road.png

# Reference images for editing/composition (repeat --image)
5am media generate image --prompt "put this logo on a coffee mug, photorealistic" \
  --image logo.png --image mug.jpg --model gemini-3-pro-image --output mockup.png

# Search-grounded image (real-time data)
5am media generate image --prompt "a chart of today's weather in San Francisco" \
  --model gemini-3.1-flash-image --grounding --aspect-ratio 16:9 --output weather.png

# Image-search grounding (3.1 Flash only)
5am media generate image --prompt "a detailed painting of a resplendent quetzal" \
  --model gemini-3.1-flash-image --grounding-images --output quetzal.png
```

A `.png`, `.jpg`/`.jpeg` or `.webp` `--output` is honoured: bytes in another
format are converted to it (`converted_from` in the JSON, a stderr note), so
`--output cover.png` is a PNG even though Gemini answers JPEG. Without one of
those extensions the file takes the bytes' own (`cover` saves `cover.jpg`).
The skill below saves the same way. The same controls are exposed to AI characters through the
`local_generate_image` skill args: `model`, `aspect_ratio`, `resolution`,
`reference_images` (array of paths), and `grounding`.

### Gemini video model: `media generate video` (`gemini-omni-1.2-flash`)

`gemini-omni-1.2-flash` by default (from CLI v1.8.97; earlier releases run
`gemini-omni-1.1-flash`), through the Gemini Interactions API.
`--model gemini-omni-1.1-flash` runs the older model with its own limits
(4, 6, 8 or 10 s, 3 references, 10 s clips to extend). A retired `veo-*` id
is accepted and mapped to the default with a note on stderr; anything else
exits `3`. Each call makes ONE clip of `--duration` 3 to 15 seconds (8 by
default), in about half a minute at 720p, for about $0.07 per second of 720p.
Generate several and join them with `media concat` (below).

Parameters: `--aspect-ratio` (`16:9` default / `9:16`), `--resolution`
(`360p`/`720p` default/`1080p`/`4k`; the last two are upscaled), `--duration`
(any whole second from `3` to `15`; `3` to `10` with `--last-frame`),
`--negative-prompt` (folded into the prompt as "Do not include: ..."; the
model has no such parameter), and media inputs:

- `--image <path>` — initial/first frame (image-to-video).
- `--last-frame <path>` — final frame for interpolation; **requires `--image`**.
- `--reference-image <path>` (repeatable, up to 6): subject or style references;
  **cannot** combine with `--image`/`--last-frame`. Call them "reference image
  1", "reference image 2", ... in the prompt to say which is which (an old
  `<IMAGE_REF_0>` tag is rewritten to those words; the CLI states every image's
  role in words, since Google deprecated the tags).
- `--extend <path>`: video extension, continues a clip (`.mp4`/`.mov`/`.webm`)
  of 15 s or less (longer is refused before upload). The clip is uploaded
  through the Gemini Files API first (deleted after). Describe the
  continuation ("Continue the scene: ..."); `--duration` is the length to ADD
  (3 to 10), else the model picks. `--reference-image` may join it
  to introduce a character or object ("reference image 1" in the prompt);
  **cannot** combine with `--image`/`--last-frame`. Appends at the end only;
  no new dialogue on an uploaded clip where someone talks. Google refuses
  edits of uploaded videos in the EEA, Switzerland and the UK.
  Frame/reference images must be `.png`, `.jpg`/`.jpeg`, or `.webp`.

```sh
5am media generate video --prompt "a river" \
  --aspect-ratio 16:9 --resolution 1080p --duration 8 --output river.mp4
5am media generate video --prompt "slow zoom out" --image start.png --output clip.mp4
5am media generate video --prompt "she fades" --image first.png --last-frame last.png --output interp.mp4
5am media generate video --prompt "track the butterfly into the garden" \
  --extend butterfly.mp4 --output butterfly-extended.mp4
5am media generate video --prompt "x" --last-frame end.png            # error: --last-frame requires --image
5am media generate video --prompt "x" --image a.png --reference-image b.png  # error: mutually exclusive
5am media generate video --prompt "x" --duration 16                    # error: choose 3 to 15
5am media generate video --prompt "x" --image a.png --last-frame b.png --duration 12  # error: 3 to 10 with two frames
5am media generate video --prompt "Continue the scene: the camera pans up" --extend a.mp4 --duration 6  # adds about 6 s
5am media generate video --prompt "Extend this video: have the character in reference image 1 enter and wave" \
  --extend scene.mp4 --reference-image character.png --output scene-extended.mp4
5am media generate video --prompt "x" --extend long-30s.mp4            # error: uploaded clips must be 15 s or less
```

The simple text params (`aspect_ratio`, `duration`, `resolution`,
`negative_prompt`) are also exposed to AI characters via the
`local_generate_video` skill. (Image inputs are CLI-only.)

### Generate text — `media generate text`

`5am media generate text --prompt "..."` generates plain text with a Gemini
text model. Unlike the other generators (which write binary files), the response
goes to **stdout** by default so it can be piped/captured; `--output <file>`
writes to a file instead. Markdown code fences are stripped. Requires Gemini
access (`5am keys set gemini <key>`, or the account's AI credits; see "API
keys").

```sh
5am media generate text --prompt "Summarize in one sentence: ..."          # → stdout
SUMMARY=$(5am media generate text --prompt "...")                          # capture
5am media generate text --prompt "..." --output notes.txt --yes            # → file
5am media generate text --prompt "..." --model gemini-3.1-pro-preview      # pick model
5am media generate text --prompt "Tell me about this instrument" --image organ.jpg  # multimodal (repeatable --image)
5am media generate text --prompt "Summarize this lecture" --file lecture.mp3        # audio/video/PDF via --file (Files API, deleted after)

# LONG prompts: read from stdin. Prefer this whenever the prompt is built from
# a document, a transcript or JSON — argv has an OS size limit and embedded
# quotes/newlines are easy to get wrong.
printf '%s' "$LONG_PROMPT" | 5am media generate text --prompt -
5am media generate text --prompt - < brief.md
```

> `--prompt -` means **read the prompt from stdin**. Passing a long prompt as an
> argv string risks both the OS argument limit and a quoting mistake; with `-`
> the text crosses as bytes on a pipe. Piping nothing is an error rather than an
> empty prompt — an empty prompt gets a generic "How can I help you today?"
> answer, which looks like a working pipeline and is not.

Models (`--model`, default `gemini-3-flash-preview`): `gemini-3-flash-preview`
(fast), `gemini-3.8-flash` (flash), `gemini-4-hydrogen` (Gemini 4, from CLI v1.8.97),
`gemini-helium` (newest Gemini 4, from CLI v1.8.110),
`gemini-3.5-flash-lite` (lightest), `gemini-3.1-flash-lite`,
`gemini-3.1-pro-preview` (strongest). Anything else is refused before the
API call (`internal/textmodels.Supported`). This backs the
transcript-driven scene prompts in `scripts/podcast_to_video.py` — it turns a
podcast transcript into per-scene b-roll prompts so the video tracks the
conversation.

### Join video clips — `media concat`

`5am media concat <clip1> <clip2> [more...] --output combined.mp4` joins clips
via a local ffmpeg (resolved `--ffmpeg` → `$FFMPEG` → PATH, like `media
visualize`). Needs **at least 2** clips. By default it **stream-copies**
(lossless, instant) and **auto-falls-back to re-encode** if the clips' codecs
don't match; `--reencode` forces re-encode. `--audio <file>` lays an audio track
over the joined video (replaces clip audio, `-shortest`), the AI b-roll path for
podcast audio→video. `--yes` overwrites the output.

```sh
5am media concat scene1.mp4 scene2.mp4 scene3.mp4 --output story.mp4
5am media concat a.mp4 b.mp4 --reencode --output combined.mp4
5am media concat v1.mp4 v2.mp4 --audio episode.wav --output podcast-video.mp4   # podcast b-roll
```

JSON result: `inputs`, `output`, `mode` (`copy`/`reencode`), `audio`, `ffmpeg`.
ffmpeg progress streams to stderr — rely on the JSON + exit code, not stderr.

### Duck background music under a voice — `media mix`

`5am media mix --voice <dialogue> --music <bed> --output <mix>` mixes a
voice/dialogue track over background music with **automatic ducking** via a
local ffmpeg ≥ 5.1, 8 tested (resolved `--ffmpeg` → `$FFMPEG` → PATH, like `media
visualize`): the music is loudness-staged under the voice, ducked under the
speech, and ducked deeper in the 250 Hz–4 kHz speech band (a dynamic **EQ
pocket**). The duck **looks ahead** by default (`--duck-mode lookahead`): the
speech in the voice track is found first, and the music starts dipping before
each sentence and holds through the breaths between words; `--duck-mode
sidechain` reacts to the voice as it plays (also used when no speech is
found). Output length = voice length; shorter music loops and
fades out at the end. Output format from the `--output` extension: `.wav`,
`.mp3`, `.m4a`, `.flac`. Inputs must be audio files (video containers are
rejected — extract audio first with `ffmpeg -i in.mp4 -vn audio.m4a`).

`--style` presets: `podcast` (default — voice is king, bed −18 dB, −16 LUFS),
`documentary` (gentler, slower release), `promo` (music-forward, −14 LUFS),
`ambient` (barely-there bed). Every parameter is overridable: `--bed-level`,
`--duck-depth`, `--pocket-depth` (0 disables the pocket), `--ratio`,
`--attack`, `--release`, `--target-lufs`, `--true-peak`, `--fade-out`.
`--yes` overwrites the output.

```sh
5am media mix --voice episode.wav --music bed.mp3 --output mix.wav
5am media mix --voice narration.wav --music score.mp3 --style documentary --output cut.m4a
5am media mix --voice ep.wav --music bed.mp3 --bed-level -24 --duck-depth 16 --output deep.mp3
```

Unauthenticated runs append a short spoken "Powered by 5AM" tag at the very
end of the mix (removed by `5am login`; rendering is fully offline). JSON result:
inputs, `style`, measured `voiceLufs`/`musicLufs`/durations, applied
`voiceGainDb`/`musicGainDb`, all resolved duck parameters, `multiband`
(EQ-pocket vs full-band fallback), `duckMode` (`lookahead` or `sidechain`) and
`speechRegions`, `watermarkTag`, `ffmpeg`. ffmpeg progress
streams to stderr — rely on the JSON + exit code.

### AI highlight reels & the video-edit DSL — `media edit` / `media transcribe` / `media highlight`

Turn a long talking video into a highlight reel. The interchange format is
`.vedl` — a line-based edit DSL (cuts, transitions, text/image overlays,
color grading, ducked music bed, normalize, fades) executed by a
deterministic ffmpeg engine (local ffmpeg, `--ffmpeg` → `$FFMPEG` → PATH).
Transcription + edit generation use Gemini access (AI credits or your own Gemini key); hand-written `.vedl` edits and `--draft` renders run offline with no login. Public guide: https://5am.app/cli/docs/vedl.

```sh
5am media highlight talk.mp4 --output reel.mp4 --brief "a 60s teaser" --target-duration 60
5am media highlight talk.mp4 --output reel.mp4    # always writes reel.vedl + reel.transcript.json + reel.ops.json
5am media highlight talk.mp4 --output reel.mp4 --dry-run    # the export's price and balance, and whether the transcript is cached; nothing runs
5am media highlight talk.mp4 --music bed.mp3 --output reel.mp4    # ducked bed (media mix pipeline)
5am media highlight episode.mp3 --output reel.mp4 --picks-only    # the chosen moments only (start, end, why, text): no render, no fee, audio works
5am media highlight talk.mp4 --output reel.mp4 --transcript talk.transcript.json    # reuse a transcript instead of transcribing

5am media transcribe talk.mp4                                     # → talk.transcript.json (or --format srt|vtt)
5am media edit generate --transcript talk.transcript.json --source talk.mp4 -o talk.vedl
# From CLI v1.9.0: multi-clip agentic video & sound editor over a folder of clips/photos
5am media edit agent ./footage --prompt "30s launch teaser with strong hook" --duration 30 --aspect 9:16 --draft -o teaser.mp4
5am media edit agent ./footage --prompt "Product story" --sounds-prompt "subtle whooshes and upbeat electronic track" --duration 25 --draft -o story.mp4
5am media edit agent ./footage --prompt "Family mini-film with J-cuts" --subtitle-language en --semantic-qa auto --strict-qa --duration 35 --draft -o story-en.mp4
5am media edit agent --vedl teaser.vedl --prompt "Tighten to 20s and warm up the grade" --duration 20 --draft -o teaser-v2.mp4
5am media edit render talk.vedl -o cut.mp4 [--aspect 9:16] [--fit contain|cover|blur] [--transcript talk.transcript.json] [--upload-album <id|name>]
5am media edit render talk.vedl -o draft.mp4 --draft              # free, with the "Powered by 5AM" mark
5am media edit render talk.vedl -o cut.mp4 --dry-run              # the export's price and whether it can be paid; renders nothing
5am media edit finalize [id] [-o path]                            # pay for and deliver an export whose fee was refused
5am media edit export talk.vedl --new-album "Edit sources"        # → web video-editor project (login required)
5am media edit export-fcpxml clip-01.vedl -o clip-01.fcpxml [--include-media media] [--dry-run]
                                                                  # → Final Cut Pro project (FCPXML 1.10, Resolve opens it) + .srt; the clip fee

5am media edit sample [dir]                  # sample.vedl + an 8 s test video (ffmpeg only, no login)
5am media edit check talk.vedl [--pretty] [--qa]    # every parse error on its line, then the media; exit 3 if it would not render; --qa (v1.8.104) runs automated visual QA (~0.08-0.17 credits / under 1 credit, or 0 with BYOK key)
5am media edit ops --pretty                  # every op, one line each (offline)
5am media edit ops card                      # one op as JSON: args, options, values, ranges, a line that parses
5am media edit inspect talk.vedl [--fit blur] --pretty   # the timeline a render builds, in seconds and frames; renders nothing (snake_case captions/normalize JSON from v1.8.105)
5am media edit sheet talk.vedl -o sheet.jpg  # labelled contact sheet of the key frames, as render draws them
5am media edit stills talk.vedl -o stills [--times 2,7.5]        # chosen frames as JPEGs (-o shorthand for --out-dir from v1.8.105; -o also works on media concat and media generate)
5am media edit measure cut.mp4 --doc talk.vedl [--fit contain|cover|blur] [--strict]  # check the render against its document (--fit from v1.8.105)
5am media edit tighten talk.vedl --transcript talk.transcript.json -o tight.vedl [--preset natural|tight] [--dry-run]
                                             # take the quiet pauses and fillers out (join=tight pieces)
5am media sync program.wav cam-wide.mp4 cam-ali.mp4 [--wide cam-wide] [--names wide,ali] [--script talk.vedl [--dry-run]]
                                             # multi-cam: each camera's offset, drift, confidence and `angle` line
```

The same loop is an MCP server: `5am mcp` (stdio; add it with
`claude mcp add 5am -- 5am mcp`) serves `edit_ops`, `edit_validate` (errors on
their lines), `edit_change` (structured line edits; returns the changed lines,
`save` writes them back), `edit_write`, `edit_check` (validate, the timeline
and a contact sheet in one call), `edit_inspect`, `edit_stills` and
`edit_sheet` (frames come back as images), `edit_render` (with progress and
cancel; it measures the render too), `edit_finalize` (delivers an export whose
fee was refused), `edit_web_editor_export` (a web Video Editor project of the edit, for
the user to finish by hand), `edit_measure`, `edit_transcript` (a
transcript's segments with their times, on the source's timeline or an
edit's) and `edit_tighten` (the quiet pauses and fillers out of the cut lines,
returning the changed lines). Every tool takes the script inline (`vedl`, with `base_dir` for its
media) or as a path. The
resources `vedl://guide` (a primer) and `vedl://ops/{name}` teach the language.
`edit_generate`, `edit_agent` (from CLI v1.9.0: end-to-end multi-clip agentic video and sound editing over a folder of clips/photos), and `media_highlight` start an edit from recordings. The same
server also serves the media commands (`media_list`, `media_upload`,
`media_transcribe`, ...), IEDL image recipes (`image_edit_*`, recipes inline as
`recipe_text`; `iedl://guide`), motion films (`motion_*`; `motion://guide`),
albums (`albums_*`) and clip outreach with the pipeline's review queue and clip
pages (`outreach_*`, `pipeline_*`, `media_public_link_*`; `outreach://guide`),
each running the matching `5am` command; `--tools edit,image` serves fewer, and
the presets `--tools local` (what runs signed out: free drafts; signed in, edit_render and motion_render export unless draft: true / options.draft; includes `media_reel` from CLI v1.8.107 and `motion_splat_generate` from CLI v1.9.0) and `--tools podcast`
(an episode to clips) serve 31 and 27 tools instead of the full list (99 tools across all six toolsets); from CLI v1.8.95 an
empty `--tools` serves `local`. The Claude Desktop bundle (from CLI v1.8.95)
starts on `local` too: its "Toolsets or preset" setting takes `all` for the
library and AI tools, and its optional token setting is a personal access token
(blank: the CLI's `5am login`). A tool refuses an argument it does not take.
Those tools type their common flags; `options` takes any other flag of the
command by name, and `cli_help` lists them all (and every in-server tool's
parameters). `credits`, `credits_buy` (a payment link, returned at once),
`credits_wait` and `files_list` (a folder's files by kind) come with every
toolset; `motion_show` reads a film's words, sound and narration. See
https://5am.app/cli/docs/mcp.

Key facts for agents:

- The AI edit is **segment-index anchored** — cut points always land on
  transcript boundaries; repairs are deterministic and reported in the JSON
  result (`warnings`/`repairs`).
- Before writing an op you have not used, read it with `edit ops <op>`: its
  options, allowed values, ranges and what must accompany a value (a split
  scene needs two photos) come from the same table the parser is tested
  against. A parse error lists every bad line at once.
- Check an edit with `edit inspect` before rendering: canvas, rate, the exact
  frame count the render writes, each segment's source in/out and output
  start/end in seconds and frames, the join into it, every text, caption,
  card, overlay and insert window, music, chapters, warnings and a `doc_hash`.
- **Look at a sheet before rendering.** `edit sheet` draws each segment's
  middle, each join's middle and each title, overlay and insert just after it
  appears, labelled with frame, timecode and why; `edit stills` writes chosen
  frames (`-o` is shorthand for `--out-dir` from CLI v1.8.105). Both are the
  render's own frames (same layers, same tone mapping), local and free; open
  the image, fix the `.vedl`, look again, then render. From CLI v1.8.106,
  `edit stills`, `edit sheet`, `edit check` and `edit measure` accept `--font <path>`.
  From CLI v1.8.107, `--font <path>` propagates through libass to captions, cards,
  speaker chips, and titles alike (keeping the draft "Powered by 5AM" mark locked to
  embedded Inter; Persian, Arabic or Japanese text the font has no letters for still
  uses the embedded Lalezar or M+ face), and `--aspect 16:9` unifies to `1920×1080` (matching `media clips`,
  Clip Maker projects, and `5am motion`). Use a regular font file up to 64 MiB.
- From CLI v1.8.106, `--font` and `--force-fit` each create a separate render version. FCPXML does not apply these overrides, so exporting XML as well can cost another fee. Use `--dry-run` to check the price before exporting.
- **Framing (`frame=blur`, `--fit`, `--force-fit`):** `frame=blur` (from CLI
  v1.8.105) centers the full picture over a blurred, dimmed backdrop instead of
  black bars; `--fit blur|cover|contain` sets the default framing for segments
  without `frame=`. Per-cut `frame=` wins over `--fit`; from CLI v1.8.106,
  passing `--fit` explicitly when segments specify `frame=` emits a warning,
  and `--force-fit` (requires `--fit`) overrides per-cut `frame=fill`/`fit`/`blur` (and unresolved `frame=face`) with `--fit`
  (leaving `frame=split` intact) across `render`, `inspect`, `stills`, `sheet`,
  `check`, and `measure`.
- **Hand-written `caption` lines need no transcript.** Pair `captions style=...`
  with `caption "text" at T for D` lines to burn styled captions without a
  transcript file (`check`, `inspect`, and `measure` do not warn about a
  missing transcript when `caption` lines are present, from CLI v1.8.105).
  From CLI v1.9.0 a line takes its own place: `pos=bottom|center|top`, or
  `y=0.05..0.95` (its middle, as a share of the height), not both. Lines on
  screen together need different places: `check`, `inspect`, `stills`, `sheet`
  and `render` warn once per pair even for a single shared frame (exit code unchanged).
  From CLI v1.9.0, a wrapped caption near the frame edge may move inward.
  Check a still and adjust the time or position of a crowded lower third.
  `edit_inspect` includes the requested `y` in compact results. `edit_validate`
  reports a missing or malformed explicit transcript unless `media: false`.
  Web export maps each `y=` to its nearest position. Simultaneous cues at
  that position get separate items and can still overlap.
- **Caption background and outline** (from CLI v1.9.0), on `captions`:
  `background=auto|none|box|pill`, `background_color=`,
  `background_opacity=0..1`, `outline=0..12` (px on a 1080p short edge),
  `outline_color=`. A pill needs a measurable font: Arabic script and unknown
  fonts draw a box, with a warning.
- **`text font=`** (from CLI v1.8.105) sets the title font family per overlay,
  inheriting `brand font=`, then `captions font=`, then an explicit `--font`
  file (from CLI v1.8.106), before falling back to the system default.
- `edit render` draws everything Clip Maker draws: titles, caption lines,
  cards, speaker chips, chapters, and transcript captions for a `captions`
  line. The transcript comes from `--transcript talk.transcript.json` (source
  times, mapped through the cuts; `--transcript-timeline output` for a file
  already on the edit's timeline) or, by default, a `<name>.transcript.json`,
  `transcript.json` or `<name>.srt` beside the script (a Clip Maker job folder
  works as is). `inspect` says which file it found (`captions_from`).
- `voice clean=auto` (or `light`, `strong`) cleans the recording's speech:
  rumble, mains hum, room noise, sibilance, level, presence, with amounts
  measured from the kept speech (`hum=50|60|off`, `nr=` pin them), and turns
  the room down between words (`expand=dB`, 0 = off; auto 12). It never
  touches a `prepend`/`append` clip. The render's JSON has `voice` (what it
  measured and ran).
- `--soft-captions auto|on|off` also muxes the captions as a subtitle track
  players turn on and off: by default when the script says `captions
  style=none` (captions wanted, not burned). An MP4 shows a lone track by
  default, so for a track over burned captions that starts off, render `.mkv`.
- Chapters for YouTube: `inspect` and `render` print `youtube_chapters` (the
  description lines, `ok`, and `problems`: the first must be at 0:00, at least
  three, each at least 10 s). `media clips` writes `clip-NN.vtt` beside each
  `.srt` for web players.
- **Check the render with `edit measure`.** It compares the file with its
  document: frame count and rate (what `inspect` promised; from CLI v1.8.111
  counted from decoded, presented frames rather than the ffmpeg status banner
  or raw preroll/corrupt packets), BT.709 tags, loudness and true peak against
  `normalize` or the music style, black frames no fade, fade-to-black join, or
  (from CLI v1.8.111) `card` window explains, frozen video and dead air (warnings
  at a cut), the music bed between lines, and every title, caption and card
  against the title-safe margin. From CLI v1.9.0, Motion dry runs use the
  export's selected FFmpeg binary. An insert ending past the native duration
  requests the full interval before frame rounding. Unavailable caption
  references produce `captions_unverified`. `measure` resolves cached
  `.motion.json` segments and overlays read-only via verified v1 `.receipt.json`
  receipts (`deep_hash`, `output_size`, full streaming `output_sha256`, valid
  video/alpha streams, and presented picture duration — the cache key includes
  the exact requested duration; encoded video may fall short by up to 0.10 s for
  frame rounding, and longer video is trimmed to the requested length; `from=`
  offsets on `.motion.json` inserts are preserved with `from+for` coverage;
  pre-v1.9.0 receiptless cache files regenerate once on a later render while
  `measure` stays read-only) without
  billing or Chrome (`motion_unresolved`: `warn` by default, `error` under
  `--strict`, both setting `ok: false`, keeping unresolved inputs out of preview
  graphs) and adds error-severity verification checks: grade-matched
  `framing_mismatch` (verifies interior-frame geometry parity against preview on
  animated `zoom`/`zoom_end`/`focus_end` moves while preserving resolved
  `pip`/`overlay` inserts and ASS cards/titles), `captions_missing` (verifies
  incremental burned-in transcript subtitle pixels across up to 8 evenly spaced
  spoken cues down to `max(1/fps, 0.08 s)` against a layer-preserving sibling
  reference when transcript captions are enabled and `libass` is present), and
  `captions_unverified` (emitted independently alongside `caption_verification`
  counts whenever `unavailable > 0` or a non-empty transcript yields no
  sampleable cues, including mixed failures and `--no-layers --strict`). Each
  finding has a stable `code`;
  `--strict`
  exits 1 when any is a warning or an error, also when libass or the embedded
  fonts are missing or a `frame=face` was never resolved. Through CLI v1.8.8 the
  `outside_title_safe`/`in_ui_zone` box was the union of every layer on screen
  at that moment, so with several on screen together it can flag the wrong
  one (a centred title reported in the bottom app zone); from CLI v1.8.9 each
  title, caption and card is measured alone.
- **`size=` is pixels on a 1080p SHORT EDGE (`min(w, h) / 1080`)** for both
  `text` (from CLI v1.8.105) and `captions` (aligned in CLI v1.8.106 across
  libass burn, web export, and lower-third clearance). `size=48` draws a 48 px
  font on both 1080×1920 vertical and 1920×1080 horizontal, and 32 px on both
  720×1280 and 1280×720 (before v1.8.105 `size=` scaled with output width,
  making 16:9 titles 1.78× larger than 9:16). Capital letters stand about 0.73
  of that. A `captions size=` is libass's full line height, so its letters are
  about 1/1.2 of a title's at the same number.
- **Card text shrinks to fit the frame** (from CLI v1.8.8): a word or number
  too wide, or a card too tall, is drawn smaller; text that fits keeps its
  size. `check`/`inspect` warn only when it cannot fit even at its smallest.
- **Lower thirds** (from CLI v1.8.95): `card lower_third "Maya Okafor"
  at 2 for 4 sub="Head of Research, Lumen Labs"` names a person low on the
  frame (name on a dark plate with an accent bar, the title or role on the
  accent). `pos=bottom` (default) or `pos=top`, never centre; it sits clear of
  the apps' zones on 9:16 and above captions on the same edge, so do not move
  captions for it. Use names and titles the speaker actually says (or the
  `speaker` line's `name=`), never invented ones. A right-to-left name mirrors
  it to the right. Card options may also come before the time.
- **Overwriting:** `edit render` replaces its `--output` (re-render a draft to
  the same path while iterating), and `edit generate` replaces its `-o`.
  `edit sheet`, `edit stills`, `edit tighten` and `edit sample` refuse an
  existing file unless `--overwrite`.
- **An export costs AI credits.** `edit render` (and `media highlight`'s
  render) delivers the file without a mark for a flat fee: **50 AI credits**
  at the current price (prices may change), on every account, a personal
  Gemini key included. The balance is checked before anything renders; the fee
  is charged once the file exists, and the same file never costs twice.
  `--draft` renders for free with the "Powered by 5AM" mark, and so does every
  render while signed out (the JSON says `draft`, `credits`, `watermarked`).
  Render drafts while iterating and export once, after asking the user. A
  refused fee (category `credits`) keeps the render for 24 hours: after the
  user buys credits, `5am media edit finalize <id>` pays and delivers it. Never
  render again instead.
- **Final Cut Pro / DaVinci Resolve (from CLI v1.8.95).** `5am media edit export-fcpxml
  clip.vedl -o clip.fcpxml` writes the clip as an editable FCPXML 1.10 project,
  each cut on the render's frame, captions as an `.srt` beside it, and
  `--include-media <folder>` copies the media in for handing it over. It pays
  the clip fee (50 credits at the current price): one fee covers a clip
  VERSION's MP4 and its XML, whether the MP4 came from Clip Maker or from
  `media edit render` (which names its version too), so the second of the two
  costs 0 (`--dry-run` prints the price). Run both on the clip's `.vedl` in
  its Clip Maker project folder, with the same canvas flags: there both use
  the project's canvas and transcript. Caption
  styles and card designs become plain captions and Basic Titles (`notes`); a
  lower third is a Basic Title at the render's place, aligned on its side.
- To iterate on an edit, edit the `.vedl` (plain text, `#` comments) and
  re-run `edit render --draft` — no AI call needed. `cut` keeps, `delete` removes
  (one style per script); `atsrc`/`fromsrc` = source time, `at`/`from` =
  output time. No straight apostrophes in `text` (use `’`).
- `insert "b.mp4" at T for D mode=cutaway|pip|swap|overlay` lays B-roll over
  the picture (its sound unused). From CLI v1.8.95, `mode=overlay` takes a
  transparent file (ProRes 4444 `.mov` from `motion render --alpha`, or a PNG
  with alpha): fitted inside the frame, never cropped, the picture showing
  through where it is clear; a file without alpha covers it (a warning).
- From CLI v1.9.0, `5am media edit agent` keeps MP4 analysis copies (including audio when present), JPEG contact sheets and JSON clip descriptions in `~/.5am/cache/edit-analysis/`. It can reuse them across workspaces when the full file contents match. Treat this folder as private media. After edits finish, you can remove it to clear these copies. Each project still has its own workspace, and transcripts have a separate cache. Use `--force-transcribe` to refresh transcripts, analysis and any needed video proxies. It can still reuse contact sheets and saves fresh results to disk.
- From CLI v1.9.0, ask for an `xfade`, crossfade or dissolve explicitly to use one between shots from the same camera. For J-cuts and L-cuts, the `semantic_qa.checks` entries `audio_lead_s` and `audio_trail_s` report the compiled overlap in seconds under `metric` and whether the rendered window contains audible sound under `passed`.
- From CLI v1.9.0, `5am media edit generate` can set `gamma` (0.1 to 3) and `warmth` (−1 to 1). In generated grade operations, a later setting replaces the earlier value for that field. Use `gamma=1` or `warmth=0` to reset it.
- **Agentic multi-clip editor (`media edit agent`, from CLI v1.9.0):**
  Pass a folder or list of local videos/photos with `--prompt "<goal>"`,
  optional `--duration <sec>`, optional `--contract <file.json>`, and optional
  `--sounds-prompt "<audio goal>"` to produce a complete, editable `.vedl` cut,
  `<out>.captions.json`, and `<out>.agent/` sidecar files (`contract.json` once
  an eligible winner commits, `catalog.json`, immutable `plan-round-0.json`,
  `plan.json`, `report.json`, generated SFX/music, QA sheets, `semantic-qa.json`),
  returning JSON report fields including deterministic `summary`, separate
  `model_summary`, `timeline_summary`, `contract_path`, and `contract_report`. Uses
  `gemini-helium` (default) with native `auto`
  video processing (`--video-mode auto|agentic|static`), reuses Clip Maker's
  cached word-timed STT (`~/.5am/transcripts/`), and uses `gemini-decision-2`
  for intent classification, large-folder contact-sheet triage (`--max-deep-videos 8`),
  moment reranking, native-audio SFX QA with immediate local fallback,
  and a Visual QA self-repair pass (`--max-repair-rounds 1`, keeping the highest-scoring
  cut and reporting `review_required`/`review_reasons`; pass `--strict-qa` to stop
  before rendering when QA fails, and before `--upload-album`/`--export-project` when
  the finished file does not measure clean or cannot be measured). Enforces an
  `EditorialContract` (`<work-dir>/contract.json`, or read-only input `--contract <file.json>`
  / MCP `options.contract`: same-file `<work-dir>/contract.json` reuse is preserved untouched,
  while aliasing other managed workspace/output/caption/translated-caption files fails in preflight
  in both execution and `--dry-run`; regular JSON <= `1 MiB`, `<= 256` entries per beats/
  protected_audio/facts/aliases list, `<= 32` highlights per beat, `<= 96` distinct protected
  plays, no null entries or mixed shorthand+`highlights[]`, beats default to `required: true` with
  explicit optional `beat_id`s enforced when supplied and required beats matched first, and
  validated `required_facts` — requiring an explicit numeric `value`, scoped per owning segment/overlay
  (ranking exact overlay start/duration placements ahead of nearby matches and reporting `ambiguous_overlay`
  on ties) and clip `media_id` for numeric (including `min`/`mins`/`minutes` and hours), directional, and
  order-independent `cut_time` checks, and enforced
  on visible MotionDoc layers (incl. empty-scene title cards and time-varying oscillator/keyframe visibility)
  alongside per-candidate size+SHA-256-verified splat manifests with contract-tolerance conflict reporting
  when paired with a structural/audio/duration rule) resolved against discovered footage before Gemini calls (including
  `--dry-run`, which reports effective `target_duration_s`, rebinding across catalog reorders via
  `source_path`), validating at pre-synthesis, post-compile, and post-sound gates (real placed
  J/L-cut overlaps allowed under `no_extra_audio_tracks`, distinct locked dialogue occurrences
  matched 1-to-1, source-pinned & one-sided waveform highlights anchored to the actual candidate
  slice with preserved clock hints, optional label matching, `out_s <= in_s` rejected for explicit
  ends and `0.40s` minimum parity, renderer-matched active `webgl`/group/overlay `splat`/`gsplat`
  refs + `.spz` size/`output_sha256`/independent manifest source verified across multi-splat scenes,
  visible picture floor `min(0.10s, 5% of beat)` against full-frame cutaways unless
  `allow_full_cover: true`, explicit contract failures rejected before delivery even without
  `--strict-qa` with diagnostic `contract-report.json`), committing `.vedl`/captions/`plan.json`/
  `contract.json` transactionally only when Layer A passes or on valid `--plan-only` (writing
  failed Layer A drafts to disjoint `review-candidate*` paths, surfacing write errors and report
  warnings, and persisting fingerprints via unique temp files so prior published files and `.tmp`
  siblings stay byte-identical), and routing visual-only defects (including `motion_verified`) to
  structurally immutable visual patches that preserve finalized sound (including empty sanitized
  sound) with zero extra sound calls and reject zero-net-change patches. Links in a scanned
  folder that point outside it are skipped.
  From CLI v1.9.0, omit focus coordinates for automatic framing across the entire
  animated zoom path (spanning full cross-aspect geometric crop bounds, optimizing
  against midpoint reciprocal-zoom bow and constraining automatic zoom span when
  both endpoints can clear or preserving subject headroom and tight-endpoint
  clearance with a warning when a wide endpoint such as `1.0x` cannot hide
  overhead clutter; pass `focus_x=0, focus_y=0` in visual repair patches to clear
  an existing explicit focus). Reserve explicit coordinates for intentional
  framing and pans.
  Older catalogs can recover missing crop measurements from validated sheets
  (confined inside a non-symlink `<work-dir>/sheets` `os.Root` with FD-anchored
  `Rename` and full-decode JPEG validation).
  From CLI v1.9.0, name the reference video in the edit brief when matching
  cameras, or request that deliberate lighting changes be preserved. On a
  return cut, consistent subject and frame measurements can identify the
  reference automatically. Check warnings for limited exposure matches.
  Bright subject highlights constrain gamma during corrective pull-downs.
  Primary saturation adjustments keep neutral grays centered.
  Clip and global grades are normalized first against surviving compiled segments
  (discarded clips and dropped Motion segments never distort timeline grades or
  interrupt adjacent cut hints) and share limited-range
  highlight headroom across `exposure`, `brightness`, `contrast`, and `gamma`.
  Plans animated `clip` `zoom`/`zoom_end` punch-ins
  (lossless cover-crop zoom headroom checked on the limiting axis), zoom- and cover-geometry-aware
  headroom/ceiling-clearing focus seeding (`zoom`/`zoom_end > 1.005` or cross-aspect fill,
  optimizing across the full animated zoom path), `focus_end` pans, subject-ROI shot-matched `grade`/`gain`
  with combined per-clip + global highlight-headroom guardrails (`exposure`, `contrast`,
  `brightness`, `gamma`, effective post-guardrail limited-range residual repair hints, and root-confined
  non-symlink full-decode JPEG triage sheet caching), half-open `[start, end)` `text` timing
  so consecutive titles hand off cleanly without boundary-frame overlap, pre-encode VEDL typography safe-area checks
  (`text_caption_collision`, `text_margin_clip` [escalating to `error` only when >96%-width overflow remains after VEDL `fitText` render shrink while keeping authored-floor shrink advisories as warnings],
  `watermark_collision`, `text_overlap` using VEDL
  scaled/wrapped/conservative wide-glyph fit, `DefaultCardPosFor` omitted card positions, actual
  caption cues + `CaptionsOp.Size`, 1 ms overlap checks, horizontal extents, and
  `LowerThirdPlacement` clearance; auto-fixed moves warn while unresolved errors trigger
  Stage 6/7 repair feedback, block typography regressions in Stage 6/7, and gate
  `review_required`/`--strict-qa`), and
  J/L-cut `audio_lead`/`audio_trail` (with J/L-cut-synced captions); when the
  prompt asks for diagrams, explainers, or 3D audio/data Gaussian splats
  (`--motion auto|on|off`, `--browser`), synthesizes procedural `.spz` splats
  (`splatgen`) and editable `.motion.json` scenes, emitting declarative VEDL
  `motion` / `insert ... mode=overlay` lines cached by deep content hash; pass
  `--subtitle-language <lang>` (and optional `--bilingual-captions`) to translate
  burned captions while preserving exact speech timing. Sound design uses a 3-tier
  engine (Tier 1 speech-free source-footage slices -> Tier 2 pure-Go deterministic
  DSP transitions/impacts/UI/room-tone -> Tier 3 Lyria SFX with Decisions v2 QA
  and automatic Tier 2 DSP fallback, plus unified muted-clip/speech protection
  across every ambience track; `--sfx-density auto|off|subtle|balanced|rich`)
  plus free local Music Studio background music by default (`--music-engine
  local|auto|lyria`, `--music auto|none|<file>`, `--music-style`, `--synth`).
  From CLI v1.9.0, both `media edit agent` and `motion explain` use local DSP
  for simple cues even when the model suggests Lyria. Complex cues get one
  metered take. Failed QA substitutes a quiet local accent or room tone.
  `--no-sfx-retry` remains compatible on the editor. Opt into `--sfx-diagnostics`
  to retain rejected WAV and QA files in the work directory. Keep those private.
  Translations use nearby original dialogue to resolve pronouns across cuts.
  Widescreen waveform lessons reserve separate title and label bands.
  Also supports `--fit blur|cover|contain`, `--model`, `--captions
  auto|clean|bold|minimal|karaoke|pop|none`, `--cards auto|on|off`, `--language`,
  `--force-transcribe`, `--no-transcribe`, `-r`/`--recursive`, `--include`,
  `--exclude`, `--max-clips`, `--work-dir`, `--yes`, `--upload-album`,
  `--new-upload-album`, `--export-project`, `--font`, `--ffmpeg`, `--node`,
  `--runtime`; passing `-o foo.vedl` automatically implies `--plan-only`. Before
  charging any export fee, stages a free draft MP4 for two-layer post-render
  Semantic QA (`--semantic-qa auto|on|off`: Layer A deterministic checks for
  camera motion vs static framing, `motion_rendered`/`motion_overlay_rendered`,
  `motion_doc_semantics` [raw hex/CSS tokens, cut-phase timing, bound facts, `scene_overcrowded`
  (max 4 simultaneous text/pill-text/overlay layers on transparent/3D/splat scenes, max 5 on 2D)],
  `±2`-frame framing parity, dialogue PCM audibility, ambience speech-leak/cue-timing
  guards, burned caption pixels, and revision fingerprints; Layer B Gemini Helium
  audiovisual review with side-by-side repair comparison and atomic per-round
  audio/motion rollback). Follows
  standard VEDL export rules (50 AI credits unmarked, plus 20 AI credits per
  uncached `--motion` composition materialized for a paid export while cached
  Motion renders reuse the deep-hashed cache at 0 extra credits; `--draft` free
  watermarked; `--plan-only` stops after writing `.vedl`/captions/audio with 0
  export fee; `--dry-run` probes inputs and quotes the export fee without
  calling Gemini).
  Pass `--vedl <existing.vedl>` with a new `--prompt` for fast follow-up revisions.
- **Declarative Motion Studio scenes in VEDL (`motion`, from CLI v1.9.0):**
  `motion "film.motion.json" [for DUR] [frame=fill|fit|blur] [audio=keep|mute] [gain=dB]`
  (up to 16 per script; `for` 1.5–90 s) and `insert "overlay.motion.json" at TIME for DUR mode=overlay`
  interleave 2D/3D/SparkJS Gaussian Splat Motion compositions directly on a VEDL
  timeline. Pre-rendered and cached automatically by a deep SHA-256 over the
  `.motion.json` and every referenced `.spz`/`.ply`/script/media/narration file
  so in-place asset swaps immediately invalidate the cache. Paid renders,
  `media edit export`, and `media edit export-fcpxml` charge 20 AI credits per
  uncached Motion composition (on top of the 50-credit VEDL/XML fee for
  `render`/`export-fcpxml`; cached Motion renders cost 0 extra credits;
  `media edit render --dry-run` and `export-fcpxml --dry-run` report
  `motion_compositions`, `motion_exports_needed`, and `estimated_motion_credits`
  without rendering or charging). Plain `media edit check` and `inspect` validate
  `.motion.json` references without running Chrome/Skia (`check --qa` renders
  free drafts to build its contact sheet).
- **Editorial clip framing, per-clip grade/gain & J/L-cut `audio` (from CLI v1.9.0):**
  `clip "path" START END` accepts `focus_end=X,Y`, `zoom=1..3`, `zoom_end=1..3`
  (also on `cut`), per-clip `grade="exposure=...,brightness=...,contrast=...,saturation=...,gamma=...,warmth=..."`,
  `gain=-40..+18`, and J/L-cut `audio_lead=` / `audio_trail=` (`0..15` s).
  `audio "path" at|atsrc TIME [for DUR] [from=TIME] [gain=dB] [fade_in=SEC] [fade_out=SEC] [role=dialogue|ambience]`
  layers up to 32 overlapping tracks (`role=dialogue` joins the speech bus for
  loudness staging and look-ahead music ducking; `role=ambience` mixes before
  the true-peak limiter without triggering speech ducking).
- **Timed sound effects (`sfx`, from CLI v1.9.0):**
  `sfx "path" at|atsrc TIME [for DUR] [from=TIME] [gain=dB] [fade_in=SEC] [fade_out=SEC]`
  places up to 32 timed SFX cues (`for` 0.05–60 s, `gain` −40..+12 dB,
  `fade_in`/`fade_out` 0–5 s, default `0`). Excluded from voice loudness measurement and
  music look-ahead ducking; mixed onto the program/music bus immediately before
  the 4× oversampled true-peak limiter, which runs at −1.5 dBTP even without
  `music` or `normalize`; remapped by `edit tighten`; exported to Web Video Editor
  `"Sound Effects"` tracks and FCPXML `audioRole="effects"` (without the fades).
- `music`/`normalize` reuse the `media mix` staging/duck math and its style
  presets: the bed dips before each sentence (from the transcript, else the
  speech it hears; `duck_mode=sidechain` for the old compressor), and
  `normalize` evens out recordings of different loudness first (`match=off`
  leaves them); the render result's `mix` says which duck ran and the gains.
  From CLI v1.9.0, `5am media edit auto-lut shot.MOV -o shot-grade`
  samples 11 frames offline with FFmpeg and writes a new directory. Use
  tagged limited-range Rec.709 MOV/MP4, Apple Log ProRes (BT.2020), or
  full-range Sony XAVC S-Log3/S-Gamut3 (10-bit 4:2:2 AVC with Sony
  camera metadata indicating Rec.709 coding).
  From CLI v1.9.0, the experimental Canon EOS C50 profile interprets
  matching private labels in XF-AVC MXF and XF-HEVC MP4 as Canon Log 2 /
  Cinema Gamut. Both require full-range 10-bit 4:2:2 and a Rec.709
  matrix. Keep the original MP4 camera metadata track intact.
  From CLI v1.9.0, for known REDWideGamutRGB / Log3G10 exports with
  unspecified primaries and transfer, run
  `5am media edit auto-lut shot.MOV --input-profile log3g10 -o shot-grade`.
  This requires full-range 10-bit 4:2:0 or 4:2:2 HEVC MOV/MP4 with a
  Rec.709 matrix. The generated `source` line retains `profile=log3g10`.
  Do not use this setting for Nikon N-Log.
  Missing or unsupported profiles otherwise stop generation. Run `media edit check`
  and `media edit render --draft` on `shot-grade/grade.vedl`. Keep
  `look-709.cube` beside the edit. Adjust `mix` for the creative layer.
  VEDL converts confirmed Apple Log, supported Sony S-Log3, Canon Log 2 and explicit Log3G10 before grading.
  The optional `base` and `combined` paths are for external editors working
  directly with the matching Log signal. Never stack them with VEDL input conversion.
  `grade lut "look.cube" [mix=0.7]` applies a 3D LUT (a Rec.709 creative look;
  camera-log LUTs look wrong). Grading degrades with warnings on old ffmpeg.
- `edit tighten` takes the quiet pauses and filler words (um, uh, erm...) out
  of a cut document from the source's transcript (word timings: the `.json`
  from `media transcribe`): presets `natural` (pauses of 1 s and over, keep
  0.15 s) and `tight` (0.45 s, 0.08 s). A pause is cut only when it is quiet,
  so laughter and applause stay. Each cut becomes its pieces joined by
  `join=tight` (a butt cut, no transition) and timed ops move with them (one wholly
  inside removed time is taken out). A draft renders fully
  offline; an export needs the network for its fee.
- `edit export` uploads the referenced media into an album and creates the
  project via the video-editor API; ducking/fades/HSL are not representable
  web-side (carried as `vedl*` fields — the CLI render is authoritative).
- **Multi-cam** (from CLI v1.8.95): `angle NAME "cam.mp4" offset=SEC
  drift=PPM [role=wide]` declares a camera synced to the `source` (camera time
  = offset + source time x (1 + drift/1e6); offset is positive when the camera
  started first), and `cut A B angle=NAME` shows its picture. The SOUND of every
  cut is the source's (the program audio), so captions, ducking, `tighten`
  and `atsrc` keep working; touching cuts are one shot (a hard switch, the
  sound continuous). The source may be sound alone (`source "program.wav"`):
  a cut without `angle=` then shows the `role=wide` angle (else the first). 2
  to 4 pictures, the source's own counting; framing options apply to the
  angle's picture; each camera must have recorded the cuts that show it.
  Measure offsets with `5am media sync <program> <camera>...`: per camera
  `offset`, `drift`, `confidence` (share of agreeing windows; under 0.6 it is
  NOT written: tell the user to line it up by hand, a clap helps) and the
  `angle` line; `--script x.vedl` adds or replaces the angle lines (the
  script's source must be the program), and the printed lines' paths are then
  relative to the script, as the written ones are. Auto names that collide get
  `-2`, `-3` (`cam`, `cam-2`). An explicit `--min-confidence 0` is honoured (3
  agreeing windows still needed). A file with over 512 MiB of decoded sync sound
  (about 4 h 40 min at 16 kHz mono) is refused. `edit ops angle` has the options.
  Multi-cam scripts do not go to `edit export` yet; from CLI v1.8.95
  `export-fcpxml` writes one as a Final Cut multicam clip (every camera and
  the program audio as angles, each cut's sound pinned to the program;
  `--include-media` copies every camera).

### AI short clips — `media clips`

Cut ONE long video into **N standalone short clips** (Shorts/Reels/TikTok
shaped), each with burned-in subtitles and an AI title. One cached
transcription, one Gemini call that picks the strongest self-contained moments
(ranked strongest-first), then a cheap seeked render per clip. Needs a Gemini
key and a local ffmpeg with libass (unless `--style none` or `--visual`).

```sh
5am media clips talk.mp4                                  # 5 clips → talk-clips/
5am media clips talk.mp4 --count 3 --max-clip-len 30 \
  --brief "the product demo moments" --aspect 9:16 --style bold
5am media clips talk.mp4 --aspect source --style none --no-titles
5am media clips rally.mp4 --visual --brief "the best rallies"   # pick from FRAMES, not speech
5am media clips talk.mp4 --new-upload-album "Shorts"      # upload the results
```

**Use `clips`, not a loop over `highlight`.** This is the single most common
mistake when scripting this CLI. `media clips` produces N clips from ONE
transcription and ONE model call; calling `media highlight` N times re-analyses
the entire video N times — on a long source that is minutes of wasted compute
and N× the Gemini spend, for a worse result (highlight composes a _reel_, it
does not produce standalone moments).

Choosing between them:

|              | `media highlight`                        | `media clips`                                                                |
| ------------ | ---------------------------------------- | ---------------------------------------------------------------------------- |
| Answers      | "summarize this video"                   | "mine this video for posts"                                                  |
| Output       | ONE composed reel, many ranges joined    | N separate videos, one contiguous moment each                                |
| Only it does | ducked music bed, normalize, color grade | burned-in subtitles, cover-crop to 9:16/1:1/16:9, per-clip title, `manifest.json` |

Flags:

- `--count` 1–10 (default 5) · `--max-clip-len <seconds>` (snapped to sentence
  boundaries) · `--brief "<what to capture>"` · `--aspect source|9:16|1:1|16:9`
  (default 9:16) · `--fit cover|contain` (default cover = center-crop;
  `contain` letterboxes).
- `--style clean|bold|minimal|none` — subtitle look. Subtitles AND titles burn
  via libass, so RTL (Farsi/Arabic) and CJK shape and reorder correctly with
  automatic font fallback; `--font` is NOT needed for titles.
- `--no-titles` · `--upload-album <id|name>` / `--new-upload-album <name>` ·
  `--out-dir <dir>` (default `<video-basename>-clips/`) · `--language <hint>`
  for transcription · `--force-transcribe` to bypass the transcript cache.
- `--visual` — select from the video's **frames** instead of its speech: a 360p
  copy goes to Gemini and moments come back as time ranges. No transcript, no
  burned-in subtitles, no libass needed. For footage that is about what is on
  screen (sport, pets, reactions, b-roll). **Applied automatically** when a
  source has no audio or its speech is too sparse — `clips` falls back rather
  than failing, so a silent video still produces clips.

Each clip is an export, as in the web Clip Maker: **50 AI credits per clip**
at the current price (prices may change; every account, a Gemini key
included), the same receipts as `5am studio`. The balance is checked for
`--count` clips before the transcription; the clips render in a hidden folder
beside `--out-dir` and move into it once paid. `--draft` renders free clips
with the "Powered by 5AM" mark. A refused fee keeps them for `5am media edit
finalize <id>`.

Outputs, per clip, in `<name>-clips/`: `clip-NN.mp4`, `clip-NN.srt`, and an
editable `clip-NN.vedl` (one cut, optional title, edge fades). Plus
`manifest.json` and `transcript.json`. To adjust a cut point or retitle, edit
the `.vedl` and `5am media edit render clip-01.vedl --output better.mp4` — no
AI call.

Transcriptions are cached (`~/.5am/transcripts`), so re-running with a
different `--brief` or `--count` skips the paid call — and `highlight` and
`clips` on the same video share one transcript.

### Clip Maker companion — `5am studio`

The web Clip Maker (`<base-url>/clip-maker`) drives the `media clips` pipeline
on the USER'S machine through a loopback-only companion server. The source
video never uploads, which is what keeps the feature free.

```sh
5am login && 5am studio          # then open <base-url>/clip-maker
5am studio --dir ~/Videos --port 5200 --keep-days 14
```

Agent-relevant facts: loopback only; accepts connections solely from 5am.app
pages (and localhost in dev) signed into the **same account** as the CLI; lists
videos from Movies, Desktop and Downloads plus any `--dir`; finished jobs
survive a restart. Safari cannot reach loopback from an https page — tell the
user to use Chrome, Edge or Firefox. Guide:
https://5am.app/cli/docs/ai-video-clip.

From CLI v1.8.95, a clip's Look tab can add a motion graphic at the playhead
(a number, a list, a chart, a quote or a lower third, at most two per clip):
one Gemini call writes it from what is said at that moment, the companion
refuses it when it shows a word or number nobody said there, and it plays over
the clip as a cutaway. It needs the Motion runtime (`5am update
--runtime-only`, then restart `5am studio`; without it the companion logs
"motion graphics are off" and the Look tab hides them), and every graphic is a
free draft that carries the "Made with 5AM.app" mark.

From CLI v1.8.95, exporting a clip with motion graphics (Download, Export to
library, or a Final Cut Pro XML with Include media) buys each graphic once for
20 AI credits, never charged again for the same graphic on the account; the
companion then draws it on the user's computer without the mark and renders
the clip with it. The clip pays its usual clip fee (50 AI credits), and both
are checked together before anything is bought: a `402` means the account
lacks credits for the clip and its new graphics together.

### Offline one-command reel — `media reel --local`

From CLI v1.8.106. `5am media reel --local [inputs-or-folders...] -o reel.mp4`
builds a deterministic, zero-credits offline short-form reel from local videos
and photos (no login, no uploads, no AI credits). Distinct from `5am reels`
(web Reel Studio feed) and `5am media collage` (full-length Ken Burns montage).

- **Inputs:** up to 60 local files from positional paths and `--folder <dir>`.
  Each folder sorts dated items first by creation time, then undated files by name.
- **Pacing & trimming:** distributes `--duration` (default `30`s) or uses
  `--clip-duration` (default `3.0`s, `0.5..180`s), picking each video's active
  centered window rather than keeping full clip lengths, and selecting an evenly
  spaced subset whenever many inputs would otherwise go below `0.8`s per clip or
  overshoot `--duration` after fade clamping.
- **Framing & overlays:** defaults to `--aspect 9:16` (`1080×1920`; also `1:1`
  `1080×1080`, `16:9` `1920×1080` from CLI v1.8.107) and `--fit blur`
  (`frame=blur` for landscape/mismatched clips, crisp `frame=fill` for matching
  portrait clips). Optional `--title`, repeatable `--caption` (explicit
  `size=44`, 2–4.5s reading hold per line within its slot), `--captions-file`
  (`.srt`/`.vtt`/`.json`), `--captions-style` (default `bold`), `--transition`
  (`fade` or `cut`), `--font <path>` (applies through libass to captions, cards,
  speaker chips, and titles while keeping the draft "Powered by 5AM" mark in Inter,
  from CLI v1.8.107).
- From CLI v1.8.107, MCP `media_reel` (like `media_generate_music`) uses the
  server’s FFmpeg, Node and runtime. Set `5am mcp --ffmpeg PATH` or `FFMPEG` when
  starting the server. Read
  `clips[]`, `duration_s`, `vedl` and `music` in both modes. A dry run returns
  `dry_run: true`, `aspect`, `fit` and `transition`. A render returns `draft: true`,
  `credits: 0`, `watermarked`, `fps`, `frames` and `measure` or `measure_error`.
  Only `options.save_vedl` adds `vedl_path` and `render_argv`.
- **Music:** `--music none` (default), `--music <file>`, or `--music auto`
  (synthesizes a matched-duration track locally via Electronic/Classical Studio
  using `--music-style`, default `melodic-house`, and ducks it under speech).
- Local reels are always free watermarked drafts. `--draft=false` is rejected.
- With `--music auto`, install Node.js 20+ and run `5am update --runtime-only`
  before going offline. `media reel --local` runs strictly offline (no sample
  downloads), reading cached packs from `~/.5am/studio-samples/` (or
  `FIVEAM_STUDIO_SAMPLES_DIR`). From CLI v1.8.111 every style, the default
  `melodic-house` included, requires its recordings there and fails if any is
  missing: warm the cache once while online with the command the error prints
  (`5am media generate music --engine local --style <style> --duration ...`,
  the same piece, since its length and seed decide the instruments), or pass
  `--synth` to skip downloads and cached samples completely.
- `--save-vedl reel.vedl` keeps auto music in `reel.music.wav`. Keep it beside
  the script and use the returned `render_argv` for a draft with the same
  canvas, font and output-timed transcript (writes `<output-stem>.preview.mp4`
  derived from `-o`, skipped on folder re-runs). Check the preview path first.
  To export unmarked, sign in, remove `--draft` and choose a new output.
- `--yes` allows replacing all three destinations. `--dry-run` still writes
  a requested script, omitting pending auto music. When both duration flags
  are given, `--duration` takes priority over `--clip-duration`.

```sh
5am media reel --local clip1.mp4 clip2.mp4 photo1.jpg -o reel.mp4
5am media reel --local --folder ./trip --duration 20 --title "Morning in SF" \
  --caption "Golden hour walk" --captions-style bold \
  --music auto --music-style melodic-house --save-vedl reel.vedl -o sf.mp4
```

### Memory collage video — `media collage`

`5am media collage [paths... | --folder <dir> | --album <id|name>] --output
<out.mp4>` builds a montage ("memory collage") video from photos and/or videos
via a local ffmpeg (resolved `--ffmpeg` → `$FFMPEG` → PATH, like `media
visualize`/`concat`). Stills get a slow **Ken Burns** pan/zoom and cross-fade
together; videos are normalized to the canvas and joined inline. With `--music
"<prompt>"` it generates a **Lyria** track (`lyria-3-clip-preview`, needs a
Gemini key) and lays it over the montage (looped, `-shortest`); `--music-file

<track>` supplies your own instead (no key needed); omit both for a silent
montage. With `--upload-album <id|name>` (or `--new-upload-album <name>`) the
finished MP4 is uploaded into a 5AM album after rendering.

Source is **exactly one** of: positional paths, `--folder`, or `--album`
(downloaded first). Stills: `.jpg/.jpeg/.png/.webp`; videos: `.mp4/.mov/.m4v`
(HEIC skipped with a "convert first" hint). Crossfades use `xfade` for all-stills
sets; sets that mix in a video, or `--transition 0`, use hard cuts.

From CLI v1.8.9, Ken Burns with crossfades also renders on ffmpeg 7.0 and 7.1
(older releases failed there with "The inputs needs to be a constant frame
rate", a rate of 1/0; ffmpeg 8 was fine), and a failed collage leaves no empty
output file behind.

```sh
5am media collage --folder ./photos --output memory.mp4 --music "warm nostalgic piano" --aspect 9:16
5am media collage img1.jpg img2.jpg clip.mp4 --output memory.mp4 --music-file track.mp3
5am media collage --album "Trip 2026" --output trip.mp4 --music "upbeat indie" --upload-album "Memories"
5am media collage ./photos/*.jpg --output m.mp4 --seconds-per-photo 3 --transition 0.5   # pacing
5am media collage ./photos/*.jpg --output m.mp4 --no-kenburns --transition 0             # static, hard cuts
```

Framing: by default each item **fills** the canvas and the overflow is cropped
(crop biased toward the top so faces in the upper part of a portrait survive a
square/landscape canvas). Pass `--fit` to **letterbox** the whole item instead —
nothing is cropped — when subjects sit near the edges. Or pass `--smart-crop` to
keep the fill crop but have **Gemini Vision** find each still's main subject and
**center the crop on it** (stills only, needs a Gemini key; detected boxes —
and failures — are cached to `~/.5am/collage-subjects.json`, override via
`--smart-crop-cache`, so repeat runs don't re-call the model; a deterministic
failure is recorded once and skipped thereafter, a transient one retried up to
3 runs; failures fall back to the heuristic crop; ignored with `--fit`). (With
Ken Burns the zoom re-centers slightly; for guaranteed no-crop use `--fit`, or
`--fit --no-kenburns`.)

Flags: `--aspect` (`16:9`/`1:1`/`9:16`, default `16:9`) or explicit
`--width`/`--height`; `--seconds-per-photo` (default 4); `--transition` (default
0.5s, 0 = hard cuts); `--no-kenburns`; `--fit`; `--smart-crop` /
`--smart-crop-cache`; `--ffmpeg`; `--yes`. Unauthenticated runs add a "Powered
by 5AM" watermark (removed by `5am login`). Output is H.264 (yuv420p) + AAC-128k
stereo MP4 with `+faststart`. JSON result: `inputs`, `output`, dims,
`music`/`musicFile`, `transition`, `kenBurns`, `fit`, `smartCrop`, `watermark`,
`ffmpeg`, and `uploadedToAlbum` (when uploaded). ffmpeg progress streams to
stderr — rely on the JSON + exit code.

## Reels on the public feed: `5am reels` (from CLI v1.8.100; library videos & titles from v1.8.101)

Post a Reel Studio reel or any owned library video to the public feed at
5am.app/reels, set or update its feed title and mood, or take it off. Publishing
an owned library video charges 0 AI credits.

```sh
5am reels list [--published] [--limit N]                 # JSON array (up to --limit 1..100, default 100; --limit from CLI v1.8.107): id, title, mood, status, renderMediaId, rendered, publishedAt, feedHidden, viewCount, url
5am reels create --media <media-id> [--title "..."] [--mood calm|exciting|dramatic] [--publish] [--wait] [--wait-timeout 5m]
5am reels update <reel-id> --title "..." [--mood ...]    # or: --media <renderMediaId>
5am reels publish <reel-id> [--title "..."] [--mood ...]
5am reels publish --media <media-id> [--title "..."] [--wait] [--wait-timeout 5m] # publishes an existing reel OR creates & publishes a reel from any owned library video (0 credits)
5am reels unpublish <reel-id>                            # off the feed; the link keeps working (or: --media <renderMediaId>)
```

`create`/`update`/`publish`/`unpublish` print `{id, title, mood?, renderMediaId?, publishedAt, shareToken, url, feedUrl, created?}`;
`url` is the reel's public page (`/r/<token>`), the link to post. Publishing
twice changes nothing (except any `--title`/`--mood` update passed). Titles cap
at 48 characters and default to the video's title or filename. Creating/publishing
with `--media <id>` reuses an existing reel for that video when one already exists
instead of creating a duplicate. Right after `5am media upload`, a video may still
be transcoding and return HTTP 409 `video_processing`: from CLI v1.8.107, pass
`--wait` (optional `--wait-timeout`, default `5m`) on `reels publish --media` or `reels create --media`
to keep retrying until ready, or retry manually after about a minute. Only videos
you own (or rendered reels) can be published; a group-album (event) reel and one
moderation took out of the feed are refused (exit 3). Scopes: `list` read,
`create`/`update`/`publish`/`unpublish` write; an AI character's token is refused.
`list --published` filters before applying `--limit` (1–100, default 100).
`update --media` and `unpublish --media` search the 100 most recently edited
reels. Use the reel ID for older results. Both
`create --media` and `publish --media` resolve on the server across all of your
reels. A blank reel id is refused locally (exit 3).

## Motion Studio films — `5am motion`

Motion graphics from a brief: kinetic type, shapes, counters, charts and the
user's photos, cut on a beat grid with a composed score, by the web Motion
Studio's own engine. A film is a MotionDoc JSON file (`*.motion.json`). Needs the
image-edit runtime (`5am update --runtime-only`, which also installs Skia, the render
engine, with npm) and Node.js 20+; `stills`, `sheet` and `render` also need ffmpeg (so
does `--clip`, which Skia reads through ffmpeg's ffprobe). Chrome/Chromium is needed
only for the `--engine chrome` rollback and to probe the video clips of a `preview`
(which plays in the default browser). `5am motion doctor` checks the engine renders
use (Skia unless `FIVEAM_MOTION_ENGINE=chrome`) and fails only on that one; it reports
the other in its JSON (`chrome: {ok, path, error}`, `skia: {ok, nativeCanvasVersion,
error}`).

```sh
5am motion generate --brief "A 10 second launch film for a coffee app" --format 9:16 --duration 10 -o coffee.motion.json
5am motion revise coffee.motion.json "warmer colours, slower ending" -o coffee-v2.motion.json   # or --in-place
5am motion narrate coffee-v2.motion.json --script "Mornings, sorted. Order ahead." --voice Kore
# on a soundtrack: one scene per cue ({"cues":[{"at":0,"show":"..."}]}), the recording as the take and length
5am motion generate --brief "A podcast clip" --format 9:16 --cues cues.json --audio voice.m4a -o pilot.motion.json
5am motion fit pilot.motion.json --cues cues.json --in-place      # re-time onto the cues: free, no model call
# a podcast clip in one go: Gemini picks the clips and writes narrator lines, then voice, soundtrack and film
5am motion podcast episode.mp3 --brief "A minute for people who build with agents" -o clip.motion.json
5am motion podcast episode.mp3 --script-only -o clip.motion.json   # review clip.script.json, edit it, then:
#   (from CLI v1.8.95 a script reply cut off at its length limit is asked again with less thinking: 3 calls at most)
5am motion podcast episode.mp3 --script clip.script.json -o clip.motion.json   # changed lines alone are spoken again
# Episode Clips from the terminal: subscribe to a show, and 5AM clips its episodes on its servers (not here)
5am motion podcast subscribe --feed https://feeds.example.com/show.xml --dry-run      # the show and a clip's price; saves nothing
5am motion podcast subscribe --feed https://feeds.example.com/show.xml --clip-latest  # subscribe, and clip the newest episode now
5am motion podcast shows                                            # your shows: ids, status, the URL each was subscribed with
5am motion podcast clip --feed https://feeds.example.com/show.xml   # its newest episode, never an older one
5am motion podcast episodes --feed https://feeds.example.com/show.xml   # episode ids, 20 a page (free)
5am motion podcast clip --episode <episode id>                      # or --feed <show id> --episode <episode id>
5am motion podcast pause --feed <show>                              # resume --feed <show>; unsubscribe --feed <show> --yes removes it
# grounded animated explanatory videos (< 10 min, from CLI v1.9.0): concept, codebase, files, photos, videos, splats (positional inputs), or --url
5am motion explain --prompt "How CRISPR-Cas9 works" --duration 180 --style science --draft -o crispr.mp4
5am motion explain ./src --prompt "Explain the architecture" --style code-walkthrough --script-only -o arch.mp4
5am motion explain --from arch.explainer --draft -o arch.draft.mp4   # resume from edited script/workspace; --revise "..." for targeted updates; resuming into another occupied workspace requires --overwrite/--yes (early refusals leave existing destination files and report.json unchanged); --strict-qa stops before spending paid export credits when chapter/factual QA fails and keeps the charged render while exiting non-zero if post-render VEDL measure or dialogue QA fails; any outcome with review_required: true skips --album/--new-album upload (including non-strict runs); paid checkpoint reuse requires a recorded output digest (legacy checkpoints without one stop before rendering with the complete re-render credit cost including VEDL master when applicable; a fresh --work-dir preserves verification metadata, source chapter .motion.json files, and verified chapters while re-rendering legacy chapters; corrupt checkpoints stop paid exports even after --draft or --script-only previews); a paid export stops until the script passes its fact check (including missing, empty, or corrupt required facts.json or evidence.json; ask the user before --allow-unverified) and when the spoken film costs more export credits than quoted (tell the user the new price before running it again)
5am motion explain --prompt "How GPS uses relativity" --duration 240 --dry-run   # free preflight + credit breakdown
# procedural 3D Gaussian Splats (.spz v2 / .ply + .splat.json manifest, 0 credits, offline, from CLI v1.9.0)
#   --highlight spans fitting [start..start+duration] resolve source-first when origin is omitted; in a --spec JSON, set "origin":"excerpt" or "origin":"source" explicitly
5am motion splat generate --from-audio clip.mov --start 101.625 --duration 5 --highlight "0..1.25:J-cut audio lead:#FF6B35" -o voice.spz
5am motion splat generate --from-csv metrics.csv --x date --y revenue --z margin --color region --style ribbon -o chart.spz
5am motion splat generate --formula "x=cos(u)*(3+cos(v));y=sin(v);z=sin(u)*(3+cos(v))" --u 0..6.283 --v 0..6.283 -o torus.ply
5am motion lint coffee-v2.motion.json
5am motion lint coffee-v2.motion.json --strict      # from CLI v1.8.94: exit 3 on any unknown field, warning or fix
5am motion lint coffee-v2.motion.json --qa          # from CLI v1.8.104: render a temp contact sheet and run automated visual QA (~0.08-0.17 credits / under 1 credit; 0 with BYOK key)
5am motion inspect coffee-v2.motion.json            # from CLI v1.8.94: each scene's beats, seconds and frames
5am motion inspect coffee-v2.motion.json --times 2,4.5   # every layer's pixels, visibility and text lines there
5am motion sheet coffee-v2.motion.json -o coffee.png --count 24
5am motion stills coffee-v2.motion.json --times 0.5,4 --out-dir stills   # --boxes (v1.8.94): boxes drawn, layers as JSON; --compact (v1.8.95): visible layers only
5am motion sheet coffee-v2.motion.json -o moments.png --times 1.5,4,9.25 # v1.8.95: a sheet of chosen moments (beside a reference's stills)
5am motion render coffee-v2.motion.json -o draft.mp4 --draft [--deterministic]   # from CLI v1.8.94: free 360p draft, sound, DRAFT mark, no server (v1.8.100: without -o, <film>.draft.mp4; v1.8.107: --deterministic for bit-exact MP4/MOV output)
5am motion render coffee-v2.motion.json --dry-run    # -o optional from CLI v1.8.100; prints balanceCredits, and a note when it cannot pay
5am motion render coffee-v2.motion.json -o coffee.mp4 --fps 30 --new-album "Films"
5am motion render lower-third.motion.json -o lower-third.mov --alpha   # from CLI v1.8.95: transparent, ProRes 4444 with alpha
5am motion finalize <requestId>     # [-o file]; a transparent film's must be .mov (v1.8.95)
5am motion finalize --unfinished    # release the reservations of renders that stopped partway
```

| Command | Costs | Prints |
|---|---|---|
| `generate`, `revise` | Gemini access (AI credits or the user's key): 1 call, plus at most one layout repair (from CLI v1.8.110, new films tidy mechanical defects in code first, saving the repair call when resolved; `revise` runs repair first) and one retry of a reply cut off at its length limit or not valid JSON; on credits each call holds its worst case first and settles at what it used (`5am credits history`) | `output` (the film file), `title`, `format`, `duration`, `scenes`, `photos`, `calls`, `repaired`, `fixes`, `issues`, `warnings` |
| `narrate` | Gemini access: 1 speech call (made even when the take is refused) | `output` (the `.narration.json`), `audio` (the WAV), `duration`, `filmDuration`, `voice`, `mood`, `model` |
| `explain` | From CLI v1.9.0: `--dry-run`, `--script-only`, and `--draft` spend **0 export credits** (Gemini research/planning/TTS/images use your key or AI credits; local studio music is free). Paid export: **20 credits** for single-film fast path (`<= 90s`, `--captions none`, no `--sfx subtle/balanced/rich`), or **N × 20** (checkpointed chapters) **+ 50** (VEDL master); `--from ... --dry-run` quotes the saved script | `output`, `title`, `style`, `audience`, `format`, `delivery_path`, `duration_s`, `work_dir`, `plan_path`, `facts_path`, `evidence_path`, `vedl_path`, `captions_path`, `music_path`, `script_only`, `draft`, `grounded`, `citations`, `verification`, `chapters`, `assets`, `sfx_cues`, `measure`, `review_required`, `review_reasons`, `next`, `warnings`, `motion_credits`, `vedl_credits`, `total_export_credits` |
| `splat generate` | From CLI v1.9.0: **free & offline** (`0` AI credits; also in MCP `motion_splat_generate` and `--tools local`) | `output`, `manifest_path`, `format`, `kind`, `style`, `splat_count`, `bytes`, `content_hash`, `output_sha256`, `cached`, `bounds`, `recommended_camera`, `time_to_x`, `highlights`, `axes` |
| `lint` | free, offline (`--qa`: one AI visual QA call, ~0.08–0.17 credits / under 1 credit, or 0 with a saved Gemini key) | `fixes`, `issues` (level `fix`/`note`; from CLI v1.8.107 apply stacked-text shifts together and recheck any unresolved stacks flagged by a note), `warnings`, `unknown` (fields the engine ignores, with the one meant), `frames`, `width`, `height`, `fonts` (from CLI v1.8.100: `{id, label, roles}` per face each role draws, Inter and JetBrains Mono included, `hand` only when used), `fontFiles`, `hash`, `timeline` (each scene's first beat, seconds and frames; from CLI v1.8.94); `--strict` exits 3 on any unknown, warning or fix |
| `inspect` | free; without moments offline, with `--times`/`--frames` (up to 48) it needs the engine | `timeline` (`scenes[]`: `startBeat`, `endBeat`, `start`, `end`, `startFrame`, `endFrame`, `transition`; `beatSec`, `tempo`, `frames`); with moments `frames[]`, each with `scene`, `transition` and `layers[]`: `path`, `kind`, `label`, `visible` or `hidden` (`before-start`, `after-end`, `transparent`, `off-frame`, `empty`), `box`/`corners` in export pixels, and for text `font`, `fitScale` (below 1: shrunk), `overflow`, `lines` |
| `stills` / `sheet` | free (watermarked); up to 48 frames per call | `files` / `output`, `frames`; with `--boxes` also `inspect` (the layers, one entry per frame; `--compact`: the visible ones' path, label and box) and the boxes drawn |
| `render` | **20 AI credits** per export, every account (a personal Gemini key does NOT exempt it); a podcast clip (`motion podcast`, its `.script.json` beside the film) is **100** (`product: podcast`). Every CLI motion render carries the small "Made with 5AM.app" mark. `--draft` (and any render while signed out) is free: 360p, 30 fps, the sound, a DRAFT mark, no server. Pass `--deterministic` (from CLI v1.8.107) for bit-exact MP4/MOV output across runs | `output`, `requestId`, `credits`, `frames`, `fps`, `width`, `height`, `audio`, `bytes`; with `--dry-run`: `dryRun: true` and no `output`; a draft: `draft: true`, `credits: 0`, `next` (the export), `note` when signed out; a transparent film: `transparent: true`, `codec: prores4444` |
| `finalize` | pays a kept render (no second charge if already paid) | as `render`; without an id, a JSON ARRAY of kept renders, each with `state` (`rendered`: pay it; `rendering`: another process is on it; `stopped`: killed partway, nothing to pay) and `next`; `--unfinished` releases the stopped ones' reservations: `released`, `kept`, `failed` |
| `preview` | free | `url`, then runs until Ctrl-C: **never run it unattended** (use `sheet`) |
| `fonts` | free | `dir`, `fonts`, `bytes` |

Agent rules:
- **Iterate on the film, not the MP4.** `lint` and `sheet` are free; use `revise`
  for changes and `render` once at the end. Look at a sheet before rendering: the
  lint cannot see contrast. To hear the timing, `render --draft` is free (360p,
  with a DRAFT mark); `lint --strict` before the export catches a misspelt field.
- **A transparent film** (from CLI v1.8.95; `--alpha`, or `"transparent": true` in the film):
  an overlay for a video, with no background, no grain and no sound, 1.5 to 15 seconds,
  the mark as a small badge in the top-right corner. `render` writes ProRes 4444 with its
  alpha: name the output `.mov` (`finalize -o` too; `.mp4` is refused). Put every word
  on a plate (a text `box`, or a shape behind it): `lint` makes bare words a fix, since the video under them can be any colour. A scene's
  `bg` is not drawn but still picks the automatic ink. An export is 6 s or longer; a shorter
  one renders only with `--draft`. ProRes is large: about 3 MB a second for a lower third at
  1080x1920 and 30 fps, up to about 28 MB a second for a busy full frame. Lay it over a video
  with `insert "film.mov" at T for D mode=overlay` in a VEDL edit.
- **Matching a reference:** `inspect` maps the reference's timestamps to the film's
  beats and frames, and `inspect --times` (or `stills --boxes`) gives every layer's
  box in pixels, whether it shows, and its text's real size and lines.
- **Data that changes on the beat** (from CLI v1.8.94): write it once in `data`, step a
  `tracks` entry through it (`{"at": [0, 8, 16], "glide": 1}`, film beats), and bind
  layers to it (`"data": "<table>", "row": "<track>"`): a `list` scrolls, `{field}` words
  re-enter, a counter glides, a graph marks the row. Layers in `overlays` stay on across
  every scene on the film's beats; a `bar` there fills across the whole film. The format's
  "Films written by hand" section has the fields. `revise` keeps a film's tables as given
  (from CLI v1.8.95) and refuses an answer that drops its tracks or overlays (`--force`
  writes it anyway): edit the rows, and such films, by hand.
- **Exact layout** (from CLI v1.8.94): a text's `valign` (top, middle, baseline, bottom) with
  `align` pins one of nine points to x/y; `fit: "none"` keeps its size exact (lint flags an
  overflow); `box` puts a padded plate behind it. A role may use a font file beside the film,
  `"display": "file:fonts/Brand-Bold.ttf"` (TTF or OTF; never WOFF): `size` is then that face's
  real cap height. A web film's `"file:brand-fonts/<id>.ttf"` is a font in the account: the CLI
  downloads it once (signed in), unless that file is beside the film. `inspect --times` shows each text's drawn size and line boxes in pixels.
- **Vector art** (from CLI v1.8.94): `drawing` takes SVG path data (`"paths": [{"d": "M0 0 C...",
  "fill", "stroke", "draw": [0, 2]}]`, `view` for its box); with `"sphere"` the paths are longitude
  and latitude on a turning globe with a graticule. `path` is a striped ribbon, not vector art.
- **The free previews are the export's pictures.** `stills` and `sheet` draw
  frames exactly as the export does, with the same "Made with 5AM.app" mark
  (`preview` plays them with sound, without motion blur). What the export's
  credits buy is the MP4: the composed score and narration mixed in and every
  frame encoded. `render --dry-run` checks the film and the price and charges nothing.
- **The mark is the renderer's.** Every export draws "Made with 5AM.app" in the
  bottom-right corner of every frame (a top-corner badge on a transparent film).
  Never write a "made with" line into the film: it would show twice (`lint` flags it).
- **Lint's move fixes** (from CLI v1.8.100) give both fields: `dy` in design units
  (short side 1000) and `y` in half-frames (`y` 1 = 889 units at 9:16, 500 at 16:9
  and 1:1), with the value to set: `"dy" +64 (to 64) or "y" +0.072 (to 0.322)`.
- **Counter `k`:** a `k`/`K` after the zeros divides by 1000 (`"to": 400000`,
  `"format": "000K"` shows `400K`; the letter's case is kept from CLI v1.8.100).
  Other letters (`M`, `B`) are units, never scaled. For `400K` from `"to": 400`,
  use `"format": "000", "suffix": "K"`.
- **From CLI v1.8.100:** a counter's `step` counts in steps (`1000`: 3,000 then 4,000),
  landing on `to`; `count` beats run from the layer's `start`. A graph's `format` (a
  counter pattern, `0.00`) sets its values' decimals. A graph's plot is solid to lint:
  words on it are a fix. `"sound": {"style": "pulse", "intro": false}` starts the groove
  on beat 0 (Shorts). `stills` takes `-o` for its folder and every motion command takes
  `--out`. `render --alpha` refuses a film over 15 s (pass `--duration 15`). The draft's
  sound is encoded as the export's, so its peak predicts the export's.
  `render --true-peak -1.5` (export, draft, audio-only) measures the encoded file and
  re-encodes its sound quieter until it is at or under the limit (`truePeak` in the result).
  `render --audio-only` writes the sound alone (`<film>.m4a`, or `-o x.wav`): free, local.
  A full-frame photo is a backdrop (lint notes only bare captions on it); `maxWidth` up to
  1.2; a graph's `labelSize`, and its words grow with a chart larger than 640 x 400.
- **From CLI v1.8.102:**
  - **Native 3D / WebGL (`webgl`, aliases `three`/`threejs`/`canvas`; renders from CLI v1.8.103, as v1.8.102's runtime lacked the file it loads) — Chrome only (does not run on Skia):** declarative Three.js `scene` (`box`, `sphere`, `cylinder`, `plane`, `instancedBoxes` up to 4,096, `gltf`) or CLI-local JS hook (`script: "file:scene.mjs"` with `setup`/`init` + `draw`, `THREE`, `project()`, `anchors`, isolated in a sandboxed iframe). Automatically switches to headless Chrome WebGL2 (SwiftShader fallback on CPU boxes, including when `FIVEAM_MOTION_ENGINE=skia` is set in workflows); explicit `--engine skia` refuses it.
  - **Pure-2D shaded 3D in `mesh` — runs on both Skia and Chrome:** `render: "shaded" | "solid"`, `boxes` (512), `voxels` (1024), and `model` (`file:*.obj`, `file:*.glb`, or inline vertices/faces).
  - **2D anchors & placement units:** `units: "frame" | "screen" | "px"` (doc or layer), live anchors from `webgl`/`mesh`, inline `anchors` or `anchorsSrc: "file:anchors.json"`, and `follow: { anchor, dx, dy }`.
  - **Retro FX & audio:** `grain: false | true | 0..1` (default `0.28` on exports), `motionBlur: false`, `pixelated: true` on `image`/`video`, doc/scene `effects` (`pixelate`, `posterize`, `palette`, `bayer4`/`bayer8`, `crt`); `sound.style: "chiptune"`, `house` immediate frame-0 downbeat, `sound.sfx: true` with `style: "none"`, and custom `sound.src: "file:bed.wav"` (LUFS-normalized + SFX + ducking).
  - **Charts, dials, shapes, layout & caps:** `shape: "rect"` (`width`, `height`, `radius`, `fills: ["none"]`), `graph` `style: "blocks"`, 32-char `labels`, per-value `format` array + `#` optional decimals, `dial.readoutScale`, `dial` always-accent partial arc, `counter` `box`/`maxWidth`/`group`, `text.maxWidth` `0.1..1.5`, `press-start-2p` true cap height, `watermarkCorner`, caps raised to **64 layers/scene**, **24 overlays**, **12 clips**, and **2 s** minimum duration for lint/stills/sheet/preview/`--draft` (paid exports stay 6 s).
  - **Lint, clips & credits:** `lint --strict` catches bar-chart label collisions, missing `file:` asset paths, mid-scene text swaps, dial-ring overlaps, and watermark collisions; fractional-bar hand-authored films preserve exact scene beats; `file:` clips auto-probe missing `width`/`height`/`duration` via `ffprobe`; `5am credits` / `5am keys list` keep whole-number `*_credits` fields and add `*_credits_exact` / `summary_exact` when fractional; `motion render --dry-run` prints the full bucket breakdown (`totalCredits`, `allowanceCredits`, `purchasedCredits`, `lifetimeCredits`, `maxSingleChargeCredits`, `canAfford`).
- **From CLI v1.9.0 (Studio Cinema Aesthetics):**
  - **2D Cinema Primitives & Materials:** cubic-Bezier `connector` layer (socket ports, draw-on, traveling data pulses), `scene.atmosphere` (`aurora`, `perspective-grid`, `contours`, `paper`), `effects.bloom` (2D quarter-res bright-pass bloom) & `effects.grade`, `hudStyle: "editorial"` (4-corner registration brackets + chapter index), physics spring eases (`springSnappy`, `springSmooth`, `springBouncy`, `springGentle`, also on `camera.focus[].ease`), `shadow`, optical `blur`, `blendMode`, `fillGradient`, frosted-glass `backdropBlur` on `shape` & `text.box` (+ `borderColor`/`borderWidth`), `mask-up`/`mask-down` reveals, `highlight.style: "pill"`, palette-aware `text.syntax` code highlighting, calligraphic `note` write-on, and true solid `mesh` primitives (`sphere`/`torus`/`cone`/`cylinder`).
  - **Three.js / WebGL2 Studio Cinema Rig & 3D Gaussian Splatting (`@sparkjsdev/spark`):** declarative `webgl.scene` gains `environment: "studio"`, `bloom`, `shadows`, `toneMapping: "none"|"aces"`, `toneMappingExposure`, `torus`/`cone`/`icosahedron`/`tube`/Gaussian `particles`, PBR `transmission`/`clearcoat`/`emissive`/`doubleSide`, `.glb`/`.gltf`/`.obj` models, plus full 3D Gaussian Splatting (`kind: "splat"`, `.spz`/`.ply`/`.splat`/`.ksplat`/`.sog`/`.rad`, GPU Dyno `splatEffect` reveals `fade`/`magic`/`spread`/`unroll`/`twister`/`rain`/`dissolve`, `splatProgress`, `recolor`, `maxSh`, `splatSortPrecision`, `splatBlurAmount`, and animatable DoF `splatFocalDistance`/`splatApertureAngle` via lazy-loaded `motion/spark-stage.js` with deterministic per-subframe sorting). Custom `.mjs` scripts receive `info.addons` (`EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass`, `RoomEnvironment`, `Line2`, `LineGeometry`, `LineMaterial`, `RoundedBoxGeometry`, `GLTFLoader`, `OBJLoader`), `assets` (3D models and splat captures only, seen by their own layer's script), `info.studio` helpers (`applyEnvironment`, `setToneMapping`, `createBloomComposer`, `fresnelMaterial`, `glassMaterial`, `wireframeRevealMaterial`, GLSL Gaussian `particleField`, `glowLine`, `easeCamera`, `createSparkRenderer`, `updateSpark`, `loadSplat`, `splatRevealModifier`, `proceduralSplat`, `loadSpark`), `info.spark`, and `info.loadAssetBytes` (preloading `webgl.assets: ["file:capture.spz"]`), with ANGLE Metal GPU acceleration on macOS (override via `FIVEAM_WEBGL_SWIFTSHADER=1`) and live WebGL preview in `5am motion preview` and Web Studio.
  - From CLI v1.9.0, `5am motion explain` checks the selected renderer before model work for a render. Run `5am motion doctor` to troubleshoot. For a custom checkout, set `MOTION_SKIA_CANVAS` to the absolute path of the `package.json` where you installed `@napi-rs/canvas`.
  - From CLI v1.9.0, `5am motion explain --max-repair-rounds 1` allows one model repair per chapter after the initial generation. Visual and semantic checks share that limit. Set it to `0` to disable repairs. For quiet dialogue, a boost requires matching source audio and applies only where the approved beat and the visible video layer overlap.
  - From CLI v1.9.0, a required 3D stage needs a renderable payload (`scene` or
    `script`, not an empty stub, bare top-level `splat`, or dropped overlay `group`)
    and a visibly active interval (positive clamped `scale`, eased `opacity > 0.002`)
    matching the Motion Studio engine. Check animated opacity and scale when diagnosing
    `missing_required_3d_stage`. Custom script injection replaces nested declarative
    stages inside groups, PR H resumes preserve persisted Visual QA reports, and with
    `--webgl off`, cached chapters containing WebGL layers regenerate even if hidden.
  - **`motion explain` Upgrades:** fail-closed `.gitignore` directory scanning (skipping affected subtrees with a warning when an applicable `.gitignore` is unreadable or exceeds 1 MiB) and strict companion splat manifest verification (requiring both matching byte count and `output_sha256`, falling back from `.splat.json` to `.manifest.json`), role-bound and media-scoped `BoundFact` numeric (preserving explicit `0` values, unit-/sign-/media-scoped grounding across seconds/ms/`min`/`mins`/`minutes`/hours on on-screen copy and data tables so duration phrases never authorize unrelated bare metrics, stable ID remapping across evidence merges) + bilingual (English/Persian) directional causality verification, pre-render narration duration budgeting on fresh/`--revise` runs (non-protected narrator beats only, preserving word budgets, language, unit/role-verified bound facts, and fresh source audits), forced-aligned narrator captions (`--align-words stt|proportional`, approved script wording with STT word timestamps, 15% WER + unit/role-aware bound-fact checks catching ms/`min`/`mins`/hr/non-duration shifts) + preserved-dialogue (`clip_audio_mode: "keep"` only) guarded sidecar (`.captions.en.json`, `.captions.json`, `.transcript.json`, honoring current `.gitignore` with `explicit_input` provenance, fail-closed non-regular-file guards on sidecars/`.gitignore`/companion manifests, and preserving uncropped authored text) / `caption_override` subtitle projection with media-scoped final caption fact verification, deterministic MotionDoc semantic linting (style-token hygiene, empty-scene title cards, renderer-accurate normalized beat-clock/transition/keyframe/oscillator cut-phase sync, scene-ID & beat-window media-scoped bound-fact parity, and `scene_overcrowded` simultaneous visible text-layer caps of 4 on requested/rendered 3D chapters including nested groups/overlays or 5 on 2D chapters with minimalist headline/open-space brief guidance, active 3D stage preservation across repair and all resume paths (`missing_required_3d_stage`), and recursive `--webgl off` stripping across groups/overlays/aliases), deterministic pixel-telemetry smoke assertions on 3D WebGL scripts (coverage, bloom clipping, temporal motion delta), art-direction visual QA (`visual_hierarchy`, `depth_and_lighting`, `scene_variety`, `anti_slop`), and automatic domain bridges for `.spz`/`.ply`/`.splat`/`.ksplat`/`.sog`/`.rad` 3D Gaussian Splats (with header inspection), `.glb`/`.gltf`/`.obj` 3D models, `.csv`/`.tsv` tables, and audio energy envelopes.
- **Overwriting:** `generate`, `revise -o`, `stills`, `sheet` and `render`
  refuse an existing file unless `--overwrite` (`revise --in-place` replaces
  its film by design).
- **`fixes > 0`** after `generate` is worth a `revise` that names the issues; the
  film still renders.
- **Never render twice to recover a failure.** `render` loads every font and photo
  before charging (a refusal at that point renders nothing). If the final charge
  is refused, the file is kept for 24 hours and the error names
  `5am motion finalize <requestId>`: run that after the user buys credits. A
  second `render` is a second export.
- **Never kill a render.** Every render reserves its export before the first
  frame and pays after the last; an account may hold 10 unpaid reservations.
  Ctrl-C (SIGINT) or SIGTERM stops a render and releases its reservation, but a
  killed process (SIGKILL, a command timeout that kills, a VM restart) keeps it
  for 24 hours. Give renders time to finish (about a minute or two each; run a
  long batch in the background and check on it) rather than a short timeout.
  On `too_many_pending_exports` (429), the error says how many are held and when
  the oldest clears: run `5am motion finalize` to see this machine's,
  `5am motion finalize --unfinished` to release the stopped ones, and
  `finalize <requestId>` for a `rendered` one; never retry `render` in a loop.
- **Photos:** `--photo <file>` (JPEG, PNG, WebP, GIF, HEIC) or `--photo media:<id>`,
  up to 12. On `revise`, `--photo` REPLACES the film's photos. Local photos are
  stored as `file:<path relative to the film>`: keep them beside the film.
  Local photos are described with Gemini once (cached) unless `--no-describe`.
- **Video clips:** `--clip <file>` or `--clip media:<id>`, up to 12 (from CLI v1.8.102; 4 before), on `generate`
  and `revise` (where it REPLACES the film's clips). Local `file:` clips may omit `width`/`height`/`duration`
  (auto-probed via `ffprobe` from CLI v1.8.102). For more than 12 clips, `5am media concat` them into one file, cast it once and give each
  video layer its part with `in`/`out` (seconds into the joined file). Needs the server's video flag
  (`video clips in Motion films are not enabled on this server` otherwise). Skia
  reads clips through ffmpeg (ProRes and HEVC included); with `--engine chrome`,
  clips Chrome cannot decode get a cached ffmpeg proxy automatically.
- **Narration:** `narrate` writes `<film>.narration.wav` + `.narration.json` beside
  the film; lint, stills, sheet, preview and render use them (`--no-narration` to
  leave them out). Settle the film's length first: a take longer than the film is
  refused, never cut (about 45 to 65 words per 30 s). A new take means a new export
  hash. After `revise --in-place` the old take still plays: narrate again with
  `--overwrite` if the words changed.
- **Formats** 16:9, 9:16, 1:1; **duration** 6 to 90 s (ads: 60); `--fps` 60 or 30;
  `--resolution` 1080p or 1440p. With Skia, a 15-second 9:16 film (1080x1920) took
  42 to 54 s at 60 fps and 33 s at 30 fps on an Apple M1 Max with other work running
  (17 to 22 frames a second at 60 fps); allow longer on small machines.
- **Tokens:** `render` needs write scope; an AI character's token is refused for
  exports even with write scope.
- **Engine:** Skia by default; `--engine chrome` (or `FIVEAM_MOTION_ENGINE=chrome`) is
  the only alternative, a rollback. There is no `auto` (`unknown motion engine "auto":
  use skia or chrome`). Nothing falls back: on `Skia isn't installed: <reason>. Run
  \`5am update --runtime-only\` again, or render with --engine chrome.` run
  `5am update --runtime-only` (it prints the `skia` object: `installed`, `package`,
  or the `error` that stopped it, and exits non-zero when Skia could not be installed
  although the runtime was), then render again; nothing was charged.
- **Cloud workflow runs** have the runtime, Skia and every font preinstalled
  (`FIVEAM_MOTION_FONTS`); render there like anywhere else.
- **Not supported:** Ad Maker's unmarked export (every CLI render carries the
  "Made with 5AM.app" mark), sending a film to the web studio.

Full guide and sample films: https://5am.app/cli/docs/motion (and public repo diffs/examples: https://github.com/digvan/5am-cli/).

## Gemini from the CLI

```sh
5am ai ask --prompt "Which year did the Talk Python podcast start?" --search        # grounded in Google Search: text + sources[] {title,url,domain} + queries[]
5am ai ask --prompt-file question.txt --json [--search] [--system "Answer tersely."] [--model gemini-3.8-flash] [--thinking low|medium|high]   # one JSON value, parsed into `json`; --model takes any Gemini text model, e.g. gemini-4-hydrogen or gemini-helium
```

One question, one answer, on the user's saved Gemini key or their AI credits (a credits refusal is category `credits`, exit 3). With `--search` the answer is grounded and the pages it rests on come back as `sources[]`; `grounded` says whether a search informed the answer: Google cited pages, or ran its searches step by step and fed the results into the model's context (such answers, and every JSON answer, carry no citations; the CLI tells by counting the prompt's own tokens, free). False: the model answered from memory, which a caller may trust less. With `--json` the first JSON value in the answer is returned parsed (refused when there is none). `--thinking` sets a Gemini 3 thinking level; Gemini 4 models (`gemini-4-hydrogen`) take low, medium or high, and `--thinking minimal` is refused for them before the call (from CLI v1.8.97). `gemini-helium`, also Gemini 4, does take `minimal`. A grounded run comes back from Google with no candidate at all now and then (after a minute or more of searching): the CLI tries once more, thinking less, and when that is empty too the error names what came back (`FIVEAM_AI_DEBUG=1` prints the raw responses). Programs that need grounded research can call `5am ai ask --search --json` and verify the returned sources before acting.

## Pipeline: `5am pipeline`

The sales pipeline an AI character (the Sales Director by default) keeps for
its owner: items (prospects), contacts, append-only activities and the
**outreach approval queue**. The character stages email DRAFTS; the owner
approves them and sends from their own mailbox; nothing is sent by the
platform. These commands READ the pipeline and drive the approval loop. Writes
to items, contacts and activities stay with the character's skills
(`5am characters skills execute <id> pipeline_upsert --input '{...}'`), which
`5am outreach prepare` does for you.

```sh
5am pipeline items list                              # {items, stages}; complete (cap 2,000); --pretty: a table
5am pipeline items list --stage researched --search acme
5am pipeline items list --csv prospects.csv          # one row per item with its primary contact
5am pipeline items get <itemId>                      # + contacts, activities, outreach_drafts
5am pipeline outreach list --status staged           # staged | approved | sending | rejected | sent; one page (--limit, next_cursor)
5am pipeline outreach list --status sent --all       # every page; --csv drafts.csv writes them; --pretty: a table
5am pipeline outreach list --batch oct_week_1        # exactly the batch's drafts, every status (or --ids a,b,...)
5am pipeline outreach edit <draftId> --subject "..." --body-file message.txt   # staged, or approved (stays approved); never sending/sent
5am pipeline outreach approve <draftId>
5am pipeline outreach unapprove <draftId>            # approved -> staged, so the owner can edit and approve again
5am pipeline outreach reject <draftId> --note "too long"                        # the character reads the note
5am pipeline outreach mark-sent <draftId>            # after YOU sent it from your mailbox (or found a sending one in Gmail's Sent folder)
5am pipeline outreach mark-sent <draftId> --sent-at 2026-10-10T14:05:00Z   # a send made EARLIER, recorded now (time from Gmail's Sent folder)
5am pipeline outreach release <draftId>              # a sending draft that is NOT in Gmail's Sent folder: back to approved
```

**Bulk review.** `approve`, `unapprove`, `reject` and `mark-sent` accept multiple
IDs, `--batch <slug>`, or `--ids-file <file>` (one source); `--ids-file -` reads
stdin. The drafts' statuses are read first, and only drafts in the move's
source status move (approve: staged; unapprove: approved; reject: staged or
approved; mark-sent: approved or sending). The rest land in `skipped`
(`{id, status, reason}`), never as failures, and so does a 409
`recipient_suppressed` (the person opted out or bounced; `code`, `reason`) or
`item_closed`. Prints `{dry_run, results, skipped, failed}`; exits non-zero
only when `failed > 0`, so re-running a half-done batch is safe. `--dry-run`
shows what would move and what would be skipped, changing nothing. `mark-sent`
only records a send that already happened.

```sh
5am pipeline outreach approve --batch oct_week_1 --dry-run
5am pipeline outreach approve <id1> <id2>
5am pipeline outreach reject --ids-file drafts.txt --note "Revise the opening"
5am pipeline outreach mark-sent --ids-file - < sent-drafts.txt
```

- Rows are keyed `id`; the skills call the same thing `item_id` / `contact_id` /
  `draft_id`. An item is open while `closed_at` is null; stage names are the
  character's own vocabulary (`stages` lists them in order).
- A draft moves `staged → approved → sent` or `staged → rejected`;
  `5am outreach send` holds it in `sending` across its Gmail attempt
  (`approved → sending → sent`, back to approved, or `rejected` with the
  `review_note` "Gmail refused the message: <reply>" when Gmail refused it for
  good). A token bound to an AI character may approve, reject or edit drafts
  another character wrote, never its own (403 `own_draft_review_not_allowed`),
  and cannot reserve, release, refuse or mark-sent at all (403
  `cli_token_not_allowed_here`): sending is the owner's. A wrong-state approve,
  reject or mark-sent answers **404** (exit 3), not 409: read the message;
  `release` answers 409 naming the status. `edit` works while staged or (the
  owner's token) approved, never once sending or sent, so the stored draft is
  exactly what was sent. Settle a `sending` draft only after
  the person looked in their Gmail Sent folder: never guess.
- **Recording an email that already went out** (sent by hand, or by you from
  the person's Gmail, before the pipeline knew), so duplicate protection and
  `--follow-up` know the prospect was emailed. No film, clip or contact sheet is
  involved: never use `5am outreach prepare` or `draft` for this (they render
  films). With the batch's character:

  ```sh
  5am characters skills execute <characterId> pipeline_query --input '{"mode":"get_item","name":"Acme Podcast"}'   # item_id, contacts[].contact_id, if it exists
  5am characters skills execute <characterId> pipeline_upsert --input '{"entity":"item","name":"Acme Podcast","website":"https://acme.example","contacts":[{"name":"Sam Lee","email":"sam@acme.example","is_primary":true}]}'   # only if it does not
  5am characters skills execute <characterId> stage_outreach --quiet-push \
    --input '{"item_id":"…","recipient_name":"Sam Lee","recipient_email":"sam@acme.example","subject":"<as sent>","body":"<as sent>"}'
  5am pipeline outreach approve <draftId>
  5am pipeline outreach mark-sent <draftId> --sent-at 2026-10-10T14:05:00Z   # the time in the Gmail Sent folder
  ```

  - The subject and body exactly as sent; the address the email actually went
    to (`recipient_email`, or `contact_id` when it was the contact on file):
    duplicate protection is per address.
  - `--quiet-push` skips the review notification a new draft sends the person;
    this one is already out. It is a flag, never a key in `--input`.
  - `--sent-at`: RFC 3339 with a zone (`Z` or `+02:00`); a bare date means noon
    that day. Not in the future, at most 365 days back (`invalid_sent_at`).
  - The draft keeps that time as `sent_at`, so a `--follow-up` counts its gap
    from the real send, and the item's activity shows the email on that day,
    "(recorded on <today>)". Duplicate protection goes by when it was
    RECORDED: an approved draft to that address written before the record
    never sends (`outreach send` closes it as rejected, "Not sent, to avoid a
    duplicate"). Tell the person if one was waiting.
  - `duplicate_draft` from `stage_outreach`: a staged draft to that address
    already waits on the item. Make it the record instead: `5am pipeline
    outreach edit <draftId> --subject "<as sent>" --body-file sent.txt`, then
    approve and `mark-sent --sent-at` it.
  - Approving here is a bookkeeping step, not a review: the words already left.
    Do it only for an email the person confirms went out.
- `--csv` writes `name,title,stage,website,notes,contact_name,contact_email,contact_role`,
  the file `5am outreach prepare --csv` reads (from CLI v1.8.95 it takes
  `contact_email` as the address); `--overwrite` to replace it.

## Clip outreach: `5am outreach`

One personalized Motion clip per prospect from a CSV, in that prospect's own
album with a **no-login page** (`https://5am.app/c/<token>`, the link to send),
an email draft per prospect staged in the Pipeline, a local review page, and
sending from the user's **own Gmail** after they approved each message. Six
steps on one batch folder (`~/.5am/outreach/<batch>/`); each resumes.
Walkthrough and reference for a person:
https://5am.app/cli/docs/outreach. The page's button is "Claim and publish this page":
the prospect signs up, becomes the page's second editor (`claimed_by`) and
publishes it under their name on their own Gemini access; the sender keeps
editing rights, and the outreach flow itself never publishes a page.

**Sender and templates.** Configure `outreach config set --sender-name --mailbox`
before new batches. The config is saved at `~/.5am/outreach/config.json` and binds
to the signed-in account; `config show --check-account` verifies it. `--mailbox`
is the expected Gmail address, separate from `outreach mail setup` credentials.
`config set --subject --body-file` saves templates (the body file is copied when
configured); `--follow-up-subject --follow-up-body-file` save a follow-up
batch's (`prepare --follow-up`); the first-message template is used for intro
and episode rows alike. Without them `draft` uses its built-in copy, chosen
per row: a row with a `line` (an episode title) gets the episode message ("For
your new episode of {{show}}" from CLI v1.8.99, "A teaser for your podcast:
{{show}}" before; from CLI v1.8.9, v1.8.8 gave it the intro), a row without
one the intro ("A short video for your show, {{name}}"), and in a follow-up
batch a row with a line gets the follow-up ("Another video, for {{line}}").
From v1.8.99 the built-in copy is short, with one ask (reply "yes") and the
clip link as its only link. `draft --dry-run` shows each row's choice
and its full text.
Email placeholders are `{{name}}`, `{{show}}`, `{{line}}`,
`{{clip_url}}` and `{{sender}}`; the body must contain `{{clip_url}}`.
`draft --subject`, `--body-file` and `--sender-name` override defaults for new
messages. Saved batch/row templates, text and sender survive retries. A legacy
batch without explicit or saved identity can fall back to the account profile;
use `draft --require-sender` in scripts to require configured or explicit identity.

**Preview and correct.** `draft --dry-run` shows sender, mailbox, subject, body,
clip URL, planned action and validation errors without saving, staging, notifying
or calling a model. It cannot run with `--personalize`. `--refresh-staged`
deliberately replaces existing staged text with current templates (drafts that
are not staged are left as they are and listed in `not_refreshed`); use `--only`
to bound the change. The owner must first return an approved draft with
`pipeline outreach unapprove <id>` (or **Return to review** in the local review
page), then edit and approve again. Unapprove clears the review decision and
can fail if the staged slot is occupied or the 100-draft queue is full. Approved
drafts can also be rejected. Sending/sent drafts cannot be unapproved or edited.
The send command validates and sends the freshly reserved server message.

**Select rows.** `prepare`, `clips`, `draft` and `send` accept
`--only slug,email@example.com`. Unknown selectors fail. Use the same selection
for `clips --dry-run` and the paid run. Prepare matches rows by stable `work_id`
or email across CSV reordering; the CSV validation and batch limits still apply.

**Per-row templates.** Add optional `template_file` paths to the CSV to mix
Motion designs in one batch. Use absolute paths; relative paths resolve from
the CLI's working directory. A blank cell uses the required `--template`
fallback. `prepare --require-row-templates` rejects any row missing that cell,
useful for scripts that assign every design explicitly. Each selected editable
row's template is validated before pipeline item mutations. Batch JSON and
prepare output retain `template_file`, `template_name` (filename stem) and
`template_hash` (SHA-256 of the source JSON, with surrounding whitespace trimmed).
The local review card shows the name and short hash. Completed rows keep their
original template attribution on retries. The CLI uses the choices in your CSV;
it does not randomize them or aggregate results by template. For analysis, join
the saved attribution to `5am outreach stats --batch <slug>` by prospect slug.

**Branding and manual edits.** The CSV's optional `brand_file` is a local JSON
path, containing `colors` (`background`, `text`, `accent`, optional `accent2`,
all `#RRGGBB`), `fonts` (`display`, `body`, Motion font IDs such as `inter`) and optional
`artwork` (`src`, `width`, `height`). Use absolute paths for local files. A Motion
image layer with `photo: "podcast-artwork"` displays that artwork. Colors/fonts
can be supplied without artwork. Prepare auto-fits text down to a floor of 28
for larger text; layers over 160 characters are held without truncation.
From CLI v1.8.8, film text that reads on neither brand color is set in black or
white, whichever reads, so contrast alone no longer makes a row `needs_fix`; and
an episode title too long for the film gets a shorter `display_line` on the film
(saved on the row in `batch.json`) while the email and the clip page keep the full title.
Prepare preserves hand-edited films and rechecks lint/contact sheets. If the
source also changed, reconcile the film or deliberately use `--regenerate
--only ...`. Rows with export checkpoints remain intact.

Reusable films should use palette tokens for graphics and omit text `color`
so the renderer chooses a contrasting foreground. A light sample brand is
`{"background":"#F5EEDC","text":"#172A28","accent":"#34806D","accent2":"#C56C45"}`
inside `colors`; fixed hex paint inside layers will not follow it. Motion's
`sound.style` (`minimal`, `pulse`, `house`, `ambient`) supplies synthesized
music and animation cues; `none` silences them. It does not excerpt podcast audio.

**Real clips from the episode (from CLI v1.8.99).** `prepare --real-clips`
gives a row with a `line` and a `feed_url` a clip of the episode itself (the
guest's or host's own words with captions, `--real-clip-seconds`, 30 by
default, 6 to 90) instead of the template's card, when the feed has the
episode (matched by title) with HTTPS audio. `motion podcast` makes it from a
`--real-clip-window` (15 minutes by default, 5 to 60; five minutes in on a long
episode), so a whole episode is never transcribed. `--real-clips-host-transcript`
(experimental) starts from the show's timed transcript when the feed has one;
quotes that do not line up with the audio mean a full transcription. Other rows keep the card;
`clip_fallback` says why (`no_feed`, `no_line`, `episode_not_in_feed`,
`feed_unreadable`, `no_https_audio`) and `clip_kind` is `real` or `card`.
Unlike the rest of prepare it spends Gemini access (about 450 to 490 credits
a clip, an estimate) and asks first: ask the person, then pass `--yes`. A
re-run keeps a real clip whose inputs did not change (never paying twice);
without the flag prepare keeps it too (for the same episode), and `--regenerate`
brings the card back. `clips` renders a real clip at the podcast clip price (100 credits).

**Recover and inspect.** After interruption, rerun `clips` to resume saved
exports/uploads and `draft` to stage rendered rows. Paid checkpoints cost no
new export credits; missing paid files or ambiguous receipts stop for inspection.
Never render the film separately to bypass recovery. Prepare/clips/draft share
a batch operation lock. `clips --progress-file clips.log` appends timestamped
progress; stdout stays JSON and warnings/progress stay on stderr. Use
`tail -f clips.log`, keeping `2>&1` out of JSON pipelines. `motion doctor` checks
that Skia (the render engine) loads, and reports whether Chrome launches, without an
export; Chrome is needed only with `--engine chrome` / `FIVEAM_MOTION_ENGINE=chrome`,
and then prepare/clips take `--browser` (else `CHROME_PATH` or discovery).
See the public [Clip Outreach reference](https://5am.app/cli/docs/outreach).

```sh
5am outreach config set --sender-name "Your name" --mailbox you@gmail.com --subject "For your new episode of {{show}}"
5am outreach config show --check-account
5am motion doctor                                    # checks Skia (and reports Chrome); no paid export
5am outreach mail setup --address you@gmail.com        # once: Gmail app password (2-step verification on)
FIVEAM_GMAIL_APP_PASSWORD='abcd efgh ijkl mnop' FIVEAM_DISABLE_KEYRING=1 5am outreach mail setup --address you@gmail.com   # no terminal (an agent): from the environment, or a piped line
5am outreach mail report --subject "Weekly digest" --body-file digest.md   # mails the file to YOURSELF (the stored address, nobody else): the self-report door for unattended programs
5am pipeline items list --csv prospects.csv            # or write the CSV by hand: name[,email,instagram,website,source_url,source_title,observation,inference,line,context,show,site,work_id,brand_file,template_file]
5am motion generate --brief "A 10 second hello for a photographer" --format 9:16 --duration 10 -o template.motion.json
# edit template.motion.json: put {{name}} (and optionally {{line}}) in the title or a text layer
5am outreach fill --template template.motion.json --name "Maya Chen" --line "Episode 41" -o maya.motion.json   # FREE, offline: one prospect's film exactly as prepare writes it (then motion lint / motion sheet)
5am outreach prepare --csv prospects.csv --template template.motion.json --batch oct_week_1 --character "Sales Director"
#   -> items created or matched, one film + contact sheet per prospect (FREE). Look at the sheets.
5am outreach prepare --csv prospects.csv --template template.motion.json --batch oct_week_1 --real-clips --yes   # from CLI v1.8.99: clips of the episodes themselves (spends Gemini access; ask first)
5am outreach clips --batch oct_week_1 --dry-run        # price + toolchain check
5am outreach clips --batch oct_week_1 --yes            # 20 AI credits each; album "Clip for <name>"; public link (headline = line, episode link = source_url); pipeline note
5am outreach clips --batch oct_week_1 --yes --page-text   # + Gemini writes each page's text ABOUT the episode from the context column (spends Gemini access; never publishes)
5am outreach draft --batch oct_week_1 --dry-run        # inspect sender, subject, body and clip before staging
5am outreach draft --batch oct_week_1                  # one staged draft per prospect, the link inside
5am outreach draft --batch oct_week_1 --only p01-maya --notice-only   # draft nothing: post the review card for those staged drafts
5am pipeline suppress add host@example.com --reason bounced   # never write to them again (rejects their staged/approved drafts)
5am outreach review --batch oct_week_1                 # a page on 127.0.0.1: watch, edit, Approve / Skip, Done
5am outreach review --batch oct_week_1 --no-wait       # no page: the drafts as JSON + the approve/reject commands; exits 0
5am outreach send --batch oct_week_1 --dry-run         # the exact messages
5am outreach send --batch oct_week_1 --yes             # from your Gmail; mark-sent on each
5am outreach stats --batch oct_week_1 --record         # views, opens, plays, shares, downloads, clicks, sign-ups per prospect (a sign-up = the prospect claimed the page)
5am outreach engaged --days 2 --csv engaged.csv        # from CLI v1.8.95: played (from v1.8.97: or watched) after the email, no sign-up yet; prepare it with --follow-up
```

| Command | Costs | Needs | Prints |
|---|---|---|---|
| `fill` | free, offline, no login | the motion runtime, Node 20+ | `film` (written), `notes` (text made smaller to fit), `requires`; a template whose `outreach.requires` lists `line` refuses an empty `--line` (an intro), as prepare does |
| `prepare` | free (Gemini is not called); `--real-clips` spends Gemini access on each new real clip | the motion runtime with Skia, Node 20+, ffmpeg (Chrome only with `--engine chrome`); a Premium plan and a character with `pipeline_query`, `pipeline_upsert`, `stage_outreach` | per prospect `status` prepared / needs_fix / failed / skipped_suppressed / skipped_closed, `sheet`, `display_line` (the shorter title the film shows when the full one did not fit), `set_aside`, `credits_needed`; with `--real-clips` per prospect `clip_kind` / `clip_fallback`, and `real_clips` (`real`, `card`, `fallback`, `planned`, `estimated_credits`) |
| `clips` | **20 AI credits per prospect** (a real clip: 100) | the same toolchain; a write-scope token | `rendered`, `failed` (a check: MP4 size, page on), `set_aside` (suppressed or closed: never priced or rendered), `credits_charged`, `pending_payment`, per prospect `public_url`, `gif`, `preview_url`, `album_id`, `media_id` |
| `draft` | free (`--personalize`: one Gemini chat per prospect) | the character | `drafted`, `held_no_email`, `failed` (a message check), `set_aside`, `deferred` + `deferred_reason: "draft_limit"` (left `rendered`: 100 drafts already await review), `draft_slots_free`, per prospect `draft_id`; `notice` (the review card posted into the character's chat for the selected rows' drafts still staged: `interaction_id`, `drafts`, or `error`, retried by the next `draft`; `--no-review-notice` skips it, `--notice-only` posts it and drafts nothing) |
| `review` | free | a person and a browser | blocks until Done; `approved`, `skipped` |
| `send` | free | the Gmail credential; **never in a workflow run** | `sent`, `failed` (not taken by Gmail; still approved, the next run retries), `skipped`, `uncertain`, `refused` (Gmail refused it for good; the draft is rejected, never retried), `stopped` (why the run ended early: Ctrl-C, a failed reservation), `messages[]` (each with `html` when the GIF part was added, `error` naming a failed check, Gmail's reply, or how to settle an uncertain one) |
| `stats` | free | | `views`, `opens`, `plays`, `shares`, `downloads`, `clicks`, `signups` per prospect |

Agent rules:

- **Look before paying.** `prepare` draws a free contact sheet per prospect;
  show them (or their paths) to the user before `clips`. `needs_fix` means a
  layout or input check still needs attention after fitting. Follow the row's
  remedy, edit the film and run `prepare` again. Text over 160 characters must
  be shortened (an episode title is shortened for the film by `prepare` itself:
  `display_line`; the email keeps the full one). Never render a `needs_fix` film by hand.
- **Set-aside rows are not failures.** `skipped_suppressed` (the address is on
  the suppression list) and `skipped_closed` (the pipeline item is closed or
  gone) cost nothing and get no draft; do not work around them. When a prospect
  bounces or says no, `5am pipeline suppress add <email> --reason bounced` (or
  `do_not_contact`). `deferred` rows in a `draft` result wait for draft slots:
  the person approves or rejects drafts, then `draft` runs again.
- **Never render twice.** `clips` resumes: a refused charge leaves the row
  `pending_finalize` and the next `clips` run PAYS for the kept render instead
  of rendering again. A second `motion render` is a second export.
- **The person approves and the person sends.** `draft` posts the batch into
  the character's chat with a review card and pushes the person's phone: tell
  them to review there (web or iOS), on the web Outreach tab, or with `review`.
  `review` is for a human at a browser (do not run it unattended; it blocks
  until Done). `send` sends only
  rows the person approved, refuses inside a workflow run, and stops on a
  refused Gmail sign-in. It reserves each draft in the pipeline before Gmail
  sees it, so overlapping runs never send one twice; a closed pipeline item is
  skipped.
- **An `uncertain` row is the person's call.** The connection broke after Gmail
  had the message, so it may have gone. Ask the person to look in their Gmail
  Sent folder, then run `5am pipeline outreach mark-sent <draftId>` (it is
  there) or `release <draftId>` (it is not) as `messages[].error` says. Never
  release one unchecked, and never resend it by hand: that is how a prospect
  gets the same email twice.
- **A `refused` row is closed.** Gmail refused that message for good (a bad
  address, a message it will not take); the draft is rejected in the pipeline
  with Gmail's reply as its note. Tell the person the reply; do not retry it.
- **Links are the only thing in the email.** Every draft carries the prospect's
  clip page once, with campaign labels (`utm_campaign` = the batch slug,
  `utm_content` = `p01`, never a name), and the opt-out sentence. `--personalize`
  output is kept only if it has that one link and nothing else.
- **At most 100 prospects per batch** (`--limit`). The CSV
  is validated and deduplicated; more rows than the limit is an error, not a cut.
- **A second touch needs `--follow-up`.** `prepare` refuses a prospect who was
  already emailed; with `--follow-up` it accepts them only once the last send is
  at least `--min-days-since-sent` days old (3 by default), for a new episode
  or a check-in. Never work around it with another name.
- **Follow up the people who watched** (from CLI v1.8.95). `5am outreach
  engaged [--days 2] [--csv file]` lists prospects whose latest email's clip
  was played after it went out (a play is a visitor starting the clip or
  turning its sound on; the muted autoplay, a mail scanner and the page's
  creator never count), with no sign-up and nothing written since; its
  CSV carries `nudge_of`. From CLI v1.8.97 a watch after the email counts
  too: about 10 s of the clip in a visible tab after the visitor touched the
  page, sound or not (rows add `watches`, `last_watched_at` and
  `last_engaged_at`). Add `feed_url` and `line` for a fresh clip and run
  `prepare --follow-up` on it: a `nudge_of` row gets the nudge copy.
  `prepare` refuses the file if a `nudge_of` names a draft that is not yours,
  was never sent, or went to another address than the row's email: fix or
  drop `nudge_of` on those rows (engaged's own rows always pass). Never tell
  the prospect they were seen watching.
- **An email sent outside a batch is recorded, never drafted again.** When the
  person (or you) emailed a prospect before the pipeline knew, record it with
  `mark-sent --sent-at` (Pipeline, "Recording an email that already went
  out"); then `prepare` treats them as emailed. Running `prepare` and `draft`
  for it renders a film nobody needs and stages a second message.
- **Every step verifies its output; read the `failed` rows.** `clips` checks the
  MP4 and that the page is on, `draft` refuses an unknown `{{placeholder}}` and a
  message without exactly one clip link, and `send` verifies the server draft's
  link and recipient against the batch: a skipped row's `error` says which check
  failed. Fix the cause (shorten a name, restore the link in review), do not
  resend by hand.
- **The email shows the clip.** `clips` makes a GIF of each clip's first seconds
  (`--no-gif` to skip) and `send` adds an HTML part with it linked to the page
  (`--no-html` for text only); the plain-text part is always the draft itself.
- **The film's sign-off is the show's card.** The gallery templates end on
  `{{show}}` (the show's name) and "LISTEN AT `{{site}}`": the CSV's `show`
  and `site` columns, else the name and the website's host; from CLI v1.8.99 an
  app link reads "LISTEN ON YOUTUBE" (Spotify, Apple Podcasts) and no site of
  the show's own reads "LISTEN WHEREVER YOU GET PODCASTS" (it was `5am.app`);
  the renderer's own "Made with 5AM.app" mark sits in the corner. The clip page's own address cannot be in the
  film: it exists only after the render is uploaded.
- **The page links back and can be written for you.** `clips` sets the page's
  headline (the CSV `line`), a one-line description and the link back to what
  the clip is about (`source_url`, titled by `source_title`, else `line`); the
  page shows "Listen to the episode: <title>". `--page-text` (or
  `5am media public-link draft <mediaId> --apply`) has Gemini write the
  headline, description and body ABOUT that episode or show from `context`
  (show notes), never about the clip; it spends the user's Gemini access and
  never publishes. A published page is indexable whatever its body; outreach
  pages are never published by this flow.

## API keys (third-party providers)

Stored encrypted server-side; used by `media generate` and the local generation skills.

```sh
5am keys list                          # redacted, plus gemini_access / ai_credits (below)
5am credits                            # the AI credit balance and the packs on sale
5am credits buy --pack <id> --no-wait --reason "…" # a payment link for the user (no sign-in needed to pay)
5am credits history --limit 50         # the ledger, newest first, each request grouped with its state
5am keys set gemini <KEY>              # → {"provider":"gemini","status":"updated","stored_locally":true}
5am keys set openai <KEY>
5am keys delete gemini --yes           # → {"provider":"gemini","status":"deleted"}
```

**No Gemini key is needed while the account has AI credits.** Every Gemini
call in the CLI (`media generate`, `describe`, `transcribe`, `clips`,
`highlight`, `smartcrop`, the collage music, `5am studio`, the local skills,
the eval judge) resolves access in this order: `GEMINI_API_KEY` in the
environment, then the key stored by `5am keys set gemini`, then the account:
its own key, or, when it has none, its AI credits, through a short-lived
credential the CLI renews by itself during long jobs (memory-only, never
printed). The account's own Gemini and OpenAI keys reach only your own login
or a token of yours with `write` scope: a read-scope token, an AI character's
token and a workflow run's token never get them (server side since
2026-11-14, every CLI version). Where one of those runs the CLI on an account
with its own key, set `GEMINI_API_KEY` in that environment (from CLI v1.8.97,
`OPENAI_API_KEY` too, read first by `--provider openai`): a key used there and
nowhere else. `5am keys set` is not a local setting: it replaces the key saved
in the account, for everything the person runs, needs write scope, and then
keeps a copy on this machine; never use it to work around a hidden key. AI
credits still work with a `write`-scope character or run token. `5am keys
list` reports the verdict:

```json
{"gemini_api_key":"","openai_api_key":"",
 "gemini_access":{"mode":"credits","source":"account"},
 "ai_credits":{"balance_micros":480000,"balance_credits":"480",
               "total_balance_micros":480000,"total_credits":"480",
               "allowance_micros":3000000,"allowance_credits":"3,000",
               "credit_micros":1000,"plan":"premium","period_key":"2026-09","period_end":"2026-10-01T00:00:00.000Z",
               "summary":"AI credits: 480 of 3,000 left (resets 2026-10-01)"}}
```

`mode` is `byok` | `credits` | `none`; on `none`, `reason` says why
(`cli_read_scope`: this CLI token has read scope, so it gets neither AI
credits nor the account's own key: use a token with write scope, or set
`GEMINI_API_KEY`; `cli_token_not_person`, from CLI v1.8.97: an AI character's
or a workflow run's token on an account with its own key, which it never
reads: set `GEMINI_API_KEY`, or use your own token. From CLI v1.8.97, when the
account hides its keys from the token, `keys list` also prints
`keys_hidden_reason` and `has_gemini_api_key` / `has_openai_api_key`;
`exhausted`: buy credits at https://5am.app/settings#ai-credits or set a
key; `paused`: credits are paused platform-wide, set a key or wait;
`credits_disabled`: set a key). Amounts are AI credits,
never dollars: the `*_micros` fields are the raw micro-dollars for scripts,
the `*_credits` fields the same amounts in credits (1 credit =
`credit_micros` micro-dollars, whole credits rounded down, thousands
grouped), and `summary` the line a person reads; `--pretty` prints that
line. A command that runs out of credits mid-way fails with category
`credits` (see "Operating principles") and "not enough AI credits: this needs
about 800 credits and you have 480 credits: buy credits with '5am credits
buy' …" (the need rounds up, the balance down) or, without the amounts, "your
AI credits are used up"; some models are BYOK-only and answer "this feature is
not available on AI credits".

**Buying credits.** `5am credits` prints the balance (`ai_credits`, the same
shape as above), the access verdict and the `packs` on sale (`id`, `credits`,
`price_usd`: the only dollars anywhere). `5am credits buy` makes a **payment
link** (`https://5am.app/pay#…`) for one pack (`--pack ai_pack_20` or
`--pack 20000`; default the smallest). The user opens it on any device and
pays **without signing in** (a card, or a wallet where offered); it lasts 30
minutes (`--valid-for` up to `24h`) and the credits always go to this account.
Nobody is charged until someone pays on that page.

Reading `5am credits`: every `*_micros` field is the raw ledger amount and its
`*_credits` twin the backwards-compatible rounded display string (`ai_credits.credit_micros`
micros per credit, 1000 today; `"less than 1 credit"` when strictly between 0 and 1);
from CLI v1.8.102, whenever a field is fractional, an additive `*_credits_exact` twin
(`balance_credits_exact`, `total_credits_exact`, `allowance_credits_exact`,
`overdrawn_credits_exact`, `held_credits_exact`, `used_credits_exact`) and
`ai_credits.summary_exact` are also emitted with exact decimals (omitted when the
value is already a whole number); `held_*` is what calls in flight have reserved and
`used_*` what this period has spent (see "Where the credits went").
`purchased_total_micros` only grows with a purchase: it is the baseline
`credits wait --since` compares against. `agent_payments` (with its `how`
walkthrough, about 800 characters) appears only when the server takes Link
payment tokens (`FEATURE_AGENT_PAYMENTS` on and its Stripe profile readable);
it is written for agents that pay with a Link token (below), and any other
agent can ignore it.

**Agents (including ones on their own computer, like Muse):**
1. Only when the user asks to buy credits, or agrees after a credits stop: say
   which pack and price (from `5am credits`) and get a yes.
2. `5am credits buy --pack <id> --no-wait --reason "<why>"` prints
   `{"status":"awaiting_payment","id":…,"url":…,"expires_at":…,"pack":{…},"purchased_total_micros":…}`.
   `--reason` (up to 140 characters) shows on the pay page: say what the
   credits are for and how many are needed ("To export your edit: 50 credits,
   you have 12"). Put it in single quotes: in double quotes a shell turns
   "$6.99" into ".99". If the user reads your messages later rather than now, add
   `--valid-for 24h`. **Send `url` to the user**; never open or pay it yourself.
3. `5am credits wait --link <id>` follows that link (35 min by default) and
   prints `"opened":true` once the user loaded the page and a `status`:
   - `added`: with `added_credits` and the new balance;
   - `review`: paid, and the bank or Stripe is checking it; the credits come
     once it is approved;
   - `rejected`, `refunded` or `disputed`: no credits;
   - `expired`: nothing was charged;
   - `not_received`: the wait ended first; the link may still be paid.

   Tell the user what happened. Never run `credits buy` again to wait: that
   makes a second link. Then continue the work that stopped. (`--since
   <purchased_total_micros>` waits on the balance instead, for a server too
   old to report a link.)

At a terminal with a person present, plain `5am credits buy --pack <id>` does
both: it opens the link in their browser and waits.

**Agents connected to the user's Link wallet** (Stripe's "Link's wallet for
agents") can pay without sending a link, when `5am credits` prints an
`agent_payments` block (no block: send a payment link instead).

Its `how` field has these steps with the values filled in:

1. The user signs in to Link once: `npx @stripe/link-cli auth login`.
2. Create a spend request for the pack's exact `amount` (cents) and
   `currency`, to the `stripe_profile` it names: `npx @stripe/link-cli
   spend-request create --credential-type shared_payment_token --network-id
   <stripe_profile> --amount <amount> --currency usd --context "<at least 100
   characters: what the credits are for and why>" --request-approval`. Leave
   out `--merchant-name` and `--merchant-url` (Link refuses them for this
   token). Against a test-mode server (`profile_test_…`), add `--test`.
3. The user approves it in the Link app, within 30 minutes.
4. `npx @stripe/link-cli spend-request retrieve <lsrq_ id> --include
   shared_payment_token --format json` returns the token at
   `shared_payment_token.id` (retry while it is `null`). Keep it out of your
   messages to the user.
5. `5am credits buy --pack <id> --spt <spt_…>` charges it and waits for the
   credits (`--no-wait` returns a `payment_id` for `5am credits wait --payment
   <id>`). A token pays once, and `--spt` takes no `--reason` (the context
   says why).

A card that needs 3-D Secure answers `spt_needs_cardholder`: send a payment
link instead. A card its bank refuses answers `card_declined` with the bank's
decline code (`card_not_supported`: some cards refuse agent payments); nothing
is charged, and the error's `hint` gives the way round: a new spend request
with another card in Link (`--payment-method-id`), or a payment link. Ask the
user before spending, as for a link.

**Asking the owner** (`--ask-owner`, and always in a workflow run or with an AI
character's token, which have no person to pay a link):

- `5am credits buy --ask-owner --reason "<why>"` posts a card in the account
  owner's **5AM Comms** chat, with a push to their phone. There they approve
  (and buy the pack, on the web or in the app) or decline.
- It prints `{"status":"awaiting_approval","request_id":…}` and waits (30
  minutes by default; `--no-wait` returns at once), ending on `added`,
  `declined` or `expired`. `5am credits wait --request <id>` waits later.
- Asking again from the same token returns the same request.
- A workflow run that stops for credits asks by itself, once: the error's hint
  names the request. A program that wants to continue runs `5am credits wait
  --request <id> --timeout 15m`, then retries the command; otherwise it exits
  and the owner can run it again.

Purchased credits never expire.

**Where the credits went.** `5am credits` also prints `used_credits` (what
this period's allowance has spent) and `held_credits` (what requests in flight
have reserved from it right now). Each Gemini call first holds its worst case,
and an open hold counts against the balance until the call settles at what it
really cost; a hold nobody settles is charged in full after 12 minutes. So a balance that looks low while a job runs may be
holds. `5am credits history [--limit 1..100] [--cursor C | --all]` lists the
ledger newest first: `entries[]` (`reason`, `credits` exact and signed,
`delta_micros`, `request_id`, `endpoint`, `model`, `price_version`,
`created_at`), `next_cursor` (null at the end), `by_request` (keyed on
`request_id`: `state` is `open` = held, not settled; `settled` = released and
charged; `expired` = the reaper charged the full hold, `price_version`
`reaper`; `refunded` = a refund row, such as a late settle after an expiry;
with `held_credits`, `charged_credits`, `refunded_credits`, `net_credits`) and
`totals` (`by_reason`, `by_endpoint`, `by_state`, `open_held_credits`) for the
rows returned. A clip's export fee (`outreach clips`, `motion render`, an edit
export) is ONE `use` row whose `request_id` is the export id, which an outreach
batch's batch.json keeps per prospect as `request_id`: match them to account
for a batch's spend. Never dollars, as everywhere.

## AI Characters

Characters are server-side AI personas with their own scoped CLI token, optional skills, and optional webhooks.

### Inspect

```sh
5am characters list
5am characters get <characterId>
```

### Create

```sh
# Minimal — auto-mints a CLI token at scopes=read.
# The plaintext token is on the response under `cli_token`; surface it once
# to the user since the server keeps only the hash.
5am characters create --name "Pico"

# Skip auto-mint — character starts tokenless. Mint later via web Settings
# tab. Use this for scripts that don't need to drive the character via CLI.
5am characters create --name "Pico" --no-token

# Full profile
5am characters create \
  --name "Pico" \
  --type hybrid \
  --communication-style "friendly and concise" \
  --expertise "photography,travel" \
  --values "honesty,curiosity" \
  --goals "help me organize my photo library" \
  --skills get_album_images,fetch_media \
  --scopes read,write \
  --ai-model gemini-3-flash-preview

# Load a long system prompt from a .md or .txt file (max 256 KB).
# Mutually exclusive with --system-instruction.
5am characters create --name "Pico" --system-instruction-file ./prompts/pico.md

# From a JSON template (flags layer on top, override fields)
5am characters create --from-file ./pico.json --name "Pico v2"
```

### Update / delete

Updates are **partial** — only flags you pass are sent.

```sh
5am characters update <characterId> --communication-style "warmer, more playful"
5am characters update <characterId> --skills get_album_images,fetch_media,generate_image --scopes read,write
5am characters update <characterId> --active false        # kill switch (see gotchas)
5am characters update <characterId> --memory-enabled false

# Replace system_instruction from a .md or .txt file (same flag as create).
5am characters update <characterId> --system-instruction-file ./prompts/pico-v2.md

5am characters delete <characterId> --yes                 # admin scope (403 insufficient_scope otherwise); cascades to token, webhooks, interactions, memory
```

Important nuances:

- `--skills` enables skills with **default config**. For per-skill config overrides, use `--from-file` with the full JSON body.
- `--scopes` updates the per-character CLI token's scopes **in place** — no rotation, no new plaintext.
- **Your own login or token only.** `create`, `update` and `webhooks create|update|delete|listen` refuse an AI character's token (even its own) and a workflow run's token with `403 cli_token_not_allowed_here`, a real denial rather than an expired session: a character cannot widen its own scopes, skills or albums, or rewrite its instructions or memory.
- **`--scopes` never goes above your own token's.** With a personal token, `create --scopes` and `update --scopes` may give the character's token only scopes your token holds: asking for `admin` from a read-and-write token is `403 insufficient_scope (required scope: admin)` and nothing is created or changed. Signed in on the web there is no such limit.
- `--active false` deactivates the character's CLI token at lookup time. Outstanding 15-min CLI JWTs continue working until expiry.
- **`--no-token` is `create`-only.** By default `create` mints a CLI token and returns the plaintext **exactly once** under `cli_token` on the response. Capture it from the JSON before any further processing — it cannot be retrieved later, only rotated.
- **`--system-instruction-file`** (create + update) accepts only `.md` and `.txt` (case-insensitive). Capped at 256 KB. Cannot be combined with `--system-instruction` — passing both errors out before any network call.

### Scheduled tasks (`characters tasks`)

Daily autonomous runs: the saved prompt runs once a day (02:30 UTC) through the
SAME chat pipeline as an interactive message (skills, memory, webhooks), until
cancelled or the end date passes. Runs land in the chat thread; the owner is
notified per run and gets a recap when the task expires.

```sh
5am characters tasks create <characterId> --prompt "Post a morning haiku"   # paid plan
5am characters tasks create <characterId> --prompt "…" --start-date 2026-09-01 \
  --end-date 2026-09-30 --session <playgroundSessionId> --budget-tokens 20000
5am characters tasks list <characterId>                                     # JSON array
5am characters tasks update <characterId> <taskId> --end-date 2026-10-15    # partial update
5am characters tasks update <characterId> <taskId> --clear-end-date         # three-state: clear
5am characters tasks cancel <characterId> <taskId>   # admin scope; any plan; row kept
```

Dates are UTC calendar days (YYYY-MM-DD; end date inclusive). On update,
`--end-date`/`--start-date`/`--session`/`--budget-tokens` each have a
`--clear-*` twin (set XOR clear). Create/update are paid-gated (402
`paid_plan_required` on a free plan); cancel needs an admin-scope token.
Resume a cancelled task with `--status active`.

### Notices from your agent (`characters notice`, from CLI v1.8.98)

Post an answer card into one of the owner's character chats: the title, the
markdown text, then (optional) an HTML report in the chat's sandboxed preview.
Labelled "From your agent" (or "From <source>"). Shows on web, iOS and
Android, arrives live, counts as unread; never reaches the character's model
history or memory. Use it to hand the owner a finished answer or report where
they already read their characters.

```sh
5am characters notice <characterId> --title "Nightly check" --text-file ./answer.md
5am characters notice <characterId> --title "Weekly growth report" --text-file ./summary.md \
  --html-file ./report.html --source crew --key growth-2026-W46 --json   # {"interaction_id": "...", "replayed": false}
echo "All green." | 5am characters notice <characterId> --title "Deploy done" --text-file -
```

- **Self-contained reports**: the HTML runs in the chat's sandbox: scripts from the preview's CDN allowlist (cdnjs, jsDelivr, unpkg, ...) load, images only as `data:` URLs (no remote images), markdown images in the text show as links, and code fences in the text (```html too) show as code, never run: put anything that should render in `--html-file`. Put a chart's data in the page itself.
- **Limits**: `--title` 1 to 120 characters, the text 1 to 8000, `--html-file` at most 262144 bytes (refused before sending), `--source` at most 40, `--key` at most 200. 60 notices an hour per account (HTTP 429 says how many minutes to wait).
- **`--key` makes a retry safe**: the same key to the same character answers the notice already posted (`replayed: true`, HTTP 200) and writes nothing.
- **Your own token with write scope only** (or a signed-in session). A character's token, a workflow run's token and a read-only token get `403 cli_token_not_allowed_here`, a real denial. The character must be the caller's (404 otherwise).
- No MCP tool: call the command.

### Chat

Two modes: one-shot (message as arg) or REPL (no message arg, reads stdin).

```sh
# One-shot
5am characters chat <characterId> "what's on my schedule today?"

# REPL — empty line or Ctrl+D exits
5am characters chat <characterId>

# Persistent multi-turn context across runs
5am characters chat <characterId> "remember my dog is called Pico" --history /tmp/chat.json
5am characters chat <characterId> "what's my dog's name?"          --history /tmp/chat.json

# Local skills (file/command access) — prompts for approval by default
5am characters chat <characterId> "create a summary.txt of my recent work"

# Autonomous mode — bypass approval for non-destructive skills.
# Still prompts on: destructive commands (rm, dd, mkfs, sudo rm, ...), and
# read_file/write_file paths outside the current working directory.
5am characters chat <characterId> "cleanup my logs" --auto-approve

# Fully unattended (only when the user has explicitly opted in to
# out-of-workspace access for this session):
5am characters chat <characterId> "..." --auto-approve --allow-outside-workspace

# Structured response (tool_calls, media_urls, tokens_used, interaction_id)
5am characters chat <characterId> "draw me a sunset" --json | jq .
```

Output behavior:

- **Default mode**: model text → stdout, tool-call/media-URL footers → stderr (clean piping).
- **`--json`**: full structured JSON → stdout, nothing on stderr.
- **`--history <path>`**: file rewritten on each turn (one-shot) or once on REPL exit.
- **`--no-save`**: disable history writing.

### Chat history (`characters history`, from CLI v1.8.111)

Read a character's recent server-side conversation, newest first, as JSON (without server-only `response_parts`). Requires read scope.

```sh
5am characters history <characterId>                                    # latest 50 chat turns
5am characters history <characterId> --limit 20 --offset 20 --include-notices
5am characters history <characterId> --limit 10 --pretty                # compact table
```

- `--limit`: maximum interactions to return (default `50`, range `1` to `200`; server caps at `200`).
- `--offset`: number of newest interactions to skip (default `0`, range `0` to `9007199254740991`; invalid or oversized values return exit `3` / HTTP `400`). Offset-based, not cursor-based: new turns arriving between requests can shift pages.
- `--include-notices`: include agent and platform notice cards (`interaction_type: "notice"`). Their `tool_calls` include full `render_html` payloads (up to 256 KB per agent notice).
- `--pretty`: compact table with ANSI/control characters stripped and previews truncated.
- A character-bound token reads only its own character's history (case-insensitive UUID match): requesting any other ID — including unknown or non-UUID IDs — returns `403 cli_token_not_allowed_here` first. `workflow_run` tokens with read scope may read it; `marketing_drafter` tokens are blocked.
- For other authorized callers, unknown, other-user, and non-UUID character IDs return `[]` (HTTP 200). Invalid CLI arguments exit `3` (`validation`).

### Evals — `5am characters eval <id> --suite tests.json`

Runs a fixed prompt set against a character and reports pass/fail per test.
JSON report on stdout (jq-friendly), summary line on stderr, exit `3` if
any test failed.

Three judge modes per test:

- `llm_judge` (default) — rubric sent to a Gemini judge (default
  `gemini-3.1-pro-preview`; override with `--judge-model` or the suite's `judge_model`). Use for open-ended / creative responses.
- `tool_calls` — deterministic. Empty list asserts **no** tool calls.
  `args_match` constraints: `equals`, `contains`, `regex`, `exists`.
- `expected_response` — text overlay: `equals` / `contains` / `regex`.
  ANDed with the chosen judge.

Use evals to guard regressions when:

- Editing a character's system_instruction
- Changing the enabled skills set
- Upgrading models

**From CLI v1.8.109**, tests run one at a time by default (`--concurrency 1`).
The server runs one chat per character at a time, so a higher
`--concurrency` only overlaps the judge calls; each test's
`--per-test-timeout` (default 120s) is then multiplied by the concurrency
to cover the wait for its turn. Every test starts from a fresh context:
no earlier conversation and no session memory (rolling
summaries, recalled conversations); the character's core memory stays. A test that
times out cancels its chat on the server. Result ordering in the JSON
report is stable: `.results[i]` always maps to `.tests[i]` in the suite,
so existing `jq` filters keep working regardless of worker scheduling.
Older CLIs ran 4 at a time and sent no history, so the server replayed
the character's recent conversation into each test.

Skill recipe:
bin/5am characters eval <characterId> --suite cli/examples/eval/smoke.json
bin/5am characters eval <characterId> --suite cli/examples/eval/smoke.json --concurrency 2   # overlaps the judge calls

### Semantic search — `5am media semantic-search` and the `library_search` skill

Same engine, two surfaces. Both run vector search over
`images.ai_description` (Gemini embeddings, 768d, `gemini-embedding-2`).

- **Direct CLI**: `5am media semantic-search <query> [--album <id>] [--limit N]`.
  Read-scoped, no character needed. Use this when the user wants results
  themselves; pipe to `jq`.
- **Skill (agent-driven)**: characters with `library_search` enabled call
  `library_search({query, album_id?, limit?})` mid-chat to find media by
  meaning, then talk about the matches. Use this when the user is
  conversing with a character that should browse their library.

Both paths return the same shape: `{matches: [{media_id, file_name,
ai_description, album_id, album_name, media_type, similarity}], total_count}`.

**Distinct from `5am media list --search <text>`** which is _lexical_
full-text — it matches literal tokens in filename / captions / EXIF text.
Pick by intent:

- "find IMG_kim.jpg" → `media list --search "kim"` (token match)
- "find sunset photos" → `media semantic-search "sunsets"` or the
  `library_search` skill (meaning match)

Prerequisite (semantic only): items must have an `ai_description`.
Backfill from the CLI — one command for both images and video/audio,
backend dispatches by media_type:

```sh
# Single item — sync for images, async for video/audio.
5am media generate-summary <mediaId>
5am media generate-summary <mediaId> --force   # overwrite (images only)

# Whole album — async. Submits the album for semantic-search indexing via
# the Gemini Batch API (images embedded multimodally at 50% of standard
# rate; video/audio missing a description always get a Go-service summary
# triggered as part of the same call — no flag needed).
5am albums generate-summary <albumId>
```

The whole-album response is `{batch_job_ids[], summaries_triggered,
summaries_failed, summary_errors?, estimated_cost_usd, nothing_to_do}`.
Embeddings land via a batch poller (minutes to hours), summaries via
`/api/video-webhook` — both async, so don't expect results immediately on the 202. Re-running on an album that's already fully indexed is a no-op and
returns `nothing_to_do: true` with empty `batch_job_ids` — that's expected,
not a failure; don't retry it as if something went wrong. A bad or
not-yours album id is a different story: it fails with exit 3 (`404
album_not_found`) or exit 2 (`403 forbidden`), not a silent success — so
branch on the exit code, and don't confuse a 404 with `nothing_to_do`. (The
single-item `5am media generate-summary` above is the only synchronous path,
and only for images.)

A `total_count == 0` result has two possible causes, and they need
different follow-ups:

- **Nothing indexed yet** — the items lack embeddings. Suggest
  `5am albums generate-summary <id>` and retry once it lands.
- **Nothing relevant** — the library is indexed but holds nothing close to
  the query. The endpoint applies a minimum-similarity floor (~0.6 cosine),
  so weak matches are dropped rather than returned with low scores. This is
  intentional: a search for "scuba diving" over a baking library correctly
  returns nothing instead of confidently-ranked irrelevant photos. Don't
  keep suggesting re-indexing in this case — the user simply may not have
  matching media.

The skill's audit row stores `{count, top_similarity}`, not the matches.

### `render_html` — sandboxed HTML output

Server-side skill (write scope). The model invokes it to produce HTML/CSS/JS
that renders in a sandboxed iframe in the web chat UI (CSP-locked, CDN
allowlist for Chart.js/D3/Plotly/jsdelivr/unpkg). Web chat: appears inline
above any text response. CLI: HTML written to a temp file, path printed to
stderr; pass `--render-html-open` to auto-launch the default browser, or
`--render-html-output <path>` to pin a specific file.

When suggesting prompts that benefit from `render_html`, hint at the kind of
output (chart, demo widget, interactive form). Don't try to inline the HTML
in stdout — `render_html` results don't appear in `resp.response`, only in
`resp.tool_calls[]`.

```sh
# Auto-open output:
5am characters chat <id> "draw a bar chart of [1,5,3,8,2]" --render-html-open
# Save to specific path:
5am characters chat <id> "..." --render-html-output ./chart.html
```

Audit row stores `{html_size, has_external_scripts, external_script_count}` —
not the raw HTML.

### Custom skills (user-defined)

Users can extend the local-skill catalog with JSON manifests in
`~/.5am/skills/<name>.json` (or `$FIVEAM_SKILLS_DIR`). Each manifest declares
`{name, description, input_schema, run|shell, timeout_seconds?,
max_output_bytes?}`. The CLI merges them with built-ins on every chat — the
model sees them as ordinary tools. Two execution modes:

- `run: ["cmd", "arg", "{{key}}"]` — argv form, `{{key}}` substituted from args
- `shell: "cmd \"$key\" | head"` — string passed to `$SHELL -c`, args via env

Two optional keys, for server-agent capabilities (`5am serve agent`):
`"stdin_json": true` hands the args to the program as one JSON object on
stdin (`{capability, command_id, agent, origin, args}`) instead of `{{key}}`
(run mode only, no placeholder allowed in `run`); `"allowed_character_ids":
["<uuid>", …]` makes the skill callable only from turns the owner started of
those characters (a chat message the owner sent, a scheduled task the owner
set; `null` or `[]` is refused), and never offered to `characters chat`.

Manage from the CLI:

```sh
5am skills list                          # built-ins + enabled custom (JSON)
5am skills list --all                    # include disabled
5am skills validate ./manifest.json      # static check before installing
5am skills disable <name> / enable <name>
```

When scripting against a user's environment, **do not assume the skill set is
exactly the built-ins** — a custom skill may be defined that the model can
call. `5am skills list --all | jq '.[] | select(.kind=="custom")'` reveals them.

### Local skills (run on the user's machine)

Provided by the CLI to characters in `chat`:

- `read_file` — read a local file. **Workspace-sandboxed** (see below).
- `write_file` — create/update a local file. **Workspace-sandboxed** (see below).
- `run_command` — execute shell command. Destructive ops prompt even under `--auto-approve`. Uses `$SHELL` → `sh` → `bash` on Unix, `cmd.exe` on Windows; override with `FIVEAM_SHELL=/path/to/shell`.
- `local_ffmpeg` — invoke local FFmpeg. **Args take an array of strings**, e.g. `{"args": ["-i", "my photo.jpg", "out.mp4"]}` — no shell parsing, so filenames with spaces/special characters work. The legacy single-string form is rejected with a hint.
- `local_generate_image` — render AI image, save locally. Accepts `provider` (`gemini`/`openai`) plus, on Gemini, `model` (the four Nano Banana models), `aspect_ratio`, `resolution`, `reference_images` (array of local paths), and `grounding`.
- `local_generate_video`: render AI video (`gemini-omni-1.2-flash`), save locally. Accepts `aspect_ratio`, `duration` (3 to 15 seconds, 8 default), `resolution`, `negative_prompt`; there is no model choice (a retired Veo `model` value is mapped to Omni). (Image inputs are CLI-only, not exposed to the skill.)
- `local_generate_music` — render AI music, save locally
- `local_generate_audio` — TTS, save locally

#### Workspace sandbox (read_file / write_file)

`read_file` and `write_file` are scoped to the CLI's current working directory by default. Symlinks are resolved before the check, so an in-workspace symlink pointing at `/etc` is treated as out-of-workspace.

- **Inside CWD**: silent under `--auto-approve`, prompted otherwise.
- **Outside CWD**: forces an interactive `[y/N]` prompt **even with `--auto-approve`**, showing the resolved path. Non-TTY scripts that try to read/write outside CWD will block.
- **Opt-out**: pass `--allow-outside-workspace` on `chat` (or set `FIVEAM_ALLOW_OUTSIDE_WORKSPACE=1`) to fall back to the normal `--auto-approve` rules. Use sparingly — it grants the character full read/write to the user's home directory.

When scripting, either run the CLI from the directory the character should operate in, or pass `--allow-outside-workspace` if the user has explicitly opted in.

#### Destructive-command detection

Any skill that ultimately shells out — `run_command`, `local_ffmpeg`, and **custom skills** (both `run` and `shell` modes) — is screened against a heuristic deny-list before execution. A match forces an interactive `[y/N]` prompt **even under `--auto-approve`**.

Detection covers:

- **Whole-token binaries**: `rm`, `rmdir`, `dd`, `mkfs.*`, `mkswap`, `fdisk`, `parted`, `sgdisk`, `wipefs`, `kill`, `pkill`, `killall`, `shred`, `wipe`, `truncate`, Windows `format`.
- **Privilege-elevation prefixes** (`sudo`, `doas`, `pkexec`) are stripped before matching, so `sudo rm -rf /` still trips on `rm`.
- **Substring patterns**: shell output redirection (`>`), block-device paths (`/dev/sd*`, `/dev/nvme*`, `/dev/disk*`, `/dev/hd*`), recursive permission rewrites (`chmod -R`, `chown -R`), fork-bomb prefix `:(){`.

For custom skills the screen checks what will actually execute: `run` (argv) mode expands `{{key}}` placeholders first, so a malicious arg can't hide behind a template; `shell` mode screens the command string itself (args arrive as env vars, and quoted expansions like `"$path"` can't become shell syntax). Note that `shell` mode **never** substitutes `{{key}}` at execution — a `{{key}}` left in a `shell` string reaches the shell as literal text; write `"$key"` instead.

The detector errs aggressive: false positives just mean an extra prompt; false negatives could mean silent data loss. When scripting unattended workflows that legitimately need destructive commands, the only escape is interactive approval — there is no flag to bypass destructive screening.

### Server-side skills

```sh
5am characters skills available                              # platform-wide catalog
5am characters skills tools <characterId>                    # this character's enabled tools (Gemini function-calling schemas)

5am characters skills execute <characterId> get_album_images \
  --input '{"album_id":"<albumId>","limit":5}'

5am characters skills execute <characterId> generate_image \
  --input-file prompt.json                                    # use '-' for stdin
```

**From CLI v1.8.109**, `5am characters chat` waits for each reply through short status requests. Keep the CLI running while it waits. Local tools still run on your machine with the same approval and workspace checks. After a tool returns, the CLI submits its result in a new round and continues waiting. Closing the CLI stops local work and polling. Server work already submitted can still finish. While a round runs, it also shows in that character's chat on the web and in the 5AM app, where Stop cancels it and the CLI reports the round cancelled. A round that only returns a local tool's result shows there as progress, without a message of yours. `characters eval` and `outreach draft --personalize` wait for their replies the same way. Local tools need a Gemini character: a character on an OpenAI model (`gpt-*`) can ask for a local tool, but never receives its result, so the loop does not work there.

**From CLI v1.8.109**, `characters skills execute` waits for background jobs by default and prints the skill's usual JSON result. Use `--async` to get a `job_id` immediately for `research_brand`, `generate_image`, `generate_motion_clip`, `produce_video_clip`, or `render_vedl_clip`. Other skills still run inline and reject `--async`.

```sh
5am characters skills execute <characterId> produce_video_clip --input-file plan.json --async
5am characters skills status <characterId> <jobId>
5am characters skills wait <characterId> <jobId>
```

Use the same write-scoped token to check or wait for a job. Before it waits, `execute` prints the job ID and the resume command to stderr (`Queued as job <jobId>. If this wait stops, run: 5am characters skills wait <characterId> <jobId>`). A wait ends after 35 minutes. If it is interrupted (Ctrl+C, a closed terminal, the 35 minutes), the job keeps running: resume with that `wait` command. Running `execute` again starts a new request and can incur another charge. A skill can finish by dispatching a render, so a result of `rendering` means the video is still being made. Paid video approval rules still apply.

**Videos by the Marketing Director** need three more things in the input of `generate_motion_clip`, `produce_video_clip` and `render_vedl_clip`. Other characters don't need them.

```json
{
  "brief": "Reel for our bakery. The sourdough sells out early: reserve a loaf the night before. CTA: Reserve tonight",
  "caption": "Reserve tonight, pick up at the side window.",
  "photo_ids": ["<mediaId>"],
  "business_name": "Hearth & Rye",
  "creative_plan": {
    "audience": "Neighbours who love good bread but arrive too late",
    "intention": "Reserve a loaf tonight",
    "subject": "Sourdough leaving the oven and handed over at the window",
    "lighting": "Warm oven glow against blue pre-dawn light",
    "audio": "Quiet acoustic guitar, no voiceover",
    "basis": "owner_answered"
  }
}
```

- `creative_plan`: every part is required, with at least 8 characters; anything past 400 is cut. `basis` says who decided: `owner_answered` or `owner_said_go_ahead`.
- `business_name`: the business the video is for. Required, except with a `custom_doc`. If it isn't the one in your saved Brand Kit, the kit is left out and the answer says so in `brand_note`.
- Music: `generate_motion_clip` and `produce_video_clip` make a free track from `creative_plan.audio`, so describe instruments, style and energy there. For your own track pass `music_media_id` (either skill; `music.media_id` also works in `produce_video_clip`). For silence write "No music" in `creative_plan.audio`, or pass `"sound": "none"`. If a track can't be made the video is still made, with simple built-in tones or, when it is a video edit, no music. The answer says what the video has in `music`.
- Media: at least one of your own photos or videos. That is `photo_ids` or `clip_ids` for `generate_motion_clip`, a library, generated or web page beat for `produce_video_clip`, and a photo or video in `sources` for `render_vedl_clip`. A `custom_doc` must list yours as `media:<mediaId>` and show it in a scene. It keeps at most 12 photos and 12 clips.
- Refusals come back as `success: false` with a `code`, before anything is made or charged: `creative_plan_required` (with the `missing` parts), `business_name_required`, `media_required`, `brief_too_long` (over 8,000 characters), `custom_doc_invalid` (your film can't be rendered; the message says why). `film_check_unavailable` means your `custom_doc` couldn't be checked just now: send the same call again in a minute. Retrying a post whose photos or videos you deleted answers 409 `media_deleted`: ask for a new clip. `monthly_budget_exceeded` means the marketing budget is used up; pictures made with `generate_image` count in it too.
- `style` (`generate_motion_clip`): `headline` (big words over photos), `cinematic` (full-frame shots, words between them; at least 8 seconds), `ask` (a question typed in a search bar, then the answer) or `quiet` (framed photos on plain paper). Leave it out and each clip gets the look you have used least recently. When yours doesn't fit, `style_note` says why. `produce_video_clip` takes its scenes from your beats, so it has no `style`.
- `generate_motion_clip`, and `produce_video_clip` when the whole video is a Motion film, compare every number and promise word ("never", "guaranteed") on screen and in the caption with what you gave: your `brief` when you run the skill yourself, your own messages when you ask in chat, and your saved brand profile and Brand Kit. If one is in none of them, the answer carries `needs_owner_check` and the clip waits for your review instead of posting by itself. A `custom_doc` is your own film: its words are not checked. Amounts must match with their unit: a "5" you mentioned does not cover "5%" or "5 dollars".

Insufficient scope returns a **structured denial in the response**, not an HTTP error — check the JSON, don't rely on exit code alone.

### Webhooks

Each character can have one or more webhook endpoints receiving `chat.completed` and `skill.executed` events. Every delivery carries `X-5am-Signature: sha256=<hex>` = `HMAC-SHA256(<timestamp>.<body>, <signing_secret>)`. The signing secret is the connection's `access_token`: get it via `webhooks list` or rotate with `rotate-secret`. `webhooks list` shows it to your own login, or a token of yours with `write` scope, only: with a read-scope token, an AI character's token or a workflow run's token it is `null`, with `access_token_hidden: true`, and so are the outbound auth's `token` and `header_value` in `connection_config.auth` (`auth_hidden: true`); the URL is only its origin (`url_hidden: true`) and `last_error` is only a code (`invalid_header`, `invalid_url`, `timeout`, `network`, `http_<status>`, or `error` for anything else, with `last_error_hidden: true`); a test's failure `reason` is the same code. Changing a webhook's URL or outbound auth clears its `last_error`. Saving a webhook read through that hidden view never replaces its stored credential or URL with the hidden values (a `null` value or the origin-only URL keeps what is stored); clear a credential explicitly with `webhooks update --auth none`. `webhooks test` with a character's or a run's token leaves out the receiver's reply (`response_body_hidden: true`).

```sh
# CRUD
5am characters webhooks list <characterId>
5am characters webhooks create <characterId> \
  --name "Slack relay" \
  --url https://example.com/hooks/5am \
  --events chat,skill                                  # values: chat, skill (comma-separated)

# Outbound auth (how the CLI identifies itself to the receiver)
5am characters webhooks create <characterId> \
  --name "Bearer auth" --url https://example.com/hooks/5am \
  --auth bearer --bearer-token "$TOKEN"

5am characters webhooks create <characterId> \
  --name "Header auth" --url https://example.com/hooks/5am \
  --auth header --header-name X-Webhook-Secret --header-value "$SECRET"

# Partial updates — only passed flags are sent
5am characters webhooks update <characterId> <connId> --active false
5am characters webhooks update <characterId> <connId> --events chat
5am characters webhooks update <characterId> <connId> --url https://new.example.com/hooks

# Test — POSTs a synthetic connection.test event, prints receiver status + signed timestamp + HMAC.
# Bypasses is_active and allowed_actions; does NOT bookkeep error_count.
5am characters webhooks test <characterId> <connId>

# Rotate signing secret — old secret stops verifying immediately. Update receiver BEFORE next real delivery.
5am characters webhooks rotate-secret <characterId> <connId>

5am characters webhooks delete <characterId> <connId> --yes
```

#### Local webhook listener (for development)

`webhooks listen` runs a local HTTP server, registers a temporary connection pointing at a public URL the user supplies (via ngrok / cloudflared / their own proxy — the CLI does not bundle a tunnel), verifies HMAC, and prints validated events. Deletes the connection on Ctrl+C.

```sh
# Terminal 1: expose port
ngrok http 4747

# Terminal 2: register webhook + stream events
5am characters webhooks listen <characterId> \
  --url https://abc-123.ngrok.app \
  --port 4747

# Pipe raw event JSON
5am characters webhooks listen <characterId> --url https://... --port 4747 --json | jq .

# Filter to one event family
5am characters webhooks listen <characterId> --url https://... --port 4747 --events skill

# Leave the connection registered on Ctrl+C (debugging)
5am characters webhooks listen <characterId> --url https://... --port 4747 --keep
```

Listener behavior:

- Verifies `X-5am-Signature`. Mismatched or stale (>5 min skew) → `401`.
- Connection name defaults to `5am-cli-listen-<pid>` — override with `--name`.
- `--port` is the local bind port. `--url` is the **public** URL the dispatcher POSTs to (must route to that local port via the user's tunnel).
- Path defaults to `/hook` — change with `--path`.

## Server agents & local datasets

Deploy the CLI on a server as an outbound agent so the user's AI characters can
answer live questions about that machine ("how many unique IPs hit us in the
last 24h?", "what was peak CPU overnight?"). Data stays in a local SQLite store
(`~/.5am/agent/data.db`, override `$FIVEAM_AGENT_DIR` or `--data-dir`); only query
results leave the box. The daemon dials OUT (HTTPS long-poll) — no inbound
port, works behind NAT. Full runbook: https://github.com/digvan/5am-cli/blob/main/docs/server-agent.md.

### Datasets (`5am data`)

Schema file: `{"fields": {"<name>": "string|number|timestamp", ...}, "time_field": "<field>"}`.
Names match `[a-z][a-z0-9_]{0,63}`. `time_field` optional but required for
`--since/--until`, `latest`, and `prune`. Timestamps accept RFC3339, unix s, unix ms.

```sh
# Ingest from a FILE — ALWAYS prefer this for files: keeps a byte-offset
# resume checkpoint (per dataset+file, committed atomically with the rows),
# so re-runs ingest only NEW lines. Detects rotation and truncation.
5am data ingest --dataset requests --schema requests.schema.json \
  --file /var/log/nginx/access.log --format combined

# --follow = keep tailing (tail -F semantics); run under systemd. Blocks.
5am data ingest --dataset requests --schema requests.schema.json \
  --file /var/log/nginx/access.log --format combined --follow

# --format combined parses nginx/apache access logs natively into
# ip/method/path/status/bytes/ts — declare the subset you want in the schema.
# Default format is jsonl (one JSON object per line; unknown keys ignored,
# missing fields become NULL).

# stdin works for one-shot pipes (NO checkpoint — do not cron `cat file |`):
journalctl -o json -u nginx | 5am data ingest --dataset njournal --schema j.schema.json

# Result JSON: {dataset, rows_ok, rows_rejected, first_errors[]} — bad rows
# are skipped and counted; --strict aborts on the first bad row instead.
# --replace REBUILDS the dataset (drops rows AND resets checkpoints).

# Query locally — the same engine the character's queries run through
5am data query --dataset requests --op count_distinct --field ip --since -24h
5am data query --dataset requests --op group_by --field path --limit 5
5am data query --dataset requests --op count --filter 'status:gte:500' --since -7d
5am data query --dataset sysmetrics --op stats --field cpu_pct --since -24h   # min/max/avg
5am data query --dataset sysmetrics --op latest                                # most recent row
5am data query --op list_datasets

# Ops: list_datasets | count | count_distinct | group_by | stats | latest.
# --filter 'field:op:value' repeatable; ops eq,ne,gt,gte,lt,lte,contains.
# stats needs a number field; latest/since/until need the dataset's time_field.

5am data list                                          # datasets + row counts + time coverage
5am data prune --dataset requests --keep-days 30       # retention (cron this)
```

### Agent daemon (`5am agent`, `5am serve agent`)

```sh
5am serve agent --name web-1        # the daemon: registers, long-polls, answers. Blocks.
5am agent list                      # registered agents + online flag (polled within 90s)
5am agent remove web-1 --yes        # revoke (daemon starts getting 404s; re-register to restore)
```

The daemon's queryable surface is EXACTLY: the built-in `dataset_query`
capability, plus the user's enabled custom-skill manifests (`~/.5am/skills/`,
see Local Skills above). Characters can never run arbitrary commands on the
box. Custom-skill invocations that trip the destructive screen (rm, dd, …)
are refused headlessly unless the daemon runs with `--allow-destructive`.
Each command carries a server-set `origin` (which character's turn asked:
`FIVEAM_COMMAND_ORIGIN_KIND`, `FIVEAM_COMMAND_CHARACTER_ID`,
`FIVEAM_COMMAND_TURN_SOURCE`, `FIVEAM_COMMAND_STARTED_BY` in the program's
environment), and a manifest with `allowed_character_ids` refuses every
origin but an owner-started turn of a listed character
(`capability_not_allowed`).

A READ-ONLY PAT is sufficient (all agent endpoints are read-scope by design) —
mint one for server deployments so a leaked token can't touch media.

### Wiring a character to it

Enable the `query_server` skill on a character (web Skills tab, or
`--skills query_server` at create). During chat the model sees the live agent
registry (names, online state, dataset schemas) injected into the tool
description and constructs structured queries; the agent executes them
locally and the answer resolves into the same chat turn (1–3s when online).
Offline/timeout produce explicit `agent_offline`/`agent_timeout` results —
the character reports the outage rather than inventing data.

## AI Playground (multi-character orchestration)

The Playground runs **sessions** where one **orchestrator** character coordinates a team of specialists to complete a task. Workflow: pick an orchestrator → create a session → submit a task → orchestration runs (with live progress on stderr) → final synthesized result lands on stdout as JSON.

**Paid plan required** for `sessions create`, `task`, and proposal/feedback writes — same gate as character chat/skills. Reads (`list`, `get`, `messages`, `orchestrators`) and `sessions delete` work on free plans so users keep control of their data.

### Inspect

```sh
5am playground orchestrators                        # characters with is_orchestrator=true
5am playground sessions list                        # all sessions (JSON)
5am playground sessions list --status active        # filter
5am playground sessions list --limit 50 --offset 0
5am playground sessions get <sessionId>             # full state: orchestrator, team, transcript
5am playground messages <sessionId>                 # transcript only (default 50, --limit/--offset)
```

### Create / delete sessions

```sh
5am playground sessions create \
  --name "Weekly newsletter" \
  --orchestrator <orchestratorId> \
  --team <id1>,<id2>                                # optional: pre-seed team

5am playground sessions delete <sessionId> --yes    # cleanup; works on free plan
```

### Submit a task (the headline command)

```sh
# Default: live progress to stderr (one line per orchestration event),
# final synthesized result JSON to stdout. Pipe stdout to jq.
5am playground task <sessionId> "Draft a newsletter from these URLs: https://..., https://..."

# Quiet — block on result, no progress stream.
5am playground task <sessionId> "..." --no-stream

# Capture result for downstream processing.
5am playground task <sessionId> "..." | jq '.result'

# Unattended: auto-approve proposals during orchestration. Caps new-character
# creation per task at --max-new-characters (default 3); excess proposals
# are auto-rejected. Multi-stage proposal flows are handled in-loop.
5am playground task <sessionId> "..." --auto-approve-proposals
5am playground task <sessionId> "..." --auto-approve-proposals --max-new-characters 5

# Bound the wait, or skip it entirely.
5am playground task <sessionId> "..." --wait-timeout 5m
5am playground task <sessionId> "..." --wait=false     # returns status:"accepted", no result
```

**Output shape.** The orchestration runs in the BACKGROUND — submitting only
queues it — so the command polls until the orchestrator's answer lands:

```json
{
  "status": "completed",
  "session_id": "b45f5737-...",
  "message_id": "b1b5ad00-...",
  "result": "[{\"name\": \"Sarah Jenkins\", \"company\": \"Apex Creative Agency\"}]"
}
```

`result` is the synthesis **as text**, so a prompt asking for JSON gives you a
string to parse — often fenced in ` ```json `. `status` is
`completed`, `accepted` (with `--wait=false`, and then there is no result), or
`timeout` (exit non-zero; the task may still be running). Always branch on
`status` before reading `result`:

```sh
OUT=$(5am playground task "$SESSION" "...return JSON..." --no-stream)
[ "$(echo "$OUT" | jq -r .status)" = "completed" ] || exit 1
echo "$OUT" | jq -r .result | sed 's/^```json//; s/^```//; s/```$//' | jq .
```

While the task runs, stderr emits one line per `playground-*` SSE event:

```
[14:32:01] coordinator-thinking
[14:32:03] delegation-started — Researcher
[14:32:08] specialist-progress — Researcher
[14:32:14] specialist-complete — Researcher
[14:32:21] synthesis-started
{ "result": { ... } }   ← stdout
```

### Concepts

- **Session** — one orchestrated workflow (name, orchestrator, team, transcript).
- **Orchestrator** — character with `is_orchestrator=true`. Coordinates only; doesn't do specialist work.
- **Team member** — any other character pulled in (via `--team` on create, or by orchestrator proposing one mid-task).
- **Task** — plain-English prompt to the orchestrator. Triggers analysis → proposals (if specialists missing) → parallel delegation → synthesis.
- **Proposal** — orchestrator wants a specialist that doesn't exist yet. The task pauses; `sessions get` exposes the proposal state. Resolve **either** with `--auto-approve-proposals` on `5am playground task` (preferred for scripts; capped to prevent unbounded character creation) **or** in the web UI for hand-curation.
- **Feedback** — `approve` / `redirect` / `reject` on a result. Web-only today.

### Important nuances

- **Promote/demote orchestrators from the CLI**: `5am characters update <id> --orchestrator true|false`. Or create one as an orchestrator: `5am characters create --name "Lead" --orchestrator true`. The web UI Settings tab does the same thing.
- **Tasks run on the orchestrator's user, not the CLI token's character.** A user PAT works; a _character-bound_ CLI token also works (the playground operates against the owner's account either way). **Approving a proposal does not:** it creates a character and hands back its token, so `--auto-approve-proposals` (and approve or modify) needs your own login or token. With an AI character's or a workflow run's token, approval is `403 cli_token_not_allowed_here` and the proposal waits for you; rejecting still works. From CLI v1.8.94, `task --auto-approve-proposals` stops at such a refusal (any 401 or 403) instead of polling until `--wait-timeout`: it exits 2 (category `auth`, the server's code) with `could not approve proposal "<name>" (<id>): ... The proposal is waiting for you to approve it with your own login`. Transient errors are still retried.
- **`task` is sync.** It blocks until orchestration completes (or pauses for proposals). Long workflows tie up the terminal — use `--no-stream` to run quietly, or run in the background and poll `sessions get`.
- **SSE auth**: the live progress stream uses `/api/sse` with the same JWT as everything else. If the user has only a `read`-scoped token, the stream still works (it's read-only); but `task` itself needs `write` + paid plan.
- **Proposals pause the task by default.** Two ways to handle them:
  - **Scripts (preferred)**: pass `--auto-approve-proposals` on `task`. Caps creation at `--max-new-characters` (default 3); rest are auto-rejected. Multi-stage flows handled in-loop, with a defensive 5-stage cap.
  - **Hand-curation**: omit the flag; the task POST returns `status: "awaiting_approval"` with a `proposals` array. Resolve in the web UI, then call `POST /api/playground/sessions/:id/resume` (REST only; CLI `playground resume` subcommand TBD) — or just re-run `5am playground task` with the same prompt.
- **Auto-approve creates characters that persist.** Each new character lives in `5am characters list` after the task. Adjust `--max-new-characters` accordingly; clean up afterwards with `5am characters delete <id> --yes` if needed.

## Managed Workflow attachments

A Managed Workflow's plan (authored at `<base-url>/workflows`) can carry
user-picked attachments: albums, media items, and uploaded FONT files. Each id
appears in the plan and in the generated program.

```sh
# Fetch an attached font by its font_id (from the plan). --output is required.
5am workflow attachment get <font_id> --output fonts/Brand.ttf
# → {"attachment_id":"…","file_name":"Brand.ttf","path":"fonts/Brand.ttf",…}

# Attached albums and media are ordinary library objects — use the ordinary
# commands with the attached id:
5am media list --album <album_id>
5am media download <media_id> --output ./watermark.png
```

- `attachment get` uses ordinary CLI auth: it works inside a managed run (the
  run's scoped token) and on your own machine after `5am login`.
- Fonts are for BRAND typography: pass the downloaded path to `--font` on
  `media clips`, `media highlight`, `media edit render` or `studio`. Generic
  subtitle/title burning does not need it — libass falls back through the
  installed Noto/DejaVu families, including for RTL and CJK.

## Recipes (agent workflows)

### "Upload these files to a new album and report the album URL"

```sh
ALBUM=$(5am albums create --name "$NAME" --description "$DESC" | jq -r .id)
5am media upload ./files -r --include '*.jpg,*.mp4' --album "$ALBUM" --concurrency 8 > /tmp/manifest.json
echo "Album ID: $ALBUM"
```

### "Download an entire album to a local directory"

```sh
5am albums download "$ALBUM" --output ./trip --concurrency 8 > /tmp/manifest.json
# Inspect failures (status="error") if any
jq '[.[] | select(.status=="error")]' /tmp/manifest.json
```

### "Turn one long video into N short clips for socials"

```sh
# ONE command produces all N clips — one transcription, one model call.
5am media clips talk.mp4 --count 5 --aspect 9:16 --style bold \
  --brief "the strongest self-contained moments" > /tmp/clips.json

# The renders, subtitles and per-clip .vedl land in ./talk-clips/
jq -r '.clips[] | "\(.path)  \(.title)"' /tmp/clips.json

# Publish the keepers (each clip is an ordinary MP4)
5am media upload ./talk-clips/clip-01.mp4 ./talk-clips/clip-03.mp4 --new-album "Shorts" > /tmp/up.json

# Tag each upload with the platform it was cut for, so they're findable later
jq -r '.[].id' /tmp/up.json | head -1 | while read -r ID; do
  5am media update "$ID" --tags "Instagram, Vertical"
done
```

Do NOT do this:

```sh
# WRONG — re-analyses the whole video 5 times, 5× the Gemini spend, and
# produces reels rather than standalone clips.
for i in 1 2 3 4 5; do 5am media highlight talk.mp4 --output "clip-$i.mp4"; done
```

For footage that is about what's on screen rather than what's said (sport,
pets, reactions, b-roll), add `--visual`. It also engages automatically when
the source has no audio or too little speech, so a silent video still yields
clips instead of an error.

### "Make a motion graphics film from a brief and export it"

```sh
5am motion generate --brief "A 12 second launch film for Northside Coffee: bold type, a counter to 10,000 cups, an end card" \
  --format 9:16 --duration 12 -o launch.motion.json > /tmp/gen.json
jq '{fixes, issues}' /tmp/gen.json                      # layout issues left after the repair and tidy passes
5am motion sheet launch.motion.json -o launch.png       # free: look before paying
5am motion revise launch.motion.json "bigger counter, slower end card" --in-place
5am motion render launch.motion.json -o launch.mp4 --fps 30 > /tmp/render.json   # 20 AI credits
jq -r '.output' /tmp/render.json
```

If `render` exits non-zero after it began charging, read the error: a refused
final charge keeps the MP4 for `5am motion finalize <requestId>`. Do not run
`render` again.

### "Wrap a podcast WAV into a shareable MP4 with a cover and waveform"

```sh
# Default style (showwaves) on a slate-950 background, with a cover image
5am media visualize ./episode.wav \
  --cover ./cover.jpg \
  --output ./episode.mp4

# For Instagram / TikTok — square aspect (or use --aspect 9:16 for Stories/Reels)
5am media visualize ./episode.wav \
  --cover ./cover.jpg --aspect 1:1 \
  --output ./episode-square.mp4
5am media visualize ./episode.wav \
  --cover ./cover.jpg --aspect 9:16 \
  --output ./episode-vertical.mp4

# Parse the JSON manifest if you need the resolved ffmpeg path or dims
5am media visualize ./episode.wav --output ./episode.mp4 \
  | jq '{output, style, width, height, ffmpeg}'
```

Then upload as audio (5AM stores the underlying WAV; the MP4 is a derived
artifact for off-platform sharing):

```sh
5am media upload ./episode.wav --album "$ALBUM"
# Or upload the MP4 if you want to keep both:
5am media upload ./episode.mp4 ./episode.wav --album "$ALBUM"
```

### "Turn a podcast WAV into an AI b-roll video"

A richer alternative to the waveform overlay: generate a few clips, join them,
and lay the episode audio over the result. Each clip is 4 to 10s (8s by
default), takes about half a minute and costs about $0.10 per second of 720p,
so generate them as separate steps and `concat` deliberately.

```sh
# 1. Generate b-roll clips (one per scene). Match aspect ratio to the target.
5am media generate video --prompt "lo-fi study desk, warm lamp, slow pan" \
  --aspect-ratio 16:9 --duration 8 --output v1.mp4
5am media generate video --prompt "rain streaking down a city window at night" \
  --aspect-ratio 16:9 --duration 8 --output v2.mp4

# 2. Join the clips and lay the episode audio over them (replaces clip audio).
5am media concat v1.mp4 v2.mp4 --audio ./episode.wav --output ./episode-broll.mp4

# 3. (optional) upload the result alongside the WAV
5am media upload ./episode-broll.mp4 ./episode.wav --album "$ALBUM"
```

`media concat` stream-copies by default (instant) and falls back to re-encode if
the clips don't match; check the JSON `mode` field. Output length is the shorter
of the joined video and the `--audio` track (`-shortest`).

**One-shot wrapper (recommended).** `scripts/podcast_to_video.py` (stdlib-only
Python, cross-platform) automates the whole flow: measure duration → generate
enough clips → concat → mux audio → optionally burn in a transcript. When you
pass a transcript (`-s`) and no `-p` prompts, it uses `media generate text` to
write **per-scene b-roll prompts from the transcript**, so each clip tracks the
conversation. Clips retry up to 3× on transient generation failures (jittered backoff).

```sh
# Transcript-driven b-roll, vertical, with burned-in captions:
python3 scripts/podcast_to_video.py -i episode.wav -s episode.srt -a 9:16 -o reel.mp4

# Cheap proof first (2 clips), keep the per-clip files for inspection:
python3 scripts/podcast_to_video.py -i episode.wav -s episode.srt --clips 2 --keep --workdir ./clips
```

Flags: `-m/--model` (default `gemini-omni-1.2-flash`; `gemini-omni-1.1-flash` also works),
`-p/--prompt` (your own scenes; overrides the
transcript scene-writer), `--no-scene-prompts` (disable it), `-n/--clips`,
`-d/--duration` (3 to 15 seconds per clip, 8 default), `--max-clips` (default 30), `-j/--jobs` (generate N clips in
parallel; `-j 3`/`-j 4` is a good range), `--keep`/`--workdir` (clips land in
`<workdir>/clip_NNN.mp4`). Run `--help` for the full list. Each
8s clip costs about $0.56 at 720p, so start with `--clips 2`.

### "Find a media item by search and download it"

Two flavors. Pick by what the user actually said:

```sh
# Lexical: user gave you a literal token they expect in the filename/etc.
MEDIA=$(5am media list --album "$ALBUM" --search "kim" | jq -r '.[0].id')

# Semantic: user described what they want.
MEDIA=$(5am media semantic-search "sunset over the ocean" --album "$ALBUM" --limit 1 \
        | jq -r '.matches[0].media_id')

5am media download "$MEDIA" --output ./photo.jpg
```

Semantic returns no matches when items lack `ai_description` — if `total_count: 0`
on a fresh album, run `5am albums generate-summary "$ALBUM"` and retry once the
worker drains.

### "Share an album with a list of people and report what happened"

```sh
# Mix free + paid in one call.
RESULT=$(5am albums share "$ALBUM" \
  --share alice@example.com \
  --share bob@example.com:9.99 \
  --share carol@example.com:0:read_and_write)

# `succeeded` and `failed` arrays are on `.results`
echo "$RESULT" | jq '{succeeded: .results.succeeded, failed: .results.failed}'
```

### "Publish an album as a public link"

```sh
# Will fail (exit 3) if the album has any paid direct shares.
URL=$(5am albums public-link enable "$ALBUM" | jq -r .publicUrl)
echo "Public URL: $URL"

# Later: turn it off.
5am albums public-link disable "$ALBUM"
```

### "Revoke every direct share on an album"

```sh
# Pull emails of direct shares and unshare each. Contributors are skipped
# server-side (400); the loop continues.
5am albums shares "$ALBUM" | jq -r '.directShares[].email' | while read -r email; do
  5am albums unshare "$ALBUM" --user "$email" --yes || \
    echo "skipped $email (likely a contributor)" >&2
done
```

### "Bulk-delete an album safely"

Albums must be emptied first (server-side safety check), and both deletes need an
admin-scope token. `media list` returns one page, so loop until the album is empty:

```sh
while IDS=$(5am media list --album "$ALBUM" --limit 100 | jq -r '.[].id') && [ -n "$IDS" ]; do
  echo "$IDS" | xargs -I{} 5am media delete {} --yes || break
done
5am albums delete "$ALBUM" --yes
```

### "Spin up a character, give it scopes, chat once, tear down"

```sh
CHAR=$(5am characters create --name "Scratch" --skills get_album_images --scopes read | jq -r .id)
5am characters chat "$CHAR" "list my albums" --json | jq .
5am characters delete "$CHAR" --yes
```

### "Run a multi-character orchestration end-to-end (unattended)"

```sh
# 1. Find an orchestrator, or promote one if none exist.
ORCH=$(5am playground orchestrators | jq -r '.[0].id // empty')
if [ -z "$ORCH" ]; then
  # Promote the first character we have, or create a fresh orchestrator.
  CHAR=$(5am characters list | jq -r '.[0].id // empty')
  if [ -n "$CHAR" ]; then
    5am characters update "$CHAR" --orchestrator true >/dev/null
    ORCH="$CHAR"
  else
    ORCH=$(5am characters create --name "Lead" --orchestrator true \
      --communication-style "decisive, breaks tasks into pieces" \
      | jq -r .id)
  fi
fi

# 2. Create a session.
SESSION=$(5am playground sessions create \
  --name "Newsletter $(date +%Y-%m-%d)" \
  --orchestrator "$ORCH" \
  | jq -r .id)

# 3. Submit the task with auto-approve so the orchestrator can spin up
#    specialists on its own. Cap creation at 3 to bound the blast radius.
5am playground task "$SESSION" \
  "Draft a weekly newsletter summarizing these URLs: $URL1, $URL2" \
  --auto-approve-proposals --max-new-characters 3 \
  | jq '.result' > newsletter.json

# 4. Audit the transcript if you want to see how the team got there.
5am playground messages "$SESSION" | jq '.[] | {sender_type, sender_name, content}'
```

### "Run with hand-curated proposals (interactive)"

```sh
# Default: task pauses on proposals. Inspect, then resume in the web UI
# (or via the REST `/sessions/:id/resume` endpoint).
RESULT=$(5am playground task "$SESSION" "$PROMPT")
STATUS=$(echo "$RESULT" | jq -r '.status // "unknown"')

if [ "$STATUS" = "awaiting_approval" ]; then
  echo "Orchestrator proposed new specialists. Review/approve at:" >&2
  echo "  https://5am.app/ai/playground/$SESSION" >&2
  echo "$RESULT" | jq '.proposals'
  exit 3
fi
echo "$RESULT" | jq '.result'
```

### "Install a one-off custom skill from a recipe"

```sh
mkdir -p ~/.5am/skills
cat > ~/.5am/skills/git-status.json <<'JSON'
{
  "name": "git_status",
  "description": "Show git status (short form) for a local repo path",
  "input_schema": {
    "type": "object",
    "properties": {
      "path": { "type": "string", "description": "Repo directory" }
    },
    "required": ["path"]
  },
  "run": ["git", "-C", "{{path}}", "status", "--short"],
  "timeout_seconds": 15
}
JSON
5am skills validate ~/.5am/skills/git-status.json   # confirm shape
5am skills list | jq '.[] | select(.kind=="custom")'
# Now any character chat can use git_status:
5am characters chat "$CHAR" "what's the git status of /tmp/repo?"
```

### "Cleanup characters spawned by auto-approve"

Auto-approved characters persist across tasks. To prune those introduced by
a specific session, diff the team-member list before/after:

```sh
# Capture the team after orchestration completed
AFTER=$(5am playground sessions get "$SESSION" | jq -r '.team_members[].id')
# (Pre-task team would have been the orchestrator alone or a known seed.)
# Delete any characters you don't want to keep:
echo "$AFTER" | while read -r id; do
  read -p "Delete character $id? [y/N] " a < /dev/tty
  [ "$a" = "y" ] && 5am characters delete "$id" --yes
done
```

### "Watch webhook events during local development"

```sh
# Terminal 1
ngrok http 4747

# Terminal 2 — feed events into a processor
5am characters webhooks listen "$CHAR" --url https://abc.ngrok.app --port 4747 --json \
  | jq -c 'select(.event=="skill.executed")' \
  | while read -r ev; do echo "skill: $(echo "$ev" | jq -r .skill)"; done
```

### "Conditional logic on auth state"

```sh
if ! 5am whoami >/dev/null 2>&1; then
  case $? in
    2) echo "Not authenticated. Run: 5am login" >&2; exit 2 ;;
    *) echo "5am unreachable" >&2; exit 4 ;;
  esac
fi
```

### "Let a character answer questions about this server's traffic"

```sh
# One-time: schema + first ingest (checkpointed) + agent registration
cat > /etc/5am/requests.schema.json <<'EOF'
{"fields":{"ip":"string","method":"string","path":"string","status":"number","bytes":"number","ts":"timestamp"},"time_field":"ts"}
EOF
5am data ingest --dataset requests --schema /etc/5am/requests.schema.json \
  --file /var/log/nginx/access.log --format combined

# Sanity-check what the character will see
5am data query --dataset requests --op count_distinct --field ip --since -24h

# Run continuously (systemd units in production — see docs/server-agent.md):
5am data ingest --dataset requests --schema /etc/5am/requests.schema.json \
  --file /var/log/nginx/access.log --format combined --follow &
5am serve agent --name web-1

# Then enable query_server on a character and ask it:
#   "how many unique IPs hit web-1 in the last 24 hours?"
```

### "Make a clip for each prospect in this CSV and email it to them"

```sh
# 1. once: the sender identity and Gmail app password send uses
5am outreach config set --sender-name "Your name" --mailbox you@gmail.com
5am outreach mail setup --address you@gmail.com && 5am outreach mail test
# 2. a template film with {{name}} in a text layer (edit the JSON after generating)
5am motion generate --brief "A 10 second hello for a wedding photographer, their name large" --format 9:16 --duration 10 -o template.motion.json
# 3. the free half: items + one film + one contact sheet per prospect; STOP and show the sheets
5am outreach prepare --csv prospects.csv --template template.motion.json --batch oct_week_1 > prepare.json
jq -r '.prospects[] | "\(.status)\t\(.name)\t\(.sheet)"' prepare.json
# 4. after the user approves the sheets: render (20 credits each), draft, then the user reviews in a browser
5am outreach clips --batch oct_week_1 --dry-run && 5am outreach clips --batch oct_week_1 --yes
5am outreach draft --batch oct_week_1 --dry-run
5am outreach draft --batch oct_week_1
5am outreach review --batch oct_week_1          # a person clicks Approve per message, then Done
# 5. send what was approved, from the user's Gmail; then watch the pages
5am outreach send --batch oct_week_1 --dry-run && 5am outreach send --batch oct_week_1 --yes
5am outreach stats --batch oct_week_1
```

## Gotchas (read these before scripting)

- **Global flags (`--token`, `--base-url`) go before or after the subcommand, but need a value.** `5am --token "$T" albums list` and `5am albums list --token "$T"` are the same. An empty `$T` left unquoted vanishes and the flag takes the next word, so the CLI exits 3 with `--token needs a value, but the next word is the command "albums"`. Quoted, an empty `"$T"` is an empty token: the CLI ignores it and uses `FIVEAM_TOKEN` (or `5AM_TOKEN`) or your saved login instead. Check `[ -n "$T" ]` before passing it.
- **`--yes` is required to skip confirmation on `delete` commands.** Without it the command prompts on stdin: it blocks if stdin is open, and if stdin is at EOF it declines and exits `0` having deleted nothing, so the exit code cannot tell you the delete was skipped.
- **Use `media clips` for N shorts; never loop `media highlight`.** `clips` produces all N from one transcription and one model call. Looping `highlight` re-analyses the entire video every iteration — minutes of wasted compute and N× the Gemini spend on a long source — and yields composed reels rather than standalone moments. They are different commands for different jobs, not two speeds of the same one.
- **`media clips` and `media highlight` share the transcript cache** (`~/.5am/transcripts`). Running both on one video, or re-running either with a different `--brief`, pays for transcription once. Do not add your own caching layer, and do not pass `--force-transcribe` in a loop.
- **`media clips` needs ffmpeg with libass** for burned-in subtitles and titles. `--style none` and `--visual` skip libass entirely — reach for those if a user's ffmpeg lacks it, rather than telling them to rebuild ffmpeg.
- **Don't pass `--font` to fix non-Latin clip TITLES.** Titles and subtitles both burn through libass with automatic font fallback, so Farsi/Arabic/CJK shape correctly out of the box. If glyphs show as boxes the fix is installing the Noto families, not a `--font` flag.
- **Never cron `cat file | 5am data ingest`** — stdin has no checkpoint, so every run re-ingests the whole file and duplicates rows. Use `--file` (incremental) for anything scheduled; stdin is for one-shot pipes only.
- **`5am data ingest --replace` drops the dataset's rows AND its file checkpoints.** It is a full rebuild even when the schema is unchanged — not a "force" flag for appends.
- **`5am serve agent` and `data ingest --follow` block forever.** Run them under systemd (or background them) — they are daemons, not one-shots. Both exit cleanly on SIGTERM.
- **Characters can only query an ONLINE agent** (daemon polled within 90s). Offline agents fast-fail with `agent_offline` — the character will say so; it is not an error in your setup.
- **`stats` requires a `number` field; `latest`, `--since`/`--until`, and `prune` require the dataset's `time_field`.** Datasets without a time field still support count/count_distinct/group_by/stats.
- **Destructive custom skills are refused by the headless agent** (`destructive_refused`) unless it runs with `--allow-destructive` — the interactive confirm prompt from `characters chat` does not exist in the daemon.
- **Album delete refuses an album that still has your own media** (400, exit 3; empty it first; media other members added moves to an album of their own, never deleted) and, like `media delete`, needs an admin-scope token. **Character delete cascades to token, webhooks, interactions, and memory.** Both deletes are irreversible.
- **Paid direct shares and public-link sharing are mutually exclusive on the same album.** `5am albums public-link enable` returns 400 (exit 3) if the album has any paid direct shares; adding a paid share to an album with public sharing on is also rejected. To switch modes, disable the conflicting side first.
- **`5am albums unshare --user` is rejected for contributors.** If the recipient uploaded media to the album, the unshare returns 400 with `"You cannot unshare someone who contributed to the album."` Reassign or delete their media first.
- **`5am albums share` max 20 recipients per call.** Exceeding returns 400. Split into batches in a loop for larger sets.
- **`characters update --active false` is a soft kill at the token-lookup layer.** Already-issued 15-minute CLI JWTs stay valid until they expire — do not assume "active=false" instantly invalidates active sessions.
- **`webhooks rotate-secret` invalidates the old secret immediately.** Update the receiver _before_ rotating in production, or you will drop deliveries.
- **`webhooks test` does not increment `error_count`** and bypasses `is_active` / `allowed_actions` — it tests connectivity, not policy.
- **`media list` returns ONE page as a bare JSON array** (default 20, `--limit` up to 100), with or without `--album`. Step `--offset` until a call returns fewer than `--limit`; the first response is not the full set.
- **`5am characters skills execute` denials are returned in the JSON body**, not as non-zero exit. Always `jq` for an `error` / `denied` field.
- **Skills enabled via `--skills` flag use defaults.** If the user wants per-skill config (e.g., a skill that takes its own API key, model, or limits), use `--from-file`.
- **The CLI does not bundle a tunnel.** `webhooks listen` requires the user to run `ngrok`, `cloudflared`, or equivalent in another terminal first.
- **For generation commands requiring a stored provider key, configure `5am keys set <provider>` first.** `media image-edit generate` uses the normal Gemini access flow (including AI credits), so do not assume a stored key is its only option. A missing key surfaces as a 4xx (exit 3), not a 5xx.
- **`media generate image --model` is validated against the supported Gemini image models** (`gemini-3.1-flash-image` default, `gemini-2.5-flash-image`, `gemini-3-pro-image`, `gemini-nano-banana-3`); anything else exits `3` with the accepted list. The `--aspect-ratio`, `--resolution`, `--background`, `--thinking`, `--task`, `--mask`, `--media-resolution`, `--image`, `--video`, `--grounding`, and `--grounding-images` flags are **Gemini-only** (the OpenAI provider ignores them). `--resolution` is honored only by the 3.x models and `gemini-nano-banana-3` (`1K`/`2K`/`4K`/`8K`) — `gemini-2.5-flash-image` is fixed at 1024px — `--background`, `--thinking`, `--task`, `--mask`, `--media-resolution`, and `--video` only by `gemini-nano-banana-3`, and `--grounding-images` by `gemini-3.1-flash-image` and `gemini-nano-banana-3`.
- **`local_ffmpeg` args must be a JSON array of strings**, not a single space-separated string. `{"args": ["-i", "in.mp4", "out.mp3"]}` works; `{"args": "-i in.mp4 out.mp3"}` is rejected with a hint. Pass each token as its own array element so filenames with spaces are preserved.
- **`5am media generate video` defaults to `gemini-omni-1.2-flash` and also accepts `gemini-omni-1.1-flash` (from CLI v1.8.97; earlier releases default to 1.1)** (the Veo 3.1 previews retired on 2026-10-22). A retired `veo-*` `--model` is mapped to the default with a stderr note; any other value exits `3`. `--duration` must be a whole second from 3 to 15 (8 default; 3 to 10 with `--last-frame` and as the length `--extend` adds; 4, 6, 8 or 10 on 1.1); `--last-frame` requires `--image`; `--reference-image` takes up to 6 and cannot combine with `--image`/`--last-frame`; all are rejected before any API call. A call is synchronous and takes about half a minute at 720p; for longer videos generate several clips and `5am media concat` them.
- **`5am media concat` needs ≥2 clips and a local ffmpeg.** Same `--ffmpeg`→`$FFMPEG`→PATH resolution and install-hint behavior as `media visualize`. Default is stream-copy with an **automatic re-encode fallback** (it logs `stream-copy concat failed, retrying with re-encode...` to stderr and retries) — so a `copy`-vs-`reencode` result in the JSON `mode` field tells you which path ran. `--audio` muxes a track over the joined video with `-shortest`, so output length is the shorter of video/audio.
- **`5am media visualize` depends on a local ffmpeg binary.** Looks up `--ffmpeg` → `$FFMPEG` → PATH. A missing binary surfaces as exit 1 with platform-specific install hints (`brew install ffmpeg` on macOS, `apt install ffmpeg` on Linux, `winget install ffmpeg` on Windows) — don't auto-install on the user's behalf; suggest the hint and let them confirm. HEIF covers are rejected client-side; convert with `5am media convert` first.
- **`5am media visualize` watermarks unauthenticated runs.** A small "Powered by 5AM" overlay is added in the bottom-left corner if there's no token configured (no `5am login`, no `FIVEAM_TOKEN`). To remove: `5am login` (free). Rendering works fully offline either way. The JSON result includes `"watermark": true|false` and `"loggedIn": true|false`; branch on those if you need to know what shipped.
- **`5am media visualize --aspect` precedence.** `--aspect 16:9|1:1|9:16` picks canonical dims (1280x720 / 1080x1080 / 1080x1920). Explicit `--width` AND `--height` together override `--aspect`; passing only one side derives the other from the aspect ratio (always rounded to even so libx264 yuv420p is happy). Unknown aspect strings reject before any ffmpeg call.
- **`read_file`/`write_file` are sandboxed to CWD by default.** Out-of-workspace paths force an interactive `[y/N]` prompt **even with `--auto-approve`** — non-TTY scripts will block. Either run the CLI from the right directory, or pass `--allow-outside-workspace` (or set `FIVEAM_ALLOW_OUTSIDE_WORKSPACE=1`) when the user has opted in.
- **Destructive-command detection cannot be bypassed.** `--auto-approve` skips approval for benign skills only; `rm`, `dd`, `mkfs`, `sudo rm`, redirects to `/dev/sd*`, `chmod -R`, etc. always prompt. The same screen applies to `local_ffmpeg` and to custom skills (`run` mode after `{{placeholder}}` expansion; `shell` mode on the command string — its args pass as env vars, never `{{}}`-expanded). For unattended workflows that legitimately need destructive commands, there is no escape — restructure the workflow to avoid them or have the user run interactively.
- **`5am characters create` returns `cli_token` (plaintext) exactly once.** Capture it from the response JSON before any subsequent command — the server stores only a hash and there is no recovery API. If you need a tokenless character (e.g., script-only, web-driven later), use `--no-token`.
- **`--system-instruction-file` accepts only `.md` and `.txt`** (case-insensitive). Other extensions error out client-side; max size 256 KB. Mutually exclusive with `--system-instruction`.
- **`5am playground task` is synchronous and blocks for the entire orchestration.** Long workflows tie up the terminal. For unattended scripts, run in the background or use `--no-stream` and tail `sessions get` separately.
- **Auto-approve creates persistent characters.** `--auto-approve-proposals` mints real characters in the user's account every time the orchestrator proposes one. Always pair with `--max-new-characters N` (default 3) so a single task can't spawn unbounded characters. Beyond the cap, remaining proposals are auto-rejected with a reason. Multi-stage proposal flows are handled in-loop with a defensive 5-stage cap.
- **Without `--auto-approve-proposals`, tasks pause on proposals.** `task` POST returns `status: "awaiting_approval"` with a `proposals` array. Resolve in the web UI, then call the REST `/sessions/:id/resume` endpoint (no CLI subcommand yet) — or just re-run `5am playground task` with the same prompt.
- **Promote/demote orchestrators with `5am characters update <id> --orchestrator true|false`.** Or set the flag at create time with `--orchestrator true`. If `5am playground orchestrators` returns `[]`, that's the fix.
- **Playground writes (sessions create, task, feedback, proposals approve/modify/use-existing, resume) require a paid plan.** Reads, deletes, metadata writes (`sessions update`), and proposal `reject` work on free plans so lapsed users keep cleanup access. 402 with `error: "paid_plan_required"` and `upgrade_url` for gated calls.

- **`5am outreach clips` charges 20 AI credits per prospect (100 for a real clip); `prepare` is free unless `--real-clips`,** which spends Gemini access while it makes the clips and asks first: ask the person before passing `--yes`. Run `prepare`, show the sheets, then `clips --dry-run`, then `clips`. A `pending_finalize` row is paid by the NEXT `clips` run; never `motion render` it yourself.
- **`5am outreach review` blocks until a person clicks Done** (or Ctrl-C) and opens a browser page on 127.0.0.1. Never run it unattended: `5am outreach review --batch <slug> --no-wait` prints the batch's drafts (status, recipient, subject, body, clip link) and the commands that approve or reject them, then exits. Show the person the drafts and run only what they approve.
- **`5am outreach send` is refused in a workflow run** and never sends a draft the person did not approve. It stops the batch on a refused Gmail sign-in (fix with `mail setup`, then send again: the rows stay approved). A closed pipeline item is skipped, not emailed. An `uncertain` row waits for the person's Gmail Sent folder check (mark-sent or release); send never retries it on its own. A `refused` row (Gmail's permanent refusal) is closed: its draft is rejected with Gmail's reply and never sent again.
- **Pipeline state errors depend on the action.** `approve` on a non-staged draft and `mark-sent` on a draft that is neither approved nor sending answer 404; `edit` works while staged or approved (a sending or sent draft never changes). `unapprove` on a non-approved draft and `release` (plus the reserve/refuse actions used by send) answer 409 with the current `status`. Unapprove can also return 409 `review_queue_conflict`.

## When to suggest `--pretty`

Only when the user explicitly asks to _see_ the data ("show me my albums"). For any further processing (counting, filtering, piping to another command), use the default JSON output and `jq`.

## Useful env vars

Use the `FIVEAM_` spelling. Each variable below is also read as `5AM_<NAME>`
(which wins when both are set), but bash and zsh cannot export a name that
starts with a digit, or even set one inline (`5AM_TOKEN=… 5am whoami` is
"command not found"), and an agent's shell drops such names from its
environment. In a shell, `export FIVEAM_TOKEN=…` or `FIVEAM_TOKEN=… 5am whoami`.

- `FIVEAM_TOKEN`: auth token (overrides stored login)
- `FIVEAM_BASE_URL`: API base URL override
- `FIVEAM_CONFIG_DIR`: a private folder that holds `config.toml` (isolated automation)
- `FIVEAM_PRETTY=1`: globally enable `--pretty` output (`--json` on any command overrides it, from CLI v1.8.100)
- `FIVEAM_NOTIFY=1`: desktop notification when a long command finishes (`--notify`)
- `FIVEAM_NO_UPDATE_CHECK=1`: no "update available" nudge
- `FIVEAM_GMAIL_ADDRESS`, `FIVEAM_GMAIL_APP_PASSWORD`: the outreach Gmail credential, read before the stored one by `outreach send` and `outreach mail test|report`, and by `outreach mail setup` instead of asking
- `FIVEAM_DISABLE_KEYRING=1`: store secrets (the login token, the Gmail credential) in `config.toml` without trying the OS keychain first, as on a server with none
- `FIVEAM_SHELL`: shell binary used by the local `run_command` skill. Defaults to `$SHELL` on Unix (falling back to `sh`, then `bash`) and `cmd.exe` on Windows. Override with an absolute path when running inside minimal containers (e.g. Alpine without bash).
- `FIVEAM_ALLOW_OUTSIDE_WORKSPACE=1`: equivalent to `--allow-outside-workspace` on `chat`. Lets `read_file`/`write_file` skip the interactive prompt for paths outside CWD. Only use with explicit user consent.

See the CLI's `.env.example` for the full list and precedence rules.

## Image editing through the CLI

Delegate recipe creation to the CLI's LLM; workflow Python must not implement
IEDL grammar or write recipes itself. Generate a reusable recipe once per brief,
then reuse it for matching images. If the user supplies an approved recipe
attachment, preserve its exact bytes and validate/render it instead of generating
a replacement. Copying supplied file content is glue, not authoring IEDL:

```sh
5am media image-edit generate --brief "Warm portrait, gentle contrast, 4:5 crop. Local adjustments only; no AI selections or generative edits." -o portrait.iedl
5am media image-edit validate portrait.iedl
5am media image-edit render portrait.iedl --input photo.jpg -o edited.jpg --resolved edited.iedl-resolved.json --bundle edited.iedl.zip
```

`generate` uses the normal Gemini access flow and model quota, and validates its
output before writing the file. It does not analyze a supplied photograph; put
the editing intent and constraints in the brief. Workflows must still invoke
`media image-edit validate` on the saved file before publishing it as an artifact or rendering it, including
recipe-only workflows. Stop on validation failure. `generate` and `validate` need
Node and the runtime but no browser. `inspect portrait.iedl --input photo.jpg`
and `render` run on Native Skia (`@napi-rs/canvas` 1.0.11, `skia` by default) in
Node worker threads without a browser (or on Headless Chrome with `--engine chrome` /
`FIVEAM_IEDL_ENGINE=chrome`); `inspect` reports bindings and unresolved operations
and does not generate masks or apply analysis.
`render` writes local output; uploading or publishing artifacts is a separate CLI
operation. Keep originals intact. Use subprocess argument lists, check each exit
status, and stop if generation/validation fails. Do not call the model SDK,
Puppeteer, or the Python image-editing API directly from workflow code.

Include requirements in the brief: desired look, local-only versus requested AI
modification, protected regions, output format, and reusable parameters. For AI
selection/masked generation, bind the matching library source with `--media-id`
instead of `--input` (the CLI downloads the original).
Do not retry an ambiguous paid render. Preserve the recipe and resolved bundle for
replay.

```sh
5am media image-edit render approved.iedl --media-id MEDIA_ID --format png -o edited.png --bundle edited.iedl.zip
5am media image-edit render edited.iedl.zip --input matching-original.jpg --format png -o replay.png
5am media image-edit render edited.iedl.zip --input matching-original.jpg --mask MASK_ID -o mask.png
5am media image-edit batch portrait.iedl --input-dir photos --output-dir edited --report batch.json
```

Use actual declared mask IDs for `--mask`. Bundles reuse resolved adjustments and
stored generated assets; they require the matching source image, not another
photo. Mask export produces original-space PNG. `batch` is nonrecursive and accepts
PNG/JPEG/WebP; it cannot use `--media-id`. It runs up to four images in isolated
Node worker threads on Native Skia (`skia`) by default (or shares one Chrome
browser across isolated contexts with `--engine chrome`). Set `--concurrency 1`
through `4` to control memory and CPU use. Use local-only recipes for directory batches. It
continues after per-image failures, writes results in input order, and exits
nonzero if any image failed. Inspect the report before publishing results.

Use repeated `--param name=value` and `--asset name=path` for explicit bindings.
`--timeout 2m` is the default per-image deadline; `--overwrite` explicitly allows
replacing output files. A valid recipe still needs visual review: preserve facial
detail and inspect mask edges before approving a look for batch reuse.

Image editing is opt-in: `5am update --runtime-only` installs the version-matched
runtime, locked JS dependencies, and Skia (`@napi-rs/canvas` 1.0.11)
with Node's npm. Alternatively pass `--with-image-edit` to
the installer (`curl .../install.sh | sh -s -- --with-image-edit`). Image-edit
execution, rendering, and input-bound inspection need Node 20+ and Skia (installed
by `5am update --runtime-only`); Chrome/Chromium is only needed for the
`--engine chrome` (`FIVEAM_IEDL_ENGINE=chrome`) rollback. Core CLI installation and use
remain independent of these dependencies. Normal updates synchronize an opted-in
managed runtime; core-only updates do not download one.

When `--engine chrome` is used, the runner discovers compatible installed Chrome/Chromium automatically;
`--browser` or `CHROME_PATH` overrides discovery. `--runtime` or `IEDL_RUNTIME`
locates an explicitly managed bundle; `--node` overrides the Node executable.
Missing dependencies produce setup guidance. A larger workflow machine alone does
not provide them: use an explicitly provisioned image-edit runner.
No browser/dependency installation during a managed run. Report missing capabilities
clearly instead of silently substituting a different editing engine.

**Cloud agent VMs and containers** (Linux, often running as root; for example Meta's
Muse). Outside managed runs, install what the commands ask for:

- **ffmpeg:** `apt install ffmpeg`. Debian and Ubuntu builds include libass and the
  filters clips, collage, mix and highlight use.
- **Node.js 20+:** `apt install nodejs` gives 18 on Ubuntu 24.04 and Debian 12; install
  20 or newer from nodejs.org or NodeSource instead.
- **Chrome (optional, only for `--engine chrome` rollback or `motion preview`):** on Debian, `apt install chromium`. On Ubuntu, `chromium-browser` is only a
  Snap stub that does not run in containers; on x86_64 install Google Chrome's .deb
  (`https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb`, then
  `apt install ./google-chrome-stable_current_amd64.deb`).
- **Root is handled.** As root on Linux the runtime launches Chrome with `--no-sandbox`
  (Chrome refuses to start as root otherwise; the VM or container is the boundary).
  Do not wrap Chrome to add flags yourself.
- **Install location:** `curl -fsSL https://cli.5am.app/cli/latest/install.sh |
  FIVEAM_INSTALL_DIR="$HOME/.local/bin" sh` needs no sudo and keeps the CLI and its
  runtime beside the agent's own files.
If the task explicitly states that the runtime is unavailable, produce only the
requested diagnostic artifact. Do not include speculative generate/render/batch
branches or treat local PATH/environment probes as deployment confirmation.

For direct IEDL authoring when explicitly requested, use the focused
[IEDL skill](skills/iedl/SKILL.md) in the repository. Workflow code generation
needs only the CLI guidance above. The public [IEDL reference](https://5am.app/cli/docs/iedl)
covers presets, local analysis, masks, and the complete language.
