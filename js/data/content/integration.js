/**
 * content/integration.js
 * Lesson content for the Integration Techniques section.
 */

export const CONTENT = {

  'u-substitution': {
    sections: [
      {
        type: 'theory',
        title: 'The Chain Rule in Reverse',
        body: `
          <p>U-substitution (the "change of variables" technique) is the integral analogue of the Chain Rule.
          When an integrand contains a composite function, choose \\(u = g(x)\\), compute \\(du = g'(x)\\,dx\\),
          and rewrite the integral entirely in terms of \\(u\\):</p>
          \\[\\int f(g(x))\\,g'(x)\\,dx = \\int f(u)\\,du\\]
          <p style="margin-top:0.75rem;">After integrating in \\(u\\), back-substitute \\(u = g(x)\\) to return to \\(x\\).</p>
          <p style="margin-top:0.75rem;"><strong>Good candidates for \\(u\\):</strong></p>
          <ul style="margin-top:0.4rem;">
            <li>Expression inside a radical: \\(\\sqrt{3x^2+1} \\to u = 3x^2+1\\)</li>
            <li>Exponent of \\(e\\): \\(e^{\\sin x} \\to u = \\sin x\\)</li>
            <li>Argument of a trig function: \\(\\cos(x^3) \\to u = x^3\\)</li>
            <li>Denominator whose derivative appears in the numerator</li>
          </ul>
        `,
      },
      {
        type: 'theory',
        title: 'Step-by-Step Method',
        body: `
          <ol style="margin-top:0.4rem;">
            <li><strong>Choose \\(u = g(x)\\)</strong> — typically the inner function of a composition.</li>
            <li><strong>Compute \\(du = g'(x)\\,dx\\).</strong> Solve for \\(dx\\) if needed.</li>
            <li><strong>Rewrite the entire integral in terms of \\(u\\).</strong> All \\(x\\)'s must disappear.</li>
            <li><strong>Integrate with respect to \\(u\\).</strong></li>
            <li><strong>Back-substitute \\(u = g(x)\\)</strong> to express the answer in \\(x\\).</li>
          </ol>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — \\(\\int 2x\\cos(x^2)\\,dx\\)',
        body: 'The factor \\(2x\\) is the derivative of \\(x^2\\), which appears inside \\(\\cos(\\cdot)\\).',
        steps: [
          { explanation: 'Let \\(u\\) be the inner function.', math: 'u = x^2 \\implies du = 2x\\,dx' },
          { explanation: 'Rewrite — the \\(2x\\,dx\\) factor is exactly \\(du\\).', math: '\\int \\cos(u)\\,du' },
          { explanation: 'Integrate.', math: '\\sin(u) + C' },
          { explanation: 'Back-substitute \\(u = x^2\\).', math: '\\sin(x^2) + C' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — \\(\\int \\dfrac{3x^2}{x^3+1}\\,dx\\)',
        body: 'The numerator \\(3x^2\\) is the derivative of the denominator \\(x^3+1\\).',
        steps: [
          { explanation: 'Let \\(u\\) be the denominator.', math: 'u = x^3+1 \\implies du = 3x^2\\,dx' },
          { explanation: 'Rewrite as a standard \\(1/u\\) integral.', math: '\\int \\frac{du}{u}' },
          { explanation: 'Integrate.', math: '\\ln|u| + C' },
          { explanation: 'Back-substitute.', math: '\\ln|x^3+1| + C' },
        ],
      },
      {
        type: 'warning',
        title: 'Definite Integrals: Change the Limits',
        body: `
          <p>For definite integrals you have two equally valid options:</p>
          <ol style="margin-top:0.4rem;">
            <li><strong>Convert the limits</strong> to \\(u\\)-values: if \\(u=g(x)\\), the new limits are \\(g(a)\\) and \\(g(b)\\). No back-substitution needed.</li>
            <li><strong>Back-substitute</strong> at the end and evaluate with the original \\(x\\)-limits.</li>
          </ol>
          <p style="margin-top:0.5rem;">Never mix both approaches on the same problem.</p>
        `,
      },
    ],
  },

  'integration-by-parts': {
    sections: [
      {
        type: 'theory',
        title: 'The Formula & LIATE Rule',
        body: `
          <p>Integration by Parts (IBP) reverses the Product Rule. The formula is:</p>
          \\[\\int u\\,dv = uv - \\int v\\,du\\]
          <p style="margin-top:0.75rem;">Use <strong>LIATE</strong> to choose \\(u\\) (pick the earliest type that appears):</p>
          <ul style="margin-top:0.4rem;">
            <li><strong>L</strong>ogarithms &nbsp;|&nbsp; <strong>I</strong>nverse trig &nbsp;|&nbsp;
                <strong>A</strong>lgebraic &nbsp;|&nbsp; <strong>T</strong>rig &nbsp;|&nbsp; <strong>E</strong>xponential</li>
          </ul>
          <p style="margin-top:0.5rem;">The remaining factor (together with \\(dx\\)) becomes \\(dv\\). You must be able to integrate \\(dv\\) to find \\(v\\).</p>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — \\(\\int x\\,e^x\\,dx\\)',
        body: 'Algebraic before exponential by LIATE.',
        steps: [
          { explanation: 'Choose \\(u\\) and \\(dv\\).', math: 'u = x,\\quad dv = e^x\\,dx \\implies du = dx,\\quad v = e^x' },
          { explanation: 'Apply the IBP formula.', math: '\\int x\\,e^x\\,dx = x\\,e^x - \\int e^x\\,dx' },
          { explanation: 'Integrate the remaining term.', math: '= e^x(x-1) + C' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — \\(\\int x^2\\sin(x)\\,dx\\) (IBP Twice)',
        body: 'When the polynomial has degree > 1, IBP must be applied repeatedly.',
        steps: [
          { explanation: 'First application: \\(u = x^2,\\; dv = \\sin x\\,dx\\).', math: 'du = 2x\\,dx,\\quad v = -\\cos x' },
          { explanation: 'Result of first IBP.', math: '-x^2\\cos x + 2\\int x\\cos x\\,dx' },
          { explanation: 'Second application: \\(u = x,\\; dv = \\cos x\\,dx\\).', math: 'du = dx,\\quad v = \\sin x' },
          { explanation: 'Substitute back and combine.', math: '-x^2\\cos x + 2x\\sin x + 2\\cos x + C' },
        ],
      },
      {
        type: 'example',
        title: 'Example 3 — \\(\\int \\ln x\\,dx\\)',
        body: 'Write the integrand as \\(\\ln x \\cdot 1\\,dx\\). Logarithm comes first in LIATE.',
        steps: [
          { explanation: 'Set \\(u = \\ln x\\), \\(dv = dx\\).', math: 'du = \\frac{dx}{x},\\quad v = x' },
          { explanation: 'Apply IBP.', math: '\\int \\ln x\\,dx = x\\ln x - \\int x\\cdot\\frac{1}{x}\\,dx = x\\ln x - \\int 1\\,dx' },
          { explanation: 'Finish.', math: 'x\\ln x - x + C' },
        ],
      },
      {
        type: 'theory',
        title: 'Tabular Method for Repeated IBP',
        body: `
          <p>When IBP must be applied multiple times (polynomial × exponential/trig), the <strong>tabular (DI) method</strong>
          is a fast shortcut. Create two columns:</p>
          <ul style="margin-top:0.4rem;">
            <li><strong>D column</strong>: repeatedly differentiate \\(u\\) until you reach 0.</li>
            <li><strong>I column</strong>: repeatedly integrate \\(dv\\).</li>
          </ul>
          <p style="margin-top:0.5rem;">Multiply diagonally with alternating signs \\((+, -, +, -, \\ldots)\\) and sum.
          For example, \\(\\int x^2 e^x\\,dx\\) gives \\(x^2 e^x - 2x\\,e^x + 2e^x + C\\).</p>
        `,
      },
      {
        type: 'warning',
        title: 'When the Integral Reappears',
        body: `
          <p>Sometimes IBP produces the original integral on the right side. Do <em>not</em> apply IBP a third time —
          instead, move the integral to the left and solve algebraically. Example:</p>
          \\[\\int e^x\\sin x\\,dx = -e^x\\cos x + e^x\\sin x - \\int e^x\\sin x\\,dx\\]
          \\[2\\int e^x\\sin x\\,dx = e^x(\\sin x - \\cos x) \\implies \\int e^x\\sin x\\,dx = \\frac{e^x(\\sin x-\\cos x)}{2}+C\\]
        `,
      },
    ],
  },

  'trig-integrals': {
    sections: [
      {
        type: 'theory',
        title: 'Key Identities',
        body: `
          <p>These identities are the core tools — memorize them:</p>
          \\[\\sin^2 x + \\cos^2 x = 1\\]
          \\[\\sin^2 x = \\frac{1-\\cos 2x}{2}, \\qquad \\cos^2 x = \\frac{1+\\cos 2x}{2}\\]
          \\[\\tan^2 x + 1 = \\sec^2 x\\]
          <p style="margin-top:0.5rem;">The half-angle formulas (middle row) reduce even powers; the Pythagorean
          identities let you convert between \\(\\sin\\) and \\(\\cos\\) (or \\(\\tan\\) and \\(\\sec\\)).</p>
        `,
      },
      {
        type: 'theory',
        title: 'Strategy for \\(\\int \\sin^m x\\,\\cos^n x\\,dx\\)',
        body: `
          <ul>
            <li><strong>\\(m\\) odd:</strong> save one \\(\\sin x\\), use \\(\\sin^2 x = 1-\\cos^2 x\\) on the rest, let \\(u = \\cos x\\).</li>
            <li><strong>\\(n\\) odd:</strong> save one \\(\\cos x\\), use \\(\\cos^2 x = 1-\\sin^2 x\\) on the rest, let \\(u = \\sin x\\).</li>
            <li><strong>Both even:</strong> reduce using half-angle formulas. May require multiple applications.</li>
          </ul>
          <p style="margin-top:0.5rem;"><strong>For \\(\\int \\tan^m x\\,\\sec^n x\\,dx\\):</strong>
          if \\(n\\) is even, save \\(\\sec^2 x\\) and let \\(u = \\tan x\\);
          if \\(m\\) is odd, save \\(\\sec x\\tan x\\) and let \\(u = \\sec x\\).</p>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — \\(\\int \\sin^3 x\\,\\cos^2 x\\,dx\\)',
        body: 'Sine power is odd: save one \\(\\sin x\\) and convert the rest.',
        steps: [
          { explanation: 'Factor out one \\(\\sin x\\) and replace \\(\\sin^2 x\\).', math: '\\int (1-\\cos^2 x)\\cos^2 x\\,\\sin x\\,dx' },
          { explanation: 'Let \\(u = \\cos x\\), \\(du = -\\sin x\\,dx\\).', math: '-\\int (1-u^2)u^2\\,du = -\\int(u^2 - u^4)\\,du' },
          { explanation: 'Integrate.', math: '-\\frac{u^3}{3}+\\frac{u^5}{5}+C' },
          { explanation: 'Back-substitute.', math: '-\\frac{\\cos^3 x}{3}+\\frac{\\cos^5 x}{5}+C' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — \\(\\int \\sin^2 x\\,dx\\)',
        body: 'Both powers even (\\(m=2, n=0\\)). Use the half-angle formula.',
        steps: [
          { explanation: 'Apply \\(\\sin^2 x = (1-\\cos 2x)/2\\).', math: '\\int \\frac{1-\\cos 2x}{2}\\,dx' },
          { explanation: 'Integrate term by term.', math: '\\frac{x}{2}-\\frac{\\sin 2x}{4}+C' },
        ],
      },
      {
        type: 'example',
        title: 'Example 3 — \\(\\int \\tan^3 x\\,\\sec^4 x\\,dx\\)',
        body: 'Secant power is even: save \\(\\sec^2 x\\) and let \\(u = \\tan x\\).',
        steps: [
          { explanation: 'Write \\(\\sec^4 x = (1+\\tan^2 x)\\sec^2 x\\). Let \\(u = \\tan x\\), \\(du = \\sec^2 x\\,dx\\).', math: '\\int u^3(1+u^2)\\,du' },
          { explanation: 'Expand and integrate.', math: '\\int(u^3+u^5)\\,du = \\frac{u^4}{4}+\\frac{u^6}{6}+C' },
          { explanation: 'Back-substitute.', math: '\\frac{\\tan^4 x}{4}+\\frac{\\tan^6 x}{6}+C' },
        ],
      },
    ],
  },

  'trig-substitution': {
    sections: [
      {
        type: 'theory',
        title: 'Trigonometric Substitution Table',
        body: `
          <p>Each substitution is chosen so that a Pythagorean identity eliminates the square root:</p>
          <table style="width:100%;border-collapse:collapse;margin-top:0.75rem;font-size:0.875rem;">
            <thead><tr style="background:var(--color-surface2);">
              <th style="padding:0.5rem;text-align:left;border:1px solid var(--color-border);">Form</th>
              <th style="padding:0.5rem;text-align:left;border:1px solid var(--color-border);">Substitution</th>
              <th style="padding:0.5rem;text-align:left;border:1px solid var(--color-border);">\\(dx\\)</th>
              <th style="padding:0.5rem;text-align:left;border:1px solid var(--color-border);">Simplified radical</th>
            </tr></thead>
            <tbody>
              <tr>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(\\sqrt{a^2-x^2}\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(x=a\\sin\\theta\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(a\\cos\\theta\\,d\\theta\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(a\\cos\\theta\\)</td>
              </tr>
              <tr style="background:var(--color-surface2);">
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(\\sqrt{a^2+x^2}\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(x=a\\tan\\theta\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(a\\sec^2\\theta\\,d\\theta\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(a\\sec\\theta\\)</td>
              </tr>
              <tr>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(\\sqrt{x^2-a^2}\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(x=a\\sec\\theta\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(a\\sec\\theta\\tan\\theta\\,d\\theta\\)</td>
                <td style="padding:0.5rem;border:1px solid var(--color-border);">\\(a\\tan\\theta\\)</td>
              </tr>
            </tbody>
          </table>
          <p style="margin-top:0.75rem;">After integrating in \\(\\theta\\), convert back to \\(x\\) using a
          <strong>reference triangle</strong> drawn from the substitution.</p>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — \\(\\int\\sqrt{9-x^2}\\,dx\\)',
        body: 'Form \\(\\sqrt{3^2-x^2}\\) matches Case 1 with \\(a=3\\).',
        steps: [
          { explanation: 'Let \\(x=3\\sin\\theta\\), \\(dx=3\\cos\\theta\\,d\\theta\\).', math: '\\sqrt{9-9\\sin^2\\theta}=3\\cos\\theta' },
          { explanation: 'Substitute.', math: '\\int 3\\cos\\theta\\cdot 3\\cos\\theta\\,d\\theta = 9\\int\\cos^2\\theta\\,d\\theta' },
          { explanation: 'Use half-angle formula.', math: '\\frac{9}{2}\\left(\\theta+\\frac{\\sin 2\\theta}{2}\\right)+C' },
          { explanation: 'Use \\(\\sin 2\\theta=2\\sin\\theta\\cos\\theta\\) and reference triangle: \\(\\sin\\theta=x/3\\), \\(\\cos\\theta=\\sqrt{9-x^2}/3\\).', math: '\\frac{9}{2}\\arcsin\\!\\left(\\frac{x}{3}\\right)+\\frac{x\\sqrt{9-x^2}}{2}+C' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — \\(\\int \\dfrac{dx}{x^2\\sqrt{x^2+4}}\\)',
        body: 'Form \\(\\sqrt{x^2+2^2}\\) matches Case 2 with \\(a=2\\).',
        steps: [
          { explanation: 'Let \\(x=2\\tan\\theta\\), \\(dx=2\\sec^2\\theta\\,d\\theta\\).', math: '\\sqrt{x^2+4}=2\\sec\\theta' },
          { explanation: 'Substitute and simplify.', math: '\\int\\frac{2\\sec^2\\theta\\,d\\theta}{4\\tan^2\\theta\\cdot 2\\sec\\theta}=\\frac{1}{4}\\int\\frac{\\cos\\theta}{\\sin^2\\theta}\\,d\\theta' },
          { explanation: 'Let \\(u=\\sin\\theta\\).', math: '\\frac{1}{4}\\cdot\\frac{-1}{\\sin\\theta}+C' },
          { explanation: 'From triangle \\(\\sin\\theta=x/\\sqrt{x^2+4}\\). Back-substitute.', math: '-\\frac{\\sqrt{x^2+4}}{4x}+C' },
        ],
      },
      {
        type: 'warning',
        title: 'Always Convert Back to x',
        body: `
          <p>It is a very common error to leave the answer in terms of \\(\\theta\\).
          Always draw a reference triangle from your substitution and use it to express
          every trig function of \\(\\theta\\) back in terms of \\(x\\).</p>
        `,
      },
    ],
  },

  'partial-fractions': {
    sections: [
      {
        type: 'theory',
        title: 'When and How to Decompose',
        body: `
          <p>Partial fractions applies to a proper rational function \\(P(x)/Q(x)\\) where \\(\\deg P < \\deg Q\\).
          If not, do polynomial long division first. Then factor \\(Q(x)\\) completely and write the decomposition:</p>
          <ul style="margin-top:0.5rem;">
            <li><strong>Distinct linear factor</strong> \\((ax+b)\\): term \\(A/(ax+b)\\).</li>
            <li><strong>Repeated linear factor</strong> \\((ax+b)^k\\): terms \\(A_1/(ax+b) + \\cdots + A_k/(ax+b)^k\\).</li>
            <li><strong>Irreducible quadratic</strong> \\((ax^2+bx+c)\\): term \\((Ax+B)/(ax^2+bx+c)\\).</li>
          </ul>
          <p style="margin-top:0.5rem;">After writing the decomposition, multiply both sides by \\(Q(x)\\) and
          solve for the constants by <em>strategic substitution</em> (plug in roots of factors) and/or
          <em>comparing coefficients</em>.</p>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — \\(\\int \\dfrac{3x+1}{(x-1)(x+2)}\\,dx\\)',
        body: 'Distinct linear factors.',
        steps: [
          { explanation: 'Set up the decomposition.', math: '\\frac{3x+1}{(x-1)(x+2)}=\\frac{A}{x-1}+\\frac{B}{x+2}' },
          { explanation: 'Multiply through: \\(3x+1=A(x+2)+B(x-1)\\). Plug in \\(x=1\\): \\(4=3A\\).', math: 'A=\\tfrac{4}{3}' },
          { explanation: 'Plug in \\(x=-2\\): \\(-5=-3B\\).', math: 'B=\\tfrac{5}{3}' },
          { explanation: 'Integrate term by term.', math: '\\frac{4}{3}\\ln|x-1|+\\frac{5}{3}\\ln|x+2|+C' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — \\(\\int \\dfrac{x^2+1}{x(x^2+4)}\\,dx\\)',
        body: 'Distinct linear factor \\(x\\) plus irreducible quadratic \\(x^2+4\\).',
        steps: [
          { explanation: 'Set up the decomposition.', math: '\\frac{x^2+1}{x(x^2+4)}=\\frac{A}{x}+\\frac{Bx+C}{x^2+4}' },
          { explanation: 'Multiply through and plug in \\(x=0\\): \\(1=4A\\).', math: 'A=\\tfrac{1}{4}' },
          { explanation: 'Compare coefficient of \\(x^2\\): \\(1=A+B \\implies B=3/4\\). Compare \\(x^1\\): \\(C=0\\).', math: 'B=\\tfrac{3}{4},\\quad C=0' },
          { explanation: 'Integrate.', math: '\\frac{1}{4}\\ln|x|+\\frac{3}{8}\\ln(x^2+4)+C' },
        ],
      },
      {
        type: 'warning',
        title: 'Long Division First If Improper',
        body: `
          <p>The degree of the numerator must be strictly less than the degree of the denominator.
          If \\(\\deg P \\geq \\deg Q\\), perform polynomial long division first.
          For example, \\(\\dfrac{x^3+1}{x^2-1}\\) must be divided before decomposing,
          yielding \\(x + \\dfrac{x+1}{x^2-1}\\).</p>
        `,
      },
    ],
  },

  'improper-integrals': {
    sections: [
      {
        type: 'theory',
        title: 'Type 1: Infinite Limits',
        body: `
          <p>Replace the infinite limit with a parameter and take a limit:</p>
          \\[\\int_a^\\infty f(x)\\,dx = \\lim_{t\\to\\infty}\\int_a^t f(x)\\,dx\\]
          <p style="margin-top:0.5rem;">For doubly-infinite integrals, split at any convenient point \\(c\\):
          \\(\\int_{-\\infty}^\\infty f\\,dx = \\int_{-\\infty}^c f\\,dx + \\int_c^\\infty f\\,dx\\).
          Both halves must converge independently.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Type 2: Discontinuous Integrand',
        body: `
          <p>If \\(f\\) has a vertical asymptote at \\(x=c\\in[a,b]\\), replace \\(c\\) with a one-sided limit:</p>
          \\[\\int_a^b f(x)\\,dx = \\lim_{t\\to c^-}\\int_a^t f(x)\\,dx + \\lim_{t\\to c^+}\\int_t^b f(x)\\,dx\\]
          <p style="margin-top:0.5rem;">The integral <strong>converges</strong> if the limit is a finite number; otherwise it <strong>diverges</strong>.</p>
        `,
      },
      {
        type: 'theory',
        title: 'The p-Integral',
        body: `
          <p>The standard convergence reference:</p>
          \\[\\int_1^\\infty \\frac{dx}{x^p}\\begin{cases}\\text{converges to }\\frac{1}{p-1} & p>1 \\\\ \\text{diverges} & p\\leq 1\\end{cases}\\]
          \\[\\int_0^1 \\frac{dx}{x^p}\\begin{cases}\\text{converges to }\\frac{1}{1-p} & p<1 \\\\ \\text{diverges} & p\\geq 1\\end{cases}\\]
          <p style="margin-top:0.5rem;">Use these as benchmarks for the Comparison Theorem.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Comparison Theorem',
        body: `
          <p>Suppose \\(0\\leq f(x)\\leq g(x)\\) for all \\(x\\geq a\\). Then:</p>
          <ul style="margin-top:0.4rem;">
            <li>If \\(\\int_a^\\infty g\\,dx\\) <strong>converges</strong>, so does \\(\\int_a^\\infty f\\,dx\\).</li>
            <li>If \\(\\int_a^\\infty f\\,dx\\) <strong>diverges</strong>, so does \\(\\int_a^\\infty g\\,dx\\).</li>
          </ul>
          <p style="margin-top:0.5rem;">Compare against \\(p\\)-integrals and exponentials as benchmarks.</p>
        `,
      },
      {
        type: 'example',
        title: 'Examples: Convergence & Divergence',
        body: '',
        steps: [
          { explanation: '\\(\\int_0^\\infty e^{-x}\\,dx\\): replace \\(\\infty\\) with \\(t\\).', math: '\\lim_{t\\to\\infty}[-e^{-x}]_0^t = \\lim_{t\\to\\infty}(1-e^{-t}) = 1 \\quad\\text{(converges)}' },
          { explanation: '\\(\\int_1^\\infty \\frac{1}{x}\\,dx\\) — harmonic, \\(p=1\\).', math: '\\lim_{t\\to\\infty}[\\ln x]_1^t = \\infty \\quad\\text{(diverges)}' },
          { explanation: '\\(\\int_0^1 \\frac{1}{\\sqrt{x}}\\,dx\\) — asymptote at 0, \\(p=1/2<1\\).', math: '\\lim_{t\\to 0^+}[2\\sqrt{x}]_t^1 = 2 \\quad\\text{(converges)}' },
        ],
      },
      {
        type: 'warning',
        title: 'Check for Asymptotes on the Interval',
        body: `
          <p>Do not apply the Fundamental Theorem blindly to a discontinuous integrand.
          For example, \\(\\int_{-1}^{1}x^{-2}\\,dx\\) has an asymptote at \\(x=0\\).
          Ignoring this and computing \\([-1/x]_{-1}^1 = -2\\) gives a wrong (negative!) answer
          for an integrand that is always positive. Always check for asymptotes before integrating.</p>
        `,
      },
    ],
  },

};
