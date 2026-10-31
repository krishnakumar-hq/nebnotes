'use client';

import { MathRenderer } from './MathRenderer';
import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Info, Compass, Sparkles, Zap, Layers, TrendingDown, Play, Pause } from 'lucide-react';

/**
 * Interactive Equipotential Surfaces & Field Lines Engine
 * Toggle between Isolated Point Charge, Electric Dipole, and Uniform Field.
 * Visualizes 2D equipotential contours and orthogonal electric field lines.
 */
export function EquipotentialSurfacesInteractiveEngine() {
  const [config, setConfig] = useState<'single' | 'dipole' | 'plates'>('dipole');
  const [probeDistance, setProbeDistance] = useState<number>(6); // cm
  const [isOrbiting, setIsOrbiting] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isOrbiting) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Animate test charge orbiting on equipotential contour (W = 0)
      const r = 6 + 3 * Math.sin(timeRef.current * 0.9);
      setProbeDistance(Math.round(r * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isOrbiting]);

  // Calculate potential at probe distance for single charge (+5 nC)
  const qN = 5e-9;
  const k = 9.0e9;
  const rM = Math.max(0.01, probeDistance * 0.01);
  const potentialV = Math.round((k * qN) / rM);
  const fieldNc = Math.round((k * qN) / (rM * rM));

  return (
    <div className="my-8 rounded-2xl border border-sky-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-800">
            <Layers className="h-3.5 w-3.5" />
            Interactive Potential Engine
          </span>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Equipotential Surfaces & Electric Field Lines (E⃗ ⟂ Equipotentials)
          </h3>
          <p className="text-sm text-slate-600">
            Observe that electric field lines always cross equipotential contours perpendicularly (<MathRenderer inline content="E = -dV/dr" />).
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsOrbiting(!isOrbiting)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-sm"
          >
            {isOrbiting ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isOrbiting ? 'Pause Motion' : 'Play Motion'}
          </button>
          <button
            onClick={() => {
              setConfig('dipole');
              setProbeDistance(6);
              setIsOrbiting(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition shadow-sm"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            Reset
          </button>
        </div>
      </div>

      {/* Configuration Selector */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setConfig('dipole')}
          className={`py-1.5 px-4 rounded-xl text-xs font-bold transition ${
            config === 'dipole' ? 'bg-sky-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Electric Dipole (+ and -)
        </button>
        <button
          onClick={() => setConfig('single')}
          className={`py-1.5 px-4 rounded-xl text-xs font-bold transition ${
            config === 'single' ? 'bg-sky-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Isolated Positive Charge (+Q)
        </button>
        <button
          onClick={() => setConfig('plates')}
          className={`py-1.5 px-4 rounded-xl text-xs font-bold transition ${
            config === 'plates' ? 'bg-sky-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          Parallel Capacitor Plates
        </button>
      </div>

      {/* SVG Map */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-sky-100 bg-slate-900 p-4 shadow-inner">
        <svg
          viewBox="0 0 620 280"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Equipotential Surfaces Diagram"
        >
          <defs>
            <marker id="efArrowSky" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#38bdf8" />
            </marker>
          </defs>

          {/* CASE 1: ELECTRIC DIPOLE */}
          {config === 'dipole' && (
            <g>
              {/* Central V = 0 vertical plane */}
              <line x1="310" y1="20" x2="310" y2="260" stroke="#10b981" strokeWidth="2" strokeDasharray="5 3" />
              <text x="316" y="36" fill="#10b981" fontSize="11" fontWeight="bold">V = 0 V (Zero Plane)</text>

              {/* Equipotential oval contours around +Q (left) */}
              <ellipse cx="200" cy="140" rx="35" ry="30" fill="none" stroke="#f87171" strokeWidth="1.5" opacity="0.9" />
              <text x="238" y="144" fill="#f87171" fontSize="9" fontWeight="bold">+40V</text>

              <ellipse cx="200" cy="140" rx="60" ry="50" fill="none" stroke="#f87171" strokeWidth="1.5" opacity="0.75" />
              <text x="263" y="144" fill="#f87171" fontSize="9" fontWeight="bold">+20V</text>

              <ellipse cx="200" cy="140" rx="90" ry="75" fill="none" stroke="#f87171" strokeWidth="1.5" opacity="0.6" />
              <text x="293" y="144" fill="#f87171" fontSize="9" fontWeight="bold">+10V</text>

              {/* Equipotential oval contours around -Q (right) */}
              <ellipse cx="420" cy="140" rx="35" ry="30" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.9" />
              <text x="365" y="144" fill="#38bdf8" fontSize="9" fontWeight="bold">-40V</text>

              <ellipse cx="420" cy="140" rx="60" ry="50" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.75" />
              <text x="340" y="144" fill="#38bdf8" fontSize="9" fontWeight="bold">-20V</text>

              <ellipse cx="420" cy="140" rx="90" ry="75" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.6" />
              <text x="315" y="144" fill="#38bdf8" fontSize="9" fontWeight="bold">-10V</text>

              {/* Orthogonal Electric Field Lines */}
              <line x1="200" y1="140" x2="420" y2="140" stroke="#bae6fd" strokeWidth="1.8" markerEnd="url(#efArrowSky)" />
              <path d="M 200 140 C 230 60, 390 60, 420 140" fill="none" stroke="#bae6fd" strokeWidth="1.5" />
              <path d="M 200 140 C 230 220, 390 220, 420 140" fill="none" stroke="#bae6fd" strokeWidth="1.5" />

              {/* Charges */}
              <circle cx="200" cy="140" r="16" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
              <text x="194" y="145" fill="#ffffff" fontSize="14" fontWeight="bold">+</text>

              <circle cx="420" cy="140" r="16" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
              <text x="416" y="144" fill="#ffffff" fontSize="16" fontWeight="bold">-</text>

              <text x="210" y="270" fill="#94a3b8" fontSize="11">
                Field lines (cyan) are everywhere perpendicular to equipotentials (red/blue).
              </text>
            </g>
          )}

          {/* CASE 2: SINGLE POSITIVE CHARGE */}
          {config === 'single' && (
            <g>
              {/* Concentric spherical equipotentials */}
              {[45, 80, 115, 150].map((r, idx) => (
                <g key={r}>
                  <circle cx="310" cy="140" r={r} fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity={1 - idx * 0.2} />
                  <text x={312 + r} y="136" fill="#38bdf8" fontSize="9" fontWeight="bold">
                    {Math.round(200 / (idx + 1))} V
                  </text>
                </g>
              ))}

              {/* Radial field lines */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <line
                    key={deg}
                    x1={310 + Math.cos(rad) * 20}
                    y1={140 + Math.sin(rad) * 20}
                    x2={310 + Math.cos(rad) * 165}
                    y2={140 + Math.sin(rad) * 165}
                    stroke="#f87171"
                    strokeWidth="1.6"
                    markerEnd="url(#efArrowSky)"
                  />
                );
              })}

              <circle cx="310" cy="140" r="18" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
              <text x="304" y="145" fill="#ffffff" fontSize="16" fontWeight="bold">+</text>
              <text x="220" y="265" fill="#94a3b8" fontSize="11">
                Concentric spherical equipotentials (cyan) orthogonal to radial field lines (red).
              </text>
            </g>
          )}

          {/* CASE 3: PARALLEL PLATES */}
          {config === 'plates' && (
            <g>
              {/* Left Plate (+100 V) */}
              <rect x="80" y="30" width="14" height="220" rx="3" fill="#ef4444" />
              <text x="65" y="22" fill="#ef4444" fontSize="11" fontWeight="bold">+100 V Plate</text>

              {/* Right Plate (0 V Ground) */}
              <rect x="520" y="30" width="14" height="220" rx="3" fill="#0284c7" />
              <text x="510" y="22" fill="#38bdf8" fontSize="11" fontWeight="bold">0 V Plate</text>

              {/* Vertical Equipotential Planes */}
              {[
                { x: 168, v: 80 },
                { x: 256, v: 60 },
                { x: 344, v: 40 },
                { x: 432, v: 20 },
              ].map((pl) => (
                <g key={pl.x}>
                  <line x1={pl.x} y1="35" x2={pl.x} y2="245" stroke="#10b981" strokeWidth="1.8" strokeDasharray="5 3" />
                  <text x={pl.x - 12} y="260" fill="#10b981" fontSize="10" fontWeight="bold">{pl.v} V</text>
                </g>
              ))}

              {/* Horizontal Uniform Electric Field Lines */}
              {[65, 105, 145, 185, 225].map((y) => (
                <line
                  key={y}
                  x1="94"
                  y1={y}
                  x2="520"
                  y2={y}
                  stroke="#38bdf8"
                  strokeWidth="1.6"
                  markerEnd="url(#efArrowSky)"
                />
              ))}

              <text x="240" y="135" fill="#ffffff" fontSize="12" fontWeight="bold">
                E⃗ = V/d (Uniform)
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Slider for Probe Radius if Single Charge */}
      {config === 'single' && (
        <div className="mt-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Probe Radial Distance (r):</span>
            <span className="font-mono text-sky-700 font-bold">{probeDistance} cm</span>
          </div>
          <input
            type="range"
            min="2"
            max="15"
            step="0.5"
            value={probeDistance}
            onChange={(e) => setProbeDistance(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="mt-2 grid grid-cols-2 gap-3 text-center">
            <div className="bg-sky-100/60 p-2 rounded-lg border border-sky-200">
              <span className="text-[11px] font-bold text-sky-800">Potential V(r) = kQ/r:</span>
              <div className="font-mono text-sm font-bold text-sky-950 mt-0.5">{potentialV} Volts</div>
            </div>
            <div className="bg-purple-100/60 p-2 rounded-lg border border-purple-200">
              <span className="text-[11px] font-bold text-purple-800">Field E(r) = -dV/dr:</span>
              <div className="font-mono text-sm font-bold text-purple-950 mt-0.5">{fieldNc} V/m</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Vector SVG: Comparison Graph of Electric Potential V(r) ∝ 1/r vs Electric Field E(r) ∝ 1/r^2
 * Clearly shows that potential drops more gently than field strength.
 */
export function PotentialVsDistanceGraphSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <TrendingDown className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Graphical Comparison: Electric Potential V ∝ 1/r vs Electric Field E ∝ 1/r²
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        Potential decreases inversely with distance ($V \\propto 1/r$), while field strength falls as the inverse square ($E \\propto 1/r^2$). The negative tangent slope of the <MathRenderer inline content="V-r" /> curve gives the value of <MathRenderer inline content="E" />.
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 620 220"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="V vs r and E vs r Comparison Graph"
        >
          {/* Axes */}
          <line x1="60" y1="180" x2="580" y2="180" stroke="#475569" strokeWidth="1.8" />
          <text x="585" y="184" fill="#475569" fontSize="11" fontWeight="bold">Distance r</text>

          <line x1="60" y1="180" x2="60" y2="25" stroke="#475569" strokeWidth="1.8" />
          <text x="35" y="22" fill="#475569" fontSize="11" fontWeight="bold">V, E</text>

          {/* Curve 1: V ∝ 1/r (Blue) */}
          <path d="M 80 40 Q 140 115 540 165" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <text x="380" y="145" fill="#0284c7" fontSize="11" fontWeight="bold">
            Potential V ∝ 1/r (Gentle drop)
          </text>

          {/* Curve 2: E ∝ 1/r^2 (Red) */}
          <path d="M 80 30 Q 100 135 540 176" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="210" y="125" fill="#dc2626" fontSize="11" fontWeight="bold">
            Field E ∝ 1/r² (Steep drop)
          </text>

          {/* Intersection / Tangent representation */}
          <line x1="160" y1="180" x2="160" y2="125" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="160" cy="125" r="3.5" fill="#0284c7" />
          <text x="145" y="196" fill="#475569" fontSize="10" fontWeight="bold">r = r₀</text>

          {/* Tangent line at (160, 125) on V curve */}
          <line x1="100" y1="85" x2="220" y2="165" stroke="#059669" strokeWidth="1.5" />
          <text x="228" y="168" fill="#059669" fontSize="10" fontWeight="bold">
            Slope = -E
          </text>
        </svg>
      </div>

      <div className="mt-3 bg-sky-50/70 p-3 rounded-xl border border-sky-100 text-xs text-slate-700 leading-relaxed">
        <strong>Differential Identity:</strong> Because <code className="bg-white px-1 py-0.5 rounded border">E = -dV/dr</code>, the electric field is quantitatively identical to the negative rate of change (slope) of the potential curve.
      </div>
    </div>
  );
}

/**
 * Vector SVG: Electric Potential of a Charged Conducting Sphere
 * Demonstrates V = constant = kQ/R inside (r <= R) and V = kQ/r outside (r > R).
 */
export function ChargedSphericalConductorPotentialSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Electric Potential Profile of a Charged Conducting Sphere
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        Because <MathRenderer inline content="E = 0" /> inside a conductor, no work is required to move charges inside it, keeping the potential uniform and equal to the surface potential (<MathRenderer inline content="V = kQ/R" />).
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 620 200"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Potential Profile of Charged Conductor Diagram"
        >
          {/* Axes */}
          <line x1="60" y1="160" x2="580" y2="160" stroke="#475569" strokeWidth="1.5" />
          <text x="585" y="164" fill="#475569" fontSize="10" fontWeight="bold">r</text>

          <line x1="60" y1="160" x2="60" y2="25" stroke="#475569" strokeWidth="1.5" />
          <text x="45" y="20" fill="#475569" fontSize="10" fontWeight="bold">V</text>

          {/* Sphere Boundary Marker at r = R (x = 180) */}
          <line x1="180" y1="160" x2="180" y2="40" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
          <text x="172" y="178" fill="#0284c7" fontSize="10" fontWeight="bold">r = R</text>

          {/* Region 1: Flat Plateau inside sphere (0 to R) */}
          <line x1="60" y1="50" x2="180" y2="50" stroke="#0284c7" strokeWidth="3" />
          <text x="75" y="42" fill="#0284c7" fontSize="10" fontWeight="bold">
            V = kQ/R = Constant (E = 0)
          </text>

          {/* Region 2: Hyperbolic Decay outside sphere (r > R) */}
          <path d="M 180 50 Q 250 120 540 150" fill="none" stroke="#0284c7" strokeWidth="3" />
          <text x="320" y="110" fill="#0284c7" fontSize="10" fontWeight="bold">
            V = kQ/r ∝ 1/r
          </text>

          {/* Plateau value label on y-axis */}
          <circle cx="60" cy="50" r="3" fill="#0284c7" />
          <text x="10" y="54" fill="#0284c7" fontSize="9" fontWeight="bold">V_surface</text>
        </svg>
      </div>
    </div>
  );
}
