import { BASE_QUESTIONS, DOMAINS, getQuestionType } from '../data/az900Questions';
import type {
  ChoiceLetter,
  ConfidenceLevel,
  DifficultyFilter,
  Question,
  QuestionTypeFilter,
  QueuedQuestion,
  QuizMode,
  StudyLogEntry,
  UserAnswerPayload
} from '../types/index';

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface AdaptiveQueueResult {
  queue: QueuedQuestion[];
  fallbackToAdaptive: boolean;
}

/**
 * Evaluates a user's answer for single-choice, multi-choice, or Yes/No 3-statement questions
 * and formats compact string representations for the StudyLogEntry & Google Sheets DB.
 */
export function gradeQuestion(
  q: Question,
  payload: UserAnswerPayload
): { isCorrect: boolean; userChoice: string; correctChoice: string } {
  const letters: ChoiceLetter[] = ['A', 'B', 'C', 'D', 'E'];

  if (q.type === 'multi') {
    const selected = [...(payload.selectedIndices || [])].sort((a, b) => a - b);
    const expected = [...q.answerIndices].sort((a, b) => a - b);
    const isCorrect =
      selected.length === expected.length && selected.every((val, i) => val === expected[i]);
    return {
      isCorrect,
      userChoice: selected.map((idx) => letters[idx] ?? String(idx + 1)).join(','),
      correctChoice: expected.map((idx) => letters[idx] ?? String(idx + 1)).join(',')
    };
  }

  if (q.type === 'yes_no') {
    const answers = payload.yesNoAnswers || [false, false, false];
    const expected = q.statementAnswers;
    const isCorrect =
      answers.length === expected.length && answers.every((val, i) => val === expected[i]);
    const fmt = (arr: readonly boolean[]) => arr.map((b) => (b ? 'Y' : 'N')).join('/');
    return {
      isCorrect,
      userChoice: fmt(answers),
      correctChoice: fmt(expected)
    };
  }

  // Default: single-choice 4-option
  const optIndex = payload.selectedIndex ?? 0;
  const isCorrect = optIndex === q.answerIndex;
  return {
    isCorrect,
    userChoice: letters[optIndex] ?? 'A',
    correctChoice: letters[q.answerIndex] ?? 'A'
  };
}

/**
 * Adaptive question selector scoring each question by recent mistakes,
 * weak subtopic error rate, novelty, and official AZ-900 exam domain weights.
 */
export function buildAdaptiveQueue(
  allQuestions: Question[],
  logs: StudyLogEntry[],
  mode: QuizMode,
  count: number,
  diffFilter: DifficultyFilter,
  typeFilter: QuestionTypeFilter = 'all',
  forceWeakSubtopics: string[] | null = null
): AdaptiveQueueResult {
  let pool = [...allQuestions];
  if (diffFilter !== 'all') {
    pool = pool.filter((q) => q.difficulty === diffFilter);
  }
  if (typeFilter !== 'all') {
    pool = pool.filter((q) => getQuestionType(q) === typeFilter);
  }
  if (pool.length === 0) {
    pool =
      typeFilter !== 'all'
        ? allQuestions.filter((q) => getQuestionType(q) === typeFilter)
        : [...allQuestions];
  }
  if (pool.length === 0) {
    pool = [...allQuestions];
  }

  const qStats: Record<string, { seen: number; wrong: number; lastWrong: boolean }> = {};
  const subStats: Record<string, { total: number; wrong: number }> = {};

  logs.forEach((r) => {
    if (!qStats[r.questionId]) qStats[r.questionId] = { seen: 0, wrong: 0, lastWrong: false };
    qStats[r.questionId].seen++;
    if (!r.isCorrect) qStats[r.questionId].wrong++;
    qStats[r.questionId].lastWrong = !r.isCorrect;

    if (!subStats[r.subtopic]) subStats[r.subtopic] = { total: 0, wrong: 0 };
    subStats[r.subtopic].total++;
    if (!r.isCorrect) subStats[r.subtopic].wrong++;
  });

  if (forceWeakSubtopics && forceWeakSubtopics.length > 0) {
    const targeted = pool.filter((q) => forceWeakSubtopics.includes(q.subtopic));
    const others = pool.filter((q) => !forceWeakSubtopics.includes(q.subtopic));
    return {
      fallbackToAdaptive: false,
      queue: [
        ...shuffle(targeted).map((q) => ({
          ...q,
          aiReason: `弱点トピック「${q.subtopic}」の重点強化`
        })),
        ...shuffle(others).map((q) => ({ ...q, aiReason: '関連分野の補強問題' }))
      ].slice(0, count)
    };
  }

  if (mode === 'D1' || mode === 'D2' || mode === 'D3') {
    const domainPool = pool.filter((q) => q.domain === mode);
    const source = domainPool.length > 0 ? domainPool : pool;
    return {
      fallbackToAdaptive: false,
      queue: shuffle(source)
        .slice(0, count)
        .map((q) => ({
          ...q,
          aiReason: `${DOMAINS[mode].short} 集中トレーニング`
        }))
    };
  }

  if (mode === 'revenge') {
    const missedIds = new Set(logs.filter((r) => !r.isCorrect).map((r) => r.questionId));
    const missedPool = pool.filter((q) => missedIds.has(q.id));
    if (missedPool.length === 0) {
      const fallback = buildAdaptiveQueue(
        allQuestions,
        logs,
        'adaptive',
        count,
        diffFilter,
        typeFilter
      );
      return {
        fallbackToAdaptive: true,
        queue: fallback.queue
      };
    }
    return {
      fallbackToAdaptive: false,
      queue: shuffle(missedPool)
        .slice(0, count)
        .map((q) => ({
          ...q,
          aiReason: '過去の不正解リベンジ出題'
        }))
    };
  }

  if (mode === 'exam') {
    const n1 = Math.max(1, Math.round(count * 0.28));
    const n2 = Math.max(1, Math.round(count * 0.38));
    const n3 = Math.max(1, count - n1 - n2);
    const p1 = shuffle(pool.filter((q) => q.domain === 'D1')).slice(0, n1);
    const p2 = shuffle(pool.filter((q) => q.domain === 'D2')).slice(0, n2);
    const p3 = shuffle(pool.filter((q) => q.domain === 'D3')).slice(0, n3);
    let combined = shuffle([...p1, ...p2, ...p3]);
    if (combined.length < count) {
      const chosen = new Set(combined.map((x) => x.id));
      combined = [...combined, ...shuffle(pool.filter((x) => !chosen.has(x.id)))];
    }
    return {
      fallbackToAdaptive: false,
      queue: combined.slice(0, count).map((q) => ({
        ...q,
        aiReason: `本番配点ウェイト模擬（${DOMAINS[q.domain].range}）`
      }))
    };
  }

  const scored: QueuedQuestion[] = pool.map((q) => {
    const qs = qStats[q.id];
    const ss = subStats[q.subtopic];
    let priority = Math.random() * 12;
    let reason = 'バランス出題（未習得カバレッジ拡大）';

    if (qs && qs.lastWrong) {
      priority += 55;
      reason = `直近で誤答した「${q.subtopic}」の再定着`;
    } else if (ss && ss.wrong > 0 && ss.wrong / ss.total >= 0.4) {
      priority += 42;
      reason = `苦手傾向のある「${q.subtopic}」から選出`;
    } else if (!qs) {
      priority += 28 + (DOMAINS[q.domain]?.weight || 0.3) * 20;
      reason = `未演習エリア「${q.subtopic}」のカバー`;
    } else {
      priority += 8;
      reason = `記憶定着チェック（${q.subtopic}）`;
    }
    return { ...q, _priority: priority, aiReason: reason };
  });

  scored.sort((a, b) => (b._priority ?? 0) - (a._priority ?? 0));
  return {
    fallbackToAdaptive: false,
    queue: scored.slice(0, count)
  };
}

export function buildDemoLogs(): StudyLogEntry[] {
  const now = Date.now();
  const samples: Array<{
    qid: string;
    ok: boolean;
    sec: number;
    conf: ConfidenceLevel;
    memo: string;
  }> = [
    { qid: 'AZ9-001', ok: true, sec: 12, conf: 'high', memo: 'データ・ID・デバイスは常に顧客' },
    { qid: 'AZ9-043', ok: false, sec: 22, conf: 'high', memo: 'SaaSでもIDとデータの責任は顧客に残る（3連問）' },
    { qid: 'AZ9-004', ok: true, sec: 14, conf: 'high', memo: 'OpEx=従量課金' },
    { qid: 'AZ9-048', ok: true, sec: 16, conf: 'normal', memo: '従量課金の複数選択クリア' },
    { qid: 'AZ9-008', ok: true, sec: 15, conf: 'high', memo: '' },
    { qid: 'AZ9-013', ok: true, sec: 16, conf: 'normal', memo: 'AZ=データセンター分離' },
    { qid: 'AZ9-063', ok: false, sec: 19, conf: 'high', memo: '1つのリソースは1つのRGにしか所属できない！' },
    { qid: 'AZ9-021', ok: false, sec: 28, conf: 'guess', memo: 'ExpressRouteは専用線' },
    { qid: 'AZ9-023', ok: false, sec: 26, conf: 'normal', memo: 'Archive層は再水和が必要' },
    { qid: 'AZ9-024', ok: false, sec: 31, conf: 'high', memo: 'LRSとGRSのコピー数・リージョンを混同' },
    { qid: 'AZ9-076', ok: false, sec: 27, conf: 'normal', memo: '標準GRSはフェールオーバー前にセカンダリ読取不可（RA-GRSのみ可）' },
    { qid: 'AZ9-026', ok: true, sec: 13, conf: 'high', memo: 'Entra ID = 旧Azure AD' },
    { qid: 'AZ9-028', ok: false, sec: 8, conf: 'high', memo: 'RBACとAzure Policyを逆にした' },
    { qid: 'AZ9-087', ok: true, sec: 20, conf: 'normal', memo: 'OwnerとContributorの差＝権限付与可否' },
    { qid: 'AZ9-032', ok: false, sec: 11, conf: 'high', memo: '重要：リソースタグは自動継承されない！' },
    { qid: 'AZ9-034', ok: true, sec: 17, conf: 'normal', memo: 'ロックはOwnerより強い' },
    { qid: 'AZ9-040', ok: true, sec: 14, conf: 'high', memo: 'Advisor=5カテゴリ推奨' },
    { qid: 'AZ9-041', ok: false, sec: 29, conf: 'guess', memo: 'Resource Health=個別VM診断' }
  ];
  const letters: ChoiceLetter[] = ['A', 'B', 'C', 'D', 'E'];
  const entries: StudyLogEntry[] = [];

  samples.forEach((s, i) => {
    const q = BASE_QUESTIONS.find((x) => x.id === s.qid);
    if (!q) return;

    let userChoice = 'A';
    let correctChoice = 'A';

    if (q.type === 'multi') {
      correctChoice = q.answerIndices.map((idx) => letters[idx] ?? 'A').join(',');
      userChoice = s.ok ? correctChoice : 'A,D';
    } else if (q.type === 'yes_no') {
      const fmt = (arr: readonly boolean[]) => arr.map((b) => (b ? 'Y' : 'N')).join('/');
      correctChoice = fmt(q.statementAnswers);
      userChoice = s.ok
        ? correctChoice
        : fmt([q.statementAnswers[0], q.statementAnswers[1], !q.statementAnswers[2]]);
    } else {
      const wrongIdx = ((q.answerIndex + 1) % 4) as 0 | 1 | 2 | 3;
      correctChoice = letters[q.answerIndex];
      userChoice = letters[s.ok ? q.answerIndex : wrongIdx];
    }

    entries.push({
      id: `DEMO-${now}-${i}`,
      timestamp: new Date(now - (samples.length - i) * 3600 * 1000 * 2).toISOString(),
      questionId: q.id,
      domain: q.domain,
      axis: q.axis,
      subtopic: q.subtopic,
      difficulty: q.difficulty,
      isCorrect: s.ok,
      userChoice,
      correctChoice,
      timeSec: s.sec,
      confidence: s.conf,
      memo: s.memo
    });
  });

  return entries;
}
