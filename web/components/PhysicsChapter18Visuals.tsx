'use client';

import { MathRenderer } from './MathRenderer';
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { RotateCcw, Info, Compass, Sparkles, Eye, Layers, Play, Pause } from 'lucide-react';

/**
 * Interactive Prism Dispersion and Visible Spectrum Engine
 * Simulates white light entering a glass prism and decomposing into constituent
 * spectral colours (VIBGYOR) according to Cauchy's dispersion relation:
 * mu(lambda) = A + B / lambda^2.
 */
export function DispersionSpectrumAnimation() {
  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°
  const [glassType, setGlassType] = useState<'crown' | 'flint'>('crown');
  const [isDispersing, setIsDispersing] = useState<boolean>(true);
  const [waveOffset, setWaveOffset] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isDispersing) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setWaveOffset((prev) => (prev + dt * 60) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isDispersing]);

  // Characteristic refractive indices for spectral colours
  // Crown glass: mu_v = 1.523, mu_r = 1.514, mean = 1.518, omega ≈ 0.017
  // Flint glass: mu_v = 1.664, mu_r = 1.644, mean = 1.654, omega ≈ 0.030
  const indices = useMemo(() => {
    if (glassType === 'crown') {
      return {
        red: 1.514,
        orange: 1.516,
        yellow: 1.518,
        green: 1.520,
        blue: 1.522,
        violet: 1.528,
        omega: 0.027,
      };
    } else {
      return {
        red: 1.644,
        orange: 1.648,
        yellow: 1.654,
        green: 1.659,
        blue: 1.666,
        violet: 1.678,
        omega: 0.052,
      };
    }
  }, [glassType]);

  const A_rad = (prismAngle * Math.PI) / 180;

  // Approximate deviations for thin prism / symmetric setup: delta = (mu - 1) * A
  const deltaRed = (indices.red - 1) * prismAngle;
  const deltaViolet = (indices.violet - 1) * prismAngle;
  const deltaYellow = (indices.yellow - 1) * prismAngle;
  const angularDispersion = deltaViolet - deltaRed;

  // Geometry coordinates
  // Prism apex at (240, 60), base left (180, 240), base right (300, 240)
  const prismApexX = 240;
  const prismApexY = 55;
  const halfBase = 70;
  const prismBaseY = 240;
  const prismLeftX = prismApexX - halfBase;
  const prismRightX = prismApexX + halfBase;

  // Incident ray enters left face at (200, 160)
  const incStartX = 60;
  const incStartY = 135;
  const enterX = 205;
  const enterY = 160;

  // Exit points on right face
  // Violet deviates most downwards towards base
  const exitRedX = 270;
  const exitRedY = 162;
  const exitVioletX = 272;
  const exitVioletY = 175;

  // Screen on right at x = 540
  const screenX = 540;
  const screenRedY = 145;
  const screenOrangeY = 160;
  const screenYellowY = 175;
  const screenGreenY = 190;
  const screenBlueY = 205;
  const screenVioletY = 225;

  return (
    <div className="my-8 rounded-2xl border border-sky-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-800">
            <Compass className="h-3.5 w-3.5" />
            Interactive Optics Engine
          </span>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Prism Dispersion of White Light & Spectrum Formation
          </h3>
          <p className="text-sm text-slate-600">
            Observe the wavelength-dependent refraction of white light and compare Crown vs Flint glass dispersion.
          </p>
        </div>
        <button
          onClick={() => setIsDispersing(!isDispersing)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors shadow-sm"
        >
          {isDispersing ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
          {isDispersing ? 'Pause Spectrum' : 'Play Spectrum'}
        </button>
        <button
          onClick={() => {
            setPrismAngle(60);
            setGlassType('crown');
            setIsDispersing(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Defaults
        </button>
      </div>

      {/* Controls */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Prism Angle (A):</span>
            <span className="font-mono text-sky-700">{prismAngle}°</span>
          </div>
          <input
            type="range"
            min="30"
            max="75"
            step="1"
            value={prismAngle}
            onChange={(e) => setPrismAngle(parseInt(e.target.value, 10))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>30° (Small)</span>
            <span>60° (Equilateral)</span>
            <span>75° (High Deviation)</span>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-slate-700 mb-1.5">Glass Material:</div>
          <div className="flex gap-2">
            <button
              onClick={() => setGlassType('crown')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                glassType === 'crown'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              Crown Glass (Lower ω ≈ 0.017)
            </button>
            <button
              onClick={() => setGlassType('flint')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                glassType === 'flint'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              Flint Glass (Higher ω ≈ 0.030)
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Ray Tracing SVG */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-sky-100 bg-slate-900 p-3 shadow-inner">
        <svg
          viewBox="0 0 620 300"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Interactive Prism Dispersion of Light"
        >
          {/* Glass Prism Body */}
          <polygon
            points={`${prismApexX},${prismApexY} ${prismLeftX},${prismBaseY} ${prismRightX},${prismBaseY}`}
            fill="#38bdf8"
            fillOpacity="0.18"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          <text x={prismApexX - 10} y={prismApexY - 12} fill="#bae6fd" fontSize="11" fontWeight="bold">
            A = {prismAngle}°
          </text>
          <text x={prismApexX - 35} y={prismBaseY - 15} fill="#7dd3fc" fontSize="10">
            {glassType === 'crown' ? 'Crown Glass' : 'Flint Glass'}
          </text>

          {/* Incident Beam of White Light */}
          <line
            x1={incStartX}
            y1={incStartY}
            x2={enterX}
            y2={enterY}
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text x={incStartX + 10} y={incStartY - 10} fill="#f8fafc" fontSize="11" fontWeight="bold">
            White Light Beam
          </text>

          {/* Internal Dispersing Rays */}
          {/* Red internal */}
          <line x1={enterX} y1={enterY} x2={exitRedX} y2={exitRedY} stroke="#ef4444" strokeWidth="1.8" />
          {/* Yellow internal */}
          <line x1={enterX} y1={enterY} x2={271} y2={168} stroke="#eab308" strokeWidth="1.6" />
          {/* Violet internal */}
          <line x1={enterX} y1={enterY} x2={exitVioletX} y2={exitVioletY} stroke="#a855f7" strokeWidth="1.8" />

          {/* Emergent Spectral Rays to Screen */}
          {/* Red (Least deviated, highest) */}
          <line x1={exitRedX} y1={exitRedY} x2={screenX} y2={screenRedY} stroke="#ef4444" strokeWidth="2.2" />
          {/* Orange */}
          <line x1={exitRedX + 0.5} y1={exitRedY + 2} x2={screenX} y2={screenOrangeY} stroke="#f97316" strokeWidth="2" />
          {/* Yellow (Mean ray) */}
          <line x1={271} y1={168} x2={screenX} y2={screenYellowY} stroke="#eab308" strokeWidth="2" />
          {/* Green */}
          <line x1={271.5} y1={170} x2={screenX} y2={screenGreenY} stroke="#22c55e" strokeWidth="2" />
          {/* Blue */}
          <line x1={272} y1={172} x2={screenX} y2={screenBlueY} stroke="#0ea5e9" strokeWidth="2" />
          {/* Violet (Most deviated, lowest) */}
          <line x1={exitVioletX} y1={exitVioletY} x2={screenX} y2={screenVioletY} stroke="#a855f7" strokeWidth="2.2" />

          {/* Spectral Projection Screen */}
          <rect x={screenX} y="120" width="12" height="130" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <text x={screenX - 8} y="110" fill="#cbd5e1" fontSize="10" fontWeight="bold">
            Screen
          </text>

          {/* VIBGYOR Labels on Screen */}
          <text x={screenX + 18} y={screenRedY + 4} fill="#ef4444" fontSize="11" fontWeight="bold">
            Red (λ ≈ 700 nm) — Min Deviation
          </text>
          <text x={screenX + 18} y={screenYellowY + 4} fill="#eab308" fontSize="11" fontWeight="bold">
            Yellow (Mean Ray)
          </text>
          <text x={screenX + 18} y={screenVioletY + 4} fill="#c084fc" fontSize="11" fontWeight="bold">
            Violet (λ ≈ 400 nm) — Max Deviation
          </text>

          {/* Base of prism label */}
          <line x1={prismLeftX} y1={prismBaseY + 5} x2={prismRightX} y2={prismBaseY + 5} stroke="#64748b" strokeWidth="1" />
          <text x={prismApexX - 16} y={prismBaseY + 18} fill="#94a3b8" fontSize="10">
            Prism Base
          </text>
        </svg>
      </div>

      {/* Calculated Readout Metrics */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="bg-sky-50 border border-sky-100 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-sky-700 uppercase tracking-wide">Red Deviation (δr)</div>
          <div className="text-base font-bold text-sky-950 font-mono mt-0.5">{deltaRed.toFixed(2)}°</div>
          <div className="text-[10px] text-sky-600">μr = {indices.red.toFixed(3)}</div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-amber-800 uppercase tracking-wide">Mean Deviation (δy)</div>
          <div className="text-base font-bold text-amber-950 font-mono mt-0.5">{deltaYellow.toFixed(2)}°</div>
          <div className="text-[10px] text-amber-700">μy = {indices.yellow.toFixed(3)}</div>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-purple-800 uppercase tracking-wide">Violet Deviation (δv)</div>
          <div className="text-base font-bold text-purple-950 font-mono mt-0.5">{deltaViolet.toFixed(2)}°</div>
          <div className="text-[10px] text-purple-700">μv = {indices.violet.toFixed(3)}</div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-emerald-800 uppercase tracking-wide">Angular Dispersion (θ)</div>
          <div className="text-base font-bold text-emerald-950 font-mono mt-0.5">{angularDispersion.toFixed(2)}°</div>
          <div className="text-[10px] text-emerald-700">θ = δv - δr = (μv - μr)A</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Vector SVG: Chromatic Aberration in a Single Convex Lens
 * Shows parallel white light incident on lens, focusing violet rays at Fv (closer)
 * and red rays at Fr (further), with longitudinal chromatic aberration x = fr - fv = omega * f.
 */
export function ChromaticAberrationLensSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Geometric Ray Optics: Chromatic Aberration in a Convex Lens
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        Due to dispersion, violet rays (shorter wavelength, higher refractive index) bend more sharply than red rays, causing different colours to focus at distinct axial positions.
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 620 220"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Chromatic Aberration in Convex Lens Diagram"
        >
          {/* Principal Axis */}
          <line x1="20" y1="110" x2="600" y2="110" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Convex Lens Body */}
          <path
            d="M 180 30 C 196 70, 196 150, 180 190 C 164 150, 164 70, 180 30 Z"
            fill="#38bdf8"
            fillOpacity="0.25"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <circle cx="180" cy="110" r="3" fill="#0369a1" />
          <text x="174" y="128" fill="#0369a1" fontSize="11" fontWeight="bold">O</text>

          {/* Incident White Rays (Top & Bottom) */}
          <line x1="30" y1="50" x2="180" y2="50" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="30" y1="170" x2="180" y2="170" stroke="#0f172a" strokeWidth="2.5" />
          <text x="40" y="42" fill="#334155" fontSize="10" fontWeight="bold">White Light</text>

          {/* Violet Focus Fv at x = 380 */}
          <circle cx="380" cy="110" r="3" fill="#8b5cf6" />
          <text x="375" y="128" fill="#8b5cf6" fontSize="11" fontWeight="bold">Fᵥ</text>

          {/* Red Focus Fr at x = 460 */}
          <circle cx="460" cy="110" r="3" fill="#ef4444" />
          <text x="456" y="128" fill="#ef4444" fontSize="11" fontWeight="bold">Fᵣ</text>

          {/* Refracted Violet Rays to Fv */}
          <line x1="180" y1="50" x2="380" y2="110" stroke="#8b5cf6" strokeWidth="1.8" />
          <line x1="380" y1="110" x2="520" y2="152" stroke="#8b5cf6" strokeWidth="1.8" />

          <line x1="180" y1="170" x2="380" y2="110" stroke="#8b5cf6" strokeWidth="1.8" />
          <line x1="380" y1="110" x2="520" y2="68" stroke="#8b5cf6" strokeWidth="1.8" />

          {/* Refracted Red Rays to Fr */}
          <line x1="180" y1="50" x2="460" y2="110" stroke="#ef4444" strokeWidth="1.8" />
          <line x1="460" y1="110" x2="550" y2="129" stroke="#ef4444" strokeWidth="1.8" />

          <line x1="180" y1="170" x2="460" y2="110" stroke="#ef4444" strokeWidth="1.8" />
          <line x1="460" y1="110" x2="550" y2="91" stroke="#ef4444" strokeWidth="1.8" />

          {/* Circle of Least Confusion */}
          <line x1="416" y1="88" x2="416" y2="132" stroke="#d97706" strokeWidth="2" strokeDasharray="3 2" />
          <text x="400" y="80" fill="#d97706" fontSize="9" fontWeight="bold">
            Circle of Least Confusion
          </text>

          {/* Longitudinal Chromatic Aberration Dimension Line */}
          <line x1="380" y1="150" x2="460" y2="150" stroke="#0284c7" strokeWidth="1.5" />
          <line x1="380" y1="145" x2="380" y2="155" stroke="#0284c7" strokeWidth="1.5" />
          <line x1="460" y1="145" x2="460" y2="155" stroke="#0284c7" strokeWidth="1.5" />
          <text x="390" y="165" fill="#0284c7" fontSize="10" fontWeight="bold">
            x = fᵣ - fᵥ = ωf
          </text>
        </svg>
      </div>

      <div className="mt-3 bg-sky-50/70 p-3 rounded-xl border border-sky-100 text-xs text-slate-700 leading-relaxed">
        <strong>Governing Proof:</strong> Applying the Lens Maker formula for extreme colours: <code className="bg-white px-1 py-0.5 rounded text-sky-900 border">1/fᵥ = (μᵥ - 1)K</code> and <code className="bg-white px-1 py-0.5 rounded text-sky-900 border">1/fᵣ = (μᵣ - 1)K</code>. Subtracting yields <span className="font-semibold text-sky-950 font-mono">(fᵣ - fᵥ)/(fᵥ · fᵣ) ≈ (fᵣ - fᵥ)/f² = (μᵥ - μᵣ)K = ω/f</span>, proving that longitudinal chromatic aberration is directly <span className="font-semibold text-sky-950 font-mono">x = fᵣ - fᵥ = ωf</span>.
      </div>
    </div>
  );
}

/**
 * Vector SVG: Achromatic Doublet (Crown Convex + Flint Concave in Contact)
 * Depicts elimination of chromatic aberration by bringing red and violet foci to coincidence.
 */
export function AchromaticDoubletSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Eye className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Achromatic Doublet in Contact (Crown Convex + Flint Concave)
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        A crown glass convex lens (lower dispersive power <MathRenderer inline content="\omega_1" />) cemented with a flint glass concave lens (higher dispersive power <MathRenderer inline content="\omega_2" />) brings red and violet rays to the exact same focus.
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 620 200"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Achromatic Doublet Diagram"
        >
          {/* Principal Axis */}
          <line x1="20" y1="100" x2="600" y2="100" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Crown Glass Convex Lens (Left) */}
          <path
            d="M 180 25 C 196 60, 196 140, 180 175 C 168 140, 168 60, 180 25 Z"
            fill="#38bdf8"
            fillOpacity="0.3"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <text x="160" y="20" fill="#0284c7" fontSize="11" fontWeight="bold">Crown (L₁)</text>
          <text x="162" y="190" fill="#0284c7" fontSize="9">f₁ &gt; 0, ω₁</text>

          {/* Flint Glass Concave Lens (Cemented Right) */}
          <path
            d="M 180 25 C 196 60, 196 140, 180 175 L 202 175 C 190 140, 190 60, 202 25 Z"
            fill="#818cf8"
            fillOpacity="0.3"
            stroke="#4338ca"
            strokeWidth="2"
          />
          <text x="200" y="20" fill="#4338ca" fontSize="11" fontWeight="bold">Flint (L₂)</text>
          <text x="198" y="190" fill="#4338ca" fontSize="9">f₂ &lt; 0, ω₂</text>

          {/* Incident Parallel White Light Rays */}
          <line x1="40" y1="45" x2="175" y2="45" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="40" y1="155" x2="175" y2="155" stroke="#0f172a" strokeWidth="2.5" />
          <text x="50" y="38" fill="#334155" fontSize="10" fontWeight="bold">White Light Beam</text>

          {/* Coincident Common Focus Frv at x = 480 */}
          <circle cx="480" cy="100" r="3.5" fill="#059669" />
          <text x="460" y="120" fill="#059669" fontSize="11" fontWeight="bold">
            Fᵣ = Fᵥ (Coincident Focus)
          </text>

          {/* Converging Rays */}
          {/* Red ray */}
          <line x1="195" y1="45" x2="480" y2="100" stroke="#ef4444" strokeWidth="1.6" />
          <line x1="195" y1="155" x2="480" y2="100" stroke="#ef4444" strokeWidth="1.6" />

          {/* Violet ray */}
          <line x1="195" y1="47" x2="480" y2="100" stroke="#8b5cf6" strokeWidth="1.6" strokeDasharray="4 2" />
          <line x1="195" y1="153" x2="480" y2="100" stroke="#8b5cf6" strokeWidth="1.6" strokeDasharray="4 2" />

          {/* Focal Length Dimension */}
          <line x1="185" y1="135" x2="480" y2="135" stroke="#059669" strokeWidth="1.2" />
          <line x1="185" y1="130" x2="185" y2="140" stroke="#059669" strokeWidth="1.2" />
          <line x1="480" y1="130" x2="480" y2="140" stroke="#059669" strokeWidth="1.2" />
          <text x="310" y="150" fill="#059669" fontSize="10" fontWeight="bold">
            Achromatic Focal Length F
          </text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="bg-sky-50 p-2.5 rounded-lg border border-sky-100">
          <span className="font-bold text-sky-950">Achromatic Condition:</span>
          <div className="font-mono text-sm text-sky-800 font-semibold mt-0.5">
            ω₁/f₁ + ω₂/f₂ = 0 ⟹ f₂ = -(ω₂/ω₁)f₁
          </div>
          <p className="text-slate-600 mt-0.5 text-[11px]">
            Because <MathRenderer inline content="\omega_1, \omega_2 > 0" />, focal lengths must have opposite signs (one convex, one concave).
          </p>
        </div>
        <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-100">
          <span className="font-bold text-emerald-950">Convergent Doublet Rule:</span>
          <div className="font-mono text-sm text-emerald-800 font-semibold mt-0.5">
            F &gt; 0 ⟹ |f₁| &lt; |f₂| ⟹ ω₁ &lt; ω₂
          </div>
          <p className="text-slate-600 mt-0.5 text-[11px]">
            The convex lens must be of crown glass (lower dispersion) so its positive converging power dominates.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Vector SVG: Direct-Vision Prism vs Achromatic Prism Pair
 * Illustrates deviation without dispersion vs dispersion without deviation.
 */
export function DirectVisionAndAchromaticPrismsSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Layers className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Comparison: Deviation Without Dispersion vs Dispersion Without Deviation
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        Two prisms of different glasses (crown and flint) combined with opposite refracting angles can cancel out either angular dispersion or net mean deviation.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Case 1: Achromatic Prism (Deviation without Dispersion) */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3">
          <h5 className="text-xs font-bold text-sky-900 mb-1">
            1. Achromatic Prism (Deviation Without Dispersion)
          </h5>
          <p className="text-[11px] text-slate-600 mb-2">
            Condition: <MathRenderer inline content="(\mu_v - \mu_r)A = (\mu'_v - \mu'_r)A'" />. Net dispersion is zero; emergent beam deviates as white light.
          </p>
          <svg viewBox="0 0 280 140" className="w-full h-auto select-none">
            {/* Crown Prism (Upwards) */}
            <polygon points="40,110 90,30 140,110" fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="1.5" />
            {/* Flint Prism (Inverted, in contact) */}
            <polygon points="90,30 140,110 190,30" fill="#818cf8" fillOpacity="0.25" stroke="#4338ca" strokeWidth="1.5" />

            {/* Incident White Ray */}
            <line x1="10" y1="70" x2="65" y2="70" stroke="#0f172a" strokeWidth="2" />
            {/* Internal Ray */}
            <line x1="65" y1="70" x2="165" y2="75" stroke="#0284c7" strokeWidth="1.5" />
            {/* Emergent Deviated White Beam */}
            <line x1="165" y1="75" x2="260" y2="105" stroke="#0f172a" strokeWidth="2" />
            <text x="180" y="125" fill="#0f172a" fontSize="10" fontWeight="bold">
              White Light (Deviated)
            </text>
          </svg>
        </div>

        {/* Case 2: Direct-Vision Prism (Dispersion without Deviation) */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3">
          <h5 className="text-xs font-bold text-indigo-900 mb-1">
            2. Direct-Vision Prism (Dispersion Without Deviation)
          </h5>
          <p className="text-[11px] text-slate-600 mb-2">
            Condition: <MathRenderer inline content="(\mu - 1)A = (\mu' - 1)A'" />. Net deviation of yellow ray is zero; emergent colours fan out along straight line of sight.
          </p>
          <svg viewBox="0 0 280 140" className="w-full h-auto select-none">
            {/* Crown Prism */}
            <polygon points="40,110 90,30 140,110" fill="#38bdf8" fillOpacity="0.25" stroke="#0284c7" strokeWidth="1.5" />
            {/* Flint Prism */}
            <polygon points="90,30 140,110 190,30" fill="#818cf8" fillOpacity="0.25" stroke="#4338ca" strokeWidth="1.5" />

            {/* Incident White Ray */}
            <line x1="10" y1="70" x2="65" y2="70" stroke="#0f172a" strokeWidth="2" />
            {/* Internal Ray */}
            <line x1="65" y1="70" x2="165" y2="70" stroke="#0284c7" strokeWidth="1.5" />
            {/* Emergent Straight-line Spectrum */}
            <line x1="165" y1="70" x2="260" y2="60" stroke="#ef4444" strokeWidth="1.8" />
            <line x1="165" y1="70" x2="260" y2="70" stroke="#eab308" strokeWidth="1.6" />
            <line x1="165" y1="70" x2="260" y2="80" stroke="#8b5cf6" strokeWidth="1.8" />
            <text x="180" y="100" fill="#4338ca" fontSize="10" fontWeight="bold">
              Spectrum (Straight-Line)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
