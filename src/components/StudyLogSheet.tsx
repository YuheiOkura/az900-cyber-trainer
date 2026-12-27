import { useMemo, useState } from 'react';
import { DOMAINS } from '../data/az900Questions';
import { confLabel, formatDateTime } from '../services/csvUtils';
import type { DomainId, GasSyncState, StudyLogEntry } from '../types/index';

type DomainFilter = 'all' | DomainId;
type ResultFilter = 'all' | 'wrong' | 'correct';

interface StudyLogSheetProps {
  logs: StudyLogEntry[];
  gasEnabled: boolean;
  gasSync: GasSyncState;
  onPullGas: () => void;
  onOpenGasSettings: () => void;
  onCopyTSV: () => void;
  onExportCSV: () => void;
  onImportCSVFile: (file: File) => void;
  onLoadDemo: () => void;
  onClearAll: () => void;
  onUpdateMemo: (logId: string, memo: string, shouldSyncGas: boolean) => void;
  onDeleteRow: (logId: string) => void;
}

export default function StudyLogSheet({
  logs,
  gasEnabled,
  gasSync,
  onPullGas,
  onOpenGasSettings,
  onCopyTSV,
  onExportCSV,
  onImportCSVFile,
  onLoadDemo,
  onClearAll,
  onUpdateMemo,
  onDeleteRow
}: StudyLogSheetProps) {
  const [search, setSearch] = useState<string>('');
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [resultFilter, setResultFilter] = useState<ResultFilter>('all');
  const [confirmClear, setConfirmClear] = useState<boolean>(false);

  const filtered = useMemo(() => {
    const qText = search.trim().toLowerCase();
    return logs
      .map((row, i) => ({ row, rowNum: i + 1 }))
      .reverse()
      .filter(({ row }) => {
        if (domainFilter !== 'all' && row.domain !== domainFilter) return false;
        if (resultFilter === 'correct' && !row.isCorrect) return false;
        if (resultFilter === 'wrong' && row.isCorrect) return false;
        if (qText) {
          const hay = `${row.questionId} ${row.subtopic} ${row.memo} ${DOMAINS[row.domain]?.name || ''}`.toLowerCase();
          if (!hay.includes(qText)) return false;
        }
        return true;
      });
  }, [logs, search, domainFilter, resultFilter]);

  return (
    <section className="space-y-5 animate-in">
      <div className="cyber-panel p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="font-mono-tech text-[#00D4FF]">DB://</span>
              <span>
                {gasEnabled
                  ? 'GoogleスプレッドシートDB（GAS自動同期中）'
                  : '学習ログDB（ブラウザ内保存）'}
              </span>
            </h2>
            <p className="text-xs text-[#8FA8C8] mt-0.5">
              {gasEnabled
                ? 'あなたの Googleスプレッドシートと自動同期しています。回答・メモ編集・削除がそのままシートへ反映されます。'
                : '現在はブラウザ内（localStorage）に保存しています。Googleスプレッドシートへ自動同期するには「04 AI設定・Sheets連携」を設定してください。'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {gasEnabled ? (
              <button
                type="button"
                onClick={onPullGas}
                disabled={gasSync.syncing}
                className="cyber-btn-ghost px-3 py-1.5 rounded text-xs font-semibold text-[#00F0A8] border-[rgba(0,240,168,0.35)]"
              >
                {gasSync.syncing ? '同期中...' : 'Sheets再読込'}
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenGasSettings}
                className="cyber-btn-ghost px-3 py-1.5 rounded text-xs font-semibold text-[#00D4FF]"
              >
                Google Sheets連携設定
              </button>
            )}
            <button
              type="button"
              onClick={onCopyTSV}
              className="cyber-btn-ghost px-3 py-1.5 rounded text-xs font-semibold"
            >
              TSVコピー
            </button>
            <button
              type="button"
              onClick={onExportCSV}
              className="cyber-btn-primary px-3.5 py-1.5 rounded text-xs"
            >
              CSV出力
            </button>
            <label className="cyber-btn-ghost px-3 py-1.5 rounded text-xs font-semibold cursor-pointer">
              CSV読込
              <input
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onImportCSVFile(f);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
        </div>

        {/* Filters & Quick Actions */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-2.5 pt-2 border-t border-[rgba(56,189,248,0.12)]">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="問題ID・トピック・メモを検索..."
              className="cyber-input flex-1 min-w-[180px]"
            />
            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as DomainFilter)}
              className="cyber-select"
            >
              <option value="all">全分野</option>
              <option value="D1">分野1: クラウドの概念</option>
              <option value="D2">分野2: アーキテクチャ/サービス</option>
              <option value="D3">分野3: 管理とガバナンス</option>
            </select>
            <select
              value={resultFilter}
              onChange={(e) => setResultFilter(e.target.value as ResultFilter)}
              className="cyber-select"
            >
              <option value="all">正誤すべて</option>
              <option value="wrong">不正解のみ</option>
              <option value="correct">正解のみ</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLoadDemo}
              className="cyber-btn-ghost px-3 py-1.5 rounded text-xs text-[#00D4FF]"
            >
              デモログ投入 (18件)
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="cyber-btn-ghost px-3 py-1.5 rounded text-xs text-[#FF6B8E] border-[rgba(255,59,107,0.3)]"
            >
              DB初期化
            </button>
          </div>
        </div>

        {/* Inline Clear Confirmation */}
        {confirmClear && (
          <div className="p-3 rounded-lg bg-[rgba(255,59,107,0.1)] border border-[rgba(255,59,107,0.38)] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#FFD0DC]">
              学習ログDBの全レコードを削除しますか？（Google Sheets連携中の場合はシート側もクリアされます）
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="cyber-btn-ghost px-3 py-1 rounded text-xs"
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmClear(false);
                  onClearAll();
                }}
                className="px-3 py-1 rounded text-xs font-bold bg-[#FF3B6B] text-white"
              >
                全件削除する
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="sheet-wrap max-h-[540px] overflow-y-auto">
          <table className="sheet-table">
            <thead>
              <tr>
                <th className="w-10 text-center">#</th>
                <th>記録日時</th>
                <th>問題ID</th>
                <th>分野</th>
                <th>サブトピック</th>
                <th>難易度</th>
                <th>結果</th>
                <th>解答 / 正答</th>
                <th>時間</th>
                <th>自信度</th>
                <th>メモ（クリック編集）</th>
                <th className="w-14 text-center">削除</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={12} className="text-center py-12 text-[#8FA8C8]">
                    {logs.length === 0
                      ? 'まだ学習ログがありません。「01 AI問題演習」で問題を解くか、「デモログ投入」をお試しください。'
                      : '条件に一致するレコードがありません。検索・フィルタを変更してください。'}
                  </td>
                </tr>
              ) : (
                filtered.map(({ row, rowNum }) => {
                  const dom = DOMAINS[row.domain] || DOMAINS.D1;
                  return (
                    <tr key={row.id}>
                      <td className="text-center font-mono-tech text-[#587092]">{rowNum}</td>
                      <td className="font-mono-tech text-[11px] text-[#9AB3D4] whitespace-nowrap">
                        {formatDateTime(row.timestamp)}
                      </td>
                      <td className="font-mono-tech text-[#00D4FF] whitespace-nowrap">
                        {row.questionId}
                      </td>
                      <td className="whitespace-nowrap">
                        <span
                          className="px-2 py-0.5 rounded text-[11px]"
                          style={{ background: `${dom.color}18`, color: dom.color }}
                        >
                          {dom.short}
                        </span>
                      </td>
                      <td className="font-medium whitespace-nowrap">{row.subtopic}</td>
                      <td className="font-mono-tech text-[11px] text-[#8FA8C8] whitespace-nowrap">
                        {row.difficulty}
                      </td>
                      <td className="whitespace-nowrap">
                        {row.isCorrect ? (
                          <span className="px-2 py-0.5 rounded font-mono-tech text-[11px] font-bold bg-[rgba(0,240,168,0.14)] text-[#00F0A8]">
                            正解
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded font-mono-tech text-[11px] font-bold bg-[rgba(255,59,107,0.16)] text-[#FF6B8E]">
                            不正解
                          </span>
                        )}
                      </td>
                      <td className="font-mono-tech text-xs whitespace-nowrap">
                        {row.userChoice} <span className="text-[#587092]">/</span>{' '}
                        <span className="text-[#00F0A8]">{row.correctChoice}</span>
                      </td>
                      <td className="font-mono-tech text-xs text-[#9AB3D4] whitespace-nowrap">
                        {row.timeSec}s
                      </td>
                      <td
                        className={`text-xs whitespace-nowrap ${
                          row.confidence === 'high' && !row.isCorrect
                            ? 'text-[#FFB82E] font-bold'
                            : 'text-[#8FA8C8]'
                        }`}
                      >
                        {confLabel(row.confidence)}
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.memo || ''}
                          onChange={(e) => onUpdateMemo(row.id, e.target.value, false)}
                          onBlur={(e) => onUpdateMemo(row.id, e.target.value, true)}
                          placeholder="メモを入力..."
                          className="sheet-memo-input"
                        />
                      </td>
                      <td className="text-center">
                        <button
                          type="button"
                          onClick={() => onDeleteRow(row.id)}
                          className="text-[#587092] hover:text-[#FF3B6B] font-mono-tech text-xs px-2 py-1 rounded"
                          title="この行を削除"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between text-xs font-mono-tech text-[#8FA8C8] gap-2">
          <span>
            DISPLAYING {filtered.length} / {logs.length} ROWS
          </span>
          <span>
            {gasEnabled
              ? `STORAGE: GOOGLE SPREADSHEET (GAS SYNC${
                  gasSync.lastSync ? ' / 最終同期 ' + gasSync.lastSync : ''
                }) + LOCAL CACHE`
              : 'STORAGE: BROWSER LOCALSTORAGE (CSV / GAS連携対応)'}
          </span>
        </div>
      </div>
    </section>
  );
}
