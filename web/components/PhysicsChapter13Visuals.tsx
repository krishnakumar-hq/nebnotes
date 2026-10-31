'use client';

import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Info, Play, Pause, Flame, Gauge } from 'lucide-react';

/**
 * Interactive Gas Molecules Kinetic Simulation
 * Allows adjusting Temperature (T) and Volume (V) to observe molecular velocities,
 * wall collisions, and the resulting gas pressure in real-time.
 */
export function GasMoleculesSimulation() {
  const [temperature, setTemperature] = useState<number>(300); // 100 K to 600 K
  const [volumePercent, setVolumePercent] = useState<number>(80); // 40% to 100%
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Constants
  const NUM_MOLECULES = 40;
  const moleculesRef = useRef<
    Array<{ x: number; y: number; vx: number; vy: number; radius: number; color: string }>
  >([]);

  // Calculate pressure based on PV = nRT -> P proportional to T / V
  const normalizedVolume = volumePercent / 100;
  const calculatedPressure = ((temperature / 300) / normalizedVolume).toFixed(2);

  // Initialize molecules
  useEffect(() => {
    const molecules = [];
    const baseSpeed = Math.sqrt(temperature / 300) * 2;
    for (let i = 0; i < NUM_MOLECULES; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = (0.5 + Math.random()) * baseSpeed;
      molecules.push({
        x: 30 + Math.random() * 200,
        y: 30 + Math.random() * 140,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 4,
        color: i % 4 === 0 ? '#0284c7' : '#0369a1',
      });
    }
    moleculesRef.current = molecules;
  }, []);

  // Update speeds when temperature changes
  useEffect(() => {
    const speedFactor = Math.sqrt(temperature / 300);
    moleculesRef.current.forEach((m) => {
      const currentSpeed = Math.sqrt(m.vx * m.vx + m.vy * m.vy) || 1;
      const targetSpeed = (0.8 + Math.random() * 0.4) * 2.2 * speedFactor;
      m.vx = (m.vx / currentSpeed) * targetSpeed;
      m.vy = (m.vy / currentSpeed) * targetSpeed;
    });
  }, [temperature]);

  // Animation frame loop
  useEffect(() => {
    let animId: number;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      const activeWidth = width * (volumePercent / 100);

      ctx.clearRect(0, 0, width, height);

      // Draw background container
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, width, height);

      // Draw active gas chamber
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(10, 10, activeWidth - 20, height - 20);

      // Draw chamber borders
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, activeWidth - 20, height - 20);

      // Draw movable piston
      ctx.fillStyle = '#64748b';
      ctx.fillRect(activeWidth - 14, 8, 8, height - 16);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(activeWidth - 14, 8, 8, height - 16);

      // Draw piston handle
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(activeWidth - 6, height / 2 - 6, 25, 12);

      if (isRunning) {
        moleculesRef.current.forEach((m) => {
          m.x += m.vx;
          m.y += m.vy;

          // Left wall collision
          if (m.x - m.radius <= 10) {
            m.x = 10 + m.radius;
            m.vx = -m.vx;
          }
          // Piston (Right wall) collision
          if (m.x + m.radius >= activeWidth - 14) {
            m.x = activeWidth - 14 - m.radius;
            m.vx = -m.vx;
          }
          // Top wall collision
          if (m.y - m.radius <= 10) {
            m.y = 10 + m.radius;
            m.vy = -m.vy;
          }
          // Bottom wall collision
          if (m.y + m.radius >= height - 10) {
            m.y = height - 10 - m.radius;
            m.vy = -m.vy;
          }
        });
      }

      // Draw molecules
      moleculesRef.current.forEach((m) => {
        // Molecule body
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, 2 * Math.PI);
        ctx.fillStyle = m.color;
        ctx.fill();

        // Molecule glow
        ctx.beginPath();
        ctx.arc(m.x - 1, m.y - 1, m.radius * 0.4, 0, 2 * Math.PI);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isRunning, volumePercent, temperature]);

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Interactive Kinetic Theory Simulation
          </span>
          <h4 className="mt-1 text-base font-bold text-slate-800">
            Gas Pressure, Molecular Velocity, and P-V-T Behavior
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-white px-3 py-1.5 text-xs font-semibold text-sky-700 shadow-2xs hover:bg-sky-50"
          >
            {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isRunning ? 'Pause' : 'Resume'}
          </button>
          <button
            onClick={() => {
              setTemperature(300);
              setVolumePercent(80);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Display */}
        <div className="lg:col-span-2 flex flex-col items-center">
          <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-inner">
            <canvas
              ref={canvasRef}
              width={520}
              height={260}
              className="w-full h-auto block"
            />
          </div>
          <p className="mt-2 text-center text-xs text-slate-500">
            Molecules undergo continuous elastic collisions with walls, transferring momentum and creating macroscopic pressure.
          </p>
        </div>

        {/* Controls & Gauges */}
        <div className="space-y-4">
          <div className="rounded-xl border border-sky-100 bg-white p-3.5 shadow-2xs space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-amber-500" /> Temperature (T):
                </span>
                <span className="text-sky-700 font-mono font-bold">{temperature} K</span>
              </div>
              <input
                type="range"
                min="100"
                max="600"
                step="10"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>100 K (Cold)</span>
                <span>300 K</span>
                <span>600 K (Hot)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Chamber Volume (V):</span>
                <span className="text-sky-700 font-mono font-bold">{volumePercent}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="100"
                step="5"
                value={volumePercent}
                onChange={(e) => setVolumePercent(Number(e.target.value))}
                className="mt-1.5 w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>40% (Compressed)</span>
                <span>80%</span>
                <span>100% (Expanded)</span>
              </div>
            </div>
          </div>

          {/* Real-Time Pressure Output Badge */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
              <Gauge className="h-4 w-4 text-sky-600" />
              <span>Calculated Pressure (P ∝ T / V)</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-black font-mono text-sky-800">
                {calculatedPressure}
              </span>
              <span className="text-xs font-semibold text-sky-600">atm (relative)</span>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-600 leading-relaxed">
              At higher temperature, molecules move faster (average kinetic energy proportional to T), striking walls harder and more frequently.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3 text-xs text-slate-600 border border-slate-100">
        <Info className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
        <p>
          <strong>Kinetic Derivation Link:</strong> Microscopic pressure originates from the momentum change &Delta;p = 2mu on container walls, leading to the fundamental relation P = (1/3)&rho;C<sub>rms</sub>&sup2; = (2/3)E<sub>v</sub>.
        </p>
      </div>
    </div>
  );
}

/**
 * Pressure Derivation Cubical Container SVG
 * Illustrates the mechanical derivation of P = 1/3 * rho * C_rms^2
 */
export function PressureDerivationCubeSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Theoretical Diagram
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Kinetic Pressure Derivation: Molecular Momentum Transfer on Box Face
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 460 260"
          className="w-full max-w-md h-auto"
          aria-label="Cube diagram for gas pressure derivation"
        >
          {/* Back faces */}
          <polygon points="70,190 70,60 190,20 190,150" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <polygon points="190,150 190,20 370,20 370,150" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />

          {/* Bottom face */}
          <polygon points="70,190 190,150 370,150 250,190" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5" />

          {/* Highlight Target Wall Face A1 (Perpendicular to x-axis at x = L) */}
          <polygon points="250,190 370,150 370,20 250,60" fill="#bae6fd" fillOpacity="0.6" stroke="#0284c7" strokeWidth="2.5" />

          {/* Front left face */}
          <polygon points="70,190 250,190 250,60 70,60" fill="#e0f2fe" fillOpacity="0.3" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Top face */}
          <polygon points="70,60 250,60 370,20 190,20" fill="#f8fafc" fillOpacity="0.4" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Coordinate axes */}
          <line x1="70" y1="190" x2="320" y2="190" stroke="#0f172a" strokeWidth="2" strokeDasharray="3,3" />
          <polygon points="325,190 315,186 315,194" fill="#0f172a" />
          <text x="330" y="195" fontSize="12" fontWeight="bold" fill="#0f172a">x</text>

          <line x1="70" y1="190" x2="70" y2="30" stroke="#0f172a" strokeWidth="2" strokeDasharray="3,3" />
          <polygon points="70,25 66,35 74,35" fill="#0f172a" />
          <text x="65" y="20" fontSize="12" fontWeight="bold" fill="#0f172a">y</text>

          <line x1="70" y1="190" x2="180" y2="153" stroke="#0f172a" strokeWidth="2" strokeDasharray="3,3" />
          <polygon points="185,151 175,150 178,158" fill="#0f172a" />
          <text x="190" y="150" fontSize="12" fontWeight="bold" fill="#0f172a">z</text>

          {/* Side length L labels */}
          <line x1="70" y1="205" x2="250" y2="205" stroke="#64748b" strokeWidth="1.5" />
          <line x1="70" y1="200" x2="70" y2="210" stroke="#64748b" strokeWidth="1.5" />
          <line x1="250" y1="200" x2="250" y2="210" stroke="#64748b" strokeWidth="1.5" />
          <text x="155" y="220" fontSize="12" fontWeight="bold" fill="#475569">Length = L</text>

          {/* Molecule moving towards wall A1 */}
          <circle cx="170" cy="120" r="6" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
          <text x="155" y="110" fontSize="11" fontWeight="bold" fill="#0369a1">m</text>

          {/* Incident velocity arrow */}
          <line x1="176" y1="120" x2="280" y2="120" stroke="#dc2626" strokeWidth="2" />
          <polygon points="285,120 275,116 275,124" fill="#dc2626" />
          <text x="210" y="112" fontSize="11" fontWeight="bold" fill="#dc2626">+u₁</text>

          {/* Rebound velocity arrow */}
          <line x1="280" y1="135" x2="190" y2="135" stroke="#16a34a" strokeWidth="2" strokeDasharray="4,2" />
          <polygon points="185,135 195,131 195,139" fill="#16a34a" />
          <text x="220" y="148" fontSize="11" fontWeight="bold" fill="#16a34a">-u₁</text>

          {/* Wall A1 label */}
          <text x="310" y="90" fontSize="12" fontWeight="bold" fill="#0369a1">Face A₁</text>
          <text x="300" y="105" fontSize="10" fill="#0369a1">Area = L²</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-100">
            <strong className="text-sky-900 block mb-1">Momentum Exchange:</strong>
            <p className="font-mono text-slate-800">Δp = (-mu₁) - (mu₁) = -2mu₁</p>
            <p className="mt-0.5 text-[11px] text-slate-600">Wall receives impulse: +2mu₁</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
            <strong className="text-slate-800 block mb-1">Collision Frequency:</strong>
            <p className="font-mono text-slate-700">Δt = 2L / u₁</p>
            <p className="mt-0.5 text-[11px] text-slate-600">Force per molecule: f₁ = mu₁² / L</p>
          </div>
          <div className="rounded-lg bg-emerald-50 p-2.5 border border-emerald-100">
            <strong className="text-emerald-900 block mb-1">Isotropy & Final Result:</strong>
            <p className="font-mono text-emerald-800">u² = v² = w² = (1/3) C_rms²</p>
            <p className="mt-0.5 font-bold font-mono text-emerald-700">P = (1/3) ρ C_rms²</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Maxwell-Boltzmann Molecular Speed Distribution SVG
 * Displays the distribution curves at temperatures T1 and T2 (T2 > T1),
 * marking v_mp, v_avg, and C_rms.
 */
export function MaxwellSpeedDistributionSVG() {
  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="border-b border-sky-100 pb-2">
        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-bold text-sky-800">
          Statistical Graph
        </span>
        <h4 className="mt-1 text-sm font-bold text-slate-800">
          Maxwell-Boltzmann Molecular Speed Distribution Curves
        </h4>
      </div>

      <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-6">
        <svg
          viewBox="0 0 460 250"
          className="w-full max-w-md h-auto"
          aria-label="Maxwell Boltzmann distribution curves at two temperatures"
        >
          {/* Axes */}
          <line x1="50" y1="210" x2="430" y2="210" stroke="#334155" strokeWidth="2" />
          <polygon points="435,210 425,206 425,214" fill="#334155" />
          <text x="360" y="235" fontSize="12" fontWeight="bold" fill="#334155">Molecular Speed (v)</text>

          <line x1="50" y1="210" x2="50" y2="20" stroke="#334155" strokeWidth="2" />
          <polygon points="50,15 46,25 54,25" fill="#334155" />
          <text x="15" y="30" fontSize="11" fontWeight="bold" fill="#334155" transform="rotate(-90 15,30)">
            Fraction of Molecules N(v)
          </text>

          {/* Curve 1: Lower Temperature T1 */}
          <path
            d="M 50,210 Q 90,40 140,40 T 260,210"
            fill="none"
            stroke="#0284c7"
            strokeWidth="2.5"
          />
          <text x="150" y="35" fontSize="11" fontWeight="bold" fill="#0284c7">T₁ (Lower Temp)</text>

          {/* Curve 2: Higher Temperature T2 (T2 > T1 - broader, lower peak shifted right) */}
          <path
            d="M 50,210 Q 120,100 200,100 T 390,210"
            fill="none"
            stroke="#ea580c"
            strokeWidth="2.5"
            strokeDasharray="4,2"
          />
          <text x="250" y="95" fontSize="11" fontWeight="bold" fill="#ea580c">T₂ &gt; T₁ (Higher Temp)</text>

          {/* Characteristic speeds for Curve 1 */}
          {/* v_mp (peak of T1) at x = 115 */}
          <line x1="115" y1="40" x2="115" y2="210" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="95" y="225" fontSize="10" fontWeight="bold" fill="#0284c7">v_mp</text>

          {/* v_avg at x = 130 */}
          <line x1="130" y1="48" x2="130" y2="210" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="125" y="225" fontSize="10" fontWeight="bold" fill="#64748b">v_avg</text>

          {/* C_rms at x = 145 */}
          <line x1="145" y1="60" x2="145" y2="210" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="145" y="225" fontSize="10" fontWeight="bold" fill="#16a34a">C_rms</text>

          {/* Origin */}
          <text x="42" y="222" fontSize="11" fill="#64748b">0</text>
        </svg>

        <div className="max-w-xs space-y-2 text-xs text-slate-700">
          <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-100">
            <span className="font-bold text-sky-900 block mb-0.5">Speed Relationship:</span>
            <p className="font-mono text-slate-800">v_mp &lt; v_avg &lt; C_rms</p>
            <p className="mt-1 text-[11px] text-slate-600">
              Ratio: $1 : 1.128 : 1.224$
            </p>
          </div>
          <div className="rounded-lg bg-amber-50 p-2.5 border border-amber-100">
            <span className="font-bold text-amber-900 block mb-0.5">Effect of Increasing Temperature:</span>
            <p className="text-[11px] text-slate-600">
              Peak shifts to the right (higher speeds), and the curve flattens to maintain constant area (= N<sub>total</sub>).
            </p>
          </div>
          <div className="rounded-lg bg-emerald-50 p-2.5 border border-emerald-100 text-[11px] text-slate-600">
            <strong className="text-emerald-900">At T = 0 K:</strong> All molecules are strictly at rest (C<sub>rms</sub> = 0).
          </div>
        </div>
      </div>
    </div>
  );
}
