/**
 * visualizations/riemann.js
 * Interactive Riemann Sum approximation using Plotly.
 */

const FUNCTIONS = {
  'x^2':         x => x * x,
  'sin(x)':      x => Math.sin(x),
  'cos(x)':      x => Math.cos(x),
  'sqrt(x)':     x => Math.sqrt(Math.max(0, x)),
  'e^x':         x => Math.exp(x),
  'x^3 - x':     x => x * x * x - x,
  '1/(1+x^2)':   x => 1 / (1 + x * x),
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
        <label>Function
          <select id="riemann-fn">
            ${Object.keys(FUNCTIONS).map(k => `<option value="${k}">${k}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="viz-control-group">
        <label>a (left bound)
          <input type="number" id="riemann-a" value="0" step="0.5" style="width:80px;">
        </label>
      </div>
      <div class="viz-control-group">
        <label>b (right bound)
          <input type="number" id="riemann-b" value="2" step="0.5" style="width:80px;">
        </label>
      </div>
      <div class="viz-control-group">
        <label>n = <span id="riemann-n-val" style="color:var(--color-primary);">8</span>
          <input type="range" id="riemann-n" min="1" max="100" value="8">
        </label>
      </div>
      <div class="viz-control-group">
        <label>Method
          <select id="riemann-method">
            <option value="left">Left</option>
            <option value="right">Right</option>
            <option value="midpoint" selected>Midpoint</option>
          </select>
        </label>
      </div>
    </div>
    <div id="riemann-chart" class="plotly-chart"></div>
    <div class="viz-result">
      <span class="viz-result-label">Approximation</span>
      <span class="viz-result-value" id="riemann-approx">—</span>
      <span class="viz-result-detail" id="riemann-exact">Exact: —</span>
    </div>
  `;

  const chart   = container.querySelector('#riemann-chart');
  const fnSel   = container.querySelector('#riemann-fn');
  const aInput  = container.querySelector('#riemann-a');
  const bInput  = container.querySelector('#riemann-b');
  const nSlider = container.querySelector('#riemann-n');
  const nVal    = container.querySelector('#riemann-n-val');
  const methSel = container.querySelector('#riemann-method');
  const approxEl = container.querySelector('#riemann-approx');
  const exactEl  = container.querySelector('#riemann-exact');

  nSlider.addEventListener('input', () => { nVal.textContent = nSlider.value; update(); });
  [fnSel, aInput, bInput, methSel].forEach(el => el.addEventListener('change', update));

  function update() {
    const fn     = FUNCTIONS[fnSel.value] || (x => x);
    const a      = parseFloat(aInput.value) || 0;
    const b      = parseFloat(bInput.value) || 2;
    const n      = parseInt(nSlider.value, 10) || 8;
    const method = methSel.value;

    if (a >= b) return;

    const dx = (b - a) / n;
    let rSum = 0;
    const rectX = [], rectY = [];

    for (let i = 0; i < n; i++) {
      const xL = a + i * dx;
      const xR = xL + dx;
      let xStar;
      if (method === 'left')     xStar = xL;
      else if (method === 'right') xStar = xR;
      else                         xStar = (xL + xR) / 2;

      const h = fn(xStar);
      rSum += h * dx;

      // Outline each rectangle
      rectX.push(xL, xL, xR, xR, xL, null);
      rectY.push(0,  h,  h,  0,  0,  null);
    }

    // Smooth curve
    const pts = 400;
    const curveX = Array.from({ length: pts }, (_, i) => a + (b - a) * i / (pts - 1));
    const curveY = curveX.map(fn);

    const c = plotlyColors();

    const data = [
      {
        x: rectX, y: rectY,
        type: 'scatter', mode: 'lines',
        fill: 'tozeroy',
        fillcolor: 'rgba(66, 99, 235, 0.25)',
        line: { color: 'rgba(66, 99, 235, 0.7)', width: 1 },
        name: 'Rectangles',
      },
      {
        x: curveX, y: curveY,
        type: 'scatter', mode: 'lines',
        line: { color: '#c92a2a', width: 2.5 },
        name: fnSel.value,
      },
    ];

    const layout = {
      paper_bgcolor: c.paper, plot_bgcolor: c.plot,
      font: { color: c.text, size: 12 },
      margin: { t: 30, r: 20, b: 40, l: 50 },
      xaxis: { gridcolor: c.grid, zeroline: true, zerolinecolor: c.grid, title: 'x' },
      yaxis: { gridcolor: c.grid, zeroline: true, zerolinecolor: c.grid, title: 'y' },
      legend: { orientation: 'h', y: -0.12 },
      showlegend: true,
    };

    window.Plotly.react(chart, data, layout, { responsive: true, displayModeBar: false });

    approxEl.textContent = rSum.toFixed(6);

    // Numerical exact integral (rectangle sum with 10000 slices)
    const exactDx = (b - a) / 10000;
    let exact = 0;
    for (let i = 0; i < 10000; i++) {
      exact += fn(a + (i + 0.5) * exactDx) * exactDx;
    }
    exactEl.textContent = `Exact ≈ ${exact.toFixed(6)} | Error: ${Math.abs(rSum - exact).toFixed(6)}`;
  }

  update();

  // Re-render on theme change
  window.addEventListener('themechange', update);
  const observer = new MutationObserver(update);
  observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
}
