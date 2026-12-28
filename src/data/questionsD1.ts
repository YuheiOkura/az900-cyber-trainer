import type { Question } from '../types/index';

/**
 * Domain 1: クラウドの概念 (25–30%) — 32 Questions
 * Covers: Cloud computing definition, Shared Responsibility Model, Cloud models (Public/Private/Hybrid/Multi),
 * Consumption-based model (CapEx vs OpEx), Serverless, Cloud benefits (HA, Scalability, Elasticity, Reliability, Predictability, Security, Governance, Manageability),
 * Cloud service types (IaaS, PaaS, SaaS).
 */
export const QUESTIONS_D1: Question[] = [
  {
    id: 'AZ9-001', domain: 'D1', axis: 'cloud', subtopic: '責任共有モデル', difficulty: '基礎',
    question: '責任共有モデルにおいて、SaaS（Software as a Service）を利用している場合でも「常に顧客側が責任を持つ」項目はどれですか？',
    options: ['物理データセンターとネットワーク機器の保守', '情報・データ、エンドポイントデバイス、アカウントとID', '仮想マシンのOSパッチ適用とハイパーバイザー管理', 'クラウド基盤の物理ホストと冷却設備'],
    answerIndex: 1,
    explanation: 'IaaS / PaaS / SaaS のどのクラウドモデルであっても、「データ・情報」「デバイス」「アカウントとID」の管理責任は常に顧客側に残ります。',
    tip: '「データ・デバイス・IDは常に顧客」と覚えると責任共有モデルの問題を確実に得点できます。'
  },
  {
    id: 'AZ9-002', domain: 'D1', axis: 'cloud', subtopic: '責任共有モデル', difficulty: '標準',
    question: 'IaaS（Azure Virtual Machines など）を採用した場合、Microsoft ではなく「顧客側」が管理責任を負う作業はどれですか？',
    options: ['物理サーバーのハードウェア交換', 'データセンターの入退室管理', 'ゲストOSのセキュリティ更新プログラム（パッチ）適用', '仮想化レイヤー（ハイパーバイザー）のメンテナンス'],
    answerIndex: 2,
    explanation: 'IaaSでは物理設備・物理ホスト・ハイパーバイザーまではMicrosoftが管理しますが、ゲストOSの更新やミドルウェア・アプリの管理は顧客の責任です。',
    tip: 'OSパッチ：IaaS＝顧客責任、PaaS＝Microsoft責任。この境界線はAZ-900超頻出です。'
  },
  {
    id: 'AZ9-003', domain: 'D1', axis: 'cloud', subtopic: 'クラウドモデル', difficulty: '基礎',
    question: '一部の機密データは自社オンプレミス環境で保持しつつ、アクセス集中時の処理やWebフロントエンドはパブリッククラウド（Azure）で稼働させる構成を何と呼びますか？',
    options: ['パブリッククラウド', 'プライベートクラウド', 'ハイブリッドクラウド', 'ソブリンクラウド'],
    answerIndex: 2,
    explanation: 'オンプレミス（プライベートクラウド）とパブリッククラウドを組み合わせて運用するモデルがハイブリッドクラウドです。法規制対応と柔軟な拡張を両立できます。',
    tip: 'オンプレミス＋パブリックの併用＝ハイブリッドクラウド。複数クラウド事業者の併用＝マルチクラウド。'
  },
  {
    id: 'AZ9-004', domain: 'D1', axis: 'cloud', subtopic: 'CapEx vs OpEx', difficulty: '基礎',
    question: 'オンプレミスからクラウドの従量課金制モデル（Consumption-based model）へ移行する際の財務的な特徴として、最も適切な説明はどれですか？',
    options: ['設備投資（CapEx）が増え、運用費（OpEx）がゼロになる', '高額な初期設備投資（CapEx）を抑え、使用量に応じた運用費（OpEx）として計上できる', 'リソースの使用有無にかかわらず毎月固定のハードウェア償却費が発生する', 'サーバー購入前に5年分のハードウェア容量を正確に予測する必要がある'],
    answerIndex: 1,
    explanation: 'クラウドの従量課金モデルは、物理サーバーを一括購入するCapEx（設備投資）から、使った分だけ支払うOpEx（運用費）へのシフトを可能にします。',
    tip: 'CapEx＝初期一括の設備投資（オンプレ）、OpEx＝従量課金の運用費（クラウド）。'
  },
  {
    id: 'AZ9-005', domain: 'D1', axis: 'cloud', subtopic: 'スケーラビリティ', difficulty: '標準',
    question: 'Webアプリケーションへのアクセス急増に対応するため、既存の仮想マシン1台のCPUとメモリを増強する操作を何と呼びますか？',
    options: ['水平スケーリング（スケールアウト）', '垂直スケーリング（スケールアップ）', 'ジオレプリケーション', 'ディザスターリカバリー'],
    answerIndex: 1,
    explanation: '単一インスタンスのスペック（CPU/RAM）を増強するのが「垂直スケーリング（スケールアップ）」、インスタンスの台数を増やすのが「水平スケーリング（スケールアウト）」です。',
    tip: 'スペック増＝垂直（アップ）、台数増＝水平（アウト）。文字の向きでイメージすると混同しません。'
  },
  {
    id: 'AZ9-006', domain: 'D1', axis: 'cloud', subtopic: 'クラウドの利点', difficulty: '標準',
    question: '負荷の増減に応じてリソースを自動的に追加・解放し、繁忙期と閑散期のコストとパフォーマンスを最適化するクラウド特性はどれですか？',
    options: ['弾力性（Elasticity）', 'ガバナンス（Governance）', 'データ主権（Data Sovereignty）', '固定キャパシティ（Fixed Capacity）'],
    answerIndex: 0,
    explanation: '弾力性（Elasticity）は、需要の変動に応じてリソースを自動的にスケールアウト／スケールイン（拡大・縮小）できる能力を指します。',
    tip: 'スケーラビリティ＝拡張できる能力全般、弾力性＝負荷変化に合わせて自動で伸縮する特性。'
  },
  {
    id: 'AZ9-007', domain: 'D1', axis: 'cloud', subtopic: '高可用性と信頼性', difficulty: '標準',
    question: 'クラウドの「高可用性（High Availability）」に関する説明として最も適切なものはどれですか？',
    options: ['障害発生時にデータセンターを手動で再構築できる能力', '長期間にわたってサービスを中断なく稼働させ続ける能力（SLAによる稼働率保証）', 'クラウド利用料金を月単位で正確に予測できる能力', 'すべてのデータを自動で暗号化するセキュリティ機能'],
    answerIndex: 1,
    explanation: '高可用性は、ハードウェア障害やメンテナンス時でもダウンタイムを最小限に抑え、継続的にユーザーへサービスを提供し続ける設計特性です。',
    tip: '高可用性＝止まらない（稼働率/SLA）、信頼性＝障害から復旧して正常動作を保てる能力。'
  },
  {
    id: 'AZ9-008', domain: 'D1', axis: 'cloud', subtopic: 'IaaS / PaaS / SaaS', difficulty: '基礎',
    question: '開発者がOSのパッチ管理やWebサーバー構築を意識せず、アプリケーションコードのデプロイと実行に集中できる Azure App Service はどのクラウドサービスモデルに該当しますか？',
    options: ['IaaS（Infrastructure as a Service）', 'PaaS（Platform as a Service）', 'SaaS（Software as a Service）', 'DaaS（Desktop as a Service）'],
    answerIndex: 1,
    explanation: 'Azure App Service や Azure SQL Database のように、OSやランタイム管理をクラウド事業者に任せ、アプリ開発・運用に集中できるモデルが PaaS です。',
    tip: 'VM＝IaaS、App Service / Azure SQL＝PaaS、Microsoft 365 / Dynamics 365＝SaaS。'
  },
  {
    id: 'AZ9-009', domain: 'D1', axis: 'cloud', subtopic: 'IaaS / PaaS / SaaS', difficulty: '標準',
    question: 'OSのカスタムカーネル設定や特定のレガシーソフトウェアのインストールなど、クラウド上で「最も高い制御の自由度」を必要とする場合に選択すべきモデルはどれですか？',
    options: ['SaaS', 'PaaS', 'IaaS', 'サーバーレス（FaaS）'],
    answerIndex: 2,
    explanation: 'IaaSは仮想マシンやネットワーク構成を細かく制御できるため、クラウドサービスモデルの中で最も自由度（と顧客の管理責任）が高くなります。',
    tip: '自由度（制御性）の高さ：IaaS ＞ PaaS ＞ SaaS。管理の手軽さは逆順。'
  },
  {
    id: 'AZ9-010', domain: 'D1', axis: 'cloud', subtopic: 'クラウドの利点', difficulty: '標準',
    question: 'Azure の「クラウドにおける予測可能性（Predictability）」を構成する2つの側面はどれですか？',
    options: ['スケーラビリティと可用性', 'パフォーマンスの予測可能性とコストの予測可能性', '物理セキュリティと論理セキュリティ', 'IaaSとSaaSの互換性'],
    answerIndex: 1,
    explanation: 'クラウドの予測可能性には、自動スケーリング等で安定した応答を維持する「パフォーマンス予測可能性」と、料金計算ツールや分析で支出を見積もれる「コスト予測可能性」の2側面があります。',
    tip: 'AZ-900の公式教材では Predictability = Performance + Cost の2軸で定義されています。'
  },
  {
    id: 'AZ9-011', domain: 'D1', axis: 'cloud', subtopic: 'クラウドの利点', difficulty: '応用',
    question: 'Azure における「管理性（Manageability）」のうち、「クラウドの管理（Management OF the cloud）」に該当する操作はどれですか？',
    options: ['Webアプリ内でユーザープロフィールを編集する', '事前構成されたテンプレートによる自動デプロイ、負荷に応じた自動スケーリング、異常検知時の自動置換やアラート通知を行う', '社員にMicrosoft 365の使い方を研修する', 'オンプレミスLANケーブルを敷設する'],
    answerIndex: 1,
    explanation: 'クラウドの管理（Management of the cloud）はクラウドリソース自体の管理機能（自動スケーリング、テンプレートに基づく自動デプロイ、ヘルス監視と自動置換・アラート通知）を指し、クラウドでの管理（Management in the cloud）はWebポータル・CLI・PowerShell・API等の管理手段を指します。',
    tip: 'Management OF（自動スケール等のリソース管理機能）と Management IN（Portal/CLI/API等の管理手段）の違いに注意。'
  },
  {
    id: 'AZ9-012', domain: 'D1', axis: 'cloud', subtopic: 'サーバーレス', difficulty: '標準',
    question: 'イベント駆動型でコードを実行し、コードが実行された時間と回数に対してのみ課金され、インフラのプロビジョニングが不要なコンピューティング形態はどれですか？',
    options: ['ベアメタルコンピューティング', 'サーバーレスコンピューティング', '専用ホスト（Dedicated Host）', 'オンプレミス仮想化'],
    answerIndex: 1,
    explanation: 'サーバーレス（Azure Functions や Azure Logic Apps）では、サーバー管理が完全に抽象化され、トリガー発生時だけ実行・課金されます。',
    tip: 'イベント駆動＋実行時のみ課金＋サーバー管理不要＝サーバーレス。'
  },

  // --- NEW DOMAIN 1 QUESTIONS (AZ9-043 .. AZ9-062) ---
  {
    id: 'AZ9-043', type: 'yes_no', domain: 'D1', axis: 'cloud', subtopic: '責任共有モデル', difficulty: '標準',
    question: '責任共有モデルに関する以下の各記述について、正しい場合は「はい」、誤っている場合は「いいえ」を選択してください。',
    statements: [
      'オンプレミスのデータセンターでは、物理セキュリティからデータ・IDまで、すべてのレイヤーの責任を顧客が負う。',
      'PaaS モデルでは、物理ネットワークとオペレーティングシステム（OS）の管理責任はクラウドプロバイダー（Microsoft）にある。',
      'SaaS モデルを利用すれば、ユーザーアカウントのアクセス権管理やデータの分類責任もすべて Microsoft に移転できる。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'オンプレミスは全責任が顧客、PaaSではOS・物理基盤までMicrosoftが管理します。一方、SaaSであっても「データ・エンドポイント・アカウント/ID」の責任は常に顧客に残るため3つ目は「いいえ」です。',
    tip: 'SaaSでもID・アクセス権・データの責任は絶対にMicrosoftへ移転しません。'
  },
  {
    id: 'AZ9-044', type: 'yes_no', domain: 'D1', axis: 'cloud', subtopic: 'CapEx vs OpEx', difficulty: '基礎',
    question: '設備投資（CapEx）と運用費（OpEx）に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      '自社データセンター用に物理サーバーやストレージ機器を一括購入する費用は、設備投資（CapEx）に分類される。',
      'Azure の仮想マシンを時間単位の従量課金で利用する費用は、運用費（OpEx）に分類される。',
      '運用費（OpEx）モデルでは、利用開始前に複数年分のハードウェア資産価値を減価償却する必要がある。'
    ],
    statementAnswers: [true, true, false],
    explanation: '物理機器の購入と減価償却はCapEx（設備投資）の特徴です。クラウドの従量課金はOpEx（運用費）であり、減価償却ではなく利用した期間の経費として即座に計上できます。',
    tip: '減価償却＝CapEx、使った分だけ当期費用計上＝OpEx。'
  },
  {
    id: 'AZ9-045', type: 'multi', domain: 'D1', axis: 'cloud', subtopic: 'クラウドモデル', difficulty: '基礎',
    question: 'パブリッククラウド（Azure など）の一般的な特徴として正しいものを【2つ】選択してください。',
    options: [
      'クラウドプロバイダーがハードウェアを所有・運用し、複数テナント間でインフラを共有する',
      '利用するには自社専用の物理データセンター建屋を建設する必要がある',
      'インターネット経由でオンデマンドにリソースをプロビジョニングできる',
      'すべてのリソースが特定の1社専用に物理隔離されており従量課金は利用できない'
    ],
    answerIndices: [0, 2],
    explanation: 'パブリッククラウドはサードパーティ（Microsoft等）がハードウェアを保有・管理し、パブリックインターネット経由で必要な時にすぐ従量課金で利用できます。',
    tip: 'パブリッククラウド＝プロバイダー所有＋マルチテナント＋オンデマンド従量課金。'
  },
  {
    id: 'AZ9-046', domain: 'D1', axis: 'cloud', subtopic: 'クラウドモデル', difficulty: '標準',
    question: '災害対策やベンダーロックイン回避のために、Microsoft Azure と Amazon Web Services（AWS）など「複数のパブリッククラウドプロバイダー」を同時に併用する戦略を何と呼びますか？',
    options: ['プライベートクラウド', 'マルチクラウド', 'オンプレミス仮想化', 'コミュニティクラウド'],
    answerIndex: 1,
    explanation: '複数のパブリッククラウド事業者（Azure + AWS + GCP等）を組み合わせて利用する構成や移行中の状態を「マルチクラウド」と呼びます。',
    tip: 'オンプレ＋パブリック＝ハイブリッド、パブリック複数社＝マルチクラウド。'
  },
  {
    id: 'AZ9-047', domain: 'D1', axis: 'cloud', subtopic: 'クラウドモデル', difficulty: '応用',
    question: '既存のオンプレミス VMware vSphere 環境のワークロードを、アーキテクチャを書き換えることなくそのまま Azure 上の専用プライベートクラウド基盤へ迅速に移行・拡張できるサービスはどれですか？',
    options: ['Azure VMware Solution（AVS）', 'Azure Functions', 'Azure Static Web Apps', 'Azure DevTest Labs'],
    answerIndex: 0,
    explanation: 'Azure VMware Solution（AVS）は、使い慣れたVMwareツール（vCenter/vSphere等）をそのまま使いながら、オンプレミスVMware環境をAzure上へシームレスに移行・拡張できる公式サービスです。',
    tip: 'VMware環境のそのまま移行＝Azure VMware Solution（AVS）。AZ-900のクラウドモデル章で登場します。'
  },
  {
    id: 'AZ9-048', type: 'multi', domain: 'D1', axis: 'cloud', subtopic: '従量課金モデル', difficulty: '基礎',
    question: 'クラウドの「従量課金制（Consumption-based）モデル」がもたらすメリットとして正しいものを【2つ】選択してください。',
    options: [
      '前払いの大規模なインフラ購入コストが不要になる',
      '不要になったリソースを停止・削除すれば、その分の課金を止められる',
      'どれだけリソースを大量起動しても毎月の請求額が完全に固定される',
      'ピーク負荷に備えて常に最大容量の物理サーバーを自社保有できる'
    ],
    answerIndices: [0, 1],
    explanation: '従量課金モデルでは初期コストゼロで始められ、使った分だけ支払い、不要時にリソースを解放すれば支払いを停止できます（過少利用の無駄がありません）。',
    tip: '「前払い不要」「使った分だけ」「止めれば課金停止」が従量課金の3大メリットです。'
  },
  {
    id: 'AZ9-049', domain: 'D1', axis: 'cloud', subtopic: 'スケーラビリティ', difficulty: '基礎',
    question: 'ECサイトのセール期間中、トラフィックの急増に対応するために同じ構成のWebサーバー（VMインスタンス）を 2台 から 10台 に増設しました。このスケーリング方式は何ですか？',
    options: ['スケールアップ（垂直スケーリング）', 'スケールダウン（垂直スケーリング）', 'スケールアウト（水平スケーリング）', 'スケールイン（水平スケーリング）'],
    answerIndex: 2,
    explanation: 'インスタンスの「台数」を増やす操作は水平スケーリングの「スケールアウト」です。逆にセール終了後に10台から2台へ台数を減らす操作は「スケールイン」と呼びます。',
    tip: '台数を増やす＝スケールアウト、台数を減らす＝スケールイン。スペック増減＝スケールアップ／ダウン。'
  },
  {
    id: 'AZ9-050', type: 'yes_no', domain: 'D1', axis: 'cloud', subtopic: '高可用性と信頼性', difficulty: '標準',
    question: 'クラウドにおける高可用性（High Availability）と信頼性（Reliability）に関する以下の記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'SLA（サービスレベルアグリーメント）は、Microsoft が保証するサービスの稼働率（アップタイム）やパフォーマンス基準を定めたものである。',
      '信頼性（Reliability）とは、システムが障害から迅速に回復し、機能し続ける能力（レジリエンス）を指す。',
      'Azure の無料（Free）レベルのサービスには、すべて 99.99% 以上の SLA 返金保証が付帯している。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'SLAは稼働率等の正式な保証契約であり、信頼性は障害からの回復力を指します。なお、Free（無料）ティアやプレビュー機能には原則としてSLA（サービスクレジット保証）は提供されません。',
    tip: '「無料（Free）プランやPreviewサービスには原則SLAがない」は定番のひっかけポイントです。'
  },
  {
    id: 'AZ9-051', type: 'multi', domain: 'D1', axis: 'cloud', subtopic: 'IaaS / PaaS / SaaS', difficulty: '標準',
    question: '次のうち、SaaS（Software as a Service）に該当するサービスを【2つ】選択してください。',
    options: [
      'Microsoft 365（Exchange Online / SharePoint Online / Teams）',
      'Azure Virtual Machines',
      'Webベースのメールサービス（Outlook.com / Gmail など）',
      'Azure Virtual Network（VNet）'
    ],
    answerIndices: [0, 2],
    explanation: '完成されたソフトウェアをブラウザやアプリからすぐ利用するMicrosoft 365やWebメール、Dynamics 365などはSaaSです。VMとVNetはIaaSに分類されます。',
    tip: 'エンドユーザーがそのまま使う完成アプリ（M365・Webメール・CRM）＝SaaS。'
  },
  {
    id: 'AZ9-052', domain: 'D1', axis: 'cloud', subtopic: 'IaaS / PaaS / SaaS', difficulty: '標準',
    question: 'オンプレミスの物理サーバー環境を、アプリケーションのアーキテクチャをほとんど変更せずにそのままクラウドへ「リフト＆シフト（Lift and Shift）」移行する場合、最も適したクラウドサービスモデルはどれですか？',
    options: ['SaaS', 'PaaS', 'IaaS', 'FaaS'],
    answerIndex: 2,
    explanation: '既存のOS構成やアプリを書き換えずにそのままクラウド上の仮想マシンへ移行する「リフト＆シフト」には、オンプレミスに最も近い構成を取れる IaaS が最適です。',
    tip: '「リフト＆シフト（既存サーバーのそのまま移行）」というキーワードが出たら IaaS（Azure VM）！'
  },
  {
    id: 'AZ9-053', type: 'yes_no', domain: 'D1', axis: 'cloud', subtopic: 'IaaS / PaaS / SaaS', difficulty: '標準',
    question: 'クラウドサービスモデル（IaaS / PaaS / SaaS）のユースケースに関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'テスト環境や開発環境を素早く構築・破棄しつつゲストOSの設定も細かく制御したい場合、IaaS が適している。',
      'BI分析ツールや開発フレームワークを含め、OS管理なしで迅速にWebアプリを開発・公開したい場合、PaaS が適している。',
      'SaaS モデルでは、利用企業の開発者がクラウド基盤のハイパーバイザーを直接チューニングできる。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'OS制御が必要な開発テスト環境はIaaS、インフラ管理不要のアプリ開発基盤はPaaSが適しています。ハイパーバイザーはIaaS/PaaS/SaaSすべてにおいてクラウド事業者（Microsoft）が管理します。',
    tip: 'ハイパーバイザーや物理ホストを顧客が触れるクラウドモデルはありません（常にMicrosoft管理）。'
  },
  {
    id: 'AZ9-054', domain: 'D1', axis: 'cloud', subtopic: '責任共有モデル', difficulty: '応用',
    question: '責任共有モデルにおいて、クラウドサービスの種類（IaaS・PaaS・SaaS）によって「Microsoft と顧客の間で責任を分担（共有）する」可能性があるレイヤーはどれですか？',
    options: ['物理データセンターの入退室警備', '物理ネットワークと物理ホスト', 'IDおよびディレクトリインフラストラクチャ、アプリケーション、ネットワーク制御', 'クライアント端末（スマートフォンやノートPC）の紛失防止'],
    answerIndex: 2,
    explanation: '公式の責任共有モデル図では、「IDおよびディレクトリインフラ」「アプリケーション」「ネットワーク制御」の3つはサービスモデル（PaaSやIaaSなど）によってMicrosoftと顧客で責任を共有（分担）する領域となります。',
    tip: '常に顧客＝データ/端末/アカウント、常にMS＝物理DC/物理網/物理ホスト、モデルにより分担＝OS/NW制御/アプリ/ID基盤。'
  },
  {
    id: 'AZ9-055', type: 'multi', domain: 'D1', axis: 'cloud', subtopic: 'クラウドの利点', difficulty: '標準',
    question: 'クラウドコンピューティングにおける「ガバナンスとセキュリティ」の利点として適切なものを【2つ】選択してください。',
    options: [
      'ポリシーやテンプレートを使って、組織のコンプライアンス基準をすべてのデプロイに自動適用できる',
      'クラウドプロバイダーが提供する高度なDDoS対策や脅威インテリジェンスを活用できる',
      'クラウドに移行すれば、ユーザーのパスワード管理やアクセス権設定が一切不要になる',
      '各国の法規制やデータ主権（Data Sovereignty）を考慮する必要がなくなる'
    ],
    answerIndices: [0, 1],
    explanation: 'クラウドではAzure Policy等による一貫したガバナンス強制と、Microsoftの高度なセキュリティ基盤を活用できます。ただしID管理や各国の法規制・データ主権への準拠は引き続き顧客の重要な責務です。',
    tip: 'ガバナンス＝ポリシーによる標準化・コンプライアンス統制。データ主権の考慮はクラウドでも必須です。'
  },
  {
    id: 'AZ9-056', domain: 'D1', axis: 'cloud', subtopic: 'クラウドの利点', difficulty: '基礎',
    question: '世界中に顧客を持つ企業が、ヨーロッパ・アジア・北米の各ユーザーに最も近いリージョンへ数分でアプリケーションをデプロイできるクラウドの利点を何と呼びますか？',
    options: ['グローバルリーチと俊敏性（Agility）', '垂直スケーリング', '固定設備投資', 'シングルテナント専有'],
    answerIndex: 0,
    explanation: '物理サーバーの調達に数ヶ月かけることなく数分で世界各地域のデータセンターへ展開できるのは、クラウドの俊敏性（アジリティ）とグローバルリーチによる大きなメリットです。',
    tip: '迅速なリソース展開＝俊敏性（Agility）、世界中のユーザー近くへの配置＝グローバルリーチ（低遅延）。'
  },
  {
    id: 'AZ9-057', type: 'yes_no', domain: 'D1', axis: 'cloud', subtopic: 'クラウドの利点', difficulty: '標準',
    question: 'クラウドにおける「クラウドでの管理（Management IN the cloud）」と「クラウドの管理（Management OF the cloud）」について、「はい」または「いいえ」を選択してください。',
    statements: [
      '負荷に応じた自動スケーリングや障害時の自動デプロイ構成は、「クラウドの管理（Management OF the cloud）」に含まれる。',
      'Webポータル、CLI、PowerShell、REST API を使ってリソースを操作できることは、「クラウドでの管理（Management IN the cloud）」に含まれる。',
      'Azure リソースの管理は Azure Portal（Web画面）からしか行えず、コマンドラインやAPIからは実行できない。'
    ],
    statementAnswers: [true, true, false],
    explanation: '自動スケールや自動監視などの機能自体が「Management of the cloud」、Portal・CLI・PowerShell・APIといった管理インターフェイスが「Management in the cloud」です。',
    tip: 'Portal / CLI / PowerShell / REST API の4つの管理手段はすべて ARM（Azure Resource Manager）経由で動作します。'
  },
  {
    id: 'AZ9-058', domain: 'D1', axis: 'cloud', subtopic: '高可用性と信頼性', difficulty: '応用',
    question: 'SLA が「99.9%」の Web アプリと、SLA が「99.9%」のデータベースを直列に組み合わせてシステムを構成した場合（両方稼働していないとサービス提供不可）、システム全体の複合 SLA はどうなりますか？',
    options: ['99.9% のまま変わらない', '99.9% より高くなる（約 99.9999%）', '99.9% より低くなる（99.9% × 99.9% ≒ 99.8%）', '自動的に 100% になる'],
    answerIndex: 2,
    explanation: '両方とも正常である必要がある直列構成では、複合SLAは各サービスのSLAの掛け算（0.999 × 0.999 = 0.998001 ≒ 99.8%）となり、単体より低下します。冗長化（並列構成）すると複合SLAは向上します。',
    tip: '直列依存の複合SLAは「掛け算」になるため単体より下がる！可用性を上げるには冗長化（フォールバック）を組み合わせます。'
  },
  {
    id: 'AZ9-059', domain: 'D1', axis: 'cloud', subtopic: 'クラウドモデル', difficulty: '基礎',
    question: '単一の組織（1社）専用に構築・運用され、自社のオンプレミスデータセンター内または専用ホスティング施設で稼働し、他社とハードウェアを共有しないクラウドモデルはどれですか？',
    options: ['パブリッククラウド', 'プライベートクラウド', 'マルチクラウド', 'オープンソースクラウド'],
    answerIndex: 1,
    explanation: 'プライベートクラウドは特定の単一組織専用に運用されるクラウド環境で、高度な制御性と物理分離が得られますが、初期投資（CapEx）や保守負担は大きくなります。',
    tip: '1社専有・高コスト・高制御＝プライベートクラウド。'
  },
  {
    id: 'AZ9-060', type: 'multi', domain: 'D1', axis: 'cloud', subtopic: 'サーバーレス', difficulty: '標準',
    question: 'Azure における代表的な「サーバーレス」サービスとして正しいものを【2つ】選択してください。',
    options: [
      'Azure Functions（イベント駆動のコード実行）',
      'Azure Logic Apps（ローコード／ノーコードの自動ワークフロー）',
      'Azure Dedicated Host（物理サーバー専有）',
      'Azure Virtual Machines（IaaS 仮想マシン）'
    ],
    answerIndices: [0, 1],
    explanation: 'Azure Functions（サーバーレスコード実行）と Azure Logic Apps（サーバーレスワークフロー統合）は、AZ-900で問われる代表的な2大サーバーレスサービスです。',
    tip: 'コードでイベント処理＝Azure Functions、GUIデザイナーで業務連携ワークフロー＝Azure Logic Apps！'
  },
  {
    id: 'AZ9-061', domain: 'D1', axis: 'cloud', subtopic: 'クラウドの利点', difficulty: '標準',
    question: 'クラウドベンダーが世界規模で大量のサーバー・電力・ネットワーク帯域を一括調達することで、個々の企業が自社でデータセンターを運営するよりも低い単価でIT資源を利用できる経済効果を何と呼びますか？',
    options: ['規模の経済（Economies of Scale）', 'サンクコスト効果', 'ベンダーロックイン', '機会費用'],
    answerIndex: 0,
    explanation: '規模の経済（Economies of Scale）とは、大規模に事業・調達を行うことで単位あたりのコストを引き下げられる仕組みで、クラウドの低価格と高効率を支える基本原理です。',
    tip: '大量調達による単価低減＝規模の経済（Economies of Scale）。'
  },
  {
    id: 'AZ9-062', type: 'yes_no', domain: 'D1', axis: 'cloud', subtopic: 'スケーラビリティ', difficulty: '基礎',
    question: 'スケーリングと弾力性に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      '仮想マシンのメモリを 8GB から 32GB に増やす変更は、垂直スケーリング（スケールアップ）である。',
      '夜間などアクセスが減った時間帯に自動でVMの台数を減らしてコストを抑える動きは、弾力性（Elasticity）の一例である。',
      '水平スケーリング（スケールアウト）を行う場合、必ず稼働中の全システムを数時間停止しなければならない。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'メモリ増強はスケールアップ、負荷減少時の自動縮小（スケールイン）は弾力性の代表例です。スケールアウトはロードバランサー配下で無停止のまま台数を追加できるのが強みなので、3つ目は「いいえ」です。',
    tip: 'スケールアップは再起動を伴うことが多いですが、スケールアウトは無停止で台数追加しやすいのが大きな利点です。'
  }
];
