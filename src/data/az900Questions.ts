import type {
  DomainId,
  DomainMeta,
  Question,
  QuestionType,
  SkillAxisMeta
} from '../types/index';
import { QUESTIONS_D1 } from './questionsD1';
import { QUESTIONS_D2 } from './questionsD2';
import { QUESTIONS_D3 } from './questionsD3';

export { getOfficialReference } from './officialReferences';

/**
 * Official Microsoft AZ-900 (Azure Fundamentals) syllabus metadata,
 * 120 exam-grade Japanese questions (single, multi, and Yes/No 3-statement),
 * and targeted weak-point study advice.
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
  ...QUESTIONS_D1,
  ...QUESTIONS_D2,
  ...QUESTIONS_D3
];

export function getQuestionType(q: Question): QuestionType {
  if (q.type === 'multi') return 'multi';
  if (q.type === 'yes_no') return 'yes_no';
  return 'single';
}

export function getQuestionFormatLabel(q: Question): string {
  if (q.type === 'multi') {
    return `複数選択（${q.answerIndices.length}つ選択）`;
  }
  if (q.type === 'yes_no') {
    return 'はい／いいえ（3連問）';
  }
  return '4択（単一選択）';
}

const TARGETED_TIPS: Record<string, string> = {
  '責任共有モデル': '「データ・デバイス・IDは常に顧客」。OSパッチ適用はIaaS＝顧客、PaaS＝Microsoftの境界線を整理しましょう。',
  'CapEx vs OpEx': '物理機器の一括購入・減価償却＝CapEx（設備投資）、従量課金の当期経費＝OpEx（運用費）です。',
  'IaaS / PaaS / SaaS': '自由度と管理責任は IaaS ＞ PaaS ＞ SaaS。リフト＆シフトはIaaS、Webアプリ開発集中はPaaS、M365等はSaaS。',
  '高可用性と信頼性': 'SLAは稼働率保証（Freeプランは原則対象外）。直列構成の複合SLAは掛け算で低下し、冗長化で向上します。',
  'ストレージ冗長性': 'LRS(1DC・3コピー) / ZRS(3AZ・3コピー) / GRS(2リージョン・6コピー) / GZRS。フェールオーバー前のセカンダリ読取は「RA-」のみ可能です。',
  'Blob アクセス層': 'Hot / Cool(30日) / Cold(90日) / Archive(180日・オフライン・再水和必須)の最低保管日数とライフサイクル管理を押さえましょう。',
  'リソースグループ': '「1リソースは1RGのみ所属」「RGと別リージョンのリソース格納OK」「RG削除で配下全削除」の3原則が鉄則です。',
  'リソースタグ': 'RBACやPolicy・ロックは親子継承されますが「リソースタグは自動継承されない」のがAZ-900最頻出ひっかけです。',
  'RBAC と多層防御': '「誰に何を許可するか」＝RBAC、「リソース作成ルール制限」＝Azure Policy。多層防御の最深部（中心）は「データ」です。',
  'RBAC 組み込みロール': 'Owner（全操作＋権限付与OK）、Contributor（全リソース操作OK・権限付与NG）、Reader（閲覧のみ）の差を区別しましょう。',
  'VPN Gateway vs ExpressRoute': 'インターネット経由の暗号化＝VPN Gateway（個別端末P2S/拠点S2S）、通信事業者の専用閉域網＝ExpressRoute。',
  '負荷分散サービス': 'L4(TCP/UDP)＝Load Balancer、リージョンL7(HTTP/URL/WAF)＝Application Gateway、DNS分散＝Traffic Manager、グローバルL7＝Front Door。',
  'Azure Bastion': 'VMにパブリックIPを付けず、ブラウザ（Azure Portal）からTLS(443)経由で安全にRDP/SSH接続する踏み台サービスです。',
  'Azure Service Health': '世界全体＝Azure Status、自分の利用リージョン障害・メンテ通知＝Service Health、個別VM単体の正常性＝Resource Health。',
  'Defender / Sentinel / Key Vault': 'SIEM/SOAR＝Sentinel、セキュアスコア/CSPM＝Defender for Cloud、秘密鍵・証明書保管＝Key Vaultです。',
  'リソースロック': 'Owner権限よりもロックが優先されます。親子継承され、競合時は最も厳しいロック（ReadOnly）が適用されます。',
  'コスト影響要因と管理': 'VMの課金を止めるにはOSシャットダウンではなく「停止（割り当て解除 / Deallocated）」が必要です。エグレス通信は課金対象です。',
  'Azure Reservations（予約）': '1年/3年コミットで最大72%割引＝Reservations、時間額コミットで柔軟割引＝Savings Plans、中断許容で最大90%OFF＝Spot VM。',
  'Azure ハイブリッド特典': 'オンプレミスのSA付きWindows Server / SQL ServerライセンスをAzureへ持ち込んでコスト削減できる制度です。',
  'IaC（ARM / Bicep）': 'JSON形式のARMテンプレートと簡潔なDSLのBicepはどちらも「宣言型IaC」で、べき等性（何度実行しても同じ結果）を備えます。'
};

export function getTargetedAdvice(subtopic: string): string {
  return (
    TARGETED_TIPS[subtopic] ||
    `「${subtopic}」の公式定義と類似Azureサービスとの違いをメモ欄に整理し、反復演習で定着させましょう。`
  );
}
