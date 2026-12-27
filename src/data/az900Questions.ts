import type { DomainId, DomainMeta, Question, SkillAxisMeta } from '../types/index';

/**
 * Official Microsoft AZ-900 (Azure Fundamentals) syllabus metadata,
 * 42 exam-grade Japanese questions, and targeted weak-point study advice.
 */

export const DOMAINS: Record<DomainId, DomainMeta> = {
  D1: { id: 'D1', name: 'クラウドの概念', short: 'クラウド概念', weight: 0.275, range: '25–30%', color: '#00D4FF' },
  D2: { id: 'D2', name: 'Azure アーキテクチャとサービス', short: 'アーキテクチャ', weight: 0.375, range: '35–40%', color: '#00F0A8' },
  D3: { id: 'D3', name: 'Azure の管理とガバナンス', short: '管理・ガバナンス', weight: 0.35, range: '30–35%', color: '#FFB82E' }
};

export const SKILL_AXES: SkillAxisMeta[] = [
  { key: 'cloud', label: 'クラウド基礎' },
  { key: 'compute', label: 'コンピュート' },
  { key: 'network', label: 'ネットワーク' },
  { key: 'storage', label: 'ストレージ' },
  { key: 'security', label: 'ID・セキュリティ' },
  { key: 'governance', label: '管理・コスト' }
];

export const BASE_QUESTIONS: Question[] = [
  // --- DOMAIN 1: CLOUD CONCEPTS (12) ---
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
    options: ['Webアプリ内でユーザープロフィールを編集する', 'Azure Portal や ARM テンプレートを使ってリソースの自動デプロイ・監視・スケーリングを行う', '社員にMicrosoft 365の使い方を研修する', 'オンプレミスLANケーブルを敷設する'],
    answerIndex: 1,
    explanation: 'クラウドの管理（Management of the cloud）はクラウドリソース自体の管理（自動スケール、テンプレート展開、監視等）を指し、クラウドでの管理（Management in the cloud）はPortal/CLI/PowerShell/API等の管理手段を指します。',
    tip: 'Management OF（リソースの管理機能）と Management IN（管理ツール・手段）の違いに注意。'
  },
  {
    id: 'AZ9-012', domain: 'D1', axis: 'cloud', subtopic: 'サーバーレス', difficulty: '標準',
    question: 'イベント駆動型でコードを実行し、コードが実行された時間と回数に対してのみ課金され、インフラのプロビジョニングが不要なコンピューティング形態はどれですか？',
    options: ['ベアメタルコンピューティング', 'サーバーレスコンピューティング', '専用ホスト（Dedicated Host）', 'オンプレミス仮想化'],
    answerIndex: 1,
    explanation: 'サーバーレス（Azure Functions や Azure Logic Apps）では、サーバー管理が完全に抽象化され、トリガー発生時だけ実行・課金されます。',
    tip: 'イベント駆動＋実行時のみ課金＋サーバー管理不要＝サーバーレス。'
  },

  // --- DOMAIN 2: AZURE ARCHITECTURE & SERVICES (17) ---
  {
    id: 'AZ9-013', domain: 'D2', axis: 'compute', subtopic: '可用性ゾーン', difficulty: '基礎',
    question: '単一の Azure リージョン内で、独立した電源・冷却設備・ネットワークを備えた物理的に分離されたデータセンター群を利用して、データセンター単位の障害から保護する仕組みはどれですか？',
    options: ['可用性ゾーン（Availability Zones）', 'リソースグループ（Resource Groups）', '管理グループ（Management Groups）', '仮想ネットワーク（VNet）'],
    answerIndex: 0,
    explanation: '可用性ゾーンは、1つのAzureリージョン内に物理的に独立した複数のデータセンター（最低3ゾーン）を配置し、データセンター障害時の高可用性を実現します。',
    tip: 'データセンター障害対策＝可用性ゾーン。リージョン全体の大規模災害対策＝リージョンペア。'
  },
  {
    id: 'AZ9-014', domain: 'D2', axis: 'compute', subtopic: 'リージョンペア', difficulty: '標準',
    question: 'Azure の「リージョンペア（Region Pairs）」に関する説明として正しいものはどれですか？',
    options: ['ペアとなるリージョンは必ず異なる大陸に配置される', 'Azureの計画メンテナンス更新は、ペアの片方ずつ順次適用されるため同時停止を防げる', '1つのリソースグループは必ず両方のペアリージョンにまたがって作成される', 'ペアリングされたリージョン間ではデータ転送料が常に無料になる'],
    answerIndex: 1,
    explanation: 'リージョンペアは同一ジオグラフィ内で最低300マイル離れた2リージョンを組み合わせ、計画アップデートを順次適用し、障害発生時は一方の復旧を優先します。',
    tip: '同一ジオグラフィ内・約300マイル以上離隔・順次アップデート・ジオ冗長ストレージ（GRS）の複製先。'
  },
  {
    id: 'AZ9-015', domain: 'D2', axis: 'governance', subtopic: 'リソース階層', difficulty: '基礎',
    question: 'Azure の管理階層を「上位（広いスコープ）」から「下位（狭いスコープ）」へ正しく並べたものはどれですか？',
    options: ['サブスクリプション → 管理グループ → リソースグループ → リソース', '管理グループ → サブスクリプション → リソースグループ → リソース', 'リソースグループ → 管理グループ → サブスクリプション → リソース', '管理グループ → リソースグループ → サブスクリプション → リソース'],
    answerIndex: 1,
    explanation: '最上位から「管理グループ → サブスクリプション → リソースグループ → リソース」の4階層で構成され、アクセス権限やポリシーは上位から下位へ継承されます。',
    tip: '「管・サ・リ・リ」（管理グループ→サブスク→リソースグループ→リソース）の順で暗記！'
  },
  {
    id: 'AZ9-016', domain: 'D2', axis: 'compute', subtopic: 'VMSS', difficulty: '標準',
    question: '同一構成の多数の仮想マシンを一元管理し、負荷の増加に応じてVM台数を自動でスケールアウト・負荷分散できるサービスはどれですか？',
    options: ['Azure Virtual Machine Scale Sets（VMSS）', 'Azure Storage Explorer', 'Azure Dedicated Host', 'Azure Key Vault'],
    answerIndex: 0,
    explanation: 'Azure Virtual Machine Scale Sets（VMSS）は、同一構成のVMグループを作成・管理し、需要やスケジュールに応じた自動スケーリングと負荷分散を提供します。',
    tip: '「同一構成のVMを自動で増減＋負荷分散」＝VM Scale Sets（VMSS）。'
  },
  {
    id: 'AZ9-017', domain: 'D2', axis: 'compute', subtopic: 'コンテナ（ACI / AKS）', difficulty: '標準',
    question: '複雑なオーケストレーションやクラスタ管理を行わず、単発のDockerコンテナを最も手軽に素早く実行したい場合に適したPaaSサービスはどれですか？',
    options: ['Azure Kubernetes Service（AKS）', 'Azure Container Instances（ACI）', 'Azure Virtual Desktop（AVD）', 'Azure Bastion'],
    answerIndex: 1,
    explanation: 'ACIはVM管理不要で単一コンテナを数秒で起動できる最速・最簡便なサービスです。大規模な自動デプロイ・スケーリング・オーケストレーションが必要な場合はAKSを使います。',
    tip: '手軽・単発コンテナ＝ACI、大規模オーケストレーション＝AKS。'
  },
  {
    id: 'AZ9-018', domain: 'D2', axis: 'compute', subtopic: 'Azure Functions', difficulty: '標準',
    question: 'Blob Storage に画像ファイルがアップロードされた瞬間にだけ自動でサムネイル生成コードを実行し、待機中のコストを抑えたい場合、最適なサービスはどれですか？',
    options: ['Azure Virtual Machines', 'Azure Functions', 'Azure ExpressRoute', 'Azure Virtual Desktop'],
    answerIndex: 1,
    explanation: 'Azure Functions はイベント駆動のサーバーレスコンピューティングサービスで、Blob追加やHTTPリクエスト等をトリガーにコードを実行できます。',
    tip: 'イベント駆動＋短時間コード実行＋従量課金＝Azure Functions（コード不要のワークフローはLogic Apps）。'
  },
  {
    id: 'AZ9-019', domain: 'D2', axis: 'compute', subtopic: 'Azure Virtual Desktop', difficulty: '基礎',
    question: 'リモートワーカー向けに、マルチセッション対応の Windows 11 デスクトップ環境とアプリをクラウド上で仮想化して安全に配信するサービスはどれですか？',
    options: ['Azure App Service', 'Azure Virtual Desktop（AVD）', 'Azure Container Apps', 'Azure DevTest Labs'],
    answerIndex: 1,
    explanation: 'Azure Virtual Desktop（AVD）は、クラウド上で仮想デスクトップとアプリを配信するサービスで、Windows 10/11 のマルチセッション機能に対応しています。',
    tip: '仮想デスクトップ配信＋マルチセッションWindows＋BYODセキュリティ＝AVD。'
  },
  {
    id: 'AZ9-020', domain: 'D2', axis: 'network', subtopic: 'VNet ピアリング', difficulty: '標準',
    question: '2つの Azure 仮想ネットワーク（VNet）同士を Microsoft のバックボーンネットワーク経由で直接接続し、パブリックインターネットを経由せず低遅延で通信させる機能はどれですか？',
    options: ['VNet ピアリング（VNet Peering）', 'Azure CDN', 'パブリックIPマスカレード', 'Azure DNS ゾーン転送'],
    answerIndex: 0,
    explanation: 'VNet ピアリングを使うと、同一リージョンまたは異なるリージョン間（グローバルVNetピアリング）のVNet同士をMicrosoftのプライベートバックボーン経由で直接接続できます。',
    tip: 'VNet同士のプライベート直接接続＝VNetピアリング（パブリックインターネット不使用）。'
  },
  {
    id: 'AZ9-021', domain: 'D2', axis: 'network', subtopic: 'VPN Gateway vs ExpressRoute', difficulty: '標準',
    question: 'オンプレミスデータセンターと Azure を接続する際、パブリックインターネットを一切経由せず、通信事業者の専用プライベート回線で高帯域・低遅延接続を実現するサービスはどれですか？',
    options: ['Azure VPN Gateway', 'Azure ExpressRoute', 'Azure Bastion', 'Azure Application Gateway'],
    answerIndex: 1,
    explanation: 'VPN Gatewayはパブリックインターネット上に暗号化トンネルを張るのに対し、Azure ExpressRouteは接続プロバイダー経由の専用プライベート回線でAzureに接続します。',
    tip: 'インターネット経由の暗号化＝VPN Gateway、専用線（インターネット非経由）＝ExpressRoute。'
  },
  {
    id: 'AZ9-022', domain: 'D2', axis: 'network', subtopic: 'Azure DNS / NSG', difficulty: '基礎',
    question: 'Azure 仮想ネットワーク内のサブネットやネットワークインターフェイス（NIC）に対して、IPアドレス・ポート・プロトコル単位でインバウンド／アウトバウンド通信を許可または拒否する機能はどれですか？',
    options: ['Azure DNS', 'ネットワークセキュリティグループ（NSG）', 'Azure Traffic Manager', 'Azure Private Link'],
    answerIndex: 1,
    explanation: 'NSG（Network Security Group）は、VNet内のリソースとの送受信トラフィックを送信元/宛先IP・ポート・プロトコルに基づくルールでフィルタリングします。',
    tip: 'ドメイン名解決＝Azure DNS、ポート/IPフィルタリング＝NSG。'
  },
  {
    id: 'AZ9-023', domain: 'D2', axis: 'storage', subtopic: 'Blob アクセス層', difficulty: '標準',
    question: 'Azure Blob Storage のアクセス層のうち、ストレージ保管コストが最も安価ですがオフライン扱いとなり、データ読み取り前に「再水和（Rehydration）」プロセス（数時間かかる場合あり）が必要な層はどれですか？',
    options: ['ホット（Hot）層', 'クール（Cool）層', 'コールド（Cold）層', 'アーカイブ（Archive）層'],
    answerIndex: 3,
    explanation: 'Archive層は最低180日間の長期保存向けで保管単価が最安ですが、オフライン状態のため読み取るにはHot/Cool/Cold層への再水和（Rehydration）が必要です。',
    tip: 'Hot（頻繁）→ Cool（30日〜）→ Cold（90日〜）→ Archive（180日〜・オフライン・再水和必須）。'
  },
  {
    id: 'AZ9-024', domain: 'D2', axis: 'storage', subtopic: 'ストレージ冗長性', difficulty: '応用',
    question: 'Azure Storage の冗長性オプションのうち、プライマリリージョン内の単一データセンターに3コピーを保持する最も低コストな構成（LRS）と比較し、リージョン全体の大規模災害にも耐えられるようセカンダリリージョンへ非同期複製する構成はどれですか？',
    options: ['LRS（ローカル冗長ストレージ）', 'ZRS（ゾーン冗長ストレージ）', 'GRS（geo冗長ストレージ）', '単一ディスクスナップショット'],
    answerIndex: 2,
    explanation: 'GRSはプライマリリージョンに3コピー（LRS）を作成した上で、ペアのセカンダリリージョンへさらに3コピーを非同期レプリケーション（計6コピー）します。読み取りアクセスも必要な場合はRA-GRSを選びます。',
    tip: 'LRS＝1DC×3、ZRS＝3AZ×3、GRS＝2リージョン計6コピー、RA-GRS＝セカンダリ読取可。'
  },
  {
    id: 'AZ9-025', domain: 'D2', axis: 'storage', subtopic: 'データ移行ツール', difficulty: '標準',
    question: 'ネットワーク帯域が限られた環境から、40TBを超える膨大なオンプレミスデータを Azure Storage へ物理デバイスを配送して安全に移行したい場合、最適なサービスはどれですか？',
    options: ['AzCopy', 'Azure Data Box', 'Azure File Sync', 'Azure Storage Explorer'],
    answerIndex: 1,
    explanation: 'Azure Data BoxはMicrosoftから堅牢な物理ストレージ機器の送付を受け、データをコピーして返送することで大容量（最大80TB〜）をオフライン移行するサービスです。',
    tip: 'CLI高速転送＝AzCopy、GUIツール＝Storage Explorer、オンプレキャッシュ同期＝File Sync、物理配送＝Data Box。'
  },
  {
    id: 'AZ9-026', domain: 'D2', axis: 'security', subtopic: 'Microsoft Entra ID', difficulty: '基礎',
    question: 'シングルサインオン（SSO）、多要素認証（MFA）、アプリケーション管理などのクラウドID・アクセス管理を提供する Azure の中核サービスはどれですか？',
    options: ['Microsoft Entra ID（旧 Azure Active Directory）', 'Azure Key Vault', 'Azure Monitor', 'Azure Bastion'],
    answerIndex: 0,
    explanation: 'Microsoft Entra ID（旧 Azure AD）は、ユーザー認証・SSO・MFA・デバイス管理・条件付きアクセスを提供するクラウドベースのIDおよびアクセス管理（IAM）サービスです。',
    tip: '最新試験では「Azure Active Directory」は「Microsoft Entra ID」と表記されます。'
  },
  {
    id: 'AZ9-027', domain: 'D2', axis: 'security', subtopic: 'ゼロトラストと条件付きアクセス', difficulty: '標準',
    question: 'ゼロトラスト（Zero Trust）セキュリティモデルの3つの基本原則として正しい組み合わせはどれですか？',
    options: ['境界防衛・社内信頼・パスワード固定', '明示的な検証・最小特権アクセス・侵害の想定', '常時VPN接続・ローカル管理・手動パッチ', '匿名アクセス・全権限付与・事後監視'],
    answerIndex: 1,
    explanation: 'ゼロトラストは「明示的に検証する（Verify explicitly）」「最小特権アクセスを使う（Use least privilege access）」「侵害を想定する（Assume breach）」の3原則に基づきます。',
    tip: '「明示的検証・最小特権・侵害の想定」— 条件付きアクセス（Conditional Access）で実践されます。'
  },
  {
    id: 'AZ9-028', domain: 'D2', axis: 'security', subtopic: 'RBAC と多層防御', difficulty: '標準',
    question: '特定の開発者に対して「特定のリソースグループ内の仮想マシンのみ起動・停止でき、削除や課金情報の閲覧はできない」ように細かな権限を割り当てる仕組みはどれですか？',
    options: ['Azure Policy', 'Azure ロールベースのアクセス制御（RBAC）', 'Azure Service Health', 'リソースタグ'],
    answerIndex: 1,
    explanation: 'Azure RBAC は「誰が（セキュリティプリンシパル）」「何をできるか（ロール定義）」「どの範囲で（スコープ）」を組み合わせて最小特権アクセスを実現します。',
    tip: 'ユーザーへのアクセス権付与＝RBAC、リソース構成のルール強制＝Azure Policy。よくひっかけで対比されます！'
  },
  {
    id: 'AZ9-029', domain: 'D2', axis: 'security', subtopic: 'Defender / Sentinel / Key Vault', difficulty: '応用',
    question: 'クラウドおよびオンプレミス全体のセキュリティログを収集・相関分析し、脅威の検出と自動対応を行うクラウドネイティブの SIEM / SOAR ソリューションはどれですか？',
    options: ['Microsoft Defender for Cloud', 'Microsoft Sentinel', 'Azure Key Vault', 'Azure DDoS Protection'],
    answerIndex: 1,
    explanation: 'Microsoft SentinelはクラウドネイティブなSIEM/SOARサービスです。Defender for Cloudはセキュリティ態勢管理（CSPM）とワークロード保護、Key Vaultはシークレット・鍵・証明書の安全管理を担います。',
    tip: 'SIEM/SOAR（ログ統合分析・自動対応）＝Sentinel、セキュリティスコア/CSPM＝Defender for Cloud、秘密鍵保管＝Key Vault。'
  },

  // --- DOMAIN 3: AZURE MANAGEMENT & GOVERNANCE (13) ---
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
  }
];

const TARGETED_TIPS: Record<string, string> = {
  '責任共有モデル': '「データ・デバイス・IDは常に顧客」。OSパッチ適用はIaaS＝顧客、PaaS＝Microsoftの境界線を整理しましょう。',
  'ストレージ冗長性': 'LRS(1DC・3コピー) / ZRS(3AZ・3コピー) / GRS(2リージョン・6コピー) / RA-GRS(セカンダリ読取可)を表で暗記すると得点源になります。',
  'Blob アクセス層': 'Hot / Cool(30日) / Cold(90日) / Archive(180日・オフライン・再水和必須)の最低保管日数とコスト差をセットで覚えましょう。',
  'リソースタグ': 'RBACやPolicyは継承されますが「リソースタグはリソースグループから自動継承されない」のがAZ-900最頻出ひっかけです。',
  'RBAC と多層防御': '「誰に何を許可するか」＝RBAC、「リソース作成時のルール・制限」＝Azure Policy。役割の違いを明確に区別しましょう。',
  'VPN Gateway vs ExpressRoute': 'インターネット経由の暗号化トンネル＝VPN Gateway、通信事業者の専用線＝ExpressRoute。キーワード「専用線/パブリック非経由」に注目。',
  'Azure Service Health': '世界全体＝Azure Status、自分の利用リージョン障害＝Service Health、特定VM単体の正常性＝Resource Healthの3層を整理しましょう。',
  'Defender / Sentinel / Key Vault': 'SIEM/SOARログ分析＝Sentinel、セキュリティスコア/CSPM＝Defender for Cloud、秘密鍵/証明書管理＝Key Vaultです。'
};

export function getTargetedAdvice(subtopic: string): string {
  return (
    TARGETED_TIPS[subtopic] ||
    `「${subtopic}」の公式定義と類似Azureサービスとの違いをメモ欄に整理し、反復演習で定着させましょう。`
  );
}
