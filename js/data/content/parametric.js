/**
 * content/parametric.js
 * Lesson content for the Parametric & Polar section.
 */

export const CONTENT = {

  'parametric-curves': {
    sections: [
      {
        type: 'theory',
        title: 'Parametric Equations',
        body: `
          <p>A <strong>parametric curve</strong> is described by \\(x = f(t)\\) and \\(y = g(t)\\),
          where \\(t\\) is the parameter. As \\(t\\) varies, the point \\((f(t), g(t))\\) traces a path.
          Unlike \\(y = h(x)\\), parametric curves can self-intersect and describe circles and other shapes
          that fail the vertical line test.</p>
          <p style="margin-top:0.75rem;">To <strong>eliminate the parameter</strong>: solve one equation
          for \\(t\\) and substitute into the other (when possible).</p>
        `,
      },
      {
        type: 'theory',
        title: 'Slope and Second Derivative',
        body: `
          <p>By the chain rule:</p>
          \\[\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{g'(t)}{f'(t)}\\]
          <p style="margin-top:0.5rem;">The tangent is <strong>horizontal</strong> when \\(g'(t)=0\\) and
          \\(f'(t)\\neq 0\\); <strong>vertical</strong> when \\(f'(t)=0\\) and \\(g'(t)\\neq 0\\).</p>
          <p style="margin-top:0.75rem;">For the second derivative, differentiate \\(dy/dx\\) with respect
          to \\(t\\) and divide by \\(dx/dt\\):</p>
          \\[\\frac{d^2y}{dx^2} = \\frac{\\dfrac{d}{dt}\\!\\left(\\dfrac{dy}{dx}\\right)}{dx/dt}\\]
        `,
      },
      {
        type: 'theory',
        title: 'Arc Length of a Parametric Curve',
        body: `
          <p>The arc length from \\(t=\\alpha\\) to \\(t=\\beta\\) is:</p>
          \\[L = \\int_\\alpha^\\beta \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}\\,dt\\]
          <p style="margin-top:0.5rem;">This comes from summing infinitesimal chord lengths \\(ds =
          \\sqrt{dx^2+dy^2}\\). As a check, the unit circle \\((\\cos t, \\sin t)\\) for \\(t\\in[0,2\\pi]\\)
          gives \\(\\int_0^{2\\pi}\\sqrt{\\sin^2 t+\\cos^2 t}\\,dt = 2\\pi\\). Correct.</p>
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — Unit circle \\(x=\\cos t,\\; y=\\sin t\\)',
        body: '',
        steps: [
          { explanation: 'Eliminate the parameter: \\(x^2+y^2 = \\cos^2 t + \\sin^2 t = 1\\). This is the unit circle.', math: '' },
          { explanation: 'Slope.', math: '\\frac{dy}{dx} = \\frac{\\cos t}{-\\sin t} = -\\cot t' },
          { explanation: 'Horizontal tangents when \\(\\cos t = 0\\) (at top and bottom); vertical tangents when \\(\\sin t = 0\\) (left and right).', math: '' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Slope of \\(x=t^2,\\; y=t^3\\) at \\(t=1\\)',
        body: '',
        steps: [
          { explanation: 'Compute the derivatives.', math: "\\frac{dx}{dt}=2t, \\quad \\frac{dy}{dt}=3t^2 \\implies \\frac{dy}{dx}=\\frac{3t}{2}" },
          { explanation: 'At \\(t=1\\): point is \\((1,1)\\), slope is \\(3/2\\).', math: 'y - 1 = \\frac{3}{2}(x-1)' },
          { explanation: 'Second derivative: \\(d(3t/2)/dt = 3/2\\). Divide by \\(dx/dt = 2t\\).', math: "\\frac{d^2y}{dx^2} = \\frac{3/2}{2t} = \\frac{3}{4t} \\;\\bigg|_{t=1} = \\frac{3}{4} > 0 \\text{ (concave up)}" },
        ],
      },
    ],
  },

  'polar-coordinates': {
    sections: [
      {
        type: 'theory',
        title: 'Polar Coordinate System',
        body: `
          <p>Every point in the plane can be represented as \\((r, \\theta)\\) where \\(r\\) is the
          distance from the origin and \\(\\theta\\) is the angle from the positive \\(x\\)-axis.
          The conversion formulas are:</p>
          \\[x = r\\cos\\theta, \\quad y = r\\sin\\theta\\]
          \\[r^2 = x^2+y^2, \\quad \\tan\\theta = \\frac{y}{x}\\]
          <p style="margin-top:0.75rem;">Polar representations are <em>not</em> unique: \\((r,\\theta)\\)
          and \\((r,\\theta+2\\pi k)\\) are the same point, as are \\((r,\\theta)\\) and
          \\((-r,\\theta+\\pi)\\). This non-uniqueness requires care when finding intersection points.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Common Polar Curves',
        body: `
          <ul style="margin-top:0.25rem;line-height:1.8;">
            <li><strong>Circle:</strong> \\(r = a\\) — radius \\(|a|\\), centered at origin.</li>
            <li><strong>Circle through origin:</strong> \\(r = 2a\\cos\\theta\\) — center \\((a,0)\\), radius \\(|a|\\).</li>
            <li><strong>Cardioid:</strong> \\(r = a(1\\pm\\cos\\theta)\\) or \\(r = a(1\\pm\\sin\\theta)\\) — heart-shaped, passes through origin.</li>
            <li><strong>Limaçon:</strong> \\(r = a \\pm b\\cos\\theta\\). Convex if \\(a>b\\); dimpled if \\(a/b\\) between \\(1/2\\) and \\(1\\); inner loop if \\(a < b\\).</li>
            <li><strong>Rose curve:</strong> \\(r = a\\cos(n\\theta)\\) — \\(n\\) petals if \\(n\\) odd, \\(2n\\) petals if \\(n\\) even.</li>
            <li><strong>Lemniscate:</strong> \\(r^2 = a^2\\cos(2\\theta)\\) — figure-eight.</li>
            <li><strong>Archimedean spiral:</strong> \\(r = a\\theta\\).</li>
          </ul>
        `,
      },
      {
        type: 'theory',
        title: 'Symmetry Tests',
        body: `
          <ul style="margin-top:0.25rem;">
            <li><strong>About the polar axis (\\(x\\)-axis):</strong> replace \\(\\theta\\) with \\(-\\theta\\)
            — if the equation is unchanged, the curve is symmetric.</li>
            <li><strong>About \\(\\theta=\\pi/2\\) (\\(y\\)-axis):</strong> replace \\(\\theta\\) with
            \\(\\pi-\\theta\\).</li>
            <li><strong>About the pole:</strong> replace \\(r\\) with \\(-r\\) or \\(\\theta\\) with
            \\(\\theta+\\pi\\).</li>
          </ul>
          <p style="margin-top:0.5rem;">These are sufficient conditions; a curve may still have symmetry
          even if the test fails (due to multiple representations of the same point).</p>
        `,
      },
      {
        type: 'example',
        title: 'Examples',
        body: '',
        steps: [
          { explanation: 'Convert \\((3,\\pi/4)\\) to Cartesian.', math: 'x = 3\\cos(\\pi/4) = \\tfrac{3\\sqrt{2}}{2}, \\quad y = 3\\sin(\\pi/4) = \\tfrac{3\\sqrt{2}}{2}' },
          { explanation: 'Identify \\(r = 2\\cos\\theta\\): multiply both sides by \\(r\\).', math: 'r^2 = 2r\\cos\\theta \\implies x^2+y^2=2x \\implies (x-1)^2+y^2=1 \\text{ (circle, center }(1,0)\\text{, radius 1)}' },
          { explanation: 'Identify \\(r = 1+2\\cos\\theta\\): here \\(b/a = 2 > 1\\), so this is a limaçon with an inner loop.', math: '' },
        ],
      },
    ],
  },

  'polar-area-arc-length': {
    sections: [
      {
        type: 'theory',
        title: 'Area in Polar Coordinates',
        body: `
          <p>The area swept by the radius vector from \\(\\theta=\\alpha\\) to \\(\\theta=\\beta\\) is:</p>
          \\[A = \\frac{1}{2}\\int_\\alpha^\\beta [r(\\theta)]^2\\,d\\theta\\]
          <p style="margin-top:0.5rem;">This arises by approximating the region with thin sectors of area
          \\(\\frac{1}{2}r^2\\,d\\theta\\).</p>
          <p style="margin-top:0.75rem;">For the area <strong>between</strong> two curves
          \\(R(\\theta) \\geq r(\\theta) \\geq 0\\):</p>
          \\[A = \\frac{1}{2}\\int_\\alpha^\\beta\\bigl([R(\\theta)]^2 - [r(\\theta)]^2\\bigr)\\,d\\theta\\]
          <p style="margin-top:0.5rem;">Always sketch the curves to confirm the correct limits and which
          curve is outer.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Finding Intersection Points',
        body: `
          <p>Solve \\(r_1(\\theta) = r_2(\\theta)\\) algebraically. However, polar curves can also
          intersect at the <strong>pole</strong> (origin) when \\(r=0\\) for each curve at
          possibly different angles. Always check whether both curves pass through the origin.</p>
        `,
      },
      {
        type: 'theory',
        title: 'Arc Length in Polar Coordinates',
        body: `
          <p>Treating \\((r\\cos\\theta, r\\sin\\theta)\\) as a parametric curve with parameter \\(\\theta\\):</p>
          \\[L = \\int_\\alpha^\\beta \\sqrt{r^2 + \\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta\\]
        `,
      },
      {
        type: 'example',
        title: 'Example 1 — Area of cardioid \\(r = 1+\\cos\\theta\\)',
        body: '',
        steps: [
          { explanation: 'Full cardioid: \\(\\theta\\in[0,2\\pi]\\). By symmetry, compute upper half and double.', math: 'A = 2\\cdot\\frac{1}{2}\\int_0^\\pi(1+\\cos\\theta)^2\\,d\\theta' },
          { explanation: 'Expand: \\((1+\\cos\\theta)^2 = 1 + 2\\cos\\theta + \\cos^2\\theta\\). Use \\(\\cos^2\\theta = (1+\\cos 2\\theta)/2\\).', math: '\\int_0^\\pi\\!\\left(\\tfrac{3}{2}+2\\cos\\theta+\\tfrac{\\cos 2\\theta}{2}\\right)d\\theta' },
          { explanation: 'Integrate (the trig terms vanish at the limits).', math: '= \\left[\\frac{3\\theta}{2}\\right]_0^\\pi = \\frac{3\\pi}{2}' },
        ],
      },
      {
        type: 'example',
        title: 'Example 2 — Area inside \\(r=4\\cos\\theta\\) and outside \\(r=2\\)',
        body: '',
        steps: [
          { explanation: 'Find intersections: \\(4\\cos\\theta=2 \\Rightarrow \\cos\\theta=1/2 \\Rightarrow \\theta=\\pm\\pi/3\\). In \\([-\\pi/3,\\pi/3]\\), the circle \\(r=4\\cos\\theta\\) is outer.', math: '' },
          { explanation: 'Set up by symmetry.', math: 'A = \\int_0^{\\pi/3}\\bigl(16\\cos^2\\theta - 4\\bigr)\\,d\\theta' },
          { explanation: 'Use \\(\\cos^2\\theta=(1+\\cos 2\\theta)/2\\).', math: '= \\int_0^{\\pi/3}(4+8\\cos 2\\theta)\\,d\\theta = \\left[4\\theta+4\\sin 2\\theta\\right]_0^{\\pi/3} = \\frac{4\\pi}{3}+2\\sqrt{3}' },
        ],
      },
      {
        type: 'warning',
        title: 'Trace the Curve to Confirm Integration Limits',
        body: `
          <p>Rose curves and other curves that pass through the origin multiple times may be fully traced
          over \\([0,\\pi]\\) rather than \\([0,2\\pi]\\). Integrating over too large a range double-counts
          the area. Sketch and trace the curve as \\(\\theta\\) increases to confirm the correct limits.</p>
        `,
      },
    ],
  },

  'polar-plotter': {
    sections: [
      {
        type: 'theory',
        title: 'Reading a Polar Plot',
        body: `
          <p>In a polar plot, each point lies at distance \\(r\\) from the origin along the ray at angle
          \\(\\theta\\). Key things to look for:</p>
          <ul style="margin-top:0.5rem;">
            <li><strong>Loops and petals:</strong> where \\(r > 0\\), the curve extends outward;
            where \\(r < 0\\), the curve reflects through the origin.</li>
            <li><strong>Nodes at origin:</strong> the curve passes through the pole when \\(r(\\theta)=0\\);
            the tangent angle at the origin equals that value of \\(\\theta\\).</li>
            <li><strong>Symmetry:</strong> curves using \\(\\cos\\theta\\) are symmetric about the
            \\(x\\)-axis; curves using \\(\\sin\\theta\\) are symmetric about the \\(y\\)-axis.</li>
            <li><strong>Maximum radius:</strong> the outermost points occur where \\(|r|\\) is maximized.</li>
          </ul>
        `,
      },
      {
        type: 'theory',
        title: 'Catalog of Common Polar Curves',
        body: `
          <table style="width:100%;border-collapse:collapse;font-size:0.875rem;margin-top:0.5rem;">
            <thead><tr style="background:var(--color-surface2);">
              <th style="padding:0.4rem 0.6rem;text-align:left;border:1px solid var(--color-border);">Curve</th>
              <th style="padding:0.4rem 0.6rem;text-align:left;border:1px solid var(--color-border);">Equation</th>
              <th style="padding:0.4rem 0.6rem;text-align:left;border:1px solid var(--color-border);">Notes</th>
            </tr></thead>
            <tbody>
              <tr>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Circle</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">\\(r = a\\)</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Centered at origin, radius \\(|a|\\)</td>
              </tr>
              <tr style="background:var(--color-surface2);">
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Cardioid</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">\\(r = a(1+\\cos\\theta)\\)</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Area \\(= 3\\pi a^2/2\\)</td>
              </tr>
              <tr>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Limaçon</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">\\(r = a + b\\cos\\theta\\)</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Inner loop if \\(a < b\\)</td>
              </tr>
              <tr style="background:var(--color-surface2);">
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Rose</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">\\(r = a\\cos(n\\theta)\\)</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">\\(n\\) petals (odd) or \\(2n\\) petals (even)</td>
              </tr>
              <tr>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Lemniscate</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">\\(r^2 = a^2\\cos(2\\theta)\\)</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Figure-eight; only where \\(\\cos 2\\theta \\geq 0\\)</td>
              </tr>
              <tr style="background:var(--color-surface2);">
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Spiral</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">\\(r = a\\theta\\)</td>
                <td style="padding:0.4rem 0.6rem;border:1px solid var(--color-border);">Archimedean; evenly spaced arms</td>
              </tr>
            </tbody>
          </table>
        `,
      },
      {
        type: 'visualization',
        title: 'Polar Curve Plotter',
        visualizationId: 'polar',
      },
      {
        type: 'theory',
        title: 'Suggested Explorations',
        body: `
          <ol style="margin-top:0.25rem;">
            <li>Plot \\(r = \\cos(n\\theta)\\) for \\(n = 1, 2, 3, 4, 5\\) and observe how petal count
            and symmetry change.</li>
            <li>Vary \\(b\\) in \\(r = 1 + b\\cos\\theta\\) from \\(0\\) to \\(2\\). The cardioid
            appears at \\(b=1\\); an inner loop grows for \\(b > 1\\).</li>
            <li>Plot the lemniscate \\(r^2 = \\cos(2\\theta)\\) and observe the regions where the
            curve is undefined.</li>
          </ol>
        `,
      },
    ],
  },

};
