/**
 * problems/parametric-problems.js
 */

export const PROBLEMS = {

  'parametric-curves': [
    {
      id: 'param-1',
      difficulty: 'easy',
      statement: 'Find \\(dy/dx\\) for the parametric curve \\(x = t^2\\), \\(y = t^3\\).',
      hints: ['Use \\(dy/dx = (dy/dt)/(dx/dt)\\).'],
      solution: [
        { explanation: 'Differentiate.', math: "\\frac{dx}{dt}=2t,\\quad\\frac{dy}{dt}=3t^2" },
        { explanation: 'Divide.', math: '\\frac{dy}{dx}=\\frac{3t^2}{2t}=\\frac{3t}{2}' },
      ],
      finalAnswer: '\\dfrac{3t}{2}',
    },
    {
      id: 'param-2',
      difficulty: 'medium',
      statement: 'Find the arc length of the parametric curve \\(x=\\cos t\\), \\(y=\\sin t\\) for \\(0\\leq t\\leq 2\\pi\\).',
      hints: ['Use the parametric arc length formula.'],
      solution: [
        { explanation: "\\((dx/dt)^2+(dy/dt)^2 = \\sin^2 t+\\cos^2 t=1\\).", math: 'L=\\int_0^{2\\pi}1\\,dt=2\\pi' },
      ],
      finalAnswer: '2\\pi',
    },
  ],

  'polar-coordinates': [
    {
      id: 'polar-1',
      difficulty: 'easy',
      statement: 'Convert the polar point \\((3, \\pi/3)\\) to Cartesian coordinates.',
      hints: ['\\(x=r\\cos\\theta\\), \\(y=r\\sin\\theta\\).'],
      solution: [
        { explanation: 'Apply conversion.', math: 'x=3\\cos(\\pi/3)=\\frac{3}{2},\\quad y=3\\sin(\\pi/3)=\\frac{3\\sqrt{3}}{2}' },
      ],
      finalAnswer: '\\left(\\dfrac{3}{2},\\,\\dfrac{3\\sqrt{3}}{2}\\right)',
    },
    {
      id: 'polar-2',
      difficulty: 'medium',
      statement: 'Find all polar representations of the Cartesian point \\((-1, 0)\\).',
      hints: [
        '\\(r=\\sqrt{(-1)^2+0^2}=1\\).',
        '\\(\\theta = \\pi\\) (in quadrant II/negative x-axis).',
      ],
      solution: [
        { explanation: '\\(r=1\\), \\(\\theta=\\pi+2k\\pi\\) for any integer \\(k\\).', math: '(1,\\pi+2k\\pi)\\text{ or }(-1, 2k\\pi)' },
      ],
      finalAnswer: '(1, \\pi)\\text{ (plus equivalent representations)}',
    },
  ],

  'polar-area-arc-length': [
    {
      id: 'polar-area-1',
      difficulty: 'medium',
      statement: 'Find the area enclosed by the rose \\(r = \\cos(2\\theta)\\) (one petal).',
      hints: [
        'One petal lies in \\(-\\pi/4 \\leq \\theta \\leq \\pi/4\\).',
        'Use \\(A = \\frac{1}{2}\\int\\cos^2(2\\theta)\\,d\\theta\\) and the half-angle identity.',
      ],
      solution: [
        { explanation: 'One petal: \\(\\theta\\in[-\\pi/4, \\pi/4]\\).', math: 'A=\\frac{1}{2}\\int_{-\\pi/4}^{\\pi/4}\\cos^2(2\\theta)\\,d\\theta' },
        { explanation: 'Use \\(\\cos^2(2\\theta)=\\frac{1+\\cos 4\\theta}{2}\\).', math: '=\\frac{1}{4}\\int_{-\\pi/4}^{\\pi/4}(1+\\cos 4\\theta)\\,d\\theta' },
        { explanation: 'Evaluate.', math: '=\\frac{1}{4}\\left[\\theta+\\frac{\\sin 4\\theta}{4}\\right]_{-\\pi/4}^{\\pi/4}=\\frac{1}{4}\\cdot\\frac{\\pi}{2}=\\frac{\\pi}{8}' },
      ],
      finalAnswer: '\\dfrac{\\pi}{8}',
    },
  ],

  'polar-plotter': [
    {
      id: 'polar-plot-1',
      difficulty: 'easy',
      statement: 'Using the polar plotter, identify what curve is traced by \\(r = 2\\cos\\theta\\).',
      hints: [
        'Multiply both sides by \\(r\\): \\(r^2 = 2r\\cos\\theta\\).',
        'Convert using \\(r^2 = x^2+y^2\\) and \\(r\\cos\\theta=x\\).',
      ],
      solution: [
        { explanation: 'Multiply by \\(r\\).', math: 'r^2=2r\\cos\\theta \\implies x^2+y^2=2x' },
        { explanation: 'Complete the square.', math: '(x-1)^2+y^2=1' },
        { explanation: 'A circle of radius 1 centered at \\((1,0)\\).', math: '' },
      ],
      finalAnswer: '\\text{Circle centered at }(1,0)\\text{ with radius }1',
    },
  ],
};
