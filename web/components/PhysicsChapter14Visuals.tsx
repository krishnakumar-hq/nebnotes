'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Info, Compass, Eye, Play, Pause } from 'lucide-react';

/**
 * Interactive Spherical Mirror Ray Optics Animation
 * Real-time dynamic ray tracer for Concave and Convex spherical mirrors,
 * illustrating focal points, center of curvature, principal rays, and image formation.
 */
export function SphericalMirrorRayOpticsAnimation() {
  const [mirrorType, setMirrorType] = useState<'concave' | 'convex'>('concave');
  const [objectDistance, setObjectDistance] = useState<number>(35);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isAnimating) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth continuous sweep between 15 cm and 55 cm
      const u = 35 + 20 * Math.sin(timeRef.current * 0.7);
      setObjectDistance(Math.round(u * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isAnimating]); // 10 to 60 units
  const [objectHeight, setObjectHeight] = useState<number>(20); // 10 to 30 units

  // Fixed focal length in simulation units
  const focalLength = 20; // f = 20
  const centerOfCurvature = 40; // R = 2f = 40

  // Mirror formula: 1/f = 1/u + 1/v
  // For concave: f is at -20 (left of pole at x=280)
  // For convex: f is at +20 (right of pole at x=280)
  const poleX = 280;
  const axisY = 140;

  let imageDistance = 0;
  let imageHeight = 0;
  let isVirtual = false;
  let isInfinity = false;

  if (mirrorType === 'concave') {
    if (Math.abs(objectDistance - focalLength) < 0.1) {
      isInfinity = true;
    } else {
      // 1/v = 1/f - 1/u (with real-is-positive: f = 20, u = objectDistance)
      const invV = 1 / focalLength - 1 / objectDistance;
      imageDistance = 1 / invV;
      // m = -v/u
      const m = -imageDistance / objectDistance;
      imageHeight = objectHeight * m;
      isVirtual = imageDistance < 0;
    }
  } else {
    // Convex mirror: f = -20 (or +20 behind mirror)
    // 1/v = 1/(-f) - 1/u => v = (f * u) / (f + u) behind mirror
    imageDistance = -(focalLength * objectDistance) / (focalLength + objectDistance);
    const m = -imageDistance / objectDistance;
    imageHeight = objectHeight * m;
    isVirtual = true;
  }

  const objX = poleX - objectDistance * 3.5;
  const objTopY = axisY - objectHeight * 2;

  const imgX = isInfinity ? 0 : poleX - imageDistance * 3.5;
  const imgTopY = isInfinity ? 0 : axisY - imageHeight * 2;

  const focusX = mirrorType === 'concave' ? poleX - focalLength * 3.5 : poleX + focalLength * 3.5;
  const centerOfCurvX =
    mirrorType === 'concave' ? poleX - centerOfCurvature * 3.5 : poleX + centerOfCurvature * 3.5;

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Interactive Ray Optics Simulation
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Spherical Mirror Ray Tracing & Image Formation
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-sky-200 bg-white p-0.5 shadow-2xs">
            <button
              onClick={() => setMirrorType('concave')}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                mirrorType === 'concave'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-sky-700'
              }`}
            >
              Concave
            </button>
            <button
              onClick={() => setMirrorType('convex')}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                mirrorType === 'convex'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-sky-700'
              }`}
            >
              Convex
            </button>
          </div>
          <button
            onClick={() => setIsAnimating(!isAnimating)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isAnimating ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isAnimating ? 'Pause Motion' : 'Play Motion'}
          </button>
          <button
            onClick={() => {
              setObjectDistance(35);
              setObjectHeight(20);
              setIsAnimating(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* SVG Optical Bench */}
        <div className="lg:col-span-3 flex flex-col items-center">
          <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-inner">
            <svg
              viewBox="0 0 560 280"
              className="w-full h-auto block"
              aria-label="Spherical mirror ray tracing bench"
            >
              {/* Grid lines */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="560" height="280" fill="url(#grid)" />

              {/* Principal Axis */}
              <line x1="20" y1={axisY} x2="540" y2={axisY} stroke="#64748b" strokeWidth="1.5" />
              <text x="545" y={axisY + 4} fontSize="10" fill="#94a3b8">Axis</text>

              {/* Mirror Profile */}
              {mirrorType === 'concave' ? (
                <>
                  {/* Concave Mirror Arc */}
                  <path
                    d="M 270,30 Q 285,140 270,250"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="4"
                  />
                  {/* Silvered backing lines */}
                  {Array.from({ length: 11 }).map((_, i) => (
                    <line
                      key={i}
                      x1={270 + Math.sin((i / 10) * Math.PI) * 15 + 2}
                      y1={35 + i * 21}
                      x2={270 + Math.sin((i / 10) * Math.PI) * 15 + 8}
                      y2={30 + i * 21}
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                  ))}
                </>
              ) : (
                <>
                  {/* Convex Mirror Arc */}
                  <path
                    d="M 290,30 Q 275,140 290,250"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="4"
                  />
                  {/* Silvered backing lines */}
                  {Array.from({ length: 11 }).map((_, i) => (
                    <line
                      key={i}
                      x1={290 - Math.sin((i / 10) * Math.PI) * 15 - 2}
                      y1={35 + i * 21}
                      x2={290 - Math.sin((i / 10) * Math.PI) * 15 - 8}
                      y2={30 + i * 21}
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                  ))}
                </>
              )}

              {/* Pole P Marker */}
              <circle cx={poleX} cy={axisY} r="3" fill="#f8fafc" />
              <text x={poleX - 10} y={axisY + 16} fontSize="11" fontWeight="bold" fill="#f8fafc">
                P
              </text>

              {/* Principal Focus F Marker */}
              <circle cx={focusX} cy={axisY} r="3.5" fill="#facc15" />
              <text x={focusX - 4} y={axisY + 16} fontSize="11" fontWeight="bold" fill="#facc15">
                F
              </text>

              {/* Center of Curvature C Marker */}
              <circle cx={centerOfCurvX} cy={axisY} r="3.5" fill="#38bdf8" />
              <text x={centerOfCurvX - 4} y={axisY + 16} fontSize="11" fontWeight="bold" fill="#38bdf8">
                C
              </text>

              {/* Object Arrow (Green) */}
              <line
                x1={objX}
                y1={axisY}
                x2={objX}
                y2={objTopY}
                stroke="#4ade80"
                strokeWidth="3.5"
              />
              <polygon
                points={`${objX},${objTopY - 4} ${objX - 5},${objTopY + 5} ${objX + 5},${objTopY + 5}`}
                fill="#4ade80"
              />
              <text x={objX - 14} y={objTopY - 8} fontSize="11" fontWeight="bold" fill="#4ade80">
                Object
              </text>

              {/* Rays for Concave Mirror */}
              {mirrorType === 'concave' && !isInfinity && (
                <>
                  {/* Ray 1: Parallel to axis, reflects through Focus F */}
                  <line x1={objX} y1={objTopY} x2={280} y2={objTopY} stroke="#f87171" strokeWidth="1.8" />
                  <line x1={280} y1={objTopY} x2={isVirtual ? 40 : imgX} y2={isVirtual ? axisY + (axisY - objTopY) : imgTopY} stroke="#f87171" strokeWidth="1.8" />
                  {isVirtual && (
                    <line x1={280} y1={objTopY} x2={imgX} y2={imgTopY} stroke="#f87171" strokeWidth="1.5" strokeDasharray="3,3" />
                  )}

                  {/* Ray 2: Directed towards Pole P, reflects symmetrically */}
                  <line x1={objX} y1={objTopY} x2={poleX} y2={axisY} stroke="#38bdf8" strokeWidth="1.8" />
                  <line x1={poleX} y1={axisY} x2={isVirtual ? 40 : imgX} y2={isVirtual ? axisY + (axisY - objTopY) * 2 : imgTopY} stroke="#38bdf8" strokeWidth="1.8" />
                  {isVirtual && (
                    <line x1={poleX} y1={axisY} x2={imgX} y2={imgTopY} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" />
                  )}
                </>
              )}

              {/* Rays for Convex Mirror */}
              {mirrorType === 'convex' && (
                <>
                  {/* Ray 1: Parallel to axis, reflects diverging from virtual focus F */}
                  <line x1={objX} y1={objTopY} x2={280} y2={objTopY} stroke="#f87171" strokeWidth="1.8" />
                  <line x1={280} y1={objTopY} x2={100} y2={objTopY - 70} stroke="#f87171" strokeWidth="1.8" />
                  <line x1={280} y1={objTopY} x2={focusX} y2={axisY} stroke="#f87171" strokeWidth="1.5" strokeDasharray="3,3" />

                  {/* Ray 2: Striking Pole P, reflecting symmetrically */}
                  <line x1={objX} y1={objTopY} x2={poleX} y2={axisY} stroke="#38bdf8" strokeWidth="1.8" />
                  <line x1={poleX} y1={axisY} x2={100} y2={axisY + (axisY - objTopY) * 1.5} stroke="#38bdf8" strokeWidth="1.8" />
                  <line x1={poleX} y1={axisY} x2={imgX} y2={imgTopY} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" />
                </>
              )}

              {/* Image Arrow */}
              {!isInfinity && (
                <>
                  <line
                    x1={imgX}
                    y1={axisY}
                    x2={imgX}
                    y2={imgTopY}
                    stroke={isVirtual ? '#a855f7' : '#f97316'}
                    strokeWidth="3.5"
                    strokeDasharray={isVirtual ? '4,3' : 'none'}
                  />
                  <polygon
                    points={
                      imgTopY < axisY
                        ? `${imgX},${imgTopY - 4} ${imgX - 5},${imgTopY + 5} ${imgX + 5},${imgTopY + 5}`
                        : `${imgX},${imgTopY + 4} ${imgX - 5},${imgTopY - 5} ${imgX + 5},${imgTopY - 5}`
                    }
                    fill={isVirtual ? '#a855f7' : '#f97316'}
                  />
                  <text
                    x={imgX - 14}
                    y={imgTopY < axisY ? imgTopY - 8 : imgTopY + 16}
                    fontSize="11"
                    fontWeight="bold"
                    fill={isVirtual ? '#a855f7' : '#f97316'}
                  >
                    Image ({isVirtual ? 'Virtual' : 'Real'})
                  </text>
                </>
              )}
            </svg>
          </div>
          <p className="mt-2 text-center text-xs text-slate-500">
            Interactive paraxial ray tracing: Parallel ray reflects through focus F; central ray reflects through center of curvature C.
          </p>
        </div>

        {/* Optical Controls & Readout */}
        <div className="space-y-4">
          <div className="rounded-xl border border-sky-100 bg-white p-3.5 shadow-2xs space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Object Distance (u):</span>
                <span className="text-sky-700 font-mono font-bold">{objectDistance} cm</span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                step="1"
                value={objectDistance}
                onChange={(e) => setObjectDistance(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>10 cm (&lt; F)</span>
                <span>20 cm (F)</span>
                <span>40 cm (2F)</span>
                <span>60 cm</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Object Height (h_o):</span>
                <span className="text-sky-700 font-mono font-bold">{objectHeight} cm</span>
              </div>
              <input
                type="range"
                min="10"
                max="30"
                step="2"
                value={objectHeight}
                onChange={(e) => setObjectHeight(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Optical Properties Readout */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-3.5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
              <Eye className="h-4 w-4 text-sky-600" />
              <span>Calculated Image Properties</span>
            </div>

            {isInfinity ? (
              <p className="text-sm font-bold text-amber-700">
                Image formed at Infinity (Parallel Reflected Beam)
              </p>
            ) : (
              <div className="space-y-1.5 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-500">Image Distance (v):</span>
                  <span className="font-mono font-bold text-slate-900">
                    {Math.abs(imageDistance).toFixed(1)} cm ({isVirtual ? 'behind' : 'in front'})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Magnification (m):</span>
                  <span className="font-mono font-bold text-slate-900">
                    {Math.abs(imageHeight / objectHeight).toFixed(2)}x
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Nature:</span>
                  <span
                    className={`font-semibold ${
                      isVirtual ? 'text-purple-700' : 'text-emerald-700'
                    }`}
                  >
                    {isVirtual ? 'Virtual & Erect' : 'Real & Inverted'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3 text-xs text-slate-600 border border-slate-100">
        <Info className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
        <p>
          <strong>Mirror Rule:</strong> For a concave mirror, moving the object inside the focal point (u &lt; f) transitions the image from real/inverted to magnified/virtual. A convex mirror produces virtual, diminished images for all real object locations.
        </p>
      </div>
    </div>
  );
}

/**
 * Diagram for Question 24: 4m Pole laid along Principal Axis of Convex Mirror
 */
export function PoleConvexMirrorExerciseSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Exercise 24 Diagram
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Axial 4 m Pole in Front of Convex Mirror (f = 1 m)
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 480 200"
          className="w-full max-w-md h-auto"
          aria-label="Diagram showing a 4m pole along the axis of a convex mirror"
        >
          {/* Axis */}
          <line x1="20" y1="100" x2="460" y2="100" stroke="#64748b" strokeWidth="1.5" />

          {/* Convex Mirror at x = 320 */}
          <path d="M 320,30 Q 305,100 320,170" fill="none" stroke="#0284c7" strokeWidth="3.5" />
          <line x1="318" y1="35" x2="324" y2="30" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="312" y1="65" x2="318" y2="60" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="309" y1="100" x2="315" y2="95" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="312" y1="135" x2="318" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="318" y1="165" x2="324" y2="160" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Pole marker P */}
          <circle cx="310" cy="100" r="3" fill="#0f172a" />
          <text x="312" y="118" fontSize="11" fontWeight="bold" fill="#0f172a">P</text>

          {/* Pole Object AB: from x = 60 to x = 220 */}
          {/* End B (near): x = 220 (2m from mirror) */}
          {/* End A (far): x = 60 (6m from mirror) */}
          <rect x="60" y="94" width="160" height="12" rx="3" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
          <circle cx="60" cy="100" r="3.5" fill="#0369a1" />
          <circle cx="220" cy="100" r="3.5" fill="#0369a1" />
          <text x="55" y="85" fontSize="11" fontWeight="bold" fill="#0369a1">A (Far End)</text>
          <text x="205" y="85" fontSize="11" fontWeight="bold" fill="#0369a1">B (Near End)</text>

          {/* Dimensions */}
          <line x1="60" y1="125" x2="220" y2="125" stroke="#0284c7" strokeWidth="1.5" />
          <text x="120" y="140" fontSize="11" fontWeight="bold" fill="#0284c7">Length = 4 m</text>

          <line x1="220" y1="150" x2="310" y2="150" stroke="#64748b" strokeWidth="1.5" />
          <text x="250" y="165" fontSize="10" fontWeight="bold" fill="#475569">2 m</text>

          {/* Virtual Image inside mirror (x = 350 to 365) */}
          <rect x="345" y="96" width="15" height="8" rx="2" fill="#a855f7" stroke="#7e22ce" strokeWidth="1" strokeDasharray="2,2" />
          <text x="335" y="85" fontSize="10" fontWeight="bold" fill="#7e22ce">Image B&apos;A&apos;</text>
          <text x="330" y="125" fontSize="9" fontWeight="bold" fill="#7e22ce">L = 19 cm</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-100">
            <strong className="text-sky-900 block mb-1">Image of Near End B:</strong>
            <p className="font-mono text-slate-800">u_B = -2 m, f = +1 m</p>
            <p className="font-mono text-sky-800">v_B = 2/3 m ≈ 66.7 cm</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
            <strong className="text-slate-800 block mb-1">Image of Far End A:</strong>
            <p className="font-mono text-slate-700">u_A = -6 m, f = +1 m</p>
            <p className="font-mono text-slate-800">v_A = 6/7 m ≈ 85.7 cm</p>
          </div>
          <div className="rounded-lg bg-emerald-50 p-2.5 border border-emerald-100">
            <strong className="text-emerald-900 block mb-0.5">Calculated Image Length:</strong>
            <p className="font-mono font-bold text-emerald-800">Δv = 6/7 - 2/3 = 4/21 m ≈ 19 cm</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Diagram showing a plane mirror forming a real image from a convergent incident beam
 */
export function PlaneMirrorRealImageRayDiagramSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Optical Principle
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Plane Mirror Forming a Real Image from a Convergent Beam
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 460 200"
          className="w-full max-w-md h-auto"
          aria-label="Ray diagram of convergent beam reflected by plane mirror"
        >
          {/* Plane Mirror at x = 240 */}
          <line x1="240" y1="20" x2="240" y2="180" stroke="#0284c7" strokeWidth="4" />
          {/* Silvered backing lines */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1="240"
              y1={30 + i * 18}
              x2="248"
              y2={24 + i * 18}
              stroke="#64748b"
              strokeWidth="1.5"
            />
          ))}

          {/* Normal line */}
          <line x1="60" y1="100" x2="420" y2="100" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />

          {/* Incident convergent rays targeting virtual object O at (380, 100) */}
          <line x1="60" y1="40" x2="240" y2="70" stroke="#dc2626" strokeWidth="2" />
          <polygon points="150,55 140,50 142,60" fill="#dc2626" />

          <line x1="60" y1="160" x2="240" y2="130" stroke="#dc2626" strokeWidth="2" />
          <polygon points="150,145 142,140 140,150" fill="#dc2626" />

          {/* Unreflected dashed rays continuing to virtual object O */}
          <line x1="240" y1="70" x2="380" y2="100" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3,3" />
          <line x1="240" y1="130" x2="380" y2="100" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3,3" />
          <circle cx="380" cy="100" r="4" fill="#a855f7" />
          <text x="365" y="125" fontSize="11" fontWeight="bold" fill="#a855f7">Virtual Object (O)</text>

          {/* Reflected converging rays meeting at real image I at (100, 100) */}
          <line x1="240" y1="70" x2="100" y2="100" stroke="#16a34a" strokeWidth="2" />
          <polygon points="170,85 180,82 178,92" fill="#16a34a" />

          <line x1="240" y1="130" x2="100" y2="100" stroke="#16a34a" strokeWidth="2" />
          <polygon points="170,115 178,108 180,118" fill="#16a34a" />

          <circle cx="100" cy="100" r="4" fill="#16a34a" />
          <text x="80" y="125" fontSize="11" fontWeight="bold" fill="#16a34a">Real Image (I)</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-emerald-50 p-2.5 border border-emerald-100">
            <strong className="text-emerald-900 block mb-1">Key Optical Insight:</strong>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              When incident light rays converge before reflection, the plane mirror redirects them to a real point of convergence in front of the mirror, producing a true real image that can be captured on a screen.
            </p>
          </div>
          <p className="text-[11px] text-slate-500 italic">
            Applies to NEB MCQ 4 and Exercise Question 15(c).
          </p>
        </div>
      </div>
    </div>
  );
}
