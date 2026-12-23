# Tracking sheet setup

Ten minutes, no servers.

1. Create a Google Sheet called "Bundle Product Hub tracking".
2. Open Extensions, Apps Script, paste `Code.gs`, save.
3. Deploy, New deployment, type Web app. Execute as: me. Who has access: Anyone. Copy the `/exec` URL.
4. Paste it into `src/lib/config.ts` as `trackingWebhook`.
5. After the first event arrives, a `scores` tab appears. Publish that tab as CSV: File, Share, Publish to web, pick the `scores` sheet and CSV. Paste the link into `leaderboardCsv`.

Sign-ins, guideline views, quiz attempts and feedback now land in the `events` tab with the person's work email. Rankings on the Dashboard and Learn pages read the `scores` tab for the whole company.

Only Wayfindr people see the app, but the published CSV is readable by anyone with the link, so it holds names and scores only, never emails.
