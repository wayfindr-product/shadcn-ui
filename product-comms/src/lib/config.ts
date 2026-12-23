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

  links: {
    demoEnvironment: "https://testing.bundle.wayfindr.io/",
    demoAdminEnvironment: "https://admin.testing.bundle.wayfindr.io/",
    productionClient: "https://bundle.wayfindr.io/",
    productionAdmin: "https://admin.bundle.wayfindr.io/",
    productPage: "https://wayfindr.io/technology/bundle/",
    guidelinesSpace: "https://wayfindr.atlassian.net/wiki/spaces/GS/overview",
    helpCenter: "https://wayfindr.atlassian.net/wiki/spaces/KB/overview",
    roadmapSheet: "https://docs.google.com/spreadsheets/d/1qXz8NbaAtbbFaXrlu4HyurMeyi4D3Oct6G42tJ-EfjM/edit",
    jiraDiscoveryProduct: "https://wayfindr.atlassian.net/jira/discovery/share/views/caf4280f-1428-47f0-93ea-a31e2f8d0bf4",
    jiraDiscoveryRollout: "https://wayfindr.atlassian.net/jira/discovery/share/views/a34acb2c-a866-4ace-8e2c-9b7b3ed4020e",
    /** Jira Product Discovery "Create idea" form. Feedback goes here as ideas. */
    jiraDiscoveryIdeaForm: "",
    demoPlaylist: "https://youtube.com/playlist?list=PLAFYB2c5n31c",
  },

  /** Clickable prototypes for sales and marketing demos. Add artifact links here. */
  playground: [
    {
      title: "Freight Desk prototype",
      description: "Purchase orders, bookings and supplier confirmations in the redesigned desk.",
      url: "https://claude.ai/artifact/49y3w6DRqWtVew33D2cAEo",
      tag: "Global Freight",
    },
  ] as { title: string; description: string; url: string; tag: string }[],
}

export type Config = typeof config

/** True when built for the claude.ai artifact host, which blocks iframes of
 *  other sites, window.open and path-style hashes. */
export const inArtifact = import.meta.env.VITE_ARTIFACT === "1"
