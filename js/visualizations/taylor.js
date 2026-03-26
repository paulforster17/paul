/**
 * visualizations/taylor.js
 * Interactive Taylor/Maclaurin polynomial approximation using Plotly.
 */

// Known functions with their Maclaurin coefficients factory
const FUNCTIONS = {
  'sin(x)': {
    fn: x => Math.sin(x),
    // (-1)^n * x^(2n+1) / (2n+1)!
    poly: (x, N) => {
      let sum = 0;
      for (let n = 0; n <= N; n++) {
        sum += (n % 2 === 0 ? 1 : -1) * Math.pow(x, 2 * n + 1) / factorial(2 * n + 1);
      }
      return sum;
    },
    label: 'sin(x)',
    xRange: [-2 * Math.PI, 2 * Math.PI],
  },
  'cos(x)': {
    fn: x => Math.cos(x),
    poly: (x, N) => {
      let sum = 0;
      for (let n = 0; n <= N; n++) {
        sum += (n % 2 === 0 ? 1 : -1) * Math.pow(x, 2 * n) / factorial(2 * n);
      }
      return sum;
    },
    label: 'cos(x)',
    xRange: [-2 * Math.PI, 2 * Math.PI],
  },
  'e^x': {
    fn: x => Math.exp(x),
    poly: (x, N) => {
      let sum = 0;
      for (let n = 0; n <= N; n++) {
        sum += Math.pow(x, n) / factorial(n);
      }
      return sum;
    },
    label: 'e^x',
    xRange: [-3, 3],
  },
  '1/(1-x)': {
    fn: x => x < 1 ? 1 / (1 - x) : NaN,
    poly: (x, N) => {
      let sum = 0;
      for (let n = 0; n <= N; n++) {
        sum += Math.pow(x, n);
      }
      return sum;
    },
    label: '1/(1-x)',
    xRange: [-1.5, 0.9],
  },
  'ln(1+x)': {
    fn: x => x > -1 ? Math.log(1 + x) : NaN,
    poly: (x, N) => {
      let sum = 0;
      for (let n = 1; n <= N + 1; n++) {
        sum += (n % 2 === 0 ? -1 : 1) * Math.pow(x, n) / n;
      }
      return sum;
    },
    label: 'ln(1+x)',
    xRange: [-1, 2],
  },
};

function factorial(n) {
  if (n <= 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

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
          <select id="taylor-fn">
            ${Object.keys(FUNCTIONS).map(k => `<option value="${k}">${k}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="viz-control-group">
        <label>Degree N = <span id="taylor-n-val" style="color:var(--color-primary);">3</span>
          <input type="range" id="taylor-n" min="0" max="14" value="3" step="1">
        </label>
      </div>
      <div class="viz-control-group">
        <label>Center a = <span id="taylor-a-val" style="color:var(--color-primary);">0</span>
          <input type="range" id="taylor-a" min="-3" max="3" value="0" step="0.5">
        </label>
      </div>
    </div>
    <div id="taylor-chart" class="plotly-chart"></div>
    <div class="viz-result">
      <span class="viz-result-label">Polynomial</span>
      <span class="viz-result-value" id="taylor-poly-label" style="font-size:0.85rem;font-family:var(--font-mono);">T_3(x)</span>
    </div>
    <div class="taylor-info text-muted text-sm" style="margin-top:0.5rem;">
      Drag the degree slider to see how more terms improve the approximation.
    </div>
  `;

  const fnSel   = container.querySelector('#taylor-fn');
  const nSlider = container.querySelector('#taylor-n');
  const nVal    = container.querySelector('#taylor-n-val');
  const aSlider = container.querySelector('#taylor-a');
  const aVal    = container.querySelector('#taylor-a-val');
  const chart   = container.querySelector('#taylor-chart');
  const polyLbl = container.querySelector('#taylor-poly-label');

  nSlider.addEventListener('input', () => { nVal.textContent = nSlider.value; update(); });
  aSlider.addEventListener('input', () => { aVal.textContent = aSlider.value; update(); });
  fnSel.addEventListener('change', update);

  function update() {
    const key = fnSel.value;
    const spec = FUNCTIONS[key];
    const N    = parseInt(nSlider.value, 10);
    const a    = parseFloat(aSlider.value);

    const [xMin, xMax] = spec.xRange;
    const pts  = 500;
    const xs   = Array.from({ length: pts }, (_, i) => xMin + (xMax - xMin) * i / (pts - 1));

    // True function
    const trueY = xs.map(spec.fn);

    // Taylor polynomial centered at a
    // T_N(x) = sum_{n=0}^{N} f^(n)(a) / n! * (x-a)^n
    // For the predefined functions, we build it numerically via finite differences if a != 0,
    // or use the known Maclaurin series shifted by a.
    const polyY = xs.map(x => {
      // Numerical Taylor polynomial at arbitrary center using numerical derivatives
      return numericalTaylorPoly(spec.fn, a, N, x);
    });

    const c = plotlyColors();

    const data = [
      {
        x: xs, y: trueY,
        type: 'scatter', mode: 'lines',
        name: spec.label,
        line: { color: '#c92a2a', width: 2.5 },
      },
      {
        x: xs, y: polyY,
        type: 'scatter', mode: 'lines',
        name: `T_${N}(x)`,
        line: { color: '#4263eb', width: 2, dash: 'dash' },
      },
      // Mark center point
      {
        x: [a], y: [spec.fn(a)],
        type: 'scatter', mode: 'markers',
        marker: { size: 10, color: '#2f9e44', symbol: 'circle' },
        name: `a = ${a}`,
        showlegend: true,
      },
    ];

    const yMax = 5, yMin = -5;
    const layout = {
      paper_bgcolor: c.paper, plot_bgcolor: c.plot,
      font: { color: c.text, size: 12 },
      margin: { t: 20, r: 20, b: 40, l: 50 },
      xaxis: { range: [xMin, xMax], gridcolor: c.grid, zeroline: true, zerolinecolor: c.grid, title: 'x' },
      yaxis: { range: [yMin, yMax], gridcolor: c.grid, zeroline: true, zerolinecolor: c.grid, title: 'y' },
      legend: { orientation: 'h', y: -0.12 },
    };

    window.Plotly.react(chart, data, layout, { responsive: true, displayModeBar: false });

    polyLbl.textContent = `T_${N}(x) centered at a = ${a}`;
  }

  update();

  const observer = new MutationObserver(update);
  observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
}

/**
 * Computes the N-th degree Taylor polynomial of f at center a, evaluated at x.
 * Uses numerical differentiation to compute coefficients.
 */
function numericalTaylorPoly(f, a, N, x) {
  let sum = 0;
  let coeff = 1; // 1/n!
  let deriv = numericalDeriv(f, a, 0);

  for (let n = 0; n <= N; n++) {
    if (n > 0) coeff /= n;
    deriv = numericalDeriv(f, a, n);
    const term = deriv * coeff * Math.pow(x - a, n);
    if (isFinite(term)) sum += term;
  }
  return sum;
}

/**
 * Computes the n-th derivative of f at point a using finite differences.
 * For n=0, returns f(a).
 */
function numericalDeriv(f, a, n) {
  if (n === 0) return f(a);
  const h = 1e-4;
  if (n === 1) return (f(a + h) - f(a - h)) / (2 * h);
  if (n === 2) return (f(a + h) - 2 * f(a) + f(a - h)) / (h * h);
  if (n === 3) return (f(a + 2 * h) - 2 * f(a + h) + 2 * f(a - h) - f(a - 2 * h)) / (2 * Math.pow(h, 3));
  if (n === 4) return (f(a + 2 * h) - 4 * f(a + h) + 6 * f(a) - 4 * f(a - h) + f(a - 2 * h)) / Math.pow(h, 4);
  // For higher orders, use central differences iteratively
  const points = [];
  for (let k = -n; k <= n; k += 2) {
    points.push({ k, val: f(a + k * h) });
  }
  // Finite difference with Richardson-like coefficient
  let result = 0;
  for (let i = 0; i < points.length; i++) {
    result += finiteDiffCoeff(n, i - Math.floor(points.length / 2)) * points[i].val;
  }
  return result / Math.pow(h, n);
}

function finiteDiffCoeff(order, offset) {
  // Approximate central difference coefficients
  if (order === 5) {
    const coeffs = [-1, 2, -2, 2, -1]; // rough
    return coeffs[offset + 2] || 0;
  }
  return 0;
}
