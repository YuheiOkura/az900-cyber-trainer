import type { AppSettings, Question, StudyLogEntry } from '../types/index';

/**
 * Browser localStorage persistence layer.
 * Preserves exact storage keys so existing user logs, custom questions,
 * and GAS / Gemini settings migrate seamlessly without data loss.
 */

export const STORAGE_KEYS = {
  LOGS: 'az900_cyber_spreadsheet_db_v1',
  CUSTOM_Q: 'az900_cyber_custom_questions_v1',
  SETTINGS: 'az900_cyber_settings_v1'
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  apiKey: '',
  model: 'gemini-2.5-flash',
  gasUrl: '',
  gasToken: ''
};

export function loadLogs(): StudyLogEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOGS);
    return raw ? (JSON.parse(raw) as StudyLogEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveLogs(logs: StudyLogEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function loadCustomQuestions(): Question[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_Q);
    return raw ? (JSON.parse(raw) as Question[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomQuestions(questions: Question[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_Q, JSON.stringify(questions));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return raw
      ? { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<AppSettings>) }
      : { ...DEFAULT_SETTINGS };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}
