import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BASE_QUESTIONS, getQuestionType } from './data/az900Questions';
import {
  loadCustomQuestions,
  loadLogs,
  loadSettings,
  saveCustomQuestions,
  saveLogs,
  saveSettings
} from './services/storage';
import {
  type GasAction,
  type GasExtraPayload,
  type GasResponse,
  callGas,
  isGasEnabled
} from './services/gasClient';
import { fetchGeminiQuestions, runGeminiDeepAnalysis } from './services/geminiClient';
import { buildLogsTSV, exportLogsToCSV, parseCSVText } from './services/csvUtils';
import { computeAnalytics } from './utils/analytics';
import { buildAdaptiveQueue, buildDemoLogs, gradeQuestion } from './utils/quizPicker';
import type {
  AppSettings,
  GasSyncState,
  GeminiModel,
  NewCustomQuestionInput,
  Question,
  QuizState,
  StartSessionParams,
  StudyLogEntry,
  TabId,
  ToastItem,
  ToastType,
  UserAnswerPayload
} from './types/index';

import Header from './components/Header';
import QuizArena from './components/QuizArena';
import StudyLogSheet from './components/StudyLogSheet';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SettingsPanel from './components/SettingsPanel';
import ToastContainer from './components/ToastContainer';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('quiz');
  const [logs, setLogs] = useState<StudyLogEntry[]>(() => loadLogs());
  const [customQuestions, setCustomQuestions] = useState<Question[]>(() => loadCustomQuestions());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());

  const [gasSync, setGasSync] = useState<GasSyncState>({
    syncing: false,
    connected: false,
    lastSync: null,
    error: ''
  });
  const [gasReadout, setGasReadout] = useState<string>('');

  const [quiz, setQuiz] = useState<QuizState>({
    active: false,
    mode: 'adaptive',
    queue: [],
    index: 0,
    answered: false,
    selectedIndex: null,
    selectedIndices: [],
    yesNoAnswers: [null, null, null],
    confidence: 'normal',
    startedAt: 0,
    lastLogId: null,
    sessionResults: [],
    aiLoading: false
  });

  const [aiDeepReport, setAiDeepReport] = useState<string | null>(null);
  const [aiDeepLoading, setAiDeepLoading] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastCounter = useRef<number>(0);

  const notify = useCallback((message: string, type: ToastType = 'info') => {
    const id = ++toastCounter.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  useEffect(() => {
    saveLogs(logs);
  }, [logs]);

  useEffect(() => {
    saveCustomQuestions(customQuestions);
  }, [customQuestions]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const allQuestions = useMemo(
    () => [...BASE_QUESTIONS, ...customQuestions],
    [customQuestions]
  );

  const formatCounts = useMemo(() => {
    const counts = { single: 0, multi: 0, yes_no: 0 };
    allQuestions.forEach((q) => {
      counts[getQuestionType(q)]++;
    });
    return counts;
  }, [allQuestions]);

  const analytics = useMemo(
    () => computeAnalytics(logs, allQuestions),
    [logs, allQuestions]
  );

  const gasEnabled = isGasEnabled(settings);

  const execGas = useCallback(
    async (
      targetSettings: AppSettings,
      action: GasAction,
      payload: GasExtraPayload = {}
    ): Promise<GasResponse> => {
      setGasSync((prev) => ({ ...prev, syncing: true }));
      try {
        const data = await callGas(targetSettings, action, payload);
        const lastSync = new Date().toLocaleTimeString('ja-JP', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
        setGasSync({ syncing: false, connected: true, lastSync, error: '' });
        return data;
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        setGasSync((prev) => ({
          ...prev,
          syncing: false,
          error: errMsg
        }));
        throw err;
      }
    },
    []
  );

  const handlePullGas = useCallback(
    async (silent = false, overrideSettings: AppSettings | null = null): Promise<boolean> => {
      const activeSettings = overrideSettings || settings;
      if (!isGasEnabled(activeSettings)) {
        if (!silent) notify('先に GAS URL と合言葉を設定してください', 'warn');
        return false;
      }
      try {
        const data = await execGas(activeSettings, 'list');
        if (Array.isArray(data.logs)) {
          setLogs(data.logs);
        }
        if (!silent) {
          notify(
            `Googleスプレッドシートから ${(data.logs || []).length} 件の学習ログを同期しました`,
            'success'
          );
        }
        return true;
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        if (!silent) notify('Sheets読込エラー: ' + errMsg, 'error');
        return false;
      }
    },
    [settings, execGas, notify]
  );

  const handlePushGas = useCallback(
    async (
      overrideSettings: AppSettings | null = null,
      overrideLogs: StudyLogEntry[] | null = null
    ): Promise<void> => {
      const activeSettings = overrideSettings || settings;
      const targetLogs = overrideLogs || logs;
      if (!isGasEnabled(activeSettings)) {
        notify('先に GAS URL と合言葉を設定してください', 'warn');
        return;
      }
      if (targetLogs.length === 0) {
        notify('送信するローカル学習ログがありません', 'warn');
        return;
      }
      try {
        const data = await execGas(activeSettings, 'bulkPush', { logs: targetLogs });
        notify(
          `Googleスプレッドシートへ ${data.added ?? 0} 件を新規送信しました（計 ${data.rowCount ?? 0} 行）`,
          'success'
        );
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        notify('Sheets送信エラー: ' + errMsg, 'error');
      }
    },
    [settings, logs, execGas, notify]
  );

  const didBootSync = useRef<boolean>(false);
  useEffect(() => {
    if (didBootSync.current) return;
    didBootSync.current = true;
    if (isGasEnabled(settings)) {
      void handlePullGas(true, settings);
    }
  }, [settings, handlePullGas]);

  const handleStartSession = useCallback(
    async ({
      mode = 'adaptive',
      count = 10,
      difficulty = 'all',
      questionType = 'all',
      forceWeakSubtopics = null
    }: StartSessionParams = {}): Promise<void> => {
      if (mode === 'gemini' && !forceWeakSubtopics) {
        setQuiz((prev) => ({ ...prev, aiLoading: true }));
        try {
          const gen = await fetchGeminiQuestions(settings, analytics, count, questionType);
          setQuiz({
            active: true,
            mode,
            queue: gen,
            index: 0,
            answered: false,
            selectedIndex: null,
            selectedIndices: [],
            yesNoAnswers: [null, null, null],
            confidence: 'normal',
            startedAt: Date.now(),
            lastLogId: null,
            sessionResults: [],
            aiLoading: false
          });
          notify(`Gemini AIが${gen.length}問を新規生成しました！`, 'success');
        } catch (err) {
          const errMsg = err instanceof Error ? err.message : String(err);
          if (errMsg === 'NO_API_KEY') {
            notify('Gemini APIキーが未設定です。「04 AI設定・Sheets連携」で入力してください。', 'warn');
            setQuiz((prev) => ({ ...prev, aiLoading: false }));
          } else {
            notify('Gemini APIからの取得に失敗したため、内蔵AI弱点ピックアップに切り替えます', 'warn');
            const fallback = buildAdaptiveQueue(
              allQuestions,
              logs,
              'adaptive',
              count,
              difficulty,
              questionType
            );
            setQuiz({
              active: true,
              mode: 'adaptive',
              queue: fallback.queue,
              index: 0,
              answered: false,
              selectedIndex: null,
              selectedIndices: [],
              yesNoAnswers: [null, null, null],
              confidence: 'normal',
              startedAt: Date.now(),
              lastLogId: null,
              sessionResults: [],
              aiLoading: false
            });
          }
        }
        return;
      }

      const result = buildAdaptiveQueue(
        allQuestions,
        logs,
        mode,
        count,
        difficulty,
        questionType,
        forceWeakSubtopics
      );
      if (result.fallbackToAdaptive) {
        notify('まだ不正解ログがないため、AIおすすめ問題を出題します', 'info');
      }

      setQuiz({
        active: true,
        mode,
        queue: result.queue,
        index: 0,
        answered: false,
        selectedIndex: null,
        selectedIndices: [],
        yesNoAnswers: [null, null, null],
        confidence: 'normal',
        startedAt: Date.now(),
        lastLogId: null,
        sessionResults: [],
        aiLoading: false
      });
    },
    [allQuestions, logs, settings, analytics, notify]
  );

  const handleSubmitAnswer = useCallback(
    (payload: UserAnswerPayload) => {
      if (!quiz.active || quiz.answered) return;
      const q = quiz.queue[quiz.index];
      if (!q) return;

      const elapsedSec = Math.max(1, Math.round((Date.now() - quiz.startedAt) / 1000));
      const { isCorrect, userChoice, correctChoice } = gradeQuestion(q, payload);

      const logEntry: StudyLogEntry = {
        id: 'LOG-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        timestamp: new Date().toISOString(),
        questionId: q.id,
        domain: q.domain,
        axis: q.axis || 'cloud',
        subtopic: q.subtopic,
        difficulty: q.difficulty,
        isCorrect,
        userChoice,
        correctChoice,
        timeSec: elapsedSec,
        confidence: quiz.confidence,
        memo: ''
      };

      const nextRowCount = logs.length + 1;
      setLogs((prev) => [...prev, logEntry]);
      setQuiz((prev) => ({
        ...prev,
        answered: true,
        selectedIndex: payload.selectedIndex ?? null,
        selectedIndices: payload.selectedIndices ?? [],
        yesNoAnswers: payload.yesNoAnswers ?? [null, null, null],
        lastLogId: logEntry.id,
        sessionResults: [...prev.sessionResults, { q, isCorrect, elapsedSec }]
      }));

      if (isGasEnabled(settings)) {
        execGas(settings, 'append', { row: logEntry }).catch((err: unknown) => {
          const errMsg = err instanceof Error ? err.message : String(err);
          notify('Sheets自動保存エラー（端末内には保存済み）: ' + errMsg, 'warn');
        });
      }

      const dbLabel = isGasEnabled(settings) ? 'Google Sheets' : '学習ログDB';
      notify(
        isCorrect
          ? `正解！ ${dbLabel} #Row ${nextRowCount} に記録しました`
          : `不正解 — 弱点データとして ${dbLabel} #Row ${nextRowCount} に記録しました`,
        isCorrect ? 'success' : 'error'
      );
    },
    [quiz, logs.length, settings, execGas, notify]
  );

  const handleNextQuestion = useCallback(() => {
    setQuiz((prev) => ({
      ...prev,
      index: prev.index + 1,
      answered: false,
      selectedIndex: null,
      selectedIndices: [],
      yesNoAnswers: [null, null, null],
      confidence: 'normal',
      startedAt: Date.now(),
      lastLogId: null
    }));
  }, []);

  const handleUpdateMemo = useCallback(
    (logId: string, memo: string, shouldSyncGas: boolean) => {
      setLogs((prev) => prev.map((r) => (r.id === logId ? { ...r, memo } : r)));
      if (shouldSyncGas && isGasEnabled(settings)) {
        execGas(settings, 'updateMemo', { id: logId, memo })
          .then(() => notify('Google Sheets のメモを更新しました', 'info'))
          .catch((err: unknown) => {
            const errMsg = err instanceof Error ? err.message : String(err);
            notify('Sheetsメモ同期エラー: ' + errMsg, 'warn');
          });
      }
    },
    [settings, execGas, notify]
  );

  const handleDeleteRow = useCallback(
    (delId: string) => {
      setLogs((prev) => prev.filter((r) => r.id !== delId));
      if (isGasEnabled(settings)) {
        execGas(settings, 'delete', { id: delId }).catch((err: unknown) => {
          const errMsg = err instanceof Error ? err.message : String(err);
          notify('Sheets行削除同期エラー: ' + errMsg, 'warn');
        });
      }
      notify(
        isGasEnabled(settings) ? '1行削除し Google Sheets へ反映しました' : '1行削除しました',
        'info'
      );
    },
    [settings, execGas, notify]
  );

  const handleClearAll = useCallback(async () => {
    setLogs([]);
    setAiDeepReport(null);
    if (isGasEnabled(settings)) {
      try {
        await execGas(settings, 'clear');
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        notify('Sheets初期化エラー: ' + errMsg, 'warn');
      }
    }
    notify(
      isGasEnabled(settings)
        ? '学習ログと Google Sheets を初期化しました'
        : '学習ログDBを初期化しました',
      'info'
    );
  }, [settings, execGas, notify]);

  const handleLoadDemo = useCallback(() => {
    const demo = buildDemoLogs();
    setLogs((prev) => [...prev, ...demo]);
    notify('18件のリアルなAZ-900デモ学習ログ（3形式含む）を投入しました！', 'success');
  }, [notify]);

  const handleExportCSV = useCallback(() => {
    if (logs.length === 0) {
      notify('エクスポートするデータがありません', 'warn');
      return;
    }
    exportLogsToCSV(logs);
    notify(`CSV (${logs.length}行・UTF-8 BOM付) を出力しました`, 'success');
  }, [logs, notify]);

  const handleCopyTSV = useCallback(async () => {
    if (logs.length === 0) {
      notify('コピーするデータがありません', 'warn');
      return;
    }
    try {
      await navigator.clipboard.writeText(buildLogsTSV(logs));
      notify(
        'TSVをコピーしました！GoogleスプレッドシートやExcelにそのまま貼り付けできます',
        'success'
      );
    } catch {
      notify('クリップボードへの自動コピーが制限されています。CSV出力をご利用ください。', 'warn');
    }
  }, [logs, notify]);

  const handleImportCSVFile = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = parseCSVText(String(reader.result || ''));
          setLogs((prev) => [...prev, ...imported]);
          notify(`CSVから ${imported.length} 件の学習ログをDBに読み込みました！`, 'success');
        } catch {
          notify('CSVの読み込みに失敗しました。このアプリから出力した形式か確認してください。', 'error');
        }
      };
      reader.readAsText(file, 'UTF-8');
    },
    [notify]
  );

  const handleRunGeminiDeepAnalysis = useCallback(async () => {
    if (!settings.apiKey) {
      notify('Gemini APIキーが未設定です。「04 AI設定・Sheets連携」でキーを設定してください。', 'warn');
      return;
    }
    if (logs.length === 0) {
      notify('分析する学習ログがありません。まず問題を解くかデモログを読み込んでください。', 'warn');
      return;
    }
    setAiDeepLoading(true);
    try {
      const report = await runGeminiDeepAnalysis(settings, analytics, logs);
      setAiDeepReport(report);
      notify('Gemini AI 深掘り分析が完了しました', 'success');
    } catch {
      notify('Gemini API接続に失敗しました。内蔵AI診断をご利用ください。', 'error');
    } finally {
      setAiDeepLoading(false);
    }
  }, [settings, analytics, logs, notify]);

  const handleSaveAndTestGas = useCallback(
    async (gasUrl: string, gasToken: string) => {
      if (!gasUrl || !gasToken) {
        notify('GAS ウェブアプリ URL と合言葉トークンの両方を入力してください', 'warn');
        return;
      }
      if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(gasUrl)) {
        notify('URL形式を確認してください（https://script.google.com/macros/s/.../exec）', 'warn');
      }
      const nextSettings: AppSettings = { ...settings, gasUrl, gasToken };
      setSettings(nextSettings);
      setGasReadout('Googleスプレッドシートへ接続テスト中...');
      try {
        const pingRes = await execGas(nextSettings, 'ping');
        const rowCount = pingRes.rowCount ?? 0;
        setGasReadout(
          `✓ 接続成功！ ファイル: 「${pingRes.spreadsheetName || 'Google Spreadsheet'}」 / シート: ${pingRes.sheetName || 'AZ900_StudyLog'}（現在の行数: ${rowCount}行）`
        );
        notify('Googleスプレッドシートとの接続に成功しました！', 'success');
        if (rowCount > 0) {
          await handlePullGas(false, nextSettings);
        } else if (logs.length > 0) {
          await handlePushGas(nextSettings, logs);
        }
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : String(err);
        setGasReadout(`✕ 接続エラー: ${errMsg}`);
        notify('接続テスト失敗: ' + errMsg, 'error');
      }
    },
    [settings, logs, execGas, handlePullGas, handlePushGas, notify]
  );

  const handleClearGas = useCallback(() => {
    setSettings((prev) => ({ ...prev, gasUrl: '', gasToken: '' }));
    setGasSync({ syncing: false, connected: false, lastSync: null, error: '' });
    setGasReadout('');
    notify('Googleスプレッドシート連携を解除しました（ブラウザ保存モードへ切替）', 'info');
  }, [notify]);

  const handleSaveGemini = useCallback(
    (apiKey: string, model: GeminiModel) => {
      setSettings((prev) => ({ ...prev, apiKey, model }));
      notify('AI設定を保存しました', 'success');
    },
    [notify]
  );

  const handleClearGemini = useCallback(() => {
    setSettings((prev) => ({ ...prev, apiKey: '' }));
    notify('APIキーを削除しました（内蔵AIモードで動作します）', 'info');
  }, [notify]);

  const handleAddCustomQuestion = useCallback(
    (payload: NewCustomQuestionInput) => {
      const id = 'USR-' + String(customQuestions.length + 1).padStart(3, '0');
      const newQ: Question = { id, ...payload };
      setCustomQuestions((prev) => [...prev, newQ]);
      notify(
        `カスタム問題 ${id} を問題バンクに追加しました（全${allQuestions.length + 1}問）`,
        'success'
      );
    },
    [customQuestions.length, allQuestions.length, notify]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        analytics={analytics}
        hasGeminiKey={Boolean(settings.apiKey)}
        gasEnabled={gasEnabled}
        gasSync={gasSync}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'quiz' && (
          <QuizArena
            quiz={quiz}
            analytics={analytics}
            totalQuestions={allQuestions.length}
            formatCounts={formatCounts}
            logs={logs}
            isActiveTab={activeTab === 'quiz'}
            onStartSession={(params) => void handleStartSession(params)}
            onSelectConfidence={(c) => setQuiz((prev) => ({ ...prev, confidence: c }))}
            onSubmitAnswer={handleSubmitAnswer}
            onNextQuestion={handleNextQuestion}
            onUpdateMemo={handleUpdateMemo}
            onLoadDemoAndAnalyze={() => {
              handleLoadDemo();
              setActiveTab('analytics');
            }}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'sheet' && (
          <StudyLogSheet
            logs={logs}
            gasEnabled={gasEnabled}
            gasSync={gasSync}
            onPullGas={() => void handlePullGas(false)}
            onOpenGasSettings={() => setActiveTab('settings')}
            onCopyTSV={() => void handleCopyTSV()}
            onExportCSV={handleExportCSV}
            onImportCSVFile={handleImportCSVFile}
            onLoadDemo={handleLoadDemo}
            onClearAll={() => void handleClearAll()}
            onUpdateMemo={handleUpdateMemo}
            onDeleteRow={handleDeleteRow}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsDashboard
            analytics={analytics}
            aiDeepReport={aiDeepReport}
            aiDeepLoading={aiDeepLoading}
            onStartQuizTab={() => setActiveTab('quiz')}
            onLoadDemo={handleLoadDemo}
            onDrillWeakTopics={(weakTopics) => {
              setActiveTab('quiz');
              void handleStartSession({
                mode: 'adaptive',
                count: 5,
                difficulty: 'all',
                questionType: 'all',
                forceWeakSubtopics: weakTopics
              });
            }}
            onRunGeminiDeepAnalysis={() => void handleRunGeminiDeepAnalysis()}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsPanel
            settings={settings}
            gasEnabled={gasEnabled}
            gasSync={gasSync}
            gasReadout={gasReadout}
            onSaveAndTestGas={(url, tok) => void handleSaveAndTestGas(url, tok)}
            onPullGas={() => void handlePullGas(false)}
            onPushGas={() => void handlePushGas()}
            onClearGas={handleClearGas}
            onSaveGemini={handleSaveGemini}
            onClearGemini={handleClearGemini}
            onAddCustomQuestion={handleAddCustomQuestion}
            onNotify={notify}
          />
        )}
      </main>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
