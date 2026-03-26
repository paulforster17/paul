/**
 * visualizations/volumes.js
 * Disk/Washer and Shell method volume visualizations.
 */

const FUNCTIONS = {
  'x^2':       x => x * x,
  'sqrt(x)':   x => Math.sqrt(Math.max(0, x)),
  'sin(x)':    x => Math.sin(x),
  'x':         x => x,
  '2-x':       x => 2 - x,
  'x^3':       x => Math.pow(x, 3),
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

function numericalIntegrate(f, a, b, n = 1000) {
  const dx = (b - a) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += f(a + (i + 0.5) * dx);
  }
  return sum * dx;
}

export function init(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div class="viz-tabs">
      <button class="viz-tab active" data-tab="disk">Disk / Washer</button>
      <button class="viz-tab" data-tab="shell">Shell Method</button>
    </div>
    <div id="vol-tab-disk">
      <div class="viz-controls">
        <div class="viz-control-group">
          <label>Outer function R(x)
            <select id="disk-outer">
              ${Object.keys(FUNCTIONS).map(k => `<option value="${k}">${k}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="viz-control-group">
          <label>Inner function r(x)
            <select id="disk-inner">
              <option value="0">0 (solid disk)</option>
              ${Object.keys(FUNCTIONS).map(k => `<option value="${k}">${k}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="viz-control-group">
          <label>a = <span id="disk-a-val" style="color:var(--color-primary);">0</span>
            <input type="range" id="disk-a" min="0" max="3" value="0" step="0.1">
          </label>
        </div>
        <div class="viz-control-group">
          <label>b = <span id="disk-b-val" style="color:var(--color-primary);">2</span>
            <input type="range" id="disk-b" min="0" max="3" value="2" step="0.1">
          </label>
        </div>
      </div>
      <div id="disk-chart" class="plotly-chart"></div>
      <div class="viz-result">
        <span class="viz-result-label">Volume</span>
        <span class="viz-result-value" id="disk-vol">—</span>
        <span class="viz-result-detail">V = π ∫ (R² − r²) dx</span>
      </div>
    </div>
    <div id="vol-tab-shell" style="display:none;">
      <div class="viz-controls">
        <div class="viz-control-group">
          <label>f(x) (height of shell)
            <select id="shell-fn">
              ${Object.keys(FUNCTIONS).map(k => `<option value="${k}">${k}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="viz-control-group">
          <label>a = <span id="shell-a-val" style="color:var(--color-primary);">0</span>
            <input type="range" id="shell-a" min="0" max="3" value="0" step="0.1">
          </label>
        </div>
        <div class="viz-control-group">
          <label>b = <span id="shell-b-val" style="color:var(--color-primary);">2</span>
            <input type="range" id="shell-b" min="0" max="3" value="2" step="0.1">
          </label>
        </div>
      </div>
      <div id="shell-chart" class="plotly-chart"></div>
      <div class="viz-result">
        <span class="viz-result-label">Volume</span>
        <span class="viz-result-value" id="shell-vol">—</span>
        <span class="viz-result-detail">V = 2π ∫ x·f(x) dx</span>
      </div>
    </div>
  `;

  // Tab switching
  container.querySelectorAll('.viz-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      container.querySelectorAll('.viz-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const which = tab.dataset.tab;
      container.querySelector('#vol-tab-disk').style.display  = which === 'disk'  ? '' : 'none';
      container.querySelector('#vol-tab-shell').style.display = which === 'shell' ? '' : 'none';
      if (which === 'disk')  updateDisk();
      if (which === 'shell') updateShell();
    });
  });

  // ── Disk/Washer ──
  const diskOuter = container.querySelector('#disk-outer');
  const diskInner = container.querySelector('#disk-inner');
  const diskA     = container.querySelector('#disk-a');
  const diskAVal  = container.querySelector('#disk-a-val');
  const diskB     = container.querySelector('#disk-b');
  const diskBVal  = container.querySelector('#disk-b-val');
  const diskChart = container.querySelector('#disk-chart');
  const diskVol   = container.querySelector('#disk-vol');

  diskA.addEventListener('input', () => { diskAVal.textContent = diskA.value; updateDisk(); });
  diskB.addEventListener('input', () => { diskBVal.textContent = diskB.value; updateDisk(); });
  [diskOuter, diskInner].forEach(el => el.addEventListener('change', updateDisk));

  function updateDisk() {
    const R  = FUNCTIONS[diskOuter.value] || (x => x);
    const rFn = diskInner.value === '0' ? () => 0 : (FUNCTIONS[diskInner.value] || (() => 0));
    const a  = parseFloat(diskA.value);
    const b  = parseFloat(diskB.value);
    if (a >= b) return;

    const pts = 300;
    const xs  = Array.from({ length: pts }, (_, i) => a + (b - a) * i / (pts - 1));
    const Rys = xs.map(R);
    const rys = xs.map(rFn);

    // Build shaded region between r and R (cross-section profile)
    const upperX = [...xs, ...xs.slice().reverse()];
    const upperY = [...Rys, ...rys.slice().reverse()];

    const c = plotlyColors();
    const data = [
      {
        x: upperX, y: upperY,
        fill: 'toself',
        fillcolor: 'rgba(66, 99, 235, 0.2)',
        line: { color: 'transparent' },
        name: 'Region',
        type: 'scatter', mode: 'lines',
      },
      { x: xs, y: Rys, name: 'R(x)', type: 'scatter', mode: 'lines',
        line: { color: '#4263eb', width: 2.5 } },
      { x: xs, y: rys, name: 'r(x)', type: 'scatter', mode: 'lines',
        line: { color: '#c92a2a', width: 2.5, dash: 'dash' } },
      // Mirror below x-axis (visual suggestion of rotation)
      { x: xs, y: Rys.map(v => -v), name: '', type: 'scatter', mode: 'lines',
        line: { color: '#4263eb', width: 1, dash: 'dot' }, showlegend: false },
      { x: xs, y: rys.map(v => -v), name: '', type: 'scatter', mode: 'lines',
        line: { color: '#c92a2a', width: 1, dash: 'dot' }, showlegend: false },
    ];

    const layout = {
      paper_bgcolor: c.paper, plot_bgcolor: c.plot,
      font: { color: c.text, size: 12 },
      margin: { t: 20, r: 20, b: 40, l: 50 },
      xaxis: { gridcolor: c.grid, zeroline: true, zerolinecolor: c.grid, title: 'x' },
      yaxis: { gridcolor: c.grid, zeroline: true, zerolinecolor: c.grid, title: 'y' },
      legend: { orientation: 'h', y: -0.12 },
    };

    window.Plotly.react(diskChart, data, layout, { responsive: true, displayModeBar: false });

    const vol = Math.PI * numericalIntegrate(x => Math.pow(Math.max(0, R(x)), 2) - Math.pow(Math.max(0, rFn(x)), 2), a, b);
    diskVol.textContent = vol.toFixed(5) + ' ≈ ' + (vol / Math.PI).toFixed(5) + 'π';
  }

  // ── Shell Method ──
  const shellFn    = container.querySelector('#shell-fn');
  const shellA     = container.querySelector('#shell-a');
  const shellAVal  = container.querySelector('#shell-a-val');
  const shellB     = container.querySelector('#shell-b');
  const shellBVal  = container.querySelector('#shell-b-val');
  const shellChart = container.querySelector('#shell-chart');
  const shellVol   = container.querySelector('#shell-vol');

  shellA.addEventListener('input', () => { shellAVal.textContent = shellA.value; updateShell(); });
  shellB.addEventListener('input', () => { shellBVal.textContent = shellB.value; updateShell(); });
  shellFn.addEventListener('change', updateShell);

  function updateShell() {
    const f = FUNCTIONS[shellFn.value] || (x => x);
    const a = parseFloat(shellA.value);
    const b = parseFloat(shellB.value);
    if (a >= b) return;

    const pts = 300;
    const xs  = Array.from({ length: pts }, (_, i) => a + (b - a) * i / (pts - 1));
    const ys  = xs.map(f);

    // Show shell "heights" as a shaded region from 0
    const c = plotlyColors();
    const data = [
      {
        x: [...xs, ...xs.slice().reverse()],
        y: [...ys, new Array(pts).fill(0)],
        fill: 'toself',
        fillcolor: 'rgba(47, 158, 68, 0.2)',
        line: { color: 'transparent' },
        name: 'Shell Region',
        type: 'scatter', mode: 'lines',
      },
      { x: xs, y: ys, name: 'f(x)', type: 'scatter', mode: 'lines',
        line: { color: '#2f9e44', width: 2.5 } },
      { x: xs, y: new Array(pts).fill(0), name: 'x-axis', type: 'scatter', mode: 'lines',
        line: { color: c.grid, width: 1 }, showlegend: false },
    ];

    const layout = {
      paper_bgcolor: c.paper, plot_bgcolor: c.plot,
      font: { color: c.text, size: 12 },
      margin: { t: 20, r: 20, b: 40, l: 50 },
      xaxis: { gridcolor: c.grid, zeroline: true, title: 'x (= shell radius)' },
      yaxis: { gridcolor: c.grid, zeroline: true, title: 'y (= shell height)' },
      legend: { orientation: 'h', y: -0.12 },
    };

    window.Plotly.react(shellChart, data, layout, { responsive: true, displayModeBar: false });

    const vol = 2 * Math.PI * numericalIntegrate(x => x * Math.max(0, f(x)), a, b);
    shellVol.textContent = vol.toFixed(5) + ' ≈ ' + (vol / Math.PI).toFixed(5) + 'π';
  }

  // Initial renders
  updateDisk();

  // Re-render on theme change
  const observer = new MutationObserver(() => {
    const active = container.querySelector('.viz-tab.active')?.dataset.tab;
    if (active === 'disk')  updateDisk();
    if (active === 'shell') updateShell();
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
}
