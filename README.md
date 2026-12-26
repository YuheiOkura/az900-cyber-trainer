# AZ-900 // CYBER-OPS TRAINER

Microsoft Azure Fundamentals（**AZ-900**）資格取得向けの、サイバーUI学習アプリ（**React + Vite + Tailwind CSS**）です。  
ブラウザ単体（`localStorage`）でも動作し、**Google Apps Script（GAS）** を設定することで **自分の Googleスプレッドシートを本物のDBとして自動保存・iPad/PC間同期** できます。

## ディレクトリ構成（役割別モジュラー設計）

```text
az900-cyber-trainer/
├── index.html                        # エントリーHTML（iPad ホーム画面追加メタタグ含む）
├── package.json / vite.config.js     # Vite + React + Tailwind CSS ビルド設定
├── public/                           # 静的アセット（PWAアイコン・manifest.json）
├── gas/
│   └── Code.gs                       # Googleスプレッドシート連携用 GAS バックエンド
└── src/
    ├── main.jsx                      # React エントリーポイント
    ├── App.jsx                       # アプリ全体状態管理・GAS起動同期・タブ制御
    ├── styles/
    │   └── cyber.css                 # サイバーHUDデザインシステム・カスタムCSS
    ├── data/
    │   └── az900Questions.js         # AZ-900公式範囲42問・ドメイン配点・対策アドバイス
    ├── services/
    │   ├── storage.js                # localStorage 永続化
    │   ├── gasClient.js              # CORS対応 GAS APIクライアント・コード生成
    │   ├── geminiClient.js           # Gemini API 問題生成・個別講評クライアント
    │   └── csvUtils.js               # UTF-8 BOM付 CSV入出力・TSVコピー
    ├── utils/
    │   ├── analytics.js              # 加重スコア・6軸レーダー・弱点リスク算出
    │   └── quizPicker.js             # 適応型AI問題選出・デモログ生成
    └── components/
        ├── Header.jsx                # HUDヘッダー・テレメトリ・ナビゲーションタブ
        ├── QuizArena.jsx             # 問題演習UI・ライブタイマー・キーボード操作
        ├── StudyLogSheet.jsx         # 学習ログ一覧テーブル・インライン編集・CSV/GAS操作
        ├── AnalyticsDashboard.jsx    # 弱点傾向分析ダッシュボード
        ├── RadarChart.jsx            # 6軸スキルレーダーチャート（純SVG）
        ├── TrendChart.jsx            # 正答率推移グラフ（純SVG）
        ├── SettingsPanel.jsx         # GAS連携・Gemini API・オリジナル問題追加
        └── ToastContainer.jsx        # 通知トーストUI
```

## ローカル開発

```bash
npm install
npm run dev      # 開発サーバー起動
npm run build    # 本番ビルド（dist/ に出力）
```

## Googleスプレッドシート（GAS）連携セットアップ手順

1. アプリの **「04 AI設定・Sheets連携」** で合言葉トークンを「自動生成」し、合言葉入り GAS コードをコピー。
2. 新しい Googleスプレッドシートを開き、**「拡張機能」→「Apps Script」** へ貼り付けて保存。
3. **「デプロイ」→「新しいデプロイ」→「ウェブアプリ」**（実行ユーザー：`自分` / アクセスできるユーザー：`全員`）で発行。
4. 発行された URL をアプリに貼り付けて「保存して接続テスト」を押せば完了です。
