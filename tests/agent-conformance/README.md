# Context-free Agent conformance protocol

Give a new Agent only a pinned EFDS revision, this task and a clean project. Do not include prior conversation. Record model/tool version, access method, prompt, Profile, commit, actual code/screenshots and clause-level verdict. The audit exercised a word counter, a lending catalogue, an editorial workspace and a mobile inventory UI refactor against commit 5dbc292. The word counter reused Linen directly. The refactor was a follow-up to the catalogue agent, so it did not start with a fresh context.

| Task | Focus |
|---|---|
| File conversion tool | Minimal shell, accessible real input and result, theme/locale without extra nav |
| Document reader | Editorial typography, safe Markdown, responsive reading width and TOC |
| Workspace | Palette decision and brand independence, sidebar behavior, aligned layout, real interactions |
| Data monitor | Truthful data, missing/zero/error distinctions, chart alternatives |
| Native Apple | Native controls, system settings, HIG behavior |
| Native Android | M3 adaptive navigation, accessibility and haptics |
| Existing UI refactor | Preserve API/data/behavior, scoped change and real regression tests |

For each case use templates/QUALITY_REPORT.md. Compare deviations across independent agents; do not infer universal compliance from a single model. Owner reviews aesthetic examples before adopting baselines.
