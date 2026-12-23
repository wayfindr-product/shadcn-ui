#!/usr/bin/env node
/**
 * Pulls ideas from a Jira Product Discovery project and writes
 * src/data/roadmap.json in the shape the Timeline page reads.
 *
 * Env: JIRA_SITE (e.g. wayfindr.atlassian.net), JIRA_EMAIL, JIRA_API_TOKEN,
 *      JPD_PROJECT_KEY (the discovery project key), optional JPD_JQL.
 *
 * Field mapping is deliberately simple. Edit `mapIssue` once you know which
 * JPD fields hold status, workstream and the start and target dates.
 */
import { writeFile } from "node:fs/promises"

const { JIRA_SITE, JIRA_EMAIL, JIRA_API_TOKEN, JPD_PROJECT_KEY, JPD_JQL } = process.env
if (!JIRA_SITE || !JIRA_EMAIL || !JIRA_API_TOKEN || !JPD_PROJECT_KEY) {
  console.error("Missing JIRA_SITE, JIRA_EMAIL, JIRA_API_TOKEN or JPD_PROJECT_KEY. Nothing changed.")
  process.exit(0)
}

const auth = "Basic " + Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString("base64")
const jql = JPD_JQL || `project = ${JPD_PROJECT_KEY} ORDER BY rank ASC`

async function search() {
  const issues = []
  let nextPageToken
  do {
    const url = new URL(`https://${JIRA_SITE}/rest/api/3/search/jql`)
    url.searchParams.set("jql", jql)
    url.searchParams.set("maxResults", "100")
    url.searchParams.set("fields", "summary,status,labels,created,duedate,description,customfield_*")
    if (nextPageToken) url.searchParams.set("nextPageToken", nextPageToken)
    const res = await fetch(url, { headers: { Authorization: auth, Accept: "application/json" } })
    if (!res.ok) throw new Error(`Jira ${res.status}: ${await res.text()}`)
    const data = await res.json()
    issues.push(...data.issues)
    nextPageToken = data.nextPageToken
  } while (nextPageToken)
  return issues
}

const STATUS_MAP = { done: "Live", "in progress": "In development", committed: "Committed", "now": "In development", next: "Committed", later: "Exploring", "parking lot": "Exploring" }

function mapIssue(issue, i) {
  const f = issue.fields
  const raw = (f.status?.name || "").toLowerCase()
  const status = STATUS_MAP[raw] || "Exploring"
  const created = (f.created || "").slice(0, 10)
  const due = f.duedate || null
  // Fall back to a one-quarter window from creation when JPD has no dates.
  const start = due ? new Date(new Date(due).setMonth(new Date(due).getMonth() - 3)).toISOString().slice(0, 10) : created
  const end = due || new Date(new Date(created).setMonth(new Date(created).getMonth() + 3)).toISOString().slice(0, 10)
  return {
    key: issue.key,
    title: f.summary,
    initiative: f.labels?.[0] || "Roadmap",
    workstream: f.labels?.[1] || "Core Platform",
    status,
    priority: i + 1,
    start,
    end,
    requestedBy: "",
    outcome: plain(f.description),
  }
}

function plain(adf) {
  if (!adf || typeof adf !== "object") return ""
  const out = []
  const walk = (n) => { if (n.text) out.push(n.text); (n.content || []).forEach(walk) }
  walk(adf)
  return out.join(" ").slice(0, 240)
}

const issues = await search()
const json = { source: `Synced from Jira Product Discovery project ${JPD_PROJECT_KEY}`, updatedAt: new Date().toISOString().slice(0, 10), items: issues.map(mapIssue) }
await writeFile(new URL("../src/data/roadmap.json", import.meta.url), JSON.stringify(json, null, 2) + "\n")
console.log(`Wrote ${json.items.length} roadmap items.`)
