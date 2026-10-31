'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

export function BohrEnergyLevelsHydrogenSimulator() {
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [transitionProgress, setTransitionProgress] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isTransitioning) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setTransitionProgress((prev) => (prev + dt * 0.4) % 1);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isTransitioning]);
  const [initialN, setInitialN] = useState<number>(3);
  const [finalN, setFinalN] = useState<number>(2);

  // Energy levels in eV
  const getE = (n: number) => -13.6 / (n * n);
  const eInitial = getE(initialN);
  const eFinal = getE(finalN);
  const deltaE = Math.abs(eInitial - eFinal);

  // Wavelength in nm: lambda = hc / deltaE = 1240 / deltaE (eV*nm)
  const lambdaNm = deltaE > 0 ? 1240 / deltaE : 0;

  // Color mapping
  let spectralColor = '#94a3b8';
  let seriesName = 'Other';
  if (finalN === 1) {
    seriesName = 'Lyman Series (Ultraviolet)';
    spectralColor = '#818cf8';
  } else if (finalN === 2) {
    seriesName = 'Balmer Series (Visible)';
    if (initialN === 3) spectralColor = '#ef4444'; // H-alpha red ~656nm
    else if (initialN === 4) spectralColor = '#06b6d4'; // H-beta cyan ~486nm
    else if (initialN === 5) spectralColor = '#3b82f6'; // H-gamma blue ~434nm
    else spectralColor = '#8b5cf6'; // violet
  } else if (finalN === 3) {
    seriesName = 'Paschen Series (Infrared)';
    spectralColor = '#f97316';
  }

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Quantum Ladder: Bohr Atomic Energy Levels & Photon Emission
          </h3>
          <p className="text-sm text-slate-600">
            Select quantum transitions between hydrogen electron energy levels to observe emitted photon energy, wavelength, and spectral series classification.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsTransitioning(!isTransitioning)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isTransitioning ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isTransitioning ? 'Pause Transitions' : 'Play Transitions'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Controls */}
        <div className="space-y-4 rounded-xl bg-sky-50/50 p-4 border border-sky-100">
          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Initial Upper State (n_i):</span>
              <span className="font-mono text-sky-700">n = {initialN} ({eInitial.toFixed(2)} eV)</span>
            </label>
            <input
              type="range"
              min="2"
              max="5"
              step="1"
              value={initialN}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setInitialN(val);
                if (finalN >= val) setFinalN(val - 1);
              }}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Final Lower State (n_f):</span>
              <span className="font-mono text-sky-700">n = {finalN} ({eFinal.toFixed(2)} eV)</span>
            </label>
            <input
              type="range"
              min="1"
              max={initialN - 1}
              step="1"
              value={finalN}
              onChange={(e) => setFinalN(parseInt(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="rounded-xl border border-sky-200 bg-white p-3 text-xs space-y-2">
            <span className="font-bold text-sky-950 block">Quick Presets:</span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => { setInitialN(3); setFinalN(2); }}
                className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 font-semibold border border-red-200 hover:bg-red-100 text-[11px]"
              >
                H-α Red (3 → 2)
              </button>
              <button
                type="button"
                onClick={() => { setInitialN(4); setFinalN(2); }}
                className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-700 font-semibold border border-cyan-200 hover:bg-cyan-100 text-[11px]"
              >
                H-β Cyan (4 → 2)
              </button>
              <button
                type="button"
                onClick={() => { setInitialN(2); setFinalN(1); }}
                className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200 hover:bg-indigo-100 text-[11px]"
              >
                Lyman-α (2 → 1)
              </button>
            </div>
          </div>
        </div>

        {/* Display Canvas */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-4 text-white">
          {/* Energy Level Diagram */}
          <div className="relative flex items-center justify-center py-2 bg-slate-950/60 rounded-lg border border-slate-800">
            <svg viewBox="0 0 280 160" className="w-full max-w-[260px] h-40">
              {/* Level lines */}
              {[
                { n: 1, y: 135, e: '-13.60 eV' },
                { n: 2, y: 85, e: '-3.39 eV' },
                { n: 3, y: 55, e: '-1.51 eV' },
                { n: 4, y: 35, e: '-0.85 eV' },
                { n: 5, y: 22, e: '-0.54 eV' },
              ].map((lvl) => (
                <g key={lvl.n}>
                  <line
                    x1="40"
                    y1={lvl.y}
                    x2="240"
                    y2={lvl.y}
                    stroke={lvl.n === initialN || lvl.n === finalN ? '#38bdf8' : '#475569'}
                    strokeWidth={lvl.n === initialN || lvl.n === finalN ? '2' : '1'}
                  />
                  <text x="35" y={lvl.y + 3} textAnchor="end" fontSize="8" fill="#94a3b8">
                    n={lvl.n}
                  </text>
                  <text x="245" y={lvl.y + 3} fontSize="8" fill="#94a3b8">
                    {lvl.e}
                  </text>
                </g>
              ))}

              {/* Transition downward arrow with jumping electron & emitted photon packet */}
              {(() => {
                const yMap: Record<number, number> = { 1: 135, 2: 85, 3: 55, 4: 35, 5: 22 };
                const y1 = yMap[initialN];
                const y2 = yMap[finalN];
                const electronY = y1 + (y2 - y1) * transitionProgress;
                const photonX = 140 + transitionProgress * 90;
                return (
                  <g>
                    <line
                      x1="140"
                      y1={y1}
                      x2="140"
                      y2={y2}
                      stroke={spectralColor}
                      strokeWidth="2"
                      strokeDasharray="3,3"
                    />
                    {/* Upper & lower orbital points */}
                    <circle cx="140" cy={y1} r="3" fill="#64748b" />
                    <circle cx="140" cy={y2} r="3" fill="#64748b" />
                    {/* Transitioning Electron */}
                    <circle cx="140" cy={electronY} r="4.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
                    {/* Emitted Photon Wavelet */}
                    {transitionProgress > 0.4 && (
                      <g>
                        <circle cx={photonX} cy={y2} r="5" fill={spectralColor} opacity="0.8" />
                        <path
                          d={`M ${photonX - 8},${y2} q 4,-4 8,0 t 8,0`}
                          fill="none"
                          stroke={spectralColor}
                          strokeWidth="2"
                        />
                        <text x={photonX} y={y2 - 8} textAnchor="middle" fontSize="7" fill={spectralColor} fontWeight="bold">
                          γ ({lambdaNm.toFixed(0)} nm)
                        </text>
                      </g>
                    )}
                  </g>
                );
              })()}
            </svg>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Photon Energy (ΔE):</span>
              <span className="text-base font-bold text-sky-400 font-mono">
                {deltaE.toFixed(2)} eV
              </span>
            </div>
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Wavelength (λ):</span>
              <span className="text-base font-bold text-emerald-400 font-mono">
                {lambdaNm.toFixed(0)} nm
              </span>
            </div>
            <div className="col-span-2 bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Spectral Classification:</span>
              <span className="text-xs font-bold font-mono" style={{ color: spectralColor }}>
                {seriesName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EnergyBandStructureComparisonSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        Energy Band Hierarchy: Conductors, Semiconductors, and Insulators
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        Comparison of conduction and valence energy bands highlighting the forbidden energy gap (<MathRenderer inline content="E_g" />) that governs electrical properties.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Conductor */}
        <div className="rounded-xl border border-sky-100 bg-sky-50/30 p-3 flex flex-col items-center">
          <span className="text-xs font-bold text-sky-900 mb-2">Conductor (Metal)</span>
          <svg viewBox="0 0 120 160" className="w-full max-w-[110px] h-40">
            {/* Overlapping bands */}
            <rect x="20" y="30" width="80" height="60" rx="3" fill="#38bdf8" opacity="0.8" />
            <rect x="20" y="70" width="80" height="60" rx="3" fill="#0284c7" opacity="0.8" />
            <text x="60" y="55" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">Conduction</text>
            <text x="60" y="110" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">Valence</text>
            <text x="60" y="85" textAnchor="middle" fill="#fef08a" fontSize="8" fontWeight="bold">OVERLAP (Eg = 0)</text>
          </svg>
          <span className="text-[10px] text-slate-600 mt-2 text-center">Bands overlap; vast free electrons even at 0 K</span>
        </div>

        {/* Semiconductor */}
        <div className="rounded-xl border border-sky-100 bg-sky-50/30 p-3 flex flex-col items-center">
          <span className="text-xs font-bold text-sky-900 mb-2">Semiconductor</span>
          <svg viewBox="0 0 120 160" className="w-full max-w-[110px] h-40">
            <rect x="20" y="20" width="80" height="40" rx="3" fill="#38bdf8" />
            <text x="60" y="45" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="bold">Conduction Band</text>

            {/* Gap Eg ~ 1 eV */}
            <line x1="15" y1="60" x2="15" y2="90" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="60" y="78" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="bold">Eg ≈ 1.1 eV</text>

            <rect x="20" y="90" width="80" height="50" rx="3" fill="#0284c7" />
            <text x="60" y="120" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">Valence Band</text>
          </svg>
          <span className="text-[10px] text-slate-600 mt-2 text-center">Narrow gap; thermal energy creates e⁻-hole pairs</span>
        </div>

        {/* Insulator */}
        <div className="rounded-xl border border-sky-100 bg-sky-50/30 p-3 flex flex-col items-center">
          <span className="text-xs font-bold text-sky-900 mb-2">Insulator</span>
          <svg viewBox="0 0 120 160" className="w-full max-w-[110px] h-40">
            <rect x="20" y="15" width="80" height="30" rx="3" fill="#94a3b8" />
            <text x="60" y="34" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="bold">Conduction (Empty)</text>

            {/* Wide Gap Eg > 5 eV */}
            <line x1="15" y1="45" x2="15" y2="105" stroke="#ef4444" strokeWidth="1.5" />
            <text x="60" y="78" textAnchor="middle" fill="#ef4444" fontSize="9" fontWeight="bold">Eg &gt; 5.0 eV</text>

            <rect x="20" y="105" width="80" height="45" rx="3" fill="#0284c7" />
            <text x="60" y="130" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">Valence (Full)</text>
          </svg>
          <span className="text-[10px] text-slate-600 mt-2 text-center">Huge gap; electrons cannot cross at normal temps</span>
        </div>
      </div>
    </div>
  );
}

export function PNJunctionDepletionLayerSVG() {
  const [biasMode, setBiasMode] = useState<'unbiased' | 'forward' | 'reverse'>('unbiased');

  const depletionWidth = biasMode === 'forward' ? 20 : biasMode === 'reverse' ? 70 : 45;

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-base font-bold text-sky-950">
            p-n Junction Diode: Depletion Layer and Barrier Potential
          </h4>
          <p className="text-xs text-slate-600">
            Select bias mode to visualize depletion layer width changes and mobile carrier conduction.
          </p>
        </div>
        <div className="flex gap-1 self-start">
          <button
            type="button"
            onClick={() => setBiasMode('unbiased')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition ${
              biasMode === 'unbiased' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Unbiased
          </button>
          <button
            type="button"
            onClick={() => setBiasMode('forward')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition ${
              biasMode === 'forward' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Forward Bias
          </button>
          <button
            type="button"
            onClick={() => setBiasMode('reverse')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition ${
              biasMode === 'reverse' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Reverse Bias
          </button>
        </div>
      </div>

      <div className="flex justify-center bg-slate-900 p-4 rounded-xl border border-slate-800">
        <svg viewBox="0 0 320 160" className="w-full max-w-md h-40">
          {/* p-region background */}
          <rect x="30" y="30" width="130" height="70" rx="4" fill="#3b82f6" opacity="0.3" />
          <text x="60" y="50" fill="#93c5fd" fontSize="10" fontWeight="bold">p-Type (Holes)</text>

          {/* n-region background */}
          <rect x="160" y="30" width="130" height="70" rx="4" fill="#10b981" opacity="0.3" />
          <text x="220" y="50" fill="#a7f3d0" fontSize="10" fontWeight="bold">n-Type (Electrons)</text>

          {/* Depletion layer shaded area */}
          <rect
            x={160 - depletionWidth / 2}
            y="30"
            width={depletionWidth}
            height="70"
            fill="#f59e0b"
            opacity="0.5"
            stroke="#f59e0b"
            strokeDasharray="3,2"
          />
          <text x="160" y="70" textAnchor="middle" fill="#fef08a" fontSize="8" fontWeight="bold">
            Depletion Layer
          </text>

          {/* Barrier field vector */}
          <line x1="175" y1="90" x2="145" y2="90" stroke="#facc15" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="160" y="103" textAnchor="middle" fill="#facc15" fontSize="7">Internal E-field</text>

          {/* Bias banner & status */}
          <rect x="30" y="120" width="260" height="25" rx="5" fill="#1e293b" />
          <text x="160" y="136" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
            {biasMode === 'forward'
              ? 'Forward Bias: Depletion layer narrows (~0.7V threshold), large current'
              : biasMode === 'reverse'
              ? 'Reverse Bias: Depletion layer widens, barrier blocks majority carriers'
              : 'Unbiased: Equilibrium barrier potential V₀ ≈ 0.7V for Silicon'}
          </text>
        </svg>
      </div>
    </div>
  );
}
