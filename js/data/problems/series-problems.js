/**
 * problems/series-problems.js
 */

export const PROBLEMS = {

  'sequences': [
    {
      id: 'seq-1',
      difficulty: 'easy',
      statement: 'Find \\(\\displaystyle\\lim_{n\\to\\infty}\\frac{3n^2+5}{n^2+1}\\).',
      hints: ['Divide numerator and denominator by \\(n^2\\).'],
      solution: [
        { explanation: 'Divide by \\(n^2\\).', math: '\\lim_{n\\to\\infty}\\frac{3+5/n^2}{1+1/n^2}=\\frac{3+0}{1+0}=3' },
      ],
      finalAnswer: '3',
    },
    {
      id: 'seq-2',
      difficulty: 'medium',
      statement: 'Determine whether \\(a_n = \\frac{(-1)^n}{n}\\) converges.',
      hints: ['Check if \\(|a_n|\\to 0\\). Squeeze theorem may help.'],
      solution: [
        { explanation: 'The absolute value \\(|a_n|=1/n\\to 0\\).', math: '' },
        { explanation: 'By the Squeeze Theorem, \\(a_n\\to 0\\).', math: '\\lim_{n\\to\\infty}\\frac{(-1)^n}{n}=0' },
      ],
      finalAnswer: '0',
    },
  ],

  'series-intro': [
    {
      id: 'series-1',
      difficulty: 'easy',
      statement: 'Find the sum of the geometric series \\(\\displaystyle\\sum_{n=0}^\\infty \\left(\\frac{2}{3}\\right)^n\\).',
      hints: ['Identify \\(a\\) and \\(r\\). Check \\(|r|<1\\).'],
      solution: [
        { explanation: '\\(a=1\\), \\(r=2/3\\), \\(|r|<1\\) so it converges.', math: '\\sum_{n=0}^\\infty\\left(\\frac{2}{3}\\right)^n=\\frac{1}{1-2/3}=\\frac{1}{1/3}=3' },
      ],
      finalAnswer: '3',
    },
    {
      id: 'series-2',
      difficulty: 'medium',
      statement: 'Find the sum of the telescoping series \\(\\displaystyle\\sum_{n=1}^\\infty \\frac{1}{n(n+2)}\\).',
      hints: [
        'Use partial fractions: \\(\\frac{1}{n(n+2)}=\\frac{1}{2}\\left(\\frac{1}{n}-\\frac{1}{n+2}\\right)\\).',
        'Write out the first few partial sums and watch the cancellation.',
      ],
      solution: [
        { explanation: 'Partial fractions.', math: '\\frac{1}{n(n+2)}=\\frac{1}{2}\\left(\\frac{1}{n}-\\frac{1}{n+2}\\right)' },
        { explanation: 'Partial sum telescopes: most terms cancel.', math: 'S_N=\\frac{1}{2}\\left(1+\\frac{1}{2}-\\frac{1}{N+1}-\\frac{1}{N+2}\\right)' },
        { explanation: 'Take the limit.', math: '\\frac{1}{2}\\left(1+\\frac{1}{2}\\right)=\\frac{3}{4}' },
      ],
      finalAnswer: '\\dfrac{3}{4}',
    },
  ],

  'divergence-integral-tests': [
    {
      id: 'div-1',
      difficulty: 'easy',
      statement: 'Use the Divergence Test to determine whether \\(\\displaystyle\\sum_{n=1}^\\infty \\frac{n}{n+1}\\) converges.',
      hints: ['Find \\(\\lim_{n\\to\\infty} a_n\\).'],
      solution: [
        { explanation: '\\(\\lim_{n\\to\\infty}\\frac{n}{n+1}=1\\neq 0\\).', math: '' },
        { explanation: 'By the Divergence Test, the series diverges.', math: '' },
      ],
      finalAnswer: '\\text{Diverges (Divergence Test)}',
    },
    {
      id: 'int-test-1',
      difficulty: 'medium',
      statement: 'Determine convergence of \\(\\displaystyle\\sum_{n=2}^\\infty \\frac{1}{n\\ln n}\\).',
      hints: [
        'The integral test applies; \\(f(x)=1/(x\\ln x)\\) is positive and decreasing for \\(x>1\\).',
        'For the integral, let \\(u=\\ln x\\).',
      ],
      solution: [
        { explanation: 'Test via \\(\\int_2^\\infty \\frac{dx}{x\\ln x}\\). Let \\(u=\\ln x\\).', math: '\\int_{\\ln 2}^\\infty \\frac{du}{u} = \\lim_{t\\to\\infty}[\\ln u]_{\\ln 2}^t = \\infty' },
        { explanation: 'The integral diverges, so the series diverges.', math: '' },
      ],
      finalAnswer: '\\text{Diverges (Integral Test)}',
    },
  ],

  'comparison-tests': [
    {
      id: 'comp-1',
      difficulty: 'medium',
      statement: 'Determine convergence of \\(\\displaystyle\\sum_{n=1}^\\infty \\frac{1}{n^2+n}\\) using the Limit Comparison Test.',
      hints: ['Compare to the convergent p-series \\(\\sum 1/n^2\\).'],
      solution: [
        { explanation: 'Let \\(a_n=1/(n^2+n)\\), \\(b_n=1/n^2\\).', math: 'L=\\lim_{n\\to\\infty}\\frac{a_n}{b_n}=\\lim_{n\\to\\infty}\\frac{n^2}{n^2+n}=1' },
        { explanation: '\\(0<L<\\infty\\) and \\(\\sum b_n\\) converges (p=2), so \\(\\sum a_n\\) converges.', math: '' },
      ],
      finalAnswer: '\\text{Converges (Limit Comparison)}',
    },
  ],

  'ratio-root-tests': [
    {
      id: 'ratio-1',
      difficulty: 'medium',
      statement: 'Test \\(\\displaystyle\\sum_{n=0}^\\infty \\frac{n!}{2^n}\\) for convergence using the Ratio Test.',
      hints: ['Compute \\(|a_{n+1}/a_n|\\) and simplify.'],
      solution: [
        { explanation: 'Ratio: \\(\\frac{(n+1)!/2^{n+1}}{n!/2^n}=\\frac{n+1}{2}\\).', math: '' },
        { explanation: '\\(\\lim_{n\\to\\infty}\\frac{n+1}{2}=\\infty>1\\).', math: '' },
        { explanation: 'Diverges by Ratio Test.', math: '' },
      ],
      finalAnswer: '\\text{Diverges (Ratio Test)}',
    },
    {
      id: 'ratio-2',
      difficulty: 'medium',
      statement: 'Test \\(\\displaystyle\\sum_{n=1}^\\infty \\frac{2^n}{n!}\\) using the Ratio Test.',
      hints: ['Simplify \\(a_{n+1}/a_n\\).'],
      solution: [
        { explanation: 'Ratio: \\(\\frac{2^{n+1}/(n+1)!}{2^n/n!}=\\frac{2}{n+1}\\).', math: '' },
        { explanation: '\\(L=\\lim_{n\\to\\infty}\\frac{2}{n+1}=0<1\\).', math: '' },
        { explanation: 'Converges by Ratio Test.', math: '' },
      ],
      finalAnswer: '\\text{Converges (Ratio Test)}',
    },
  ],

  'alternating-series': [
    {
      id: 'alt-1',
      difficulty: 'easy',
      statement: 'Show that the alternating harmonic series \\(\\displaystyle\\sum_{n=1}^\\infty \\frac{(-1)^{n+1}}{n}\\) converges.',
      hints: ['Check both conditions of the Alternating Series Test.'],
      solution: [
        { explanation: '\\(b_n=1/n\\) is decreasing: \\(1/(n+1)<1/n\\). ✓', math: '' },
        { explanation: '\\(\\lim_{n\\to\\infty}1/n=0\\). ✓', math: '' },
        { explanation: 'By the AST, the series converges.', math: '' },
      ],
      finalAnswer: '\\text{Converges (Alternating Series Test)}',
    },
  ],

  'power-series': [
    {
      id: 'power-1',
      difficulty: 'medium',
      statement: 'Find the radius of convergence of \\(\\displaystyle\\sum_{n=0}^\\infty \\frac{x^n}{n+1}\\).',
      hints: ['Use the Ratio Test.'],
      solution: [
        { explanation: 'Ratio: \\(\\left|\\frac{x^{n+1}/(n+2)}{x^n/(n+1)}\\right|=|x|\\cdot\\frac{n+1}{n+2}\\).', math: '' },
        { explanation: '\\(L=|x|\\cdot 1=|x|\\). Converges when \\(L<1\\), i.e., \\(|x|<1\\).', math: 'R=1' },
      ],
      finalAnswer: 'R=1',
    },
  ],

  'taylor-series': [
    {
      id: 'taylor-1',
      difficulty: 'easy',
      statement: 'Write the Maclaurin series for \\(f(x) = e^{2x}\\).',
      hints: ['Substitute \\(2x\\) into the known series \\(e^u = \\sum u^n/n!\\).'],
      solution: [
        { explanation: 'Replace \\(u\\) with \\(2x\\).', math: 'e^{2x}=\\sum_{n=0}^\\infty\\frac{(2x)^n}{n!}=\\sum_{n=0}^\\infty\\frac{2^n x^n}{n!}' },
      ],
      finalAnswer: '\\displaystyle\\sum_{n=0}^\\infty\\dfrac{2^n x^n}{n!}',
    },
    {
      id: 'taylor-2',
      difficulty: 'medium',
      statement: 'Find the 3rd-degree Taylor polynomial for \\(f(x)=\\ln(1+x)\\) centered at \\(x=0\\).',
      hints: [
        'Compute \\(f(0), f\'(0), f\'\'(0), f\'\'\'(0)\\).',
        'Use the formula \\(T_3(x)=\\sum_{n=0}^3 \\frac{f^{(n)}(0)}{n!}x^n\\).',
      ],
      solution: [
        { explanation: 'Derivatives: \\(f(0)=0\\), \\(f\'(0)=1\\), \\(f\'\'(0)=-1\\), \\(f\'\'\'(0)=2\\).', math: '' },
        { explanation: 'Build \\(T_3\\).', math: 'T_3(x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}' },
      ],
      finalAnswer: 'x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3}',
    },
  ],
};
