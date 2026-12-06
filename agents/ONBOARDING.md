# Context-free Agent onboarding

1. Resolve the supplied EFDS ref to a real Git commit. Record it with version and source URI in the target project's lock; never write a guessed SHA.
2. Read every section of specification/EFDS.md (use chunked reads if context is limited), including §2.2, §21, §22 and §23; check against compliance/coverage.json.
3. Read existing target instructions, source and Profile. If none, choose minimal/full, platforms, density, palette (Morrow Studio §5.9.1 by default, Graphite as a neutral alternative), actual typography/icon system and navigation. Create a small Profile. Ask only material conflicts; don't ask minor design choices.
4. Import just applicable tokens or map to native theme. Use §5.9.2 to reproduce the selected Web reference from one pinned revision. On desktop, prioritize the Morrow shell under §3.4.1. Inspect relevant examples and patterns; they are non-normative as implementation compliance evidence, but original Morrow Studio is the owner's approved aesthetic reference. Do not recolor it to Graphite or interpret a green/blue foundation as a violation by hue alone. Do not ship gallery controls in products.
5. For new UI choose content-first layout; for refactors baseline routes, interactions and data contracts before edits. For audit report each applicable rule, evidence and suggested minimal fix; do not modify without authorization.
6. Verify on real target platforms and record results; unknown is NOT_TESTED, not PASS. No release claim with blockers or missing required evidence.

## Target lock example

```json
{"repository":"https://github.com/ELT17604/EFDS","version":"1.0.2-fix1","commit":"REPLACE_WITH_RESOLVED_COMMIT","profile":"PROJECT_DESIGN_PROFILE.json"}
```
This is a template, not a valid actual lock. Resolve the SHA and use the same revision for all files. Do not embed access tokens or send private content to unauthorized services.
