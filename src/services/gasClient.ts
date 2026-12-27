import type { AppSettings, StudyLogEntry } from '../types/index';

/**
 * Google Apps Script (GAS) client for Google Sheets DB synchronization.
 * Sends POST requests with Content-Type: text/plain;charset=utf-8 (CORS simple request)
 * so iPad Safari never triggers a failing OPTIONS preflight against script.google.com.
 */

export type GasAction = 'ping' | 'list' | 'append' | 'bulkPush' | 'updateMemo' | 'delete' | 'clear';

export interface GasResponse {
  ok: boolean;
  error?: string;
  sheetName?: string;
  spreadsheetName?: string;
  rowCount?: number;
  added?: number;
  logs?: StudyLogEntry[];
}

export interface GasExtraPayload {
  row?: StudyLogEntry;
  logs?: StudyLogEntry[];
  id?: string;
  memo?: string;
}

export function isGasEnabled(settings?: Partial<AppSettings> | null): boolean {
  return Boolean((settings?.gasUrl || '').trim() && (settings?.gasToken || '').trim());
}

export function generateSecretToken(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  let tok = 'AZ900-';
  for (let i = 0; i < 18; i++) {
    tok += chars[Math.floor(Math.random() * chars.length)];
  }
  return tok;
}

export async function callGas(
  settings: Partial<AppSettings> | null | undefined,
  action: GasAction,
  extraPayload: GasExtraPayload = {}
): Promise<GasResponse> {
  const url = (settings?.gasUrl || '').trim();
  const token = (settings?.gasToken || '').trim();
  if (!url || !token) {
    throw new Error('GAS URL または合言葉トークンが未設定です。');
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, token, ...extraPayload }),
    redirect: 'follow'
  });

  const text = await res.text();
  let data: GasResponse;
  try {
    data = JSON.parse(text) as GasResponse;
  } catch {
    throw new Error(
      'GASの応答がJSONではありません。デプロイ設定（アクセスできるユーザー: 全員）とURLを確認してください。'
    );
  }

  if (!data.ok) {
    throw new Error(data.error || 'GAS側でエラーが発生しました。');
  }

  return data;
}

export function getGasCodeTemplate(tokenValue?: string): string {
  const safeTok = String(tokenValue || 'CHANGE_ME_TO_YOUR_SECRET_TOKEN').replace(/['\\\n\r]/g, '');
  return `const SECRET_TOKEN = '${safeTok}';
const SHEET_NAME = 'AZ900_StudyLog';
const HEADERS = ['id','timestamp','questionId','domain','axis','subtopic','difficulty','isCorrect','userChoice','correctChoice','timeSec','confidence','memo'];

function doGet() {
  return jsonOut({ ok: true, service: 'AZ-900 Cyber-Ops GAS DB', message: 'Use POST with token.' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const payload = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
    if (!SECRET_TOKEN || SECRET_TOKEN === 'CHANGE_ME_TO_YOUR_SECRET_TOKEN') {
      return jsonOut({ ok: false, error: 'GAS側の SECRET_TOKEN を変更してください。' });
    }
    if (!payload.token || payload.token !== SECRET_TOKEN) {
      return jsonOut({ ok: false, error: 'UNAUTHORIZED: 合言葉トークンが一致しません。' });
    }
    const sheet = getOrCreateSheet();
    const action = payload.action || 'ping';
    if (action === 'ping') {
      return jsonOut({ ok: true, sheetName: sheet.getName(), spreadsheetName: SpreadsheetApp.getActiveSpreadsheet().getName(), rowCount: Math.max(0, sheet.getLastRow() - 1) });
    }
    if (action === 'list') return jsonOut({ ok: true, logs: readAllLogs(sheet) });
    if (action === 'append') {
      const r = payload.row;
      if (!r || !r.id) return jsonOut({ ok: false, error: 'Missing row' });
      const ids = getExistingIdSet(sheet);
      if (!ids[r.id]) sheet.appendRow(rowToArray(r));
      return jsonOut({ ok: true, rowCount: Math.max(0, sheet.getLastRow() - 1) });
    }
    if (action === 'bulkPush') {
      const incoming = Array.isArray(payload.logs) ? payload.logs : [];
      const ids = getExistingIdSet(sheet);
      const toAdd = [];
      for (var i = 0; i < incoming.length; i++) {
        var it = incoming[i];
        if (it && it.id && !ids[it.id]) { ids[it.id] = true; toAdd.push(rowToArray(it)); }
      }
      if (toAdd.length > 0) sheet.getRange(sheet.getLastRow() + 1, 1, toAdd.length, HEADERS.length).setValues(toAdd);
      return jsonOut({ ok: true, added: toAdd.length, rowCount: Math.max(0, sheet.getLastRow() - 1) });
    }
    if (action === 'updateMemo') {
      const rowNum = findRowById(sheet, String(payload.id || ''));
      if (rowNum > 1) { sheet.getRange(rowNum, HEADERS.indexOf('memo') + 1).setValue(String(payload.memo || '')); return jsonOut({ ok: true }); }
      return jsonOut({ ok: false, error: 'Row not found' });
    }
    if (action === 'delete') {
      const rowNum = findRowById(sheet, String(payload.id || ''));
      if (rowNum > 1) sheet.deleteRow(rowNum);
      return jsonOut({ ok: true });
    }
    if (action === 'clear') {
      const last = sheet.getLastRow();
      if (last > 1) sheet.deleteRows(2, last - 1);
      return jsonOut({ ok: true });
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
  let sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const hdr = sheet.getRange(1, 1, 1, HEADERS.length);
    hdr.setBackground('#0B1930'); hdr.setFontColor('#00D4FF'); hdr.setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}
function rowToArray(r) {
  return [String(r.id||''), String(r.timestamp||new Date().toISOString()), String(r.questionId||''), String(r.domain||'D2'), String(r.axis||'cloud'), String(r.subtopic||''), String(r.difficulty||'標準'), r.isCorrect?'TRUE':'FALSE', String(r.userChoice||''), String(r.correctChoice||''), Number(r.timeSec)||0, String(r.confidence||'normal'), String(r.memo||'')];
}
function readAllLogs(sheet) {
  const last = sheet.getLastRow(); if (last <= 1) return [];
  const vals = sheet.getRange(2, 1, last - 1, HEADERS.length).getValues();
  const logs = [];
  for (var i = 0; i < vals.length; i++) {
    var row = vals[i]; if (!row[0] && !row[2]) continue;
    var ok = row[7] === true || String(row[7]).toUpperCase() === 'TRUE' || String(row[7]) === '正解';
    logs.push({ id: String(row[0]||('GAS-'+(i+1))), timestamp: row[1] instanceof Date ? row[1].toISOString() : String(row[1]||''), questionId: String(row[2]||''), domain: String(row[3]||'D2'), axis: String(row[4]||'cloud'), subtopic: String(row[5]||''), difficulty: String(row[6]||'標準'), isCorrect: ok, userChoice: String(row[8]||''), correctChoice: String(row[9]||''), timeSec: Number(row[10])||0, confidence: String(row[11]||'normal'), memo: String(row[12]||'') });
  }
  return logs;
}
function getExistingIdSet(sheet) {
  const map = {}; const last = sheet.getLastRow(); if (last <= 1) return map;
  const ids = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (ids[i][0]) map[String(ids[i][0])] = true;
  return map;
}
function findRowById(sheet, targetId) {
  const last = sheet.getLastRow(); if (last <= 1 || !targetId) return -1;
  const ids = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === targetId) return i + 2;
  return -1;
}
function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}`;
}
