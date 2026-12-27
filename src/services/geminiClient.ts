import { DOMAINS, SKILL_AXES } from '../data/az900Questions';
import type {
  AnalyticsSummary,
  AppSettings,
  Difficulty,
  DomainId,
  QuestionTypeFilter,
  QueuedQuestion,
  SkillAxisKey,
  StudyLogEntry
} from '../types/index';

/**
 * Gemini API client (optional BYOK) for real-time AZ-900 question generation
 * supporting single-choice, multi-choice, and Yes/No 3-statement formats.
 */

interface RawGeminiQuestion {
  type?: 'single' | 'multi' | 'yes_no';
  domain?: string;
  axis?: string;
  subtopic?: string;
  difficulty?: string;
  question?: string;
  options?: string[];
  answerIndex?: number;
  answerIndices?: number[];
  statements?: string[];
  statementAnswers?: boolean[];
  explanation?: string;
  tip?: string;
}

interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
}

function isDomainId(val: unknown): val is DomainId {
  return typeof val === 'string' && val in DOMAINS;
}

function isSkillAxisKey(val: unknown): val is SkillAxisKey {
  return typeof val === 'string' && SKILL_AXES.some((a) => a.key === val);
}

function isDifficulty(val: unknown): val is Difficulty {
  return val === '基礎' || val === '標準' || val === '応用';
}

export async function fetchGeminiQuestions(
  settings: AppSettings,
  analytics: AnalyticsSummary,
  count: number,
  typeFilter: QuestionTypeFilter = 'all'
): Promise<QueuedQuestion[]> {
  const apiKey = (settings?.apiKey || '').trim();
  const model = settings?.model || 'gemini-2.5-flash';
  if (!apiKey) {
    throw new Error('NO_API_KEY');
  }

  const weakNames =
    analytics.weakSubtopics.map((w) => w.subtopic).join(', ') ||
    '責任共有モデル, ストレージ冗長性, Azure Policy, Entra ID';

  const formatInstruction =
    typeFilter === 'single'
      ? 'すべて type: "single"（4択の単一選択問題）で生成してください。'
      : typeFilter === 'multi'
        ? 'すべて type: "multi"（選択肢4つから正解を2つ選ぶ複数選択問題）で生成してください。'
        : typeFilter === 'yes_no'
          ? 'すべて type: "yes_no"（3つの記述それぞれに対して true(はい) / false(いいえ) を判定する3連問形式）で生成してください。'
          : 'type: "single"（4択単一選択）、type: "multi"（4択から2つ選ぶ複数選択）、type: "yes_no"（はい/いいえ3連問）をバランスよく混ぜて生成してください。';

  const prompt = `あなたはMicrosoft Azure認定資格 AZ-900 (Azure Fundamentals) の出題AIです。
学習者の現在の弱点トピック: [${weakNames}]
これらを重点的にカバーする、最新のAZ-900公式試験範囲準拠の問題を日本語で${count}問生成してください。
${formatInstruction}

必ず以下のスキーマに従うJSON配列のみを出力してください（マークダウン記法は不要）:
- type が "single" の場合:
  { "type": "single", "domain": "D1|D2|D3", "axis": "cloud|compute|network|storage|security|governance", "subtopic": "短いトピック名", "difficulty": "基礎|標準|応用", "question": "問題文", "options": ["A","B","C","D"], "answerIndex": 0, "explanation": "解説", "tip": "暗記ポイント" }
- type が "multi" の場合:
  { "type": "multi", "domain": "D1|D2|D3", "axis": "...", "subtopic": "...", "difficulty": "...", "question": "問題文（【2つ】選択してください、と明記）", "options": ["A","B","C","D"], "answerIndices": [0, 2], "explanation": "解説", "tip": "暗記ポイント" }
- type が "yes_no" の場合:
  { "type": "yes_no", "domain": "D1|D2|D3", "axis": "...", "subtopic": "...", "difficulty": "...", "question": "以下の各記述について、はい または いいえ を選択してください。", "statements": ["記述1", "記述2", "記述3"], "statementAnswers": [true, false, true], "explanation": "解説", "tip": "暗記ポイント" }`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.7, responseMimeType: 'application/json' }
    })
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as GeminiGenerateResponse;
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = text.replace(/```json\s*/gi, '').replace(/```/g, '').trim();
  const parsed = JSON.parse(cleaned) as RawGeminiQuestion[];
  if (!Array.isArray(parsed) || parsed.length === 0) throw new Error('Invalid JSON');

  const stamp = Date.now().toString().slice(-4);
  return parsed.map((q, idx): QueuedQuestion => {
    const base = {
      id: `GEM-${stamp}-${idx + 1}`,
      domain: isDomainId(q.domain) ? q.domain : 'D2',
      axis: isSkillAxisKey(q.axis) ? q.axis : 'cloud',
      subtopic: q.subtopic || 'AI生成トピック',
      difficulty: isDifficulty(q.difficulty) ? q.difficulty : '標準',
      question: q.question || '',
      explanation: q.explanation || '',
      tip: q.tip || 'Gemini AI 生成問題',
      aiReason: `Gemini API ライブ生成（弱点: ${q.subtopic || 'AZ-900'}）`
    };

    if (
      q.type === 'yes_no' &&
      Array.isArray(q.statements) &&
      q.statements.length >= 3 &&
      Array.isArray(q.statementAnswers) &&
      q.statementAnswers.length >= 3
    ) {
      return {
        ...base,
        type: 'yes_no',
        statements: [
          String(q.statements[0]),
          String(q.statements[1]),
          String(q.statements[2])
        ],
        statementAnswers: [
          Boolean(q.statementAnswers[0]),
          Boolean(q.statementAnswers[1]),
          Boolean(q.statementAnswers[2])
        ]
      };
    }

    if (
      q.type === 'multi' &&
      Array.isArray(q.options) &&
      q.options.length >= 4 &&
      Array.isArray(q.answerIndices) &&
      q.answerIndices.length >= 2
    ) {
      const opts = q.options.slice(0, 5).map(String);
      const validIndices = q.answerIndices
        .map(Number)
        .filter((n) => Number.isInteger(n) && n >= 0 && n < opts.length)
        .sort((a, b) => a - b);
      if (validIndices.length >= 2) {
        return {
          ...base,
          type: 'multi',
          options: opts,
          answerIndices: validIndices
        };
      }
    }

    const opts: [string, string, string, string] =
      Array.isArray(q.options) && q.options.length >= 4
        ? [String(q.options[0]), String(q.options[1]), String(q.options[2]), String(q.options[3])]
        : ['A', 'B', 'C', 'D'];
    const rawAns = Number(q.answerIndex);
    const answerIndex: 0 | 1 | 2 | 3 =
      rawAns === 0 || rawAns === 1 || rawAns === 2 || rawAns === 3 ? rawAns : 0;

    return {
      ...base,
      type: 'single',
      options: opts,
      answerIndex
    };
  });
}

export async function runGeminiDeepAnalysis(
  settings: AppSettings,
  analytics: AnalyticsSummary,
  logs: StudyLogEntry[]
): Promise<string> {
  const apiKey = (settings?.apiKey || '').trim();
  const model = settings?.model || 'gemini-2.5-flash';
  if (!apiKey) throw new Error('NO_API_KEY');

  const summary = {
    totalSolved: analytics.total,
    overallAccuracy: analytics.overallAcc,
    estimatedScore: analytics.estScore,
    domains: Object.values(analytics.domainStats).map((d) => ({
      name: d.name,
      acc: d.accuracy,
      total: d.total
    })),
    weakSubtopics: analytics.weakSubtopics.map((w) => ({
      subtopic: w.subtopic,
      acc: w.accuracy,
      wrong: w.wrong,
      highConfWrong: w.highConfWrong
    })),
    recentWrongMemos: logs
      .filter((r) => !r.isCorrect)
      .slice(-8)
      .map((r) => ({
        subtopic: r.subtopic,
        timeSec: r.timeSec,
        confidence: r.confidence,
        memo: r.memo
      }))
  };

  const prompt = `あなたはAZ-900合格専門のサイバーAIコーチです。以下の学習ログJSONを分析し、日本語で簡潔かつ実践的な個別コーチングレポートを4つの見出し（1. 総合評価と合格までの距離 2. 根本的な弱点パターン分析 3. 混同しやすいAzureサービスの整理 4. 今日やるべき具体的な3ステップ）で出力してください。\n\n${JSON.stringify(summary)}`;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as GeminiGenerateResponse;
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || '分析結果を取得できませんでした。';
}
