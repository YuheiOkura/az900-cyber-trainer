import type { DomainId, OfficialLearnReference, Question } from '../types/index';

/**
 * HTTP-200-verified official Microsoft Learn (ja-jp) primary-source references
 * for all 120 AZ-900 built-in questions, mapped by question ID overrides and 76 subtopics.
 */

export const AZ900_STUDY_GUIDE_REF: OfficialLearnReference = {
  title: '試験 AZ-900: Microsoft Azure Fundamentals 学習ガイド',
  url: 'https://learn.microsoft.com/ja-jp/credentials/certifications/resources/study-guides/az-900'
};

const DOMAIN_FALLBACK_REFS: Record<DomainId, OfficialLearnReference> = {
  D1: {
    title: 'クラウド コンピューティングについて説明する（AZ-900 公式モジュール）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-cloud-compute/'
  },
  D2: AZ900_STUDY_GUIDE_REF,
  D3: {
    title: 'Azure でのコスト管理について説明する（AZ-900 公式モジュール）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-cost-management-azure/'
  }
};

/**
 * Subtopic-level primary documentation mapping covering all 76 AZ-900 subtopics.
 */
export const SUBTOPIC_REFERENCES: Record<string, OfficialLearnReference> = {
  // === Domain 1: Cloud Concepts ===
  '責任共有モデル': {
    title: 'クラウドにおける共同責任（責任共有モデル）',
    url: 'https://learn.microsoft.com/ja-jp/azure/security/fundamentals/shared-responsibility'
  },
  'クラウドモデル': {
    title: 'クラウド コンピューティングについて説明する（クラウド モデルの定義）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-cloud-compute/'
  },
  'CapEx vs OpEx': {
    title: 'クラウド サービスを使用する利点について説明する（CapEx と OpEx）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-benefits-use-cloud-services/'
  },
  '従量課金モデル': {
    title: 'クラウド コンピューティングについて説明する（従量課金制モデル）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-cloud-compute/'
  },
  'スケーラビリティ': {
    title: 'クラウド サービスを使用する利点（高可用性とスケーラビリティ）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-benefits-use-cloud-services/'
  },
  '高可用性と信頼性': {
    title: 'クラウド サービスを使用する利点（信頼性と予測可能性）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-benefits-use-cloud-services/'
  },
  'クラウドの利点': {
    title: 'クラウド サービスを使用する利点（セキュリティ・ガバナンス・管理性）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-benefits-use-cloud-services/'
  },
  'IaaS / PaaS / SaaS': {
    title: 'クラウド サービスの種類について説明する（IaaS / PaaS / SaaS）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-cloud-service-types/'
  },
  'サーバーレス': {
    title: 'Azure Functions の概要（サーバーレス コンピューティング）',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-functions/functions-overview'
  },

  // === Domain 2: Azure Architecture and Services ===
  '可用性ゾーン': {
    title: '可用性ゾーンとは（Azure の信頼性）',
    url: 'https://learn.microsoft.com/ja-jp/azure/reliability/availability-zones-overview'
  },
  'リージョンと可用性ゾーン': {
    title: '可用性ゾーンと Azure リージョンの概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/reliability/availability-zones-overview'
  },
  'リージョンペア': {
    title: 'Azure リージョンのペアと非ペア リージョン',
    url: 'https://learn.microsoft.com/ja-jp/azure/reliability/regions-paired'
  },
  'ソブリンリージョン': {
    title: 'Azure Government（ソブリン クラウド）の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-government/documentation-government-welcome'
  },
  'リソース階層': {
    title: 'Azure 管理グループとリソース階層の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/governance/management-groups/overview'
  },
  'サブスクリプションと管理グループ': {
    title: 'Azure 管理グループによるサブスクリプションの整理と統制',
    url: 'https://learn.microsoft.com/ja-jp/azure/governance/management-groups/overview'
  },
  'リソースグループ': {
    title: 'Azure Resource Manager とリソース グループの概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/management/overview'
  },
  '可用性セット': {
    title: 'Azure Virtual Machines の可用性セットの概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/virtual-machines/availability-set-overview'
  },
  'VMSS': {
    title: 'Azure Virtual Machine Scale Sets とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/virtual-machine-scale-sets/overview'
  },
  'Azure Dedicated Host': {
    title: 'Azure Dedicated Host（専用物理サーバー）の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/virtual-machines/dedicated-hosts'
  },
  'Azure App Service': {
    title: 'Azure App Service の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/app-service/overview'
  },
  'コンテナ（ACI / AKS）': {
    title: 'Azure Container Instances（ACI）とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/container-instances/container-instances-overview'
  },
  'コンテナ（ACI / AKS / ACA）': {
    title: 'Azure Container Apps の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/container-apps/overview'
  },
  'Azure Functions': {
    title: 'Azure Functions の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-functions/functions-overview'
  },
  'Azure Virtual Desktop': {
    title: 'Azure Virtual Desktop（AVD）とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/virtual-desktop/overview'
  },
  'コンピューティング選択': {
    title: 'Azure コンピューティング サービスを選択するための意思決定ツリー',
    url: 'https://learn.microsoft.com/ja-jp/azure/architecture/guide/technology-choices/compute-decision-tree'
  },
  'VNet ピアリング': {
    title: 'Azure 仮想ネットワーク ピアリング',
    url: 'https://learn.microsoft.com/ja-jp/azure/virtual-network/virtual-network-peering-overview'
  },
  'VPN Gateway vs ExpressRoute': {
    title: 'Azure VPN Gateway とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/vpn-gateway/vpn-gateway-about-vpngateways'
  },
  'Azure Bastion': {
    title: 'Azure Bastion とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/bastion/bastion-overview'
  },
  'Azure DNS / NSG': {
    title: 'ネットワーク セキュリティ グループ（NSG）の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/virtual-network/network-security-groups-overview'
  },
  'Azure Firewall': {
    title: 'Azure Firewall とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/firewall/overview'
  },
  '負荷分散サービス': {
    title: 'Azure の負荷分散オプションの概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/architecture/guide/technology-choices/load-balancing-overview'
  },
  'Azure Private Link': {
    title: 'Azure Private Link とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/private-link/private-link-overview'
  },
  'Azure CDN': {
    title: 'Azure Content Delivery Network（CDN）とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/cdn/cdn-overview'
  },
  'Azure Storage サービス種別': {
    title: 'Azure Storage（コア ストレージ サービス）の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/storage/common/storage-introduction'
  },
  'Blob アクセス層': {
    title: 'BLOB データのアクセス層（ホット・クール・コールド・アーカイブ）',
    url: 'https://learn.microsoft.com/ja-jp/azure/storage/blobs/access-tiers-overview'
  },
  'ストレージ冗長性': {
    title: 'Azure Storage の冗長性（LRS / ZRS / GRS / GZRS）',
    url: 'https://learn.microsoft.com/ja-jp/azure/storage/common/storage-redundancy'
  },
  'Azure Files / File Sync': {
    title: 'Azure File Sync とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/storage/file-sync/file-sync-introduction'
  },
  'データ移行ツール': {
    title: 'Azure Migrate について',
    url: 'https://learn.microsoft.com/ja-jp/azure/migrate/migrate-services-overview'
  },
  'Microsoft Entra ID': {
    title: 'Microsoft Entra ID とは',
    url: 'https://learn.microsoft.com/ja-jp/entra/fundamentals/whatis'
  },
  '認証と認可': {
    title: 'Microsoft Entra ID における認証とアクセス方式の概要',
    url: 'https://learn.microsoft.com/ja-jp/entra/identity/authentication/concept-authentication-methods'
  },
  'パスワードレス認証とMFA': {
    title: 'Microsoft Entra ID でのパスワードレス認証オプション',
    url: 'https://learn.microsoft.com/ja-jp/entra/identity/authentication/concept-authentication-passwordless'
  },
  'Microsoft Entra External ID': {
    title: 'Microsoft Entra External ID（B2B / 顧客向け外部 ID）の概要',
    url: 'https://learn.microsoft.com/ja-jp/entra/external-id/external-identities-overview'
  },
  'ゼロトラストと条件付きアクセス': {
    title: 'Microsoft Entra 条件付きアクセスとは',
    url: 'https://learn.microsoft.com/ja-jp/entra/identity/conditional-access/overview'
  },
  'RBAC と多層防御': {
    title: 'Azure ロールベースのアクセス制御（Azure RBAC）とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/role-based-access-control/overview'
  },
  'RBAC 組み込みロール': {
    title: 'Azure 組み込みロール（Owner / Contributor / Reader）',
    url: 'https://learn.microsoft.com/ja-jp/azure/role-based-access-control/built-in-roles'
  },
  'Azure Key Vault': {
    title: 'Azure Key Vault の基本概念',
    url: 'https://learn.microsoft.com/ja-jp/azure/key-vault/general/basic-concepts'
  },
  'Defender for Cloud': {
    title: 'Microsoft Defender for Cloud とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/defender-for-cloud/defender-for-cloud-introduction'
  },
  'Defender / Sentinel / Key Vault': {
    title: 'Microsoft Sentinel とは（クラウドネイティブ SIEM / SOAR）',
    url: 'https://learn.microsoft.com/ja-jp/azure/sentinel/overview'
  },
  'Azure DDoS Protection': {
    title: 'Azure DDoS Protection とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/ddos-protection/ddos-protection-overview'
  },

  // === Domain 3: Azure Management and Governance ===
  '料金計算ツール vs TCO': {
    title: 'Azure でのコスト管理（料金計算ツールと TCO 計算ツール）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-cost-management-azure/'
  },
  'コスト影響要因と管理': {
    title: 'Azure でのコストに影響する要因と Cost Management',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-cost-management-azure/'
  },
  'Microsoft Cost Management': {
    title: 'Microsoft Cost Management でのコスト分析クイックスタート',
    url: 'https://learn.microsoft.com/ja-jp/azure/cost-management-billing/costs/quick-acm-cost-analysis'
  },
  'コストアラートの種類': {
    title: 'コスト アラートを使用して Azure の使用量と支出を監視する',
    url: 'https://learn.microsoft.com/ja-jp/azure/cost-management-billing/costs/cost-mgt-alerts-monitor-usage-spending'
  },
  'Azure Reservations（予約）': {
    title: 'Azure の予約（Reservations）とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/cost-management-billing/reservations/save-compute-costs-reservations'
  },
  'Azure Savings Plans': {
    title: 'コンピューティング向け Azure 節約プラン（Savings Plans）とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/cost-management-billing/savings-plan/savings-plan-compute-overview'
  },
  'Azure ハイブリッド特典': {
    title: 'Windows Server 向け Azure ハイブリッド特典',
    url: 'https://learn.microsoft.com/ja-jp/azure/virtual-machines/windows/hybrid-use-benefit-licensing'
  },
  'Spot VM とコスト最適化': {
    title: 'Azure Spot Virtual Machines（スポット VM）の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/virtual-machines/spot-vms'
  },
  'リソースタグ': {
    title: 'タグを使用した Azure リソースと管理階層の整理',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/management/tag-resources'
  },
  'Azure Policy': {
    title: 'Azure Policy とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/governance/policy/overview'
  },
  'Azure Policy とイニシアチブ': {
    title: 'Azure Policy のポリシー定義とイニシアチブ定義',
    url: 'https://learn.microsoft.com/ja-jp/azure/governance/policy/overview'
  },
  'Azure Policy vs RBAC': {
    title: 'Azure Policy と Azure RBAC の違い（Azure Policy の概要）',
    url: 'https://learn.microsoft.com/ja-jp/azure/governance/policy/overview'
  },
  'リソースロック': {
    title: 'リソースをロックして予期しない変更や削除を防止する',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/management/lock-resources'
  },
  'Microsoft Purview': {
    title: 'Microsoft Purview の概要（データ ガバナンスとコンプライアンス）',
    url: 'https://learn.microsoft.com/ja-jp/purview/purview'
  },
  'Service Trust Portal': {
    title: 'Microsoft Service Trust Portal の使用を開始する',
    url: 'https://learn.microsoft.com/ja-jp/microsoft-365/compliance/get-started-with-service-trust-portal'
  },
  'Microsoft プライバシーとコンプライアンス': {
    title: 'Microsoft Azure コンプライアンス ドキュメント',
    url: 'https://learn.microsoft.com/ja-jp/azure/compliance/'
  },
  'Azure Resource Manager (ARM)': {
    title: 'Azure Resource Manager（ARM）とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/management/overview'
  },
  '管理ツール（Cloud Shell）': {
    title: 'Azure Cloud Shell の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/cloud-shell/overview'
  },
  '管理ツール（CLI / PowerShell / Mobile）': {
    title: 'Azure CLI とは（クロスプラットフォーム管理ツール）',
    url: 'https://learn.microsoft.com/ja-jp/cli/azure/what-is-azure-cli'
  },
  'Azure Arc': {
    title: 'Azure Arc の概要（ハイブリッドおよびマルチクラウド管理）',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-arc/overview'
  },
  'IaC（ARM / Bicep）': {
    title: 'Bicep とは（宣言型 Infrastructure as Code）',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/bicep/overview'
  },
  'Azure Advisor': {
    title: 'Azure Advisor の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/advisor/advisor-overview'
  },
  'Azure Service Health': {
    title: 'Azure Service Health とは（Azure Status / Service Health / Resource Health）',
    url: 'https://learn.microsoft.com/ja-jp/azure/service-health/overview'
  },
  'Azure Monitor': {
    title: 'Azure Monitor の概要（メトリックとログ）',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-monitor/overview'
  },
  'Azure Monitor（Log Analytics）': {
    title: 'Azure Monitor の Log Analytics の概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-monitor/logs/log-analytics-overview'
  },
  'Azure Monitor アラート': {
    title: 'Azure Monitor アラートとアクション グループの概要',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-monitor/alerts/alerts-overview'
  },
  'アクティビティ ログ': {
    title: 'Azure Monitor アクティビティ ログ（コントロール プレーン監査）',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-monitor/essentials/activity-log'
  }
};

/**
 * Pinpoint per-question overrides where a subtopic spans multiple distinct Azure services.
 */
export const QUESTION_ID_REFERENCES: Record<string, OfficialLearnReference> = {
  'AZ9-021': {
    title: 'Azure ExpressRoute とは（専用プライベート接続）',
    url: 'https://learn.microsoft.com/ja-jp/azure/expressroute/expressroute-introduction'
  },
  'AZ9-025': {
    title: 'Azure Data Box とは（大容量オフライン データ移行）',
    url: 'https://learn.microsoft.com/ja-jp/azure/databox/data-box-overview'
  },
  'AZ9-027': {
    title: 'ゼロ トラスト ガイダンス センターの概要（Microsoft Security）',
    url: 'https://learn.microsoft.com/ja-jp/security/zero-trust/zero-trust-overview'
  },
  'AZ9-039': {
    title: 'ARM テンプレートとは（Azure Resource Manager テンプレートの概要）',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-resource-manager/templates/overview'
  },
  'AZ9-047': {
    title: 'Azure VMware Solution（AVS）とは',
    url: 'https://learn.microsoft.com/ja-jp/azure/azure-vmware/introduction'
  },
  'AZ9-078': {
    title: 'Azure Storage Explorer の概要（GUI ストレージ管理ツール）',
    url: 'https://learn.microsoft.com/ja-jp/azure/vs-azure-tools-storage-manage-with-storage-explorer'
  },
  'AZ9-083': {
    title: 'Azure の ID、アクセス、セキュリティについて説明する（多層防御）',
    url: 'https://learn.microsoft.com/ja-jp/training/modules/describe-azure-identity-access-security/'
  }
};

/**
 * Resolves the primary Microsoft Learn documentation link for any question
 * (built-in, user-created custom, or Gemini AI-generated).
 */
export function getOfficialReference(q: Question): OfficialLearnReference {
  if (q.learnUrl && q.learnUrl.trim().startsWith('https://')) {
    return {
      title: q.learnTitle?.trim() || 'Microsoft Learn 公式ドキュメント',
      url: q.learnUrl.trim()
    };
  }

  const byId = QUESTION_ID_REFERENCES[q.id];
  if (byId) return byId;

  const bySubtopic = SUBTOPIC_REFERENCES[q.subtopic];
  if (bySubtopic) return bySubtopic;

  return DOMAIN_FALLBACK_REFS[q.domain] || AZ900_STUDY_GUIDE_REF;
}
