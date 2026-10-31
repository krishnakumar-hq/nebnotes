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
/* 1. FORCE-TIME GRAPH & IMPULSE INTEGRATION (AUTO-ANIMATING SIMULATOR)       */
/* ========================================================================= */

export function ForceTimeImpulseVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [time, setTime] = useState(0); // 0 to 10 seconds
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setTime((prev) => {
          let next = prev + dt * 1.5; // cycle over ~6.6s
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

  // Force function F(t) from Textbook Figure 4.15
  // t in [0, 2]: F(t) = 10 * t
  // t in [2, 6]: F(t) = 20
  // t in [6, 10]: F(t) = 20 - 5 * (t - 6)
  const getForceAt = (t: number) => {
    if (t <= 0) return 0;
    if (t <= 2) return 10 * t;
    if (t <= 6) return 20;
    if (t <= 10) return Math.max(0, 20 - 5 * (t - 6));
    return 0;
  };

  // Cumulative Impulse J(t) = int_0^t F(t') dt'
  const getImpulseAt = (t: number) => {
    if (t <= 0) return 0;
    if (t <= 2) {
      return 0.5 * t * (10 * t); // 5 t^2
    }
    const J_2 = 20; // 0.5 * 2 * 20
    if (t <= 6) {
      return J_2 + 20 * (t - 2);
    }
    const J_6 = 20 + 20 * 4; // 100 N*s
    const dt6 = Math.min(4, t - 6);
    // Area of trapezoid slice on ramp down: 20*dt6 - 0.5*5*dt6^2
    return J_6 + 20 * dt6 - 2.5 * dt6 * dt6;
  };

  const currentF = getForceAt(time);
  const currentJ = getImpulseAt(time);

  // SVG Mapping:
  // Origin (0,0) at (50, 180)
  // X-axis: 0 to 10s -> 50 to 450 (40 px per second)
  // Y-axis: 0 to 25N -> 180 to 40 (5.6 px per newton)
  const toSvgX = (t: number) => 50 + t * 40;
  const toSvgY = (f: number) => 180 - f * 5.6;

  // Build shaded polygon path up to time t
  const getShadedPath = () => {
    let pts = `M ${toSvgX(0)} ${toSvgY(0)}`;
    const step = 0.1;
    for (let cur = 0; cur <= time; cur += step) {
      pts += ` L ${toSvgX(cur)} ${toSvgY(getForceAt(cur))}`;
    }
    pts += ` L ${toSvgX(time)} ${toSvgY(currentF)}`;
    pts += ` L ${toSvgX(time)} ${toSvgY(0)} Z`;
    return pts;
  };

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Dynamic Impulse Theorem</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-1.5 flex-wrap">
            <span>Force-Time Graph & Definite Area Integration:</span>
            <MathRenderer content="$J = \int F\, dt = \Delta p$" />
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800 hover:bg-sky-100 transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTime(0)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-50 transition-colors"
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-center">
        {/* SVG Curve Plot */}
        <div className="lg:col-span-8 bg-slate-50/70 p-3 rounded-2xl border border-slate-200">
          <svg viewBox="0 0 500 220" className="w-full h-auto overflow-visible select-none">
            {/* Grid Lines */}
            {[0, 2, 4, 6, 8, 10].map((t) => (
              <g key={t}>
                <line x1={toSvgX(t)} y1={30} x2={toSvgX(t)} y2={180} stroke="#e2e8f0" strokeDasharray="3 3" />
                <text x={toSvgX(t)} y={198} textAnchor="middle" className="text-[10px] fill-slate-500 font-mono">
                  {t}s
                </text>
              </g>
            ))}
            {[0, 5, 10, 15, 20].map((f) => (
              <g key={f}>
                <line x1={50} y1={toSvgY(f)} x2={460} y2={toSvgY(f)} stroke="#e2e8f0" strokeDasharray="3 3" />
                <text x={42} y={toSvgY(f) + 3} textAnchor="end" className="text-[10px] fill-slate-500 font-mono">
                  {f}N
                </text>
              </g>
            ))}

            {/* Axes */}
            <line x1={45} y1={180} x2={470} y2={180} stroke="#334155" strokeWidth={2} markerEnd="url(#arrow-x)" />
            <line x1={50} y1={185} x2={50} y2={20} stroke="#334155" strokeWidth={2} markerEnd="url(#arrow-y)" />
            <text x={480} y={184} className="text-[11px] font-bold fill-slate-700">t (s)</text>
            <text x={45} y={14} className="text-[11px] font-bold fill-slate-700">F (N)</text>

            {/* Full Theoretical Curve Outline (Textbook Fig 4.15) */}
            <polyline
              points={`${toSvgX(0)},${toSvgY(0)} ${toSvgX(2)},${toSvgY(20)} ${toSvgX(6)},${toSvgY(20)} ${toSvgX(10)},${toSvgY(0)}`}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth={3}
              strokeDasharray="4 4"
            />

            {/* Progressive Shaded Impulse Area */}
            {time > 0 && (
              <path d={getShadedPath()} fill="url(#impulseGradient)" opacity={0.7} />
            )}

            {/* Progressive Drawn Curve */}
            <polyline
              points={`
                ${toSvgX(0)},${toSvgY(0)}
                ${time >= 2 ? `${toSvgX(2)},${toSvgY(20)}` : `${toSvgX(time)},${toSvgY(currentF)}`}
                ${time >= 6 ? `${toSvgX(6)},${toSvgY(20)}` : ''}
                ${time > 6 ? `${toSvgX(time)},${toSvgY(currentF)}` : ''}
              `}
              fill="none"
              stroke="#0284c7"
              strokeWidth={3.5}
              strokeLinecap="round"
            />

            {/* Moving Time Cursor Dot */}
            <circle cx={toSvgX(time)} cy={toSvgY(currentF)} r={6} fill="#0284c7" stroke="#ffffff" strokeWidth={2} />
            <line x1={toSvgX(time)} y1={toSvgY(currentF)} x2={toSvgX(time)} y2={180} stroke="#0284c7" strokeDasharray="2 2" strokeWidth={1.5} />

            {/* Markers */}
            <defs>
              <linearGradient id="impulseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#bae6fd" stopOpacity={0.2} />
              </linearGradient>
              <marker id="arrow-x" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#334155" />
              </marker>
              <marker id="arrow-y" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 1.5 8 L 5 0 L 8.5 8 z" fill="#334155" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Live Metrics & Mathematical Readout */}
        <div className="lg:col-span-4 space-y-3">
          <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-900 block">Live Integration Metrics</span>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-white p-2.5 border border-sky-100 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-semibold block">Time Cursor (t)</span>
                <span className="text-base font-extrabold font-mono text-slate-900">{time.toFixed(2)} s</span>
              </div>
              <div className="rounded-xl bg-white p-2.5 border border-sky-100 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-semibold block">Force F(t)</span>
                <span className="text-base font-extrabold font-mono text-sky-800">{currentF.toFixed(1)} N</span>
              </div>
            </div>

            <div className="rounded-xl bg-white p-3 border border-sky-200 shadow-2xs">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">Cumulative Impulse (<MathRenderer content="$J$" />):</span>
                <span className="font-mono font-bold text-sky-900 text-sm">{currentJ.toFixed(1)} N·s</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 mt-2 overflow-hidden">
                <div
                  className="bg-sky-600 h-2 rounded-full transition-all duration-75"
                  style={{ width: `${(currentJ / 140) * 100}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block text-right font-mono">Max: 140.0 N·s</span>
            </div>

            <div className="text-[11px] text-slate-600 leading-relaxed bg-white/80 p-2.5 rounded-xl border border-sky-100">
              <strong>Question 28 Verification:</strong> Over the full 0–10 s duration, the total trapezoid area is <MathRenderer content="$\frac{1}{2}(10 + 4) \times 20 = 140\text{ N}\cdot\text{s}$" />, matching the textbook exercise answer.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 2. IMPULSE & CONTACT TIME CUSHIONING SIMULATOR                             */
/* ========================================================================= */

export function ImpulseContactTimeVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [mode, setMode] = useState<'soft' | 'hard'>('soft');
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [phase, setPhase] = useState(0); // 0 to 1 progress
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const duration = mode === 'soft' ? 1.8 : 1.2; // soft catch has longer absorption
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setPhase((prev) => {
          let next = prev + dt / duration;
          if (next >= 1) return 0;
          return next;
        });
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, mode, reducedMotion]);

  // Physical parameters:
  // Ball mass = 0.16 kg (cricket ball), velocity = 25 m/s -> Momentum change = 4.0 N*s
  const deltaP = 4.0; // N*s
  const contactTime = mode === 'soft' ? 0.20 : 0.02; // seconds (10x difference)
  const avgForce = deltaP / contactTime; // soft: 20 N; hard: 200 N

  // Graphical ball Y:
  // Drop phase (0 to 0.5): from Y=30 to Y=110
  // Impact phase (0.5 to 1.0):
  //   soft: hands yield downward from Y=110 to Y=150 while arresting ball
  //   hard: abrupt stop at Y=110 with severe vibration
  let ballY = 30;
  let handY = 110;
  if (phase < 0.5) {
    ballY = 30 + (phase / 0.5) * 80;
    handY = 110;
  } else {
    const impactProg = (phase - 0.5) / 0.5;
    if (mode === 'soft') {
      ballY = 110 + impactProg * 40;
      handY = 110 + impactProg * 40;
    } else {
      ballY = 110;
      handY = 110;
    }
  }

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Safety Dynamics & Shock Absorption</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-1.5 flex-wrap">
            <span>Impulse Cushioning Principle:</span>
            <MathRenderer content="$F_{\text{avg}} = \frac{\Delta p}{\Delta t}$" />
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/70 p-0.5 text-xs">
            <button
              onClick={() => { setMode('soft'); setPhase(0); }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'soft' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Hands Yielding (<MathRenderer content="$\Delta t \uparrow$" />)
            </button>
            <button
              onClick={() => { setMode('hard'); setPhase(0); }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'hard' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-600 hover:text-rose-800'
              }`}
            >
              Rigid Stop (<MathRenderer content="$\Delta t \downarrow$" />)
            </button>
          </div>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-xl border border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100 transition-colors"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12 items-center">
        {/* Visual Animation View */}
        <div className="md:col-span-7 bg-slate-50/80 rounded-2xl p-4 border border-slate-200 flex flex-col items-center justify-center min-h-[220px]">
          <svg viewBox="0 0 320 200" className="w-full max-w-[280px] h-auto overflow-visible">
            {/* Guide Grid */}
            <line x1={40} y1={110} x2={280} y2={110} stroke="#cbd5e1" strokeDasharray="3 3" />
            <text x={45} y={105} className="text-[9px] fill-slate-400 font-mono">Catching Plane</text>

            {/* Falling / Caught Ball */}
            <circle cx={160} cy={ballY} r={14} fill="#dc2626" stroke="#991b1b" strokeWidth={2} />
            <text x={160} y={ballY + 4} textAnchor="middle" className="text-[9px] font-bold fill-white">m</text>

            {/* Hands / Cushioning Platform */}
            <g transform={`translate(160, ${handY})`}>
              <path
                d="M -35 15 C -25 5, -10 0, 0 10 C 10 0, 25 5, 35 15 L 30 25 L -30 25 Z"
                fill={mode === 'soft' ? '#38bdf8' : '#fda4af'}
                stroke={mode === 'soft' ? '#0284c7' : '#e11d48'}
                strokeWidth={2}
              />
              <text x={0} y={20} textAnchor="middle" className="text-[8px] font-bold fill-slate-800">
                {mode === 'soft' ? 'Yielding Hands' : 'Rigid Surface'}
              </text>
            </g>

            {/* Force Impact Spike Indicator (when phase > 0.5) */}
            {phase >= 0.5 && (
              <g transform="translate(160, 90)">
                <line x1={0} y1={0} x2={0} y2={-Math.min(50, avgForce / 4)} stroke={mode === 'soft' ? '#0284c7' : '#dc2626'} strokeWidth={3} markerEnd="url(#force-arrow)" />
                <text x={10} y={-20} className={`text-[10px] font-extrabold ${mode === 'soft' ? 'fill-sky-800' : 'fill-rose-700'}`}>
                  F = {avgForce} N
                </text>
              </g>
            )}

            <defs>
              <marker id="force-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={mode === 'soft' ? '#0284c7' : '#dc2626'} />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Comparison Metrics */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className={`rounded-2xl p-4 border transition-all ${
            mode === 'soft' ? 'bg-sky-50/70 border-sky-200' : 'bg-rose-50/70 border-rose-200'
          }`}>
            <span className="font-bold uppercase tracking-wider text-[10px] text-slate-500 block mb-2">
              Physical Comparison
            </span>
            <div className="space-y-2">
              <div className="flex justify-between border-b border-inherit pb-1">
                <span className="text-slate-600">Momentum Change (<MathRenderer content="$\Delta p$" />):</span>
                <span className="font-mono font-bold text-slate-900">{deltaP.toFixed(1)} N·s</span>
              </div>
              <div className="flex justify-between border-b border-inherit pb-1">
                <span className="text-slate-600">Contact Duration (<MathRenderer content="$\Delta t$" />):</span>
                <span className="font-mono font-bold text-slate-900">{contactTime.toFixed(2)} s</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="font-semibold text-slate-700">Average Impact Force (<MathRenderer content="$F_{\text{avg}}$" />):</span>
                <span className={`font-mono font-extrabold text-sm ${mode === 'soft' ? 'text-sky-800' : 'text-rose-700'}`}>
                  {avgForce} N
                </span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-600 leading-relaxed bg-white p-2.5 rounded-xl border border-slate-100">
            <strong>Key Law:</strong> When catching a cricket ball or packing glassware in straw, increasing contact duration by <strong>10×</strong> reduces the painful impact force by <strong>90%</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 3. CONSERVATION OF LINEAR MOMENTUM (COLLISION & RECOIL TRACK)             */
/* ========================================================================= */

export function MomentumConservationVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [simType, setSimType] = useState<'inelastic' | 'elastic' | 'recoil'>('inelastic');
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [time, setTime] = useState(0); // 0 to 4s
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setTime((prev) => {
          let next = prev + dt * 1.0;
          if (next >= 4.0) return 0;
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

  // Parameters based on textbook Worked Example 1 (p. 76):
  // mA = 0.1 kg, uA = 6 m/s
  // mB = 0.2 kg, uB = 0 m/s
  // Collision occurs at t = 2.0s at X = 200
  let xA = 50;
  let xB = 200;
  let vA = 6;
  let vB = 0;

  if (simType === 'inelastic') {
    // Coalesce at 2 m/s
    if (time <= 2.0) {
      xA = 50 + 75 * (time / 2.0); // 50 to 125
      xB = 180;
    } else {
      const postT = time - 2.0;
      xA = 125 + 50 * postT;
      xB = 155 + 50 * postT;
      vA = 2;
      vB = 2;
    }
  } else if (simType === 'elastic') {
    // A rebounds at -2 m/s, B moves forward at 4 m/s
    if (time <= 2.0) {
      xA = 50 + 75 * (time / 2.0);
      xB = 180;
    } else {
      const postT = time - 2.0;
      xA = 125 - 40 * postT; // rebounds backwards
      xB = 180 + 70 * postT; // propels forward
      vA = -2;
      vB = 4;
    }
  } else {
    // Recoil (Gun & Bullet, initially at rest)
    // Gun M = 2.0 kg, Bullet m = 0.05 kg
    if (time <= 1.0) {
      xA = 150; // Gun
      xB = 165; // Bullet
      vA = 0;
      vB = 0;
    } else {
      const postT = time - 1.0;
      xA = 150 - 25 * postT; // Recoil backward at -2.5 m/s
      xB = 165 + 100 * postT; // Bullet forward at +100 m/s
      vA = -2.5;
      vB = 100;
    }
  }

  const mA = simType === 'recoil' ? 2.0 : 0.1;
  const mB = simType === 'recoil' ? 0.05 : 0.2;
  const pA = mA * vA;
  const pB = mB * vB;
  const pTotal = pA + pB;

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Isolated System Law</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-1.5 flex-wrap">
            <span>Conservation of Linear Momentum:</span>
            <MathRenderer content="$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$" />
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/70 p-0.5 text-xs">
            <button
              onClick={() => { setSimType('inelastic'); setTime(0); }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                simType === 'inelastic' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Coalescing Collision
            </button>
            <button
              onClick={() => { setSimType('elastic'); setTime(0); }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                simType === 'elastic' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Rebound Collision
            </button>
            <button
              onClick={() => { setSimType('recoil'); setTime(0); }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                simType === 'recoil' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Gun Recoil
            </button>
          </div>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-xl border border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100 transition-colors"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Track Simulation View */}
        <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-200 relative overflow-hidden h-[160px] flex items-center">
          <div className="absolute bottom-6 left-4 right-4 h-2 bg-slate-300 rounded-full" />

          {/* Glider A */}
          <div
            className="absolute bottom-8 transition-transform duration-75 flex flex-col items-center"
            style={{ left: `${Math.max(10, Math.min(280, xA))}px` }}
          >
            <span className="text-[10px] font-bold text-sky-800 mb-0.5">
              {simType === 'recoil' ? 'Gun' : 'Body A'} ({mA}kg)
            </span>
            <div className="w-14 h-10 rounded-xl bg-sky-600 shadow-md flex items-center justify-center text-white font-bold text-xs">
              {vA > 0 ? `+${vA}m/s` : `${vA}m/s`}
            </div>
          </div>

          {/* Glider B */}
          <div
            className="absolute bottom-8 transition-transform duration-75 flex flex-col items-center"
            style={{ left: `${Math.max(30, Math.min(340, xB))}px` }}
          >
            <span className="text-[10px] font-bold text-emerald-800 mb-0.5">
              {simType === 'recoil' ? 'Bullet' : 'Body B'} ({mB}kg)
            </span>
            <div className="w-12 h-10 rounded-xl bg-emerald-600 shadow-md flex items-center justify-center text-white font-bold text-xs">
              {vB > 0 ? `+${vB}m/s` : `${vB}m/s`}
            </div>
          </div>

          <div className="absolute top-3 left-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Frictionless Linear Track
          </div>
        </div>

        {/* Momentum Vector Readouts */}
        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl bg-sky-50 p-3 border border-sky-100 shadow-2xs">
            <span className="text-[10px] text-slate-500 block font-semibold">Momentum of Body A</span>
            <span className="text-base font-extrabold font-mono text-sky-900">{pA.toFixed(2)} kg·m/s</span>
          </div>
          <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-100 shadow-2xs">
            <span className="text-[10px] text-slate-500 block font-semibold">Momentum of Body B</span>
            <span className="text-base font-extrabold font-mono text-emerald-900">{pB.toFixed(2)} kg·m/s</span>
          </div>
          <div className="rounded-xl bg-white p-3 border border-slate-200 shadow-2xs">
            <span className="text-[10px] text-slate-500 block font-semibold">Total Vector Momentum</span>
            <span className="text-base font-extrabold font-mono text-slate-900">{Math.abs(pTotal) < 0.001 ? '0.00' : pTotal.toFixed(2)} kg·m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 4. ATWOOD MACHINE PULLEY SYSTEM SIMULATOR                                 */
/* ========================================================================= */

export function AtwoodMachineVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [phase, setPhase] = useState(0); // 0 to 1
  const animRef = useRef<number | null>(null);

  // Masses: m1 = 12 kg (descending), m2 = 8 kg (ascending) from MCQ 14
  const m1 = 12;
  const m2 = 8;
  const g = 9.8;
  const a = ((m1 - m2) / (m1 + m2)) * g; // ~1.96 m/s^2 (or 2.0 with g=10)
  const T = ((2 * m1 * m2) / (m1 + m2)) * g; // ~94.08 N

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setPhase((prev) => {
          let next = prev + dt * 0.4;
          if (next >= 1) return 0;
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

  // Mass vertical positions:
  // Center pulley at Y = 50
  // m1 drops from Y=90 to Y=170
  // m2 rises from Y=170 to Y=90
  const y1 = 90 + phase * 80;
  const y2 = 170 - phase * 80;

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Coupled Motion Mechanics</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-1.5 flex-wrap">
            <span>Atwood Machine Pulley Simulator:</span>
            <MathRenderer content="$a = \frac{m_1 - m_2}{m_1 + m_2}g$" />
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800 hover:bg-sky-100 transition-colors"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{isPlaying ? 'Pause' : 'Play'}</span>
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-12 items-center">
        {/* SVG Pulley Animation */}
        <div className="md:col-span-7 bg-slate-50/80 rounded-2xl p-4 border border-slate-200 flex justify-center">
          <svg viewBox="0 0 260 220" className="w-full max-w-[240px] h-auto overflow-visible select-none">
            {/* Ceiling Mount */}
            <line x1={80} y1={15} x2={180} y2={15} stroke="#334155" strokeWidth={3} />
            <line x1={130} y1={15} x2={130} y2={45} stroke="#64748b" strokeWidth={3} />

            {/* Pulley Wheel */}
            <circle cx={130} cy={55} r={22} fill="#e2e8f0" stroke="#0284c7" strokeWidth={3} />
            <circle cx={130} cy={55} r={4} fill="#0284c7" />

            {/* Light String */}
            <line x1={108} y1={55} x2={108} y2={y2} stroke="#334155" strokeWidth={2} />
            <line x1={152} y1={55} x2={152} y2={y1} stroke="#334155" strokeWidth={2} />

            {/* Mass 2 (m2 = 8kg, ascending) */}
            <g transform={`translate(108, ${y2})`}>
              <rect x={-18} y={0} width={36} height={32} rx={6} fill="#38bdf8" stroke="#0284c7" strokeWidth={2} />
              <text x={0} y={20} textAnchor="middle" className="text-[10px] font-bold fill-white">8 kg</text>
              {/* Force Vectors on m2 */}
              <line x1={-24} y1={16} x2={-24} y2={-10} stroke="#0284c7" strokeWidth={2} markerEnd="url(#arrow-t)" />
              <text x={-32} y={-4} className="text-[8px] font-bold fill-sky-800">T</text>
              <line x1={-24} y1={16} x2={-24} y2={35} stroke="#dc2626" strokeWidth={2} markerEnd="url(#arrow-w)" />
              <text x={-38} y={34} className="text-[8px] font-bold fill-rose-700">W₂</text>
            </g>

            {/* Mass 1 (m1 = 12kg, descending) */}
            <g transform={`translate(152, ${y1})`}>
              <rect x={-22} y={0} width={44} height={40} rx={6} fill="#0284c7" stroke="#0369a1" strokeWidth={2} />
              <text x={0} y={24} textAnchor="middle" className="text-[11px] font-bold fill-white">12 kg</text>
              {/* Force Vectors on m1 */}
              <line x1={28} y1={20} x2={28} y2={-6} stroke="#0284c7" strokeWidth={2} markerEnd="url(#arrow-t)" />
              <text x={34} y={0} className="text-[8px] font-bold fill-sky-800">T</text>
              <line x1={28} y1={20} x2={28} y2={50} stroke="#dc2626" strokeWidth={2} markerEnd="url(#arrow-w)" />
              <text x={34} y={48} className="text-[8px] font-bold fill-rose-700">W₁</text>
            </g>

            <defs>
              <marker id="arrow-t" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
              </marker>
              <marker id="arrow-w" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Dynamic Calculations */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-4 space-y-2.5">
            <span className="font-bold uppercase tracking-wider text-[10px] text-sky-900 block">System Results</span>
            <div className="flex justify-between border-b border-sky-100 pb-1">
              <span className="text-slate-600">Net Accelerating Force:</span>
              <span className="font-mono font-bold text-slate-900">{(m1 - m2) * 10} N</span>
            </div>
            <div className="flex justify-between border-b border-sky-100 pb-1">
              <span className="text-slate-600">System Acceleration (a):</span>
              <span className="font-mono font-bold text-sky-800 text-sm">2.00 m/s²</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-slate-600">String Tension (T):</span>
              <span className="font-mono font-bold text-emerald-800 text-sm">{T.toFixed(1)} N</span>
            </div>
          </div>

          <div className="text-[11px] text-slate-600 leading-relaxed bg-white p-2.5 rounded-xl border border-slate-100">
            <strong>MCQ 14 Solution:</strong> <MathRenderer content="$a = \frac{12 - 8}{12 + 8} \times 10 = \frac{4}{20} \times 10 = 2\text{ ms}^{-2}$" />.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 5. TORQUE & PRINCIPLE OF MOMENTS BALANCING LEVER                           */
/* ========================================================================= */

export function TorqueEquilibriumVisual() {
  const [leftDist, setLeftDist] = useState(2.0); // meters
  const [leftWeight, setLeftWeight] = useState(30); // newtons
  const [rightDist, setRightDist] = useState(3.0); // meters
  const [rightWeight, setRightWeight] = useState(20); // newtons

  // Moments about central pivot
  const leftTorque = leftWeight * leftDist; // Anticlockwise
  const rightTorque = rightWeight * rightDist; // Clockwise
  const netTorque = leftTorque - rightTorque; // positive -> tilts left

  // Beam tilt angle (capped at +/- 15 deg)
  const tiltDeg = Math.max(-15, Math.min(15, (netTorque / 50) * 12));

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Rotational Statics</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-1.5 flex-wrap">
            <span>Principle of Moments:</span>
            <MathRenderer content="$\sum \tau_{\text{acw}} = \sum \tau_{\text{cw}}$" />
          </h4>
        </div>

        <div className={`px-3 py-1 rounded-full text-xs font-bold ${
          Math.abs(netTorque) < 0.1
            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
            : 'bg-amber-100 text-amber-800 border border-amber-300'
        }`}>
          {Math.abs(netTorque) < 0.1 ? 'In Rotational Equilibrium' : 'Unbalanced System'}
        </div>
      </div>

      {/* Interactive Lever Beam */}
      <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200">
        <svg viewBox="0 0 400 180" className="w-full max-w-[380px] mx-auto h-auto overflow-visible select-none">
          {/* Fulcrum Pivot */}
          <polygon points="190,140 210,140 200,100" fill="#64748b" stroke="#334155" strokeWidth={2} />
          <circle cx={200} cy={100} r={4} fill="#0284c7" />

          {/* Pivoted Rotating Beam */}
          <g transform={`rotate(${-tiltDeg}, 200, 100)`}>
            <rect x={50} y={96} width={300} height={8} rx={4} fill="#0284c7" />

            {/* Left Load */}
            <g transform={`translate(${200 - leftDist * 40}, 104)`}>
              <line x1={0} y1={0} x2={0} y2={20} stroke="#334155" strokeWidth={2} />
              <rect x={-14} y={20} width={28} height={22} rx={4} fill="#38bdf8" stroke="#0284c7" strokeWidth={1.5} />
              <text x={0} y={35} textAnchor="middle" className="text-[9px] font-bold fill-white">{leftWeight}N</text>
            </g>

            {/* Right Load */}
            <g transform={`translate(${200 + rightDist * 40}, 104)`}>
              <line x1={0} y1={0} x2={0} y2={20} stroke="#334155" strokeWidth={2} />
              <rect x={-14} y={20} width={28} height={22} rx={4} fill="#10b981" stroke="#047857" strokeWidth={1.5} />
              <text x={0} y={35} textAnchor="middle" className="text-[9px] font-bold fill-white">{rightWeight}N</text>
            </g>
          </g>
        </svg>

        {/* Live Torque Comparison */}
        <div className="grid grid-cols-2 gap-4 mt-2 text-center text-xs">
          <div className="bg-sky-50 p-2.5 rounded-xl border border-sky-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Anticlockwise Moment (<MathRenderer content="$\tau_{\text{left}}$" />)</span>
            <span className="text-sm font-bold font-mono text-sky-900">{leftTorque.toFixed(1)} N·m</span>
          </div>
          <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">
            <span className="text-[10px] text-slate-500 font-semibold block">Clockwise Moment (<MathRenderer content="$\tau_{\text{right}}$" />)</span>
            <span className="text-sm font-bold font-mono text-emerald-900">{rightTorque.toFixed(1)} N·m</span>
          </div>
        </div>
      </div>

      {/* Sliders for Direct Interaction */}
      <div className="grid gap-4 sm:grid-cols-2 text-xs">
        <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
          <label className="font-semibold text-slate-700 flex justify-between">
            <span>Left Arm Distance (<MathRenderer content="$d_1$" />):</span>
            <span className="font-mono text-sky-800">{leftDist.toFixed(1)} m</span>
          </label>
          <input
            type="range"
            min="1.0"
            max="3.5"
            step="0.1"
            value={leftDist}
            onChange={(e) => setLeftDist(parseFloat(e.target.value))}
            className="w-full accent-sky-600"
          />
        </div>

        <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
          <label className="font-semibold text-slate-700 flex justify-between">
            <span>Right Arm Distance (<MathRenderer content="$d_2$" />):</span>
            <span className="font-mono text-emerald-800">{rightDist.toFixed(1)} m</span>
          </label>
          <input
            type="range"
            min="1.0"
            max="3.5"
            step="0.1"
            value={rightDist}
            onChange={(e) => setRightDist(parseFloat(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 6. SOLID FRICTION & ANGLE OF REPOSE TRANSITION SIMULATOR                   */
/* ========================================================================= */

export function SolidFrictionTransitionVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [mode, setMode] = useState<'horizontal' | 'repose'>('horizontal');
  const [appliedForce, setAppliedForce] = useState(30); // 0 to 80 N
  const [inclineAngle, setInclineAngle] = useState(20); // 0 to 45 deg

  // Constants
  const mass = 10; // kg
  const g = 9.8;
  const N = mass * g; // 98 N
  const mu_s = 0.5; // limiting friction = 49 N
  const mu_k = 0.35; // kinetic friction = 34.3 N
  const f_lim = mu_s * N; // 49 N

  // Horizontal friction calculation
  let stateLabel = 'Static Equilibrium';
  let actualFriction = appliedForce;
  let isMoving = false;

  if (appliedForce <= f_lim) {
    actualFriction = appliedForce;
    stateLabel = 'Static Friction (Adjusts to Applied Force)';
  } else {
    actualFriction = mu_k * N; // 34.3 N
    stateLabel = 'Kinetic Friction (Active Sliding)';
    isMoving = true;
  }

  // Angle of Repose calculation
  const criticalAngle = Math.atan(mu_s) * (180 / Math.PI); // ~26.57 deg
  const isReposeSliding = inclineAngle > criticalAngle;

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Surface Tribology</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-1.5 flex-wrap">
            <span>Solid Friction Threshold:</span>
            <MathRenderer content="$f_{\text{lim}} = \mu_s R, \quad \theta = \alpha$" />
          </h4>
        </div>

        <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/70 p-0.5 text-xs">
          <button
            onClick={() => setMode('horizontal')}
            className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
              mode === 'horizontal' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
            }`}
          >
            Horizontal Force Response
          </button>
          <button
            onClick={() => setMode('repose')}
            className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
              mode === 'repose' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
            }`}
          >
            Angle of Repose Incline
          </button>
        </div>
      </div>

      {mode === 'horizontal' ? (
        <div className="space-y-4">
          <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200">
            <svg viewBox="0 0 360 160" className="w-full max-w-[340px] mx-auto h-auto overflow-visible select-none">
              {/* Floor */}
              <line x1={30} y1={120} x2={330} y2={120} stroke="#475569" strokeWidth={2.5} />
              {/* Ground Hatching */}
              {[40, 70, 100, 130, 160, 190, 220, 250, 280, 310].map((x) => (
                <line key={x} x1={x} y1={120} x2={x - 10} y2={132} stroke="#cbd5e1" strokeWidth={1.5} />
              ))}

              {/* Block */}
              <rect x={140} y={70} width={80} height={50} rx={4} fill="#38bdf8" stroke="#0284c7" strokeWidth={2} />
              <text x={180} y={100} textAnchor="middle" className="text-[11px] font-bold fill-white">10 kg</text>

              {/* Applied Pull Force Vector */}
              {appliedForce > 0 && (
                <g>
                  <line x1={220} y1={95} x2={220 + appliedForce * 1.2} y2={95} stroke="#0284c7" strokeWidth={3} markerEnd="url(#arrow-f-app)" />
                  <text x={230 + appliedForce * 0.6} y={88} className="text-[10px] font-extrabold fill-sky-800">
                    F = {appliedForce}N
                  </text>
                </g>
              )}

              {/* Frictional Opposing Vector */}
              {actualFriction > 0 && (
                <g>
                  <line x1={140} y1={118} x2={140 - actualFriction * 1.2} y2={118} stroke="#dc2626" strokeWidth={3} markerEnd="url(#arrow-f-fric)" />
                  <text x={130 - actualFriction * 0.6} y={135} className="text-[10px] font-extrabold fill-rose-700">
                    f = {actualFriction.toFixed(1)}N
                  </text>
                </g>
              )}

              {/* Normal Reaction & Weight */}
              <line x1={180} y1={70} x2={180} y2={30} stroke="#10b981" strokeWidth={2} markerEnd="url(#arrow-r)" />
              <text x={185} y={40} className="text-[9px] font-bold fill-emerald-800">R = 98N</text>
              <line x1={180} y1={120} x2={180} y2={155} stroke="#64748b" strokeWidth={2} markerEnd="url(#arrow-w-down)" />
              <text x={185} y={150} className="text-[9px] font-bold fill-slate-600">W = 98N</text>

              <defs>
                <marker id="arrow-f-app" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
                </marker>
                <marker id="arrow-f-fric" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626" />
                </marker>
                <marker id="arrow-r" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981" />
                </marker>
                <marker id="arrow-w-down" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748b" />
                </marker>
              </defs>
            </svg>
          </div>

          <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-slate-700">Adjust Applied Pulling Force:</span>
              <span className="font-mono font-bold text-sky-800 text-sm">{appliedForce} N</span>
            </div>
            <input
              type="range"
              min="0"
              max="80"
              step="1"
              value={appliedForce}
              onChange={(e) => setAppliedForce(parseInt(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>0 N</span>
              <span className="text-rose-600 font-bold">Limiting Threshold: 49.0 N</span>
              <span>80 N</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className={`p-3 rounded-xl border ${
              isMoving ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-sky-50 border-sky-200 text-sky-900'
            }`}>
              <span className="text-[10px] font-bold uppercase tracking-wider block">Physical Regime</span>
              <span className="font-bold text-sm block mt-0.5">{stateLabel}</span>
            </div>
            <div className="p-3 rounded-xl border border-slate-200 bg-white">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Effective Friction</span>
              <span className="font-mono font-extrabold text-sm text-slate-900 block mt-0.5">
                {actualFriction.toFixed(1)} N
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Angle of Repose Mode */
        <div className="space-y-4">
          <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200">
            <svg viewBox="0 0 360 180" className="w-full max-w-[340px] mx-auto h-auto overflow-visible select-none">
              <line x1={30} y1={140} x2={330} y2={140} stroke="#334155" strokeWidth={2} />

              {/* Inclined Plane Wedge */}
              <g transform="translate(40, 140)">
                <path
                  d={`M 0 0 L 260 0 L ${260 * Math.cos((inclineAngle * Math.PI) / 180)} ${-260 * Math.sin((inclineAngle * Math.PI) / 180)} Z`}
                  fill="#e2e8f0"
                  stroke="#0284c7"
                  strokeWidth={2}
                />
                {/* Angle Arc */}
                <text x={60} y={-8} className="text-[10px] font-bold fill-sky-800">
                  θ = {inclineAngle}°
                </text>
              </g>
            </svg>
          </div>

          <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-slate-700">Adjust Incline Tilt Angle:</span>
              <span className="font-mono font-bold text-sky-800 text-sm">{inclineAngle}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="45"
              step="1"
              value={inclineAngle}
              onChange={(e) => setInclineAngle(parseInt(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>0°</span>
              <span className="text-emerald-700 font-bold">Angle of Repose: α ≈ 26.6°</span>
              <span>45°</span>
            </div>
          </div>

          <div className={`p-3 rounded-xl border text-xs ${
            isReposeSliding ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}>
            <span className="font-bold block">
              {isReposeSliding ? 'Impending Motion / Sliding Downward' : 'Stable Equilibrium on Incline'}
            </span>
            <span className="text-[11px] block mt-0.5">
              {isReposeSliding
                ? `Tilt angle (${inclineAngle}°) exceeds angle of repose (26.6°). Gravitational pull mg sin θ overcomes limiting friction.`
                : `Tilt angle (${inclineAngle}°) is below angle of repose (26.6°). Static friction holds the block stationary.`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========================================================================= */
/* 7. HIGH-PRECISION STATIC SVG DIAGRAMS (EXACT SOURCE FIGURES)               */
/* ========================================================================= */

export function ActionReactionStaticDiagram() {
  return (
    <div className="my-4 rounded-2xl border border-sky-100 bg-sky-50/30 p-4">
      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800 block mb-2">
        Textbook Figure 4.2: Action and Reaction Forces on Separate Bodies
      </span>
      <svg viewBox="0 0 280 140" className="w-full max-w-[260px] mx-auto h-auto">
        {/* Tabletop */}
        <rect x={40} y={80} width={200} height={12} fill="#cbd5e1" stroke="#475569" strokeWidth={1.5} />
        <line x1={70} y1={92} x2={70} y2={130} stroke="#64748b" strokeWidth={3} />
        <line x1={210} y1={92} x2={210} y2={130} stroke="#64748b" strokeWidth={3} />

        {/* Load Block on Table */}
        <rect x={110} y={48} width={60} height={32} rx={2} fill="#bae6fd" stroke="#0284c7" strokeWidth={2} />
        <text x={140} y={68} textAnchor="middle" className="text-[10px] font-bold fill-sky-950">Load</text>

        {/* Action Force (Downward Weight on Table) */}
        <line x1={130} y1={80} x2={130} y2={115} stroke="#dc2626" strokeWidth={2} markerEnd="url(#stat-arrow-red)" />
        <text x={108} y={110} className="text-[9px] font-bold fill-rose-700">W = mg</text>

        {/* Reaction Force (Upward Normal from Table on Load) */}
        <line x1={150} y1={80} x2={150} y2={25} stroke="#0284c7" strokeWidth={2} markerEnd="url(#stat-arrow-blue)" />
        <text x={156} y={35} className="text-[9px] font-bold fill-sky-800">R = -mg</text>

        <defs>
          <marker id="stat-arrow-red" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626" />
          </marker>
          <marker id="stat-arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
          </marker>
        </defs>
      </svg>
      <p className="text-[10px] text-center text-slate-500 mt-2">
        Action acts on the table; reaction acts on the load. Because they act on different objects, they never cancel out.
      </p>
    </div>
  );
}

export function HorseCartStaticDiagram() {
  return (
    <div className="my-4 rounded-2xl border border-sky-100 bg-sky-50/30 p-4">
      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800 block mb-2">
        Textbook Figure 4.3: Dynamical Resolution of the Horse-Cart System
      </span>
      <svg viewBox="0 0 340 140" className="w-full max-w-[320px] mx-auto h-auto">
        <line x1={20} y1={110} x2={320} y2={110} stroke="#334155" strokeWidth={2} />

        {/* Cart */}
        <rect x={40} y={50} width={70} height={45} rx={3} fill="#e2e8f0" stroke="#475569" strokeWidth={2} />
        <circle cx={55} cy={102} r={8} fill="#94a3b8" />
        <circle cx={95} cy={102} r={8} fill="#94a3b8" />
        <text x={75} y={75} textAnchor="middle" className="text-[10px] font-bold fill-slate-800">Cart (m&apos;)</text>

        {/* Normal reaction and weight of cart */}
        <line x1={75} y1={50} x2={75} y2={20} stroke="#10b981" strokeWidth={1.5} markerEnd="url(#stat-arrow-green)" />
        <text x={80} y={30} className="text-[8px] font-bold fill-emerald-800">R<tspan dy="2" fontSize="6px">C</tspan></text>
        <line x1={75} y1={95} x2={75} y2={125} stroke="#64748b" strokeWidth={1.5} markerEnd="url(#stat-arrow-gray)" />
        <text x={80} y={125} className="text-[8px] font-bold fill-slate-600">W<tspan dy="2" fontSize="6px">C</tspan></text>

        {/* Connecting Rope & Tensions */}
        <line x1={110} y1={72} x2={190} y2={72} stroke="#334155" strokeWidth={2} />
        <line x1={115} y1={72} x2={135} y2={72} stroke="#0284c7" strokeWidth={2} markerEnd="url(#stat-arrow-blue)" />
        <text x={120} y={64} className="text-[8px] font-bold fill-sky-800">T<tspan dy="2" fontSize="6px">CH</tspan></text>
        <line x1={185} y1={72} x2={165} y2={72} stroke="#0284c7" strokeWidth={2} markerEnd="url(#stat-arrow-blue)" />
        <text x={168} y={64} className="text-[8px] font-bold fill-sky-800">T<tspan dy="2" fontSize="6px">HC</tspan></text>

        {/* Horse */}
        <rect x={190} y={45} width={75} height={50} rx={4} fill="#bae6fd" stroke="#0284c7" strokeWidth={2} />
        <text x={227} y={72} textAnchor="middle" className="text-[10px] font-bold fill-sky-950">Horse (m)</text>

        {/* Ground push and Reaction on Horse */}
        <line x1={240} y1={95} x2={270} y2={125} stroke="#dc2626" strokeWidth={2} markerEnd="url(#stat-arrow-red)" />
        <text x={272} y={125} className="text-[8px] font-bold fill-rose-700">Push</text>
        <line x1={240} y1={95} x2={210} y2={65} stroke="#10b981" strokeWidth={2} markerEnd="url(#stat-arrow-green)" />
        <text x={200} y={62} className="text-[8px] font-bold fill-emerald-800">R</text>

        {/* Horizontal Component H */}
        <line x1={240} y1={95} x2={280} y2={95} stroke="#0284c7" strokeWidth={2} markerEnd="url(#stat-arrow-blue)" />
        <text x={282} y={98} className="text-[9px] font-bold fill-sky-800">H</text>

        <defs>
          <marker id="stat-arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981" />
          </marker>
          <marker id="stat-arrow-gray" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748b" />
          </marker>
        </defs>
      </svg>
      <p className="text-[10px] text-center text-slate-500 mt-2">
        Forward system acceleration is driven by horizontal ground push: <MathRenderer content="$a = \frac{H - f}{m + m'}$" />.
      </p>
    </div>
  );
}

export function ElevatorCasesStaticDiagram() {
  return (
    <div className="my-4 rounded-2xl border border-sky-100 bg-sky-50/30 p-4">
      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800 block mb-2">
        Textbook Figure 4.5: Apparent Weight Comparison Across Elevator Motion Cases
      </span>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="bg-white p-2.5 rounded-xl border border-slate-200">
          <span className="font-bold text-slate-800 block text-[11px]">Uniform Velocity (<MathRenderer content="$a = 0$" />)</span>
          <div className="h-14 flex items-center justify-center font-mono font-bold text-slate-700">
            R = mg
          </div>
          <span className="text-[10px] text-slate-500">Normal Actual Weight</span>
        </div>
        <div className="bg-white p-2.5 rounded-xl border border-sky-200">
          <span className="font-bold text-sky-900 block text-[11px]">Accelerating Up (<MathRenderer content="$a \uparrow$" />)</span>
          <div className="h-14 flex items-center justify-center font-mono font-bold text-sky-800">
            R = m(g + a)
          </div>
          <span className="text-[10px] text-sky-600 font-semibold">Apparent Weight Gain</span>
        </div>
        <div className="bg-white p-2.5 rounded-xl border border-rose-200">
          <span className="font-bold text-rose-900 block text-[11px]">Free Fall (<MathRenderer content="$a = g \downarrow$" />)</span>
          <div className="h-14 flex items-center justify-center font-mono font-bold text-rose-700">
            R = 0
          </div>
          <span className="text-[10px] text-rose-600 font-semibold">Weightlessness</span>
        </div>
      </div>
    </div>
  );
}

export function ExerciseFigureVisual({ figureId }: { figureId: 'fig-4-13' | 'fig-4-14' | 'fig-4-15' | 'fig-4-16' }) {
  if (figureId === 'fig-4-13') {
    return (
      <div className="my-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 max-w-sm mx-auto">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
          Figure 4.13: Oblique Wall Reflection at 30°
        </span>
        <svg viewBox="0 0 240 160" className="w-full h-auto">
          {/* Wall */}
          <line x1={180} y1={10} x2={180} y2={150} stroke="#334155" strokeWidth={3} />
          {[20, 40, 60, 80, 100, 120, 140].map((y) => (
            <line key={y} x1={180} y1={y} x2={195} y2={y - 10} stroke="#94a3b8" strokeWidth={1.5} />
          ))}

          {/* Normal dashed line */}
          <line x1={40} y1={80} x2={180} y2={80} stroke="#64748b" strokeDasharray="3 3" />

          {/* Incident Ball vector */}
          <line x1={80} y1={30} x2={175} y2={78} stroke="#0284c7" strokeWidth={2.5} markerEnd="url(#stat-arrow-blue)" />
          <circle cx={80} cy={30} r={6} fill="#0284c7" />
          <text x={120} y={45} className="text-[10px] font-bold fill-sky-800">u</text>
          <text x={145} y={72} className="text-[9px] font-bold fill-slate-700">30°</text>

          {/* Reflected Ball vector */}
          <line x1={180} y1={80} x2={85} y2={128} stroke="#0284c7" strokeWidth={2.5} markerEnd="url(#stat-arrow-blue)" />
          <circle cx={85} cy={128} r={6} fill="#0284c7" />
          <text x={120} y={115} className="text-[10px] font-bold fill-sky-800">u</text>
          <text x={145} y={95} className="text-[9px] font-bold fill-slate-700">30°</text>
        </svg>
      </div>
    );
  }

  if (figureId === 'fig-4-14') {
    return (
      <div className="my-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 max-w-xs mx-auto">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
          Figure 4.14: Atwood Machine (8 kg & 12 kg)
        </span>
        <svg viewBox="0 0 180 160" className="w-full h-auto">
          <line x1={50} y1={10} x2={130} y2={10} stroke="#334155" strokeWidth={2} />
          <line x1={90} y1={10} x2={90} y2={30} stroke="#64748b" strokeWidth={2} />
          <circle cx={90} cy={40} r={16} fill="#e2e8f0" stroke="#0284c7" strokeWidth={2} />
          <line x1={74} y1={40} x2={74} y2={90} stroke="#334155" strokeWidth={1.5} />
          <line x1={106} y1={40} x2={106} y2={110} stroke="#334155" strokeWidth={1.5} />
          <rect x={62} y={90} width={24} height={24} rx={3} fill="#bae6fd" stroke="#0284c7" />
          <text x={74} y={105} textAnchor="middle" className="text-[8px] font-bold fill-sky-950">8kg</text>
          <rect x={94} y={110} width={24} height={24} rx={3} fill="#0284c7" />
          <text x={106} y={125} textAnchor="middle" className="text-[8px] font-bold fill-white">12kg</text>
        </svg>
      </div>
    );
  }

  if (figureId === 'fig-4-15') {
    return (
      <div className="my-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 max-w-sm mx-auto">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
          Figure 4.15: Table Block (5 kg) and Hanging Mass (5 kg)
        </span>
        <svg viewBox="0 0 240 140" className="w-full h-auto">
          {/* Table */}
          <line x1={20} y1={60} x2={180} y2={60} stroke="#334155" strokeWidth={2} />
          <line x1={180} y1={60} x2={180} y2={130} stroke="#334155" strokeWidth={2} />

          {/* Table block m1 */}
          <rect x={60} y={35} width={40} height={25} rx={2} fill="#bae6fd" stroke="#0284c7" strokeWidth={1.5} />
          <text x={80} y={51} textAnchor="middle" className="text-[9px] font-bold fill-sky-950">m₁</text>

          {/* Pulley at corner */}
          <circle cx={180} cy={60} r={10} fill="#e2e8f0" stroke="#0284c7" strokeWidth={1.5} />

          {/* Cord */}
          <line x1={100} y1={47} x2={180} y2={47} stroke="#334155" strokeWidth={1.5} />
          <line x1={190} y1={60} x2={190} y2={95} stroke="#334155" strokeWidth={1.5} />

          {/* Hanging mass m2 */}
          <rect x={178} y={95} width={24} height={24} rx={2} fill="#0284c7" />
          <text x={190} y={110} textAnchor="middle" className="text-[9px] font-bold fill-white">m₂</text>
        </svg>
      </div>
    );
  }

  if (figureId === 'fig-4-16') {
    return (
      <div className="my-3 rounded-2xl border border-slate-200 bg-slate-50/50 p-4 max-w-sm mx-auto">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1">
          Figure 4.16: Coupled Masses on Inclined Plane over Pulley
        </span>
        <svg viewBox="0 0 240 140" className="w-full h-auto">
          {/* Incline */}
          <polygon points="30,120 180,120 180,45" fill="#e2e8f0" stroke="#475569" strokeWidth={1.5} />
          <text x={65} y={115} className="text-[9px] font-bold fill-slate-600">θ</text>

          {/* Mass m1 on incline */}
          <g transform="translate(110, 80) rotate(-26.5)">
            <rect x={-15} y={-18} width={30} height={18} rx={2} fill="#bae6fd" stroke="#0284c7" strokeWidth={1.5} />
            <text x={0} y={-6} textAnchor="middle" className="text-[8px] font-bold fill-sky-950">m₁</text>
          </g>

          {/* Pulley at peak */}
          <circle cx={180} cy={45} r={8} fill="#cbd5e1" stroke="#0284c7" strokeWidth={1.5} />

          {/* Cord */}
          <line x1={120} y1={75} x2={180} y2={40} stroke="#334155" strokeWidth={1.5} />
          <line x1={188} y1={45} x2={188} y2={85} stroke="#334155" strokeWidth={1.5} />

          {/* Hanging mass m2 */}
          <rect x={178} y={85} width={20} height={20} rx={2} fill="#0284c7" />
          <text x={188} y={98} textAnchor="middle" className="text-[8px] font-bold fill-white">m₂</text>
        </svg>
      </div>
    );
  }

  return null;
}
