import { DOMAINS, SKILL_AXES } from '../data/az900Questions';
import type {
  AnalyticsSummary,
  AppSettings,
  Difficulty,
  DomainId,
  QueuedQuestion,
  SkillAxisKey,
  StudyLogEntry
} from '../types/index';

/**
 * Gemini API client (optional BYOK) for real-time AZ-900 question generation
 * and personalized deep weakness coaching reports.
 */

interface RawGeminiQuestion {
  id?: string;
  domain?: string;
  axis?: string;
  subtopic?: string;
  difficulty?: string;
  question?: string;
  options?: string[];
  answerIndex?: number;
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
  count: number
): Promise<QueuedQuestion[]> {
  const apiKey = (settings?.apiKey || '').trim();
  const model = settings?.model || 'gemini-2.5-flash';
  if (!apiKey) {
    throw new Error('NO_API_KEY');
  }

  const weakNames =
    analytics.weakSubtopics.map((w) => w.subtopic).join(', ') ||
    '責任共有モデル, ストレージ冗長性, Azure Policy, Entra ID';

  const prompt = `あなたはMicrosoft Azure認定資格 AZ-900 (Azure Fundamentals) の出題AIです。
学習者の現在の弱点トピック: [${weakNames}]
これらを重点的にカバーする、最新のAZ-900公式試験範囲準拠の4択問題を日本語で${count}問生成してください。
必ず以下のJSON配列のみを出力してください（マークダウン記法は不要）:
[
  {
    "id": "GEM-001",
    "domain": "D1 or D2 or D3",
    "axis": "cloud or compute or network or storage or security or governance",
    "subtopic": "短いトピック名",
    "difficulty": "基礎 or 標準 or 応用",
    "question": "問題文",
    "options": ["選択肢1", "選択肢2", "選択肢3", "選択肢4"],
    "answerIndex": 0,
    "explanation": "丁寧な解説",
    "tip": "試験攻略の暗記ポイント"
  }
]`;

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
    const opts: [string, string, string, string] =
      Array.isArray(q.options) && q.options.length === 4
        ? [String(q.options[0]), String(q.options[1]), String(q.options[2]), String(q.options[3])]
        : ['A', 'B', 'C', 'D'];
    const rawAns = Number(q.answerIndex);
    const answerIndex: 0 | 1 | 2 | 3 =
      rawAns === 0 || rawAns === 1 || rawAns === 2 || rawAns === 3 ? rawAns : 0;

    return {
      id: `GEM-${stamp}-${idx + 1}`,
      domain: isDomainId(q.domain) ? q.domain : 'D2',
      axis: isSkillAxisKey(q.axis) ? q.axis : 'cloud',
      subtopic: q.subtopic || 'AI生成トピック',
      difficulty: isDifficulty(q.difficulty) ? q.difficulty : '標準',
      question: q.question || '',
      options: opts,
      answerIndex,
      explanation: q.explanation || '',
      tip: q.tip || 'Gemini AI 生成問題',
      aiReason: `Gemini API ライブ生成（弱点: ${q.subtopic || 'AZ-900'}）`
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
