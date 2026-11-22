'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { RotateCcw, Info, Compass, Sparkles, Eye, Maximize2, Play, Pause } from 'lucide-react';

/**
 * Interactive Convex Lens Ray Optics Simulation Engine
 * Allows adjusting object distance (u) and focal length (f) with real-time ray tracing:
 * - Ray 1: Parallel to principal axis -> refracts through principal focus F2.
 * - Ray 2: Passes undeviated through optical center O.
 * - Ray 3: Through front focus F1 -> refracts parallel to principal axis.
 * Supports both real and virtual image formation with dynamic dashed ray projection.
 */
export function ConvexLensRayOpticsSimulation() {
  const [focalLength, setFocalLength] = useState<number>(10); // cm
  const [objectDist, setObjectDist] = useState<number>(18);
  const [isRayMotion, setIsRayMotion] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isRayMotion) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth continuous sweep between u = 14 cm and 26 cm
      const u = 20 + 6 * Math.sin(timeRef.current * 0.7);
      setObjectDist(Math.round(u * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isRayMotion]); // cm (u > 0)
  const [objectHeight, setObjectHeight] = useState<number>(3.5); // cm

  // Standard Cartesian sign convention:
  // Object is to the left: coordinate xObj = -u
  // Convex lens focal length f > 0
  // Lens formula: 1/v - 1/(-u) = 1/f => 1/v = 1/f - 1/u = (u - f)/(u*f) => v = (u * f) / (u - f)
  const f = focalLength;
  const u = objectDist;
  const ho = objectHeight;

  const isAtFocus = Math.abs(u - f) < 0.2;
  const v = isAtFocus ? (u > f ? 9999 : -9999) : (u * f) / (u - f);
  const m = isAtFocus ? 9999 : -v / u;
  const hi = isAtFocus ? 9999 : m * ho;

  const isVirtual = v < 0;
  const isReal = v > 0 && !isAtFocus;

  // SVG coordinate transformation
  // Center (optical center O) at x = 320, y = 160
  // Scale: 1 cm = 14 px
  const scale = 13.5;
  const originX = 320;
  const originY = 160;

  const xObj = originX - u * scale;
  const yObjTop = originY - ho * scale;

  const xF1 = originX - f * scale;
  const x2F1 = originX - 2 * f * scale;
  const xF2 = originX + f * scale;
  const x2F2 = originX + 2 * f * scale;

  const xImg = isAtFocus ? 900 : originX + v * scale;
  const yImgTop = isAtFocus ? originY - 100 : originY - hi * scale;

  return (
    <div className="my-8 rounded-2xl border border-sky-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-800">
            <Compass className="h-3.5 w-3.5" />
            Interactive Optics Simulation
          </span>
          <h3 className="mt-1 text-lg font-bold text-slate-900">
            Thin Convex Lens Ray Tracing & Real-Time Image Formation
          </h3>
          <p className="text-sm text-slate-600">
            Vary the object position relative to the focal point to observe real inverted vs virtual erect magnified images.
          </p>
        </div>
        <button
          onClick={() => setIsRayMotion(!isRayMotion)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors shadow-sm"
        >
          {isRayMotion ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
          {isRayMotion ? 'Pause Motion' : 'Play Motion'}
        </button>
        <button
          onClick={() => {
            setFocalLength(10);
            setObjectDist(18);
            setObjectHeight(3.5);
            setIsRayMotion(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Preset
        </button>
      </div>

      {/* Control Sliders & Preset Buttons */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Object Distance (u):</span>
            <span className="font-mono text-sky-700">{u.toFixed(1)} cm</span>
          </div>
          <input
            type="range"
            min="4"
            max="35"
            step="0.5"
            value={u}
            onChange={(e) => setObjectDist(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>4 cm (Virtual)</span>
            <span>10 cm (Focus)</span>
            <span>35 cm (Beyond 2F)</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Focal Length (f):</span>
            <span className="font-mono text-sky-700">+{f.toFixed(1)} cm</span>
          </div>
          <input
            type="range"
            min="6"
            max="16"
            step="1"
            value={f}
            onChange={(e) => setFocalLength(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>6 cm (Strong)</span>
            <span>10 cm</span>
            <span>16 cm (Weak)</span>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-slate-700 mb-1.5">Standard Cases:</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setObjectDist(25)}
              className={`px-2 py-1 text-[11px] rounded font-medium transition-colors ${
                u > 2 * f ? 'bg-sky-600 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              Beyond 2F
            </button>
            <button
              onClick={() => setObjectDist(2 * f)}
              className={`px-2 py-1 text-[11px] rounded font-medium transition-colors ${
                Math.abs(u - 2 * f) < 0.3 ? 'bg-sky-600 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              At 2F (u = 2f)
            </button>
            <button
              onClick={() => setObjectDist(f * 1.5)}
              className={`px-2 py-1 text-[11px] rounded font-medium transition-colors ${
                u > f && u < 2 * f ? 'bg-sky-600 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              Between F & 2F
            </button>
            <button
              onClick={() => setObjectDist(f * 0.6)}
              className={`px-2 py-1 text-[11px] rounded font-medium transition-colors ${
                u < f ? 'bg-amber-600 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              u &lt; f (Magnifier)
            </button>
          </div>
        </div>
      </div>

      {/* SVG Canvas for Ray Tracing */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-sky-100 bg-gradient-to-b from-sky-50/40 via-white to-sky-50/40 p-3">
        <svg
          viewBox="0 0 640 320"
          className="w-full h-auto min-w-[600px] select-none"
          aria-label="Convex Lens Interactive Ray Optics Diagram"
        >
          <defs>
            <marker id="arrowHeadSky" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#0284c7" />
            </marker>
            <marker id="arrowHeadEmerald" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#059669" />
            </marker>
            <marker id="arrowHeadAmber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#d97706" />
            </marker>
            <marker id="arrowHeadObj" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <polygon points="0 8, 4 0, 8 8" fill="#0284c7" />
            </marker>
            <marker id="arrowHeadImgReal" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <polygon points="0 0, 4 8, 8 0" fill="#dc2626" />
            </marker>
            <marker id="arrowHeadImgVirt" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
              <polygon points="0 8, 4 0, 8 8" fill="#d97706" />
            </marker>
          </defs>

          {/* Grid background reference lines */}
          <line x1="20" y1={originY} x2="620" y2={originY} stroke="#94a3b8" strokeWidth="1.5" />
          <text x="625" y={originY + 4} fill="#64748b" fontSize="10" fontWeight="bold">Axis</text>

          {/* Lens Plane */}
          <line x1={originX} y1="30" x2={originX} y2="290" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
          
          {/* Convex Lens Body Silhouette */}
          <path
            d={`M ${originX} 35 C ${originX + 16} 110, ${originX + 16} 210, ${originX} 285 C ${originX - 16} 210, ${originX - 16} 110, ${originX} 35 Z`}
            fill="#38bdf8"
            fillOpacity="0.22"
            stroke="#0284c7"
            strokeWidth="2"
          />

          {/* Optical Center O */}
          <circle cx={originX} cy={originY} r="3" fill="#0369a1" />
          <text x={originX - 12} y={originY + 16} fill="#0369a1" fontSize="11" fontWeight="bold">O</text>

          {/* Foci & 2F markers */}
          {/* F1 */}
          <circle cx={xF1} cy={originY} r="2.5" fill="#475569" />
          <text x={xF1 - 6} y={originY + 14} fill="#475569" fontSize="10" fontWeight="bold">F₁</text>
          {/* 2F1 */}
          <circle cx={x2F1} cy={originY} r="2.5" fill="#475569" />
          <text x={x2F1 - 10} y={originY + 14} fill="#475569" fontSize="10" fontWeight="bold">2F₁</text>

          {/* F2 */}
          <circle cx={xF2} cy={originY} r="2.5" fill="#475569" />
          <text x={xF2 - 6} y={originY + 14} fill="#475569" fontSize="10" fontWeight="bold">F₂</text>
          {/* 2F2 */}
          <circle cx={x2F2} cy={originY} r="2.5" fill="#475569" />
          <text x={x2F2 - 10} y={originY + 14} fill="#475569" fontSize="10" fontWeight="bold">2F₂</text>

          {/* Object Arrow */}
          <line
            x1={xObj}
            y1={originY}
            x2={xObj}
            y2={yObjTop}
            stroke="#0284c7"
            strokeWidth="3.5"
            markerEnd="url(#arrowHeadObj)"
          />
          <text x={xObj - 18} y={yObjTop - 6} fill="#0284c7" fontSize="11" fontWeight="bold">
            Object (h)
          </text>

          {/* Ray 1: Parallel to axis, refracts through F2 */}
          <line x1={xObj} y1={yObjTop} x2={originX} y2={yObjTop} stroke="#0284c7" strokeWidth="1.6" />
          {/* Refracted segment through F2 */}
          {(() => {
            // Slope from (originX, yObjTop) through (xF2, originY)
            const mRay1 = (originY - yObjTop) / (xF2 - originX);
            const xFar = 630;
            const yFar = originY + mRay1 * (xFar - xF2);
            return (
              <>
                <line x1={originX} y1={yObjTop} x2={xFar} y2={yFar} stroke="#0284c7" strokeWidth="1.6" />
                {/* Virtual backward extension if virtual image */}
                {isVirtual && (
                  <line
                    x1={originX}
                    y1={yObjTop}
                    x2={Math.max(10, xImg)}
                    y2={yImgTop}
                    stroke="#0284c7"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                  />
                )}
              </>
            );
          })()}

          {/* Ray 2: Passes undeviated through optical center O */}
          {(() => {
            const mRay2 = (originY - yObjTop) / (originX - xObj);
            const xFar = 630;
            const yFar = originY + mRay2 * (xFar - originX);
            return (
              <>
                <line x1={xObj} y1={yObjTop} x2={xFar} y2={yFar} stroke="#059669" strokeWidth="1.6" />
                {/* Virtual backward extension if virtual image */}
                {isVirtual && (
                  <line
                    x1={originX}
                    y1={originY}
                    x2={Math.max(10, xImg)}
                    y2={yImgTop}
                    stroke="#059669"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                  />
                )}
              </>
            );
          })()}

          {/* Image Arrow */}
          {!isAtFocus && Math.abs(hi) < 160 && (
            <>
              <line
                x1={xImg}
                y1={originY}
                x2={xImg}
                y2={yImgTop}
                stroke={isReal ? '#dc2626' : '#d97706'}
                strokeWidth="3"
                strokeDasharray={isVirtual ? '5 3' : undefined}
                markerEnd={isReal ? 'url(#arrowHeadImgReal)' : 'url(#arrowHeadImgVirt)'}
              />
              <text
                x={xImg + (isReal ? 8 : -65)}
                y={isReal ? yImgTop + 14 : yImgTop - 8}
                fill={isReal ? '#dc2626' : '#d97706'}
                fontSize="11"
                fontWeight="bold"
              >
                {isReal ? "Real Image (h')" : "Virtual Image (h')"}
              </text>
            </>
          )}

          {isAtFocus && (
            <text x="360" y="80" fill="#dc2626" fontSize="13" fontWeight="bold">
              Image formed at Infinity (Parallel Rays)
            </text>
          )}
        </svg>
      </div>

      {/* Numerical Analysis Readout Cards */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="bg-sky-50 border border-sky-100 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-sky-700 uppercase tracking-wide">Object Distance (u)</div>
          <div className="text-base font-bold text-sky-950 font-mono mt-0.5">{u.toFixed(1)} cm</div>
          <div className="text-[10px] text-sky-600">to left of lens (-ve)</div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-slate-700 uppercase tracking-wide">Focal Length (f)</div>
          <div className="text-base font-bold text-slate-900 font-mono mt-0.5">+{f.toFixed(1)} cm</div>
          <div className="text-[10px] text-slate-500">Convex: f &gt; 0</div>
        </div>

        <div className={`rounded-lg p-2.5 border ${isVirtual ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
          <div className={`text-[11px] font-medium uppercase tracking-wide ${isVirtual ? 'text-amber-800' : 'text-emerald-800'}`}>
            Image Distance (v)
          </div>
          <div className={`text-base font-bold font-mono mt-0.5 ${isVirtual ? 'text-amber-950' : 'text-emerald-950'}`}>
            {isAtFocus ? '∞ (Infinity)' : `${v > 0 ? '+' : ''}${v.toFixed(1)} cm`}
          </div>
          <div className={`text-[10px] ${isVirtual ? 'text-amber-700' : 'text-emerald-700'}`}>
            {isAtFocus ? 'Emergent parallel' : isVirtual ? 'Same side (Virtual)' : 'Opposite side (Real)'}
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-indigo-700 uppercase tracking-wide">Magnification (m)</div>
          <div className="text-base font-bold text-indigo-950 font-mono mt-0.5">
            {isAtFocus ? '∞' : `${m > 0 ? '+' : ''}${m.toFixed(2)}×`}
          </div>
          <div className="text-[10px] text-indigo-600">
            {isAtFocus ? 'Infinite size' : isReal ? 'Inverted (m < 0)' : 'Erect (m > 0)'}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * High-Precision Vector SVG: Lens Maker's Formula Geometry
 * Depicts double convex lens refracting at Surface 1 (C1, R1) and Surface 2 (C2, R2).
 * Shows derivation of 1/f = (mu - 1)(1/R1 - 1/R2) from first principles.
 */
export function LensMakerFormulaGeometrySVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Theoretical Geometry: Lens Maker&apos;s Formula Derivation
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        Refraction at two spherical interfaces of radii of curvature <span className="font-semibold text-sky-800">R₁</span> and <span className="font-semibold text-sky-800">R₂</span> with refractive index <span className="font-semibold text-sky-800">μ</span>.
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 620 250"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Lens Maker Formula Geometry Diagram"
        >
          <defs>
            <marker id="arrowMaker" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#0284c7" />
            </marker>
          </defs>

          {/* Principal Axis */}
          <line x1="20" y1="130" x2="600" y2="130" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Double Convex Lens Silhouette */}
          {/* Surface 1: pole P1 at x=285, Surface 2: pole P2 at x=315 */}
          <path
            d="M 300 30 C 322 80, 322 180, 300 230 C 278 180, 278 80, 300 30 Z"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="2"
          />

          {/* Poles P1 and P2 */}
          <circle cx="286" cy="130" r="2.5" fill="#0284c7" />
          <text x="281" y="146" fill="#0284c7" fontSize="10" fontWeight="bold">P₁</text>

          <circle cx="314" cy="130" r="2.5" fill="#0284c7" />
          <text x="312" y="146" fill="#0284c7" fontSize="10" fontWeight="bold">P₂</text>

          {/* Point Object O on Principal Axis */}
          <circle cx="80" cy="130" r="3" fill="#0f172a" />
          <text x="76" y="146" fill="#0f172a" fontSize="11" fontWeight="bold">O</text>

          {/* Center of Curvature C1 (to the right of Surface 1) */}
          <circle cx="480" cy="130" r="2.5" fill="#475569" />
          <text x="475" y="146" fill="#475569" fontSize="10" fontWeight="bold">C₁</text>

          {/* Center of Curvature C2 (to the left of Surface 2) */}
          <circle cx="170" cy="130" r="2.5" fill="#475569" />
          <text x="165" y="146" fill="#475569" fontSize="10" fontWeight="bold">C₂</text>

          {/* Intermediate Virtual Image I1 and Final Real Image I */}
          <circle cx="560" cy="130" r="2.5" fill="#64748b" />
          <text x="556" y="146" fill="#64748b" fontSize="10" fontWeight="bold">I₁</text>

          <circle cx="420" cy="130" r="3" fill="#dc2626" />
          <text x="417" y="146" fill="#dc2626" fontSize="11" fontWeight="bold">I</text>

          {/* Ray Path: O -> A on Surface 1 -> B on Surface 2 -> I */}
          {/* Incident ray */}
          <line x1="80" y1="130" x2="288" y2="80" stroke="#0284c7" strokeWidth="1.8" markerEnd="url(#arrowMaker)" />
          {/* Refraction at surface 1 inside lens towards B */}
          <line x1="288" y1="80" x2="312" y2="92" stroke="#0284c7" strokeWidth="1.8" />
          {/* Emergent ray towards I */}
          <line x1="312" y1="92" x2="420" y2="130" stroke="#0284c7" strokeWidth="1.8" markerEnd="url(#arrowMaker)" />
          {/* Virtual projection to intermediate image I1 */}
          <line x1="312" y1="92" x2="560" y2="130" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Normal 1: through C1 to A (288, 80) */}
          <line x1="480" y1="130" x2="250" y2="70" stroke="#d97706" strokeWidth="1" strokeDasharray="2 2" />
          <text x="235" y="70" fill="#d97706" fontSize="9" fontWeight="semibold">N₁</text>

          {/* Normal 2: through C2 to B (312, 92) */}
          <line x1="170" y1="130" x2="340" y2="85" stroke="#059669" strokeWidth="1" strokeDasharray="2 2" />
          <text x="345" y="85" fill="#059669" fontSize="9" fontWeight="semibold">N₂</text>

          {/* Medium labels */}
          <text x="210" y="45" fill="#64748b" fontSize="11" fontWeight="bold">Air (μ₁ = 1)</text>
          <text x="286" y="244" fill="#0369a1" fontSize="11" fontWeight="bold">Glass (μ₂ = μ)</text>
          <text x="370" y="45" fill="#64748b" fontSize="11" fontWeight="bold">Air (μ₁ = 1)</text>

          {/* Distance dimension lines */}
          {/* u */}
          <line x1="80" y1="165" x2="286" y2="165" stroke="#0284c7" strokeWidth="1" />
          <text x="180" y="160" fill="#0284c7" fontSize="10" fontWeight="bold">u</text>

          {/* v */}
          <line x1="314" y1="180" x2="420" y2="180" stroke="#dc2626" strokeWidth="1" />
          <text x="365" y="175" fill="#dc2626" fontSize="10" fontWeight="bold">v</text>

          {/* v1 */}
          <line x1="286" y1="198" x2="560" y2="198" stroke="#64748b" strokeWidth="1" />
          <text x="420" y="194" fill="#64748b" fontSize="10" fontWeight="bold">v₁</text>
        </svg>
      </div>

      <div className="mt-3 bg-sky-50/70 p-3 rounded-xl border border-sky-100 text-xs text-slate-700 leading-relaxed">
        <strong>Mathematical Principle:</strong> At Surface 1: <code className="bg-white px-1.5 py-0.5 rounded text-sky-900 border border-sky-200">μ/v₁ - 1/u = (μ - 1)/R₁</code>. At Surface 2: <code className="bg-white px-1.5 py-0.5 rounded text-sky-900 border border-sky-200">1/v - μ/v₁ = (1 - μ)/R₂</code>. Adding both cancels the intermediate parameter <code className="bg-white px-1 py-0.5 rounded text-sky-900 border">v₁</code>, yielding the master formula: <span className="font-semibold text-sky-950 font-mono">1/f = (μ - 1)[1/R₁ - 1/R₂]</span>.
      </div>
    </div>
  );
}

/**
 * Vector SVG: Displacement Method for Measuring Focal Length
 * Illustrates conjugate foci on an optical bench where distance D between object and screen > 4f.
 * Shows two positions L1 and L2 separated by displacement d.
 */
export function DisplacementMethodOpticalBenchSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Maximize2 className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Experimental Setup: Conjugate Foci / Displacement Method
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-4">
        For a fixed separation <span className="font-semibold text-slate-800">D &gt; 4f</span> between object and screen, two positions of a convex lens separated by <span className="font-semibold text-slate-800">d</span> form sharp real images: one magnified (size I₁) and one diminished (size I₂).
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 620 220"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Displacement Method Optical Bench Diagram"
        >
          {/* Optical Bench Rail */}
          <rect x="20" y="170" width="580" height="12" rx="2" fill="#334155" />
          <line x1="20" y1="176" x2="600" y2="176" stroke="#64748b" strokeWidth="1" strokeDasharray="5 5" />

          {/* Principal Axis */}
          <line x1="20" y1="90" x2="600" y2="90" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Fixed Object Pin (O) at x = 60 */}
          <rect x="58" y="130" width="4" height="40" fill="#475569" />
          <line x1="60" y1="130" x2="60" y2="45" stroke="#0284c7" strokeWidth="3" />
          <polygon points="56,50 60,40 64,50" fill="#0284c7" />
          <text x="42" y="36" fill="#0284c7" fontSize="11" fontWeight="bold">Object (O)</text>

          {/* Fixed Screen (S) at x = 550 */}
          <rect x="546" y="20" width="8" height="150" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="532" y="16" fill="#475569" fontSize="11" fontWeight="bold">Screen</text>

          {/* Position 1 of Convex Lens (L1) at x = 180 */}
          <path
            d="M 180 35 C 192 65, 192 115, 180 145 C 168 115, 168 65, 180 35 Z"
            fill="#38bdf8"
            fillOpacity="0.3"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <text x="172" y="28" fill="#0284c7" fontSize="11" fontWeight="bold">L₁</text>
          <rect x="178" y="145" width="4" height="25" fill="#64748b" />

          {/* Position 2 of Convex Lens (L2) at x = 430 */}
          <path
            d="M 430 35 C 442 65, 442 115, 430 145 C 418 115, 418 65, 430 35 Z"
            fill="#38bdf8"
            fillOpacity="0.3"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <text x="422" y="28" fill="#0284c7" fontSize="11" fontWeight="bold">L₂</text>
          <rect x="428" y="145" width="4" height="25" fill="#64748b" />

          {/* Magnified Image I1 on Screen (from L1) */}
          <line x1="550" y1="90" x2="550" y2="155" stroke="#dc2626" strokeWidth="2.5" />
          <polygon points="546,150 550,158 554,150" fill="#dc2626" />
          <text x="560" y="130" fill="#dc2626" fontSize="10" fontWeight="bold">I₁ (Magnified)</text>

          {/* Diminished Image I2 on Screen (from L2) */}
          <line x1="550" y1="90" x2="550" y2="65" stroke="#059669" strokeWidth="2.5" />
          <polygon points="546,70 550,62 554,70" fill="#059669" />
          <text x="560" y="70" fill="#059669" fontSize="10" fontWeight="bold">I₂ (Diminished)</text>

          {/* Dimension: Separation between L1 and L2 (d) */}
          <line x1="180" y1="155" x2="430" y2="155" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="180" cy="155" r="2" fill="#0f172a" />
          <circle cx="430" cy="155" r="2" fill="#0f172a" />
          <text x="300" y="150" fill="#0f172a" fontSize="11" fontWeight="bold">d</text>

          {/* Total Separation D */}
          <line x1="60" y1="200" x2="550" y2="200" stroke="#0369a1" strokeWidth="1.5" />
          <line x1="60" y1="195" x2="60" y2="205" stroke="#0369a1" strokeWidth="1.5" />
          <line x1="550" y1="195" x2="550" y2="205" stroke="#0369a1" strokeWidth="1.5" />
          <text x="295" y="196" fill="#0369a1" fontSize="11" fontWeight="bold">D (&gt; 4f)</text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="bg-sky-50 p-2.5 rounded-lg border border-sky-100">
          <span className="font-bold text-sky-950">Focal Length Formula:</span>
          <div className="font-mono text-sm text-sky-800 font-semibold mt-0.5">
            f = (D² - d²) / (4D)
          </div>
          <p className="text-slate-600 mt-0.5 text-[11px]">
            Eliminates bench index errors because only displacement <span className="font-mono">d</span> is measured.
          </p>
        </div>
        <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-100">
          <span className="font-bold text-emerald-950">Object Size Relationship:</span>
          <div className="font-mono text-sm text-emerald-800 font-semibold mt-0.5">
            O = √(I₁ · I₂)
          </div>
          <p className="text-slate-600 mt-0.5 text-[11px]">
            The size of the source object is the geometric mean of the two conjugate image sizes.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Vector SVG: Combination of Two Thin Lenses in Contact
 * Shows two lenses of focal lengths f1 and f2 in intimate contact.
 */
export function CombinationOfThinLensesSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Eye className="h-4 w-4 text-sky-600" />
        <h4 className="text-sm font-bold text-slate-900">
          Refraction Through Two Thin Lenses in Contact
        </h4>
      </div>
      <p className="text-xs text-slate-600 mb-3">
        Image <span className="font-semibold text-slate-800">I₁</span> formed by first lens <span className="font-semibold text-slate-800">L₁</span> acts as a virtual object for second lens <span className="font-semibold text-slate-800">L₂</span> to form the final image <span className="font-semibold text-slate-800">I</span>.
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/50 p-2">
        <svg
          viewBox="0 0 620 180"
          className="w-full h-auto min-w-[580px] select-none"
          aria-label="Combination of Thin Lenses in Contact Diagram"
        >
          {/* Principal Axis */}
          <line x1="20" y1="100" x2="600" y2="100" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Lens 1 (L1) */}
          <path
            d="M 285 20 C 295 50, 295 150, 285 180 C 275 150, 275 50, 285 20 Z"
            fill="#38bdf8"
            fillOpacity="0.25"
            stroke="#0284c7"
            strokeWidth="1.8"
          />
          <text x="278" y="15" fill="#0284c7" fontSize="11" fontWeight="bold">L₁</text>

          {/* Lens 2 (L2) */}
          <path
            d="M 305 20 C 315 50, 315 150, 305 180 C 295 150, 295 50, 305 20 Z"
            fill="#0ea5e9"
            fillOpacity="0.25"
            stroke="#0369a1"
            strokeWidth="1.8"
          />
          <text x="303" y="15" fill="#0369a1" fontSize="11" fontWeight="bold">L₂</text>

          {/* Object O */}
          <circle cx="80" cy="100" r="3" fill="#0f172a" />
          <text x="76" y="118" fill="#0f172a" fontSize="11" fontWeight="bold">O</text>

          {/* Intermediate Virtual Object I1 */}
          <circle cx="560" cy="100" r="2.5" fill="#64748b" />
          <text x="556" y="118" fill="#64748b" fontSize="11" fontWeight="bold">I₁</text>

          {/* Final Real Image I */}
          <circle cx="440" cy="100" r="3" fill="#dc2626" />
          <text x="437" y="118" fill="#dc2626" fontSize="11" fontWeight="bold">I</text>

          {/* Ray Path */}
          <line x1="80" y1="100" x2="285" y2="55" stroke="#0284c7" strokeWidth="1.8" />
          <line x1="285" y1="55" x2="305" y2="60" stroke="#0284c7" strokeWidth="1.8" />
          <line x1="305" y1="60" x2="440" y2="100" stroke="#0284c7" strokeWidth="1.8" />
          <line x1="305" y1="60" x2="560" y2="100" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Formulas */}
          <text x="140" y="45" fill="#0369a1" fontSize="11" fontWeight="bold">
            1/F = 1/f₁ + 1/f₂
          </text>
          <text x="430" y="45" fill="#059669" fontSize="11" fontWeight="bold">
            P = P₁ + P₂
          </text>
        </svg>
      </div>
    </div>
  );
}
