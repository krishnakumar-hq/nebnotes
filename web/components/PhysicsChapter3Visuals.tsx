'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MathRenderer } from './MathRenderer';
import {
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Compass,
  ArrowRight,
  TrendingUp,
  Activity,
  Layers,
  HelpCircle,
  Eye,
  Info,
} from 'lucide-react';

/**
 * Hook to respect user's prefers-reduced-motion preference
 */
function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  return prefersReducedMotion;
}

/* ========================================================================= */
/* 1. DISTANCE VS DISPLACEMENT (AUTO-ANIMATED TRAVELER)                       */
/* ========================================================================= */

export function DistanceDisplacementVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [progress, setProgress] = useState(0); // 0 to 1
  const [mode, setMode] = useState<'curved' | 'circular' | 'rectilinear'>('curved');
  const animRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const duration = 6000; // 6s per loop

  const updateAnim = useCallback(
    (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = timestamp - lastTimeRef.current;

      if (isPlaying && !reducedMotion) {
        setProgress((prev) => {
          const next = prev + delta / duration;
          if (next >= 1) return 0;
          return next;
        });
      }
      lastTimeRef.current = timestamp;
      animRef.current = requestAnimationFrame(updateAnim);
    },
    [isPlaying, reducedMotion, duration]
  );

  useEffect(() => {
    animRef.current = requestAnimationFrame(updateAnim);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [updateAnim]);

  // Coordinates based on mode and progress
  // SVG box 380 x 220
  let currentX = 50;
  let currentY = 150;
  let distanceVal = 0;
  let displacementVal = 0;

  if (mode === 'curved') {
    // Cubic bezier from (50, 150) C1(90, 30), C2(180, 190), P(310, 70)
    const t = progress;
    const p0 = { x: 50, y: 150 };
    const p1 = { x: 90, y: 30 };
    const p2 = { x: 190, y: 190 };
    const p3 = { x: 310, y: 70 };
    // B(t) = (1-t)^3 p0 + 3(1-t)^2 t p1 + 3(1-t) t^2 p2 + t^3 p3
    const u = 1 - t;
    currentX = u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x;
    currentY = u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y;
    // Scale distance ~ 420m total, displacement straight-line ~ 272m
    distanceVal = Math.round(t * 420);
    const dx = currentX - p0.x;
    const dy = currentY - p0.y;
    displacementVal = Math.round((Math.sqrt(dx * dx + dy * dy) / 272) * 272);
  } else if (mode === 'circular') {
    // Circle centered at (190, 110), radius 75
    const angle = progress * 2 * Math.PI - Math.PI / 2; // start at top
    currentX = 190 + 75 * Math.cos(angle);
    currentY = 110 + 75 * Math.sin(angle);
    const startX = 190;
    const startY = 35;
    const circumference = Math.round(2 * Math.PI * 75);
    distanceVal = Math.round(progress * circumference);
    const dx = currentX - startX;
    const dy = currentY - startY;
    displacementVal = Math.round(Math.sqrt(dx * dx + dy * dy));
  } else {
    // 1D Rectilinear: 0 to 0.7 moves +250m, 0.7 to 1 turns back 80m
    const startX = 50;
    const startY = 110;
    if (progress <= 0.7) {
      const subT = progress / 0.7;
      currentX = startX + subT * 260;
      currentY = startY;
      distanceVal = Math.round(subT * 260);
      displacementVal = distanceVal;
    } else {
      const subT = (progress - 0.7) / 0.3;
      currentX = startX + 260 - subT * 90;
      currentY = startY;
      distanceVal = Math.round(260 + subT * 90);
      displacementVal = Math.round(currentX - startX);
    }
  }

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Interactive Simulation</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg">
            Scalar Path Length vs. Vector Displacement
          </h4>
        </div>

        {/* Controls & Mode Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/70 p-0.5 text-xs">
            <button
              onClick={() => {
                setMode('curved');
                setProgress(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'curved' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Curved Path
            </button>
            <button
              onClick={() => {
                setMode('circular');
                setProgress(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'circular' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Closed Loop
            </button>
            <button
              onClick={() => {
                setMode('rectilinear');
                setProgress(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'rectilinear' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              1D with Reversal
            </button>
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-sky-900 hover:bg-sky-50 shadow-2xs transition-all"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setProgress(0)}
            className="inline-flex items-center gap-1 rounded-xl border border-sky-100 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-sky-800 transition-colors"
            title="Reset to Start"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-center">
        {/* Animated SVG Arena */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-2xl bg-linear-to-b from-sky-50/40 via-white to-blue-50/30 p-4 border border-sky-100 relative overflow-hidden">
          <svg viewBox="0 0 380 220" className="w-full max-w-md h-auto overflow-visible select-none">
            <defs>
              <marker id="arrow-disp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
            </defs>

            {mode === 'curved' && (
              <g>
                {/* Full dashed path */}
                <path
                  d="M 50 150 C 90 30, 190 190, 310 70"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                />
                {/* Real-time straight displacement vector */}
                <line
                  x1="50"
                  y1="150"
                  x2={currentX}
                  y2={currentY}
                  stroke="#0284c7"
                  strokeWidth="2.5"
                  markerEnd={progress > 0.05 ? 'url(#arrow-disp)' : undefined}
                />
                {/* Start Marker A */}
                <circle cx="50" cy="150" r="6" fill="#0f172a" />
                <text x="40" y="172" className="text-xs font-extrabold fill-slate-900">A (Start)</text>

                {/* End Marker B */}
                <circle cx="310" cy="70" r="5" fill="#64748b" />
                <text x="315" y="65" className="text-xs font-bold fill-slate-600">B (Target)</text>
              </g>
            )}

            {mode === 'circular' && (
              <g>
                {/* Circular track */}
                <circle cx="190" cy="110" r="75" fill="none" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="4 4" />
                <line
                  x1="190"
                  y1="35"
                  x2={currentX}
                  y2={currentY}
                  stroke="#0284c7"
                  strokeWidth="2.5"
                  markerEnd={progress > 0.05 && progress < 0.98 ? 'url(#arrow-disp)' : undefined}
                />
                <circle cx="190" cy="35" r="6" fill="#0f172a" />
                <text x="180" y="24" className="text-xs font-extrabold fill-slate-900">A (Start)</text>
              </g>
            )}

            {mode === 'rectilinear' && (
              <g>
                {/* 1D axis */}
                <line x1="30" y1="110" x2="350" y2="110" stroke="#94a3b8" strokeWidth="2" />
                {/* Marks */}
                <line x1="50" y1="105" x2="50" y2="115" stroke="#0f172a" strokeWidth="2" />
                <line x1="310" y1="105" x2="310" y2="115" stroke="#64748b" strokeWidth="2" />
                {/* Displacement vector */}
                <line
                  x1="50"
                  y1="90"
                  x2={currentX}
                  y2="90"
                  stroke="#0284c7"
                  strokeWidth="3"
                  markerEnd={progress > 0.05 ? 'url(#arrow-disp)' : undefined}
                />
                <circle cx="50" cy="110" r="6" fill="#0f172a" />
                <text x="40" y="132" className="text-xs font-extrabold fill-slate-900">x = 0 m</text>
                <text x="290" y="132" className="text-xs font-bold fill-slate-600">+260 m</text>
              </g>
            )}

            {/* Traveling Animated Particle */}
            <g transform={`translate(${currentX}, ${currentY})`}>
              <circle cx="0" cy="0" r="9" fill="#dc2626" className="drop-shadow-md" />
              <circle cx="0" cy="0" r="4" fill="#ffffff" />
            </g>
          </svg>

          {/* Timeline Scrub Slider */}
          <div className="w-full mt-3 flex items-center gap-3 px-2">
            <span className="text-[10px] font-bold text-slate-400">0s</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.005"
              value={progress}
              onChange={(e) => {
                setIsPlaying(false);
                setProgress(parseFloat(e.target.value));
              }}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
            <span className="text-[10px] font-bold text-slate-400">6s</span>
          </div>
        </div>

        {/* Real-time Dynamic Metrics Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-sky-50/60 p-4 border border-sky-100 space-y-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
              Live Kinematic Quantities
            </span>
            <div className="space-y-2.5">
              <div className="rounded-xl bg-white p-3 border border-sky-100 shadow-2xs">
                <span className="text-[11px] font-semibold text-slate-500 block">Scalar Distance Traveled (d):</span>
                <span className="text-xl font-extrabold text-slate-900 font-mono">{distanceVal} m</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Cumulative curve length (always <MathRenderer content="$\ge 0$" />)</span>
              </div>

              <div className="rounded-xl bg-white p-3 border border-sky-200 shadow-2xs">
                <span className="text-[11px] font-semibold text-sky-800 block">Vector Displacement Magnitude (<MathRenderer content="$|\vec{s}|$" />):</span>
                <span className="text-xl font-extrabold text-sky-700 font-mono">{displacementVal} m</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Direct chord from origin (<MathRenderer content="$|\vec{s}| \le d$" />)</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/90 p-3 border border-sky-100 text-xs text-slate-700 leading-relaxed">
            {mode === 'circular' && progress >= 0.96 ? (
              <strong className="text-emerald-700 block">
                Full Circle Completed! Distance = {distanceVal} m, but net Displacement = 0 m because the particle returned to initial coordinates.
              </strong>
            ) : (
              <span>
                <strong>Fundamental Theorem:</strong> Distance equals displacement magnitude strictly for 1D motion without turning back. In all other trajectories, <MathRenderer content="$d > |\vec{s}|$" />.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 2. SPEED VS VELOCITY (AUTO-ANIMATED HIGHWAY VECTORS)                      */
/* ========================================================================= */

export function SpeedVelocityVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [carX, setCarX] = useState(50);
  const [direction, setDirection] = useState<'east' | 'west'>('east');
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isPlaying && !reducedMotion) {
        setCarX((prev) => {
          const speedPx = 70; // px/sec
          let next = direction === 'east' ? prev + speedPx * dt : prev - speedPx * dt;
          if (direction === 'east' && next > 310) next = 30;
          if (direction === 'west' && next < 30) next = 310;
          return next;
        });
      }
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, direction, reducedMotion]);

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Vector Directionality</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg">
            Scalar Speed vs. Directional Velocity (Fig 3.1)
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDirection(direction === 'east' ? 'west' : 'east')}
            className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-900 hover:bg-sky-100 transition-all flex items-center gap-1.5 shadow-2xs"
          >
            <Compass className="h-3.5 w-3.5 text-sky-700" />
            <span>Reverse: Heading {direction === 'east' ? 'West' : 'East'}</span>
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold text-sky-800 hover:bg-sky-50 shadow-2xs transition-all flex items-center gap-1"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Drive'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-center">
        {/* Animated Road SVG */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-2xl bg-slate-900 p-5 relative overflow-hidden shadow-inner">
          <svg viewBox="0 0 380 150" className="w-full max-w-md h-auto overflow-visible select-none">
            <defs>
              <marker id="arrow-v-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
              <marker id="arrow-v-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
              </marker>
            </defs>

            {/* Asphalt road */}
            <rect x="10" y="45" width="360" height="70" rx="8" fill="#1e293b" />
            {/* Dashed highway lane */}
            <line x1="15" y1="80" x2="365" y2="80" stroke="#f1f5f9" strokeWidth="2" strokeDasharray="16 12" />

            {/* Moving Vehicle */}
            <g transform={`translate(${carX}, 62) ${direction === 'west' ? 'scale(-1, 1)' : ''}`}>
              {/* Car Body */}
              <rect x="-35" y="0" width="70" height="26" rx="6" fill="#0284c7" />
              <rect x="-15" y="-9" width="36" height="15" rx="4" fill="#38bdf8" />
              {/* Wheels */}
              <circle cx="-20" cy="26" r="6" fill="#0f172a" />
              <circle cx="20" cy="26" r="6" fill="#0f172a" />
              {/* Headlights */}
              <polygon points="35,6 45,2 45,14 35,10" fill="#fef08a" opacity="0.8" />
            </g>

            {/* Attached Velocity Vector Arrow */}
            <g transform={`translate(${carX}, 35)`}>
              {direction === 'east' ? (
                <line x1="-30" y1="0" x2="45" y2="0" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow-v-green)" />
              ) : (
                <line x1="30" y1="0" x2="-45" y2="0" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow-v-red)" />
              )}
            </g>

            {/* Cardinal Direction Indicators */}
            <text x="25" y="135" className="text-[11px] font-extrabold fill-slate-400">WEST (-)</text>
            <text x="325" y="135" className="text-[11px] font-extrabold fill-slate-400">EAST (+)</text>
          </svg>
        </div>

        {/* Live Metrics Comparison Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-sky-50/60 p-4 border border-sky-100 space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block">
            Physics Comparison Matrix
          </span>

          <div className="space-y-2">
            <div className="rounded-xl bg-white p-3 border border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Scalar Speed</span>
              <span className="text-xl font-extrabold text-slate-900 font-mono">300 km/h</span>
              <p className="text-[10px] text-slate-500 mt-0.5">Magnitude only; does not change when car turns around.</p>
            </div>

            <div className={`rounded-xl p-3 border shadow-2xs ${direction === 'east' ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'}`}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">Vector Velocity</span>
              <span className={`text-xl font-extrabold font-mono ${direction === 'east' ? 'text-emerald-800' : 'text-rose-800'}`}>
                {direction === 'east' ? '+300 km/h [East]' : '−300 km/h [West]'}
              </span>
              <p className="text-[10px] text-slate-600 mt-0.5">
                Sign denotes coordinate direction (<MathRenderer content="$\vec{v} = \frac{\Delta\vec{s}}{\Delta t}$" />).
              </p>
            </div>
          </div>

          <div className="text-[11px] text-slate-600 bg-white/90 p-2.5 rounded-xl border border-sky-100">
            <strong>Key Distinction:</strong> Two vehicles with equal speed (<MathRenderer content="$300\text{ km/h}$" />) have <em>opposite</em> velocities if traveling in opposite directions!
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 3. COMPLETE ANIMATED KINEMATIC MOTION GRAPHS (s-t, v-t, a-t)               */
/* ========================================================================= */

export function MotionGraphsVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeTab, setActiveTab] = useState<'st' | 'vt' | 'at'>('vt');
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [simTime, setSimTime] = useState<number>(4); // 0 to 10 seconds
  const [showSecant, setShowSecant] = useState<boolean>(true); // for s-t secant-to-tangent demonstration
  const [secantDelta, setSecantDelta] = useState<number>(3); // delta t shrinking from 4s down to 0.1s
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (isPlaying && !reducedMotion) {
        setSimTime((prev) => {
          let next = prev + dt * 1.2;
          if (next > 10) next = 0;
          return next;
        });

        // Also animate secant shrinking smoothly in s-t mode
        if (activeTab === 'st') {
          setSecantDelta((prev) => {
            let next = prev - dt * 0.8;
            if (next <= 0.15) return 3.5;
            return next;
          });
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, activeTab, reducedMotion]);

  // Mathematical Models
  // s(t) = 0.5 * 1.6 * t^2 for t in [0, 5], cruise from 5 to 8, decel 8 to 10
  // Clean continuous kinematic profile:
  // Phase 1 (0-4s): a = +2 m/s^2, v(t) = 2t, s(t) = t^2
  // Phase 2 (4-7s): a = 0 m/s^2, v(t) = 8 m/s, s(t) = 16 + 8(t - 4)
  // Phase 3 (7-10s): a = -3 m/s^2, v(t) = 8 - 3(t - 7), s(t) = 40 + 8(t-7) - 1.5(t-7)^2

  const calcKinematics = (t: number) => {
    let s = 0;
    let v = 0;
    let a = 0;

    if (t <= 4) {
      a = 2.0;
      v = 2.0 * t;
      s = t * t;
    } else if (t <= 7) {
      a = 0;
      v = 8.0;
      s = 16 + 8 * (t - 4);
    } else {
      a = -2.67;
      const dt = t - 7;
      v = 8.0 - 2.67 * dt;
      s = 40 + 8 * dt - 0.5 * 2.67 * dt * dt;
    }
    return { s: Math.max(0, s), v: Math.max(0, v), a };
  };

  const current = calcKinematics(simTime);

  // SVG Coordinate mapping:
  // x-axis: t in [0, 10] -> X in [45, 345] (30 px per sec)
  // s-axis: s in [0, 55] -> Y in [185, 35] (150 px for 55m)
  // v-axis: v in [0, 10] -> Y in [185, 35] (150 px for 10 m/s)
  // a-axis: a in [-3, +3] -> Y in [185, 35], zero at Y=110

  const timeToX = (t: number) => 45 + t * 30;
  const sToY = (val: number) => 185 - (val / 55) * 150;
  const vToY = (val: number) => 185 - (val / 9) * 150;
  const aToY = (val: number) => 110 - (val / 3.2) * 70;

  // Build progressive paths up to simTime
  const buildProgressivePath = (type: 'st' | 'vt' | 'at') => {
    const pts: string[] = [];
    const step = 0.1;
    for (let t = 0; t <= simTime; t += step) {
      const k = calcKinematics(t);
      const x = timeToX(t);
      let y = 185;
      if (type === 'st') y = sToY(k.s);
      else if (type === 'vt') y = vToY(k.v);
      else y = aToY(k.a);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  // Build shaded polygon points for v-t displacement
  const buildVtAreaPoints = () => {
    const pts: string[] = [`${timeToX(0)},185`];
    const step = 0.1;
    for (let t = 0; t <= simTime; t += step) {
      const k = calcKinematics(t);
      pts.push(`${timeToX(t).toFixed(1)},${vToY(k.v).toFixed(1)}`);
    }
    pts.push(`${timeToX(simTime).toFixed(1)},185`);
    return pts.join(' ');
  };

  // Build shaded polygon points for a-t velocity change
  const buildAtAreaPoints = () => {
    const pts: string[] = [`${timeToX(0)},110`];
    const step = 0.1;
    for (let t = 0; t <= simTime; t += step) {
      const k = calcKinematics(t);
      pts.push(`${timeToX(t).toFixed(1)},${aToY(k.a).toFixed(1)}`);
    }
    pts.push(`${timeToX(simTime).toFixed(1)},110`);
    return pts.join(' ');
  };

  // Secant calculations for s-t
  const t1 = Math.max(0.5, Math.min(6, simTime));
  const t2 = Math.min(9.5, t1 + secantDelta);
  const k1 = calcKinematics(t1);
  const k2 = calcKinematics(t2);
  const avgV = ((k2.s - k1.s) / (t2 - t1)).toFixed(2);
  const instV = calcKinematics(t1).v.toFixed(2);

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      {/* Header & Graph Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Dynamic Motion Analysis</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg">
            Animated Kinematic Graphs: Slopes, Tangents & Integration
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Tabs */}
          <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/70 p-0.5 text-xs">
            <button
              onClick={() => setActiveTab('st')}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                activeTab === 'st' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Position-Time (s–t)
            </button>
            <button
              onClick={() => setActiveTab('vt')}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                activeTab === 'vt' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Velocity-Time (v–t)
            </button>
            <button
              onClick={() => setActiveTab('at')}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                activeTab === 'at' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Acceleration-Time (a–t)
            </button>
          </div>

          {/* Controls */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-sky-900 hover:bg-sky-50 shadow-2xs transition-all"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            <span>{isPlaying ? 'Pause' : 'Animate'}</span>
          </button>
          <button
            onClick={() => setSimTime(0)}
            className="inline-flex items-center gap-1 rounded-xl border border-sky-100 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-sky-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-center">
        {/* Animated SVG Graph Arena */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-2xl bg-linear-to-b from-sky-50/40 via-white to-blue-50/20 p-4 border border-sky-100 relative overflow-hidden">
          <svg viewBox="0 0 380 220" className="w-full max-w-md h-auto overflow-visible select-none">
            {/* Grid Lines */}
            {[0, 2, 4, 6, 8, 10].map((t) => (
              <line key={t} x1={timeToX(t)} y1="35" x2={timeToX(t)} y2="185" stroke="#f1f5f9" strokeWidth="1" />
            ))}

            {/* Coordinates Axes */}
            <line x1="45" y1="185" x2="355" y2="185" stroke="#475569" strokeWidth="2" />
            <line x1="45" y1="25" x2="45" y2="185" stroke="#475569" strokeWidth="2" />

            {/* Axis Labels */}
            <text x="325" y="202" className="text-[11px] font-extrabold fill-slate-700">Time t (s)</text>

            {/* Ticks on x-axis */}
            {[0, 2, 4, 6, 8, 10].map((t) => (
              <g key={t} transform={`translate(${timeToX(t)}, 185)`}>
                <line x1="0" y1="0" x2="0" y2="4" stroke="#475569" strokeWidth="1.5" />
                <text x="0" y="14" textAnchor="middle" className="text-[9px] font-bold fill-slate-500">{t}</text>
              </g>
            ))}

            {/* TAB 1: POSITION-TIME GRAPH WITH SECANT-TO-TANGENT DEMO */}
            {activeTab === 'st' && (
              <g>
                <text x="35" y="22" className="text-[11px] font-extrabold fill-slate-800" transform="rotate(-90, 35, 22)">
                  Position s (m)
                </text>
                {/* Reference background curve (full) */}
                <path
                  d="M 45 185 Q 105 185, 165 141 L 255 76 Q 315 76, 345 55"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />

                {/* Animated progressive drawn curve */}
                {simTime > 0.1 && (
                  <polyline
                    points={buildProgressivePath('st')}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                )}

                {/* Secant demonstration between t1 and t2 */}
                {showSecant && (
                  <g>
                    {/* Secant line */}
                    <line
                      x1={timeToX(t1) - 20}
                      y1={sToY(k1.s) + 20 * ((sToY(k2.s) - sToY(k1.s)) / (timeToX(t2) - timeToX(t1)))}
                      x2={timeToX(t2) + 25}
                      y2={sToY(k2.s) - 25 * ((sToY(k2.s) - sToY(k1.s)) / (timeToX(t2) - timeToX(t1)))}
                      stroke="#d97706"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <circle cx={timeToX(t1)} cy={sToY(k1.s)} r="4" fill="#d97706" />
                    <circle cx={timeToX(t2)} cy={sToY(k2.s)} r="4" fill="#d97706" />
                    <text x={timeToX(t1) - 10} y={sToY(k1.s) - 8} className="text-[9px] font-bold fill-amber-700">P₁</text>
                    <text x={timeToX(t2) + 6} y={sToY(k2.s) - 8} className="text-[9px] font-bold fill-amber-700">P₂</text>
                  </g>
                )}

                {/* Instantaneous Tangent Line at current point */}
                <line
                  x1={timeToX(simTime) - 30}
                  y1={sToY(current.s) + 30 * (current.v / 55) * 5}
                  x2={timeToX(simTime) + 30}
                  y2={sToY(current.s) - 30 * (current.v / 55) * 5}
                  stroke="#dc2626"
                  strokeWidth="2"
                />

                {/* Tracking Dot on s-t Curve */}
                <circle cx={timeToX(simTime)} cy={sToY(current.s)} r="6" fill="#dc2626" />
                <line x1={timeToX(simTime)} y1="185" x2={timeToX(simTime)} y2={sToY(current.s)} stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 3" />
              </g>
            )}

            {/* TAB 2: VELOCITY-TIME GRAPH WITH INTEGRATION AREA */}
            {activeTab === 'vt' && (
              <g>
                <text x="35" y="22" className="text-[11px] font-extrabold fill-slate-800" transform="rotate(-90, 35, 22)">
                  Velocity v (m/s)
                </text>

                {/* Shaded Area under v-t graph up to simTime */}
                {simTime > 0.1 && (
                  <polygon
                    points={buildVtAreaPoints()}
                    fill="#e0f2fe"
                    stroke="#0284c7"
                    strokeWidth="1.5"
                    opacity="0.85"
                  />
                )}

                {/* Complete Reference Path */}
                <path
                  d={`M ${timeToX(0)} ${vToY(0)} L ${timeToX(4)} ${vToY(8)} L ${timeToX(7)} ${vToY(8)} L ${timeToX(10)} ${vToY(0)}`}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                />

                {/* Animated Progressive Drawn Line */}
                {simTime > 0.1 && (
                  <polyline
                    points={buildProgressivePath('vt')}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                )}

                {/* Stage Dividers */}
                <line x1={timeToX(4)} y1="185" x2={timeToX(4)} y2={vToY(8)} stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
                <line x1={timeToX(7)} y1="185" x2={timeToX(7)} y2={vToY(8)} stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />

                {/* Tracking Point */}
                <circle cx={timeToX(simTime)} cy={vToY(current.v)} r="6" fill="#0284c7" />
                <line x1={timeToX(simTime)} y1="185" x2={timeToX(simTime)} y2={vToY(current.v)} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 3" />

                {/* Shaded Area Label */}
                <text x={timeToX(simTime / 2)} y="155" textAnchor="middle" className="text-[10px] font-extrabold fill-sky-900">
                  Area = Displacement: {Math.round(current.s)} m
                </text>
              </g>
            )}

            {/* TAB 3: ACCELERATION-TIME GRAPH WITH VELOCITY CHANGE INTEGRAL */}
            {activeTab === 'at' && (
              <g>
                <text x="35" y="22" className="text-[11px] font-extrabold fill-slate-800" transform="rotate(-90, 35, 22)">
                  Acceleration a (m/s²)
                </text>
                {/* Zero-acceleration centerline */}
                <line x1="45" y1="110" x2="355" y2="110" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="32" y="113" className="text-[9px] font-bold fill-slate-500">0</text>
                <text x="25" y={aToY(2) + 3} className="text-[9px] font-bold fill-emerald-600">+2</text>
                <text x="25" y={aToY(-2.67) + 3} className="text-[9px] font-bold fill-rose-600">-2.7</text>

                {/* Shaded Area for Delta v */}
                {simTime > 0.1 && (
                  <polygon
                    points={buildAtAreaPoints()}
                    fill={current.v > 0 ? '#dcfce7' : '#ffe4e6'}
                    stroke="#10b981"
                    strokeWidth="1"
                    opacity="0.75"
                  />
                )}

                {/* Acceleration segments */}
                <line x1={timeToX(0)} y1={aToY(2)} x2={timeToX(Math.min(4, simTime))} y2={aToY(2)} stroke="#059669" strokeWidth="3.5" />
                {simTime > 4 && (
                  <line x1={timeToX(4)} y1={aToY(0)} x2={timeToX(Math.min(7, simTime))} y2={aToY(0)} stroke="#64748b" strokeWidth="3.5" />
                )}
                {simTime > 7 && (
                  <line x1={timeToX(7)} y1={aToY(-2.67)} x2={timeToX(simTime)} y2={aToY(-2.67)} stroke="#dc2626" strokeWidth="3.5" />
                )}

                {/* Tracking Dot */}
                <circle cx={timeToX(simTime)} cy={aToY(current.a)} r="6" fill="#0f172a" />
              </g>
            )}
          </svg>

          {/* Time Scrubber */}
          <div className="w-full mt-3 flex items-center gap-3 px-2">
            <span className="text-[10px] font-bold text-slate-400">0.0s</span>
            <input
              type="range"
              min="0"
              max="10"
              step="0.05"
              value={simTime}
              onChange={(e) => {
                setIsPlaying(false);
                setSimTime(parseFloat(e.target.value));
              }}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
            <span className="text-[10px] font-bold text-slate-400">10.0s</span>
          </div>
        </div>

        {/* Live Synchronized Calculus Readout */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-sky-50/60 p-4 border border-sky-100 space-y-3">
          <div>
            <div className="flex items-center justify-between border-b border-sky-200/60 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800">
                Calculus Coordinate State
              </span>
              <span className="font-mono text-xs font-bold text-sky-900 bg-white px-2 py-0.5 rounded-md border border-sky-200">
                t = {simTime.toFixed(1)} s
              </span>
            </div>

            <div className="mt-3 space-y-2">
              <div className="rounded-xl bg-white p-2.5 border border-sky-100 flex items-center justify-between shadow-2xs">
                <span className="text-xs text-slate-600 font-semibold">Position s(t):</span>
                <span className="font-mono font-bold text-slate-900 text-sm">{current.s.toFixed(1)} m</span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-sky-200 flex items-center justify-between shadow-2xs">
                <span className="text-xs text-sky-800 font-semibold">Velocity v = ds/dt:</span>
                <span className="font-mono font-bold text-sky-700 text-sm">{current.v.toFixed(1)} m/s</span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-slate-200 flex items-center justify-between shadow-2xs">
                <span className="text-xs text-slate-600 font-semibold">Accel a = dv/dt:</span>
                <span className={`font-mono font-bold text-sm ${current.a > 0 ? 'text-emerald-700' : current.a < 0 ? 'text-rose-700' : 'text-slate-600'}`}>
                  {current.a > 0 ? `+${current.a.toFixed(1)}` : current.a.toFixed(1)} m/s²
                </span>
              </div>
            </div>
          </div>

          {/* Pedagogical Commentary */}
          <div className="rounded-xl bg-white/95 p-3 border border-sky-100 text-xs text-slate-700 space-y-1.5 shadow-2xs">
            {activeTab === 'st' && (
              <div>
                <strong className="text-sky-900 block">Secant to Tangent Limit:</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  As secant interval <MathRenderer content="$\Delta t \to 0$" /> (currently {secantDelta.toFixed(1)}s), the average slope ({avgV} m/s) converges exactly to the instantaneous tangent slope ({instV} m/s):{' '}
                  <MathRenderer content="$v = \lim_{\Delta t \to 0} \frac{\Delta s}{\Delta t} = \frac{ds}{dt}$" />.
                </p>
              </div>
            )}

            {activeTab === 'vt' && (
              <div>
                <strong className="text-sky-900 block">Definite Area Integration:</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  The blue shaded area between the $v(t)$ curve and the time axis is the definite integral $\int_0^t v\,dt$, physically yielding net displacement = <strong>{Math.round(current.s)} m</strong>.
                </p>
              </div>
            )}

            {activeTab === 'at' && (
              <div>
                <strong className="text-sky-900 block">Velocity Change Theorem:</strong>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Area under $a(t)$ equals change in velocity $\Delta v = \int a\,dt$ (currently <strong>{current.v.toFixed(1)} m/s</strong>), NEVER scalar distance!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 4. GRAPHICAL DERIVATION OF EQUATIONS OF MOTION (AUTO-STEPPING TRAPEZIUM)   */
/* ========================================================================= */

export function EquationsOfMotionDerivationVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState<number>(1); // Step 1 to 5
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const animTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying && !reducedMotion) {
      animTimerRef.current = setInterval(() => {
        setStep((prev) => (prev >= 5 ? 1 : prev + 1));
      }, 3500); // advance step every 3.5s
    }
    return () => {
      if (animTimerRef.current) clearInterval(animTimerRef.current);
    };
  }, [isPlaying, reducedMotion]);

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Analytical Geometry Proof</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg">
            Graphical Derivation from Velocity–Time Trapezium OABC (Fig 3.12)
          </h4>
        </div>

        {/* Step Navigation Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/70 p-0.5 text-xs">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                onClick={() => {
                  setIsPlaying(false);
                  setStep(s);
                }}
                className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                  step === s ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
                }`}
              >
                Step {s}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-sky-900 hover:bg-sky-50 shadow-2xs transition-all"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            <span>{isPlaying ? 'Pause' : 'Auto-Step'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-center">
        {/* SVG Trapezium Geometry */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-2xl bg-linear-to-b from-sky-50/30 via-white to-blue-50/20 p-5 border border-sky-100 relative">
          <svg viewBox="0 0 380 230" className="w-full max-w-md h-auto overflow-visible select-none">
            {/* Coordinate Axes */}
            <line x1="50" y1="190" x2="350" y2="190" stroke="#475569" strokeWidth="2" />
            <line x1="50" y1="30" x2="50" y2="190" stroke="#475569" strokeWidth="2" />

            <text x="330" y="208" className="text-[11px] font-extrabold fill-slate-700">time (t) → C</text>
            <text x="40" y="25" className="text-[11px] font-extrabold fill-slate-700" transform="rotate(-90, 40, 25)">
              velocity (v) → E
            </text>
            <text x="38" y="198" className="text-[11px] font-bold fill-slate-600">O</text>

            {/* Step 1 & beyond: Initial velocity OA = u */}
            <line x1="46" y1="130" x2="54" y2="130" stroke="#0f172a" strokeWidth="2" />
            <circle cx="50" cy="130" r="4" fill="#0f172a" />
            <text x="30" y="134" className="text-xs font-bold fill-sky-800">A (u)</text>

            {/* Step 2 & beyond: Time interval OC = t */}
            {step >= 2 && (
              <g>
                <circle cx="280" cy="190" r="4" fill="#0f172a" />
                <text x="275" y="208" className="text-xs font-bold fill-slate-700">C (t)</text>
                <line x1="280" y1="60" x2="280" y2="190" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
              </g>
            )}

            {/* Step 3 & beyond: Uniform Acceleration Line AB, Final velocity v */}
            {step >= 3 && (
              <g>
                <line x1="50" y1="130" x2="280" y2="60" stroke="#0284c7" strokeWidth="3.5" />
                <circle cx="280" cy="60" r="5" fill="#0284c7" />
                <text x="288" y="58" className="text-xs font-extrabold fill-sky-800">B (v)</text>
                <line x1="45" y1="60" x2="280" y2="60" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
                <text x="28" y="64" className="text-xs font-bold fill-sky-800">E (v)</text>
              </g>
            )}

            {/* Step 4 & beyond: Horizontal split line AD -> Rectangle OADC & Triangle BDA */}
            {step >= 4 && (
              <g>
                {/* Rectangle OADC */}
                <rect x="50" y="130" width="230" height="60" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" opacity="0.8" />
                {/* Horizontal line AD */}
                <line x1="50" y1="130" x2="280" y2="130" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="280" cy="130" r="3.5" fill="#0284c7" />
                <text x="286" y="135" className="text-[11px] font-bold fill-slate-600">D</text>

                {/* Triangle BDA */}
                <polygon points="50,130 280,60 280,130" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" opacity="0.85" />

                {/* Labels inside areas */}
                <text x="145" y="165" className="text-xs font-bold fill-sky-900">Area 1 = u × t</text>
                <text x="180" y="110" className="text-xs font-bold fill-sky-900">Area 2 = ½ × t × at</text>
              </g>
            )}

            {/* Dimension Callouts on right side: BD = v - u = at */}
            {step >= 3 && (
              <g transform="translate(295, 60)">
                <line x1="0" y1="0" x2="0" y2="70" stroke="#d97706" strokeWidth="2" />
                <text x="8" y="40" className="text-[10px] font-bold fill-amber-800">BD = v − u = at</text>
              </g>
            )}
          </svg>
        </div>

        {/* Step-by-Step Derivation Walkthrough */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-sky-50/60 p-4 border border-sky-100 space-y-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
              Derivation Sequence · Step {step} of 5
            </span>

            {step === 1 && (
              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-sm">1. Initial State Definition</h5>
                <p className="text-xs text-slate-600 leading-relaxed">
                  At initial time $t = 0$, the body possesses an initial velocity $u$, represented by vertical coordinate segment $OA = u$.
                </p>
                <div className="rounded-xl bg-white p-2.5 border border-sky-200 text-xs font-mono font-bold text-sky-900">
                  OA = u
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-sm">2. Time Interval Elapsed</h5>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The motion proceeds for time interval $t$, represented by horizontal coordinate segment $OC = t$.
                </p>
                <div className="rounded-xl bg-white p-2.5 border border-sky-200 text-xs font-mono font-bold text-sky-900">
                  OC = AD = t
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-sm"><MathRenderer content="3. First Equation of Motion ($v = u + at$)" /></h5>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Under constant acceleration $a$, velocity increases linearly to final velocity $v$ (point B). The slope of graph line $AB$ gives acceleration:
                </p>
                <div className="rounded-xl bg-white p-2.5 border border-sky-200 text-xs font-mono font-bold text-sky-900">
                  <MathRenderer content="$a = \frac{BD}{AD} = \frac{v - u}{t} \implies v = u + at$" />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-sm"><MathRenderer content="4. Second Equation ($s = ut + \\frac{1}{2}at^2$)" /></h5>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Net displacement $s$ is the total area under trapezium $OABC$, dissected into rectangle $OADC$ and triangle $ABD$:
                </p>
                <div className="rounded-xl bg-white p-2.5 border border-sky-200 text-xs font-mono font-bold text-sky-900">
                  <MathRenderer content="$s = \text{Area}(OADC) + \text{Area}(BDA) = u t + \frac{1}{2} a t^2$" />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-2">
                <h5 className="font-bold text-slate-900 text-sm"><MathRenderer content="5. Third Equation ($v^2 = u^2 + 2as$)" /></h5>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Using the geometric formula for trapezium area <MathRenderer content="$\text{Area} = \frac{\text{sum of parallel sides}}{2} \times \text{height}$" />:
                </p>
                <div className="rounded-xl bg-white p-2.5 border border-sky-200 text-xs font-mono font-bold text-sky-900">
                  <MathRenderer content="$s = \frac{u + v}{2} \times t, \quad t = \frac{v - u}{a} \implies v^2 = u^2 + 2as$" />
                </div>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-white/90 p-2.5 border border-sky-100 text-[11px] text-slate-600">
            <strong>Board Exam Tip:</strong> Always state that $BD = v - u = at$ before summing the rectangle and triangle areas.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 5. RELATIVE VELOCITY VECTOR SIMULATOR                                     */
/* ========================================================================= */

export function RelativeVelocityVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [mode, setMode] = useState<'collinear' | 'rain' | 'ships'>('collinear');
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [simT, setSimT] = useState(0);
  const animRef = useRef<number | null>(null);

  // Train speeds: vA = 15 m/s, vB = 25 m/s (90 km/h)
  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setSimT((prev) => (prev + dt * 0.8) % 6);
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion]);

  // Collinear positions
  const trainAX = 40 + (simT / 6) * 260;
  const trainBX = 40 + (simT / 6) * 160;

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Moving Frames of Reference</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-1.5 flex-wrap">
            <span>Relative Velocity in 1D and 2D:</span>
            <MathRenderer content="$\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$" />
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/70 p-0.5 text-xs">
            <button
              onClick={() => setMode('collinear')}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'collinear' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Parallel Trains
            </button>
            <button
              onClick={() => setMode('rain')}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'rain' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Rain–Man Umbrella
            </button>
            <button
              onClick={() => setMode('ships')}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'ships' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Nautical Intercept
            </button>
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-sky-900 hover:bg-sky-50 shadow-2xs transition-all"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            <span>{isPlaying ? 'Pause' : 'Simulate'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-center">
        {/* SVG Display Arena */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-2xl bg-linear-to-b from-sky-50/40 via-white to-blue-50/20 p-5 border border-sky-100 relative">
          <svg viewBox="0 0 380 200" className="w-full max-w-md h-auto overflow-visible select-none">
            <defs>
              <marker id="arrow-rel-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker id="arrow-rel-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
              <marker id="arrow-rel-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
              </marker>
            </defs>

            {mode === 'collinear' && (
              <g>
                {/* Track A */}
                <line x1="20" y1="70" x2="360" y2="70" stroke="#94a3b8" strokeWidth="3" />
                {/* Train A (Faster: 25 m/s) */}
                <g transform={`translate(${trainAX}, 50)`}>
                  <rect x="-35" y="0" width="70" height="20" rx="4" fill="#0284c7" />
                  <text x="0" y="14" textAnchor="middle" className="text-[10px] font-extrabold fill-white">Train A (25 m/s)</text>
                </g>

                {/* Track B */}
                <line x1="20" y1="130" x2="360" y2="130" stroke="#94a3b8" strokeWidth="3" />
                {/* Train B (Slower: 15 m/s) */}
                <g transform={`translate(${trainBX}, 110)`}>
                  <rect x="-35" y="0" width="70" height="20" rx="4" fill="#059669" />
                  <text x="0" y="14" textAnchor="middle" className="text-[10px] font-extrabold fill-white">Train B (15 m/s)</text>
                </g>

                {/* Relative Velocity vector callout */}
                <g transform="translate(190, 175)">
                  <line x1="-50" y1="0" x2="50" y2="0" stroke="#0284c7" strokeWidth="3" markerEnd="url(#arrow-rel-blue)" />
                  <text x="0" y="-8" textAnchor="middle" className="text-xs font-bold fill-sky-800">
                    v_AB = v_A − v_B = 25 − 15 = +10 m/s [Forward]
                  </text>
                </g>
              </g>
            )}

            {mode === 'rain' && (
              <g>
                {/* Vertical Rain falling at 8 m/s */}
                {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                  const dropY = ((simT * 70 + i * 35) % 150) + 10;
                  return (
                    <line key={i} x1={80 + i * 35} y1={dropY} x2={80 + i * 35} y2={dropY + 14} stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
                  );
                })}

                {/* Man walking horizontally at 6 m/s */}
                <circle cx="230" cy="120" r="8" fill="#0f172a" />
                <line x1="230" y1="128" x2="230" y2="165" stroke="#0f172a" strokeWidth="3" />
                {/* Legs */}
                <line x1="230" y1="165" x2="220" y2="190" stroke="#0f172a" strokeWidth="2.5" />
                <line x1="230" y1="165" x2="242" y2="190" stroke="#0f172a" strokeWidth="2.5" />

                {/* Umbrella tilted at angle theta = tan^-1(6/8) ~ 37 deg */}
                <g transform="translate(230, 110) rotate(-37)">
                  <path d="M -30 0 A 30 30 0 0 1 30 0 Z" fill="#e11d48" />
                  <line x1="0" y1="0" x2="0" y2="30" stroke="#0f172a" strokeWidth="2" />
                </g>

                {/* Vector Triangle */}
                <g transform="translate(70, 70)">
                  {/* v_rain vertical */}
                  <line x1="0" y1="0" x2="0" y2="60" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-rel-blue)" />
                  <text x="-50" y="35" className="text-[10px] font-bold fill-sky-800">v<tspan dy="2" fontSize="8px">r</tspan><tspan dy="-2"> = 8 m/s</tspan></text>
                  {/* -v_man horizontal */}
                  <line x1="0" y1="60" x2="-45" y2="60" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrow-rel-green)" />
                  <text x="-35" y="75" className="text-[10px] font-bold fill-emerald-800">−v<tspan dy="2" fontSize="8px">m</tspan><tspan dy="-2"> = 6</tspan></text>
                  {/* Resultant relative velocity */}
                  <line x1="0" y1="0" x2="-45" y2="60" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arrow-rel-rose)" strokeDasharray="3 2" />
                  <text x="-70" y="15" className="text-[10px] font-bold fill-rose-700">v<tspan dy="2" fontSize="8px">rel</tspan><tspan dy="-2"> = 10 m/s</tspan></text>
                </g>
              </g>
            )}

            {mode === 'ships' && (
              <g>
                <line x1="40" y1="160" x2="340" y2="160" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="190" y1="20" x2="190" y2="180" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />

                {/* Ship A moving North */}
                <g transform="translate(190, 80)">
                  <polygon points="-8,10 0,-15 8,10" fill="#0284c7" />
                  <text x="14" y="-4" className="text-xs font-bold fill-sky-800">Ship A [North: 20 km/h]</text>
                </g>

                {/* Ship B moving East */}
                <g transform="translate(260, 160)">
                  <polygon points="-10,-8 15,0 -10,8" fill="#059669" />
                  <text x="-60" y="24" className="text-xs font-bold fill-emerald-800">Ship B [East: 15 km/h]</text>
                </g>

                {/* Relative vector */}
                <line x1="260" y1="160" x2="190" y2="80" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-rel-rose)" />
                <text x="235" y="115" className="text-xs font-bold fill-rose-700">v<tspan dy="2" fontSize="8px">AB</tspan><tspan dy="-2"> = 25 km/h [N-W]</tspan></text>
              </g>
            )}
          </svg>
        </div>

        {/* Analytical Formula Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-sky-50/60 p-4 border border-sky-100 space-y-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
              Relative Motion Mechanics
            </span>

            {mode === 'collinear' && (
              <div className="space-y-2">
                <div className="rounded-xl bg-white p-2.5 border border-sky-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Same Direction (Collinear)</span>
                  <div className="font-mono text-xs font-bold text-sky-900 mt-1">
                    <MathRenderer content="$v_{AB} = v_A - v_B = 25 - 15 = 10\text{ ms}^{-1}$" />
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2.5 border border-sky-100">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Opposite Directions</span>
                  <div className="font-mono text-xs font-bold text-sky-900 mt-1">
                    <MathRenderer content="$v_{AB} = v_A - (-v_B) = v_A + v_B = 40\text{ ms}^{-1}$" />
                  </div>
                </div>
              </div>
            )}

            {mode === 'rain' && (
              <div className="space-y-2">
                <div className="rounded-xl bg-white p-2.5 border border-sky-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Relative Speed</span>
                  <div className="font-mono text-xs font-bold text-rose-800 mt-1">
                    <MathRenderer content="$v_{\text{rel}} = \sqrt{v_r^2 + v_m^2} = \sqrt{8^2 + 6^2} = 10\text{ ms}^{-1}$" />
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2.5 border border-rose-200">
                  <span className="text-[10px] font-bold text-rose-800 uppercase block">Umbrella Tilt with Vertical</span>
                  <div className="font-mono text-xs font-bold text-rose-900 mt-1">
                    <MathRenderer content="$\tan\theta = \frac{v_m}{v_r} = \frac{6}{8} = 0.75 \implies \theta \approx 37^\circ$" />
                  </div>
                </div>
              </div>
            )}

            {mode === 'ships' && (
              <div className="space-y-2">
                <div className="rounded-xl bg-white p-2.5 border border-sky-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Orthogonal Vector Difference</span>
                  <div className="font-mono text-xs font-bold text-sky-900 mt-1">
                    <MathRenderer content="$v_{AB} = \sqrt{v_A^2 + v_B^2} = \sqrt{20^2 + 15^2} = 25\text{ km/h}$" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-white/90 p-2.5 border border-sky-100 text-[11px] text-slate-600 flex items-center gap-1.5 flex-wrap">
            <strong>Rule:</strong> To find velocity of A relative to B, subtract velocity vector of B:{' '}
            <MathRenderer content="$\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$" />.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 6. FREE FALL & VERTICAL PROJECTILE MOTION (PHYSICS SIMULATOR)              */
/* ========================================================================= */

export function FreeFallGravityVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [mode, setMode] = useState<'upward' | 'dropped'>('upward');
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [time, setTime] = useState(0); // seconds
  const animRef = useRef<number | null>(null);

  const g = 9.8;
  const u = mode === 'upward' ? 24.5 : 0; // m/s
  const totalT = mode === 'upward' ? (2 * u) / g : Math.sqrt((2 * 35) / g); // upward: 5s, dropped: ~2.67s

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setTime((prev) => {
          let next = prev + dt * 0.9;
          if (next >= totalT) return 0;
          return next;
        });
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, totalT, reducedMotion]);

  // Kinematic calculations
  // y(t) for upward toss: u*t - 0.5*g*t^2
  // y(t) for dropped from height 35m: 35 - 0.5*g*t^2
  let currentY = 0;
  let currentV = 0;
  const apexH = (u * u) / (2 * g); // ~30.6m

  if (mode === 'upward') {
    currentY = Math.max(0, u * time - 0.5 * g * time * time);
    currentV = u - g * time;
  } else {
    currentY = Math.max(0, 32 - 0.5 * g * time * time);
    currentV = -g * time;
  }

  // Map to SVG coordinates:
  // Ground y=0 at Y=180. Height 35m maps to Y=40. (140 px for 35m -> ~4 px/m)
  const ballSvgY = 180 - currentY * 4;

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Gravitational Kinematics</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg flex items-center gap-1.5 flex-wrap">
            <span>Free Fall & Upward Projection under Gravity</span>
            <span className="text-xs text-sky-700 font-semibold font-mono">(g = 9.8 m/s²)</span>
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-sky-200 bg-sky-50/70 p-0.5 text-xs">
            <button
              onClick={() => {
                setMode('upward');
                setTime(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'upward' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Projected Upward (u = 24.5 m/s)
            </button>
            <button
              onClick={() => {
                setMode('dropped');
                setTime(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-bold transition-all ${
                mode === 'dropped' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-sky-800'
              }`}
            >
              Dropped from Rest (u = 0)
            </button>
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-sky-900 hover:bg-sky-50 shadow-2xs transition-all"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            <span>{isPlaying ? 'Pause' : 'Drop'}</span>
          </button>
          <button
            onClick={() => setTime(0)}
            className="inline-flex items-center gap-1 rounded-xl border border-sky-100 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-sky-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-center">
        {/* Animated Gravity Arena */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-2xl bg-linear-to-b from-sky-50/40 via-white to-blue-50/20 p-5 border border-sky-100 relative">
          <svg viewBox="0 0 380 220" className="w-full max-w-md h-auto overflow-visible select-none">
            <defs>
              <marker id="arrow-g-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
              </marker>
              <marker id="arrow-vel" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
            </defs>

            {/* Ground */}
            <rect x="20" y="180" width="340" height="25" rx="4" fill="#334155" />
            <text x="30" y="196" className="text-[10px] font-extrabold fill-slate-200">Ground (y = 0 m)</text>

            {/* Vertical height scale */}
            <line x1="80" y1="40" x2="80" y2="180" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="60" y="45" className="text-[9px] font-bold fill-slate-500">30m</text>
            <text x="60" y="110" className="text-[9px] font-bold fill-slate-500">15m</text>
            <text x="65" y="175" className="text-[9px] font-bold fill-slate-500">0m</text>

            {/* Downward g Vector (always present) */}
            <g transform="translate(130, 90)">
              <line x1="0" y1="0" x2="0" y2="40" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#arrow-g-red)" />
              <text x="10" y="24" className="text-[10px] font-extrabold fill-rose-700">g = 9.8 m/s² [↓]</text>
            </g>

            {/* Moving Ball */}
            <g transform={`translate(220, ${ballSvgY})`}>
              <circle cx="0" cy="0" r="10" fill="#0284c7" className="drop-shadow-md" />
              <circle cx="0" cy="0" r="4" fill="#ffffff" />

              {/* Dynamic Velocity Arrow attached to ball */}
              {Math.abs(currentV) > 0.5 && (
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2={currentV > 0 ? -currentV * 1.5 : -currentV * 1.5}
                  stroke={currentV > 0 ? '#10b981' : '#f43f5e'}
                  strokeWidth="2.5"
                  markerEnd={currentV > 0 ? 'url(#arrow-vel)' : 'url(#arrow-g-red)'}
                />
              )}
            </g>

            {/* Peak indicator for upward toss */}
            {mode === 'upward' && (
              <g transform={`translate(220, ${180 - apexH * 4})`}>
                <line x1="-30" y1="0" x2="30" y2="0" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 2" />
                <text x="35" y="4" className="text-[10px] font-extrabold fill-rose-700">Apex (v = 0)</text>
              </g>
            )}
          </svg>
        </div>

        {/* Live Mathematical State */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-sky-50/60 p-4 border border-sky-100 space-y-3">
          <div>
            <div className="flex items-center justify-between border-b border-sky-200/60 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800">Free Fall Telemetry</span>
              <span className="font-mono text-xs font-bold text-sky-900 bg-white px-2 py-0.5 rounded-md border border-sky-200">
                t = {time.toFixed(2)} s
              </span>
            </div>

            <div className="mt-3 space-y-2">
              <div className="rounded-xl bg-white p-2.5 border border-sky-100 shadow-2xs flex items-center justify-between">
                <span className="text-xs text-slate-600 font-semibold">Height y(t):</span>
                <span className="font-mono font-bold text-slate-900 text-sm">{currentY.toFixed(1)} m</span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-sky-200 shadow-2xs flex items-center justify-between">
                <span className="text-xs text-sky-800 font-semibold">Velocity v(t):</span>
                <span className={`font-mono font-bold text-sm ${currentV > 0 ? 'text-emerald-700' : currentV < 0 ? 'text-rose-700' : 'text-slate-600'}`}>
                  {currentV > 0 ? `+${currentV.toFixed(1)} [↑]` : currentV < 0 ? `${currentV.toFixed(1)} [↓]` : '0.0 m/s'}
                </span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-slate-200 shadow-2xs flex items-center justify-between">
                <span className="text-xs text-slate-600 font-semibold">Gravity a = -g:</span>
                <span className="font-mono font-bold text-rose-700 text-sm">-9.8 m/s²</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/95 p-3 border border-sky-100 text-xs text-slate-700 leading-relaxed shadow-2xs">
            {mode === 'upward' ? (
              <p>
                <strong>Symmetry Principle:</strong> Time of ascent equals time of descent (<MathRenderer content="$t_{\text{up}} = t_{\text{down}} = \frac{u}{g} = 2.5\text{ s}$" />). Speed returning to ground equals launch speed (<MathRenderer content="$24.5\text{ ms}^{-1}$" />).
              </p>
            ) : (
              <p>
                <strong>Impact Speed Theorem:</strong> Dropped from rest (<MathRenderer content="$u=0$" />), strike speed is <MathRenderer content="$v = \sqrt{2gh} = \sqrt{2 \times 9.8 \times 32} \approx 25\text{ ms}^{-1}$" />.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 7. PLANAR 2D PROJECTILE MOTION SANDBOX & ANIMATION                        */
/* ========================================================================= */

export function ProjectileMotionVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [angleDeg, setAngleDeg] = useState<number>(45);
  const [speed, setSpeed] = useState<number>(30); // launch speed m/s
  const [showComp, setShowComp] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [flightProgress, setFlightProgress] = useState(0); // 0 to 1
  const animRef = useRef<number | null>(null);

  const g = 9.8;
  const angleRad = (angleDeg * Math.PI) / 180;
  const compAngleDeg = 90 - angleDeg;
  const compAngleRad = (compAngleDeg * Math.PI) / 180;

  const flightTime = (2 * speed * Math.sin(angleRad)) / g;
  const maxHeight = (speed * speed * Math.sin(angleRad) * Math.sin(angleRad)) / (2 * g);
  const range = (speed * speed * Math.sin(2 * angleRad)) / g;

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setFlightProgress((prev) => {
          let next = prev + dt / Math.max(1, flightTime);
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
  }, [isPlaying, flightTime, reducedMotion]);

  // Projectile trajectory physics at current time
  const t = flightProgress * flightTime;
  const currentXm = speed * Math.cos(angleRad) * t;
  const currentYm = Math.max(0, speed * Math.sin(angleRad) * t - 0.5 * g * t * t);
  const currentVx = speed * Math.cos(angleRad);
  const currentVy = speed * Math.sin(angleRad) - g * t;

  // SVG Mapping: Box 380 x 220
  // Origin at (40, 190). Map max possible range (speed=35m/s, Rmax~125m) to 300px
  const maxScaleRange = 125;
  const xToSvg = (m: number) => 40 + (m / maxScaleRange) * 300;
  const yToSvg = (m: number) => 190 - (m / 45) * 140;

  const projSvgX = xToSvg(currentXm);
  const projSvgY = yToSvg(currentYm);

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-50 pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">2D Ballistics Simulation</span>
          <h4 className="text-base font-extrabold text-slate-900 sm:text-lg">
            Projectile Motion Sandbox: Independence of Motion & Range
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowComp(!showComp)}
            className={`rounded-xl border px-3 py-1 text-xs font-bold transition-all shadow-2xs ${
              showComp ? 'bg-sky-700 text-white border-sky-700' : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
            }`}
          >
            {showComp ? 'Hide Complementary (90° − θ)' : 'Show Complementary (90° − θ)'}
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1 text-xs font-bold text-sky-900 hover:bg-sky-50 shadow-2xs transition-all"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            <span>{isPlaying ? 'Pause' : 'Launch'}</span>
          </button>
          <button
            onClick={() => setFlightProgress(0)}
            className="inline-flex items-center gap-1 rounded-xl border border-sky-100 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-sky-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-center">
        {/* SVG Projectile Trajectory */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-2xl bg-linear-to-b from-sky-50/40 via-white to-blue-50/20 p-5 border border-sky-100 relative">
          <svg viewBox="0 0 380 220" className="w-full max-w-md h-auto overflow-visible select-none">
            <defs>
              <marker id="arrow-proj-vx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
              <marker id="arrow-proj-vy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
              </marker>
            </defs>

            {/* Ground Line */}
            <line x1="30" y1="190" x2="360" y2="190" stroke="#334155" strokeWidth="2.5" />
            <line x1="40" y1="30" x2="40" y2="190" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />

            {/* Complementary Trajectory (90 - theta) */}
            {showComp && angleDeg !== 45 && (
              <g opacity="0.6">
                <path
                  d={`M 40 190 Q ${xToSvg(range / 2)} ${yToSvg(
                    ((speed * speed * Math.sin(compAngleRad) * Math.sin(compAngleRad)) / (2 * g)) * 2
                  )}, ${xToSvg(range)} 190`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <text x={xToSvg(range / 2) - 30} y={yToSvg((speed * speed * Math.sin(compAngleRad) * Math.sin(compAngleRad)) / (2 * g)) - 8} className="text-[9px] font-bold fill-amber-700">
                  {compAngleDeg}° (Same Range)
                </text>
              </g>
            )}

            {/* Primary Parabolic Path */}
            <path
              d={`M 40 190 Q ${xToSvg(range / 2)} ${yToSvg(maxHeight * 2)}, ${xToSvg(range)} 190`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="3.5"
            />

            {/* Apex Marker */}
            <circle cx={xToSvg(range / 2)} cy={yToSvg(maxHeight)} r="4" fill="#0284c7" />
            <text x={xToSvg(range / 2) - 15} y={yToSvg(maxHeight) - 8} className="text-[10px] font-extrabold fill-sky-800">
              H_max: {maxHeight.toFixed(1)}m
            </text>

            {/* Range Landing Marker */}
            <circle cx={xToSvg(range)} cy="190" r="4.5" fill="#059669" />
            <text x={xToSvg(range) - 15} y="206" className="text-[10px] font-extrabold fill-emerald-800">
              R = {range.toFixed(1)}m
            </text>

            {/* Flying Animated Projectile */}
            <g transform={`translate(${projSvgX}, ${projSvgY})`}>
              <circle cx="0" cy="0" r="7" fill="#dc2626" className="drop-shadow-md" />

              {/* Horizontal velocity vector component (constant) */}
              <line x1="0" y1="0" x2={currentVx * 1.2} y2="0" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-proj-vx)" />

              {/* Vertical velocity vector component (varying) */}
              <line x1="0" y1="0" x2="0" y2={-currentVy * 1.2} stroke="#f43f5e" strokeWidth="2" markerEnd="url(#arrow-proj-vy)" />
            </g>
          </svg>

          {/* Interactive Sliders for Angle and Initial Speed */}
          <div className="w-full mt-4 grid gap-3 sm:grid-cols-2 px-2 text-xs">
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Launch Angle (θ):</span>
                <span className="text-sky-800 font-mono">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min="15"
                max="75"
                value={angleDeg}
                onChange={(e) => {
                  setAngleDeg(parseInt(e.target.value));
                  setFlightProgress(0);
                }}
                className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Launch Speed (u):</span>
                <span className="text-sky-800 font-mono">{speed} m/s</span>
              </div>
              <input
                type="range"
                min="15"
                max="35"
                value={speed}
                onChange={(e) => {
                  setSpeed(parseInt(e.target.value));
                  setFlightProgress(0);
                }}
                className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Live Mathematical Metrics */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-sky-50/60 p-4 border border-sky-100 space-y-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
              Trajectory Telemetry
            </span>

            <div className="space-y-2">
              <div className="rounded-xl bg-white p-2.5 border border-sky-100 shadow-2xs flex items-center justify-between">
                <span className="text-xs text-slate-600 font-semibold">Time of Flight (T):</span>
                <span className="font-mono font-bold text-slate-900 text-sm">{flightTime.toFixed(2)} s</span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-sky-100 shadow-2xs flex items-center justify-between">
                <span className="text-xs text-slate-600 font-semibold">Maximum Height (<MathRenderer content="$H_{\max}$" />):</span>
                <span className="font-mono font-bold text-sky-800 text-sm">{maxHeight.toFixed(1)} m</span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-emerald-200 shadow-2xs flex items-center justify-between">
                <span className="text-xs text-emerald-800 font-semibold">Horizontal Range (R):</span>
                <span className="font-mono font-bold text-emerald-700 text-sm">{range.toFixed(1)} m</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/95 p-3 border border-sky-100 text-xs text-slate-700 leading-relaxed shadow-2xs">
            <strong>Complementary Angle Theorem:</strong> Projectiles launched at angles $\theta$ and $90^\circ - \theta$ yield identical horizontal range:
            $\sin(2(90^\circ - \theta)) = \sin(180^\circ - 2\theta) = \sin 2\theta$.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 8. EXERCISE GRAPH VISUALIZERS (RECREATING CDC TEXTBOOK FIGURES)           */
/* ========================================================================= */

export function ExerciseGraphVisual({ graphId }: { graphId: string }) {
  if (graphId === 'fig-3-6') {
    return (
      <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-sm sm:p-5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 block mb-1">Textbook Figure 3.6</span>
        <h5 className="font-bold text-slate-900 text-sm mb-3">1D Coordinate Position-Time Graph</h5>
        <svg viewBox="0 0 340 180" className="w-full max-w-sm h-auto mx-auto overflow-visible">
          <line x1="40" y1="150" x2="310" y2="150" stroke="#475569" strokeWidth="2" />
          <line x1="40" y1="20" x2="40" y2="150" stroke="#475569" strokeWidth="2" />
          <text x="290" y="166" className="text-[10px] font-bold fill-slate-600">t (s)</text>
          <text x="30" y="20" className="text-[10px] font-bold fill-slate-600" transform="rotate(-90, 30, 20)">x (m)</text>
          {/* Curve rises to peak at t=4s (x=40m) and returns to 0 at t=8s */}
          <path d="M 40 150 L 160 50 L 280 150" fill="none" stroke="#0284c7" strokeWidth="3" />
          <circle cx="160" cy="50" r="4.5" fill="#dc2626" />
          <text x="145" y="40" className="text-[10px] font-bold fill-rose-700">P(4s, 40m)</text>
        </svg>
      </div>
    );
  }

  if (graphId === 'fig-3-16') {
    return (
      <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-sm sm:p-5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 block mb-1">Textbook Figure 3.16</span>
        <h5 className="font-bold text-slate-900 text-sm mb-3">Multi-Stage Velocity–Time Graph (MCQ 13)</h5>
        <svg viewBox="0 0 340 180" className="w-full max-w-sm h-auto mx-auto overflow-visible">
          <line x1="40" y1="150" x2="310" y2="150" stroke="#475569" strokeWidth="2" />
          <line x1="40" y1="20" x2="40" y2="150" stroke="#475569" strokeWidth="2" />
          <text x="290" y="166" className="text-[10px] font-bold fill-slate-600">t (s)</text>
          <text x="30" y="20" className="text-[10px] font-bold fill-slate-600" transform="rotate(-90, 30, 20)">v (m/s)</text>
          {/* Trajectory: 0 to (10s, 12m/s) -> cruise to 25s -> decelerate to 60s */}
          <polygon points="40,150 90,60 160,60 280,150" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <line x1="160" y1="60" x2="160" y2="150" stroke="#94a3b8" strokeDasharray="3 3" />
          <text x="180" y="115" className="text-[10px] font-extrabold fill-sky-900">Stage 3 Area = ½ × 35 × 12 = 210m</text>
        </svg>
      </div>
    );
  }

  if (graphId === 'fig-3-17') {
    return (
      <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-sm sm:p-5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 block mb-1">Textbook Figure 3.17</span>
        <h5 className="font-bold text-slate-900 text-sm mb-3">Displacement-Time Car Graph with Stopped Plateau (MCQ 14)</h5>
        <svg viewBox="0 0 340 180" className="w-full max-w-sm h-auto mx-auto overflow-visible">
          <line x1="40" y1="150" x2="310" y2="150" stroke="#475569" strokeWidth="2" />
          <line x1="40" y1="20" x2="40" y2="150" stroke="#475569" strokeWidth="2" />
          <text x="290" y="166" className="text-[10px] font-bold fill-slate-600">t (s)</text>
          <text x="30" y="20" className="text-[10px] font-bold fill-slate-600" transform="rotate(-90, 30, 20)">s (m)</text>
          {/* Rising to (10s, 100m), horizontal from 10s to 30s, then slope down */}
          <path d="M 40 150 L 100 70 L 200 70 L 280 150" fill="none" stroke="#0284c7" strokeWidth="3" />
          <line x1="100" y1="70" x2="200" y2="70" stroke="#dc2626" strokeWidth="4" />
          <text x="120" y="60" className="text-[10px] font-bold fill-rose-700">Stopped: 10s to 30s (20s)</text>
        </svg>
      </div>
    );
  }

  return null;
}
