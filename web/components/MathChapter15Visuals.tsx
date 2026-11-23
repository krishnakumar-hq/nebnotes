'use client';

import React, { useState } from 'react';
import { MathRenderer } from './MathRenderer';
import { ArrowLeftRight, CheckCircle2, AlertTriangle, Layers, Sliders, Activity } from 'lucide-react';

/**
 * Visual 1: Interactive Limit Approach Visualizer
 * Shows x -> 2 from left and right for f(x) = (x^2 - 4)/(x - 2) = x + 2 (x != 2)
 */
export function LimitApproachVisualizer() {
  const [xVal, setXVal] = useState<number>(1.2);
  const targetX = 2;
  const isAtHole = Math.abs(xVal - targetX) < 0.05;
  const fxVal = xVal + 2;

  // SVG coordinate transformation:
  // Origin (0, 0) -> SVG (60, 240)
  // X range [-1, 5] -> width ~400px (45px per unit)
  // Y range [0, 6] -> height ~220px (35px per unit)
  const toSvgX = (x: number) => 60 + (x + 1) * 55;
  const toSvgY = (y: number) => 240 - y * 35;

  return (
    <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/60 pb-3">
        <div className="flex items-center gap-2 text-sky-900">
          <Activity className="w-5 h-5 text-sky-600" />
          <h3 className="font-bold text-base sm:text-lg">Interactive Limit Explorer: Approaching a Hole</h3>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 font-semibold border border-sky-300">
          <MathRenderer content="$f(x) = \frac{x^2 - 4}{x - 2} \quad (x \ne 2)$" inline />
        </span>
      </div>

      <div className="text-sm text-sky-950 leading-relaxed">
        <MathRenderer content="Drag the slider below to observe how the values of $f(x)$ behave as $x$ approaches $2$ from the left ($x \to 2^-$) and from the right ($x \to 2^+$). Notice that while $f(2)$ is undefined ($\frac{0}{0}$), the limit $\lim_{x \to 2} f(x) = 4$ exists perfectly." />
      </div>

      {/* SVG Canvas */}
      <div className="w-full overflow-x-auto bg-white rounded-xl border border-sky-200 p-2 shadow-sm">
        <svg viewBox="0 0 460 270" className="w-full max-w-[500px] mx-auto select-none" style={{ minWidth: '320px' }}>
          {/* Grid lines */}
          {[-1, 0, 1, 2, 3, 4, 5].map((x) => (
            <line
              key={`grid-x-${x}`}
              x1={toSvgX(x)}
              y1={20}
              x2={toSvgX(x)}
              y2={250}
              stroke="#F1F5F9"
              strokeWidth="1"
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((y) => (
            <line
              key={`grid-y-${y}`}
              x1={40}
              y1={toSvgY(y)}
              x2={440}
              y2={toSvgY(y)}
              stroke="#F1F5F9"
              strokeWidth="1"
            />
          ))}

          {/* Axes */}
          <line x1={40} y1={toSvgY(0)} x2={440} y2={toSvgY(0)} stroke="#94A3B8" strokeWidth="1.5" />
          <line x1={toSvgX(0)} y1={255} x2={toSvgX(0)} y2={15} stroke="#94A3B8" strokeWidth="1.5" />

          {/* Axis Labels */}
          <text x={430} y={toSvgY(0) - 6} fontSize="11" fill="#64748B" fontWeight="600">x</text>
          <text x={toSvgX(0) + 6} y={25} fontSize="11" fill="#64748B" fontWeight="600">y</text>

          {/* Major tick labels */}
          {[1, 2, 3, 4].map((x) => (
            <text key={`tick-x-${x}`} x={toSvgX(x)} y={toSvgY(0) + 14} fontSize="10" fill="#64748B" textAnchor="middle">
              {x}
            </text>
          ))}
          {[2, 4, 6].map((y) => (
            <text key={`tick-y-${y}`} x={toSvgX(0) - 8} y={toSvgY(y) + 3} fontSize="10" fill="#64748B" textAnchor="end">
              {y}
            </text>
          ))}

          {/* Function Line: y = x + 2 (broken at x = 2) */}
          <line
            x1={toSvgX(-0.5)}
            y1={toSvgY(1.5)}
            x2={toSvgX(1.9)}
            y2={toSvgY(3.9)}
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1={toSvgX(2.1)}
            y1={toSvgY(4.1)}
            x2={toSvgX(4.2)}
            y2={toSvgY(6.2)}
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Hole at (2, 4) */}
          <circle cx={toSvgX(2)} cy={toSvgY(4)} r="5" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.5" />
          <text x={toSvgX(2) + 8} y={toSvgY(4) - 6} fontSize="10" fill="#EF4444" fontWeight="bold">
            Hole (2, 4) undefined
          </text>

          {/* Current Dynamic Point (x, f(x)) */}
          {!isAtHole && (
            <>
              {/* Dropped dashed projection lines to axes */}
              <line
                x1={toSvgX(xVal)}
                y1={toSvgY(fxVal)}
                x2={toSvgX(xVal)}
                y2={toSvgY(0)}
                stroke="#0EA5E9"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <line
                x1={toSvgX(xVal)}
                y1={toSvgY(fxVal)}
                x2={toSvgX(0)}
                y2={toSvgY(fxVal)}
                stroke="#0EA5E9"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              {/* Marker dot */}
              <circle
                cx={toSvgX(xVal)}
                cy={toSvgY(fxVal)}
                r="6"
                fill="#0284C7"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </>
          )}

          {/* Approaching Arrows */}
          <path d={`M ${toSvgX(1.3)} ${toSvgY(0) - 10} L ${toSvgX(1.8)} ${toSvgY(0) - 10}`} stroke="#0369A1" strokeWidth="2" markerEnd="url(#arrow)" />
          <path d={`M ${toSvgX(2.7)} ${toSvgY(0) - 10} L ${toSvgX(2.2)} ${toSvgY(0) - 10}`} stroke="#0369A1" strokeWidth="2" markerEnd="url(#arrow)" />

          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#0369A1" />
            </marker>
          </defs>
        </svg>
      </div>

      {/* Slider Controls & Live Readout */}
      <div className="space-y-3 bg-white p-4 rounded-xl border border-sky-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label htmlFor="limit-slider" className="text-xs font-semibold uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-sky-600" /> Adjust x-position:
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setXVal(1.95)}
              className="px-2.5 py-1 text-xs rounded-md bg-sky-100 hover:bg-sky-200 text-sky-900 font-semibold"
            >
              Approach Left: x → 2⁻
            </button>
            <button
              onClick={() => setXVal(2.05)}
              className="px-2.5 py-1 text-xs rounded-md bg-sky-100 hover:bg-sky-200 text-sky-900 font-semibold"
            >
              Approach Right: x → 2⁺
            </button>
          </div>
        </div>

        <input
          id="limit-slider"
          type="range"
          min="0.5"
          max="3.5"
          step="0.01"
          value={xVal}
          onChange={(e) => setXVal(parseFloat(e.target.value))}
          className="w-full accent-sky-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
        />

        {/* Live Mathematical Data Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-center text-sm">
          <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-200">
            <span className="text-xs text-sky-700 block font-semibold">Value of x</span>
            <span className="text-base font-bold text-sky-950 font-mono">{xVal.toFixed(2)}</span>
            <span className="text-[11px] text-sky-600 block">
              {xVal < 2 ? '(Approaching from left)' : xVal > 2 ? '(Approaching from right)' : '(Exactly at hole)'}
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-200">
            <span className="text-xs text-sky-700 block font-semibold">Functional Value f(x)</span>
            {isAtHole ? (
              <span className="text-sm font-bold text-rose-600 block">
                <MathRenderer content="Undefined $\left[\frac{0}{0}\right]$" inline />
              </span>
            ) : (
              <span className="text-base font-bold text-sky-950 font-mono">{fxVal.toFixed(2)}</span>
            )}
            <span className="text-[11px] text-sky-600 block">
              {isAtHole ? 'Point is excluded' : 'Calculated via x + 2'}
            </span>
          </div>

          <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
            <span className="text-xs text-emerald-700 block font-semibold">
              <MathRenderer content="Limiting Value $\lim_{x \to 2} f(x)$" inline />
            </span>
            <span className="text-base font-bold text-emerald-900 font-mono">4.00</span>
            <span className="text-[11px] text-emerald-700 block">
              <MathRenderer content="$\text{LHL} = \text{RHL} = 4$" inline />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual 2: Discontinuity Types Explorer
 * Compares Removable (Hole), Jump (Step/Signum), Infinite (Asymptotic), and Continuous
 */
export function DiscontinuityTypesVisualizer() {
  const [activeTab, setActiveTab] = useState<'continuous' | 'removable' | 'jump' | 'infinite'>('removable');

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/60 pb-3">
        <div className="flex items-center gap-2 text-emerald-900">
          <Layers className="w-5 h-5 text-emerald-600" />
          <h3 className="font-bold text-base sm:text-lg">Classification of Continuity & Discontinuities</h3>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold border border-emerald-300">
          Visual Diagnostic
        </span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'continuous', label: '1. Continuous Function' },
          { key: 'removable', label: '2. Removable (Hole)' },
          { key: 'jump', label: '3. Jump Discontinuity' },
          { key: 'infinite', label: '4. Infinite (Asymptote)' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === tab.key
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white hover:bg-emerald-100/70 text-emerald-950 border border-emerald-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Interactive Content per Tab */}
      <div className="bg-white rounded-xl border border-emerald-200 p-4 sm:p-5 shadow-sm space-y-3">
        {activeTab === 'continuous' && (
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-emerald-950">
                  <MathRenderer content="Continuous at $x = 2$: $f(x) = x^2$" inline />
                </h4>
                <div className="text-sm text-slate-600 mt-1">
                  <MathRenderer content="The pencil never leaves the paper. The graph flows unbroken through $(2, 4)$ where $\lim_{x \to 2^-} f(x) = 4$, $\lim_{x \to 2^+} f(x) = 4$, and $f(2) = 4$." />
                </div>
              </div>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg text-xs font-mono text-emerald-900 border border-emerald-200">
              <MathRenderer content="Condition Check: $\text{LHL} = 4 = \text{RHL} = 4 \implies \lim_{x \to 2} f(x) = 4 = f(2) \quad \checkmark \text{ Continuous}$" />
            </div>
          </div>
        )}

        {activeTab === 'removable' && (
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-amber-950">
                  <MathRenderer content="Removable Discontinuity: $f(x) = \frac{x^2 - 4}{x - 2}$ or Displaced Point" inline />
                </h4>
                <div className="text-sm text-slate-600 mt-1">
                  <MathRenderer content="The two-sided limit exists ($\lim_{x \to 2} f(x) = 4$), but either $f(2)$ is undefined or defined at a displaced value like $f(2) = 1$. The discontinuity can be completely 'removed' by filling the single missing point $f(2) = 4$." />
                </div>
              </div>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg text-xs font-mono text-amber-950 border border-amber-200">
              <MathRenderer content="Diagnostic: $\text{LHL} = 4 = \text{RHL} = 4$, but $\lim_{x \to 2} f(x) \ne f(2) \implies$ Removable by redefining $f(2) = 4$." />
            </div>
          </div>
        )}

        {activeTab === 'jump' && (
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <ArrowLeftRight className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-rose-950">
                  <MathRenderer content="Jump (Ordinary) Discontinuity: $f(x) = \frac{|x|}{x}$ at $x = 0$" inline />
                </h4>
                <div className="text-sm text-slate-600 mt-1">
                  <MathRenderer content="Both left-hand limit and right-hand limit exist as finite numbers, but they do NOT agree: $\text{LHL} = -1$ and $\text{RHL} = +1$. The graph abruptly steps or jumps by $2$ units across $x = 0$." />
                </div>
              </div>
            </div>
            <div className="p-3 bg-rose-50 rounded-lg text-xs font-mono text-rose-950 border border-rose-200">
              <MathRenderer content="Diagnostic: $\lim_{x \to 0^-} f(x) = -1 \ne \lim_{x \to 0^+} f(x) = +1 \implies$ Limit does NOT exist; Jump size $= |1 - (-1)| = 2$." />
            </div>
          </div>
        )}

        {activeTab === 'infinite' && (
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-purple-950">
                  <MathRenderer content="Infinite (Asymptotic) Discontinuity: $f(x) = \frac{1}{x - 1}$ at $x = 1$" inline />
                </h4>
                <div className="text-sm text-slate-600 mt-1">
                  <MathRenderer content="As $x$ approaches $1$, function values explode without bound: $\lim_{x \to 1^-} f(x) = -\infty$ and $\lim_{x \to 1^+} f(x) = +\infty$. The line $x = 1$ is a vertical asymptote." />
                </div>
              </div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg text-xs font-mono text-purple-950 border border-purple-200">
              <MathRenderer content="Diagnostic: $\lim_{x \to 1^-} f(x) = -\infty, \quad \lim_{x \to 1^+} f(x) = +\infty \implies$ Essential Infinite Discontinuity." />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Visual 3: Squeeze Theorem & Unit Circle Trigonometric Limit
 */
export function SqueezeTheoremVisualizer() {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/60 pb-3">
        <div className="flex items-center gap-2 text-amber-950">
          <Activity className="w-5 h-5 text-amber-600" />
          <h3 className="font-bold text-base sm:text-lg">
            <MathRenderer content="Geometric Derivation: $\lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1$" inline />
          </h3>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-semibold border border-amber-300">
          Squeeze Theorem
        </span>
      </div>

      <div className="text-sm text-amber-950 leading-relaxed">
        <MathRenderer content="In a unit circle ($r = 1$), the area of inscribed triangle $\triangle OAB$ is strictly less than circular sector $OAB$, which is strictly less than right triangle $\triangle OAT$." />
      </div>

      {/* Inequality Comparison Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 bg-white rounded-xl border border-amber-200 text-center">
          <span className="text-xs font-semibold text-amber-800 block">
            <MathRenderer content="Inner Triangle $\triangle OAB$" inline />
          </span>
          <span className="text-base font-bold text-amber-950 font-mono mt-1 block">
            <MathRenderer content="$\frac{1}{2}\sin\theta$" inline />
          </span>
          <span className="text-[11px] text-slate-500">Inscribed area</span>
        </div>

        <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-300 text-center">
          <span className="text-xs font-semibold text-emerald-800 block">
            <MathRenderer content="Circular Sector $OAB$" inline />
          </span>
          <span className="text-base font-bold text-emerald-950 font-mono mt-1 block">
            <MathRenderer content="$\frac{1}{2}\theta$" inline />
          </span>
          <span className="text-[11px] text-emerald-700">
            <MathRenderer content="$\theta$ measured in radians" inline />
          </span>
        </div>

        <div className="p-3 bg-white rounded-xl border border-amber-200 text-center">
          <span className="text-xs font-semibold text-amber-800 block">
            <MathRenderer content="Outer Triangle $\triangle OAT$" inline />
          </span>
          <span className="text-base font-bold text-amber-950 font-mono mt-1 block">
            <MathRenderer content="$\frac{1}{2}\tan\theta$" inline />
          </span>
          <span className="text-[11px] text-slate-500">Circumscribed area</span>
        </div>
      </div>

      <div className="bg-white p-3.5 rounded-xl border border-amber-200 text-xs sm:text-sm text-slate-700 space-y-1">
        <p className="font-semibold text-amber-950">The Squeezing Process:</p>
        <div>
          <MathRenderer content="1. Dividing by $\frac{1}{2}\sin\theta$: $1 < \frac{\theta}{\sin\theta} < \frac{1}{\cos\theta}$" />
        </div>
        <div>
          <MathRenderer content="2. Inverting inequalities: $\cos\theta < \frac{\sin\theta}{\theta} < 1$" />
        </div>
        <div>
          <MathRenderer content="3. As $\theta \to 0$, $\cos\theta \to 1$. Because $\frac{\sin\theta}{\theta}$ is trapped between $1$ and a function approaching $1$, its limit must be strictly $1$." />
        </div>
      </div>
    </div>
  );
}
