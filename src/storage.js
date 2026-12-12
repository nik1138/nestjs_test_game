// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'nestjs-test-game-theme',
  language: 'nestjs-test-game-language',
  questionMode: 'nestjs-test-game-question-mode',
  questionTopics: 'nestjs-test-game-question-topics',
  gameMode: 'nestjs-test-game-game-mode',
  timer: 'nestjs-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
