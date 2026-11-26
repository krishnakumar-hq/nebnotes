'use client';

import React, { useState } from 'react';
import { MathRenderer } from './MathRenderer';
import { Activity, Sliders, TrendingUp, Maximize2, Compass } from 'lucide-react';

/**
 * Visual 1: Interactive Monotonicity & Tangent Slope Explorer
 * Function: f(x) = (1/3)x^3 - x (or x^3 - 3x)
 * Demonstrates: f'(x) > 0 strictly increasing, f'(x) < 0 strictly decreasing, f'(x) = 0 stationary
 */
export function MonotonicityVisualizer() {
  const [xVal, setXVal] = useState<number>(0.5);

  // Function: f(x) = 0.5 * x^3 - 1.5 * x
  // f'(x) = 1.5 * x^2 - 1.5 = 1.5 * (x^2 - 1)
  // Roots of f'(x) = 0: x = -1 (local max), x = +1 (local min)
  const fx = 0.5 * Math.pow(xVal, 3) - 1.5 * xVal;
  const fprime = 1.5 * (Math.pow(xVal, 2) - 1);

  // SVG coordinate transformation:
  // Origin (0, 0) -> SVG (230, 135)
  // X range [-2.5, 2.5] -> width ~460px (75px per unit)
  // Y range [-2.5, 2.5] -> height ~270px (45px per unit)
  const toSvgX = (x: number) => 230 + x * 80;
  const toSvgY = (y: number) => 135 - y * 45;

  // Tangent line endpoints
  const tanLen = 0.8;
  const x1 = xVal - tanLen;
  const y1 = fx - fprime * tanLen;
  const x2 = xVal + tanLen;
  const y2 = fx + fprime * tanLen;

  // Determine state
  const isStationary = Math.abs(fprime) < 0.08;
  const isIncreasing = fprime > 0.08;

  // Path data for curve
  const points: string[] = [];
  for (let x = -2.2; x <= 2.2; x += 0.05) {
    const y = 0.5 * Math.pow(x, 3) - 1.5 * x;
    points.push(`${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
  }
  const curvePath = `M ${points.join(' L ')}`;

  return (
    <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/60 pb-3">
        <div className="flex items-center gap-2 text-sky-900">
          <Activity className="w-5 h-5 text-sky-600" />
          <h3 className="font-bold text-base sm:text-lg">Interactive Monotonicity Explorer: Tangent Slope in Motion</h3>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 font-semibold border border-sky-300">
          <MathRenderer content="$f(x) = \frac{1}{2}x^3 - \frac{3}{2}x \implies f'(x) = \frac{3}{2}(x^2 - 1)$" inline />
        </span>
      </div>

      <div className="text-sm text-sky-950 leading-relaxed">
        <MathRenderer content="Drag the slider to move the point $(x, f(x))$ along the cubic curve. Watch how the sign of the tangent slope $f'(x)$ dictates whether the curve is strictly increasing ($f'(x) > 0$), strictly decreasing ($f'(x) < 0$), or stationary ($f'(x) = 0$)." />
      </div>

      {/* SVG Canvas */}
      <div className="w-full overflow-x-auto bg-white rounded-xl border border-sky-200 p-2 shadow-xs">
        <svg viewBox="0 0 460 270" className="w-full max-w-[500px] mx-auto select-none" style={{ minWidth: '320px' }}>
          {/* Grid lines */}
          {[-2, -1, 0, 1, 2].map((x) => (
            <line
              key={`grid-x-${x}`}
              x1={toSvgX(x)}
              y1={15}
              x2={toSvgX(x)}
              y2={255}
              stroke="#F1F5F9"
              strokeWidth="1"
            />
          ))}
          {[-2, -1, 0, 1, 2].map((y) => (
            <line
              key={`grid-y-${y}`}
              x1={20}
              y1={toSvgY(y)}
              x2={440}
              y2={toSvgY(y)}
              stroke="#F1F5F9"
              strokeWidth="1"
            />
          ))}

          {/* Axes */}
          <line x1={20} y1={toSvgY(0)} x2={440} y2={toSvgY(0)} stroke="#94A3B8" strokeWidth="1.5" />
          <line x1={toSvgX(0)} y1={255} x2={toSvgX(0)} y2={15} stroke="#94A3B8" strokeWidth="1.5" />

          {/* Axis Labels */}
          <text x={430} y={toSvgY(0) - 6} fontSize="11" fill="#64748B" fontWeight="600">x</text>
          <text x={toSvgX(0) + 6} y={25} fontSize="11" fill="#64748B" fontWeight="600">y</text>

          {/* Ticks */}
          {[-2, -1, 1, 2].map((x) => (
            <text key={`tick-x-${x}`} x={toSvgX(x)} y={toSvgY(0) + 14} fontSize="10" fill="#64748B" textAnchor="middle">
              {x}
            </text>
          ))}
          {[-2, -1, 1, 2].map((y) => (
            <text key={`tick-y-${y}`} x={toSvgX(0) - 8} y={toSvgY(y) + 3} fontSize="10" fill="#64748B" textAnchor="end">
              {y}
            </text>
          ))}

          {/* Stationary Markers */}
          <circle cx={toSvgX(-1)} cy={toSvgY(1)} r="4" fill="#F59E0B" />
          <text x={toSvgX(-1) - 6} y={toSvgY(1) - 8} fontSize="9.5" fill="#B45309" fontWeight="700" textAnchor="end">Local Max (-1, 1)</text>

          <circle cx={toSvgX(1)} cy={toSvgY(-1)} r="4" fill="#F59E0B" />
          <text x={toSvgX(1) + 6} y={toSvgY(-1) + 14} fontSize="9.5" fill="#B45309" fontWeight="700">Local Min (1, -1)</text>

          {/* Cubic Function Curve */}
          <path d={curvePath} fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />

          {/* Tangent Line */}
          <line
            x1={toSvgX(x1)}
            y1={toSvgY(y1)}
            x2={toSvgX(x2)}
            y2={toSvgY(y2)}
            stroke={isStationary ? '#D97706' : isIncreasing ? '#059669' : '#DC2626'}
            strokeWidth="2.5"
            strokeDasharray={isStationary ? '4 2' : undefined}
          />

          {/* Point on Curve */}
          <circle
            cx={toSvgX(xVal)}
            cy={toSvgY(fx)}
            r="6"
            fill={isStationary ? '#F59E0B' : isIncreasing ? '#10B981' : '#EF4444'}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Interactive Controls & Real-time Readout */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center gap-3">
          <Sliders className="w-4 h-4 text-sky-700 shrink-0" />
          <label htmlFor="mono-slider" className="text-xs font-semibold text-sky-900 shrink-0">
            Probe Coordinate <MathRenderer content="$x$" inline />: <span className="font-mono text-sky-950 font-bold">{xVal.toFixed(2)}</span>
          </label>
          <input
            id="mono-slider"
            type="range"
            min="-2.0"
            max="2.0"
            step="0.05"
            value={xVal}
            onChange={(e) => setXVal(parseFloat(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
        </div>

        {/* Dynamic Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-white border border-sky-200 p-3">
            <span className="text-[11px] font-semibold text-slate-500 block">
              Curve Value <MathRenderer content="$f(x)$" inline />
            </span>
            <span className="text-base font-bold text-slate-900 font-mono">{fx.toFixed(3)}</span>
          </div>

          <div className="rounded-xl bg-white border border-sky-200 p-3">
            <span className="text-[11px] font-semibold text-slate-500 block">
              Tangent Slope <MathRenderer content="$f'(x)$" inline />
            </span>
            <span className={`text-base font-bold font-mono ${
              isStationary ? 'text-amber-600' : isIncreasing ? 'text-emerald-600' : 'text-rose-600'
            }`}>
              {fprime > 0 ? `+${fprime.toFixed(3)}` : fprime.toFixed(3)}
            </span>
          </div>

          <div className={`rounded-xl border p-3 flex items-center justify-between ${
            isStationary
              ? 'bg-amber-50 border-amber-300 text-amber-900'
              : isIncreasing
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider block">Local Behaviour</span>
              <span className="text-xs font-extrabold">
                {isStationary ? 'Stationary (Slope = 0)' : isIncreasing ? 'Strictly Increasing' : 'Strictly Decreasing'}
              </span>
            </div>
            <span className="text-lg font-bold">
              {isStationary ? '—' : isIncreasing ? '↗' : '↘'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual 2: Concavity & Inflection Point Visualizer
 * Visualizes f(x) = x^3 - 3x^2 + 2
 * f'(x) = 3x^2 - 6x = 3x(x - 2)
 * f''(x) = 6x - 6 = 6(x - 1)
 * Inflection point at x = 1 (f''(1) = 0, concavity changes from concave down to concave up)
 */
export function ConcavityVisualizer() {
  const [activeTab, setActiveTab] = useState<'both' | 'down' | 'up'>('both');

  // Curve: f(x) = (x^3 - 3x^2)/2 + 2
  // x = 1 is inflection point
  const toSvgX = (x: number) => 70 + (x + 1) * 75;
  const toSvgY = (y: number) => 170 - y * 45;

  return (
    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200/60 pb-3">
        <div className="flex items-center gap-2 text-indigo-900">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-base sm:text-lg">Concavity & Point of Inflection Visualizer</h3>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 font-semibold border border-indigo-300">
          <MathRenderer content="$f''(x) = 6(x - 1)$" inline />
        </span>
      </div>

      <div className="text-sm text-indigo-950 leading-relaxed">
        <MathRenderer content="The sign of the second derivative $f''(x)$ dictates the geometric curvature (concavity). When $f''(x) < 0$, tangents lie above the curve ($\bigcap$ concave downward). When $f''(x) > 0$, tangents lie below the curve ($\bigcup$ concave upward). The transition point $x = 1$ is the **point of inflection**." />
      </div>

      {/* SVG Canvas */}
      <div className="w-full overflow-x-auto bg-white rounded-xl border border-indigo-200 p-2 shadow-xs">
        <svg viewBox="0 0 460 220" className="w-full max-w-[500px] mx-auto select-none" style={{ minWidth: '320px' }}>
          {/* Shaded Concavity Zones */}
          {activeTab !== 'up' && (
            <rect x="30" y="20" width={toSvgX(1) - 30} height="175" fill="#FEE2E2" fillOpacity="0.45" />
          )}
          {activeTab !== 'down' && (
            <rect x={toSvgX(1)} y="20" width={430 - toSvgX(1)} height="175" fill="#DCFCE7" fillOpacity="0.45" />
          )}

          {/* Division Line at x = 1 */}
          <line
            x1={toSvgX(1)}
            y1={20}
            x2={toSvgX(1)}
            y2={195}
            stroke="#6366F1"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text x={toSvgX(1)} y={15} fontSize="9" fill="#4338CA" fontWeight="700" textAnchor="middle">
            Inflection Line (x = 1)
          </text>

          {/* Axes */}
          <line x1={30} y1={toSvgY(0)} x2={430} y2={toSvgY(0)} stroke="#CBD5E1" strokeWidth="1" />
          <line x1={toSvgX(0)} y1={195} x2={toSvgX(0)} y2={20} stroke="#CBD5E1" strokeWidth="1" />

          {/* Axis Labels */}
          <text x={425} y={toSvgY(0) - 5} fontSize="10" fill="#94A3B8" fontWeight="600">x</text>
          <text x={toSvgX(0) + 5} y={30} fontSize="10" fill="#94A3B8" fontWeight="600">y</text>

          {/* Inflection Point Point */}
          <circle cx={toSvgX(1)} cy={toSvgY(1)} r="5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
          <text x={toSvgX(1) + 8} y={toSvgY(1) - 6} fontSize="10" fill="#4338CA" fontWeight="bold">
            Inflection Point (1, 1)
          </text>

          {/* Curve Path */}
          {/* f(x) = 0.5*(x^3 - 3x^2) + 2 => x=-0.8->f=0.5*(-0.512-1.92)+2=0.78, x=0->2, x=1->1, x=2->0, x=2.8->f=0.5*(21.95-23.52)+2=1.2 */}
          <path
            d={`M ${toSvgX(-0.6).toFixed(1)},${toSvgY(1.35).toFixed(1)}
               C ${toSvgX(0.0).toFixed(1)},${toSvgY(2.2).toFixed(1)}
                 ${toSvgX(0.5).toFixed(1)},${toSvgY(1.6).toFixed(1)}
                 ${toSvgX(1.0).toFixed(1)},${toSvgY(1.0).toFixed(1)}
               S ${toSvgX(2.0).toFixed(1)},${toSvgY(-0.1).toFixed(1)}
                 ${toSvgX(2.8).toFixed(1)},${toSvgY(1.3).toFixed(1)}`}
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Zone Labels */}
          <text x={toSvgX(0.2)} y={toSvgY(2.3)} fontSize="10" fill="#DC2626" fontWeight="700" textAnchor="middle">
            Concave Downward ⋂
          </text>
          <text x={toSvgX(0.2)} y={toSvgY(2.3) + 12} fontSize="9" fill="#991B1B" textAnchor="middle">
            {"f''(x) < 0 (x < 1)"}
          </text>

          <text x={toSvgX(2.0)} y={toSvgY(2.3)} fontSize="10" fill="#16A34A" fontWeight="700" textAnchor="middle">
            Concave Upward ⋃
          </text>
          <text x={toSvgX(2.0)} y={toSvgY(2.3) + 12} fontSize="9" fill="#166534" textAnchor="middle">
            {"f''(x) > 0 (x > 1)"}
          </text>
        </svg>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('both')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === 'both' ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-900 border border-indigo-200'
            }`}
          >
            Show Both Zones
          </button>
          <button
            onClick={() => setActiveTab('down')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === 'down' ? 'bg-rose-600 text-white' : 'bg-white text-rose-900 border border-rose-200'
            }`}
          >
            Concave Downward Only (x &lt; 1)
          </button>
          <button
            onClick={() => setActiveTab('up')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === 'up' ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-900 border border-emerald-200'
            }`}
          >
            Concave Upward Only (x &gt; 1)
          </button>
        </div>

        <span className="text-xs text-indigo-800 font-medium">
          <MathRenderer content="Inflection condition: $f''(1) = 0$ with strict sign change" inline />
        </span>
      </div>
    </div>
  );
}

/**
 * Visual 3: Applied Geometric Optimization Explorer
 * Model: Rectangular enclosure with fixed perimeter P = 40 m
 * Constraint: 2x + 2y = 40 => y = 20 - x
 * Objective: Maximize Area A(x) = x(20 - x) = 20x - x^2
 * Optimal: x = 10 m (square), Maximum Area = 100 m^2
 */
export function OptimizationVisualizer() {
  const [widthX, setWidthX] = useState<number>(6);
  const perimeter = 40;
  const lengthY = (perimeter / 2) - widthX;
  const area = widthX * lengthY;
  const maxArea = 100; // at x = 10, y = 10
  const isOptimal = widthX === 10;

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/60 pb-3">
        <div className="flex items-center gap-2 text-emerald-900">
          <Maximize2 className="w-5 h-5 text-emerald-600" />
          <h3 className="font-bold text-base sm:text-lg">Applied Optimization Explorer: Enclosing Maximum Area</h3>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold border border-emerald-300">
          <MathRenderer content="Perimeter $P = 40\text{ m} \implies y = 20 - x$" inline />
        </span>
      </div>

      <div className="text-sm text-emerald-950 leading-relaxed">
        <MathRenderer content="Adjust width $x$ to observe the geometric transformation and area output $A(x) = x(20 - x)$. Notice that the derivative $A'(x) = 20 - 2x = 0$ occurs strictly when $x = 10\text{ m}$, proving that among all rectangles of fixed perimeter, a **square** encloses the maximum area." />
      </div>

      {/* Interactive Visual Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Dynamic Geometric Rectangle Sketch */}
        <div className="bg-white rounded-xl border border-emerald-200 p-4 flex flex-col items-center justify-center min-h-[240px]">
          <span className="text-xs font-semibold text-slate-500 mb-6">Geometric Enclosure Shape</span>
          <div className="pr-20 py-2">
            <div
              className={`border-2 transition-all duration-200 flex items-center justify-center relative rounded-md ${
                isOptimal ? 'border-emerald-600 bg-emerald-50/80 shadow-md' : 'border-slate-700 bg-slate-50'
              }`}
              style={{
                width: `${Math.max(60, widthX * 12)}px`,
                height: `${Math.max(40, lengthY * 10)}px`
              }}
            >
              <span className="text-xs font-bold text-slate-800">
                {area.toFixed(0)} m²
              </span>
              {/* Dimension badges */}
              <span className="absolute -top-5 whitespace-nowrap text-[11px] font-mono font-bold text-slate-600">
                x = {widthX.toFixed(1)} m
              </span>
              <span className="absolute -right-18 whitespace-nowrap text-[11px] font-mono font-bold text-slate-600" style={{ right: '-4.5rem' }}>
                y = {lengthY.toFixed(1)} m
              </span>
            </div>
          </div>

          <div className="mt-4 text-center">
            {isOptimal ? (
              <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                ★ Optimal Shape: Perfect Square (10m × 10m)
              </span>
            ) : (
              <span className="text-xs text-slate-500 font-medium">
                Current Shape: Oblong Rectangle
              </span>
            )}
          </div>
        </div>

        {/* Dynamic Derivative & Metric Dashboard */}
        <div className="bg-white rounded-xl border border-emerald-200 p-4 space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Width (<MathRenderer content="$x$" inline />)</span>
              <span className="font-mono text-emerald-800 font-bold text-sm">{widthX.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="2"
              max="18"
              step="0.5"
              value={widthX}
              onChange={(e) => setWidthX(parseFloat(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>2 m (Thin)</span>
              <span>10 m (Optimal)</span>
              <span>18 m (Tall)</span>
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">Area Formula <MathRenderer content="$A(x)$" inline />:</span>
              <span className="text-xs font-mono font-bold text-slate-800">20x - x²</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">First Derivative <MathRenderer content="$A'(x)$" inline />:</span>
              <span className={`text-xs font-mono font-bold ${
                isOptimal ? 'text-emerald-600' : widthX < 10 ? 'text-sky-600' : 'text-rose-600'
              }`}>
                {(20 - 2 * widthX).toFixed(1)} {isOptimal ? '(= 0, Extrema)' : widthX < 10 ? '(> 0, Increasing)' : '(< 0, Decreasing)'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">Second Derivative <MathRenderer content="$A''(x)$" inline />:</span>
              <span className="text-xs font-mono font-bold text-emerald-700">-2 &lt; 0 (Confirms Maximum)</span>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-900">Enclosed Area:</span>
            <span className="text-lg font-black text-emerald-900 font-mono">
              {area.toFixed(1)} m² <span className="text-xs font-normal text-emerald-700">/ 100 m² max</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
