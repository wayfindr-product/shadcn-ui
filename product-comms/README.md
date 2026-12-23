# Bundle Product Hub

Internal web app for FY27 product communication at Wayfindr. One place for the roadmap, roll-out and Show and Tell timelines, the Bundle demo environment and prototypes, feedback to the product team, and a short exam per module with rankings.

Static site: React, Vite, Tailwind, shadcn-style components. Hosted on GitHub Pages. No backend; optional Google Sheet for tracking.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

1. Push this folder to its own repository on GitHub.
2. Settings, Pages, Source: GitHub Actions.
3. Push to `main`. The `Deploy to GitHub Pages` workflow builds and publishes.
4. For a custom domain, add it under Settings, Pages, then delete the `BASE_PATH` line in `.github/workflows/deploy.yml`.

## Sign-in and tracking

Sign-in asks for a name, a work email and a team. Only addresses on `allowedDomains` (see `src/lib/config.ts`) get in. This is a courtesy gate, not security: a static site cannot verify a password. Keep the repository private and treat the URL as internal.

To log sign-ins and scores for the whole company, follow `scripts/apps-script/README.md`.

## Content you will edit

| What | Where |
| --- | --- |
| Links, demo URLs, playground prototypes, Jira form | `src/lib/config.ts` |
| Modules, summaries, facts, videos, guideline links | `src/data/modules.ts` |
| Exam questions | `src/data/quizzes.ts` (drafts are marked `draft: true`) |
| Product roadmap | `src/data/roadmap.json`, or let the sync workflow write it |
| Roll-out waves | `src/data/rollout.json` |
| Show and Tell sessions | `src/data/showtell.json` |
| Teams in the sign-in form | `src/data/team.ts` |

## Roadmap sync from Jira Product Discovery

`scripts/sync-jira.mjs` reads a discovery project and rewrites `roadmap.json`. The `Sync roadmap` workflow runs it each weekday morning and commits the result. Set repository variables `JIRA_SITE` and `JPD_PROJECT_KEY`, and secrets `JIRA_EMAIL` and `JIRA_API_TOKEN`. The field mapping in `mapIssue` is a starting point; adjust it to the discovery project's date and status fields.

## Feedback to Jira

When `jiraDiscoveryIdeaForm` is set, feedback opens the Jira Product Discovery idea form with the title and details filled in. Without it, feedback is kept in the browser and marked Logged.

## Design

Brand colors and fonts come from wayfindr.io: navy, gold, green and purple, Nohemi for headings and Lato for text. Delete actions use a trash icon; a cross only closes panels.

## Claude artifact build

The same app can run as a claude.ai artifact, which blocks third-party iframes, popups and path-style URL hashes:

```bash
BASE_PATH=./ OUT_DIR=dist-artifact VITE_ARTIFACT=1 npx vite build
```

Publish the files in `dist-artifact` as the artifact's files.

The artifact host cannot attach the GitHub Pages build directly, so `scripts/single-file.mjs` folds the artifact build into one HTML file (`dist-artifact/bundle-product-hub.html`) that is uploaded as the artifact's only file:

```bash
node scripts/single-file.mjs
```
