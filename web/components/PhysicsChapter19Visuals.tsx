'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { RotateCcw, Info, Compass, Sparkles, Zap, ShieldAlert, ArrowRightLeft, Play, Pause } from 'lucide-react';

/**
 * Interactive Coulomb's Law & Electrostatic Force Engine
 * Simulates two charges q1 and q2 with adjustable separation r and dielectric medium.
 * Dynamically computes Coulomb force magnitude, nature (attractive vs repulsive),
 * and renders Newton's third law force vectors.
 */
export function CoulombLawInteractiveEngine() {
  const [q1, setQ1] = useState<number>(+4); // μC (-10 to +10)
  const [q2, setQ2] = useState<number>(-6); // μC (-10 to +10)
  const [distCm, setDistCm] = useState<number>(6); // cm (2 to 20)
  const [isOscillating, setIsOscillating] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isOscillating) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth distance oscillation demonstrating inverse-square scaling
      const r = 6 + 3 * Math.sin(timeRef.current * 1.2);
      setDistCm(Math.round(r * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isOscillating]);
  const [medium, setMedium] = useState<'vacuum' | 'glass' | 'water'>('vacuum');

  const epsilonR = useMemo(() => {
    switch (medium) {
      case 'glass':
        return 5.0;
      case 'water':
        return 80.0;
      case 'vacuum':
      default:
        return 1.0;
    }
  }, [medium]);

  // Coulomb calculation
  // F = (k / eps_r) * |q1 * q2| / r^2
  // q in microcoulombs (10^-6 C), r in cm (10^-2 m)
  const k = 9.0e9;
  const q1C = q1 * 1e-6;
  const q2C = q2 * 1e-6;
  const rM = distCm * 1e-2;

  const isAttractive = (q1 > 0 && q2 < 0) || (q1 < 0 && q2 > 0);
  const isZero = q1 === 0 || q2 === 0;

  const forceN = isZero ? 0 : (k / epsilonR) * (Math.abs(q1C * q2C) / (rM * rM));

  // Visual coordinates for SVG
  const originY = 130;
  const centerX = 310;
  // Scale separation to fit SVG (6 cm -> 160 px separation)
  const pxSeparation = Math.min(360, Math.max(90, distCm * 20));
  const pos1X = centerX - pxSeparation / 2;
  const pos2X = centerX + pxSeparation / 2;

  // Arrow lengths proportional to log of force
  const arrowLen = isZero ? 0 : Math.min(75, Math.max(25, 20 + Math.log10(Math.max(1, forceN * 10)) * 14));

  return (
    <div className="my-8 rounded-2xl border border-sky-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-800">
            <Zap className="h-3.5 w-3.5" />
            Interactive Coulomb Force Engine
          </span>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Coulomb&apos;s Law & Vector Force Interaction
          </h3>
          <p className="text-sm text-slate-600">
            Adjust charge magnitudes, polarities, separation distance, and dielectric medium to observe electrostatic forces.
          </p>
        </div>
        <button
          onClick={() => setIsOscillating(!isOscillating)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors shadow-sm"
        >
          {isOscillating ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
          {isOscillating ? 'Pause Motion' : 'Play Motion'}
        </button>
        <button
          onClick={() => {
            setQ1(+4);
            setQ2(-6);
            setDistCm(6);
            setMedium('vacuum');
            setIsOscillating(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Preset
        </button>
      </div>

      {/* Control Sliders */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Charge 1 (q₁):</span>
            <span className={`font-mono font-bold ${q1 > 0 ? 'text-rose-600' : q1 < 0 ? 'text-sky-600' : 'text-slate-600'}`}>
              {q1 > 0 ? `+${q1}` : q1} μC
            </span>
          </div>
          <input
            type="range"
            min="-10"
            max="10"
            step="1"
            value={q1}
            onChange={(e) => setQ1(parseInt(e.target.value, 10))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>-10 μC</span>
            <span>0</span>
            <span>+10 μC</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Charge 2 (q₂):</span>
            <span className={`font-mono font-bold ${q2 > 0 ? 'text-rose-600' : q2 < 0 ? 'text-sky-600' : 'text-slate-600'}`}>
              {q2 > 0 ? `+${q2}` : q2} μC
            </span>
          </div>
          <input
            type="range"
            min="-10"
            max="10"
            step="1"
            value={q2}
            onChange={(e) => setQ2(parseInt(e.target.value, 10))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>-10 μC</span>
            <span>0</span>
            <span>+10 μC</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Separation (r):</span>
            <span className="font-mono text-sky-700 font-bold">{distCm} cm</span>
          </div>
          <input
            type="range"
            min="2"
            max="16"
            step="1"
            value={distCm}
            onChange={(e) => setDistCm(parseInt(e.target.value, 10))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>2 cm</span>
            <span>9 cm</span>
            <span>16 cm</span>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-slate-700 mb-1.5">Surrounding Medium:</div>
          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => setMedium('vacuum')}
              className={`py-1 px-1.5 rounded text-[11px] font-bold transition-all ${
                medium === 'vacuum' ? 'bg-sky-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              Air (εᵣ=1)
            </button>
            <button
              onClick={() => setMedium('glass')}
              className={`py-1 px-1.5 rounded text-[11px] font-bold transition-all ${
                medium === 'glass' ? 'bg-sky-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              Glass (εᵣ=5)
            </button>
            <button
              onClick={() => setMedium('water')}
              className={`py-1 px-1.5 rounded text-[11px] font-bold transition-all ${
                medium === 'water' ? 'bg-sky-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              Water (εᵣ=80)
            </button>
          </div>
        </div>
      </div>

      {/* Interactive SVG Display */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-sky-100 bg-gradient-to-b from-sky-50/40 via-white to-sky-50/40 p-3">
        <svg
          viewBox="0 0 620 250"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Coulomb Law Interactive Electrostatic Force Diagram"
        >
          <defs>
            <marker id="arrowAttr1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#0284c7" />
            </marker>
            <marker id="arrowAttr2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#0284c7" />
            </marker>
            <marker id="arrowRep1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
            </marker>
            <marker id="arrowRep2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#dc2626" />
            </marker>
          </defs>

          {/* Reference Axis */}
          <line x1="40" y1={originY} x2="580" y2={originY} stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4 4" />

          {/* Separation Dimension Line */}
          <line x1={pos1X} y1={originY + 55} x2={pos2X} y2={originY + 55} stroke="#64748b" strokeWidth="1.5" />
          <line x1={pos1X} y1={originY + 48} x2={pos1X} y2={originY + 62} stroke="#64748b" strokeWidth="1.5" />
          <line x1={pos2X} y1={originY + 48} x2={pos2X} y2={originY + 62} stroke="#64748b" strokeWidth="1.5" />
          <text x={centerX - 24} y={originY + 74} fill="#475569" fontSize="11" fontWeight="bold">
            r = {distCm} cm
          </text>

          {/* Charge Sphere 1 */}
          <circle
            cx={pos1X}
            cy={originY}
            r={18 + Math.min(10, Math.abs(q1))}
            fill={q1 > 0 ? '#fee2e2' : q1 < 0 ? '#e0f2fe' : '#f1f5f9'}
            stroke={q1 > 0 ? '#ef4444' : q1 < 0 ? '#0284c7' : '#94a3b8'}
            strokeWidth="2.5"
          />
          <text x={pos1X - 8} y={originY + 5} fill={q1 > 0 ? '#dc2626' : q1 < 0 ? '#0369a1' : '#64748b'} fontSize="13" fontWeight="bold">
            {q1 > 0 ? `+${q1}` : q1}
          </text>
          <text x={pos1X - 22} y={originY - 34} fill="#334155" fontSize="11" fontWeight="bold">
            Charge q₁
          </text>

          {/* Charge Sphere 2 */}
          <circle
            cx={pos2X}
            cy={originY}
            r={18 + Math.min(10, Math.abs(q2))}
            fill={q2 > 0 ? '#fee2e2' : q2 < 0 ? '#e0f2fe' : '#f1f5f9'}
            stroke={q2 > 0 ? '#ef4444' : q2 < 0 ? '#0284c7' : '#94a3b8'}
            strokeWidth="2.5"
          />
          <text x={pos2X - 8} y={originY + 5} fill={q2 > 0 ? '#dc2626' : q2 < 0 ? '#0369a1' : '#64748b'} fontSize="13" fontWeight="bold">
            {q2 > 0 ? `+${q2}` : q2}
          </text>
          <text x={pos2X - 22} y={originY - 34} fill="#334155" fontSize="11" fontWeight="bold">
            Charge q₂
          </text>

          {/* Force Vectors on Charge 1 & Charge 2 */}
          {!isZero && (
            <>
              {isAttractive ? (
                <>
                  {/* F12 on q1 towards q2 */}
                  <line
                    x1={pos1X + 26}
                    y1={originY}
                    x2={pos1X + 26 + arrowLen}
                    y2={originY}
                    stroke="#0284c7"
                    strokeWidth="3"
                    markerEnd="url(#arrowAttr1)"
                  />
                  <text x={pos1X + 30} y={originY - 10} fill="#0284c7" fontSize="10" fontWeight="bold">
                    F₁₂ (towards q₂)
                  </text>

                  {/* F21 on q2 towards q1 */}
                  <line
                    x1={pos2X - 26}
                    y1={originY}
                    x2={pos2X - 26 - arrowLen}
                    y2={originY}
                    stroke="#0284c7"
                    strokeWidth="3"
                    markerEnd="url(#arrowAttr2)"
                  />
                  <text x={pos2X - 85} y={originY - 10} fill="#0284c7" fontSize="10" fontWeight="bold">
                    F₂₁ (towards q₁)
                  </text>
                </>
              ) : (
                <>
                  {/* F12 on q1 away to left */}
                  <line
                    x1={pos1X - 26}
                    y1={originY}
                    x2={pos1X - 26 - arrowLen}
                    y2={originY}
                    stroke="#dc2626"
                    strokeWidth="3"
                    markerEnd="url(#arrowRep1)"
                  />
                  <text x={pos1X - 85} y={originY - 10} fill="#dc2626" fontSize="10" fontWeight="bold">
                    F₁₂ (Repulsive)
                  </text>

                  {/* F21 on q2 away to right */}
                  <line
                    x1={pos2X + 26}
                    y1={originY}
                    x2={pos2X + 26 + arrowLen}
                    y2={originY}
                    stroke="#dc2626"
                    strokeWidth="3"
                    markerEnd="url(#arrowRep2)"
                  />
                  <text x={pos2X + 30} y={originY - 10} fill="#dc2626" fontSize="10" fontWeight="bold">
                    F₂₁ (Repulsive)
                  </text>
                </>
              )}
            </>
          )}

          {/* Medium label */}
          <rect x="235" y="16" width="150" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" />
          <text x="247" y="31" fill="#475569" fontSize="10" fontWeight="bold">
            Medium: {medium.toUpperCase()} (εᵣ = {epsilonR})
          </text>
        </svg>
      </div>

      {/* Numerical Analysis Readouts */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="bg-sky-50 border border-sky-100 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-sky-700 uppercase tracking-wide">Force Magnitude</div>
          <div className="text-base font-bold text-sky-950 font-mono mt-0.5">
            {forceN > 1000 ? `${(forceN / 1000).toFixed(2)} kN` : `${forceN.toFixed(2)} N`}
          </div>
          <div className="text-[10px] text-sky-600">|F₁₂| = |F₂₁|</div>
        </div>

        <div className={`rounded-lg p-2.5 border ${isAttractive ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
          <div className={`text-[11px] font-medium uppercase tracking-wide ${isAttractive ? 'text-emerald-800' : 'text-rose-800'}`}>
            Interaction Nature
          </div>
          <div className={`text-base font-bold mt-0.5 ${isAttractive ? 'text-emerald-950' : 'text-rose-950'}`}>
            {isZero ? 'Zero Force' : isAttractive ? 'Attractive Force' : 'Repulsive Force'}
          </div>
          <div className={`text-[10px] ${isAttractive ? 'text-emerald-700' : 'text-rose-700'}`}>
            {isAttractive ? 'Opposite signs attract' : 'Like signs repel'}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-slate-700 uppercase tracking-wide">Medium Attenuation</div>
          <div className="text-base font-bold text-slate-900 font-mono mt-0.5">1 / {epsilonR}×</div>
          <div className="text-[10px] text-slate-500">F = F_vac / εᵣ</div>
        </div>

        <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-indigo-700 uppercase tracking-wide">Newton&apos;s 3rd Law</div>
          <div className="text-base font-bold text-indigo-950 font-mono mt-0.5">F⃗₁₂ = -F⃗₂₁</div>
          <div className="text-[10px] text-indigo-600">Action-reaction pair</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Vector SVG: Electric Field Line Patterns
 * Allows toggling between: Isolated Positive Charge, Isolated Negative Charge, Electric Dipole, and Two Like Charges.
 */
export function ElectricFieldLinesSimulationSVG() {
  const [pattern, setPattern] = useState<'dipole' | 'like' | 'positive' | 'negative'>('dipole');

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-sky-600" />
          <h4 className="text-sm font-bold text-slate-900">
            Electric Field Lines (Lines of Force) Topologies
          </h4>
        </div>

        {/* Pattern switcher tabs */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setPattern('dipole')}
            className={`px-2.5 py-1 text-xs rounded-lg font-bold transition ${
              pattern === 'dipole' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Electric Dipole (+ and -)
          </button>
          <button
            onClick={() => setPattern('like')}
            className={`px-2.5 py-1 text-xs rounded-lg font-bold transition ${
              pattern === 'like' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Two Like Charges (+ and +)
          </button>
          <button
            onClick={() => setPattern('positive')}
            className={`px-2.5 py-1 text-xs rounded-lg font-bold transition ${
              pattern === 'positive' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Single +Q
          </button>
          <button
            onClick={() => setPattern('negative')}
            className={`px-2.5 py-1 text-xs rounded-lg font-bold transition ${
              pattern === 'negative' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Single -Q
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 600 240"
          className="w-full h-auto min-w-[560px] select-none"
          aria-label="Electric Field Lines Diagram"
        >
          <defs>
            <marker id="efArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#0284c7" />
            </marker>
          </defs>

          {/* PATTERN 1: ELECTRIC DIPOLE */}
          {pattern === 'dipole' && (
            <g>
              {/* Central straight line from + to - */}
              <line x1="200" y1="120" x2="400" y2="120" stroke="#0284c7" strokeWidth="2" markerEnd="url(#efArrow)" />

              {/* Upper curved loop 1 */}
              <path d="M 200 120 C 230 40, 370 40, 400 120" fill="none" stroke="#0284c7" strokeWidth="1.8" />
              {/* Upper curved loop 2 */}
              <path d="M 200 120 C 250 80, 350 80, 400 120" fill="none" stroke="#0284c7" strokeWidth="1.8" />
              {/* Lower curved loop 1 */}
              <path d="M 200 120 C 250 160, 350 160, 400 120" fill="none" stroke="#0284c7" strokeWidth="1.8" />
              {/* Lower curved loop 2 */}
              <path d="M 200 120 C 230 200, 370 200, 400 120" fill="none" stroke="#0284c7" strokeWidth="1.8" />

              {/* Radiating lines from positive charge */}
              <line x1="200" y1="120" x2="80" y2="120" stroke="#0284c7" strokeWidth="1.8" markerEnd="url(#efArrow)" />
              <line x1="200" y1="120" x2="100" y2="50" stroke="#0284c7" strokeWidth="1.8" markerEnd="url(#efArrow)" />
              <line x1="200" y1="120" x2="100" y2="190" stroke="#0284c7" strokeWidth="1.8" markerEnd="url(#efArrow)" />

              {/* Inward lines to negative charge */}
              <line x1="520" y1="120" x2="400" y2="120" stroke="#0284c7" strokeWidth="1.8" />
              <line x1="500" y1="50" x2="400" y2="120" stroke="#0284c7" strokeWidth="1.8" />
              <line x1="500" y1="190" x2="400" y2="120" stroke="#0284c7" strokeWidth="1.8" />

              {/* Charge +Q at x=200 */}
              <circle cx="200" cy="120" r="16" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.5" />
              <text x="194" y="125" fill="#dc2626" fontSize="14" fontWeight="bold">+</text>
              <text x="190" y="152" fill="#dc2626" fontSize="10" fontWeight="bold">+q</text>

              {/* Charge -Q at x=400 */}
              <circle cx="400" cy="120" r="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
              <text x="396" y="124" fill="#0369a1" fontSize="16" fontWeight="bold">-</text>
              <text x="394" y="152" fill="#0369a1" fontSize="10" fontWeight="bold">-q</text>

              <text x="270" y="225" fill="#475569" fontSize="11" fontWeight="bold">
                Electric Dipole Field Lines
              </text>
            </g>
          )}

          {/* PATTERN 2: TWO LIKE CHARGES */}
          {pattern === 'like' && (
            <g>
              {/* Repelling lines bending away from vertical midline at x=300 */}
              <path d="M 200 120 C 270 120, 290 40, 290 10" fill="none" stroke="#ef4444" strokeWidth="1.8" />
              <path d="M 400 120 C 330 120, 310 40, 310 10" fill="none" stroke="#ef4444" strokeWidth="1.8" />

              <path d="M 200 120 C 270 120, 290 200, 290 230" fill="none" stroke="#ef4444" strokeWidth="1.8" />
              <path d="M 400 120 C 330 120, 310 200, 310 230" fill="none" stroke="#ef4444" strokeWidth="1.8" />

              {/* Outer radial lines */}
              <line x1="200" y1="120" x2="80" y2="120" stroke="#ef4444" strokeWidth="1.8" />
              <line x1="200" y1="120" x2="100" y2="50" stroke="#ef4444" strokeWidth="1.8" />
              <line x1="200" y1="120" x2="100" y2="190" stroke="#ef4444" strokeWidth="1.8" />

              <line x1="400" y1="120" x2="520" y2="120" stroke="#ef4444" strokeWidth="1.8" />
              <line x1="400" y1="120" x2="500" y2="50" stroke="#ef4444" strokeWidth="1.8" />
              <line x1="400" y1="120" x2="500" y2="190" stroke="#ef4444" strokeWidth="1.8" />

              {/* Neutral Point N at x=300, y=120 */}
              <circle cx="300" cy="120" r="4" fill="#64748b" />
              <text x="296" y="138" fill="#64748b" fontSize="11" fontWeight="bold">N</text>
              <text x="260" y="154" fill="#64748b" fontSize="9">Neutral Point (E = 0)</text>

              {/* Two +Q Charges */}
              <circle cx="200" cy="120" r="16" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.5" />
              <text x="194" y="125" fill="#dc2626" fontSize="14" fontWeight="bold">+</text>

              <circle cx="400" cy="120" r="16" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.5" />
              <text x="394" y="125" fill="#dc2626" fontSize="14" fontWeight="bold">+</text>

              <text x="240" y="225" fill="#475569" fontSize="11" fontWeight="bold">
                Like Charges: Mutual Repulsion with Central Neutral Point
              </text>
            </g>
          )}

          {/* PATTERN 3: SINGLE +Q */}
          {pattern === 'positive' && (
            <g>
              {/* Radial outward arrows */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 300 + Math.cos(rad) * 20;
                const y1 = 120 + Math.sin(rad) * 20;
                const x2 = 300 + Math.cos(rad) * 95;
                const y2 = 120 + Math.sin(rad) * 95;
                return (
                  <line
                    key={deg}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#ef4444"
                    strokeWidth="1.8"
                    markerEnd="url(#efArrow)"
                  />
                );
              })}
              <circle cx="300" cy="120" r="18" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.5" />
              <text x="294" y="125" fill="#dc2626" fontSize="16" fontWeight="bold">+</text>
              <text x="260" y="230" fill="#475569" fontSize="11" fontWeight="bold">
                Isolated Positive Charge: Radial Outward Field
              </text>
            </g>
          )}

          {/* PATTERN 4: SINGLE -Q */}
          {pattern === 'negative' && (
            <g>
              {/* Radial inward arrows */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 300 + Math.cos(rad) * 95;
                const y1 = 120 + Math.sin(rad) * 95;
                const x2 = 300 + Math.cos(rad) * 20;
                const y2 = 120 + Math.sin(rad) * 20;
                return (
                  <line
                    key={deg}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#0284c7"
                    strokeWidth="1.8"
                  />
                );
              })}
              <circle cx="300" cy="120" r="18" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
              <text x="296" y="125" fill="#0369a1" fontSize="18" fontWeight="bold">-</text>
              <text x="260" y="230" fill="#475569" fontSize="11" fontWeight="bold">
                Isolated Negative Charge: Radial Inward Field
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="mt-3 bg-sky-50/70 p-3 rounded-xl border border-sky-100 text-xs text-slate-700 leading-relaxed">
        <strong>Key Rule:</strong> Electric field lines can <em>never intersect</em>. If two lines intersected, the electric field vector would have two contradictory directions at the intersection point, which is physically impossible.
      </div>
    </div>
  );
}

/**
 * Vector SVG: Charging by Electrostatic Induction
 * 4 progressive steps showing: (1) Neutral insulated sphere, (2) Rod brought near (polarization),
 * (3) Earthing, and (4) Bound positive charge distributed uniformly.
 */
export function ChargingByInductionSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <ArrowRightLeft className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Four Stages of Charging a Metal Sphere Positively by Induction
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        Acquiring a permanent positive charge using a negatively charged rod without any physical contact.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Step 1 */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-center">
          <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wide">
            Stage 1: Neutral Sphere
          </span>
          <svg viewBox="0 0 140 120" className="w-full h-auto mt-2 select-none">
            {/* Stand */}
            <rect x="66" y="75" width="8" height="35" fill="#64748b" />
            <rect x="45" y="110" width="50" height="6" rx="2" fill="#475569" />
            {/* Sphere */}
            <circle cx="70" cy="45" r="30" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <text x="60" y="48" fill="#64748b" fontSize="10">+ - + -</text>
          </svg>
          <p className="text-[10px] text-slate-600 mt-1">Equal positive and negative charges uniformly mixed.</p>
        </div>

        {/* Step 2 */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-center">
          <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wide">
            Stage 2: Rod Approaches
          </span>
          <svg viewBox="0 0 140 120" className="w-full h-auto mt-2 select-none">
            {/* Negative rod */}
            <rect x="5" y="32" width="28" height="12" rx="3" fill="#0284c7" />
            <text x="8" y="42" fill="#ffffff" fontSize="9" fontWeight="bold">- - -</text>
            {/* Stand */}
            <rect x="76" y="75" width="8" height="35" fill="#64748b" />
            <rect x="55" y="110" width="50" height="6" rx="2" fill="#475569" />
            {/* Sphere with polarized charges */}
            <circle cx="80" cy="45" r="30" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <text x="56" y="48" fill="#dc2626" fontSize="11" fontWeight="bold">+ +</text>
            <text x="92" y="48" fill="#0369a1" fontSize="11" fontWeight="bold">- -</text>
          </svg>
          <p className="text-[10px] text-slate-600 mt-1">Electrons repelled to far side; bound positive charge near rod.</p>
        </div>

        {/* Step 3 */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-center">
          <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wide">
            Stage 3: Earthing (Grounding)
          </span>
          <svg viewBox="0 0 140 120" className="w-full h-auto mt-2 select-none">
            {/* Negative rod */}
            <rect x="5" y="32" width="28" height="12" rx="3" fill="#0284c7" />
            <text x="8" y="42" fill="#ffffff" fontSize="9" fontWeight="bold">- - -</text>
            {/* Stand */}
            <rect x="76" y="75" width="8" height="35" fill="#64748b" />
            <rect x="55" y="110" width="50" height="6" rx="2" fill="#475569" />
            {/* Sphere */}
            <circle cx="80" cy="45" r="30" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <text x="56" y="48" fill="#dc2626" fontSize="11" fontWeight="bold">+ +</text>
            {/* Ground wire */}
            <line x1="110" y1="45" x2="135" y2="45" stroke="#059669" strokeWidth="1.5" />
            <line x1="135" y1="45" x2="135" y2="80" stroke="#059669" strokeWidth="1.5" />
            <line x1="128" y1="80" x2="142" y2="80" stroke="#059669" strokeWidth="2" />
            <line x1="131" y1="84" x2="139" y2="84" stroke="#059669" strokeWidth="1.5" />
            <line x1="133" y1="88" x2="137" y2="88" stroke="#059669" strokeWidth="1" />
          </svg>
          <p className="text-[10px] text-slate-600 mt-1">Electrons escape into ground; bound positive charge is held.</p>
        </div>

        {/* Step 4 */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-center">
          <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wide">
            Stage 4: Permanent Charge
          </span>
          <svg viewBox="0 0 140 120" className="w-full h-auto mt-2 select-none">
            {/* Stand */}
            <rect x="66" y="75" width="8" height="35" fill="#64748b" />
            <rect x="45" y="110" width="50" height="6" rx="2" fill="#475569" />
            {/* Sphere with uniform positive charge */}
            <circle cx="70" cy="45" r="30" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
            <text x="52" y="38" fill="#dc2626" fontSize="11" fontWeight="bold">+</text>
            <text x="78" y="38" fill="#dc2626" fontSize="11" fontWeight="bold">+</text>
            <text x="65" y="58" fill="#dc2626" fontSize="11" fontWeight="bold">+</text>
          </svg>
          <p className="text-[10px] text-slate-600 mt-1">Earth wire and rod removed; positive charge spreads uniformly.</p>
        </div>
      </div>
    </div>
  );
}
