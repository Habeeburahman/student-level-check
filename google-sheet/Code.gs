/* STUDENT LEVEL CHECK: collects every result in this Google Sheet.
   Setup steps are in SETUP.md. Nothing here needs editing. */
var SHEET = 'Results';
var HEAD = ['Id', 'Saved', 'Name', 'Class', 'Number or phone', 'Taken', 'Malayalam step', 'English step', 'Hindi step', 'Maths step', 'Suggested course', 'Teach first', 'Full result (do not edit)'];

function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function sheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), s = ss.getSheetByName(SHEET);
  if (!s) { s = ss.insertSheet(SHEET); s.appendRow(HEAD); s.setFrozenRows(1); s.getRange('1:1').setFontWeight('bold'); }
  return s;
}
// text typed by a visitor must never be read as a formula
function safe(v, n) { v = String(v === undefined || v === null ? '' : v).slice(0, n || 200); return /^[=+\-@\t\r]/.test(v) ? "'" + v : v; }
function step(x) { return typeof x === 'number' && x >= 0 && x <= 5 ? x : ''; }

function doGet() { return reply({ ok: true, service: 'level-check' }); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var raw = e.postData.contents; if (raw.length > 60000) return reply({ ok: false, error: 'size' });
    var d = JSON.parse(raw);

    if (d.action === 'save') { // anyone taking the check can add a result, nobody can read one without the key
      var a = d.attempt, m = d.summary || {}, st = m.steps || {};
      if (!a || !/^[a-z0-9]{6,24}$/.test(a.id) || !a.name || !a.stages) return reply({ ok: false, error: 'data' });
      var json = JSON.stringify(a); if (json.length > 49000) return reply({ ok: false, error: 'size' });
      lock.waitLock(20000);
      var s = sheet(), found = s.getRange('A:A').createTextFinder(a.id).matchEntireCell(true).findNext();
      if (!found) s.appendRow([a.id, new Date(), safe(a.name, 80), Number(a.cls) || '', safe(a.code, 40), a.when === 'end' ? 'After course' : 'After orientation', step(st.ml), step(st.en), step(st.hi), step(st.ma), safe(m.course), safe(m.needs), json]);
      return reply({ ok: true });
    }

    if (d.action === 'list') {
      var key = PropertiesService.getScriptProperties().getProperty('STAFF_KEY');
      if (!key || key.length < 8) return reply({ ok: false, error: 'nokey' });
      if (String(d.key) !== key) { Utilities.sleep(1500); return reply({ ok: false, error: 'key' }); }
      var t = sheet(), n = t.getLastRow() - 1, col = HEAD.length;
      var rows = n > 0 ? t.getRange(2, col, n, 1).getValues() : [];
      return reply({ ok: true, attempts: rows.map(function (r) { try { return JSON.parse(r[0]); } catch (x) { return null; } }).filter(Boolean) });
    }
    return reply({ ok: false, error: 'action' });
  } catch (err) { return reply({ ok: false, error: 'server' }); }
  finally { try { lock.releaseLock(); } catch (x) {} }
}
