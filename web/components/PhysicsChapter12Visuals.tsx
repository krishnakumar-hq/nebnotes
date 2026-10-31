'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Info, ArrowRight, Play, Pause } from 'lucide-react';

/**
 * Interactive Thermal Conduction Composite Slab Simulation
 * Allows adjusting thermal conductivity K1, K2 and thicknesses to visualize
 * steady-state linear temperature gradients, interface temperature, and heat flux.
 */
export function ThermalConductionSlabAnimation() {
  const [k1, setK1] = useState<number>(385); // Copper (hot layer)
  const [isFlowing, setIsFlowing] = useState<boolean>(true);
  const [fluxOffset, setFluxOffset] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isFlowing) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setFluxOffset((prev) => (prev + dt * 45) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isFlowing]);
  const [k2, setK2] = useState<number>(50); // Steel (cold layer)
  const [tempHot, setTempHot] = useState<number>(100);
  const tempCold = 20;

  const L1 = 0.10; // 10 cm
  const L2 = 0.10; // 10 cm
  const A = 0.05; // 0.05 m²

  // Thermal resistances: R = L / (K A)
  const R1 = L1 / (k1 * A);
  const R2 = L2 / (k2 * A);
  const R_total = R1 + R2;

  // Rate of heat flow H = (Th - Tc) / R_total
  const H = (tempHot - tempCold) / R_total;

  // Interface temperature T_mid = Th - H * R1
  const tempMid = tempHot - H * R1;

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Interactive Conduction Simulation
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Composite Slab Thermal Conduction & Interface Temperature
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFlowing(!isFlowing)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isFlowing ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}
            {isFlowing ? 'Pause Flux' : 'Play Flux'}
          </button>
          <button
            onClick={() => {
              setK1(385);
              setK2(50);
              setTempHot(100);
              setIsFlowing(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Animated Composite Slab Cross-Section SVG */}
        <div className="lg:col-span-6 flex justify-center bg-slate-900/5 rounded-xl p-4 border border-slate-200/60 min-h-[260px]">
          <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-[220px]">
            {/* Slab Layer 1 (Left) */}
            <rect x="40" y="40" width="120" height="130" fill="#f97316" stroke="#c2410c" strokeWidth="2" opacity="0.85" />
            <text x="100" y="105" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#ffffff">
              Layer 1 (K₁)
            </text>
            <text x="100" y="122" textAnchor="middle" fontSize="9" fill="#ffffff">
              {k1} W/(m·K)
            </text>

            {/* Slab Layer 2 (Right) */}
            <rect x="160" y="40" width="120" height="130" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" opacity="0.85" />
            <text x="220" y="105" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#ffffff">
              Layer 2 (K₂)
            </text>
            <text x="220" y="122" textAnchor="middle" fontSize="9" fill="#ffffff">
              {k2} W/(m·K)
            </text>

            {/* Heat Flow Vector Arrows */}
            <line x1="15" y1="105" x2="35" y2="105" stroke="#dc2626" strokeWidth="3" markerEnd="url(#arrow-red)" />
            <line x1="285" y1="105" x2="315" y2="105" stroke="#dc2626" strokeWidth="3" markerEnd="url(#arrow-red)" />
            <text x="25" y="95" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">H</text>
            <text x="300" y="95" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">H</text>

            {/* Temperature Labels */}
            {/* Hot Face */}
            <text x="40" y="30" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#ea580c">
              {tempHot} °C
            </text>
            {/* Interface Face */}
            <line x1="160" y1="35" x2="160" y2="175" stroke="#ffffff" strokeWidth="2" strokeDasharray="3 3" />
            <text x="160" y="30" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">
              {tempMid.toFixed(1)} °C
            </text>
            {/* Cold Face */}
            <text x="280" y="30" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0284c7">
              {tempCold} °C
            </text>

            {/* Linear Temperature Gradient Overlay Curve */}
            {/* y = 170 (cold 20°C) down to y = 50 (hot 100°C) */}
            {(() => {
              const yHot = 170 - ((tempHot - 20) / 80) * 110;
              const yMid = 170 - ((tempMid - 20) / 80) * 110;
              const yCold = 170;
              return (
                <polyline
                  points={`40,${yHot} 160,${yMid} 280,${yCold}`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              );
            })()}

            <text x="160" y="200" textAnchor="middle" fontSize="9" fill="#475569" fontWeight="bold">
              Interface Temperature: {tempMid.toFixed(1)} °C
            </text>

            <defs>
              <marker id="arrow-red" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#dc2626" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Real-time Interactive Sliders */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="k1-slider">Layer 1 (Copper/Good Conductor K₁): {k1} W/(m·K)</label>
            </div>
            <input
              id="k1-slider"
              type="range"
              min="50"
              max="400"
              step="25"
              value={k1}
              onChange={(e) => setK1(parseInt(e.target.value))}
              className="w-full accent-orange-600 cursor-pointer"
            />

            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 pt-2 border-t border-slate-100">
              <label htmlFor="k2-slider">Layer 2 (Steel/Poor Conductor K₂): {k2} W/(m·K)</label>
            </div>
            <input
              id="k2-slider"
              type="range"
              min="10"
              max="150"
              step="10"
              value={k2}
              onChange={(e) => setK2(parseInt(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Interface Temp</span>
              <p className="mt-1 text-xl font-extrabold text-sky-800 font-mono">
                {tempMid.toFixed(1)} <span className="text-sm font-normal text-slate-600">°C</span>
              </p>
              <span className="text-[11px] text-slate-500 font-mono">
                {k1 > k2 ? 'Closer to hot face temp' : 'Closer to cold face temp'}
              </span>
            </div>
            <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Heat Transfer Rate (H)</span>
              <p className="mt-1 text-xl font-extrabold text-sky-800 font-mono">
                {H.toFixed(0)} <span className="text-sm font-normal text-slate-600">W</span>
              </p>
              <span className="text-[11px] text-slate-500 font-mono">H = Δθ / (R₁ + R₂)</span>
            </div>
          </div>

          <div className="rounded-xl p-3 text-xs leading-relaxed border bg-sky-50 border-sky-200 text-sky-900">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-sky-700" />
              <div>
                <strong>Physical Insight:</strong> In steady state, heat flow rate through both layers is strictly identical. The material with the lower thermal conductivity ($K_2$) has the higher thermal resistance, experiencing the largest temperature drop.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Searle's Apparatus Scientific Diagram SVG
 */
export function SearlesApparatusConductionSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          CDC Fig 12.5
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Searle’s Apparatus for Thermal Conductivity of Good Conductors
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 380 200" className="w-full max-w-[380px] h-auto">
          {/* Steam Chest on Left */}
          <rect x="30" y="40" width="50" height="110" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <text x="55" y="100" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a" transform="rotate(-90 55 100)">
            Steam Chest
          </text>

          {/* Thick Copper Bar */}
          <rect x="80" y="75" width="200" height="40" fill="#f97316" stroke="#c2410c" strokeWidth="2" />
          <text x="180" y="98" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="bold">
            Thick Copper Rod (Lagged)
          </text>

          {/* Thermometer Wells T1 and T2 */}
          <g transform="translate(130, 25)">
            <rect x="0" y="10" width="8" height="45" rx="3" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
            <text x="4" y="5" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0284c7">T₁</text>
          </g>

          <g transform="translate(190, 25)">
            <rect x="0" y="10" width="8" height="45" rx="3" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
            <text x="4" y="5" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0284c7">T₂</text>
          </g>

          {/* Distance d between T1 and T2 */}
          <line x1="134" y1="65" x2="194" y2="65" stroke="#0f172a" strokeWidth="1" />
          <text x="164" y="60" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0f172a">d</text>

          {/* Cooling Water Coil on Right */}
          <g transform="translate(280, 55)">
            <rect x="0" y="0" width="50" height="80" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="25" y="45" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0369a1">
              Water Coil
            </text>
            {/* Thermometers T3 (Inlet) and T4 (Outlet) */}
            <text x="-5" y="-5" fontSize="8" fontWeight="bold" fill="#0369a1">T₃ (In)</text>
            <text x="45" y="-5" fontSize="8" fontWeight="bold" fill="#0369a1">T₄ (Out)</text>
          </g>

          {/* Formula Annotation */}
          <text x="190" y="175" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">
            K = [m · c_w (T₄ - T₃) · d] / [A (T₁ - T₂) · t]
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Ferry’s Black Body Cavity SVG
 */
export function FerryBlackBodyCavitySVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          CDC Fig 12.8
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Ferry’s Ideal Cavity Black Body Absorber
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
          {/* Double walled hollow brass sphere */}
          <circle cx="170" cy="110" r="85" fill="#fef08a" stroke="#ca8a04" strokeWidth="3" />
          <circle cx="170" cy="110" r="75" fill="#0f172a" stroke="#334155" strokeWidth="2" />

          {/* Conical projection opposite the pinhole */}
          <polygon points="245,110 215,95 215,125" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />

          {/* Pinhole Aperture on Left (x=95, y=110) */}
          <rect x="80" y="103" width="20" height="14" fill="#ffffff" />

          {/* Incident Ray Path & Multiple Internal Reflections */}
          <polyline
            points="40,110 225,105 130,165 200,55 135,70 170,140"
            fill="none"
            stroke="#ea580c"
            strokeWidth="2"
            strokeDasharray="4 2"
          />

          <text x="35" y="95" fontSize="9" fontWeight="bold" fill="#ea580c">
            Incident Ray
          </text>
          <text x="170" y="210" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#334155">
            Internal reflections absorb &gt; 99.8% of radiation (a ≈ 1.0)
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Sea and Land Breeze Convection SVG
 */
export function SeaAndLandBreezeSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          CDC Fig 12.7
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Convection Cycles: Daytime Sea Breeze & Nighttime Land Breeze
        </h4>
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sea Breeze (Daytime) */}
        <div className="flex justify-center bg-slate-50/70 rounded-xl p-3 border border-slate-200">
          <svg viewBox="0 0 200 150" className="w-full max-w-[200px] h-auto">
            <text x="100" y="18" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0284c7">Day: Sea Breeze</text>
            {/* Land on left, Sea on right */}
            <rect x="10" y="90" width="80" height="50" fill="#fde68a" rx="2" />
            <text x="50" y="120" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#b45309">Warm Land</text>

            <rect x="100" y="90" width="90" height="50" fill="#bae6fd" rx="2" />
            <text x="145" y="120" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0369a1">Cool Sea</text>

            {/* Convection Arrows: Up from land, right at top, down over sea, left at surface */}
            <line x1="50" y1="85" x2="50" y2="45" stroke="#dc2626" strokeWidth="2" />
            <line x1="50" y1="45" x2="140" y2="45" stroke="#64748b" strokeWidth="2" />
            <line x1="140" y1="45" x2="140" y2="85" stroke="#0284c7" strokeWidth="2" />
            <line x1="140" y1="85" x2="55" y2="85" stroke="#0284c7" strokeWidth="2" />
            <text x="95" y="78" textAnchor="middle" fontSize="7" fill="#0284c7" fontWeight="bold">Sea Breeze →</text>
          </svg>
        </div>

        {/* Land Breeze (Nighttime) */}
        <div className="flex justify-center bg-slate-50/70 rounded-xl p-3 border border-slate-200">
          <svg viewBox="0 0 200 150" className="w-full max-w-[200px] h-auto">
            <text x="100" y="18" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0284c7">Night: Land Breeze</text>
            <rect x="10" y="90" width="80" height="50" fill="#fde68a" rx="2" />
            <text x="50" y="120" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#b45309">Cool Land</text>

            <rect x="100" y="90" width="90" height="50" fill="#bae6fd" rx="2" />
            <text x="145" y="120" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#0369a1">Warm Sea</text>

            {/* Convection Arrows reversed: Up over sea, left at top, down over land, right at surface */}
            <line x1="145" y1="85" x2="145" y2="45" stroke="#dc2626" strokeWidth="2" />
            <line x1="145" y1="45" x2="50" y2="45" stroke="#64748b" strokeWidth="2" />
            <line x1="50" y1="45" x2="50" y2="85" stroke="#0284c7" strokeWidth="2" />
            <line x1="50" y1="85" x2="140" y2="85" stroke="#0284c7" strokeWidth="2" />
            <text x="95" y="78" textAnchor="middle" fontSize="7" fill="#0284c7" fontWeight="bold">← Land Breeze</text>
          </svg>
        </div>
      </div>
    </div>
  );
}
