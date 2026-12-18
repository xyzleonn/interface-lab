# Review instructions

Failure in this repo means losing user presets/tokens, mutating applied root CSS variables before explicit apply, storing font binaries in `localStorage` instead of IndexedDB, or breaking keyboard/focus accessibility. That's always Important.

- A claim about behavior needs a file and a line as evidence.
- If a bug is part of a pattern, say so, so every case gets fixed.
- When `src/features/tokens/` or `src/features/playground/` changes, check draft-vs-applied isolation and export helpers.
- Skip lockfiles, generated code, and anything `scripts/check.sh` (`lint`, `test`, `build`) already checks.
- Style and naming are a Nit. Report five of those at most.
