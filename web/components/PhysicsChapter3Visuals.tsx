'use client';

import React, { useState, useMemo } from 'react';
import { MathRenderer } from './MathRenderer';
import {
  Activity,
  Move,
  Maximize2,
  RotateCw,
  Sliders,
  CheckCircle2,
  Info,
  Layers,
  Sparkles,
  ArrowRight,
  Play,
  RotateCcw,
} from 'lucide-react';

/**
 * 1. Distance versus Displacement Interactive Visual
 */
export function DistanceDisplacementVisual() {
  const [mode, setMode] = useState<'curved' | 'circular' | 'rectilinear'>('curved');

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Path Geometry</span>
          <h4 className="text-base font-bold text-slate-900">Scalar Path Length vs. Vector Displacement</h4>
        </div>
        <div className="flex gap-1.5 rounded-xl bg-sky-50 p-1 border border-sky-200 text-xs">
          <button
            onClick={() => setMode('curved')}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
              mode === 'curved' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Curved Trajectory
          </button>
          <button
            onClick={() => setMode('circular')}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
              mode === 'circular' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Closed Circle
          </button>
          <button
            onClick={() => setMode('rectilinear')}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
              mode === 'rectilinear' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            1D Rectilinear
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/80 p-4 border border-slate-200">
          <svg viewBox="0 0 360 210" className="w-full max-w-md h-auto overflow-visible">
            {mode === 'curved' && (
              <g>
                {/* Curved path */}
                <path
                  d="M 50 150 C 90 40, 180 180, 300 70"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3"
                  strokeDasharray="5 4"
                />
                {/* Straight displacement vector */}
                <line
                  x1="50"
                  y1="150"
                  x2="295"
                  y2="73"
                  stroke="#0f172a"
                  strokeWidth="2.5"
                  markerEnd="url(#arrowhead-black)"
                />
                {/* Points */}
                <circle cx="50" cy="150" r="5" fill="#0284c7" />
                <text x="35" y="170" className="text-xs font-bold fill-slate-800">
                  Initial A (0,0)
                </text>
                <circle cx="300" cy="70" r="5" fill="#0f172a" />
                <text x="290" y="55" className="text-xs font-bold fill-slate-800">
                  Final B (250, 80)
                </text>
                {/* Labels */}
                <text x="140" y="75" className="text-[11px] font-semibold fill-sky-700">
                  Actual Path (Distance d = 345 m)
                </text>
                <text x="150" y="130" className="text-[11px] font-bold fill-slate-900">
                  Displacement s⃗ = 262 m [53° N of E]
                </text>
              </g>
            )}

            {mode === 'circular' && (
              <g>
                {/* Circular track */}
                <circle cx="180" cy="105" r="70" fill="none" stroke="#0284c7" strokeWidth="3" strokeDasharray="5 4" />
                {/* Starting / Ending point */}
                <circle cx="250" cy="105" r="6" fill="#0f172a" />
                <text x="260" y="110" className="text-xs font-bold fill-slate-900">
                  Start & Finish Point
                </text>
                {/* Arrow along circle */}
                <path d="M 180 35 A 70 70 0 0 1 250 105" fill="none" stroke="#0284c7" strokeWidth="3" />
                <text x="135" y="105" className="text-[11px] font-bold fill-sky-800 text-center">
                  Radius r = 25 m
                </text>
                <text x="130" y="125" className="text-[10px] font-semibold fill-slate-600">
                  Distance d = 2πr = 157 m
                </text>
                <text x="130" y="140" className="text-[11px] font-bold fill-emerald-700">
                  Net Displacement s⃗ = 0 m
                </text>
              </g>
            )}

            {mode === 'rectilinear' && (
              <g>
                {/* Straight line path */}
                <line x1="50" y1="105" x2="300" y2="105" stroke="#0284c7" strokeWidth="4" />
                <circle cx="50" cy="105" r="5" fill="#0284c7" />
                <text x="40" y="130" className="text-xs font-bold fill-slate-800">
                  Origin (0 m)
                </text>
                <circle cx="300" cy="105" r="5" fill="#0f172a" />
                <text x="270" y="130" className="text-xs font-bold fill-slate-800">
                  Target (+250 m)
                </text>
                <text x="120" y="90" className="text-[11px] font-bold fill-emerald-800">
                  Distance d = |Displacement s⃗| = 250 m
                </text>
                <text x="110" y="150" className="text-[10px] font-semibold fill-slate-600">
                  Equality strictly holds for straight line motion without reversal.
                </text>
              </g>
            )}

            <defs>
              <marker id="arrowhead-black" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#0f172a" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-sky-50/50 p-4 border border-sky-100 text-xs space-y-3">
          <div>
            <span className="font-bold uppercase tracking-wider text-[10px] text-sky-800 block mb-1">
              Kinematic Metrics
            </span>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between border-b border-sky-100 pb-1">
                <span>Total Distance (d):</span>
                <strong className="text-sky-900 font-mono">
                  {mode === 'curved' ? '345 m' : mode === 'circular' ? '157 m' : '250 m'}
                </strong>
              </div>
              <div className="flex justify-between border-b border-sky-100 pb-1">
                <span>Displacement Magnitude:</span>
                <strong className="text-sky-900 font-mono">
                  {mode === 'curved' ? '262 m' : mode === 'circular' ? '0 m' : '250 m'}
                </strong>
              </div>
              <div className="flex justify-between border-b border-sky-100 pb-1">
                <span>Relation:</span>
                <strong className="text-emerald-800 font-bold">
                  {mode === 'curved' ? 'd > |s⃗|' : mode === 'circular' ? 'd > 0, |s⃗| = 0' : 'd = |s⃗|'}
                </strong>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-3 border border-sky-200 text-[11px] text-slate-600 space-y-1">
            <strong>Fundamental Rule:</strong> Distance is scalar path length; displacement is vector coordinate
            separation. In all paths, <MathRenderer content="$d \ge |\vec{s}|$" />.
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. Speed versus Velocity Directional Track Visual (Fig 3.1)
 */
export function SpeedVelocityVisual() {
  const [speed, setSpeed] = useState<number>(300);
  const [direction, setDirection] = useState<'east' | 'west'>('east');

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Vector Directionality</span>
          <h4 className="text-base font-bold text-slate-900">Directional Velocity vs. Scalar Speed (Fig 3.1)</h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDirection(direction === 'east' ? 'west' : 'east')}
            className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-900 hover:bg-sky-100 transition-all flex items-center gap-1.5"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Flip Direction ({direction === 'east' ? 'Heading East' : 'Heading West'})
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/80 p-4 border border-slate-200">
          <svg viewBox="0 0 380 180" className="w-full max-w-md h-auto overflow-visible">
            {/* Highway road */}
            <rect x="20" y="60" width="340" height="60" rx="6" fill="#334155" />
            <line x1="20" y1="90" x2="360" y2="90" stroke="#f8fafc" strokeWidth="2" strokeDasharray="12 10" />

            {/* Vehicle body */}
            <g transform={direction === 'east' ? 'translate(140, 68)' : 'translate(220, 68) scale(-1, 1)'}>
              <rect x="0" y="0" width="80" height="30" rx="6" fill="#0284c7" />
              <rect x="15" y="4" width="40" height="15" rx="3" fill="#e0f2fe" />
              <circle cx="18" cy="30" r="7" fill="#0f172a" />
              <circle cx="62" cy="30" r="7" fill="#0f172a" />
            </g>

            {/* Velocity arrow */}
            {direction === 'east' ? (
              <g transform="translate(140, 45)">
                <line x1="0" y1="0" x2="80" y2="0" stroke="#059669" strokeWidth="3" markerEnd="url(#arrow-green)" />
                <text x="15" y="-8" className="text-xs font-bold fill-emerald-800">
                  +300 km/h [East]
                </text>
              </g>
            ) : (
              <g transform="translate(220, 45)">
                <line x1="0" y1="0" x2="-80" y2="0" stroke="#dc2626" strokeWidth="3" markerEnd="url(#arrow-red)" />
                <text x="-95" y="-8" className="text-xs font-bold fill-rose-800">
                  -300 km/h [West]
                </text>
              </g>
            )}

            {/* Direction markers */}
            <text x="30" y="145" className="text-[11px] font-bold fill-slate-500">
              [West: Negative Axis]
            </text>
            <text x="270" y="145" className="text-[11px] font-bold fill-slate-500">
              [East: Positive Axis]
            </text>

            <defs>
              <marker id="arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#059669" />
              </marker>
              <marker id="arrow-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#dc2626" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-sky-50/50 p-4 border border-sky-100 text-xs space-y-3">
          <div>
            <span className="font-bold uppercase tracking-wider text-[10px] text-sky-800 block mb-1">
              Speedometer vs Vector
            </span>
            <div className="space-y-2 text-slate-800">
              <div className="rounded-xl bg-white p-2.5 border border-sky-200">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Scalar Speedometer:</span>
                <strong className="text-base font-bold text-sky-900">{speed} km/h</strong>
                <span className="text-[10px] text-slate-500 block">Magnitude only, invariant of direction.</span>
              </div>
              <div className="rounded-xl bg-white p-2.5 border border-sky-200">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Vector Velocity:</span>
                <strong className={`text-base font-bold ${direction === 'east' ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {direction === 'east' ? `+${speed} km/h [E]` : `-${speed} km/h [W]`}
                </strong>
                <span className="text-[10px] text-slate-500 block">Includes sign indicating orientation.</span>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-sky-100">
            <strong>Conclusion:</strong> Two cars cruising at identical 300 km/h speeds have opposite
            velocities if moving in opposite directions.
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. Interactive Motion Graphs Visual (x-t, v-t, a-t with slope and area)
 */
export function MotionGraphsVisual() {
  const [activeTab, setActiveTab] = useState<'st' | 'vt' | 'at'>('vt');
  const [time, setTime] = useState<number>(6);

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Kinematic Graph Analysis</span>
          <h4 className="text-base font-bold text-slate-900">Slopes, Tangents & Definite Areas</h4>
        </div>
        <div className="flex gap-1.5 rounded-xl bg-sky-50 p-1 border border-sky-200 text-xs">
          <button
            onClick={() => setActiveTab('st')}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
              activeTab === 'st' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Position-Time (s-t)
          </button>
          <button
            onClick={() => setActiveTab('vt')}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
              activeTab === 'vt' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Velocity-Time (v-t)
          </button>
          <button
            onClick={() => setActiveTab('at')}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
              activeTab === 'at' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Acceleration-Time (a-t)
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/80 p-4 border border-slate-200">
          <svg viewBox="0 0 380 220" className="w-full max-w-md h-auto overflow-visible">
            {/* Axes */}
            <line x1="40" y1="180" x2="350" y2="180" stroke="#64748b" strokeWidth="2" />
            <line x1="40" y1="20" x2="40" y2="180" stroke="#64748b" strokeWidth="2" />

            <text x="330" y="200" className="text-xs font-bold fill-slate-700">
              Time t (s)
            </text>

            {activeTab === 'st' && (
              <g>
                <text x="25" y="20" className="text-xs font-bold fill-slate-700" transform="rotate(-90, 25, 20)">
                  Position s (m)
                </text>
                {/* s-t curve: parabolic rise, linear cruise, flattening */}
                <path
                  d="M 40 180 Q 120 180, 160 110 T 260 50 L 330 50"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3"
                />
                {/* Tangent line at t=6 */}
                <line x1="100" y1="170" x2="220" y2="70" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 3" />
                <circle cx="160" cy="110" r="5" fill="#dc2626" />
                <text x="175" y="105" className="text-[11px] font-bold fill-rose-700">
                  Slope m = ds/dt = v (instantaneous velocity)
                </text>
              </g>
            )}

            {activeTab === 'vt' && (
              <g>
                <text x="25" y="20" className="text-xs font-bold fill-slate-700" transform="rotate(-90, 25, 20)">
                  Velocity v (m/s)
                </text>
                {/* Shaded area for displacement */}
                <polygon
                  points="40,180 140,80 240,80 320,180"
                  fill="#e0f2fe"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                />
                {/* Lines */}
                <line x1="140" y1="80" x2="140" y2="180" stroke="#94a3b8" strokeDasharray="3 3" />
                <line x1="240" y1="80" x2="240" y2="180" stroke="#94a3b8" strokeDasharray="3 3" />
                {/* Text */}
                <text x="150" y="135" className="text-xs font-bold fill-sky-900">
                  Area under curve = Net Displacement s
                </text>
                <text x="65" y="120" className="text-[10px] font-semibold fill-emerald-700">
                  Slope = +a (Accel)
                </text>
                <text x="170" y="70" className="text-[10px] font-semibold fill-slate-600">
                  Slope = 0 (Cruise)
                </text>
                <text x="270" y="120" className="text-[10px] font-semibold fill-rose-700">
                  Slope = -a (Decel)
                </text>
              </g>
            )}

            {activeTab === 'at' && (
              <g>
                <text x="25" y="20" className="text-xs font-bold fill-slate-700" transform="rotate(-90, 25, 20)">
                  Accel a (m/s²)
                </text>
                <line x1="40" y1="60" x2="140" y2="60" stroke="#059669" strokeWidth="3" />
                <line x1="140" y1="120" x2="240" y2="120" stroke="#64748b" strokeWidth="3" />
                <line x1="240" y1="160" x2="320" y2="160" stroke="#dc2626" strokeWidth="3" />
                <text x="50" y="50" className="text-[11px] font-bold fill-emerald-800">
                  a = +2 m/s² (Uniform)
                </text>
                <text x="160" y="110" className="text-[11px] font-bold fill-slate-600">
                  a = 0 (Constant v)
                </text>
                <text x="250" y="150" className="text-[11px] font-bold fill-rose-800">
                  a = -2.5 m/s² (Retardation)
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-sky-50/50 p-4 border border-sky-100 text-xs space-y-3">
          <div>
            <span className="font-bold uppercase tracking-wider text-[10px] text-sky-800 block mb-1">
              Mathematical Calculus Link
            </span>
            <div className="space-y-2 text-slate-800">
              <div className="rounded-xl bg-white p-2.5 border border-sky-200">
                <strong className="text-slate-900 block text-[11px]">Derivative (Slope):</strong>
                <MathRenderer content="$v = \frac{ds}{dt}, \quad a = \frac{dv}{dt} = \frac{d^2s}{dt^2}$" />
              </div>
              <div className="rounded-xl bg-white p-2.5 border border-sky-200">
                <strong className="text-slate-900 block text-[11px]">Integral (Area):</strong>
                <MathRenderer content="$\Delta s = \int_{t_1}^{t_2} v(t) \, dt, \quad \Delta v = \int_{t_1}^{t_2} a(t) \, dt$" />
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-sky-100">
            <strong>Key Insight:</strong> The area under an acceleration-time graph gives <em>change in velocity</em>{' '}
            ($\Delta v$), never displacement!
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. Interactive Relative Velocity Explorer (Same direction, Opposite, Rain-Man, Ships)
 */
export function RelativeVelocityVisual() {
  const [scenario, setScenario] = useState<'same' | 'opposite' | 'rain' | 'ships'>('rain');
  const [personSpeed, setPersonSpeed] = useState<number>(4);
  const [rainSpeed, setRainSpeed] = useState<number>(7);

  const rainAngleDeg = Math.round((Math.atan2(personSpeed, rainSpeed) * 180) / Math.PI);
  const vRelRain = Math.sqrt(personSpeed * personSpeed + rainSpeed * rainSpeed).toFixed(2);

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Frame of Reference</span>
          <h4 className="text-base font-bold text-slate-900">Relative Velocity Laboratory (v⃗_AB = v⃗_A - v⃗_B)</h4>
        </div>
        <div className="flex gap-1.5 rounded-xl bg-sky-50 p-1 border border-sky-200 text-xs">
          <button
            onClick={() => setScenario('same')}
            className={`rounded-lg px-2 py-1 font-semibold transition-all ${
              scenario === 'same' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Same Direction
          </button>
          <button
            onClick={() => setScenario('opposite')}
            className={`rounded-lg px-2 py-1 font-semibold transition-all ${
              scenario === 'opposite' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Opposing
          </button>
          <button
            onClick={() => setScenario('rain')}
            className={`rounded-lg px-2 py-1 font-semibold transition-all ${
              scenario === 'rain' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Rain & Umbrella
          </button>
          <button
            onClick={() => setScenario('ships')}
            className={`rounded-lg px-2 py-1 font-semibold transition-all ${
              scenario === 'ships' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            2 Ships Approach
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/80 p-4 border border-slate-200">
          <svg viewBox="0 0 380 210" className="w-full max-w-md h-auto overflow-visible">
            {scenario === 'same' && (
              <g transform="translate(40, 50)">
                <line x1="0" y1="20" x2="250" y2="20" stroke="#0284c7" strokeWidth="3" markerEnd="url(#rel-arrow-blue)" />
                <text x="10" y="10" className="text-xs font-bold fill-sky-800">
                  Man: v_A = 50 m/s [East]
                </text>

                <line x1="0" y1="70" x2="100" y2="70" stroke="#059669" strokeWidth="3" markerEnd="url(#rel-arrow-green)" />
                <text x="10" y="60" className="text-xs font-bold fill-emerald-800">
                  Child: v_B = 20 m/s [East]
                </text>

                <line x1="0" y1="120" x2="150" y2="120" stroke="#0f172a" strokeWidth="3" markerEnd="url(#rel-arrow-black)" />
                <text x="10" y="110" className="text-xs font-bold fill-slate-900">
                  Relative: v_AB = 50 - 20 = 30 m/s [Closer by 30 m/s]
                </text>
              </g>
            )}

            {scenario === 'opposite' && (
              <g transform="translate(40, 50)">
                <line x1="20" y1="30" x2="180" y2="30" stroke="#0284c7" strokeWidth="3" markerEnd="url(#rel-arrow-blue)" />
                <text x="25" y="20" className="text-xs font-bold fill-sky-800">
                  Train A: v_A = +15 m/s [South]
                </text>

                <line x1="180" y1="80" x2="20" y2="80" stroke="#dc2626" strokeWidth="3" markerEnd="url(#rel-arrow-red)" />
                <text x="25" y="70" className="text-xs font-bold fill-rose-800">
                  Train B: v_B = -25 m/s [North]
                </text>

                <line x1="20" y1="130" x2="260" y2="130" stroke="#0f172a" strokeWidth="3" markerEnd="url(#rel-arrow-black)" />
                <text x="25" y="120" className="text-xs font-bold fill-slate-900">
                  Relative Speed: v_rel = 15 - (-25) = 40 m/s
                </text>
              </g>
            )}

            {scenario === 'rain' && (
              <g transform="translate(180, 40)">
                {/* Vertical rain vector */}
                <line x1="0" y1="0" x2="0" y2={rainSpeed * 15} stroke="#0284c7" strokeWidth="3" markerEnd="url(#rel-arrow-blue)" />
                <text x="10" y="45" className="text-xs font-bold fill-sky-800">
                  v_r = {rainSpeed} m/s [Down]
                </text>

                {/* Reversed person vector -v_p */}
                <line x1="0" y1="0" x2={-personSpeed * 18} y2="0" stroke="#dc2626" strokeWidth="3" markerEnd="url(#rel-arrow-red)" />
                <text x={-personSpeed * 18 - 40} y="-8" className="text-xs font-bold fill-rose-800">
                  -v_p = {personSpeed} m/s
                </text>

                {/* Resultant relative rain vector */}
                <line
                  x1="0"
                  y1="0"
                  x2={-personSpeed * 18}
                  y2={rainSpeed * 15}
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  markerEnd="url(#rel-arrow-black)"
                />
                <text x={-personSpeed * 18 - 50} y={rainSpeed * 15 + 15} className="text-xs font-bold fill-slate-900">
                  v_rp = {vRelRain} m/s
                </text>

                {/* Angle arc */}
                <text x="-45" y="45" className="text-xs font-bold fill-indigo-700">
                  θ = {rainAngleDeg}°
                </text>
              </g>
            )}

            {scenario === 'ships' && (
              <g transform="translate(120, 40)">
                {/* Ship A moving East */}
                <line x1="0" y1="0" x2="100" y2="0" stroke="#0284c7" strokeWidth="3" markerEnd="url(#rel-arrow-blue)" />
                <text x="15" y="-10" className="text-xs font-bold fill-sky-800">
                  Ship A: 8 km/h [East]
                </text>

                {/* Reversed Ship B (-v_B North) */}
                <line x1="100" y1="0" x2="100" y2="-60" stroke="#059669" strokeWidth="3" markerEnd="url(#rel-arrow-green)" />
                <text x="110" y="-30" className="text-xs font-bold fill-emerald-800">
                  -v_B: 6 km/h [North]
                </text>

                {/* Hypotenuse Resultant */}
                <line x1="0" y1="0" x2="100" y2="-60" stroke="#0f172a" strokeWidth="3.5" markerEnd="url(#rel-arrow-black)" />
                <text x="35" y="-40" className="text-xs font-bold fill-slate-900">
                  |v_AB| = 10 km/h
                </text>

                <text x="0" y="50" className="text-[11px] font-bold fill-slate-700">
                  Closest Approach Distance: d_min = 2.4 km
                </text>
              </g>
            )}

            <defs>
              <marker id="rel-arrow-blue" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#0284c7" />
              </marker>
              <marker id="rel-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#059669" />
              </marker>
              <marker id="rel-arrow-red" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#dc2626" />
              </marker>
              <marker id="rel-arrow-black" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#0f172a" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-sky-50/50 p-4 border border-sky-100 text-xs space-y-3">
          {scenario === 'rain' ? (
            <div className="space-y-3">
              <span className="font-bold uppercase tracking-wider text-[10px] text-sky-800 block">
                Rain-Man Umbrella Controls
              </span>
              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>Walking Speed (v_p):</span>
                  <strong className="text-sky-900 font-mono">{personSpeed} m/s</strong>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={personSpeed}
                  onChange={(e) => setPersonSpeed(Number(e.target.value))}
                  className="w-full accent-sky-700"
                />
              </div>
              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>Rain Fall Speed (v_r):</span>
                  <strong className="text-sky-900 font-mono">{rainSpeed} m/s</strong>
                </div>
                <input
                  type="range"
                  min="3"
                  max="15"
                  value={rainSpeed}
                  onChange={(e) => setRainSpeed(Number(e.target.value))}
                  className="w-full accent-sky-700"
                />
              </div>
              <div className="rounded-xl bg-white p-2.5 border border-sky-200">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Tilt Umbrella Forward:</span>
                <strong className="text-sm font-bold text-sky-900">θ = {rainAngleDeg}° with vertical</strong>
                <MathRenderer content={`$\\tan\\theta = \\frac{v_p}{v_r} = \\frac{${personSpeed}}{${rainSpeed}}$`} />
              </div>
            </div>
          ) : (
            <div>
              <span className="font-bold uppercase tracking-wider text-[10px] text-sky-800 block mb-1">
                Relative Motion Rule
              </span>
              <p className="text-slate-700 leading-relaxed">
                To determine the motion of body A relative to body B, body B is brought to rest by superimposing an
                equal and opposite vector <MathRenderer content="$-\vec{v}_B$" /> onto both bodies.
              </p>
            </div>
          )}

          <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-sky-100">
            <strong>Key Formula:</strong> <MathRenderer content="$\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 5. Equations of Motion Graphical Derivation Visual (Fig 3.12 Trapezium)
 */
export function EquationsOfMotionDerivationVisual() {
  const [highlight, setHighlight] = useState<'all' | 'slope' | 'rect' | 'triangle'>('all');

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Graphical Treatment</span>
          <h4 className="text-base font-bold text-slate-900">
            Derivation from Velocity–Time Trapezium OABC (Fig 3.12)
          </h4>
        </div>
        <div className="flex gap-1.5 rounded-xl bg-sky-50 p-1 border border-sky-200 text-xs">
          <button
            onClick={() => setHighlight('all')}
            className={`rounded-lg px-2 py-1 font-semibold transition-all ${
              highlight === 'all' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Full Trapezium
          </button>
          <button
            onClick={() => setHighlight('slope')}
            className={`rounded-lg px-2 py-1 font-semibold transition-all ${
              highlight === 'slope' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Slope (v = u + at)
          </button>
          <button
            onClick={() => setHighlight('rect')}
            className={`rounded-lg px-2 py-1 font-semibold transition-all ${
              highlight === 'rect' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Rectangle OADC (ut)
          </button>
          <button
            onClick={() => setHighlight('triangle')}
            className={`rounded-lg px-2 py-1 font-semibold transition-all ${
              highlight === 'triangle' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Triangle BDA (½at²)
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/80 p-4 border border-slate-200">
          <svg viewBox="0 0 380 230" className="w-full max-w-md h-auto overflow-visible">
            {/* Axes */}
            <line x1="50" y1="190" x2="340" y2="190" stroke="#475569" strokeWidth="2" />
            <line x1="50" y1="30" x2="50" y2="190" stroke="#475569" strokeWidth="2" />

            <text x="320" y="210" className="text-xs font-bold fill-slate-700">
              time (t) → C
            </text>
            <text x="35" y="25" className="text-xs font-bold fill-slate-700" transform="rotate(-90, 35, 25)">
              velocity (v) → E
            </text>

            {/* Rectangle OADC */}
            <rect
              x="50"
              y="120"
              width="230"
              height="70"
              fill={highlight === 'rect' || highlight === 'all' ? '#e0f2fe' : '#f1f5f9'}
              stroke="#0284c7"
              strokeWidth="1.5"
            />
            {/* Triangle BDA */}
            <polygon
              points="50,120 280,50 280,120"
              fill={highlight === 'triangle' || highlight === 'all' ? '#bae6fd' : '#f1f5f9'}
              stroke="#0284c7"
              strokeWidth="1.5"
            />

            {/* Line AB */}
            <line
              x1="50"
              y1="120"
              x2="280"
              y2="50"
              stroke={highlight === 'slope' ? '#dc2626' : '#0284c7'}
              strokeWidth={highlight === 'slope' ? '4' : '3'}
            />

            {/* Key point labels matching CDC Fig 3.12 */}
            <circle cx="50" cy="190" r="4" fill="#0f172a" />
            <text x="38" y="205" className="text-xs font-bold fill-slate-800">
              O
            </text>

            <circle cx="50" cy="120" r="4" fill="#0f172a" />
            <text x="32" y="125" className="text-xs font-bold fill-slate-800">
              A (u)
            </text>

            <circle cx="280" cy="50" r="4" fill="#0f172a" />
            <text x="288" y="48" className="text-xs font-bold fill-slate-800">
              B (v)
            </text>

            <circle cx="280" cy="120" r="4" fill="#0f172a" />
            <text x="288" y="125" className="text-xs font-bold fill-slate-800">
              D
            </text>

            <circle cx="280" cy="190" r="4" fill="#0f172a" />
            <text x="285" y="205" className="text-xs font-bold fill-slate-800">
              C (t)
            </text>

            {/* Dotted lines */}
            <line x1="50" y1="50" x2="280" y2="50" stroke="#94a3b8" strokeDasharray="3 3" />
            <line x1="280" y1="50" x2="280" y2="190" stroke="#94a3b8" strokeDasharray="3 3" />

            {/* Annotations */}
            <text x="130" y="160" className="text-[11px] font-bold fill-sky-950">
              Area(OADC) = ut
            </text>
            <text x="170" y="100" className="text-[11px] font-bold fill-sky-950">
              Area(BDA) = ½(v-u)t = ½at²
            </text>
            <text x="295" y="90" className="text-[10px] font-semibold fill-slate-500">
              BD = v - u
            </text>
            <text x="150" y="205" className="text-[10px] font-semibold fill-slate-500">
              OC = AD = t
            </text>
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-sky-50/50 p-4 border border-sky-100 text-xs space-y-2">
          <div>
            <span className="font-bold uppercase tracking-wider text-[10px] text-sky-800 block mb-1">
              Equations of Motion
            </span>
            <div className="space-y-1.5 text-slate-800">
              <div className="rounded-xl bg-white p-2 border border-sky-200">
                <span className="text-[10px] font-bold text-sky-800 block">1. Velocity-Time:</span>
                <MathRenderer content="$v = u + at$" />
                <span className="text-[10px] text-slate-500 block">From slope of AB: <MathRenderer content="$a = \frac{BD}{AD} = \frac{v-u}{t}$" /></span>
              </div>
              <div className="rounded-xl bg-white p-2 border border-sky-200">
                <span className="text-[10px] font-bold text-sky-800 block">2. Displacement-Time:</span>
                <MathRenderer content="$s = ut + \frac{1}{2}at^2$" />
                <span className="text-[10px] text-slate-500 block">Sum of rectangle OADC + triangle BDA</span>
              </div>
              <div className="rounded-xl bg-white p-2 border border-sky-200">
                <span className="text-[10px] font-bold text-sky-800 block">3. Velocity-Displacement:</span>
                <MathRenderer content="$v^2 = u^2 + 2as$" />
                <span className="text-[10px] text-slate-500 block">Trapezium formula: <MathRenderer content="$s = \frac{u+v}{2} \times \frac{v-u}{a}$" /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 6. Free Fall & Vertical Motion Simulator
 */
export function FreeFallGravityVisual() {
  const [tossType, setTossType] = useState<'dropped' | 'upward'>('upward');
  const [initSpeed, setInitSpeed] = useState<number>(20);

  const g = 9.8;
  const timeToPeak = (initSpeed / g).toFixed(2);
  const maxHeight = ((initSpeed * initSpeed) / (2 * g)).toFixed(1);
  const totalFlightTime = ((2 * initSpeed) / g).toFixed(2);

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Gravitational Acceleration</span>
          <h4 className="text-base font-bold text-slate-900">Vertical Free Fall & Upward Toss Dynamics</h4>
        </div>
        <div className="flex gap-1.5 rounded-xl bg-sky-50 p-1 border border-sky-200 text-xs">
          <button
            onClick={() => {
              setTossType('upward');
              setInitSpeed(20);
            }}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
              tossType === 'upward' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Projected Upward
          </button>
          <button
            onClick={() => {
              setTossType('dropped');
              setInitSpeed(0);
            }}
            className={`rounded-lg px-2.5 py-1 font-semibold transition-all ${
              tossType === 'dropped' ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-900 hover:bg-sky-100'
            }`}
          >
            Dropped from Rest
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/80 p-4 border border-slate-200">
          <svg viewBox="0 0 360 220" className="w-full max-w-md h-auto overflow-visible">
            {/* Ground line */}
            <line x1="30" y1="190" x2="330" y2="190" stroke="#334155" strokeWidth="3" />
            <text x="40" y="208" className="text-xs font-bold fill-slate-700">
              Ground Level (y = 0 m)
            </text>

            {tossType === 'upward' ? (
              <g transform="translate(180, 0)">
                {/* Ascent arrow */}
                <line x1="-30" y1="180" x2="-30" y2="40" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 3" />
                {/* Descent arrow */}
                <line x1="30" y1="40" x2="30" y2="180" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" />

                {/* Ball at peak */}
                <circle cx="0" cy="35" r="7" fill="#dc2626" />
                <text x="-40" y="20" className="text-xs font-bold fill-rose-700 text-center">
                  Apex: v = 0 m/s (Instantaneous Rest)
                </text>
                <text x="15" y="38" className="text-[10px] font-bold fill-slate-600">
                  g = 9.8 m/s² (Down)
                </text>

                {/* Launch */}
                <circle cx="-30" cy="180" r="6" fill="#0284c7" />
                <text x="-120" y="175" className="text-xs font-bold fill-sky-800">
                  Launch: u = {initSpeed} m/s [↑]
                </text>

                {/* Landing */}
                <circle cx="30" cy="180" r="6" fill="#059669" />
                <text x="45" y="175" className="text-xs font-bold fill-emerald-800">
                  Land: v = -{initSpeed} m/s [↓]
                </text>
              </g>
            ) : (
              <g transform="translate(180, 0)">
                {/* Free fall tower */}
                <rect x="-100" y="40" width="40" height="150" fill="#cbd5e1" stroke="#94a3b8" />
                <circle cx="-80" cy="35" r="7" fill="#0284c7" />
                <text x="-140" y="25" className="text-xs font-bold fill-sky-800">
                  Release: u = 0 m/s
                </text>

                <line x1="-80" y1="45" x2="-80" y2="180" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 3" />
                <circle cx="-80" cy="185" r="7" fill="#dc2626" />
                <text x="-70" y="180" className="text-xs font-bold fill-rose-800">
                  Impact: v = √(2gh)
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-sky-50/50 p-4 border border-sky-100 text-xs space-y-3">
          <div>
            <span className="font-bold uppercase tracking-wider text-[10px] text-sky-800 block mb-1">
              Trajectory Metrics (g = 9.8 m/s²)
            </span>
            <div className="space-y-1.5 text-slate-800">
              <div className="flex justify-between border-b border-sky-100 pb-1">
                <span>Time to Peak (t₁/₂):</span>
                <strong className="text-sky-900 font-mono">{timeToPeak} s</strong>
              </div>
              <div className="flex justify-between border-b border-sky-100 pb-1">
                <span>Total Flight Time (T):</span>
                <strong className="text-sky-900 font-mono">{totalFlightTime} s</strong>
              </div>
              <div className="flex justify-between border-b border-sky-100 pb-1">
                <span>Maximum Height (H_max):</span>
                <strong className="text-sky-900 font-mono">{maxHeight} m</strong>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-sky-100">
            <strong>Key Physical Principle:</strong> Acceleration does NOT become zero at the apex! The object stops
            momentarily (<MathRenderer content="$v = 0$" />), but downward gravitational acceleration (<MathRenderer content="$g = 9.8\text{ ms}^{-2}$" />) acts
            uninterrupted throughout flight.
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 7. 2D Projectile Trajectory Sandbox & Simulation
 */
export function ProjectileMotionVisual() {
  const [angleDeg, setAngleDeg] = useState<number>(45);
  const [speed, setSpeed] = useState<number>(30);
  const [showComp, setShowComp] = useState<boolean>(true);

  const g = 9.8;
  const angleRad = (angleDeg * Math.PI) / 180;
  const compAngleDeg = 90 - angleDeg;
  const compAngleRad = (compAngleDeg * Math.PI) / 180;

  const ux = speed * Math.cos(angleRad);
  const uy = speed * Math.sin(angleRad);

  const flightTime = (2 * speed * Math.sin(angleRad)) / g;
  const maxHeight = (speed * speed * Math.sin(angleRad) * Math.sin(angleRad)) / (2 * g);
  const range = (speed * speed * Math.sin(2 * angleRad)) / g;

  const maxRange = (speed * speed) / g;

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Planar 2D Trajectory</span>
          <h4 className="text-base font-bold text-slate-900">Projectile Motion Sandbox & Range Maximization</h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowComp(!showComp)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
              showComp
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
            }`}
          >
            {showComp ? 'Hide Complementary (90° - θ)' : 'Show Complementary (90° - θ)'}
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/80 p-4 border border-slate-200">
          <svg viewBox="0 0 380 220" className="w-full max-w-md h-auto overflow-visible">
            {/* Ground line */}
            <line x1="30" y1="190" x2="360" y2="190" stroke="#334155" strokeWidth="2.5" />
            <line x1="40" y1="30" x2="40" y2="190" stroke="#94a3b8" strokeDasharray="3 3" />

            {/* Main parabolic trajectory */}
            {/* Scale: origin at (40, 190). Map range to ~280px width */}
            <path
              d={`M 40 190 Q ${40 + (range / maxRange) * 140} ${190 - (maxHeight / 50) * 120}, ${
                40 + (range / maxRange) * 280
              } 190`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="3.5"
            />

            {/* Complementary trajectory */}
            {showComp && angleDeg !== 45 && (
              <path
                d={`M 40 190 Q ${40 + (range / maxRange) * 140} ${
                  190 - (((speed * speed * Math.sin(compAngleRad) * Math.sin(compAngleRad)) / (2 * g)) / 50) * 120
                }, ${40 + (range / maxRange) * 280} 190`}
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
                strokeDasharray="5 3"
              />
            )}

            {/* Launch vector */}
            <line
              x1="40"
              y1="190"
              x2={40 + ux * 1.5}
              y2={190 - uy * 1.5}
              stroke="#dc2626"
              strokeWidth="2.5"
              markerEnd="url(#arrow-red-proj)"
            />

            {/* Peak label */}
            <circle cx={40 + (range / maxRange) * 140} cy={190 - (maxHeight / 50) * 120} r="4" fill="#0284c7" />
            <text
              x={40 + (range / maxRange) * 140 - 20}
              y={190 - (maxHeight / 50) * 120 - 8}
              className="text-[11px] font-bold fill-sky-900"
            >
              H_max = {maxHeight.toFixed(1)} m
            </text>

            {/* Range label */}
            <circle cx={40 + (range / maxRange) * 280} cy="190" r="4" fill="#0f172a" />
            <text x={40 + (range / maxRange) * 280 - 15} y="208" className="text-xs font-bold fill-slate-900">
              R = {range.toFixed(1)} m
            </text>

            {/* Angle notation */}
            <text x="65" y="180" className="text-[11px] font-bold fill-rose-700">
              θ = {angleDeg}°
            </text>

            <defs>
              <marker id="arrow-red-proj" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#dc2626" />
              </marker>
            </defs>
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-sky-50/50 p-4 border border-sky-100 text-xs space-y-3">
          <div className="space-y-3">
            <span className="font-bold uppercase tracking-wider text-[10px] text-sky-800 block">
              Sandbox Controls
            </span>
            <div>
              <div className="flex justify-between text-slate-700 mb-1">
                <span>Projection Angle (θ):</span>
                <strong className="text-sky-900 font-mono">{angleDeg}°</strong>
              </div>
              <input
                type="range"
                min="15"
                max="75"
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full accent-sky-700"
              />
            </div>
            <div>
              <div className="flex justify-between text-slate-700 mb-1">
                <span>Launch Speed (u):</span>
                <strong className="text-sky-900 font-mono">{speed} m/s</strong>
              </div>
              <input
                type="range"
                min="15"
                max="45"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full accent-sky-700"
              />
            </div>

            <div className="space-y-1 text-slate-800 pt-1 border-t border-sky-200">
              <div className="flex justify-between">
                <span>Time of Flight (T):</span>
                <strong className="font-mono text-sky-900">{flightTime.toFixed(2)} s</strong>
              </div>
              <div className="flex justify-between">
                <span>Apex Height (H_max):</span>
                <strong className="font-mono text-sky-900">{maxHeight.toFixed(2)} m</strong>
              </div>
              <div className="flex justify-between">
                <span>Horizontal Range (R):</span>
                <strong className="font-mono text-emerald-800">{range.toFixed(2)} m</strong>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-sky-100">
            <strong>Complementary Angle Theorem:</strong> Projecting at {angleDeg}° and {compAngleDeg}° produces the
            exact same range (R = {range.toFixed(1)} m)!
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 8. Exercise SVG Graph Visualizer (Faithful recreation of Fig 3.6, 3.16, 3.17, 3.18, 3.20, 3.21, 3.22)
 */
export function ExerciseGraphVisual({ graphId }: { graphId: string }) {
  if (graphId === 'fig-3-6') {
    return (
      <div className="my-3 rounded-xl border border-sky-200 bg-white p-3.5 shadow-2xs">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
          Figure 3.6: Cyclist and Athlete Velocity–Time Plot
        </span>
        <svg viewBox="0 0 320 180" className="w-full max-w-sm mx-auto h-auto">
          {/* Axes */}
          <line x1="30" y1="150" x2="300" y2="150" stroke="#475569" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="150" stroke="#475569" strokeWidth="1.5" />
          <text x="280" y="165" className="text-[10px] font-bold fill-slate-700">
            Time (s)
          </text>
          <text x="20" y="20" className="text-[10px] font-bold fill-slate-700" transform="rotate(-90, 20, 20)">
            Velocity (m/s)
          </text>

          {/* Athlete line: orange at v=20 */}
          <line x1="30" y1="90" x2="280" y2="90" stroke="#ea580c" strokeWidth="2.5" />
          <text x="210" y="82" className="text-[10px] font-bold fill-orange-700">
            Athlete (20 m/s)
          </text>

          {/* Cyclist: 0 to 30 at t=6, then flat */}
          <line x1="30" y1="150" x2="110" y2="55" stroke="#0284c7" strokeWidth="2.5" />
          <line x1="110" y1="55" x2="280" y2="55" stroke="#0284c7" strokeWidth="2.5" />
          <text x="120" y="48" className="text-[10px] font-bold fill-sky-800">
            Cyclist (v = 30 m/s at 6 s)
          </text>

          {/* Dotted markers */}
          <line x1="110" y1="55" x2="110" y2="150" stroke="#94a3b8" strokeDasharray="2 2" />
          <text x="105" y="165" className="text-[9px] font-semibold fill-slate-600">
            6 s
          </text>

          <line x1="160" y1="55" x2="160" y2="150" stroke="#059669" strokeDasharray="3 2" />
          <text x="150" y="165" className="text-[9px] font-bold fill-emerald-800">
            9 s (Catch-up)
          </text>
        </svg>
      </div>
    );
  }

  if (graphId === 'fig-3-16') {
    return (
      <div className="my-3 rounded-xl border border-sky-200 bg-white p-3.5 shadow-2xs">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
          Figure 3.16: MCQ 13 Trapezoidal Three-Stage v-t Curve
        </span>
        <svg viewBox="0 0 300 160" className="w-full max-w-xs mx-auto h-auto">
          <line x1="30" y1="130" x2="280" y2="130" stroke="#475569" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="130" stroke="#475569" strokeWidth="1.5" />
          <polygon points="30,130 90,40 160,40 260,130" fill="#f1f5f9" stroke="#0284c7" strokeWidth="2" />
          {/* Shaded 3rd stage */}
          <polygon points="160,40 260,130 160,130" fill="#bae6fd" opacity="0.7" />
          <text x="180" y="90" className="text-[11px] font-bold fill-sky-950">
            3rd Stage (210 m)
          </text>
          <text x="150" y="145" className="text-[9px] font-semibold fill-slate-600">
            25 s
          </text>
          <text x="250" y="145" className="text-[9px] font-semibold fill-slate-600">
            60 s
          </text>
          <text x="15" y="45" className="text-[9px] font-bold fill-slate-700">
            12
          </text>
        </svg>
      </div>
    );
  }

  if (graphId === 'fig-3-17') {
    return (
      <div className="my-3 rounded-xl border border-sky-200 bg-white p-3.5 shadow-2xs">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
          Figure 3.17: MCQ 14 Car Position-Time Graph
        </span>
        <svg viewBox="0 0 300 160" className="w-full max-w-xs mx-auto h-auto">
          <line x1="30" y1="130" x2="280" y2="130" stroke="#475569" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="130" stroke="#475569" strokeWidth="1.5" />
          <polyline
            points="30,130 80,75 160,75 260,30"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
          />
          <line x1="80" y1="75" x2="80" y2="130" stroke="#94a3b8" strokeDasharray="2 2" />
          <line x1="160" y1="75" x2="160" y2="130" stroke="#94a3b8" strokeDasharray="2 2" />
          <text x="70" y="145" className="text-[9px] font-semibold fill-slate-600">
            10 s
          </text>
          <text x="150" y="145" className="text-[9px] font-semibold fill-slate-600">
            30 s
          </text>
          <text x="95" y="65" className="text-[10px] font-bold fill-rose-700">
            Stopped (Δt = 20 s)
          </text>
        </svg>
      </div>
    );
  }

  if (graphId === 'fig-3-20') {
    return (
      <div className="my-3 rounded-xl border border-sky-200 bg-white p-3.5 shadow-2xs">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
          Figure 3.20: Q19 Physically Impossible Circular x-t Graph
        </span>
        <svg viewBox="0 0 260 160" className="w-full max-w-xs mx-auto h-auto">
          <line x1="30" y1="80" x2="230" y2="80" stroke="#475569" strokeWidth="1.5" />
          <line x1="130" y1="20" x2="130" y2="140" stroke="#475569" strokeWidth="1.5" />
          <circle cx="130" cy="80" r="45" fill="none" stroke="#dc2626" strokeWidth="3" />
          <text x="90" y="30" className="text-[9px] font-bold fill-rose-800">
            Time clock forward →
          </text>
          <text x="80" y="140" className="text-[9px] font-bold fill-rose-800">
            ← Time clock reverse
          </text>
        </svg>
      </div>
    );
  }

  if (graphId === 'fig-3-21') {
    return (
      <div className="my-3 rounded-xl border border-sky-200 bg-white p-3.5 shadow-2xs">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
          Figure 3.21: Q26 Multi-Stage Velocity-Time Graph
        </span>
        <svg viewBox="0 0 320 170" className="w-full max-w-sm mx-auto h-auto">
          <line x1="30" y1="140" x2="300" y2="140" stroke="#475569" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="140" stroke="#475569" strokeWidth="1.5" />
          <polyline
            points="30,140 60,40 180,40 210,90 270,90"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
          />
          <text x="15" y="45" className="text-[9px] font-bold fill-slate-700">
            8
          </text>
          <text x="15" y="95" className="text-[9px] font-bold fill-slate-700">
            4
          </text>
          <text x="55" y="155" className="text-[9px] font-semibold fill-slate-600">
            2
          </text>
          <text x="175" y="155" className="text-[9px] font-semibold fill-slate-600">
            10
          </text>
          <text x="205" y="155" className="text-[9px] font-semibold fill-slate-600">
            12
          </text>
          <text x="265" y="155" className="text-[9px] font-semibold fill-slate-600">
            16 s
          </text>
        </svg>
      </div>
    );
  }

  if (graphId === 'fig-3-22') {
    return (
      <div className="my-3 rounded-xl border border-sky-200 bg-white p-3.5 shadow-2xs">
        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-800 block mb-1">
          Figure 3.22: Q28 Complex Piecewise Velocity-Time Graph
        </span>
        <svg viewBox="0 0 320 170" className="w-full max-w-sm mx-auto h-auto">
          <line x1="30" y1="140" x2="300" y2="140" stroke="#475569" strokeWidth="1.5" />
          <line x1="30" y1="20" x2="30" y2="140" stroke="#475569" strokeWidth="1.5" />
          <polyline
            points="30,140 110,80 150,40 180,40 240,140"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3"
          />
          <text x="100" y="155" className="text-[9px] font-semibold fill-slate-600">
            4 s
          </text>
          <text x="175" y="155" className="text-[9px] font-semibold fill-slate-600">
            7 s
          </text>
          <text x="235" y="155" className="text-[9px] font-semibold fill-slate-600">
            10 s
          </text>
        </svg>
      </div>
    );
  }

  return null;
}
