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
