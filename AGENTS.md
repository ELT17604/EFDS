# EFDS Agent entry

Read [efds.manifest.json](efds.manifest.json), then the complete [canonical specification](specification/EFDS.md) before any UI work. Its §2.2 resolves conflicts; no summary, example or generated file overrides it. Version 1.0.2-fix1; pin a real Git commit and verify file access. For private-repo access failures request an authorized copy; never fabricate compliance.

Read target project instructions and [Project Design Profile](templates/PROJECT_DESIGN_PROFILE.json) (initialize only if absent), relevant [platform mapping](platforms/README.md), [reference tokens](tokens/README.md), and [quality evidence contract](compliance/README.md). Start new UI from the Morrow Studio theme and component reference. Graphite is a neutral alternative. Read canonical §5.9.1 and the original Morrow Studio reference; preserve existing approved visual identity. Tinted green/blue surfaces are normal options under §5.4, not exceptions. Fix actual contrast/interaction defects locally rather than replacing approved aesthetics. Use native Apple components, Material 3 structure elsewhere, independent light/dark themes, coherent neutral or softly tinted surfaces, four locales and minimal necessary architecture; see正文 for exact constraints. Do not replace existing business logic during UI-only work.

Follow Inspect → Plan → Design → Implement → Verify → Deliver. Keep changes scoped, document decisions and exceptions, execute applicable checks, report PASS/FAIL/NOT_TESTED/NA with evidence. P0 blocks release; P1 requires owner acceptance if unresolved. Do not invent results, update baselines to hide defects, or treat this repo as pixel-identical template.

For work on EFDS itself: edit canonical source first; regenerate/check token and document derivatives; preserve history; run validation; use a review branch. See [governance](GOVERNANCE.md).

Choose the size-appropriate reference in canonical §3.4.1. Preserve original Morrow's aesthetic quality rather than cloning its shell. Linen and Harbor are candidates until owner review; no compliance certification.
