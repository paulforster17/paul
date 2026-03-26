/**
 * quiz.js
 * Renders interactive problem sets and individual problem cards.
 */

import { renderMath } from './math-render.js';
import {
  recordProblemAttempt,
  isProblemSolved,
  getHintsUsed,
} from './progress.js';

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Renders a navigable set of problems with prev/next buttons.
 * @param {Array}       problems  - Array of problem objects
 * @param {HTMLElement} container - DOM element to render into
 * @param {string}      topicId   - Parent topic ID (for scoping problem IDs)
 */
export function renderProblemSet(problems, container, topicId) {
  if (!problems || problems.length === 0) {
    container.innerHTML = `
      <p class="text-muted text-center" style="padding: 1.5rem 0;">
        No practice problems available for this topic yet.
      </p>`;
    return;
  }

  let currentIndex = 0;

  const wrapper = document.createElement('div');
  wrapper.className = 'problem-set';

  // Navigation bar
  const navBar = document.createElement('div');
  navBar.className = 'quiz-nav';
  navBar.innerHTML = `
    <button class="btn btn-ghost btn-sm" id="prob-prev" disabled>← Prev</button>
    <span class="quiz-counter"></span>
    <button class="btn btn-ghost btn-sm" id="prob-next">Next →</button>
  `;

  // Problem display area
  const problemArea = document.createElement('div');
  problemArea.className = 'problem-area';

  wrapper.appendChild(navBar);
  wrapper.appendChild(problemArea);
  container.appendChild(wrapper);

  const prevBtn    = navBar.querySelector('#prob-prev');
  const nextBtn    = navBar.querySelector('#prob-next');
  const counterEl  = navBar.querySelector('.quiz-counter');

  function showProblem(index) {
    currentIndex = index;
    const problem = problems[index];
    const problemId = `${topicId}__${problem.id || index}`;

    counterEl.textContent = `Problem ${index + 1} of ${problems.length}`;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === problems.length - 1;
    nextBtn.textContent = index === problems.length - 1 ? 'Last Problem' : 'Next →';

    renderProblem(problem, problemArea, problemId);
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) showProblem(currentIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < problems.length - 1) showProblem(currentIndex + 1);
  });

  showProblem(0);
}

/**
 * Renders a single problem card into `container`.
 * @param {object}      problem     - Problem data object
 * @param {HTMLElement} container   - DOM element (cleared and re-populated)
 * @param {string}      [problemId] - Unique ID for progress tracking
 */
export function renderProblem(problem, container, problemId) {
  if (!problem) return;

  problemId = problemId || problem.id || `prob_${Math.random().toString(36).slice(2)}`;

  const solved       = isProblemSolved(problemId);
  const prevHints    = getHintsUsed(problemId);
  const hints        = problem.hints    || [];
  const steps        = problem.solution || [];
  const difficulty   = problem.difficulty || 'medium';

  // Build card HTML
  const solvedBadge = solved
    ? `<span class="badge solved">✓ Solved</span>`
    : '';

  const hintsHTML = hints.map((hint, i) => `
    <div class="hint-item" data-hint-index="${i}">
      <button class="btn btn-ghost btn-sm hint-btn" data-index="${i}"
              ${i > 0 && prevHints < i ? 'disabled' : ''}>
        Show Hint ${i + 1}
      </button>
      <div class="hint-text ${i < prevHints ? '' : 'hidden'}">${escapeHtml(hint)}</div>
    </div>
  `).join('');

  const stepsHTML = steps.map((step, i) => `
    <div class="solution-step">
      <div class="step-num">${i + 1}</div>
      <div class="step-content">
        ${step.explanation ? `<p>${escapeHtml(step.explanation)}</p>` : ''}
        ${step.math ? `<div>\\[${step.math}\\]</div>` : ''}
      </div>
    </div>
  `).join('');

  const finalAnswerHTML = problem.finalAnswer
    ? `<div class="final-answer">Answer: \\(${problem.finalAnswer}\\)</div>`
    : '';

  container.innerHTML = `
    <div class="problem-card card" data-problem-id="${escapeHtml(problemId)}">
      <div class="problem-header">
        <span class="problem-number">Problem</span>
        <span class="badge ${escapeHtml(difficulty)}">${capitalize(difficulty)}</span>
        ${solvedBadge}
      </div>

      <div class="problem-statement">${escapeHtml(problem.statement || '')}</div>

      ${hints.length > 0 ? `
        <div class="hints-section">
          <div class="hints-label text-xs text-muted" style="margin-bottom:0.4rem;">
            Hints (${hints.length} available)
          </div>
          ${hintsHTML}
        </div>
      ` : ''}

      <div class="solution-section">
        <button class="btn btn-ghost btn-sm solution-btn">Show Solution</button>
        <div class="solution-steps hidden">
          ${stepsHTML}
          ${finalAnswerHTML}
        </div>
      </div>

      <div class="self-assess hidden">
        <button class="btn btn-primary btn-sm" data-result="got-it">I Got It ✓</button>
        <button class="btn btn-ghost btn-sm"  data-result="struggled">Need More Practice</button>
      </div>
    </div>
  `;

  // ── Wire up interactivity ──────────────────────────────────

  const card          = container.querySelector('.problem-card');
  const solutionSteps = card.querySelector('.solution-steps');
  const solutionBtn   = card.querySelector('.solution-btn');
  const selfAssess    = card.querySelector('.self-assess');

  let hintsRevealedCount = prevHints;

  // Hint buttons — reveal sequentially
  card.querySelectorAll('.hint-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index, 10);
      const hintText = btn.closest('.hint-item').querySelector('.hint-text');

      hintText.classList.remove('hidden');
      btn.textContent = `Hint ${index + 1} shown`;
      btn.disabled = true;

      hintsRevealedCount = Math.max(hintsRevealedCount, index + 1);

      // Enable the next hint button (if it exists)
      const nextBtn = card.querySelector(`.hint-btn[data-index="${index + 1}"]`);
      if (nextBtn) nextBtn.disabled = false;

      // Update progress (not fully solved yet, just hint tracking)
      recordProblemAttempt(problemId, false, hintsRevealedCount);
    });
  });

  // Solution reveal
  solutionBtn.addEventListener('click', () => {
    const isHidden = solutionSteps.classList.contains('hidden');
    if (isHidden) {
      solutionSteps.classList.remove('hidden');
      solutionBtn.textContent = 'Hide Solution';
      selfAssess.classList.remove('hidden');
      recordProblemAttempt(problemId, false, hintsRevealedCount);
      renderMath(card);
    } else {
      solutionSteps.classList.add('hidden');
      solutionBtn.textContent = 'Show Solution';
    }
  });

  // Self-assessment buttons
  selfAssess.querySelectorAll('[data-result]').forEach(btn => {
    btn.addEventListener('click', () => {
      const gotIt = btn.dataset.result === 'got-it';
      recordProblemAttempt(problemId, gotIt, hintsRevealedCount);

      // Visual feedback
      selfAssess.innerHTML = gotIt
        ? `<span class="badge solved" style="padding:0.4rem 0.8rem;font-size:0.8rem;">✓ Marked as solved!</span>`
        : `<span class="badge medium" style="padding:0.4rem 0.8rem;font-size:0.8rem;">Keep practicing!</span>`;

      // Update the problem header badge
      const header = card.querySelector('.problem-header');
      const existingSolved = header.querySelector('.badge.solved');
      if (gotIt && !existingSolved) {
        header.insertAdjacentHTML('beforeend', `<span class="badge solved">✓ Solved</span>`);
      }
    });
  });

  // Render math after building the card
  renderMath(container);
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function escapeHtml(str) {
  if (typeof str !== 'string') return String(str ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
