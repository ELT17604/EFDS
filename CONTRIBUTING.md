# Contributing

Read [AGENTS.md](AGENTS.md) and [GOVERNANCE.md](GOVERNANCE.md) before making changes.

Edit design rules in the [specification](specification/EFDS.md) and keep generated files in sync. Keep changes focused; do not introduce placeholder files or unrelated architecture changes.

Run `python3 scripts/validate.py`. For changes to example JavaScript, also run the relevant `node --check` (for Morrow Studio, `node --check example/morrow-studio/app.js`). See the [browser test guide](tests/browser/README.md).

In your pull request, describe the changes, scope, actual test results and any deviations. Report untested items as such.
