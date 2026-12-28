import { type FormEvent, useEffect, useState } from 'react';
import { generateSecretToken, getGasCodeTemplate } from '../services/gasClient';
import type {
  AppSettings,
  Difficulty,
  DomainId,
  GasSyncState,
  GeminiModel,
  NewCustomQuestionInput,
  QuestionType,
  SkillAxisKey,
  ToastType
} from '../types/index';

interface SettingsPanelProps {
  settings: AppSettings;
  gasEnabled: boolean;
  gasSync: GasSyncState;
  gasReadout: string;
  onSaveAndTestGas: (gasUrl: string, gasToken: string) => void;
  onPullGas: () => void;
  onPushGas: () => void;
  onClearGas: () => void;
  onSaveGemini: (apiKey: string, model: GeminiModel) => void;
  onClearGemini: () => void;
  onAddCustomQuestion: (payload: NewCustomQuestionInput) => void;
  onNotify: (message: string, type?: ToastType) => void;
}

export default function SettingsPanel({
  settings,
  gasEnabled,
  gasSync,
  gasReadout,
  onSaveAndTestGas,
  onPullGas,
  onPushGas,
  onClearGas,
  onSaveGemini,
  onClearGemini,
  onAddCustomQuestion,
  onNotify
}: SettingsPanelProps) {
  const [gasUrl, setGasUrl] = useState<string>(settings.gasUrl || '');
  const [gasToken, setGasToken] = useState<string>(settings.gasToken || '');
  const [showGasToken, setShowGasToken] = useState<boolean>(false);

  const [apiKey, setApiKey] = useState<string>(settings.apiKey || '');
  const [model, setModel] = useState<GeminiModel>(settings.model || 'gemini-2.5-flash');

  // Custom question form state (supports single, multi, yes_no)
  const [cqType, setCqType] = useState<QuestionType>('single');
  const [cqDomain, setCqDomain] = useState<DomainId>('D1');
  const [cqSubtopic, setCqSubtopic] = useState<string>('');
  const [cqQuestion, setCqQuestion] = useState<string>('');
  const [cqOpts, setCqOpts] = useState<[string, string, string, string]>(['', '', '', '']);
  const [cqAnswer, setCqAnswer] = useState<0 | 1 | 2 | 3>(0);
  const [cqMultiAnswers, setCqMultiAnswers] = useState<number[]>([0, 1]);
  const [cqStatements, setCqStatements] = useState<[string, string, string]>(['', '', '']);
  const [cqStmtAnswers, setCqStmtAnswers] = useState<[boolean, boolean, boolean]>([
    true,
    true,
    false
  ]);
  const [cqDiff, setCqDiff] = useState<Difficulty>('標準');
  const [cqExp, setCqExp] = useState<string>('');
  const [cqLearnUrl, setCqLearnUrl] = useState<string>('');

  useEffect(() => {
    setGasUrl(settings.gasUrl || '');
    setGasToken(settings.gasToken || '');
    setApiKey(settings.apiKey || '');
    setModel(settings.model || 'gemini-2.5-flash');
  }, [settings]);

  const gasCodePreview = getGasCodeTemplate(gasToken.trim());

  let statusBadge = { text: '未連携（ブラウザ保存）', color: '#8FA8C8', border: 'rgba(56,189,248,0.25)' };
  if (gasSync.syncing) {
    statusBadge = { text: '同期中...', color: '#00D4FF', border: 'rgba(0,212,255,0.45)' };
  } else if (gasEnabled && !gasSync.error) {
    statusBadge = { text: 'Google Sheets 連携中', color: '#00F0A8', border: 'rgba(0,240,168,0.4)' };
  } else if (gasEnabled && gasSync.error) {
    statusBadge = { text: '接続エラー（要確認）', color: '#FFB82E', border: 'rgba(255,184,46,0.4)' };
  }

  const handleGenToken = () => {
    const tok = generateSecretToken();
    setGasToken(tok);
    setShowGasToken(true);
    onNotify('ランダムな合言葉トークンを生成しました（下のGASコードにも自動反映済み）', 'info');
  };

  const handleCopyGasCode = async () => {
    try {
      await navigator.clipboard.writeText(gasCodePreview);
      onNotify('合言葉入りの GAS コードをコピーしました！Apps Script にそのまま貼り付けてください', 'success');
    } catch {
      onNotify('自動コピーが制限されています。下のコード枠を選択してコピーしてください', 'warn');
    }
  };

  const toggleMultiCheck = (idx: number) => {
    setCqMultiAnswers((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx].sort((a, b) => a - b)
    );
  };

  const handleCustomSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const axisByDomain: Record<DomainId, SkillAxisKey> = {
      D1: 'cloud',
      D2: 'compute',
      D3: 'governance'
    };

    const trimmedUrl = cqLearnUrl.trim();
    const baseFields = {
      domain: cqDomain,
      axis: axisByDomain[cqDomain] || 'cloud',
      subtopic: cqSubtopic.trim(),
      difficulty: cqDiff,
      question: cqQuestion.trim(),
      explanation: cqExp.trim(),
      tip: 'カスタム登録問題',
      ...(trimmedUrl ? { learnUrl: trimmedUrl } : {})
    };

    if (cqType === 'multi') {
      if (cqMultiAnswers.length < 2) {
        onNotify('複数選択問題では正解を2つ以上チェックしてください', 'warn');
        return;
      }
      onAddCustomQuestion({
        ...baseFields,
        type: 'multi',
        options: cqOpts.map((s) => s.trim()),
        answerIndices: [...cqMultiAnswers].sort((a, b) => a - b)
      });
    } else if (cqType === 'yes_no') {
      onAddCustomQuestion({
        ...baseFields,
        type: 'yes_no',
        statements: [
          cqStatements[0].trim(),
          cqStatements[1].trim(),
          cqStatements[2].trim()
        ],
        statementAnswers: [...cqStmtAnswers]
      });
    } else {
      onAddCustomQuestion({
        ...baseFields,
        type: 'single',
        options: [
          cqOpts[0].trim(),
          cqOpts[1].trim(),
          cqOpts[2].trim(),
          cqOpts[3].trim()
        ],
        answerIndex: cqAnswer
      });
    }

    setCqSubtopic('');
    setCqQuestion('');
    setCqOpts(['', '', '', '']);
    setCqAnswer(0);
    setCqMultiAnswers([0, 1]);
    setCqStatements(['', '', '']);
    setCqStmtAnswers([true, true, false]);
    setCqExp('');
    setCqLearnUrl('');
  };

  return (
    <section className="space-y-5 animate-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Google Sheets (GAS) Live DB Integration */}
        <div className="cyber-panel p-5 lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="font-mono-tech text-[#00F0A8]">SHEETS://</span> Googleスプレッドシート自動連携（GAS）
              </h2>
              <p className="text-xs text-[#8FA8C8] mt-1 leading-relaxed">
                自分の Googleスプレッドシートに Google Apps Script（GAS）を設定すると、1問解くたびに
                <strong className="text-[#E8F3FF]">自分のシートへ自動追記・メモ同期・iPad/PC間での履歴共有</strong>
                ができます。URLと合言葉はこの端末内だけに保存されるため、他の利用者とデータが混ざることはありません。
              </p>
            </div>
            <span
              className="font-mono-tech text-[11px] px-2.5 py-1 rounded bg-[#0C1629] border shrink-0 self-start"
              style={{ color: statusBadge.color, borderColor: statusBadge.border }}
            >
              {statusBadge.text}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label htmlFor="setting-gas-url" className="block text-xs font-mono-tech text-[#8FA8C8] mb-1">
                GAS ウェブアプリ URL（端末内のみ保存）
              </label>
              <input
                id="setting-gas-url"
                type="url"
                value={gasUrl}
                onChange={(e) => setGasUrl(e.target.value)}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="cyber-input w-full font-mono-tech text-xs"
              />
            </div>
            <div>
              <label htmlFor="setting-gas-token" className="block text-xs font-mono-tech text-[#8FA8C8] mb-1">
                合言葉トークン（SECRET_TOKEN）
              </label>
              <div className="flex gap-2">
                <input
                  id="setting-gas-token"
                  type={showGasToken ? 'text' : 'password'}
                  value={gasToken}
                  onChange={(e) => setGasToken(e.target.value)}
                  placeholder="自分だけの合言葉を入力"
                  className="cyber-input flex-1 font-mono-tech text-xs"
                />
                <button
                  type="button"
                  onClick={handleGenToken}
                  className="cyber-btn-ghost px-3 py-1.5 rounded text-xs shrink-0 text-[#00D4FF]"
                >
                  自動生成
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={gasSync.syncing}
              onClick={() => onSaveAndTestGas(gasUrl.trim(), gasToken.trim())}
              className="cyber-btn-primary px-4 py-2 rounded text-xs"
            >
              保存して接続テスト
            </button>
            <button
              type="button"
              disabled={gasSync.syncing}
              onClick={onPullGas}
              className="cyber-btn-ghost px-3.5 py-2 rounded text-xs text-[#00F0A8]"
            >
              Sheetsから読込
            </button>
            <button
              type="button"
              disabled={gasSync.syncing}
              onClick={onPushGas}
              className="cyber-btn-ghost px-3.5 py-2 rounded text-xs text-[#00D4FF]"
            >
              ローカル履歴をSheetsへ送信
            </button>
            <button
              type="button"
              onClick={onClearGas}
              className="cyber-btn-ghost px-3 py-2 rounded text-xs text-[#FF6B8E]"
            >
              連携解除
            </button>
          </div>

          {gasReadout && (
            <div className="p-3 rounded-lg bg-[#071122] border border-[rgba(0,212,255,0.28)] text-xs font-mono-tech text-[#C8E4FF]">
              {gasReadout}
            </div>
          )}

          {/* Collapsible GAS Setup & Copyable Code */}
          <details className="rounded-lg bg-[#070E1C] border border-[rgba(56,189,248,0.18)] p-3.5">
            <summary className="cursor-pointer text-xs font-bold text-[#00D4FF] select-none flex items-center justify-between">
              <span>GASセットアップ手順 &amp; コピペ用コード（Code.gs）を開く</span>
              <span className="font-mono-tech text-[10px] text-[#8FA8C8]">▼ CLICK</span>
            </summary>
            <div className="mt-3 space-y-3 text-xs text-[#A8C2E0]">
              <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
                <li>上の「合言葉トークン」欄に好きな文字を入力（または「自動生成」を押す）。</li>
                <li>自分の Googleドライブ で新しい <strong>Googleスプレッドシート</strong> を開く。</li>
                <li>メニュー <strong>「拡張機能」→「Apps Script」</strong> を開き、既存コードを消して下のコードを貼り付けて保存。</li>
                <li>
                  右上 <strong>「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」</strong> を選択し、実行ユーザー：
                  <strong>自分</strong>、アクセスできるユーザー：<strong>全員</strong> でデプロイ（初回のみ権限承認）。
                </li>
                <li>表示された <strong>ウェブアプリURL</strong> を上の欄に貼って「保存して接続テスト」を押せば完了！</li>
              </ol>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyGasCode}
                  className="cyber-btn-primary px-3.5 py-1.5 rounded text-xs"
                >
                  合言葉入り GASコードをコピー
                </button>
                <span className="text-[11px] text-[#587092]">
                  ※ 上の合言葉欄に入力済みの値が自動でコードに反映されます
                </span>
              </div>
              <pre className="p-3 rounded bg-[#040811] border border-[rgba(56,189,248,0.16)] overflow-x-auto max-h-56 text-[11px] font-mono-tech text-[#9CD8FF] select-all">
                {gasCodePreview}
              </pre>
            </div>
          </details>
        </div>

        {/* Gemini API Config */}
        <div className="cyber-panel p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="font-mono-tech text-[#00D4FF]">AI://</span> Gemini API 連携（オプション）
            </h2>
            <p className="text-xs text-[#8FA8C8] mt-1 leading-relaxed">
              標準ではAPIキー不要の
              <strong className="text-[#E8F3FF]">内蔵AZ-900演習エンジン（全120問・3形式＋傾向分析）</strong>
              が動作します。独自のGemini APIキーを設定すると、弱点に合わせた
              <strong className="text-[#00D4FF]">新規問題（4択・複数選択・Yes/No）のライブ生成</strong>と
              <strong className="text-[#00D4FF]">AI個別コーチング講評</strong>が利用できます。
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label htmlFor="setting-api-key" className="block text-xs font-mono-tech text-[#8FA8C8] mb-1">
                GEMINI API KEY (この端末のみ保存)
              </label>
              <input
                id="setting-api-key"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIza..."
                className="cyber-input w-full font-mono-tech"
              />
            </div>
            <div>
              <label htmlFor="setting-model" className="block text-xs font-mono-tech text-[#8FA8C8] mb-1">
                使用モデル
              </label>
              <select
                id="setting-model"
                value={model}
                onChange={(e) => setModel(e.target.value as GeminiModel)}
                className="cyber-select w-full font-mono-tech"
              >
                <option value="gemini-2.5-flash">gemini-2.5-flash（推奨・高速）</option>
                <option value="gemini-2.5-pro">gemini-2.5-pro（高精度分析）</option>
                <option value="gemini-2.0-flash">gemini-2.0-flash</option>
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onSaveGemini(apiKey.trim(), model)}
                className="cyber-btn-primary px-4 py-2 rounded text-xs"
              >
                設定を保存
              </button>
              <button
                type="button"
                onClick={() => {
                  setApiKey('');
                  onClearGemini();
                }}
                className="cyber-btn-ghost px-3 py-2 rounded text-xs text-[#FF6B8E]"
              >
                キーを削除
              </button>
            </div>
          </div>
        </div>

        {/* Custom Question Adder (Supports Single, Multi, Yes/No) */}
        <div className="cyber-panel p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="font-mono-tech text-[#00D4FF]">ADD://</span> オリジナル問題の追加（3形式対応）
            </h2>
            <p className="text-xs text-[#8FA8C8] mt-1">
              Microsoft Learn等で覚えたい問題を、4択・複数選択・はい/いいえ3連問のいずれの形式でも追加できます。
            </p>
          </div>

          <form onSubmit={handleCustomSubmit} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                value={cqType}
                onChange={(e) => setCqType(e.target.value as QuestionType)}
                className="cyber-select text-xs"
              >
                <option value="single">形式: 4択（単一選択）</option>
                <option value="multi">形式: 複数選択</option>
                <option value="yes_no">形式: はい/いいえ 3連問</option>
              </select>
              <select
                value={cqDomain}
                onChange={(e) => setCqDomain(e.target.value as DomainId)}
                className="cyber-select text-xs"
                required
              >
                <option value="D1">分野1: クラウド概念</option>
                <option value="D2">分野2: アーキテクチャ</option>
                <option value="D3">分野3: 管理ガバナンス</option>
              </select>
              <select
                value={cqDiff}
                onChange={(e) => setCqDiff(e.target.value as Difficulty)}
                className="cyber-select text-xs"
              >
                <option value="基礎">難易度: 基礎</option>
                <option value="標準">難易度: 標準</option>
                <option value="応用">難易度: 応用</option>
              </select>
            </div>

            <input
              type="text"
              value={cqSubtopic}
              onChange={(e) => setCqSubtopic(e.target.value)}
              placeholder="サブトピック (例: Key Vault / リソースグループ)"
              className="cyber-input w-full text-xs"
              required
            />

            <textarea
              rows={2}
              value={cqQuestion}
              onChange={(e) => setCqQuestion(e.target.value)}
              placeholder={
                cqType === 'yes_no'
                  ? 'リード文（例：以下の各記述について、はい または いいえ を選択してください。）'
                  : cqType === 'multi'
                    ? '問題文（例：正しいものを【2つ】選択してください。）'
                    : '問題文を入力...'
              }
              className="cyber-input w-full text-xs"
              required
            />

            {cqType !== 'yes_no' ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(['A', 'B', 'C', 'D'] as const).map((ltr, idx) => (
                    <input
                      key={ltr}
                      type="text"
                      value={cqOpts[idx]}
                      onChange={(e) => {
                        const next: [string, string, string, string] = [...cqOpts];
                        next[idx] = e.target.value;
                        setCqOpts(next);
                      }}
                      placeholder={`選択肢 ${ltr}`}
                      className="cyber-input text-xs"
                      required
                    />
                  ))}
                </div>

                {cqType === 'single' ? (
                  <select
                    value={cqAnswer}
                    onChange={(e) => setCqAnswer(Number(e.target.value) as 0 | 1 | 2 | 3)}
                    className="cyber-select text-xs w-full"
                  >
                    <option value={0}>正解: A</option>
                    <option value={1}>正解: B</option>
                    <option value={2}>正解: C</option>
                    <option value={3}>正解: D</option>
                  </select>
                ) : (
                  <div className="flex flex-wrap items-center gap-3 p-2.5 rounded bg-[#070E1C] border border-[rgba(56,189,248,0.18)] text-xs">
                    <span className="font-mono-tech text-[#8FA8C8]">正解選択肢（2つ以上）:</span>
                    {(['A', 'B', 'C', 'D'] as const).map((ltr, idx) => (
                      <label key={ltr} className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={cqMultiAnswers.includes(idx)}
                          onChange={() => toggleMultiCheck(idx)}
                        />
                        <span className="font-mono-tech text-[#00D4FF]">{ltr}</span>
                      </label>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-2">
                {([0, 1, 2] as const).map((sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={cqStatements[sIdx]}
                      onChange={(e) => {
                        const next: [string, string, string] = [...cqStatements];
                        next[sIdx] = e.target.value;
                        setCqStatements(next);
                      }}
                      placeholder={`記述 #${sIdx + 1}`}
                      className="cyber-input flex-1 text-xs"
                      required
                    />
                    <select
                      value={cqStmtAnswers[sIdx] ? 'yes' : 'no'}
                      onChange={(e) => {
                        const next: [boolean, boolean, boolean] = [...cqStmtAnswers];
                        next[sIdx] = e.target.value === 'yes';
                        setCqStmtAnswers(next);
                      }}
                      className="cyber-select text-xs shrink-0"
                    >
                      <option value="yes">正解: はい</option>
                      <option value="no">正解: いいえ</option>
                    </select>
                  </div>
                ))}
              </div>
            )}

            <input
              type="text"
              value={cqExp}
              onChange={(e) => setCqExp(e.target.value)}
              placeholder="解説・試験のポイント"
              className="cyber-input w-full text-xs"
              required
            />
            <input
              type="url"
              value={cqLearnUrl}
              onChange={(e) => setCqLearnUrl(e.target.value)}
              placeholder="根拠となる公式ドキュメントURL（任意: https://learn.microsoft.com/...）"
              className="cyber-input w-full text-xs"
            />
            <button type="submit" className="cyber-btn-primary px-4 py-2 rounded text-xs w-full sm:w-auto">
              問題バンクへ登録
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
