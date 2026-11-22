'use client';

import { MathRenderer } from './MathRenderer';
import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Info, Compass, ShieldAlert, Sparkles, Play, Pause } from 'lucide-react';

interface MediumOption {
  name: string;
  n: number;
  color: string;
}

const MEDIA: MediumOption[] = [
  { name: 'Air', n: 1.0, color: '#f8fafc' },
  { name: 'Water', n: 1.33, color: '#e0f2fe' },
  { name: 'Crown Glass', n: 1.5, color: '#bae6fd' },
  { name: 'Diamond', n: 2.42, color: '#7dd3fc' },
];

/**
 * Interactive Snell's Law & Total Internal Reflection Simulation
 * Allows adjusting Medium 1, Medium 2, and angle of incidence (i).
 * Demonstrates refraction, partial reflection, critical angle, and TIR.
 */
export function RefractionAndSnellsLawAnimation() {
  const [medium1Idx, setMedium1Idx] = useState<number>(2); // Glass (1.5)
  const [medium2Idx, setMedium2Idx] = useState<number>(0); // Air (1.0)
  const [angleIncidence, setAngleIncidence] = useState<number>(30); // 0 to 80 deg
  const [isSweeping, setIsSweeping] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isSweeping) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth continuous sweep between 10 deg and 70 deg crossing critical angle
      const angle = 40 + 30 * Math.sin(timeRef.current * 0.7);
      setAngleIncidence(Math.round(angle * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isSweeping]);

  const m1 = MEDIA[medium1Idx];
  const m2 = MEDIA[medium2Idx];

  const iRad = (angleIncidence * Math.PI) / 180;
  // n1 * sin(i) = n2 * sin(r) => sin(r) = (n1 / n2) * sin(i)
  const sinR = (m1.n / m2.n) * Math.sin(iRad);
  const isTIR = sinR > 1.0;

  let angleRefractionDeg = 0;
  if (!isTIR) {
    angleRefractionDeg = (Math.asin(sinR) * 180) / Math.PI;
  }

  // Critical angle if m1.n > m2.n
  let criticalAngleDeg: number | null = null;
  if (m1.n > m2.n) {
    criticalAngleDeg = (Math.asin(m2.n / m1.n) * 180) / Math.PI;
  }

  // Visual coordinates
  const centerX = 240;
  const centerY = 140;
  const rayLength = 120;

  // Incident ray (coming from top medium1 towards center)
  // angle measured from normal (vertical line pointing up at x=centerX)
  const incX = centerX - rayLength * Math.sin(iRad);
  const incY = centerY - rayLength * Math.cos(iRad);

  // Reflected ray (always present in medium 1)
  const reflX = centerX + rayLength * Math.sin(iRad);
  const reflY = centerY - rayLength * Math.cos(iRad);

  // Refracted ray (in medium 2 pointing down)
  const rRad = (angleRefractionDeg * Math.PI) / 180;
  const refrX = centerX + rayLength * Math.sin(rRad);
  const refrY = centerY + rayLength * Math.cos(rRad);

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Interactive Snell\\&apos;s Law & TIR Engine
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Refraction, Critical Angle, and Total Internal Reflection
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSweeping(!isSweeping)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isSweeping ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isSweeping ? 'Pause Sweep' : 'Play Sweep'}
          </button>
          <button
            onClick={() => {
              setMedium1Idx(2);
              setMedium2Idx(0);
              setAngleIncidence(30);
              setIsSweeping(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ray Diagram Canvas */}
        <div className="lg:col-span-2 flex flex-col items-center">
          <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-inner">
            <svg
              viewBox="0 0 480 280"
              className="w-full h-auto block"
              aria-label="Refraction and total internal reflection ray diagram"
            >
              {/* Upper Medium 1 */}
              <rect x="0" y="0" width="480" height="140" fill={m1.color} fillOpacity="0.4" />
              <text x="20" y="30" fontSize="12" fontWeight="bold" fill="#0369a1">
                Medium 1: {m1.name} (n₁ = {m1.n})
              </text>

              {/* Lower Medium 2 */}
              <rect x="0" y="140" width="480" height="140" fill={m2.color} fillOpacity="0.7" />
              <text x="20" y="260" fontSize="12" fontWeight="bold" fill="#0369a1">
                Medium 2: {m2.name} (n₂ = {m2.n})
              </text>

              {/* Interface Boundary */}
              <line x1="0" y1="140" x2="480" y2="140" stroke="#0284c7" strokeWidth="2.5" />

              {/* Normal Line (Vertical) */}
              <line x1={centerX} y1="20" x2={centerX} y2="260" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,4" />
              <text x={centerX + 6} y="35" fontSize="10" fill="#64748b">Normal (N)</text>

              {/* Angle of incidence arc */}
              <path
                d={`M ${centerX} ${centerY - 35} A 35 35 0 0 0 ${centerX - 35 * Math.sin(iRad)} ${centerY - 35 * Math.cos(iRad)}`}
                fill="none"
                stroke="#0284c7"
                strokeWidth="1.5"
              />
              <text x={centerX - 24} y={centerY - 40} fontSize="11" fontWeight="bold" fill="#0284c7">
                i={angleIncidence}°
              </text>

              {/* Incident Ray (Red) */}
              <line x1={incX} y1={incY} x2={centerX} y2={centerY} stroke="#dc2626" strokeWidth="3" />
              <polygon
                points={`${centerX - 10 * Math.sin(iRad)},${centerY - 10 * Math.cos(iRad)} ${centerX - 20 * Math.sin(iRad) - 4},${centerY - 20 * Math.cos(iRad)} ${centerX - 20 * Math.sin(iRad) + 4},${centerY - 20 * Math.cos(iRad)}`}
                fill="#dc2626"
              />
              <text x={incX - 10} y={incY - 8} fontSize="11" fontWeight="bold" fill="#dc2626">
                Incident Ray
              </text>

              {/* Reflected Ray (Amber or Bright Red during TIR) */}
              <line
                x1={centerX}
                y1={centerY}
                x2={reflX}
                y2={reflY}
                stroke={isTIR ? '#dc2626' : '#f59e0b'}
                strokeWidth={isTIR ? 3 : 1.5}
                strokeDasharray={isTIR ? 'none' : '4,2'}
              />
              <text
                x={reflX + 5}
                y={reflY - 8}
                fontSize="10"
                fontWeight={isTIR ? 'bold' : 'normal'}
                fill={isTIR ? '#dc2626' : '#d97706'}
              >
                {isTIR ? '100% Total Internal Reflection' : 'Weak Reflected Ray'}
              </text>

              {/* Refracted Ray (Green) if not TIR */}
              {!isTIR && (
                <>
                  <line x1={centerX} y1={centerY} x2={refrX} y2={refrY} stroke="#16a34a" strokeWidth="3" />
                  <path
                    d={`M ${centerX} ${centerY + 35} A 35 35 0 0 0 ${centerX + 35 * Math.sin(rRad)} ${centerY + 35 * Math.cos(rRad)}`}
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="1.5"
                  />
                  <text x={centerX + 12} y={centerY + 50} fontSize="11" fontWeight="bold" fill="#16a34a">
                    r={angleRefractionDeg.toFixed(1)}°
                  </text>
                  <text x={refrX + 5} y={refrY + 12} fontSize="11" fontWeight="bold" fill="#16a34a">
                    Refracted Ray
                  </text>
                </>
              )}
            </svg>
          </div>
          <p className="mt-2 text-center text-xs text-slate-500">
            Light bends towards normal when n₂ &gt; n₁; bends away from normal when n₂ &lt; n₁. At i &gt; C, complete TIR occurs.
          </p>
        </div>

        {/* Controls & Gauges */}
        <div className="space-y-4">
          <div className="rounded-xl border border-sky-100 bg-white p-3.5 shadow-2xs space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Upper Medium 1 (Incident):
              </label>
              <select
                value={medium1Idx}
                onChange={(e) => setMedium1Idx(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs font-bold text-slate-800 focus:border-sky-500"
              >
                {MEDIA.map((m, idx) => (
                  <option key={m.name} value={idx}>
                    {m.name} (n = {m.n})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Lower Medium 2 (Refracting):
              </label>
              <select
                value={medium2Idx}
                onChange={(e) => setMedium2Idx(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs font-bold text-slate-800 focus:border-sky-500"
              >
                {MEDIA.map((m, idx) => (
                  <option key={m.name} value={idx}>
                    {m.name} (n = {m.n})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Angle of Incidence (i):</span>
                <span className="text-sky-700 font-mono font-bold">{angleIncidence}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="85"
                step="1"
                value={angleIncidence}
                onChange={(e) => setAngleIncidence(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0° (Normal)</span>
                {criticalAngleDeg && (
                  <span className="font-bold text-amber-600">
                    C = {criticalAngleDeg.toFixed(1)}°
                  </span>
                )}
                <span>85°</span>
              </div>
            </div>
          </div>

          {/* Optical Readout Badge */}
          <div
            className={`rounded-xl border p-3.5 space-y-2 ${
              isTIR
                ? 'border-rose-300 bg-rose-50/80 text-rose-950'
                : 'border-sky-200 bg-sky-50/80 text-sky-950'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold">
              {isTIR ? (
                <>
                  <ShieldAlert className="h-4 w-4 text-rose-600" />
                  <span>TOTAL INTERNAL REFLECTION (TIR)</span>
                </>
              ) : (
                <>
                  <Compass className="h-4 w-4 text-sky-600" />
                  <span>Refraction State</span>
                </>
              )}
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Refracted Angle (r):</span>
                <span className="font-mono font-bold">
                  {isTIR ? 'No Refraction (TIR)' : `${angleRefractionDeg.toFixed(2)}°`}
                </span>
              </div>
              {criticalAngleDeg !== null && (
                <div className="flex justify-between">
                  <span>Critical Angle (C):</span>
                  <span className="font-mono font-bold text-amber-700">
                    {criticalAngleDeg.toFixed(2)}°
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Speed Ratio (v₂ / v₁):</span>
                <span className="font-mono font-bold">
                  {(m1.n / m2.n).toFixed(2)}x
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3 text-xs text-slate-600 border border-slate-100">
        <Info className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
        <p>
          <strong>TIR Rule:</strong> Total Internal Reflection requires light to travel from a denser into a rarer medium (n₁ &gt; n₂) with an angle of incidence strictly greater than the critical angle (<MathRenderer inline content="i > C = \\arcsin(n_2/n_1)" />).
        </p>
      </div>
    </div>
  );
}

/**
 * Lateral Shift through a Glass Slab SVG
 * Illustrates the geometric derivation of d = t * sin(i - r) / cos r
 */
export function LateralShiftGlassSlabSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Theoretical Diagram
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Lateral Shift of a Light Ray Traversible Across a Parallel-Sided Glass Slab
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 460 250"
          className="w-full max-w-md h-auto"
          aria-label="Lateral displacement of light ray through parallel glass slab"
        >
          {/* Glass slab */}
          <rect x="60" y="70" width="340" height="110" fill="#bae6fd" fillOpacity="0.4" stroke="#0284c7" strokeWidth="2" />
          <text x="320" y="95" fontSize="11" fontWeight="bold" fill="#0369a1">Glass Slab (μ)</text>

          {/* Normal lines */}
          <line x1="140" y1="20" x2="140" y2="120" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />
          <line x1="210" y1="130" x2="210" y2="230" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />

          {/* Incident ray */}
          <line x1="80" y1="20" x2="140" y2="70" stroke="#dc2626" strokeWidth="2.5" />
          <polygon points="112,47 106,39 116,42" fill="#dc2626" />
          <text x="75" y="40" fontSize="11" fontWeight="bold" fill="#dc2626">Incident Ray</text>
          <text x="120" y="55" fontSize="11" fontWeight="bold" fill="#0f172a">i</text>

          {/* Refracted ray AB */}
          <line x1="140" y1="70" x2="210" y2="180" stroke="#0284c7" strokeWidth="2.5" />
          <text x="148" y="90" fontSize="10" fontWeight="bold" fill="#0284c7">r</text>
          <text x="130" y="65" fontSize="11" fontWeight="bold" fill="#0f172a">A</text>
          <text x="215" y="195" fontSize="11" fontWeight="bold" fill="#0f172a">B</text>

          {/* Emergent ray BC (parallel to incident) */}
          <line x1="210" y1="180" x2="270" y2="230" stroke="#16a34a" strokeWidth="2.5" />
          <polygon points="242,207 236,199 246,202" fill="#16a34a" />
          <text x="275" y="235" fontSize="11" fontWeight="bold" fill="#16a34a">Emergent Ray (e=i)</text>

          {/* Undeviated incident path continuation (dashed red) */}
          <line x1="140" y1="70" x2="332" y2="230" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4,3" />

          {/* Perpendicular lateral displacement d (line BD) */}
          {/* Slope of undeviated line: dx=60, dy=50 => angle = 39.8 deg */}
          <line x1="210" y1="180" x2="242" y2="155" stroke="#7e22ce" strokeWidth="2" />
          <text x="230" y="180" fontSize="11" fontWeight="bold" fill="#7e22ce">d</text>

          {/* Slab thickness t label */}
          <line x1="420" y1="70" x2="420" y2="180" stroke="#475569" strokeWidth="1.5" />
          <line x1="415" y1="70" x2="425" y2="70" stroke="#475569" strokeWidth="1.5" />
          <line x1="415" y1="180" x2="425" y2="180" stroke="#475569" strokeWidth="1.5" />
          <text x="430" y="130" fontSize="12" fontWeight="bold" fill="#475569">t</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-100">
            <strong className="text-sky-900 block mb-1">Governing Equation:</strong>
            <p className="font-mono font-bold text-sky-800">d = t · sin(i - r) / cos r</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 space-y-1">
            <span className="font-bold text-slate-800">Proportional Dependencies:</span>
            <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-600">
              <li>Directly proportional to plate thickness <MathRenderer inline content="t" />.</li>
              <li>Increases with angle of incidence <MathRenderer inline content="i" />.</li>
              <li>Higher refractive index <MathRenderer inline content="\mu" /> yields larger shift.</li>
              <li>Violet light undergoes greater shift than red (<MathRenderer inline content="d_v > d_r" />).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Real Depth and Apparent Depth SVG
 */
export function RealApparentDepthRefractionSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Optical Principle
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Apparent Elevation and Real vs Apparent Depth
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 460 250"
          className="w-full max-w-md h-auto"
          aria-label="Real depth and apparent depth diagram"
        >
          {/* Water container */}
          <rect x="80" y="100" width="300" height="130" fill="#bae6fd" fillOpacity="0.5" stroke="#0284c7" strokeWidth="2" />
          <text x="310" y="125" fontSize="11" fontWeight="bold" fill="#0369a1">Water (μ)</text>

          {/* Surface boundary */}
          <line x1="80" y1="100" x2="380" y2="100" stroke="#0284c7" strokeWidth="2" />

          {/* Normal ray OA (vertical) */}
          <line x1="200" y1="210" x2="200" y2="40" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx="200" cy="210" r="4" fill="#0f172a" />
          <text x="208" y="215" fontSize="11" fontWeight="bold" fill="#0f172a">O (Real Object)</text>
          <text x="185" y="115" fontSize="11" fontWeight="bold" fill="#0f172a">A</text>

          {/* Oblique ray OB */}
          <line x1="200" y1="210" x2="240" y2="100" stroke="#dc2626" strokeWidth="2" />
          <text x="245" y="115" fontSize="11" fontWeight="bold" fill="#0f172a">B</text>

          {/* Refracted ray into air bending away from normal */}
          <line x1="240" y1="100" x2="280" y2="30" stroke="#dc2626" strokeWidth="2" />

          {/* Backward extension of refracted ray to apparent image I */}
          <line x1="240" y1="100" x2="200" y2="155" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3,3" />
          <circle cx="200" cy="155" r="4" fill="#a855f7" />
          <text x="208" y="158" fontSize="11" fontWeight="bold" fill="#a855f7">I (Apparent Image)</text>

          {/* Observer's eye at top */}
          <ellipse cx="270" cy="35" rx="14" ry="7" fill="none" stroke="#334155" strokeWidth="1.5" />
          <circle cx="270" cy="35" r="3" fill="#334155" />
          <text x="290" y="40" fontSize="10" fill="#334155">Observer Eye</text>

          {/* Depth labels on left */}
          {/* Real depth h */}
          <line x1="60" y1="100" x2="60" y2="210" stroke="#0284c7" strokeWidth="1.5" />
          <line x1="55" y1="100" x2="65" y2="100" stroke="#0284c7" strokeWidth="1.5" />
          <line x1="55" y1="210" x2="65" y2="210" stroke="#0284c7" strokeWidth="1.5" />
          <text x="15" y="160" fontSize="11" fontWeight="bold" fill="#0284c7">Real: h</text>

          {/* Apparent shift s */}
          <line x1="165" y1="155" x2="165" y2="210" stroke="#a855f7" strokeWidth="1.5" />
          <text x="135" y="185" fontSize="11" fontWeight="bold" fill="#a855f7">Shift s</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-100">
            <strong className="text-sky-900 block mb-0.5">Refractive Index:</strong>
            <p className="font-mono font-bold text-sky-800">μ = Real Depth / Apparent Depth</p>
          </div>
          <div className="rounded-lg bg-purple-50 p-2.5 border border-purple-100">
            <strong className="text-purple-900 block mb-0.5">Apparent Elevation (Shift):</strong>
            <p className="font-mono text-purple-800">s = h · (1 - 1/μ)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Optical Fiber TIR Waveguide Mechanism SVG
 */
export function OpticalFiberTIRMechanismSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Waveguide Technology
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Optical Fiber Core-Cladding Total Internal Reflection
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 460 200"
          className="w-full max-w-md h-auto"
          aria-label="Optical fiber core cladding reflection schematic"
        >
          {/* Outer Cladding (Top and Bottom) */}
          <rect x="20" y="30" width="420" height="30" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="30" y="50" fontSize="11" fontWeight="bold" fill="#64748b">Cladding (n₂ = 1.50)</text>

          <rect x="20" y="140" width="420" height="30" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="30" y="160" fontSize="11" fontWeight="bold" fill="#64748b">Cladding (n₂ = 1.50)</text>

          {/* Central Core */}
          <rect x="20" y="60" width="420" height="80" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <text x="30" y="105" fontSize="12" fontWeight="bold" fill="#0369a1">Core (n₁ = 1.72)</text>

          {/* Zigzag TIR Light Path (Red) */}
          <polyline
            points="20,100 80,60 180,140 280,60 380,140 440,100"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.5"
          />

          {/* Arrows on light path */}
          <polygon points="50,80 43,84 46,74" fill="#dc2626" />
          <polygon points="130,100 126,92 136,96" fill="#dc2626" />
          <polygon points="230,100 224,104 226,94" fill="#dc2626" />
          <polygon points="330,100 326,92 336,96" fill="#dc2626" />

          {/* Normal at reflection point */}
          <line x1="180" y1="125" x2="180" y2="155" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="185" y="132" fontSize="10" fontWeight="bold" fill="#dc2626">i &gt; C (60.7°)</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-100">
            <strong className="text-sky-900 block mb-0.5">Critical Angle Condition:</strong>
            <p className="font-mono text-slate-800">sin C = n₂ / n₁ = 1.50 / 1.72</p>
            <p className="font-mono font-bold text-sky-800">C = 60.7°</p>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Light injected within the numerical aperture hits the core-cladding boundary at <MathRenderer inline content="i > 60.7^\\circ" />, propagating through the fiber with 100% internal reflectance.
          </p>
        </div>
      </div>
    </div>
  );
}
