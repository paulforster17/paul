/**
 * problems/integration-problems.js
 * Practice problems for the Integration Techniques section.
 */

export const PROBLEMS = {

  'u-substitution': [
    {
      id: 'u-sub-1',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int 2x\\cos(x^2)\\,dx\\).',
      hints: [
        'Look for a composite function whose inside function\'s derivative also appears.',
        'Let \\(u = x^2\\). Compute \\(du\\).',
        'With \\(u=x^2\\), \\(du=2x\\,dx\\), so \\(2x\\,dx = du\\). The integral becomes \\(\\int\\cos(u)\\,du\\).',
      ],
      solution: [
        { explanation: 'Let \\(u = x^2\\).', math: 'du = 2x\\,dx' },
        { explanation: 'Substitute — the factor \\(2x\\,dx\\) is exactly \\(du\\).', math: '\\int 2x\\cos(x^2)\\,dx = \\int\\cos(u)\\,du' },
        { explanation: 'Integrate.', math: '= \\sin(u) + C' },
        { explanation: 'Back-substitute \\(u = x^2\\).', math: '= \\sin(x^2) + C' },
      ],
      finalAnswer: '\\sin(x^2) + C',
    },
    {
      id: 'u-sub-2',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int (x+1)^5\\,dx\\).',
      hints: [
        'A power of a linear function suggests the substitution \\(u = x+1\\).',
        'Then \\(du = dx\\).',
        'After substituting, apply the power rule: \\(\\int u^5\\,du = u^6/6 + C\\).',
      ],
      solution: [
        { explanation: 'Let \\(u = x+1\\), so \\(du = dx\\).', math: 'u = x+1,\\quad du = dx' },
        { explanation: 'Substitute.', math: '\\int u^5\\,du' },
        { explanation: 'Apply the power rule.', math: '= \\frac{u^6}{6} + C' },
        { explanation: 'Back-substitute.', math: '= \\frac{(x+1)^6}{6} + C' },
      ],
      finalAnswer: '\\dfrac{(x+1)^6}{6} + C',
    },
    {
      id: 'u-sub-3',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{3x^2}{x^3+1}\\,dx\\).',
      hints: [
        'The numerator \\(3x^2\\) is the derivative of the denominator \\(x^3+1\\).',
        'Let \\(u = x^3+1\\). Compute \\(du\\).',
        'With \\(du = 3x^2\\,dx\\), the integral becomes \\(\\int 1/u\\,du\\).',
      ],
      solution: [
        { explanation: 'Let \\(u = x^3+1\\).', math: 'du = 3x^2\\,dx' },
        { explanation: 'Substitute.', math: '\\int\\frac{3x^2}{x^3+1}\\,dx = \\int\\frac{du}{u}' },
        { explanation: 'Integrate.', math: '= \\ln|u| + C' },
        { explanation: 'Back-substitute.', math: '= \\ln|x^3+1| + C' },
      ],
      finalAnswer: '\\ln|x^3+1| + C',
    },
    {
      id: 'u-sub-4',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\sin(x)\\,e^{\\cos(x)}\\,dx\\).',
      hints: [
        'The exponent \\(\\cos(x)\\) has derivative \\(-\\sin(x)\\), which appears in the integrand.',
        'Let \\(u = \\cos(x)\\). Then \\(du = -\\sin(x)\\,dx\\), so \\(\\sin(x)\\,dx = -du\\).',
        'The integral becomes \\(-\\int e^u\\,du\\).',
      ],
      solution: [
        { explanation: 'Let \\(u = \\cos(x)\\).', math: 'du = -\\sin(x)\\,dx \\implies \\sin(x)\\,dx = -du' },
        { explanation: 'Substitute.', math: '\\int\\sin(x)\\,e^{\\cos x}\\,dx = -\\int e^u\\,du' },
        { explanation: 'Integrate.', math: '= -e^u + C' },
        { explanation: 'Back-substitute.', math: '= -e^{\\cos(x)} + C' },
      ],
      finalAnswer: '-e^{\\cos(x)} + C',
    },
    {
      id: 'u-sub-5',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int e^x\\sqrt{1+e^x}\\,dx\\).',
      hints: [
        'The expression \\(1+e^x\\) is inside a square root, and its derivative \\(e^x\\) is the other factor.',
        'Let \\(u = 1+e^x\\), so \\(du = e^x\\,dx\\).',
        'The integral becomes \\(\\int u^{1/2}\\,du\\). Apply the power rule.',
      ],
      solution: [
        { explanation: 'Let \\(u = 1+e^x\\).', math: 'du = e^x\\,dx' },
        { explanation: 'Substitute.', math: '\\int e^x\\sqrt{1+e^x}\\,dx = \\int u^{1/2}\\,du' },
        { explanation: 'Apply the power rule.', math: '= \\frac{u^{3/2}}{3/2} + C = \\frac{2}{3}u^{3/2} + C' },
        { explanation: 'Back-substitute.', math: '= \\frac{2}{3}(1+e^x)^{3/2} + C' },
      ],
      finalAnswer: '\\dfrac{2}{3}(1+e^x)^{3/2} + C',
    },
    {
      id: 'u-sub-6',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int \\tan(x)\\,dx\\). (Hint: write as \\(\\sin x/\\cos x\\).)',
      hints: [
        'Rewrite \\(\\tan x = \\sin x/\\cos x\\).',
        'Let \\(u = \\cos x\\). Then \\(du = -\\sin x\\,dx\\), so \\(\\sin x\\,dx = -du\\).',
        'The integral becomes \\(-\\int du/u = -\\ln|u| + C\\). Back-substitute.',
      ],
      solution: [
        { explanation: 'Rewrite using the definition of tangent.', math: '\\int\\tan x\\,dx = \\int\\frac{\\sin x}{\\cos x}\\,dx' },
        { explanation: 'Let \\(u = \\cos x\\).', math: 'du = -\\sin x\\,dx \\implies \\sin x\\,dx = -du' },
        { explanation: 'Substitute.', math: '= -\\int\\frac{du}{u}' },
        { explanation: 'Integrate and back-substitute.', math: '= -\\ln|u| + C = -\\ln|\\cos x| + C' },
      ],
      finalAnswer: '-\\ln|\\cos x| + C',
    },
  ],

  'integration-by-parts': [
    {
      id: 'ibp-1',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int x e^x\\,dx\\).',
      hints: [
        'Product of polynomial and exponential — use integration by parts.',
        'LIATE: choose \\(u = x\\) (algebraic) and \\(dv = e^x\\,dx\\) (exponential).',
        'After finding \\(du = dx\\) and \\(v = e^x\\), apply \\(\\int u\\,dv = uv - \\int v\\,du\\).',
      ],
      solution: [
        { explanation: 'Let \\(u = x\\), \\(dv = e^x\\,dx\\).', math: 'du = dx,\\quad v = e^x' },
        { explanation: 'Apply IBP: \\(\\int u\\,dv = uv - \\int v\\,du\\).', math: 'xe^x - \\int e^x\\,dx' },
        { explanation: 'Evaluate the remaining integral.', math: '= xe^x - e^x + C = e^x(x-1) + C' },
      ],
      finalAnswer: 'e^x(x-1) + C',
    },
    {
      id: 'ibp-2',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int x\\cos(x)\\,dx\\).',
      hints: [
        'Use LIATE: \\(u = x\\) (algebraic), \\(dv = \\cos x\\,dx\\) (trig).',
        'Compute \\(du = dx\\) and \\(v = \\sin x\\).',
        'Apply \\(\\int u\\,dv = uv - \\int v\\,du\\).',
      ],
      solution: [
        { explanation: 'Let \\(u = x\\), \\(dv = \\cos x\\,dx\\).', math: 'du = dx,\\quad v = \\sin x' },
        { explanation: 'Apply IBP.', math: 'x\\sin x - \\int\\sin x\\,dx' },
        { explanation: 'Evaluate.', math: '= x\\sin x + \\cos x + C' },
      ],
      finalAnswer: 'x\\sin x + \\cos x + C',
    },
    {
      id: 'ibp-3',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\ln(x)\\,dx\\).',
      hints: [
        'Write the integrand as \\(\\ln(x)\\cdot 1\\) and apply IBP.',
        'Let \\(u = \\ln x\\) and \\(dv = dx\\). Then \\(du = dx/x\\) and \\(v = x\\).',
        'The remaining integral \\(\\int x \\cdot (1/x)\\,dx = \\int 1\\,dx\\) is immediate.',
      ],
      solution: [
        { explanation: 'Let \\(u = \\ln x\\), \\(dv = dx\\).', math: 'du = \\frac{dx}{x},\\quad v = x' },
        { explanation: 'Apply IBP.', math: 'x\\ln x - \\int x \\cdot \\frac{1}{x}\\,dx = x\\ln x - \\int 1\\,dx' },
        { explanation: 'Integrate.', math: '= x\\ln x - x + C' },
      ],
      finalAnswer: 'x\\ln x - x + C',
    },
    {
      id: 'ibp-4',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int x^2 e^x\\,dx\\).',
      hints: [
        'The degree-2 polynomial means IBP must be applied twice.',
        'First: \\(u = x^2\\), \\(dv = e^x\\,dx\\). After one step you get \\(\\int xe^x\\,dx\\).',
        'Apply IBP a second time with \\(u = x\\), \\(dv = e^x\\,dx\\).',
      ],
      solution: [
        { explanation: 'First IBP: \\(u=x^2\\), \\(dv=e^x\\,dx\\), so \\(du=2x\\,dx\\), \\(v=e^x\\).', math: 'x^2 e^x - 2\\int x e^x\\,dx' },
        { explanation: 'Second IBP on \\(\\int xe^x\\,dx\\): \\(u=x\\), \\(dv=e^x\\,dx\\).', math: '\\int xe^x\\,dx = xe^x - e^x' },
        { explanation: 'Combine.', math: 'x^2 e^x - 2(xe^x - e^x) + C = e^x(x^2-2x+2) + C' },
      ],
      finalAnswer: 'e^x(x^2-2x+2) + C',
    },
    {
      id: 'ibp-5',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int e^x\\sin(x)\\,dx\\).',
      hints: [
        'Apply IBP twice — the original integral will reappear on the right side.',
        'First: \\(u=\\sin x\\), \\(dv=e^x\\,dx\\). Second: \\(u=\\cos x\\), \\(dv=e^x\\,dx\\).',
        'After two steps, you get \\(I = e^x\\sin x - e^x\\cos x - I\\). Solve for \\(I\\) algebraically.',
      ],
      solution: [
        { explanation: 'Let \\(I = \\int e^x\\sin x\\,dx\\). First IBP: \\(u=\\sin x\\), \\(v=e^x\\).', math: 'I = e^x\\sin x - \\int e^x\\cos x\\,dx' },
        { explanation: 'Second IBP on \\(\\int e^x\\cos x\\,dx\\): \\(u=\\cos x\\), \\(v=e^x\\).', math: '\\int e^x\\cos x\\,dx = e^x\\cos x + \\int e^x\\sin x\\,dx = e^x\\cos x + I' },
        { explanation: 'Substitute back.', math: 'I = e^x\\sin x - (e^x\\cos x + I)' },
        { explanation: 'Solve for \\(I\\): add \\(I\\) to both sides and divide by 2.', math: '2I = e^x(\\sin x - \\cos x) \\implies I = \\frac{e^x(\\sin x - \\cos x)}{2} + C' },
      ],
      finalAnswer: '\\dfrac{e^x(\\sin x - \\cos x)}{2} + C',
    },
    {
      id: 'ibp-6',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int x\\arctan(x)\\,dx\\).',
      hints: [
        'LIATE: \\(\\arctan x\\) is inverse-trig, so \\(u = \\arctan x\\) and \\(dv = x\\,dx\\).',
        'Then \\(du = dx/(1+x^2)\\) and \\(v = x^2/2\\). The remaining integral is \\(\\int x^2/(2(1+x^2))\\,dx\\).',
        'Simplify using \\(x^2/(1+x^2) = 1 - 1/(1+x^2)\\).',
      ],
      solution: [
        { explanation: 'Let \\(u = \\arctan x\\), \\(dv = x\\,dx\\).', math: 'du = \\frac{dx}{1+x^2},\\quad v = \\frac{x^2}{2}' },
        { explanation: 'Apply IBP.', math: '\\frac{x^2}{2}\\arctan x - \\int\\frac{x^2}{2(1+x^2)}\\,dx' },
        { explanation: 'Simplify: \\(\\frac{x^2}{1+x^2} = 1 - \\frac{1}{1+x^2}\\).', math: '\\int\\frac{x^2}{2(1+x^2)}\\,dx = \\frac{1}{2}\\left(x - \\arctan x\\right)' },
        { explanation: 'Combine.', math: '\\frac{x^2}{2}\\arctan x - \\frac{x}{2} + \\frac{\\arctan x}{2} + C = \\frac{(x^2+1)\\arctan x}{2} - \\frac{x}{2} + C' },
      ],
      finalAnswer: '\\dfrac{(x^2+1)\\arctan x}{2} - \\dfrac{x}{2} + C',
    },
  ],

  'trig-integrals': [
    {
      id: 'trig-int-1',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int \\cos^2(x)\\,dx\\).',
      hints: [
        'Use the half-angle identity to reduce the power.',
        '\\(\\cos^2 x = \\dfrac{1+\\cos(2x)}{2}\\)',
        'Integrate term by term after substituting.',
      ],
      solution: [
        { explanation: 'Apply the half-angle identity \\(\\cos^2 x = (1+\\cos 2x)/2\\).', math: '\\int\\frac{1+\\cos(2x)}{2}\\,dx' },
        { explanation: 'Split and integrate.', math: '\\frac{x}{2} + \\frac{\\sin(2x)}{4} + C' },
      ],
      finalAnswer: '\\dfrac{x}{2} + \\dfrac{\\sin(2x)}{4} + C',
    },
    {
      id: 'trig-int-2',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\sin^3(x)\\,dx\\).',
      hints: [
        'Odd power of sine: save one factor of \\(\\sin x\\) and convert the rest using \\(\\sin^2 x = 1-\\cos^2 x\\).',
        'Write \\(\\sin^3 x = (1-\\cos^2 x)\\sin x\\).',
        'Substitute \\(u = \\cos x\\), \\(du = -\\sin x\\,dx\\).',
      ],
      solution: [
        { explanation: 'Split and use the Pythagorean identity.', math: '\\sin^3 x = (1-\\cos^2 x)\\sin x' },
        { explanation: 'Let \\(u = \\cos x\\), \\(du = -\\sin x\\,dx\\).', math: '\\int(1-u^2)(-du) = -\\int(1-u^2)\\,du' },
        { explanation: 'Integrate.', math: '= -u + \\frac{u^3}{3} + C' },
        { explanation: 'Back-substitute.', math: '= -\\cos x + \\frac{\\cos^3 x}{3} + C' },
      ],
      finalAnswer: '-\\cos x + \\dfrac{\\cos^3 x}{3} + C',
    },
    {
      id: 'trig-int-3',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\sin^2(x)\\cos^2(x)\\,dx\\).',
      hints: [
        'Use \\(\\sin x\\cos x = \\frac{1}{2}\\sin(2x)\\) to write \\(\\sin^2 x\\cos^2 x = \\frac{1}{4}\\sin^2(2x)\\).',
        'Then reduce \\(\\sin^2(2x)\\) with the half-angle formula \\(\\sin^2\\theta = (1-\\cos 2\\theta)/2\\).',
        'The integral becomes \\(\\frac{1}{8}\\int(1-\\cos 4x)\\,dx\\).',
      ],
      solution: [
        { explanation: 'Use \\(\\sin x\\cos x = \\frac{1}{2}\\sin 2x\\).', math: '\\sin^2 x\\cos^2 x = \\frac{1}{4}\\sin^2(2x)' },
        { explanation: 'Apply \\(\\sin^2(2x) = (1-\\cos 4x)/2\\).', math: '\\frac{1}{4}\\cdot\\frac{1-\\cos(4x)}{2} = \\frac{1-\\cos 4x}{8}' },
        { explanation: 'Integrate.', math: '\\frac{x}{8} - \\frac{\\sin(4x)}{32} + C' },
      ],
      finalAnswer: '\\dfrac{x}{8} - \\dfrac{\\sin(4x)}{32} + C',
    },
    {
      id: 'trig-int-4',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int \\sin^4(x)\\,dx\\).',
      hints: [
        'Both powers are even — use half-angle identities twice.',
        '\\(\\sin^4 x = (\\sin^2 x)^2 = \\left(\\frac{1-\\cos 2x}{2}\\right)^2\\). Expand the square.',
        'After expanding, use \\(\\cos^2(2x) = (1+\\cos 4x)/2\\) to reduce further.',
      ],
      solution: [
        { explanation: 'Write \\(\\sin^4 x = ((1-\\cos 2x)/2)^2\\) and expand.', math: '\\frac{1 - 2\\cos(2x) + \\cos^2(2x)}{4}' },
        { explanation: 'Replace \\(\\cos^2(2x) = (1+\\cos 4x)/2\\).', math: '= \\frac{3}{8} - \\frac{\\cos(2x)}{2} + \\frac{\\cos(4x)}{8}' },
        { explanation: 'Integrate term by term.', math: '\\frac{3x}{8} - \\frac{\\sin(2x)}{4} + \\frac{\\sin(4x)}{32} + C' },
      ],
      finalAnswer: '\\dfrac{3x}{8} - \\dfrac{\\sin(2x)}{4} + \\dfrac{\\sin(4x)}{32} + C',
    },
    {
      id: 'trig-int-5',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int \\tan^2(x)\\sec^4(x)\\,dx\\).',
      hints: [
        'Even power of \\(\\sec x\\): save \\(\\sec^2 x\\) for \\(du\\) and convert the rest.',
        'Write \\(\\sec^4 x = (1+\\tan^2 x)\\sec^2 x\\). Let \\(u = \\tan x\\), \\(du = \\sec^2 x\\,dx\\).',
        'The integral becomes \\(\\int u^2(1+u^2)\\,du\\).',
      ],
      solution: [
        { explanation: 'Write \\(\\sec^4 x = (1+\\tan^2 x)\\sec^2 x\\) and let \\(u = \\tan x\\).', math: 'du = \\sec^2 x\\,dx' },
        { explanation: 'Substitute.', math: '\\int u^2(1+u^2)\\,du = \\int(u^2+u^4)\\,du' },
        { explanation: 'Integrate.', math: '= \\frac{u^3}{3} + \\frac{u^5}{5} + C' },
        { explanation: 'Back-substitute \\(u = \\tan x\\).', math: '= \\frac{\\tan^3 x}{3} + \\frac{\\tan^5 x}{5} + C' },
      ],
      finalAnswer: '\\dfrac{\\tan^3 x}{3} + \\dfrac{\\tan^5 x}{5} + C',
    },
  ],

  'trig-substitution': [
    {
      id: 'trig-sub-1',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int \\sqrt{4-x^2}\\,dx\\).',
      hints: [
        'The form \\(\\sqrt{a^2-x^2}\\) suggests \\(x = a\\sin\\theta\\). Here \\(a = 2\\).',
        'With \\(x=2\\sin\\theta\\): \\(dx = 2\\cos\\theta\\,d\\theta\\) and \\(\\sqrt{4-x^2} = 2\\cos\\theta\\).',
        'The integral becomes \\(4\\int\\cos^2\\theta\\,d\\theta\\). Use the half-angle formula and back-substitute.',
      ],
      solution: [
        { explanation: 'Let \\(x = 2\\sin\\theta\\).', math: 'dx = 2\\cos\\theta\\,d\\theta,\\quad \\sqrt{4-x^2} = 2\\cos\\theta' },
        { explanation: 'Substitute.', math: '\\int 2\\cos\\theta\\cdot 2\\cos\\theta\\,d\\theta = 4\\int\\cos^2\\theta\\,d\\theta' },
        { explanation: 'Use \\(\\cos^2\\theta = (1+\\cos 2\\theta)/2\\) and integrate.', math: '= 2\\theta + \\sin(2\\theta) + C = 2\\theta + 2\\sin\\theta\\cos\\theta + C' },
        { explanation: 'Back-substitute: \\(\\theta=\\arcsin(x/2)\\), \\(\\cos\\theta = \\sqrt{4-x^2}/2\\).', math: '= 2\\arcsin\\!\\left(\\frac{x}{2}\\right) + \\frac{x\\sqrt{4-x^2}}{2} + C' },
      ],
      finalAnswer: '2\\arcsin\\!\\left(\\dfrac{x}{2}\\right) + \\dfrac{x\\sqrt{4-x^2}}{2} + C',
    },
    {
      id: 'trig-sub-2',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{1}{x^2\\sqrt{x^2+1}}\\,dx\\).',
      hints: [
        'The form \\(\\sqrt{x^2+1}\\) suggests \\(x = \\tan\\theta\\).',
        'With \\(x=\\tan\\theta\\): \\(dx = \\sec^2\\theta\\,d\\theta\\) and \\(\\sqrt{x^2+1} = \\sec\\theta\\).',
        'After simplifying, use \\(u = \\sin\\theta\\) to integrate \\(\\int\\cos\\theta/\\sin^2\\theta\\,d\\theta\\).',
      ],
      solution: [
        { explanation: 'Let \\(x = \\tan\\theta\\).', math: 'dx = \\sec^2\\theta\\,d\\theta,\\quad \\sqrt{x^2+1} = \\sec\\theta' },
        { explanation: 'Substitute and simplify.', math: '\\int\\frac{\\sec^2\\theta}{\\tan^2\\theta\\cdot\\sec\\theta}\\,d\\theta = \\int\\frac{\\cos\\theta}{\\sin^2\\theta}\\,d\\theta' },
        { explanation: 'Let \\(u = \\sin\\theta\\), \\(du = \\cos\\theta\\,d\\theta\\).', math: '\\int\\frac{du}{u^2} = -\\frac{1}{u} = -\\csc\\theta + C' },
        { explanation: 'Back-substitute: from \\(\\tan\\theta=x\\), \\(\\csc\\theta = \\sqrt{x^2+1}/x\\).', math: '= -\\frac{\\sqrt{x^2+1}}{x} + C' },
      ],
      finalAnswer: '-\\dfrac{\\sqrt{x^2+1}}{x} + C',
    },
    {
      id: 'trig-sub-3',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{x^2}{\\sqrt{9-x^2}}\\,dx\\).',
      hints: [
        'Let \\(x = 3\\sin\\theta\\), so \\(\\sqrt{9-x^2} = 3\\cos\\theta\\).',
        'After substituting, the integral reduces to \\(9\\int\\sin^2\\theta\\,d\\theta\\).',
        'Use \\(\\sin^2\\theta = (1-\\cos 2\\theta)/2\\), integrate, then back-substitute.',
      ],
      solution: [
        { explanation: 'Let \\(x=3\\sin\\theta\\).', math: 'dx = 3\\cos\\theta\\,d\\theta,\\quad x^2 = 9\\sin^2\\theta,\\quad \\sqrt{9-x^2}=3\\cos\\theta' },
        { explanation: 'Substitute and simplify.', math: '\\int\\frac{9\\sin^2\\theta}{3\\cos\\theta}\\cdot 3\\cos\\theta\\,d\\theta = 9\\int\\sin^2\\theta\\,d\\theta' },
        { explanation: 'Use \\(\\sin^2\\theta = (1-\\cos 2\\theta)/2\\).', math: '= \\frac{9\\theta}{2} - \\frac{9\\sin(2\\theta)}{4} + C' },
        { explanation: 'Back-substitute using \\(\\theta=\\arcsin(x/3)\\), \\(\\sin(2\\theta)=2\\cdot(x/3)\\cdot(\\sqrt{9-x^2}/3)\\).', math: '= \\frac{9}{2}\\arcsin\\!\\frac{x}{3} - \\frac{x\\sqrt{9-x^2}}{2} + C' },
      ],
      finalAnswer: '\\dfrac{9}{2}\\arcsin\\!\\left(\\dfrac{x}{3}\\right) - \\dfrac{x\\sqrt{9-x^2}}{2} + C',
    },
    {
      id: 'trig-sub-4',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{x^3}{\\sqrt{x^2+4}}\\,dx\\).',
      hints: [
        'Let \\(x = 2\\tan\\theta\\), so \\(\\sqrt{x^2+4} = 2\\sec\\theta\\).',
        'After substituting, simplify to get \\(8\\int\\tan^3\\theta\\sec\\theta\\,d\\theta\\).',
        'Write \\(\\tan^3\\theta = (\\sec^2\\theta-1)\\tan\\theta\\) and use \\(u = \\sec\\theta\\).',
      ],
      solution: [
        { explanation: 'Let \\(x = 2\\tan\\theta\\).', math: 'dx = 2\\sec^2\\theta\\,d\\theta,\\quad x^3 = 8\\tan^3\\theta,\\quad \\sqrt{x^2+4} = 2\\sec\\theta' },
        { explanation: 'Substitute and simplify.', math: '8\\int\\tan^3\\theta\\sec\\theta\\,d\\theta' },
        { explanation: 'Let \\(u=\\sec\\theta\\), \\(du=\\sec\\theta\\tan\\theta\\,d\\theta\\). Write \\(\\tan^3\\theta = (\\sec^2\\theta-1)\\tan\\theta\\).', math: '= 8\\int(u^2-1)\\,du = 8\\left(\\frac{u^3}{3}-u\\right)+C' },
        { explanation: 'Back-substitute \\(\\sec\\theta = \\sqrt{x^2+4}/2\\).', math: '= \\frac{(x^2+4)^{3/2}}{3} - 4\\sqrt{x^2+4} + C' },
      ],
      finalAnswer: '\\dfrac{(x^2+4)^{3/2}}{3} - 4\\sqrt{x^2+4} + C',
    },
    {
      id: 'trig-sub-5',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{\\sqrt{x^2-1}}{x}\\,dx\\).',
      hints: [
        'The form \\(\\sqrt{x^2-1}\\) suggests \\(x = \\sec\\theta\\).',
        'With \\(x=\\sec\\theta\\): \\(dx = \\sec\\theta\\tan\\theta\\,d\\theta\\) and \\(\\sqrt{x^2-1} = \\tan\\theta\\).',
        'After simplifying, integrate \\(\\int\\tan^2\\theta\\,d\\theta\\) using \\(\\tan^2\\theta = \\sec^2\\theta - 1\\).',
      ],
      solution: [
        { explanation: 'Let \\(x = \\sec\\theta\\).', math: 'dx = \\sec\\theta\\tan\\theta\\,d\\theta,\\quad \\sqrt{x^2-1} = \\tan\\theta' },
        { explanation: 'Substitute and simplify.', math: '\\int\\frac{\\tan\\theta}{\\sec\\theta}\\cdot\\sec\\theta\\tan\\theta\\,d\\theta = \\int\\tan^2\\theta\\,d\\theta' },
        { explanation: 'Use \\(\\tan^2\\theta = \\sec^2\\theta - 1\\).', math: '= \\tan\\theta - \\theta + C' },
        { explanation: 'Back-substitute: \\(\\tan\\theta = \\sqrt{x^2-1}\\), \\(\\theta = \\arccos(1/x)\\).', math: '= \\sqrt{x^2-1} - \\arccos\\!\\left(\\frac{1}{x}\\right) + C' },
      ],
      finalAnswer: '\\sqrt{x^2-1} - \\arccos\\!\\left(\\dfrac{1}{x}\\right) + C',
    },
  ],

  'partial-fractions': [
    {
      id: 'pf-1',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{1}{(x+1)(x-2)}\\,dx\\).',
      hints: [
        'Decompose: \\(\\frac{1}{(x+1)(x-2)} = \\frac{A}{x+1} + \\frac{B}{x-2}\\).',
        'Set \\(x = 2\\): \\(B = 1/3\\). Set \\(x = -1\\): \\(A = -1/3\\).',
        'Integrate each term separately.',
      ],
      solution: [
        { explanation: 'Set up partial fractions and solve.', math: 'A = -\\frac{1}{3},\\quad B = \\frac{1}{3}' },
        { explanation: 'Rewrite the integral.', math: '\\int\\left(\\frac{-1/3}{x+1}+\\frac{1/3}{x-2}\\right)dx' },
        { explanation: 'Integrate.', math: '= -\\frac{1}{3}\\ln|x+1| + \\frac{1}{3}\\ln|x-2| + C = \\frac{1}{3}\\ln\\left|\\frac{x-2}{x+1}\\right| + C' },
      ],
      finalAnswer: '\\dfrac{1}{3}\\ln\\left|\\dfrac{x-2}{x+1}\\right| + C',
    },
    {
      id: 'pf-2',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{3x+1}{(x-1)(x+2)}\\,dx\\).',
      hints: [
        'Decompose: \\(\\frac{3x+1}{(x-1)(x+2)} = \\frac{A}{x-1}+\\frac{B}{x+2}\\).',
        'Set \\(x=1\\): \\(4 = 3A \\Rightarrow A = 4/3\\). Set \\(x=-2\\): \\(-5=-3B \\Rightarrow B=5/3\\).',
        'Integrate each logarithm term.',
      ],
      solution: [
        { explanation: 'Solve for coefficients: \\(x=1\\Rightarrow A=4/3\\); \\(x=-2\\Rightarrow B=5/3\\).', math: 'A = \\frac{4}{3},\\quad B = \\frac{5}{3}' },
        { explanation: 'Rewrite and integrate.', math: '\\int\\left(\\frac{4/3}{x-1}+\\frac{5/3}{x+2}\\right)dx' },
        { explanation: 'Result.', math: '= \\frac{4}{3}\\ln|x-1| + \\frac{5}{3}\\ln|x+2| + C' },
      ],
      finalAnswer: '\\dfrac{4}{3}\\ln|x-1| + \\dfrac{5}{3}\\ln|x+2| + C',
    },
    {
      id: 'pf-3',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{2x}{x^2-1}\\,dx\\).',
      hints: [
        'The numerator \\(2x\\) is the derivative of the denominator \\(x^2-1\\) — try \\(u\\)-substitution directly.',
        'Let \\(u = x^2-1\\), \\(du = 2x\\,dx\\).',
        'The integral becomes \\(\\int du/u\\).',
      ],
      solution: [
        { explanation: 'Let \\(u = x^2-1\\), \\(du = 2x\\,dx\\).', math: '\\int\\frac{2x}{x^2-1}\\,dx = \\int\\frac{du}{u}' },
        { explanation: 'Integrate.', math: '= \\ln|u| + C' },
        { explanation: 'Back-substitute.', math: '= \\ln|x^2-1| + C' },
      ],
      finalAnswer: '\\ln|x^2-1| + C',
    },
    {
      id: 'pf-4',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{x^2+1}{x(x^2+4)}\\,dx\\).',
      hints: [
        'The denominator has a linear factor \\(x\\) and an irreducible quadratic \\(x^2+4\\).',
        'Decompose as \\(A/x + (Bx+C)/(x^2+4)\\). Setting \\(x=0\\) gives \\(A=1/4\\).',
        'Match \\(x^2\\) and constant coefficients to find \\(B=3/4\\), \\(C=0\\).',
      ],
      solution: [
        { explanation: 'Set up: \\(\\frac{x^2+1}{x(x^2+4)}=\\frac{A}{x}+\\frac{Bx+C}{x^2+4}\\). Multiply through and solve.', math: 'A = \\frac{1}{4},\\quad B = \\frac{3}{4},\\quad C = 0' },
        { explanation: 'Rewrite.', math: '\\int\\left(\\frac{1/4}{x}+\\frac{3x/4}{x^2+4}\\right)dx' },
        { explanation: 'Integrate. The second term uses \\(u=x^2+4\\).', math: '= \\frac{1}{4}\\ln|x| + \\frac{3}{8}\\ln(x^2+4) + C' },
      ],
      finalAnswer: '\\dfrac{1}{4}\\ln|x| + \\dfrac{3}{8}\\ln(x^2+4) + C',
    },
    {
      id: 'pf-5',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int \\frac{3x^2-x+2}{x^3-x^2}\\,dx\\).',
      hints: [
        'Factor: \\(x^3-x^2 = x^2(x-1)\\) — repeated factor at \\(x=0\\).',
        'Decompose as \\(A/x + B/x^2 + C/(x-1)\\).',
        'Set \\(x=0\\) to find \\(B\\), set \\(x=1\\) to find \\(C\\), then match \\(x^2\\) coefficients for \\(A\\).',
      ],
      solution: [
        { explanation: 'Factor and decompose: \\(x=0\\Rightarrow 2=-B\\Rightarrow B=-2\\). \\(x=1\\Rightarrow 4=C\\). \\(x^2\\) coeff: \\(3=A+C\\Rightarrow A=-1\\).', math: 'A=-1,\\quad B=-2,\\quad C=4' },
        { explanation: 'Rewrite.', math: '\\int\\left(\\frac{-1}{x}+\\frac{-2}{x^2}+\\frac{4}{x-1}\\right)dx' },
        { explanation: 'Integrate.', math: '= -\\ln|x| + \\frac{2}{x} + 4\\ln|x-1| + C' },
      ],
      finalAnswer: '-\\ln|x| + \\dfrac{2}{x} + 4\\ln|x-1| + C',
    },
  ],

  'improper-integrals': [
    {
      id: 'imp-1',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int_1^\\infty \\frac{1}{x^2}\\,dx\\) or determine if it diverges.',
      hints: [
        'Replace \\(\\infty\\) with \\(b\\) and take \\(\\lim_{b\\to\\infty}\\).',
        '\\(\\int_1^b x^{-2}\\,dx = \\left[-1/x\\right]_1^b = -1/b+1\\).',
        'As \\(b\\to\\infty\\), the expression approaches 1.',
      ],
      solution: [
        { explanation: 'Write as a limit.', math: '\\lim_{b\\to\\infty}\\int_1^b x^{-2}\\,dx = \\lim_{b\\to\\infty}\\left[-\\frac{1}{x}\\right]_1^b' },
        { explanation: 'Evaluate.', math: '= \\lim_{b\\to\\infty}\\left(-\\frac{1}{b}+1\\right) = 1' },
      ],
      finalAnswer: '1 \\text{ (converges)}',
    },
    {
      id: 'imp-2',
      difficulty: 'easy',
      statement: 'Evaluate \\(\\displaystyle\\int_0^\\infty e^{-2x}\\,dx\\) or determine if it diverges.',
      hints: [
        'Replace \\(\\infty\\) with \\(b\\).',
        'The antiderivative of \\(e^{-2x}\\) is \\(-e^{-2x}/2\\).',
        'As \\(b\\to\\infty\\), \\(e^{-2b}\\to 0\\).',
      ],
      solution: [
        { explanation: 'Write as a limit.', math: '\\lim_{b\\to\\infty}\\int_0^b e^{-2x}\\,dx = \\lim_{b\\to\\infty}\\left[-\\frac{e^{-2x}}{2}\\right]_0^b' },
        { explanation: 'Evaluate.', math: '= \\lim_{b\\to\\infty}\\left(-\\frac{e^{-2b}}{2}+\\frac{1}{2}\\right) = \\frac{1}{2}' },
      ],
      finalAnswer: '\\dfrac{1}{2} \\text{ (converges)}',
    },
    {
      id: 'imp-3',
      difficulty: 'medium',
      statement: 'Evaluate \\(\\displaystyle\\int_1^\\infty \\frac{1}{x}\\,dx\\) or determine if it diverges.',
      hints: [
        'This is the borderline \\(p\\)-integral case with \\(p=1\\). Replace \\(\\infty\\) with \\(b\\).',
        'The antiderivative is \\(\\ln x\\).',
        'As \\(b\\to\\infty\\), \\(\\ln b\\to\\infty\\).',
      ],
      solution: [
        { explanation: 'Write as a limit.', math: '\\lim_{b\\to\\infty}\\int_1^b\\frac{dx}{x} = \\lim_{b\\to\\infty}[\\ln x]_1^b = \\lim_{b\\to\\infty}\\ln b' },
        { explanation: 'The limit is infinite.', math: '= \\infty \\implies \\text{diverges}' },
      ],
      finalAnswer: '\\text{Diverges}',
    },
    {
      id: 'imp-4',
      difficulty: 'medium',
      statement: 'Evaluate the Type II improper integral \\(\\displaystyle\\int_0^1 \\frac{1}{\\sqrt{x}}\\,dx\\).',
      hints: [
        'The integrand is unbounded near \\(x=0\\). Replace the lower limit with \\(a>0\\) and take \\(a\\to 0^+\\).',
        'Antiderivative of \\(x^{-1/2}\\) is \\(2x^{1/2} = 2\\sqrt{x}\\).',
        'Evaluate \\([2\\sqrt{x}]_a^1 = 2 - 2\\sqrt{a}\\) and let \\(a\\to 0^+\\).',
      ],
      solution: [
        { explanation: 'Write as a limit at the singularity.', math: '\\lim_{a\\to 0^+}\\int_a^1 x^{-1/2}\\,dx = \\lim_{a\\to 0^+}\\left[2\\sqrt{x}\\right]_a^1' },
        { explanation: 'Evaluate.', math: '= \\lim_{a\\to 0^+}(2-2\\sqrt{a}) = 2' },
      ],
      finalAnswer: '2 \\text{ (converges)}',
    },
    {
      id: 'imp-5',
      difficulty: 'hard',
      statement: 'Evaluate \\(\\displaystyle\\int_{-\\infty}^{\\infty} \\frac{1}{1+x^2}\\,dx\\) or determine if it diverges.',
      hints: [
        'Split at \\(x=0\\): both parts must converge separately.',
        'The antiderivative of \\(1/(1+x^2)\\) is \\(\\arctan x\\).',
        'Use \\(\\lim_{x\\to\\infty}\\arctan x = \\pi/2\\) and \\(\\lim_{x\\to-\\infty}\\arctan x = -\\pi/2\\).',
      ],
      solution: [
        { explanation: 'Split and write each part as a limit.', math: '\\lim_{a\\to-\\infty}\\int_a^0\\frac{dx}{1+x^2} + \\lim_{b\\to\\infty}\\int_0^b\\frac{dx}{1+x^2}' },
        { explanation: 'Evaluate using \\(\\arctan\\).', math: '= \\left(0-(-\\tfrac{\\pi}{2})\\right)+\\left(\\tfrac{\\pi}{2}-0\\right)' },
        { explanation: 'Sum.', math: '= \\frac{\\pi}{2}+\\frac{\\pi}{2} = \\pi' },
      ],
      finalAnswer: '\\pi \\text{ (converges)}',
    },
  ],
};
