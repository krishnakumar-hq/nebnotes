'use client';

import { MathRenderer } from './MathRenderer';
import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Info, Flame, Droplets, Play, Pause } from 'lucide-react';

/**
 * Interactive Method of Mixtures Calorimetry Simulation
 * Shows adding ice at 0 °C into warm water, dynamic thermal energy exchange,
 * and resulting equilibrium temperature and final phase content.
 */
export function CalorimetryMixtureAnimation() {
  const [iceGrams, setIceGrams] = useState<number>(20);
  const [waterTempC, setWaterTempC] = useState<number>(60);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [simStep, setSimStep] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isSimulating) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setSimStep((s) => (s + dt * 2) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isSimulating]);
  const waterGrams = 100;

  // Constants
  const Lf = 336; // J/g
  const cWater = 4.2; // J/(g·°C)

  // Energy needed to melt all ice: Q_melt = m_ice * Lf
  const Q_melt = iceGrams * Lf;
  // Energy released if water cools to 0 °C: Q_water = m_water * c * T
  const Q_water = waterGrams * cWater * waterTempC;

  let finalTemp = 0;
  let remainingIce = 0;
  let finalWater = 0;

  if (Q_water >= Q_melt) {
    // All ice melts! Remaining heat warms total water (waterGrams + iceGrams)
    const excessHeat = Q_water - Q_melt;
    finalTemp = excessHeat / ((waterGrams + iceGrams) * cWater);
    remainingIce = 0;
    finalWater = waterGrams + iceGrams;
  } else {
    // Not enough heat to melt all ice. Final temp is strictly 0 °C!
    finalTemp = 0;
    const meltedIce = Q_water / Lf;
    remainingIce = iceGrams - meltedIce;
    finalWater = waterGrams + meltedIce;
  }

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Interactive Thermal Mixture Simulation
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Method of Mixtures: Ice & Water Calorimetry Equilibrium
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isSimulating ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}
            {isSimulating ? 'Pause Exchange' : 'Play Exchange'}
          </button>
          <button
            onClick={() => {
              setIceGrams(20);
              setWaterTempC(60);
              setSimStep(0);
              setIsSimulating(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Animated Calorimeter Vessel SVG */}
        <div className="lg:col-span-6 flex justify-center bg-slate-900/5 rounded-xl p-4 border border-slate-200/60 min-h-[260px]">
          <svg viewBox="0 0 300 240" className="w-full max-w-[300px] h-[240px]">
            {/* Wooden Outer Insulating Box */}
            <rect x="40" y="30" width="220" height="190" rx="8" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <text x="150" y="210" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="bold">
              Insulated Wooden Box
            </text>

            {/* Glass Wool Thermal Insulation */}
            <rect x="52" y="42" width="196" height="155" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" />

            {/* Inner Copper Calorimeter */}
            <rect x="70" y="60" width="160" height="130" rx="6" fill="#f97316" stroke="#c2410c" strokeWidth="2" opacity="0.85" />

            {/* Liquid Water in Calorimeter */}
            <rect
              x="76"
              y={100}
              width="148"
              height="84"
              rx="4"
              fill={finalTemp > 20 ? '#38bdf8' : '#7dd3fc'}
              opacity="0.85"
            />

            {/* Ice Cubes Floating */}
            {remainingIce > 0 ? (
              <g transform="translate(130, 95)">
                <rect x="-20" y="-10" width="22" height="20" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                <rect x="5" y="-12" width="20" height="18" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                <text x="5" y="24" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0369a1">
                  {remainingIce.toFixed(1)}g Ice Unmelted
                </text>
              </g>
            ) : (
              <g transform="translate(150, 130)">
                <text x="0" y="0" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369a1">
                  All Ice Melted!
                </text>
              </g>
            )}

            {/* Stirrer Handle */}
            <line x1="100" y1="20" x2="100" y2="175" stroke="#78350f" strokeWidth="3" />
            <ellipse cx="100" cy="175" rx="14" ry="4" fill="#78350f" />

            {/* Thermometer Stem */}
            <rect x="195" y="15" width="8" height="150" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
            <rect x="197" y={15 + 150 - (finalTemp / 100) * 120} width="4" height={(finalTemp / 100) * 120} fill="#dc2626" />
            <circle cx="199" cy="168" r="7" fill="#dc2626" />
            <text x="215" y="30" fontSize="10" fontWeight="bold" fill="#dc2626">
              {finalTemp.toFixed(1)} °C
            </text>
          </svg>
        </div>

        {/* Real-time Interactive Control Sliders */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl bg-white p-4 border border-sky-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="ice-slider">Ice Added at 0 °C: {iceGrams} g</label>
              <span className="text-sky-700 font-mono font-bold">{Q_melt.toLocaleString()} J needed to melt</span>
            </div>
            <input
              id="ice-slider"
              type="range"
              min="5"
              max="80"
              step="5"
              value={iceGrams}
              onChange={(e) => setIceGrams(parseInt(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />

            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 pt-2 border-t border-slate-100">
              <label htmlFor="water-temp-slider">Initial Water Temp (100g water): {waterTempC} °C</label>
              <span className="text-amber-700 font-mono font-bold">{Q_water.toLocaleString()} J available</span>
            </div>
            <input
              id="water-temp-slider"
              type="range"
              min="10"
              max="90"
              step="5"
              value={waterTempC}
              onChange={(e) => setWaterTempC(parseInt(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Final Temperature</span>
              <p className="mt-1 text-xl font-extrabold text-sky-800 font-mono">
                {finalTemp.toFixed(1)} <span className="text-sm font-normal text-slate-600">°C</span>
              </p>
              <span className="text-[11px] text-slate-500">
                {finalTemp === 0 ? 'Ice-Water Mixture at 0°C' : 'All Liquid Water'}
              </span>
            </div>
            <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Final Contents</span>
              <p className="mt-1 text-sm font-extrabold text-slate-800 font-mono">
                {finalWater.toFixed(1)}g Water
              </p>
              <span className="text-[11px] text-slate-500 font-mono">
                {remainingIce > 0 ? `${remainingIce.toFixed(1)}g ice remaining` : '0g ice remaining'}
              </span>
            </div>
          </div>

          <div className="rounded-xl p-3 text-xs leading-relaxed border bg-sky-50 border-sky-200 text-sky-900">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-sky-700" />
              <div>
                <strong>Principle of Calorimetry:</strong> Heat lost by warm water equals heat gained to melt ice (<MathRenderer inline content="m L_f" />) plus sensible heat to warm melt-water. If available heat is insufficient to melt all ice, the equilibrium temperature remains pinned at exactly <strong>0 °C</strong>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Water Phase Heating Curve SVG Graph (-30 °C to 120 °C)
 */
export function WaterPhaseHeatingCurveSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          CDC Fig 11.6
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Temperature vs Energy Added Curve for 1.00 g of Water
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 420 250" className="w-full max-w-[420px] h-auto">
          {/* Axes */}
          <line x1="50" y1="210" x2="390" y2="210" stroke="#334155" strokeWidth="2" />
          <line x1="50" y1="210" x2="50" y2="20" stroke="#334155" strokeWidth="2" />
          <text x="360" y="228" fontSize="10" fontWeight="bold" fill="#334155">Energy (J)</text>
          <text x="20" y="25" fontSize="10" fontWeight="bold" fill="#334155" transform="rotate(-90 20 25)">Temp (°C)</text>

          {/* Guidelines */}
          <line x1="50" y1="160" x2="390" y2="160" stroke="#94a3b8" strokeDasharray="3 3" />
          <text x="25" y="163" fontSize="9" fill="#0284c7" fontWeight="bold">0 °C</text>

          <line x1="50" y1="70" x2="390" y2="70" stroke="#94a3b8" strokeDasharray="3 3" />
          <text x="15" y="73" fontSize="9" fill="#dc2626" fontWeight="bold">100 °C</text>

          {/* Heating Curve Paths:
              A: Warming ice from -30°C (x=50, y=190) to 0°C (x=80, y=160)
              B: Melting plateau at 0°C (x=80 to x=150, y=160)
              C: Heating liquid water from 0°C to 100°C (x=150, y=160 to x=220, y=70)
              D: Boiling plateau at 100°C (x=220 to x=350, y=70)
              E: Heating steam (x=350, y=70 to x=380, y=30)
          */}
          <polyline
            points="50,190 80,160 150,160 220,70 350,70 380,30"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Stage Labels */}
          <text x="60" y="185" fontSize="9" fontWeight="bold" fill="#0369a1">A: Ice</text>
          <text x="110" y="150" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0284c7">B: Melting (Lf)</text>
          <text x="175" y="110" fontSize="9" fontWeight="bold" fill="#0369a1">C: Water</text>
          <text x="285" y="60" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#dc2626">D: Vaporization (Lv)</text>
          <text x="365" y="45" fontSize="9" fontWeight="bold" fill="#991b1b">E: Steam</text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Newton's Law of Cooling Curve SVG Graph
 */
export function NewtonsLawCoolingGraphSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          CDC Fig 11.2 (b)
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Newton’s Law of Cooling: Exponential Temperature Decay
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
          {/* Axes */}
          <line x1="45" y1="180" x2="300" y2="180" stroke="#334155" strokeWidth="2" />
          <line x1="45" y1="180" x2="45" y2="20" stroke="#334155" strokeWidth="2" />
          <text x="270" y="198" fontSize="9" fontWeight="bold" fill="#334155">Time (t)</text>
          <text x="20" y="25" fontSize="9" fontWeight="bold" fill="#334155" transform="rotate(-90 20 25)">Temp (T)</text>

          {/* Surrounding Ambient Temperature Asymptote */}
          <line x1="45" y1="150" x2="300" y2="150" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="220" y="142" fontSize="9" fill="#64748b" fontWeight="bold">Ambient Temp T₀</text>

          {/* Exponential Decay Curve */}
          <path
            d="M 45 40 Q 110 135 300 150"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <text x="80" y="60" fontSize="9" fontWeight="bold" fill="#0369a1">
            Rapid initial cooling
          </text>
          <text x="170" y="115" fontSize="9" fontWeight="bold" fill="#0369a1">
            Gradual tailing off
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Water Phase Diagram (P-T) SVG
 */
export function PhaseDiagramWaterSVG() {
  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          CDC Fig 11.8
        </span>
        <h4 className="mt-1 text-base font-bold text-slate-800">
          Water Phase Diagram (P-T) & Triple Point
        </h4>
      </div>
      <div className="mt-4 flex justify-center bg-slate-50/70 rounded-xl p-4 border border-slate-200">
        <svg viewBox="0 0 340 220" className="w-full max-w-[340px] h-auto">
          {/* Axes */}
          <line x1="40" y1="180" x2="300" y2="180" stroke="#334155" strokeWidth="2" />
          <line x1="40" y1="180" x2="40" y2="20" stroke="#334155" strokeWidth="2" />
          <text x="260" y="198" fontSize="9" fontWeight="bold" fill="#334155">Temp (T)</text>
          <text x="20" y="25" fontSize="9" fontWeight="bold" fill="#334155" transform="rotate(-90 20 25)">Pressure (P)</text>

          {/* Triple Point at (130, 110) */}
          {/* Sublimation curve: (40, 170) -> (130, 110) */}
          <path d="M 40 170 Q 90 145 130 110" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          {/* Fusion curve (negatively sloped!): (130, 110) -> (115, 30) */}
          <path d="M 130 110 L 115 30" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          {/* Vaporization curve: (130, 110) -> (260, 45) */}
          <path d="M 130 110 Q 190 70 260 45" fill="none" stroke="#0284c7" strokeWidth="2.5" />

          {/* Triple point marker */}
          <circle cx="130" cy="110" r="5" fill="#dc2626" />
          <text x="140" y="118" fontSize="9" fontWeight="bold" fill="#dc2626">
            Triple Point (0.01 °C, 4.58 mm Hg)
          </text>

          {/* Region Labels */}
          <text x="75" y="80" fontSize="11" fontWeight="bold" fill="#0369a1">Solid (Ice)</text>
          <text x="175" y="60" fontSize="11" fontWeight="bold" fill="#0284c7">Liquid</text>
          <text x="210" y="140" fontSize="11" fontWeight="bold" fill="#d97706">Vapor</text>
        </svg>
      </div>
    </div>
  );
}
