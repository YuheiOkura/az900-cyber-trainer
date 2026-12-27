import { DOMAINS, SKILL_AXES } from '../data/az900Questions';
import type {
  ConfidenceLevel,
  Difficulty,
  DomainId,
  SkillAxisKey,
  StudyLogEntry
} from '../types/index';

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso || '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function confLabel(c: ConfidenceLevel | string): string {
  if (c === 'high') return '自信あり';
  if (c === 'guess') return '勘で回答';
  return '普通';
}

function csvEscape(val: unknown): string {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export function exportLogsToCSV(logs: StudyLogEntry[]): void {
  const headers = [
    'Row', 'Timestamp', 'QuestionID', 'Domain', 'Axis',
    'Subtopic', 'Difficulty', 'Result', 'UserChoice',
    'CorrectChoice', 'TimeSec', 'Confidence', 'Memo'
  ];
  const lines = [headers.join(',')];
  logs.forEach((r, idx) => {
    lines.push(
      [
        idx + 1,
        r.timestamp,
        r.questionId,
        r.domain,
        r.axis || '',
        r.subtopic,
        r.difficulty,
        r.isCorrect ? '正解' : '不正解',
        r.userChoice,
        r.correctChoice,
        r.timeSec,
        r.confidence,
        r.memo || ''
      ]
        .map(csvEscape)
        .join(',')
    );
  });

  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `az900_study_log_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function buildLogsTSV(logs: StudyLogEntry[]): string {
  const headers = [
    'Row', '記録日時', '問題ID', '分野', 'サブトピック',
    '難易度', '結果', '自分の回答', '正答', '時間(秒)', '自信度', 'メモ'
  ];
  const lines = [headers.join('\t')];
  logs.forEach((r, idx) => {
    const clean = (v: unknown) => String(v ?? '').replace(/[\t\r\n]+/g, ' ');
    lines.push(
      [
        idx + 1,
        formatDateTime(r.timestamp),
        r.questionId,
        DOMAINS[r.domain]?.name || r.domain,
        r.subtopic,
        r.difficulty,
        r.isCorrect ? '正解' : '不正解',
        r.userChoice,
        r.correctChoice,
        r.timeSec,
        confLabel(r.confidence),
        r.memo || ''
      ]
        .map(clean)
        .join('\t')
    );
  });
  return lines.join('\n');
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ',') {
        result.push(cur);
        cur = '';
      } else cur += ch;
    }
  }
  result.push(cur);
  return result;
}

export function parseCSVText(rawText: string): StudyLogEntry[] {
  const text = String(rawText || '').replace(/^\uFEFF/, '');
  const rows = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (rows.length < 2) throw new Error('Empty CSV');

  const imported: StudyLogEntry[] = [];
  for (let i = 1; i < rows.length; i++) {
    const cols = parseCSVLine(rows[i]);
    if (cols.length < 10) continue;
    const rawDom = (cols[3] || '').trim();
    const domain: DomainId =
      rawDom === 'D1' || rawDom === 'D2' || rawDom === 'D3'
        ? rawDom
        : rawDom.includes('概念')
          ? 'D1'
          : rawDom.includes('管理') || rawDom.includes('ガバナンス')
            ? 'D3'
            : 'D2';

    const rawAxis = (cols[4] || '').trim();
    const axis: SkillAxisKey = SKILL_AXES.some((a) => a.key === rawAxis)
      ? (rawAxis as SkillAxisKey)
      : 'cloud';

    const rawDiff = (cols[6] || '').trim();
    const difficulty: Difficulty =
      rawDiff === '基礎' || rawDiff === '標準' || rawDiff === '応用' ? rawDiff : '標準';

    const rawConf = (cols[11] || '').trim();
    const confidence: ConfidenceLevel =
      rawConf === 'high' || rawConf === 'normal' || rawConf === 'guess' ? rawConf : 'normal';

    const isCorrect = cols[7] === '正解' || cols[7].toLowerCase() === 'true' || cols[7] === '1';
    imported.push({
      id: 'IMP-' + Date.now() + '-' + i,
      timestamp: cols[1] || new Date().toISOString(),
      questionId: cols[2] || `IMP-${i}`,
      domain,
      axis,
      subtopic: cols[5] || 'インポート問題',
      difficulty,
      isCorrect,
      userChoice: cols[8] || 'A',
      correctChoice: cols[9] || 'A',
      timeSec: Number(cols[10]) || 15,
      confidence,
      memo: cols[12] || ''
    });
  }
  return imported;
}
