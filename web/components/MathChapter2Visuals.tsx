'use client';

import React, { useState } from 'react';

type MappingKind = 'one-one-onto' | 'many-one-into' | 'many-one-onto' | 'one-one-into' | 'composite';

interface MappingConfig {
  id: MappingKind;
  label: string;
  title: string;
  description: string;
  setsCount: 2 | 3;
  setA: string[];
  setB: string[];
  setC?: string[];
  arrowsAB: Array<[number, number]>;
  arrowsBC?: Array<[number, number]>;
  ruleLabel: string;
}

const MAPPING_CONFIGS: MappingConfig[] = [
  {
    id: 'one-one-onto',
    label: 'One-One Onto (Bijective)',
    title: 'One-to-One and Onto (Bijective) Function',
    description:
      'Every element in domain A maps to a distinct element in codomain B, and every element in B has a pre-image in A (Range = Codomain). Inverse f⁻¹ exists.',
    setsCount: 2,
    setA: ['1', '2', '3', '4'],
    setB: ['2', '4', '6', '8'],
    arrowsAB: [
      [0, 0],
      [1, 1],
      [2, 2],
      [3, 3],
    ],
    ruleLabel: 'f(x) = 2x',
  },
  {
    id: 'many-one-into',
    label: 'Many-One Into',
    title: 'Many-to-One and Into Function',
    description:
      'Two or more elements in A map to the same element in B (e.g., -1 and 1 both map to 1), and at least one element in B (3) has no pre-image.',
    setsCount: 2,
    setA: ['-2', '-1', '1', '2'],
    setB: ['1', '3', '4'],
    arrowsAB: [
      [0, 2],
      [1, 0],
      [2, 0],
      [3, 2],
    ],
    ruleLabel: 'f(x) = x²',
  },
  {
    id: 'many-one-onto',
    label: 'Many-One Onto',
    title: 'Many-to-One and Onto (Surjective) Function',
    description:
      'Distinct elements in A (-1 and 1) share the same image in B, while every element in B is covered (Range = B).',
    setsCount: 2,
    setA: ['-2', '-1', '1', '2'],
    setB: ['1', '4'],
    arrowsAB: [
      [0, 1],
      [1, 0],
      [2, 0],
      [3, 1],
    ],
    ruleLabel: 'f(x) = x²',
  },
  {
    id: 'one-one-into',
    label: 'One-One Into',
    title: 'One-to-One (Injective) and Into Function',
    description:
      'Distinct elements in A map to distinct elements in B, but element 7 in codomain B is left unmapped (Range ⊂ Codomain).',
    setsCount: 2,
    setA: ['1', '2', '3'],
    setB: ['2', '4', '6', '7'],
    arrowsAB: [
      [0, 0],
      [1, 1],
      [2, 2],
    ],
    ruleLabel: 'f(x) = 2x',
  },
  {
    id: 'composite',
    label: 'Composite Mapping (f ∘ g)',
    title: 'Composite Function (f ∘ g)(x) = f(g(x))',
    description:
      'First apply g: A → B (x ↦ x + 1), then apply f: B → C (y ↦ y²). The composite mapping f ∘ g sends x directly from A to (x + 1)² in C.',
    setsCount: 3,
    setA: ['1', '2', '3'],
    setB: ['2', '3', '4'],
    setC: ['4', '9', '16'],
    arrowsAB: [
      [0, 0],
      [1, 1],
      [2, 2],
    ],
    arrowsBC: [
      [0, 0],
      [1, 1],
      [2, 2],
    ],
    ruleLabel: 'g(x)=x+1, f(y)=y² ⇒ (f∘g)(x)=(x+1)²',
  },
];

export function FunctionMappingVisualizer() {
  const [selected, setSelected] = useState<MappingKind>('one-one-onto');
  const config = MAPPING_CONFIGS.find((item) => item.id === selected) ?? MAPPING_CONFIGS[0];

  const getYPositions = (count: number) => {
    const startY = 58;
    const totalH = 134;
    if (count <= 1) return [startY + totalH / 2];
    const step = totalH / (count - 1);
    return Array.from({ length: count }, (_, idx) => startY + idx * step);
  };

  const posA = getYPositions(config.setA.length);
  const posB = getYPositions(config.setB.length);
  const posC = config.setC ? getYPositions(config.setC.length) : [];

  const xA = config.setsCount === 3 ? 88 : 135;
  const xB = config.setsCount === 3 ? 250 : 365;
  const xC = 412;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Interactive Mapping Diagram — Types &amp; Composition of Functions
          </h4>
          <p className="text-xs text-slate-600">{config.ruleLabel}</p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {MAPPING_CONFIGS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item.id)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              selected === item.id
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 500 225"
          className="mx-auto w-full max-w-[540px] rounded-lg border border-slate-200 bg-white"
          role="img"
          aria-label={config.title}
        >
          <defs>
            <marker
              id="fn-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
            </marker>
            <marker
              id="fn-arrow-purple"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
            </marker>
          </defs>

          {/* Set A oval */}
          <ellipse cx={xA} cy="125" rx="44" ry="86" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.75" />
          <text x={xA} y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a">
            A (Domain)
          </text>

          {/* Set B oval */}
          <ellipse cx={xB} cy="125" rx="44" ry="86" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1.75" />
          <text x={xB} y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill="#14532d">
            {config.setsCount === 3 ? 'B' : 'B (Codomain)'}
          </text>

          {/* Optional Set C oval */}
          {config.setsCount === 3 && config.setC && (
            <>
              <ellipse cx={xC} cy="125" rx="44" ry="86" fill="#faf5ff" stroke="#7c3aed" strokeWidth="1.75" />
              <text x={xC} y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4c1d95">
                C (Codomain)
              </text>
            </>
          )}

          {/* Arrows A -> B */}
          {config.arrowsAB.map(([iA, iB], idx) => (
            <line
              key={`ab-${idx}`}
              x1={xA + 16}
              y1={posA[iA]}
              x2={xB - 18}
              y2={posB[iB]}
              stroke="#2563eb"
              strokeWidth="1.8"
              markerEnd="url(#fn-arrow)"
            />
          ))}

          {/* Arrows B -> C */}
          {config.setsCount === 3 &&
            config.arrowsBC &&
            config.arrowsBC.map(([iB, iC], idx) => (
              <line
                key={`bc-${idx}`}
                x1={xB + 16}
                y1={posB[iB]}
                x2={xC - 18}
                y2={posC[iC]}
                stroke="#7c3aed"
                strokeWidth="1.8"
                markerEnd="url(#fn-arrow-purple)"
              />
            ))}

          {/* Elements in A */}
          {config.setA.map((item, idx) => (
            <g key={`a-${item}`}>
              <circle cx={xA} cy={posA[idx]} r="13" fill="#ffffff" stroke="#2563eb" strokeWidth="1.5" />
              <text
                x={xA}
                y={posA[idx] + 4}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#0f172a"
              >
                {item}
              </text>
            </g>
          ))}

          {/* Elements in B */}
          {config.setB.map((item, idx) => (
            <g key={`b-${item}`}>
              <circle cx={xB} cy={posB[idx]} r="13" fill="#ffffff" stroke="#16a34a" strokeWidth="1.5" />
              <text
                x={xB}
                y={posB[idx] + 4}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill="#0f172a"
              >
                {item}
              </text>
            </g>
          ))}

          {/* Elements in C */}
          {config.setsCount === 3 &&
            config.setC &&
            config.setC.map((item, idx) => (
              <g key={`c-${item}`}>
                <circle cx={xC} cy={posC[idx]} r="13" fill="#ffffff" stroke="#7c3aed" strokeWidth="1.5" />
                <text
                  x={xC}
                  y={posC[idx] + 4}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#0f172a"
                >
                  {item}
                </text>
              </g>
            ))}

          {/* Function labels */}
          <text
            x={(xA + xB) / 2}
            y="214"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#1d4ed8"
          >
            {config.setsCount === 3 ? 'g : A → B' : 'f : A → B'}
          </text>
          {config.setsCount === 3 && (
            <text
              x={(xB + xC) / 2}
              y="214"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#6d28d9"
            >
              f : B → C
            </text>
          )}
        </svg>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-700">{config.description}</p>
    </div>
  );
}

interface CoordSpec {
  id: string;
  title: string;
  equation: string;
  domainRange: string;
  tableHeaders: string[];
  tableRows: string[][];
  svg: React.ReactNode;
}

const mapX = (x: number, xMin: number, xMax: number, w = 240, pad = 26) =>
  pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);

const mapY = (y: number, yMin: number, yMax: number, h = 190, pad = 24) =>
  h - pad - ((y - yMin) / (yMax - yMin)) * (h - 2 * pad);

function AxisFrame({
  xMin,
  xMax,
  yMin,
  yMax,
  xTicks,
  yTicks,
}: {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xTicks: number[];
  yTicks: number[];
}) {
  const x0 = mapX(0, xMin, xMax);
  const y0 = mapY(0, yMin, yMax);
  return (
    <>
      {xTicks.map((t) => {
        const px = mapX(t, xMin, xMax);
        return (
          <g key={`xt-${t}`}>
            <line x1={px} y1={24} x2={px} y2={166} stroke="#e2e8f0" strokeWidth="1" />
            {t !== 0 && (
              <text x={px} y={y0 + 11} textAnchor="middle" fontSize="8.5" fill="#64748b">
                {t}
              </text>
            )}
          </g>
        );
      })}
      {yTicks.map((t) => {
        const py = mapY(t, yMin, yMax);
        return (
          <g key={`yt-${t}`}>
            <line x1={26} y1={py} x2={214} y2={py} stroke="#e2e8f0" strokeWidth="1" />
            {t !== 0 && (
              <text x={x0 - 6} y={py + 3} textAnchor="end" fontSize="8.5" fill="#64748b">
                {t}
              </text>
            )}
          </g>
        );
      })}
      <line x1={22} y1={y0} x2={218} y2={y0} stroke="#334155" strokeWidth="1.25" />
      <line x1={x0} y1={20} x2={x0} y2={170} stroke="#334155" strokeWidth="1.25" />
      <text x={221} y={y0 + 3} fontSize="9.5" fontWeight="700" fill="#334155">
        x
      </text>
      <text x={x0 + 4} y={18} fontSize="9.5" fontWeight="700" fill="#334155">
        y
      </text>
      <text x={x0 - 5} y={y0 + 10} fontSize="8.5" fill="#475569">
        O
      </text>
    </>
  );
}

function buildPolyline(
  fn: (x: number) => number,
  from: number,
  to: number,
  steps: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
) {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = from + ((to - from) * i) / steps;
    const y = fn(x);
    if (Number.isFinite(y) && y >= yMin - 0.5 && y <= yMax + 0.5) {
      pts.push(`${mapX(x, xMin, xMax).toFixed(1)},${mapY(y, yMin, yMax).toFixed(1)}`);
    }
  }
  return pts.join(' ');
}

export function FunctionGraphsGrid() {
  const graphs: CoordSpec[] = [
    {
      id: 'linear',
      title: '1. Linear Function',
      equation: 'f(x) = 2x - 1',
      domainRange: 'Domain: R, Range: R',
      tableHeaders: ['x', '-1', '0', '1', '2'],
      tableRows: [['f(x)', '-3', '-1', '1', '3']],
      svg: (
        <svg viewBox="0 0 240 190" className="w-full rounded border border-slate-200 bg-white" role="img" aria-label="Graph of f(x) = 2x - 1">
          <AxisFrame xMin={-3} xMax={3} yMin={-4} yMax={4} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-3, -1, 1, 3]} />
          <polyline
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.2"
            points={buildPolyline((x) => 2 * x - 1, -1.5, 2.5, 20, -3, 3, -4, 4)}
          />
          {[-1, 0, 1, 2].map((x) => (
            <circle
              key={x}
              cx={mapX(x, -3, 3)}
              cy={mapY(2 * x - 1, -4, 4)}
              r="3"
              fill="#1d4ed8"
            />
          ))}
        </svg>
      ),
    },
    {
      id: 'quadratic',
      title: '2. Quadratic Function (Parabola)',
      equation: 'f(x) = x² - 1',
      domainRange: 'Domain: R, Range: [-1, ∞)',
      tableHeaders: ['x', '-2', '-1', '0', '1', '2'],
      tableRows: [['f(x)', '3', '0', '-1', '0', '3']],
      svg: (
        <svg viewBox="0 0 240 190" className="w-full rounded border border-slate-200 bg-white" role="img" aria-label="Graph of f(x) = x squared minus 1">
          <AxisFrame xMin={-3} xMax={3} yMin={-2} yMax={4} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-1, 1, 2, 3]} />
          <polyline
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.2"
            points={buildPolyline((x) => x * x - 1, -2.2, 2.2, 40, -3, 3, -2, 4)}
          />
          {[-2, -1, 0, 1, 2].map((x) => (
            <circle
              key={x}
              cx={mapX(x, -3, 3)}
              cy={mapY(x * x - 1, -2, 4)}
              r="3"
              fill="#1d4ed8"
            />
          ))}
          <text x={mapX(0, -3, 3) + 6} y={mapY(-1, -2, 4) + 10} fontSize="8.5" fontWeight="700" fill="#1e3a8a">
            Vertex (0, -1)
          </text>
        </svg>
      ),
    },
    {
      id: 'cubic',
      title: '3. Cubic Function',
      equation: 'f(x) = x³',
      domainRange: 'Domain: R, Range: R',
      tableHeaders: ['x', '-2', '-1', '0', '1', '2'],
      tableRows: [['f(x)', '-8', '-1', '0', '1', '8']],
      svg: (
        <svg viewBox="0 0 240 190" className="w-full rounded border border-slate-200 bg-white" role="img" aria-label="Graph of f(x) = x cubed">
          <AxisFrame xMin={-2.5} xMax={2.5} yMin={-8} yMax={8} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-6, -3, 3, 6]} />
          <polyline
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.2"
            points={buildPolyline((x) => x * x * x, -2, 2, 44, -2.5, 2.5, -8, 8)}
          />
          {[-2, -1, 0, 1, 2].map((x) => (
            <circle
              key={x}
              cx={mapX(x, -2.5, 2.5)}
              cy={mapY(x * x * x, -8, 8)}
              r="3"
              fill="#1d4ed8"
            />
          ))}
        </svg>
      ),
    },
    {
      id: 'exp-log',
      title: '4. Exponential & Logarithmic',
      equation: 'y = 2ˣ and y = log₂ x',
      domainRange: 'Reflection across y = x',
      tableHeaders: ['x', '0.5', '1', '2', '4'],
      tableRows: [
        ['2ˣ', '1.41', '2', '4', '16'],
        ['log₂ x', '-1', '0', '1', '2'],
      ],
      svg: (
        <svg viewBox="0 0 240 190" className="w-full rounded border border-slate-200 bg-white" role="img" aria-label="Graph of y = 2^x and y = log_2 x">
          <AxisFrame xMin={-2} xMax={5} yMin={-2} yMax={5} xTicks={[-1, 0, 1, 2, 3, 4]} yTicks={[-1, 1, 2, 3, 4]} />
          <line
            x1={mapX(-1.5, -2, 5)}
            y1={mapY(-1.5, -2, 5)}
            x2={mapX(4.5, -2, 5)}
            y2={mapY(4.5, -2, 5)}
            stroke="#94a3b8"
            strokeDasharray="4 3"
            strokeWidth="1.4"
          />
          <polyline
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.2"
            points={buildPolyline((x) => Math.pow(2, x), -1.8, 2.3, 36, -2, 5, -2, 5)}
          />
          <polyline
            fill="none"
            stroke="#16a34a"
            strokeWidth="2.2"
            points={buildPolyline((x) => Math.log2(x), 0.25, 4.8, 40, -2, 5, -2, 5)}
          />
          <text x={mapX(0.35, -2, 5)} y={mapY(4.2, -2, 5)} fontSize="8.5" fontWeight="700" fill="#1d4ed8">
            y = 2ˣ
          </text>
          <text x={mapX(3.3, -2, 5)} y={mapY(1.3, -2, 5)} fontSize="8.5" fontWeight="700" fill="#15803d">
            y = log₂ x
          </text>
        </svg>
      ),
    },
    {
      id: 'inverse',
      title: '5. Inverse Reflection',
      equation: 'f(x) = 2x + 3 and f⁻¹(x) = (x - 3)/2',
      domainRange: 'Symmetric about y = x',
      tableHeaders: ['x', '-2', '-1', '0', '1'],
      tableRows: [
        ['f(x)', '-1', '1', '3', '5'],
        ['f⁻¹(x)', '-2.5', '-2', '-1.5', '-1'],
      ],
      svg: (
        <svg viewBox="0 0 240 190" className="w-full rounded border border-slate-200 bg-white" role="img" aria-label="Graph of f(x) = 2x + 3 and its inverse">
          <AxisFrame xMin={-4} xMax={4} yMin={-4} yMax={4} xTicks={[-3, -2, -1, 0, 1, 2, 3]} yTicks={[-3, -2, -1, 1, 2, 3]} />
          <line
            x1={mapX(-3.8, -4, 4)}
            y1={mapY(-3.8, -4, 4)}
            x2={mapX(3.8, -4, 4)}
            y2={mapY(3.8, -4, 4)}
            stroke="#94a3b8"
            strokeDasharray="4 3"
            strokeWidth="1.4"
          />
          <polyline
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.1"
            points={buildPolyline((x) => 2 * x + 3, -3.2, 0.4, 20, -4, 4, -4, 4)}
          />
          <polyline
            fill="none"
            stroke="#7c3aed"
            strokeWidth="2.1"
            points={buildPolyline((x) => (x - 3) / 2, -3.5, 3.8, 20, -4, 4, -4, 4)}
          />
          <text x={mapX(-2.2, -4, 4)} y={mapY(2.6, -4, 4)} fontSize="8.5" fontWeight="700" fill="#1d4ed8">
            f(x)
          </text>
          <text x={mapX(1.6, -4, 4)} y={mapY(-1.7, -4, 4)} fontSize="8.5" fontWeight="700" fill="#6d28d9">
            f⁻¹(x)
          </text>
        </svg>
      ),
    },
    {
      id: 'sine',
      title: '6. Trigonometric (Sine) Function',
      equation: 'f(x) = sin x',
      domainRange: 'Domain: R, Range: [-1, 1], Period: 2π',
      tableHeaders: ['x', '-π', '-π/2', '0', 'π/2', 'π'],
      tableRows: [['sin x', '0', '-1', '0', '1', '0']],
      svg: (
        <svg viewBox="0 0 240 190" className="w-full rounded border border-slate-200 bg-white" role="img" aria-label="Graph of f(x) = sin x">
          <AxisFrame xMin={-3.5} xMax={3.5} yMin={-1.5} yMax={1.5} xTicks={[-3, -1.5, 0, 1.5, 3]} yTicks={[-1, 1]} />
          <polyline
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.2"
            points={buildPolyline((x) => Math.sin(x), -Math.PI, Math.PI, 48, -3.5, 3.5, -1.5, 1.5)}
          />
          {[-Math.PI, -Math.PI / 2, 0, Math.PI / 2, Math.PI].map((x, idx) => (
            <circle
              key={idx}
              cx={mapX(x, -3.5, 3.5)}
              cy={mapY(Math.sin(x), -1.5, 1.5)}
              r="3"
              fill="#b91c1c"
            />
          ))}
        </svg>
      ),
    },
  ];

  return (
    <div className="my-5">
      <div className="mb-3">
        <h4 className="text-base font-bold text-slate-900">
          Standard Function Graphs &amp; Coordinate Tables
        </h4>
        <p className="text-xs text-slate-600">
          Static textbook graphs showing key plotted points, domain, range, and symmetry.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {graphs.map((g) => (
          <div key={g.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
            <div className="mb-2">
              <div className="text-sm font-bold text-slate-900">{g.title}</div>
              <div className="text-xs font-semibold text-blue-700">{g.equation}</div>
              <div className="text-[11px] text-slate-600">{g.domainRange}</div>
            </div>

            {g.svg}

            <div className="mt-2.5 overflow-x-auto">
              <table className="w-full border-collapse text-center text-[11px]">
                <thead>
                  <tr className="bg-slate-200/70 text-slate-800">
                    {g.tableHeaders.map((h) => (
                      <th key={h} className="border border-slate-300 px-1.5 py-0.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {g.tableRows.map((row, rIdx) => (
                    <tr key={rIdx} className="bg-white text-slate-700">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`border border-slate-300 px-1.5 py-0.5 ${cIdx === 0 ? 'font-semibold text-slate-900' : ''}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
