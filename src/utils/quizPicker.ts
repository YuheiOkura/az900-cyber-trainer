import { BASE_QUESTIONS, DOMAINS } from '../data/az900Questions';
import type {
  ChoiceLetter,
  ConfidenceLevel,
  DifficultyFilter,
  Question,
  QueuedQuestion,
  QuizMode,
  StudyLogEntry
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
 * Adaptive question selector scoring each question by recent mistakes,
 * weak subtopic error rate, novelty, and official AZ-900 exam domain weights.
 */
export function buildAdaptiveQueue(
  allQuestions: Question[],
  logs: StudyLogEntry[],
  mode: QuizMode,
  count: number,
  diffFilter: DifficultyFilter,
  forceWeakSubtopics: string[] | null = null
): AdaptiveQueueResult {
  let pool =
    diffFilter === 'all'
      ? [...allQuestions]
      : allQuestions.filter((q) => q.difficulty === diffFilter);
  if (pool.length === 0) pool = [...allQuestions];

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
    return {
      fallbackToAdaptive: false,
      queue: shuffle(pool.filter((q) => q.domain === mode))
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
      const fallback = buildAdaptiveQueue(allQuestions, logs, 'adaptive', count, diffFilter);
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
    return {
      fallbackToAdaptive: false,
      queue: shuffle([...p1, ...p2, ...p3])
        .slice(0, count)
        .map((q) => ({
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
    { qid: 'AZ9-002', ok: false, sec: 9, conf: 'high', memo: 'IaaSのOSパッチは顧客側！PaaSと混同した' },
    { qid: 'AZ9-004', ok: true, sec: 14, conf: 'high', memo: 'OpEx=従量課金' },
    { qid: 'AZ9-005', ok: true, sec: 11, conf: 'normal', memo: '' },
    { qid: 'AZ9-008', ok: true, sec: 15, conf: 'high', memo: '' },
    { qid: 'AZ9-013', ok: true, sec: 16, conf: 'normal', memo: 'AZ=データセンター分離' },
    { qid: 'AZ9-015', ok: true, sec: 10, conf: 'high', memo: '管・サ・リ・リ' },
    { qid: 'AZ9-021', ok: false, sec: 28, conf: 'guess', memo: 'ExpressRouteは専用線' },
    { qid: 'AZ9-023', ok: false, sec: 26, conf: 'normal', memo: 'Archive層は再水和が必要' },
    { qid: 'AZ9-024', ok: false, sec: 31, conf: 'high', memo: 'LRSとGRSのコピー数・リージョンを混同' },
    { qid: 'AZ9-024', ok: false, sec: 24, conf: 'normal', memo: 'RA-GRSはセカンダリ読取可' },
    { qid: 'AZ9-026', ok: true, sec: 13, conf: 'high', memo: 'Entra ID = 旧Azure AD' },
    { qid: 'AZ9-028', ok: false, sec: 8, conf: 'high', memo: 'RBACとAzure Policyを逆にした' },
    { qid: 'AZ9-029', ok: true, sec: 19, conf: 'normal', memo: 'Sentinel=SIEM/SOAR' },
    { qid: 'AZ9-032', ok: false, sec: 11, conf: 'high', memo: '重要：リソースタグは自動継承されない！' },
    { qid: 'AZ9-034', ok: true, sec: 17, conf: 'normal', memo: 'ロックはOwnerより強い' },
    { qid: 'AZ9-040', ok: true, sec: 14, conf: 'high', memo: 'Advisor=5カテゴリ推奨' },
    { qid: 'AZ9-041', ok: false, sec: 29, conf: 'guess', memo: 'Resource Health=個別VM診断' }
  ];
  const letters: ChoiceLetter[] = ['A', 'B', 'C', 'D'];
  const entries: StudyLogEntry[] = [];

  samples.forEach((s, i) => {
    const q = BASE_QUESTIONS.find((x) => x.id === s.qid);
    if (!q) return;
    const wrongIdx = ((q.answerIndex + 1) % 4) as 0 | 1 | 2 | 3;
    entries.push({
      id: `DEMO-${now}-${i}`,
      timestamp: new Date(now - (samples.length - i) * 3600 * 1000 * 2).toISOString(),
      questionId: q.id,
      domain: q.domain,
      axis: q.axis,
      subtopic: q.subtopic,
      difficulty: q.difficulty,
      isCorrect: s.ok,
      userChoice: letters[s.ok ? q.answerIndex : wrongIdx],
      correctChoice: letters[q.answerIndex],
      timeSec: s.sec,
      confidence: s.conf,
      memo: s.memo
    });
  });

  return entries;
}
