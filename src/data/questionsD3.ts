import type { Question } from '../types/index';

/**
 * Domain 3: Azure の管理とガバナンス (30–35%) — 40 Questions
 * Covers: Cost factors, Pricing Calculator vs TCO Calculator, Cost Management + Billing (budgets, alerts),
 * Reservations, Savings Plans, Spot VMs, Azure Hybrid Benefit, Tags,
 * Governance & Compliance (Microsoft Purview, Azure Policy & Initiatives, Resource Locks, Service Trust Portal),
 * Management & Deployment tools (Portal, Cloud Shell, CLI, PowerShell, Mobile App, Azure Arc, ARM, ARM Templates, Bicep),
 * Monitoring tools (Azure Advisor, Azure Service Health, Azure Monitor, Log Analytics, Application Insights, Alerts).
 */
export const QUESTIONS_D3: Question[] = [
  {
    id: 'AZ9-030', domain: 'D3', axis: 'governance', subtopic: '料金計算ツール vs TCO', difficulty: '基礎',
    question: '現在オンプレミスで稼働しているデータセンターを Azure に移行した場合の「今後3〜5年間のコスト削減効果」を比較試算するためのツールはどれですか？',
    options: ['Azure 料金計算ツール（Pricing Calculator）', '総保有コスト計算ツール（TCO Calculator）', 'Azure Advisor', 'Azure Monitor'],
    answerIndex: 1,
    explanation: 'TCO計算ツールは現在のオンプレミス環境（サーバー・電気代・人件費等）とAzure移行後の総コストを比較します。一方、料金計算ツールは利用予定のAzureサービスの月額見積もりを作成します。',
    tip: 'オンプレ比較の削減試算＝TCO Calculator、Azure構成の月額見積＝Pricing Calculator。'
  },
  {
    id: 'AZ9-031', domain: 'D3', axis: 'governance', subtopic: 'コスト影響要因と管理', difficulty: '標準',
    question: 'Azure の利用料金に影響を与える要因および Microsoft Cost Management に関する記述として正しいものはどれですか？',
    options: ['Azureデータセンターへの受信（インバウンド）データ転送は常に高額課金される', '同じ仕様のVMでも配置するリージョンや支払い形態（予約インスタンス等）によって料金が異なる', 'Microsoft Cost Management では予算アラートを設定できない', 'リソースを停止（割り当て解除）してもVMのコンピュート料金は100%請求され続ける'],
    answerIndex: 1,
    explanation: 'Azure料金はリソース種別・リージョン・使用量・送信（アウトバウンド）帯域幅・予約割引などで変動します。一般に受信データ転送は無料、送信が課金対象です。Cost Managementで予算とアラートを設定できます。',
    tip: '帯域幅課金：原則インバウンド無料、アウトバウンド（エグレス）課金！リージョン差もあり。'
  },
  {
    id: 'AZ9-032', domain: 'D3', axis: 'governance', subtopic: 'リソースタグ', difficulty: '応用',
    question: '部門別（例：`Department: Sales`）にコスト集計を行うために「リソースタグ（Tags）」をリソースグループに設定した場合の挙動として正しいものはどれですか？',
    options: ['リソースグループに設定したタグは、その配下にある全リソースに自動で継承される', 'リソースグループのタグは配下リソースに自動継承されないため、必要ならAzure Policy等で付与を強制する', '1つのリソースには最大1つしかタグを付けられない', 'タグを変更すると対象リソースが自動的に再起動される'],
    answerIndex: 1,
    explanation: '重要なひっかけポイント：RBACやAzure Policyはリソースグループから配下へ継承されますが、リソースタグは自動継承されません。Azure Policyの「タグを継承する」ポリシー等で自動化します。',
    tip: '超頻出ひっかけ！「タグはリソースグループから自動継承されない」。'
  },
  {
    id: 'AZ9-033', domain: 'D3', axis: 'governance', subtopic: 'Azure Policy', difficulty: '標準',
    question: '組織のコンプライアンス要件として「すべての新規リソースは日本リージョン（Japan East / Japan West）にのみ作成を許可する」というルールを強制したい場合、使用する機能はどれですか？',
    options: ['Azure Policy', 'Azure RBAC', 'Azure Service Health', 'Azure Key Vault'],
    answerIndex: 0,
    explanation: 'Azure Policyはリソースのプロパティ（許可リージョン、許可VMサイズ、必須タグなど）に対してガバナンスルールを定義・評価し、違反リソースの作成をブロックできます。',
    tip: '作成場所・VM種類・タグ必須などの「リソース構成ルール」強制＝Azure Policy。'
  },
  {
    id: 'AZ9-034', domain: 'D3', axis: 'governance', subtopic: 'リソースロック', difficulty: '標準',
    question: '誤操作による本番データベースの削除を防ぐため、リソースに「CanNotDelete（削除不可）」ロックを設定しました。所有者（Owner）権限を持つ管理者ができる操作はどれですか？',
    options: ['ロックを解除せずにそのままリソースを削除できる', 'リソースの読み取りと構成変更（更新）はできるが、ロックを解除するまで削除できない', '読み取りのみ可能で、設定変更も一切できない', 'リソースへのアクセス自体が完全にブロックされる'],
    answerIndex: 1,
    explanation: 'リソースロックは所有者（Owner）権限よりも優先されます。CanNotDeleteロックは読み取り・変更を許可しつつ削除を防止します。ReadOnlyロックは読み取りのみ許可し変更・削除を防ぎます。',
    tip: 'ロックはOwner権限にも勝つ！CanNotDelete＝変更OK/削除NG、ReadOnly＝変更NG/削除NG。'
  },
  {
    id: 'AZ9-035', domain: 'D3', axis: 'governance', subtopic: 'Microsoft Purview', difficulty: '標準',
    question: 'オンプレミス、マルチクラウド、SaaS全体に散在する企業データを自動検出・分類し、データリネージの追跡やデータガバナンス・リスク管理を統合的に行うサービスはどれですか？',
    options: ['Microsoft Purview', 'Azure Load Balancer', 'Azure Migrate', 'Azure Bastion'],
    answerIndex: 0,
    explanation: 'Microsoft Purviewは、組織全体のデータ資産をマッピング・分類し、データガバナンスとコンプライアンス・リスク管理を一元化するソリューションファミリーです。',
    tip: 'データガバナンス・データカタログ・機密データ分類＝Microsoft Purview。'
  },
  {
    id: 'AZ9-036', domain: 'D3', axis: 'governance', subtopic: 'Service Trust Portal', difficulty: '基礎',
    question: 'Microsoft Cloud サービスが ISO 27001 や SOC 2 などの国際コンプライアンス基準を満たしていることを確認するため、独立監査レポートやホワイトペーパーをダウンロードできるポータルはどれですか？',
    options: ['Azure Portal', 'Microsoft Service Trust Portal', 'Azure Marketplace', 'Azure DevOps'],
    answerIndex: 1,
    explanation: 'Service Trust Portal（STP）は、Microsoftのクラウドサービスに関する監査レポート、コンプライアンス文書、データ保護情報を提供する公式ポータルです。',
    tip: '監査レポート・ISO/SOC準拠資料の取得先＝Service Trust Portal。'
  },
  {
    id: 'AZ9-037', domain: 'D3', axis: 'governance', subtopic: '管理ツール（Cloud Shell）', difficulty: '基礎',
    question: 'ローカルPCにツールをインストールすることなく、Webブラウザー上から認証済みの Bash（Azure CLI）または PowerShell 環境をすぐ起動して Azure リソースを管理できる機能はどれですか？',
    options: ['Azure Cloud Shell', 'Azure Migrate', 'Azure Data Box', 'Azure Advisor'],
    answerIndex: 0,
    explanation: 'Azure Cloud Shellはブラウザーベースのインタラクティブシェルで、Azure CLI（Bash）とAzure PowerShellの両方を事前認証済みですぐに利用できます。',
    tip: 'ブラウザー上で即使えるBash/PowerShell環境＝Azure Cloud Shell（ファイル永続化にはAzure Filesを利用）。'
  },
  {
    id: 'AZ9-038', domain: 'D3', axis: 'governance', subtopic: 'Azure Arc', difficulty: '標準',
    question: '自社データセンターのオンプレミスサーバーや AWS / GCP 上で稼働している Kubernetes クラスタに対して、Azure Policy や監視などの Azure ガバナンスを一元適用できるサービスはどれですか？',
    options: ['Azure Arc', 'Azure ExpressRoute', 'Azure Virtual Desktop', 'Azure Front Door'],
    answerIndex: 0,
    explanation: 'Azure Arcは、Azure外部（オンプレミスや他社クラウド）にあるサーバー、Kubernetes、データサービスをAzureコントロールプレーンに統合し一元管理できるようにします。',
    tip: 'オンプレ＋マルチクラウドをAzureから一元管理・ガバナンス適用＝Azure Arc。'
  },
  {
    id: 'AZ9-039', domain: 'D3', axis: 'governance', subtopic: 'IaC（ARM / Bicep）', difficulty: '標準',
    question: 'ARM テンプレートや Bicep といった Infrastructure as Code（IaC）ツールを使ってインフラを定義・デプロイする最大のメリットはどれですか？',
    options: ['GUI操作だけで設定できるためコード管理が不要になる', '宣言的構文により何度実行しても同じ結果が得られる（べき等性）ため、開発・本番環境を一貫して再現できる', 'Azure の利用料金が自動的に半額になる', '物理サーバーのCPUを自動交換できる'],
    answerIndex: 1,
    explanation: 'ARMテンプレート（JSON）やBicep（より簡潔なDSL）は宣言型IaCであり、べき等性を備えているため、人的ミスを防ぎながら複数環境へ一貫した構成を繰り返しデプロイできます。',
    tip: '宣言型コード＋繰り返し一貫デプロイ（べき等性）＝ARMテンプレート / Bicep。'
  },
  {
    id: 'AZ9-040', domain: 'D3', axis: 'governance', subtopic: 'Azure Advisor', difficulty: '基礎',
    question: '稼働中の Azure リソースの構成と利用状況を分析し、「信頼性・セキュリティ・パフォーマンス・コスト・オペレーショナルエクセレンス」の5カテゴリで最適化の推奨事項を提示する無料サービスはどれですか？',
    options: ['Azure Monitor', 'Azure Advisor', 'Azure Service Health', 'Azure Policy'],
    answerIndex: 1,
    explanation: 'Azure Advisorは、使用率の低いVMの削除提案（コスト削減）やMFA有効化（セキュリティ）など、ベストプラクティスに基づいたパーソナライズされた推奨事項を提供します。',
    tip: '最適化の「おすすめ・推奨事項（Recommendations）」＝Azure Advisor。'
  },
  {
    id: 'AZ9-041', domain: 'D3', axis: 'governance', subtopic: 'Azure Service Health', difficulty: '応用',
    question: 'Azure Service Health の3つの機能のうち、「自分が利用している特定の仮想マシン1台が現在正常稼働しているか、ダウンしているか」を個別診断するビューはどれですか？',
    options: ['Azure Status', 'Service Health', 'Resource Health', 'Activity Log'],
    answerIndex: 2,
    explanation: 'Azure Statusは全世界のAzure全体の障害情報、Service Healthは自分の利用リージョン・サービスに影響する障害や計画メンテナンス、Resource Healthは個別の特定リソース（例：特定のVM）の正常性を表示します。',
    tip: '世界全体＝Azure Status、自分の利用サービス＝Service Health、個別リソース＝Resource Health。'
  },
  {
    id: 'AZ9-042', domain: 'D3', axis: 'governance', subtopic: 'Azure Monitor', difficulty: '標準',
    question: 'Webアプリケーションの応答時間・例外エラー・ユーザー操作のパフォーマンスをコードレベルで詳細に監視（APM）する、Azure Monitor の機能はどれですか？',
    options: ['Azure Advisor', 'Application Insights', 'Azure Service Health', 'Azure Blueprints'],
    answerIndex: 1,
    explanation: 'Application InsightsはAzure Monitorに含まれるAPM（アプリケーションパフォーマンス監視）機能です。ログのクエリ分析はLog Analyticsが担当します。',
    tip: 'Azure Monitor配下：アプリ詳細監視＝Application Insights、ログ検索分析＝Log Analytics。'
  },

  // --- NEW DOMAIN 3 QUESTIONS (AZ9-094 .. AZ9-120) ---
  {
    id: 'AZ9-094', domain: 'D3', axis: 'governance', subtopic: 'Azure Reservations（予約）', difficulty: '基礎',
    question: '24時間365日継続して稼働することが確定している本番ワークロードに対して、1年または3年の継続利用を事前コミットすることで、従量課金に比べて最大約72%の割引を受けられる購入オプションはどれですか？',
    options: ['Azure Reservations（予約インスタンス / 予約容量）', 'Azure Spot Virtual Machines', 'Free Trial サブスクリプション', 'Azure Bastion'],
    answerIndex: 0,
    explanation: 'Azure Reservations（予約）は、特定のリージョン・リソース種別に対して1年または3年の利用を約束することで、大幅なコスト割引（最大72%前後）を得られる仕組みです。',
    tip: '1年または3年の事前コミットで最大72%割引＝Azure Reservations（予約）。'
  },
  {
    id: 'AZ9-095', domain: 'D3', axis: 'governance', subtopic: 'Azure ハイブリッド特典', difficulty: '標準',
    question: 'オンプレミスで保有している「ソフトウェア アシュアランス（SA）付きの Windows Server や SQL Server ライセンス」を Azure 上の VM や SQL Database に持ち込んで利用料金を大幅に節約できる制度はどれですか？',
    options: ['Azure ハイブリッド特典（Azure Hybrid Benefit）', 'Azure Spot VM', 'TCO 計算ツール', 'リソースタグ'],
    answerIndex: 0,
    explanation: 'Azure ハイブリッド特典（AHB）を使うと、既存のSA付きWindows Server / SQL Server（および一部のLinuxサブスクリプション）ライセンスをAzureで再利用でき、OS・DBライセンス分のコストを削減できます。',
    tip: '「オンプレの既存Windows Server / SQL ServerライセンスをAzureに持ち込んで割引」＝Azure ハイブリッド特典！'
  },
  {
    id: 'AZ9-096', domain: 'D3', axis: 'governance', subtopic: 'Spot VM とコスト最適化', difficulty: '標準',
    question: 'Azure の未使用キャパシティを最大90%割引の超低価格で利用できる代わりに、Azure 側でキャパシティが必要になった際にはいつでも強制停止（エビクション）される可能性があるため、中断可能なバッチ処理に向いている VM はどれですか？',
    options: ['Azure Spot Virtual Machines（スポット VM）', 'Azure Dedicated Host', '予約インスタンス（RI）', '可用性ゾーン VM'],
    answerIndex: 0,
    explanation: 'Azure Spot VMは余剰キャパシティを格安で利用できますが、容量不足や価格変動時に30秒前の通知で立ち退き（エビクション）が発生するため、中断・再開可能なバッチジョブや開発テスト用途に適しています。',
    tip: '「未使用容量を最大90%OFF＋30秒前通知でいつでも中断される可能性あり」＝Azure Spot VM。'
  },
  {
    id: 'AZ9-097', type: 'multi', domain: 'D3', axis: 'governance', subtopic: 'コスト影響要因と管理', difficulty: '基礎',
    question: 'Azure の月額利用コストに直接影響を与える主な要因として正しいものを【2つ】選択してください。',
    options: [
      'リソースの種類・サイズ（SKU）と稼働時間／消費量',
      'リソースをデプロイする Azure リージョンおよびデータ送信（アウトバウンド）の課金ゾーン',
      'リソースグループに付与した「名前」の文字数',
      'リソースに設定した「タグ」のキーと値の内容'
    ],
    answerIndices: [0, 1],
    explanation: 'Azureのコストは「リソースの種類・設定」「消費量（稼働時間・ストレージ量）」「リージョン」「帯域幅（アウトバウンド課金ゾーン）」「サブスクリプション/購入オプション」で決まります。RG名やタグ自体は無料です。',
    tip: 'リソースグループの作成やタグ付け自体には料金はかかりません！'
  },
  {
    id: 'AZ9-098', type: 'yes_no', domain: 'D3', axis: 'governance', subtopic: '料金計算ツール vs TCO', difficulty: '基礎',
    question: 'Azure 料金計算ツール（Pricing Calculator）と TCO 計算ツールに関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'Azure 料金計算ツールでは、これから新規構築する VM、Storage、Load Balancer の構成を入力して予想月額コストを試算・共有できる。',
      'TCO 計算ツールでは、オンプレミスの電力費、IT人件費、ハードウェア保守費用も含めてクラウド移行後の総保有コストと比較できる。',
      'Azure 料金計算ツールで見積もりを保存した瞬間に、記載したすべてのクラウドリソースが自動的にデプロイされ課金が始まる。'
    ],
    statementAnswers: [true, true, false],
    explanation: '料金計算ツールもTCO計算ツールもWeb上の純粋な「見積もり・試算シミュレーションツール」であり、リソースのプロビジョニングや課金が発生することは一切ありません。',
    tip: 'Pricing Calculator＝新規Azure構成の見積もり、TCO Calculator＝オンプレからの移行コスト比較（どちらも試算のみで課金なし）。'
  },
  {
    id: 'AZ9-099', type: 'multi', domain: 'D3', axis: 'governance', subtopic: 'Microsoft Cost Management', difficulty: '標準',
    question: 'Microsoft Cost Management で利用できる機能として正しいものを【2つ】選択してください。',
    options: [
      '予算（Budgets）を設定し、利用額がしきい値（例：80%・100%）を超えた際にメールアラートやアクショングループを実行する',
      'コスト分析（Cost Analysis）を使って、サブスクリプション・リソースグループ・タグ別に日々の支出傾向をグラフで可視化する',
      'オンプレミスデータセンターの空調設備の温度を遠隔操作する',
      'ゲストOSのカーネル脆弱性パッチを自動コンパイルする'
    ],
    answerIndices: [0, 1],
    explanation: 'Microsoft Cost Management は、実績コストと予測の視覚化（コスト分析）、予算としきい値アラート（Budgets / Cost Alerts）、請求書管理、Advisorのコスト推奨確認を一元提供します。',
    tip: 'Cost Management の2大機能：「コスト分析（グラフ可視化・予測）」と「予算アラート（しきい値通知）」。'
  },
  {
    id: 'AZ9-100', domain: 'D3', axis: 'governance', subtopic: 'Azure Policy とイニシアチブ', difficulty: '標準',
    question: '複数の関連する Azure Policy 定義（例：PCI-DSS 準拠に必要な20個の個別ポリシー）を1つのセットにグループ化し、まとめてスコープへ割り当て・コンプライアンス評価できるようにしたものを何と呼びますか？',
    options: ['イニシアチブ定義（Initiative Definition / ポリシーセット）', 'リソースロック', '可用性セット', 'ネットワークセキュリティグループ'],
    answerIndex: 0,
    explanation: 'Azure Policy において、共通のコンプライアンス目標（ISO 27001 やタグ標準化など）のために複数のポリシー定義をひとまとめにしたコレクションを「イニシアチブ（Initiative）」と呼びます。',
    tip: '単一ルール＝ポリシー定義、複数ポリシーの束（グループ）＝イニシアチブ！'
  },
  {
    id: 'AZ9-101', type: 'yes_no', domain: 'D3', axis: 'governance', subtopic: 'Azure Policy vs RBAC', difficulty: '標準',
    question: 'Azure Policy と Azure RBAC の使い分けに関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      '「営業部のメンバーには本番リソースグループの閲覧のみを許可し、編集を禁止する」という要件には Azure RBAC を使う。',
      '「管理者であっても、高額な G シリーズの VM サイズはデプロイできないように制限する」という要件には Azure Policy を使う。',
      'Azure Policy で違反（非準拠）と判定された既存リソースは、すべて警告なしに即座に自動削除される。'
    ],
    statementAnswers: [true, true, false],
    explanation: '「誰がアクセスできるか」はRBAC、「どんな構成のリソースを許可するか」はAzure Policyです。またAzure Policyは既存リソースを監査（非準拠としてレポート表示）したり自動修復タスクを走らせたりでき、勝手に既存本番リソースを即削除するものではありません。',
    tip: 'ユーザー権限＝RBAC、リソースのプロパティ制限・コンプライアンス監査＝Azure Policy。'
  },
  {
    id: 'AZ9-102', type: 'yes_no', domain: 'D3', axis: 'governance', subtopic: 'リソースロック', difficulty: '応用',
    question: 'リソースロックの継承と優先順位に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'リソースグループに「ReadOnly（読み取り専用）」ロックを設定すると、配下のすべてのリソースにもそのロックが継承される。',
      '同一リソースに「CanNotDelete」と「ReadOnly」の両方が適用された場合、より制限の厳しい「ReadOnly」が優先される。',
      'ストレージアカウントに「ReadOnly」ロックを設定すれば、管理操作だけでなく既存のアクセスキー等を使った内部の Blob データの削除や変更（データプレーン操作）も完全に防止できる。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'ロックは親から子へ継承され、複数ロック競合時は「最も制限が厳しいもの（ReadOnly）」が適用されます。ただしARMリソースロックはコントロールプレーン（管理操作やキー一覧のPOST取得等）のみに作用し、既存キーやMicrosoft Entra RBACを使ったコンテナ内のBlobデータ自体の変更・削除（データプレーン操作）までは防止できません。',
    tip: 'ロックの原則：「親子継承」「最も厳しいロックが優先」「ARMコントロールプレーンのみ保護（データプレーンのBlob変更自体は防げない）」。'
  },
  {
    id: 'AZ9-103', domain: 'D3', axis: 'governance', subtopic: 'リソースタグ', difficulty: '基礎',
    question: 'クラウドリソースに `Environment: Production` や `CostCenter: 1024` のようなメタデータを付与して論理的に整理し、請求書でのコスト分類や運用自動化に活用する仕組みはどれですか？',
    options: ['リソースタグ（Resource Tags）', '可用性ゾーン', 'VNet ピアリング', 'Azure Bastion'],
    answerIndex: 0,
    explanation: 'リソースタグは「名前（キー）」と「値（バリュー）」のペアで構成されるメタデータで、コスト管理での部門別集計や環境別の運用管理に広く利用されます。',
    tip: 'タグ＝「名前：値（Key: Value）」のメタデータ（コスト集計・論理整理用、自動継承なし）。'
  },
  {
    id: 'AZ9-104', domain: 'D3', axis: 'governance', subtopic: 'Azure Resource Manager (ARM)', difficulty: '標準',
    question: 'Azure Portal、Azure CLI、Azure PowerShell、REST API からのすべてのリクエストを共通で受け取り、認証・認可・ポリシー評価を行った上でリソースの作成・更新・削除を実行するデプロイメントおよび管理エンジンはどれですか？',
    options: ['Azure Resource Manager（ARM）', 'Azure Storage Explorer', 'Azure CDN', 'Microsoft Purview'],
    answerIndex: 0,
    explanation: 'Azure Resource Manager（ARM）は、すべてのAzure管理ツール（Portal / CLI / PowerShell / SDK）の背後に存在する一貫した管理レイヤー（フロントドア）であり、RBAC・ロック・タグ・Policyを統一的に適用します。',
    tip: 'どの管理ツールから操作しても必ず通る共通コントロールプレーン＝Azure Resource Manager（ARM）！'
  },
  {
    id: 'AZ9-105', domain: 'D3', axis: 'governance', subtopic: 'IaC（ARM / Bicep）', difficulty: '標準',
    question: 'JSON 形式で記述する従来の ARM テンプレートを抽象化し、より簡潔で読み書きしやすい独自のドメイン固有言語（DSL）で Azure インフラを宣言的にコード化できる Microsoft 公式言語はどれですか？',
    options: ['Bicep', 'KQL（Kusto Query Language）', 'Transact-SQL', 'PowerFX'],
    answerIndex: 0,
    explanation: 'Bicep は ARM テンプレートの冗長な JSON 構文をシンプルに書けるように設計された宣言型 IaC 言語で、デプロイ時に自動的に ARM テンプレート JSON にトランスパイルされて実行されます。',
    tip: 'JSON形式＝ARMテンプレート、簡潔で読みやすい最新Azure純正IaC言語＝Bicep（ログ検索言語はKQL）。'
  },
  {
    id: 'AZ9-106', type: 'multi', domain: 'D3', axis: 'governance', subtopic: '管理ツール（CLI / PowerShell / Mobile）', difficulty: '基礎',
    question: 'Azure リソースを操作するための管理ツールに関する記述として正しいものを【2つ】選択してください。',
    options: [
      'Azure CLI は `az` コマンドで動作するクロスプラットフォームのコマンドラインツールで、Bash スクリプトとの親和性が高い',
      'Azure Mobile App（スマートフォンアプリ）を使うと、外出先からVMのステータス確認や再起動、Cloud Shellの実行ができる',
      'Azure PowerShell は Linux や macOS、Cloud Shell では一切動作せず、古い Windows 7 でのみ動作する',
      'Azure Cloud Shell を使うには、必ず自分のPCに 50GB 以上の仮想マシン環境を手動構築しなければならない'
    ],
    answerIndices: [0, 1],
    explanation: 'Azure CLI（`az ...`）も Azure PowerShell（`New-AzVm ...` PowerShell Coreベース）も Windows / macOS / Linux / Cloud Shell のクロスプラットフォームで動作します。またスマホ用の Azure Mobile App でも緊急時のVM起動停止や監視が可能です。',
    tip: 'Azure CLI も Azure PowerShell もクロスプラットフォーム対応！外出先のスマホ監視・操作＝Azure Mobile App。'
  },
  {
    id: 'AZ9-107', type: 'yes_no', domain: 'D3', axis: 'governance', subtopic: 'Azure Arc', difficulty: '標準',
    question: 'Azure Arc に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'Azure Arc を使用すると、オンプレミスの Windows / Linux 物理サーバーや仮想マシンを Azure Portal 上のリソースとして一元管理・タグ付けできる。',
      '他社クラウド（AWS や Google Cloud）上で稼働している Kubernetes クラスタに Azure Policy や GitOps 構成を適用できる。',
      'Azure Arc は、オンプレミスと Azure の間に物理的な専用光ファイバー回線を敷設する通信キャリアサービスである。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'Azure Arc はハイブリッド／マルチクラウド環境のサーバーやKubernetes、データサービスに Azure の管理・ガバナンス（ARM、Policy、Defender、Monitor）を拡張するサービスです（専用回線サービスは ExpressRoute）。',
    tip: '専用線敷設＝ExpressRoute、Azure外のサーバーやK8sをAzure管理下に統合＝Azure Arc。'
  },
  {
    id: 'AZ9-108', type: 'multi', domain: 'D3', axis: 'governance', subtopic: 'Azure Advisor', difficulty: '標準',
    question: 'Azure Advisor が最適化の推奨事項を提示する「5つの評価カテゴリ」に含まれるものを【2つ】選択してください。',
    options: [
      '信頼性（Reliability）および セキュリティ（Security）',
      'コスト（Cost）、パフォーマンス（Performance）、オペレーショナル エクセレンス（Operational Excellence）',
      '従業員の人事評価（HR Scoring）',
      'オフィスの座席レイアウト設計（Facility Design）'
    ],
    answerIndices: [0, 1],
    explanation: 'Azure Advisor の5大カテゴリ（Azure Well-Architected Framework の5本の柱と同じ）は「信頼性」「セキュリティ」「パフォーマンス」「コスト」「オペレーショナルエクセレンス」です。',
    tip: 'Advisorの5本柱：「信頼性・セキュリティ・パフォーマンス・コスト・オペレーショナルエクセレンス」！'
  },
  {
    id: 'AZ9-109', type: 'yes_no', domain: 'D3', axis: 'governance', subtopic: 'Azure Service Health', difficulty: '標準',
    question: 'Azure の稼働状況・障害確認ツール（Azure Status / Service Health / Resource Health）について、「はい」または「いいえ」を選択してください。',
    statements: [
      'Azure Status は、世界中の全 Azure リージョンおよび全サービスの広域な障害発生状況を一覧表示する公開Webページである。',
      'Service Health では、自分が利用しているサブスクリプション・リージョンに影響する計画メンテナンスや障害の通知アラートを設定できる。',
      'Resource Health は、今後3年間のオンプレミス移行コスト削減額を試算するための財務会計ツールである。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'Azure Status＝全世界の全体状況、Service Health＝自分の契約リージョン/サービスへの障害・計画メンテ通知、Resource Health＝個別の特定VMやDBインスタンス単位の現在の正常性診断です。',
    tip: 'Service Health 3兄弟のスコープ：「全体（Status）＞ 自分の利用環境（Service Health）＞ 単一リソース（Resource Health）」。'
  },
  {
    id: 'AZ9-110', domain: 'D3', axis: 'governance', subtopic: 'Azure Monitor（Log Analytics）', difficulty: '標準',
    question: 'Azure Monitor で収集した大量のログデータに対して、専用クエリ言語（KQL：Kusto Query Language）を使って柔軟に検索・集計・分析を行う Azure Portal 内のツールはどれですか？',
    options: ['Log Analytics', 'Azure Pricing Calculator', 'Azure Bastion', 'Azure File Sync'],
    answerIndex: 0,
    explanation: 'Log Analytics は Azure Monitor が Log Analytics ワークスペースに収集したログやテレメトリを KQL クエリで対話的に検索・分析できる機能です。',
    tip: 'ログ収集＆クエリ検索分析＝Log Analytics、Webアプリのパフォーマンス監視(APM)＝Application Insights。'
  },
  {
    id: 'AZ9-111', domain: 'D3', axis: 'governance', subtopic: 'Azure Monitor アラート', difficulty: '標準',
    question: 'VM の CPU 使用率が 85% を 5 分間超えたことを Azure Monitor が検知した際、メール・SMS・Webhook・Azure Functions などの「通知先や自動アクションのリスト」を再利用可能な形で定義しておく仕組みはどれですか？',
    options: ['アクショングループ（Action Groups）', '管理グループ（Management Groups）', 'リソースグループ（Resource Groups）', 'セキュリティグループ（NSG）'],
    answerIndex: 0,
    explanation: 'Azure Monitor アラートでは、しきい値条件（アラートルール）と、発火時に誰へどう通知・自動処理するか（アクショングループ：メール/SMS/Push/Webhook/Functions等）を組み合わせて運用します。',
    tip: 'アラート発火時の通知先・自動処理のまとめ定義＝アクショングループ（Action Groups）！'
  },
  {
    id: 'AZ9-112', domain: 'D3', axis: 'governance', subtopic: 'アクティビティ ログ', difficulty: '応用',
    question: '「いつ、誰が（どの管理者が）、どの仮想マシンを作成・変更・削除したか」というサブスクリプションレベルのコントロールプレーン操作履歴を確認するために参照すべきログはどれですか？',
    options: ['Azure アクティビティ ログ（Activity Log）', 'Azure CDN キャッシュログ', 'TCO レポート', 'Blob アーカイブログ'],
    answerIndex: 0,
    explanation: 'アクティビティログは、「誰が・何を・いつ操作したか」という Azure Resource Manager（コントロールプレーン）に対する管理操作イベントを標準で記録するプラットフォームログです。',
    tip: '「誰がいつVMを削除・変更したか（管理操作の監査証跡）」＝アクティビティログ（Activity Log）！'
  },
  {
    id: 'AZ9-113', domain: 'D3', axis: 'governance', subtopic: 'Microsoft プライバシーとコンプライアンス', difficulty: '基礎',
    question: 'Microsoft が顧客データをどのように収集・処理・保護するかという法的約束を定めた公式ドキュメントや、GDPR・各国法規制への準拠状況を公開している情報源として適切なものはどれですか？',
    options: ['Microsoft プライバシー ステートメント / オンラインサービス条件（製品条項）およびトラストセンター', 'Azure Load Balancer ルール', 'VNet ルートテーブル', 'AzCopy ログ'],
    answerIndex: 0,
    explanation: 'Microsoft プライバシーステートメント、製品条項（Product Terms）、データ保護補遺（DPA）、および Trust Center / Service Trust Portal でデータ保護・法令順守の詳細が確認できます。',
    tip: 'データ取扱いの約束＝プライバシーステートメント＆製品条項(DPA)、監査レポート取得＝Service Trust Portal。'
  },
  {
    id: 'AZ9-114', domain: 'D3', axis: 'governance', subtopic: 'Azure Savings Plans', difficulty: '応用',
    question: '特定の VM シリーズやリージョンを固定せず、1年または3年間「1時間あたりの一定のコンピューティング支出額」をコミットすることで、VM・Container Apps・専用ホスト等に柔軟に割引が自動適用されるプランはどれですか？',
    options: ['コンピューティング向け Azure 節約プラン（Azure Savings Plans for Compute）', 'Azure Spot VM', 'データ転送無料枠', 'リソースロック'],
    answerIndex: 0,
    explanation: 'Reservations（予約）が特定のVMファミリ・リージョンを指定して最大割引を得るのに対し、Azure Savings Plansは時間あたりの利用金額をコミットすることでリージョンやVM種類を変えても柔軟に割引が適用されます。',
    tip: '構成固定で最大割引＝Reservations（予約）、リージョン/VM変更に柔軟対応する金額コミット割引＝Savings Plans。'
  },
  {
    id: 'AZ9-115', type: 'multi', domain: 'D3', axis: 'governance', subtopic: 'Azure Monitor', difficulty: '標準',
    question: 'Azure Monitor が収集する2つの主要な基本データ種別（テレメトリ）の組み合わせとして正しいものを【2つ】選択してください。',
    options: [
      'メトリック（Metrics）：一定間隔で収集される軽量な数値時系列データ（CPU使用率など）でリアルタイム検知に向く',
      'ログ（Logs）：イベントやテキスト・構造化レコードを含む詳細データで、KQLによる複合分析に向く',
      '物理ハードディスクの磁気プラッタ回転音データ',
      '競合他社の非公開財務諸表データ'
    ],
    answerIndices: [0, 1],
    explanation: 'Azure Monitor のデータ基盤は、軽量・リアルタイムな数値データである「メトリック（Metrics）」と、詳細な診断・監査情報を含み KQL で深掘り分析できる「ログ（Logs）」の2本柱で構成されます。',
    tip: 'Azure Monitor の2大データ：「メトリック（数値・リアルタイム）」と「ログ（詳細記録・KQL分析）」！'
  },
  {
    id: 'AZ9-116', type: 'yes_no', domain: 'D3', axis: 'governance', subtopic: 'リソースタグ', difficulty: '標準',
    question: 'Azure のリソースタグ（Tags）に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      '1つの Azure リソースに対して、`Dept: IT` と `Env: Dev` のように複数のタグを同時に付与できる。',
      'Azure Policy を使用すると、「指定された必須タグが付いていないリソースの新規作成を拒否する」といった統制が可能である。',
      'リソースタグを付与すると、そのタグ名に応じて自動的にユーザーの RBAC アクセス権限（閲覧・削除可否）が切り替わる。'
    ],
    statementAnswers: [true, true, false],
    explanation: '1リソースに最大50個まで複数タグを付与でき、Azure Policyで必須タグの強制や親RGからのタグ継承自動化が可能です。ただしタグはあくまで分類用メタデータであり、RBACのアクセス制御権限を直接付与・制限する機能はありません。',
    tip: 'タグは整理・コスト集計用メタデータ！タグ自体にアクセス権限を制御する力はありません（権限はRBAC）。'
  },
  {
    id: 'AZ9-117', domain: 'D3', axis: 'governance', subtopic: 'コスト影響要因と管理', difficulty: '標準',
    question: 'Azure Virtual Machine を一時的に使わない夜間や休日に、コンピュート（CPU/メモリ）の時間課金を完全に停止させるために必要な停止状態はどれですか？',
    options: ['停止（割り当て解除 / Deallocated）状態にする', 'ゲストOS内からシャットダウンするだけ（停止・割り当て済みのまま）', '画面のスクリーンセーバーを起動する', 'リモートデスクトップ画面を閉じる'],
    answerIndex: 0,
    explanation: 'OS内部のシャットダウンだけでは物理ハードウェア枠が確保されたまま（Stopped / Allocated）となりVM料金が発生し続けます。PortalやCLIから停止して「停止（割り当て解除 / Deallocated）」にする必要があります（ディスク保管料は別途継続）。',
    tip: 'VM課金を止めるには必ず「停止（割り当て解除 / Deallocated）」！OS内シャットダウンだけでは課金が止まりません（ディスク代は継続）。'
  },
  {
    id: 'AZ9-118', type: 'multi', domain: 'D3', axis: 'governance', subtopic: 'Microsoft Purview', difficulty: '標準',
    question: 'Microsoft Purview が提供するデータガバナンスおよびコンプライアンス機能として適切なものを【2つ】選択してください。',
    options: [
      'オンプレミス・マルチクラウド・SaaSにわたるデータの自動スキャン、機密情報分類、データマップ／カタログ作成',
      '組織内の機密データに対する情報保護（秘密度ラベル）、データ損失防止（DLP）、コンプライアンスリスク管理',
      '仮想マシン間のレイヤー4 TCP パケット負荷分散',
      'コンテナイメージの Docker ビルド高速化'
    ],
    answerIndices: [0, 1],
    explanation: 'Microsoft Purview は旧 Azure Purview（データカタログ・データマップ・リネージ）と旧 Microsoft 365 コンプライアンス（情報保護・DLP・監査・リスク管理）を統合した包括的なデータガバナンス＆コンプライアンス基盤です。',
    tip: 'データマップ・自動分類・秘密度ラベル・DLP・データガバナンス統合＝Microsoft Purview。'
  },
  {
    id: 'AZ9-119', type: 'yes_no', domain: 'D3', axis: 'governance', subtopic: 'IaC（ARM / Bicep）', difficulty: '標準',
    question: 'ARM テンプレートと Bicep に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'Bicep ファイル（`.bicep`）は、デプロイ時に ARM テンプレートと同等の JSON に変換されて Azure Resource Manager へ送信される。',
      '宣言型テンプレートでは「どのような手順でコマンドを順番に叩くか」ではなく「最終的にどのような状態のリソース群が存在すべきか」を記述する。',
      '一度 ARM テンプレートを使ってデプロイしたリソースグループには、二度と Azure Portal や CLI から変更を加えることができなくなる。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'BicepはARM JSONへ変換されて実行され、どちらも「あるべき最終状態」を書く宣言型IaCです。テンプレートで作成したリソースも通常のPortalやCLIから確認・操作可能です（実運用では構成ドリフト防止のためコード管理を推奨）。',
    tip: '宣言型（Declarative）＝「最終的なあるべき姿」を定義し、べき等性（何度流しても同じ結果）を保証します。'
  },
  {
    id: 'AZ9-120', domain: 'D3', axis: 'governance', subtopic: 'コストアラートの種類', difficulty: '応用',
    question: 'Microsoft Cost Management の「コスト アラート（Cost Alerts）」に含まれる3つの標準アラート種別のうち、自分が設定した月間しきい値金額（例：月額 50,000円）に達した・または予測されたときに通知するアラートはどれですか？',
    options: ['予算アラート（Budget Alerts）', 'NSG フローアラート', 'DDoS 緩和アラート', 'DNS ゾーンアラート'],
    answerIndex: 0,
    explanation: 'Cost Management のコストアラートには①予算アラート（Budget alerts：実績または予測コストが設定額に到達）、②クレジットアラート（Credit alerts：前払いクレジット残高の消費）、③部門の支出クォータアラート（EA契約の部門枠到達）の3種類があります。',
    tip: 'Cost Management の3大コストアラート：「予算アラート」「クレジットアラート」「部門支出クォータアラート」。'
  }
];
