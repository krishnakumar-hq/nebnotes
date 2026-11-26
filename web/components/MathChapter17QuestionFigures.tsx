'use client';

import React from 'react';

interface CurveSpec {
  caption: string;
  xMin: number;
  xMax: number;
  fn: (x: number) => number;
  /** Marked key points on the curve */
  points?: { x: number; label: string; color: string; sub?: string; labelPos?: 'top-left' | 'bottom' }[];
  /** Sign chart intervals to display below the graph */
  signIntervals?: { label: string; sign: '+' | '-' | '0'; behavior: string }[];
  /** Optional tangent line segments at specific x values */
  tangents?: { x: number; slope: number; color: string }[];
}

const CURVE_SPECS: Record<string, CurveSpec> = {
  'ex17_1-q01-i': {
    caption: 'f(x) = 15x² - 14x + 1 with tangent slopes at x = 2/5 and x = 5/2',
    xMin: -0.2,
    xMax: 2.8,
    fn: (x) => 15 * x * x - 14 * x + 1,
    points: [
      { x: 0.4, label: 'x = 2/5', sub: "f'(2/5) = -2 < 0", color: '#DC2626' },
      { x: 2.5, label: 'x = 5/2', sub: "f'(5/2) = 61 > 0", color: '#059669' },
    ],
    tangents: [
      { x: 0.4, slope: -2, color: '#DC2626' },
      { x: 2.5, slope: 61, color: '#059669' },
    ],
  },
  'ex17_1-q01-ii': {
    caption: 'f(x) = 2x³ - 24x + 15: decreasing at x = 3/2 (slope -21/2) and increasing at x = 3 (slope 30)',
    xMin: -2.8,
    xMax: 3.6,
    fn: (x) => 2 * Math.pow(x, 3) - 24 * x + 15,
    points: [
      { x: 1.5, label: 'x = 3/2', color: '#DC2626', labelPos: 'top-left' },
      { x: 2, label: 'Min (2, -17)', color: '#D97706', labelPos: 'bottom' },
      { x: 3, label: 'x = 3', color: '#059669', labelPos: 'top-left' },
    ],
    tangents: [
      { x: 1.5, slope: -10.5, color: '#DC2626' },
      { x: 3, slope: 30, color: '#059669' },
    ],
  },
  'ex17_1-q02-i': {
    caption: 'f(x) = 2x² - 4x + 3 has vertex at x = 1 and is strictly increasing on (1, ∞)',
    xMin: -0.5,
    xMax: 3.5,
    fn: (x) => 2 * x * x - 4 * x + 3,
    points: [{ x: 1, label: 'Vertex (1, 1)', color: '#D97706' }],
    signIntervals: [
      { label: '(-∞, 1)', sign: '-', behavior: 'Decreasing' },
      { label: '(1, ∞)', sign: '+', behavior: 'Increasing' },
    ],
  },
  'ex17_1-q02-iii': {
    caption: "f(x) = -x³ + 6x² - 13x + 20 has f'(x) = -3(x - 2)² - 1 < 0 everywhere",
    xMin: -0.5,
    xMax: 4.5,
    fn: (x) => -Math.pow(x, 3) + 6 * x * x - 13 * x + 20,
    points: [{ x: 2, label: 'Inflection (2, 10)', color: '#6366F1' }],
    signIntervals: [{ label: '(-∞, ∞)', sign: '-', behavior: 'Strictly Decreasing Everywhere' }],
  },
  'ex17_1-q03-i': {
    caption: 'f(x) = 3x² - 6x + 5: decreasing on (-∞, 1) and increasing on (1, ∞)',
    xMin: -1,
    xMax: 3,
    fn: (x) => 3 * x * x - 6 * x + 5,
    points: [{ x: 1, label: 'Min (1, 2)', color: '#D97706' }],
    signIntervals: [
      { label: '(-∞, 1)', sign: '-', behavior: 'Decreasing' },
      { label: '(1, ∞)', sign: '+', behavior: 'Increasing' },
    ],
  },
  'ex17_1-q03-ii': {
    caption: 'f(x) = x⁴ - (1/3)x³: critical points at x = 0 and x = 1/4',
    xMin: -0.6,
    xMax: 0.9,
    fn: (x) => Math.pow(x, 4) - Math.pow(x, 3) / 3,
    points: [
      { x: 0, label: '(0, 0)', color: '#6366F1' },
      { x: 0.25, label: 'Min x = 1/4', color: '#059669' },
    ],
    signIntervals: [
      { label: '(-∞, 1/4)', sign: '-', behavior: 'Decreasing' },
      { label: '(1/4, ∞)', sign: '+', behavior: 'Increasing' },
    ],
  },
  'ex17_1-q03-iii': {
    caption: 'f(x) = 5x³ - 135x + 22: critical points at x = -3 and x = 3',
    xMin: -5,
    xMax: 5,
    fn: (x) => 5 * Math.pow(x, 3) - 135 * x + 22,
    points: [
      { x: -3, label: 'Max (-3, 292)', color: '#059669' },
      { x: 3, label: 'Min (3, -248)', color: '#DC2626' },
    ],
    signIntervals: [
      { label: '(-∞, -3)', sign: '+', behavior: 'Increasing' },
      { label: '(-3, 3)', sign: '-', behavior: 'Decreasing' },
      { label: '(3, ∞)', sign: '+', behavior: 'Increasing' },
    ],
  },
  'ex17_1-q03-iv': {
    caption: 'f(x) = 6 + 12x + 3x² - 2x³: increasing on (-1, 2)',
    xMin: -2.2,
    xMax: 3.2,
    fn: (x) => 6 + 12 * x + 3 * x * x - 2 * Math.pow(x, 3),
    points: [
      { x: -1, label: 'Min (-1, -1)', color: '#DC2626' },
      { x: 2, label: 'Max (2, 26)', color: '#059669' },
    ],
    signIntervals: [
      { label: '(-∞, -1)', sign: '-', behavior: 'Decreasing' },
      { label: '(-1, 2)', sign: '+', behavior: 'Increasing' },
      { label: '(2, ∞)', sign: '-', behavior: 'Decreasing' },
    ],
  },
  'ex17_1-q03-v': {
    caption: 'f(x) = x³ - 12x on [-3, 3]: stationary points at x = -2 and x = 2',
    xMin: -3,
    xMax: 3,
    fn: (x) => Math.pow(x, 3) - 12 * x,
    points: [
      { x: -2, label: 'Max (-2, 16)', color: '#059669' },
      { x: 2, label: 'Min (2, -16)', color: '#DC2626' },
    ],
    signIntervals: [
      { label: '[-3, -2)', sign: '+', behavior: 'Increasing' },
      { label: '(-2, 2)', sign: '-', behavior: 'Decreasing' },
      { label: '(2, 3]', sign: '+', behavior: 'Increasing' },
    ],
  },
  'ex17_1-q05-i': {
    caption: 'f(x) = 3x² - 6x + 3 = 3(x - 1)²: local minimum 0 at x = 1',
    xMin: -1,
    xMax: 3,
    fn: (x) => 3 * x * x - 6 * x + 3,
    points: [{ x: 1, label: 'Local Min (1, 0)', color: '#059669' }],
  },
  'ex17_1-q05-ii': {
    caption: 'f(x) = x³ - 12x + 8: Local Max at (-2, 24), Inflection at (0, 8), Local Min at (2, -8)',
    xMin: -3.2,
    xMax: 3.2,
    fn: (x) => Math.pow(x, 3) - 12 * x + 8,
    points: [
      { x: -2, label: 'Max (-2, 24)', color: '#059669' },
      { x: 0, label: 'Inflection (0, 8)', color: '#6366F1' },
      { x: 2, label: 'Min (2, -8)', color: '#DC2626' },
    ],
  },
  'ex17_1-q05-v': {
    caption: 'f(x) = 2x³ - 9x² - 24x + 3: Local Max at (-1, 16), Inflection at (3/2, -97/2), Local Min at (4, -109)',
    xMin: -2.2,
    xMax: 5.2,
    fn: (x) => 2 * Math.pow(x, 3) - 9 * x * x - 24 * x + 3,
    points: [
      { x: -1, label: 'Max (-1, 16)', color: '#059669' },
      { x: 1.5, label: 'Inflection (1.5, -48.5)', color: '#6366F1' },
      { x: 4, label: 'Min (4, -109)', color: '#DC2626' },
    ],
  },
  'ex17_1-q05-vii': {
    caption: 'f(x) = 4x³ - 6x² - 9x + 1 on (-1, 2): Max (-1/2, 7/2), Inflection (1/2, -9/2), Min (3/2, -25/2)',
    xMin: -1,
    xMax: 2,
    fn: (x) => 4 * Math.pow(x, 3) - 6 * x * x - 9 * x + 1,
    points: [
      { x: -0.5, label: 'Max (-0.5, 3.5)', color: '#059669' },
      { x: 0.5, label: 'Inflection (0.5, -4.5)', color: '#6366F1' },
      { x: 1.5, label: 'Min (1.5, -12.5)', color: '#DC2626' },
    ],
  },
  'ex17_1-q07-i': {
    caption: 'f(x) = x⁴ - 2x³ + 5: Concave Up on (-∞, 0) ∪ (1, ∞), Concave Down on (0, 1)',
    xMin: -0.8,
    xMax: 2.1,
    fn: (x) => Math.pow(x, 4) - 2 * Math.pow(x, 3) + 5,
    points: [
      { x: 0, label: 'Inflection (0, 5)', color: '#6366F1' },
      { x: 1, label: 'Inflection (1, 4)', color: '#6366F1' },
      { x: 1.5, label: 'Min (1.5, 3.31)', color: '#059669' },
    ],
    signIntervals: [
      { label: '(-∞, 0)', sign: '+', behavior: 'Concave Up ⋃' },
      { label: '(0, 1)', sign: '-', behavior: 'Concave Down ⋂' },
      { label: '(1, ∞)', sign: '+', behavior: 'Concave Up ⋃' },
    ],
  },
  'ex17_1-q07-ii': {
    caption: 'f(x) = x⁴ - 8x³ + 18x² - 24: Inflection points at x = 1 and x = 3',
    xMin: -0.5,
    xMax: 4.5,
    fn: (x) => Math.pow(x, 4) - 8 * Math.pow(x, 3) + 18 * x * x - 24,
    points: [
      { x: 1, label: 'Inflection (1, -13)', color: '#6366F1' },
      { x: 3, label: 'Inflection (3, 3)', color: '#6366F1' },
    ],
    signIntervals: [
      { label: '(-∞, 1)', sign: '+', behavior: 'Concave Up ⋃' },
      { label: '(1, 3)', sign: '-', behavior: 'Concave Down ⋂' },
      { label: '(3, ∞)', sign: '+', behavior: 'Concave Up ⋃' },
    ],
  },
  'ex17_1-q07-iii': {
    caption: 'y = 3x⁵ + 10x³ + 15x: Inflection point at (0, 0)',
    xMin: -1.4,
    xMax: 1.4,
    fn: (x) => 3 * Math.pow(x, 5) + 10 * Math.pow(x, 3) + 15 * x,
    points: [{ x: 0, label: 'Inflection (0, 0)', color: '#6366F1' }],
    signIntervals: [
      { label: '(-∞, 0)', sign: '-', behavior: 'Concave Down ⋂' },
      { label: '(0, ∞)', sign: '+', behavior: 'Concave Up ⋃' },
    ],
  },
  'ex17_1-q07-iv': {
    caption: 'f(x) = x³ - 9x² on [-2, 5]: Inflection point at (3, -54)',
    xMin: -2,
    xMax: 5,
    fn: (x) => Math.pow(x, 3) - 9 * x * x,
    points: [{ x: 3, label: 'Inflection (3, -54)', color: '#6366F1' }],
    signIntervals: [
      { label: '[-2, 3)', sign: '-', behavior: 'Concave Down ⋂' },
      { label: '(3, 5]', sign: '+', behavior: 'Concave Up ⋃' },
    ],
  },
  'we-17-01': {
    caption: 'f(x) = 2x³ - 3x² - 36x + 7: stationary points at x = -2 and x = 3',
    xMin: -3.5,
    xMax: 4.5,
    fn: (x) => 2 * Math.pow(x, 3) - 3 * x * x - 36 * x + 7,
    points: [
      { x: -2, label: 'Max (-2, 51)', color: '#059669' },
      { x: 3, label: 'Min (3, -74)', color: '#DC2626' },
    ],
  },
  'we-17-02': {
    caption: 'f(x) = x³ - 3x² - 9x + 5: Local Max (-1, 10) and Local Min (3, -22)',
    xMin: -2.2,
    xMax: 4.2,
    fn: (x) => Math.pow(x, 3) - 3 * x * x - 9 * x + 5,
    points: [
      { x: -1, label: 'Local Max (-1, 10)', color: '#059669' },
      { x: 3, label: 'Local Min (3, -22)', color: '#DC2626' },
    ],
  },
};

function CurvePlotFigure({ spec }: { spec: CurveSpec }) {
  const samples = 90;
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i <= samples; i++) {
    const x = spec.xMin + ((spec.xMax - spec.xMin) * i) / samples;
    xs.push(x);
    ys.push(spec.fn(x));
  }
  const yMinRaw = Math.min(...ys);
  const yMaxRaw = Math.max(...ys);
  const yPad = Math.max((yMaxRaw - yMinRaw) * 0.16, 1);
  const yMin = yMinRaw - yPad;
  const yMax = yMaxRaw + yPad;

  const padL = 36;
  const padR = 24;
  const padT = 22;
  const padB = 26;
  const W = 380;
  const H = 190;
  const toX = (x: number) => padL + ((x - spec.xMin) / (spec.xMax - spec.xMin)) * (W - padL - padR);
  const toY = (y: number) => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

  const pathD = xs.map((x, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(ys[idx]).toFixed(1)}`).join(' ');
  const showXAxis = yMin <= 0 && yMax >= 0;
  const showYAxis = spec.xMin <= 0 && spec.xMax >= 0;

  return (
    <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 max-w-[440px] space-y-2">
      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
        <span>Illustrative Graph</span>
      </div>
      <div className="bg-white rounded-lg border border-slate-200/80 p-1.5">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
          {showXAxis && (
            <line x1={padL} y1={toY(0)} x2={W - padR} y2={toY(0)} stroke="#CBD5E1" strokeWidth="1.2" />
          )}
          {showYAxis && (
            <line x1={toX(0)} y1={padT} x2={toX(0)} y2={H - padB} stroke="#CBD5E1" strokeWidth="1.2" />
          )}

          {/* Curve */}
          <path d={pathD} fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" />

          {/* Optional Tangent Line Segments */}
          {spec.tangents?.map((t, idx) => {
            const y0 = spec.fn(t.x);
            const dx = (spec.xMax - spec.xMin) * 0.14;
            const x1 = t.x - dx;
            const y1 = y0 - t.slope * dx;
            const x2 = t.x + dx;
            const y2 = y0 + t.slope * dx;
            return (
              <line
                key={`tan-${idx}`}
                x1={toX(x1)}
                y1={toY(y1)}
                x2={toX(x2)}
                y2={toY(y2)}
                stroke={t.color}
                strokeWidth="2"
                strokeDasharray="4 2"
              />
            );
          })}

          {/* Marked Critical / Test Points */}
          {spec.points?.map((pt, idx) => {
            const px = toX(pt.x);
            const py = toY(spec.fn(pt.x));
            const labelAbove = pt.labelPos === 'bottom' ? false : pt.labelPos === 'top-left' ? true : py > H * 0.45;
            const tx = pt.labelPos === 'top-left' ? Math.max(px - 22, padL + 26) : Math.min(Math.max(px, padL + 28), W - padR - 28);
            return (
              <g key={`pt-${idx}`}>
                <circle cx={px} cy={py} r="4.5" fill={pt.color} stroke="#FFFFFF" strokeWidth="1.5" />
                <text
                  x={tx}
                  y={labelAbove ? py - 10 : py + 15}
                  fontSize="9.5"
                  fontWeight="700"
                  fill={pt.color}
                  textAnchor="middle"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Optional Derivative Sign Chart */}
      {spec.signIntervals && spec.signIntervals.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
          {spec.signIntervals.map((iv, idx) => (
            <div
              key={idx}
              className={`rounded-lg px-2.5 py-1.5 border text-[11px] flex items-center justify-between ${
                iv.sign === '+'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              <span className="font-mono font-bold">{iv.label}</span>
              <span className="font-semibold">
                ({iv.sign}) {iv.behavior}
              </span>
            </div>
          ))}
        </div>
      )}

      <figcaption className="text-[11px] text-slate-600 leading-snug">{spec.caption}</figcaption>
    </figure>
  );
}

/**
 * Geometric Optimization Figures for Q8, Q9, Q10 (Norman Window), Q11 (Cylinder), Q12 (Divided Plot), WE 6 (Open Box)
 */
function GeometryOptimizationFigure({ questionId }: { questionId: string }) {
  if (questionId === 'ex17_1-q08' || questionId === 'ex17_1-q09' || questionId === 'we-17-05') {
    const labelX = questionId === 'ex17_1-q08' ? 'x = 36 m' : questionId === 'we-17-05' ? 'x = 50 m' : 'x';
    const labelY = questionId === 'ex17_1-q08' ? 'y = 36 m' : questionId === 'we-17-05' ? 'y = 50 m' : 'y';
    const caption =
      questionId === 'ex17_1-q08'
        ? 'Rectangular pasture with fixed perimeter P = 144 m; maximum area 1296 m² occurs at square 36 m × 36 m.'
        : questionId === 'we-17-05'
        ? 'Fixed perimeter P = 200 m; maximum area 2500 m² occurs at square 50 m × 50 m.'
        : 'Rectangle of perimeter P = 2x + 2y; maximum area A = xy occurs when x = y = P/4 (a square).';
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 max-w-[360px] space-y-2">
        <span className="text-[11px] font-semibold text-slate-500 block">Illustrative Geometric Diagram</span>
        <div className="bg-white rounded-lg border border-slate-200 p-2">
          <svg viewBox="0 0 280 140" className="w-full h-auto select-none">
            <rect x="65" y="25" width="130" height="85" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" rx="3" />
            <text x="130" y="72" fontSize="11" fontWeight="700" fill="#065F46" textAnchor="middle">
              Area A = xy
            </text>
            <text x="130" y="18" fontSize="10.5" fontWeight="700" fill="#1E293B" textAnchor="middle">
              {labelX}
            </text>
            <text x="206" y="72" fontSize="10.5" fontWeight="700" fill="#1E293B" textAnchor="start">
              {labelY}
            </text>
          </svg>
        </div>
        <figcaption className="text-[11px] text-slate-600">{caption}</figcaption>
      </figure>
    );
  }

  if (questionId === 'ex17_1-q10') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 max-w-[360px] space-y-2">
        <span className="text-[11px] font-semibold text-slate-500 block">Illustrative Geometric Diagram (Norman Window)</span>
        <div className="bg-white rounded-lg border border-slate-200 p-2">
          <svg viewBox="0 0 280 175" className="w-full h-auto select-none">
            {/* Semicircle arch */}
            <path d="M 85 75 A 55 55 0 0 1 195 75" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2.5" />
            {/* Rectangle base */}
            <rect x="85" y="75" width="110" height="70" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
            {/* Radius line */}
            <line x1="140" y1="75" x2="195" y2="75" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="167" y="69" fontSize="10.5" fontWeight="700" fill="#0369A1" textAnchor="middle">r = x</text>
            <text x="140" y="45" fontSize="10" fontWeight="600" fill="#0369A1" textAnchor="middle">πx (arc)</text>
            <text x="140" y="160" fontSize="10.5" fontWeight="700" fill="#1E293B" textAnchor="middle">Width = 2x</text>
            <text x="204" y="114" fontSize="10.5" fontWeight="700" fill="#1E293B" textAnchor="start">y</text>
            <text x="140" y="114" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">2xy + ½πx²</text>
          </svg>
        </div>
        <figcaption className="text-[11px] text-slate-600">
          Rectangle (width 2x, height y) surmounted by a semicircle of radius x. Total perimeter = 9 m.
        </figcaption>
      </figure>
    );
  }

  if (questionId === 'ex17_1-q11') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 max-w-[340px] space-y-2">
        <span className="text-[11px] font-semibold text-slate-500 block">Illustrative Geometric Diagram (Closed Cylinder)</span>
        <div className="bg-white rounded-lg border border-slate-200 p-2">
          <svg viewBox="0 0 260 165" className="w-full h-auto select-none">
            <ellipse cx="120" cy="35" rx="48" ry="14" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2.2" />
            <path d="M 72 35 L 72 125 A 48 14 0 0 0 168 125 L 168 35" fill="#F0FDF4" stroke="#059669" strokeWidth="2.2" />
            <ellipse cx="120" cy="125" rx="48" ry="14" fill="none" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 2" />
            <line x1="120" y1="35" x2="168" y2="35" stroke="#0284C7" strokeWidth="1.5" />
            <text x="144" y="30" fontSize="10" fontWeight="700" fill="#0369A1" textAnchor="middle">r</text>
            <text x="178" y="84" fontSize="10.5" fontWeight="700" fill="#1E293B" textAnchor="start">h = 2r</text>
            <text x="120" y="84" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">V = 52π cm³</text>
          </svg>
        </div>
        <figcaption className="text-[11px] text-slate-600">
          Minimum surface area occurs when height h equals diameter 2r (r = ∛26 cm).
        </figcaption>
      </figure>
    );
  }

  if (questionId === 'ex17_1-q12') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 max-w-[360px] space-y-2">
        <span className="text-[11px] font-semibold text-slate-500 block">Illustrative Geometric Diagram (Subdivided Plot)</span>
        <div className="bg-white rounded-lg border border-slate-200 p-2">
          <svg viewBox="0 0 280 145" className="w-full h-auto select-none">
            <rect x="55" y="25" width="150" height="85" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" rx="3" />
            {/* Dividing middle fence */}
            <line x1="130" y1="25" x2="130" y2="110" stroke="#D97706" strokeWidth="2.5" strokeDasharray="5 3" />
            <text x="130" y="18" fontSize="10.5" fontWeight="700" fill="#1E293B" textAnchor="middle">x = 30 m</text>
            <text x="214" y="72" fontSize="10.5" fontWeight="700" fill="#1E293B" textAnchor="start">y = 20 m</text>
            <text x="92" y="70" fontSize="10" fontWeight="600" fill="#065F46" textAnchor="middle">Plot 1</text>
            <text x="167" y="70" fontSize="10" fontWeight="600" fill="#065F46" textAnchor="middle">Plot 2</text>
          </svg>
        </div>
        <figcaption className="text-[11px] text-slate-600">
          Total fencing 2x + 3y = 120 m (two lengths x, three widths y including divider).
        </figcaption>
      </figure>
    );
  }

  if (questionId === 'we-17-06') {
    return (
      <figure className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 max-w-[360px] space-y-2">
        <span className="text-[11px] font-semibold text-slate-500 block">Illustrative Geometric Diagram (Open Box Cutout)</span>
        <div className="bg-white rounded-lg border border-slate-200 p-2">
          <svg viewBox="0 0 280 155" className="w-full h-auto select-none">
            <rect x="55" y="25" width="160" height="100" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
            {/* 4 corner cutouts */}
            <rect x="55" y="25" width="22" height="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
            <rect x="193" y="25" width="22" height="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
            <rect x="55" y="103" width="22" height="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
            <rect x="193" y="103" width="22" height="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
            {/* Inner fold lines */}
            <rect x="77" y="47" width="116" height="56" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" strokeDasharray="4 2" />
            <text x="135" y="78" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">(16 - 2x) × (10 - 2x)</text>
            <text x="66" y="39" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">x</text>
            <text x="135" y="18" fontSize="10" fontWeight="700" fill="#1E293B" textAnchor="middle">16 cm</text>
            <text x="223" y="78" fontSize="10" fontWeight="700" fill="#1E293B" textAnchor="start">10 cm</text>
          </svg>
        </div>
        <figcaption className="text-[11px] text-slate-600">
          Flat 16 cm × 10 cm tin sheet with x × x squares removed from each corner (optimal x = 2 cm).
        </figcaption>
      </figure>
    );
  }

  return null;
}

export function MathChapter17QuestionFigure({ questionId }: { questionId: string }) {
  const geom = GeometryOptimizationFigure({ questionId });
  if (geom) return geom;

  const spec = CURVE_SPECS[questionId];
  if (!spec) return null;

  return <CurvePlotFigure spec={spec} />;
}
