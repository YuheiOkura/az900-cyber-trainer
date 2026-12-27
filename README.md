# AZ-900 // CYBER-OPS TRAINER

Microsoft Azure Fundamentals（**AZ-900**）資格取得向けの、サイバーUI学習アプリ（**React + TypeScript + Vite + Tailwind CSS**）です。  
ブラウザ単体（`localStorage`）でも動作し、**Google Apps Script（GAS）** を設定することで **自分の Googleスプレッドシートを本物のDBとして自動保存・iPad/PC間同期** できます。

## ディレクトリ構成（役割別 TypeScript モジュラー設計）

```text
az900-cyber-trainer/
├── index.html                        # エントリーHTML（iPad ホーム画面追加メタタグ含む）
├── tsconfig.json                     # TypeScript (strict) 型チェック設定
├── package.json / vite.config.ts     # Vite + React + Tailwind CSS ビルド設定
├── public/                           # 静的アセット（PWAアイコン・manifest.json）
├── gas/
│   └── Code.gs                       # Googleスプレッドシート連携用 GAS バックエンド
└── src/
    ├── vite-env.d.ts                 # Vite クライアント型定義
    ├── main.tsx                      # React エントリーポイント
    ├── App.tsx                       # アプリ全体状態管理・GAS起動同期・タブ制御
    ├── types/
    │   └── index.ts                  # ドメインモデル・ログ・設定・分析結果の型定義
    ├── styles/
    │   └── cyber.css                 # サイバーHUDデザインシステム・カスタムCSS
    ├── data/
    │   └── az900Questions.ts         # AZ-900公式範囲42問・ドメイン配点・対策アドバイス
    ├── services/
    │   ├── storage.ts                # localStorage 永続化
    │   ├── gasClient.ts              # CORS対応 GAS APIクライアント・コード生成
    │   ├── geminiClient.ts           # Gemini API 問題生成・個別講評クライアント
    │   └── csvUtils.ts               # UTF-8 BOM付 CSV入出力・TSVコピー
    ├── utils/
    │   ├── analytics.ts              # 加重スコア・6軸レーダー・弱点リスク算出
    │   └── quizPicker.ts             # 適応型AI問題選出・デモログ生成
    └── components/
        ├── Header.tsx                # HUDヘッダー・テレメトリ・ナビゲーションタブ
        ├── QuizArena.tsx             # 問題演習UI・ライブタイマー・キーボード操作
        ├── StudyLogSheet.tsx         # 学習ログ一覧テーブル・インライン編集・CSV/GAS操作
        ├── AnalyticsDashboard.tsx    # 弱点傾向分析ダッシュボード
        ├── RadarChart.tsx            # 6軸スキルレーダーチャート（純SVG）
        ├── TrendChart.tsx            # 正答率推移グラフ（純SVG）
        ├── SettingsPanel.tsx         # GAS連携・Gemini API・オリジナル問題追加
        └── ToastContainer.tsx        # 通知トーストUI
```

## ローカル開発

```bash
npm install
npm run dev        # 開発サーバー起動
npm run typecheck  # TypeScript 型チェック (tsc --noEmit)
npm run build      # 型チェック + 本番ビルド（dist/ に出力）
```

## Googleスプレッドシート（GAS）連携セットアップ手順

1. アプリの **「04 AI設定・Sheets連携」** で合言葉トークンを「自動生成」し、合言葉入り GAS コードをコピー。
2. 新しい Googleスプレッドシートを開き、**「拡張機能」→「Apps Script」** へ貼り付けて保存。
3. **「デプロイ」→「新しいデプロイ」→「ウェブアプリ」**（実行ユーザー：`自分` / アクセスできるユーザー：`全員`）で発行。
4. 発行された URL をアプリに貼り付けて「保存して接続テスト」を押せば完了です。
