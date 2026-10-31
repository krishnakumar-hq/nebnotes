'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

export function PotentialDividerSensorSimulator() {
  const [isCurrentFlowing, setIsCurrentFlowing] = useState<boolean>(true);
  const [currentFlow, setCurrentFlow] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isCurrentFlowing) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setCurrentFlow((prev) => (prev + dt * 40) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isCurrentFlowing]);
  const [vin, setVin] = useState<number>(9.0); // Volts
  const [r1Fixed, setR1Fixed] = useState<number>(10); // kOhms
  const [sensorType, setSensorType] = useState<'ldr' | 'thermistor'>('ldr');
  const [stimulus, setStimulus] = useState<number>(50); // percentage (0 = dark/cold, 100 = bright/hot)

  // Calculate sensor resistance based on stimulus
  // LDR: 0% light -> 50 kOhm, 100% light -> 0.5 kOhm
  // NTC Thermistor: 0% temp -> 30 kOhm, 100% temp -> 0.3 kOhm
  const rSensorK =
    sensorType === 'ldr'
      ? 50 * Math.exp(-0.046 * stimulus) + 0.5
      : 30 * Math.exp(-0.045 * stimulus) + 0.3;

  const rTotalK = r1Fixed + rSensorK;
  const currentMA = vin / rTotalK;
  const vOut = (rSensorK / rTotalK) * vin;
  const vR1 = vin - vOut;

  const isTriggered = sensorType === 'ldr' ? vOut >= 4.5 : vOut <= 2.5;

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Potential Divider & Transducer Sensor Engine (CDC Section 23.10)
          </h3>
          <p className="text-sm text-slate-600">
            Explore how variable sensor resistance (Light-Dependent Resistor or NTC Thermistor) divides supply voltage to trigger automated circuits.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCurrentFlowing(!isCurrentFlowing)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isCurrentFlowing ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isCurrentFlowing ? 'Pause Circuit' : 'Play Circuit'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Controls */}
        <div className="space-y-4 rounded-xl bg-sky-50/50 p-4 border border-sky-100">
          <div>
            <label className="text-xs font-semibold text-sky-900 block mb-1.5">Sensor Transducer Type:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSensorType('ldr')}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition ${
                  sensorType === 'ldr'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                LDR (Light Sensor)
              </button>
              <button
                type="button"
                onClick={() => setSensorType('thermistor')}
                className={`py-2 px-3 rounded-xl text-xs font-bold transition ${
                  sensorType === 'thermistor'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                NTC (Temperature Sensor)
              </button>
            </div>
          </div>

          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>{sensorType === 'ldr' ? 'Light Intensity:' : 'Temperature:'}</span>
              <span className="font-mono text-sky-700">
                {sensorType === 'ldr' ? `${stimulus}% (Illumination)` : `${Math.round(stimulus)}°C`}
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={stimulus}
              onChange={(e) => setStimulus(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>{sensorType === 'ldr' ? 'Dark (Night)' : 'Cold (0°C)'}</span>
              <span>{sensorType === 'ldr' ? 'Bright Sunlight' : 'Boiling (100°C)'}</span>
            </div>
          </div>

          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Fixed Resistor (R₁):</span>
              <span className="font-mono text-sky-700">{r1Fixed} kΩ</span>
            </label>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={r1Fixed}
              onChange={(e) => setR1Fixed(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <label className="flex justify-between text-xs font-semibold text-sky-900">
              <span>Input Supply Voltage (V_in):</span>
              <span className="font-mono text-sky-700">{vin.toFixed(1)} V</span>
            </label>
            <input
              type="range"
              min="3"
              max="15"
              step="0.5"
              value={vin}
              onChange={(e) => setVin(parseFloat(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>
        </div>

        {/* Live Diagram and Display */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-4 text-white">
          {/* Circuit Visual */}
          <div className="relative flex items-center justify-center py-2 bg-slate-950/60 rounded-lg border border-slate-800">
            <svg viewBox="0 0 260 160" className="w-full max-w-[240px] h-36">
              {/* Supply rail */}
              <line x1="40" y1="20" x2="160" y2="20" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6,4" style={{ strokeDashoffset: isCurrentFlowing ? -currentFlow : 0 }} />
              <text x="35" y="15" fontSize="10" fill="#38bdf8" fontWeight="bold">+{vin.toFixed(1)}V</text>

              {/* R1 fixed resistor */}
              <line x1="100" y1="20" x2="100" y2="40" stroke="#38bdf8" strokeWidth="2" />
              <rect x="85" y="40" width="30" height="25" fill="#0284c7" rx="3" stroke="#38bdf8" />
              <text x="100" y="56" textAnchor="middle" fontSize="9" fill="#ffffff" fontWeight="bold">
                R₁ ({r1Fixed}k)
              </text>
              <line x1="100" y1="65" x2="100" y2="85" stroke="#38bdf8" strokeWidth="2" />

              {/* Node for V_out */}
              <circle cx="100" cy="85" r="4" fill="#f59e0b" />
              <line x1="100" y1="85" x2="180" y2="85" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,2" />
              <circle cx="180" cy="85" r="4" fill="#f59e0b" />
              <text x="190" y="89" fontSize="10" fill="#f59e0b" fontWeight="bold">
                V_out: {vOut.toFixed(2)}V
              </text>

              {/* Sensor transducer (R2) */}
              <rect x="85" y="85" width="30" height="25" fill="#f97316" rx="3" stroke="#fed7aa" />
              <text x="100" y="101" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="bold">
                {sensorType === 'ldr' ? 'LDR' : 'NTC'}
              </text>
              {/* Sensor indicator lines */}
              <line x1="120" y1="90" x2="112" y2="97" stroke="#fef08a" strokeWidth="1.5" />
              <line x1="124" y1="95" x2="116" y2="102" stroke="#fef08a" strokeWidth="1.5" />

              {/* Ground rail */}
              <line x1="100" y1="110" x2="100" y2="135" stroke="#64748b" strokeWidth="2" />
              <line x1="70" y1="135" x2="130" y2="135" stroke="#64748b" strokeWidth="2" />
              <line x1="80" y1="140" x2="120" y2="140" stroke="#64748b" strokeWidth="2" />
              <line x1="90" y1="145" x2="110" y2="145" stroke="#64748b" strokeWidth="2" />
              <text x="135" y="140" fontSize="9" fill="#94a3b8">0V (GND)</text>
            </svg>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Sensor Resistance:</span>
              <span className="text-sm font-bold text-amber-400 font-mono">
                {rSensorK.toFixed(2)} kΩ
              </span>
            </div>
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Divider Current:</span>
              <span className="text-sm font-bold text-sky-400 font-mono">
                {currentMA.toFixed(3)} mA
              </span>
            </div>
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Voltage across R₁:</span>
              <span className="text-sm font-bold text-slate-200 font-mono">
                {vR1.toFixed(2)} V
              </span>
            </div>
            <div className="bg-slate-800/80 p-2 rounded-lg border border-slate-700">
              <span className="text-slate-400 block text-[10px]">Trigger Status:</span>
              <span
                className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                  isTriggered ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-400'
                }`}
              >
                {isTriggered ? 'RELAY ACTIVE (ON)' : 'STANDBY (OFF)'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TerminalVoltageInternalResistanceGraphSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        Terminal Potential Difference versus Load Current (V = ε - Ir)
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        As load current increases, internal voltage drop (<MathRenderer inline content="I \cdot r" />) escalates, progressively reducing terminal voltage across external terminals.
      </p>

      <div className="flex justify-center bg-slate-50 p-4 rounded-xl border border-sky-100">
        <svg viewBox="0 0 320 180" className="w-full max-w-md h-44">
          {/* Shaded triangle of lost volts */}
          <polygon points="50,40 260,40 260,140" fill="#fecdd3" opacity="0.4" />

          {/* Axes */}
          <line x1="50" y1="140" x2="290" y2="140" stroke="#334155" strokeWidth="1.5" />
          <line x1="50" y1="140" x2="50" y2="20" stroke="#334155" strokeWidth="1.5" />
          <text x="295" y="144" fontSize="10" fill="#334155" fontWeight="bold">Current (I)</text>
          <text x="45" y="15" fontSize="10" fill="#334155" fontWeight="bold">p.d. (V)</text>

          {/* Intercepts */}
          <circle cx="50" cy="40" r="4" fill="#0284c7" />
          <text x="20" y="44" fontSize="10" fill="#0284c7" fontWeight="bold">ε (EMF)</text>

          <circle cx="260" cy="140" r="4" fill="#0284c7" />
          <text x="245" y="155" fontSize="9" fill="#0284c7" fontWeight="bold">I_sc = ε/r</text>

          {/* Characteristic Line */}
          <line x1="50" y1="40" x2="260" y2="140" stroke="#0284c7" strokeWidth="2.5" />

          {/* Lost volts indicator */}
          <line x1="180" y1="40" x2="180" y2="102" stroke="#e11d48" strokeWidth="1.5" strokeDasharray="3,2" />
          <text x="185" y="70" fontSize="9" fill="#e11d48" fontWeight="bold">Lost volts = Ir</text>

          {/* Gradient label */}
          <text x="120" y="105" fontSize="10" fill="#0369a1" fontWeight="bold">
            Gradient = -r
          </text>
        </svg>
      </div>
    </div>
  );
}

export function DriftVelocityConductorSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h4 className="text-base font-bold text-sky-950 mb-2">
        Microscopic Conduction Model: Thermal Agitation versus Drift Velocity
      </h4>
      <p className="text-xs text-slate-600 mb-4">
        Conduction electrons scatter randomly off stationary positive lattice ions at high speeds, slowly drifting opposite to the applied electric field vector.
      </p>

      <div className="flex justify-center bg-slate-900 p-4 rounded-xl border border-slate-800">
        <svg viewBox="0 0 340 160" className="w-full max-w-lg h-40">
          {/* Cylindrical conductor boundaries */}
          <rect x="40" y="30" width="260" height="100" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />

          {/* Positive metal lattice ions */}
          {[
            [70, 55], [120, 55], [170, 55], [220, 55], [270, 55],
            [95, 80], [145, 80], [195, 80], [245, 80],
            [70, 105], [120, 105], [170, 105], [220, 105], [270, 105],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="9" fill="#0284c7" />
              <text x={cx} y={cy + 3} textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">+</text>
            </g>
          ))}

          {/* Electron chaotic trajectory path */}
          <path
            d="M 260,80 L 225,58 L 190,83 L 140,57 L 95,82 L 65,78"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeDasharray="3,2"
          />
          <circle cx="65" cy="78" r="4" fill="#fbbf24" />
          <text x="60" y="70" fontSize="8" fill="#fbbf24" fontWeight="bold">e⁻</text>

          {/* Electric Field direction vector */}
          <line x1="60" y1="18" x2="280" y2="18" stroke="#38bdf8" strokeWidth="2" />
          <polygon points="280,14 290,18 280,22" fill="#38bdf8" />
          <text x="170" y="14" textAnchor="middle" fontSize="9" fill="#38bdf8" fontWeight="bold">
            Electric Field (E) →
          </text>

          {/* Net Drift direction vector */}
          <line x1="220" y1="142" x2="100" y2="142" stroke="#f59e0b" strokeWidth="2" />
          <polygon points="100,138 90,142 100,146" fill="#f59e0b" />
          <text x="160" y="154" textAnchor="middle" fontSize="9" fill="#f59e0b" fontWeight="bold">
            ← Mean Drift Velocity (v_d)
          </text>
        </svg>
      </div>
    </div>
  );
}
