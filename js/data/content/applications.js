/**
 * content/applications.js
 * Lesson content for the Applications of Integration section.
 */

export const CONTENT = {

  'riemann-sums': {
    sections: [
      {
        type: 'theory',
        title: 'Setting Up a Riemann Sum',
        body: `
          <p>A <strong>Riemann sum</strong> approximates \\(\\int_a^b f(x)\\,dx\\) by dividing
          \\([a,b]\\) into \\(n\\) equal subintervals of width \\(\\Delta x = (b-a)/n\\).
          The endpoints are \\(x_i = a + i\\,\\Delta x\\). Four standard approximations:</p>
          \\[L_n = \\sum_{i=1}^{n} f(x_{i-1})\\,\\Delta x \\quad \\text{(left endpoints)}\\]
          \\[R_n = \\sum_{i=1}^{n} f(x_i)\\,\\Delta x \\quad \\text{(right endpoints)}\\]
          \\[M_n = \\sum_{i=1}^{n} f\\!\\left(\\tfrac{x_{i-1}+x_i}{2}\\right)\\Delta x \\quad \\text{(midpoints)}\\]
          \\[T_n = \\frac{\\Delta x}{2}\\sum_{i=1}^{n}\\bigl[f(x_{i-1})+f(x_i)\\bigr] \\quad \\text{(trapezoids)}\\]
          <p style="margin-top:0.75rem;">The definite integral is the limit:
          \\(\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty}L_n = \\lim_{n\\to\\infty}R_n\\).</p>
        `,
      },
      {
        type: 'theory',
        title: 'Error Bounds',
        body: `
          <p>If \\(|f''(x)| \\leq K\\) on \\([a,b]\\):</p>
          <ul style="margin-top:0.5rem;">
            <li><strong>Trapezoidal error:</strong> \\(|E_T| \\leq \\dfrac{K(b-a)^3}{12n^2}\\)</li>
            <li><strong>Midpoint error:</strong> \\(|E_M| \\leq \\dfrac{K(b-a)^3}{24n^2}\\)</li>
          </ul>
          <p style="margin-top:0.5rem;">Both errors shrink as \\(1/n^2\\) — doubling \\(n\\) reduces error
          by a factor of 4. The midpoint rule is twice as accurate as the trapezoidal rule.</p>
          <p style="margin-top:0.5rem;">If \\(f\\) is concave up, \\(T_n\\) overestimates and \\(M_n\\)
          underestimates; if concave down, the reverse holds.</p>
        `,
      },
      {
        type: 'visualization',
        title: 'Interactive Riemann Sum',
        visualizationId: 'riemann',
      },
      {
        type: 'example',
        title: 'Example — Approximate \\(\\int_0^2 x^2\\,dx\\) with \\(n=4\\)',
        body: 'Use both left and right endpoints.',
        steps: [
          { explanation: 'Compute \\(\\Delta x = (2-0)/4 = 0.5\\). Endpoints: \\(x_0=0,\\; x_1=0.5,\\; x_2=1,\\; x_3=1.5,\\; x_4=2\\).', math: '' },
          { explanation: 'Function values: \\(f(0)=0,\\; f(0.5)=0.25,\\; f(1)=1,\\; f(1.5)=2.25,\\; f(2)=4\\).', math: '' },
          { explanation: 'Left sum.', math: 'L_4 = 0.5(0 + 0.25 + 1 + 2.25) = 1.75' },
          { explanation: 'Right sum.', math: 'R_4 = 0.5(0.25 + 1 + 2.25 + 4) = 3.75' },
          { explanation: 'Exact value: \\([x^3/3]_0^2 = 8/3 \\approx 2.667\\). Since \\(f\\) is increasing, \\(L_n\\) underestimates and \\(R_n\\) overestimates.', math: '' },
        ],
      },
    ],
  },

  'area-between-curves': {
    sections: [
      {
        type: 'theory',
        title: 'Area Using Vertical Strips',
        body: `
          <p>When \\(f(x) \\geq g(x)\\) on \\([a,b]\\), the area between the curves is:</p>
          \\[A = \\int_a^b \\bigl[f(x) - g(x)\\bigr]\\,dx\\]
          <p style="margin-top:0.75rem;">The bounds \\(a\\) and \\(b\\) are found by solving \\(f(x) = g(x)\\).
          If the curves cross inside \\([a,b]\\), split the integral at each crossing and take the
          absolute value of each piece to prevent cancellation.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Area Using Horizontal Strips',
        body: `
          <p>When curves are given as \\(x = f(y)\\) (right boundary) and \\(x = g(y)\\) (left boundary),
          integrate with respect to \\(y\\):</p>
          \\[A = \\int_c^d \\bigl[f(y) - g(y)\\bigr]\\,dy\\]
          <p style="margin-top:0.5rem;">This is preferable when the curves are naturally expressed as
          functions of \\(y\\), or when integrating in \\(x\\) would require splitting into many pieces.</p>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — Area between \\(y=x^2\\) and \\(y=x\\)',
        body: '',
        steps: [
          { explanation: 'Find intersections: \\(x^2=x \\Rightarrow x=0\\) and \\(x=1\\).', math: '' },
          { explanation: 'On \\([0,1]\\), \\(x \\geq x^2\\) (check \\(x=1/2\\)): \\(f=x\\) is on top.', math: '' },
          { explanation: 'Integrate.', math: 'A = \\int_0^1 (x - x^2)\\,dx = \\left[\\frac{x^2}{2}-\\frac{x^3}{3}\\right]_0^1 = \\frac{1}{6}' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Area between \\(y=x\\) and \\(y=x^3\\) (multiple intersections)',
        body: '',
        steps: [
          { explanation: 'Intersections: \\(x=x^3 \\Rightarrow x=0, \\pm 1\\).', math: '' },
          { explanation: 'On \\([-1,0]\\), \\(x^3 \\geq x\\); on \\([0,1]\\), \\(x \\geq x^3\\). Split and add.', math: 'A = \\int_{-1}^{0}(x^3-x)\\,dx + \\int_0^1(x-x^3)\\,dx' },
          { explanation: 'Each piece equals \\(1/4\\) by symmetry.', math: 'A = \\frac{1}{4}+\\frac{1}{4} = \\frac{1}{2}' },
        ],
      },
      {
        type: 'warning',
        title: 'Always Verify Which Curve is On Top',
        body: `
          <p>Check a test point in each subinterval before integrating. If you integrate
          \\(f(x)-g(x)\\) over a region where \\(g\\) is actually above \\(f\\), you will get a
          negative contribution and an incorrect total area.</p>
        `,
      },
    ],
  },

  'disk-washer-method': {
    sections: [
      {
        type: 'theory',
        title: 'Disk Method',
        body: `
          <p>When the region between \\(y=f(x) \\geq 0\\) and the \\(x\\)-axis is revolved about the
          \\(x\\)-axis, each cross-section is a disk of radius \\(f(x)\\):</p>
          \\[V = \\pi\\int_a^b [f(x)]^2\\,dx\\]
          <p style="margin-top:0.5rem;">Revolving about the \\(y\\)-axis: express the boundary as
          \\(x=h(y)\\) and integrate \\(\\pi\\int_c^d[h(y)]^2\\,dy\\).</p>
        `,
      },
      {
        type: 'theory',
        title: 'Washer Method',
        body: `
          <p>When the region between an outer curve \\(y=f(x)\\) and inner curve \\(y=g(x)\\)
          (with \\(f \\geq g \\geq 0\\)) is revolved about the \\(x\\)-axis, each cross-section is
          a washer with outer radius \\(R=f(x)\\) and inner radius \\(r=g(x)\\):</p>
          \\[V = \\pi\\int_a^b \\bigl([f(x)]^2 - [g(x)]^2\\bigr)\\,dx\\]
          <p style="margin-top:0.5rem;"><strong>Warning:</strong> square first, then subtract:
          \\(\\pi(R^2-r^2) \\neq \\pi(R-r)^2\\).</p>
        `,
      },
      {
        type: 'visualization',
        title: 'Interactive Volume Visualization',
        visualizationId: 'volumes',
      },
      {
        type: 'example',
        title: 'Example 1 — Disk: \\(y=\\sqrt{x}\\) from \\(x=0\\) to \\(4\\) about the \\(x\\)-axis',
        body: '',
        steps: [
          { explanation: 'Radius \\(= \\sqrt{x}\\), so \\([f(x)]^2 = x\\).', math: 'V = \\pi\\int_0^4 x\\,dx = \\pi\\left[\\frac{x^2}{2}\\right]_0^4 = 8\\pi' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Washer: region between \\(y=x\\) and \\(y=x^2\\) about the \\(x\\)-axis',
        body: '',
        steps: [
          { explanation: 'Intersections at \\(x=0\\) and \\(x=1\\). On \\([0,1]\\): outer \\(R=x\\), inner \\(r=x^2\\).', math: '' },
          { explanation: 'Set up.', math: 'V = \\pi\\int_0^1(x^2 - x^4)\\,dx' },
          { explanation: 'Evaluate.', math: '= \\pi\\left[\\frac{x^3}{3}-\\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{3}-\\frac{1}{5}\\right) = \\frac{2\\pi}{15}' },
        ],
      },
    ],
  },

  'shell-method': {
    sections: [
      {
        type: 'theory',
        title: 'The Shell Method Formula',
        body: `
          <p>When a region is revolved about the <strong>\\(y\\)-axis</strong>, vertical strips at position
          \\(x\\) sweep out cylindrical shells. Each shell has radius \\(x\\), height \\(f(x)\\), and
          thickness \\(dx\\), giving:</p>
          \\[V = 2\\pi\\int_a^b x\\,f(x)\\,dx\\]
          <p style="margin-top:0.75rem;">For revolution about the <strong>\\(x\\)-axis</strong> using
          horizontal strips at height \\(y\\):</p>
          \\[V = 2\\pi\\int_c^d y\\,g(y)\\,dy\\]
        `,
      },
      {
        type: 'theory',
        title: 'Shells vs. Disks/Washers',
        body: `
          <p>Both methods give the same volume — choose whichever leads to an easier integral.</p>
          <ul style="margin-top:0.5rem;">
            <li>Use <strong>shells</strong> when the region is naturally expressed in \\(x\\) but rotated
            about a vertical axis (expressing \\(x=h(y)\\) for disks would be messy).</li>
            <li>Use <strong>disks/washers</strong> when rotating about the \\(x\\)-axis and the boundary
            is given as \\(y=f(x)\\).</li>
          </ul>
        `,
      },
      {
        type: 'visualization',
        title: 'Interactive Volume Visualization',
        visualizationId: 'volumes',
      },
      {
        type: 'example',
        title: 'Example 1 — \\(y=x^2\\) on \\([0,2]\\) revolved about the \\(y\\)-axis',
        body: '',
        steps: [
          { explanation: 'Shell: radius \\(=x\\), height \\(=x^2\\).', math: 'V = 2\\pi\\int_0^2 x\\cdot x^2\\,dx = 2\\pi\\int_0^2 x^3\\,dx' },
          { explanation: 'Integrate.', math: '= 2\\pi\\left[\\frac{x^4}{4}\\right]_0^2 = 2\\pi\\cdot 4 = 8\\pi' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Region between \\(y=x\\) and \\(y=x^2\\) revolved about the \\(y\\)-axis',
        body: '',
        steps: [
          { explanation: 'Intersections at \\(x=0,1\\). Height \\(= x - x^2\\).', math: 'V = 2\\pi\\int_0^1 x(x-x^2)\\,dx = 2\\pi\\int_0^1(x^2-x^3)\\,dx' },
          { explanation: 'Evaluate.', math: '= 2\\pi\\left[\\frac{x^3}{3}-\\frac{x^4}{4}\\right]_0^1 = 2\\pi\\cdot\\frac{1}{12} = \\frac{\\pi}{6}' },
        ],
      },
    ],
  },

  'arc-length': {
    sections: [
      {
        type: 'theory',
        title: 'Arc Length Formula',
        body: `
          <p>The arc length of \\(y=f(x)\\) from \\(x=a\\) to \\(x=b\\) is:</p>
          \\[L = \\int_a^b \\sqrt{1+[f'(x)]^2}\\,dx\\]
          <p style="margin-top:0.75rem;">The formula arises from approximating the curve with small chords:
          \\(ds = \\sqrt{dx^2 + dy^2} = \\sqrt{1+(dy/dx)^2}\\,dx\\).</p>
        `,
      },
      {
        type: 'theory',
        title: 'Surface Area of Revolution',
        body: `
          <p>When \\(y=f(x) \\geq 0\\) is revolved about the <strong>\\(x\\)-axis</strong>:</p>
          \\[S = 2\\pi\\int_a^b f(x)\\sqrt{1+[f'(x)]^2}\\,dx\\]
          <p style="margin-top:0.75rem;">Revolved about the <strong>\\(y\\)-axis</strong>:</p>
          \\[S = 2\\pi\\int_a^b x\\sqrt{1+[f'(x)]^2}\\,dx\\]
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — Arc length of \\(y=x^{3/2}\\) from \\(x=0\\) to \\(4\\)',
        body: '',
        steps: [
          { explanation: 'Compute \\(f\'(x) = \\frac{3}{2}\\sqrt{x}\\), so \\([f\'(x)]^2 = \\frac{9}{4}x\\).', math: 'L = \\int_0^4 \\sqrt{1+\\tfrac{9}{4}x}\\,dx' },
          { explanation: 'U-sub: \\(u=1+\\frac{9}{4}x\\), \\(du=\\frac{9}{4}dx\\). Limits: \\(u=1\\) to \\(10\\).', math: 'L = \\frac{4}{9}\\int_1^{10}\\sqrt{u}\\,du = \\frac{4}{9}\\cdot\\frac{2}{3}[u^{3/2}]_1^{10}' },
          { explanation: 'Evaluate.', math: '= \\frac{8}{27}(10\\sqrt{10}-1) \\approx 9.07' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Surface area of \\(y=\\sqrt{x}\\) from \\(0\\) to \\(4\\) about \\(x\\)-axis',
        body: '',
        steps: [
          { explanation: "\\(f'(x)=\\frac{1}{2\\sqrt{x}}\\), so \\(f\\sqrt{1+[f']^2} = \\sqrt{x}\\cdot\\sqrt{1+\\frac{1}{4x}} = \\sqrt{x+\\frac{1}{4}}\\).", math: 'S = 2\\pi\\int_0^4 \\sqrt{x+\\tfrac{1}{4}}\\,dx' },
          { explanation: 'U-sub: \\(u = x+1/4\\). Limits: \\(1/4\\) to \\(17/4\\).', math: 'S = 2\\pi\\cdot\\frac{2}{3}[u^{3/2}]_{1/4}^{17/4} = \\frac{\\pi}{6}(17\\sqrt{17}-1)\\approx 36.18' },
        ],
      },
      {
        type: 'warning',
        title: 'These Integrals Are Often Hard',
        body: `
          <p>The expression \\(\\sqrt{1+[f'(x)]^2}\\) simplifies to a nice antiderivative for only a handful
          of carefully chosen functions. For most curves, the arc length integral has no closed form.
          When \\(f'(x)\\) contains a square root, trig substitution is typically required.</p>
        `,
      },
    ],
  },

};
