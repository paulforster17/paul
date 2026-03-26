/**
 * content/series.js
 * Lesson content for the Sequences & Series section.
 */

export const CONTENT = {

  'sequences': {
    sections: [
      {
        type: 'theory',
        title: 'What is a Sequence?',
        body: `
          <p>A <strong>sequence</strong> is an ordered list of numbers \\(\\{a_n\\}_{n=1}^\\infty\\).
          We say the sequence <em>converges</em> to \\(L\\) if the terms get arbitrarily close to \\(L\\):</p>
          \\[\\lim_{n\\to\\infty} a_n = L\\]
          <p style="margin-top:0.75rem;">If no such \\(L\\) exists, the sequence <em>diverges</em>.</p>
          <p style="margin-top:0.75rem;"><strong>Key limits to memorize:</strong></p>
          \\[\\lim_{n\\to\\infty} n^{1/n} = 1, \\qquad \\lim_{n\\to\\infty}\\!\\left(1+\\frac{1}{n}\\right)^n = e\\]
          \\[\\lim_{n\\to\\infty} r^n = 0 \\;(|r|<1); \\quad \\lim_{n\\to\\infty}\\frac{\\ln n}{n}=0; \\quad \\lim_{n\\to\\infty}\\frac{n^k}{e^n}=0\\]
        `,
      },
      {
        type: 'theory',
        title: 'Monotone Convergence Theorem & Squeeze Theorem',
        body: `
          <p>A sequence that is <strong>monotone</strong> (non-decreasing or non-increasing) and
          <strong>bounded</strong> must converge — the Monotone Convergence Theorem guarantees convergence
          even when the limit cannot be found explicitly.</p>
          <p style="margin-top:0.75rem;">The <strong>Squeeze Theorem</strong>: if \\(b_n \\leq a_n \\leq c_n\\)
          for all large \\(n\\) and \\(\\lim b_n = \\lim c_n = L\\), then \\(\\lim a_n = L\\).</p>
          <p style="margin-top:0.75rem;">For a limit of the form \\(f(n)\\) where \\(f\\) is continuous,
          \\(\\lim_{n\\to\\infty} f(n) = \\lim_{x\\to\\infty} f(x)\\),
          so <strong>L'Hôpital's rule</strong> applies to the continuous limit.</p>
        `,
      },
      {
        type: 'example',
        title: 'Examples',
        body: '',
        steps: [
          { explanation: '\\(a_n = (2n+1)/(3n-1)\\): divide top and bottom by \\(n\\).', math: '\\frac{2+1/n}{3-1/n} \\to \\frac{2}{3} \\quad\\text{(converges)}' },
          { explanation: '\\(a_n = (-1)^n\\): oscillates between \\(-1\\) and \\(1\\), no limit.', math: '\\text{diverges}' },
          { explanation: '\\(a_n = n/e^n\\): indeterminate \\(\\infty/\\infty\\); apply L\'Hôpital to \\(x/e^x\\).', math: '\\lim_{x\\to\\infty}\\frac{1}{e^x} = 0 \\quad\\text{(converges to 0)}' },
          { explanation: '\\(a_n = (1+2/n)^n = e^{n\\ln(1+2/n)}\\). The exponent \\(n\\ln(1+2/n) \\approx n\\cdot 2/n = 2\\).', math: '\\lim_{n\\to\\infty}(1+2/n)^n = e^2' },
        ],
      },
      {
        type: 'warning',
        title: 'Sequence Convergence ≠ Series Convergence',
        body: `
          <p>\\(\\lim a_n = 0\\) is <em>necessary</em> for \\(\\sum a_n\\) to converge, but it is
          <em>not sufficient</em>. The harmonic series \\(\\sum 1/n\\) is the classic example:
          \\(a_n = 1/n \\to 0\\), yet the series diverges.</p>
        `,
      },
    ],
  },

  'series-intro': {
    sections: [
      {
        type: 'theory',
        title: 'Infinite Series and Partial Sums',
        body: `
          <p>The <strong>series</strong> \\(\\sum_{n=1}^\\infty a_n\\) is defined via its sequence of
          partial sums \\(S_N = a_1 + a_2 + \\cdots + a_N\\). The series converges to \\(S\\) if
          \\(\\lim_{N\\to\\infty} S_N = S\\); otherwise it diverges.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Geometric Series',
        body: `
          <p>A geometric series has the form \\(\\sum_{n=0}^\\infty ar^n\\). Its partial sums satisfy
          \\(S_N = a(1-r^{N+1})/(1-r)\\) for \\(r\\neq 1\\). Taking \\(N\\to\\infty\\):</p>
          \\[\\sum_{n=0}^\\infty ar^n = \\frac{a}{1-r} \\quad (|r|<1)\\]
          <p style="margin-top:0.5rem;">The series diverges if \\(|r| \\geq 1\\). The geometric series
          is one of the very few series where the exact sum can be found directly.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Telescoping Series',
        body: `
          <p>In a <strong>telescoping series</strong>, most terms in the partial sums cancel.
          They typically arise from partial fractions. For example:</p>
          \\[\\sum_{n=1}^\\infty \\frac{1}{n(n+1)} = \\sum_{n=1}^\\infty\\!\\left(\\frac{1}{n}-\\frac{1}{n+1}\\right)\\]
          <p style="margin-top:0.5rem;">The partial sum is \\(S_N = 1 - 1/(N+1) \\to 1\\).</p>
        `,
      },
      {
        type: 'visualization',
        title: 'Series Convergence Explorer',
        visualizationId: 'series-convergence',
      },
      {
        type: 'example',
        title: 'Examples',
        body: '',
        steps: [
          { explanation: '\\(\\sum_{n=0}^\\infty (1/2)^n\\): geometric with \\(a=1\\), \\(r=1/2\\).', math: 'S = \\frac{1}{1-1/2} = 2' },
          { explanation: '\\(\\sum_{n=1}^\\infty 1/(n(n+1))\\): telescoping.', math: 'S = 1' },
          { explanation: '\\(\\sum_{n=1}^\\infty 1/n\\) (harmonic series): terms tend to 0 but the series diverges.', math: '\\text{diverges}' },
        ],
      },
    ],
  },

  'divergence-integral-tests': {
    sections: [
      {
        type: 'theory',
        title: 'Divergence Test (nth Term Test)',
        body: `
          <p><strong>Theorem:</strong> If \\(\\lim_{n\\to\\infty} a_n \\neq 0\\) (or the limit doesn't exist),
          then \\(\\sum a_n\\) <strong>diverges</strong>.</p>
          <p style="margin-top:0.75rem;"><strong>Critical warning — the converse is FALSE:</strong>
          \\(\\lim a_n = 0\\) does <em>not</em> guarantee convergence. Always apply a second test.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Integral Test',
        body: `
          <p><strong>Theorem:</strong> If \\(f\\) is continuous, positive, and decreasing on \\([1,\\infty)\\)
          with \\(f(n) = a_n\\), then:</p>
          \\[\\sum_{n=1}^\\infty a_n \\text{ converges} \\iff \\int_1^\\infty f(x)\\,dx \\text{ converges}\\]
          <p style="margin-top:0.5rem;">The test tells you <em>whether</em> the series converges, but not
          what it converges to. Check that \\(f\\) is positive and decreasing before applying.</p>
        `,
      },
      {
        type: 'theory',
        title: 'The p-Series',
        body: `
          <p>Applying the integral test to \\(f(x) = 1/x^p\\):</p>
          \\[\\sum_{n=1}^\\infty \\frac{1}{n^p} \\begin{cases} \\text{converges} & p > 1 \\\\ \\text{diverges} & p \\leq 1 \\end{cases}\\]
          <p style="margin-top:0.5rem;">Memorize this — p-series are the most common benchmark for
          comparison tests.</p>
        `,
      },
      {
        type: 'example',
        title: 'Examples',
        body: '',
        steps: [
          { explanation: '\\(\\sum n/(n+1)\\): \\(\\lim_{n\\to\\infty} n/(n+1) = 1 \\neq 0\\).', math: '\\text{Diverges by Divergence Test}' },
          { explanation: '\\(\\sum 1/n^2\\): p-series with \\(p=2>1\\).', math: '\\text{Converges} \\quad\\left(\\text{sum} = \\tfrac{\\pi^2}{6}\\right)' },
          { explanation: '\\(\\sum 1/(n\\ln n)\\): integral test. \\(\\int_2^\\infty 1/(x\\ln x)\\,dx = [\\ln(\\ln x)]_2^\\infty = \\infty\\).', math: '\\text{Diverges by Integral Test}' },
        ],
      },
    ],
  },

  'comparison-tests': {
    sections: [
      {
        type: 'theory',
        title: 'Direct Comparison Test',
        body: `
          <p>Suppose \\(0 \\leq a_n \\leq b_n\\) for all large \\(n\\):</p>
          <ul style="margin-top:0.5rem;">
            <li>If \\(\\sum b_n\\) <strong>converges</strong>, then \\(\\sum a_n\\) <strong>converges</strong>.</li>
            <li>If \\(\\sum a_n\\) <strong>diverges</strong>, then \\(\\sum b_n\\) <strong>diverges</strong>.</li>
          </ul>
          <p style="margin-top:0.5rem;">Mnemonic: smaller than convergent \\(\\Rightarrow\\) converges;
          larger than divergent \\(\\Rightarrow\\) diverges.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Limit Comparison Test',
        body: `
          <p>Suppose \\(a_n, b_n > 0\\) and \\(L = \\lim_{n\\to\\infty} a_n/b_n\\):</p>
          <ul style="margin-top:0.5rem;">
            <li>If \\(0 < L < \\infty\\): both series converge or both diverge.</li>
            <li>If \\(L=0\\) and \\(\\sum b_n\\) converges: \\(\\sum a_n\\) converges.</li>
            <li>If \\(L=\\infty\\) and \\(\\sum b_n\\) diverges: \\(\\sum a_n\\) diverges.</li>
          </ul>
          <p style="margin-top:0.75rem;"><strong>Choosing \\(b_n\\):</strong> for a rational-looking
          \\(a_n\\), let \\(b_n\\) be the ratio of the dominant terms. Usually a p-series.</p>
        `,
      },
      {
        type: 'example',
        title: 'Examples',
        body: '',
        steps: [
          { explanation: '\\(\\sum 1/(n^2+1)\\): since \\(1/(n^2+1) < 1/n^2\\) and \\(\\sum 1/n^2\\) converges (\\(p=2\\)).', math: '\\text{Converges by Direct Comparison}' },
          { explanation: '\\(\\sum 1/(n-1)\\): limit comparison with \\(b_n = 1/n\\). Ratio \\(= n/(n-1) \\to 1\\). Since \\(\\sum 1/n\\) diverges.', math: '\\text{Diverges by Limit Comparison}' },
          { explanation: '\\(\\sum \\sqrt{n}/(n^2+2)\\): dominant behavior \\(\\approx n^{1/2}/n^2 = n^{-3/2}\\). Compare with \\(1/n^{3/2}\\), ratio \\(\\to 1\\). Since \\(p=3/2>1\\).', math: '\\text{Converges by Limit Comparison}' },
        ],
      },
      {
        type: 'warning',
        title: 'Direction Matters for Direct Comparison',
        body: `
          <p>\\(a_n \\leq b_n\\) combined with \\(\\sum b_n\\) <em>diverging</em> tells you nothing about
          \\(\\sum a_n\\). When the inequality goes in the wrong direction, switch to the
          Limit Comparison Test.</p>
        `,
      },
    ],
  },

  'ratio-root-tests': {
    sections: [
      {
        type: 'theory',
        title: 'Ratio Test',
        body: `
          <p>Let \\(L = \\displaystyle\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|\\):</p>
          <ul style="margin-top:0.5rem;">
            <li>\\(L < 1\\): series <strong>converges absolutely</strong>.</li>
            <li>\\(L > 1\\) or \\(L = \\infty\\): series <strong>diverges</strong>.</li>
            <li>\\(L = 1\\): test is <strong>inconclusive</strong> — use another test.</li>
          </ul>
          <p style="margin-top:0.5rem;">Best for series with <strong>factorials</strong> or
          <strong>exponentials</strong> in the terms.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Root Test',
        body: `
          <p>Let \\(L = \\displaystyle\\lim_{n\\to\\infty}|a_n|^{1/n}\\):</p>
          <ul style="margin-top:0.5rem;">
            <li>\\(L < 1\\): converges absolutely.</li>
            <li>\\(L > 1\\): diverges.</li>
            <li>\\(L = 1\\): inconclusive.</li>
          </ul>
          <p style="margin-top:0.5rem;">Best when terms are <strong>nth powers</strong>: the root
          directly extracts the base.</p>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — Ratio Test: \\(\\sum n!/n^n\\)',
        body: '',
        steps: [
          { explanation: 'Compute the ratio.', math: '\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{n!} = \\left(\\frac{n}{n+1}\\right)^n' },
          { explanation: 'Take the limit: \\((1 - 1/(n+1))^n \\to e^{-1}\\).', math: 'L = \\frac{1}{e} < 1 \\implies \\text{converges}' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Root Test: \\(\\sum (2n/(n+1))^n\\)',
        body: '',
        steps: [
          { explanation: 'Apply root test directly.', math: '|a_n|^{1/n} = \\frac{2n}{n+1} \\to 2' },
          { explanation: '\\(L = 2 > 1\\).', math: '\\text{diverges}' },
        ],
      },
      {
        type: 'warning',
        title: 'Both Tests Fail When L = 1',
        body: `
          <p>The ratio and root tests are inconclusive for all p-series (convergent or divergent),
          since the limit equals 1 in every case. For p-series or rational-function terms, use the
          p-series test or comparison tests instead.</p>
        `,
      },
    ],
  },

  'alternating-series': {
    sections: [
      {
        type: 'theory',
        title: 'Alternating Series Test (Leibniz Test)',
        body: `
          <p>The series \\(\\sum_{n=1}^\\infty (-1)^{n-1} b_n\\) with \\(b_n > 0\\) converges if:</p>
          <ol style="margin-top:0.5rem;">
            <li>\\(b_n\\) is eventually decreasing: \\(b_{n+1} \\leq b_n\\) for large \\(n\\).</li>
            <li>\\(\\lim_{n\\to\\infty} b_n = 0\\).</li>
          </ol>
          <p style="margin-top:0.75rem;"><strong>Error bound:</strong> If \\(S_N\\) is the \\(N\\)th partial
          sum, then \\(|S - S_N| \\leq b_{N+1}\\). The error is at most the first omitted term.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Absolute vs. Conditional Convergence',
        body: `
          <ul style="margin-top:0.25rem;">
            <li><strong>Absolutely convergent:</strong> \\(\\sum |a_n|\\) converges. Absolute convergence
            implies convergence.</li>
            <li><strong>Conditionally convergent:</strong> \\(\\sum a_n\\) converges but \\(\\sum |a_n|\\)
            diverges.</li>
          </ul>
          <p style="margin-top:0.75rem;">To test for absolute convergence, apply the ratio/root test or
          comparison test to \\(\\sum |a_n|\\).</p>
        `,
      },
      {
        type: 'example',
        title: 'Examples',
        body: '',
        steps: [
          { explanation: '\\(\\sum (-1)^{n+1}/n\\) (alternating harmonic): \\(b_n=1/n\\) decreases to 0. Converges by AST. But \\(\\sum 1/n\\) diverges.', math: '\\text{Conditionally convergent}' },
          { explanation: '\\(\\sum (-1)^n/n^2\\): converges by AST. Also \\(\\sum 1/n^2\\) converges (\\(p=2\\)).', math: '\\text{Absolutely convergent}' },
          { explanation: 'Error: to approximate \\(\\sum (-1)^{n+1}/n\\) within \\(0.01\\), need \\(b_{N+1} = 1/(N+1) < 0.01\\).', math: 'N \\geq 100 \\text{ terms}' },
        ],
      },
    ],
  },

  'power-series': {
    sections: [
      {
        type: 'theory',
        title: 'Power Series and Radius of Convergence',
        body: `
          <p>A <strong>power series</strong> centered at \\(a\\) is:</p>
          \\[\\sum_{n=0}^\\infty c_n(x-a)^n\\]
          <p style="margin-top:0.75rem;">By the Ratio Test, there exists \\(R \\geq 0\\) (the
          <strong>radius of convergence</strong>) such that the series:</p>
          <ul style="margin-top:0.5rem;">
            <li><strong>Converges absolutely</strong> for \\(|x-a| < R\\).</li>
            <li><strong>Diverges</strong> for \\(|x-a| > R\\).</li>
            <li>May converge or diverge at the endpoints — check each separately.</li>
          </ul>
          <p style="margin-top:0.5rem;">Find \\(R\\) using the ratio test on the coefficients:
          \\(R = \\lim_{n\\to\\infty} |c_n/c_{n+1}|\\) when this limit exists.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Term-by-Term Differentiation and Integration',
        body: `
          <p>Within the open interval of convergence, power series can be differentiated and
          integrated term by term (the radius of convergence is preserved):</p>
          \\[\\frac{d}{dx}\\sum_{n=0}^\\infty c_n x^n = \\sum_{n=1}^\\infty n\\,c_n x^{n-1}\\]
          \\[\\int\\sum_{n=0}^\\infty c_n x^n\\,dx = C + \\sum_{n=0}^\\infty \\frac{c_n}{n+1}x^{n+1}\\]
          <p style="margin-top:0.5rem;">Starting from \\(\\frac{1}{1-x} = \\sum x^n\\), differentiation
          and integration generate series for many other functions.</p>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — Radius of convergence of \\(\\sum n\\,x^n/3^n\\)',
        body: '',
        steps: [
          { explanation: 'Apply ratio test: \\(|a_{n+1}/a_n| = \\frac{(n+1)|x|^{n+1}/3^{n+1}}{n|x|^n/3^n} = \\frac{n+1}{n}\\cdot\\frac{|x|}{3} \\to |x|/3\\).', math: 'R = 3' },
          { explanation: 'At \\(x=\\pm 3\\), both endpoint series diverge (terms don\'t go to 0).', math: '\\text{Interval of convergence: }(-3,\\,3)' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Power series for \\(1/(1+x^2)\\)',
        body: '',
        steps: [
          { explanation: 'Start from \\(1/(1-u) = \\sum u^n\\) and substitute \\(u = -x^2\\).', math: '\\frac{1}{1+x^2} = \\sum_{n=0}^\\infty(-1)^n x^{2n} \\quad (|x|<1)' },
          { explanation: 'Integrating both sides gives the series for \\(\\arctan x\\).', math: '\\arctan x = \\sum_{n=0}^\\infty\\frac{(-1)^n x^{2n+1}}{2n+1} \\quad (|x|\\leq 1)' },
        ],
      },
    ],
  },

  'taylor-series': {
    sections: [
      {
        type: 'theory',
        title: 'Taylor and Maclaurin Series',
        body: `
          <p>The <strong>Taylor series</strong> of \\(f\\) centered at \\(a\\) is:</p>
          \\[f(x) = \\sum_{n=0}^\\infty \\frac{f^{(n)}(a)}{n!}(x-a)^n\\]
          <p style="margin-top:0.5rem;">A <strong>Maclaurin series</strong> is a Taylor series at \\(a=0\\).
          The \\(N\\)-th partial sum is the \\(N\\)-th degree Taylor polynomial \\(T_N(x)\\), which
          approximates \\(f\\) near \\(a\\).</p>
        `,
      },
      {
        type: 'theory',
        title: 'Essential Maclaurin Series',
        body: `
          <p>Memorize these five series — they generate everything else by substitution,
          differentiation, and integration:</p>
          \\[e^x = \\sum_{n=0}^\\infty \\frac{x^n}{n!} \\quad (\\text{all }x)\\]
          \\[\\sin x = \\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n+1}}{(2n+1)!} \\quad (\\text{all }x)\\]
          \\[\\cos x = \\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n}}{(2n)!} \\quad (\\text{all }x)\\]
          \\[\\frac{1}{1-x} = \\sum_{n=0}^\\infty x^n \\quad (|x|<1)\\]
          \\[\\ln(1+x) = \\sum_{n=1}^\\infty \\frac{(-1)^{n+1}x^n}{n} \\quad (-1 < x \\leq 1)\\]
        `,
      },
      {
        type: 'theory',
        title: "Taylor's Remainder Theorem",
        body: `
          <p>The error when approximating \\(f(x)\\) by the \\(N\\)-th degree Taylor polynomial is:</p>
          \\[|R_N(x)| \\leq \\frac{M}{(N+1)!}|x-a|^{N+1}\\]
          <p style="margin-top:0.5rem;">where \\(|f^{(N+1)}(t)| \\leq M\\) for all \\(t\\) between \\(a\\)
          and \\(x\\). Use this to guarantee a desired accuracy.</p>
        `,
      },
      {
        type: 'visualization',
        title: 'Taylor Series Approximation',
        visualizationId: 'taylor',
      },
      {
        type: 'example',
        title: 'Example 1 — Maclaurin series for \\(e^{-x^2}\\)',
        body: 'Substitute into the known series for \\(e^u\\) — do not differentiate repeatedly.',
        steps: [
          { explanation: 'Start with \\(e^u = \\sum u^n/n!\\), substitute \\(u = -x^2\\).', math: 'e^{-x^2} = \\sum_{n=0}^\\infty\\frac{(-x^2)^n}{n!} = \\sum_{n=0}^\\infty\\frac{(-1)^n x^{2n}}{n!} \\quad(\\text{all }x)' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Evaluate \\(\\lim_{x\\to 0}(\\sin x - x)/x^3\\) using series',
        body: '',
        steps: [
          { explanation: 'Expand \\(\\sin x\\) using its Maclaurin series.', math: '\\sin x - x = -\\frac{x^3}{6}+\\frac{x^5}{120}-\\cdots' },
          { explanation: 'Divide by \\(x^3\\).', math: '\\frac{\\sin x - x}{x^3} = -\\frac{1}{6}+\\frac{x^2}{120}-\\cdots \\to -\\frac{1}{6}' },
        ],
      },
      {
        type: 'warning',
        title: 'Use Substitution, Not Repeated Differentiation',
        body: `
          <p>Computing Taylor series by repeatedly differentiating \\(f\\) is slow and error-prone.
          Whenever possible, substitute into a known series instead. Also note that \\(\\ln(1+x)\\)
          is only valid for \\(-1 < x \\leq 1\\) — watch the interval of convergence at the endpoints.</p>
        `,
      },
    ],
  },

};
