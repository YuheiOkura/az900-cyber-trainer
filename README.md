# AZ-900 // CYBER-OPS TRAINER

Microsoft Azure Fundamentals（**AZ-900**）資格取得向けの、サイバーUI学習アプリ（**React + TypeScript + Vite + Tailwind CSS**）です。  
ブラウザ単体（`localStorage`）でも動作し、**Google Apps Script（GAS）** を設定することで **自分の Googleスプレッドシートを本物のDBとして自動保存・iPad/PC間同期** できます。

## 主な特徴

- **全120問内蔵（公式配点バランス準拠）**：
  - 分野1：クラウドの概念（32問）
  - 分野2：Azure アーキテクチャとサービス（48問）
  - 分野3：Azure の管理とガバナンス（40問）
- **AZ-900本番と同じ3つの問題形式に対応**：
  - **4択（単一選択）**
  - **複数選択問題**（例：正しいものを2つ選択）
  - **はい／いいえ（Yes/No）3連問形式**
- **35問フル模試サイズ & 問題形式フィルタ搭載**
- **全120問に Microsoft Learn 公式一次情報リンク搭載**：解答後の解説欄から該当トピックの公式ドキュメント（`learn.microsoft.com/ja-jp/...`）をワンタップで開いて根拠を裏取り可能
- **Gemini API 連携（オプション）**：3形式すべてに対応したリアルタイム新規問題生成＆AI個別コーチング講評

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
    │   └── index.ts                  # 3形式のQuestion判別共用体・ログ・分析の型定義
    ├── styles/
    │   └── cyber.css                 # サイバーHUDデザインシステム・カスタムCSS
    ├── data/
    │   ├── az900Questions.ts         # 問題バンク統合・形式判定ヘルパー・対策アドバイス
    │   ├── officialReferences.ts     # 全120問・76サブトピックのMicrosoft Learn公式URL定義
    │   ├── questionsD1.ts            # 分野1：クラウドの概念（32問）
    │   ├── questionsD2.ts            # 分野2：Azureアーキテクチャとサービス（48問）
    │   └── questionsD3.ts            # 分野3：Azureの管理とガバナンス（40問）
    ├── services/
    │   ├── storage.ts                # localStorage 永続化
    │   ├── gasClient.ts              # CORS対応 GAS APIクライアント・コード生成
    │   ├── geminiClient.ts           # Gemini API 3形式問題生成・個別講評クライアント
    │   └── csvUtils.ts               # UTF-8 BOM付 CSV入出力・TSVコピー
    ├── utils/
    │   ├── analytics.ts              # 加重スコア・6軸レーダー・弱点リスク算出
    │   └── quizPicker.ts             # 適応型AI問題選出・3形式採点エンジン・デモログ生成
    └── components/
        ├── Header.tsx                # HUDヘッダー・テレメトリ・ナビゲーションタブ
        ├── QuizArena.tsx             # 3形式対応の問題演習UI・ライブタイマー・ショートカット
        ├── StudyLogSheet.tsx         # 学習ログ一覧テーブル・インライン編集・CSV/GAS操作
        ├── AnalyticsDashboard.tsx    # 弱点傾向分析ダッシュボード
        ├── RadarChart.tsx            # 6軸スキルレーダーチャート（純SVG）
        ├── TrendChart.tsx            # 正答率推移グラフ（純SVG）
        ├── SettingsPanel.tsx         # GAS連携・Gemini API・3形式オリジナル問題追加
        └── ToastContainer.tsx        # 通知トーストUI
```

## ローカル開発

```bash
npm install
npm run dev        # 開発サーバー起動
npm run typecheck  # TypeScript 型チェック (tsc --noEmit)
npm run build      # 型チェック + 本番ビルド（dist/ に出力）
```
