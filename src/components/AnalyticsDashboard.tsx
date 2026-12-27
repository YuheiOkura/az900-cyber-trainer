import { DOMAINS, getTargetedAdvice } from '../data/az900Questions';
import type { AnalyticsSummary } from '../types/index';
import RadarChart from './RadarChart';
import TrendChart from './TrendChart';

interface AnalyticsDashboardProps {
  analytics: AnalyticsSummary;
  aiDeepReport: string | null;
  aiDeepLoading: boolean;
  onStartQuizTab: () => void;
  onLoadDemo: () => void;
  onDrillWeakTopics: (weakTopics: string[]) => void;
  onRunGeminiDeepAnalysis: () => void;
}

interface BehaviorCard {
  tag: string;
  color: string;
  title: string;
  body: string;
}

export default function AnalyticsDashboard({
  analytics,
  aiDeepReport,
  aiDeepLoading,
  onStartQuizTab,
  onLoadDemo,
  onDrillWeakTopics,
  onRunGeminiDeepAnalysis
}: AnalyticsDashboardProps) {
  if (analytics.total === 0) {
    return (
      <section className="space-y-5 animate-in">
        <div className="cyber-panel p-8 sm:p-12 text-center space-y-4">
          <div className="font-mono-tech text-xs text-[#00D4FF]">
            AI DIAGNOSTIC ENGINE // STANDBY
          </div>
          <h2 className="text-xl font-bold text-white">まだ分析対象の学習ログがありません</h2>
          <p className="text-sm text-[#8FA8C8] max-w-lg mx-auto leading-relaxed">
            「01 AI問題演習」で問題を解くと学習ログDBに自動蓄積され、ここに合格予想スコア・6軸スキルレーダー・苦手分野のAI診断レポートが表示されます。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onStartQuizTab}
              className="cyber-btn-primary cyber-chamfer px-5 py-2.5 text-sm"
            >
              問題演習を始める
            </button>
            <button
              type="button"
              onClick={onLoadDemo}
              className="cyber-btn-ghost px-4 py-2.5 rounded text-xs text-[#00D4FF]"
            >
              デモログ(18件)を読み込んで分析を試す
            </button>
          </div>
        </div>
      </section>
    );
  }

  const passStatus =
    analytics.estScore === null
      ? { label: 'データ収集中（3問以上で算出）', color: '#00D4FF' }
      : analytics.estScore >= 750
        ? { label: '合格圏内 // READY FOR EXAM', color: '#00F0A8' }
        : analytics.estScore >= 700
          ? { label: '合格ボーダー // 弱点補強で盤石', color: '#00D4FF' }
          : {
              label: `要強化 // 700点突破まであと ${700 - analytics.estScore}点`,
              color: '#FFB82E'
            };

  const weakNamesForDrill = analytics.weakSubtopics.slice(0, 4).map((w) => w.subtopic);

  const behaviorCards: BehaviorCard[] = [];
  if (analytics.highConfWrongs.length > 0) {
    const topics = [...new Set(analytics.highConfWrongs.map((x) => x.subtopic))]
      .slice(0, 3)
      .join('、');
    behaviorCards.push({
      tag: 'ALERT // 危険な思い込みパターン',
      color: '#FF3B6B',
      title: `「自信あり」で不正解が ${analytics.highConfWrongs.length} 件あります`,
      body: `対象トピック：${topics}。本番試験で最も失点しやすい「知識の混同」が起きています。類似サービスの対比を最優先で修正しましょう。`
    });
  }
  if (analytics.fastWrongs.length > 0) {
    behaviorCards.push({
      tag: 'PATTERN // 即答ミス傾向',
      color: '#FFB82E',
      title: `10秒以内の誤答が ${analytics.fastWrongs.length} 件検出されました`,
      body: '問題文の否定条件や「常に顧客責任」「自動継承されない」などのひっかけキーワードを読み飛ばしている可能性があります。'
    });
  }
  if (analytics.slowWrongs.length > 0) {
    behaviorCards.push({
      tag: 'PATTERN // 長考ミス傾向',
      color: '#00D4FF',
      title: `25秒以上迷って不正解が ${analytics.slowWrongs.length} 件あります`,
      body: '2択まで絞れた後にサービス名の役割で迷っている傾向です。Azureサービスの「一言キーワード対応表」をメモ欄に書くと改善します。'
    });
  }
  if (behaviorCards.length === 0) {
    behaviorCards.push({
      tag: 'PATTERN // 良好な学習リズム',
      color: '#00F0A8',
      title: '極端な思い込みミスや焦りミスは見られません',
      body: '現在のペースを維持しつつ、まだ演習回数が少ないドメインの網羅率を高めていきましょう。'
    });
  }

  return (
    <section className="space-y-5 animate-in">
      {/* Top KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cyber-panel p-4">
          <div className="font-mono-tech text-[11px] text-[#8FA8C8]">ESTIMATED AZ-900 SCORE</div>
          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="font-mono-tech text-3xl font-extrabold" style={{ color: passStatus.color }}>
              {analytics.estScore ?? '---'}
            </span>
            <span className="font-mono-tech text-xs text-[#587092]">/ 1000 (合格 700)</span>
          </div>
          <div className="text-[11px] font-semibold mt-1.5" style={{ color: passStatus.color }}>
            {passStatus.label}
          </div>
        </div>

        <div className="cyber-panel p-4">
          <div className="font-mono-tech text-[11px] text-[#8FA8C8]">OVERALL ACCURACY</div>
          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="font-mono-tech text-3xl font-extrabold text-white">
              {analytics.overallAcc}%
            </span>
            <span className="font-mono-tech text-xs text-[#8FA8C8]">
              ({analytics.correctCount}/{analytics.total})
            </span>
          </div>
          <div className="text-[11px] text-[#8FA8C8] mt-1.5">不正解ログ: {analytics.wrongCount}件</div>
        </div>

        <div className="cyber-panel p-4">
          <div className="font-mono-tech text-[11px] text-[#8FA8C8]">AVG RESPONSE TIME</div>
          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="font-mono-tech text-3xl font-extrabold text-[#00D4FF]">
              {analytics.avgTime}s
            </span>
            <span className="font-mono-tech text-xs text-[#587092]">/ 問</span>
          </div>
          <div className="text-[11px] text-[#8FA8C8] mt-1.5">本番目安: 45–60秒以内/問</div>
        </div>

        <div className="cyber-panel p-4">
          <div className="font-mono-tech text-[11px] text-[#8FA8C8]">TOP PRIORITY WEAKNESS</div>
          <div className="text-base font-bold text-[#FF6B8E] mt-2 truncate">
            {analytics.weakSubtopics[0] ? analytics.weakSubtopics[0].subtopic : '目立った弱点なし'}
          </div>
          <div className="text-[11px] text-[#8FA8C8] mt-1.5">
            {analytics.weakSubtopics[0]
              ? `正答率 ${analytics.weakSubtopics[0].accuracy}%（誤答 ${analytics.weakSubtopics[0].wrong}回）`
              : '全分野バランス良好'}
          </div>
        </div>
      </div>

      {/* Radar + Domain Breakdown & Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="cyber-panel p-5 lg:col-span-5 flex flex-col justify-between">
          <h2 className="text-sm sm:text-base font-bold text-white flex items-center justify-between">
            <span>
              <span className="font-mono-tech text-[#00D4FF]">RADAR://</span> 6軸スキルバランス
            </span>
            <span className="font-mono-tech text-[10px] text-[#00F0A8]">点線 = 合格ライン70%</span>
          </h2>
          <div className="py-2">
            <RadarChart axisStats={analytics.axisStats} />
          </div>
        </div>

        <div className="cyber-panel p-5 lg:col-span-7 space-y-5">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white mb-3">
              <span className="font-mono-tech text-[#00D4FF]">DOMAIN://</span> 公式出題配点 vs あなたの正答率
            </h2>
            <div className="space-y-3.5">
              {Object.values(analytics.domainStats).map((d) => {
                const pct = d.accuracy === null ? 0 : d.accuracy;
                const barCol =
                  d.accuracy === null
                    ? '#334155'
                    : pct >= 75
                      ? '#00F0A8'
                      : pct >= 60
                        ? '#00D4FF'
                        : '#FF3B6B';
                const badge =
                  d.accuracy === null
                    ? '未演習'
                    : pct >= 75
                      ? '合格圏'
                      : pct >= 60
                        ? 'あと一歩'
                        : '重点強化';

                return (
                  <div key={d.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="font-semibold text-[#E8F3FF]">
                        {d.name}{' '}
                        <span className="font-mono-tech text-[11px] text-[#587092]">
                          (配点 {d.range})
                        </span>
                      </div>
                      <div className="font-mono-tech flex items-center gap-2">
                        <span className="text-[#8FA8C8]">
                          {d.correct}/{d.total}
                        </span>
                        <span className="font-bold" style={{ color: barCol }}>
                          {d.accuracy === null ? '--' : `${pct}%`}
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded text-[10px]"
                          style={{ background: `${barCol}1F`, color: barCol }}
                        >
                          {badge}
                        </span>
                      </div>
                    </div>
                    <div className="relative w-full h-2.5 rounded-full bg-[#071020] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, background: barCol }}
                      />
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-white/40"
                        style={{ left: '70%' }}
                        title="合格目安 70%"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[rgba(56,189,248,0.14)]">
            <h3 className="text-xs font-mono-tech text-[#8FA8C8] mb-2">
              ACCURACY TREND // 正答率の推移
            </h3>
            <TrendChart trend={analytics.trend} />
          </div>
        </div>
      </div>

      {/* AI Diagnostic Report */}
      <div className="cyber-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="font-mono-tech text-[#00D4FF]">AI-REPORT://</span> 苦手傾向の自動診断 &amp; 処方箋
            </h2>
            <p className="text-xs text-[#8FA8C8] mt-0.5">
              全{analytics.total}レコードから、配点影響度・誤答回数・自信度・解答時間を総合分析しました。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {weakNamesForDrill.length > 0 && (
              <button
                type="button"
                onClick={() => onDrillWeakTopics(weakNamesForDrill)}
                className="cyber-btn-primary cyber-chamfer px-4 py-2 text-xs"
              >
                弱点TOPトピックで今すぐ5問特訓 &gt;&gt;
              </button>
            )}
            <button
              type="button"
              onClick={onRunGeminiDeepAnalysis}
              disabled={aiDeepLoading}
              className="cyber-btn-ghost px-3.5 py-2 rounded text-xs text-[#00D4FF]"
            >
              {aiDeepLoading ? 'Gemini 分析中...' : 'Gemini API で深掘り講評'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {analytics.weakSubtopics.length > 0 ? (
            analytics.weakSubtopics.map((w, idx) => (
              <div
                key={`${w.domain}-${w.subtopic}`}
                className="p-4 rounded-lg bg-[#081021] border border-[rgba(255,59,107,0.25)] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono-tech text-xs px-1.5 py-0.5 rounded bg-[rgba(255,59,107,0.18)] text-[#FF6B8E] font-bold">
                      RANK {idx + 1}
                    </span>
                    <span className="font-bold text-sm text-white truncate">{w.subtopic}</span>
                  </div>
                  <span className="font-mono-tech text-xs font-bold text-[#FF6B8E] shrink-0">
                    正答率 {w.accuracy}% ({w.correct}/{w.total})
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono-tech text-[#8FA8C8]">
                  <span>分野: {DOMAINS[w.domain]?.short || w.domain}</span>
                  <span>|</span>
                  <span>平均時間: {w.avgTime}s</span>
                  {w.highConfWrong > 0 && (
                    <span className="text-[#FFB82E]">| 自信あり誤答: {w.highConfWrong}回</span>
                  )}
                </div>
                <p className="text-xs text-[#B9D2EE] leading-relaxed pt-1 border-t border-[rgba(56,189,248,0.1)]">
                  {getTargetedAdvice(w.subtopic)}
                </p>
              </div>
            ))
          ) : (
            <div className="md:col-span-2 p-4 rounded-lg bg-[rgba(0,240,168,0.08)] border border-[rgba(0,240,168,0.3)] text-sm text-[#00F0A8]">
              現在、正答率75%未満の弱点トピックはありません！未演習の問題に挑戦して全範囲を網羅しましょう。
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {behaviorCards.map((c) => (
            <div
              key={c.tag}
              className="p-4 rounded-lg bg-[#070E1C] border border-[rgba(56,189,248,0.16)] space-y-1.5"
            >
              <div className="font-mono-tech text-[10.5px] font-bold" style={{ color: c.color }}>
                {c.tag}
              </div>
              <div className="text-xs sm:text-sm font-bold text-white">{c.title}</div>
              <p className="text-xs text-[#8FA8C8] leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        {aiDeepReport && (
          <div className="p-4 sm:p-5 rounded-lg bg-[#061224] border border-[rgba(0,212,255,0.4)] space-y-2 animate-in">
            <div className="font-mono-tech text-xs text-[#00D4FF] font-bold">
              GEMINI AI // 個別コーチングレポート
            </div>
            <div className="text-xs sm:text-sm text-[#E0EEFF] whitespace-pre-wrap leading-relaxed">
              {aiDeepReport}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
