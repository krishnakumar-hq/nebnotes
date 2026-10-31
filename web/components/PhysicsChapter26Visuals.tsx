'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Compass, Sparkles } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

export function HubbleLawExpansionSimulator() {
  const [distanceMpc, setDistanceMpc] = useState<number>(100); // Megaparsecs (10 to 500)
  const [isExpanding, setIsExpanding] = useState<boolean>(true);
  const [expansionFlow, setExpansionFlow] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isExpanding) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setExpansionFlow((prev) => (prev + dt * 25) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isExpanding]);

  // Hubble constant H0 ≈ 70 km/s/Mpc (2.3 × 10⁻¹⁸ s⁻¹)
  const H0 = 70; // km/s/Mpc
  const recessionalSpeedKmS = distanceMpc * H0; // km/s
  const cKmS = 300000; // km/s

  // Redshift z = v / c
  const z = recessionalSpeedKmS / cKmS;

  // Wavelength of H-alpha: 656.3 nm rest
  const restLambda = 656.3;
  const observedLambda = restLambda * (1 + z);

  // Lookback time in billions of years (approx d_Mpc * 3.26 million ly / 1000)
  const lookbackGyr = (distanceMpc * 3.26) / 1000;

  // Reset simulator
  const handleReset = () => {
    setDistanceMpc(100);
    setIsExpanding(true);
    setExpansionFlow(0);
  };

  // Graphical parameters for 2D cosmos SVG (Center at (140, 75))
  const cx = 140;
  const cy = 75;
  // Scaled radial distance for target galaxy (max radius = 62px)
  const targetRadius = 15 + (distanceMpc / 500) * 47;
  const targetAngle = -0.45; // radians (upper right quadrant)
  const targetX = cx + Math.cos(targetAngle) * targetRadius;
  const targetY = cy + Math.sin(targetAngle) * targetRadius;

  // Arrow length proportional to recessional velocity v = H0 * d
  const arrowLen = 6 + (distanceMpc / 500) * 26;
  const arrowTipX = targetX + Math.cos(targetAngle) * arrowLen;
  const arrowTipY = targetY + Math.sin(targetAngle) * arrowLen;

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-800">
            <Compass className="h-3.5 w-3.5" />
            CDC Section 26.8 Laboratory
          </div>
          <h3 className="mt-1 text-lg font-bold text-sky-950">
            Hubble Expansion & Cosmological Redshift Simulator
          </h3>
          <p className="text-sm text-slate-600">
            Vary the distance to remote galaxies to observe Hubble&apos;s linear velocity-distance law (
            <MathRenderer inline content="v = H_0 \cdot d" />
            ), cosmological spectral stretching, and cosmic lookback time.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanding(!isExpanding)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isExpanding ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isExpanding ? 'Pause Expansion' : 'Play Expansion'}
          </button>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition shadow-xs"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Controls */}
        <div className="space-y-4 rounded-xl bg-sky-50/50 p-4 border border-sky-100">
          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Galactic Distance (d):</span>
              <span className="font-mono text-sky-700">{distanceMpc} Mpc ({Math.round(distanceMpc * 3.26)} Mly)</span>
            </label>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={distanceMpc}
              onChange={(e) => setDistanceMpc(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>Nearby (10 Mpc)</span>
              <span>Virgo Cluster (16.5 Mpc)</span>
              <span>Deep Cosmos (500 Mpc)</span>
            </div>
          </div>

          {/* Metric calculations summary */}
          <div className="rounded-xl border border-sky-200 bg-white p-3 text-xs space-y-2">
            <span className="font-bold text-sky-950 block">Cosmological Principles:</span>
            <div className="flex justify-between text-slate-700">
              <span>Hubble Law:</span>
              <span className="font-mono font-semibold text-slate-900">
                <MathRenderer inline content="v = H_0 \cdot d" />
              </span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Hubble Constant (H₀):</span>
              <span className="font-mono font-semibold text-slate-900">70 km/s/Mpc (2.3 × 10⁻¹⁸ s⁻¹)</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Doppler Redshift:</span>
              <span className="font-mono font-semibold text-slate-900">
                <MathRenderer inline content="z = \frac{\Delta\lambda}{\lambda_0} = \frac{v}{c}" />
              </span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Rest Wavelength (H-α):</span>
              <span className="font-mono font-semibold text-slate-900">656.3 nm</span>
            </div>
          </div>
        </div>

        {/* Display Canvas */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-4 text-white">
          {/* 2D Celestial Expansion Map */}
          <div className="relative flex items-center justify-center py-1 bg-slate-950/70 rounded-lg border border-slate-800">
            <svg viewBox="0 0 280 150" className="w-full max-w-[280px] h-36">
              <defs>
                <marker
                  id="arrow-red"
                  viewBox="0 0 10 10"
                  refX="6"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444" />
                </marker>
              </defs>

              {/* Expanding metric coordinate rings */}
              <circle
                cx={cx}
                cy={cy}
                r={22}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray="3,3"
                style={{ strokeDashoffset: isExpanding ? -expansionFlow * 0.2 : 0 }}
              />
              <circle
                cx={cx}
                cy={cy}
                r={42}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray="4,4"
                style={{ strokeDashoffset: isExpanding ? -expansionFlow * 0.3 : 0 }}
              />
              <circle
                cx={cx}
                cy={cy}
                r={62}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray="5,5"
                style={{ strokeDashoffset: isExpanding ? -expansionFlow * 0.4 : 0 }}
              />

              {/* Observer: Milky Way at center */}
              <circle cx={cx} cy={cy} r="5" fill="#38bdf8" />
              <circle cx={cx} cy={cy} r="9" fill="none" stroke="#0284c7" strokeWidth="1.5" opacity="0.6" />
              <text x={cx} y={cy + 16} textAnchor="middle" fontSize="8" fill="#7dd3fc" fontWeight="bold">
                Observer (Milky Way)
              </text>

              {/* Comparison Landmark: Virgo Cluster (~16.5 Mpc) */}
              <circle cx={cx - 18} cy={cy + 12} r="3" fill="#a78bfa" />
              <line x1={cx - 18} y1={cy + 12} x2={cx - 24} y2={cy + 16} stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrow-red)" />
              <text x={cx - 28} y={cy + 9} fontSize="7" fill="#c4b5fd">Virgo (16 Mpc)</text>

              {/* Comparison Landmark: Ursa Major (~60 Mpc) */}
              <circle cx={cx - 38} cy={cy - 20} r="3.5" fill="#a78bfa" />
              <line x1={cx - 38} y1={cy - 20} x2={cx - 50} y2={cy - 26} stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrow-red)" />
              <text x={cx - 56} y={cy - 28} fontSize="7" fill="#c4b5fd">Ursa Maj (60 Mpc)</text>

              {/* Target Galaxy Selected by Slider */}
              <circle cx={targetX} cy={targetY} r="4.5" fill="#f59e0b" />
              <circle cx={targetX} cy={targetY} r="7.5" fill="none" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
              {/* Radial Recessional Vector */}
              <line
                x1={targetX}
                y1={targetY}
                x2={arrowTipX}
                y2={arrowTipY}
                stroke="#ef4444"
                strokeWidth="2"
                markerEnd="url(#arrow-red)"
              />
              <text x={targetX + 6} y={targetY - 6} fontSize="8" fill="#fde047" fontWeight="bold">
                Target ({distanceMpc} Mpc)
              </text>
            </svg>
          </div>

          {/* Visual Spectrum Stretching */}
          <div className="py-2 bg-slate-950/60 rounded-lg border border-slate-800 p-3 space-y-2.5 mt-2">
            <div>
              <span className="text-[10px] text-slate-400 block mb-1">Laboratory Rest Spectrum (Earth Reference):</span>
              <div className="relative h-5 w-full rounded bg-gradient-to-r from-blue-600 via-emerald-500 to-red-600 flex items-center">
                {/* H-alpha rest absorption line at 656nm */}
                <div className="absolute left-[75%] h-full w-1 bg-black shadow" />
                <span className="absolute left-[76%] text-[8px] font-bold text-black drop-shadow-sm">656.3 nm (H-α)</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 block mb-1">
                Observed Galactic Spectrum (Redshifted by +{(observedLambda - restLambda).toFixed(1)} nm):
              </span>
              <div className="relative h-5 w-full rounded bg-gradient-to-r from-blue-600 via-emerald-500 to-red-600 flex items-center">
                {/* Redshifted position */}
                {(() => {
                  const shiftedPct = Math.min(75 + z * 100, 95);
                  return (
                    <div
                      className="absolute h-full w-1 bg-black shadow"
                      style={{ left: `${shiftedPct}%` }}
                    >
                      <span className="absolute -top-3.5 -left-4 text-[8px] font-bold text-amber-300">
                        {observedLambda.toFixed(1)} nm
                      </span>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-2 mt-2.5 text-xs">
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Recessional Velocity (v):</span>
              <span className="text-sm font-bold text-sky-400 font-mono">
                {recessionalSpeedKmS.toLocaleString()} km/s
              </span>
            </div>
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Redshift Parameter (z):</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">
                {z.toFixed(4)}
              </span>
            </div>
            <div className="col-span-2 bg-slate-800/80 p-2 rounded-lg border border-slate-700 flex justify-between items-center">
              <span className="text-slate-400 text-[10px]">Cosmic Lookback Time:</span>
              <span className="text-xs font-bold text-amber-400 font-mono">
                {lookbackGyr.toFixed(2)} Billion Years Ago
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StandardModelParticleTableSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        The Standard Model of Elementary Particles
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        All visible matter in the universe is constructed from 6 Quarks, 6 Leptons, and 4 Gauge Vector Bosons.
      </p>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 460 220" className="w-full min-w-[420px] max-w-lg mx-auto h-52">
          {/* Quarks Column Header */}
          <rect x="10" y="10" width="130" height="20" rx="3" fill="#818cf8" opacity="0.3" />
          <text x="75" y="24" textAnchor="middle" fill="#3730a3" fontSize="10" fontWeight="bold">QUARKS (Fermions)</text>

          {/* Up (+2/3) & Down (-1/3) */}
          <rect x="15" y="40" width="55" height="45" rx="4" fill="#6366f1" />
          <text x="42" y="65" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">u</text>
          <text x="42" y="78" textAnchor="middle" fill="#c7d2fe" fontSize="8">+2/3 e</text>

          <rect x="80" y="40" width="55" height="45" rx="4" fill="#6366f1" />
          <text x="107" y="65" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">d</text>
          <text x="107" y="78" textAnchor="middle" fill="#c7d2fe" fontSize="8">-1/3 e</text>

          {/* Charm (+2/3) & Strange (-1/3) */}
          <rect x="15" y="95" width="55" height="45" rx="4" fill="#4f46e5" />
          <text x="42" y="120" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">c</text>
          <text x="42" y="133" textAnchor="middle" fill="#c7d2fe" fontSize="8">+2/3 e</text>

          <rect x="80" y="95" width="55" height="45" rx="4" fill="#4f46e5" />
          <text x="107" y="120" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">s</text>
          <text x="107" y="133" textAnchor="middle" fill="#c7d2fe" fontSize="8">-1/3 e</text>

          {/* Top (+2/3) & Bottom (-1/3) */}
          <rect x="15" y="150" width="55" height="45" rx="4" fill="#4338ca" />
          <text x="42" y="175" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">t</text>
          <text x="42" y="188" textAnchor="middle" fill="#c7d2fe" fontSize="8">+2/3 e</text>

          <rect x="80" y="150" width="55" height="45" rx="4" fill="#4338ca" />
          <text x="107" y="175" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">b</text>
          <text x="107" y="188" textAnchor="middle" fill="#c7d2fe" fontSize="8">-1/3 e</text>

          {/* Leptons Column Header */}
          <rect x="155" y="10" width="130" height="20" rx="3" fill="#34d399" opacity="0.3" />
          <text x="220" y="24" textAnchor="middle" fill="#065f46" fontSize="10" fontWeight="bold">LEPTONS (Fermions)</text>

          {/* e & nu_e */}
          <rect x="160" y="40" width="55" height="45" rx="4" fill="#10b981" />
          <text x="187" y="65" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">e⁻</text>
          <text x="187" y="78" textAnchor="middle" fill="#d1fae5" fontSize="8">-1 e</text>

          <rect x="225" y="40" width="55" height="45" rx="4" fill="#10b981" />
          <text x="252" y="65" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold">ν_e</text>
          <text x="252" y="78" textAnchor="middle" fill="#d1fae5" fontSize="8">0</text>

          {/* mu & nu_mu */}
          <rect x="160" y="95" width="55" height="45" rx="4" fill="#059669" />
          <text x="187" y="120" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">μ⁻</text>
          <text x="187" y="133" textAnchor="middle" fill="#d1fae5" fontSize="8">-1 e</text>

          <rect x="225" y="95" width="55" height="45" rx="4" fill="#059669" />
          <text x="252" y="120" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold">ν_μ</text>
          <text x="252" y="133" textAnchor="middle" fill="#d1fae5" fontSize="8">0</text>

          {/* tau & nu_tau */}
          <rect x="160" y="150" width="55" height="45" rx="4" fill="#047857" />
          <text x="187" y="175" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">τ⁻</text>
          <text x="187" y="188" textAnchor="middle" fill="#d1fae5" fontSize="8">-1 e</text>

          <rect x="225" y="150" width="55" height="45" rx="4" fill="#047857" />
          <text x="252" y="175" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold">ν_τ</text>
          <text x="252" y="188" textAnchor="middle" fill="#d1fae5" fontSize="8">0</text>

          {/* Gauge Bosons Column Header */}
          <rect x="300" y="10" width="145" height="20" rx="3" fill="#f87171" opacity="0.3" />
          <text x="372" y="24" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="bold">GAUGE BOSONS</text>

          {/* Photon & Gluon */}
          <rect x="310" y="40" width="55" height="45" rx="4" fill="#f43f5e" />
          <text x="337" y="65" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">γ</text>
          <text x="337" y="78" textAnchor="middle" fill="#ffe4e6" fontSize="8">Photon (EM)</text>

          <rect x="375" y="40" width="55" height="45" rx="4" fill="#f43f5e" />
          <text x="402" y="65" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">g</text>
          <text x="402" y="78" textAnchor="middle" fill="#ffe4e6" fontSize="8">Gluon (Strong)</text>

          {/* W & Z Bosons */}
          <rect x="310" y="95" width="55" height="45" rx="4" fill="#e11d48" />
          <text x="337" y="120" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="bold">W±</text>
          <text x="337" y="133" textAnchor="middle" fill="#ffe4e6" fontSize="8">Weak Force</text>

          <rect x="375" y="95" width="55" height="45" rx="4" fill="#e11d48" />
          <text x="402" y="120" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="bold">Z⁰</text>
          <text x="402" y="133" textAnchor="middle" fill="#ffe4e6" fontSize="8">Weak Force</text>

          {/* Higgs Boson */}
          <rect x="345" y="150" width="55" height="45" rx="4" fill="#be123c" />
          <text x="372" y="175" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">H</text>
          <text x="372" y="188" textAnchor="middle" fill="#ffe4e6" fontSize="8">Higgs (Mass)</text>
        </svg>
      </div>
    </div>
  );
}

export function BlackHoleEventHorizonSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        Black Hole Geometry: Schwarzschild Radius & Event Horizon
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        Gravitational self-attraction creates an event horizon at R<sub>s</sub> = 2GM / c&sup2; within which escape velocity equals light speed.
      </p>

      <div className="flex justify-center bg-slate-900 p-4 rounded-xl border border-slate-800">
        <svg viewBox="0 0 320 160" className="w-full max-w-md h-40">
          {/* Curved spacetime background grid lines */}
          <path d="M 20,40 Q 160,110 300,40" fill="none" stroke="#334155" strokeWidth="1" />
          <path d="M 20,80 Q 160,130 300,80" fill="none" stroke="#334155" strokeWidth="1" />
          <path d="M 20,120 Q 160,145 300,120" fill="none" stroke="#334155" strokeWidth="1" />

          {/* Accretion disk glow */}
          <ellipse cx="160" cy="80" rx="90" ry="25" fill="#f59e0b" opacity="0.3" />
          <ellipse cx="160" cy="80" rx="60" ry="16" fill="#fbbf24" opacity="0.5" />

          {/* Event horizon boundary */}
          <circle cx="160" cy="80" r="28" fill="#000000" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3,2" />
          <text x="160" y="65" textAnchor="middle" fill="#fca5a5" fontSize="7" fontWeight="bold">Event Horizon</text>

          {/* Central singularity */}
          <circle cx="160" cy="80" r="2" fill="#ffffff" />
          <text x="160" y="93" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">Singularity (r=0)</text>

          {/* Schwarzschild radius dimension line */}
          <line x1="160" y1="80" x2="188" y2="80" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="188" cy="80" r="2" fill="#38bdf8" />
          <text x="210" y="83" fontSize="8" fill="#38bdf8" fontWeight="bold">R_s = 2GM/c²</text>

          {/* Light path trapped inside */}
          <path d="M 120,40 Q 155,70 160,80" fill="none" stroke="#facc15" strokeWidth="1.5" strokeDasharray="2,2" />
          <text x="110" y="35" fontSize="7" fill="#facc15">Trapped Photon</text>
        </svg>
      </div>
    </div>
  );
}
