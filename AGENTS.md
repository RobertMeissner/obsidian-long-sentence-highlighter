# Long Sentence Highlighter — agent context

Obsidian community plugin `obsidian-long-sentence-highlighter`: highlights sentences
longer than a configurable word count in the editor via a CodeMirror 6 decoration
field. This file is the single source of truth for how agents work in this repo. Keep it
versioned with the code and update it whenever a convention below changes. Do not
duplicate `README.md` here.

## Stack

- TypeScript (`strict: true`, plus `noUncheckedIndexedAccess`) bundled by esbuild to a
  single `main.js` at the repo root. Package manager is **npm only** — do not introduce
  pnpm/yarn.
- Runtime deps: `@codemirror/state`, `@codemirror/view` (externalized by esbuild, provided
  by Obsidian). Dev deps: `obsidian` (types only), `esbuild`, `typescript`, `eslint` +
  `eslint-plugin-obsidianmd`, `prettier`, husky/commitlint/nano-staged.
- Tooling is standardized across the author's other plugin repos (see
  `obsidian-text-placement`): `node:test` tests bundled by `esbuild.test.mjs`, ESLint 10
  flat config (`eslint.config.mts`), prettier, dependabot + automerge workflow.

## Commands (definition of done)

```bash
npm ci            # install (npm ci in CI)
npm run dev       # watch-mode build
npm run build     # tsc --noEmit + production bundle — must pass before every commit
npm test          # node:test in tests/, bundled by esbuild.test.mjs into .test-dist/ — must pass
npm run lint      # ESLint flat config with obsidianmd rules — must pass
npm run format    # prettier --write .
npm run format:check   # CI gate
npm run version   # bump manifest.json version + versions.json entry (before tagging)
```

## Layout & conventions

- `src/main.ts` is the plugin lifecycle entry (onload/onunload/commands) plus the
  CodeMirror wiring; all sentence logic lives in the pure module `src/sentenceUtils.ts`
  so tests never need the Obsidian runtime. Settings in `src/settings.ts`.
- Developer tests live in `tests/` as `node:test` cases. `npm test` bundles them with
  `esbuild.test.mjs` into `.test-dist/` (gitignored) and runs `node --test`.
  `tests/obsidian-stub.ts` is a test double for the types-only `obsidian` package,
  aliased in `esbuild.test.mjs`.
- Formatting: prettier (`.prettierrc`: tabs, single quotes, width 120). Pre-commit hook
  (husky + nano-staged) runs prettier + eslint on staged files; commit messages follow
  conventional commits (commitlint).
- UI copy: sentence case, short, no jargon. Build DOM with `createEl`/`createDiv` —
  never `innerHTML`. Styling via CSS classes in `styles.css` using Obsidian CSS
  variables; runtime color values are exposed as CSS custom properties set with
  `body.style.setProperty()` — never attach `<style>` elements.
- Use `this.app`, never the global `app`. Register listeners with `this.register*`
  helpers; remove injected DOM and disconnect observers in `onunload`.
- Command IDs are stable once released — never rename them.
- Prefer `async/await`, `const`/`let` (never `var`).

## CI & releases

- `.github/workflows/lint.yml` ("Node.js build") runs on every push/PR across Node
  20/22/24: `npm ci`, build, test, lint. `ci.yml` additionally runs format:check and
  builds on `master`.
- Dependabot (`.github/dependabot.yml`, npm monthly) PRs are auto-merged by
  `.github/workflows/automerge.yml`, which waits for the `lint.yml` run on the PR head
  SHA and squash-merges.
- Pushing a tag triggers `.github/workflows/release.yml`: build, attest provenance,
  draft GitHub release tagged exactly as `manifest.json` `version` (no `v` prefix) with
  `main.js`, `manifest.json`, `styles.css` attached.
- Never commit `main.js`, `node_modules/`, or `.test-dist/`.

## Agent do/don't

**Do**

- Keep pure logic in `src/sentenceUtils.ts` and test it in `tests/`.
- Keep commands' IDs stable; provide defaults and validation in settings.
- Make unload idempotent — no leaked listeners, intervals, or observers.

**Don't**

- Add network calls, telemetry, or remote code.
- Store or transmit vault contents.
- Commit build artifacts.

## References

- Sample plugin: https://github.com/obsidianmd/obsidian-sample-plugin
- Plugin guidelines: https://docs.obsidian.md/plugins/releasing/guidelines
- API docs: https://docs.obsidian.md
