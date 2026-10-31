'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

export function CapacitorDielectricSimulator() {
  const [isCharging, setIsCharging] = useState<boolean>(true);
  const [chargePulse, setChargePulse] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isCharging) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setChargePulse((p) => (p + dt * 40) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isCharging]);
  const [areaCm2, setAreaCm2] = useState<number>(50); // cm^2
  const [separationMm, setSeparationMm] = useState<number>(2.0); // mm
  const [dielectricK, setDielectricK] = useState<number>(2.5); // relative permittivity
  const [hasDielectric, setHasDielectric] = useState<boolean>(true);
  const [voltage, setVoltage] = useState<number>(12); // V

  const eps0 = 8.854e-12;
  const A = areaCm2 * 1e-4; // m^2
  const d = separationMm * 1e-3; // m
  const kappa = hasDielectric ? dielectricK : 1.0;

  // C = kappa * eps0 * A / d
  const capacitanceFarads = (kappa * eps0 * A) / d;
  const capacitancePF = capacitanceFarads * 1e12;

  // Q = C * V
  const chargeCoulombs = capacitanceFarads * voltage;
  const chargeNC = chargeCoulombs * 1e9;

  // E = V / d
  const electricFieldKVm = voltage / (d * 1000);

  // W = 1/2 * C * V^2
  const energyJoules = 0.5 * capacitanceFarads * voltage * voltage;
  const energyUJ = energyJoules * 1e6;

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Laboratory: Parallel-Plate Capacitor & Dielectric Polarization
          </h3>
          <p className="text-sm text-slate-600">
            Adjust the plate geometry, voltage, and dielectric material to observe live changes in capacitance, surface charge, electric field, and stored electrostatic energy.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCharging(!isCharging)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isCharging ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isCharging ? 'Pause Charge' : 'Play Charge'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Controls */}
        <div className="space-y-4 rounded-xl bg-sky-50/50 p-4 border border-sky-100">
          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Plate Area (A):</span>
              <span className="font-mono text-sky-700">{areaCm2} cm²</span>
            </label>
            <input
              type="range"
              min="10"
              max="150"
              step="5"
              value={areaCm2}
              onChange={(e) => setAreaCm2(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Plate Separation (d):</span>
              <span className="font-mono text-sky-700">{separationMm.toFixed(1)} mm</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="8.0"
              step="0.5"
              value={separationMm}
              onChange={(e) => setSeparationMm(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Charging Voltage (V):</span>
              <span className="font-mono text-sky-700">{voltage} V</span>
            </label>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={voltage}
              onChange={(e) => setVoltage(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="pt-2 border-t border-sky-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-sky-900">Dielectric Material:</span>
              <button
                type="button"
                onClick={() => setHasDielectric(!hasDielectric)}
                className={`text-xs px-2.5 py-1 rounded font-medium transition ${
                  hasDielectric
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {hasDielectric ? 'Dielectric Inserted' : 'Air / Vacuum'}
              </button>
            </div>

            {hasDielectric && (
              <div>
                <label className="flex justify-between text-xs font-semibold text-sky-900">
                  <span>Relative Permittivity (κ):</span>
                  <span className="font-mono text-sky-700">{dielectricK.toFixed(1)}</span>
                </label>
                <input
                  type="range"
                  min="1.5"
                  max="8.0"
                  step="0.5"
                  value={dielectricK}
                  onChange={(e) => setDielectricK(parseFloat(e.target.value))}
                  className="w-full accent-sky-600"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>Paper (2.5)</span>
                  <span>Polystyrene (3.0)</span>
                  <span>Mica (6.0)</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Live Diagram and Readings */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-4 text-white">
          {/* Dynamic SVG Visual */}
          <div className="relative flex items-center justify-center py-4 bg-slate-950/60 rounded-lg border border-slate-800">
            <svg viewBox="0 0 280 140" className="w-full max-w-[260px] h-32">
              {/* Top plate (+Q) */}
              <rect x="50" y="25" width="180" height="10" rx="3" fill="#38bdf8" />
              <text x="140" y="20" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">
                Positive Plate (+Q = +{chargeNC.toFixed(2)} nC)
              </text>

              {/* Dielectric slab if inserted */}
              {hasDielectric && (
                <g>
                  <rect
                    x="55"
                    y="40"
                    width="170"
                    height="60"
                    rx="4"
                    fill="#f59e0b"
                    fillOpacity="0.3"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    strokeDasharray="4,2"
                  />
                  <text x="140" y="75" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="bold">
                    Dielectric (κ = {dielectricK.toFixed(1)})
                  </text>
                  {/* Induced polarization charges */}
                  <text x="65" y="55" fill="#f87171" fontSize="9" fontWeight="bold">- - - - -</text>
                  <text x="65" y="95" fill="#60a5fa" fontSize="9" fontWeight="bold">+ + + + +</text>
                </g>
              )}

              {/* Electric field lines */}
              {!hasDielectric && (
                <g stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.7">
                  <line x1="80" y1="35" x2="80" y2="105" markerEnd="url(#arrow)" />
                  <line x1="140" y1="35" x2="140" y2="105" markerEnd="url(#arrow)" />
                  <line x1="200" y1="35" x2="200" y2="105" markerEnd="url(#arrow)" />
                </g>
              )}

              {/* Bottom plate (-Q) */}
              <rect x="50" y="105" width="180" height="10" rx="3" fill="#60a5fa" />
              <text x="140" y="130" textAnchor="middle" fill="#60a5fa" fontSize="10" fontWeight="bold">
                Negative Plate (-Q = -{chargeNC.toFixed(2)} nC)
              </text>
            </svg>
          </div>

          {/* Computed Metrics */}
          <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
              <span className="text-slate-400 block">Capacitance (C):</span>
              <span className="text-base font-bold text-sky-400 font-mono">
                {capacitancePF.toFixed(2)} pF
              </span>
            </div>
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
              <span className="text-slate-400 block">Stored Charge (Q):</span>
              <span className="text-base font-bold text-emerald-400 font-mono">
                {chargeNC.toFixed(2)} nC
              </span>
            </div>
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
              <span className="text-slate-400 block">Electric Field (E):</span>
              <span className="text-base font-bold text-amber-400 font-mono">
                {electricFieldKVm.toFixed(2)} kV/m
              </span>
            </div>
            <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
              <span className="text-slate-400 block">Stored Energy (W):</span>
              <span className="text-base font-bold text-violet-400 font-mono">
                {energyUJ.toFixed(2)} μJ
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SeriesParallelCircuitSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        Circuit Configurations: Parallel versus Series Capacitors
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        Comparison of charge distribution and voltage drop behavior between parallel and series capacitor arrangements.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Parallel Diagram */}
        <div className="rounded-xl border border-sky-100 bg-sky-50/40 p-3">
          <span className="text-xs font-bold text-sky-900 block mb-2 text-center">
            Parallel: Same Voltage V, Charges Add (C_p = C₁ + C₂)
          </span>
          <svg viewBox="0 0 260 140" className="w-full h-32">
            {/* Main supply lines */}
            <line x1="20" y1="70" x2="60" y2="70" stroke="#0284c7" strokeWidth="2" />
            <line x1="60" y1="30" x2="60" y2="110" stroke="#0284c7" strokeWidth="2" />

            {/* Top branch (C1) */}
            <line x1="60" y1="30" x2="115" y2="30" stroke="#0284c7" strokeWidth="2" />
            <line x1="115" y1="18" x2="115" y2="42" stroke="#0284c7" strokeWidth="3" />
            <line x1="125" y1="18" x2="125" y2="42" stroke="#0284c7" strokeWidth="3" />
            <line x1="125" y1="30" x2="180" y2="30" stroke="#0284c7" strokeWidth="2" />
            <text x="120" y="14" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="bold">C₁ (Q₁ = C₁V)</text>

            {/* Bottom branch (C2) */}
            <line x1="60" y1="110" x2="115" y2="110" stroke="#0284c7" strokeWidth="2" />
            <line x1="115" y1="98" x2="115" y2="122" stroke="#0284c7" strokeWidth="3" />
            <line x1="125" y1="98" x2="125" y2="122" stroke="#0284c7" strokeWidth="3" />
            <line x1="125" y1="110" x2="180" y2="110" stroke="#0284c7" strokeWidth="2" />
            <text x="120" y="136" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="bold">C₂ (Q₂ = C₂V)</text>

            {/* Right junction */}
            <line x1="180" y1="30" x2="180" y2="110" stroke="#0284c7" strokeWidth="2" />
            <line x1="180" y1="70" x2="240" y2="70" stroke="#0284c7" strokeWidth="2" />

            {/* Terminals */}
            <circle cx="20" cy="70" r="4" fill="#0284c7" />
            <circle cx="240" cy="70" r="4" fill="#0284c7" />
            <text x="12" y="74" fontSize="10" fill="#0f172a" fontWeight="bold">P</text>
            <text x="246" y="74" fontSize="10" fill="#0f172a" fontWeight="bold">Q</text>
          </svg>
        </div>

        {/* Series Diagram */}
        <div className="rounded-xl border border-sky-100 bg-sky-50/40 p-3">
          <span className="text-xs font-bold text-sky-900 block mb-2 text-center">
            Series: Same Charge Q, Voltages Add (1/C_s = 1/C₁ + 1/C₂)
          </span>
          <svg viewBox="0 0 260 140" className="w-full h-32">
            {/* Terminal P */}
            <circle cx="20" cy="70" r="4" fill="#0284c7" />
            <text x="12" y="74" fontSize="10" fill="#0f172a" fontWeight="bold">P</text>

            {/* Line to C1 */}
            <line x1="20" y1="70" x2="80" y2="70" stroke="#0284c7" strokeWidth="2" />
            <line x1="80" y1="50" x2="80" y2="90" stroke="#0284c7" strokeWidth="3" />
            <line x1="90" y1="50" x2="90" y2="90" stroke="#0284c7" strokeWidth="3" />
            <text x="85" y="42" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="bold">C₁ (V₁)</text>

            {/* Middle connecting node */}
            <line x1="90" y1="70" x2="170" y2="70" stroke="#0284c7" strokeWidth="2" />
            <text x="130" y="62" textAnchor="middle" fontSize="9" fill="#64748b">Charge = Q</text>

            {/* C2 */}
            <line x1="170" y1="50" x2="170" y2="90" stroke="#0284c7" strokeWidth="3" />
            <line x1="180" y1="50" x2="180" y2="90" stroke="#0284c7" strokeWidth="3" />
            <text x="175" y="42" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="bold">C₂ (V₂)</text>

            {/* Line to Terminal Q */}
            <line x1="180" y1="70" x2="240" y2="70" stroke="#0284c7" strokeWidth="2" />
            <circle cx="240" cy="70" r="4" fill="#0284c7" />
            <text x="246" y="74" fontSize="10" fill="#0f172a" fontWeight="bold">Q</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

export function EnergyChargeParabolaGraphSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        Energy-Charge & Voltage-Charge Characteristics
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        The linear potential curve produces triangular integration area (<MathRenderer inline content="W = \frac{1}{2}QV" />), resulting in a quadratic energy curve (<MathRenderer inline content="W \propto Q^2" />).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* V vs Q linear graph with shaded triangle */}
        <div className="rounded-xl border border-sky-100 bg-slate-50 p-3">
          <span className="text-xs font-bold text-sky-900 block mb-2 text-center">
            V-Q Graph: Area Under Line = Stored Work (½QV)
          </span>
          <svg viewBox="0 0 240 140" className="w-full h-32">
            {/* Shaded triangle */}
            <polygon points="40,110 190,110 190,30" fill="#bae6fd" opacity="0.6" />

            {/* Axes */}
            <line x1="40" y1="110" x2="220" y2="110" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="110" x2="40" y2="20" stroke="#334155" strokeWidth="1.5" />
            <text x="225" y="114" fontSize="9" fill="#334155" fontWeight="bold">Q</text>
            <text x="36" y="16" fontSize="9" fill="#334155" fontWeight="bold">V</text>

            {/* Straight line V = Q/C */}
            <line x1="40" y1="110" x2="190" y2="30" stroke="#0284c7" strokeWidth="2.5" />
            <line x1="190" y1="30" x2="190" y2="110" stroke="#94a3b8" strokeDasharray="3,3" />

            {/* Area label */}
            <text x="140" y="85" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="bold">
              Area = ½ Q V
            </text>
            <text x="190" y="122" textAnchor="middle" fontSize="9" fill="#64748b">Q_max</text>
          </svg>
        </div>

        {/* W vs Q quadratic parabola */}
        <div className="rounded-xl border border-sky-100 bg-slate-50 p-3">
          <span className="text-xs font-bold text-sky-900 block mb-2 text-center">
            W-Q Graph: Parabolic Curve (W = Q² / 2C)
          </span>
          <svg viewBox="0 0 240 140" className="w-full h-32">
            {/* Axes */}
            <line x1="40" y1="110" x2="220" y2="110" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="110" x2="40" y2="20" stroke="#334155" strokeWidth="1.5" />
            <text x="225" y="114" fontSize="9" fill="#334155" fontWeight="bold">Q</text>
            <text x="36" y="16" fontSize="9" fill="#334155" fontWeight="bold">W</text>

            {/* Parabolic path */}
            <path
              d="M 40,110 Q 120,105 200,25"
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.5"
            />
            <circle cx="120" cy="88" r="3" fill="#0284c7" />
            <circle cx="200" cy="25" r="3" fill="#0284c7" />

            <text x="130" y="60" fontSize="10" fill="#0369a1" fontWeight="bold">
              W ∝ Q²
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
