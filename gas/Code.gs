/**
 * AZ-900 // CYBER-OPS TRAINER — Google Sheets DB Backend (Google Apps Script)
 *
 * 【セットアップ手順】
 * 1. 新しい Googleスプレッドシートを作成
 * 2. メニュー「拡張機能」→「Apps Script」を開く
 * 3. このコードをすべて貼り付け、下の SECRET_TOKEN を好きな合言葉に変更して保存
 * 4. 右上「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」を選択
 *    - 実行ユーザー: 自分
 *    - アクセスできるユーザー: 全員
 * 5. 発行された「ウェブアプリURL」と設定した合言葉を、アプリの「04 AI設定・Sheets連携」に貼り付けて保存！
 */

const SECRET_TOKEN = 'CHANGE_ME_TO_YOUR_SECRET_TOKEN';
const SHEET_NAME = 'AZ900_StudyLog';
const HEADERS = [
  'id',
  'timestamp',
  'questionId',
  'domain',
  'axis',
  'subtopic',
  'difficulty',
  'isCorrect',
  'userChoice',
  'correctChoice',
  'timeSec',
  'confidence',
  'memo'
];

function doGet() {
  return jsonOut({
    ok: true,
    service: 'AZ-900 Cyber-Ops GAS DB',
    message: 'Endpoint is active. Use POST requests with valid token.'
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const payload = JSON.parse(raw);

    if (!SECRET_TOKEN || SECRET_TOKEN === 'CHANGE_ME_TO_YOUR_SECRET_TOKEN') {
      return jsonOut({ ok: false, error: 'GAS側の SECRET_TOKEN を初期値から変更してください。' });
    }
    if (!payload.token || payload.token !== SECRET_TOKEN) {
      return jsonOut({ ok: false, error: 'UNAUTHORIZED: 合言葉トークンが一致しません。' });
    }

    const sheet = getOrCreateSheet();
    const action = payload.action || 'ping';

    if (action === 'ping') {
      return jsonOut({
        ok: true,
        sheetName: sheet.getName(),
        spreadsheetName: SpreadsheetApp.getActiveSpreadsheet().getName(),
        rowCount: Math.max(0, sheet.getLastRow() - 1)
      });
    }

    if (action === 'list') {
      return jsonOut({
        ok: true,
        logs: readAllLogs(sheet)
      });
    }

    if (action === 'append') {
      const r = payload.row;
      if (!r || !r.id) return jsonOut({ ok: false, error: 'Missing row data' });
      const existingIds = getExistingIdSet(sheet);
      if (!existingIds[r.id]) {
        sheet.appendRow(rowToArray(r));
      }
      return jsonOut({ ok: true, rowCount: Math.max(0, sheet.getLastRow() - 1) });
    }

    if (action === 'bulkPush') {
      const incoming = Array.isArray(payload.logs) ? payload.logs : [];
      const existingIds = getExistingIdSet(sheet);
      const toAdd = [];
      for (var i = 0; i < incoming.length; i++) {
        var item = incoming[i];
        if (item && item.id && !existingIds[item.id]) {
          existingIds[item.id] = true;
          toAdd.push(rowToArray(item));
        }
      }
      if (toAdd.length > 0) {
        sheet.getRange(sheet.getLastRow() + 1, 1, toAdd.length, HEADERS.length).setValues(toAdd);
      }
      return jsonOut({
        ok: true,
        added: toAdd.length,
        rowCount: Math.max(0, sheet.getLastRow() - 1)
      });
    }

    if (action === 'updateMemo') {
      const targetId = String(payload.id || '');
      const memo = String(payload.memo || '');
      const rowNum = findRowById(sheet, targetId);
      if (rowNum > 1) {
        sheet.getRange(rowNum, HEADERS.indexOf('memo') + 1).setValue(memo);
        return jsonOut({ ok: true, updated: true });
      }
      return jsonOut({ ok: false, error: 'Row not found' });
    }

    if (action === 'delete') {
      const targetId = String(payload.id || '');
      const rowNum = findRowById(sheet, targetId);
      if (rowNum > 1) {
        sheet.deleteRow(rowNum);
        return jsonOut({ ok: true, deleted: true });
      }
      return jsonOut({ ok: true, deleted: false });
    }

    if (action === 'clear') {
      const last = sheet.getLastRow();
      if (last > 1) {
        sheet.deleteRows(2, last - 1);
      }
      return jsonOut({ ok: true, cleared: true });
    }

    return jsonOut({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const hdr = sheet.getRange(1, 1, 1, HEADERS.length);
    hdr.setBackground('#0B1930');
    hdr.setFontColor('#00D4FF');
    hdr.setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function rowToArray(r) {
  return [
    String(r.id || ''),
    String(r.timestamp || new Date().toISOString()),
    String(r.questionId || ''),
    String(r.domain || 'D2'),
    String(r.axis || 'cloud'),
    String(r.subtopic || ''),
    String(r.difficulty || '標準'),
    r.isCorrect ? 'TRUE' : 'FALSE',
    String(r.userChoice || ''),
    String(r.correctChoice || ''),
    Number(r.timeSec) || 0,
    String(r.confidence || 'normal'),
    String(r.memo || '')
  ];
}

function readAllLogs(sheet) {
  const last = sheet.getLastRow();
  if (last <= 1) return [];
  const values = sheet.getRange(2, 1, last - 1, HEADERS.length).getValues();
  const logs = [];
  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    if (!row[0] && !row[2]) continue;
    var isOk = row[7] === true || String(row[7]).toUpperCase() === 'TRUE' || String(row[7]) === '正解';
    logs.push({
      id: String(row[0] || ('GAS-' + (i + 1))),
      timestamp: row[1] instanceof Date ? row[1].toISOString() : String(row[1] || ''),
      questionId: String(row[2] || ''),
      domain: String(row[3] || 'D2'),
      axis: String(row[4] || 'cloud'),
      subtopic: String(row[5] || ''),
      difficulty: String(row[6] || '標準'),
      isCorrect: isOk,
      userChoice: String(row[8] || ''),
      correctChoice: String(row[9] || ''),
      timeSec: Number(row[10]) || 0,
      confidence: String(row[11] || 'normal'),
      memo: String(row[12] || '')
    });
  }
  return logs;
}

function getExistingIdSet(sheet) {
  const map = {};
  const last = sheet.getLastRow();
  if (last <= 1) return map;
  const ids = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (ids[i][0]) map[String(ids[i][0])] = true;
  }
  return map;
}

function findRowById(sheet, targetId) {
  const last = sheet.getLastRow();
  if (last <= 1 || !targetId) return -1;
  const ids = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === targetId) return i + 2;
  }
  return -1;
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
