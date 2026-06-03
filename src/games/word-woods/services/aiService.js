import { api } from '../../../lib/api';

const DIFFICULTY = {
  EASY: 'easy',
  NORMAL: 'normal',
  HARD: 'hard',
};

export const DEFAULT_AI_SETTINGS = {
  difficulty: DIFFICULTY.NORMAL,
  showDecoys: true,
  maxDecoys: 3,
  autoHint: false,
  twoChoiceMode: false,
  encourageExtra: false,
  message: null,
};

export function buildPayload({
  studentId,
  word,
  phonemes,
  errorsOnWord,
  totalErrorsSession,
  timeTaken,
  wordsCompleted,
  currentLevel,
  phonemeErrors,
  wordHistory,
  sessionDuration,
}) {
  return {
    studentId,
    game: 'word-woods',
    currentLevel,
    word,
    phonemes,
    errorsOnWord,
    totalErrorsSession,
    timeTaken,
    wordsCompleted,
    phonemeErrors,
    recentHistory: wordHistory.slice(-5),
    sessionDuration,
    timestamp: Date.now(),
  };
}

export async function getAdjustment(payload) {
  try {
    return await api.wordWoodsAdjust(payload);
  } catch (e) {
    console.warn('WordWoods: AI adjustment failed, falling back to default.', e);
    return { ...DEFAULT_AI_SETTINGS };
  }
}

export async function saveSession(sessionData) {
  try {
    await api.saveWordWoodsSession(sessionData);
  } catch (e) {
    console.warn('WordWoods: session save failed', e);
  }
}

export async function loadHistory(studentId) {
  try {
    return await api.getWordWoodsHistory(studentId);
  } catch (e) {
    console.warn('WordWoods: history load failed', e);
    return [];
  }
}
