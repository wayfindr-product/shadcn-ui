/**
 * Everything the product team is likely to change lives here, so a content
 * update is a one-file edit rather than a code change.
 */
export const config = {
  appName: "Bundle Product Hub",
  fiscalYear: "FY27",
  ownerTeam: "product team",
  /** Only addresses on these domains can sign in. */
  allowedDomains: ["wayfindr.io"],

  /** Optional Google Apps Script web-app URL. When set, sign-ins, module
   *  completions, quiz scores and feedback are POSTed there and land in a
   *  Google Sheet. See scripts/apps-script/README.md. Leave empty to keep
   *  everything in the browser only. */
  trackingWebhook: "",
  /** Optional published-CSV URL of the "scores" tab of that sheet. When set,
   *  rankings show the whole company instead of this browser only. */
  leaderboardCsv: "",

  jiraSite: "wayfindr.atlassian.net",
  demoPlaylistId: "PLAFYB2c5n31c",
  links: {
    demoEnvironment: "https://testing.bundle.wayfindr.io/",
    demoAdminEnvironment: "https://admin.testing.bundle.wayfindr.io/",
    productionClient: "https://bundle.wayfindr.io/",
    productionAdmin: "https://admin.bundle.wayfindr.io/",
    productPage: "https://wayfindr.io/technology/bundle/",
    guidelinesSpace: "https://wayfindr.atlassian.net/wiki/spaces/GS/overview",
    helpCenter: "https://wayfindr.atlassian.net/wiki/spaces/KB/overview",
    roadmapSheet: "https://docs.google.com/spreadsheets/d/1qXz8NbaAtbbFaXrlu4HyurMeyi4D3Oct6G42tJ-EfjM/edit",
    jiraDiscoveryProduct: "https://wayfindr.atlassian.net/jira/polaris/projects/FY27/ideas/view/a34acb2c-a866-4ace-8e2c-9b7b3ed4020e",
    /** Jira Product Discovery "Create idea" form. Feedback goes here as ideas. */
    jiraDiscoveryIdeaForm: "",
    demoPlaylist: "https://youtube.com/playlist?list=PLAFYB2c5n31c",
    examFolder: "https://drive.google.com/drive/folders/1fe08Y6IripWen4fMd_90Q7jBLpOptmlo?usp=sharing",
  },

  /** Clickable prototypes for sales and marketing demos. Add artifact links here. */
  playground: [
    {
      title: "Screen guidelines",
      description: "Every Bundle 2.0 screen with the rules behind it: what each field means, who sees it and what happens next.",
      url: "https://claude.ai/artifact/QhshCV9U6FZsumpvc2gews",
      tag: "Reference",
      cta: "Open screen guidelines",
    },
    {
      title: "Prototype",
      description: "A clickable Bundle 2.0, starting at the client dashboard. Use it to show a flow before it is live.",
      url: "https://claude.ai/artifact/H9SbZez1Wgj2LdQHckHM7k#client-dashboard",
      tag: "Prototype",
      cta: "Open prototype",
    },
  ] as { title: string; description: string; url: string; tag: string; cta: string }[],
}

export type Config = typeof config

/** True when built for the claude.ai artifact host, which blocks iframes of
 *  other sites, window.open and path-style hashes. */
export const inArtifact = import.meta.env.VITE_ARTIFACT === "1"
