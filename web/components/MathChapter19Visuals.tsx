'use client';

import React, { useState } from 'react';

export function BisectionVisualizer() {
  const [step, setStep] = useState(0);
  // Function f(x) = x^2 - 3 on [1, 2]
  const steps = [
    { a: 1, b: 2, c: 1.5, fc: -0.75, label: 'Initial [1, 2] -> c0 = 1.5 (f < 0)' },
    { a: 1.5, b: 2, c: 1.75, fc: 0.0625, label: 'Narrowed [1.5, 2] -> c1 = 1.75 (f > 0)' },
    { a: 1.5, b: 1.75, c: 1.625, fc: -0.3594, label: 'Narrowed [1.5, 1.75] -> c2 = 1.625 (f < 0)' },
    { a: 1.625, b: 1.75, c: 1.6875, fc: -0.1523, label: 'Narrowed [1.625, 1.75] -> c3 = 1.6875 (f < 0)' },
  ];
  const cur = steps[step];

  // Map x in [0.8, 2.2] to [40, 440], y in [-2.5, 1.5] to [200, 20]
  const mapX = (x: number) => 40 + ((x - 0.8) / 1.4) * 400;
  const mapY = (y: number) => 200 - ((y + 2.5) / 4.0) * 180;
  const zeroY = mapY(0);

  const curvePoints: string[] = [];
  for (let x = 0.85; x <= 2.15; x += 0.05) {
    curvePoints.push(`${mapX(x).toFixed(1)},${mapY(x * x - 3).toFixed(1)}`);
  }

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#1D1D1F]">Bisection Interval Narrowing: f(x) = x² − 3</h3>
          <p className="text-xs text-[#6E6E73]">Opposite signs at a and b trap √3 ≈ 1.732 inside a halving bracket.</p>
        </div>
        <div className="flex items-center gap-1.5">
          {steps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStep(idx)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                step === idx ? 'bg-[#1D1D1F] text-white' : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
              }`}
            >
              Step {idx}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 480 230" className="w-full h-auto max-h-60 bg-[#FAF8F5] rounded-xl border border-[#E5E5EA]" role="img" aria-label="Bisection Method Interval Narrowing">
        {/* Highlighted bracket */}
        <rect x={mapX(cur.a)} y={20} width={mapX(cur.b) - mapX(cur.a)} height={180} fill="#0071E3" fillOpacity="0.10" />
        {/* Axes */}
        <line x1={30} y1={zeroY} x2={450} y2={zeroY} stroke="#86868B" strokeWidth={1.2} />
        {/* Curve */}
        <polyline fill="none" stroke="#1D1D1F" strokeWidth={2.5} points={curvePoints.join(' ')} />
        {/* Root sqrt(3) */}
        <circle cx={mapX(Math.sqrt(3))} cy={zeroY} r={4.5} fill="#10B981" />
        <text x={mapX(Math.sqrt(3)) + 6} y={zeroY - 8} fontSize={11} fontWeight="bold" fill="#047857">√3</text>
        {/* Endpoints & Midpoint */}
        <line x1={mapX(cur.a)} y1={20} x2={mapX(cur.a)} y2={200} stroke="#0071E3" strokeDasharray="4 3" strokeWidth={1.5} />
        <line x1={mapX(cur.b)} y1={20} x2={mapX(cur.b)} y2={200} stroke="#0071E3" strokeDasharray="4 3" strokeWidth={1.5} />
        <line x1={mapX(cur.c)} y1={zeroY} x2={mapX(cur.c)} y2={mapY(cur.fc)} stroke="#D97706" strokeWidth={2} />
        <circle cx={mapX(cur.c)} cy={mapY(cur.fc)} r={4.5} fill="#D97706" />
        <text x={mapX(cur.a) - 6} y={216} fontSize={11} fill="#0071E3" fontWeight="bold">a={cur.a}</text>
        <text x={mapX(cur.b) - 10} y={216} fontSize={11} fill="#0071E3" fontWeight="bold">b={cur.b}</text>
        <text x={mapX(cur.c) - 12} y={zeroY + 15} fontSize={11} fill="#B45309" fontWeight="bold">c={cur.c}</text>
      </svg>
      <p className="text-xs font-medium text-[#424245]">{cur.label}</p>
    </div>
  );
}

export function NewtonRaphsonVisualizer() {
  const [iter, setIter] = useState(0);
  // f(x) = x^2 - 3 starting at x0 = 1.0 -> x1 = 2.0 -> x2 = 1.75 -> x3 = 1.7321
  const iterates = [1.0, 2.0, 1.75, 1.7321];
  const xCur = iterates[iter];
  const yCur = xCur * xCur - 3;
  const slope = 2 * xCur;
  const xNext = xCur - yCur / slope;

  const mapX = (x: number) => 40 + ((x - 0.8) / 1.5) * 400;
  const mapY = (y: number) => 195 - ((y + 2.4) / 4.2) * 175;
  const zeroY = mapY(0);

  const curvePoints: string[] = [];
  for (let x = 0.85; x <= 2.25; x += 0.05) {
    curvePoints.push(`${mapX(x).toFixed(1)},${mapY(x * x - 3).toFixed(1)}`);
  }

  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#1D1D1F]">Newton-Raphson Tangent Steps: f(x) = x² − 3</h3>
          <p className="text-xs text-[#6E6E73]">Each tangent line at (xₙ, f(xₙ)) crosses the x-axis at xₙ₊₁.</p>
        </div>
        <div className="flex items-center gap-1.5">
          {iterates.slice(0, 3).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setIter(idx)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                iter === idx ? 'bg-[#1D1D1F] text-white' : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
              }`}
            >
              x{idx} → x{idx + 1}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 480 225" className="w-full h-auto max-h-60 bg-[#FAF8F5] rounded-xl border border-[#E5E5EA]" role="img" aria-label="Newton-Raphson Tangent Line Approximation">
        <line x1={30} y1={zeroY} x2={450} y2={zeroY} stroke="#86868B" strokeWidth={1.2} />
        <polyline fill="none" stroke="#1D1D1F" strokeWidth={2.5} points={curvePoints.join(' ')} />
        {/* Vertical drop from xCur */}
        <line x1={mapX(xCur)} y1={zeroY} x2={mapX(xCur)} y2={mapY(yCur)} stroke="#6366F1" strokeDasharray="4 3" strokeWidth={1.5} />
        {/* Tangent line to xNext */}
        <line x1={mapX(xCur)} y1={mapY(yCur)} x2={mapX(xNext)} y2={zeroY} stroke="#E11D48" strokeWidth={2} />
        <circle cx={mapX(xCur)} cy={mapY(yCur)} r={4.5} fill="#6366F1" />
        <circle cx={mapX(xNext)} cy={zeroY} r={4.5} fill="#E11D48" />
        <circle cx={mapX(Math.sqrt(3))} cy={zeroY} r={4} fill="#10B981" />
        <text x={mapX(xCur) - 8} y={zeroY + 16} fontSize={11} fill="#4F46E5" fontWeight="bold">x{iter}={xCur.toFixed(2)}</text>
        <text x={mapX(xNext) - 10} y={zeroY - 10} fontSize={11} fill="#E11D48" fontWeight="bold">x{iter + 1}={xNext.toFixed(3)}</text>
      </svg>
    </div>
  );
}
