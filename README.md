# JSamuel's Portfolio

[![CI](https://github.com/JSamuelAP/JSamuelAP.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/JSamuelAP/JSamuelAP.github.io/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

I built this static website to showcase my skills, experience, projects, and education as a software developer. The site content is currently in Spanish.

![Screenshot of the main page](docs/images/screenshot.jpg)

## Table of Contents

- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [Quality and CI/CD](#quality-and-cicd)
- [Security](#security)
- [Roadmap](#roadmap)
- [Contact](#contact)
- [License](#license)

## Demo

I publish the site at [https://jsamuelap.github.io/](https://jsamuelap.github.io/).

## Features

I designed the site with a responsive, minimalist layout that includes:

- An introduction and my contact details
- My technical skills
- My work experience
- My featured projects
- My education

## Tech Stack

These are the technologies I use to build and maintain the project.

### Frontend

![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-1AD1A5?logo=daisyui&logoColor=white)

### Tools

![Prettier](https://img.shields.io/badge/Prettier-F7B93E?logo=prettier&logoColor=gray)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?logo=vitest&logoColor=white)
![Commitlint](https://img.shields.io/badge/Commitlint-black?logo=commitlint&logoColor=white)
![Lint-staged](https://img.shields.io/badge/lint--staged-red)
![Husky](https://img.shields.io/badge/Husky-gray)
![Dependabot](https://img.shields.io/badge/Dependabot-025E8C?logo=dependabot&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white)

## Project Structure

I organize the repository as follows:

```text
JSamuelAP.github.io/
├── .github/
│   ├── dependabot.yml                  # Weekly npm and GitHub Actions updates
│   └── workflows/
│       └── ci.yml                      # Validation and GitHub Pages deployment
├── .husky/
│   ├── commit-msg                      # Commitlint hook
│   └── pre-commit                      # lint-staged hook
├── docs/                               # README screenshot
├── public/
│   ├── CV-Jose-Samuel-Aldana-Perez.pdf # Résumé
│   └── favicon.svg                     # Site favicon
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── projects/               # Project thumbnails
│   │   │   └── skills/                 # Technology icons
│   │   └── jsamuel-logo.svg            # Main logo
│   ├── components/
│   │   ├── BottomNavbar.astro          # Mobile navigation dock
│   │   ├── CardProject.astro           # Project card
│   │   ├── Education.astro             # Education section
│   │   ├── Experience.astro            # Work experience section
│   │   ├── Footer.astro                # Footer
│   │   ├── Hero.astro                  # Introduction section
│   │   ├── Navbar.astro                # Desktop navigation bar
│   │   ├── Projects.astro              # Projects section
│   │   ├── SectionContainer.astro      # Section layout and heading
│   │   ├── Skill.astro                 # Skill logo and description
│   │   └── Skills.astro                # Skills section
│   ├── config/
│   │   ├── education.ts                # Education data
│   │   ├── experience.ts               # Work experience data
│   │   ├── navigation.ts               # Navigation menu items
│   │   ├── projects.ts                 # Project data
│   │   └── skills.ts                   # Skills and technologies
│   ├── layouts/
│   │   └── BaseLayout.astro            # Main layout
│   ├── pages/
│   │   └── index.astro                 # Home page
│   ├── styles/
│   │   └── global.css                  # Global styles and Tailwind/DaisyUI setup
│   └── utils/
│       └── utils.ts                    # Utility functions
├── tests/
│   ├── config/                         # Configuration data tests
│   └── utils/
│       └── utils.test.ts               # Utility function tests
├── astro.config.mjs                    # Astro configuration
├── eslint.config.js                    # ESLint configuration
├── package.json                        # Dependencies and scripts
└── vitest.config.ts                    # Vitest configuration
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `>=22.23.4` (CI uses Node.js 26 LTS from `.nvmrc`)
- npm, included with Node.js
- Git

### Commands

I use these commands to set up, run, test, and maintain the project:

| Command                                                          | Description                                         |
| ---------------------------------------------------------------- | --------------------------------------------------- |
| `git clone https://github.com/JSamuelAP/JSamuelAP.github.io.git` | Clone the repository                                |
| `cd JSamuelAP.github.io`                                         | Move into the project directory                     |
| `npm install`                                                    | Install dependencies                                |
| `npm run dev`                                                    | Start the Astro development server with host access |
| `npm run build`                                                  | Build the production site into `dist/`              |
| `npm run preview`                                                | Preview the production build locally                |
| `npm run astro`                                                  | Run the Astro CLI                                   |
| `npm run check`                                                  | Run Astro type and template diagnostics             |
| `npm test`                                                       | Run all unit tests once                             |
| `npm run test:watch`                                             | Run unit tests in watch mode                        |
| `npm run lint`                                                   | Lint source files with ESLint                       |
| `npm run lint:fix`                                               | Lint source files and apply automatic fixes         |
| `npm run format`                                                 | Format supported files with Prettier                |
| `npm run format:check`                                           | Check formatting without changing files             |

## Testing

I use [Vitest](https://vitest.dev/) to test my configuration data and utility functions. The test suite lives in `tests/` and runs in a Node environment configured in `vitest.config.ts`.

- `tests/config/` checks that my education entries have a valid end year, my experience entries have activities and valid date ranges, my navigation has items, my projects have unique IDs and technologies, and my skills have no duplicates.
- `tests/utils/utils.test.ts` covers the `capitalizeFirstLetter` utility.

I run `npm test` for a single test run or `npm run test:watch` while developing. CI runs `npm test` on every pull request and push to `main`.

## Quality and CI/CD

I use Prettier for formatting, ESLint for linting, Astro's `check` command for type and template diagnostics, and Vitest for unit tests. I enforce the same checks locally and in CI:

- Husky installs two Git hooks. `pre-commit` runs `lint-staged`, which applies `eslint --fix` to staged source files and `prettier --write` to all staged files. `commit-msg` runs Commitlint to enforce [Conventional Commits](https://www.conventionalcommits.org/).
- A single GitHub Actions workflow, [`.github/workflows/ci.yml`](.github/workflows/ci.yml), runs on pull requests to `main`, pushes to `main`, and manual `workflow_dispatch` runs.
  - The `validate` job installs dependencies with `npm ci` on Node.js 26 LTS (from `.nvmrc`) and runs `npm run format:check`, `npm run lint`, `npm test`, `npm run check`, and `npm run build`. On `main`, it also configures GitHub Pages and uploads the `dist/` artifact.
  - The `deploy` job runs only on `main`, after `validate` succeeds. It deploys the uploaded artifact to GitHub Pages in the `github-pages` environment.
- Dependabot checks npm dependencies and GitHub Actions weekly, on Mondays. It groups minor and patch updates and uses the `chore(deps):` and `chore(deps-dev):` commit prefixes. I ignore major TypeScript updates for now.
- Before opening a pull request, I run the same five checks locally: `npm run format:check`, `npm run lint`, `npm test`, `npm run check`, and `npm run build`.

## Security

I keep the project simple and low-risk by design:

- This is a static Astro site deployed to GitHub Pages. It has no backend, database, authentication, cookies, analytics, or user-submitted forms.
- It does not require environment variables or secrets. The `.gitignore` file excludes `.env*`, `*.pem`, `*.key`, and `secrets/`.
- Dependencies are locked in `package-lock.json`, CI installs them with `npm ci`, and Dependabot keeps npm packages and GitHub Actions updated every week.
- The CI workflow uses official GitHub Actions and read-only permissions by default. Only the deployment job on `main` receives `pages: write` and `id-token: write`.
- I do not load third-party analytics or tracking scripts.

If you find a security issue, please email me at [aldana.samuel.aprogram@gmail.com](mailto:aldana.samuel.aprogram@gmail.com) instead of opening a public issue. I appreciate responsible disclosure and will look into it as soon as I can.

## Roadmap

These are the improvements I plan to work on next:

- **End-to-end tests** to complement the unit tests
- **Accessibility** improvements
- **Multilingual support**
- **Dark mode**
- **Books section**

## Contact

You can reach me through any of these channels:

[![LinkedIn](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jsamuelap/)

[![GitHub](https://img.shields.io/badge/github-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/JSamuelAP)

[![Email](https://img.shields.io/badge/email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:aldana.samuel.aprogram@gmail.com)

## License

I license the source code in this repository under the [MIT License](LICENSE), with copyright (c) 2025-2026 JSamuel.

The visual assets (logos, images, screenshots, and personal branding) are **not** covered by this license, and I ask that you do not reuse them without my explicit permission.
