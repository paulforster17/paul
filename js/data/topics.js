/**
 * topics.js
 * Defines all sections, topics, and helper utilities for the Calc 2 Study Guide.
 */

export const SECTIONS = [
  { id: 'integration',  title: 'Integration Techniques',    icon: '∫' },
  { id: 'applications', title: 'Applications of Integration', icon: '⌀' },
  { id: 'series',       title: 'Sequences & Series',         icon: 'Σ' },
  { id: 'parametric',   title: 'Parametric & Polar',         icon: 'θ' },
];

export const TOPICS = [
  // ── Integration Techniques ──────────────────────────────
  {
    id: 'u-substitution',
    title: 'U-Substitution',
    section: 'integration',
    order: 1,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },
  {
    id: 'integration-by-parts',
    title: 'Integration by Parts',
    section: 'integration',
    order: 2,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 25,
  },
  {
    id: 'trig-integrals',
    title: 'Trigonometric Integrals',
    section: 'integration',
    order: 3,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 25,
  },
  {
    id: 'trig-substitution',
    title: 'Trigonometric Substitution',
    section: 'integration',
    order: 4,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 30,
  },
  {
    id: 'partial-fractions',
    title: 'Partial Fractions',
    section: 'integration',
    order: 5,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 30,
  },
  {
    id: 'improper-integrals',
    title: 'Improper Integrals',
    section: 'integration',
    order: 6,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 25,
  },

  // ── Applications of Integration ─────────────────────────
  {
    id: 'riemann-sums',
    title: 'Riemann Sums',
    section: 'applications',
    order: 1,
    hasVisualization: true,
    visualizationId: 'riemann',
    estimatedMinutes: 20,
  },
  {
    id: 'area-between-curves',
    title: 'Area Between Curves',
    section: 'applications',
    order: 2,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },
  {
    id: 'disk-washer-method',
    title: 'Disk / Washer Method',
    section: 'applications',
    order: 3,
    hasVisualization: true,
    visualizationId: 'volumes',
    estimatedMinutes: 30,
  },
  {
    id: 'shell-method',
    title: 'Shell Method',
    section: 'applications',
    order: 4,
    hasVisualization: true,
    visualizationId: 'volumes',
    estimatedMinutes: 30,
  },
  {
    id: 'arc-length',
    title: 'Arc Length',
    section: 'applications',
    order: 5,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },

  // ── Sequences & Series ───────────────────────────────────
  {
    id: 'sequences',
    title: 'Sequences',
    section: 'series',
    order: 1,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },
  {
    id: 'series-intro',
    title: 'Introduction to Series',
    section: 'series',
    order: 2,
    hasVisualization: true,
    visualizationId: 'series-convergence',
    estimatedMinutes: 25,
  },
  {
    id: 'divergence-integral-tests',
    title: 'Divergence & Integral Tests',
    section: 'series',
    order: 3,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 25,
  },
  {
    id: 'comparison-tests',
    title: 'Comparison Tests',
    section: 'series',
    order: 4,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },
  {
    id: 'ratio-root-tests',
    title: 'Ratio & Root Tests',
    section: 'series',
    order: 5,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },
  {
    id: 'alternating-series',
    title: 'Alternating Series',
    section: 'series',
    order: 6,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },
  {
    id: 'power-series',
    title: 'Power Series',
    section: 'series',
    order: 7,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 30,
  },
  {
    id: 'taylor-series',
    title: 'Taylor & Maclaurin Series',
    section: 'series',
    order: 8,
    hasVisualization: true,
    visualizationId: 'taylor',
    estimatedMinutes: 35,
  },

  // ── Parametric & Polar ───────────────────────────────────
  {
    id: 'parametric-curves',
    title: 'Parametric Curves',
    section: 'parametric',
    order: 1,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },
  {
    id: 'polar-coordinates',
    title: 'Polar Coordinates',
    section: 'parametric',
    order: 2,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 20,
  },
  {
    id: 'polar-area-arc-length',
    title: 'Polar Area & Arc Length',
    section: 'parametric',
    order: 3,
    hasVisualization: false,
    visualizationId: null,
    estimatedMinutes: 25,
  },
  {
    id: 'polar-plotter',
    title: 'Polar Curve Plotter',
    section: 'parametric',
    order: 4,
    hasVisualization: true,
    visualizationId: 'polar',
    estimatedMinutes: 15,
  },
];

/**
 * O(1) lookup map: topicId → topic object
 */
export const TOPIC_MAP = Object.fromEntries(TOPICS.map(t => [t.id, t]));

/**
 * Returns all topics for a given section, sorted by order.
 * @param {string} sectionId
 * @returns {Array}
 */
export function getTopicsBySection(sectionId) {
  return TOPICS
    .filter(t => t.section === sectionId)
    .sort((a, b) => a.order - b.order);
}
