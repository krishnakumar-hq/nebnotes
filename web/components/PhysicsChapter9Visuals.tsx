'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Info, Thermometer, Play, Pause } from 'lucide-react';

/**
 * Interactive Triple Temperature Scale Converter Simulation
 * Allows real-time interactive exploration of Celsius, Fahrenheit, and Kelvin scales,
 * showing animated mercury column heights and landmark thermal states.
 */
export function TemperatureScaleConverterAnimation() {
  const [celsius, setCelsius] = useState<number>(37); // Default: Human body temperature
  const [isAutoCycling, setIsAutoCycling] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isAutoCycling) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    };
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth cyclic oscillation between 0 °C and 100 °C over 10 seconds
      const oscTemp = 50 + 50 * Math.sin(timeRef.current * 0.6);
      setCelsius(Math.round(oscTemp * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isAutoCycling]);

  const fahrenheit = (9 / 5) * celsius + 32;
  const kelvin = celsius + 273.15;

  // Scale percent from -50°C (0%) to 150°C (100%)
  const minC = -50;
  const maxC = 150;
  const mercuryPercent = Math.min(100, Math.max(0, ((celsius - minC) / (maxC - minC)) * 100));

  const landmarks = [
    { label: 'Absolute Zero', c: -273.15, text: '0 K, -459.67 °F' },
    { label: 'Equal Point (-40°)', c: -40, text: '-40 °C = -40 °F = 233.15 K' },
    { label: 'Ice Point', c: 0, text: '0 °C = 32 °F = 273.15 K' },
    { label: 'Human Body', c: 37, text: '37 °C = 98.6 °F = 310.15 K' },
    { label: 'Steam Point', c: 100, text: '100 °C = 212 °F = 373.15 K' },
  ];

  return (
    <div className="my-6 rounded-2xl border border-amber-200 bg-gradient-to-b from-amber-50/60 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            Interactive Thermal Calibration
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Comparative Temperature Scales (Celsius, Fahrenheit & Kelvin)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAutoCycling(!isAutoCycling)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100"
          >
            {isAutoCycling ? <Pause className="h-3 w-3 text-amber-700" /> : <Play className="h-3 w-3 text-amber-700" />}
            {isAutoCycling ? 'Pause Cycle' : 'Play Cycle'}
          </button>
          <button
            onClick={() => { setCelsius(37); setIsAutoCycling(false); }}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50"
          >
            <RotateCcw className="h-3 w-3" /> Reset (37 °C)
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Animated Thermometer Triple Column SVG */}
        <div className="lg:col-span-6 flex justify-center bg-slate-900/5 rounded-xl p-4 border border-slate-200/60 min-h-[300px]">
          <svg viewBox="0 0 320 280" className="w-full max-w-[320px] h-[280px]">
            {/* Thermometer Stems */}
            {[
              { id: 'c', x: 65, label: '°C', val: celsius.toFixed(1) + ' °C', color: '#0284c7' },
              { id: 'f', x: 160, label: '°F', val: fahrenheit.toFixed(1) + ' °F', color: '#ea580c' },
              { id: 'k', x: 255, label: 'K', val: kelvin.toFixed(1) + ' K', color: '#7c3aed' },
            ].map((col) => {
              const stemBottomY = 220;
              const stemTopY = 40;
              const stemHeight = stemBottomY - stemTopY;
              const mercuryHeight = (mercuryPercent / 100) * stemHeight;
              const currentMercuryTopY = stemBottomY - mercuryHeight;

              return (
                <g key={col.id}>
                  {/* Glass Outer Tube */}
                  <rect
                    x={col.x - 7}
                    y={stemTopY}
                    width="14"
                    height={stemHeight}
                    rx="7"
                    fill="#e2e8f0"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                  />
                  {/* Red Mercury/Alcohol Column */}
                  <rect
                    x={col.x - 4.5}
                    y={currentMercuryTopY}
                    width="9"
                    height={mercuryHeight}
                    rx="4"
                    fill={col.color}
                  />
                  {/* Thermometer Bulb */}
                  <circle cx={col.x} cy={stemBottomY + 12} r="14" fill={col.color} stroke="#334155" strokeWidth="1.5" />
                  <circle cx={col.x - 3} cy={stemBottomY + 9} r="4" fill="#ffffff" opacity="0.5" />

                  {/* Scale Title & Current Value */}
                  <text x={col.x} y="25" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#334155">
                    {col.label}
                  </text>
                  <text x={col.x} y={stemBottomY + 38} textAnchor="middle" fontSize="10" fontWeight="bold" fill={col.color}>
                    {col.val}
                  </text>
                </g>
              );
            })}

            {/* Benchmark Level Guidelines */}
            {/* Steam Point (100°C) */}
            {(() => {
              const steamPerc = ((100 - minC) / (maxC - minC)) * 100;
              const steamY = 220 - (steamPerc / 100) * (220 - 40);
              return (
                <g>
                  <line x1="40" y1={steamY} x2="280" y2={steamY} stroke="#dc2626" strokeDasharray="3 3" strokeWidth="1" />
                  <text x="285" y={steamY + 3} fontSize="8" fill="#dc2626" fontWeight="bold">100°C / 212°F</text>
                </g>
              );
            })()}

            {/* Ice Point (0°C) */}
            {(() => {
              const icePerc = ((0 - minC) / (maxC - minC)) * 100;
              const iceY = 220 - (icePerc / 100) * (220 - 40);
              return (
                <g>
                  <line x1="40" y1={iceY} x2="280" y2={iceY} stroke="#0284c7" strokeDasharray="3 3" strokeWidth="1" />
                  <text x="285" y={iceY + 3} fontSize="8" fill="#0284c7" fontWeight="bold">0°C / 32°F</text>
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Real-time Interactive Control Panel */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl bg-white p-4 border border-amber-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="temp-slider">Celsius Temperature Slider</label>
              <span className="text-amber-700 font-mono font-bold text-base">{celsius.toFixed(1)} °C</span>
            </div>
            <input
              id="temp-slider"
              type="range"
              min="-50"
              max="150"
              step="0.5"
              value={celsius}
              onChange={(e) => setCelsius(parseFloat(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>-50 °C (Sub-zero)</span>
              <span>0 °C (Ice)</span>
              <span>100 °C (Steam)</span>
              <span>150 °C</span>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {landmarks.map((lm) => (
              <button
                key={lm.label}
                onClick={() => setCelsius(lm.c)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  Math.abs(celsius - lm.c) < 0.1
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-amber-50'
                }`}
              >
                {lm.label}
              </button>
            ))}
          </div>

          {/* Real-time Equivalent Display Cards */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-center">
              <span className="text-[10px] font-bold text-sky-800 uppercase">Celsius</span>
              <p className="mt-1 text-lg font-extrabold text-sky-900 font-mono">{celsius.toFixed(1)}</p>
              <span className="text-[10px] text-sky-700 font-mono">°C</span>
            </div>
            <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3 text-center">
              <span className="text-[10px] font-bold text-orange-800 uppercase">Fahrenheit</span>
              <p className="mt-1 text-lg font-extrabold text-orange-900 font-mono">{fahrenheit.toFixed(1)}</p>
              <span className="text-[10px] text-orange-700 font-mono">°F</span>
            </div>
            <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3 text-center">
              <span className="text-[10px] font-bold text-purple-800 uppercase">Kelvin</span>
              <p className="mt-1 text-lg font-extrabold text-purple-900 font-mono">{kelvin.toFixed(1)}</p>
              <span className="text-[10px] text-purple-700 font-mono">K</span>
            </div>
          </div>

          <div className="rounded-xl p-3 text-xs leading-relaxed border bg-amber-50 border-amber-200 text-amber-900">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
              <div>
                <strong>Conversion Formulation:</strong>{' '}
                <span className="font-mono">C / 5 = (F - 32) / 9 = (K - 273.15) / 5</span>.
                Notice that at <strong>-40°</strong>, Celsius and Fahrenheit have identical values.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Zeroth Law of Thermodynamics Diagram SVG
 * Systems A and B separated by an adiabatic wall, each in contact with C via diathermic wall.
 */
export function ZerothLawDiagramSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          CDC Fig 9.4
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Zeroth Law of Thermodynamics: Transitivity of Thermal Equilibrium
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 380 220" className="w-full max-w-[380px] h-auto">
          {/* System A Box */}
          <rect x="50" y="30" width="120" height="70" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <text x="110" y="65" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0369a1">System A</text>
          <text x="110" y="82" textAnchor="middle" fontSize="10" fill="#0284c7">T_A</text>

          {/* System B Box */}
          <rect x="210" y="30" width="120" height="70" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <text x="270" y="65" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0369a1">System B</text>
          <text x="270" y="82" textAnchor="middle" fontSize="10" fill="#0284c7">T_B</text>

          {/* Adiabatic Wall Between A and B */}
          <rect x="175" y="25" width="30" height="80" fill="#475569" stroke="#1e293b" strokeWidth="1" />
          {/* Hatching for adiabatic wall */}
          {[35, 45, 55, 65, 75, 85, 95].map((y) => (
            <line key={y} x1="175" y1={y} x2="205" y2={y + 8} stroke="#94a3b8" strokeWidth="1.5" />
          ))}
          <text x="190" y="18" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#475569">
            Adiabatic Wall (No heat flow)
          </text>

          {/* Diathermic (Conducting) Wall */}
          <rect x="40" y="105" width="300" height="12" fill="#ca8a04" stroke="#a16207" strokeWidth="1" />
          <text x="190" y="114" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#ffffff">
            Diathermic Wall (Heat permeable)
          </text>

          {/* System C Box (Thermometer) */}
          <rect x="50" y="122" width="280" height="65" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="190" y="152" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#92400e">
            System C (Thermometer)
          </text>
          <text x="190" y="170" textAnchor="middle" fontSize="10" fill="#b45309">
            T_A = T_C and T_B = T_C  ⇒  T_A = T_B
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Spherical vs Cylindrical Thermometer Bulb Geometry SVG
 */
export function ThermometerBulbGeometrySVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          Geometric Optimization
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Thermometer Bulb Geometry: Spherical vs Cylindrical Bulb
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 360 200" className="w-full max-w-[360px] h-auto">
          {/* Spherical Bulb Thermometer */}
          <g transform="translate(40, 20)">
            <rect x="43" y="10" width="14" height="90" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" rx="6" />
            <circle cx="50" cy="120" r="24" fill="#f87171" stroke="#dc2626" strokeWidth="2" />
            <rect x="47" y="30" width="6" height="70" fill="#ef4444" />
            <text x="50" y="160" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#334155">
              Spherical Bulb
            </text>
            <text x="50" y="174" textAnchor="middle" fontSize="8" fill="#64748b">
              Minimum Surface Area
            </text>
            <text x="50" y="185" textAnchor="middle" fontSize="8" fill="#dc2626" fontWeight="bold">
              Slow Response
            </text>
          </g>

          {/* Cylindrical Bulb Thermometer */}
          <g transform="translate(200, 20)">
            <rect x="43" y="10" width="14" height="90" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" rx="6" />
            <rect x="36" y="95" width="28" height="50" rx="8" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            <rect x="47" y="30" width="6" height="70" fill="#0ea5e9" />
            <text x="50" y="160" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#334155">
              Cylindrical Bulb
            </text>
            <text x="50" y="174" textAnchor="middle" fontSize="8" fill="#64748b">
              Large Surface-to-Volume Ratio
            </text>
            <text x="50" y="185" textAnchor="middle" fontSize="8" fill="#0284c7" fontWeight="bold">
              Rapid Thermal Response
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
