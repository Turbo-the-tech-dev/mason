# Repository Guidelines

## Project Structure & Module Organization
- `src/` is the single-page app core: `main.js` bootstraps Vite, `components/` holds React views, `hooks/` captures reusable state hooks, `lib/` keeps domain helpers, and `utils/` stores stateless utilities. Follow the existing layout when adding new UI slices or helpers.
- `public/` keeps static assets (`assets/` for illustrations and `icons/` for glyphs) that Vite copies to the build output.
- `tests/unit/` mirrors UI modules for fast Vitest runs; `tests/integration/` is reserved for multi-component regressions. Supplement the empty `docs/` and `workflows/` folders with architecture notes or CI definitions as they stabilize.

## Build, Test, and Development Commands
- `npm install` (dependency install) and `npm run dev` (Vite dev server) are the basic loop.
- `npm run build` produces the production bundle and `npm run preview` serves that bundle locally.
- `npm run test` runs Vitest; add `--runInBand` or file globs when isolating a suite.
- `npm run lint` applies ESLint to `src/`, and `npm run format` enforces Prettier across the repo.

## Coding Style & Naming Conventions
Use the 2-space indentation that Vite/Prettier defaults to; keep components in PascalCase (`FeatureCard.jsx`) and hooks in camelCase (`useCursorTheme.js`). Keep shared logic in `src/lib` when it operates on domain data, and keep pure helpers (formatters, guards) in `src/utils`. Prefer descriptive exports to keep imports readable, e.g., `import { buildPrompt } from '../lib/prompts';`.

## Testing Guidelines
Vitest powers both fast unit and eventual integration runs. Place new tests beside the corresponding directory with the `.test.js` suffix (`tests/unit/App.test.js`). Use `describe`/`it` chains for component behaviors, mock async hooks via `vitest.mock`, and document why each integration fixture exists. Always run `npm run test` before pushing changes that touch components.

## Commit & Pull Request Guidelines
Use structured messages like `feat(ui): add prompt selector` or `fix(hooks): guard against null`. Briefly describe what changed and why, reference issue numbers in the description, and call out manual steps so reviewers can reproduce the bug (screenshots are welcome for UI work). Every PR should mention which commands were run (e.g., `npm run lint`, `npm run test`).

## Security & Configuration Tips
Never commit secrets; keep API keys in `env.local`/`env.local.example` (add the latter if it does not exist). Review new dependencies for browser compatibility and keep `public/` free of credentials.
