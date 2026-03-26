/**
 * visualizations/polar.js
 * Interactive polar curve plotter using D3/SVG.
 * Parses a safe subset of math expressions — no eval().
 */

// ─────────────────────────────────────────────────────────────────────────────
// Safe expression evaluator (no eval)
// Supports: +, -, *, /, ^, (), abs, sqrt, sin, cos, tan, PI, theta
// ─────────────────────────────────────────────────────────────────────────────

function tokenize(expr) {
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    if (/\s/.test(expr[i])) { i++; continue; }
    if (/\d|\./.test(expr[i])) {
      let num = '';
      while (i < expr.length && /\d|\./.test(expr[i])) num += expr[i++];
      tokens.push({ type: 'num', val: parseFloat(num) });
    } else if (/[a-zA-Z_]/.test(expr[i])) {
      let id = '';
      while (i < expr.length && /[a-zA-Z_0-9]/.test(expr[i])) id += expr[i++];
      tokens.push({ type: 'id', val: id });
    } else if (['+', '-', '*', '/', '^', '(', ')', ','].includes(expr[i])) {
      tokens.push({ type: 'op', val: expr[i++] });
    } else {
      i++;
    }
  }
  return tokens;
}

class Parser {
  constructor(tokens, theta) {
    this.tokens = tokens;
    this.pos    = 0;
    this.theta  = theta;
  }
  peek() { return this.tokens[this.pos]; }
  consume(v) {
    const t = this.tokens[this.pos++];
    if (v && t?.val !== v) throw new Error(`Expected ${v}, got ${t?.val}`);
    return t;
  }
  parseExpr() { return this.parseAdd(); }
  parseAdd() {
    let left = this.parseMul();
    while (this.peek()?.val === '+' || this.peek()?.val === '-') {
      const op = this.consume().val;
      const right = this.parseMul();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }
  parseMul() {
    let left = this.parsePow();
    while (this.peek()?.val === '*' || this.peek()?.val === '/') {
      const op = this.consume().val;
      const right = this.parsePow();
      left = op === '*' ? left * right : left / right;
    }
    return left;
  }
  parsePow() {
    let base = this.parseUnary();
    if (this.peek()?.val === '^') {
      this.consume('^');
      const exp = this.parseUnary();
      return Math.pow(base, exp);
    }
    return base;
  }
  parseUnary() {
    if (this.peek()?.val === '-') { this.consume('-'); return -this.parsePrimary(); }
    if (this.peek()?.val === '+') { this.consume('+'); }
    return this.parsePrimary();
  }
  parsePrimary() {
    const t = this.peek();
    if (!t) return 0;
    if (t.type === 'num') { this.pos++; return t.val; }
    if (t.type === 'id') {
      this.pos++;
      const name = t.val.toLowerCase();
      if (name === 'pi') return Math.PI;
      if (name === 'e')  return Math.E;
      if (name === 'theta') return this.theta;
      // Functions
      if (this.peek()?.val === '(') {
        this.consume('(');
        const arg = this.parseExpr();
        this.consume(')');
        switch (name) {
          case 'sin':  return Math.sin(arg);
          case 'cos':  return Math.cos(arg);
          case 'tan':  return Math.tan(arg);
          case 'abs':  return Math.abs(arg);
          case 'sqrt': return Math.sqrt(Math.max(0, arg));
          case 'exp':  return Math.exp(arg);
          case 'ln':   return Math.log(Math.max(0, arg));
          case 'log':  return Math.log10(Math.max(0, arg));
          default: return 0;
        }
      }
      // Constants as identifiers without parens
      if (name === 'sin' || name === 'cos') return 0;
      return 0;
    }
    if (t.val === '(') {
      this.consume('(');
      const val = this.parseExpr();
      this.consume(')');
      return val;
    }
    return 0;
  }
}

function evalPolar(expr, theta) {
  try {
    const tokens = tokenize(expr);
    const parser = new Parser(tokens, theta);
    const result = parser.parseExpr();
    return isFinite(result) ? result : NaN;
  } catch {
    return NaN;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Preset curves
// ─────────────────────────────────────────────────────────────────────────────

const PRESETS = {
  'Cardioid':            '1 + cos(theta)',
  '4-Petal Rose':        'cos(2*theta)',
  '3-Petal Rose':        'cos(3*theta)',
  'Lemniscate':          'sqrt(abs(cos(2*theta)))',
  'Archimedean Spiral':  'theta / (2*PI)',
  'Limaçon':             '1 + 2*cos(theta)',
  'Circle':              '2',
  'Dimpled Limaçon':     '2 + cos(theta)',
};

export function init(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div class="viz-controls">
      <div class="viz-control-group" style="flex:2;">
        <label>r = f(θ)
          <input type="text" id="polar-expr" value="1 + cos(theta)"
                 placeholder="e.g., 1 + cos(theta)" style="width:100%;">
        </label>
      </div>
      <div class="viz-control-group">
        <label>Preset
          <select id="polar-preset">
            <option value="">— Choose —</option>
            ${Object.keys(PRESETS).map(k => `<option value="${k}">${k}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="viz-control-group">
        <label>θ max (× π): <span id="polar-tmax-val" style="color:var(--color-primary);">2</span>
          <input type="range" id="polar-tmax" min="1" max="8" value="2" step="0.5">
        </label>
      </div>
      <div class="viz-control-group">
        <label>Points
          <select id="polar-pts">
            <option value="200">200</option>
            <option value="500" selected>500</option>
            <option value="1000">1000</option>
          </select>
        </label>
      </div>
    </div>
    <div class="polar-svg-wrapper">
      <svg id="polar-svg" class="polar-svg"></svg>
    </div>
    <div class="viz-result">
      <span class="viz-result-label">Status</span>
      <span class="viz-result-value" id="polar-status" style="font-size:0.9rem;"></span>
    </div>
  `;

  const exprInput = container.querySelector('#polar-expr');
  const presetSel = container.querySelector('#polar-preset');
  const tmaxSlider = container.querySelector('#polar-tmax');
  const tmaxVal   = container.querySelector('#polar-tmax-val');
  const ptsSel    = container.querySelector('#polar-pts');
  const svg       = container.querySelector('#polar-svg');
  const statusEl  = container.querySelector('#polar-status');

  presetSel.addEventListener('change', () => {
    if (presetSel.value) {
      exprInput.value = PRESETS[presetSel.value];
      update();
    }
  });
  tmaxSlider.addEventListener('input', () => { tmaxVal.textContent = tmaxSlider.value; update(); });
  exprInput.addEventListener('input', update);
  ptsSel.addEventListener('change', update);

  function update() {
    const expr   = exprInput.value.trim();
    const tMax   = parseFloat(tmaxSlider.value) * Math.PI;
    const nPts   = parseInt(ptsSel.value, 10);
    const thetas = Array.from({ length: nPts }, (_, i) => tMax * i / (nPts - 1));

    const points = thetas.map(t => {
      const r = evalPolar(expr, t);
      return isNaN(r) ? null : { r, t };
    });

    const validPoints = points.filter(Boolean);
    if (validPoints.length === 0) {
      statusEl.textContent = 'Invalid expression';
      d3clear(svg);
      return;
    }

    // Convert to Cartesian
    const cartesian = validPoints.map(p => ({
      x: p.r * Math.cos(p.t),
      y: p.r * Math.sin(p.t),
    }));

    drawD3Polar(svg, cartesian, expr);
    statusEl.textContent = `r = ${expr}`;
  }

  function d3clear(svgEl) {
    while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);
  }

  function drawD3Polar(svgEl, points, label) {
    const d3 = window.d3;
    if (!d3) return;

    const dark = document.body.dataset.theme === 'dark';
    const textColor   = dark ? '#e6edf3' : '#212529';
    const gridColor   = dark ? '#30363d' : '#dee2e6';
    const curveColor  = '#4263eb';
    const bgColor     = dark ? '#161b22' : '#ffffff';

    d3clear(svgEl);

    const W = svgEl.getBoundingClientRect().width || 400;
    const H = W;
    svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const allX = points.map(p => p.x);
    const allY = points.map(p => p.y);
    const xExtent = d3.extent(allX);
    const yExtent = d3.extent(allY);
    const span  = Math.max(xExtent[1] - xExtent[0], yExtent[1] - yExtent[0], 2) * 1.2;
    const midX  = (xExtent[0] + xExtent[1]) / 2;
    const midY  = (yExtent[0] + yExtent[1]) / 2;

    const margin = 40;
    const plotW  = W - 2 * margin;
    const plotH  = H - 2 * margin;

    const scaleX = d3.scaleLinear().domain([midX - span / 2, midX + span / 2]).range([0, plotW]);
    const scaleY = d3.scaleLinear().domain([midY - span / 2, midY + span / 2]).range([plotH, 0]);

    const g = d3.select(svgEl)
      .append('rect').attr('width', W).attr('height', H).attr('fill', bgColor).select(function() { return this.parentNode; })
      .append('g').attr('transform', `translate(${margin},${margin})`);

    // Grid circles
    const maxR = Math.max(...points.map(p => Math.sqrt(p.x * p.x + p.y * p.y)));
    const gridRings = [0.25, 0.5, 0.75, 1.0].map(f => f * maxR * 1.1);
    gridRings.forEach(rr => {
      const cx = scaleX(midX);
      const cy = scaleY(midY);
      const pxR = (scaleX(midX + rr) - scaleX(midX));
      g.append('circle')
        .attr('cx', cx).attr('cy', cy).attr('r', pxR)
        .attr('fill', 'none').attr('stroke', gridColor).attr('stroke-width', 0.75).attr('stroke-dasharray', '3,3');
    });

    // Axes
    const cx0 = scaleX(0), cy0 = scaleY(0);
    g.append('line').attr('x1', 0).attr('x2', plotW).attr('y1', cy0).attr('y2', cy0)
      .attr('stroke', gridColor).attr('stroke-width', 1);
    g.append('line').attr('x1', cx0).attr('x2', cx0).attr('y1', 0).attr('y2', plotH)
      .attr('stroke', gridColor).attr('stroke-width', 1);

    // Polar curve
    const lineGen = d3.line().x(p => scaleX(p.x)).y(p => scaleY(p.y)).defined(p => p !== null);
    g.append('path')
      .datum(points)
      .attr('d', lineGen)
      .attr('fill', 'none')
      .attr('stroke', curveColor)
      .attr('stroke-width', 2);

    // Label
    g.append('text')
      .attr('x', plotW - 5).attr('y', 15)
      .attr('text-anchor', 'end')
      .attr('fill', textColor)
      .attr('font-size', '11px')
      .text(`r = ${label}`);
  }

  update();

  // Re-draw on theme or resize
  const observer = new MutationObserver(update);
  observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });

  const resizeObserver = new ResizeObserver(update);
  resizeObserver.observe(svg);
}
