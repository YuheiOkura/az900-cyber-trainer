import type { Question } from '../types/index';

/**
 * Domain 2: Azure アーキテクチャとサービス (35–40%) — 48 Questions
 * Covers: Regions, Availability Zones, Region Pairs, Sovereign Regions, Resource Groups, Subscriptions, Management Groups,
 * Compute (VM, VMSS, Availability Sets, App Service, ACI, AKS, Container Apps, Functions, AVD),
 * Networking (VNet, Subnets, Peering, Public/Private IP, VPN Gateway, ExpressRoute, Bastion, NSG, Firewall, Load Balancers, DNS, Private Link, CDN),
 * Storage (Blob, Files, Queue, Table, Tiers, Redundancy LRS/ZRS/GRS/GZRS, AzCopy, Storage Explorer, File Sync, Migrate, Data Box),
 * Identity, Access & Security (Entra ID, AuthN/AuthZ, B2B/B2C, SSO, MFA, Passwordless, Conditional Access, RBAC, Zero Trust, Defense-in-Depth, Defender for Cloud, Sentinel, Key Vault, DDoS).
 */
export const QUESTIONS_D2: Question[] = [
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
    explanation: 'リージョンペアは原則として同一ジオグラフィ内（Brazil South等の例外を除く）で可能な限り300マイル以上離れた2リージョンを組み合わせ、計画メンテナンス更新を片方ずつ順次適用し、広域障害発生時は一方の復旧を優先します。',
    tip: '原則同一ジオグラフィ内・約300マイル以上離隔・順次アップデート・広域障害時の優先復旧。'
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

  // --- NEW DOMAIN 2 QUESTIONS (AZ9-063 .. AZ9-093) ---
  {
    id: 'AZ9-063', type: 'yes_no', domain: 'D2', axis: 'governance', subtopic: 'リソースグループ', difficulty: '基礎',
    question: 'Azure のリソースグループ（Resource Group）に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      '1つの Azure リソース（例：1台のVM）を、同時に2つの異なるリソースグループへ所属させることができる。',
      '東日本（Japan East）に作成したリソースグループの中に、米国東部（East US）の仮想マシンを含めることができる。',
      'リソースグループを削除すると、そのリソースグループ内に含まれるすべてのリソースも一緒に削除される。'
    ],
    statementAnswers: [false, true, true],
    explanation: '重要ルール：①1つのリソースが所属できるリソースグループは「必ず1つだけ」です（入れ子も不可）。②リソースグループ自体のリージョンと異なるリージョンのリソースを格納できます。③RGを削除すると配下リソースも一括削除されます。',
    tip: '「1リソース＝1RGのみ」「RG内に別リージョンのリソース配置OK」「RGの入れ子NG」はAZ-900最頻出3原則！'
  },
  {
    id: 'AZ9-064', domain: 'D2', axis: 'compute', subtopic: 'ソブリンリージョン', difficulty: '標準',
    question: '米国連邦政府機関や特定の厳格な法規制要件に対応するため、一般のグローバル Azure とは物理的・論理的に隔離された専用クラウド環境（Azure Government や Azure China 21Vianet など）を何と呼びますか？',
    options: ['ソブリンリージョン（Sovereign Regions）', 'エッジゾーン', 'プライベートサブネット', 'ローカル冗長ゾーン'],
    answerIndex: 0,
    explanation: 'ソブリンリージョンは法令・データ主権要件を満たすために通常のAzureクラウドから分離された特別なリージョン群です（米国政府向けのAzure Government、中国で21Vianetが運営するAzure China）。',
    tip: '米国政府向け（Azure Government）や中国向け（21Vianet運営）＝ソブリンリージョン。'
  },
  {
    id: 'AZ9-065', domain: 'D2', axis: 'compute', subtopic: '可用性セット', difficulty: '応用',
    question: '同一データセンター内で複数VMの可用性を高める「可用性セット（Availability Sets）」において、共通の電源や物理ネットワークスイッチを共有するラック単位のグループを何と呼びますか？',
    options: ['障害ドメイン（Fault Domain）', '更新ドメイン（Update Domain）', '管理グループ', 'サブネット'],
    answerIndex: 0,
    explanation: '可用性セットは、物理ラック・電源・スイッチ障害の影響を分散する「障害ドメイン（FD: 最大3）」と、計画メンテナンス再起動のタイミングをずらす「更新ドメイン（UD: 最大20）」で構成されます。',
    tip: 'ラック/電源のハード障害分離＝障害ドメイン（FD）、計画メンテ再起動の分散＝更新ドメイン（UD）。DC丸ごと分離＝可用性ゾーン（AZ）。'
  },
  {
    id: 'AZ9-066', type: 'multi', domain: 'D2', axis: 'compute', subtopic: 'コンテナ（ACI / AKS / ACA）', difficulty: '標準',
    question: 'Azure 上でコンテナ化されたマイクロサービスやアプリケーションを稼働させるために利用できるサービスを【2つ】選択してください。',
    options: [
      'Azure Container Apps（サーバーレスベースのマイクロサービス向けコンテナ環境）',
      'Azure Kubernetes Service（AKS：フルマネージド Kubernetes オーケストレーション）',
      'Azure Queue Storage',
      'Azure Traffic Manager'
    ],
    answerIndices: [0, 1],
    explanation: 'Azureの主要コンテナ実行サービスには ACI（単発コンテナ）、Azure Container Apps（Kubernetes複雑さを隠蔽したマイクロサービス/イベント駆動スケール）、AKS（本格Kubernetes管理）などがあります。',
    tip: '単発＝ACI、マイクロサービス手軽スケール＝Container Apps、本格K8s管理＝AKS（App Serviceもコンテナ対応）。'
  },
  {
    id: 'AZ9-067', domain: 'D2', axis: 'compute', subtopic: 'Azure Dedicated Host', difficulty: '標準',
    question: 'コンプライアンスやライセンス要件により、物理サーバーを他社の顧客と一切共有せず、自社専用の物理サーバー上で Azure 仮想マシンを実行したい場合に選択すべきサービスはどれですか？',
    options: ['Azure Dedicated Host（専用ホスト）', 'Azure Spot VM', 'Azure Container Instances', 'Azure Functions'],
    answerIndex: 0,
    explanation: 'Azure Dedicated Hostは、1つの組織専用の物理サーバーをプロビジョニングし、ハードウェアレベルの分離とホスト単位のメンテナンス制御を提供します。',
    tip: '「物理サーバーを他社と共有しない（ハードウェア分離）」＝Azure Dedicated Host。'
  },
  {
    id: 'AZ9-068', domain: 'D2', axis: 'compute', subtopic: 'Azure App Service', difficulty: '基礎',
    question: '.NET、Java、Node.js、Python などで構築した Web アプリや REST API を、自動スケーリング・カスタムドメイン・CI/CD 統合付きのフルマネージド PaaS としてホストするサービスはどれですか？',
    options: ['Azure App Service', 'Azure Bastion', 'Azure File Sync', 'Azure DNS'],
    answerIndex: 0,
    explanation: 'Azure App Service は、Web アプリ、モバイルバックエンド、RESTful API をOS管理不要でホスティングできる代表的な HTTP ベースの PaaS サービスです。',
    tip: 'WebアプリやREST APIのフルマネージドホスティング＝Azure App Service。'
  },
  {
    id: 'AZ9-069', domain: 'D2', axis: 'network', subtopic: 'Azure Bastion', difficulty: '標準',
    question: '仮想マシンにパブリック IP アドレスを付与することなく、Azure Portal（ブラウザー）から TLS（ポート443）経由で安全に直接 RDP / SSH 接続できるフルマネージドサービスはどれですか？',
    options: ['Azure Bastion', 'Azure CDN', 'Azure ExpressRoute', 'Azure Queue Storage'],
    answerIndex: 0,
    explanation: 'Azure Bastion を VNet 内にデプロイすると、VM の RDP（3389）や SSH（22）ポートをインターネットに公開せず、Portal 上から安全にリモート接続してポートスキャン攻撃を防げます。',
    tip: '「パブリックIP不要＋ブラウザから安全にRDP/SSH接続」＝Azure Bastion（踏み台サービス）。'
  },
  {
    id: 'AZ9-070', type: 'yes_no', domain: 'D2', axis: 'network', subtopic: 'VPN Gateway vs ExpressRoute', difficulty: '標準',
    question: 'ハイブリッド接続サービス（VPN Gateway と ExpressRoute）に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'ポイント対サイト（P2S）VPN は、在宅勤務者の個別PCから Azure VNet へ暗号化接続する用途に適している。',
      'サイト対サイト（S2S）VPN は、オンプレミス拠点のVPNデバイスと Azure VNet をインターネット経由の IPsec/IKE トンネルで接続する。',
      'Azure ExpressRoute の通信はパブリックインターネット上を通過するため、通信帯域や遅延は一般回線の混雑に大きく左右される。'
    ],
    statementAnswers: [true, true, false],
    explanation: '個別端末からはP2S VPN、拠点間はS2S VPN（インターネット上のIPsec暗号化トンネル）を使います。ExpressRouteはパブリックインターネットを経由しない専用閉域網のため、予測可能で安定した高帯域・低遅延が得られます。',
    tip: '個別PC＝P2S VPN、拠点ルーター＝S2S VPN、専用閉域線（インターネット非経由）＝ExpressRoute。'
  },
  {
    id: 'AZ9-071', domain: 'D2', axis: 'network', subtopic: '負荷分散サービス', difficulty: '応用',
    question: 'URL パスベースのルーティング（例：`/images` と `/video` で別サーバーへ振り分け）や SSL オフロード、Web Application Firewall（WAF）機能を備えた OSI 第7層（HTTP/HTTPS）ロードバランサーはどれですか？',
    options: ['Azure Load Balancer', 'Azure Application Gateway', 'Azure Bastion', 'VNet ピアリング'],
    answerIndex: 1,
    explanation: 'Azure Load Balancerは第4層（TCP/UDP）の高速負荷分散、Azure Application Gatewayはリージョン内の第7層（HTTP/HTTPS・URLルーティング・WAF対応）負荷分散を担います。',
    tip: 'L4(TCP/UDP)＝Load Balancer、L7(HTTP/WAF)＝Application Gateway、DNSグローバル分散＝Traffic Manager、グローバルL7/CDN統合＝Front Door。'
  },
  {
    id: 'AZ9-072', domain: 'D2', axis: 'network', subtopic: 'Azure Private Link', difficulty: '応用',
    question: 'Azure Storage や Azure SQL Database などの PaaS サービスに対して、VNet 内の「プライベート IP アドレス」経由で安全にアクセスさせ、パブリックインターネットからの経路を遮断できる機能はどれですか？',
    options: ['Azure Private Link（プライベート エンドポイント）', 'パブリック IP プレフィックス', 'Azure Content Delivery Network（CDN）', 'Azure Traffic Manager'],
    answerIndex: 0,
    explanation: 'Azure Private Link（Private Endpoint）を使うと、Azure PaaS サービスを自分の VNet 内のプライベート IP にマッピングし、通信を完全に Microsoft バックボーン網内に閉じ込めることができます。',
    tip: '「PaaSサービスへVNetのプライベートIPで閉域アクセス」＝Azure Private Link（Private Endpoint）。'
  },
  {
    id: 'AZ9-073', domain: 'D2', axis: 'network', subtopic: 'Azure CDN', difficulty: '基礎',
    question: '世界中のエッジサーバー（POP）に画像・動画・静的Webコンテンツをキャッシュし、エンドユーザーに最も近い拠点から高速・低遅延で配信するサービスはどれですか？',
    options: ['Azure Content Delivery Network（CDN）', 'Azure File Sync', 'Azure Key Vault', 'Azure VPN Gateway'],
    answerIndex: 0,
    explanation: 'Azure CDN（および Azure Front Door の CDN 機能）は、世界各地のポイントオブプレゼンス（POP）にコンテンツをキャッシュしてユーザーの待機時間（レイテンシ）を短縮します。',
    tip: '静的コンテンツのエッジキャッシュ＋世界中への低遅延配信＝Azure CDN。'
  },
  {
    id: 'AZ9-074', type: 'multi', domain: 'D2', axis: 'storage', subtopic: 'Azure Storage サービス種別', difficulty: '基礎',
    question: '単一の「Azure ストレージ アカウント」内で提供される4つのコアデータサービスのうち、正しい組み合わせに該当するものを【2つ】選択してください。',
    options: [
      'Azure Blobs（テキストやバイナリの大容量オブジェクトストレージ）および Azure Files（SMB/NFS 共有ファイルストレージ）',
      'Azure Queues（アプリ間の非同期メッセージキュー）および Azure Tables（スキーマレス NoSQL キー/属性ストア）',
      'Microsoft Defender for Cloud および Microsoft Sentinel',
      'Azure Virtual Network および Azure ExpressRoute'
    ],
    answerIndices: [0, 1],
    explanation: 'Azure Storage Accountの4大サービスは「Blob（オブジェクト）」「Files（SMB/NFSファイル共有）」「Queues（非同期メッセージング）」「Tables（NoSQLキー・バリュー）」です（加えてVM用のManaged Disksがあります）。',
    tip: 'ストレージ4兄弟：「Blob（大容量ファイル）・Files（SMB共有フォルダ）・Queue（非同期メッセージ）・Table（NoSQL表）」。'
  },
  {
    id: 'AZ9-075', domain: 'D2', axis: 'storage', subtopic: 'Azure Files / File Sync', difficulty: '標準',
    question: 'オンプレミスの Windows Server を Azure Files の高速ローカルキャッシュとして機能させ、よく使うファイルだけを拠点サーバーに残して残りをクラウドへ階層化（クラウド階層化）できるサービスはどれですか？',
    options: ['Azure File Sync', 'AzCopy', 'Azure Data Box', 'Azure Queue Storage'],
    answerIndex: 0,
    explanation: 'Azure File Sync は、オンプレミスの Windows ファイルサーバーと Azure Files 共有を双方向同期し、頻繁にアクセスするファイルのみをローカルにキャッシュできます。',
    tip: '「オンプレミス Windows Server と Azure Files の同期・キャッシュ」＝Azure File Sync。'
  },
  {
    id: 'AZ9-076', type: 'yes_no', domain: 'D2', axis: 'storage', subtopic: 'ストレージ冗長性', difficulty: '応用',
    question: 'Azure Storage の冗長性オプション（LRS / ZRS / GRS / GZRS）に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'ZRS（ゾーン冗長ストレージ）は、プライマリリージョン内の3つの可用性ゾーンにまたがってデータを同期的にコピーする。',
      'GZRS（geoゾーン冗長ストレージ）は、可用性ゾーン障害とリージョン全体の大規模災害の両方に対する保護を提供する。',
      '標準の GRS（読み取りアクセスなしの geo冗長ストレージ）では、障害によるフェールオーバー発生前でも常にセカンダリリージョンからデータを直接読み取れる。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'ZRSは3つのAZへ同期複製、GZRSはZRS＋ペアリージョンへの非同期複製で最高レベルの耐久性を誇ります。標準のGRSはフェールオーバーするまでセカンダリを読めません（常時セカンダリ読取が必要な場合は RA-GRS / RA-GZRS を選択します）。',
    tip: 'フェールオーバー前からセカンダリを読めるのは「RA-」（Read-Access：RA-GRS / RA-GZRS）が付くものだけ！'
  },
  {
    id: 'AZ9-077', domain: 'D2', axis: 'storage', subtopic: 'データ移行ツール', difficulty: '標準',
    question: 'オンプレミスの VMware VM、Hyper-V VM、物理サーバー、データベースのインベントリ検出・性能評価・移行を統合的に支援する「クラウド移行ハブ」サービスはどれですか？',
    options: ['Azure Migrate', 'Azure Storage Explorer', 'Azure Advisor', 'Azure Bastion'],
    answerIndex: 0,
    explanation: 'Azure Migrate はオンプレミス環境のアセスメント（移行適性やコスト試算）から実際のサーバー・DB移行ツールまでを一元提供する統合移行プラットフォームです。',
    tip: '大容量ディスク配送＝Data Box、コマンド転送＝AzCopy、オンプレサーバーやDBの移行アセスメント＆実行ハブ＝Azure Migrate！'
  },
  {
    id: 'AZ9-078', domain: 'D2', axis: 'storage', subtopic: 'データ移行ツール', difficulty: '基礎',
    question: 'Windows・macOS・Linux で動作する無料のスタンドアロン GUI アプリケーションで、Azure Blob、Files、Queues、Tables のデータを視覚的に閲覧・アップロード・ダウンロードできるツールはどれですか？',
    options: ['Azure Storage Explorer', 'AzCopy', 'Azure Data Box', 'Azure Arc'],
    answerIndex: 0,
    explanation: 'Azure Storage Explorer は GUI（グラフィカル画面）でストレージアカウントの中身をエクスプローラーのように操作できるデスクトップアプリです。CLIコマンドツールは AzCopy です。',
    tip: 'GUIデスクトップアプリ＝Azure Storage Explorer、コマンドライン高速コピー＝AzCopy。'
  },
  {
    id: 'AZ9-079', type: 'yes_no', domain: 'D2', axis: 'security', subtopic: '認証と認可', difficulty: '基礎',
    question: 'ID管理における「認証（Authentication）」と「認可（Authorization）」に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      '認証（Authentication）とは、アクセスしようとしているユーザーやサービスが「本当に本人であるか」を確認するプロセスである。',
      '認可（Authorization）とは、認証されたユーザーに対して「どのリソースにどのレベルの操作が許可されているか」を決定するプロセスである。',
      '多要素認証（MFA）でのワンタイムコード確認は、認証ではなく認可（Authorization）のプロセスに該当する。'
    ],
    statementAnswers: [true, true, false],
    explanation: '本人確認（パスワードやMFA、生体認証）はすべて「認証（AuthN）」です。本人確認後に「どのデータを閲覧・削除してよいか」を制御する（RBACなど）のが「認可（AuthZ）」です。',
    tip: 'あなたは誰？（ログイン・MFA）＝認証（AuthN）、何をしていい？（RBAC権限）＝認可（AuthZ）。'
  },
  {
    id: 'AZ9-080', type: 'multi', domain: 'D2', axis: 'security', subtopic: 'パスワードレス認証とMFA', difficulty: '標準',
    question: 'Microsoft Entra ID がサポートする「パスワードレス認証」の手段として正しいものを【2つ】選択してください。',
    options: [
      'Windows Hello for Business（顔認証・指紋・PIN）',
      'FIDO2 セキュリティキー（物理USBキー等）または Microsoft Authenticator アプリによるパスワードレスサインイン',
      '90日ごとの複雑なパスワード文字列の定期変更',
      '共有テキストファイルに保存した固定パスフレーズ'
    ],
    answerIndices: [0, 1],
    explanation: 'Microsoftの推奨するパスワードレス認証は「Windows Hello for Business」「Microsoft Authenticator アプリ」「FIDO2 セキュリティキー」の3つです。パスワード自体をなくすことでフィッシング耐性が大幅に向上します。',
    tip: 'パスワードレス3本柱：「Windows Hello」「Microsoft Authenticator」「FIDO2 セキュリティキー」。'
  },
  {
    id: 'AZ9-081', domain: 'D2', axis: 'security', subtopic: 'Microsoft Entra External ID', difficulty: '標準',
    question: '取引先パートナー企業の社員を「ゲストユーザー」として自社の Microsoft Entra テナントに招待し、既存のアカウントのまま社内共同プロジェクト資料へ安全にアクセスさせる仕組みはどれですか？',
    options: ['B2B（Business-to-Business）コラボレーション', 'B2C（消費者向けID管理）', '匿名パブリック共有', 'Azure Dedicated Host'],
    answerIndex: 0,
    explanation: '外部のパートナー企業や協力会社のユーザーをゲスト招待して共同作業する機能は Microsoft Entra External ID の B2B コラボレーションです（一般消費者向けアプリの会員登録・SNSログイン基盤は B2C / 顧客向け外部ID）。',
    tip: '取引先・協力会社のゲスト招待＝B2B、一般消費者向けEC/アプリの顧客ログイン＝B2C。'
  },
  {
    id: 'AZ9-082', domain: 'D2', axis: 'security', subtopic: 'ゼロトラストと条件付きアクセス', difficulty: '標準',
    question: '「社外ネットワークからのアクセス時、またはサインインリスクが高いと判定された場合のみ、自動的に多要素認証（MFA）を要求し、準拠していない端末からはブロックする」といった If-Then 形式のアクセス制御を行う Microsoft Entra ID の機能はどれですか？',
    options: ['条件付きアクセス（Conditional Access）', 'リソースロック', 'Azure DNS', 'VNet ピアリング'],
    answerIndex: 0,
    explanation: '条件付きアクセスは、ユーザー属性・場所（IP）・デバイス準拠状態・アプリ・リスクレベルなどの「シグナル」をもとに、「アクセス許可／MFA要求／ブロック」を自動判定するゼロトラストの中核機能です。',
    tip: '「場所・端末・リスクのシグナルに応じてMFA要求やブロックを自動判定」＝条件付きアクセス！'
  },
  {
    id: 'AZ9-083', domain: 'D2', axis: 'security', subtopic: 'RBAC と多層防御', difficulty: '応用',
    question: '多層防御（Defense in Depth）の7つのレイヤーにおいて、最も外側の「物理セキュリティ」から順に進み、一番内側（最終的に守るべき中心）に位置するレイヤーはどれですか？',
    options: ['境界（Perimeter）', 'ネットワーク（Network）', 'アプリケーション（Application）', 'データ（Data）'],
    answerIndex: 3,
    explanation: '多層防御は外側から「物理 → IDとアクセス → 境界 → ネットワーク → コンピューティング → アプリケーション → データ」の7層で構成され、最も内側の中心にある守るべき対象が「データ」です。',
    tip: '多層防御7層（外→内）：物理 → ID/アクセス → 境界(DDoS/FW) → NW(NSG) → コンピュート(VM) → アプリ → データ（最深部）！'
  },
  {
    id: 'AZ9-084', domain: 'D2', axis: 'security', subtopic: 'Azure Key Vault', difficulty: '基礎',
    question: 'API キー、データベース接続文字列（パスワード）、暗号化キー、SSL/TLS 証明書をアプリケーションのソースコードに埋め込まず、一元的に安全に保管・アクセス制御するサービスはどれですか？',
    options: ['Azure Key Vault', 'Microsoft Purview', 'Azure Bastion', 'Azure Advisor'],
    answerIndex: 0,
    explanation: 'Azure Key Vault はシークレット（パスワードやAPIキー）、暗号化キー、証明書をハードウェアセキュリティモジュール（HSM）等で保護しながら安全に一元管理するサービスです。',
    tip: 'シークレット・暗号鍵・証明書の金庫＝Azure Key Vault。'
  },
  {
    id: 'AZ9-085', domain: 'D2', axis: 'security', subtopic: 'Defender for Cloud', difficulty: '標準',
    question: 'Azure やマルチクラウド環境のセキュリティ構成を継続的に評価し、「セキュア スコア（Secure Score）」の算出や脆弱性改善の推奨事項と脅威保護（CWPP/CSPM）を提供するサービスはどれですか？',
    options: ['Microsoft Defender for Cloud', 'Azure Service Health', 'Azure Cost Management', 'Azure Storage Explorer'],
    answerIndex: 0,
    explanation: 'Microsoft Defender for Cloud はクラウドのセキュリティ態勢管理（CSPM：セキュアスコアによる可視化と推奨事項）およびクラウドワークロード保護（CWPP：サーバー・DB・コンテナへの脅威検出）を提供します。',
    tip: '「セキュアスコア（Secure Score）」とセキュリティ態勢評価＝Microsoft Defender for Cloud！'
  },
  {
    id: 'AZ9-086', domain: 'D2', axis: 'security', subtopic: 'Azure DDoS Protection', difficulty: '標準',
    question: '大量の不正トラフィックを送りつけて Web サービスを停止させようとする「分散型サービス拒否攻撃」を検出し、正常なユーザー通信を維持したまま攻撃トラフィックを自動緩和するサービスはどれですか？',
    options: ['Azure DDoS Protection', 'Azure File Sync', 'Azure Backup', 'Azure Migrate'],
    answerIndex: 0,
    explanation: 'Azure DDoS Protection は多層防御の「境界（Perimeter）」レイヤーに位置し、大量トラフィックによるサービス妨害（DDoS）攻撃を自動検出・軽減してアプリケーションの可用性を守ります。',
    tip: '境界（Perimeter）レイヤーでの大量トラフィック攻撃防御＝Azure DDoS Protection（とAzure Firewall）。'
  },
  {
    id: 'AZ9-087', type: 'multi', domain: 'D2', axis: 'security', subtopic: 'RBAC 組み込みロール', difficulty: '標準',
    question: 'Azure RBAC の代表的な基本組み込みロールに関する説明として正しいものを【2つ】選択してください。',
    options: [
      '所有者（Owner）：リソースのすべての管理に加え、他のユーザーへRBACロール（権限）を割り当てることができる',
      '共同作成者（Contributor）：リソースの作成・変更・削除ができるが、原則として他者へのアクセス権付与はできない',
      '閲覧者（Reader）：リソースの作成と削除のみ可能で、設定の閲覧はできない',
      '閲覧者（Reader）：課金プランを自由に変更し、すべてのVMを強制削除できる'
    ],
    answerIndices: [0, 1],
    explanation: 'RBACの基本3ロール：①Owner（全操作＋権限付与OK）、②Contributor（全リソース操作OK・他者への権限付与NG）、③Reader（読み取り専用・変更不可）。この違いは試験で頻繁に問われます。',
    tip: 'Owner と Contributor の決定的な差は「他のユーザーにアクセス権を付与できるかどうか」！'
  },
  {
    id: 'AZ9-088', domain: 'D2', axis: 'security', subtopic: 'Microsoft Entra ID', difficulty: '標準',
    question: 'オンプレミスの Active Directory（Windows Server AD）のユーザーアカウントとグループをクラウドの Microsoft Entra ID と同期し、社内と同じIDでクラウドにもシングルサインオン（ハイブリッドID）できるようにするツールはどれですか？',
    options: ['Microsoft Entra Connect（または Cloud Sync）', 'Azure File Sync', 'AzCopy', 'Azure Bastion'],
    answerIndex: 0,
    explanation: 'Microsoft Entra Connect（および軽量エージェント型の Entra Cloud Sync）は、オンプレミスADとMicrosoft Entra IDを同期してハイブリッドID環境とシングルサインオンを実現します。',
    tip: 'オンプレADとEntra IDのID同期＝Microsoft Entra Connect / Cloud Sync（ファイル同期はAzure File Sync）。'
  },
  {
    id: 'AZ9-089', type: 'yes_no', domain: 'D2', axis: 'governance', subtopic: 'サブスクリプションと管理グループ', difficulty: '標準',
    question: 'Azure のサブスクリプションと管理グループに関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      '1つの Microsoft Entra テナントに対して、部門別や開発・本番環境別に複数の Azure サブスクリプションを紐づけることができる。',
      '管理グループ（Management Group）に割り当てた Azure Policy や RBAC は、配下の複数サブスクリプションへ継承される。',
      '1つの Azure サブスクリプションを、同時に2つの異なる Microsoft Entra テナントで共有して信頼関係を結ぶことができる。'
    ],
    statementAnswers: [true, true, false],
    explanation: '1つのEntraテナントに複数サブスクリプションを紐づけ、管理グループで一括統制できます。一方、「1つのサブスクリプションが信頼できるEntraテナント（ディレクトリ）は同時に1つだけ」という制約があるため3つ目は「いいえ」です。',
    tip: '1テナント：複数サブスク（1対多）！逆に1サブスクが所属できるEntraテナントは常に1つだけです。'
  },
  {
    id: 'AZ9-090', domain: 'D2', axis: 'storage', subtopic: 'Blob アクセス層', difficulty: '標準',
    question: '「作成から30日経過したBlobをホット層からクール層へ移動し、180日経過したらアーカイブ層へ移動、365日経過後に自動削除する」というルールベース運用を実現する Azure Blob Storage の機能はどれですか？',
    options: ['ライフサイクル管理（Lifecycle Management）', 'VNet ピアリング', 'リソースロック', 'Azure Bastion'],
    answerIndex: 0,
    explanation: 'Azure Blob Storage のライフサイクル管理ポリシーを使うと、最終更新日やアクセス日に基づいてアクセス層の自動遷移（Hot→Cool→Cold→Archive）や期限切れデータの自動削除を行え、ストレージコストを最適化できます。',
    tip: '経過日数に応じたアクセス層の自動移動・自動削除＝Blob ライフサイクル管理。'
  },
  {
    id: 'AZ9-091', type: 'multi', domain: 'D2', axis: 'compute', subtopic: 'リージョンと可用性ゾーン', difficulty: '基礎',
    question: 'Azure の「可用性ゾーン（Availability Zones）」に関する記述として正しいものを【2つ】選択してください。',
    options: [
      '可用性ゾーン対応リージョンには、最低3つの物理的に分離されたゾーンが存在する',
      '各ゾーン内のデータセンターは、それぞれ独立した電源、冷却システム、ネットワークを備えている',
      '全世界のすべての Azure リージョンで例外なく可用性ゾーンが提供されている',
      '可用性ゾーン同士は地球の裏側（最低5,000km以上離れた別大陸）に配置される'
    ],
    answerIndices: [0, 1],
    explanation: '可用性ゾーンは「単一リージョン内」にある独立した電源・冷却・NWを持つ最低3つの物理データセンター群で、低遅延の高速ファイバーで接続されています（一部リージョンでは未対応の場合もあります）。',
    tip: '可用性ゾーン＝「1つのリージョン内」「最低3ゾーン」「電源・冷却・NWが独立」。'
  },
  {
    id: 'AZ9-092', domain: 'D2', axis: 'network', subtopic: 'Azure Firewall', difficulty: '標準',
    question: 'ステートフルな通信検査、FQDN（ドメイン名）フィルタリング、脅威インテリジェンスベースの悪意あるIP/ドメイン遮断機能を備えた、クラウドネイティブのマネージドネットワークセキュリティサービスはどれですか？',
    options: ['Azure Firewall', 'Azure DNS', 'Azure Queue Storage', 'Azure Advisor'],
    answerIndex: 0,
    explanation: 'NSGがサブネット/NIC単位の基本的なIP・ポートフィルタであるのに対し、Azure FirewallはVNet境界等で集中管理できる高機能・高可用性のマネージドファイアウォール（FQDN制御・脅威インテリジェンス対応）です。',
    tip: '基本のIP/ポート制御＝NSG、高機能な集中管理型境界ファイアウォール（FQDN/脅威検知）＝Azure Firewall。'
  },
  {
    id: 'AZ9-093', type: 'yes_no', domain: 'D2', axis: 'compute', subtopic: 'コンピューティング選択', difficulty: '標準',
    question: 'Azure コンピューティングサービスの選択に関する以下の各記述について、「はい」または「いいえ」を選択してください。',
    statements: [
      'Azure Virtual Machines では、ゲストOSの選択やカスタムソフトウェアのインストールを顧客が細かく制御できる。',
      'Azure Virtual Machine Scale Sets（VMSS）は、スケジュールやCPU負荷メトリックに応じて最大数千台規模までVMを自動増減できる。',
      'Azure Functions の従量課金プランでは、関数が1回も実行されない待機時間中も常に固定のVM時間料金が課金され続ける。'
    ],
    statementAnswers: [true, true, false],
    explanation: 'VMは高い制御性を持つIaaS、VMSSは同一VM群の自動スケール機能です。Azure Functionsの従量課金（Consumption）プランは関数が実行された時間と実行回数にのみ課金され、待機中は課金されません。',
    tip: 'Functions従量課金プランは「実行されていない待機中はコストゼロ（無料枠もあり）」なのがサーバーレスの魅力です。'
  }
];
