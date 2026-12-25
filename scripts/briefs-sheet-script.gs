// DnC Ventures website briefs -> Google Sheet
// Paste into the sheet: Extensions > Apps Script. Then Deploy > New deployment >
// type "Web app", Execute as "Me", Who has access "Anyone". Copy the Web app URL.

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return ok();                       // spam trap: bots fill hidden fields
  var clean = function (x) {                         // stop text being read as a formula
    x = String(x || '').slice(0, 2000);
    return /^[=+\-@]/.test(x) ? "'" + x : x;
  };
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Briefs');
  sheet.appendRow([
    Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm'),
    clean(p.name), clean(p.reach), clean(p.brand), clean(p.size),
    clean(p.city), clean(p.when), clean(p.goal), clean(p.message), clean(p.page)
  ]);
  try {                                               // optional: an email for every brief
    MailApp.sendEmail('team@dncventures.in', 'New brief: ' + (p.brand || 'website'),
      (p.message || '') + '\n\nReach: ' + (p.reach || '') + '\nSheet: ' +
      SpreadsheetApp.getActiveSpreadsheet().getUrl());
  } catch (err) {}
  return ok();
}
function ok() { return ContentService.createTextOutput('ok'); }
