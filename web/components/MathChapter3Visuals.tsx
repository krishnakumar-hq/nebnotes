'use client';

import React from 'react';

const W = 280;
const H = 200;
const PAD_X = 28;
const PAD_Y = 24;

const mapX = (x: number, xMin: number, xMax: number) =>
  PAD_X + ((x - xMin) / (xMax - xMin)) * (W - 2 * PAD_X);

const mapY = (y: number, yMin: number, yMax: number) =>
  H - PAD_Y - ((y - yMin) / (yMax - yMin)) * (H - 2 * PAD_Y);

function buildPolyline(
  fn: (x: number) => number,
  from: number,
  to: number,
  steps: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = from + ((to - from) * i) / steps;
    const y = fn(x);
    if (Number.isFinite(y) && y >= yMin - 0.15 && y <= yMax + 0.15) {
      pts.push(`${mapX(x, xMin, xMax).toFixed(1)},${mapY(y, yMin, yMax).toFixed(1)}`);
    }
  }
  return pts.join(' ');
}

function Axes({
  xMin,
  xMax,
  yMin,
  yMax,
  xTicks,
  yTicks,
  xLabels,
}: {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xTicks: number[];
  yTicks: number[];
  xLabels?: Record<number, string>;
}) {
  const x0 = mapX(Math.min(Math.max(0, xMin), xMax), xMin, xMax);
  const y0 = mapY(Math.min(Math.max(0, yMin), yMax), yMin, yMax);
  const showYAxis = xMin <= 0 && xMax >= 0;
  const showXAxis = yMin <= 0 && yMax >= 0;

  return (
    <>
      {xTicks.map((t) => {
        const px = mapX(t, xMin, xMax);
        return (
          <g key={`xt-${t}`}>
            <line x1={px} y1={PAD_Y} x2={px} y2={H - PAD_Y} stroke="#e2e8f0" strokeWidth="1" />
            {t !== 0 && (
              <text x={px} y={y0 + 12} textAnchor="middle" fontSize="8.5" fill="#475569">
                {xLabels?.[t] ?? t}
              </text>
            )}
          </g>
        );
      })}
      {yTicks.map((t) => {
        const py = mapY(t, yMin, yMax);
        return (
          <g key={`yt-${t}`}>
            <line x1={PAD_X} y1={py} x2={W - PAD_X} y2={py} stroke="#e2e8f0" strokeWidth="1" />
            {t !== 0 && (
              <text x={x0 - 6} y={py + 3} textAnchor="end" fontSize="8.5" fill="#475569">
                {t}
              </text>
            )}
          </g>
        );
      })}
      {showXAxis && (
        <>
          <line x1={PAD_X - 6} y1={y0} x2={W - PAD_X + 6} y2={y0} stroke="#1e293b" strokeWidth="1.3" />
          <text x={W - PAD_X + 10} y={y0 + 3} fontSize="9.5" fontWeight="700" fill="#1e293b">
            X
          </text>
        </>
      )}
      {showYAxis && (
        <>
          <line x1={x0} y1={PAD_Y - 6} x2={x0} y2={H - PAD_Y + 6} stroke="#1e293b" strokeWidth="1.3" />
          <text x={x0 + 5} y={PAD_Y - 8} fontSize="9.5" fontWeight="700" fill="#1e293b">
            Y
          </text>
        </>
      )}
      {showXAxis && showYAxis && (
        <text x={x0 - 8} y={y0 + 11} fontSize="8.5" fontWeight="600" fill="#475569">
          O
        </text>
      )}
    </>
  );
}

function GraphCard({
  title,
  equation,
  caption,
  headers,
  rows,
  children,
}: {
  title: string;
  equation: string;
  caption: string;
  headers: string[];
  rows: string[][];
  children: React.ReactNode;
}) {
  return (
    <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
      <div>
        <div className="text-sm font-bold text-slate-900">{title}</div>
        <div className="text-xs font-semibold text-blue-700">{equation}</div>
      </div>
      {children}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center text-[11px]">
          <thead>
            <tr className="bg-slate-200/80 text-slate-900">
              {headers.map((h) => (
                <th key={h} className="border border-slate-300 px-1.5 py-1 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, rIdx) => (
              <tr key={rIdx} className="bg-white text-slate-700">
                {r.map((c, cIdx) => (
                  <td
                    key={cIdx}
                    className={`border border-slate-300 px-1.5 py-0.5 ${cIdx === 0 ? 'font-semibold text-slate-900' : ''}`}
                  >
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="text-xs text-slate-600 leading-relaxed">{caption}</figcaption>
    </figure>
  );
}

export function EvenSymmetryGraph() {
  return (
    <GraphCard
      title="Even Function & Y-Axis Symmetry"
      equation="f(x) = 4 - x² (Ex 3.1 Q2d)"
      caption="Every point (x, y) has a mirror image (-x, y) across the Y-axis, confirming f(-x) = f(x)."
      headers={['x', '-2', '-1', '0', '1', '2']}
      rows={[['f(x)', '0', '3', '4', '3', '0']]}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-lg border border-slate-200 bg-white"
        role="img"
        aria-label="Static graph of even function f(x) = 4 - x squared showing Y-axis symmetry"
      >
        <Axes xMin={-3} xMax={3} yMin={-1} yMax={5} xTicks={[-2, -1, 0, 1, 2]} yTicks={[1, 2, 3, 4]} />
        <polyline
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.2"
          points={buildPolyline((x) => 4 - x * x, -2.2, 2.2, 44, -3, 3, -1, 5)}
        />
        {[-2, -1, 0, 1, 2].map((x) => (
          <circle key={x} cx={mapX(x, -3, 3)} cy={mapY(4 - x * x, -1, 5)} r="3" fill="#1d4ed8" />
        ))}
        <text x={mapX(0, -3, 3) + 6} y={mapY(4, -1, 5) - 5} fontSize="8.5" fontWeight="700" fill="#1e3a8a">
          (0, 4)
        </text>
        <text x={mapX(-2, -3, 3) - 6} y={mapY(0, -1, 5) + 12} fontSize="8" fill="#1e3a8a">
          (-2, 0)
        </text>
        <text x={mapX(2, -3, 3) + 4} y={mapY(0, -1, 5) + 12} fontSize="8" fill="#1e3a8a">
          (2, 0)
        </text>
      </svg>
    </GraphCard>
  );
}

export function OddSymmetryGraph() {
  return (
    <GraphCard
      title="Odd Function & Origin Symmetry"
      equation="f(x) = x³ - x (Ex 3.1 Q2c & Q5ci)"
      caption="Every point (x, y) pairs with (-x, -y) across the origin O(0, 0) via a 180° half-turn rotation."
      headers={['x', '-1.5', '-1', '0', '1', '1.5']}
      rows={[['f(x)', '-1.88', '0', '0', '0', '1.88']]}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-lg border border-slate-200 bg-white"
        role="img"
        aria-label="Static graph of odd function f(x) = x cubed minus x showing origin symmetry"
      >
        <Axes xMin={-2} xMax={2} yMin={-2.5} yMax={2.5} xTicks={[-1.5, -1, 0, 1, 1.5]} yTicks={[-2, -1, 1, 2]} />
        <polyline
          fill="none"
          stroke="#7c3aed"
          strokeWidth="2.2"
          points={buildPolyline((x) => x * x * x - x, -1.58, 1.58, 60, -2, 2, -2.5, 2.5)}
        />
        {[-1.5, -1, 0, 1, 1.5].map((x) => (
          <circle key={x} cx={mapX(x, -2, 2)} cy={mapY(x * x * x - x, -2.5, 2.5)} r="3" fill="#6d28d9" />
        ))}
        <text x={mapX(-1, -2, 2) - 24} y={mapY(0, -2.5, 2.5) - 6} fontSize="8" fontWeight="700" fill="#4c1d95">
          (-1, 0)
        </text>
        <text x={mapX(1, -2, 2) + 4} y={mapY(0, -2.5, 2.5) + 12} fontSize="8" fontWeight="700" fill="#4c1d95">
          (1, 0)
        </text>
      </svg>
    </GraphCard>
  );
}

export function PeriodicFunctionGraph() {
  return (
    <GraphCard
      title="Periodic Function Behaviour"
      equation="f(x) = sin 2x (Amplitude = 1, Period T = π)"
      caption="The wave completes one full cycle over [0, π] and repeats identically over [π, 2π]."
      headers={['x', '0', 'π/4', 'π/2', '3π/4', 'π', '2π']}
      rows={[['sin 2x', '0', '1', '0', '-1', '0', '0']]}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-lg border border-slate-200 bg-white"
        role="img"
        aria-label="Static graph of periodic function y = sin 2x showing period T = pi"
      >
        <Axes
          xMin={-0.3}
          xMax={6.6}
          yMin={-1.5}
          yMax={1.5}
          xTicks={[0, 1.57, 3.14, 4.71, 6.28]}
          yTicks={[-1, 1]}
          xLabels={{ 1.57: 'π/2', 3.14: 'π', 4.71: '3π/2', 6.28: '2π' }}
        />
        <polyline
          fill="none"
          stroke="#0284c7"
          strokeWidth="2.2"
          points={buildPolyline((x) => Math.sin(2 * x), 0, 2 * Math.PI, 80, -0.3, 6.6, -1.5, 1.5)}
        />
        <line
          x1={mapX(Math.PI, -0.3, 6.6)}
          y1={mapY(-1.25, -1.5, 1.5)}
          x2={mapX(Math.PI, -0.3, 6.6)}
          y2={mapY(1.25, -1.5, 1.5)}
          stroke="#ef4444"
          strokeDasharray="4 3"
          strokeWidth="1.2"
        />
        <text x={mapX(Math.PI / 2, -0.3, 6.6)} y={mapY(1.3, -1.5, 1.5)} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#dc2626">
          1 Period: T = π
        </text>
        {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI, 2 * Math.PI].map((x, idx) => (
          <circle key={idx} cx={mapX(x, -0.3, 6.6)} cy={mapY(Math.sin(2 * x), -1.5, 1.5)} r="2.8" fill="#0369a1" />
        ))}
      </svg>
    </GraphCard>
  );
}

export function MonotonicityGraph() {
  return (
    <GraphCard
      title="Increasing & Decreasing Functions"
      equation="f(x) = 3 + 5x (Inc) and g(x) = 5 - 4x (Dec)"
      caption="For x₂ > x₁, f(x₂) > f(x₁) rises from left to right, whereas g(x₂) < g(x₁) falls from left to right."
      headers={['x', '-1', '0', '1', '2']}
      rows={[
        ['3 + 5x', '-2', '3', '8', '13'],
        ['5 - 4x', '9', '5', '1', '-3'],
      ]}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-lg border border-slate-200 bg-white"
        role="img"
        aria-label="Static graph comparing increasing function 3 + 5x and decreasing function 5 - 4x"
      >
        <Axes xMin={-2} xMax={3} yMin={-6} yMax={14} xTicks={[-1, 0, 1, 2]} yTicks={[-5, 5, 10]} />
        <polyline
          fill="none"
          stroke="#16a34a"
          strokeWidth="2.2"
          points={buildPolyline((x) => 3 + 5 * x, -1.7, 2.1, 20, -2, 3, -6, 14)}
        />
        <polyline
          fill="none"
          stroke="#dc2626"
          strokeWidth="2.2"
          points={buildPolyline((x) => 5 - 4 * x, -1.8, 2.6, 20, -2, 3, -6, 14)}
        />
        <text x={mapX(1.05, -2, 3)} y={mapY(11.8, -6, 14)} fontSize="8.5" fontWeight="700" fill="#15803d">
          3 + 5x (Increasing)
        </text>
        <text x={mapX(1.1, -2, 3)} y={mapY(-4.3, -6, 14)} fontSize="8.5" fontWeight="700" fill="#b91c1c">
          5 - 4x (Decreasing)
        </text>
      </svg>
    </GraphCard>
  );
}

export function QuadraticGraphsPair() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <GraphCard
        title="Upward Parabola (a > 0)"
        equation="y = x² - 6x + 5 (Vertex (3, -4))"
        caption="Opens upward; X-intercepts (1, 0) and (5, 0), Y-intercept (0, 5), Range [-4, ∞)."
        headers={['x', '0', '1', '3', '5', '6']}
        rows={[['y', '5', '0', '-4', '0', '5']]}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = x^2 - 6x + 5">
          <Axes xMin={-1} xMax={7} yMin={-5} yMax={6} xTicks={[0, 1, 3, 5, 6]} yTicks={[-4, -2, 2, 4]} />
          <line x1={mapX(3, -1, 7)} y1={PAD_Y} x2={mapX(3, -1, 7)} y2={H - PAD_Y} stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
          <polyline fill="none" stroke="#2563eb" strokeWidth="2.2" points={buildPolyline((x) => x * x - 6 * x + 5, -0.1, 6.1, 50, -1, 7, -5, 6)} />
          {[0, 1, 3, 5, 6].map((x) => (
            <circle key={x} cx={mapX(x, -1, 7)} cy={mapY(x * x - 6 * x + 5, -5, 6)} r="3" fill="#1d4ed8" />
          ))}
          <text x={mapX(3, -1, 7) + 5} y={mapY(-4, -5, 6) + 10} fontSize="8" fontWeight="700" fill="#1e3a8a">
            (3, -4)
          </text>
        </svg>
      </GraphCard>

      <GraphCard
        title="Downward Parabola (a < 0)"
        equation="y = 3x - x² (Vertex (1.5, 2.25))"
        caption="Opens downward; X-intercepts (0, 0) and (3, 0), Range (-∞, 9/4]."
        headers={['x', '0', '1', '1.5', '2', '3']}
        rows={[['y', '0', '2', '2.25', '2', '0']]}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = 3x - x^2">
          <Axes xMin={-1} xMax={4} yMin={-2} yMax={3} xTicks={[0, 1, 2, 3]} yTicks={[-1, 1, 2]} />
          <polyline fill="none" stroke="#dc2626" strokeWidth="2.2" points={buildPolyline((x) => 3 * x - x * x, -0.6, 3.6, 50, -1, 4, -2, 3)} />
          {[0, 1, 1.5, 2, 3].map((x) => (
            <circle key={x} cx={mapX(x, -1, 4)} cy={mapY(3 * x - x * x, -2, 3)} r="3" fill="#b91c1c" />
          ))}
          <text x={mapX(1.5, -1, 4)} y={mapY(2.25, -2, 3) - 7} textAnchor="middle" fontSize="8" fontWeight="700" fill="#991b1b">
            (3/2, 9/4)
          </text>
        </svg>
      </GraphCard>
    </div>
  );
}

export function CubicGraphsPair() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <GraphCard
        title="Cubic with Three Distinct Roots"
        equation="y = x(x + 1)(x - 1)"
        caption="Crosses X-axis at (-1, 0), (0, 0), (1, 0); opposite end behaviours."
        headers={['x', '-1.5', '-1', '0', '1', '1.5']}
        rows={[['y', '-1.88', '0', '0', '0', '1.88']]}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = x(x+1)(x-1)">
          <Axes xMin={-2} xMax={2} yMin={-2.5} yMax={2.5} xTicks={[-1, 0, 1]} yTicks={[-2, -1, 1, 2]} />
          <polyline fill="none" stroke="#7c3aed" strokeWidth="2.2" points={buildPolyline((x) => x * (x + 1) * (x - 1), -1.58, 1.58, 60, -2, 2, -2.5, 2.5)} />
          {[-1, 0, 1].map((x) => (
            <circle key={x} cx={mapX(x, -2, 2)} cy={mapY(0, -2.5, 2.5)} r="3" fill="#6d28d9" />
          ))}
        </svg>
      </GraphCard>

      <GraphCard
        title="Cubic with Double Root"
        equation="y = x²(x - 2)"
        caption="Touches X-axis at double root (0, 0) and crosses at (2, 0)."
        headers={['x', '-1', '0', '1', '2', '2.5']}
        rows={[['y', '-3', '0', '-1', '0', '3.13']]}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = x^2(x-2)">
          <Axes xMin={-1.5} xMax={3} yMin={-3.5} yMax={3.5} xTicks={[-1, 0, 1, 2]} yTicks={[-3, -2, -1, 1, 2, 3]} />
          <polyline fill="none" stroke="#0d9488" strokeWidth="2.2" points={buildPolyline((x) => x * x * (x - 2), -1.05, 2.55, 60, -1.5, 3, -3.5, 3.5)} />
          {[-1, 0, 1, 2].map((x) => (
            <circle key={x} cx={mapX(x, -1.5, 3)} cy={mapY(x * x * (x - 2), -3.5, 3.5)} r="3" fill="#0f766e" />
          ))}
        </svg>
      </GraphCard>
    </div>
  );
}

export function RationalGraphsPair() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <GraphCard
        title="Basic Reciprocal Function"
        equation="y = 1/x (Asymptotes: x = 0, y = 0)"
        caption="Excluded at x = 0; branches lie in Q1 and Q3 approaching both dashed axes."
        headers={['x', '-2', '-1', '0', '1', '2']}
        rows={[['y', '-0.5', '-1', 'Undef.', '1', '0.5']]}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = 1/x with asymptotes x=0 and y=0">
          <Axes xMin={-3} xMax={3} yMin={-3} yMax={3} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-2, -1, 1, 2]} />
          <polyline fill="none" stroke="#2563eb" strokeWidth="2.2" points={buildPolyline((x) => 1 / x, -3, -0.35, 35, -3, 3, -3, 3)} />
          <polyline fill="none" stroke="#2563eb" strokeWidth="2.2" points={buildPolyline((x) => 1 / x, 0.35, 3, 35, -3, 3, -3, 3)} />
          <circle cx={mapX(0, -3, 3)} cy={mapY(0, -3, 3)} r="3.2" fill="#ffffff" stroke="#ef4444" strokeWidth="1.5" />
          {[-1, 1].map((x) => (
            <circle key={x} cx={mapX(x, -3, 3)} cy={mapY(1 / x, -3, 3)} r="3" fill="#1d4ed8" />
          ))}
        </svg>
      </GraphCard>

      <GraphCard
        title="Shifted Rational Function"
        equation="y = 1/(x - 3) (Asymptotes: x = 3, y = 0)"
        caption="Vertical asymptote x = 3 (dashed); Y-intercept (0, -1/3); Domain R - {3}."
        headers={['x', '0', '2', '3', '4', '5']}
        rows={[['y', '-0.33', '-1', 'Undef.', '1', '0.5']]}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = 1/(x-3) with vertical asymptote x=3">
          <Axes xMin={-1} xMax={7} yMin={-3} yMax={3} xTicks={[0, 1, 2, 3, 4, 5, 6]} yTicks={[-2, -1, 1, 2]} />
          <line x1={mapX(3, -1, 7)} y1={PAD_Y} x2={mapX(3, -1, 7)} y2={H - PAD_Y} stroke="#ef4444" strokeDasharray="4 3" strokeWidth="1.4" />
          <polyline fill="none" stroke="#0284c7" strokeWidth="2.2" points={buildPolyline((x) => 1 / (x - 3), -1, 2.65, 35, -1, 7, -3, 3)} />
          <polyline fill="none" stroke="#0284c7" strokeWidth="2.2" points={buildPolyline((x) => 1 / (x - 3), 3.35, 7, 35, -1, 7, -3, 3)} />
          <circle cx={mapX(3, -1, 7)} cy={mapY(0, -3, 3)} r="3.2" fill="#ffffff" stroke="#ef4444" strokeWidth="1.5" />
          {[0, 2, 4].map((x) => (
            <circle key={x} cx={mapX(x, -1, 7)} cy={mapY(1 / (x - 3), -3, 3)} r="3" fill="#0369a1" />
          ))}
          <text x={mapX(3, -1, 7) + 4} y={PAD_Y + 12} fontSize="8" fontWeight="700" fill="#dc2626">
            x = 3
          </text>
        </svg>
      </GraphCard>
    </div>
  );
}

export function TrigGraphsPair() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <GraphCard
        title="Sine Function (Odd, Period 2π)"
        equation="y = sin x on [-π, π]"
        caption="Range [-1, 1], passes through (0, 0), min -1 at -π/2, max 1 at π/2."
        headers={['x', '-π', '-π/2', '0', 'π/2', 'π']}
        rows={[['sin x', '0', '-1', '0', '1', '0']]}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = sin x on [-pi, pi]">
          <Axes
            xMin={-3.5}
            xMax={3.5}
            yMin={-1.4}
            yMax={1.4}
            xTicks={[-3.14, -1.57, 0, 1.57, 3.14]}
            yTicks={[-1, 1]}
            xLabels={{ [-3.14]: '-π', [-1.57]: '-π/2', 1.57: 'π/2', 3.14: 'π' }}
          />
          <polyline fill="none" stroke="#dc2626" strokeWidth="2.2" points={buildPolyline((x) => Math.sin(x), -Math.PI, Math.PI, 60, -3.5, 3.5, -1.4, 1.4)} />
          {[-Math.PI, -Math.PI / 2, 0, Math.PI / 2, Math.PI].map((x, idx) => (
            <circle key={idx} cx={mapX(x, -3.5, 3.5)} cy={mapY(Math.sin(x), -1.4, 1.4)} r="3" fill="#b91c1c" />
          ))}
        </svg>
      </GraphCard>

      <GraphCard
        title="Cosine Function (Even, Period 2π)"
        equation="y = cos x on [0, 2π]"
        caption="Range [-1, 1], Y-intercept (0, 1), zeros at π/2 and 3π/2, min -1 at π."
        headers={['x', '0', 'π/2', 'π', '3π/2', '2π']}
        rows={[['cos x', '1', '0', '-1', '0', '1']]}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = cos x on [0, 2pi]">
          <Axes
            xMin={-0.4}
            xMax={6.6}
            yMin={-1.4}
            yMax={1.4}
            xTicks={[0, 1.57, 3.14, 4.71, 6.28]}
            yTicks={[-1, 1]}
            xLabels={{ 1.57: 'π/2', 3.14: 'π', 4.71: '3π/2', 6.28: '2π' }}
          />
          <polyline fill="none" stroke="#2563eb" strokeWidth="2.2" points={buildPolyline((x) => Math.cos(x), 0, 2 * Math.PI, 60, -0.4, 6.6, -1.4, 1.4)} />
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2, 2 * Math.PI].map((x, idx) => (
            <circle key={idx} cx={mapX(x, -0.4, 6.6)} cy={mapY(Math.cos(x), -1.4, 1.4)} r="3" fill="#1d4ed8" />
          ))}
        </svg>
      </GraphCard>
    </div>
  );
}

export function ExponentialFunctionGraph() {
  return (
    <GraphCard
      title="Natural Exponential Function"
      equation="y = eˣ (Growth) with Horizontal Asymptote y = 0"
      caption="Domain R, Range (0, ∞), Y-intercept (0, 1); approaches y = 0 as x → -∞."
      headers={['x', '-2', '-1', '0', '1', '2']}
      rows={[['eˣ', '0.14', '0.37', '1', '2.72', '7.39']]}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = e^x">
        <Axes xMin={-2.5} xMax={2.5} yMin={-1} yMax={8} xTicks={[-2, -1, 0, 1, 2]} yTicks={[1, 2, 4, 6]} />
        <line x1={PAD_X} y1={mapY(0, -1, 8)} x2={W - PAD_X} y2={mapY(0, -1, 8)} stroke="#ef4444" strokeDasharray="4 3" strokeWidth="1.2" />
        <polyline fill="none" stroke="#2563eb" strokeWidth="2.2" points={buildPolyline((x) => Math.exp(x), -2.4, 2.05, 50, -2.5, 2.5, -1, 8)} />
        {[-1, 0, 1, 2].map((x) => (
          <circle key={x} cx={mapX(x, -2.5, 2.5)} cy={mapY(Math.exp(x), -1, 8)} r="3" fill="#1d4ed8" />
        ))}
        <text x={mapX(0, -2.5, 2.5) - 28} y={mapY(1, -1, 8) - 6} fontSize="8" fontWeight="700" fill="#1e3a8a">
          (0, 1)
        </text>
      </svg>
    </GraphCard>
  );
}

export function LogarithmicFunctionGraph() {
  return (
    <GraphCard
      title="Natural Logarithmic Function"
      equation="y = ln x (Reflection of y = eˣ across y = x)"
      caption="Domain (0, ∞), Range R, X-intercept (1, 0), Vertical asymptote x = 0."
      headers={['x', '0.37', '1', '2.72', '4']}
      rows={[['ln x', '-1', '0', '1', '1.39']]}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white" role="img" aria-label="Graph of y = ln x and reflection across y = x">
        <Axes xMin={-2} xMax={5} yMin={-2.5} yMax={5} xTicks={[-1, 0, 1, 2, 3, 4]} yTicks={[-2, -1, 1, 2, 3, 4]} />
        <line x1={mapX(-2, -2, 5)} y1={mapY(-2, -2.5, 5)} x2={mapX(4.8, -2, 5)} y2={mapY(4.8, -2.5, 5)} stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.3" />
        <line x1={mapX(0, -2, 5)} y1={PAD_Y} x2={mapX(0, -2, 5)} y2={H - PAD_Y} stroke="#ef4444" strokeDasharray="4 3" strokeWidth="1.2" />
        <polyline fill="none" stroke="#93c5fd" strokeWidth="1.7" points={buildPolyline((x) => Math.exp(x), -2, 1.6, 35, -2, 5, -2.5, 5)} />
        <polyline fill="none" stroke="#16a34a" strokeWidth="2.3" points={buildPolyline((x) => Math.log(x), 0.1, 4.9, 50, -2, 5, -2.5, 5)} />
        {[Math.exp(-1), 1, Math.E].map((x, idx) => (
          <circle key={idx} cx={mapX(x, -2, 5)} cy={mapY(Math.log(x), -2.5, 5)} r="3" fill="#15803d" />
        ))}
        <text x={mapX(3.2, -2, 5)} y={mapY(1.6, -2.5, 5)} fontSize="8.5" fontWeight="700" fill="#15803d">
          y = ln x
        </text>
        <text x={mapX(0.25, -2, 5)} y={mapY(3.8, -2.5, 5)} fontSize="8" fontWeight="600" fill="#2563eb">
          y = eˣ
        </text>
      </svg>
    </GraphCard>
  );
}

export function CurveGraphBySection({ sectionId }: { sectionId: string }) {
  switch (sectionId) {
    case 'sec-3-2':
      return <div className="max-w-md"><EvenSymmetryGraph /></div>;
    case 'sec-3-3':
      return <div className="max-w-md"><OddSymmetryGraph /></div>;
    case 'sec-3-5':
      return <div className="max-w-md"><PeriodicFunctionGraph /></div>;
    case 'sec-3-6':
      return <div className="max-w-md"><MonotonicityGraph /></div>;
    case 'sec-3-7':
      return <QuadraticGraphsPair />;
    case 'sec-3-8':
      return <CubicGraphsPair />;
    case 'sec-3-9':
      return <RationalGraphsPair />;
    case 'sec-3-10':
      return <TrigGraphsPair />;
    case 'sec-3-11':
      return <div className="max-w-md"><ExponentialFunctionGraph /></div>;
    case 'sec-3-12':
      return <div className="max-w-md"><LogarithmicFunctionGraph /></div>;
    default:
      return null;
  }
}
