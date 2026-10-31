'use client';

import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Info } from 'lucide-react';

/**
 * Interactive Hooke's Law Spring & Wire Deformation Animation
 * Purpose: Demonstrates extension under varying load, elastic limit threshold,
 * and real-time calculation of force, extension, and stored potential energy.
 */
export function HookesLawSpringAnimation() {
  const [loadKg, setLoadKg] = useState<number>(4);
  const [isOscillating, setIsOscillating] = useState<boolean>(true);
  const [oscillationOffset, setOscillationOffset] = useState<number>(0);
  const animRef = React.useRef<number | null>(null);
  const timeRef = React.useRef<number>(0);

  const k = 200; // N/m spring constant
  const g = 9.8;
  const forceN = loadKg * g;
  const extensionM = forceN / k;
  const extensionCm = extensionM * 100;
  const storedEnergyJ = 0.5 * k * Math.pow(extensionM, 2);

  React.useEffect(() => {
    if (!isOscillating) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      setOscillationOffset(0);
      return;
    }
    const omega = Math.sqrt(200 / Math.max(0.5, loadKg));
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Damped harmonic oscillation offset in pixels
      const offset = 18 * Math.sin(omega * timeRef.current);
      setOscillationOffset(offset);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isOscillating, loadKg]);

  // Pixel scaling: 1 cm extension = 3 pixels
  const baseSpringLength = 120;
  const currentSpringHeight = baseSpringLength + extensionCm * 3 + oscillationOffset;
  const maxSafeLoadKg = 10;
  const isOverload = loadKg > maxSafeLoadKg;

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Interactive Dynamic Simulation
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Hooke’s Law: Spring Extension & Elastic Energy
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOscillating(!isOscillating)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isOscillating ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}
            {isOscillating ? 'Pause Motion' : 'Play Motion'}
          </button>
          <button
            onClick={() => { setLoadKg(4); setIsOscillating(true); }}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Mechanical Spring Visualization */}
        <div className="lg:col-span-6 flex justify-center bg-slate-900/5 rounded-xl p-4 border border-slate-200/60 min-h-[300px]">
          <svg viewBox="0 0 280 320" className="w-full max-w-[280px] h-[300px]">
            {/* Rigid Ceiling Support */}
            <rect x="40" y="15" width="200" height="12" rx="3" fill="#334155" />
            {/* Hatch marks on support */}
            {[50, 70, 90, 110, 130, 150, 170, 190, 210, 230].map((x) => (
              <line key={x} x1={x} y1="15" x2={x + 8} y2="6" stroke="#94a3b8" strokeWidth="2" />
            ))}

            {/* Fixed hook */}
            <circle cx="140" cy="27" r="4" fill="#0284c7" />

            {/* Elastic Coil Spring */}
            {(() => {
              const coils = 10;
              const topY = 32;
              const bottomY = topY + currentSpringHeight;
              const coilSpan = (bottomY - topY) / coils;
              let pathData = `M 140 ${topY} `;
              for (let i = 0; i < coils; i++) {
                const y1 = topY + i * coilSpan + coilSpan * 0.25;
                const y2 = topY + i * coilSpan + coilSpan * 0.75;
                const nextY = topY + (i + 1) * coilSpan;
                pathData += `C 170 ${y1}, 110 ${y2}, 140 ${nextY} `;
              }
              return (
                <path
                  d={pathData}
                  fill="none"
                  stroke={isOverload ? '#ef4444' : '#0284c7'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })()}

            {/* Suspended Load Block */}
            <g transform={`translate(140, ${32 + currentSpringHeight})`}>
              {/* Connection ring */}
              <circle cx="0" cy="4" r="4" fill="#64748b" />
              {/* Load weight */}
              <rect
                x="-36"
                y="8"
                width="72"
                height={26 + loadKg * 2.5}
                rx="6"
                fill={isOverload ? '#f87171' : '#0369a1'}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <text
                x="0"
                y={24 + loadKg * 1.2}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="12"
                fontWeight="bold"
              >
                {loadKg.toFixed(1)} kg
              </text>
              {/* Gravity force arrow */}
              <line x1="0" y1={36 + loadKg * 2.5} x2="0" y2={62 + loadKg * 2.5} stroke="#dc2626" strokeWidth="2" markerEnd="url(#arrow-red)" />
              <text x="12" y={52 + loadKg * 2.5} fill="#dc2626" fontSize="10" fontWeight="bold">
                {forceN.toFixed(1)} N
              </text>
            </g>

            {/* Reference Metric Scale */}
            <g transform="translate(225, 32)">
              <line x1="0" y1="0" x2="0" y2="240" stroke="#64748b" strokeWidth="2" />
              {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240].map((y) => (
                <g key={y}>
                  <line x1="-5" y1={y} x2="5" y2={y} stroke="#64748b" strokeWidth="1.5" />
                  <text x="10" y={y + 3} fontSize="8" fill="#64748b">
                    {(y / 6).toFixed(0)} cm
                  </text>
                </g>
              ))}
              {/* Current extension indicator line */}
              <line
                x1="-30"
                y1={currentSpringHeight - baseSpringLength}
                x2="5"
                y2={currentSpringHeight - baseSpringLength}
                stroke="#0284c7"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
            </g>

            {/* Marker Definition */}
            <defs>
              <marker id="arrow-red" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#dc2626" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Real-time telemetry and parameter sliders */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="load-slider">Suspended Mass: {loadKg.toFixed(1)} kg</label>
              <span className="text-sky-600 font-mono font-bold">{forceN.toFixed(1)} N</span>
            </div>
            <input
              id="load-slider"
              type="range"
              min="0.5"
              max="12"
              step="0.5"
              value={loadKg}
              onChange={(e) => setLoadKg(parseFloat(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>0.5 kg (Light)</span>
              <span>10.0 kg (Elastic limit)</span>
              <span>12.0 kg (Yielding)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Extension (x)</span>
              <p className="mt-1 text-xl font-extrabold text-sky-800 font-mono">
                {extensionCm.toFixed(2)} <span className="text-sm font-normal text-slate-600">cm</span>
              </p>
              <span className="text-[11px] text-slate-500 font-mono">x = F / k (k = 200 N/m)</span>
            </div>
            <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Stored Elastic Energy</span>
              <p className="mt-1 text-xl font-extrabold text-sky-800 font-mono">
                {storedEnergyJ.toFixed(3)} <span className="text-sm font-normal text-slate-600">J</span>
              </p>
              <span className="text-[11px] text-slate-500 font-mono">U = ½kx²</span>
            </div>
          </div>

          <div className={`rounded-xl p-3 text-xs leading-relaxed border ${
            isOverload
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}>
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>{isOverload ? 'Plastic Deformation Warning:' : 'Elastic Region Valid:'}</strong>{' '}
                {isOverload
                  ? 'Load exceeds 10 kg elastic threshold! The spring would undergo permanent set and no longer follow Hooke’s linear relationship.'
                  : 'The deformation is strictly within the proportional elastic limit. The spring will completely regain its original 12 cm length when load is removed.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * High-Precision Stress-Strain Curve SVG
 * Shows Proportional limit (A), Elastic limit (B), Yield point (C), Ultimate strength (D), Breaking point (E).
 */
export function StressStrainCurveSVG() {
  const [activePoint, setActivePoint] = useState<string>('A');

  const pointsInfo: Record<string, { label: string; desc: string }> = {
    O: { label: 'Origin (O)', desc: 'Zero stress and zero strain. Undeformed initial state of the specimen.' },
    A: { label: 'Proportional Limit (A)', desc: 'Stress is strictly proportional to strain. Hooke’s law is obeyed precisely; the slope equals Young’s Modulus.' },
    B: { label: 'Elastic Limit / Yield Point (B)', desc: 'The maximum stress the material can endure and still return to its initial length upon removal of the deforming load.' },
    C: { label: 'Yield Point / Plastic Flow (C)', desc: 'Strain increases significantly with minimal increase in stress. Permanent set occurs if unloaded here.' },
    D: { label: 'Ultimate Tensile Strength (D)', desc: 'The absolute maximum engineering stress the material can withstand before necking occurs.' },
    E: { label: 'Fracture / Breaking Point (E)', desc: 'Local cross-sectional necking continues until the wire physically fractures into two pieces.' },
  };

  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Standardized CDC Fig 8.16
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Complete Stress-Strain Curve for Mild Steel
        </h4>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 flex justify-center bg-slate-50/70 rounded-xl p-3 border border-slate-200">
          <svg viewBox="0 0 440 280" className="w-full h-auto max-w-[440px]">
            {/* Shaded elastic region */}
            <path d="M 50 240 L 130 140 L 170 115 L 170 240 Z" fill="#e0f2fe" opacity="0.6" />
            <text x="95" y="220" fontSize="10" fill="#0369a1" fontWeight="bold">
              Elastic Region
            </text>

            {/* Shaded plastic region */}
            <path d="M 170 115 L 220 110 L 330 50 L 390 100 L 390 240 L 170 240 Z" fill="#fef3c7" opacity="0.4" />
            <text x="250" y="220" fontSize="10" fill="#b45309" fontWeight="bold">
              Plastic Region
            </text>

            {/* Axes */}
            <line x1="50" y1="240" x2="420" y2="240" stroke="#334155" strokeWidth="2" markerEnd="url(#arrow-axis)" />
            <line x1="50" y1="240" x2="50" y2="20" stroke="#334155" strokeWidth="2" markerEnd="url(#arrow-axis)" />
            <text x="405" y="258" fontSize="11" fontWeight="bold" fill="#334155">Strain</text>
            <text x="25" y="25" fontSize="11" fontWeight="bold" fill="#334155" transform="rotate(-90 25 25)">Stress (Pa)</text>

            {/* The Stress-Strain Characteristic Curve */}
            {/* O (50, 240) -> A (130, 140) -> B (170, 115) -> C (220, 110) -> D (330, 50) -> E (390, 100) */}
            <path
              d="M 50 240 L 130 140 Q 150 125 170 115 Q 195 108 220 110 Q 275 60 330 50 Q 365 70 390 100"
              fill="none"
              stroke="#0284c7"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Feature Points */}
            {[
              { id: 'O', cx: 50, cy: 240, label: 'O' },
              { id: 'A', cx: 130, cy: 140, label: 'A (Prop. limit)' },
              { id: 'B', cx: 170, cy: 115, label: 'B (Elastic limit)' },
              { id: 'C', cx: 220, cy: 110, label: 'C (Yield point)' },
              { id: 'D', cx: 330, cy: 50, label: 'D (Tensile strength)' },
              { id: 'E', cx: 390, cy: 100, label: 'E (Fracture)' },
            ].map((pt) => {
              const isSelected = activePoint === pt.id;
              return (
                <g
                  key={pt.id}
                  className="cursor-pointer transition-transform hover:scale-125"
                  onClick={() => setActivePoint(pt.id)}
                >
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={isSelected ? 6 : 4.5}
                    fill={isSelected ? '#dc2626' : '#0369a1'}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.cx + (pt.cx > 300 ? -12 : 8)}
                    y={pt.cy - 8}
                    fontSize="10"
                    fontWeight="bold"
                    fill={isSelected ? '#dc2626' : '#1e293b'}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}

            <defs>
              <marker id="arrow-axis" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#334155" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Point Details Inspection Card */}
        <div className="md:col-span-4 rounded-xl border border-sky-100 bg-sky-50/50 p-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Point Inspection</span>
          <h5 className="mt-1 text-base font-bold text-slate-800">{pointsInfo[activePoint]?.label}</h5>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {pointsInfo[activePoint]?.desc}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {['O', 'A', 'B', 'C', 'D', 'E'].map((k) => (
              <button
                key={k}
                onClick={() => setActivePoint(k)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                  activePoint === k
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-sky-50'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Searle's Apparatus Scientific Diagram SVG
 */
export function SearlesApparatusSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Experimental Apparatus
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Searle’s Apparatus for Determination of Young’s Modulus
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 360 260" className="w-full max-w-[360px] h-auto">
          {/* Rigid Support */}
          <rect x="40" y="10" width="280" height="14" rx="2" fill="#334155" />
          <text x="180" y="21" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
            Rigid Common Support
          </text>

          {/* Reference Wire A and Experimental Wire B */}
          <line x1="120" y1="24" x2="120" y2="170" stroke="#0284c7" strokeWidth="2.5" />
          <line x1="240" y1="24" x2="240" y2="170" stroke="#0284c7" strokeWidth="2.5" />
          <text x="105" y="100" textAnchor="end" fontSize="10" fontWeight="bold" fill="#0369a1">
            Reference Wire A
          </text>
          <text x="255" y="100" textAnchor="start" fontSize="10" fontWeight="bold" fill="#0369a1">
            Experimental Wire B
          </text>

          {/* Spirit Level Frame */}
          <rect x="100" y="170" width="160" height="18" rx="3" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          <ellipse cx="180" cy="179" rx="14" ry="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
          <circle cx="180" cy="179" r="2.5" fill="#0284c7" />
          <text x="180" y="200" textAnchor="middle" fontSize="9" fill="#475569" fontWeight="bold">
            Spirit Level
          </text>

          {/* Micrometer / Vernier Screw on Wire B */}
          <rect x="230" y="145" width="20" height="25" fill="#94a3b8" rx="2" stroke="#475569" />
          <line x1="225" y1="155" x2="255" y2="155" stroke="#0f172a" strokeWidth="1" />

          {/* Constant Dead Load on A */}
          <rect x="105" y="215" width="30" height="28" rx="4" fill="#64748b" />
          <line x1="120" y1="188" x2="120" y2="215" stroke="#64748b" strokeWidth="2" />
          <text x="120" y="233" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">
            Dead Load
          </text>

          {/* Variable Slotted Weights on B */}
          <rect x="225" y="215" width="30" height="28" rx="4" fill="#0369a1" />
          <line x1="240" y1="188" x2="240" y2="215" stroke="#0369a1" strokeWidth="2" />
          <text x="240" y="233" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">
            Loads (M)
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Poisson's Ratio Longitudinal & Lateral Deformation SVG
 */
export function PoissonsRatioSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Transverse Strain Geometry
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Poisson’s Ratio: Longitudinal Extension & Lateral Contraction
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 380 200" className="w-full max-w-[380px] h-auto">
          {/* Original unstretched wire (dashed outline) */}
          <rect x="90" y="40" width="200" height="50" rx="4" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
          <text x="190" y="32" textAnchor="middle" fill="#64748b" fontSize="10">
            Original Diameter D, Original Length L
          </text>

          {/* Deformed stretched wire */}
          <rect x="60" y="47" width="260" height="36" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />

          {/* Force Arrows */}
          <line x1="60" y1="65" x2="25" y2="65" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-force)" />
          <line x1="320" y1="65" x2="355" y2="65" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-force)" />
          <text x="15" y="69" fontSize="11" fontWeight="bold" fill="#dc2626">F</text>
          <text x="362" y="69" fontSize="11" fontWeight="bold" fill="#dc2626">F</text>

          {/* Dimension notations */}
          {/* Extension x/2 on left and right */}
          <line x1="60" y1="95" x2="90" y2="95" stroke="#0369a1" strokeWidth="1.5" />
          <text x="75" y="110" textAnchor="middle" fontSize="9" fill="#0369a1">ΔL / 2</text>
          <line x1="290" y1="95" x2="320" y2="95" stroke="#0369a1" strokeWidth="1.5" />
          <text x="305" y="110" textAnchor="middle" fontSize="9" fill="#0369a1">ΔL / 2</text>

          {/* Lateral contraction notation */}
          <line x1="190" y1="40" x2="190" y2="47" stroke="#ea580c" strokeWidth="1.5" />
          <text x="205" y="150" fontSize="10" fill="#0f172a" fontWeight="bold">
            σ = - (ΔD / D) / (ΔL / L)
          </text>

          <defs>
            <marker id="arrow-force" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#dc2626" />
            </marker>
          </defs>
        </svg>
      </div>
    </div>
  );
}

/**
 * Elastic Hysteresis Loop SVG
 */
export function ElasticHysteresisSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Dissipative Cyclic Loading
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Elastic Hysteresis Loop for Vulcanized Rubber
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
          {/* Axes */}
          <line x1="40" y1="180" x2="300" y2="180" stroke="#334155" strokeWidth="2" />
          <line x1="40" y1="180" x2="40" y2="20" stroke="#334155" strokeWidth="2" />
          <text x="280" y="198" fontSize="10" fontWeight="bold" fill="#334155">Strain</text>
          <text x="20" y="25" fontSize="10" fontWeight="bold" fill="#334155" transform="rotate(-90 20 25)">Stress</text>

          {/* Shaded Hysteresis Loop */}
          <path
            d="M 40 180 C 120 160, 200 60, 260 40 C 210 110, 130 175, 40 180 Z"
            fill="#fed7aa"
            stroke="#ea580c"
            strokeWidth="2.5"
          />

          <text x="150" y="115" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#c2410c">
            Energy Dissipated
          </text>
          <text x="150" y="130" textAnchor="middle" fontSize="9" fill="#7c2d12">
            (Area of Hysteresis Loop)
          </text>

          {/* Loading and Unloading labels */}
          <text x="175" y="60" fontSize="9" fontWeight="bold" fill="#0284c7">
            Loading Curve →
          </text>
          <text x="110" y="165" fontSize="9" fontWeight="bold" fill="#0284c7">
            ← Unloading Curve
          </text>
        </svg>
      </div>
    </div>
  );
}
