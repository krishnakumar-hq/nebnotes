'use client';

import React, { useState } from 'react';

export function QuadratureVisualizer() {
  const [mode, setMode] = useState<'trapezoidal' | 'simpson'>('trapezoidal');
  // Curve y = 0.4 + 0.35x + 0.15 sin(1.8x) on [0, 4], n = 4
  const f = (x: number) => 0.4 + 0.35 * x + 0.25 * Math.sin(1.4 * x);
  const xs = [0, 1, 2, 3, 4];
  const mapX = (x: number) => 45 + (x / 4) * 390;
  const mapY = (y: number) => 195 - (y / 2.2) * 165;
  const zeroY = mapY(0);

  const curvePts: string[] = [];
  for (let x = 0; x <= 4.01; x += 0.1) {
    curvePts.push(`${mapX(x).toFixed(1)},${mapY(f(x)).toFixed(1)}`);
  }

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#1D1D1F]">
            {mode === 'trapezoidal' ? 'Trapezoidal Rule (Linear Chords)' : 'Simpson’s 1/3 Rule (Parabolic Arcs)'}
          </h3>
          <p className="text-xs text-[#6E6E73]">
            {mode === 'trapezoidal'
              ? 'Each sub-interval is approximated by a straight chord (weights 1, 2, 2, 2, 1).'
              : 'Each pair of sub-intervals is fitted by a quadratic parabola (weights 1, 4, 2, 4, 1).'}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('trapezoidal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              mode === 'trapezoidal' ? 'bg-[#1D1D1F] text-white' : 'bg-[#F5F5F7] text-[#1D1D1F]'
            }`}
          >
            Trapezoidal
          </button>
          <button
            type="button"
            onClick={() => setMode('simpson')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              mode === 'simpson' ? 'bg-[#1D1D1F] text-white' : 'bg-[#F5F5F7] text-[#1D1D1F]'
            }`}
          >
            Simpson’s 1/3
          </button>
        </div>
      </div>

      <svg viewBox="0 0 480 225" className="w-full h-auto max-h-60 bg-[#FAF8F5] rounded-xl border border-[#E5E5EA]" role="img" aria-label="Numerical Integration Quadrature Comparison">
        {/* Shaded strips */}
        {mode === 'trapezoidal'
          ? xs.slice(0, -1).map((x0, i) => {
              const x1 = xs[i + 1];
              const pts = `${mapX(x0)},${zeroY} ${mapX(x0)},${mapY(f(x0))} ${mapX(x1)},${mapY(f(x1))} ${mapX(x1)},${zeroY}`;
              return (
                <polygon
                  key={i}
                  points={pts}
                  fill="#0071E3"
                  fillOpacity={0.14}
                  stroke="#0071E3"
                  strokeWidth={1.5}
                />
              );
            })
          : [0, 2].map((startIdx) => {
              const x0 = xs[startIdx];
              const x1 = xs[startIdx + 1];
              const x2 = xs[startIdx + 2];
              const y0 = f(x0);
              const y1 = f(x1);
              const y2 = f(x2);
              // Lagrange quadratic through (x0,y0),(x1,y1),(x2,y2)
              const polyPts: string[] = [`${mapX(x0)},${zeroY}`];
              for (let x = x0; x <= x2 + 0.01; x += 0.1) {
                const l0 = ((x - x1) * (x - x2)) / ((x0 - x1) * (x0 - x2));
                const l1 = ((x - x0) * (x - x2)) / ((x1 - x0) * (x1 - x2));
                const l2 = ((x - x0) * (x - x1)) / ((x2 - x0) * (x2 - x1));
                const y = y0 * l0 + y1 * l1 + y2 * l2;
                polyPts.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
              }
              polyPts.push(`${mapX(x2)},${zeroY}`);
              return (
                <polygon
                  key={startIdx}
                  points={polyPts.join(' ')}
                  fill="#10B981"
                  fillOpacity={0.16}
                  stroke="#059669"
                  strokeWidth={1.6}
                />
              );
            })}

        <line x1={30} y1={zeroY} x2={450} y2={zeroY} stroke="#86868B" strokeWidth={1.2} />
        <polyline fill="none" stroke="#1D1D1F" strokeWidth={2.4} points={curvePts.join(' ')} />
        {xs.map((x, idx) => (
          <g key={idx}>
            <line x1={mapX(x)} y1={zeroY} x2={mapX(x)} y2={mapY(f(x))} stroke="#86868B" strokeDasharray="3 3" />
            <circle cx={mapX(x)} cy={mapY(f(x))} r={4} fill="#1D1D1F" />
            <text x={mapX(x) - 6} y={zeroY + 16} fontSize={11} fill="#424245" fontWeight="bold">x{idx}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
