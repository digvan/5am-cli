<!-- Purpose: Runnable agentic video and sound editing examples for `5am media edit agent` demonstrating multi-camera reference exposure matching, subject highlight protection, EditorialContract JSON invariants, J-cuts, 3-tier sound design, and Stage 7 Semantic QA. -->
# Agentic Video & Sound Editing (`5am media edit agent`)

From CLI **v1.9.0**, `5am media edit agent` turns a folder of raw clips and photos into a finished, editable `.vedl` cut from a plain-English `--prompt`, optional target `--duration`, and optional `--sounds-prompt`. Under the hood it runs a 7-stage pipeline: concurrent probing, AI triage, Clip Maker's shared word-timed transcript cache, AI video understanding, deterministic cinematography & exposure guardrails, optional Motion Studio / 3D Gaussian Splat synthesis, 3-tier sound design (source footage → local DSP → Lyria), and Stage 6/7 visual + post-render multimodal Semantic QA.

This folder ships real, self-contained Apache 2.0 multi-camera footage, validated `--contract` JSON files, runnable before/after `.vedl` timelines, and real contact sheets rendered with **CLI v1.9.0**.

## Reference Exposure Matching & Highlight Guardrails

In a multi-camera shoot, cameras frequently differ by a full stop or more. From CLI v1.9.0:

- **Named reference shot:** Mention a clip to match in your brief (`"match exposure to cam-a-reference.mp4"`). The planner sets `exposure_reference` to that asset ID, holds its approved grade untouched, and adjusts the other angles within measured headroom.
- **Automatic return-cut anchor:** When a two-camera edit opens on Camera A, cuts to Camera B, and returns to Camera A (`A → B → A`) with matching color balance and consistent subject/frame luma ratios (≥ 0.75 EV shift), the editor automatically anchors on Camera A without moving it.
- **Deliberate lighting differences:** Ask the editor to keep intentional lighting changes (`exposure_reference: "preserve"`), and cross-shot matching steps aside.
- **Subject highlight protection & neutral chroma:** Guardrails measure both frame P90 and foreground subject P95 (`SubjectP95Luma`), share limited-range headroom across `exposure`, `brightness`, `contrast`, `gamma`, and `warmth`, stop gamma or positive brightness from canceling a pull-down on bright subjects, keep neutral grays centered via FFmpeg `hue=s=`, and preserve Stage 6/7 visual-repair exposure patches on non-reference shots.

### Before vs. after (real photographic footage rendered with `5am v1.9.0`)

[`footage/cam-a-reference.mp4`](footage/cam-a-reference.mp4) (steaming coffee roaster, 0.0 EV) cuts to [`footage/cam-b-underexposed.mp4`](footage/cam-b-underexposed.mp4) (pour-over camera, −0.95 EV) and returns to Cam A. Reference exposure matching leaves Cam A untouched and lifts Cam B (`exposure=0.96,saturation=1.06`) while keeping white ceramic highlights and neutral kraft packaging intact:

![Exposure match comparison: Cam A reference vs Cam B before and after](sheets/exposure-match-comparison.jpg)

![Matched return-cut animated preview](previews/return-cut-matched.webp)

### Real talking-head subject exposure matching & highlight protection

On live talking-head footage, subject highlight guardrails measure foreground skin P95 (`SubjectP95Luma`) alongside frame P90 so lifting an underexposed shot or shadows never clips bright highlights or shifts neutral tones:

![Real subject reference exposure match](sheets/real-subject-exposure-match.jpg)

![Real highlight-protected grade comparison](sheets/real-highlight-guardrail.jpg)

| Artifact | What it shows |
| --- | --- |
| [`return-cut-unmatched.vedl`](return-cut-unmatched.vedl) ([sheet](sheets/return-cut-unmatched.jpg)) | Raw 3-beat `Cam A → Cam B → Cam A` cut showing the jarring 1 EV drop on beat 2 |
| [`return-cut-matched.vedl`](return-cut-matched.vedl) ([sheet](sheets/return-cut-matched.jpg)) | Reference-matched cut: Cam A held steady with a subtle `zoom=1.0 zoom_end=1.14` punch-in, Cam B lifted `+0.96 EV` with neutral-chroma `saturation=1.06`, timed transition SFX, look-ahead ducked music, voice cleanup, `-16 LUFS` normalization, and synced captions ([`return-cut-matched.captions.json`](return-cut-matched.captions.json)) |
| [`contracts/return-cut.contract.json`](contracts/return-cut.contract.json) | Strict v1 `EditorialContract` pinning the 3-beat return-cut order, exact beat count, target duration (`9.0 s ± 1.0 s`), and protected audio spans |
| [`contracts/jcut-lesson.contract.json`](contracts/jcut-lesson.contract.json) | Strict v1 `EditorialContract` pinning a muted reaction shot into a `1.5 s` J-cut (`audio_lead_s: 1.5`), `no_extra_audio_tracks: true`, protected audio, and typed `required_facts` |

## Try it offline (0 credits, no login)

From `examples/agentic-video/`:

```sh
# 1. Validate inputs, probe footage, and verify the EditorialContract without calling Gemini
5am media edit agent ./footage \
  --prompt "9s return cut matching exposure to cam-a-reference.mp4" \
  --contract contracts/return-cut.contract.json --draft --dry-run -o /tmp/agent-dry.mp4

# 2. Validate the J-cut EditorialContract with required_facts
5am media edit agent ./footage \
  --prompt "J-cut demo with 1.5s audio lead from cam-a-reference.mp4" \
  --contract contracts/jcut-lesson.contract.json --draft --dry-run -o /tmp/jcut-dry.mp4

# 3. Check, render a free draft, and run strict QA measurement on the matched cut
5am media edit check return-cut-matched.vedl
5am media edit render return-cut-matched.vedl --draft \
  --transcript return-cut-matched.captions.json --transcript-timeline output \
  -o /tmp/return-cut.draft.mp4
5am media edit measure /tmp/return-cut.draft.mp4 --doc return-cut-matched.vedl \
  --transcript return-cut-matched.captions.json --transcript-timeline output --strict
```

## Full Agentic Workflows (with Gemini access)

```sh
# Multi-camera edit with reference exposure matching, 3-tier sound design, and free local music
5am media edit agent ./footage \
  --prompt "9s studio return cut; match exposure to cam-a-reference.mp4 and keep pacing crisp" \
  --sounds-prompt "subtle cut whoosh and warm documentary background music" \
  --contract contracts/return-cut.contract.json \
  --duration 9 --strict-qa --draft -o /tmp/studio-cut.draft.mp4

# Translate non-English dialogue to stacked bilingual captions
5am media edit agent ./footage \
  --prompt "30s story cut with J-cuts, shot-matched grading, and bilingual captions" \
  --subtitle-language en --bilingual-captions --duration 30 --draft -o /tmp/bilingual.draft.mp4

# Educational explainer combining live footage, Motion Studio graphics, and a 3D audio-waveform splat
5am media edit agent ./footage \
  --prompt "35s J-cut explainer using real dialogue and a 3D Gaussian splat audio waveform" \
  --motion auto --duration 35 --aspect 16:9 --strict-qa --draft -o /tmp/jcut-explainer.draft.mp4

# Plan only (writes .vedl, captions, and generated audio; 0 export credits)
5am media edit agent ./footage \
  --prompt "Tight 9s highlight cut" --duration 9 --plan-only -o /tmp/studio-cut.vedl

# Fast follow-up revision reusing cached transcripts and video analysis
5am media edit agent --vedl /tmp/studio-cut.vedl \
  --prompt "Tighten pacing and preserve the original lighting contrast between cameras" \
  --draft -o /tmp/studio-cut-v2.draft.mp4
```

### Equivalent MCP call (`edit_agent`)

AI agents connected over `5am mcp` can invoke the same workflow directly:

```json
{
  "tool": "edit_agent",
  "arguments": {
    "inputs": ["./footage"],
    "prompt": "9s studio return cut matching exposure to cam-a-reference.mp4",
    "output": "/tmp/studio-cut.draft.mp4",
    "draft": true,
    "options": {
      "contract": "contracts/return-cut.contract.json",
      "sounds_prompt": "subtle cut whoosh and warm documentary bed",
      "strict_qa": true
    }
  }
}
```

## Related examples & references

- [Offline Auto Color Grading & LUTs (`examples/auto-lut/`)](../auto-lut/README.md) — `5am media edit auto-lut` for Rec.709, Apple Log, Sony S-Log3, Canon Log 2, and `--input-profile log3g10`
- [VEDL Video Editing (`examples/vedl/`)](../vedl/README.md) — Five hand-editable VEDL scripts covering framing, J/L-cuts, SFX, LUT/HSL color, and Motion/Splat masters
- [AI Video Editing Guide](https://5am.app/cli/docs/ai-video-clip#agentic-video--sound-editing-media-edit-agent) — Full pipeline, contract schema, and cost breakdown
