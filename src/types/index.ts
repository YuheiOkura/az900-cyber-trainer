/**
 * Core domain types for AZ-900 // CYBER-OPS TRAINER.
 */

export type DomainId = 'D1' | 'D2' | 'D3';

export type SkillAxisKey =
  | 'cloud'
  | 'compute'
  | 'network'
  | 'storage'
  | 'security'
  | 'governance';

export type Difficulty = '基礎' | '標準' | '応用';

export type DifficultyFilter = 'all' | Difficulty;

export type QuestionType = 'single' | 'multi' | 'yes_no';

export type QuestionTypeFilter = 'all' | QuestionType;

export type ConfidenceLevel = 'high' | 'normal' | 'guess';

export type ChoiceLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type TabId = 'quiz' | 'sheet' | 'analytics' | 'settings';

export type QuizMode = 'adaptive' | 'exam' | 'revenge' | DomainId | 'gemini';

export type GeminiModel = 'gemini-2.5-flash' | 'gemini-2.5-pro' | 'gemini-2.0-flash';

export type ToastType = 'info' | 'success' | 'warn' | 'error';

export interface DomainMeta {
  id: DomainId;
  name: string;
  short: string;
  weight: number;
  range: string;
  color: string;
}

export interface SkillAxisMeta {
  key: SkillAxisKey;
  label: string;
}

export interface OfficialLearnReference {
  title: string;
  url: string;
}

export interface QuestionBase {
  id: string;
  domain: DomainId;
  axis: SkillAxisKey;
  subtopic: string;
  difficulty: Difficulty;
  question: string;
  explanation: string;
  tip: string;
  /** Optional direct Microsoft Learn primary-source URL & title */
  learnUrl?: string;
  learnTitle?: string;
}

export interface SingleChoiceQuestion extends QuestionBase {
  /** Optional for backward compatibility with v1 custom questions in localStorage */
  type?: 'single';
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
}

export interface MultiChoiceQuestion extends QuestionBase {
  type: 'multi';
  options: string[];
  /** Sorted 0-based indices of all correct choices (e.g. [0, 2]) */
  answerIndices: number[];
}

export interface YesNoQuestion extends QuestionBase {
  type: 'yes_no';
  /** Three statements evaluated independently as Yes (true) or No (false) */
  statements: [string, string, string];
  statementAnswers: [boolean, boolean, boolean];
}

export type Question = SingleChoiceQuestion | MultiChoiceQuestion | YesNoQuestion;

export type QueuedQuestion = Question & {
  aiReason?: string;
  _priority?: number;
};

export type NewCustomQuestionInput =
  | Omit<SingleChoiceQuestion, 'id'>
  | Omit<MultiChoiceQuestion, 'id'>
  | Omit<YesNoQuestion, 'id'>;

export interface UserAnswerPayload {
  /** For 'single' */
  selectedIndex?: number;
  /** For 'multi' (sorted 0-based indices) */
  selectedIndices?: number[];
  /** For 'yes_no' (boolean per statement) */
  yesNoAnswers?: [boolean, boolean, boolean];
}

export interface StudyLogEntry {
  id: string;
  timestamp: string;
  questionId: string;
  domain: DomainId;
  axis: SkillAxisKey;
  subtopic: string;
  difficulty: Difficulty;
  isCorrect: boolean;
  userChoice: string;
  correctChoice: string;
  timeSec: number;
  confidence: ConfidenceLevel;
  memo: string;
}

export interface AppSettings {
  apiKey: string;
  model: GeminiModel;
  gasUrl: string;
  gasToken: string;
}

export interface GasSyncState {
  syncing: boolean;
  connected: boolean;
  lastSync: string | null;
  error: string;
}

export interface SessionResultItem {
  q: QueuedQuestion;
  isCorrect: boolean;
  elapsedSec: number;
}

export interface QuizState {
  active: boolean;
  mode: QuizMode;
  queue: QueuedQuestion[];
  index: number;
  answered: boolean;
  /** For single-choice result display */
  selectedIndex: number | null;
  /** For multi-choice result display */
  selectedIndices: number[];
  /** For yes/no 3-statement result display */
  yesNoAnswers: Array<boolean | null>;
  confidence: ConfidenceLevel;
  startedAt: number;
  lastLogId: string | null;
  sessionResults: SessionResultItem[];
  aiLoading: boolean;
}

export interface StartSessionParams {
  mode?: QuizMode;
  count?: number;
  difficulty?: DifficultyFilter;
  questionType?: QuestionTypeFilter;
  forceWeakSubtopics?: string[] | null;
}

export interface DomainStat extends DomainMeta {
  total: number;
  correct: number;
  wrong: number;
  accuracy: number | null;
}

export interface AxisStat extends SkillAxisMeta {
  total: number;
  correct: number;
  accuracy: number;
  hasData: boolean;
}

export interface SubtopicStat {
  domain: DomainId;
  subtopic: string;
  total: number;
  correct: number;
  wrong: number;
  highConfWrong: number;
  totalTime: number;
  accuracy: number;
  avgTime: number;
  riskScore: number;
}

export interface TrendPoint {
  label: string;
  acc: number;
  count: number;
}

export interface AnalyticsSummary {
  total: number;
  correctCount: number;
  wrongCount: number;
  overallAcc: number;
  avgTime: number;
  streak: number;
  estScore: number | null;
  domainStats: Record<DomainId, DomainStat>;
  axisStats: AxisStat[];
  subtopics: SubtopicStat[];
  weakSubtopics: SubtopicStat[];
  highConfWrongs: StudyLogEntry[];
  fastWrongs: StudyLogEntry[];
  slowWrongs: StudyLogEntry[];
  trend: TrendPoint[];
}

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}
