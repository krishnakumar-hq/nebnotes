'use client';

import { MathRenderer } from './MathRenderer';
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { RotateCcw, Info, Compass, Sparkles, TrendingDown, Play, Pause } from 'lucide-react';

/**
 * Interactive Prism Refraction, Deviation & i-delta Curve Engine
 * Allows adjusting Angle of Prism (A), Refractive Index (mu), and Angle of Incidence (i).
 * Traces the ray through both faces, calculates r1, r2, e, and total deviation delta = i + e - A,
 * displaying a live i-delta graph with tracking marker at the current incidence.
 */
export function PrismRefractionAndDeviationAnimation() {
  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°
  const [refractiveIndex, setRefractiveIndex] = useState<number>(1.5); // 1.33 to 1.8
  const [angleIncidence, setAngleIncidence] = useState<number>(48.6); // 25° to 75°
  const [isScanning, setIsScanning] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isScanning) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth sweep through incidence angles around minimum deviation valley
      const angle = 49 + 14 * Math.sin(timeRef.current * 0.8);
      setAngleIncidence(Math.round(angle * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isScanning]);

  const A_rad = (prismAngle * Math.PI) / 180;
  const i_rad = (angleIncidence * Math.PI) / 180;

  // Snell's law at first face: sin(i) = mu * sin(r1) => sin(r1) = sin(i) / mu
  const sinR1 = Math.sin(i_rad) / refractiveIndex;
  const r1_rad = Math.asin(Math.min(1, Math.max(-1, sinR1)));
  const r1_deg = (r1_rad * 180) / Math.PI;

  // Relation: A = r1 + r2 => r2 = A - r1
  const r2_deg = prismAngle - r1_deg;
  const r2_rad = (r2_deg * Math.PI) / 180;

  // Snell's law at second face: mu * sin(r2) = sin(e) => sin(e) = mu * sin(r2)
  const sinE = refractiveIndex * Math.sin(r2_rad);
  const isTIRAtSecondFace = sinE > 1.0;

  let e_deg = 0;
  let delta_deg = 0;
  if (!isTIRAtSecondFace) {
    const e_rad = Math.asin(sinE);
    e_deg = (e_rad * 180) / Math.PI;
    // Total deviation: delta = i + e - A
    delta_deg = angleIncidence + e_deg - prismAngle;
  }

  // Minimum deviation parameters: r = A / 2
  const r_min_deg = prismAngle / 2;
  const sin_i_min = refractiveIndex * Math.sin((r_min_deg * Math.PI) / 180);
  const isPossibleMinDev = sin_i_min <= 1.0;
  let i_min_deg = 0;
  let delta_min_deg = 0;
  if (isPossibleMinDev) {
    i_min_deg = (Math.asin(sin_i_min) * 180) / Math.PI;
    delta_min_deg = 2 * i_min_deg - prismAngle;
  }

  // Precompute i-delta curve points for graph
  const curvePoints = useMemo(() => {
    const points: Array<{ i: number; delta: number }> = [];
    for (let testI = 25; testI <= 80; testI += 1) {
      const testI_rad = (testI * Math.PI) / 180;
      const sR1 = Math.sin(testI_rad) / refractiveIndex;
      if (sR1 > 1) continue;
      const r1 = Math.asin(sR1);
      const r2 = A_rad - r1;
      const sE = refractiveIndex * Math.sin(r2);
      if (sE <= 1) {
        const e = Math.asin(sE);
        const d = (testI + (e * 180) / Math.PI - prismAngle);
        points.push({ i: testI, delta: d });
      }
    }
    return points;
  }, [prismAngle, refractiveIndex, A_rad]);

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Interactive Spectrometric Ray Tracer
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Prism Refraction, Minimum Deviation & i-δ Curve
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsScanning(!isScanning)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isScanning ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isScanning ? 'Pause Scan' : 'Play Scan'}
          </button>
          <button
            onClick={() => {
              setPrismAngle(60);
              setRefractiveIndex(1.5);
              setAngleIncidence(48.6);
              setIsScanning(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset (Minimum Dev)
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Prism Ray Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-inner">
            <svg
              viewBox="0 0 460 270"
              className="w-full h-auto block"
              aria-label="Ray refraction through prism diagram"
            >
              {/* Prism ABC Outline */}
              {/* Apex A at (230, 40), B at (110, 230), C at (350, 230) */}
              <polygon
                points="230,40 110,230 350,230"
                fill="#e0f2fe"
                fillOpacity="0.5"
                stroke="#0284c7"
                strokeWidth="2.5"
              />
              <text x="225" y="32" fontSize="13" fontWeight="bold" fill="#0369a1">A ({prismAngle}°)</text>
              <text x="95" y="240" fontSize="12" fontWeight="bold" fill="#0369a1">B</text>
              <text x="355" y="240" fontSize="12" fontWeight="bold" fill="#0369a1">C</text>

              {/* Face AB slope: (230,40) to (110,230) -> angle = 122.3 deg */}
              {/* Point of incidence Q on face AB around mid: (170, 135) */}
              <circle cx="170" cy="135" r="3.5" fill="#0f172a" />
              <text x="155" y="130" fontSize="10" fontWeight="bold" fill="#0f172a">Q</text>

              {/* Normal at Q */}
              <line x1="110" y1="97" x2="230" y2="173" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3,3" />

              {/* Incident Ray towards Q */}
              <line x1="50" y1="135" x2="170" y2="135" stroke="#dc2626" strokeWidth="2.5" />
              <polygon points="120,135 110,131 110,139" fill="#dc2626" />
              <text x="45" y="125" fontSize="11" fontWeight="bold" fill="#dc2626">
                Incident (i = {angleIncidence}°)
              </text>

              {/* Point of emergence R on face AC: (290, 135) for symmetric case */}
              <circle cx="290" cy="135" r="3.5" fill="#0f172a" />
              <text x="295" y="130" fontSize="10" fontWeight="bold" fill="#0f172a">R</text>

              {/* Refracted Ray QR inside prism */}
              <line x1="170" y1="135" x2="290" y2="135" stroke="#0284c7" strokeWidth="2.5" />

              {/* Normal at R */}
              <line x1="230" y1="173" x2="350" y2="97" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3,3" />

              {/* Emergent Ray RS */}
              {!isTIRAtSecondFace ? (
                <>
                  <line x1="290" y1="135" x2="410" y2="200" stroke="#16a34a" strokeWidth="2.5" />
                  <polygon points="360,173 350,166 355,176" fill="#16a34a" />
                  <text x="350" y="215" fontSize="11" fontWeight="bold" fill="#16a34a">
                    Emergent (e = {e_deg.toFixed(1)}°)
                  </text>

                  {/* Incident ray forward continuation */}
                  <line x1="170" y1="135" x2="340" y2="135" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3,3" />

                  {/* Emergent ray backward continuation to intersection T */}
                  <line x1="290" y1="135" x2="210" y2="92" stroke="#16a34a" strokeWidth="1.2" strokeDasharray="3,3" />

                  {/* Deviation delta label */}
                  <circle cx="230" cy="135" r="3" fill="#7e22ce" />
                  <text x="235" y="125" fontSize="11" fontWeight="bold" fill="#7e22ce">
                    δ = {delta_deg.toFixed(1)}°
                  </text>
                </>
              ) : (
                <text x="310" y="150" fontSize="11" fontWeight="bold" fill="#dc2626">
                  TIR at Face AC (No Emergence)
                </text>
              )}
            </svg>
          </div>
          <p className="mt-2 text-center text-xs text-slate-500">
            Prism formula: &mu; = sin[(A + &delta;<sub>m</sub>)/2] / sin(A/2). At minimum deviation, ray QR is parallel to base BC.
          </p>
        </div>

        {/* Real-Time i-delta Curve Graph & Readouts */}
        <div className="lg:col-span-5 space-y-4">
          {/* i vs delta Graph */}
          <div className="rounded-xl border border-sky-100 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
              <span className="flex items-center gap-1">
                <TrendingDown className="h-3.5 w-3.5 text-sky-600" />
                i - δ Characteristic Curve
              </span>
              <span className="text-[11px] text-sky-700 font-mono">
                δ_min = {delta_min_deg.toFixed(1)}°
              </span>
            </div>

            <div className="relative w-full overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
              <svg viewBox="0 0 240 140" className="w-full h-auto block">
                {/* Axes */}
                <line x1="35" y1="120" x2="230" y2="120" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="215" y="132" fontSize="9" fill="#64748b">i (°)</text>

                <line x1="35" y1="120" x2="35" y2="15" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="12" y="22" fontSize="9" fill="#64748b">δ (°)</text>

                {/* Draw U-shaped curve */}
                {curvePoints.length > 2 && (
                  <path
                    d={curvePoints
                      .map((pt, idx) => {
                        // Map i: 25..80 to x: 40..220
                        const x = 40 + ((pt.i - 25) / 55) * 180;
                        // Map delta: 30..70 to y: 110..25
                        const y = 115 - ((pt.delta - 30) / 45) * 95;
                        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2.5"
                  />
                )}

                {/* Minimum deviation lowest point */}
                {isPossibleMinDev && (
                  <>
                    <circle
                      cx={40 + ((i_min_deg - 25) / 55) * 180}
                      cy={115 - ((delta_min_deg - 30) / 45) * 95}
                      r="3.5"
                      fill="#16a34a"
                    />
                    <text
                      x={40 + ((i_min_deg - 25) / 55) * 180 - 15}
                      y={115 - ((delta_min_deg - 30) / 45) * 95 + 14}
                      fontSize="8"
                      fontWeight="bold"
                      fill="#16a34a"
                    >
                      D_m
                    </text>
                  </>
                )}

                {/* Current operating point (purple marker) */}
                {!isTIRAtSecondFace && (
                  <circle
                    cx={40 + ((angleIncidence - 25) / 55) * 180}
                    cy={115 - ((delta_deg - 30) / 45) * 95}
                    r="4.5"
                    fill="#7e22ce"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                )}
              </svg>
            </div>
          </div>

          {/* Controls */}
          <div className="rounded-xl border border-sky-100 bg-white p-3.5 shadow-2xs space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Angle of Incidence (i):</span>
                <span className="text-sky-700 font-mono font-bold">{angleIncidence}°</span>
              </div>
              <input
                type="range"
                min="28"
                max="75"
                step="0.5"
                value={angleIncidence}
                onChange={(e) => setAngleIncidence(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>28°</span>
                <span className="text-emerald-700 font-bold">i_min ≈ {i_min_deg.toFixed(1)}°</span>
                <span>75°</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Refractive Index (μ):</span>
                <span className="text-sky-700 font-mono font-bold">{refractiveIndex}</span>
              </div>
              <input
                type="range"
                min="1.33"
                max="1.75"
                step="0.01"
                value={refractiveIndex}
                onChange={(e) => setRefractiveIndex(Number(e.target.value))}
                className="mt-1 w-full accent-sky-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Results Badge */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-3 space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600">Angle of Emergence (e):</span>
              <span className="font-mono font-bold text-slate-900">
                {isTIRAtSecondFace ? 'TIR' : `${e_deg.toFixed(1)}°`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Total Deviation (δ):</span>
              <span className="font-mono font-bold text-purple-700">
                {isTIRAtSecondFace ? 'N/A' : `${delta_deg.toFixed(1)}°`}
              </span>
            </div>
            <div className="flex justify-between border-t border-sky-200 pt-1">
              <span className="text-slate-600">Minimum Deviation (δ_m):</span>
              <span className="font-mono font-bold text-emerald-800">
                {delta_min_deg.toFixed(1)}° (at i = {i_min_deg.toFixed(1)}°)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3 text-xs text-slate-600 border border-slate-100">
        <Info className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
        <p>
          <strong>Symmetry Check:</strong> When <MathRenderer inline content="i = e" />, deviation reaches its global minimum <MathRenderer inline content="\delta_m" />, the internal refraction angles satisfy <MathRenderer inline content="r_1 = r_2 = A/2" />, and the ray traverses parallel to the base.
        </p>
      </div>
    </div>
  );
}

/**
 * Geometric Derivation of Prism Deviation SVG
 * Illustrates A = r1 + r2 and delta = i + e - A
 */
export function PrismGeometryDeviationDerivationSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Geometric Proof Diagram
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Ray Geometry and Deviation Derivation in a Triangular Prism
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 460 250"
          className="w-full max-w-md h-auto"
          aria-label="Geometry of refraction through triangular prism"
        >
          {/* Prism ABC */}
          <polygon points="230,30 110,210 350,210" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.5" />
          <text x="225" y="24" fontSize="13" fontWeight="bold" fill="#0369a1">A</text>
          <text x="95" y="220" fontSize="12" fontWeight="bold" fill="#0369a1">B</text>
          <text x="355" y="220" fontSize="12" fontWeight="bold" fill="#0369a1">C</text>

          {/* Incident Ray PQ */}
          <line x1="50" y1="130" x2="170" y2="120" stroke="#dc2626" strokeWidth="2.5" />
          <polygon points="115,125 105,121 106,131" fill="#dc2626" />
          <text x="45" y="145" fontSize="11" fontWeight="bold" fill="#dc2626">P</text>
          <text x="165" y="115" fontSize="11" fontWeight="bold" fill="#0f172a">Q</text>

          {/* Normal at Q (N1QN') */}
          <line x1="110" y1="75" x2="230" y2="165" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />

          {/* Refracted Ray QR */}
          <line x1="170" y1="120" x2="290" y2="120" stroke="#0284c7" strokeWidth="2.5" />
          <text x="295" y="115" fontSize="11" fontWeight="bold" fill="#0f172a">R</text>

          {/* Normal at R (N2RN') */}
          <line x1="350" y1="75" x2="230" y2="165" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="225" y="180" fontSize="11" fontWeight="bold" fill="#64748b">N&apos;</text>

          {/* Emergent Ray RS */}
          <line x1="290" y1="120" x2="410" y2="185" stroke="#16a34a" strokeWidth="2.5" />
          <polygon points="360,158 350,151 355,161" fill="#16a34a" />
          <text x="415" y="195" fontSize="11" fontWeight="bold" fill="#16a34a">S</text>

          {/* Intersection T for deviation */}
          <line x1="170" y1="120" x2="330" y2="120" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3,3" />
          <line x1="290" y1="120" x2="230" y2="88" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="230" y="80" fontSize="11" fontWeight="bold" fill="#7e22ce">T</text>
          <text x="245" y="110" fontSize="11" fontWeight="bold" fill="#7e22ce">δ</text>

          {/* Angles labels */}
          <text x="140" y="115" fontSize="10" fontWeight="bold" fill="#dc2626">i</text>
          <text x="180" y="132" fontSize="10" fontWeight="bold" fill="#0284c7">r₁</text>
          <text x="275" y="132" fontSize="10" fontWeight="bold" fill="#0284c7">r₂</text>
          <text x="315" y="115" fontSize="10" fontWeight="bold" fill="#16a34a">e</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-100">
            <strong className="text-sky-900 block mb-0.5">1. Prism Angle Relation:</strong>
            <p className="font-mono text-slate-800">In quadrilateral AQNR: A + QNR = 180°</p>
            <p className="font-mono text-slate-800">In ΔQNR: r₁ + r₂ + QNR = 180°</p>
            <p className="font-mono font-bold text-sky-800 mt-1">⇒ A = r₁ + r₂</p>
          </div>
          <div className="rounded-lg bg-purple-50 p-2.5 border border-purple-100">
            <strong className="text-purple-900 block mb-0.5">2. Total Deviation:</strong>
            <p className="font-mono text-slate-800">In ΔTQR: δ = (i - r₁) + (e - r₂)</p>
            <p className="font-mono font-bold text-purple-800 mt-1">⇒ δ = i + e - A</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Small-Angled (Thin) Prism Deviation SVG
 * Illustrates delta = (mu - 1) * A
 */
export function SmallAngledPrismDeviationSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Thin Prism Approximation
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Angular Deviation in a Thin Prism (A &lt; 10°)
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 460 180"
          className="w-full max-w-md h-auto"
          aria-label="Thin prism deviation diagram"
        >
          {/* Narrow Prism (A ~ 8 deg) */}
          <polygon points="230,20 190,160 270,160" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <text x="225" y="15" fontSize="11" fontWeight="bold" fill="#0369a1">A (&lt; 10°)</text>

          {/* Incident Ray */}
          <line x1="50" y1="90" x2="210" y2="90" stroke="#dc2626" strokeWidth="2" />
          <polygon points="140,90 130,86 130,94" fill="#dc2626" />
          <text x="60" y="80" fontSize="11" fontWeight="bold" fill="#dc2626">Incident Ray</text>

          {/* Undeviated dashed line */}
          <line x1="210" y1="90" x2="420" y2="90" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3,3" />

          {/* Deviated Emergent Ray (bends toward base) */}
          <line x1="250" y1="96" x2="420" y2="135" stroke="#16a34a" strokeWidth="2" />
          <polygon points="340,117 330,111 333,121" fill="#16a34a" />
          <text x="350" y="150" fontSize="11" fontWeight="bold" fill="#16a34a">Emergent Ray</text>

          {/* Deviation angle delta arc */}
          <path d="M 380 90 A 60 60 0 0 1 375 125" fill="none" stroke="#7e22ce" strokeWidth="1.5" />
          <text x="390" y="112" fontSize="12" fontWeight="bold" fill="#7e22ce">δ = (μ - 1)A</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-emerald-50 p-2.5 border border-emerald-100">
            <strong className="text-emerald-900 block mb-0.5">Thin Prism Formula:</strong>
            <p className="font-mono font-bold text-emerald-800">δ = (μ - 1) · A</p>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            Because angles are small, <MathRenderer inline content="\sin i \approx i" /> and <MathRenderer inline content="\sin r \approx r" />, so the deviation is completely independent of the angle of incidence.
          </p>
        </div>
      </div>
    </div>
  );
}
