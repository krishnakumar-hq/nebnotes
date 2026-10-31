'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

export function RutherfordScatteringInteractiveSimulator() {
  const [isFiringStream, setIsFiringStream] = useState<boolean>(true);
  const [alphaProgress, setAlphaProgress] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isFiringStream) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setAlphaProgress((prev) => (prev + dt * 0.45) % 1);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isFiringStream]);
  const [energyMeV, setEnergyMeV] = useState<number>(6.0); // MeV
  const [impactParamFm, setImpactParamFm] = useState<number>(20); // fm

  // Physical scattering calculation
  // r0 = (1/4pi eps0) * (2 * 79 * e^2) / E_k = 1.44 MeV*fm * 158 / E_k = 227.5 / E_k (in fm)
  const r0 = 227.5 / energyMeV; // closest approach distance for head-on collision in fm

  // Scattering angle cot(theta/2) = 2 * b / r0  => theta = 2 * atan(r0 / (2 * b))
  const thetaRad = 2 * Math.atan(r0 / (2 * Math.max(impactParamFm, 1.0)));
  const thetaDeg = (thetaRad * 180) / Math.PI;

  // Closest approach for non-zero impact parameter: r_min = (r0 / 2) + sqrt((r0/2)^2 + b^2)
  const rMin = r0 / 2 + Math.sqrt(Math.pow(r0 / 2, 2) + Math.pow(impactParamFm, 2));

  // Trajectory generator for SVG
  const pathPoints = [];
  const startX = -120;
  for (let x = startX; x <= 120; x += 3) {
    // Hyperbolic asymptote approximation
    let y;
    if (x < 0) {
      y = impactParamFm + (r0 * 15) / (x * x + 400);
    } else {
      y = impactParamFm + Math.tan(thetaRad) * x * 0.6;
    }
    pathPoints.push(`${140 + x},${70 - y * 0.9}`);
  }
  const trajectoryD = `M ${pathPoints.join(' L ')}`;

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Rutherford Alpha-Scattering Laboratory
          </h3>
          <p className="text-sm text-slate-600">
            Adjust the alpha particle kinetic energy and impact parameter to observe Coulomb repulsion, scattering angle deflection, and distance of closest approach.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFiringStream(!isFiringStream)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isFiringStream ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isFiringStream ? 'Pause Alpha Stream' : 'Play Alpha Stream'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Controls */}
        <div className="space-y-4 rounded-xl bg-sky-50/50 p-4 border border-sky-100">
          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Alpha Particle Kinetic Energy:</span>
              <span className="font-mono text-sky-700">{energyMeV.toFixed(1)} MeV</span>
            </label>
            <input
              type="range"
              min="2.0"
              max="10.0"
              step="0.5"
              value={energyMeV}
              onChange={(e) => setEnergyMeV(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>Slow (2 MeV)</span>
              <span>Standard (5–7 MeV)</span>
              <span>Fast (10 MeV)</span>
            </div>
          </div>

          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Impact Parameter (b):</span>
              <span className="font-mono text-sky-700">{impactParamFm.toFixed(0)} fm</span>
            </label>
            <input
              type="range"
              min="0"
              max="60"
              step="2"
              value={impactParamFm}
              onChange={(e) => setImpactParamFm(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>Head-on (b = 0)</span>
              <span>Close Encounter</span>
              <span>Distant (b = 60 fm)</span>
            </div>
          </div>

          <div className="rounded-xl border border-sky-200 bg-white p-3 text-xs space-y-2">
            <span className="font-bold text-sky-950 block">Target Nucleus:</span>
            <div className="flex justify-between text-slate-700">
              <span>Element:</span>
              <span className="font-semibold text-slate-900">Gold (Au-197, Z = 79)</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Nuclear Charge:</span>
              <span className="font-mono font-semibold text-slate-900">+79 e</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Alpha Charge:</span>
              <span className="font-mono font-semibold text-slate-900">+2 e</span>
            </div>
          </div>
        </div>

        {/* Live Diagram and Display */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-4 text-white">
          {/* Visual simulation canvas */}
          <div className="relative flex items-center justify-center py-2 bg-slate-950/60 rounded-lg border border-slate-800">
            <svg viewBox="0 0 280 140" className="w-full max-w-[260px] h-36">
              {/* Central Gold Nucleus */}
              <circle cx="140" cy="70" r="10" fill="#f59e0b" stroke="#fef08a" strokeWidth="2" />
              <text x="140" y="74" textAnchor="middle" fill="#78350f" fontSize="9" fontWeight="bold">+79e</text>
              <text x="140" y="93" textAnchor="middle" fill="#fde68a" fontSize="8">Gold Nucleus</text>

              {/* Impact parameter baseline */}
              <line x1="20" y1="70" x2="260" y2="70" stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />

              {/* Alpha trajectory */}
              <path
                d={trajectoryD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />

              {/* Dynamic moving alpha particle along trajectory */}
              {(() => {
                const ptIdx = Math.min(Math.floor(alphaProgress * pathPoints.length), pathPoints.length - 1);
                const [ax, ay] = (pathPoints[ptIdx] || '30,70').split(',').map(Number);
                return (
                  <g>
                    <circle cx={ax} cy={ay} r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
                    <circle cx={ax} cy={ay} r="9" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.5" />
                    <text x={ax} y={ay - 8} textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="bold">
                      α (+2e)
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Scattering Angle (θ):</span>
              <span className="text-base font-bold text-sky-400 font-mono">
                {thetaDeg.toFixed(1)}°
              </span>
            </div>
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Head-on Closest (r₀):</span>
              <span className="text-base font-bold text-amber-400 font-mono">
                {r0.toFixed(1)} fm
              </span>
            </div>
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Actual Closest Approach:</span>
              <span className="text-base font-bold text-emerald-400 font-mono">
                {rMin.toFixed(1)} fm
              </span>
            </div>
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Scattering Regime:</span>
              <span
                className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                  thetaDeg > 90
                    ? 'bg-rose-500/20 text-rose-300'
                    : thetaDeg > 20
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {thetaDeg > 90 ? 'Backscatter (>90°)' : thetaDeg > 20 ? 'Moderate' : 'Forward (<20°)'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BindingEnergyPerNucleonCurveSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        Binding Energy per Nucleon Curve and Energy Release Regimes
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        The stability curve peaks at Iron-56 (8.8 MeV per nucleon). Combining light nuclei (Fusion) or splitting heavy nuclei (Fission) moves reactions upward toward maximum binding.
      </p>

      <div className="flex justify-center bg-slate-900 p-4 rounded-xl border border-slate-800">
        <svg viewBox="0 0 340 180" className="w-full max-w-lg h-48">
          {/* Axes */}
          <line x1="40" y1="150" x2="310" y2="150" stroke="#64748b" strokeWidth="1.5" />
          <line x1="40" y1="150" x2="40" y2="20" stroke="#64748b" strokeWidth="1.5" />
          <text x="315" y="154" fontSize="9" fill="#94a3b8" fontWeight="bold">Mass Number (A)</text>
          <text x="35" y="15" fontSize="9" fill="#94a3b8" fontWeight="bold">BE/A (MeV)</text>

          {/* Y ticks: 2, 4, 6, 8, 10 */}
          {([
            [125, '2'], [100, '4'], [75, '6'], [50, '8']
          ] as const).map(([y, val], i) => (
            <g key={i}>
              <line x1="36" y1={y} x2="40" y2={y} stroke="#64748b" strokeWidth="1" />
              <text x="30" y={y + 3} textAnchor="end" fontSize="8" fill="#94a3b8">{val}</text>
            </g>
          ))}

          {/* Characteristic curve */}
          <path
            d="M 45,135 Q 52,70 56,65 L 65,85 L 75,55 L 90,62 L 120,40 Q 180,45 280,60"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
          />

          {/* Key Nuclei Points */}
          {/* H-2 */}
          <circle cx="45" cy="135" r="3" fill="#f87171" />
          <text x="48" y="142" fontSize="7" fill="#fca5a5">²H (1.1)</text>

          {/* He-4 */}
          <circle cx="56" cy="65" r="3" fill="#facc15" />
          <text x="56" y="58" textAnchor="middle" fontSize="7" fill="#fef08a" fontWeight="bold">⁴He (7.1)</text>

          {/* C-12 */}
          <circle cx="75" cy="55" r="3" fill="#facc15" />
          <text x="75" y="48" textAnchor="middle" fontSize="7" fill="#fef08a">¹²C (7.7)</text>

          {/* Fe-56 Peak */}
          <circle cx="120" cy="40" r="4.5" fill="#4ade80" />
          <text x="120" y="32" textAnchor="middle" fontSize="8" fill="#86efac" fontWeight="bold">
            ⁵⁶Fe Peak (8.8 MeV)
          </text>

          {/* U-235 */}
          <circle cx="280" cy="60" r="3.5" fill="#f87171" />
          <text x="280" y="52" textAnchor="middle" fontSize="7" fill="#fca5a5" fontWeight="bold">
            ²³⁵U (7.6 MeV)
          </text>

          {/* Fusion Arrow */}
          <line x1="50" y1="110" x2="105" y2="55" stroke="#facc15" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <text x="70" y="105" fontSize="8" fill="#facc15" fontWeight="bold">FUSION →</text>

          {/* Fission Arrow */}
          <line x1="270" y1="62" x2="180" y2="45" stroke="#f43f5e" strokeWidth="1.5" markerEnd="url(#arrow)" />
          <text x="235" y="48" fontSize="8" fill="#f43f5e" fontWeight="bold">← FISSION</text>
        </svg>
      </div>
    </div>
  );
}

export function NuclearFissionChainReactionSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        Nuclear Fission: Uranium-235 Splitting and Neutron Multiplication
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        A thermal neutron triggers fission in U-235, producing high-energy fission fragments (Ba-144 + Kr-89) and releasing 2 to 3 secondary neutrons to sustain a chain reaction.
      </p>

      <div className="flex justify-center bg-slate-900 p-4 rounded-xl border border-slate-800">
        <svg viewBox="0 0 340 160" className="w-full max-w-lg h-40">
          {/* Incident thermal neutron */}
          <circle cx="30" cy="80" r="5" fill="#94a3b8" />
          <text x="30" y="70" textAnchor="middle" fill="#94a3b8" fontSize="8">¹₀n</text>
          <line x1="40" y1="80" x2="80" y2="80" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,2" />

          {/* Target U-235 nucleus */}
          <circle cx="100" cy="80" r="18" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
          <text x="100" y="84" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">²³⁵U</text>

          {/* Unstable compound nucleus U-236 */}
          <ellipse cx="160" cy="80" rx="20" ry="14" fill="#0369a1" stroke="#38bdf8" strokeDasharray="3,2" strokeWidth="1.5" />
          <text x="160" y="83" textAnchor="middle" fill="#e0f2fe" fontSize="8">[²³⁶U]*</text>

          {/* Fission Fragments */}
          {/* Ba-144 */}
          <circle cx="230" cy="45" r="14" fill="#10b981" />
          <text x="230" y="49" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">¹⁴⁴Ba</text>

          {/* Kr-89 */}
          <circle cx="230" cy="115" r="12" fill="#6366f1" />
          <text x="230" y="119" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">⁸⁹Kr</text>

          {/* 3 Secondary fast neutrons */}
          {[
            [270, 70],
            [285, 80],
            [270, 90]
          ].map(([nx, ny], i) => (
            <g key={i}>
              <circle cx={nx} cy={ny} r="4" fill="#fbbf24" />
              <line x1="200" y1="80" x2={nx - 5} y2={ny} stroke="#fbbf24" strokeWidth="1" />
            </g>
          ))}
          <text x="305" y="84" fill="#fbbf24" fontSize="8" fontWeight="bold">3 fast ¹₀n</text>

          {/* Energy banner */}
          <rect x="220" y="70" width="40" height="18" rx="4" fill="#ef4444" />
          <text x="240" y="82" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">~200 MeV</text>
        </svg>
      </div>
    </div>
  );
}
