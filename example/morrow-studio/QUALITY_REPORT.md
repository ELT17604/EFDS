# Quality report — original visual reference

Owner approved the original appearance on 2026-12-06 and requested restoration. Runtime HTML, CSS, JS and logo restored from af40702f4082a23d9f295edbd1a9b29e284870071d90a03c9c002bcc2910885f. Visual identity approval is not WCAG or full EFDS approval. Original version 1.0.0; EFDS 1.0.2-fix1.

| Check | Status | Evidence |
|---|---|---|
| Original source restoration | PASS (source) | Git tree reuses original four blob IDs; visual rendering not tested |
| Original neutral/tinted foundation | Accepted design direction | Canonical §5.4, §5.9.1; no hue-based exclusion |
| Light muted / Canvas | FAIL (normal text) | #929b91 / #f5f5ef: 2.62:1 |
| Light muted / Surface | FAIL (normal text) | #929b91 / #fffefa: 2.84:1 |
| Dark muted / Surface | FAIL (normal text) | #87968a / #252f29: 4.46:1 |
| Dark white button / Primary | FAIL (normal text) | #ffffff / #a4bda8: 2.01:1 |
| Manual sidebar toggle / system language detection | FAIL (source) | Original runtime has responsive sidebar only and zh-CN initial fallback |
| Brand footer exact text / About metadata | Known deviation | Original display retained; separate narrow repair needed |
| Chromium, screenshots, keyboard, screen reader, performance | NOT_TESTED | Original visual approval is not actual current rendering evidence |

The prior Graphite rewrite is not the approved visual baseline. First Actions run 47640615690 failed at checkout; no UI test executed. Do not declare full compliance or silently redesign to clear known issues. Local contrast/behavior fixes should preserve the original style and be reviewed against actual screenshots. No release claim.
