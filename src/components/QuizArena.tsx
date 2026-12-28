import { useCallback, useEffect, useState } from 'react';
import {
  DOMAINS,
  getOfficialReference,
  getQuestionFormatLabel,
  getQuestionType
} from '../data/az900Questions';
import type {
  AnalyticsSummary,
  ChoiceLetter,
  ConfidenceLevel,
  DifficultyFilter,
  QuestionTypeFilter,
  QuizMode,
  QuizState,
  StartSessionParams,
  StudyLogEntry,
  TabId,
  UserAnswerPayload
} from '../types/index';

const LETTERS: ChoiceLetter[] = ['A', 'B', 'C', 'D', 'E'];

const CONFIDENCE_OPTIONS: Array<{ k: ConfidenceLevel; label: string }> = [
  { k: 'high', label: '自信あり' },
  { k: 'normal', label: '普通' },
  { k: 'guess', label: '勘で回答' }
];

interface QuizArenaProps {
  quiz: QuizState;
  analytics: AnalyticsSummary;
  totalQuestions: number;
  formatCounts: { single: number; multi: number; yes_no: number };
  logs: StudyLogEntry[];
  isActiveTab: boolean;
  onStartSession: (params?: StartSessionParams) => void;
  onSelectConfidence: (confidence: ConfidenceLevel) => void;
  onSubmitAnswer: (payload: UserAnswerPayload) => void;
  onNextQuestion: () => void;
  onUpdateMemo: (logId: string, memo: string, shouldSyncGas: boolean) => void;
  onLoadDemoAndAnalyze: () => void;
  onNavigateTab: (tab: TabId) => void;
}

export default function QuizArena({
  quiz,
  analytics,
  totalQuestions,
  formatCounts,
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
  const [questionType, setQuestionType] = useState<QuestionTypeFilter>('all');
  const [count, setCount] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  // Draft selections before submitting for 'multi' and 'yes_no'
  const [draftMulti, setDraftMulti] = useState<number[]>([]);
  const [draftYesNo, setDraftYesNo] = useState<[boolean | null, boolean | null, boolean | null]>([
    null,
    null,
    null
  ]);

  const currentQuestion =
    quiz.active && quiz.index < quiz.queue.length ? quiz.queue[quiz.index] : null;
  const currentLog = quiz.lastLogId ? logs.find((l) => l.id === quiz.lastLogId) : null;

  // Reset local drafts whenever question index or session changes
  useEffect(() => {
    setDraftMulti([]);
    setDraftYesNo([null, null, null]);
  }, [quiz.index, quiz.startedAt, quiz.active]);

  // Live HUD timer ticker
  useEffect(() => {
    if (!quiz.active || quiz.answered || !currentQuestion) return;
    setElapsedSec(Math.max(0, Math.floor((Date.now() - quiz.startedAt) / 1000)));
    const id = window.setInterval(() => {
      setElapsedSec(Math.max(0, Math.floor((Date.now() - quiz.startedAt) / 1000)));
    }, 500);
    return () => window.clearInterval(id);
  }, [quiz.active, quiz.answered, quiz.startedAt, quiz.index, currentQuestion]);

  const toggleMultiOption = useCallback((idx: number) => {
    setDraftMulti((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx].sort((a, b) => a - b)
    );
  }, []);

  const setYesNoStatement = useCallback((stmtIdx: 0 | 1 | 2, val: boolean) => {
    setDraftYesNo((prev) => {
      const next: [boolean | null, boolean | null, boolean | null] = [...prev];
      next[stmtIdx] = val;
      return next;
    });
  }, []);

  const canSubmitMulti =
    currentQuestion?.type === 'multi' &&
    draftMulti.length === currentQuestion.answerIndices.length;

  const canSubmitYesNo =
    currentQuestion?.type === 'yes_no' &&
    draftYesNo[0] !== null &&
    draftYesNo[1] !== null &&
    draftYesNo[2] !== null;

  const confirmMultiAnswer = useCallback(() => {
    if (!canSubmitMulti) return;
    onSubmitAnswer({ selectedIndices: draftMulti });
  }, [canSubmitMulti, draftMulti, onSubmitAnswer]);

  const confirmYesNoAnswer = useCallback(() => {
    if (!canSubmitYesNo) return;
    onSubmitAnswer({
      yesNoAnswers: [Boolean(draftYesNo[0]), Boolean(draftYesNo[1]), Boolean(draftYesNo[2])]
    });
  }, [canSubmitYesNo, draftYesNo, onSubmitAnswer]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!isActiveTab || !quiz.active || !currentQuestion) return;
    const qType = getQuestionType(currentQuestion);

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (quiz.answered) {
        if (e.key === 'Enter') {
          e.preventDefault();
          onNextQuestion();
        }
        return;
      }

      if (qType === 'single' && ['1', '2', '3', '4'].includes(e.key)) {
        onSubmitAnswer({ selectedIndex: Number(e.key) - 1 });
      } else if (qType === 'multi' && currentQuestion.type === 'multi') {
        const num = Number(e.key);
        if (num >= 1 && num <= currentQuestion.options.length) {
          toggleMultiOption(num - 1);
        } else if (e.key === 'Enter' && canSubmitMulti) {
          e.preventDefault();
          confirmMultiAnswer();
        }
      } else if (qType === 'yes_no' && e.key === 'Enter' && canSubmitYesNo) {
        e.preventDefault();
        confirmYesNoAnswer();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isActiveTab,
    quiz.active,
    quiz.answered,
    currentQuestion,
    canSubmitMulti,
    canSubmitYesNo,
    onSubmitAnswer,
    onNextQuestion,
    toggleMultiOption,
    confirmMultiAnswer,
    confirmYesNoAnswer
  ]);

  const handleStart = () => {
    onStartSession({ mode, count, difficulty, questionType });
  };

  // Determine overall correctness for post-answer banner
  const isCurrentAnswerCorrect = currentLog ? currentLog.isCorrect : false;

  return (
    <section className="space-y-5 animate-in">
      {/* Mission Setup Bar */}
      <div className="cyber-panel p-4 sm:p-5">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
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
                <option value="adaptive">AIおまかせ（弱点優先）</option>
                <option value="exam">AZ-900 本番配点バランス模擬</option>
                <option value="revenge">不正解リベンジ特訓</option>
                <option value="D1">分野1：クラウドの概念 (25-30%)</option>
                <option value="D2">分野2：アーキテクチャとサービス (35-40%)</option>
                <option value="D3">分野3：管理とガバナンス (30-35%)</option>
                <option value="gemini">Gemini API リアルタイム問題生成</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quiz-type-select"
                className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#8FA8C8] mb-1.5"
              >
                問題形式フィルタ
              </label>
              <select
                id="quiz-type-select"
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value as QuestionTypeFilter)}
                className="cyber-select w-full"
              >
                <option value="all">全形式ミックス（本番仕様）</option>
                <option value="single">4択（単一選択）のみ</option>
                <option value="multi">複数選択問題のみ</option>
                <option value="yes_no">はい／いいえ（3連問）のみ</option>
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
                <option value={25}>25問（ハーフ模試）</option>
                <option value={35}>35問（AZ-900 本番模試サイズ）</option>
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
              className="cyber-btn-primary cyber-chamfer px-5 py-2.5 text-sm tracking-wide flex items-center gap-2 w-full xl:w-auto justify-center"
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
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] font-mono-tech text-xs text-[#00D4FF]">
              <span>SYSTEM READY</span>
              <span className="opacity-40">|</span>
              <span>TOTAL: {totalQuestions} Qs</span>
              <span className="opacity-40">|</span>
              <span className="text-[#8FC8EE]">
                4択:{formatCounts.single} / 複数選択:{formatCounts.multi} / Yes-No:{formatCounts.yes_no}
              </span>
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
                  '公式試験と同じ3形式（4択・複数選択・はい/いいえ3連問）の全120問からAIが最適出題。回答ログはGoogle SheetsやローカルDBへ自動蓄積されます。'
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="p-3.5 rounded-lg bg-[#081020] border border-[rgba(56,189,248,0.16)]">
                <div className="font-mono-tech text-[11px] text-[#00D4FF]">01 // 120 Qs &amp; 3 FORMATS</div>
                <div className="text-xs text-[#D6E8FF] mt-1">
                  4択・複数選択・はい/いいえ3連問の本番形式と35問フル模試に対応
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#081020] border border-[rgba(56,189,248,0.16)]">
                <div className="font-mono-tech text-[11px] text-[#00F0A8]">02 // LOG &amp; SHEETS</div>
                <div className="text-xs text-[#D6E8FF] mt-1">
                  正誤・時間・自信度・メモを自動保存（GASでGoogle Sheetsへ自動同期）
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
            const qType = getQuestionType(q);
            const formatLabel = getQuestionFormatLabel(q);
            const total = quiz.queue.length;
            const progressPct = Math.round(((quiz.index + (quiz.answered ? 1 : 0)) / total) * 100);
            const dom = DOMAINS[q.domain] || DOMAINS.D1;

            const formatBadgeClass =
              qType === 'multi'
                ? 'bg-[rgba(255,184,46,0.14)] text-[#FFB82E] border border-[rgba(255,184,46,0.4)]'
                : qType === 'yes_no'
                  ? 'bg-[rgba(0,240,168,0.13)] text-[#00F0A8] border border-[rgba(0,240,168,0.38)]'
                  : 'bg-[#0D192E] text-[#9CD8FF] border border-[rgba(0,212,255,0.25)]';

            return (
              <div className="space-y-5 animate-in">
                {/* Metadata & Progress */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tech font-bold text-[#00D4FF]">
                        Q {quiz.index + 1} / {total}
                      </span>
                      <span className="px-2 py-0.5 rounded font-mono-tech text-[11px] bg-[#0B1B34] border border-[rgba(56,189,248,0.28)] text-[#8FC8EE]">
                        {q.id}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${formatBadgeClass}`}>
                        {formatLabel}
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

                {/* Question Stem */}
                <div className="p-4 sm:p-5 rounded-lg bg-[#070E1D] border border-[rgba(56,189,248,0.2)]">
                  <p className="text-sm sm:text-base font-semibold leading-relaxed text-[#F0F7FF]">
                    {q.question}
                  </p>
                </div>

                {/* Confidence Selector */}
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
                      {qType === 'single'
                        ? 'ショートカット: キー [1-4] で即解答'
                        : qType === 'multi'
                          ? 'キー [1-4] で選択切替 / [Enter] で確定'
                          : '3問すべて選択後 [Enter] で確定'}
                    </span>
                  </div>
                )}

                {/* ==================== FORMAT 1: SINGLE CHOICE ==================== */}
                {q.type !== 'multi' && q.type !== 'yes_no' && (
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
                          onClick={() => onSubmitAnswer({ selectedIndex: idx })}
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
                )}

                {/* ==================== FORMAT 2: MULTI-SELECT ==================== */}
                {q.type === 'multi' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 gap-2.5">
                      {q.options.map((opt, idx) => {
                        const activeSelection = quiz.answered
                          ? quiz.selectedIndices.includes(idx)
                          : draftMulti.includes(idx);
                        const isExpected = q.answerIndices.includes(idx);

                        let cls = 'quiz-option rounded-lg px-4 py-3.5 flex items-start gap-3 w-full';
                        let badge =
                          'bg-[#0E1E38] text-[#00D4FF] border border-[rgba(0,212,255,0.3)]';

                        if (!quiz.answered && activeSelection) {
                          cls += ' border-[#00D4FF] bg-[rgba(0,180,230,0.18)]';
                          badge = 'bg-[#00D4FF] text-[#03101E] font-extrabold';
                        } else if (quiz.answered) {
                          if (activeSelection && isExpected) {
                            cls += ' selected-correct';
                            badge = 'bg-[#00F0A8] text-[#041410] font-extrabold';
                          } else if (activeSelection && !isExpected) {
                            cls += ' selected-wrong';
                            badge = 'bg-[#FF3B6B] text-white font-extrabold';
                          } else if (!activeSelection && isExpected) {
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
                            onClick={() => toggleMultiOption(idx)}
                            className={cls}
                          >
                            <span
                              className={`w-7 h-7 rounded font-mono-tech text-xs flex items-center justify-center shrink-0 mt-0.5 ${badge}`}
                            >
                              {activeSelection ? '✓' : LETTERS[idx]}
                            </span>
                            <div className="flex-1 text-sm text-[#E8F3FF] leading-relaxed">
                              <span className="font-mono-tech text-xs text-[#8FA8C8] mr-2">
                                [{LETTERS[idx]}]
                              </span>
                              {opt}
                            </div>
                            {quiz.answered && isExpected && (
                              <span className="font-mono-tech text-[11px] text-[#00F0A8] shrink-0 self-center">
                                正解選択肢
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {!quiz.answered && (
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="font-mono-tech text-xs text-[#8FA8C8]">
                          選択中:{' '}
                          <strong
                            className={
                              draftMulti.length === q.answerIndices.length
                                ? 'text-[#00F0A8]'
                                : 'text-[#FFB82E]'
                            }
                          >
                            {draftMulti.length} / {q.answerIndices.length}
                          </strong>{' '}
                          個
                        </span>
                        <button
                          type="button"
                          disabled={!canSubmitMulti}
                          onClick={confirmMultiAnswer}
                          className="cyber-btn-primary cyber-chamfer px-6 py-2.5 text-sm"
                        >
                          解答を確定する &gt;&gt;
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* ==================== FORMAT 3: YES / NO 3-STATEMENT ==================== */}
                {q.type === 'yes_no' && (
                  <div className="space-y-3">
                    <div className="rounded-lg border border-[rgba(56,189,248,0.22)] bg-[#070E1C] divide-y divide-[rgba(56,189,248,0.12)]">
                      {q.statements.map((stmt, sIdx) => {
                        const idx = sIdx as 0 | 1 | 2;
                        const userVal = quiz.answered ? quiz.yesNoAnswers[idx] : draftYesNo[idx];
                        const expectedVal = q.statementAnswers[idx];
                        const rowCorrect = quiz.answered && userVal === expectedVal;

                        return (
                          <div
                            key={idx}
                            className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="flex items-start gap-2.5 flex-1 min-w-0">
                              <span className="font-mono-tech text-xs px-2 py-0.5 rounded bg-[#0E1D36] text-[#00D4FF] shrink-0 mt-0.5">
                                #{idx + 1}
                              </span>
                              <p className="text-xs sm:text-sm text-[#E8F3FF] leading-relaxed">
                                {stmt}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                              {[
                                { val: true, label: 'はい (Yes)' },
                                { val: false, label: 'いいえ (No)' }
                              ].map((choice) => {
                                const isChosen = userVal === choice.val;
                                let btnCls =
                                  'px-3.5 py-1.5 rounded text-xs font-mono-tech font-semibold border transition ';
                                if (!quiz.answered) {
                                  btnCls += isChosen
                                    ? 'bg-[#0078D4] border-[#00D4FF] text-white shadow-[0_0_12px_rgba(0,212,255,0.28)]'
                                    : 'bg-[#0B1528] border-[rgba(56,189,248,0.22)] text-[#8FA8C8] hover:text-white hover:border-[#00D4FF]';
                                } else {
                                  if (isChosen && expectedVal === choice.val) {
                                    btnCls +=
                                      'bg-[rgba(0,240,168,0.18)] border-[#00F0A8] text-[#00F0A8]';
                                  } else if (isChosen && expectedVal !== choice.val) {
                                    btnCls +=
                                      'bg-[rgba(255,59,107,0.2)] border-[#FF3B6B] text-[#FF6B8E]';
                                  } else if (!isChosen && expectedVal === choice.val) {
                                    btnCls +=
                                      'bg-[rgba(0,240,168,0.08)] border-[rgba(0,240,168,0.6)] text-[#00F0A8]';
                                  } else {
                                    btnCls +=
                                      'bg-[#08101E] border-[rgba(56,189,248,0.1)] text-[#587092] opacity-50';
                                  }
                                }

                                return (
                                  <button
                                    key={choice.label}
                                    type="button"
                                    disabled={quiz.answered}
                                    onClick={() => setYesNoStatement(idx, choice.val)}
                                    className={btnCls}
                                  >
                                    {choice.label}
                                  </button>
                                );
                              })}

                              {quiz.answered && (
                                <span
                                  className={`font-mono-tech text-xs font-bold w-6 text-center ${
                                    rowCorrect ? 'text-[#00F0A8]' : 'text-[#FF3B6B]'
                                  }`}
                                >
                                  {rowCorrect ? '✓' : '✕'}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {!quiz.answered && (
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="font-mono-tech text-xs text-[#8FA8C8]">
                          回答済み:{' '}
                          <strong className={canSubmitYesNo ? 'text-[#00F0A8]' : 'text-[#FFB82E]'}>
                            {draftYesNo.filter((v) => v !== null).length} / 3
                          </strong>
                        </span>
                        <button
                          type="button"
                          disabled={!canSubmitYesNo}
                          onClick={confirmYesNoAnswer}
                          className="cyber-btn-primary cyber-chamfer px-6 py-2.5 text-sm"
                        >
                          3問の解答を確定する &gt;&gt;
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Post-Answer Explanation & Quick Memo */}
                {quiz.answered && (
                  <div
                    className={`p-4 sm:p-5 rounded-lg border space-y-3 animate-in ${
                      isCurrentAnswerCorrect
                        ? 'bg-[rgba(0,240,168,0.06)] border-[rgba(0,240,168,0.35)]'
                        : 'bg-[rgba(255,59,107,0.07)] border-[rgba(255,59,107,0.35)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div
                        className={`font-bold text-sm ${
                          isCurrentAnswerCorrect ? 'text-[#00F0A8]' : 'text-[#FF6B8E]'
                        }`}
                      >
                        {isCurrentAnswerCorrect
                          ? '✓ CORRECT // 正解！'
                          : `✕ INCORRECT // 正解は ${currentLog?.correctChoice ?? ''}`}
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

                    {(() => {
                      const officialRef = getOfficialReference(q);
                      return (
                        <div className="p-3 rounded-lg bg-[#061224] border border-[rgba(0,212,255,0.24)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="min-w-0 space-y-0.5">
                            <div className="font-mono-tech text-[10px] tracking-wider text-[#00D4FF] uppercase">
                              PRIMARY SOURCE // MICROSOFT LEARN 公式一次情報
                            </div>
                            <div className="text-xs text-[#D6E8FF] truncate" title={officialRef.title}>
                              {officialRef.title}
                            </div>
                          </div>
                          <a
                            href={officialRef.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-semibold bg-[rgba(0,212,255,0.12)] hover:bg-[rgba(0,212,255,0.22)] text-[#7EE2FF] border border-[rgba(0,212,255,0.38)] transition shrink-0"
                          >
                            <span>公式ドキュメントで根拠を確認</span>
                            <span className="font-mono-tech text-[11px]" aria-hidden="true">
                              ↗
                            </span>
                          </a>
                        </div>
                      );
                    })()}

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
