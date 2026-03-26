/**
 * app.js
 * Main application module — routing, sidebar, theme, and page rendering.
 */

import { SECTIONS, TOPICS, TOPIC_MAP, getTopicsBySection } from './data/topics.js';
import { renderMath } from './math-render.js';
import {
  markTopicViewed,
  getSectionStats,
  getSettings,
  saveSetting,
  getRecentTopics,
  isTopicViewed,
} from './progress.js';
import { renderProblemSet } from './quiz.js';

// ─────────────────────────────────────────────────────────────────────────────
// Dynamic import registries
// ─────────────────────────────────────────────────────────────────────────────

const contentModules = {
  integration:  () => import('./data/content/integration.js'),
  applications: () => import('./data/content/applications.js'),
  series:       () => import('./data/content/series.js'),
  parametric:   () => import('./data/content/parametric.js'),
};

const problemModules = {
  integration:  () => import('./data/problems/integration-problems.js'),
  applications: () => import('./data/problems/applications-problems.js'),
  series:       () => import('./data/problems/series-problems.js'),
  parametric:   () => import('./data/problems/parametric-problems.js'),
};

const vizModules = {
  'riemann':             () => import('./visualizations/riemann.js'),
  'volumes':             () => import('./visualizations/volumes.js'),
  'taylor':              () => import('./visualizations/taylor.js'),
  'series-convergence':  () => import('./visualizations/series-convergence.js'),
  'polar':               () => import('./visualizations/polar.js'),
};

// ─────────────────────────────────────────────────────────────────────────────
// Init
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Bootstraps the application.
 */
function init() {
  // Apply saved theme
  const settings = getSettings();
  applyTheme(settings.theme || 'light');

  // Render persistent sidebar
  renderSidebar();

  // Initial route
  router();

  // Listen for hash changes (SPA navigation)
  window.addEventListener('hashchange', () => {
    router();
    updateSidebarActive();
  });

  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // Sidebar toggle (mobile)
  document.getElementById('sidebar-toggle')?.addEventListener('click', toggleSidebar);

  // Close sidebar when overlay is clicked (mobile)
  document.getElementById('sidebar-overlay')?.addEventListener('click', closeSidebar);
}

// ─────────────────────────────────────────────────────────────────────────────
// Router
// ─────────────────────────────────────────────────────────────────────────────

function router() {
  const hash = window.location.hash || '';
  const path = hash.replace(/^#\//, '');

  closeSidebar();

  if (!path || path === '') {
    renderHome();
  } else if (path === 'dashboard') {
    renderDashboard();
  } else if (path.startsWith('topic/')) {
    const topicId = path.replace('topic/', '');
    renderTopicPage(topicId);
  } else if (path.startsWith('quiz/')) {
    const sectionId = path.replace('quiz/', '');
    renderQuizPage(sectionId);
  } else {
    renderNotFound();
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Sidebar
// ─────────────────────────────────────────────────────────────────────────────

function renderSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const currentTopicId = getCurrentTopicId();

  let html = '';
  for (const section of SECTIONS) {
    const topics = getTopicsBySection(section.id);

    html += `
      <div class="sidebar-section">
        <div class="section-heading">
          <span class="section-heading-icon">${section.icon}</span>
          <span>${section.title}</span>
        </div>
        ${topics.map(topic => `
          <a class="nav-topic${topic.id === currentTopicId ? ' active' : ''}"
             href="#/topic/${topic.id}"
             data-topic-id="${topic.id}">
            <span class="nav-topic-title">${topic.title}</span>
            ${isTopicViewed(topic.id) ? '<span class="viewed-dot" title="Viewed"></span>' : ''}
          </a>
        `).join('')}
        <a class="nav-quiz-link" href="#/quiz/${section.id}">
          ✦ Practice Quiz
        </a>
      </div>
    `;
  }

  sidebar.innerHTML = html;
}

function updateSidebarActive() {
  const currentTopicId = getCurrentTopicId();
  document.querySelectorAll('.nav-topic').forEach(el => {
    el.classList.toggle('active', el.dataset.topicId === currentTopicId);
  });
}

function getCurrentTopicId() {
  const hash = window.location.hash || '';
  const match = hash.match(/^#\/topic\/(.+)$/);
  return match ? match[1] : null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Theme
// ─────────────────────────────────────────────────────────────────────────────

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = document.body.dataset.theme;
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  saveSetting('theme', next);
}

// ─────────────────────────────────────────────────────────────────────────────
// Sidebar open/close (mobile)
// ─────────────────────────────────────────────────────────────────────────────

function toggleSidebar() {
  const sidebar  = document.getElementById('sidebar');
  const overlay  = document.getElementById('sidebar-overlay');
  const isOpen   = sidebar?.classList.contains('sidebar-open');
  isOpen ? closeSidebar() : openSidebar();
}

function openSidebar() {
  document.getElementById('sidebar')?.classList.add('sidebar-open');
  document.getElementById('sidebar-overlay')?.classList.add('active');
}

function closeSidebar() {
  document.getElementById('sidebar')?.classList.remove('sidebar-open');
  document.getElementById('sidebar-overlay')?.classList.remove('active');
}

// ─────────────────────────────────────────────────────────────────────────────
// Content helpers
// ─────────────────────────────────────────────────────────────────────────────

function setContent(html) {
  const content = document.getElementById('content');
  if (!content) return;
  content.innerHTML = `<div class="content-inner">${html}</div>`;
}

function scrollToTop() {
  document.getElementById('content')?.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─────────────────────────────────────────────────────────────────────────────
// Content section renderer
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Renders a structured content section to an HTML string.
 * @param {object} section - A section definition from the content module
 * @returns {string} HTML
 */
function renderContentSection(section) {
  const type  = section.type  || 'theory';
  const title = section.title || '';
  const body  = section.body  || '';

  if (type === 'visualization') {
    const vizId = section.visualizationId;
    return `
      <div class="content-section visualization">
        ${title ? `<div class="section-title">${escapeHtml(title)}</div>` : ''}
        <div class="viz-placeholder" id="viz-placeholder-${escapeHtml(vizId)}">
          <div class="viz-icon">📊</div>
          <span>Loading visualization…</span>
        </div>
        <div class="viz-container" id="viz-${escapeHtml(vizId)}"></div>
      </div>
    `;
  }

  if (type === 'example') {
    const steps = section.steps || [];
    const stepsHTML = steps.map((step, i) => `
      <div class="example-step">
        <div class="step-number">${i + 1}</div>
        <div class="step-body">
          ${step.explanation ? `<p>${step.explanation}</p>` : ''}
          ${step.math ? `<div>\\[${step.math}\\]</div>` : ''}
        </div>
      </div>
    `).join('');

    return `
      <div class="content-section example">
        ${title ? `<div class="section-title">${escapeHtml(title)}</div>` : ''}
        ${body ? `<p>${body}</p>` : ''}
        ${steps.length > 0 ? `<div class="example-steps">${stepsHTML}</div>` : ''}
      </div>
    `;
  }

  // theory / warning / default
  return `
    <div class="content-section ${escapeHtml(type)}">
      ${title ? `<div class="section-title">${escapeHtml(title)}</div>` : ''}
      <div>${body}</div>
    </div>
  `;
}

// ─────────────────────────────────────────────────────────────────────────────
// Topic Page
// ─────────────────────────────────────────────────────────────────────────────

async function renderTopicPage(topicId) {
  const topic = TOPIC_MAP[topicId];
  if (!topic) {
    renderNotFound();
    return;
  }

  const sectionMeta = SECTIONS.find(s => s.id === topic.section);

  // Show a loading state immediately
  setContent(`
    <div class="loading-state">
      <div class="spinner"></div>
      <span>Loading ${escapeHtml(topic.title)}…</span>
    </div>
  `);

  scrollToTop();

  // Mark topic as viewed
  markTopicViewed(topicId);

  // Load content and problems in parallel
  let topicContent = null;
  let topicProblems = [];

  try {
    const contentLoader = contentModules[topic.section];
    if (contentLoader) {
      const mod = await contentLoader();
      topicContent = mod.CONTENT?.[topicId] || null;
    }
  } catch (err) {
    console.warn('[app] Content load error:', err);
  }

  try {
    const problemLoader = problemModules[topic.section];
    if (problemLoader) {
      const mod = await problemLoader();
      topicProblems = mod.PROBLEMS?.[topicId] || [];
    }
  } catch (err) {
    console.warn('[app] Problem load error:', err);
  }

  // Build page HTML
  const sectionsHTML = topicContent?.sections
    ? topicContent.sections.map(renderContentSection).join('')
    : `<div class="content-section theory">
        <div class="section-title">Content coming soon</div>
        <p class="text-muted">Detailed notes for this topic will be added shortly.</p>
      </div>`;

  const contentEl = document.getElementById('content');
  contentEl.innerHTML = `
    <div class="content-inner">
      <!-- Topic Header -->
      <div class="topic-header">
        <div class="topic-meta" style="margin-bottom:0.5rem;">
          <a href="#/dashboard" class="text-muted text-sm" style="text-decoration:none;">Dashboard</a>
          <span class="text-muted text-sm">/</span>
          <span class="text-muted text-sm">${escapeHtml(sectionMeta?.title || '')}</span>
        </div>
        <h1>${escapeHtml(topic.title)}</h1>
        <div class="topic-meta">
          <span class="text-sm text-muted">⏱ ~${topic.estimatedMinutes} min</span>
          ${topic.hasVisualization ? '<span class="badge easy">Interactive</span>' : ''}
          <a href="#/quiz/${topic.section}" class="btn btn-ghost btn-sm" style="margin-left:auto;">
            Practice Quiz →
          </a>
        </div>
      </div>

      <!-- Lesson Content -->
      <div id="lesson-content">
        ${sectionsHTML}
      </div>

      <!-- Problems Section -->
      <div style="margin-top:2.5rem;">
        <h2 style="font-size:1.3rem;margin-bottom:1rem;">Practice Problems</h2>
        <div id="problems-container"></div>
      </div>
    </div>
  `;

  // Render math in the lesson content
  const lessonEl = document.getElementById('lesson-content');
  if (lessonEl) renderMath(lessonEl);

  // Render problems
  const problemsContainer = document.getElementById('problems-container');
  if (problemsContainer) {
    renderProblemSet(topicProblems, problemsContainer, topicId);
  }

  // Initialize visualizations
  if (topic.hasVisualization && topic.visualizationId) {
    const vizContainerId = `viz-${topic.visualizationId}`;
    const vizContainer   = document.getElementById(vizContainerId);
    const placeholder    = document.getElementById(`viz-placeholder-${topic.visualizationId}`);

    if (vizContainer) {
      const loader = vizModules[topic.visualizationId];
      if (loader) {
        try {
          const vizMod = await loader();
          // Hide placeholder, show container
          if (placeholder) placeholder.style.display = 'none';
          vizMod.init(vizContainerId);
        } catch (err) {
          console.warn('[app] Viz load error:', err);
          if (placeholder) {
            placeholder.innerHTML = `
              <div class="viz-icon">⚠</div>
              <span>Visualization unavailable</span>
            `;
          }
        }
      }
    }
  }

  // Update sidebar active state
  updateSidebarActive();

  // Re-add viewed dot to sidebar
  const sidebarLink = document.querySelector(`.nav-topic[data-topic-id="${topicId}"]`);
  if (sidebarLink && !sidebarLink.querySelector('.viewed-dot')) {
    sidebarLink.insertAdjacentHTML('beforeend', '<span class="viewed-dot" title="Viewed"></span>');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Dashboard
// ─────────────────────────────────────────────────────────────────────────────

function renderDashboard() {
  const recentIds = getRecentTopics(5);

  // Section cards
  const sectionCardsHTML = SECTIONS.map(section => {
    const topics     = getTopicsBySection(section.id);
    const topicIds   = topics.map(t => t.id);
    const stats      = getSectionStats(section.id, topicIds);
    const pct        = topicIds.length > 0
      ? Math.round((stats.viewedTopics / stats.totalTopics) * 100)
      : 0;

    const ring = buildProgressRing(pct, 54, 5);

    return `
      <div class="section-card">
        <div class="section-card-top">
          <div>
            <div class="section-icon">${section.icon}</div>
            <h3 style="margin-top:0.5rem;">${escapeHtml(section.title)}</h3>
            <div class="stat-text">${stats.viewedTopics} / ${stats.totalTopics} topics viewed</div>
          </div>
          <div class="progress-ring" title="${pct}% complete">
            ${ring}
            <span class="progress-ring-label">${pct}%</span>
          </div>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;">
          <a href="#/topic/${escapeHtml(topics[0]?.id || '')}" class="btn btn-primary btn-sm">
            ${stats.viewedTopics > 0 ? 'Continue' : 'Start'} →
          </a>
          <a href="#/quiz/${escapeHtml(section.id)}" class="btn btn-ghost btn-sm">
            Take Quiz
          </a>
        </div>
      </div>
    `;
  }).join('');

  // Recent topics
  const recentHTML = recentIds.length === 0
    ? `<p class="text-muted text-sm">No topics viewed yet. Pick one from the sidebar to get started!</p>`
    : recentIds.map(id => {
        const t = TOPIC_MAP[id];
        if (!t) return '';
        const section = SECTIONS.find(s => s.id === t.section);
        return `
          <div class="recent-topic-item">
            <span style="color:var(--color-primary);font-size:0.9rem;">${section?.icon || ''}</span>
            <a href="#/topic/${escapeHtml(id)}">${escapeHtml(t.title)}</a>
            <span class="text-muted text-xs" style="margin-left:auto;">${escapeHtml(section?.title || '')}</span>
          </div>
        `;
      }).join('');

  // All topics as chips
  const chipsHTML = SECTIONS.map(section => {
    const topics = getTopicsBySection(section.id);
    return `
      <div style="margin-bottom:1rem;">
        <div style="font-size:0.8rem;font-weight:600;color:var(--color-text-muted);
                    text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.4rem;">
          ${section.icon} ${escapeHtml(section.title)}
        </div>
        <div>
          ${topics.map(t => `
            <a href="#/topic/${escapeHtml(t.id)}" class="topic-chip">
              ${isTopicViewed(t.id) ? '✓ ' : ''}${escapeHtml(t.title)}
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  setContent(`
    <div class="dashboard-welcome">
      <h1>Welcome back! 👋</h1>
      <p>Pick up where you left off, or explore a new topic.</p>
    </div>

    <div class="dashboard-grid">
      ${sectionCardsHTML}
    </div>

    <div class="recent-topics card" style="margin-bottom:2rem;">
      <h2 class="card-title">Recently Viewed</h2>
      ${recentHTML}
    </div>

    <div class="card">
      <h2 class="card-title" style="margin-bottom:1rem;">All Topics</h2>
      ${chipsHTML}
    </div>
  `);
}

/**
 * Builds an SVG progress ring.
 * @param {number} pct   0–100
 * @param {number} r     radius in px
 * @param {number} stroke  stroke width
 * @returns {string} SVG HTML string
 */
function buildProgressRing(pct, r = 54, stroke = 5) {
  const size = (r + stroke) * 2;
  const cx   = size / 2;
  const circumference = 2 * Math.PI * r;
  const dash  = circumference;
  const gap   = circumference * (1 - pct / 100);

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"
         style="transform:rotate(-90deg);" aria-hidden="true">
      <!-- Background track -->
      <circle cx="${cx}" cy="${cx}" r="${r}"
              fill="none"
              stroke="var(--color-border)"
              stroke-width="${stroke}" />
      <!-- Progress arc -->
      <circle cx="${cx}" cy="${cx}" r="${r}"
              fill="none"
              stroke="var(--color-primary)"
              stroke-width="${stroke}"
              stroke-linecap="round"
              stroke-dasharray="${dash}"
              stroke-dashoffset="${gap}"
              style="transition: stroke-dashoffset 0.5s ease;" />
    </svg>
  `;
}

// ─────────────────────────────────────────────────────────────────────────────
// Quiz Page
// ─────────────────────────────────────────────────────────────────────────────

async function renderQuizPage(sectionId) {
  const section = SECTIONS.find(s => s.id === sectionId);
  if (!section) {
    renderNotFound();
    return;
  }

  setContent(`
    <div class="loading-state">
      <div class="spinner"></div>
      <span>Loading quiz…</span>
    </div>
  `);
  scrollToTop();

  // Collect all problems for this section
  let allProblems = [];
  try {
    const loader = problemModules[sectionId];
    if (loader) {
      const mod = await loader();
      // Flatten all topic problems
      if (mod.PROBLEMS) {
        for (const topicId of Object.keys(mod.PROBLEMS)) {
          const probs = mod.PROBLEMS[topicId] || [];
          allProblems.push(...probs.map(p => ({ ...p, _topicId: topicId })));
        }
      }
    }
  } catch (err) {
    console.warn('[app] Quiz load error:', err);
  }

  if (allProblems.length === 0) {
    setContent(`
      <div class="quiz-header">
        <h1>${escapeHtml(section.title)} Quiz</h1>
      </div>
      <div class="card text-center" style="padding:3rem;">
        <p class="text-muted">No problems available for this section yet.</p>
        <a href="#/dashboard" class="btn btn-ghost" style="margin-top:1rem;">← Back to Dashboard</a>
      </div>
    `);
    return;
  }

  // Shuffle and take up to 10
  const shuffled = [...allProblems].sort(() => Math.random() - 0.5);
  const quizProblems = shuffled.slice(0, Math.min(10, shuffled.length));

  let currentIndex = 0;
  const answers = new Array(quizProblems.length).fill(null); // 'got-it' | 'struggled' | null

  function buildQuizPageHTML(index) {
    return `
      <div class="quiz-header">
        <a href="#/dashboard" class="text-muted text-sm" style="text-decoration:none;display:block;margin-bottom:0.5rem;">
          ← Back to Dashboard
        </a>
        <h1>${escapeHtml(section.title)} Quiz</h1>
        <p class="text-muted text-sm">${quizProblems.length} questions from across this section</p>
      </div>
      <div class="quiz-nav" id="quiz-nav">
        <button class="btn btn-ghost btn-sm" id="quiz-prev" ${index === 0 ? 'disabled' : ''}>← Prev</button>
        <span class="quiz-counter">Question ${index + 1} of ${quizProblems.length}</span>
        <button class="btn btn-ghost btn-sm" id="quiz-next"
          ${index === quizProblems.length - 1 ? 'disabled' : ''}>
          Next →
        </button>
        <button class="btn btn-primary btn-sm" id="quiz-finish"
          ${answers.every(a => a !== null) ? '' : 'disabled'}>
          Finish Quiz
        </button>
      </div>
      <div id="quiz-problem-area"></div>
    `;
  }

  const contentEl = document.getElementById('content');

  function renderQuizProblem(index) {
    const inner = contentEl.querySelector('.content-inner');
    if (!inner) return;
    inner.innerHTML = buildQuizPageHTML(index);

    const problemArea = inner.querySelector('#quiz-problem-area');
    const prob = quizProblems[index];
    const problemId = `quiz_${sectionId}_${prob._topicId}_${prob.id || index}`;

    // Intercept self-assess to record quiz answer
    renderProblem_quiz(prob, problemArea, problemId, (result) => {
      answers[index] = result;
      updateFinishBtn();
    });

    inner.querySelector('#quiz-prev')?.addEventListener('click', () => {
      if (index > 0) renderQuizProblem(index - 1);
    });
    inner.querySelector('#quiz-next')?.addEventListener('click', () => {
      if (index < quizProblems.length - 1) renderQuizProblem(index + 1);
    });
    inner.querySelector('#quiz-finish')?.addEventListener('click', showQuizResults);
  }

  function updateFinishBtn() {
    const btn = contentEl.querySelector('#quiz-finish');
    if (btn) btn.disabled = !answers.every(a => a !== null);
  }

  function showQuizResults() {
    const correct = answers.filter(a => a === 'got-it').length;
    const pct     = Math.round((correct / quizProblems.length) * 100);
    const color   = pct >= 80 ? 'var(--color-success)' : pct >= 60 ? 'var(--color-warning)' : 'var(--color-danger)';
    const message = pct >= 80
      ? 'Excellent work! You have a strong grasp of this material.'
      : pct >= 60
      ? 'Good effort! Review the problems you struggled with.'
      : 'Keep practicing — revisit the topic notes and try again.';

    const inner = contentEl.querySelector('.content-inner');
    if (inner) {
      inner.innerHTML = `
        <div class="quiz-score-summary">
          <h2>Quiz Complete!</h2>
          <div class="quiz-score-value" style="color:${color};">${correct} / ${quizProblems.length}</div>
          <div style="font-size:1.5rem;font-weight:700;color:${color};margin-bottom:0.5rem;">${pct}%</div>
          <p>${message}</p>
          <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;margin-top:1rem;">
            <button class="btn btn-primary" id="retake-quiz">Retake Quiz</button>
            <a href="#/dashboard" class="btn btn-ghost">Back to Dashboard</a>
          </div>
        </div>
      `;
      inner.querySelector('#retake-quiz')?.addEventListener('click', () => {
        window.location.hash = `#/quiz/${sectionId}`;
        renderQuizPage(sectionId);
      });
    }
  }

  contentEl.innerHTML = `<div class="content-inner"></div>`;
  renderQuizProblem(0);
}

/**
 * Variant of renderProblem for quiz mode: calls `onAnswer(result)` on self-assess.
 */
function renderProblem_quiz(problem, container, problemId, onAnswer) {
  // Import lazily to avoid circular — quiz.js is already imported at top
  import('./quiz.js').then(({ renderProblem }) => {
    renderProblem(problem, container, problemId);

    // Override self-assess buttons to also call onAnswer
    // We observe DOM mutations since renderProblem is async in terms of math
    const observer = new MutationObserver(() => {
      const selfAssess = container.querySelector('.self-assess');
      if (selfAssess && !selfAssess.dataset.quizWired) {
        selfAssess.dataset.quizWired = '1';
        selfAssess.querySelectorAll('[data-result]').forEach(btn => {
          btn.addEventListener('click', () => {
            onAnswer(btn.dataset.result);
          });
        });
      }
    });
    observer.observe(container, { childList: true, subtree: true });

    // Also check immediately (it may already be there)
    const selfAssess = container.querySelector('.self-assess');
    if (selfAssess && !selfAssess.dataset.quizWired) {
      selfAssess.dataset.quizWired = '1';
      selfAssess.querySelectorAll('[data-result]').forEach(btn => {
        btn.addEventListener('click', () => onAnswer(btn.dataset.result));
      });
    }
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Home / Landing
// ─────────────────────────────────────────────────────────────────────────────

function renderHome() {
  const chipsHTML = SECTIONS.map(section => {
    const topics = getTopicsBySection(section.id);
    return `
      <div style="margin-bottom:1.25rem;">
        <h3 style="font-size:1rem;margin-bottom:0.5rem;">
          ${section.icon} ${escapeHtml(section.title)}
        </h3>
        <div>
          ${topics.map(t => `
            <a href="#/topic/${escapeHtml(t.id)}" class="topic-chip">
              ${escapeHtml(t.title)}
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  setContent(`
    <div class="home-hero">
      <div class="hero-logo">∫</div>
      <h1>Calculus 2 Study Guide</h1>
      <p>
        Interactive notes, worked examples, visualizations, and practice problems
        covering all major Calc 2 topics.
      </p>
      <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
        <a href="#/dashboard" class="btn btn-primary">Go to Dashboard</a>
        <a href="#/topic/u-substitution" class="btn btn-ghost">Start with U-Sub →</a>
      </div>
    </div>

    <div class="card">
      <h2 class="card-title" style="margin-bottom:1rem;">Topics Covered</h2>
      ${chipsHTML}
    </div>
  `);
}

// ─────────────────────────────────────────────────────────────────────────────
// 404
// ─────────────────────────────────────────────────────────────────────────────

function renderNotFound() {
  setContent(`
    <div class="error-state">
      <h2>Page Not Found</h2>
      <p class="text-muted">The page you're looking for doesn't exist.</p>
      <a href="#/dashboard" class="btn btn-primary" style="margin-top:1rem;">Back to Dashboard</a>
    </div>
  `);
}

// ─────────────────────────────────────────────────────────────────────────────
// Utility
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

// ─────────────────────────────────────────────────────────────────────────────
// Bootstrap
// ─────────────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', init);
