/**
 * progress.js
 * Manages all user progress state via localStorage.
 */

const KEY = 'calc2_progress';

/** @returns {object} The full progress object, with defaults applied. */
function getProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultProgress();

    const parsed = JSON.parse(raw);
    // Merge with defaults to handle missing keys from older versions
    return {
      ...defaultProgress(),
      ...parsed,
      settings: { ...defaultProgress().settings, ...(parsed.settings || {}) },
      problemResults: parsed.problemResults || {},
      quizScores: parsed.quizScores || {},
    };
  } catch {
    return defaultProgress();
  }
}

/** @returns {object} The default/empty progress state. */
function defaultProgress() {
  return {
    topicsViewed:   [],      // Array of topic IDs (ordered by first view)
    recentTopics:   [],      // Last N viewed, most-recent first
    problemResults: {},      // problemId → { solved, hintsUsed, attempts }
    quizScores:     {},      // sectionId → [{ score, total, date }]
    settings: {
      theme: 'light',
    },
  };
}

/** Persists the progress object to localStorage. */
function saveProgress(p) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch (err) {
    console.warn('[progress] Could not save to localStorage:', err);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Topic tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Marks a topic as viewed and updates the recents list.
 * @param {string} topicId
 */
export function markTopicViewed(topicId) {
  const p = getProgress();

  // Add to all-time viewed list
  if (!p.topicsViewed.includes(topicId)) {
    p.topicsViewed.push(topicId);
  }

  // Update recents: remove existing entry then prepend
  p.recentTopics = [topicId, ...p.recentTopics.filter(id => id !== topicId)];

  saveProgress(p);
}

/**
 * Returns the last `n` viewed topic IDs, most-recent first.
 * @param {number} n
 * @returns {string[]}
 */
export function getRecentTopics(n = 5) {
  return getProgress().recentTopics.slice(0, n);
}

/**
 * Returns true if the topic has been viewed at least once.
 * @param {string} topicId
 * @returns {boolean}
 */
export function isTopicViewed(topicId) {
  return getProgress().topicsViewed.includes(topicId);
}

// ─────────────────────────────────────────────────────────────────────────────
// Problem tracking
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Records a problem attempt.
 * @param {string}  problemId
 * @param {boolean} solved      - did the user mark "I Got It"?
 * @param {number}  hintsUsed   - number of hints revealed
 */
export function recordProblemAttempt(problemId, solved, hintsUsed = 0) {
  const p = getProgress();
  const existing = p.problemResults[problemId] || { solved: false, hintsUsed: 0, attempts: 0 };

  p.problemResults[problemId] = {
    solved:    solved || existing.solved, // once solved, stays solved
    hintsUsed: Math.max(existing.hintsUsed, hintsUsed),
    attempts:  existing.attempts + 1,
  };

  saveProgress(p);
}

/**
 * Returns true if the problem has been marked as solved.
 * @param {string} problemId
 * @returns {boolean}
 */
export function isProblemSolved(problemId) {
  return !!(getProgress().problemResults[problemId]?.solved);
}

/**
 * Returns how many hints have been used for a problem.
 * @param {string} problemId
 * @returns {number}
 */
export function getHintsUsed(problemId) {
  return getProgress().problemResults[problemId]?.hintsUsed ?? 0;
}

// ─────────────────────────────────────────────────────────────────────────────
// Section stats
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Aggregates stats for a section.
 * @param {string}   sectionId
 * @param {string[]} topicIds     - all topic IDs belonging to the section
 * @param {string[]} problemIds   - all problem IDs belonging to the section
 * @returns {{ totalTopics, viewedTopics, totalProblems, solvedProblems }}
 */
export function getSectionStats(sectionId, topicIds, problemIds = []) {
  const p = getProgress();

  const viewedTopics   = topicIds.filter(id => p.topicsViewed.includes(id)).length;
  const solvedProblems = problemIds.filter(id => p.problemResults[id]?.solved).length;

  return {
    totalTopics:    topicIds.length,
    viewedTopics,
    totalProblems:  problemIds.length,
    solvedProblems,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Quiz scores
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Records a quiz score for a section.
 * @param {string} sectionId
 * @param {number} score   - number correct
 * @param {number} total   - total questions
 */
export function recordQuizScore(sectionId, score, total) {
  const p = getProgress();
  if (!p.quizScores[sectionId]) {
    p.quizScores[sectionId] = [];
  }
  p.quizScores[sectionId].push({
    score,
    total,
    date: new Date().toISOString(),
  });
  saveProgress(p);
}

/**
 * Returns quiz score history for a section.
 * @param {string} sectionId
 * @returns {Array}
 */
export function getQuizScores(sectionId) {
  return getProgress().quizScores[sectionId] || [];
}

// ─────────────────────────────────────────────────────────────────────────────
// Settings
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns the full settings object.
 * @returns {object}
 */
export function getSettings() {
  return getProgress().settings;
}

/**
 * Saves a single setting key/value pair.
 * @param {string} key
 * @param {*}      value
 */
export function saveSetting(key, value) {
  const p = getProgress();
  p.settings[key] = value;
  saveProgress(p);
}

// ─────────────────────────────────────────────────────────────────────────────
// Reset
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Clears all progress data from localStorage.
 */
export function resetProgress() {
  localStorage.removeItem(KEY);
}
