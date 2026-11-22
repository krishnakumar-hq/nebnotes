'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Info, Sliders, CheckCircle2 } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

// Hook for respecting user reduced motion preferences
function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);
  return prefersReduced;
}

/* ========================================================================= */
/* 1. SMALL MOVING VEHICLE WITH SPEED LABEL (POWER & KINETIC ENERGY)          */
/* ========================================================================= */

export function SmallMovingVehicleVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [pos, setPos] = useState(0); // 0 to 100%
  const [speedKmh, setSpeedKmh] = useState(15); // Default 15 km/h as recommended
  const [tractiveForce, setTractiveForce] = useState(500); // 500 N
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setPos((prev) => {
          const speedFactor = speedKmh / 15; // 15 km/h completes track in ~5s
          let next = prev + dt * 20 * speedFactor;
          if (next >= 100) return 0;
          return next;
        });
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion, speedKmh]);

  const speedMs = (speedKmh * 5) / 18;
  const powerWatts = tractiveForce * speedMs;
  const powerHp = powerWatts / 746;

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Animation • Section 5.4
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Vehicle Power & Velocity Relationship ($P = F \cdot v$)
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition"
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setPos(0)}
            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 transition"
            title="Reset position"
            aria-label="Reset position"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Track SVG */}
      <div className="relative bg-gradient-to-b from-sky-50/60 to-slate-100/80 rounded-xl p-3 border border-sky-100 overflow-hidden">
        <svg viewBox="0 0 500 120" className="w-full h-auto select-none">
          {/* Sky background lines */}
          <line x1="0" y1="95" x2="500" y2="95" stroke="#94a3b8" strokeWidth="3" />
          <line x1="0" y1="105" x2="500" y2="105" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="10 10" />

          {/* Road Surface */}
          <rect x="0" y="95" width="500" height="25" fill="#475569" />
          <line x1="0" y1="107" x2="500" y2="107" stroke="#fbbf24" strokeWidth="2" strokeDasharray="20 15" />

          {/* Moving Vehicle */}
          <g transform={`translate(${20 + (pos / 100) * 400}, 45)`}>
            {/* Speed Badge above vehicle */}
            <rect x="0" y="-22" width="76" height="18" rx="9" fill="#0284c7" />
            <text x="38" y="-10" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
              {speedKmh} km/h
            </text>

            {/* Vehicle Body (Compact bus/car) */}
            <rect x="0" y="0" width="76" height="34" rx="6" fill="#0369a1" />
            <rect x="6" y="5" width="20" height="15" rx="2" fill="#bae6fd" />
            <rect x="30" y="5" width="20" height="15" rx="2" fill="#bae6fd" />
            <rect x="54" y="5" width="16" height="15" rx="2" fill="#bae6fd" />

            {/* Headlights */}
            <circle cx="74" cy="22" r="3" fill="#fde047" />

            {/* Wheels */}
            <circle cx="16" cy="38" r="8" fill="#1e293b" />
            <circle cx="16" cy="38" r="3.5" fill="#94a3b8" />
            <circle cx="60" cy="38" r="8" fill="#1e293b" />
            <circle cx="60" cy="38" r="3.5" fill="#94a3b8" />

            {/* Forward Driving Force Arrow */}
            <line x1="78" y1="18" x2="115" y2="18" stroke="#059669" strokeWidth="3" />
            <polygon points="115,14 123,18 115,22" fill="#059669" />
            <text x="100" y="10" fill="#059669" fontSize="10" fontWeight="bold">F<tspan dy="2" fontSize="8px">d</tspan></text>

            {/* Opposing Resistance Arrow */}
            <line x1="-5" y1="26" x2="-35" y2="26" stroke="#e11d48" strokeWidth="2.5" />
            <polygon points="-35,22 -43,26 -35,30" fill="#e11d48" />
            <text x="-45" y="18" fill="#e11d48" fontSize="9" fontWeight="bold">F<tspan dy="2" fontSize="7px">res</tspan></text>
          </g>
        </svg>

        {/* Live Calculation Panel */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-center">
          <div className="bg-white/90 p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Forward Speed (<MathRenderer content="$v$" />)</span>
            <span className="text-xs font-bold font-mono text-sky-900">{speedKmh} km/h ({speedMs.toFixed(2)} m/s)</span>
          </div>
          <div className="bg-white/90 p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Tractive Force (<MathRenderer content="$F$" />)</span>
            <span className="text-xs font-bold font-mono text-emerald-800">{tractiveForce} N</span>
          </div>
          <div className="bg-white/90 p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Mechanical Power (<MathRenderer content="$P$" />)</span>
            <span className="text-xs font-bold font-mono text-sky-950">{powerWatts.toFixed(0)} W ({powerHp.toFixed(2)} HP)</span>
          </div>
          <div className="bg-white/90 p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Rate of Work</span>
            <span className="text-xs font-bold font-mono text-slate-800">{powerWatts.toFixed(0)} J/s</span>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-sky-100 text-xs">
          <div>
            <div className="flex justify-between text-slate-600 mb-1">
              <span>Vehicle Speed (<MathRenderer content="$v$" />):</span>
              <span className="font-mono font-bold text-sky-800">{speedKmh} km/h</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={speedKmh}
              onChange={(e) => setSpeedKmh(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between text-slate-600 mb-1">
              <span>Engine Force (<MathRenderer content="$F$" />):</span>
              <span className="font-mono font-bold text-sky-800">{tractiveForce} N</span>
            </div>
            <input
              type="range"
              min="100"
              max="2000"
              step="100"
              value={tractiveForce}
              onChange={(e) => setTractiveForce(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="text-[11px] text-slate-600 leading-relaxed bg-white/80 p-2 rounded-lg border border-sky-100 mt-2">
          <strong>Physics Principle:</strong> At constant velocity, the engine supplies power <MathRenderer content="$P = F \cdot v = Fv\cos 0^\circ$" />. A speed of 15 km/h with 500 N resistance requires approximately 2083 W (2.79 HP).
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 2. WORK DONE BY AN ANGLED FORCE SIMULATOR                                 */
/* ========================================================================= */

export function AngledPullWorkVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [disp, setDisp] = useState(0); // 0 to 10 m
  const [angleDeg, setAngleDeg] = useState(30); // 0 to 90 degrees
  const [forceN, setForceN] = useState(100); // 100 N
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setDisp((prev) => {
          let next = prev + dt * 2;
          if (next >= 10) return 0;
          return next;
        });
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion]);

  const rad = (angleDeg * Math.PI) / 180;
  const fParallel = forceN * Math.cos(rad);
  const fPerp = forceN * Math.sin(rad);
  const workDone = fParallel * disp;

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Simulator • Sections 5.1 & 5.2
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Work Done by an Inclined Force (<MathRenderer content="$W = Fd\\cos\\theta$" />)
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition"
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setDisp(0)}
            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 transition"
            title="Reset"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="relative bg-gradient-to-b from-sky-50/50 to-slate-50 p-3 rounded-xl border border-sky-100">
        <svg viewBox="0 0 500 160" className="w-full h-auto select-none">
          {/* Ground */}
          <line x1="20" y1="130" x2="480" y2="130" stroke="#64748b" strokeWidth="2" />
          <pattern id="ground-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="10" stroke="#cbd5e1" strokeWidth="1" />
          </pattern>
          <rect x="20" y="130" width="460" height="15" fill="url(#ground-hatch)" />

          {/* Crate box */}
          {(() => {
            const boxX = 60 + (disp / 10) * 260;
            const boxY = 85;
            const boxW = 50;
            const boxH = 45;
            const ropeLength = 90;
            const fx = Math.cos(rad) * ropeLength;
            const fy = Math.sin(rad) * ropeLength;

            return (
              <g>
                {/* Displacement measure line */}
                <line x1="60" y1="148" x2={boxX} y2="148" stroke="#0284c7" strokeWidth="1.5" />
                <polygon points="60,146 56,148 60,150" fill="#0284c7" />
                <polygon points={`${boxX},146 ${boxX + 4},148 ${boxX},150`} fill="#0284c7" />
                <text x={(60 + boxX) / 2} y="158" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">
                  d = {disp.toFixed(1)} m
                </text>

                {/* Crate */}
                <rect x={boxX} y={boxY} width={boxW} height={boxH} rx="3" fill="#d97706" stroke="#78350f" strokeWidth="2" />
                <line x1={boxX} y1={boxY} x2={boxX + boxW} y2={boxY + boxH} stroke="#b45309" strokeWidth="1.5" />
                <line x1={boxX + boxW} y1={boxY} x2={boxX} y2={boxY + boxH} stroke="#b45309" strokeWidth="1.5" />
                <text x={boxX + boxW / 2} y={boxY + boxH / 2 + 4} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
                  Mass
                </text>

                {/* Force Vector Arrow at angle */}
                <line x1={boxX + boxW} y1={boxY + boxH / 2} x2={boxX + boxW + fx} y2={boxY + boxH / 2 - fy} stroke="#dc2626" strokeWidth="3" />
                <polygon
                  points={`${boxX + boxW + fx},${boxY + boxH / 2 - fy - 4} ${boxX + boxW + fx + 8},${boxY + boxH / 2 - fy} ${boxX + boxW + fx},${boxY + boxH / 2 - fy + 4}`}
                  fill="#dc2626"
                  transform={`rotate(${-angleDeg}, ${boxX + boxW + fx}, ${boxY + boxH / 2 - fy})`}
                />

                {/* Resolved Component: Parallel F*cos(theta) */}
                <line x1={boxX + boxW} y1={boxY + boxH / 2} x2={boxX + boxW + fx} y2={boxY + boxH / 2} stroke="#059669" strokeWidth="2.5" strokeDasharray="4 2" />
                <polygon points={`${boxX + boxW + fx},${boxY + boxH / 2 - 3} ${boxX + boxW + fx + 6},${boxY + boxH / 2} ${boxX + boxW + fx},${boxY + boxH / 2 + 3}`} fill="#059669" />
                <text x={boxX + boxW + fx / 2} y={boxY + boxH / 2 + 15} fill="#059669" fontSize="10" fontWeight="bold">
                  F cos θ ({fParallel.toFixed(1)} N)
                </text>

                {/* Resolved Component: Perpendicular F*sin(theta) */}
                <line x1={boxX + boxW + fx} y1={boxY + boxH / 2} x2={boxX + boxW + fx} y2={boxY + boxH / 2 - fy} stroke="#7c3aed" strokeWidth="2" strokeDasharray="4 2" />
                <text x={boxX + boxW + fx + 5} y={boxY + boxH / 2 - fy / 2} fill="#7c3aed" fontSize="10" fontWeight="bold">
                  F sin θ
                </text>

                {/* Angle arc */}
                <path
                  d={`M ${boxX + boxW + 28} ${boxY + boxH / 2} A 28 28 0 0 0 ${boxX + boxW + Math.cos(rad) * 28} ${boxY + boxH / 2 - Math.sin(rad) * 28}`}
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="1.5"
                />
                <text x={boxX + boxW + 34} y={boxY + boxH / 2 - 6} fill="#dc2626" fontSize="11" fontWeight="bold">
                  θ = {angleDeg}°
                </text>
              </g>
            );
          })()}
        </svg>

        {/* Live Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2 text-center text-xs">
          <div className="bg-white p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Total Applied Force (<MathRenderer content="$F$" />)</span>
            <span className="font-bold font-mono text-rose-700">{forceN} N</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Effective Component (<MathRenderer content="$F\\cos\\theta$" />)</span>
            <span className="font-bold font-mono text-emerald-700">{fParallel.toFixed(1)} N</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Displacement (<MathRenderer content="$d$" />)</span>
            <span className="font-bold font-mono text-sky-800">{disp.toFixed(1)} m</span>
          </div>
          <div className="bg-sky-50 p-2 rounded-lg border border-sky-200">
            <span className="text-[10px] text-sky-800 font-bold block">Mechanical Work (<MathRenderer content="$W$" />)</span>
            <span className="font-extrabold font-mono text-sky-950 text-sm">{workDone.toFixed(1)} J</span>
          </div>
        </div>

        {/* Interactive Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-sky-100 text-xs">
          <div>
            <div className="flex justify-between text-slate-600 mb-1">
              <span>Pulling Angle (<MathRenderer content="$\\theta$" />):</span>
              <span className="font-mono font-bold text-sky-800">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between text-slate-600 mb-1">
              <span>Applied Force (<MathRenderer content="$F$" />):</span>
              <span className="font-mono font-bold text-sky-800">{forceN} N</span>
            </div>
            <input
              type="range"
              min="20"
              max="200"
              step="10"
              value={forceN}
              onChange={(e) => setForceN(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="text-[11px] text-slate-600 leading-relaxed bg-white/80 p-2 rounded-lg border border-sky-100 mt-2">
          <strong>Key Observation:</strong> When <MathRenderer content="$\theta = 0^\circ$" />, <MathRenderer content="$\cos 0^\circ = 1$" /> (maximum work). When <MathRenderer content="$\theta = 90^\circ$" />, <MathRenderer content="$\cos 90^\circ = 0$" /> (zero physical work, as with a porter carrying a load horizontally).
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 3. SPRING VARIABLE FORCE & OSCILLATION SIMULATOR                          */
/* ========================================================================= */

export function SpringVariableForceVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [phase, setPhase] = useState(0); // 0 to 2*PI
  const animRef = useRef<number | null>(null);

  const k = 50; // 50 N/m
  const m = 2; // 2 kg
  const amplitude = 0.8; // 0.8 m
  const omega = Math.sqrt(k / m); // ~5 rad/s

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setPhase((prev) => (prev + dt * omega) % (2 * Math.PI));
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion, omega]);

  const x = amplitude * Math.cos(phase);
  const v = -amplitude * omega * Math.sin(phase);
  const springForce = -k * x;
  const potentialEnergy = 0.5 * k * x * x;
  const kineticEnergy = 0.5 * m * v * v;
  const totalEnergy = potentialEnergy + kineticEnergy;

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Simulator • Section 5.3 & 5.5.2
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Spring Variable Force ($F = -kx$) & Energy Transformation
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition"
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setPhase(0)}
            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 transition"
            title="Reset"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="relative bg-gradient-to-b from-sky-50/50 to-slate-50 p-3 rounded-xl border border-sky-100">
        <svg viewBox="0 0 500 130" className="w-full h-auto select-none">
          {/* Wall at left */}
          <rect x="15" y="20" width="15" height="80" fill="#64748b" />
          <line x1="30" y1="20" x2="30" y2="100" stroke="#334155" strokeWidth="2" />
          <line x1="15" y1="100" x2="480" y2="100" stroke="#64748b" strokeWidth="2" />

          {/* Equilibrium marker */}
          <line x1="250" y1="25" x2="250" y2="100" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="250" y="20" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="bold">
            x = 0 (Equilibrium)
          </text>

          {/* Spring Coils */}
          {(() => {
            const blockX = 250 + (x / amplitude) * 110;
            const startX = 30;
            const coilLength = blockX - startX;
            const coils = 12;
            const step = coilLength / coils;
            let d = `M ${startX} 60 `;
            for (let i = 0; i < coils; i++) {
              const cx1 = startX + (i + 0.25) * step;
              const cx2 = startX + (i + 0.75) * step;
              const cy1 = i % 2 === 0 ? 42 : 78;
              const cy2 = i % 2 === 0 ? 78 : 42;
              d += `Q ${cx1} ${cy1}, ${startX + (i + 0.5) * step} 60 Q ${cx2} ${cy2}, ${startX + (i + 1) * step} 60 `;
            }

            return (
              <g>
                <path d={d} fill="none" stroke="#0284c7" strokeWidth="3" />
                {/* Mass Block */}
                <rect x={blockX} y="35" width="50" height="50" rx="4" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
                <text x={blockX + 25} y="64" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
                  {m} kg
                </text>

                {/* Restoring Force Arrow */}
                {Math.abs(x) > 0.05 && (
                  <g>
                    <line
                      x1={blockX + 25}
                      y1="25"
                      x2={blockX + 25 + (springForce > 0 ? 35 : -35)}
                      y2="25"
                      stroke="#dc2626"
                      strokeWidth="2.5"
                    />
                    <polygon
                      points={
                        springForce > 0
                          ? `${blockX + 60},22 ${blockX + 66},25 ${blockX + 60},28`
                          : `${blockX - 10},22 ${blockX - 16},25 ${blockX - 10},28`
                      }
                      fill="#dc2626"
                    />
                    <text
                      x={blockX + 25 + (springForce > 0 ? 40 : -40)}
                      y="16"
                      textAnchor="middle"
                      fill="#dc2626"
                      fontSize="9"
                      fontWeight="bold"
                    >
                      F = {springForce.toFixed(0)} N
                    </text>
                  </g>
                )}
              </g>
            );
          })()}
        </svg>

        {/* Live Energy Transformation Meters */}
        <div className="grid grid-cols-3 gap-2 mt-2 text-center text-xs">
          <div className="bg-sky-50 p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-sky-800 font-semibold block">Elastic PE (<MathRenderer content="$\frac{1}{2}kx^2$" />)</span>
            <span className="font-bold font-mono text-sky-900">{potentialEnergy.toFixed(1)} J</span>
            <div className="w-full bg-sky-200 h-1.5 rounded-full mt-1 overflow-hidden">
              <div className="bg-sky-600 h-full transition-all duration-75" style={{ width: `${(potentialEnergy / totalEnergy) * 100}%` }} />
            </div>
          </div>
          <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-100">
            <span className="text-[10px] text-emerald-800 font-semibold block">Kinetic Energy (<MathRenderer content="$\frac{1}{2}mv^2$" />)</span>
            <span className="font-bold font-mono text-emerald-900">{kineticEnergy.toFixed(1)} J</span>
            <div className="w-full bg-emerald-200 h-1.5 rounded-full mt-1 overflow-hidden">
              <div className="bg-emerald-600 h-full transition-all duration-75" style={{ width: `${(kineticEnergy / totalEnergy) * 100}%` }} />
            </div>
          </div>
          <div className="bg-purple-50 p-2 rounded-lg border border-purple-100">
            <span className="text-[10px] text-purple-800 font-semibold block">Total Energy (<MathRenderer content="$K + U$" />)</span>
            <span className="font-bold font-mono text-purple-950">{totalEnergy.toFixed(1)} J</span>
            <div className="w-full bg-purple-200 h-1.5 rounded-full mt-1 overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: '100%' }} />
            </div>
          </div>
        </div>

        <div className="text-[11px] text-slate-600 leading-relaxed bg-white/80 p-2 rounded-lg border border-sky-100 mt-2">
          <strong>Work of Variable Spring Force:</strong> Integrating Hooke\\&apos;s Law <MathRenderer content="$W = \int -kx\,dx = -\frac{1}{2}kx^2$" /> shows that work done against the spring is stored as elastic potential energy, with total mechanical energy constant at 16.0 J.
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 4. SIMPLE PENDULUM CONSERVATION OF ENERGY SIMULATOR                       */
/* ========================================================================= */

export function PendulumConservationVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [angle, setAngle] = useState(0); // -maxAngle to +maxAngle
  const animRef = useRef<number | null>(null);

  const maxAngleDeg = 35;
  const maxAngleRad = (maxAngleDeg * Math.PI) / 180;
  const L = 1.0; // 1 m length
  const g = 9.8;
  const m = 1.0; // 1 kg
  const omega = Math.sqrt(g / L); // ~3.13 rad/s

  useEffect(() => {
    let last = performance.now();
    let currentPhase = 0;
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        currentPhase += dt * omega;
        const currentAngle = maxAngleRad * Math.cos(currentPhase);
        setAngle(currentAngle);
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion, omega, maxAngleRad]);

  const hMax = L * (1 - Math.cos(maxAngleRad));
  const hCurrent = L * (1 - Math.cos(angle));
  const pe = m * g * hCurrent;
  const totalE = m * g * hMax;
  const ke = Math.max(0, totalE - pe);
  const currentSpeed = Math.sqrt((2 * ke) / m);

  // SVG coordinates
  const pivotX = 250;
  const pivotY = 20;
  const visualL = 100;
  const bobX = pivotX + visualL * Math.sin(angle);
  const bobY = pivotY + visualL * Math.cos(angle);

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Simulator • Section 5.6
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Energy Transformation in a Simple Pendulum (Fig 5.6a)
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition"
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      <div className="relative bg-gradient-to-b from-sky-50/50 to-slate-50 p-3 rounded-xl border border-sky-100">
        <svg viewBox="0 0 500 160" className="w-full h-auto select-none">
          {/* Rigid Support */}
          <line x1="210" y1="20" x2="290" y2="20" stroke="#475569" strokeWidth="4" />
          <circle cx={pivotX} cy={pivotY} r="4" fill="#0f172a" />

          {/* Reference baseline */}
          <line x1="120" y1={pivotY + visualL} x2="380" y2={pivotY + visualL} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
          <text x="390" y={pivotY + visualL + 3} fill="#94a3b8" fontSize="9">h = 0</text>

          {/* Trajectory Arc */}
          <path
            d={`M ${pivotX + visualL * Math.sin(-maxAngleRad)} ${pivotY + visualL * Math.cos(-maxAngleRad)} A ${visualL} ${visualL} 0 0 0 ${pivotX + visualL * Math.sin(maxAngleRad)} ${pivotY + visualL * Math.cos(maxAngleRad)}`}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2"
            strokeDasharray="3 3"
          />

          {/* Extreme Position Labels */}
          <text x={pivotX - visualL * Math.sin(maxAngleRad) - 25} y={pivotY + visualL * Math.cos(maxAngleRad)} fill="#64748b" fontSize="9" fontWeight="bold">
            B (All PE)
          </text>
          <text x={pivotX + visualL * Math.sin(maxAngleRad) + 5} y={pivotY + visualL * Math.cos(maxAngleRad)} fill="#64748b" fontSize="9" fontWeight="bold">
            A (All PE)
          </text>
          <text x={pivotX} y={pivotY + visualL + 18} textAnchor="middle" fill="#059669" fontSize="9" fontWeight="bold">
            O (All KE, v_max)
          </text>

          {/* Suspension String */}
          <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#334155" strokeWidth="1.5" />

          {/* Pendulum Bob */}
          <circle cx={bobX} cy={bobY} r="10" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
        </svg>

        {/* Live Energy Split */}
        <div className="grid grid-cols-3 gap-2 mt-2 text-center text-xs">
          <div className="bg-sky-50 p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-sky-800 font-semibold block">Potential Energy (<MathRenderer content="$mgh$" />)</span>
            <span className="font-bold font-mono text-sky-900">{pe.toFixed(2)} J</span>
            <div className="w-full bg-sky-200 h-1.5 rounded-full mt-1 overflow-hidden">
              <div className="bg-sky-600 h-full transition-all duration-75" style={{ width: `${(pe / totalE) * 100}%` }} />
            </div>
          </div>
          <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-100">
            <span className="text-[10px] text-emerald-800 font-semibold block">Kinetic Energy (<MathRenderer content="$\\frac{1}{2}mv^2$" />)</span>
            <span className="font-bold font-mono text-emerald-900">{ke.toFixed(2)} J ({currentSpeed.toFixed(2)} m/s)</span>
            <div className="w-full bg-emerald-200 h-1.5 rounded-full mt-1 overflow-hidden">
              <div className="bg-emerald-600 h-full transition-all duration-75" style={{ width: `${(ke / totalE) * 100}%` }} />
            </div>
          </div>
          <div className="bg-purple-50 p-2 rounded-lg border border-purple-100">
            <span className="text-[10px] text-purple-800 font-semibold block">Total Energy (<MathRenderer content="$K + U$" />)</span>
            <span className="font-bold font-mono text-purple-950">{totalE.toFixed(2)} J (Constant)</span>
            <div className="w-full bg-purple-200 h-1.5 rounded-full mt-1 overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: '100%' }} />
            </div>
          </div>
        </div>

        <div className="text-[11px] text-slate-600 leading-relaxed bg-white/80 p-2 rounded-lg border border-sky-100 mt-2">
          <strong>Textbook Fig 5.6a Verification:</strong> At extremes A and B, speed is zero and all energy is potential. At lowest point O, potential energy is minimal and speed is maximal. Total mechanical energy remains invariant throughout the oscillation.
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 5. 1D COLLISION DYNAMICS SIMULATOR (ELASTIC VS INELASTIC)                 */
/* ========================================================================= */

export function CollisionDynamicsVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [mode, setMode] = useState<'elastic' | 'inelastic'>('elastic');
  const [t, setT] = useState(0); // -2s (approach) to +2s (separation)
  const animRef = useRef<number | null>(null);

  const m1 = 2.0; // 2 kg
  const m2 = 1.0; // 1 kg
  const u1 = 3.0; // 3 m/s forward
  const u2 = 0.0; // stationary target

  // Calculated final velocities
  // Elastic: v1 = (m1 - m2)/(m1 + m2)*u1, v2 = 2*m1/(m1 + m2)*u1
  const v1Elastic = ((m1 - m2) / (m1 + m2)) * u1; // 1 m/s
  const v2Elastic = ((2 * m1) / (m1 + m2)) * u1; // 4 m/s

  // Inelastic (stick together): V = (m1*u1)/(m1 + m2) = 6/3 = 2 m/s
  const vCommon = (m1 * u1) / (m1 + m2);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setT((prev) => {
          let next = prev + dt;
          if (next >= 2.2) return -2.2;
          return next;
        });
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion]);

  // Positions along collision axis
  let x1: number;
  let x2: number;
  const collisionX = 250;

  if (t < 0) {
    // Before collision
    x1 = collisionX - 25 + t * (u1 * 35);
    x2 = collisionX + 25 + t * (u2 * 35);
  } else {
    // After collision
    if (mode === 'elastic') {
      x1 = collisionX - 25 + t * (v1Elastic * 35);
      x2 = collisionX + 25 + t * (v2Elastic * 35);
    } else {
      x1 = collisionX - 25 + t * (vCommon * 35);
      x2 = collisionX + 25 + t * (vCommon * 35);
    }
  }

  // Energy calculations
  const keInitial = 0.5 * m1 * u1 * u1; // 9 J
  const keFinal =
    mode === 'elastic'
      ? 0.5 * m1 * v1Elastic * v1Elastic + 0.5 * m2 * v2Elastic * v2Elastic // 1 + 8 = 9 J
      : 0.5 * (m1 + m2) * vCommon * vCommon; // 0.5 * 3 * 4 = 6 J

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Simulator • Section 5.8
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            One-Dimensional Collision Simulator (Elastic vs Inelastic)
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
            <button
              onClick={() => { setMode('elastic'); setT(-2.2); }}
              className={`px-2 py-1 rounded-md transition ${mode === 'elastic' ? 'bg-white text-sky-800 shadow-sm' : 'text-slate-600'}`}
            >
              Elastic (e = 1)
            </button>
            <button
              onClick={() => { setMode('inelastic'); setT(-2.2); }}
              className={`px-2 py-1 rounded-md transition ${mode === 'inelastic' ? 'bg-white text-sky-800 shadow-sm' : 'text-slate-600'}`}
            >
              Inelastic (e = 0)
            </button>
          </div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition"
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button
            onClick={() => setT(-2.2)}
            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 transition"
            title="Reset collision"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="relative bg-gradient-to-b from-sky-50/50 to-slate-50 p-3 rounded-xl border border-sky-100">
        <svg viewBox="0 0 500 120" className="w-full h-auto select-none">
          {/* Surface */}
          <line x1="10" y1="90" x2="490" y2="90" stroke="#64748b" strokeWidth="2" />

          {/* Cart / Sphere 1 */}
          <circle cx={x1} cy="70" r="20" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
          <text x={x1} y="74" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
            m_1 (2kg)
          </text>

          {/* Velocity arrow for Sphere 1 */}
          <line
            x1={x1}
            y1="40"
            x2={x1 + (t < 0 ? u1 * 10 : (mode === 'elastic' ? v1Elastic : vCommon) * 10)}
            y2="40"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <polygon
            points={`${x1 + (t < 0 ? u1 * 10 : (mode === 'elastic' ? v1Elastic : vCommon) * 10)},37 ${x1 + (t < 0 ? u1 * 10 : (mode === 'elastic' ? v1Elastic : vCommon) * 10) + 5},40 ${x1 + (t < 0 ? u1 * 10 : (mode === 'elastic' ? v1Elastic : vCommon) * 10)},43`}
            fill="#0284c7"
          />
          <text x={x1} y="32" textAnchor="middle" fill="#0284c7" fontSize="9" fontWeight="bold">
            {t < 0 ? `${u1} m/s` : (mode === 'elastic' ? `${v1Elastic.toFixed(1)} m/s` : `${vCommon.toFixed(1)} m/s`)}
          </text>

          {/* Cart / Sphere 2 */}
          <circle cx={x2} cy="74" r="16" fill="#059669" stroke="#047857" strokeWidth="2" />
          <text x={x2} y="78" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
            m_2 (1kg)
          </text>

          {/* Velocity arrow for Sphere 2 */}
          {(t >= 0 || u2 > 0) && (
            <g>
              <line
                x1={x2}
                y1="40"
                x2={x2 + (t < 0 ? u2 * 10 : (mode === 'elastic' ? v2Elastic : vCommon) * 10)}
                y2="40"
                stroke="#059669"
                strokeWidth="2"
              />
              <polygon
                points={`${x2 + (t < 0 ? u2 * 10 : (mode === 'elastic' ? v2Elastic : vCommon) * 10)},37 ${x2 + (t < 0 ? u2 * 10 : (mode === 'elastic' ? v2Elastic : vCommon) * 10) + 5},40 ${x2 + (t < 0 ? u2 * 10 : (mode === 'elastic' ? v2Elastic : vCommon) * 10)},43`}
                fill="#059669"
              />
              <text x={x2} y="32" textAnchor="middle" fill="#059669" fontSize="9" fontWeight="bold">
                {t < 0 ? `${u2} m/s` : (mode === 'elastic' ? `${v2Elastic.toFixed(1)} m/s` : `${vCommon.toFixed(1)} m/s`)}
              </text>
            </g>
          )}

          {/* Collision impact flash indicator */}
          {Math.abs(t) < 0.1 && (
            <circle cx={collisionX} cy="70" r="14" fill="#fde047" opacity="0.6" />
          )}
        </svg>

        {/* Live Metrics Comparison */}
        <div className="grid grid-cols-3 gap-2 mt-2 text-center text-xs">
          <div className="bg-white p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Total Momentum (<MathRenderer content="$\\sum p$" />)</span>
            <span className="font-bold font-mono text-sky-950">6.0 kg·m/s (Conserved)</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Initial Kinetic Energy (<MathRenderer content="$K_i$" />)</span>
            <span className="font-bold font-mono text-slate-800">{keInitial.toFixed(1)} J</span>
          </div>
          <div className={`p-2 rounded-lg border ${mode === 'elastic' ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
            <span className="text-[10px] font-semibold block text-slate-600">Final Kinetic Energy (<MathRenderer content="$K_f$" />)</span>
            <span className={`font-bold font-mono ${mode === 'elastic' ? 'text-emerald-800' : 'text-rose-800'}`}>
              {keFinal.toFixed(1)} J ({mode === 'elastic' ? '100% Conserved' : '33.3% Lost to Heat'})
            </span>
          </div>
        </div>

        <div className="text-[11px] text-slate-600 leading-relaxed bg-white/80 p-2 rounded-lg border border-sky-100 mt-2">
          <strong>Physical Distinction:</strong> Linear momentum is strictly conserved in both collisions. In the elastic collision, kinetic energy is conserved (9 J). In the inelastic collision, 3 J of kinetic energy is converted into heat and deformation as the bodies stick together.
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 6. STATIC SVG TEXTBOOK FIGURES                                             */
/* ========================================================================= */

// Fig 5.1: Concept of Work
export function Fig51WorkConceptSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 460 140" className="w-full max-w-lg h-auto select-none">
        {/* Floor */}
        <line x1="20" y1="110" x2="440" y2="110" stroke="#64748b" strokeWidth="2" />
        <pattern id="f51-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#e2e8f0" strokeWidth="1" />
        </pattern>
        <rect x="20" y="110" width="420" height="15" fill="url(#f51-hatch)" />

        {/* Initial Crate */}
        <rect x="60" y="65" width="55" height="45" rx="3" fill="#fed7aa" stroke="#c2410c" strokeWidth="2" />
        <text x="87" y="92" textAnchor="middle" fill="#7c2d12" fontSize="11" fontWeight="bold">Crate</text>

        {/* Final Crate (Dashed outline) */}
        <rect x="300" y="65" width="55" height="45" rx="3" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Displacement arrow */}
        <line x1="87" y1="125" x2="327" y2="125" stroke="#0284c7" strokeWidth="2" />
        <polygon points="87,122 81,125 87,128" fill="#0284c7" />
        <polygon points="327,122 333,125 327,128" fill="#0284c7" />
        <text x="207" y="137" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="bold">d (Displacement)</text>

        {/* Pulling force arrow at angle */}
        <line x1="115" y1="87" x2="220" y2="35" stroke="#dc2626" strokeWidth="2.5" />
        <polygon points="220,30 228,31 224,39" fill="#dc2626" />
        <text x="215" y="24" fill="#dc2626" fontSize="12" fontWeight="bold">F</text>

        {/* Resolved Horizontal Component */}
        <line x1="115" y1="87" x2="210" y2="87" stroke="#059669" strokeWidth="2" strokeDasharray="4 2" />
        <polygon points="210,84 216,87 210,90" fill="#059669" />
        <text x="165" y="102" fill="#059669" fontSize="10" fontWeight="bold">F cos θ = F<tspan dy="2" fontSize="8px">x</tspan></text>

        {/* Angle arc */}
        <path d="M 155 87 A 40 40 0 0 0 150 70" fill="none" stroke="#dc2626" strokeWidth="1.5" />
        <text x="160" y="78" fill="#dc2626" fontSize="10" fontWeight="bold">θ</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.1: A concept of work — Resolved force component F cos θ acting along displacement d.'}
      </span>
    </div>
  );
}

// Fig 5.2a: Analytical Variable Force
export function Fig52aAnalyticalVariableForceSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 420 130" className="w-full max-w-md h-auto select-none">
        {/* Curved Path */}
        <path d="M 40 100 Q 140 30, 240 80 T 380 40" fill="none" stroke="#334155" strokeWidth="2.5" />
        <circle cx="40" cy="100" r="4" fill="#0f172a" />
        <text x="35" y="118" fill="#0f172a" fontSize="11" fontWeight="bold">A</text>
        <circle cx="380" cy="40" r="4" fill="#0f172a" />
        <text x="385" y="45" fill="#0f172a" fontSize="11" fontWeight="bold">B</text>

        {/* Increment ds */}
        <circle cx="210" cy="74" r="3" fill="#0284c7" />
        <line x1="210" y1="74" x2="250" y2="82" stroke="#0284c7" strokeWidth="3" />
        <polygon points="250,79 256,83 249,86" fill="#0284c7" />
        <text x="230" y="98" fill="#0284c7" fontSize="10" fontWeight="bold">ds</text>

        {/* Force Vector F at angle */}
        <line x1="210" y1="74" x2="245" y2="40" stroke="#dc2626" strokeWidth="2.5" />
        <polygon points="241,38 249,36 247,44" fill="#dc2626" />
        <text x="250" y="32" fill="#dc2626" fontSize="11" fontWeight="bold">F</text>

        {/* Angle arc */}
        <path d="M 230 78 A 20 20 0 0 0 228 58" fill="none" stroke="#dc2626" strokeWidth="1" />
        <text x="238" y="65" fill="#dc2626" fontSize="9" fontWeight="bold">θ</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.2a: Analytical representation of work done by a variable force along curved path W = ∫ F · ds.'}
      </span>
    </div>
  );
}

// Fig 5.2b: Graphical Variable Force Integration
export function Fig52bGraphicalVariableForceSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 420 160" className="w-full max-w-md h-auto select-none">
        {/* Axes */}
        <line x1="50" y1="130" x2="390" y2="130" stroke="#475569" strokeWidth="2" />
        <polygon points="390,127 396,130 390,133" fill="#475569" />
        <text x="390" y="145" fill="#475569" fontSize="11" fontWeight="bold">x</text>

        <line x1="50" y1="130" x2="50" y2="20" stroke="#475569" strokeWidth="2" />
        <polygon points="47,20 50,14 53,20" fill="#475569" />
        <text x="25" y="25" fill="#475569" fontSize="11" fontWeight="bold">F(x)</text>
        <text x="40" y="142" fill="#475569" fontSize="10">0</text>

        {/* Shaded vertical strips under curve */}
        {/* Curve points from x=100 to x=320 */}
        <path
          d="M 100 130 L 100 90 Q 160 30, 240 50 T 330 80 L 330 130 Z"
          fill="#e0f2fe"
          stroke="none"
        />

        {/* Vertical strip at x */}
        <rect x="210" y="47" width="22" height="83" fill="#bae6fd" stroke="#0284c7" strokeWidth="1" />
        <text x="221" y="40" textAnchor="middle" fill="#0369a1" fontSize="9" fontWeight="bold">
          Area = ΔA = F(x)Δx
        </text>

        {/* Smooth F(x) curve */}
        <path d="M 80 110 Q 160 25, 240 48 T 350 90" fill="none" stroke="#0284c7" strokeWidth="2.5" />

        {/* Limits */}
        <line x1="100" y1="130" x2="100" y2="90" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 3" />
        <text x="100" y="144" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">x<tspan dy="2" fontSize="8px">i</tspan></text>

        <line x1="330" y1="130" x2="330" y2="80" stroke="#0284c7" strokeWidth="1" strokeDasharray="3 3" />
        <text x="330" y="144" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">x<tspan dy="2" fontSize="8px">f</tspan></text>

        <text x="221" y="144" textAnchor="middle" fill="#0284c7" fontSize="9">Δx</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.2b: Graphical representation of work done by a variable force (W = ∫ F(x) dx).'}
      </span>
    </div>
  );
}

// Fig 5.3: Kinetic Energy Gain
export function Fig53KineticEnergyGainSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 450 110" className="w-full max-w-md h-auto select-none">
        {/* Track */}
        <line x1="30" y1="80" x2="420" y2="80" stroke="#64748b" strokeWidth="2" />

        {/* Sphere 1 at rest */}
        <circle cx="80" cy="55" r="22" fill="#f43f5e" stroke="#be123c" strokeWidth="2" />
        <text x="80" y="60" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">m</text>
        <text x="80" y="98" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">v<tspan dy="2" fontSize="9px">i</tspan><tspan dy="-2"> = 0</tspan></text>

        {/* Displacement Arrow */}
        <line x1="110" y1="55" x2="280" y2="55" stroke="#0284c7" strokeWidth="2" />
        <polygon points="280,51 288,55 280,59" fill="#0284c7" />
        <text x="195" y="47" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="bold">s (Displacement)</text>

        {/* Sphere 2 in motion */}
        <circle cx="330" cy="55" r="22" fill="#f43f5e" stroke="#be123c" strokeWidth="2" />
        <text x="330" y="60" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">m</text>
        <text x="330" y="98" textAnchor="middle" fill="#be123c" fontSize="11" fontWeight="bold">v<tspan dy="2" fontSize="9px">f</tspan><tspan dy="-2"> = v</tspan></text>

        {/* Formula Box */}
        <rect x="365" y="35" width="75" height="35" rx="4" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="402" y="56" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">KE = ½mv²</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.3: A pictorial diagram showing how a body of mass m accelerates from rest to attain kinetic energy K = 1/2 mv².'}
      </span>
    </div>
  );
}

// Fig 5.4: Potential Energy Concept
export function Fig54PotentialEnergyConceptSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 320 180" className="w-full max-w-xs h-auto select-none">
        {/* Ground */}
        <line x1="30" y1="160" x2="290" y2="160" stroke="#475569" strokeWidth="2" />

        {/* Mass at height */}
        <circle cx="160" cy="45" r="24" fill="#d97706" stroke="#92400e" strokeWidth="2" />
        <text x="160" y="50" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">Mass</text>

        {/* Height dimension */}
        <line x1="80" y1="45" x2="80" y2="160" stroke="#0284c7" strokeWidth="2" />
        <polygon points="77,45 80,39 83,45" fill="#0284c7" />
        <polygon points="77,160 80,166 83,160" fill="#0284c7" />
        <text x="65" y="105" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="bold">Height (h)</text>

        {/* Gravity downward arrow */}
        <line x1="160" y1="75" x2="160" y2="120" stroke="#dc2626" strokeWidth="2" strokeDasharray="3 3" />
        <polygon points="156,120 160,126 164,120" fill="#dc2626" />
        <text x="180" y="100" fill="#dc2626" fontSize="10" fontWeight="bold">Gravity (g)</text>

        {/* Formula notation */}
        <text x="210" y="50" fill="#0f172a" fontSize="11" fontWeight="bold">PE = m · g · h</text>
        <text x="210" y="68" fill="#64748b" fontSize="10">kg · m/s² · m = Joule</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.4: A concept of Potential Energy — Gravitational potential energy stored by elevating mass m through vertical height h.'}
      </span>
    </div>
  );
}

// Fig 5.5: Variation of KE and PE in Oscillator (Preserved Textbook Graph)
export function Fig55OscillatorEnergyCurvesSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 380 180" className="w-full max-w-sm h-auto select-none">
        {/* Coordinate axes */}
        <line x1="40" y1="145" x2="340" y2="145" stroke="#475569" strokeWidth="2" />
        <polygon points="340,142 346,145 340,148" fill="#475569" />
        <text x="325" y="162" fill="#475569" fontSize="11" fontWeight="bold">displacement</text>

        <line x1="190" y1="145" x2="190" y2="20" stroke="#475569" strokeWidth="2" />
        <polygon points="187,20 190,14 193,20" fill="#475569" />
        <text x="150" y="25" fill="#475569" fontSize="11" fontWeight="bold">energy</text>
        <text x="188" y="160" textAnchor="middle" fill="#475569" fontSize="10">0</text>

        {/* Limits -A and +A */}
        <text x="80" y="160" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">-A</text>
        <text x="300" y="160" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">+A</text>

        {/* Total Energy Line */}
        <line x1="80" y1="40" x2="300" y2="40" stroke="#7c3aed" strokeWidth="2" />
        <text x="190" y="34" textAnchor="middle" fill="#7c3aed" fontSize="10" fontWeight="bold">total energy (E)</text>

        {/* PE Parabola (Vertex at origin opening upwards) */}
        {/* y = 145 - 105 * (x - 190)^2 / 110^2 */}
        <path d="M 80 40 Q 190 145, 300 40" fill="none" stroke="#0284c7" strokeWidth="2.5" />
        <text x="245" y="105" fill="#0284c7" fontSize="10" fontWeight="bold">PE</text>

        {/* KE Inverted Parabola (Peak at origin) */}
        <path d="M 80 145 Q 190 40, 300 145" fill="none" stroke="#059669" strokeWidth="2.5" />
        <text x="245" y="65" fill="#059669" fontSize="10" fontWeight="bold">KE</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 5.5: Variation of KE and PE with displacement in an oscillator — Preserved static textbook figure.
      </span>
    </div>
  );
}

// Fig 5.6b: Free Fall Mechanical Energy Conservation
export function Fig56bFreeFallConservationSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 340 220" className="w-full max-w-xs h-auto select-none">
        {/* Ground */}
        <line x1="40" y1="195" x2="300" y2="195" stroke="#334155" strokeWidth="2.5" />

        {/* Total Height line */}
        <line x1="70" y1="35" x2="70" y2="195" stroke="#0284c7" strokeWidth="1.5" />
        <polygon points="67,35 70,30 73,35" fill="#0284c7" />
        <polygon points="67,195 70,200 73,195" fill="#0284c7" />
        <text x="55" y="120" textAnchor="middle" fill="#0284c7" fontSize="11" fontWeight="bold">h</text>

        {/* Point A (Release) */}
        <circle cx="160" cy="35" r="9" fill="#0284c7" />
        <text x="180" y="32" fill="#0284c7" fontSize="11" fontWeight="bold">A (u<tspan dy="2" fontSize="9px">A</tspan><tspan dy="-2"> = 0)</tspan></text>
        <text x="180" y="44" fill="#64748b" fontSize="9">K = 0, U = mgh</text>

        {/* Fall distance x to B */}
        <line x1="110" y1="35" x2="110" y2="115" stroke="#64748b" strokeWidth="1" />
        <polygon points="108,35 110,31 112,35" fill="#64748b" />
        <polygon points="108,115 110,119 112,115" fill="#64748b" />
        <text x="100" y="80" textAnchor="middle" fill="#64748b" fontSize="10">x</text>

        {/* Remaining height h-x */}
        <line x1="110" y1="115" x2="110" y2="195" stroke="#64748b" strokeWidth="1" />
        <polygon points="108,115 110,111 112,115" fill="#64748b" />
        <polygon points="108,195 110,199 112,195" fill="#64748b" />
        <text x="95" y="160" textAnchor="middle" fill="#64748b" fontSize="10">h - x</text>

        {/* Point B (Intermediate) */}
        <circle cx="160" cy="115" r="9" fill="#0284c7" />
        <text x="180" y="112" fill="#0284c7" fontSize="11" fontWeight="bold">B (v<tspan dy="2" fontSize="9px">B</tspan><tspan dy="-2">)</tspan></text>
        <text x="180" y="124" fill="#64748b" fontSize="9">K = mgx, U = mg(h-x)</text>

        {/* Point C (Ground impact) */}
        <circle cx="160" cy="195" r="9" fill="#0284c7" />
        <text x="180" y="190" fill="#0284c7" fontSize="11" fontWeight="bold">C (v<tspan dy="2" fontSize="9px">C</tspan><tspan dy="-2">)</tspan></text>
        <text x="180" y="202" fill="#64748b" fontSize="9">K = mgh, U = 0</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.6b: Showing conservation of mechanical energy in free fall (E_A = E_B = E_C = mgh).'}
      </span>
    </div>
  );
}

// Fig 5.9: Conservative Force Path Independence
export function Fig59ConservativePathsSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 380 160" className="w-full max-w-sm h-auto select-none">
        {/* Point A */}
        <circle cx="290" cy="120" r="8" fill="#f97316" />
        <text x="305" y="125" fill="#c2410c" fontSize="12" fontWeight="bold">A</text>

        {/* Point B */}
        <circle cx="90" cy="40" r="8" fill="#f97316" />
        <text x="75" y="45" fill="#c2410c" fontSize="12" fontWeight="bold">B</text>

        {/* Path 1 (Curved red) */}
        <path d="M 290 120 C 220 80, 180 80, 90 40" fill="none" stroke="#ef4444" strokeWidth="2.5" />
        <text x="180" y="68" fill="#ef4444" fontSize="10" fontWeight="bold">Path 1 (W₁)</text>

        {/* Path 2 (Curved green) */}
        <path d="M 290 120 C 260 40, 180 30, 90 40" fill="none" stroke="#10b981" strokeWidth="2.5" />
        <text x="220" y="45" fill="#10b981" fontSize="10" fontWeight="bold">Path 2 (W₂)</text>

        {/* Path 3 (Curved blue) */}
        <path d="M 290 120 C 200 160, 100 130, 90 40" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
        <text x="140" y="145" fill="#3b82f6" fontSize="10" fontWeight="bold">Path 3 (W₃)</text>

        {/* Equivalence Box */}
        <text x="190" y="110" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">
          W_1 = W_2 = W_3
        </text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.9: Showing the nature of conservative force — Work is path-independent (W_1 = W_2 = W_3).'}
      </span>
    </div>
  );
}

// Fig 5.17: 1D Elastic Collision Setup
export function Fig517OneDimensionalCollisionSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 460 120" className="w-full max-w-lg h-auto select-none">
        {/* Baseline */}
        <line x1="20" y1="85" x2="440" y2="85" stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Before Collision */}
        <g transform="translate(10, 0)">
          <circle cx="60" cy="55" r="22" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="60" y="60" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">m₁</text>
          <line x1="85" y1="55" x2="120" y2="55" stroke="#0f172a" strokeWidth="2" />
          <polygon points="120,52 126,55 120,58" fill="#0f172a" />
          <text x="105" y="70" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">u₁</text>

          <circle cx="160" cy="59" r="18" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="160" y="64" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">m₂</text>
          <line x1="180" y1="59" x2="205" y2="59" stroke="#0f172a" strokeWidth="2" />
          <polygon points="205,56 211,59 205,62" fill="#0f172a" />
          <text x="195" y="74" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">u₂</text>

          <text x="110" y="105" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="bold">Before collision (u₁ &gt; u₂)</text>
        </g>

        {/* After Collision */}
        <g transform="translate(240, 0)">
          <circle cx="60" cy="55" r="22" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="60" y="60" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">m₁</text>
          <line x1="85" y1="55" x2="110" y2="55" stroke="#0f172a" strokeWidth="2" />
          <polygon points="110,52 116,55 110,58" fill="#0f172a" />
          <text x="100" y="70" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">v₁</text>

          <circle cx="160" cy="59" r="18" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x="160" y="64" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">m₂</text>
          <line x1="180" y1="59" x2="225" y2="59" stroke="#0f172a" strokeWidth="2" />
          <polygon points="225,56 231,59 225,62" fill="#0f172a" />
          <text x="205" y="74" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">v₂</text>

          <text x="110" y="105" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="bold">After collision (v₂ &gt; v₁)</text>
        </g>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.17: One-dimensional elastic collision between two spherical bodies.'}
      </span>
    </div>
  );
}

// Fig 5.19: Roller Coaster Track Diagram for Exercise Q15
export function Fig519RollerCoasterTrackSVG() {
  return (
    <div className="my-4 p-3 bg-white rounded-xl border border-sky-100 flex flex-col items-center">
      <svg viewBox="0 0 380 180" className="w-full max-w-sm h-auto select-none">
        {/* Ground */}
        <line x1="20" y1="160" x2="360" y2="160" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />

        {/* Roller coaster hill profile */}
        {/* Point A at 140m, dip at ground, rise to Point B at 95m */}
        <path d="M 60 40 Q 140 160, 220 160 T 310 80 Q 330 90, 360 140" fill="none" stroke="#1e293b" strokeWidth="3" />

        {/* Point A marker */}
        <circle cx="60" cy="40" r="7" fill="#ef4444" />
        <text x="45" y="35" fill="#ef4444" fontSize="12" fontWeight="bold">A</text>

        {/* Height A dimension */}
        <line x1="60" y1="40" x2="60" y2="160" stroke="#dc2626" strokeWidth="1.5" />
        <polygon points="57,40 60,35 63,40" fill="#dc2626" />
        <polygon points="57,160 60,165 63,160" fill="#dc2626" />
        <text x="75" y="100" fill="#dc2626" fontSize="11" fontWeight="bold">140 m</text>

        {/* Point B marker */}
        <circle cx="310" cy="80" r="7" fill="#0284c7" />
        <text x="310" y="65" textAnchor="middle" fill="#0284c7" fontSize="12" fontWeight="bold">B</text>

        {/* Height B dimension */}
        <line x1="310" y1="80" x2="310" y2="160" stroke="#0284c7" strokeWidth="1.5" />
        <polygon points="307,80 310,75 313,80" fill="#0284c7" />
        <polygon points="307,160 310,165 313,160" fill="#0284c7" />
        <text x="325" y="125" fill="#0284c7" fontSize="11" fontWeight="bold">95 m</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        {'Fig 5.19: Roller coaster elevation profile between Point A (140 m) and Point B (95 m) for Question 15(b).'}
      </span>
    </div>
  );
}

// MCQ 10 Graph Options SVG
export function MCQ10GraphsSVG() {
  return (
    <div className="my-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
      {/* Option a: Parabola opening up */}
      <div className="p-2 rounded-lg bg-sky-50 border border-sky-200 text-center">
        <svg viewBox="0 0 100 80" className="w-full h-auto">
          <line x1="15" y1="65" x2="85" y2="65" stroke="#475569" strokeWidth="1.5" />
          <line x1="15" y1="65" x2="15" y2="15" stroke="#475569" strokeWidth="1.5" />
          <path d="M 15 65 Q 50 63, 85 18" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <text x="12" y="14" fill="#475569" fontSize="8" fontWeight="bold">Eₖ</text>
          <text x="85" y="73" fill="#475569" fontSize="8" fontWeight="bold">v</text>
        </svg>
        <span className="text-[11px] font-bold text-sky-800">[a] Parabolic (<MathRenderer content="$E_k \\propto v^2$" />) ✓</span>
      </div>

      {/* Option b: Linear up */}
      <div className="p-2 rounded-lg bg-white border border-slate-200 text-center">
        <svg viewBox="0 0 100 80" className="w-full h-auto">
          <line x1="15" y1="65" x2="85" y2="65" stroke="#475569" strokeWidth="1.5" />
          <line x1="15" y1="65" x2="15" y2="15" stroke="#475569" strokeWidth="1.5" />
          <line x1="15" y1="65" x2="85" y2="20" stroke="#64748b" strokeWidth="2" />
          <text x="12" y="14" fill="#475569" fontSize="8">Eₖ</text>
          <text x="85" y="73" fill="#475569" fontSize="8">v</text>
        </svg>
        <span className="text-[11px] font-semibold text-slate-600">[b] Linear (<MathRenderer content="$E_k \\propto v$" />)</span>
      </div>

      {/* Option c: Linear down */}
      <div className="p-2 rounded-lg bg-white border border-slate-200 text-center">
        <svg viewBox="0 0 100 80" className="w-full h-auto">
          <line x1="15" y1="65" x2="85" y2="65" stroke="#475569" strokeWidth="1.5" />
          <line x1="15" y1="65" x2="15" y2="15" stroke="#475569" strokeWidth="1.5" />
          <line x1="15" y1="20" x2="85" y2="65" stroke="#64748b" strokeWidth="2" />
          <text x="12" y="14" fill="#475569" fontSize="8">Eₖ</text>
          <text x="85" y="73" fill="#475569" fontSize="8">v</text>
        </svg>
        <span className="text-[11px] font-semibold text-slate-600">[c] Negative slope</span>
      </div>

      {/* Option d: Hyperbola */}
      <div className="p-2 rounded-lg bg-white border border-slate-200 text-center">
        <svg viewBox="0 0 100 80" className="w-full h-auto">
          <line x1="15" y1="65" x2="85" y2="65" stroke="#475569" strokeWidth="1.5" />
          <line x1="15" y1="65" x2="15" y2="15" stroke="#475569" strokeWidth="1.5" />
          <path d="M 20 20 Q 25 55, 85 62" fill="none" stroke="#64748b" strokeWidth="2" />
          <text x="12" y="14" fill="#475569" fontSize="8">Eₖ</text>
          <text x="85" y="73" fill="#475569" fontSize="8">v</text>
        </svg>
        <span className="text-[11px] font-semibold text-slate-600">[d] Hyperbolic (<MathRenderer content="$E_k \\propto 1/v$" />)</span>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 7. DIAGRAM ROUTER FOR CHAPTER 5                                           */
/* ========================================================================= */

export function PhysicsChapter5DiagramRouter({ diagramId }: { diagramId?: string }) {
  if (!diagramId) return null;

  switch (diagramId) {
    case 'visual-work-concept':
      return <Fig51WorkConceptSVG />;
    case 'visual-constant-force-angle':
      return <AngledPullWorkVisual />;
    case 'visual-variable-force-spring':
      return <SpringVariableForceVisual />;
    case 'visual-power-vehicle':
      return <SmallMovingVehicleVisual />;
    case 'visual-kinetic-energy-derivation':
      return <Fig53KineticEnergyGainSVG />;
    case 'visual-potential-energy-oscillator':
      return <Fig55OscillatorEnergyCurvesSVG />;
    case 'visual-conservation-freefall':
      return <Fig56bFreeFallConservationSVG />;
    case 'visual-collisions-1d':
      return <CollisionDynamicsVisual />;
    case 'fig-5-19-roller-coaster':
      return <Fig519RollerCoasterTrackSVG />;
    case 'fig-5-1-work-concept':
      return <Fig51WorkConceptSVG />;
    case 'fig-5-2a-variable-force':
      return <Fig52aAnalyticalVariableForceSVG />;
    case 'fig-5-2b-force-graph':
      return <Fig52bGraphicalVariableForceSVG />;
    case 'fig-5-4-potential-energy':
      return <Fig54PotentialEnergyConceptSVG />;
    case 'fig-5-9-conservative-paths':
      return <Fig59ConservativePathsSVG />;
    case 'fig-5-17-elastic-collision':
      return <Fig517OneDimensionalCollisionSVG />;
    case 'mcq-10-graphs':
      return <MCQ10GraphsSVG />;
    default:
      return null;
  }
}
