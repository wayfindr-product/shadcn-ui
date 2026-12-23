/**
 * Google Apps Script web app that receives events from the Bundle Product Hub
 * and writes them to this spreadsheet. Deploy as a web app, "Execute as: me",
 * "Who has access: Anyone", then paste the /exec URL into
 * src/lib/config.ts as trackingWebhook.
 *
 * Sheets created on first run:
 *   events  - one row per event (sign-ins, views, quiz attempts, feedback)
 *   scores  - one row per person, recomputed on each event. Publish this tab
 *             as CSV (File > Share > Publish to web) and paste the link into
 *             config.leaderboardCsv so rankings show the whole company.
 */
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var events = ss.getSheetByName("events") || ss.insertSheet("events");
  if (events.getLastRow() === 0) events.appendRow(["at", "type", "email", "name", "department", "payload"]);
  var ev = JSON.parse(e.postData.contents);
  events.appendRow([ev.at, ev.type, ev.email || "", ev.name || "", ev.department || "", JSON.stringify(ev.payload || {})]);
  recomputeScores_(ss);
  return ContentService.createTextOutput("ok");
}

function recomputeScores_(ss) {
  var events = ss.getSheetByName("events");
  var rows = events.getDataRange().getValues().slice(1);
  var people = {};
  rows.forEach(function (r) {
    var email = r[2]; if (!email) return;
    var p = people[email] || (people[email] = { name: r[3], department: r[4], curious: 0, attempts: {}, firstByModule: {} });
    var payload = {}; try { payload = JSON.parse(r[5] || "{}"); } catch (err) {}
    if (r[1] === "viewed") p.curious += 10;
    if (r[1] === "quiz") {
      var m = payload.moduleId, pct = Number(payload.pct) || 0;
      if (!(m in p.firstByModule)) p.firstByModule[m] = pct;
      if (!(m in p.attempts) || pct > p.attempts[m].pct) p.attempts[m] = { pct: pct, passed: !!payload.passed };
    }
  });
  var out = [["name", "department", "sharp", "curious", "fast", "total", "passed"]];
  Object.keys(people).forEach(function (email) {
    var p = people[email], mods = Object.keys(p.attempts), sum = 0, fast = 0, passed = 0, quiz = 0;
    mods.forEach(function (m) { sum += p.attempts[m].pct; fast += Math.max(0, p.attempts[m].pct - p.firstByModule[m]); if (p.attempts[m].passed) passed++; quiz += p.attempts[m].pct + (p.attempts[m].passed ? 25 : 0); });
    out.push([p.name, p.department, mods.length ? Math.round(sum / mods.length) : 0, p.curious, fast, quiz + p.curious, passed]);
  });
  var scores = ss.getSheetByName("scores") || ss.insertSheet("scores");
  scores.clearContents();
  scores.getRange(1, 1, out.length, out[0].length).setValues(out);
}
