const SHEET_NAME = 'Players';

function doGet(e) {
  const code = String(e && e.parameter && e.parameter.code || '').trim();
  const action = String(e && e.parameter && e.parameter.action || 'players');
  if (action !== 'players') return json_({ok:false, error:'unknown action'});
  if (!code) return json_({ok:false, error:'missing game code'});
  const players = readPlayers_(code);
  return json_({ok:true, players});
}

function doPost(e) {
  const code = String(e && e.parameter && e.parameter.code || '').trim();
  const action = String(e && e.parameter && e.parameter.action || '');
  let data = {};
  try { data = JSON.parse(e.postData.contents || '{}'); } catch (err) { return json_({ok:false, error:'bad json'}); }
  if (action !== 'submitPlayer') return json_({ok:false, error:'unknown action'});
  if (!code || code !== String(data.code || '').trim()) return json_({ok:false, error:'wrong game code'});
  const name = String(data.name || '').trim();
  const goodGift = String(data.goodGift || '').trim();
  const badGift = String(data.badGift || '').trim();
  if (!name || !goodGift || !badGift) return json_({ok:false, error:'missing fields'});
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ok:false, error:'server busy'});
  try {
    const existing = readPlayers_(code);
    const duplicate = existing.some(p => p.name.toLowerCase() === name.toLowerCase());
    if (duplicate) return json_({ok:false, error:'duplicate name', players: existing});
    const sheet = getSheet_();
    sheet.appendRow([new Date(), code, name, goodGift, badGift]);
    const players = readPlayers_(code);
    return json_({ok:true, players});
  } finally { lock.releaseLock(); }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Timestamp', 'GameCode', 'Name', 'GoodGift', 'BadGift']);
  }
  return sheet;
}

function readPlayers_(code) {
  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();
  const players = [];
  for (let i = 0; i < values.length; i++) {
    const row = values[i];
    const rowCode = String(row[1] || '').trim();
    if (rowCode !== code) continue;
    const name = String(row[2] || '').trim();
    const goodGift = String(row[3] || '').trim();
    const badGift = String(row[4] || '').trim();
    if (name && goodGift && badGift) players.push({name, goodGift, badGift});
  }
  return players;
}

function json_(object) {
  return ContentService.createTextOutput(JSON.stringify(object)).setMimeType(ContentService.MimeType.JSON);
}

