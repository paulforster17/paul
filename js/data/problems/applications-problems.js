/**
 * problems/applications-problems.js
 */

export const PROBLEMS = {

  'riemann-sums': [
    {
      id: 'riemann-1',
      difficulty: 'easy',
      statement: 'Compute the left Riemann sum \\(L_4\\) for \\(f(x)=x\\) on \\([0,4]\\) with \\(n=4\\). Compare to the exact value.',
      hints: [
        '\\(\\Delta x = (4-0)/4 = 1\\). Left endpoints are \\(x_0=0, x_1=1, x_2=2, x_3=3\\).',
        'Evaluate \\(f\\) at each left endpoint and multiply by \\(\\Delta x = 1\\).',
        'Since \\(f\\) is increasing, the left sum underestimates. The exact value is \\(\\int_0^4 x\\,dx = 8\\).',
      ],
      solution: [
        { explanation: '\\(\\Delta x=1\\), left endpoints: \\(0, 1, 2, 3\\). Evaluate \\(f(x)=x\\).', math: 'f(0)=0,\\ f(1)=1,\\ f(2)=2,\\ f(3)=3' },
        { explanation: 'Form the sum.', math: 'L_4 = 1\\cdot(0+1+2+3) = 6' },
        { explanation: 'Compare to exact value \\(\\int_0^4 x\\,dx = [x^2/2]_0^4 = 8\\). Left sum underestimates (\\(f\\) increasing).', math: 'L_4 = 6 < 8' },
      ],
      finalAnswer: 'L_4 = 6',
    },
    {
      id: 'riemann-2',
      difficulty: 'easy',
      statement: 'Compute the right Riemann sum \\(R_4\\) for \\(f(x)=x^2\\) on \\([0,2]\\) with \\(n=4\\).',
      hints: [
        '\\(\\Delta x = (2-0)/4 = 0.5\\). Right endpoints are \\(0.5, 1, 1.5, 2\\).',
        'Evaluate \\(f(x)=x^2\\) at each right endpoint.',
        'Multiply each value by \\(\\Delta x = 0.5\\) and sum.',
      ],
      solution: [
        { explanation: '\\(\\Delta x=0.5\\), right endpoints: \\(0.5, 1, 1.5, 2\\).', math: 'f(0.5)=0.25,\\ f(1)=1,\\ f(1.5)=2.25,\\ f(2)=4' },
        { explanation: 'Form the sum.', math: 'R_4 = 0.5\\cdot(0.25+1+2.25+4) = 0.5\\times 7.5 = 3.75' },
        { explanation: 'Exact value: \\(\\int_0^2 x^2\\,dx = [x^3/3]_0^2 = 8/3 \\approx 2.667\\). Right sum overestimates (\\(f\\) increasing).', math: 'R_4 = 3.75 > 8/3' },
      ],
      finalAnswer: 'R_4 = 3.75',
    },
    {
      id: 'riemann-3',
      difficulty: 'medium',
      statement: 'Compute the trapezoidal approximation \\(T_4\\) for \\(\\displaystyle\\int_1^3 \\frac{1}{x}\\,dx\\) with \\(n=4\\). Compare to \\(\\ln 3 \\approx 1.0986\\).',
      hints: [
        'Trapezoidal rule: \\(T_n = \\frac{\\Delta x}{2}[f(x_0)+2f(x_1)+\\cdots+2f(x_{n-1})+f(x_n)]\\).',
        '\\(\\Delta x = (3-1)/4 = 0.5\\). Nodes: \\(1, 1.5, 2, 2.5, 3\\).',
        'Evaluate \\(f(x)=1/x\\) at each node, apply the formula.',
      ],
      solution: [
        { explanation: '\\(\\Delta x=0.5\\). Node values.', math: 'f(1)=1,\\ f(1.5)=2/3,\\ f(2)=1/2,\\ f(2.5)=2/5,\\ f(3)=1/3' },
        { explanation: 'Apply the trapezoidal rule.', math: 'T_4 = \\frac{0.5}{2}\\left[1+2\\cdot\\frac{2}{3}+2\\cdot\\frac{1}{2}+2\\cdot\\frac{2}{5}+\\frac{1}{3}\\right]' },
        { explanation: 'Compute the bracket and simplify.', math: '= \\frac{1}{4}\\cdot\\frac{67}{15} = \\frac{67}{60} \\approx 1.1167' },
        { explanation: 'Since \\(1/x\\) is concave up on \\([1,3]\\), the trapezoid rule overestimates: \\(T_4 \\approx 1.117 > \\ln 3 \\approx 1.099\\).', math: '' },
      ],
      finalAnswer: 'T_4 = \\dfrac{67}{60} \\approx 1.1167',
    },
    {
      id: 'riemann-4',
      difficulty: 'medium',
      statement: 'For \\(f(x)=\\sin x\\) on \\([0,\\pi]\\), which gives an overestimate of \\(\\int_0^\\pi\\sin x\\,dx\\): left, right, or midpoint Riemann sums? Justify.',
      hints: [
        'Check the concavity of \\(\\sin x\\) on \\([0,\\pi]\\). Compute \\(f\'\'(x)\\).',
        'For a concave-down function, midpoint sums overestimate and trapezoid sums underestimate.',
        '\\(f(x)=\\sin x\\) is neither purely increasing nor decreasing on \\([0,\\pi]\\), so left/right sums are not straightforwardly over or under.',
      ],
      solution: [
        { explanation: 'Concavity: \\(f\'\'(x) = -\\sin x \\leq 0\\) on \\([0,\\pi]\\), so \\(f\\) is concave down.', math: 'f\'\'(x) = -\\sin x \\leq 0 \\text{ on } [0,\\pi]' },
        { explanation: 'For a concave-down function, the midpoint rule overestimates (the tangent-line rectangle lies above the curve).', math: 'M_n > \\int_0^\\pi\\sin x\\,dx = 2' },
        { explanation: 'Left and right sums each pick up increasing and decreasing portions and do not reliably over- or under-estimate on the full interval.', math: '\\text{Midpoint sums overestimate; trapezoidal sums underestimate.}' },
      ],
      finalAnswer: 'Midpoint sums overestimate (\\(f\\) is concave down on \\([0,\\pi]\\))',
    },
    {
      id: 'riemann-5',
      difficulty: 'hard',
      statement: 'Use the trapezoidal error bound to find the minimum \\(n\\) so that \\(T_n\\) approximates \\(\\displaystyle\\int_0^1 e^x\\,dx\\) with error less than \\(0.001\\).',
      hints: [
        'Error bound: \\(|E_T| \\leq \\frac{(b-a)^3}{12n^2}\\max|f\'\'(x)|\\).',
        'For \\(f(x)=e^x\\) on \\([0,1]\\): \\(f\'\'(x)=e^x\\), so \\(\\max|f\'\'|=e\\).',
        'Set \\(\\frac{e}{12n^2}<0.001\\) and solve for \\(n\\).',
      ],
      solution: [
        { explanation: 'State the bound with \\(a=0\\), \\(b=1\\), \\(\\max|f\'\'|=e\\).', math: '|E_T| \\leq \\frac{e}{12n^2}' },
        { explanation: 'Require \\(e/(12n^2) < 0.001\\).', math: 'n^2 > \\frac{e}{0.012} \\approx \\frac{2.718}{0.012} \\approx 226.5' },
        { explanation: 'Take the square root and round up.', math: 'n > \\sqrt{226.5} \\approx 15.05 \\implies n \\geq 16' },
      ],
      finalAnswer: 'n \\geq 16',
    },
  ],

  'area-between-curves': [
    {
      id: 'area-1',
      difficulty: 'easy',
      statement: 'Find the area of the region bounded by \\(y=4\\) and \\(y=x^2\\).',
      hints: [
        'Find intersections: \\(x^2=4 \\Rightarrow x=\\pm 2\\).',
        'On \\([-2,2]\\), \\(y=4\\) is above \\(y=x^2\\).',
        'Integrate top minus bottom.',
      ],
      solution: [
        { explanation: 'Intersections at \\(x=\\pm 2\\). Set up the integral.', math: 'A = \\int_{-2}^{2}(4-x^2)\\,dx' },
        { explanation: 'Use symmetry.', math: '= 2\\int_0^2(4-x^2)\\,dx = 2\\left[4x-\\frac{x^3}{3}\\right]_0^2 = 2\\left(8-\\frac{8}{3}\\right)' },
        { explanation: 'Simplify.', math: '= 2\\cdot\\frac{16}{3} = \\frac{32}{3}' },
      ],
      finalAnswer: '\\dfrac{32}{3}',
    },
    {
      id: 'area-2',
      difficulty: 'easy',
      statement: 'Find the area between \\(y=x\\) and \\(y=x^2\\) from \\(x=0\\) to \\(x=1\\).',
      hints: [
        'On \\([0,1]\\), \\(x \\geq x^2\\).',
        'Integrate \\(x - x^2\\) from 0 to 1.',
      ],
      solution: [
        { explanation: 'On \\([0,1]\\), \\(x\\geq x^2\\). Set up the integral.', math: 'A = \\int_0^1(x-x^2)\\,dx' },
        { explanation: 'Evaluate.', math: '= \\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1 = \\frac{1}{2}-\\frac{1}{3} = \\frac{1}{6}' },
      ],
      finalAnswer: '\\dfrac{1}{6}',
    },
    {
      id: 'area-3',
      difficulty: 'medium',
      statement: 'Find the area of the region enclosed by \\(y=x^2\\) and \\(y=x+2\\).',
      hints: [
        'Find intersections: \\(x^2 = x+2 \\Rightarrow x^2-x-2=(x-2)(x+1)=0\\).',
        'Intersections at \\(x=-1\\) and \\(x=2\\). On this interval, \\(y=x+2\\) is on top.',
        'Integrate top minus bottom.',
      ],
      solution: [
        { explanation: 'Intersections at \\(x=-1\\) and \\(x=2\\).', math: 'A = \\int_{-1}^{2}(x+2-x^2)\\,dx' },
        { explanation: 'Integrate.', math: '= \\left[\\frac{x^2}{2}+2x-\\frac{x^3}{3}\\right]_{-1}^{2}' },
        { explanation: 'Evaluate: at \\(x=2\\): \\(2+4-8/3=10/3\\); at \\(x=-1\\): \\(1/2-2+1/3=-7/6\\).', math: 'A = \\frac{10}{3}+\\frac{7}{6} = \\frac{20}{6}+\\frac{7}{6} = \\frac{27}{6} = \\frac{9}{2}' },
      ],
      finalAnswer: '\\dfrac{9}{2}',
    },
    {
      id: 'area-4',
      difficulty: 'medium',
      statement: 'Find the area between \\(y=\\sin x\\) and \\(y=\\cos x\\) from \\(x=\\pi/4\\) to \\(x=5\\pi/4\\).',
      hints: [
        'Check at \\(x=\\pi/2\\): \\(\\sin(\\pi/2)=1>\\cos(\\pi/2)=0\\), so \\(\\sin x\\) is on top.',
        'On \\([\\pi/4, 5\\pi/4]\\), \\(\\sin x \\geq \\cos x\\) throughout (they are equal only at the endpoints).',
        'Integrate \\(\\sin x - \\cos x\\) on that interval.',
      ],
      solution: [
        { explanation: 'On \\([\\pi/4, 5\\pi/4]\\), \\(\\sin x\\geq\\cos x\\).', math: 'A = \\int_{\\pi/4}^{5\\pi/4}(\\sin x - \\cos x)\\,dx' },
        { explanation: 'Integrate.', math: '= \\left[-\\cos x - \\sin x\\right]_{\\pi/4}^{5\\pi/4}' },
        { explanation: 'Evaluate: at \\(5\\pi/4\\): \\(\\sqrt{2}/2+\\sqrt{2}/2=\\sqrt{2}\\); at \\(\\pi/4\\): \\(-\\sqrt{2}/2-\\sqrt{2}/2=-\\sqrt{2}\\).', math: 'A = \\sqrt{2}-(-\\sqrt{2}) = 2\\sqrt{2}' },
      ],
      finalAnswer: '2\\sqrt{2}',
    },
    {
      id: 'area-5',
      difficulty: 'hard',
      statement: 'Find the area enclosed by \\(x=y^2\\) and \\(x=4\\), integrating with respect to \\(y\\).',
      hints: [
        'Intersections: \\(y^2=4 \\Rightarrow y=\\pm 2\\).',
        'For each \\(y\\in[-2,2]\\), the right boundary is \\(x=4\\) and the left boundary is \\(x=y^2\\).',
        'Integrate right minus left: \\(\\int_{-2}^{2}(4-y^2)\\,dy\\).',
      ],
      solution: [
        { explanation: 'Intersections \\(y=\\pm 2\\). Integrate right minus left.', math: 'A = \\int_{-2}^{2}(4-y^2)\\,dy' },
        { explanation: 'Use symmetry.', math: '= 2\\int_0^2(4-y^2)\\,dy = 2\\left[4y-\\frac{y^3}{3}\\right]_0^2 = 2\\left(8-\\frac{8}{3}\\right)' },
        { explanation: 'Simplify.', math: '= \\frac{32}{3}' },
      ],
      finalAnswer: '\\dfrac{32}{3}',
    },
  ],

  'disk-washer-method': [
    {
      id: 'disk-1',
      difficulty: 'easy',
      statement: 'Find the volume when \\(y=x^2\\) on \\([0,2]\\) is revolved about the \\(x\\)-axis (disk method).',
      hints: [
        'Disk method: \\(V = \\pi\\int_a^b [f(x)]^2\\,dx\\).',
        'Here \\([f(x)]^2 = x^4\\).',
        'Integrate \\(\\pi\\int_0^2 x^4\\,dx\\).',
      ],
      solution: [
        { explanation: 'Apply the disk formula.', math: 'V = \\pi\\int_0^2 x^4\\,dx' },
        { explanation: 'Evaluate.', math: '= \\pi\\left[\\frac{x^5}{5}\\right]_0^2 = \\frac{32\\pi}{5}' },
      ],
      finalAnswer: '\\dfrac{32\\pi}{5}',
    },
    {
      id: 'disk-2',
      difficulty: 'easy',
      statement: 'Find the volume when \\(y=\\sqrt{x}\\) on \\([0,4]\\) is revolved about the \\(x\\)-axis.',
      hints: [
        'Disk method: \\(V = \\pi\\int_a^b [f(x)]^2\\,dx\\).',
        '\\([f(x)]^2 = (\\sqrt{x})^2 = x\\).',
      ],
      solution: [
        { explanation: 'Apply the disk formula.', math: 'V = \\pi\\int_0^4 x\\,dx' },
        { explanation: 'Evaluate.', math: '= \\pi\\left[\\frac{x^2}{2}\\right]_0^4 = \\pi\\cdot 8 = 8\\pi' },
      ],
      finalAnswer: '8\\pi',
    },
    {
      id: 'washer-1',
      difficulty: 'medium',
      statement: 'Find the volume when the region between \\(y=x\\) and \\(y=x^2\\) on \\([0,1]\\) is revolved about the \\(x\\)-axis (washer method).',
      hints: [
        'Washer method: \\(V=\\pi\\int_a^b([R(x)]^2-[r(x)]^2)\\,dx\\).',
        'On \\([0,1]\\), \\(x\\geq x^2\\), so outer radius \\(R=x\\), inner radius \\(r=x^2\\).',
      ],
      solution: [
        { explanation: '\\(R=x\\), \\(r=x^2\\). Apply the washer formula.', math: 'V = \\pi\\int_0^1(x^2-x^4)\\,dx' },
        { explanation: 'Evaluate.', math: '= \\pi\\left[\\frac{x^3}{3}-\\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{3}-\\frac{1}{5}\\right) = \\frac{2\\pi}{15}' },
      ],
      finalAnswer: '\\dfrac{2\\pi}{15}',
    },
    {
      id: 'disk-3',
      difficulty: 'medium',
      statement: 'Find the volume when the region bounded by \\(y=e^x\\), \\(y=0\\), \\(x=0\\), \\(x=1\\) is revolved about the \\(x\\)-axis.',
      hints: [
        'Disk method: \\(V = \\pi\\int_0^1 (e^x)^2\\,dx = \\pi\\int_0^1 e^{2x}\\,dx\\).',
        'The antiderivative of \\(e^{2x}\\) is \\(e^{2x}/2\\).',
      ],
      solution: [
        { explanation: 'Apply the disk formula.', math: 'V = \\pi\\int_0^1 e^{2x}\\,dx' },
        { explanation: 'Evaluate.', math: '= \\pi\\left[\\frac{e^{2x}}{2}\\right]_0^1 = \\frac{\\pi}{2}(e^2-1)' },
      ],
      finalAnswer: '\\dfrac{\\pi(e^2-1)}{2}',
    },
    {
      id: 'washer-2',
      difficulty: 'hard',
      statement: 'Find the volume when the region bounded by \\(y=x\\) and \\(y=\\sqrt{x}\\) (on \\([0,1]\\)) is revolved about \\(y=2\\).',
      hints: [
        'Revolving about \\(y=2\\): the radii are measured from \\(y=2\\).',
        'On \\([0,1]\\), \\(\\sqrt{x}\\geq x\\), so \\(\\sqrt{x}\\) is closer to \\(y=2\\). Outer radius \\(R=2-x\\); inner radius \\(r=2-\\sqrt{x}\\).',
        'Integrate \\(\\pi\\int_0^1[(2-x)^2-(2-\\sqrt{x})^2]\\,dx\\).',
      ],
      solution: [
        { explanation: 'Outer radius \\(R=2-x\\); inner radius \\(r=2-\\sqrt{x}\\).', math: 'V = \\pi\\int_0^1\\left[(2-x)^2-(2-\\sqrt{x})^2\\right]dx' },
        { explanation: 'Expand: \\((2-x)^2-(2-\\sqrt{x})^2 = (4-4x+x^2)-(4-4\\sqrt{x}+x) = 4\\sqrt{x}-5x+x^2\\).', math: 'V = \\pi\\int_0^1(4\\sqrt{x}-5x+x^2)\\,dx' },
        { explanation: 'Evaluate.', math: '= \\pi\\left[\\frac{8x^{3/2}}{3}-\\frac{5x^2}{2}+\\frac{x^3}{3}\\right]_0^1 = \\pi\\left(\\frac{8}{3}-\\frac{5}{2}+\\frac{1}{3}\\right) = \\pi\\cdot\\frac{1}{2} = \\frac{\\pi}{2}' },
      ],
      finalAnswer: '\\dfrac{\\pi}{2}',
    },
  ],

  'shell-method': [
    {
      id: 'shell-1',
      difficulty: 'easy',
      statement: 'Use the shell method to find the volume when the region bounded by \\(y=x^2\\), \\(x=1\\), \\(y=0\\) is revolved about the \\(y\\)-axis.',
      hints: [
        'Shell method about \\(y\\)-axis: \\(V = 2\\pi\\int_a^b x\\,f(x)\\,dx\\).',
        'Shell radius \\(=x\\), shell height \\(=x^2\\), integrate from 0 to 1.',
      ],
      solution: [
        { explanation: 'Apply the shell formula.', math: 'V = 2\\pi\\int_0^1 x\\cdot x^2\\,dx = 2\\pi\\int_0^1 x^3\\,dx' },
        { explanation: 'Evaluate.', math: '= 2\\pi\\left[\\frac{x^4}{4}\\right]_0^1 = 2\\pi\\cdot\\frac{1}{4} = \\frac{\\pi}{2}' },
      ],
      finalAnswer: '\\dfrac{\\pi}{2}',
    },
    {
      id: 'shell-2',
      difficulty: 'medium',
      statement: 'Use the shell method to find the volume when \\(y=\\sqrt{x}\\), \\(y=0\\), \\(x=4\\) is revolved about the \\(y\\)-axis.',
      hints: [
        'Shell method: \\(V = 2\\pi\\int_0^4 x\\sqrt{x}\\,dx\\).',
        '\\(x\\sqrt{x} = x^{3/2}\\).',
      ],
      solution: [
        { explanation: 'Apply the shell formula.', math: 'V = 2\\pi\\int_0^4 x^{3/2}\\,dx' },
        { explanation: 'Evaluate using the power rule. \\(4^{5/2} = 2^5 = 32\\).', math: '= 2\\pi\\left[\\frac{2x^{5/2}}{5}\\right]_0^4 = 2\\pi\\cdot\\frac{2\\cdot 32}{5} = \\frac{128\\pi}{5}' },
      ],
      finalAnswer: '\\dfrac{128\\pi}{5}',
    },
    {
      id: 'shell-3',
      difficulty: 'medium',
      statement: 'Use the shell method to find the volume when the region between \\(y=x\\) and \\(y=x^2\\) on \\([0,1]\\) is revolved about the \\(y\\)-axis.',
      hints: [
        'Shell height = top minus bottom = \\(x - x^2\\) (since \\(x\\geq x^2\\) on \\([0,1]\\)).',
        'Apply: \\(V = 2\\pi\\int_0^1 x(x-x^2)\\,dx\\).',
      ],
      solution: [
        { explanation: 'Shell height \\(= x - x^2\\).', math: 'V = 2\\pi\\int_0^1 x(x-x^2)\\,dx = 2\\pi\\int_0^1(x^2-x^3)\\,dx' },
        { explanation: 'Evaluate.', math: '= 2\\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{4}\\right]_0^1 = 2\\pi\\left(\\frac{1}{3}-\\frac{1}{4}\\right) = 2\\pi\\cdot\\frac{1}{12} = \\frac{\\pi}{6}' },
      ],
      finalAnswer: '\\dfrac{\\pi}{6}',
    },
    {
      id: 'shell-4',
      difficulty: 'hard',
      statement: 'Use the shell method to find the volume when \\(y=\\sin(x^2)\\), \\(y=0\\), \\(x=0\\), \\(x=\\sqrt{\\pi}\\) is revolved about the \\(y\\)-axis.',
      hints: [
        'Shell method: \\(V = 2\\pi\\int_0^{\\sqrt{\\pi}} x\\sin(x^2)\\,dx\\).',
        'Notice \\(x\\sin(x^2)\\) is perfectly set up for \\(u = x^2\\).',
        'Let \\(u=x^2\\), \\(du=2x\\,dx\\). New limits: \\(u=0\\) to \\(u=\\pi\\).',
      ],
      solution: [
        { explanation: 'Apply the shell formula.', math: 'V = 2\\pi\\int_0^{\\sqrt{\\pi}} x\\sin(x^2)\\,dx' },
        { explanation: 'Let \\(u=x^2\\), \\(du=2x\\,dx\\).', math: '= 2\\pi\\int_0^{\\pi}\\sin u\\cdot\\frac{du}{2} = \\pi\\int_0^{\\pi}\\sin u\\,du' },
        { explanation: 'Evaluate.', math: '= \\pi\\left[-\\cos u\\right]_0^{\\pi} = \\pi(-\\cos\\pi+\\cos 0) = \\pi(1+1) = 2\\pi' },
      ],
      finalAnswer: '2\\pi',
    },
    {
      id: 'shell-5',
      difficulty: 'hard',
      statement: 'Use the shell method to find the volume when the region bounded by \\(x=y^2-2y\\) and \\(x=0\\) is revolved about \\(x=4\\).',
      hints: [
        'The parabola \\(x=y^2-2y=y(y-2)\\leq 0\\) on \\([0,2]\\). The region is to the left of \\(x=0\\).',
        'Use horizontal shells (integrate in \\(y\\)). For a shell at height \\(y\\), radius from \\(x=4\\) is \\(4-(y^2-2y)\\); shell width is \\(0-(y^2-2y)=2y-y^2\\).',
        'Apply: \\(V=2\\pi\\int_0^2(4-(y^2-2y))(2y-y^2)\\,dy\\).',
      ],
      solution: [
        { explanation: 'Boundaries: parabola meets \\(x=0\\) at \\(y=0\\) and \\(y=2\\). Radius \\(=4-(y^2-2y)=4+2y-y^2\\); width \\(=2y-y^2\\).', math: 'V = 2\\pi\\int_0^2(4+2y-y^2)(2y-y^2)\\,dy' },
        { explanation: 'Expand: \\((4+2y-y^2)(2y-y^2) = 8y-4y^2+4y^2-2y^3-2y^3+y^4 = 8y-4y^3+y^4\\).', math: 'V = 2\\pi\\int_0^2(8y-4y^3+y^4)\\,dy' },
        { explanation: 'Evaluate.', math: '= 2\\pi\\left[4y^2-y^4+\\frac{y^5}{5}\\right]_0^2 = 2\\pi\\left(16-16+\\frac{32}{5}\\right) = \\frac{64\\pi}{5}' },
      ],
      finalAnswer: '\\dfrac{64\\pi}{5}',
    },
  ],

  'arc-length': [
    {
      id: 'arc-1',
      difficulty: 'easy',
      statement: 'Find the arc length of \\(y=x^{3/2}\\) from \\(x=0\\) to \\(x=4\\).',
      hints: [
        'Arc length: \\(L=\\int_a^b\\sqrt{1+[f\'(x)]^2}\\,dx\\).',
        '\\(f\'(x) = \\frac{3}{2}x^{1/2}\\), so \\([f\']^2 = 9x/4\\) and \\(1+[f\']^2 = 1+9x/4\\).',
        'Substitute \\(u=1+9x/4\\) to evaluate.',
      ],
      solution: [
        { explanation: '\\(f\'(x)=\\frac{3}{2}\\sqrt{x}\\). Set up the integral.', math: 'L = \\int_0^4\\sqrt{1+\\frac{9x}{4}}\\,dx' },
        { explanation: 'Let \\(u=1+9x/4\\), \\(du=9/4\\,dx\\). Limits: \\(u=1\\) to \\(u=10\\).', math: '= \\frac{4}{9}\\int_1^{10}\\sqrt{u}\\,du = \\frac{4}{9}\\cdot\\frac{2}{3}\\left[u^{3/2}\\right]_1^{10}' },
        { explanation: 'Evaluate: \\(10^{3/2}=10\\sqrt{10}\\).', math: '= \\frac{8}{27}(10\\sqrt{10}-1)' },
      ],
      finalAnswer: '\\dfrac{8(10\\sqrt{10}-1)}{27}',
    },
    {
      id: 'arc-2',
      difficulty: 'medium',
      statement: 'Find the arc length of \\(y=\\dfrac{1}{3}(x^2+2)^{3/2}\\) from \\(x=0\\) to \\(x=3\\).',
      hints: [
        'Compute \\(f\'(x)\\) with the chain rule.',
        '\\(f\'(x)=x\\sqrt{x^2+2}\\), so \\(1+[f\']^2 = 1+x^2(x^2+2) = x^4+2x^2+1=(x^2+1)^2\\).',
        'The integrand simplifies to \\(x^2+1\\).',
      ],
      solution: [
        { explanation: '\\(f\'(x)=x\\sqrt{x^2+2}\\). Compute \\(1+[f\']^2\\).', math: '1+(x\\sqrt{x^2+2})^2 = 1+x^2(x^2+2) = (x^2+1)^2' },
        { explanation: 'The integral simplifies.', math: 'L = \\int_0^3\\sqrt{(x^2+1)^2}\\,dx = \\int_0^3(x^2+1)\\,dx' },
        { explanation: 'Evaluate.', math: '= \\left[\\frac{x^3}{3}+x\\right]_0^3 = 9+3 = 12' },
      ],
      finalAnswer: '12',
    },
    {
      id: 'arc-3',
      difficulty: 'medium',
      statement: 'Find the arc length of \\(y=\\ln(\\sec x)\\) from \\(x=0\\) to \\(x=\\pi/3\\).',
      hints: [
        '\\(f\'(x) = \\tan x\\). Then \\(1+\\tan^2 x = \\sec^2 x\\).',
        'The integrand is \\(|\\sec x| = \\sec x\\) on \\([0,\\pi/3]\\).',
        'Recall \\(\\int\\sec x\\,dx = \\ln|\\sec x + \\tan x| + C\\).',
      ],
      solution: [
        { explanation: '\\(f\'(x)=\\tan x\\), \\(1+[f\']^2=\\sec^2 x\\).', math: 'L = \\int_0^{\\pi/3}\\sec x\\,dx' },
        { explanation: 'Integrate.', math: '= \\left[\\ln|\\sec x+\\tan x|\\right]_0^{\\pi/3}' },
        { explanation: 'At \\(\\pi/3\\): \\(\\sec=2\\), \\(\\tan=\\sqrt{3}\\); at \\(0\\): \\(1+0=1\\).', math: '= \\ln(2+\\sqrt{3})-\\ln 1 = \\ln(2+\\sqrt{3})' },
      ],
      finalAnswer: '\\ln(2+\\sqrt{3})',
    },
    {
      id: 'arc-4',
      difficulty: 'hard',
      statement: 'Find the surface area generated by revolving \\(y=\\sqrt{x}\\) on \\([0,3]\\) about the \\(x\\)-axis.',
      hints: [
        'Surface area: \\(S=2\\pi\\int_a^b f(x)\\sqrt{1+[f\'(x)]^2}\\,dx\\).',
        '\\(f\'(x)=1/(2\\sqrt{x})\\), so \\(1+[f\']^2 = (4x+1)/(4x)\\). The integrand simplifies to \\(\\pi\\int_0^3\\sqrt{4x+1}\\,dx\\).',
        'Use \\(u=4x+1\\).',
      ],
      solution: [
        { explanation: 'Simplify: \\(\\sqrt{x}\\cdot\\sqrt{(4x+1)/(4x)} = \\sqrt{(4x+1)/4}\\).', math: 'S = 2\\pi\\int_0^3\\sqrt{x}\\cdot\\frac{\\sqrt{4x+1}}{2\\sqrt{x}}\\,dx = \\pi\\int_0^3\\sqrt{4x+1}\\,dx' },
        { explanation: 'Let \\(u=4x+1\\), \\(du=4\\,dx\\). Limits: \\(u=1\\) to \\(u=13\\).', math: '= \\frac{\\pi}{4}\\int_1^{13}u^{1/2}\\,du = \\frac{\\pi}{4}\\cdot\\frac{2}{3}\\left[u^{3/2}\\right]_1^{13}' },
        { explanation: '\\(13^{3/2}=13\\sqrt{13}\\).', math: '= \\frac{\\pi}{6}(13\\sqrt{13}-1)' },
      ],
      finalAnswer: '\\dfrac{\\pi(13\\sqrt{13}-1)}{6}',
    },
    {
      id: 'arc-5',
      difficulty: 'hard',
      statement: 'Find the surface area generated by revolving \\(y=\\dfrac{x^3}{6}+\\dfrac{1}{2x}\\) on \\([1,2]\\) about the \\(x\\)-axis.',
      hints: [
        '\\(f\'(x)=x^2/2-1/(2x^2)\\). Show that \\(1+[f\']^2 = (x^2/2+1/(2x^2))^2\\) — a perfect square.',
        'This makes \\(\\sqrt{1+[f\']^2} = x^2/2+1/(2x^2)\\).',
        'Expand the product \\(f(x)\\cdot\\sqrt{1+[f\']^2}\\) and integrate term by term.',
      ],
      solution: [
        { explanation: '\\(f\'(x)=x^2/2-1/(2x^2)\\). Then \\(1+[f\']^2=(x^2/2+1/(2x^2))^2\\).', math: '\\sqrt{1+[f\']^2} = \\frac{x^2}{2}+\\frac{1}{2x^2}' },
        { explanation: 'Set up the surface area integral.', math: 'S = 2\\pi\\int_1^2\\left(\\frac{x^3}{6}+\\frac{1}{2x}\\right)\\left(\\frac{x^2}{2}+\\frac{1}{2x^2}\\right)dx' },
        { explanation: 'Expand: \\(\\frac{x^5}{12}+\\frac{x}{12}+\\frac{x}{4}+\\frac{1}{4x^3} = \\frac{x^5}{12}+\\frac{x}{3}+\\frac{1}{4x^3}\\).', math: 'S = 2\\pi\\int_1^2\\left(\\frac{x^5}{12}+\\frac{x}{3}+\\frac{1}{4x^3}\\right)dx' },
        { explanation: 'Evaluate and simplify.', math: '= 2\\pi\\left[\\frac{x^6}{72}+\\frac{x^2}{6}-\\frac{1}{8x^2}\\right]_1^2 = \\frac{263\\pi}{32}' },
      ],
      finalAnswer: '\\dfrac{263\\pi}{32}',
    },
  ],
};
