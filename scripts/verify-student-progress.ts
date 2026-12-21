import assert from 'node:assert/strict';
import { dataStore } from '../web/lib/dataStore';

const storage = new Map<string, string>();
Object.defineProperty(globalThis, 'window', {
  configurable: true,
  value: {},
});
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  },
});

const chapterId = 'progress-view-regression-check';
assert.equal(dataStore.toggleChapterCompleted(chapterId, 'g12-sci-physics'), true);

const progressKey = Array.from(storage.keys())[0];
assert.ok(progressKey, 'chapter completion should create a progress record');
const storedProgress = JSON.parse(storage.get(progressKey) || '{}') as Record<string, {
  questionsAttempted: number;
  flashcardsMastered: number;
  quizScorePercent?: number;
}>;
storedProgress[chapterId].questionsAttempted = 4;
storedProgress[chapterId].flashcardsMastered = 2;
storedProgress[chapterId].quizScorePercent = 75;
storage.set(progressKey, JSON.stringify(storedProgress));

assert.equal(dataStore.recordChapterView(chapterId, 'g12-sci-physics'), true);
const updated = dataStore.getProgress()[chapterId];
assert.equal(updated.notesRead, true, 'recording a view must not change completion state');
assert.equal(updated.questionsAttempted, 4, 'recording a view must preserve question attempts');
assert.equal(updated.flashcardsMastered, 2, 'recording a view must preserve flashcard progress');
assert.equal(updated.quizScorePercent, 75, 'recording a view must preserve quiz results');
assert.ok(updated.lastStudiedAt, 'recording a view must update recent activity');

const newChapterId = 'recent-only-regression-check';
assert.equal(dataStore.recordChapterView(newChapterId, 'g11-sci-chem'), true);
const recentOnly = dataStore.getProgress()[newChapterId];
assert.equal(recentOnly.notesRead, false, 'viewing a chapter must not mark its notes complete');
assert.equal(recentOnly.questionsAttempted, 0);

console.log('Student chapter-visit tracking preserves progress and completion state.');
