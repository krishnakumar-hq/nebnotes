'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { RotateCcw, Info, Compass, Sparkles, Zap, Scale, Activity, Play, Pause } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

/**
 * Interactive Millikan Oil Drop & Electric Field Balance Simulator
 * Simulates a charged oil droplet suspended between horizontal conducting plates.
 * Adjust voltage V to balance downward gravitational force mg with upward electric force qE = q(V/d).
 */
export function UniformElectricFieldParticleSimulator() {
  const [voltage, setVoltage] = useState<number>(1500); // Volts (0 to 3000)
  const [isParticleFlowing, setIsParticleFlowing] = useState<boolean>(true);
  const [particleOffset, setParticleOffset] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isParticleFlowing) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setParticleOffset((p) => (p + dt * 60) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isParticleFlowing]);
  const [numElectrons, setNumElectrons] = useState<number>(7); // 1 to 12
  const [radiusUm, setRadiusUm] = useState<number>(1.27); // micrometres (0.8 to 2.0)

  const d = 0.021; // plate separation = 2.1 cm = 0.021 m
  const rho = 950; // oil density = 950 kg/m^3
  const g = 9.8; // m/s^2
  const e = 1.602e-19; // C

  const rM = radiusUm * 1e-6;
  const vol = (4 / 3) * Math.PI * Math.pow(rM, 3);
  const massKg = rho * vol;
  const weightN = massKg * g;

  const chargeC = numElectrons * e;
  const electricField = voltage / d; // V/m
  const electricForceN = chargeC * electricField;

  const netForceN = electricForceN - weightN; // upward is positive
  const isBalanced = Math.abs(netForceN) < 1e-15;
  const isRising = netForceN > 1e-15;

  // Calculate exact balance voltage
  const balanceVoltage = Math.round((weightN * d) / chargeC);

  // Visual position of droplet (centered at y = 140)
  // Shift slightly based on net force direction
  const dropY = isBalanced ? 140 : isRising ? 115 : 165;

  return (
    <div className="my-8 rounded-2xl border border-sky-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-800">
            <Scale className="h-3.5 w-3.5" />
            CDC Section 20.4 Particle Simulator
          </span>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Uniform Electric Field: Particle Deflection & Equilibrium (Fig. 20.7)
          </h3>
          <p className="text-sm text-slate-600">
            Charged particles entering a uniform electric field between parallel plates (<MathRenderer inline content="E = V/d" />) experience electric force <MathRenderer inline content="F = qE" />, deflecting along parabolic trajectories or reaching vertical balance when <MathRenderer inline content="qE = mg" />.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsParticleFlowing(!isParticleFlowing)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors shadow-xs"
          >
            {isParticleFlowing ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isParticleFlowing ? 'Pause Stream' : 'Play Stream'}
          </button>
          <button
            onClick={() => setVoltage(balanceVoltage)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 transition-colors shadow-xs"
          >
            Auto-Balance ({balanceVoltage} V)
          </button>
          <button
            onClick={() => {
              setVoltage(1500);
              setNumElectrons(7);
              setRadiusUm(1.27);
              setIsParticleFlowing(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            Reset
          </button>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Plate Voltage (V):</span>
            <span className="font-mono text-sky-700 font-bold">{voltage} V</span>
          </div>
          <input
            type="range"
            min="0"
            max="3000"
            step="10"
            value={voltage}
            onChange={(e) => setVoltage(parseInt(e.target.value, 10))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>0 V</span>
            <span>1500 V</span>
            <span>3000 V</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Excess Electrons (n):</span>
            <span className="font-mono text-indigo-700 font-bold">{numElectrons} e⁻</span>
          </div>
          <input
            type="range"
            min="1"
            max="12"
            step="1"
            value={numElectrons}
            onChange={(e) => setNumElectrons(parseInt(e.target.value, 10))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>1 e⁻</span>
            <span>6 e⁻</span>
            <span>12 e⁻</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Droplet Radius (r):</span>
            <span className="font-mono text-slate-700 font-bold">{radiusUm.toFixed(2)} μm</span>
          </div>
          <input
            type="range"
            min="0.8"
            max="2.0"
            step="0.05"
            value={radiusUm}
            onChange={(e) => setRadiusUm(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>0.8 μm (Light)</span>
            <span>1.27 μm</span>
            <span>2.0 μm (Heavy)</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas for Chamber Visualization */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-sky-100 bg-gradient-to-b from-slate-900 to-slate-950 p-4">
        <svg
          viewBox="0 0 620 280"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Millikan Oil Drop Chamber Simulation"
        >
          <defs>
            <marker id="arrowUp" markerWidth="6" markerHeight="6" refX="3" refY="0" orient="auto">
              <polygon points="0 6, 3 0, 6 6" fill="#38bdf8" />
            </marker>
            <marker id="arrowDown" markerWidth="6" markerHeight="6" refX="3" refY="6" orient="auto">
              <polygon points="0 0, 3 6, 6 0" fill="#f87171" />
            </marker>
          </defs>

          {/* Top Positive Plate */}
          <rect x="60" y="40" width="500" height="16" rx="3" fill="#dc2626" />
          <text x="250" y="52" fill="#ffffff" fontSize="11" fontWeight="bold">
            + Positive Plate (V = +{voltage} V) +
          </text>

          {/* Bottom Negative Grounded Plate */}
          <rect x="60" y="225" width="500" height="16" rx="3" fill="#0284c7" />
          <text x="260" y="237" fill="#ffffff" fontSize="11" fontWeight="bold">
            - Grounded Plate (0 V) -
          </text>

          {/* Downward Uniform Electric Field Lines */}
          {[120, 180, 240, 300, 360, 420, 480].map((x) => (
            <line
              key={x}
              x1={x}
              y1="60"
              x2={x}
              y2="220"
              stroke="#38bdf8"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              opacity="0.35"
            />
          ))}

          {/* Plate separation dimension */}
          <line x1="45" y1="56" x2="45" y2="225" stroke="#94a3b8" strokeWidth="1.2" />
          <text x="15" y="145" fill="#94a3b8" fontSize="10" fontWeight="bold">d = 2.1 cm</text>

          {/* Oil Droplet */}
          <circle
            cx="310"
            cy={dropY}
            r={12 + radiusUm * 3}
            fill="#fbbf24"
            stroke="#d97706"
            strokeWidth="2.5"
          />
          <text x="303" y={dropY + 4} fill="#78350f" fontSize="11" fontWeight="bold">
            -{numElectrons}e
          </text>

          {/* Upward Electric Force Vector: Fe = qE */}
          {electricForceN > 1e-16 && (
            <>
              <line
                x1="310"
                y1={dropY - 18}
                x2="310"
                y2={Math.max(65, dropY - 18 - Math.min(50, (electricForceN / weightN) * 35))}
                stroke="#38bdf8"
                strokeWidth="3"
                markerEnd="url(#arrowUp)"
              />
              <text x="325" y={dropY - 32} fill="#38bdf8" fontSize="10" fontWeight="bold">
                F_e = qE
              </text>
            </>
          )}

          {/* Downward Gravitational Force Vector: W = mg */}
          <line
            x1="310"
            y1={dropY + 18}
            x2="310"
            y2={Math.min(215, dropY + 18 + 35)}
            stroke="#f87171"
            strokeWidth="3"
            markerEnd="url(#arrowDown)"
          />
          <text x="325" y={dropY + 40} fill="#f87171" fontSize="10" fontWeight="bold">
            W = mg
          </text>

          {/* Status Label Banner */}
          <rect x="210" y="250" width="200" height="22" rx="4" fill={isBalanced ? '#065f46' : isRising ? '#1e3a8a' : '#7f1d1d'} />
          <text x="220" y="265" fill="#ffffff" fontSize="11" fontWeight="bold">
            {isBalanced
              ? '● Stationary in Equilibrium (qE = mg)'
              : isRising
              ? '▲ Accelerating Upward (qE > mg)'
              : '▼ Falling Downward (mg > qE)'}
          </text>
        </svg>
      </div>

      {/* Real-Time Quantitative Readouts */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="bg-sky-50 border border-sky-100 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-sky-700 uppercase tracking-wide">Electric Field (E)</div>
          <div className="text-base font-bold text-sky-950 font-mono mt-0.5">
            {(electricField / 1000).toFixed(2)} kV/m
          </div>
          <div className="text-[10px] text-sky-600">E = V / d</div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-amber-800 uppercase tracking-wide">Droplet Weight (mg)</div>
          <div className="text-base font-bold text-amber-950 font-mono mt-0.5">
            {(weightN * 1e14).toFixed(2)} × 10⁻¹⁴ N
          </div>
          <div className="text-[10px] text-amber-700">m = 4/3 π r³ ρ</div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-purple-800 uppercase tracking-wide">Electric Force (qE)</div>
          <div className="text-base font-bold text-purple-950 font-mono mt-0.5">
            {(electricForceN * 1e14).toFixed(2)} × 10⁻¹⁴ N
          </div>
          <div className="text-[10px] text-purple-700">q = {numElectrons}e = {(chargeC * 1e18).toFixed(2)} aC</div>
        </div>

        <div className={`rounded-lg p-2.5 border ${isBalanced ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-[11px] font-medium text-slate-700 uppercase tracking-wide">Balance Voltage</div>
          <div className="text-base font-bold font-mono mt-0.5 text-slate-900">{balanceVoltage} V</div>
          <div className="text-[10px] text-slate-500">V_bal = mgd / q</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Vector SVG: Parabolic Trajectory of Electron Beam in Transverse Field
 * Shows electron entering with velocity vx, experiencing vertical acceleration ay = eE/m,
 * and exiting along parabolic curve y = (1/2)(eE/m)(x/vx)^2.
 */
export function ElectronBeamDeflectionSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Activity className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Kinematics: Electron Trajectory in a Uniform Transverse Electric Field
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        Horizontal velocity <MathRenderer inline content="v_x" /> remains constant while vertical acceleration <MathRenderer inline content="a_y = eE/m" /> produces a parabolic trajectory.
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 620 220"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Electron Beam Parabolic Deflection Diagram"
        >
          {/* Top Plate (+) */}
          <rect x="140" y="30" width="260" height="10" rx="2" fill="#ef4444" />
          <text x="240" y="24" fill="#ef4444" fontSize="10" fontWeight="bold">+ Positive Plate +</text>

          {/* Bottom Plate (-) */}
          <rect x="140" y="170" width="260" height="10" rx="2" fill="#0284c7" />
          <text x="240" y="196" fill="#0284c7" fontSize="10" fontWeight="bold">- Negative Plate -</text>

          {/* Downward Electric Field Lines */}
          {[180, 220, 260, 300, 340, 380].map((x) => (
            <line key={x} x1={x} y1="42" x2={x} y2="168" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
          ))}
          <text x="280" y="105" fill="#0284c7" fontSize="11" fontWeight="bold">Uniform Field E⃗</text>

          {/* Fluorescent Screen on Right */}
          <rect x="540" y="20" width="8" height="170" rx="2" fill="#10b981" />
          <text x="525" y="16" fill="#047857" fontSize="10" fontWeight="bold">Screen</text>

          {/* Central Undeviated Reference Axis */}
          <line x1="30" y1="105" x2="540" y2="105" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" />

          {/* Electron Beam Path */}
          {/* Section 1: Entering horizontally from left (30, 105) to (140, 105) */}
          <line x1="30" y1="105" x2="140" y2="105" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="45" y="98" fill="#d97706" fontSize="10" fontWeight="bold">Electron Beam (v_x)</text>

          {/* Section 2: Parabolic path inside plates from (140, 105) to (400, 65) */}
          <path d="M 140 105 Q 270 105 400 65" fill="none" stroke="#f59e0b" strokeWidth="2.5" />

          {/* Section 3: Straight line tangent path from exit (400, 65) to screen (540, 43) */}
          <line x1="400" y1="65" x2="540" y2="43" stroke="#f59e0b" strokeWidth="2.5" />

          {/* Spot on Screen */}
          <circle cx="544" cy="43" r="4" fill="#34d399" />
          <text x="555" y="47" fill="#059669" fontSize="11" fontWeight="bold">Deflected Spot</text>

          {/* Plate Length L */}
          <line x1="140" y1="185" x2="400" y2="185" stroke="#64748b" strokeWidth="1.2" />
          <text x="260" y="182" fill="#64748b" fontSize="10" fontWeight="bold">Length L</text>

          {/* Deflection Dimension y */}
          <line x1="405" y1="105" x2="405" y2="65" stroke="#dc2626" strokeWidth="1.5" />
          <text x="412" y="88" fill="#dc2626" fontSize="11" fontWeight="bold">y</text>
        </svg>
      </div>

      <div className="mt-3 bg-sky-50/70 p-3 rounded-xl border border-sky-100 text-xs text-slate-700 leading-relaxed">
        <strong>Mathematical Trajectory:</strong> Horizontal motion: <code className="bg-white px-1 py-0.5 rounded border">x = v_x · t</code>. Vertical acceleration: <code className="bg-white px-1 py-0.5 rounded border">a_y = eE/m</code>. Eliminating time yields the parabola: <span className="font-semibold text-sky-950 font-mono">y = (1/2)(eE / m v_x²) x²</span>.
      </div>
    </div>
  );
}

/**
 * Vector SVG: Gauss's Law Applied to a Uniformly Charged Spherical Shell
 * Shows spherical conductor of radius R, outer Gaussian surface (r > R), and inner surface (r < R).
 */
export function GaussLawSphericalShellSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Gauss&apos;s Law Application: Uniformly Charged Spherical Shell
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        Electric field outside acts as if all charge <MathRenderer inline content="Q" /> were at the center (<MathRenderer inline content="E = kQ/r^2" />). Inside, no charge is enclosed, establishing an electrostatic shield (<MathRenderer inline content="E = 0" />).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Geometry Diagram */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-2">
          <svg viewBox="0 0 280 220" className="w-full h-auto select-none" aria-label="Spherical Shell Gaussian Surfaces">
            {/* Center O */}
            <circle cx="140" cy="110" r="2.5" fill="#0f172a" />
            <text x="134" y="125" fill="#0f172a" fontSize="10" fontWeight="bold">O</text>

            {/* Inner Gaussian Surface (r < R) */}
            <circle cx="140" cy="110" r="35" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="144" y="95" fill="#64748b" fontSize="9">r &lt; R (E = 0)</text>

            {/* Charged Shell (Radius R) */}
            <circle cx="140" cy="110" r="60" fill="#e0f2fe" fillOpacity="0.4" stroke="#0284c7" strokeWidth="2.5" />
            <text x="178" y="70" fill="#0284c7" fontSize="10" fontWeight="bold">Shell (Radius R, +Q)</text>
            {/* Positive charge markers along perimeter */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => {
              const rad = (ang * Math.PI) / 180;
              return (
                <text key={ang} x={136 + Math.cos(rad) * 60} y={114 + Math.sin(rad) * 60} fill="#dc2626" fontSize="11" fontWeight="bold">
                  +
                </text>
              );
            })}

            {/* Outer Gaussian Surface (r > R) */}
            <circle cx="140" cy="110" r="95" fill="none" stroke="#059669" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="144" y="215" fill="#059669" fontSize="10" fontWeight="bold">Outer Surface (r &gt; R)</text>
          </svg>
        </div>

        {/* E vs r Graph */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-2">
          <svg viewBox="0 0 280 220" className="w-full h-auto select-none" aria-label="E vs r Graph for Spherical Shell">
            {/* Axes */}
            <line x1="40" y1="180" x2="260" y2="180" stroke="#475569" strokeWidth="1.5" />
            <text x="265" y="184" fill="#475569" fontSize="10" fontWeight="bold">r</text>
            <line x1="40" y1="180" x2="40" y2="25" stroke="#475569" strokeWidth="1.5" />
            <text x="32" y="20" fill="#475569" fontSize="10" fontWeight="bold">E</text>

            {/* r = R dashed line */}
            <line x1="110" y1="180" x2="110" y2="50" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="105" y="196" fill="#0284c7" fontSize="10" fontWeight="bold">r = R</text>

            {/* Region 1: E = 0 for r < R */}
            <line x1="40" y1="180" x2="110" y2="180" stroke="#dc2626" strokeWidth="3" />
            <text x="55" y="170" fill="#dc2626" fontSize="10" fontWeight="bold">E = 0</text>

            {/* Discontinuity jump at r = R to E_max = kQ/R^2 */}
            <circle cx="110" cy="180" r="3" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <circle cx="110" cy="50" r="3.5" fill="#dc2626" />
            <text x="118" y="55" fill="#dc2626" fontSize="9" fontWeight="bold">E_max = kQ/R²</text>

            {/* Region 2: E proportional to 1/r^2 curve */}
            <path d="M 110 50 Q 150 140 250 170" fill="none" stroke="#dc2626" strokeWidth="2.5" />
            <text x="180" y="115" fill="#0369a1" fontSize="10" fontWeight="bold">E ∝ 1/r²</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

export const MillikanOilDropSimulation = UniformElectricFieldParticleSimulator;
