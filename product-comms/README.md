# Bundle Product Hub

Internal web app for FY27 product communication at Wayfindr. One place for the FY27 product roadmap (prioritization, phase timeline and Show and Tell), the Bundle demo environment and prototypes, feedback to the product team, and a guideline, demo video and exam per module.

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
| Demo videos | `videos` per module in `src/data/modules.ts` (YouTube ID, title, length), thumbnail in `public/video/thumbs/<id>.jpg` |
| Exams | Google Drive folder linked from `config.links.examFolder` |
| Prioritization | `src/data/prioritization.json`, copied from the Prod roadmap tab of the FY27 sheet |
| Phase timeline | `src/data/timeline.json`, or let the sync workflow write it from Jira project FY27 |
| Show and Tell sessions | `src/data/showtell.json` |
| Teams in the sign-in form | `src/data/team.ts` |

## Roadmap sync from Jira Product Discovery

`scripts/sync-jira.mjs` reads the FY27 discovery project and rewrites `timeline.json` (module, phase, project start, project target, squad). The `Sync roadmap` workflow runs it each weekday morning and commits the result. Set repository variables `JIRA_SITE` (wayfindr.atlassian.net) and `JPD_PROJECT_KEY` (FY27), and secrets `JIRA_EMAIL` and `JIRA_API_TOKEN`. The prioritization tab is not synced: paste new rows into `prioritization.json` when the sheet changes.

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

The artifact host cannot attach the GitHub Pages build directly, so `scripts/single-file.mjs` folds the artifact build into one HTML file (`dist-artifact/bundle-product-hub.html`) that is uploaded as the artifact's `index.html`. The landing video stays separate, so upload the `video` folder beside it:

```bash
node scripts/single-file.mjs
```

## Landing video

`public/video/landing.mp4` is a silent loop cut from the first 6.4 seconds of the supplied clip, with the end blended into the start. The rest of the clip shows a mock website with another company name and button, so it is left out. `landing-poster.jpg` shows while the video loads and for people who prefer reduced motion.
