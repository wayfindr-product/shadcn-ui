#!/usr/bin/env node
/**
 * Pulls ideas from the FY27 Jira Product Discovery project and writes
 * src/data/timeline.json in the shape the roadmap page reads.
 *
 * Env: JIRA_SITE (e.g. wayfindr.atlassian.net), JIRA_EMAIL, JIRA_API_TOKEN,
 *      JPD_PROJECT_KEY (FY27), optional JPD_JQL.
 *
 * Field ids below are the FY27 project's own, read on 2026-12-28.
 */
import { writeFile } from "node:fs/promises"

const { JIRA_SITE, JIRA_EMAIL, JIRA_API_TOKEN, JPD_PROJECT_KEY, JPD_JQL } = process.env
if (!JIRA_SITE || !JIRA_EMAIL || !JIRA_API_TOKEN || !JPD_PROJECT_KEY) {
  console.error("Missing JIRA_SITE, JIRA_EMAIL, JIRA_API_TOKEN or JPD_PROJECT_KEY. Nothing changed.")
  process.exit(0)
}

const F = { module: "customfield_10352", moduleList: "customfield_10367", phase: "customfield_10368", start: "customfield_10360", target: "customfield_10359", team: "customfield_10001" }
const auth = "Basic " + Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString("base64")
const jql = JPD_JQL || `project = ${JPD_PROJECT_KEY} ORDER BY rank ASC`

async function search() {
  const issues = []
  let nextPageToken
  do {
    const url = new URL(`https://${JIRA_SITE}/rest/api/3/search/jql`)
    url.searchParams.set("jql", jql)
    url.searchParams.set("maxResults", "100")
    url.searchParams.set("fields", ["summary", "status", ...Object.values(F)].join(","))
    if (nextPageToken) url.searchParams.set("nextPageToken", nextPageToken)
    const res = await fetch(url, { headers: { Authorization: auth, Accept: "application/json" } })
    if (!res.ok) throw new Error(`Jira ${res.status}: ${await res.text()}`)
    const data = await res.json()
    issues.push(...data.issues)
    nextPageToken = data.nextPageToken
  } while (nextPageToken)
  return issues
}

/** JPD date fields arrive as a JSON string: {"start":"2027-01-04","end":"2027-01-04"}. */
const day = (v) => { try { return (typeof v === "string" ? JSON.parse(v) : v)?.start ?? null } catch { return null } }
const norm = (s) => (s || "").replace(/\s*-\s*Phase 2/i, " Phase 2").replace(/\bmanagement\b/, "Management").trim()

function mapIssue(issue) {
  const f = issue.fields
  return {
    key: issue.key,
    module: norm(f[F.module]) || f[F.moduleList]?.[0]?.value || "Unassigned",
    phase: f[F.phase]?.[0]?.value ?? null,
    summary: (f.summary || "").trim(),
    start: day(f[F.start]),
    end: day(f[F.target]),
    status: f.status?.name ?? "",
    team: f[F.team]?.name ?? null,
  }
}

const issues = await search()
const json = { source: `Jira Product Discovery project ${JPD_PROJECT_KEY}`, updatedAt: new Date().toISOString().slice(0, 10), items: issues.map(mapIssue) }
await writeFile(new URL("../src/data/timeline.json", import.meta.url), JSON.stringify(json, null, 2) + "\n")
console.log(`Wrote ${json.items.length} ideas.`)
