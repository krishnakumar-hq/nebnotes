'use client';

import React, { useState } from 'react';

type VennMode = 'union' | 'intersection' | 'difference' | 'complement' | 'disjoint' | 'subset';

export function VennDiagramVisualizer() {
  const [mode, setMode] = useState<VennMode>('union');

  const labels: Record<VennMode, { title: string; desc: string }> = {
    union: { title: 'Union: A ∪ B', desc: 'All elements belonging to A, or B, or both.' },
    intersection: { title: 'Intersection: A ∩ B', desc: 'Elements common to both A and B.' },
    difference: { title: 'Difference: A − B', desc: 'Elements in A that are not in B (A ∩ B′).' },
    complement: { title: 'Complement: A′', desc: 'All elements in universal set U outside A.' },
    disjoint: { title: 'Disjoint Sets: A ∩ B = ∅', desc: 'No elements in common; A ⊆ B′.' },
    subset: { title: 'Subset: A ⊆ B', desc: 'Every element of A is contained inside B.' },
  };

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#1D1D1F]">{labels[mode].title}</h3>
          <p className="text-xs text-[#6E6E73]">{labels[mode].desc}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['union', 'intersection', 'difference', 'complement', 'disjoint', 'subset'] as VennMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${
                mode === m ? 'bg-[#1D1D1F] text-white' : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 420 210"
        className="w-full h-auto max-h-56 bg-[#FAF8F5] rounded-xl border border-[#E5E5EA]"
        role="img"
        aria-label={`Venn diagram illustrating ${labels[mode].title}`}
      >
        <defs>
          <clipPath id="venn-a">
            <circle cx={165} cy={105} r={62} />
          </clipPath>
          <clipPath id="venn-b">
            <circle cx={245} cy={105} r={62} />
          </clipPath>
          <mask id="venn-a-minus-b">
            <rect x={0} y={0} width={420} height={210} fill="white" />
            <circle cx={245} cy={105} r={62} fill="black" />
          </mask>
          <mask id="venn-outside-a">
            <rect x={0} y={0} width={420} height={210} fill="white" />
            <circle cx={165} cy={105} r={62} fill="black" />
          </mask>
        </defs>

        {/* Universal Set Frame */}
        <rect x={16} y={14} width={388} height={182} rx={10} fill={mode === 'complement' ? '#0071E3' : 'white'} fillOpacity={mode === 'complement' ? 0.14 : 1} stroke="#86868B" strokeWidth={1.5} mask={mode === 'complement' ? 'url(#venn-outside-a)' : undefined} />
        <text x={28} y={34} fontSize={13} fontWeight="bold" fill="#1D1D1F">U</text>

        {mode === 'union' && (
          <>
            <circle cx={165} cy={105} r={62} fill="#0071E3" fillOpacity={0.22} stroke="#0071E3" strokeWidth={2} />
            <circle cx={245} cy={105} r={62} fill="#0071E3" fillOpacity={0.22} stroke="#059669" strokeWidth={2} />
          </>
        )}

        {mode === 'intersection' && (
          <>
            <circle cx={165} cy={105} r={62} fill="none" stroke="#0071E3" strokeWidth={2} />
            <circle cx={245} cy={105} r={62} fill="none" stroke="#059669" strokeWidth={2} />
            <circle cx={165} cy={105} r={62} fill="#10B981" fillOpacity={0.32} clipPath="url(#venn-b)" />
          </>
        )}

        {mode === 'difference' && (
          <>
            <circle cx={165} cy={105} r={62} fill="#0071E3" fillOpacity={0.28} mask="url(#venn-a-minus-b)" />
            <circle cx={165} cy={105} r={62} fill="none" stroke="#0071E3" strokeWidth={2} />
            <circle cx={245} cy={105} r={62} fill="none" stroke="#059669" strokeWidth={2} />
          </>
        )}

        {mode === 'complement' && (
          <>
            <circle cx={165} cy={105} r={62} fill="white" stroke="#0071E3" strokeWidth={2} />
          </>
        )}

        {mode === 'disjoint' && (
          <>
            <circle cx={130} cy={105} r={54} fill="#0071E3" fillOpacity={0.16} stroke="#0071E3" strokeWidth={2} />
            <circle cx={290} cy={105} r={54} fill="#10B981" fillOpacity={0.16} stroke="#059669" strokeWidth={2} />
            <text x={125} y={109} fontSize={14} fontWeight="bold" fill="#0071E3">A</text>
            <text x={285} y={109} fontSize={14} fontWeight="bold" fill="#059669">B</text>
          </>
        )}

        {mode === 'subset' && (
          <>
            <circle cx={210} cy={105} r={72} fill="#10B981" fillOpacity={0.14} stroke="#059669" strokeWidth={2} />
            <circle cx={210} cy={105} r={38} fill="#0071E3" fillOpacity={0.22} stroke="#0071E3" strokeWidth={2} />
            <text x={205} y={109} fontSize={14} fontWeight="bold" fill="#0071E3">A</text>
            <text x={260} y={70} fontSize={14} fontWeight="bold" fill="#059669">B</text>
          </>
        )}

        {mode !== 'disjoint' && mode !== 'subset' && (
          <>
            <text x={122} y={108} fontSize={14} fontWeight="bold" fill="#0071E3">A</text>
            {mode !== 'complement' && <text x={278} y={108} fontSize={14} fontWeight="bold" fill="#059669">B</text>}
          </>
        )}
      </svg>
    </div>
  );
}

type IntervalMode = 'open' | 'closed' | 'half-open' | 'unbounded' | 'abs-dist';

export function RealNumberIntervalVisualizer() {
  const [mode, setMode] = useState<IntervalMode>('open');

  const specs: Record<IntervalMode, { title: string; expr: string; leftClosed: boolean; rightClosed: boolean; leftUnbounded?: boolean; rightUnbounded?: boolean; labelA: string; labelB: string }> = {
    open: { title: 'Open Interval (a, b)', expr: '1 < x < 4  ↔  x ∈ (1, 4)', leftClosed: false, rightClosed: false, labelA: '1', labelB: '4' },
    closed: { title: 'Closed Interval [a, b]', expr: '−1 ≤ x ≤ 3  ↔  x ∈ [−1, 3]', leftClosed: true, rightClosed: true, labelA: '−1', labelB: '3' },
    'half-open': { title: 'Half-Open Interval [a, b)', expr: '−3 ≤ x < 1  ↔  x ∈ [−3, 1)', leftClosed: true, rightClosed: false, labelA: '−3', labelB: '1' },
    unbounded: { title: 'Unbounded Ray [a, ∞)', expr: 'x ≥ 1  ↔  x ∈ [1, ∞)', leftClosed: true, rightClosed: false, rightUnbounded: true, labelA: '1', labelB: '∞' },
    'abs-dist': { title: 'Absolute Value as Distance: |x − 1| < 6', expr: '−5 < x < 7  (center 1, radius 6)', leftClosed: false, rightClosed: false, labelA: '−5', labelB: '7' },
  };

  const cur = specs[mode];

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#1D1D1F]">{cur.title}</h3>
          <p className="text-xs text-[#6E6E73]">{cur.expr}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([
            ['open', 'Open (a, b)'],
            ['closed', 'Closed [a, b]'],
            ['half-open', 'Half-open [a, b)'],
            ['unbounded', 'Ray [a, ∞)'],
            ['abs-dist', '|x − c| < r'],
          ] as [IntervalMode, string][]).map(([m, lbl]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                mode === m ? 'bg-[#1D1D1F] text-white' : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 440 120"
        className="w-full h-auto max-h-36 bg-[#FAF8F5] rounded-xl border border-[#E5E5EA]"
        role="img"
        aria-label={`Number line diagram for ${cur.title}`}
      >
        {/* Base number line */}
        <line x1={30} y1={60} x2={410} y2={60} stroke="#86868B" strokeWidth={2} />
        <polygon points="24,60 34,55 34,65" fill="#86868B" />
        <polygon points="416,60 406,55 406,65" fill="#86868B" />
        <text x={18} y={82} fontSize={11} fill="#6E6E73">−∞</text>
        <text x={404} y={82} fontSize={11} fill="#6E6E73">+∞</text>

        {/* Highlighted segment */}
        <line
          x1={130}
          y1={60}
          x2={cur.rightUnbounded ? 404 : 310}
          y2={60}
          stroke="#0071E3"
          strokeWidth={5}
        />

        {/* Center marker for abs-dist */}
        {mode === 'abs-dist' && (
          <>
            <line x1={220} y1={42} x2={220} y2={78} stroke="#059669" strokeDasharray="3 3" strokeWidth={1.5} />
            <text x={202} y={34} fontSize={11} fontWeight="bold" fill="#059669">center = 1</text>
            <text x={165} y={48} fontSize={10} fill="#0071E3">r = 6</text>
            <text x={255} y={48} fontSize={10} fill="#0071E3">r = 6</text>
          </>
        )}

        {/* Left endpoint */}
        <circle
          cx={130}
          cy={60}
          r={6}
          fill={cur.leftClosed ? '#0071E3' : 'white'}
          stroke="#0071E3"
          strokeWidth={2.5}
        />
        <text x={123} y={88} fontSize={12} fontWeight="bold" fill="#1D1D1F">{cur.labelA}</text>

        {/* Right endpoint (if bounded) */}
        {!cur.rightUnbounded && (
          <>
            <circle
              cx={310}
              cy={60}
              r={6}
              fill={cur.rightClosed ? '#0071E3' : 'white'}
              stroke="#0071E3"
              strokeWidth={2.5}
            />
            <text x={305} y={88} fontSize={12} fontWeight="bold" fill="#1D1D1F">{cur.labelB}</text>
          </>
        )}
      </svg>
    </div>
  );
}
