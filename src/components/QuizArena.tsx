import { useEffect, useState } from 'react';
import { DOMAINS } from '../data/az900Questions';
import type {
  AnalyticsSummary,
  ChoiceLetter,
  ConfidenceLevel,
  DifficultyFilter,
  QuizMode,
  QuizState,
  StartSessionParams,
  StudyLogEntry,
  TabId
} from '../types/index';

const LETTERS: ChoiceLetter[] = ['A', 'B', 'C', 'D'];

const CONFIDENCE_OPTIONS: Array<{ k: ConfidenceLevel; label: string }> = [
  { k: 'high', label: '自信あり' },
  { k: 'normal', label: '普通' },
  { k: 'guess', label: '勘で回答' }
];

interface QuizArenaProps {
  quiz: QuizState;
  analytics: AnalyticsSummary;
  totalQuestions: number;
  logs: StudyLogEntry[];
  isActiveTab: boolean;
  onStartSession: (params?: StartSessionParams) => void;
  onSelectConfidence: (confidence: ConfidenceLevel) => void;
  onSubmitAnswer: (optionIndex: number) => void;
  onNextQuestion: () => void;
  onUpdateMemo: (logId: string, memo: string, shouldSyncGas: boolean) => void;
  onLoadDemoAndAnalyze: () => void;
  onNavigateTab: (tab: TabId) => void;
}

export default function QuizArena({
  quiz,
  analytics,
  totalQuestions,
  logs,
  isActiveTab,
  onStartSession,
  onSelectConfidence,
  onSubmitAnswer,
  onNextQuestion,
  onUpdateMemo,
  onLoadDemoAndAnalyze,
  onNavigateTab
}: QuizArenaProps) {
  const [mode, setMode] = useState<QuizMode>('adaptive');
  const [count, setCount] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  const currentQuestion =
    quiz.active && quiz.index < quiz.queue.length ? quiz.queue[quiz.index] : null;
  const currentLog = quiz.lastLogId ? logs.find((l) => l.id === quiz.lastLogId) : null;

  // Live HUD timer ticker
  useEffect(() => {
    if (!quiz.active || quiz.answered || !currentQuestion) return;
    setElapsedSec(Math.max(0, Math.floor((Date.now() - quiz.startedAt) / 1000)));
    const id = window.setInterval(() => {
      setElapsedSec(Math.max(0, Math.floor((Date.now() - quiz.startedAt) / 1000)));
    }, 500);
    return () => window.clearInterval(id);
  }, [quiz.active, quiz.answered, quiz.startedAt, quiz.index, currentQuestion]);

  // Keyboard shortcuts: 1-4 to answer, Enter for next
  useEffect(() => {
    if (!isActiveTab || !quiz.active || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!quiz.answered && ['1', '2', '3', '4'].includes(e.key)) {
        onSubmitAnswer(Number(e.key) - 1);
      } else if (quiz.answered && e.key === 'Enter') {
        e.preventDefault();
        onNextQuestion();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActiveTab, quiz.active, quiz.answered, currentQuestion, onSubmitAnswer, onNextQuestion]);

  const handleStart = () => {
    onStartSession({ mode, count, difficulty });
  };

  return (
    <section className="space-y-5 animate-in">
      {/* Mission Setup Bar */}
      <div className="cyber-panel p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
            <div>
              <label
                htmlFor="quiz-mode-select"
                className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#8FA8C8] mb-1.5"
              >
                出題モード // AI PICKER
              </label>
              <select
                id="quiz-mode-select"
                value={mode}
                onChange={(e) => setMode(e.target.value as QuizMode)}
                className="cyber-select w-full"
              >
                <option value="adaptive">AIおまかせ（弱点優先ピックアップ）</option>
                <option value="exam">AZ-900 本番配点バランス模擬</option>
                <option value="revenge">不正解リベンジ特訓</option>
                <option value="D1">分野1：クラウドの概念 (25-30%)</option>
                <option value="D2">分野2：Azureアーキテクチャとサービス (35-40%)</option>
                <option value="D3">分野3：Azureの管理とガバナンス (30-35%)</option>
                <option value="gemini">Gemini API リアルタイム問題生成</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="quiz-count-select"
                className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#8FA8C8] mb-1.5"
              >
                セッション問題数
              </label>
              <select
                id="quiz-count-select"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="cyber-select w-full"
              >
                <option value={5}>5問（クイック演習）</option>
                <option value={10}>10問（標準トレーニング）</option>
                <option value={15}>15問（集中演習）</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="quiz-diff-select"
                className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#8FA8C8] mb-1.5"
              >
                難易度フィルタ
              </label>
              <select
                id="quiz-diff-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyFilter)}
                className="cyber-select w-full"
              >
                <option value="all">すべて（基礎〜応用）</option>
                <option value="基礎">基礎のみ</option>
                <option value="標準">標準のみ</option>
                <option value="応用">応用・シナリオ重視</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleStart}
              disabled={quiz.aiLoading}
              className="cyber-btn-primary cyber-chamfer px-5 py-2.5 text-sm tracking-wide flex items-center gap-2"
            >
              <span>AI出題を開始</span>
              <span className="font-mono-tech text-xs">&gt;&gt;</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active Quiz Stage */}
      <div className="cyber-panel p-5 sm:p-7">
        {quiz.aiLoading ? (
          <div className="py-16 text-center space-y-3">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-[#00D4FF] border-t-transparent animate-spin" />
            <div className="font-mono-tech text-sm text-[#00D4FF]">
              NEURAL LINK ACTIVE // GEMINI AI が弱点問題を生成中...
            </div>
            <p className="text-xs text-[#8FA8C8]">
              学習ログの傾向を解析してオリジナルAZ-900問題を構築しています
            </p>
          </div>
        ) : !quiz.active ? (
          <div className="py-6 sm:py-10 max-w-2xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] font-mono-tech text-xs text-[#00D4FF]">
              <span>SYSTEM READY</span>
              <span className="opacity-40">|</span>
              <span>BANK: {totalQuestions} QUESTIONS</span>
            </div>
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                AZ-900 ニューラル演習ターミナル
              </h2>
              <p className="text-sm text-[#9AB3D4] leading-relaxed">
                {analytics.weakSubtopics.length > 0 ? (
                  <>
                    検出中の重点弱点:{' '}
                    <span className="text-[#FFB82E] font-semibold">
                      {analytics.weakSubtopics
                        .slice(0, 3)
                        .map((w) => w.subtopic)
                        .join(' / ')}
                    </span>
                  </>
                ) : (
                  'まずは5〜10問解いてみましょう。回答データが学習ログDB（Google Sheets連携対応）に自動蓄積され、AIが弱点傾向を分析します。'
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="p-3.5 rounded-lg bg-[#081020] border border-[rgba(56,189,248,0.16)]">
                <div className="font-mono-tech text-[11px] text-[#00D4FF]">01 // AI PICKUP</div>
                <div className="text-xs text-[#D6E8FF] mt-1">
                  過去の誤答と試験配点から今解くべき問題を自動ピックアップ
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#081020] border border-[rgba(56,189,248,0.16)]">
                <div className="font-mono-tech text-[11px] text-[#00F0A8]">02 // LOG &amp; SHEETS</div>
                <div className="text-xs text-[#D6E8FF] mt-1">
                  正誤・時間・自信度・メモを自動保存（GASでGoogle Sheetsへ自動同期可）
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#081020] border border-[rgba(56,189,248,0.16)]">
                <div className="font-mono-tech text-[11px] text-[#FFB82E]">03 // ANALYTICS</div>
                <div className="text-xs text-[#D6E8FF] mt-1">
                  苦手分野・思い込みミス・合格予想スコアをリアルタイム可視化
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleStart}
                className="cyber-btn-primary cyber-chamfer px-7 py-3 text-sm tracking-wider"
              >
                演習セッションを開始する &gt;&gt;
              </button>
              {analytics.total === 0 && (
                <button
                  type="button"
                  onClick={onLoadDemoAndAnalyze}
                  className="cyber-btn-ghost px-4 py-3 rounded text-xs text-[#00D4FF]"
                >
                  先にデモ学習ログ(18件)でAI分析を見る
                </button>
              )}
            </div>
          </div>
        ) : !currentQuestion ? (
          // Session Summary
          (() => {
            const res = quiz.sessionResults;
            const ok = res.filter((r) => r.isCorrect).length;
            const pct = res.length ? Math.round((ok / res.length) * 100) : 0;
            const avgT = res.length
              ? Math.round((res.reduce((s, r) => s + r.elapsedSec, 0) / res.length) * 10) / 10
              : 0;
            const wrongTopics = [...new Set(res.filter((r) => !r.isCorrect).map((r) => r.q.subtopic))];

            return (
              <div className="py-4 max-w-2xl mx-auto space-y-6 animate-in">
                <div className="text-center space-y-2">
                  <div className="font-mono-tech text-xs text-[#00D4FF] tracking-widest">
                    MISSION COMPLETE // LOG SYNCED
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    セッション完了：{ok} / {res.length} 問正解（{pct}%）
                  </h2>
                  <p className="text-xs text-[#8FA8C8]">
                    全{res.length}件の結果を記録しました（平均解答時間: {avgT}秒）
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center font-mono-tech">
                  <div className="p-3.5 rounded-lg bg-[#081020] border border-[rgba(56,189,248,0.18)]">
                    <div className="text-[11px] text-[#587092]">ACCURACY</div>
                    <div className={`text-xl font-bold mt-1 ${pct >= 70 ? 'text-[#00F0A8]' : 'text-[#FFB82E]'}`}>
                      {pct}%
                    </div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#081020] border border-[rgba(56,189,248,0.18)]">
                    <div className="text-[11px] text-[#587092]">AVG TIME</div>
                    <div className="text-xl font-bold mt-1 text-[#00D4FF]">{avgT}s</div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-[#081020] border border-[rgba(56,189,248,0.18)]">
                    <div className="text-[11px] text-[#587092]">DB TOTAL</div>
                    <div className="text-xl font-bold mt-1 text-white">{logs.length}</div>
                  </div>
                </div>

                {wrongTopics.length > 0 ? (
                  <div className="p-4 rounded-lg bg-[rgba(255,59,107,0.08)] border border-[rgba(255,59,107,0.3)] space-y-1.5">
                    <div className="font-mono-tech text-xs text-[#FF6B8E] font-bold">
                      DETECTED WEAK POINTS // 今回の復習推奨トピック
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {wrongTopics.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded text-xs bg-[rgba(255,59,107,0.16)] text-[#FFD6E0]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-lg bg-[rgba(0,240,168,0.08)] border border-[rgba(0,240,168,0.3)] text-center text-sm text-[#00F0A8] font-semibold">
                    パーフェクト！全問正解です。この調子で他分野も制覇しましょう。
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleStart}
                    className="cyber-btn-primary cyber-chamfer px-5 py-2.5 text-sm"
                  >
                    次のAI演習へ &gt;&gt;
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('analytics')}
                    className="cyber-btn-ghost px-4 py-2.5 rounded text-xs text-[#00D4FF]"
                  >
                    AI弱点分析レポートを見る
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('sheet')}
                    className="cyber-btn-ghost px-4 py-2.5 rounded text-xs"
                  >
                    学習ログDBを確認
                  </button>
                </div>
              </div>
            );
          })()
        ) : (
          // Active Question
          (() => {
            const q = currentQuestion;
            const total = quiz.queue.length;
            const progressPct = Math.round(((quiz.index + (quiz.answered ? 1 : 0)) / total) * 100);
            const dom = DOMAINS[q.domain] || DOMAINS.D1;

            return (
              <div className="space-y-5 animate-in">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tech font-bold text-[#00D4FF]">
                        Q {quiz.index + 1} / {total}
                      </span>
                      <span className="px-2 py-0.5 rounded font-mono-tech text-[11px] bg-[#0B1B34] border border-[rgba(56,189,248,0.28)] text-[#8FC8EE]">
                        {q.id}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded text-[11px] font-semibold"
                        style={{
                          background: `${dom.color}1A`,
                          color: dom.color,
                          border: `1px solid ${dom.color}44`
                        }}
                      >
                        {dom.short}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[11px] bg-[#0D192E] text-[#C4D9F2]">
                        {q.subtopic}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono-tech bg-[#0D192E] text-[#8FA8C8]">
                        {q.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded bg-[#081428] border border-[rgba(0,212,255,0.28)] text-[#00D4FF]">
                        TIME: {quiz.answered ? (currentLog?.timeSec ?? elapsedSec) : elapsedSec}s
                      </span>
                      <div className="text-[11px] font-mono-tech text-[#00F0A8] bg-[rgba(0,240,168,0.08)] border border-[rgba(0,240,168,0.22)] px-2.5 py-0.5 rounded">
                        AI選出: {q.aiReason || 'AZ-900演習'}
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-[#081122] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0078D4] to-[#00D4FF] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-lg bg-[#070E1D] border border-[rgba(56,189,248,0.2)]">
                  <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#F0F7FF]">
                    {q.question}
                  </p>
                </div>

                {!quiz.answered && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-[#8FA8C8]">自信度タグ:</span>
                      <div className="inline-flex rounded-md overflow-hidden border border-[rgba(56,189,248,0.22)]">
                        {CONFIDENCE_OPTIONS.map((c) => (
                          <button
                            key={c.k}
                            type="button"
                            onClick={() => onSelectConfidence(c.k)}
                            className={`px-3 py-1 text-xs transition ${
                              quiz.confidence === c.k
                                ? 'bg-[#0078D4] text-white font-bold'
                                : 'bg-[#091326] text-[#8FA8C8] hover:text-white'
                            }`}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#587092]">
                      ショートカット: キー [1-4] で解答
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2.5">
                  {q.options.map((opt, idx) => {
                    let cls = 'quiz-option rounded-lg px-4 py-3.5 flex items-start gap-3 w-full';
                    let badge = 'bg-[#0E1E38] text-[#00D4FF] border border-[rgba(0,212,255,0.3)]';
                    if (quiz.answered) {
                      if (idx === q.answerIndex && idx === quiz.selectedIndex) {
                        cls += ' selected-correct';
                        badge = 'bg-[#00F0A8] text-[#041410] font-extrabold';
                      } else if (idx === quiz.selectedIndex && idx !== q.answerIndex) {
                        cls += ' selected-wrong';
                        badge = 'bg-[#FF3B6B] text-white font-extrabold';
                      } else if (idx === q.answerIndex) {
                        cls += ' reveal-correct';
                        badge = 'bg-[#00F0A8] text-[#041410] font-extrabold';
                      } else {
                        cls += ' opacity-55';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={quiz.answered}
                        onClick={() => onSubmitAnswer(idx)}
                        className={cls}
                      >
                        <span
                          className={`w-7 h-7 rounded font-mono-tech text-xs flex items-center justify-center shrink-0 mt-0.5 ${badge}`}
                        >
                          {LETTERS[idx]}
                        </span>
                        <span className="text-sm text-[#E8F3FF] leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {quiz.answered && (
                  <div
                    className={`p-4 sm:p-5 rounded-lg border space-y-3 animate-in ${
                      quiz.selectedIndex === q.answerIndex
                        ? 'bg-[rgba(0,240,168,0.06)] border-[rgba(0,240,168,0.35)]'
                        : 'bg-[rgba(255,59,107,0.07)] border-[rgba(255,59,107,0.35)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div
                        className={`font-bold text-sm ${
                          quiz.selectedIndex === q.answerIndex ? 'text-[#00F0A8]' : 'text-[#FF6B8E]'
                        }`}
                      >
                        {quiz.selectedIndex === q.answerIndex
                          ? '✓ CORRECT // 正解！'
                          : `✕ INCORRECT // 正解は ${LETTERS[q.answerIndex]}`}
                      </div>
                      <span className="font-mono-tech text-[11px] text-[#8FA8C8]">
                        DB自動保存済み (#Row {logs.length})
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#DCEBFA] leading-relaxed">{q.explanation}</p>
                    <div className="p-3 rounded bg-[#071020] border-l-2 border-[#00D4FF] text-xs text-[#9CD8FF]">
                      <span className="font-mono-tech font-bold text-[#00D4FF] mr-1.5">EXAM TIP:</span>
                      {q.tip}
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-[rgba(56,189,248,0.14)]">
                      <div className="flex items-center gap-2 flex-1">
                        <label
                          htmlFor="quiz-quick-memo"
                          className="font-mono-tech text-[11px] text-[#8FA8C8] shrink-0"
                        >
                          DBメモ:
                        </label>
                        <input
                          id="quiz-quick-memo"
                          type="text"
                          value={currentLog?.memo || ''}
                          onChange={(e) => currentLog && onUpdateMemo(currentLog.id, e.target.value, false)}
                          onBlur={(e) => currentLog && onUpdateMemo(currentLog.id, e.target.value, true)}
                          placeholder="覚えるポイントを一言メモ（ログへ即時反映）"
                          className="cyber-input flex-1 text-xs"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={onNextQuestion}
                        className="cyber-btn-primary cyber-chamfer px-6 py-2.5 text-sm shrink-0"
                      >
                        {quiz.index + 1 < total ? '次の問題へ >>' : '結果サマリーへ >>'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()
        )}
      </div>
    </section>
  );
}
