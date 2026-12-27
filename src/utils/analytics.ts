import { DOMAINS, SKILL_AXES } from '../data/az900Questions';
import type {
  AnalyticsSummary,
  AxisStat,
  DomainId,
  DomainStat,
  Question,
  StudyLogEntry,
  SubtopicStat,
  TrendPoint
} from '../types/index';

/**
 * Computes weighted AZ-900 estimated scaled score (100-1000),
 * 6-axis radar stats, domain readiness, subtopic weakness ranking,
 * behavioral error patterns, and session accuracy trend.
 */
export function computeAnalytics(logs: StudyLogEntry[], allQuestions: Question[]): AnalyticsSummary {
  const total = logs.length;
  const correctCount = logs.filter((r) => r.isCorrect).length;
  const overallAcc = total ? Math.round((correctCount / total) * 100) : 0;
  const avgTime = total
    ? Math.round((logs.reduce((s, r) => s + (Number(r.timeSec) || 0), 0) / total) * 10) / 10
    : 0;

  let streak = 0;
  for (let i = logs.length - 1; i >= 0; i--) {
    if (logs[i].isCorrect) streak++;
    else break;
  }

  const domainKeys: DomainId[] = ['D1', 'D2', 'D3'];
  const domainStats = {} as Record<DomainId, DomainStat>;
  domainKeys.forEach((k) => {
    const dLogs = logs.filter((r) => r.domain === k);
    const dOk = dLogs.filter((r) => r.isCorrect).length;
    const acc = dLogs.length ? Math.round((dOk / dLogs.length) * 100) : null;
    domainStats[k] = {
      ...DOMAINS[k],
      total: dLogs.length,
      correct: dOk,
      wrong: dLogs.length - dOk,
      accuracy: acc
    };
  });

  let estScore: number | null = null;
  if (total >= 3) {
    let weightedSum = 0;
    let weightUsed = 0;
    Object.values(domainStats).forEach((ds) => {
      if (ds.accuracy !== null) {
        weightedSum += (ds.accuracy / 100) * ds.weight;
        weightUsed += ds.weight;
      }
    });
    const normRate = weightUsed > 0 ? weightedSum / weightUsed : overallAcc / 100;
    estScore = Math.min(1000, Math.max(100, Math.round(normRate * 1000)));
  }

  const questionMap = new Map(allQuestions.map((q) => [q.id, q]));

  const axisStats: AxisStat[] = SKILL_AXES.map((ax) => {
    const aLogs = logs.filter((r) => {
      if (r.axis) return r.axis === ax.key;
      const q = questionMap.get(r.questionId);
      return q ? q.axis === ax.key : false;
    });
    const ok = aLogs.filter((r) => r.isCorrect).length;
    return {
      ...ax,
      total: aLogs.length,
      correct: ok,
      accuracy: aLogs.length ? Math.round((ok / aLogs.length) * 100) : 0,
      hasData: aLogs.length > 0
    };
  });

  const subMap: Record<
    string,
    {
      domain: DomainId;
      subtopic: string;
      total: number;
      correct: number;
      wrong: number;
      highConfWrong: number;
      totalTime: number;
    }
  > = {};

  logs.forEach((r) => {
    const key = `${r.domain}::${r.subtopic}`;
    if (!subMap[key]) {
      subMap[key] = {
        domain: r.domain,
        subtopic: r.subtopic,
        total: 0,
        correct: 0,
        wrong: 0,
        highConfWrong: 0,
        totalTime: 0
      };
    }
    const s = subMap[key];
    s.total++;
    if (r.isCorrect) {
      s.correct++;
    } else {
      s.wrong++;
      if (r.confidence === 'high') s.highConfWrong++;
    }
    s.totalTime += Number(r.timeSec) || 0;
  });

  const subtopics: SubtopicStat[] = Object.values(subMap)
    .map((s) => ({
      ...s,
      accuracy: Math.round((s.correct / s.total) * 100),
      avgTime: Math.round((s.totalTime / s.total) * 10) / 10,
      riskScore: Math.round(
        ((100 - (s.correct / s.total) * 100) * 0.65 +
          Math.min(s.wrong, 5) * 8 +
          s.highConfWrong * 12) *
          (DOMAINS[s.domain]?.weight || 0.3) *
          3
      )
    }))
    .sort((a, b) => b.riskScore - a.riskScore);

  const weakSubtopics = subtopics.filter((s) => s.wrong > 0 || s.accuracy < 75).slice(0, 5);
  const highConfWrongs = logs.filter((r) => !r.isCorrect && r.confidence === 'high');
  const fastWrongs = logs.filter((r) => !r.isCorrect && (Number(r.timeSec) || 99) <= 10);
  const slowWrongs = logs.filter((r) => !r.isCorrect && (Number(r.timeSec) || 0) >= 25);

  const trend: TrendPoint[] = [];
  const chunkSize = logs.length > 20 ? 5 : logs.length >= 6 ? 3 : 1;
  for (let i = 0; i < logs.length; i += chunkSize) {
    const slice = logs.slice(i, i + chunkSize);
    const ok = slice.filter((r) => r.isCorrect).length;
    trend.push({
      label: `#${i + 1}-${i + slice.length}`,
      acc: Math.round((ok / slice.length) * 100),
      count: slice.length
    });
  }

  return {
    total,
    correctCount,
    wrongCount: total - correctCount,
    overallAcc,
    avgTime,
    streak,
    estScore,
    domainStats,
    axisStats,
    subtopics,
    weakSubtopics,
    highConfWrongs,
    fastWrongs,
    slowWrongs,
    trend
  };
}
