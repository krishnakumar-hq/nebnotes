'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Info, Globe, Radio, ShieldAlert } from 'lucide-react';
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
/* 1. INTERACTIVE ANIMATION: GRAVITATIONAL ATTRACTION & INVERSE SQUARE LAW   */
/* ========================================================================= */

export function GravitationalAttractionVisual() {
  const [m1, setM1] = useState(50); // relative mass 1
  const [m2, setM2] = useState(100); // relative mass 2
  const [distance, setDistance] = useState(180); // px distance

  // G scale factor for visual force vector length
  const forceMagnitude = (m1 * m2) / ((distance / 100) * (distance / 100));
  const vectorLength = Math.min(Math.max(forceMagnitude * 0.08, 15), 90);

  const cx1 = 200 - distance / 2;
  const cx2 = 200 + distance / 2;
  const cy = 130;

  const r1 = 12 + Math.cbrt(m1) * 4;
  const r2 = 12 + Math.cbrt(m2) * 4;

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Law • Section 7.1
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Newton&apos;s Law of Universal Gravitation & Action-Reaction Pair
          </h4>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-full max-w-[420px] h-[260px] bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 420 260" className="w-full h-full select-none">
            <defs>
              <marker id="arr-g1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arr-g2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
              </marker>
            </defs>

            {/* Distance line */}
            <line x1={cx1} y1={cy + 55} x2={cx2} y2={cy + 55} stroke="#64748b" strokeWidth="1" strokeDasharray="3,3" />
            <line x1={cx1} y1={cy + 45} x2={cx1} y2={cy + 65} stroke="#64748b" strokeWidth="1" />
            <line x1={cx2} y1={cy + 45} x2={cx2} y2={cy + 65} stroke="#64748b" strokeWidth="1" />
            <text x="200" y={cy + 75} fill="#94a3b8" fontSize="11" textAnchor="middle">
              Separation r = {(distance / 50).toFixed(1)} units
            </text>

            {/* Body 1 */}
            <circle cx={cx1} cy={cy} r={r1} fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
            <text x={cx1} y={cy - r1 - 8} fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">
              m₁ = {m1} kg
            </text>

            {/* Force on 1 towards 2 (F12) */}
            <line x1={cx1} y1={cy} x2={cx1 + vectorLength} y2={cy} stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arr-g1)" />
            <text x={cx1 + vectorLength / 2} y={cy - 10} fill="#38bdf8" fontSize="10" fontWeight="bold">
              F₁₂
            </text>

            {/* Body 2 */}
            <circle cx={cx2} cy={cy} r={r2} fill="#e11d48" stroke="#f43f5e" strokeWidth="2" />
            <text x={cx2} y={cy - r2 - 8} fill="#f43f5e" fontSize="12" fontWeight="bold" textAnchor="middle">
              m₂ = {m2} kg
            </text>

            {/* Force on 2 towards 1 (F21) */}
            <line x1={cx2} y1={cy} x2={cx2 - vectorLength} y2={cy} stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arr-g2)" />
            <text x={cx2 - vectorLength / 2 - 15} y={cy - 10} fill="#f43f5e" fontSize="10" fontWeight="bold">
              F₂₁
            </text>
          </svg>
        </div>

        <div className="flex-1 w-full space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Distance (r):</span>
              <span className="text-sky-700 font-mono">{(distance / 50).toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="100"
              max="280"
              step="5"
              value={distance}
              onChange={(e) => setDistance(parseInt(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-600">Mass m₁: {m1}</span>
              <input
                type="range"
                min="20"
                max="150"
                step="5"
                value={m1}
                onChange={(e) => setM1(parseInt(e.target.value))}
                className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-600">Mass m₂: {m2}</span>
              <input
                type="range"
                min="20"
                max="150"
                step="5"
                value={m2}
                onChange={(e) => setM2(parseInt(e.target.value))}
                className="w-full accent-rose-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 text-xs space-y-1.5 text-slate-700">
            <div className="font-semibold text-sky-900">Equal & Opposite Mutual Attraction:</div>
            <div>
              <MathRenderer inline math="\vec{F}_{12} = -\vec{F}_{21} = -G\frac{m_1 m_2}{r^2}\hat{r}" />
            </div>
            <div className="text-[11px] text-slate-600">
              Even if <MathRenderer inline math="m_2 \gg m_1" /> (e.g. Earth vs Apple), the magnitude of gravitational force exerted on each body is <strong>identically equal</strong> in accordance with Newton&apos;s Third Law.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 2. INTERACTIVE ANIMATION: SATELLITE ORBITAL MOTION & ALTITUDE             */
/* ========================================================================= */

export function SatelliteOrbitalMotionVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [altitudeKm, setAltitudeKm] = useState(1000); // km above Earth
  const [angle, setAngle] = useState(0);
  const animRef = useRef<number | null>(null);

  const R_earth = 6400; // km
  const GM = 3.986e5; // km^3 / s^2 (standard gravitational parameter)
  const r_total = R_earth + altitudeKm;
  // Orbital speed v = sqrt(GM / r) in km/s
  const v_orb = Math.sqrt(GM / r_total); // km/s
  // Period T = 2 * pi * sqrt(r^3 / GM) in seconds -> minutes
  const T_sec = 2 * Math.PI * Math.sqrt(Math.pow(r_total, 3) / GM);
  const T_min = T_sec / 60;

  // Angular speed for visual animation (faster for lower orbits)
  const animOmega = 1500 / Math.sqrt(Math.pow(r_total, 1.5));

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (isPlaying && !reducedMotion) {
        setAngle((prev) => (prev + animOmega * dt) % (2 * Math.PI));
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion, animOmega]);

  const cx = 200;
  const cy = 160;
  const earthRadiusPx = 55;
  // Scale altitude to pixels
  const orbitRadiusPx = earthRadiusPx + (altitudeKm / 1000) * 18;
  const satX = cx + orbitRadiusPx * Math.cos(angle);
  const satY = cy + orbitRadiusPx * Math.sin(angle);

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Animation • Section 7.9
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Satellite Orbital Speed, Height & Time Period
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
        <div className="relative w-full max-w-[400px] h-[320px] bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 400 320" className="w-full h-full select-none">
            {/* Stars background */}
            <circle cx="50" cy="40" r="1" fill="#ffffff" opacity="0.6" />
            <circle cx="340" cy="80" r="1.5" fill="#ffffff" opacity="0.8" />
            <circle cx="70" cy="270" r="1" fill="#ffffff" opacity="0.5" />
            <circle cx="320" cy="290" r="1.2" fill="#ffffff" opacity="0.7" />

            {/* Orbit path */}
            <circle cx={cx} cy={cy} r={orbitRadiusPx} fill="none" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.7" />

            {/* Earth */}
            <circle cx={cx} cy={cy} r={earthRadiusPx} fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
            <text x={cx} y={cy + 4} fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
              Earth (R)
            </text>

            {/* Satellite */}
            <g transform={`translate(${satX}, ${satY})`}>
              <circle cx="0" cy="0" r="5" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />
              {/* Solar panels */}
              <line x1="-12" y1="0" x2="-5" y2="0" stroke="#38bdf8" strokeWidth="3" />
              <line x1="5" y1="0" x2="12" y2="0" stroke="#38bdf8" strokeWidth="3" />
            </g>

            {/* Inward gravitational pull line */}
            <line x1={satX} y1={satY} x2={cx} y2={cy} stroke="#f43f5e" strokeWidth="1" strokeDasharray="2,2" />
          </svg>
        </div>

        <div className="flex-1 w-full space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Orbital Altitude (h above surface):</span>
              <span className="text-sky-700 font-mono">{altitudeKm} km</span>
            </div>
            <input
              type="range"
              min="300"
              max="5000"
              step="100"
              value={altitudeKm}
              onChange={(e) => setAltitudeKm(parseInt(e.target.value))}
              className="w-full accent-sky-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block text-[11px]">Orbital Speed (v_o):</span>
              <span className="text-base font-bold text-sky-700 font-mono">{v_orb.toFixed(2)} km/s</span>
            </div>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block text-[11px]">Orbital Period (T):</span>
              <span className="text-base font-bold text-emerald-700 font-mono">{T_min.toFixed(1)} min</span>
            </div>
          </div>

          <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 text-xs space-y-1.5 text-slate-700">
            <div className="font-semibold text-sky-900">Orbital Equations:</div>
            <div>
              • Speed: <MathRenderer inline math="v_o = \sqrt{\frac{GM}{R+h}} = R\sqrt{\frac{g}{R+h}}" />
            </div>
            <div>
              • Period: <MathRenderer inline math="T = 2\pi\sqrt{\frac{(R+h)^3}{GM}}" />
            </div>
            <div className="text-[11px] text-slate-500">
              As altitude <MathRenderer inline math="h" /> increases, orbital speed decreases and orbital period lengthens.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 3. INTERACTIVE ANIMATION: ESCAPE VELOCITY & TRAJECTORIES                  */
/* ========================================================================= */

export function EscapeVelocityVisual() {
  const [speedType, setSpeedType] = useState<'suborbital' | 'orbital' | 'elliptical' | 'escape'>('escape');

  const R = 6400; // km
  const v_orb = 7.92; // km/s (first cosmic speed)
  const v_esc = 11.2; // km/s (second cosmic speed)

  const descriptions = {
    suborbital: {
      speed: 'v = 5.0 km/s (< v_o)',
      title: 'Sub-Orbital Ballistic Trajectory',
      text: 'The launch velocity is insufficient to establish an orbit; the projectile curves under gravity and strikes the surface of the Earth.',
      path: 'M 140 180 Q 200 60 260 180',
      color: '#f43f5e',
    },
    orbital: {
      speed: 'v = 7.92 km/s (= v_o)',
      title: 'Stable Circular Orbit',
      text: 'Centripetal requirement matches gravitational attraction exactly (mv²/R = GMm/R²). The projectile continuously free-falls around the curvature of the Earth.',
      path: 'circle',
      color: '#0284c7',
    },
    elliptical: {
      speed: 'v = 9.5 km/s (v_o < v < v_e)',
      title: 'Bound Elliptical Orbit',
      text: 'The object remains gravitationally bound in a closed ellipse with Earth at one focus, reaching an apogee before returning to perigee.',
      path: 'ellipse',
      color: '#8b5cf6',
    },
    escape: {
      speed: 'v = 11.2 km/s (≥ v_e)',
      title: 'Parabolic / Hyperbolic Escape',
      text: 'Kinetic energy overcomes gravitational binding energy completely (0.5 m v² ≥ GMm/R). The projectile escapes Earth\'s gravitational field forever.',
      path: 'parabola',
      color: '#10b981',
    },
  };

  const current = descriptions[speedType];

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Interactive Trajectories • Section 7.11
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Escape Velocity vs Orbital Velocity: Cosmic Escape Threshold
          </h4>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-full max-w-[400px] h-[300px] bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 400 300" className="w-full h-full select-none">
            {/* Earth */}
            <circle cx="200" cy="200" r="50" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
            <text x="200" y="205" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">
              Earth
            </text>

            {/* Launch point */}
            <circle cx="200" cy="150" r="4" fill="#facc15" />

            {/* Trajectory rendering */}
            {speedType === 'suborbital' && (
              <path d="M 200 150 Q 250 120 235 170" fill="none" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="3,3" />
            )}
            {speedType === 'orbital' && (
              <circle cx="200" cy="200" r="65" fill="none" stroke="#0284c7" strokeWidth="2.5" />
            )}
            {speedType === 'elliptical' && (
              <ellipse cx="200" cy="170" rx="95" ry="55" fill="none" stroke="#8b5cf6" strokeWidth="2.5" />
            )}
            {speedType === 'escape' && (
              <path d="M 200 150 Q 320 140 380 40" fill="none" stroke="#10b981" strokeWidth="3" />
            )}
          </svg>
        </div>

        <div className="flex-1 w-full space-y-3 text-xs text-slate-700">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSpeedType('suborbital')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                speedType === 'suborbital' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              v &lt; v_o (Sub-orbital)
            </button>
            <button
              onClick={() => setSpeedType('orbital')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                speedType === 'orbital' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              v = v_o (Circular)
            </button>
            <button
              onClick={() => setSpeedType('elliptical')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                speedType === 'elliptical' ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              v_o &lt; v &lt; v_e (Ellipse)
            </button>
            <button
              onClick={() => setSpeedType('escape')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                speedType === 'escape' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              v ≥ v_e (Escape)
            </button>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center justify-between">
              <span>{current.title}</span>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-white border border-slate-200 text-sky-800">
                {current.speed}
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">{current.text}</p>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 space-y-1 text-slate-700">
            <div className="font-semibold text-emerald-950">Escape Velocity Formula:</div>
            <div>
              <MathRenderer inline math="v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR} = \sqrt{2} \cdot v_o \approx 11.2\text{ km/s}" />
            </div>
            <div className="text-[11px] text-slate-500">
              Escape velocity is independent of the mass of the projectile and launch angle (neglecting atmospheric drag).
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 4. INTERACTIVE ANIMATION: GEOSTATIONARY SATELLITE SYNCHRONOUS ORBIT       */
/* ========================================================================= */

export function GeostationarySatelliteVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);
  const [angle, setAngle] = useState(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (isPlaying && !reducedMotion) {
        // Synchronous angular rotation
        setAngle((prev) => (prev + 0.6 * dt) % (2 * Math.PI));
      }
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, reducedMotion]);

  const cx = 200;
  const cy = 160;
  const rEarth = 50;
  const rGeo = 120; // altitude h = 35,786 km

  const markerX = cx + rEarth * Math.cos(angle);
  const markerY = cy + rEarth * Math.sin(angle);

  const satX = cx + rGeo * Math.cos(angle);
  const satY = cy + rGeo * Math.sin(angle);

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200">
            Interactive Animation • Section 7.10
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Geostationary Satellite: 24-Hour Equatorial Synchronous Orbit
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
        <div className="relative w-full max-w-[400px] h-[320px] bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 400 320" className="w-full h-full select-none">
            {/* Geostationary Ring */}
            <circle cx={cx} cy={cy} r={rGeo} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.6" />

            {/* Earth */}
            <circle cx={cx} cy={cy} r={rEarth} fill="#0369a1" stroke="#38bdf8" strokeWidth="2" />
            <text x={cx} y={cy} fill="#e2e8f0" fontSize="10" textAnchor="middle">
              Earth (24h)
            </text>

            {/* Sub-satellite point on Earth's equator */}
            <circle cx={markerX} cy={markerY} r="4" fill="#f43f5e" />
            <line x1={cx} y1={cy} x2={markerX} y2={markerY} stroke="#f43f5e" strokeWidth="1.5" />

            {/* Direct beam line between ground point and satellite */}
            <line x1={markerX} y1={markerY} x2={satX} y2={satY} stroke="#facc15" strokeWidth="1.5" strokeDasharray="2,2" />

            {/* Satellite */}
            <circle cx={satX} cy={satY} r="6" fill="#facc15" stroke="#ffffff" strokeWidth="1.5" />
            <text x={satX + 8} y={satY + 4} fill="#facc15" fontSize="10" fontWeight="bold">
              Geo-Sat
            </text>
          </svg>
        </div>

        <div className="flex-1 w-full space-y-3 text-xs text-slate-700">
          <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 space-y-1.5">
            <div className="font-semibold text-sky-900">Three Vital Conditions for Geostationary Orbit:</div>
            <div>
              1. <strong>Orbital Period:</strong> Exactly equal to Earth&apos;s rotational period: <MathRenderer inline math="T = 24\text{ hours} = 86,400\text{ s}" />.
            </div>
            <div>
              2. <strong>Direction of Revolution:</strong> West-to-East (same sense as Earth&apos;s rotation).
            </div>
            <div>
              3. <strong>Equatorial Plane:</strong> Orbital plane must strictly coincide with the Earth&apos;s equatorial plane (<MathRenderer inline math="i = 0^\circ" />).
            </div>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
            <div className="font-bold text-slate-800">Height Above Earth Surface:</div>
            <div>
              <MathRenderer inline math="h = \left(\frac{G M T^2}{4\pi^2}\right)^{1/3} - R \approx 35,786\text{ km} \approx 3.6 \times 10^4\text{ km}" />
            </div>
            <div className="text-[11px] text-slate-500">
              Because its angular velocity matches Earth&apos;s rotation exactly (<MathRenderer inline math="\omega_{\text{sat}} = \omega_{\text{Earth}}" />), it appears perfectly stationary to an observer on the ground, making it ideal for telecommunications and weather broadcast dishes.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 5. INTERACTIVE ANIMATION: GPS TRILATERATION                               */
/* ========================================================================= */

export function GPSTrilaterationVisual() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulse((p) => (p + 1) % 100);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  // Three GPS satellites
  const s1 = { x: 90, y: 70, name: 'SV 1' };
  const s2 = { x: 310, y: 70, name: 'SV 2' };
  const s3 = { x: 200, y: 240, name: 'SV 3' };

  // Receiver position (intersection point)
  const rx = 200;
  const ry = 135;

  const d1 = Math.hypot(rx - s1.x, ry - s1.y);
  const d2 = Math.hypot(rx - s2.x, ry - s2.y);
  const d3 = Math.hypot(rx - s3.x, ry - s3.y);

  return (
    <div className="my-6 rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-100 pb-3 mb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
            Interactive System • Section 7.12
          </span>
          <h4 className="text-sm font-bold text-slate-800 mt-1">
            Global Positioning System (GPS): Trilateration Principle
          </h4>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-full max-w-[400px] h-[300px] bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 400 300" className="w-full h-full select-none">
            {/* Range spheres / circles */}
            <circle cx={s1.x} cy={s1.y} r={d1} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" />
            <circle cx={s2.x} cy={s2.y} r={d2} fill="none" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" />
            <circle cx={s3.x} cy={s3.y} r={d3} fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" />

            {/* Ranging signal pulse */}
            <circle cx={s1.x} cy={s1.y} r={(d1 * pulse) / 100} fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.4" />
            <circle cx={s2.x} cy={s2.y} r={(d2 * pulse) / 100} fill="none" stroke="#a855f7" strokeWidth="1" opacity="0.4" />
            <circle cx={s3.x} cy={s3.y} r={(d3 * pulse) / 100} fill="none" stroke="#10b981" strokeWidth="1" opacity="0.4" />

            {/* Satellite 1 */}
            <circle cx={s1.x} cy={s1.y} r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
            <text x={s1.x - 12} y={s1.y - 12} fill="#38bdf8" fontSize="10" fontWeight="bold">Sat 1</text>

            {/* Satellite 2 */}
            <circle cx={s2.x} cy={s2.y} r="7" fill="#9333ea" stroke="#ffffff" strokeWidth="1.5" />
            <text x={s2.x - 12} y={s2.y - 12} fill="#c084fc" fontSize="10" fontWeight="bold">Sat 2</text>

            {/* Satellite 3 */}
            <circle cx={s3.x} cy={s3.y} r="7" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
            <text x={s3.x - 12} y={s3.y + 20} fill="#34d399" fontSize="10" fontWeight="bold">Sat 3</text>

            {/* Receiver at intersection */}
            <circle cx={rx} cy={ry} r="6" fill="#f43f5e" stroke="#ffffff" strokeWidth="2" />
            <text x={rx + 10} y={ry + 4} fill="#f43f5e" fontSize="11" fontWeight="bold">
              Receiver (x, y, z)
            </text>
          </svg>
        </div>

        <div className="flex-1 w-full space-y-3 text-xs text-slate-700">
          <div className="font-semibold text-slate-900">How GPS Pinpoints Position:</div>
          <p className="leading-relaxed">
            Each GPS satellite broadcasts its precise orbital position and atomic clock timestamp (<MathRenderer inline math="t_{\text{sent}}" />).
          </p>
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block text-[11px]">Pseudorange Measurement:</span>
            <span className="font-bold text-sky-800 font-mono">Distance = c × Δt = c × (t_received - t_sent)</span>
          </div>
          <p className="leading-relaxed">
            • <strong>1 Satellite:</strong> Places user anywhere on a sphere.
            <br />
            • <strong>2 Satellites:</strong> Intersection of 2 spheres gives a circular ring.
            <br />
            • <strong>3 Satellites:</strong> Intersection of 3 spheres gives 2 points (one of which is on Earth).
            <br />
            • <strong>4th Satellite:</strong> Required to eliminate receiver clock bias (<MathRenderer inline math="\Delta t_{\text{clock}}" />).
          </p>
        </div>
      </div>
    </div>
  );
}

/* ========================================================================= */
/* 6. STATIC SVG DIAGRAMS FOR CHAPTER 7 (TEXTBOOK FIGURE CORRESPONDENCE)     */
/* ========================================================================= */

// Fig 7.1: Newton's Law of Universal Gravitation
export function Fig71GravitationalForceSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 340 140" className="w-full max-w-[340px] h-auto select-none">
        <defs>
          <marker id="arr-m1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
          </marker>
          <marker id="arr-m2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
          </marker>
        </defs>

        {/* Center line */}
        <line x1="70" y1="70" x2="270" y2="70" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />

        {/* Mass 1 */}
        <circle cx="70" cy="70" r="26" fill="#0284c7" />
        <text x="70" y="74" fontSize="11" fontWeight="bold" fill="#ffffff" textAnchor="middle">m₁</text>

        {/* Force F1 on m1 */}
        <line x1="96" y1="70" x2="140" y2="70" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arr-m1)" />
        <text x="110" y="60" fontSize="11" fontWeight="bold" fill="#0284c7">F</text>

        {/* Mass 2 */}
        <circle cx="270" cy="70" r="32" fill="#0369a1" />
        <text x="270" y="74" fontSize="11" fontWeight="bold" fill="#ffffff" textAnchor="middle">m₂</text>

        {/* Force F2 on m2 */}
        <line x1="238" y1="70" x2="194" y2="70" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arr-m2)" />
        <text x="210" y="60" fontSize="11" fontWeight="bold" fill="#0284c7">F</text>

        {/* Distance dimension */}
        <line x1="70" y1="115" x2="270" y2="115" stroke="#475569" strokeWidth="1" />
        <line x1="70" y1="108" x2="70" y2="122" stroke="#475569" strokeWidth="1" />
        <line x1="270" y1="108" x2="270" y2="122" stroke="#475569" strokeWidth="1" />
        <text x="170" y="110" fontSize="11" fontWeight="bold" fill="#475569" textAnchor="middle">r</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 7.1: Newton&apos;s universal gravitational attraction: <MathRenderer inline math="F = G\frac{m_1 m_2}{r^2}" />.
      </span>
    </div>
  );
}

// Fig 7.4: Gravitational Field Lines
export function Fig74FieldLinesSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 360 180" className="w-full max-w-[360px] h-auto select-none">
        <defs>
          <marker id="arr-fl-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
          </marker>
        </defs>

        {/* Radial field around isolated sphere (left) */}
        <text x="90" y="25" fontSize="11" fontWeight="bold" fill="#334155" textAnchor="middle">
          Radial Field (Isolated Mass)
        </text>
        <circle cx="90" cy="100" r="22" fill="#0284c7" />
        <text x="90" y="104" fontSize="10" fill="#ffffff" textAnchor="middle" fontWeight="bold">M</text>

        {/* Inward arrows */}
        <line x1="90" y1="35" x2="90" y2="70" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arr-fl-g)" />
        <line x1="90" y1="165" x2="90" y2="130" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arr-fl-g)" />
        <line x1="25" y1="100" x2="60" y2="100" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arr-fl-g)" />
        <line x1="155" y1="100" x2="120" y2="100" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arr-fl-g)" />

        {/* Uniform field near Earth's surface (right) */}
        <text x="270" y="25" fontSize="11" fontWeight="bold" fill="#334155" textAnchor="middle">
          Uniform Field Near Surface
        </text>
        <line x1="200" y1="150" x2="340" y2="150" stroke="#475569" strokeWidth="3" />
        <text x="270" y="168" fontSize="10" fill="#475569" textAnchor="middle">Earth&apos;s Surface</text>

        <line x1="225" y1="50" x2="225" y2="135" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arr-fl-g)" />
        <line x1="270" y1="50" x2="270" y2="135" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arr-fl-g)" />
        <line x1="315" y1="50" x2="315" y2="135" stroke="#0284c7" strokeWidth="1.5" markerEnd="url(#arr-fl-g)" />
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 7.4: Gravitational field lines always terminate on mass and point towards the center of gravity.
      </span>
    </div>
  );
}

// Fig 7.5: Gravitational Potential and Field Graphs (Static Graph as instructed)
export function Fig75FieldPotentialGraphSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 380 220" className="w-full max-w-[380px] h-auto select-none">
        {/* Axes */}
        <line x1="50" y1="20" x2="50" y2="200" stroke="#64748b" strokeWidth="1.5" />
        <line x1="40" y1="110" x2="360" y2="110" stroke="#64748b" strokeWidth="1.5" />
        <text x="365" y="114" fontSize="11" fill="#475569">r</text>
        <text x="45" y="18" fontSize="11" fontWeight="bold" fill="#0284c7">I_g (Field)</text>
        <text x="45" y="210" fontSize="11" fontWeight="bold" fill="#e11d48">V (Potential)</text>

        {/* r = R surface line */}
        <line x1="120" y1="30" x2="120" y2="190" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
        <text x="115" y="125" fontSize="10" fill="#64748b">r = R</text>

        {/* Gravitational Field I_g = GM/r^2 (Positive quadrant) */}
        <path d="M 120 40 Q 160 85 340 104" fill="none" stroke="#0284c7" strokeWidth="2.5" />
        <text x="230" y="75" fontSize="11" fontWeight="bold" fill="#0284c7">I_g ∝ 1/r²</text>

        {/* Gravitational Potential V = -GM/r (Negative quadrant) */}
        <path d="M 120 180 Q 170 145 340 115" fill="none" stroke="#e11d48" strokeWidth="2.5" />
        <text x="230" y="160" fontSize="11" fontWeight="bold" fill="#e11d48">V ∝ -1/r</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 7.5: Gravitational Field Intensity (<MathRenderer inline math="I_g \propto 1/r^2" />) and Gravitational Potential (<MathRenderer inline math="V \propto -1/r" />) as a function of radial distance <MathRenderer inline math="r \ge R" />.
      </span>
    </div>
  );
}

// Fig 7.9: Variation of g with Depth (Earth Sphere with Internal Core)
export function Fig79DepthVariationSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 320 220" className="w-full max-w-[320px] h-auto select-none">
        {/* Outer Earth radius R */}
        <circle cx="160" cy="110" r="90" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="160" y="15" fontSize="11" fontWeight="bold" fill="#0369a1" textAnchor="middle">
          Earth Surface (r = R)
        </text>

        {/* Inner concentric sphere of radius r = R - d */}
        <circle cx="160" cy="110" r="55" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="4,4" />
        <circle cx="160" cy="110" r="4" fill="#0369a1" />
        <text x="145" y="114" fontSize="11" fontWeight="bold" fill="#0369a1">O</text>

        {/* Point P at depth d */}
        <circle cx="160" cy="55" r="5" fill="#f43f5e" />
        <text x="170" y="58" fontSize="11" fontWeight="bold" fill="#f43f5e">P (Depth d)</text>

        {/* Dimension d */}
        <line x1="160" y1="20" x2="160" y2="55" stroke="#f43f5e" strokeWidth="2" />
        <text x="148" y="40" fontSize="11" fontWeight="bold" fill="#f43f5e">d</text>

        {/* Dimension R - d */}
        <line x1="160" y1="55" x2="160" y2="110" stroke="#0284c7" strokeWidth="1.5" />
        <text x="165" y="85" fontSize="10" fill="#0284c7">R - d</text>

        <text x="160" y="180" fontSize="10" fill="#475569" textAnchor="middle">
          Only inner mass M&apos; attracts P; spherical shell mass has net zero field.
        </text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 7.9: At depth <MathRenderer inline math="d" />, the effective attracting mass is reduced, giving <MathRenderer inline math="g' = g\left(1 - \frac{d}{R}\right)" />.
      </span>
    </div>
  );
}

// Fig 7.10: Complete Variation of g with Distance from Center (Static Graph as instructed)
export function Fig710DepthGraphSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 360 200" className="w-full max-w-[360px] h-auto select-none">
        {/* Axes */}
        <line x1="50" y1="20" x2="50" y2="170" stroke="#64748b" strokeWidth="1.5" />
        <line x1="45" y1="170" x2="340" y2="170" stroke="#64748b" strokeWidth="1.5" />
        <text x="345" y="174" fontSize="11" fill="#475569">r</text>
        <text x="45" y="16" fontSize="11" fontWeight="bold" fill="#0284c7">g</text>
        <text x="35" y="180" fontSize="10" fill="#64748b">O</text>

        {/* Surface mark r = R */}
        <line x1="160" y1="40" x2="160" y2="170" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
        <text x="155" y="185" fontSize="10" fontWeight="bold" fill="#475569">r = R</text>
        <text x="18" y="45" fontSize="10" fontWeight="bold" fill="#0284c7">g_max</text>
        <line x1="45" y1="40" x2="160" y2="40" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />

        {/* Inside: linear variation g proportional to r */}
        <line x1="50" y1="170" x2="160" y2="40" stroke="#0284c7" strokeWidth="3" />
        <text x="80" y="95" fontSize="11" fontWeight="bold" fill="#0284c7">g ∝ r (Inside)</text>

        {/* Outside: inverse square g proportional to 1/r^2 */}
        <path d="M 160 40 Q 210 110 320 155" fill="none" stroke="#e11d48" strokeWidth="3" />
        <text x="220" y="90" fontSize="11" fontWeight="bold" fill="#e11d48">g ∝ 1/r² (Outside)</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 7.10: Variation of acceleration due to gravity from center of Earth (<MathRenderer inline math="g=0" />) to surface (<MathRenderer inline math="g=g_{\max}" />) and to infinity (<MathRenderer inline math="g \to 0" />).
      </span>
    </div>
  );
}

// Fig 7.19: Orbital Energy Curves (Kinetic, Potential, Total Energy vs r) (Static Graph as instructed)
export function Fig719EnergyCurvesGraphSVG() {
  return (
    <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center">
      <svg viewBox="0 0 380 220" className="w-full max-w-[380px] h-auto select-none">
        {/* Axes */}
        <line x1="50" y1="15" x2="50" y2="205" stroke="#64748b" strokeWidth="1.5" />
        <line x1="40" y1="110" x2="360" y2="110" stroke="#64748b" strokeWidth="1.5" />
        <text x="365" y="114" fontSize="11" fill="#475569">r</text>
        <text x="25" y="20" fontSize="11" fontWeight="bold" fill="#0284c7">+E</text>
        <text x="25" y="205" fontSize="11" fontWeight="bold" fill="#e11d48">-E</text>

        {/* Kinetic energy K = +GMm/(2r) */}
        <path d="M 80 50 Q 150 90 340 104" fill="none" stroke="#10b981" strokeWidth="2.5" />
        <text x="200" y="75" fontSize="11" fontWeight="bold" fill="#10b981">K = +GMm/(2r)</text>

        {/* Total energy E = -GMm/(2r) */}
        <path d="M 80 170 Q 150 130 340 116" fill="none" stroke="#0284c7" strokeWidth="2.5" />
        <text x="200" y="145" fontSize="11" fontWeight="bold" fill="#0284c7">E = -GMm/(2r)</text>

        {/* Potential energy U = -GMm/r */}
        <path d="M 80 195 Q 150 150 340 122" fill="none" stroke="#e11d48" strokeWidth="2.5" />
        <text x="200" y="180" fontSize="11" fontWeight="bold" fill="#e11d48">U = -GMm/r</text>
      </svg>
      <span className="text-xs text-slate-500 mt-2 font-medium">
        Fig 7.19: Satellite energy relationship: <MathRenderer inline math="E = \frac{U}{2} = -K" />. Total energy <MathRenderer inline math="E < 0" /> confirms the satellite is in a bound orbit.
      </span>
    </div>
  );
}
