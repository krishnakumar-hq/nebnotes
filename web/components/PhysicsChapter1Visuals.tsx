'use client';

import React, { useState } from 'react';
import { Target, CheckCircle2, AlertCircle, RefreshCw, Layers, Scale, Sparkles } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

/**
 * 1. PHYSICAL QUANTITY & MEASUREMENT VISUAL (Q = n × u)
 * Illustrates how a physical quantity is composed of a numerical value and a unit standard.
 * Interactive unit switch shows n ∝ 1/u (smaller unit -> larger numerical magnitude).
 */
export function PhysicalQuantityVisual() {
  const [selectedUnit, setSelectedUnit] = useState<'m' | 'cm' | 'mm'>('m');

  const unitData = {
    m: { n: 1.4, u: 'metre (m)', desc: 'Standard SI base unit of length' },
    cm: { n: 140, u: 'centimetre (cm)', desc: 'CGS unit (10⁻² m)' },
    mm: { n: 1400, u: 'millimetre (mm)', desc: 'Engineering unit (10⁻³ m)' },
  };

  const current = unitData[selectedUnit];

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Measurement Principle</span>
          <h4 className="text-base font-bold text-slate-900">Physical Quantity Relation: Q = n × u</h4>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg bg-sky-50 p-1">
          {(['m', 'cm', 'mm'] as const).map((unit) => (
            <button
              key={unit}
              onClick={() => setSelectedUnit(unit)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                selectedUnit === unit
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-sky-100/60'
              }`}
            >
              {unit}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid items-center gap-6 md:grid-cols-2">
        {/* Animated Visual Scale */}
        <div className="relative flex flex-col items-center justify-center rounded-xl bg-gradient-to-b from-sky-50/70 to-white p-6 border border-sky-100/80">
          <svg viewBox="0 0 320 220" className="w-full max-w-[300px] select-none" aria-label="Measurement Scale Illustration">
            {/* Person silhouette / Height representation */}
            <g transform="translate(45, 20)">
              {/* Head */}
              <circle cx="40" cy="30" r="18" fill="#0284c7" opacity="0.85" />
              {/* Body */}
              <rect x="26" y="52" width="28" height="70" rx="8" fill="#0284c7" opacity="0.8" />
              {/* Legs */}
              <line x1="33" y1="122" x2="33" y2="180" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
              <line x1="47" y1="122" x2="47" y2="180" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
              {/* Ground */}
              <line x1="5" y1="184" x2="75" y2="184" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Measurement bracket */}
            <g transform="translate(130, 20)">
              <line x1="10" y1="12" x2="30" y2="12" stroke="#0369a1" strokeWidth="2" />
              <line x1="10" y1="184" x2="30" y2="184" stroke="#0369a1" strokeWidth="2" />
              <line x1="20" y1="12" x2="20" y2="184" stroke="#0369a1" strokeWidth="2.5" strokeDasharray="4 3" />

              {/* Dynamic Measurement Label Badge */}
              <rect x="25" y="80" width="135" height="42" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="2" filter="drop-shadow(0 2px 4px rgba(2,132,199,0.15))" />
              <text x="92" y="98" textAnchor="middle" fill="#0369a1" fontSize="13" fontWeight="bold">
                Height = {current.n} {selectedUnit}
              </text>
              <text x="92" y="113" textAnchor="middle" fill="#64748b" fontSize="10">
                n = {current.n}, u = {selectedUnit}
              </text>
            </g>
          </svg>
        </div>

        {/* Explanation and Invariance Law */}
        <div className="space-y-3 text-sm text-slate-600">
          <div className="rounded-xl border border-sky-200/70 bg-sky-50/60 p-4">
            <p className="font-semibold text-sky-950">
              The Fundamental Invariance Law of Measurement:
            </p>
            <p className="mt-1 text-xs leading-relaxed text-sky-900">
              For any fixed physical quantity, its magnitude is constant regardless of the unit chosen:
            </p>
            <div className="mt-2 text-center font-mono text-sm font-bold text-sky-800 bg-white py-1.5 px-3 rounded-lg border border-sky-200">
              Q = n₁ × u₁ = n₂ × u₂ = constant
            </div>
          </div>

          <ul className="space-y-2 text-xs leading-5">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-sky-500 shrink-0" />
              <span><strong>Numerical value (n):</strong> The count of how many standard units are contained. Here n = {current.n}.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-teal-500 shrink-0" />
              <span><strong>Unit (u):</strong> The chosen reference standard ({current.u}).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500 shrink-0" />
              <span><strong>Inverse Relation:</strong> As unit size decreases (m → cm → mm), the numerical value increases proportionally (1.4 → 140 → 1400), ensuring Q remains identical.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. ACCURACY VS PRECISION INTERACTIVE DARTBOARD (Activity 1.1 & Fig 1.5)
 * 4 interactive target representations with simulated darts and clear pedagogical takeaways.
 */
export function AccuracyPrecisionVisual() {
  const [activeTab, setActiveTab] = useState<'both' | 'precise_only' | 'accurate_only' | 'neither'>('both');

  const scenarios = {
    both: {
      title: 'High Accuracy & High Precision',
      subtitle: 'Target (d): Tightly clustered at the center bullseye',
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      darts: [
        { cx: 100, cy: 98 },
        { cx: 102, cy: 102 },
        { cx: 98, cy: 101 },
        { cx: 101, cy: 99 },
        { cx: 99, cy: 100 },
      ],
      desc: 'All measurements are consistent with each other (high precision) and their mean coincides with the true value / bullseye (high accuracy). Ideal measurement.',
      realLife: 'Using a calibrated digital balance: 10.01 kg, 10.00 kg, 9.99 kg for a 10.00 kg standard.',
    },
    precise_only: {
      title: 'Low Accuracy & High Precision',
      subtitle: 'Target (b): Tightly clustered, but shifted off-centre',
      color: 'text-amber-700 bg-amber-50 border-amber-200',
      darts: [
        { cx: 145, cy: 60 },
        { cx: 147, cy: 62 },
        { cx: 144, cy: 58 },
        { cx: 148, cy: 60 },
        { cx: 146, cy: 63 },
      ],
      desc: 'The shots are tightly repeatable (high precision), but biased away from the true centre by a systematic error (zero error or faulty calibration).',
      realLife: 'A scale with a +2.5 kg zero error: reads 12.5 kg, 12.6 kg, 12.4 kg for a 10 kg mass.',
    },
    accurate_only: {
      title: 'High Accuracy & Low Precision',
      subtitle: 'Target (c): Scattered symmetrically around the bullseye',
      color: 'text-sky-700 bg-sky-50 border-sky-200',
      darts: [
        { cx: 70, cy: 100 },
        { cx: 130, cy: 100 },
        { cx: 100, cy: 70 },
        { cx: 100, cy: 130 },
        { cx: 115, cy: 115 },
      ],
      desc: 'The measurements are widely dispersed (low precision / large random error), but their calculated average lies close to the true value (high accuracy).',
      realLife: 'Using a coarse ruler with parallax: 9.8 kg, 10.2 kg, 10.4 kg, 9.6 kg (average is ~10 kg).',
    },
    neither: {
      title: 'Low Accuracy & Low Precision',
      subtitle: 'Target (a): Widely scattered away from the bullseye',
      color: 'text-rose-700 bg-rose-50 border-rose-200',
      darts: [
        { cx: 40, cy: 50 },
        { cx: 160, cy: 40 },
        { cx: 140, cy: 155 },
        { cx: 50, cy: 140 },
        { cx: 150, cy: 120 },
      ],
      desc: 'Neither repeatable nor close to the true target. Characterized by severe systematic errors combined with massive random fluctuation.',
      realLife: 'An uncalibrated, erratic instrument operated by an untrained observer.',
    },
  };

  const current = scenarios[activeTab];

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Textbook Activity 1.1</span>
          <h4 className="text-base font-bold text-slate-900">Accuracy vs. Precision (Dartboard Model)</h4>
        </div>
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setActiveTab('both')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
              activeTab === 'both' ? 'bg-emerald-700 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Accurate & Precise
          </button>
          <button
            onClick={() => setActiveTab('precise_only')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
              activeTab === 'precise_only' ? 'bg-amber-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Precise Only
          </button>
          <button
            onClick={() => setActiveTab('accurate_only')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
              activeTab === 'accurate_only' ? 'bg-sky-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Accurate Only
          </button>
          <button
            onClick={() => setActiveTab('neither')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
              activeTab === 'neither' ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Neither
          </button>
        </div>
      </div>

      <div className="mt-5 grid items-center gap-6 md:grid-cols-[220px_1fr]">
        {/* Dartboard SVG */}
        <div className="flex justify-center">
          <svg viewBox="0 0 200 200" className="h-48 w-48 select-none" aria-label="Interactive Dartboard">
            {/* Outer rings */}
            <circle cx="100" cy="100" r="90" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="100" cy="100" r="70" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="100" cy="100" r="50" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
            <circle cx="100" cy="100" r="30" fill="#fed7aa" stroke="#f97316" strokeWidth="2" />
            {/* Bullseye */}
            <circle cx="100" cy="100" r="14" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <circle cx="100" cy="100" r="4" fill="#ffffff" />

            {/* Crosshairs */}
            <line x1="100" y1="10" x2="100" y2="190" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
            <line x1="10" y1="100" x2="190" y2="100" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

            {/* Darts */}
            {current.darts.map((dart, idx) => (
              <g key={idx} className="transition-all duration-300">
                <circle cx={dart.cx} cy={dart.cy} r="5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx={dart.cx} cy={dart.cy} r="2" fill="#0c4a6e" />
              </g>
            ))}
          </svg>
        </div>

        {/* Narrative Box */}
        <div className="space-y-3">
          <div className={`rounded-xl border p-4 ${current.color}`}>
            <h5 className="font-bold">{current.title}</h5>
            <p className="mt-0.5 text-xs opacity-90">{current.subtitle}</p>
            <p className="mt-2 text-xs leading-relaxed">{current.desc}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
            <span className="font-bold text-slate-900">Textbook Real-Life Analogy: </span>
            {current.realLife}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. INTERACTIVE SIGNIFICANT FIGURES RULE DEMONSTRATOR
 * Allows students to test live numbers and see the breakdown of significant digits.
 */
export function SignificantFiguresVisual() {
  const [testNumber, setTestNumber] = useState('0.0050');

  const presets = [
    { num: '0.0050', label: 'Q10 from exercise (2 sig figs)' },
    { num: '21.48', label: 'Non-zero rule (4 sig figs)' },
    { num: '15.0041', label: 'Sandwiched zeros (6 sig figs)' },
    { num: '9800', label: 'Trailing whole zeros (2 sig figs)' },
    { num: '5.00', label: 'Trailing decimal zeros (3 sig figs)' },
    { num: '0.07086', label: 'Q9 least sig figs (4 sig figs)' },
  ];

  // Simple significant figure analyzer for demonstration
  const analyzeSigFigs = (str: string) => {
    const trimmed = str.trim();
    if (!trimmed || isNaN(Number(trimmed))) {
      return { count: 0, reason: 'Invalid number' };
    }

    // Purely numerical without scientific notation
    if (trimmed.includes('e') || trimmed.includes('E')) {
      const mantissa = trimmed.split(/[eE]/)[0];
      return analyzeSigFigs(mantissa);
    }

    if (trimmed.includes('.')) {
      const [intPart, decPart] = trimmed.split('.');
      const cleanInt = intPart.replace(/^0+/, ''); // strip leading zeros in int
      if (cleanInt.length > 0) {
        // e.g. 15.0041 -> all digits from first non-zero are sig
        const total = cleanInt.length + decPart.length;
        return { count: total, reason: 'Contains decimal with non-zero integer part: all digits after first non-zero are significant.' };
      } else {
        // e.g. 0.0050 -> leading zeros after dot are NOT sig, non-zero and trailing decimal zeros ARE sig
        const firstNonZero = decPart.search(/[1-9]/);
        if (firstNonZero === -1) {
          return { count: decPart.length, reason: 'All trailing zeros after decimal point are significant.' };
        }
        const sigPart = decPart.slice(firstNonZero);
        return {
          count: sigPart.length,
          reason: `Leading zeros (0.${decPart.slice(0, firstNonZero)}) only locate decimal point. Non-zero digit and trailing zeros (${sigPart}) are significant.`,
        };
      }
    } else {
      // Whole number, e.g. 9800
      const strippedLeading = trimmed.replace(/^0+/, '');
      const trailingZerosMatch = strippedLeading.match(/0+$/);
      const trailingCount = trailingZerosMatch ? trailingZerosMatch[0].length : 0;
      const count = strippedLeading.length - trailingCount;
      return {
        count: Math.max(1, count),
        reason: 'Trailing zeros without a decimal point are not significant.',
      };
    }
  };

  const analysis = analyzeSigFigs(testNumber);

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Interactive Inspector</span>
        <h4 className="text-base font-bold text-slate-900">Significant Figures Rule Visualizer</h4>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <span className="text-xs font-semibold text-slate-500 py-1">Quick textbook presets:</span>
        {presets.map((p) => (
          <button
            key={p.num}
            onClick={() => setTestNumber(p.num)}
            className={`rounded-lg px-2.5 py-1 text-xs font-mono font-medium transition-all ${
              testNumber === p.num
                ? 'bg-sky-700 text-white'
                : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
            }`}
          >
            {p.num}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto]">
        <div className="relative">
          <label htmlFor="sig-fig-input" className="block text-xs font-semibold text-slate-700 mb-1">
            Test any number:
          </label>
          <input
            id="sig-fig-input"
            type="text"
            value={testNumber}
            onChange={(e) => setTestNumber(e.target.value)}
            className="w-full rounded-xl border border-sky-200 bg-sky-50/40 px-4 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
            placeholder="Type e.g. 0.0050 or 15.0041"
          />
        </div>

        <div className="flex items-end">
          <div className="flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 px-5 py-2.5 text-teal-950">
            <Sparkles className="h-5 w-5 text-teal-600" />
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">Result</p>
              <p className="text-lg font-extrabold">{analysis.count} Significant Figures</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs leading-5 text-slate-700">
        <strong className="text-slate-900">Pedagogical Rule Applied:</strong> {analysis.reason}
      </div>
    </div>
  );
}

/**
 * 4. PRINCIPLE OF HOMOGENEITY & DIMENSIONAL BALANCE
 * Visual balance scale demonstrating how [L] = [L] + [L] for s = ut + 1/2 at^2.
 */
export function PrincipleOfHomogeneityVisual() {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Core Mechanical Axiom</span>
        <h4 className="text-base font-bold text-slate-900">Dimensional Balance: Principle of Homogeneity</h4>
      </div>

      <div className="mt-5 grid items-center gap-6 md:grid-cols-2">
        {/* Animated Balance SVG */}
        <div className="flex justify-center rounded-xl bg-gradient-to-b from-sky-50/60 to-white p-4 border border-sky-100">
          <svg viewBox="0 0 340 200" className="w-full max-w-[320px] select-none" aria-label="Dimensional Balance Scale">
            {/* Stand Base */}
            <path d="M140 185 L200 185 L185 160 L155 160 Z" fill="#475569" />
            {/* Vertical column */}
            <rect x="166" y="50" width="8" height="115" rx="3" fill="#64748b" />
            <circle cx="170" cy="50" r="9" fill="#0284c7" />

            {/* Balanced horizontal beam */}
            <line x1="40" y1="50" x2="300" y2="50" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />

            {/* Left hanger (LHS) */}
            <line x1="55" y1="50" x2="35" y2="105" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="55" y1="50" x2="75" y2="105" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M25 105 Q55 120 85 105 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />

            {/* Left Pan Content */}
            <rect x="37" y="75" width="36" height="26" rx="4" fill="#0284c7" />
            <text x="55" y="93" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
              [L]
            </text>
            <text x="55" y="132" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="bold">
              LHS: s
            </text>

            {/* Right hanger (RHS) */}
            <line x1="285" y1="50" x2="265" y2="105" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="285" y1="50" x2="305" y2="105" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M255 105 Q285 120 315 105 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />

            {/* Right Pan Content (ut and 1/2 at^2) */}
            <rect x="260" y="75" width="23" height="26" rx="3" fill="#0284c7" />
            <text x="271.5" y="93" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              [L]
            </text>
            <rect x="287" y="75" width="23" height="26" rx="3" fill="#0284c7" />
            <text x="298.5" y="93" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              [L]
            </text>

            <text x="285" y="132" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="bold">
              RHS: ut + ½at²
            </text>
          </svg>
        </div>

        {/* Narrative & Equation Step */}
        <div className="space-y-3 text-xs leading-5 text-slate-700">
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5">
            <p className="font-bold text-sky-950">Equation: s = ut + ½ at²</p>
            <p className="mt-1 text-slate-700">Checking term-by-term consistency:</p>
            <div className="mt-2 space-y-1 font-mono text-[11px] text-sky-900 bg-white p-2.5 rounded-lg border border-sky-200">
              <div>[s] = [L]</div>
              <div>[ut] = [LT⁻¹] · [T] = [L]</div>
              <div>[½at²] = [1] · [LT⁻²] · [T²] = [L]</div>
              <div className="pt-1 font-bold text-emerald-700 border-t border-slate-100">
                [L] = [L] + [L] = [L]  ✓ Dimensionally Correct
              </div>
            </div>
          </div>

          <p>
            <strong>Physical Meaning:</strong> Just as 5 kg + 2 kg = 7 kg (mass remains mass), in dimensional analysis:
            <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-bold text-slate-900">[L] + [L] = [L]</code>.
            The scale remains perfectly balanced because each individual additive term possesses the exact same dimension of length.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * 5. MEASUREMENT DISTRIBUTION CURVES (RECREATION OF TEXTBOOK QUESTION 11)
 * Faithful SVG recreation of Curves A, B, C, D from Question 11 of the textbook.
 */
export function MeasurementDistributionVisual() {
  const [selectedCurve, setSelectedCurve] = useState<'A' | 'B' | 'C' | 'D'>('A');

  const curveInfo = {
    A: {
      label: 'Curve A (Correct Option)',
      badge: 'Accurate and Precise',
      badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      explanation: 'The curve is tall and narrow (very small standard deviation = high precision), and its mean peak lies directly on the True Value line (zero systematic error = high accuracy).',
    },
    B: {
      label: 'Curve B',
      badge: 'Precise, but Inaccurate',
      badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
      explanation: 'The curve is tall and narrow (high precision / repeatable), but its mean is shifted to the right of the True Value line (systematic bias / zero error = low accuracy).',
    },
    C: {
      label: 'Curve C',
      badge: 'Accurate, but Imprecise',
      badgeClass: 'bg-sky-100 text-sky-900 border-sky-300',
      explanation: 'The distribution is centred on the True Value (mean = true value, hence accurate), but the curve is very broad and flat (large random spread = low precision).',
    },
    D: {
      label: 'Curve D',
      badge: 'Neither Accurate nor Precise',
      badgeClass: 'bg-rose-100 text-rose-900 border-rose-300',
      explanation: 'The curve is broad and flat (low precision) and its mean is offset from the True Value (low accuracy). Poor experimental quality.',
    },
  };

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Question 11 Source Diagram</span>
          <h4 className="text-base font-bold text-slate-900">Measurement Data Distribution Curves</h4>
        </div>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-900">
          Textbook Exercise Q11
        </span>
      </div>

      {/* Grid of 4 Distribution Graphs */}
      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {(['A', 'B', 'C', 'D'] as const).map((letter) => {
          const isSelected = selectedCurve === letter;
          return (
            <div
              key={letter}
              onClick={() => setSelectedCurve(letter)}
              className={`cursor-pointer rounded-xl border p-3 transition-all ${
                isSelected
                  ? 'border-sky-500 bg-sky-50/50 shadow-md ring-2 ring-sky-400/40'
                  : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-slate-900 text-sm">Figure {letter}</span>
                {letter === 'A' && (
                  <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                    Answer
                  </span>
                )}
              </div>

              {/* Curve Drawing */}
              <div className="mt-2 flex justify-center">
                <svg viewBox="0 0 160 120" className="w-full max-w-[140px] select-none" aria-label={`Distribution Curve ${letter}`}>
                  {/* Axis */}
                  <line x1="10" y1="100" x2="150" y2="100" stroke="#64748b" strokeWidth="1.5" />
                  <polygon points="150,97 156,100 150,103" fill="#64748b" />

                  {/* True Value Reference (x = 80) */}
                  <line x1="80" y1="20" x2="80" y2="105" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="80" y="115" textAnchor="middle" fill="#ef4444" fontSize="8" fontWeight="bold">
                    True Value
                  </text>

                  {/* Curves */}
                  {letter === 'A' && (
                    <>
                      {/* Mean line at 80 */}
                      <line x1="80" y1="15" x2="80" y2="100" stroke="#0284c7" strokeWidth="1.5" />
                      <text x="80" y="12" textAnchor="middle" fill="#0284c7" fontSize="8" fontWeight="bold">Mean</text>
                      {/* Sharp bell curve centered at 80 */}
                      <path d="M 30 100 Q 75 100 80 20 Q 85 100 130 100" fill="none" stroke="#0284c7" strokeWidth="2.5" />
                    </>
                  )}

                  {letter === 'B' && (
                    <>
                      {/* Mean line shifted right to 110 */}
                      <line x1="110" y1="15" x2="110" y2="100" stroke="#0284c7" strokeWidth="1.5" />
                      <text x="110" y="12" textAnchor="middle" fill="#0284c7" fontSize="8" fontWeight="bold">Mean</text>
                      {/* Sharp bell curve centered at 110 */}
                      <path d="M 60 100 Q 105 100 110 20 Q 115 100 150 100" fill="none" stroke="#0284c7" strokeWidth="2.5" />
                    </>
                  )}

                  {letter === 'C' && (
                    <>
                      {/* Mean line at 80 */}
                      <line x1="80" y1="35" x2="80" y2="100" stroke="#0284c7" strokeWidth="1.5" />
                      <text x="80" y="32" textAnchor="middle" fill="#0284c7" fontSize="8" fontWeight="bold">Mean</text>
                      {/* Broad bell curve centered at 80 */}
                      <path d="M 20 100 Q 60 95 80 40 Q 100 95 140 100" fill="none" stroke="#0284c7" strokeWidth="2.5" />
                    </>
                  )}

                  {letter === 'D' && (
                    <>
                      {/* Mean line shifted right to 105 */}
                      <line x1="105" y1="35" x2="105" y2="100" stroke="#0284c7" strokeWidth="1.5" />
                      <text x="105" y="32" textAnchor="middle" fill="#0284c7" fontSize="8" fontWeight="bold">Mean</text>
                      {/* Broad bell curve centered at 105 */}
                      <path d="M 45 100 Q 85 95 105 40 Q 125 95 155 100" fill="none" stroke="#0284c7" strokeWidth="2.5" />
                    </>
                  )}
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Curve Inspection Details */}
      <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="font-bold text-slate-900 text-sm">{curveInfo[selectedCurve].label}</h5>
          <span className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${curveInfo[selectedCurve].badgeClass}`}>
            {curveInfo[selectedCurve].badge}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-700">
          {curveInfo[selectedCurve].explanation}
        </p>
      </div>
    </div>
  );
}

/**
 * 6. SIMPLE PENDULUM DIMENSIONAL DERIVATION VISUAL
 * Visualizing T = 2π √(l/g) and the mass-independence proof.
 */
export function SimplePendulumVisual() {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Worked Derivation Visual</span>
        <h4 className="text-base font-bold text-slate-900">Simple Pendulum Dimensional Analysis</h4>
      </div>

      <div className="mt-5 grid items-center gap-6 md:grid-cols-[180px_1fr]">
        <div className="flex justify-center">
          <svg viewBox="0 0 180 200" className="h-44 w-44 select-none" aria-label="Simple Pendulum Illustration">
            {/* Rigid Support */}
            <line x1="40" y1="20" x2="140" y2="20" stroke="#334155" strokeWidth="4" />
            <line x1="50" y1="12" x2="42" y2="20" stroke="#64748b" strokeWidth="2" />
            <line x1="70" y1="12" x2="62" y2="20" stroke="#64748b" strokeWidth="2" />
            <line x1="90" y1="12" x2="82" y2="20" stroke="#64748b" strokeWidth="2" />
            <line x1="110" y1="12" x2="102" y2="20" stroke="#64748b" strokeWidth="2" />
            <line x1="130" y1="12" x2="122" y2="20" stroke="#64748b" strokeWidth="2" />

            {/* Pivot */}
            <circle cx="90" cy="20" r="4" fill="#0284c7" />

            {/* Vertical dotted equilibrium line */}
            <line x1="90" y1="20" x2="90" y2="160" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />

            {/* Inclinced string */}
            <line x1="90" y1="20" x2="135" y2="140" stroke="#0284c7" strokeWidth="2" />
            <text x="120" y="75" fill="#0369a1" fontSize="11" fontWeight="bold">l</text>

            {/* Pendulum Bob */}
            <circle cx="135" cy="140" r="14" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            <text x="135" y="144" textAnchor="middle" fill="#0c4a6e" fontSize="10" fontWeight="bold">m</text>

            {/* Gravity vector */}
            <line x1="135" y1="154" x2="135" y2="185" stroke="#ef4444" strokeWidth="2" />
            <polygon points="135,190 131,183 139,183" fill="#ef4444" />
            <text x="145" y="175" fill="#ef4444" fontSize="10" fontWeight="bold">g</text>

            {/* Angle θ arc */}
            <path d="M 90 60 A 40 40 0 0 1 106 56" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <text x="102" y="70" fill="#475569" fontSize="9">θ</text>
          </svg>
        </div>

        <div className="space-y-2 text-xs leading-5 text-slate-700">
          <p className="font-bold text-slate-900">
            Why is the time period independent of mass?
          </p>
          <p>
            <MathRenderer content="When assuming $T \\propto m^a l^b g^c$, equating dimensional exponents forces:" />
          </p>
          <div className="rounded-lg bg-sky-50 p-2.5 font-mono text-[11px] text-sky-900 border border-sky-200">
            <div>For mass [M]: <MathRenderer content="$a = 0$" /></div>
            <div>For length [L]: <MathRenderer content="$b = +1/2$" /></div>
            <div>For gravity [T]: <MathRenderer content="$c = -1/2$" /></div>
          </div>
          <p>
            <MathRenderer content="Because the exponent of mass is rigorously $a = 0$, the mass drops out entirely, yielding the celebrated formula $T = 2\\pi \\sqrt{l/g}$. A heavy lead bob and a light wooden bob of identical length swing with the exact same time period!" />
          </p>
        </div>
      </div>
    </div>
  );
}
