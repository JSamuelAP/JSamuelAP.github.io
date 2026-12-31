# AGENTS.md

Single source of instructions for code agents (including Claude Code) working in this repository.

Do not create `CLAUDE.md` or `CLAUDE.local.md` in this repository. This file is the only source; if either file exists, Claude Code stops reading this one.

## Project

This repository contains JSamuel's personal portfolio: a static site built with **Astro**, **TypeScript**, **Tailwind CSS**, and **DaisyUI**, with unit tests written for **Vitest**. The site is deployed to GitHub Pages.

- `src/pages/` composes the page.
- `src/components/` contains the page sections and UI components.
- `src/config/` holds the structured data for education, experience, navigation, projects, and skills.
- `src/layouts/BaseLayout.astro` provides the shared layout and metadata.
- `src/styles/global.css` configures Tailwind CSS and DaisyUI.
- `src/utils/utils.ts` contains shared utility functions.
- `tests/` contains Vitest tests for configuration data and utilities.
- `public/` contains static assets that are not processed by Astro.
- `.github/` contains the CI workflow, Dependabot configuration, and issue and pull request templates.

## Commands

Use Node.js `>=22.23.4` (CI uses Node.js 26 LTS from `.nvmrc`) and npm. Install dependencies with `npm install`.

| Task                                                | Command                        |
| --------------------------------------------------- | ------------------------------ |
| Start the development server with host access       | `npm run dev`                  |
| Build the production site into `dist/`              | `npm run build`                |
| Preview the production build locally                | `npm run preview`              |
| Run the Astro CLI                                   | `npm run astro`                |
| Run Astro type and template diagnostics             | `npm run check`                |
| Run all unit tests once                             | `npm test`                     |
| Run unit tests in watch mode                        | `npm run test:watch`           |
| Lint `src/**/*.{js,ts,astro}` with ESLint           | `npm run lint`                 |
| Lint and automatically fix source files             | `npm run lint:fix`             |
| Format supported files with Prettier                | `npm run format`               |
| Check formatting without changing files             | `npm run format:check`         |
| Run the staged-file fixes configured for pre-commit | `npx lint-staged`              |
| Validate a commit message with Commitlint           | `npx commitlint --edit <file>` |

CI runs `npm run format:check`, `npm run lint`, `npm test`, `npm run check`, and `npm run build`. All five checks must pass locally before opening a pull request. The Husky `pre-commit` hook runs `lint-staged`, which applies `eslint --fix` to staged source files and `prettier --write` to all staged files, and the `commit-msg` hook runs Commitlint. The Husky hooks are installed by `npm install` through the `prepare` script. A push to `main` or a manual `workflow_dispatch` run on `main` deploys to GitHub Pages only after the `validate` job passes; pull requests never deploy.

## Git workflow

Use the GitHub CLI (`gh`) for issues and pull requests, and follow the templates in `.github/`.

1. Issues are optional for small changes such as typos, formatting, and trivial documentation updates; they are recommended for features and refactors. Dependabot pull requests are exempt. When an issue is useful, create it with `gh issue create --label <label>` and a body that uses the relevant fields from `.github/ISSUE_TEMPLATE/` as `### <Field label>` headings, matching an issue created through the web UI.
2. Create a branch from `main`:
   - If there is an issue, name the branch `<type>/<issue-number>-<slug>`, for example `feat/42-dark-mode` or `docs/55-improve-agents`.
   - If there is no issue, name the branch `<type>/<slug>`, for example `docs/contributor-workflow`.
   - Use a Conventional Commits type such as `feat`, `fix`, `refactor`, `test`, `docs`, `ci`, or `chore`.
3. Open a pull request to `main`. Do not push directly to `main`. Follow `.github/pull_request_template.md`, reference the issue with `Closes #<number>` in **Related issue** when one exists, or write `N/A` when it does not, and add the matching label with `gh pr create --label <label>`.
4. Pull requests are squash-merged, so the pull request title becomes the commit on `main`. Write it in Conventional Commits format.

### Labels

Use labels that already exist in the repository; check them with `gh label list` before creating an issue or pull request.

- Choose one type label: `enhancement` (feature), `bug`, `documentation`, or `dependencies`.
- Add an extra label when it applies: `ui`, `ux`, or `accessibility`.
- Do not use `security`, `api`, or triage labels such as `duplicate`, `invalid`, `wontfix`, `question`, `good first issue`, or `help wanted` when creating an issue or pull request.

## Specifications

There is no specification process and no `docs/specs/` directory. When an issue exists, write acceptance criteria in the issue. For durable design decisions, add a brief design note to the issue or pull request description instead of creating a specification file.

## Language

Repository artifacts are written in English: README, AGENTS, issue and pull request templates, workflows, code comments, metadata, commit messages, issues, and pull request descriptions. Spanish is reserved for content visible on the site and the data in `src/config/`.

## Conventions

- Use TypeScript and Astro components with strict typing; run `npm run check` after changing components, configuration data, or types.
- Update or add Vitest tests under `tests/` when changing behavior in `src/config/` or `src/utils/`.
- Keep formatting and lint rules as configured; do not bypass the checks or hooks.
- Keep the site static and dependency-light; do not add a backend, analytics, or secrets. The site requires no environment variables.
- Never commit credentials, tokens, or private keys. Files matching `.env*`, `*.pem`, `*.key`, and `secrets/` are ignored.
- Preserve accessibility when changing markup, navigation, focus behavior, or visual styles.
- Keep visible copy in Spanish unless the task explicitly changes the site language.
