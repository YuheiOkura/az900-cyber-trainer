import type { CSSProperties } from 'react';
import type { AnalyticsSummary, GasSyncState, TabId } from '../types/index';

const TABS: Array<{ id: TabId; num: string; label: string; showCount?: boolean }> = [
  { id: 'quiz', num: '01', label: 'AI問題演習' },
  { id: 'sheet', num: '02', label: '学習ログDB', showCount: true },
  { id: 'analytics', num: '03', label: 'AI弱点傾向分析' },
  { id: 'settings', num: '04', label: 'AI設定・Sheets連携' }
];

interface HeaderProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  analytics: AnalyticsSummary;
  hasGeminiKey: boolean;
  gasEnabled: boolean;
  gasSync: GasSyncState;
}

export default function Header({
  activeTab,
  onTabChange,
  analytics,
  hasGeminiKey,
  gasEnabled,
  gasSync
}: HeaderProps) {
  const scoreColor =
    analytics.estScore === null
      ? '#00D4FF'
      : analytics.estScore >= 700
        ? '#00F0A8'
        : '#FFB82E';

  let dbLabel = 'DB: LOCAL';
  let dbStyle: CSSProperties = { color: '#8FA8C8', borderColor: 'rgba(56,189,248,0.22)' };
  if (gasSync.syncing) {
    dbLabel = 'DB: SYNCING...';
    dbStyle = { color: '#00D4FF', borderColor: 'rgba(0,212,255,0.45)' };
  } else if (gasEnabled) {
    dbLabel = gasSync.error ? 'DB: SHEETS ERR' : 'DB: GOOGLE SHEETS';
    dbStyle = gasSync.error
      ? { color: '#FFB82E', borderColor: 'rgba(255,184,46,0.45)' }
      : { color: '#00F0A8', borderColor: 'rgba(0,240,168,0.4)' };
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[rgba(56,189,248,0.2)] bg-[#060B16]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#0078D4] to-[#00D4FF] text-[#04101E] font-mono-tech font-extrabold text-sm shadow-[0_0_16px_rgba(0,212,255,0.35)] shrink-0">
            AZ
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold tracking-wider text-white truncate">
                AZ-900 <span className="text-[#00D4FF] font-mono-tech">// CYBER-OPS</span>
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono-tech rounded bg-[rgba(0,240,168,0.1)] text-[#00F0A8] border border-[rgba(0,240,168,0.28)]">
                <span className="status-dot" />
                <span>{hasGeminiKey ? 'GEMINI-READY' : 'NEURAL-LOCAL'}</span>
              </span>
              <span
                className="hidden md:inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono-tech rounded bg-[#0C1629] border"
                style={dbStyle}
              >
                <span>{dbLabel}</span>
              </span>
            </div>
            <p className="text-xs text-[#8FA8C8] truncate">
              Azure Fundamentals AI問題演習・学習ログDB・弱点分析
            </p>
          </div>
        </div>

        {/* Live Telemetry Strip */}
        <div className="flex items-center gap-2 sm:gap-4 text-xs font-mono-tech">
          <div className="px-2.5 py-1.5 rounded bg-[#0C1629] border border-[rgba(56,189,248,0.18)]">
            <span className="text-[#587092]">LOG</span>
            <span className="ml-1.5 text-[#E8F3FF] font-bold">{analytics.total}</span>
            <span className="text-[#587092]"> rows</span>
          </div>
          <div className="px-2.5 py-1.5 rounded bg-[#0C1629] border border-[rgba(56,189,248,0.18)]">
            <span className="text-[#587092]">EST.SCORE</span>
            <span className="ml-1.5 font-bold" style={{ color: scoreColor }}>
              {analytics.estScore !== null ? analytics.estScore : '---'}
            </span>
            <span className="text-[#587092]">/1000</span>
          </div>
          <div className="hidden md:block px-2.5 py-1.5 rounded bg-[#0C1629] border border-[rgba(56,189,248,0.18)]">
            <span className="text-[#587092]">STREAK</span>
            <span className="ml-1.5 text-[#00F0A8] font-bold">{analytics.streak}</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex overflow-x-auto whitespace-nowrap gap-1 border-t border-[rgba(56,189,248,0.1)]">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`cyber-tab ${activeTab === tab.id ? 'active' : ''} px-4 py-2.5 text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-2`}
          >
            <span className="font-mono-tech text-[11px] opacity-75">{tab.num}</span>
            {tab.label}
            {tab.showCount && (
              <span className="font-mono-tech text-[11px] px-1.5 rounded bg-[rgba(0,212,255,0.14)] text-[#00D4FF]">
                {analytics.total}
              </span>
            )}
          </button>
        ))}
      </nav>
    </header>
  );
}
