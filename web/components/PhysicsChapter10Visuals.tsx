'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Info, Zap, Play, Pause } from 'lucide-react';

/**
 * Interactive Bimetallic Strip Thermostat Dynamic Simulation
 * Allows adjusting temperature from 0 °C to 120 °C, observing differential expansion,
 * strip curvature toward steel, and automatic electrical circuit switching.
 */
export function BimetallicThermostatAnimation() {
  const [tempC, setTempC] = useState<number>(20); // Default: Room temperature 20 °C
  const [isThermostatCycling, setIsThermostatCycling] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isThermostatCycling) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Dynamic temperature oscillation simulating thermostat cycling (45 °C to 95 °C)
      const temp = 70 + 25 * Math.sin(timeRef.current * 0.8);
      setTempC(Math.round(temp * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isThermostatCycling]);

  // Thermostat switch setpoint: 70 °C
  const setpointC = 70;
  const isHeaterOn = tempC < setpointC;

  // Bending curvature calculation: curvature increases with temp above 20 °C
  // Negative bend when cooled below 20 °C
  const deltaT = tempC - 20;
  const bendPixels = deltaT * 0.45; // deflection at free contact tip

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Interactive Thermostat Simulation
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Bimetallic Strip Thermostat: Differential Expansion in Action
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsThermostatCycling(!isThermostatCycling)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isThermostatCycling ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}
            {isThermostatCycling ? 'Pause Cycle' : 'Play Cycle'}
          </button>
          <button
            onClick={() => { setTempC(20); setIsThermostatCycling(false); }}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"
          >
            <RotateCcw className="h-3 w-3" /> Reset (20 °C)
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Animated Thermostat Mechanical Assembly SVG */}
        <div className="lg:col-span-7 flex justify-center bg-slate-900/5 rounded-xl p-4 border border-slate-200/60 min-h-[260px]">
          <svg viewBox="0 0 380 240" className="w-full max-w-[380px] h-[240px]">
            {/* Rigid Base Support on Left */}
            <rect x="20" y="70" width="30" height="90" rx="3" fill="#334155" />
            <text x="35" y="120" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="bold" transform="rotate(-90 35 120)">
              Rigid Base
            </text>

            {/* Bimetallic Strip (Brass on top, Steel on bottom) */}
            {/* Fixed at x=50, free end at x=250 */}
            {(() => {
              const startX = 50;
              const endX = 250;
              const ctrlX = (startX + endX) / 2;
              const brassY = 105;
              const steelY = 117;

              // Curved path equations
              const brassPath = `M ${startX} ${brassY} Q ${ctrlX} ${brassY + bendPixels * 0.5} ${endX} ${brassY + bendPixels}`;
              const steelPath = `M ${startX} ${steelY} Q ${ctrlX} ${steelY + bendPixels * 0.5} ${endX} ${steelY + bendPixels}`;

              return (
                <g>
                  {/* Brass Layer (Gold/Yellow) */}
                  <path
                    d={brassPath}
                    fill="none"
                    stroke="#eab308"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  {/* Steel Layer (Slate/Blue-Grey) */}
                  <path
                    d={steelPath}
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />

                  {/* Contact Tip on Free End */}
                  <circle
                    cx={endX}
                    cy={brassY + bendPixels + 5}
                    r="5"
                    fill="#ca8a04"
                    stroke="#713f12"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })()}

            {/* Fixed Contact Terminal Screw */}
            <g transform="translate(250, 85)">
              <rect x="-4" y="0" width="8" height="20" fill="#94a3b8" />
              <circle cx="0" cy="20" r="5" fill="#ca8a04" stroke="#713f12" strokeWidth="1.5" />
              <text x="12" y="15" fontSize="8" fill="#475569" fontWeight="bold">
                Fixed Contact
              </text>
            </g>

            {/* Circuit Wires & Status Light Bulb */}
            <g>
              {/* Wire from Contact to Bulb */}
              <path
                d="M 250 85 L 250 40 L 320 40"
                fill="none"
                stroke={isHeaterOn ? '#dc2626' : '#94a3b8'}
                strokeWidth="2"
                strokeDasharray={isHeaterOn ? 'none' : '3 3'}
              />
              {/* Heating Element / Indicator Light */}
              <circle
                cx="335"
                cy="40"
                r="14"
                fill={isHeaterOn ? '#fef08a' : '#f1f5f9'}
                stroke={isHeaterOn ? '#eab308' : '#94a3b8'}
                strokeWidth="2"
              />
              {isHeaterOn && (
                <Zap className="h-4 w-4 text-amber-600" x="327" y="32" />
              )}
              <text x="335" y="70" textAnchor="middle" fontSize="9" fontWeight="bold" fill={isHeaterOn ? '#b45309' : '#64748b'}>
                {isHeaterOn ? 'HEATER ON' : 'CONTACT OPEN'}
              </text>

              {/* Wire back to base */}
              <path
                d="M 335 54 L 335 190 L 35 190 L 35 160"
                fill="none"
                stroke={isHeaterOn ? '#dc2626' : '#94a3b8'}
                strokeWidth="2"
              />
            </g>

            {/* Legend Labels */}
            <g transform="translate(60, 215)">
              <rect x="0" y="0" width="12" height="6" fill="#eab308" rx="1" />
              <text x="16" y="7" fontSize="8" fill="#334155" fontWeight="bold">
                Brass (α = 1.9 × 10⁻⁵ K⁻¹)
              </text>
              <rect x="140" y="0" width="12" height="6" fill="#64748b" rx="1" />
              <text x="156" y="7" fontSize="8" fill="#334155" fontWeight="bold">
                Steel (α = 1.2 × 10⁻⁵ K⁻¹)
              </text>
            </g>
          </svg>
        </div>

        {/* Control and Status Information */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="temp-control">Thermostat Temperature</label>
              <span className="text-sky-700 font-mono font-bold text-base">{tempC} °C</span>
            </div>
            <input
              id="temp-control"
              type="range"
              min="0"
              max="120"
              step="1"
              value={tempC}
              onChange={(e) => setTempC(parseInt(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>0 °C (Cold)</span>
              <span>70 °C (Setpoint)</span>
              <span>120 °C (Hot)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Strip Status</span>
              <p className="mt-1 text-sm font-extrabold text-slate-800">
                {tempC === 20 ? 'Straight (Neutral)' : tempC > 20 ? 'Bending Downwards' : 'Bending Upwards'}
              </p>
              <span className="text-[11px] text-slate-500">Brass expands faster</span>
            </div>
            <div className={`rounded-xl border p-3 ${
              isHeaterOn ? 'border-amber-300 bg-amber-50/70 text-amber-900' : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}>
              <span className="text-xs font-semibold uppercase tracking-wider">Circuit State</span>
              <p className="mt-1 text-sm font-extrabold">
                {isHeaterOn ? 'Closed (Heating)' : 'Open (Tripped)'}
              </p>
              <span className="text-[11px]">{isHeaterOn ? 'Contact maintained' : 'Contact broken at 70°C'}</span>
            </div>
          </div>

          <div className="rounded-xl p-3 text-xs leading-relaxed border bg-sky-50/70 border-sky-200 text-sky-900">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-sky-700" />
              <div>
                <strong>Working Principle:</strong> Because brass expands more than steel (&alpha;<sub>brass</sub> &gt; &alpha;<sub>steel</sub>), as temperature surpasses 70 °C, downward curvature pulls the electrical contact open, cutting off power to prevent overheating.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Pullinger's Apparatus Scientific Diagram SVG
 */
export function PullingersApparatusSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          CDC Activity 10.3
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Pullinger’s Apparatus for Linear Expansivity of Solids
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 380 200" className="w-full max-w-[380px] h-auto">
          {/* Wooden Base */}
          <rect x="20" y="160" width="340" height="15" rx="3" fill="#854d0e" />

          {/* Steam Jacket */}
          <rect x="60" y="80" width="240" height="40" rx="6" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
          <text x="180" y="70" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#475569">
            Hollow Steam Jacket
          </text>

          {/* Experimental Metal Rod Inside */}
          <rect x="50" y="96" width="260" height="8" rx="2" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
          <text x="180" y="103" textAnchor="middle" fontSize="8" fill="#713f12" fontWeight="bold">
            Specimen Rod (Length L)
          </text>

          {/* Fixed Clamp on Left */}
          <rect x="40" y="75" width="20" height="85" fill="#334155" rx="2" />

          {/* Steam Inlet and Outlet */}
          <line x1="100" y1="80" x2="100" y2="45" stroke="#64748b" strokeWidth="4" />
          <text x="100" y="38" textAnchor="middle" fontSize="8" fill="#0284c7" fontWeight="bold">Steam In</text>

          <line x1="260" y1="120" x2="260" y2="155" stroke="#64748b" strokeWidth="4" />
          <text x="260" y="170" textAnchor="middle" fontSize="8" fill="#0284c7" fontWeight="bold">Steam Out</text>

          {/* Spherometer on Right */}
          <g transform="translate(310, 60)">
            {/* Spherometer frame & screw */}
            <rect x="0" y="0" width="30" height="8" rx="2" fill="#475569" />
            <circle cx="15" cy="4" r="12" fill="#94a3b8" stroke="#334155" strokeWidth="1" />
            <line x1="15" y1="16" x2="15" y2="40" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="15" cy="40" r="2" fill="#dc2626" />
            <text x="15" y="-5" textAnchor="middle" fontSize="8" fill="#334155" fontWeight="bold">
              Spherometer
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Dulong and Petit Balanced Column Apparatus SVG
 */
export function DulongPetitApparatusSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          CDC Fig 10.14
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Dulong and Petit’s Balanced Column Experiment (Absolute Liquid Expansivity)
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 360 240" className="w-full max-w-[360px] h-auto">
          {/* Cold Jacket (Left) */}
          <rect x="60" y="40" width="60" height="150" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" rx="4" />
          <text x="90" y="30" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0369a1">
            Ice Bath (0 °C)
          </text>

          {/* Hot Jacket (Right) */}
          <rect x="240" y="30" width="60" height="160" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" rx="4" />
          <text x="270" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#991b1b">
            Steam Bath (100 °C)
          </text>

          {/* U-Tube Glass with Mercury Column */}
          {/* Left limb (Cold, height h1 = 65 cm) */}
          <rect x="85" y="80" width="10" height="110" fill="#94a3b8" />
          {/* Right limb (Hot, taller height h2 = 66.18 cm) */}
          <rect x="265" y="65" width="10" height="125" fill="#94a3b8" />
          {/* Horizontal connecting tube at bottom */}
          <rect x="85" y="185" width="190" height="10" fill="#94a3b8" />

          {/* Level indicators */}
          <line x1="95" y1="80" x2="140" y2="80" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="145" y="83" fontSize="9" fontWeight="bold" fill="#0284c7">Level h₁ (Cold)</text>

          <line x1="265" y1="65" x2="220" y2="65" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="175" y="68" fontSize="9" fontWeight="bold" fill="#dc2626">Level h₂ (Hot)</text>

          {/* Hydrostatic Balance Notation */}
          <text x="180" y="215" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1e293b">
            h₁ ρ₁ = h₂ ρ₂  ⇒  γ = (h₂ - h₁) / (h₁ ΔT)
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Anomalous Expansion of Water SVG Graph
 */
export function AnomalousWaterExpansionGraphSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Ecological Physical Property
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Anomalous Expansion of Water: Density Peak at 4 °C
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
          {/* Axes */}
          <line x1="40" y1="180" x2="310" y2="180" stroke="#334155" strokeWidth="2" />
          <line x1="40" y1="180" x2="40" y2="20" stroke="#334155" strokeWidth="2" />
          <text x="280" y="198" fontSize="9" fontWeight="bold" fill="#334155">Temp (°C)</text>
          <text x="25" y="25" fontSize="9" fontWeight="bold" fill="#334155" transform="rotate(-90 25 25)">Density (kg/m³)</text>

          {/* Density Curve peaking at 4°C */}
          {/* 0°C (x=60, y=140), 4°C (x=140, y=50), 10°C (x=260, y=120) */}
          <path
            d="M 60 140 Q 140 40 280 150"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Peak point at 4°C */}
          <circle cx="140" cy="50" r="5" fill="#dc2626" />
          <line x1="140" y1="50" x2="140" y2="180" stroke="#dc2626" strokeDasharray="3 3" strokeWidth="1.5" />
          <text x="140" y="195" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">4 °C</text>
          <text x="140" y="38" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">
            Maximum Density (1000 kg/m³)
          </text>

          {/* Shaded ice/anomalous zone */}
          <rect x="60" y="180" width="80" height="4" fill="#38bdf8" />
          <text x="100" y="172" textAnchor="middle" fontSize="7" fill="#0369a1" fontWeight="bold">
            Anomalous Zone (0–4°C)
          </text>
        </svg>
      </div>
    </div>
  );
}
