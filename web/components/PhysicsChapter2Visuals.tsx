'use client';

import React, { useState, useMemo } from 'react';
import { MathRenderer } from './MathRenderer';
import {
  Compass,
  Move,
  Maximize2,
  RotateCw,
  Sliders,
  CheckCircle2,
  Info,
  Layers,
  Sparkles,
} from 'lucide-react';

/**
 * 1. Vector Anatomy & Representation Visual
 * Interactive SVG displaying Initial point (Tail), Terminal point (Head), Magnitude, Direction, and Sense.
 */
export function VectorAnatomyVisual() {
  const [magnitude, setMagnitude] = useState<number>(100);
  const [angleDeg, setAngleDeg] = useState<number>(35);

  const angleRad = (angleDeg * Math.PI) / 180;
  const ax = magnitude * Math.cos(angleRad);
  const ay = magnitude * Math.sin(angleRad);

  const originX = 60;
  const originY = 160;
  const tipX = originX + ax;
  const tipY = originY - ay;

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Anatomy of a Vector</span>
          <h4 className="text-base font-bold text-slate-900">Graphical & Symbolic Vector Anatomy</h4>
        </div>
        <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
          Interactive Anatomy
        </span>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/80 p-4 border border-slate-200">
          <svg viewBox="0 0 320 200" className="w-full max-w-md h-auto overflow-visible">
            {/* Coordinate axes */}
            <line x1="30" y1={originY} x2="300" y2={originY} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1={originX} y1="20" x2={originX} y2="180" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="300" y={originY + 14} className="fill-slate-500 text-[10px] font-bold">+X (Horizontal)</text>
            <text x={originX - 10} y="20" className="fill-slate-500 text-[10px] font-bold text-right">+Y</text>

            {/* Angle Arc */}
            <path
              d={`M ${originX + 35} ${originY} A 35 35 0 0 0 ${originX + 35 * Math.cos(angleRad)} ${originY - 35 * Math.sin(angleRad)}`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2"
            />
            <text x={originX + 42} y={originY - 10} className="fill-sky-700 text-xs font-extrabold font-mono">
              θ = {angleDeg}°
            </text>

            {/* Component projections */}
            <line x1={originX} y1={originY} x2={tipX} y2={originY} stroke="#38bdf8" strokeWidth="2.5" />
            <line x1={tipX} y1={originY} x2={tipX} y2={tipY} stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
            <line x1={originX} y1={tipY} x2={tipX} y2={tipY} stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />

            {/* Vector Arrow */}
            <defs>
              <marker id="arrow-anatomy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0369a1" />
              </marker>
            </defs>
            <line x1={originX} y1={originY} x2={tipX} y2={tipY} stroke="#0369a1" strokeWidth="3.5" markerEnd="url(#arrow-anatomy)" />

            {/* Labels */}
            <circle cx={originX} cy={originY} r="4" fill="#0369a1" />
            <text x={originX - 18} y={originY + 16} className="fill-slate-800 text-[11px] font-bold">Tail (Initial)</text>
            <text x={tipX + 6} y={tipY - 6} className="fill-sky-900 text-[12px] font-extrabold">Tip (Terminal)</text>

            {/* Vector Magnitude Label */}
            <text x={(originX + tipX) / 2 - 12} y={(originY + tipY) / 2 - 10} className="fill-sky-800 text-xs font-extrabold font-mono bg-white px-1">
              |A| = {magnitude.toFixed(0)}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3 rounded-xl bg-sky-50/60 p-4 border border-sky-100 text-xs text-slate-800">
            <span className="font-bold text-sky-950 uppercase tracking-wider text-[10px] block">
              Vector Controls
            </span>
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Magnitude (|A|):</span>
                <span className="font-mono text-sky-800">{magnitude} units</span>
              </div>
              <input
                type="range"
                min="40"
                max="180"
                value={magnitude}
                onChange={(e) => setMagnitude(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Direction Angle (θ):</span>
                <span className="font-mono text-sky-800">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min="5"
                max="85"
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2 rounded-xl bg-white p-3.5 border border-slate-200 text-xs">
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Horizontal Component (A_x):</span>
              <span className="font-mono font-bold text-sky-800">{ax.toFixed(1)}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Vertical Component (A_y):</span>
              <span className="font-mono font-bold text-sky-800">{ay.toFixed(1)}</span>
            </div>
            <div className="flex justify-between font-bold text-slate-900">
              <span>Cartesian Vector:</span>
              <span className="font-mono text-sky-900">
                {ax.toFixed(1)}î + {ay.toFixed(1)}ĵ
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. Visual Gallery of 7 Vector Types
 */
export function VectorTypesVisual() {
  const [selectedType, setSelectedType] = useState<string>('unit');

  const types = [
    {
      id: 'unit',
      name: 'Unit Vector',
      symbol: '\\hat{n} = \\frac{\\vec{A}}{|\\vec{A}|}',
      badge: '|n̂| = 1',
      desc: 'Vector of magnitude 1 whose sole purpose is to specify direction in space without changing physical scale.',
      svg: (
        <svg viewBox="0 0 160 80" className="w-full h-16">
          <line x1="20" y1="40" x2="100" y2="40" stroke="#0284c7" strokeWidth="3" markerEnd="url(#arrow-type)" />
          <text x="50" y="32" className="fill-sky-800 font-bold text-[11px] font-mono">|n̂| = 1</text>
        </svg>
      ),
    },
    {
      id: 'parallel',
      name: 'Parallel Vectors',
      symbol: '\\vec{A} \\parallel \\vec{B}',
      badge: 'Same Direction',
      desc: 'Vectors with identical direction, regardless of whether their lengths are equal or unequal.',
      svg: (
        <svg viewBox="0 0 160 80" className="w-full h-16">
          <line x1="20" y1="28" x2="130" y2="28" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-type)" />
          <line x1="20" y1="52" x2="90" y2="52" stroke="#0ea5e9" strokeWidth="2.5" markerEnd="url(#arrow-type)" />
          <text x="135" y="32" className="fill-slate-600 text-[10px]">A</text>
          <text x="95" y="56" className="fill-slate-600 text-[10px]">B</text>
        </svg>
      ),
    },
    {
      id: 'equal',
      name: 'Equal Vectors',
      symbol: '\\vec{A} = \\vec{B}',
      badge: 'Same |A| & Dir',
      desc: 'Vectors possessing both the exact same length (magnitude) and the exact same direction.',
      svg: (
        <svg viewBox="0 0 160 80" className="w-full h-16">
          <line x1="20" y1="28" x2="120" y2="28" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arrow-green)" />
          <line x1="20" y1="52" x2="120" y2="52" stroke="#059669" strokeWidth="2.5" markerEnd="url(#arrow-green)" />
          <text x="125" y="32" className="fill-emerald-800 text-[10px] font-bold">A</text>
          <text x="125" y="56" className="fill-emerald-800 text-[10px] font-bold">B</text>
        </svg>
      ),
    },
    {
      id: 'negative',
      name: 'Negative Vector',
      symbol: '\\vec{B} = -\\vec{A}',
      badge: '180° Inverted',
      desc: 'Vector of identical magnitude pointing in the diametrically opposite direction.',
      svg: (
        <svg viewBox="0 0 160 80" className="w-full h-16">
          <line x1="20" y1="28" x2="120" y2="28" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-type)" />
          <line x1="120" y1="52" x2="20" y2="52" stroke="#e11d48" strokeWidth="2.5" markerEnd="url(#arrow-red)" />
          <text x="125" y="32" className="fill-sky-800 text-[10px] font-bold">A</text>
          <text x="10" y="56" className="fill-rose-800 text-[10px] font-bold">-A</text>
        </svg>
      ),
    },
    {
      id: 'collinear',
      name: 'Collinear Vectors',
      symbol: '\\text{Common Line}',
      badge: 'Along Same Line',
      desc: 'Vectors acting along the exact same straight line or parallel lines, parallel or antiparallel.',
      svg: (
        <svg viewBox="0 0 160 80" className="w-full h-16">
          <line x1="10" y1="40" x2="70" y2="40" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-type)" />
          <line x1="85" y1="40" x2="145" y2="40" stroke="#0369a1" strokeWidth="2.5" markerEnd="url(#arrow-type)" />
        </svg>
      ),
    },
    {
      id: 'coplanar',
      name: 'Coplanar Vectors',
      symbol: '\\text{In Plane } \\mathcal{P}',
      badge: 'Common Plane',
      desc: 'Vectors that lie completely within the same geometric two-dimensional plane.',
      svg: (
        <svg viewBox="0 0 160 80" className="w-full h-16">
          <polygon points="10,65 50,15 150,15 110,65" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.5" />
          <line x1="40" y1="45" x2="85" y2="35" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrow-type)" />
          <line x1="60" y1="55" x2="100" y2="45" stroke="#0284c7" strokeWidth="2" markerEnd="url(#arrow-type)" />
        </svg>
      ),
    },
    {
      id: 'null',
      name: 'Null (Zero) Vector',
      symbol: '|\\vec{0}| = 0',
      badge: 'Zero Length',
      desc: 'Vector of zero magnitude with coinciding initial and terminal points; direction is indeterminate.',
      svg: (
        <svg viewBox="0 0 160 80" className="w-full h-16 flex items-center justify-center">
          <circle cx="80" cy="40" r="5" fill="#64748b" />
          <text x="92" y="44" className="fill-slate-600 text-xs font-bold font-mono">0⃗</text>
        </svg>
      ),
    },
  ];

  const current = types.find((t) => t.id === selectedType) || types[0];

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <defs>
        <marker id="arrow-type" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
        </marker>
        <marker id="arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
        </marker>
        <marker id="arrow-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48" />
        </marker>
      </defs>

      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Classification Gallery</span>
          <h4 className="text-base font-bold text-slate-900">Seven Canonical Types of Vectors</h4>
        </div>
        <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
          Source: Section 2.2
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedType(t.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              selectedType === t.id
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-sky-100'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-12 rounded-xl bg-slate-50 p-4 border border-slate-200">
        <div className="sm:col-span-5 flex items-center justify-center bg-white rounded-lg p-3 border border-slate-100">
          {current.svg}
        </div>
        <div className="sm:col-span-7 flex flex-col justify-center space-y-2">
          <div className="flex items-center gap-2">
            <h5 className="font-bold text-slate-900 text-sm">{current.name}</h5>
            <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800">
              {current.badge}
            </span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{current.desc}</p>
          <div className="text-xs font-mono font-bold text-sky-900">
            <MathRenderer content={`$${current.symbol}$`} />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. Interactive Parallelogram & Triangle Law Visualizer
 */
export function VectorAdditionLawsVisual() {
  const [p, setP] = useState<number>(60);
  const [q, setQ] = useState<number>(50);
  const [theta, setTheta] = useState<number>(60);
  const [activeLaw, setActiveLaw] = useState<'parallelogram' | 'triangle'>('parallelogram');

  const thetaRad = (theta * Math.PI) / 180;
  const r = Math.sqrt(p * p + q * q + 2 * p * q * Math.cos(thetaRad));
  const alphaRad = Math.atan2(q * Math.sin(thetaRad), p + q * Math.cos(thetaRad));
  const alphaDeg = (alphaRad * 180) / Math.PI;

  const originX = 50;
  const originY = 160;
  const px = originX + p * 1.5;
  const py = originY;

  const qx = originX + q * 1.5 * Math.cos(thetaRad);
  const qy = originY - q * 1.5 * Math.sin(thetaRad);

  const rx = originX + (p + q * Math.cos(thetaRad)) * 1.5;
  const ry = originY - q * 1.5 * Math.sin(thetaRad);

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Analytical Composition</span>
          <h4 className="text-base font-bold text-slate-900">Interactive Vector Addition Laws</h4>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => setActiveLaw('parallelogram')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              activeLaw === 'parallelogram' ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Parallelogram Law
          </button>
          <button
            onClick={() => setActiveLaw('triangle')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              activeLaw === 'triangle' ? 'bg-sky-700 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Triangle Law
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/70 p-4 border border-slate-200">
          <svg viewBox="0 0 340 210" className="w-full max-w-md h-auto overflow-visible">
            <defs>
              <marker id="arr-p" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker id="arr-q" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker id="arr-r" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
              </marker>
            </defs>

            {/* Base Vector P */}
            <line x1={originX} y1={originY} x2={px} y2={py} stroke="#0284c7" strokeWidth="3" markerEnd="url(#arr-p)" />
            <text x={(originX + px) / 2} y={originY + 16} className="fill-sky-800 text-xs font-bold">P⃗ = {p}N</text>

            {activeLaw === 'parallelogram' ? (
              <>
                {/* Vector Q from origin */}
                <line x1={originX} y1={originY} x2={qx} y2={qy} stroke="#0284c7" strokeWidth="3" markerEnd="url(#arr-q)" />
                <text x={qx - 14} y={qy - 4} className="fill-sky-800 text-xs font-bold">Q⃗ = {q}N</text>

                {/* Dashed parallelogram sides */}
                <line x1={px} y1={py} x2={rx} y2={ry} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1={qx} y1={qy} x2={rx} y2={ry} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* Diagonal Resultant R */}
                <line x1={originX} y1={originY} x2={rx} y2={ry} stroke="#059669" strokeWidth="3.5" markerEnd="url(#arr-r)" />
                <text x={rx + 8} y={ry + 4} className="fill-emerald-800 text-xs font-extrabold">R⃗ = {r.toFixed(1)}N</text>
              </>
            ) : (
              <>
                {/* Head-to-Tail Triangle Law: Vector Q placed at head of P */}
                <line x1={px} y1={py} x2={rx} y2={ry} stroke="#0284c7" strokeWidth="3" markerEnd="url(#arr-q)" />
                <text x={rx + 8} y={(py + ry) / 2} className="fill-sky-800 text-xs font-bold">Q⃗ = {q}N</text>

                {/* Third closing side R */}
                <line x1={originX} y1={originY} x2={rx} y2={ry} stroke="#059669" strokeWidth="3.5" markerEnd="url(#arr-r)" />
                <text x={(originX + rx) / 2 - 20} y={(originY + ry) / 2 - 8} className="fill-emerald-800 text-xs font-extrabold">R⃗ = {r.toFixed(1)}N</text>

                {/* Construction line CD */}
                <line x1={px} y1={originY} x2={rx} y2={originY} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1={rx} y1={ry} x2={rx} y2={originY} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
              </>
            )}

            {/* Angle alpha */}
            <path
              d={`M ${originX + 28} ${originY} A 28 28 0 0 0 ${originX + 28 * Math.cos(alphaRad)} ${originY - 28 * Math.sin(alphaRad)}`}
              fill="none"
              stroke="#059669"
              strokeWidth="2"
            />
            <text x={originX + 32} y={originY - 6} className="fill-emerald-800 text-[10px] font-bold font-mono">
              α = {alphaDeg.toFixed(1)}°
            </text>
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3 rounded-xl bg-sky-50/60 p-4 border border-sky-100 text-xs text-slate-800">
            <span className="font-bold text-sky-950 uppercase tracking-wider text-[10px] block">
              Parameter Controls
            </span>
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Vector P:</span>
                <span className="font-mono text-sky-800">{p} N</span>
              </div>
              <input type="range" min="20" max="90" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full accent-sky-600" />
            </div>
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Vector Q:</span>
                <span className="font-mono text-sky-800">{q} N</span>
              </div>
              <input type="range" min="20" max="90" value={q} onChange={(e) => setQ(Number(e.target.value))} className="w-full accent-sky-600" />
            </div>
            <div>
              <div className="flex justify-between font-bold text-slate-700 mb-1">
                <span>Angle θ:</span>
                <span className="font-mono text-sky-800">{theta}°</span>
              </div>
              <input type="range" min="0" max="180" value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="w-full accent-sky-600" />
            </div>

            <div className="pt-2 flex flex-wrap gap-1.5 border-t border-sky-200/60">
              <span className="text-[10px] text-slate-500 font-semibold block w-full">Quick Cases:</span>
              <button onClick={() => setTheta(0)} className="rounded bg-white px-2 py-0.5 text-[10px] font-bold border border-sky-200 text-sky-900">0° (Parallel)</button>
              <button onClick={() => setTheta(90)} className="rounded bg-white px-2 py-0.5 text-[10px] font-bold border border-sky-200 text-sky-900">90° (Orthogonal)</button>
              <button onClick={() => { setTheta(120); setP(50); setQ(50); }} className="rounded bg-white px-2 py-0.5 text-[10px] font-bold border border-sky-200 text-sky-900">120° (P=Q)</button>
              <button onClick={() => setTheta(180)} className="rounded bg-white px-2 py-0.5 text-[10px] font-bold border border-sky-200 text-sky-900">180° (Antiparallel)</button>
            </div>
          </div>

          <div className="space-y-1.5 rounded-xl bg-emerald-50/80 p-3.5 border border-emerald-200 text-xs">
            <span className="font-bold text-emerald-950 block text-[11px]">Resultant Output:</span>
            <div className="flex justify-between text-emerald-900 font-bold">
              <span>Magnitude (R):</span>
              <span className="font-mono">{r.toFixed(2)} N</span>
            </div>
            <div className="flex justify-between text-emerald-900 font-bold">
              <span>Direction (α):</span>
              <span className="font-mono">{alphaDeg.toFixed(2)}° relative to P</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. Interactive Dot Product Visualizer (Orthogonality & Projections)
 */
export function DotProductVisual() {
  const [theta, setTheta] = useState<number>(45);
  const a = 5;
  const b = 4;

  const thetaRad = (theta * Math.PI) / 180;
  const dotProduct = a * b * Math.cos(thetaRad);
  const projection = b * Math.cos(thetaRad);

  const originX = 50;
  const originY = 140;
  const ax = originX + a * 25;
  const ay = originY;

  const bx = originX + b * 25 * Math.cos(thetaRad);
  const by = originY - b * 25 * Math.sin(thetaRad);

  const projX = originX + projection * 25;

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Scalar Multiplication</span>
          <h4 className="text-base font-bold text-slate-900">Interactive Scalar (Dot) Product & Orthogonality</h4>
        </div>
        <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
          A · B = AB cosθ
        </span>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/70 p-4 border border-slate-200">
          <svg viewBox="0 0 320 180" className="w-full max-w-md h-auto overflow-visible">
            <defs>
              <marker id="arr-dp-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker id="arr-dp-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0369a1" />
              </marker>
            </defs>

            {/* Vector A */}
            <line x1={originX} y1={originY} x2={ax} y2={ay} stroke="#0284c7" strokeWidth="3" markerEnd="url(#arr-dp-a)" />
            <text x={ax + 8} y={ay + 4} className="fill-sky-800 text-xs font-bold">A⃗ (|A| = 5)</text>

            {/* Vector B */}
            <line x1={originX} y1={originY} x2={bx} y2={by} stroke="#0369a1" strokeWidth="3" markerEnd="url(#arr-dp-b)" />
            <text x={bx + 6} y={by - 4} className="fill-sky-900 text-xs font-bold">B⃗ (|B| = 4)</text>

            {/* Projection dashed line */}
            <line x1={bx} y1={by} x2={projX} y2={originY} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx={projX} cy={originY} r="3" fill="#0ea5e9" />

            {/* Angle Arc */}
            <path
              d={`M ${originX + 25} ${originY} A 25 25 0 0 0 ${originX + 25 * Math.cos(thetaRad)} ${originY - 25 * Math.sin(thetaRad)}`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2"
            />
            <text x={originX + 32} y={originY - 8} className="fill-sky-800 text-xs font-bold font-mono">
              θ = {theta}°
            </text>
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3 rounded-xl bg-sky-50/60 p-4 border border-sky-100 text-xs text-slate-800">
            <div className="flex justify-between font-bold text-slate-700">
              <span>Included Angle (θ):</span>
              <span className="font-mono text-sky-800">{theta}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              value={theta}
              onChange={(e) => setTheta(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-bold">
              <span>0° (Max)</span>
              <span>90° (Zero)</span>
              <span>180° (Min)</span>
            </div>
          </div>

          <div className={`space-y-2 rounded-xl p-4 border text-xs ${
            theta === 90
              ? 'bg-amber-50 border-amber-300 text-amber-950'
              : dotProduct > 0
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-rose-50 border-rose-200 text-rose-950'
          }`}>
            <div className="flex justify-between font-bold">
              <span>Scalar Dot Product:</span>
              <span className="font-mono text-sm">{dotProduct.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Projection of B on A:</span>
              <span className="font-mono font-bold">{projection.toFixed(2)}</span>
            </div>
            <div className="pt-2 border-t border-inherit text-[11px] font-semibold">
              {theta === 90 ? (
                <span>⚡ <strong>Orthogonal (Perpendicular):</strong> Dot product vanishes completely!</span>
              ) : theta < 90 ? (
                <span>✓ <strong>Acute Angle:</strong> Positive projection and positive scalar product.</span>
              ) : (
                <span>⚠️ <strong>Obtuse Angle:</strong> Negative projection and negative scalar product.</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 5. Interactive Cross Product & Right-Hand Rule Visualizer
 */
export function CrossProductVisual() {
  const [theta, setTheta] = useState<number>(55);
  const [reversed, setReversed] = useState<boolean>(false);

  const a = 5;
  const b = 4;
  const thetaRad = (theta * Math.PI) / 180;
  const crossMagnitude = a * b * Math.sin(thetaRad);

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Vector Multiplication</span>
          <h4 className="text-base font-bold text-slate-900">Interactive Vector (Cross) Product & Right-Hand Rule</h4>
        </div>
        <button
          onClick={() => setReversed(!reversed)}
          className="rounded-lg bg-sky-700 px-3 py-1 text-xs font-bold text-white shadow-xs hover:bg-sky-800 transition-all"
        >
          {reversed ? 'Switch to A × B' : 'Reverse to B × A'}
        </button>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col items-center justify-center rounded-xl bg-slate-50/70 p-4 border border-slate-200">
          <svg viewBox="0 0 320 200" className="w-full max-w-md h-auto overflow-visible">
            <defs>
              <marker id="arr-cp-plane" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <marker id="arr-cp-normal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={reversed ? '#e11d48' : '#059669'} />
              </marker>
            </defs>

            {/* 3D Perspective Plane */}
            <polygon points="40,140 100,90 280,90 220,140" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.5" />

            {/* Origin O */}
            <circle cx="110" cy="120" r="4" fill="#0369a1" />

            {/* Vector A */}
            <line x1="110" y1="120" x2="210" y2="120" stroke="#0284c7" strokeWidth="3" markerEnd="url(#arr-cp-plane)" />
            <text x="215" y="124" className="fill-sky-800 text-xs font-bold">A⃗</text>

            {/* Vector B */}
            <line x1="110" y1="120" x2="160" y2="100" stroke="#0ea5e9" strokeWidth="3" markerEnd="url(#arr-cp-plane)" />
            <text x="165" y="98" className="fill-sky-900 text-xs font-bold">B⃗</text>

            {/* Normal Vector (A × B or B × A) */}
            {reversed ? (
              <>
                <line x1="110" y1="120" x2="110" y2="185" stroke="#e11d48" strokeWidth="3.5" markerEnd="url(#arr-cp-normal)" />
                <text x="118" y="180" className="fill-rose-700 text-xs font-extrabold font-mono">B⃗ × A⃗ = -C⃗ (Downward)</text>
              </>
            ) : (
              <>
                <line x1="110" y1="120" x2="110" y2="40" stroke="#059669" strokeWidth="3.5" markerEnd="url(#arr-cp-normal)" />
                <text x="118" y="44" className="fill-emerald-800 text-xs font-extrabold font-mono">A⃗ × B⃗ = C⃗ (Upward)</text>
              </>
            )}

            {/* Right-angle square with plane */}
            <rect x="110" y={reversed ? "120" : "110"} width="10" height="10" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3 rounded-xl bg-sky-50/60 p-4 border border-sky-100 text-xs text-slate-800">
            <div className="flex justify-between font-bold text-slate-700">
              <span>Included Angle (θ):</span>
              <span className="font-mono text-sky-800">{theta}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              value={theta}
              onChange={(e) => setTheta(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-bold">
              <span>0° (Parallel: 0)</span>
              <span>90° (Max Area)</span>
              <span>180° (0)</span>
            </div>
          </div>

          <div className="space-y-2 rounded-xl bg-white p-4 border border-slate-200 text-xs text-slate-700">
            <div className="flex justify-between font-bold text-slate-900 border-b border-slate-100 pb-1.5">
              <span>Area of Parallelogram:</span>
              <span className="font-mono text-sky-900">{crossMagnitude.toFixed(2)} units²</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <span>Orientation:</span>
              <span className="font-bold text-slate-800">
                {reversed ? 'Pointing Downward (-n̂)' : 'Pointing Upward (+n̂)'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-snug pt-1 flex items-center gap-1.5 flex-wrap">
              <strong>Anti-commutative Property:</strong> Reversing operand order flips direction by 180°, proving <MathRenderer content="$\vec{B}\times\vec{A} = -(\vec{A}\times\vec{B})$" />.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 6. Question 36 Spelunker Cave Closed Polygon Displacement Visual
 */
export function SpelunkerCaveVisual() {
  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="border-b border-sky-100 pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">Exercise Visual Model</span>
          <h4 className="text-base font-bold text-slate-900">Question 36: Spelunker Cave Closed Polygon Displacement</h4>
        </div>
        <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-bold text-sky-800">
          Textbook Exercise Q36
        </span>
      </div>

      <div className="mt-4 flex flex-col items-center justify-center rounded-xl bg-slate-50 p-4 border border-slate-200">
        <svg viewBox="0 0 360 220" className="w-full max-w-md h-auto overflow-visible">
          <defs>
            <marker id="arr-cave" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
            </marker>
            <marker id="arr-cave-close" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
            </marker>
          </defs>

          {/* Compass Rose */}
          <g transform="translate(40, 40)">
            <line x1="0" y1="-18" x2="0" y2="18" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="-18" y1="0" x2="18" y2="0" stroke="#94a3b8" strokeWidth="1.5" />
            <text x="-4" y="-22" className="fill-slate-600 text-[10px] font-bold">N</text>
            <text x="22" y="4" className="fill-slate-600 text-[10px] font-bold">E</text>
            <text x="-4" y="30" className="fill-slate-600 text-[10px] font-bold">S</text>
            <text x="-32" y="4" className="fill-slate-600 text-[10px] font-bold">W</text>
          </g>

          {/* Polygon Vertices:
              Origin: (220, 140)
              P1 (180m W): (130, 140)
              P2 (210m at 45° E of S: dx = +148.5, dy = -148.5 in math -> down in svg +74): (204, 214)
              P3 (280m at 30° E of N: dx = +140, dy = +242.5 in math -> up in svg -121): (274, 93)
              Closing back to Origin: (220, 140)
          */}
          {/* Leg 1: 180m West */}
          <line x1="220" y1="140" x2="130" y2="140" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arr-cave)" />
          <text x="160" y="132" className="fill-sky-800 text-[10px] font-bold">d₁ = 180m W</text>

          {/* Leg 2: 210m 45° E of S */}
          <line x1="130" y1="140" x2="204" y2="214" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arr-cave)" />
          <text x="145" y="190" className="fill-sky-800 text-[10px] font-bold">d₂ = 210m SE</text>

          {/* Leg 3: 280m 30° E of N */}
          <line x1="204" y1="214" x2="274" y2="93" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arr-cave)" />
          <text x="250" y="170" className="fill-sky-800 text-[10px] font-bold">d₃ = 280m (30° E of N)</text>

          {/* Leg 4 (Closing displacement): 143.55m South of West */}
          <line x1="274" y1="93" x2="220" y2="140" stroke="#059669" strokeWidth="3" strokeDasharray="4 2" markerEnd="url(#arr-cave-close)" />
          <text x="255" y="125" className="fill-emerald-800 text-[11px] font-extrabold font-mono">d₄ = 143.55m</text>
          <text x="255" y="138" className="fill-emerald-700 text-[9px] font-bold">(40.90° S of W)</text>

          {/* Start/End marker */}
          <circle cx="220" cy="140" r="5" fill="#059669" />
          <text x="210" y="156" className="fill-slate-800 text-[11px] font-bold">Start / Origin (0,0)</text>
        </svg>
      </div>

      <div className="mt-3 rounded-xl bg-sky-50/70 p-3 text-xs text-sky-950 flex items-center justify-between">
        <span><strong>Vector Loop Condition:</strong> d⃗₁ + d⃗₂ + d⃗₃ + d⃗₄ = 0⃗</span>
        <span className="font-mono font-bold text-emerald-800">d₄ = 143.55 m at 40.90° S of W</span>
      </div>
    </div>
  );
}
