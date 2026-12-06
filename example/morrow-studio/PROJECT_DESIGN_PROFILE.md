# Morrow Studio — approved original visual identity

The [machine-readable profile](PROJECT_DESIGN_PROFILE.json) records the original warm-editorial style and actual source. Design identity approved by the owner in the conversation on 2026-12-06; this is not a compliance approval. Runtime files restored byte-for-byte from af40702f4082a23d9f295edbd1a9b29e284870071d90a03c9c002bcc2910885f. Original application version 1.0.0 is retained; EFDS revision is 1.0.2-fix1. The canonical specification §5.9.1 explains the reference's meaning.

# Project Design Profile — Morrow Studio

```yaml
project:
  name: Morrow Studio
  version: 1.0.0
  status: demo
  foundation: ELT Group Global UI Design System 1.0.0
  framework: minimal
  platform: web

design:
  direction: warm-editorial
  visual_density: adaptive
  shell: minimal
  navigation: responsive-sidebar-and-bottom-navigation

theme:
  default: system
  modes: [light, dark]
  persistence: local-storage

color:
  primary: "#607B68"
  accent: "#C98265"
  foundation: muted-natural
  semantic_roles: [primary, surface, text, border, success, warning]

typography:
  display: "Source Serif 4, Georgia, serif"
  ui: "DM Sans, system sans-serif"
  cjk_fallback: "Noto Sans CJK / system fonts"

shape:
  control_radius: 10px
  card_radius: 16px
  dialog_radius: 20px

icons:
  style: outlined
  source: inline-svg
  emoji_as_function_icons: false

localization:
  supported: [zh-CN, en, ja, sv]
  fallback: en

accessibility:
  target: WCAG 2.2 AA intent
  keyboard_focus: visible
  reduced_motion: supported
  semantic_landmarks: enabled

updates:
  channel: stable-demo
  provider: none
```

## Design decisions

- Uses the Minimal Framework because this is a self-contained demonstration site.
- Uses muted sage, warm neutral surfaces and a restrained terracotta accent.
- Uses serif display typography with a readable sans-serif UI stack.
- Uses a desktop sidebar and a mobile bottom navigation while preserving the same information architecture.
- Keeps theme and language together in Settings and also exposes compact global controls.
- Uses semantic color roles and a parallel dark palette rather than inverting the light palette.
- Uses inline outlined SVG icons; no emoji are used as functional icons.
- All metrics and chart values are labelled as demo data. No live service or backend is implied.


The historical YAML above is the original record, not current conformance evidence. In particular its font names and fallback claim do not fully match actual runtime CSS/JS; the JSON profile records the actual implementation and known gaps. See QUALITY_REPORT.md.
