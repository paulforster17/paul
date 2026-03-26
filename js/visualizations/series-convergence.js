/**
 * visualizations/series-convergence.js
 * Visualizes partial sums of famous series using Plotly.
 */

const SERIES = {
  'Geometric (r=0.5)': {
    term:       n => Math.pow(0.5, n),
    partialSum: N => 2 * (1 - Math.pow(0.5, N + 1)),
    trueSum:    2,
    converges:  true,
    formula:    '∑ (1/2)^n = 2',
  },
  'Geometric (r=0.9)': {
    term:       n => Math.pow(0.9, n),
    partialSum: N => 10 * (1 - Math.pow(0.9, N + 1)),
    trueSum:    10,
    converges:  true,
    formula:    '∑ (0.9)^n = 10',
  },
  'p-series (p=2)': {
    term:       n => 1 / (n * n),
    partialSum: N => { let s = 0; for (let i = 1; i <= N + 1; i++) s += 1 / (i * i); return s; },
    trueSum:    Math.PI * Math.PI / 6,
    converges:  true,
    formula:    '∑ 1/n² = π²/6 ≈ 1.645',
  },
  'Harmonic (p=1) — diverges': {
    term:       n => 1 / (n + 1),
    partialSum: N => { let s = 0; for (let i = 1; i <= N + 1; i++) s += 1 / i; return s; },
    trueSum:    Infinity,
    converges:  false,
    formula:    '∑ 1/n diverges',
  },
  'Alternating harmonic': {
    term:       n => Math.pow(-1, n) / (n + 1),
    partialSum: N => { let s = 0; for (let i = 0; i <= N; i++) s += Math.pow(-1, i) / (i + 1); return s; },
    trueSum:    Math.log(2),
    converges:  true,
    formula:    '∑ (-1)^n/(n+1) = ln 2 ≈ 0.693',
  },
  'Telescoping ∑1/(n(n+1))': {
    term:       n => 1 / ((n + 1) * (n + 2)),
    partialSum: N => 1 - 1 / (N + 2),
    trueSum:    1,
    converges:  true,
    formula:    '∑ 1/(n(n+1)) = 1',
  },
};

function plotlyColors() {
  const dark = document.body.dataset.theme === 'dark';
  return {
    paper: dark ? '#161b22' : '#ffffff',
    plot:  dark ? '#161b22' : '#ffffff',
    grid:  dark ? '#30363d' : '#dee2e6',
    text:  dark ? '#e6edf3' : '#212529',
  };
}

export function init(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div class="viz-controls">
      <div class="viz-control-group">
        <label>Series
          <select id="series-sel">
            ${Object.keys(SERIES).map(k => `<option value="${k}">${k}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="viz-control-group">
        <label>Terms N = <span id="series-n-val" style="color:var(--color-primary);">30</span>
          <input type="range" id="series-n" min="5" max="100" value="30" step="1">
        </label>
      </div>
      <div class="viz-control-group">
        <label>Show
          <select id="series-view">
            <option value="partial">Partial Sums S_N</option>
            <option value="terms">Individual Terms a_n</option>
            <option value="both">Both</option>
          </select>
        </label>
      </div>
    </div>
    <div id="series-chart" class="plotly-chart"></div>
    <div class="viz-result" style="gap:1rem;flex-wrap:wrap;">
      <span class="viz-result-label">S_N</span>
      <span class="viz-result-value" id="series-sn">—</span>
      <span id="series-conv-badge" class="convergence-indicator unknown">—</span>
      <span class="viz-result-detail" id="series-formula">—</span>
    </div>
  `;

  const sel    = container.querySelector('#series-sel');
  const nSlider = container.querySelector('#series-n');
  const nVal   = container.querySelector('#series-n-val');
  const view   = container.querySelector('#series-view');
  const chart  = container.querySelector('#series-chart');
  const snEl   = container.querySelector('#series-sn');
  const badge  = container.querySelector('#series-conv-badge');
  const fmla   = container.querySelector('#series-formula');

  nSlider.addEventListener('input', () => { nVal.textContent = nSlider.value; update(); });
  [sel, view].forEach(el => el.addEventListener('change', update));

  function update() {
    const spec = SERIES[sel.value];
    const N    = parseInt(nSlider.value, 10);
    const mode = view.value;
    const ns   = Array.from({ length: N }, (_, i) => i);

    const partials = ns.map((_, i) => spec.partialSum(i));
    const terms    = ns.map(n => spec.term(n));

    const c = plotlyColors();
    const data = [];

    if (mode === 'partial' || mode === 'both') {
      data.push({
        x: ns, y: partials,
        type: 'scatter', mode: 'lines+markers',
        name: 'S_N (partial sum)',
        line: { color: '#4263eb', width: 2 },
        marker: { size: 4, color: '#4263eb' },
      });
      // True sum line (if finite)
      if (isFinite(spec.trueSum)) {
        data.push({
          x: [0, N - 1], y: [spec.trueSum, spec.trueSum],
          type: 'scatter', mode: 'lines',
          name: `True sum = ${spec.trueSum.toFixed(4)}`,
          line: { color: '#2f9e44', width: 1.5, dash: 'dash' },
        });
      }
    }

    if (mode === 'terms' || mode === 'both') {
      data.push({
        x: ns, y: terms,
        type: 'bar',
        name: 'a_n (terms)',
        marker: { color: 'rgba(230, 119, 0, 0.55)' },
        yaxis: mode === 'both' ? 'y2' : 'y',
      });
    }

    const layout = {
      paper_bgcolor: c.paper, plot_bgcolor: c.plot,
      font: { color: c.text, size: 12 },
      margin: { t: 20, r: mode === 'both' ? 60 : 20, b: 40, l: 60 },
      xaxis: { gridcolor: c.grid, zeroline: false, title: 'n' },
      yaxis: { gridcolor: c.grid, zeroline: true, zerolinecolor: c.grid, title: mode !== 'terms' ? 'S_N' : 'a_n' },
      legend: { orientation: 'h', y: -0.15 },
    };

    if (mode === 'both') {
      layout.yaxis2 = {
        overlaying: 'y', side: 'right',
        gridcolor: c.grid, zeroline: false,
        title: 'a_n',
      };
    }

    window.Plotly.react(chart, data, layout, { responsive: true, displayModeBar: false });

    const sN = spec.partialSum(N - 1);
    snEl.textContent = isFinite(sN) ? sN.toFixed(6) : '∞ (diverges)';

    if (spec.converges) {
      badge.className = 'convergence-indicator converges';
      badge.textContent = `Converges → ${isFinite(spec.trueSum) ? spec.trueSum.toFixed(5) : ''}`;
    } else {
      badge.className = 'convergence-indicator diverges';
      badge.textContent = 'Diverges';
    }

    fmla.textContent = spec.formula;
  }

  update();

  const observer = new MutationObserver(update);
  observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
}
