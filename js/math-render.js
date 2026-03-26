/**
 * math-render.js
 * Wrappers around KaTeX for rendering mathematical expressions.
 * KaTeX is loaded via CDN as window.katex / window.renderMathInElement.
 */

/**
 * Renders all math in `container` using KaTeX auto-render.
 * Supports: \(...\) inline, \[...\] display, $$...$$ display, $...$ inline.
 * Gracefully no-ops if KaTeX is not yet available.
 *
 * @param {HTMLElement} container
 */
export function renderMath(container) {
  if (!container) return;

  // KaTeX auto-render may not be loaded immediately (deferred scripts).
  // Retry a few times with short delays.
  const attempt = (retriesLeft) => {
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: '$$',   right: '$$',   display: true  },
            { left: '\\[',  right: '\\]',  display: true  },
            { left: '$',    right: '$',    display: false },
            { left: '\\(',  right: '\\)',  display: false },
          ],
          throwOnError: false,
          errorColor: '#c92a2a',
          strict: false,
          trust: false,
        });
      } catch (err) {
        console.warn('[math-render] renderMathInElement error:', err);
      }
    } else if (retriesLeft > 0) {
      setTimeout(() => attempt(retriesLeft - 1), 150);
    }
    // If KaTeX never loads, the raw LaTeX source is still readable.
  };

  attempt(10);
}

/**
 * Renders a single LaTeX string to an HTML string using katex.renderToString.
 * Falls back to a <code> element if KaTeX is unavailable or throws.
 *
 * @param {string} latex  - LaTeX source (without delimiters)
 * @param {boolean} displayMode - true for block/display math
 * @returns {string}  HTML string
 */
export function renderLatex(latex, displayMode = false) {
  if (!latex) return '';

  if (typeof window.katex !== 'undefined') {
    try {
      return window.katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        errorColor: '#c92a2a',
        strict: false,
        trust: false,
      });
    } catch (err) {
      console.warn('[math-render] katex.renderToString error:', err);
    }
  }

  // Graceful fallback
  return `<code>${escapeHtml(latex)}</code>`;
}

/**
 * Escapes HTML special characters.
 * Used in fallback rendering only.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
