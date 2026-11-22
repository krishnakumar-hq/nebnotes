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
/* 1. INTERACTIVE ANIMATION: UNIFORM CIRCULAR MOTION & CENTRIPETAL VECTOR     */
/* ========================================================================= */

export function UniformCircularMotionVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [angle, setAngle] = useState(0); // in radians
  const [omega, setOmega] = useState(2.0); // rad/s
  const [radius, setRadius] = useState(110); // px
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setAngle((prev) => (prev + omega * dt) % (2 * Math.PI));
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion, omega]);

  const cx = 200;
  const cy = 160;
  const px = cx + radius * Math.cos(angle);
  const py = cy + radius * Math.sin(angle);

  // Tangential velocity vector (perpendicular to radius: dx = -sin, dy = cos)
  const vScale = 45;
  const vx = -Math.sin(angle) * vScale;
  const vy = Math.cos(angle) * vScale;

  // Centripetal acceleration vector (directed inwards toward center)
  const aScale = 50;
  const ax = -Math.cos(angle) * aScale;
  const ay = -Math.sin(angle) * aScale;

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Animation • Section 6.1 & 6.3
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Uniform Circular Motion: Velocity & Centripetal Acceleration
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
            onClick={() => setAngle(0)}
            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 transition"
            aria-label="Reset angle"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-full max-w-[400px] h-[320px] bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center">
          <svg viewBox="0 0 400 320" className="w-full h-full select-none">
            <defs>
              <marker id="arrow-blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker id="arrow-rose" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
              </marker>
            </defs>

            {/* Orbit path */}
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="5,4" />

            {/* Center origin */}
            <circle cx={cx} cy={cy} r="4" fill="#64748b" />
            <text x={cx - 12} y={cy - 8} fontSize="12" fontWeight="600" fill="#64748b">O</text>

            {/* Radius line */}
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#94a3b8" strokeWidth="1.5" />

            {/* Tangential velocity vector (Blue) */}
            <line x1={px} y1={py} x2={px + vx} y2={py + vy} stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
            <text x={px + vx + 8} y={py + vy + 4} fontSize="12" fontWeight="bold" fill="#0284c7">
              v (tangential)
            </text>

            {/* Centripetal acceleration vector (Rose) */}
            <line x1={px} y1={py} x2={px + ax} y2={py + ay} stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arrow-rose)" />
            <text x={px + ax * 0.7 - 25} y={py + ay * 0.7 - 8} fontSize="11" fontWeight="bold" fill="#e11d48">
              a_c (radially inward)
            </text>

            {/* Revolving body */}
            <circle cx={px} cy={py} r="8" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
          </svg>
        </div>

        <div className="flex-1 w-full space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Angular Velocity (ω):</span>
              <span className="text-sky-700 font-mono">{omega.toFixed(1)} rad/s</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="4.0"
              step="0.1"
              value={omega}
              onChange={(e) => setOmega(parseFloat(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Radius (r):</span>
              <span className="text-sky-700 font-mono">{(radius / 100).toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min="70"
              max="130"
              step="5"
              value={radius}
              onChange={(e) => setRadius(parseInt(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 text-xs space-y-1.5 text-slate-700">
            <div className="font-semibold text-sky-900 flex items-center gap-1.5">
              <Info size={14} className="text-sky-600" />
              <span>Real-Time Computed Kinematics:</span>
            </div>
            <div>
              • Linear speed: <MathRenderer inline math={`v = r\\omega = ${(radius / 100 * omega).toFixed(2)}\\text{ m/s}`} />
            </div>
            <div>
              • Centripetal acceleration: <MathRenderer inline math={`a_c = \\frac{v^2}{r} = \\omega^2 r = ${((radius / 100) * omega * omega).toFixed(2)}\\text{ m/s}^2`} />
            </div>
            <div className="text-[11px] text-slate-500 pt-1">
              Note: The speed <MathRenderer inline math="v" /> remains constant in uniform circular motion, but the velocity continuously changes direction, directed tangentially at every instant.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 2. INTERACTIVE ANIMATION: STRING BREAKING & TANGENTIAL INERTIAL MOTION    */
/* ========================================================================= */

export function StringBreakingVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isBroken, setIsBroken] = useState(false);
  const [angle, setAngle] = useState(0);
  const [detachedPos, setDetachedPos] = useState({ x: 0, y: 0, vx: 0, vy: 0 });
  const animRef = useRef<number | null>(null);

  const cx = 200;
  const cy = 150;
  const r = 90;

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (!isBroken && !reducedMotion) {
        setAngle((prev) => (prev + 2.5 * dt) % (2 * Math.PI));
      } else if (isBroken && !reducedMotion) {
        setDetachedPos((prev) => ({
          ...prev,
          x: prev.x + prev.vx * dt * 60,
          y: prev.y + prev.vy * dt * 60,
        }));
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isBroken, reducedMotion]);

  const handleBreak = () => {
    if (isBroken) return;
    const px = cx + r * Math.cos(angle);
    const py = cy + r * Math.sin(angle);
    const speed = 3.5;
    const vx = -Math.sin(angle) * speed;
    const vy = Math.cos(angle) * speed;
    setDetachedPos({ x: px, y: py, vx, vy });
    setIsBroken(true);
  };

  const handleReset = () => {
    setIsBroken(false);
    setAngle(0);
  };

  const currX = isBroken ? detachedPos.x : cx + r * Math.cos(angle);
  const currY = isBroken ? detachedPos.y : cy + r * Math.sin(angle);

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
            Conceptual Physics • Section 6.3 & Exercise Q20
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Newton&apos;s First Law Demonstration: Breaking the String
          </h4>
        </div>
        <div className="flex items-center gap-2">
          {!isBroken ? (
            <button
              onClick={handleBreak}
              className="px-3 py-1 text-xs font-bold rounded-lg bg-rose-600 text-white hover:bg-rose-700 shadow-sm transition"
            >
              ✂ Cut String Now!
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition"
            >
              <RotateCcw size={13} />
              <span>Reset Experiment</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-full max-w-[400px] h-[300px] bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 400 300" className="w-full h-full select-none">
            {/* Circular Orbit Path */}
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
            <circle cx={cx} cy={cy} r="4" fill="#94a3b8" />

            {/* String if intact */}
            {!isBroken && (
              <line x1={cx} y1={cy} x2={currX} y2={currY} stroke="#38bdf8" strokeWidth="2" />
            )}

            {/* Tangent line trace if broken */}
            {isBroken && (
              <line
                x1={cx + r * Math.cos(angle)}
                y1={cy + r * Math.sin(angle)}
                x2={currX}
                y2={currY}
                stroke="#f43f5e"
                strokeWidth="1.5"
                strokeDasharray="3,3"
              />
            )}

            {/* Revolving or flying stone */}
            <circle cx={currX} cy={currY} r="9" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />

            <text x="20" y="30" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
              Status: {isBroken ? 'String broken — flying along tangent' : 'Revolving in horizontal circle'}
            </text>
          </svg>
        </div>

        <div className="flex-1 text-xs space-y-3 text-slate-700">
          <div className="font-semibold text-slate-900">
            Why does the stone fly off tangentially and NOT radially outwards?
          </div>
          <p className="leading-relaxed">
            The centripetal tension force <MathRenderer inline math="T" /> provided by the string acts radially inward, continuously bending the straight-line inertial path of the stone into a circle.
          </p>
          <p className="leading-relaxed">
            The moment the string breaks, the centripetal force instantaneously drops to zero (<MathRenderer inline math="F_c = 0" />). By <strong>Newton&apos;s First Law of Motion (Inertia of Direction)</strong>, the body continues along its instantaneous straight line of motion—which is exactly the tangent to the circle at the detachment point.
          </p>
          <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 text-[11px]">
            <strong>Common Exam Trap:</strong> Students often mistakenly write that the stone flies radially outwards due to &quot;centrifugal force&quot;. Centrifugal force is a pseudo-force present only in the non-inertial rotating frame, not an active real force throwing the stone outward in an inertial laboratory frame.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 3. INTERACTIVE ANIMATION: CONICAL PENDULUM GEOMETRY & EQUILIBRIUM         */
/* ========================================================================= */

export function ConicalPendulumVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [semiAngleDeg, setSemiAngleDeg] = useState(30); // degrees
  const [rotAngle, setRotAngle] = useState(0);
  const animRef = useRef<number | null>(null);

  const L = 1.0; // string length in meters
  const g = 9.8;
  const thetaRad = (semiAngleDeg * Math.PI) / 180;
  // Angular velocity omega = sqrt(g / (L * cos(theta)))
  const h = L * Math.cos(thetaRad);
  const rMeters = L * Math.sin(thetaRad);
  const omega = Math.sqrt(g / h);
  const period = 2 * Math.PI * Math.sqrt(h / g);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (isPlaying && !reducedMotion) {
        setRotAngle((prev) => (prev + omega * dt) % (2 * Math.PI));
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion, omega]);

  const cx = 200;
  const topY = 40;
  const coneHeightPx = 180;
  const coneRadiusPx = coneHeightPx * Math.tan(thetaRad);
  const baseY = topY + coneHeightPx;

  // 3D perspective projection for horizontal circle
  const bobX = cx + coneRadiusPx * Math.sin(rotAngle);
  const bobY = baseY + coneRadiusPx * 0.3 * Math.cos(rotAngle);

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Animation • Section 6.4
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Conical Pendulum: Resolved Tension Components & Time Period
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

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-full max-w-[400px] h-[310px] bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center">
          <svg viewBox="0 0 400 310" className="w-full h-full select-none">
            <defs>
              <marker id="arrow-conical" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker id="arrow-weight" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
              </marker>
            </defs>

            {/* Ceiling support */}
            <line x1={cx - 40} y1={topY} x2={cx + 40} y2={topY} stroke="#475569" strokeWidth="4" />
            <line x1={cx} y1={topY} x2={cx} y2={baseY} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />

            {/* Base ellipse */}
            <ellipse cx={cx} cy={baseY} rx={coneRadiusPx} ry={coneRadiusPx * 0.3} fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4,4" />

            {/* String to bob */}
            <line x1={cx} y1={topY} x2={bobX} y2={bobY} stroke="#0284c7" strokeWidth="2" />

            {/* Angle arc */}
            <path
              d={`M ${cx} ${topY + 35} A 35 35 0 0 1 ${cx + 35 * Math.sin(thetaRad * 0.7)} ${topY + 35 * Math.cos(thetaRad * 0.7)}`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="1.5"
            />
            <text x={cx + 6} y={topY + 50} fontSize="11" fontWeight="bold" fill="#0284c7">θ</text>

            {/* Bob */}
            <circle cx={bobX} cy={bobY} r="8" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />

            {/* Component vectors on bob */}
            <line x1={bobX} y1={bobY} x2={bobX} y2={bobY - 45} stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrow-conical)" />
            <text x={bobX + 6} y={bobY - 40} fontSize="10" fontWeight="bold" fill="#0284c7">T cos θ</text>

            <line x1={bobX} y1={bobY} x2={cx} y2={baseY} stroke="#0284c7" strokeWidth="1.5" strokeDasharray="2,2" />
            <text x={(bobX + cx) / 2} y={(bobY + baseY) / 2 + 12} fontSize="10" fontWeight="bold" fill="#0284c7">T sin θ = mω²r</text>

            <line x1={bobX} y1={bobY} x2={bobX} y2={bobY + 45} stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow-weight)" />
            <text x={bobX + 6} y={bobY + 42} fontSize="10" fontWeight="bold" fill="#64748b">W = mg</text>
          </svg>
        </div>

        <div className="flex-1 w-full space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Semi-vertical Angle (θ):</span>
              <span className="text-sky-700 font-mono">{semiAngleDeg}°</span>
            </div>
            <input
              type="range"
              min="10"
              max="65"
              step="1"
              value={semiAngleDeg}
              onChange={(e) => setSemiAngleDeg(parseInt(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 text-xs space-y-2 text-slate-700">
            <div className="font-semibold text-sky-900">Equations of Equilibrium:</div>
            <div>
              1. Vertical: <MathRenderer inline math="T\cos\theta = mg" />
            </div>
            <div>
              2. Horizontal (Centripetal): <MathRenderer inline math="T\sin\theta = m\omega^2 r = \frac{mv^2}{r}" />
            </div>
            <div className="pt-1 border-t border-sky-200 font-semibold text-sky-950">
              Time Period of Revolution:
            </div>
            <div>
              <MathRenderer inline math={`T = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}} = 2\\pi\\sqrt{\\frac{h}{g}} = ${period.toFixed(2)}\\text{ s}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 4. INTERACTIVE ANIMATION: MOTION IN A VERTICAL CIRCLE                     */
/* ========================================================================= */

export function VerticalCircleMotionVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [angle, setAngle] = useState(0); // 0 at lowest point, PI at highest point
  const animRef = useRef<number | null>(null);

  const m = 1.0; // kg
  const r = 1.2; // meters
  const g = 9.8;
  const vBottom = 8.5; // m/s (greater than sqrt(5gr) = 7.67 m/s to complete circle)

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (isPlaying && !reducedMotion) {
        // Energy conservation: 0.5 m v^2 = 0.5 m v0^2 - m g r (1 - cos(theta))
        // v(theta) = sqrt(v0^2 - 2 g r (1 - cos(theta)))
        setAngle((prev) => {
          const vSq = vBottom * vBottom - 2 * g * r * (1 - Math.cos(prev));
          const currentV = Math.sqrt(Math.max(vSq, 1.0));
          const dTheta = (currentV / r) * dt;
          return (prev + dTheta) % (2 * Math.PI);
        });
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion]);

  const vSq = Math.max(vBottom * vBottom - 2 * g * r * (1 - Math.cos(angle)), 0.1);
  const currentSpeed = Math.sqrt(vSq);
  // String tension: T = m v^2 / r + m g cos(theta)
  const tension = (m * vSq) / r + m * g * Math.cos(angle);

  const cx = 200;
  const cy = 160;
  const rPx = 100;
  // In our coordinates: angle=0 is at bottom (cy + rPx), angle=PI is at top (cy - rPx)
  const px = cx + rPx * Math.sin(angle);
  const py = cy + rPx * Math.cos(angle);

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Animation • Section 6.5
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Motion in a Vertical Circle: Dynamic Tension & Speed Variation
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

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-full max-w-[400px] h-[330px] bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 400 330" className="w-full h-full select-none">
            {/* Vertical circle path */}
            <circle cx={cx} cy={cy} r={rPx} fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
            <circle cx={cx} cy={cy} r="4" fill="#64748b" />

            {/* Critical positions indicators */}
            <text x={cx - 15} y={cy - rPx - 10} fill="#f43f5e" fontSize="11" fontWeight="bold">Highest (A)</text>
            <text x={cx - 15} y={cy + rPx + 20} fill="#38bdf8" fontSize="11" fontWeight="bold">Lowest (B)</text>
            <text x={cx + rPx + 8} y={cy + 4} fill="#94a3b8" fontSize="11">Horizontal (C)</text>

            {/* String to particle */}
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#38bdf8" strokeWidth="2" />

            {/* Moving particle */}
            <circle cx={px} cy={py} r="8" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />

            {/* Gravity vector (always downwards) */}
            <line x1={px} y1={py} x2={px} y2={py + 35} stroke="#fbbf24" strokeWidth="2" />
            <text x={px + 4} y={py + 32} fill="#fbbf24" fontSize="10">mg</text>
          </svg>
        </div>

        <div className="flex-1 w-full space-y-3 text-xs text-slate-700">
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block text-[11px]">Instantaneous Speed (v):</span>
              <span className="text-base font-bold text-sky-700 font-mono">{currentSpeed.toFixed(2)} m/s</span>
            </div>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block text-[11px]">String Tension (T):</span>
              <span className="text-base font-bold text-emerald-700 font-mono">{tension.toFixed(1)} N</span>
            </div>
          </div>

          <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 space-y-1.5 text-slate-700">
            <div className="font-semibold text-sky-900">Critical Boundary Conditions:</div>
            <div>
              • <strong>At Top:</strong> <MathRenderer inline math="v_{\text{top}} \ge \sqrt{gr} = \sqrt{9.8 \times 1.2} = 3.43\text{ m/s}" /> (String stays taut: <MathRenderer inline math="T_{\text{top}} \ge 0" />).
            </div>
            <div>
              • <strong>At Bottom:</strong> <MathRenderer inline math="v_{\text{bottom}} \ge \sqrt{5gr} = 7.67\text{ m/s}" />.
            </div>
            <div>
              • <strong>Tension Difference:</strong> <MathRenderer inline math="T_{\text{bottom}} - T_{\text{top}} = 6mg = 6(1.0)(9.8) = 58.8\text{ N}" /> (Independent of speed!).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 5. INTERACTIVE ANIMATION: VEHICLE ON BANKED ROAD                          */
/* ========================================================================= */

export function BankedCurveVisual() {
  const [bankAngle, setBankAngle] = useState(20); // degrees
  const r = 50; // curve radius 50 m
  const g = 9.8;
  const thetaRad = (bankAngle * Math.PI) / 180;
  // Rated safe speed v = sqrt(r * g * tan(theta))
  const ratedSpeedMs = Math.sqrt(r * g * Math.tan(thetaRad));
  const ratedSpeedKmh = (ratedSpeedMs * 18) / 5;

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Calculator • Section 6.7
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Banking of Road Tracks: Optimal Frictionless Speed
          </h4>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-full max-w-[400px] h-[280px] bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center">
          <svg viewBox="0 0 400 280" className="w-full h-full select-none">
            <defs>
              <marker id="arrow-norm" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
            </defs>

            {/* Horizontal ground */}
            <line x1="40" y1="220" x2="360" y2="220" stroke="#94a3b8" strokeWidth="2" />

            {/* Inclined road surface */}
            {(() => {
              const x0 = 60;
              const y0 = 220;
              const roadLen = 280;
              const x1 = x0 + roadLen * Math.cos(thetaRad);
              const y1 = y0 - roadLen * Math.sin(thetaRad);
              const carDist = 140;
              const cx = x0 + carDist * Math.cos(thetaRad);
              const cy = y0 - carDist * Math.sin(thetaRad);

              return (
                <g>
                  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#334155" strokeWidth="4" />
                  {/* Angle arc */}
                  <path
                    d={`M ${x0 + 50} ${y0} A 50 50 0 0 0 ${x0 + 50 * Math.cos(thetaRad)} ${y0 - 50 * Math.sin(thetaRad)}`}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="1.5"
                  />
                  <text x={x0 + 58} y={y0 - 8} fontSize="11" fontWeight="bold" fill="#0284c7">θ</text>

                  {/* Car body (rectangle rotated by theta) */}
                  <g transform={`translate(${cx}, ${cy}) rotate(${-bankAngle})`}>
                    <rect x="-24" y="-28" width="48" height="24" rx="4" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
                    {/* Normal vector perpendicular to surface */}
                    <line x1="0" y1="-28" x2="0" y2="-90" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrow-norm)" />
                    <text x="6" y="-85" fontSize="10" fontWeight="bold" fill="#0284c7">N</text>
                  </g>

                  {/* Components */}
                  <line x1={cx} y1={cy - 20} x2={cx} y2={cy - 90} stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />
                  <text x={cx + 4} y={cy - 75} fontSize="10" fill="#64748b">N cos θ = mg</text>

                  <line x1={cx} y1={cy - 20} x2={cx - 60} y2={cy - 20} stroke="#e11d48" strokeWidth="2" markerEnd="url(#arrow-norm)" />
                  <text x={cx - 75} y={cy - 28} fontSize="10" fontWeight="bold" fill="#e11d48">N sin θ = mv²/r</text>

                  {/* Weight */}
                  <line x1={cx} y1={cy - 20} x2={cx} y2={cy + 50} stroke="#475569" strokeWidth="2" markerEnd="url(#arrow-norm)" />
                  <text x={cx + 6} y={cy + 45} fontSize="10" fill="#475569">W = mg</text>
                </g>
              );
            })()}
          </svg>
        </div>

        <div className="flex-1 w-full space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Banking Angle (θ):</span>
              <span className="text-sky-700 font-mono">{bankAngle}°</span>
            </div>
            <input
              type="range"
              min="5"
              max="45"
              step="1"
              value={bankAngle}
              onChange={(e) => setBankAngle(parseInt(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 text-xs space-y-2 text-slate-700">
            <div className="font-semibold text-sky-900">Rated Safe Speed without Friction (r = 50 m):</div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-sky-800 font-mono">{ratedSpeedKmh.toFixed(1)}</span>
              <span className="text-xs text-sky-600 font-bold">km/h</span>
              <span className="text-xs text-slate-500">({ratedSpeedMs.toFixed(2)} m/s)</span>
            </div>
            <div className="pt-2 border-t border-sky-200 text-[11px] text-slate-600">
              Formula: <MathRenderer inline math="v = \sqrt{r g \tan\theta}" />
              <br />
              At this design speed, the horizontal component of the normal reaction (<MathRenderer inline math="N\sin\theta" />) provides exactly 100% of the centripetal force required for turning, eliminating lateral tire friction and wear.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 6. STATIC SVG DIAGRAMS FOR CHAPTER 6 (TEXTBOOK FIGURE CORRESPONDENCE)     */
/* ========================================================================= */

// Fig 6.1: Circular Motion Kinematic Parameters
export function Fig61CircularMotionSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 340 240" className="w-full max-w-[340px] h-auto select-none">
        <circle cx="170" cy="120" r="85" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4,4" />
        <circle cx="170" cy="120" r="4" fill="#475569" />
        <text x="155" y="125" fontSize="12" fontWeight="bold" fill="#475569">O</text>

        {/* Radius vectors */}
        <line x1="170" y1="120" x2="255" y2="120" stroke="#64748b" strokeWidth="1.5" />
        <text x="205" y="115" fontSize="11" fill="#64748b">r</text>
        <circle cx="255" cy="120" r="5" fill="#0284c7" />
        <text x="265" y="125" fontSize="11" fontWeight="bold" fill="#0284c7">P</text>

        {/* Position after delta t */}
        <line x1="170" y1="120" x2="230" y2="60" stroke="#64748b" strokeWidth="1.5" />
        <circle cx="230" cy="60" r="5" fill="#0284c7" />
        <text x="240" y="60" fontSize="11" fontWeight="bold" fill="#0284c7">Q</text>

        {/* Angular displacement arc */}
        <path d="M 205 120 A 35 35 0 0 0 195 95" fill="none" stroke="#0284c7" strokeWidth="1.5" />
        <text x="210" y="105" fontSize="11" fontWeight="bold" fill="#0284c7">Δθ</text>

        {/* Arc length s */}
        <path d="M 255 120 A 85 85 0 0 0 230 60" fill="none" stroke="#e11d48" strokeWidth="2.5" />
        <text x="255" y="90" fontSize="11" fontWeight="bold" fill="#e11d48">Δs</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 6.1: Angular displacement (<MathRenderer inline math="\Delta\theta" />) and arc length (<MathRenderer inline math="\Delta s = r\Delta\theta" />) in circular motion.
      </span>
    </div>
  );
}

// Fig 6.7: Velocity Vector Triangle (Derivation of Centripetal Acceleration)
export function Fig67VelocityTriangleSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 380 220" className="w-full max-w-[380px] h-auto select-none">
        <defs>
          <marker id="arr-v" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
          </marker>
          <marker id="arr-dv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
          </marker>
        </defs>

        {/* Position triangle OPQ */}
        <text x="60" y="25" fontSize="12" fontWeight="bold" fill="#334155">(a) Position Triangle</text>
        <line x1="80" y1="180" x2="160" y2="180" stroke="#64748b" strokeWidth="1.5" />
        <line x1="80" y1="180" x2="140" y2="100" stroke="#64748b" strokeWidth="1.5" />
        <line x1="160" y1="180" x2="140" y2="100" stroke="#0284c7" strokeWidth="2" />
        <text x="65" y="185" fontSize="11" fill="#475569">O</text>
        <text x="165" y="185" fontSize="11" fontWeight="bold" fill="#0284c7">P</text>
        <text x="145" y="95" fontSize="11" fontWeight="bold" fill="#0284c7">Q</text>
        <text x="105" y="195" fontSize="11" fill="#64748b">r₁</text>
        <text x="95" y="135" fontSize="11" fill="#64748b">r₂</text>
        <text x="155" y="145" fontSize="11" fontWeight="bold" fill="#0284c7">Δr</text>

        {/* Velocity triangle ABC */}
        <text x="250" y="25" fontSize="12" fontWeight="bold" fill="#334155">(b) Velocity Triangle</text>
        <line x1="260" y1="160" x2="340" y2="160" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arr-v)" />
        <line x1="260" y1="160" x2="310" y2="80" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arr-v)" />
        <line x1="340" y1="160" x2="310" y2="80" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arr-dv)" />
        <text x="245" y="165" fontSize="11" fill="#475569">A</text>
        <text x="345" y="165" fontSize="11" fill="#475569">B</text>
        <text x="315" y="75" fontSize="11" fill="#475569">C</text>
        <text x="295" y="175" fontSize="11" fontWeight="bold" fill="#0284c7">v₁</text>
        <text x="270" y="115" fontSize="11" fontWeight="bold" fill="#0284c7">v₂</text>
        <text x="335" y="120" fontSize="11" fontWeight="bold" fill="#e11d48">Δv</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 6.7: Similar triangles <MathRenderer inline math="\Delta OPQ \sim \Delta ABC" /> giving <MathRenderer inline math="\frac{\Delta v}{v} = \frac{\Delta r}{r}" />, leading directly to <MathRenderer inline math="a = \frac{v^2}{r}" />.
      </span>
    </div>
  );
}

// Fig 6.13a: Car Negotiating a Flat Curved Road
export function Fig613aCarLevelRoadSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 340 200" className="w-full max-w-[340px] h-auto select-none">
        <defs>
          <marker id="arr-fl" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
          </marker>
        </defs>

        {/* Level road surface */}
        <line x1="30" y1="140" x2="310" y2="140" stroke="#334155" strokeWidth="3" />

        {/* Car chassis */}
        <rect x="120" y="100" width="100" height="40" rx="4" fill="#0284c7" />
        <rect x="140" y="80" width="60" height="20" rx="2" fill="#38bdf8" />
        <circle cx="140" cy="140" r="8" fill="#1e293b" />
        <circle cx="200" cy="140" r="8" fill="#1e293b" />

        {/* Normal force N = mg */}
        <line x1="170" y1="100" x2="170" y2="40" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arr-fl)" />
        <text x="178" y="50" fontSize="11" fontWeight="bold" fill="#0284c7">N</text>

        {/* Weight W = mg */}
        <line x1="170" y1="140" x2="170" y2="190" stroke="#475569" strokeWidth="2" markerEnd="url(#arr-fl)" />
        <text x="178" y="185" fontSize="11" fontWeight="bold" fill="#475569">mg</text>

        {/* Friction force toward center of turn (left) */}
        <line x1="140" y1="140" x2="70" y2="140" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arr-fl)" />
        <text x="50" y="130" fontSize="11" fontWeight="bold" fill="#e11d48">f_s = mv²/r</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 6.13a: On an unbanked level road, static friction provides the sole centripetal force: <MathRenderer inline math="v_{\max} = \sqrt{\mu_s r g}" />.
      </span>
    </div>
  );
}

// Fig 6.15: Cyclist Bending while Taking a Turn
export function Fig615CyclistBendingSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 320 220" className="w-full max-w-[320px] h-auto select-none">
        <defs>
          <marker id="arr-cyc" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
          </marker>
        </defs>

        {/* Ground */}
        <line x1="30" y1="180" x2="290" y2="180" stroke="#475569" strokeWidth="2.5" />

        {/* Contact point O */}
        <circle cx="160" cy="180" r="5" fill="#0f172a" />
        <text x="155" y="198" fontSize="11" fontWeight="bold" fill="#0f172a">O</text>

        {/* Vertical line through O */}
        <line x1="160" y1="180" x2="160" y2="50" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3,3" />

        {/* Leaning bicycle axis (bent by theta to vertical) */}
        <line x1="160" y1="180" x2="220" y2="70" stroke="#0284c7" strokeWidth="3" />
        <circle cx="220" cy="70" r="8" fill="#0284c7" />
        <text x="235" y="75" fontSize="11" fontWeight="bold" fill="#0284c7">G (CG)</text>

        {/* Angle theta with vertical */}
        <path d="M 160 120 A 60 60 0 0 1 180 125" fill="none" stroke="#0284c7" strokeWidth="1.5" />
        <text x="170" y="115" fontSize="11" fontWeight="bold" fill="#0284c7">θ</text>

        {/* Reaction R along the leaning frame */}
        <line x1="160" y1="180" x2="110" y2="90" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arr-cyc)" />
        <text x="95" y="95" fontSize="11" fontWeight="bold" fill="#0284c7">R</text>

        {/* Components of R */}
        <line x1="160" y1="180" x2="160" y2="90" stroke="#64748b" strokeWidth="1.5" strokeDasharray="2,2" />
        <text x="165" y="85" fontSize="10" fill="#64748b">R cos θ = mg</text>

        <line x1="160" y1="180" x2="110" y2="180" stroke="#e11d48" strokeWidth="2" markerEnd="url(#arr-cyc)" />
        <text x="65" y="175" fontSize="10" fontWeight="bold" fill="#e11d48">R sin θ = mv²/r</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 6.15: Cyclist leaning towards the centre of the curve at angle <MathRenderer inline math="\tan\theta = \frac{v^2}{rg}" />.
      </span>
    </div>
  );
}
