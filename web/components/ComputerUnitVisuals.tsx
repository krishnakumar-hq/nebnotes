'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, ArrowRight, Check, Sparkles, RefreshCw } from 'lucide-react';

// ==========================================
// UNIT 1: SYSTEM BUS & DATA FLOW ANIMATOR
// ==========================================
export function VonNeumannArchitectureVisual() {
  const [activeBus, setActiveBus] = useState<'all' | 'data' | 'address' | 'control'>('all');
  const [isPlaying, setIsPlaying] = useState(true);
  const [cycleStep, setCycleStep] = useState(0); // 0: Fetch, 1: Decode, 2: Execute, 3: Store
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setCycleStep((prev) => (prev + 1) % 4);
    }, 2400);
    return () => clearInterval(timer);
  }, [isPlaying, prefersReducedMotion]);

  const stepDescriptions = [
    { name: '1. Instruction Fetch', bus: 'address', detail: 'CPU outputs Program Counter (PC) address on Address Bus → RAM loads opcode into Memory Buffer Register (MBR)' },
    { name: '2. Instruction Decode', bus: 'control', detail: 'Control Unit (CU) interprets the instruction opcode and generates synchronized timing pulses' },
    { name: '3. Operand Fetch & Execute', bus: 'data', detail: 'Data Bus streams numerical values from RAM to ALU; Arithmetic Logic Unit performs computation' },
    { name: '4. Writeback / Store', bus: 'data', detail: 'Result stored in Accumulator (AC) and transferred via Data Bus back to primary memory location' },
  ];

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#5B4BCE] px-2 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider">
              Interactive Animation
            </span>
            <h4 className="text-sm font-bold text-slate-900">von Neumann Architecture: Machine Cycle & System Bus</h4>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">Real-time simulation of Fetch-Decode-Execute-Store machine cycle across the Tri-Bus structure</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 text-xs font-semibold">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-slate-700 hover:bg-indigo-50 shadow-xs"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setCycleStep(0)}
            aria-label="Reset cycle"
            className="flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-slate-700 hover:bg-indigo-50"
          >
            <RotateCcw className="w-3.5 h-3.5 text-indigo-600" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Cycle Indicator Ribbon */}
      <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {stepDescriptions.map((step, idx) => {
          const isActive = cycleStep === idx;
          return (
            <button
              key={idx}
              onClick={() => {
                setCycleStep(idx);
                setIsPlaying(false);
              }}
              className={`rounded-xl p-2.5 text-left border transition-all ${
                isActive
                  ? 'border-[#5B4BCE] bg-white shadow-xs ring-2 ring-[#5B4BCE]/20'
                  : 'border-transparent bg-white/60 hover:bg-white text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-bold ${isActive ? 'text-[#5B4BCE]' : 'text-slate-700'}`}>
                  {step.name}
                </span>
                {isActive && <span className="w-2 h-2 rounded-full bg-[#19A7B5] animate-ping" />}
              </div>
              <p className="mt-1 text-[10px] text-slate-500 line-clamp-1">{step.detail}</p>
            </button>
          );
        })}
      </div>

      {/* Interactive Architecture Canvas */}
      <div className="mt-4 overflow-x-auto">
        <svg viewBox="0 0 740 370" className="mx-auto w-full max-w-[720px] select-none text-xs font-sans">
          <defs>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#D97706" />
            </marker>
            <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563EB" />
            </marker>
            <marker id="arrow-rose" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#E11D48" />
            </marker>

            {/* Pulsing Packet Gradients */}
            <radialGradient id="packet-amber" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
            <radialGradient id="packet-blue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </radialGradient>
            <radialGradient id="packet-rose" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </radialGradient>
          </defs>

          {/* Central Processing Unit (CPU) Container */}
          <rect
            x="20"
            y="20"
            width="310"
            height="230"
            rx="12"
            fill="#FFFFFF"
            stroke={cycleStep === 1 || cycleStep === 2 ? '#5B4BCE' : '#CBD5E1'}
            strokeWidth={cycleStep === 1 || cycleStep === 2 ? '2.5' : '1.5'}
            strokeDasharray={cycleStep === 1 || cycleStep === 2 ? 'none' : '6 3'}
          />
          <text x="35" y="42" fill="#5B4BCE" fontWeight="bold" fontSize="13">CENTRAL PROCESSING UNIT (CPU)</text>

          {/* Control Unit */}
          <rect
            x="35"
            y="60"
            width="130"
            height="70"
            rx="8"
            fill={cycleStep === 1 ? '#E0E7FF' : '#F0EDFF'}
            stroke="#5B4BCE"
            strokeWidth={cycleStep === 1 ? '2.5' : '1.5'}
          />
          <text x="100" y="88" textAnchor="middle" fill="#40359B" fontWeight="bold" fontSize="11">CONTROL UNIT (CU)</text>
          <text x="100" y="104" textAnchor="middle" fill="#64748B" fontSize="9">
            {cycleStep === 1 ? '● DECODING OPCODE...' : 'Master Clock & Sequencer'}
          </text>

          {/* Registers */}
          <rect
            x="180"
            y="60"
            width="135"
            height="70"
            rx="8"
            fill={cycleStep === 0 || cycleStep === 3 ? '#E0E7FF' : '#F0EDFF'}
            stroke="#5B4BCE"
            strokeWidth={cycleStep === 0 || cycleStep === 3 ? '2.5' : '1.5'}
          />
          <text x="247" y="85" textAnchor="middle" fill="#40359B" fontWeight="bold" fontSize="11">REGISTERS</text>
          <text x="247" y="100" textAnchor="middle" fill="#64748B" fontSize="9">PC, IR, MAR, MBR</text>
          <text x="247" y="114" textAnchor="middle" fill="#4338CA" fontSize="9" fontWeight="bold">
            Accumulator: {cycleStep === 3 ? '0x00FF (Stored)' : '0x002A'}
          </text>

          {/* ALU */}
          <rect
            x="35"
            y="150"
            width="280"
            height="85"
            rx="8"
            fill={cycleStep === 2 ? '#FEF3C7' : '#EEF2FF'}
            stroke={cycleStep === 2 ? '#D97706' : '#4338CA'}
            strokeWidth={cycleStep === 2 ? '2.5' : '1.5'}
          />
          <text x="175" y="180" textAnchor="middle" fill={cycleStep === 2 ? '#B45309' : '#312E81'} fontWeight="bold" fontSize="12">
            ARITHMETIC LOGIC UNIT (ALU)
          </text>
          <text x="175" y="198" textAnchor="middle" fill="#6366F1" fontSize="10">
            {cycleStep === 2 ? '⚡ COMPUTING: [AC] + [MBR] → ALU RESULT' : 'Arithmetic (+, -, *, /) & Logical (AND, OR, NOT)'}
          </text>

          {/* Primary Memory Unit */}
          <rect
            x="375"
            y="20"
            width="160"
            height="230"
            rx="12"
            fill="#FFFFFF"
            stroke={cycleStep === 0 || cycleStep === 3 ? '#0284C7' : '#E2E8F0'}
            strokeWidth={cycleStep === 0 || cycleStep === 3 ? '2.5' : '1.5'}
          />
          <text x="455" y="45" textAnchor="middle" fill="#0284C7" fontWeight="bold" fontSize="13">PRIMARY MEMORY</text>
          <rect x="390" y="60" width="130" height="75" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1" />
          <text x="455" y="92" textAnchor="middle" fill="#0369A1" fontWeight="bold" fontSize="11">RAM (Volatile)</text>
          <text x="455" y="108" textAnchor="middle" fill="#64748B" fontSize="9">
            {cycleStep === 0 ? 'Reading Opcode...' : cycleStep === 3 ? 'Writing Result...' : 'Program Instructions'}
          </text>

          <rect x="390" y="150" width="130" height="85" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1" />
          <text x="455" y="182" textAnchor="middle" fill="#0369A1" fontWeight="bold" fontSize="11">ROM (Non-Volatile)</text>
          <text x="455" y="198" textAnchor="middle" fill="#64748B" fontSize="9">BIOS / POST Firmware</text>

          {/* I/O Subsystem */}
          <rect x="580" y="20" width="140" height="230" rx="12" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <text x="650" y="45" textAnchor="middle" fill="#059669" fontWeight="bold" fontSize="13">I/O SUBSYSTEM</text>
          <rect x="592" y="60" width="116" height="75" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1" />
          <text x="650" y="92" textAnchor="middle" fill="#065F46" fontWeight="bold" fontSize="11">Input Devices</text>
          <text x="650" y="108" textAnchor="middle" fill="#64748B" fontSize="9">Keyboard, Mouse, Scanner</text>

          <rect x="592" y="150" width="116" height="85" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1" />
          <text x="650" y="182" textAnchor="middle" fill="#065F46" fontWeight="bold" fontSize="11">Output Devices</text>
          <text x="650" y="198" textAnchor="middle" fill="#64748B" fontSize="9">Monitor, Printer, Audio</text>

          {/* System Bus Lines */}
          {/* Data Bus */}
          <g>
            <rect x="20" y="275" width="700" height="16" rx="4" fill={cycleStep === 2 || cycleStep === 3 ? '#FDE68A' : '#FEF3C7'} stroke="#D97706" strokeWidth={cycleStep === 2 || cycleStep === 3 ? '2.5' : '1.5'} />
            <text x="35" y="287" fill="#92400E" fontWeight="bold" fontSize="9.5">DATA BUS (Bidirectional — Carries Data & Instructions)</text>
            <line x1="175" y1="235" x2="175" y2="275" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" markerStart="url(#arrow-amber)" />
            <line x1="455" y1="235" x2="455" y2="275" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" markerStart="url(#arrow-amber)" />
            <line x1="650" y1="235" x2="650" y2="275" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" markerStart="url(#arrow-amber)" />

            {/* Animated Data Packet */}
            {(cycleStep === 2 || cycleStep === 3) && !prefersReducedMotion && (
              <circle
                cx={cycleStep === 2 ? 310 : 380}
                cy="283"
                r="7"
                fill="url(#packet-amber)"
                stroke="#B45309"
                strokeWidth="1.5"
              >
                <animate
                  attributeName="cx"
                  values={cycleStep === 2 ? '455; 175' : '175; 455'}
                  dur="1.8s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </g>

          {/* Address Bus */}
          <g>
            <rect x="20" y="303" width="700" height="16" rx="4" fill={cycleStep === 0 ? '#BFDBFE' : '#DBEAFE'} stroke="#2563EB" strokeWidth={cycleStep === 0 ? '2.5' : '1.5'} />
            <text x="35" y="315" fill="#1E40AF" fontWeight="bold" fontSize="9.5">ADDRESS BUS (Unidirectional — CPU outputs Memory / Port Address)</text>
            <line x1="200" y1="235" x2="200" y2="303" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />
            <line x1="430" y1="303" x2="430" y2="235" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />
            <line x1="630" y1="303" x2="630" y2="235" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />

            {/* Animated Address Packet */}
            {cycleStep === 0 && !prefersReducedMotion && (
              <circle cx="200" cy="311" r="7" fill="url(#packet-blue)" stroke="#1D4ED8" strokeWidth="1.5">
                <animate attributeName="cx" values="200; 430" dur="1.6s" repeatCount="indefinite" />
              </circle>
            )}
          </g>

          {/* Control Bus */}
          <g>
            <rect x="20" y="331" width="700" height="16" rx="4" fill={cycleStep === 1 ? '#FECDD3' : '#FFE4E6'} stroke="#E11D48" strokeWidth={cycleStep === 1 ? '2.5' : '1.5'} />
            <text x="35" y="343" fill="#9F1239" fontWeight="bold" fontSize="9.5">CONTROL BUS (Control & Timing Signals — MEMR, MEMW, Clock, Interrupt)</text>
            <line x1="100" y1="130" x2="100" y2="331" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrow-rose)" />
            <line x1="480" y1="331" x2="480" y2="235" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrow-rose)" />
            <line x1="670" y1="331" x2="670" y2="235" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrow-rose)" />

            {/* Animated Control Pulse */}
            {cycleStep === 1 && !prefersReducedMotion && (
              <circle cx="100" cy="339" r="7" fill="url(#packet-rose)" stroke="#BE123C" strokeWidth="1.5">
                <animate attributeName="cx" values="100; 480" dur="1.5s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
        </svg>
      </div>

      <div className="mt-3 rounded-xl bg-white p-3 border border-indigo-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#19A7B5]" />
          <span className="text-xs font-bold text-slate-800">Current Phase: {stepDescriptions[cycleStep].name}</span>
        </div>
        <p className="text-xs text-slate-600 font-medium">{stepDescriptions[cycleStep].detail}</p>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 2: INTERACTIVE LOGIC GATE SIMULATOR
// ==========================================
export function LogicGatesVisual() {
  const [selectedGate, setSelectedGate] = useState<'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'>('AND');
  const [inputA, setInputA] = useState<number>(1);
  const [inputB, setInputB] = useState<number>(0);

  // Compute live output based on active gate
  const outputY = React.useMemo(() => {
    switch (selectedGate) {
      case 'AND': return inputA && inputB ? 1 : 0;
      case 'OR': return inputA || inputB ? 1 : 0;
      case 'NOT': return inputA ? 0 : 1;
      case 'NAND': return !(inputA && inputB) ? 1 : 0;
      case 'NOR': return !(inputA || inputB) ? 1 : 0;
      case 'XOR': return inputA !== inputB ? 1 : 0;
      case 'XNOR': return inputA === inputB ? 1 : 0;
      default: return 0;
    }
  }, [selectedGate, inputA, inputB]);

  const GATE_INFO = {
    AND: { expr: 'Y = A · B', desc: 'Output is 1 ONLY when both A and B are 1.' },
    OR: { expr: 'Y = A + B', desc: 'Output is 1 when at least one input is 1.' },
    NOT: { expr: 'Y = A\' (Inverter)', desc: 'Output is the inverse complement of input A.' },
    NAND: { expr: 'Y = (A · B)\'', desc: 'Universal Gate: Output is 0 ONLY when both inputs are 1.' },
    NOR: { expr: 'Y = (A + B)\'', desc: 'Universal Gate: Output is 1 ONLY when both inputs are 0.' },
    XOR: { expr: 'Y = A ⊕ B = A\'B + AB\'', desc: 'Exclusive-OR: Output is 1 when inputs differ (odd parity).' },
    XNOR: { expr: 'Y = (A ⊕ B)\' = AB + A\'B\'', desc: 'Equivalence Gate: Output is 1 when inputs are identical.' },
  };

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#5B4BCE] px-2 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider">
              Live Simulator
            </span>
            <h4 className="text-sm font-bold text-slate-900">Interactive Logic Gate & Truth Table Simulator</h4>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">Toggle input switches (0 / 1) to test electrical signals and live output state</p>
        </div>

        {/* Gate Selection Pills */}
        <div className="flex flex-wrap gap-1">
          {(['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'] as const).map((gate) => (
            <button
              key={gate}
              onClick={() => setSelectedGate(gate)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                selectedGate === gate
                  ? 'bg-[#5B4BCE] text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-indigo-50 border border-indigo-100'
              }`}
            >
              {gate}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* Interactive Gate Schematic */}
        <div className="rounded-xl border border-indigo-100 bg-white p-5 text-center">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#5B4BCE] uppercase tracking-wide">{selectedGate} Gate</span>
            <span className="text-xs font-mono font-bold bg-indigo-50 px-2 py-0.5 rounded text-[#40359B]">
              {GATE_INFO[selectedGate].expr}
            </span>
          </div>

          <div className="my-4 flex items-center justify-center gap-6">
            {/* Input Switches */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setInputA(inputA === 1 ? 0 : 1)}
                  className={`w-12 h-10 rounded-xl font-mono text-sm font-bold transition flex items-center justify-center border shadow-xs ${
                    inputA === 1
                      ? 'bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300'
                      : 'bg-slate-100 text-slate-600 border-slate-300'
                  }`}
                >
                  A = {inputA}
                </button>
                <span className="text-[10px] font-semibold text-slate-500">Input A</span>
              </div>

              {selectedGate !== 'NOT' && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setInputB(inputB === 1 ? 0 : 1)}
                    className={`w-12 h-10 rounded-xl font-mono text-sm font-bold transition flex items-center justify-center border shadow-xs ${
                      inputB === 1
                        ? 'bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300'
                        : 'bg-slate-100 text-slate-600 border-slate-300'
                    }`}
                  >
                    B = {inputB}
                  </button>
                  <span className="text-[10px] font-semibold text-slate-500">Input B</span>
                </div>
              )}
            </div>

            {/* Connecting Arrow */}
            <div className="flex flex-col items-center text-slate-400">
              <span className="text-[11px] font-bold text-[#5B4BCE]">{selectedGate} Logic</span>
              <ArrowRight className="w-6 h-6 text-indigo-400" />
            </div>

            {/* Output LED */}
            <div className="flex flex-col items-center">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center font-mono text-xl font-bold transition-all shadow-md ${
                  outputY === 1
                    ? 'bg-amber-400 text-slate-900 ring-4 ring-amber-200/80 shadow-amber-200'
                    : 'bg-slate-200 text-slate-400 ring-2 ring-slate-300'
                }`}
              >
                {outputY}
              </div>
              <span className="mt-1.5 text-xs font-bold text-slate-800">
                Output Y ({outputY === 1 ? 'HIGH / ON' : 'LOW / OFF'})
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-600 italic px-2">{GATE_INFO[selectedGate].desc}</p>
        </div>

        {/* Dynamic Highlighted Truth Table */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-slate-800 mb-2">Live Truth Table (Active State Highlighted)</p>
          <table className="w-full text-center text-xs border-collapse">
            <thead>
              <tr className="bg-[#F0EDFF] text-[#40359B]">
                <th className="py-2 px-3 border border-indigo-100 font-bold">Input A</th>
                {selectedGate !== 'NOT' && <th className="py-2 px-3 border border-indigo-100 font-bold">Input B</th>}
                <th className="py-2 px-3 border border-indigo-100 font-bold">Output Y</th>
              </tr>
            </thead>
            <tbody>
              {selectedGate === 'NOT' ? (
                [
                  { a: 0, y: 1 },
                  { a: 1, y: 0 },
                ].map((row, idx) => {
                  const isCurrent = inputA === row.a;
                  return (
                    <tr
                      key={idx}
                      className={isCurrent ? 'bg-indigo-100/70 font-bold text-[#5B4BCE] ring-1 ring-indigo-400' : ''}
                    >
                      <td className="py-2 px-3 border border-indigo-100 font-mono">{row.a}</td>
                      <td className="py-2 px-3 border border-indigo-100 font-mono">{row.y}</td>
                    </tr>
                  );
                })
              ) : (
                [
                  { a: 0, b: 0 },
                  { a: 0, b: 1 },
                  { a: 1, b: 0 },
                  { a: 1, b: 1 },
                ].map((row, idx) => {
                  let res = 0;
                  if (selectedGate === 'AND') res = row.a && row.b ? 1 : 0;
                  if (selectedGate === 'OR') res = row.a || row.b ? 1 : 0;
                  if (selectedGate === 'NAND') res = !(row.a && row.b) ? 1 : 0;
                  if (selectedGate === 'NOR') res = !(row.a || row.b) ? 1 : 0;
                  if (selectedGate === 'XOR') res = row.a !== row.b ? 1 : 0;
                  if (selectedGate === 'XNOR') res = row.a === row.b ? 1 : 0;

                  const isCurrent = inputA === row.a && inputB === row.b;
                  return (
                    <tr
                      key={idx}
                      className={isCurrent ? 'bg-indigo-100/70 font-bold text-[#5B4BCE] ring-1 ring-indigo-400' : ''}
                    >
                      <td className="py-1.5 px-3 border border-indigo-100 font-mono">{row.a}</td>
                      <td className="py-1.5 px-3 border border-indigo-100 font-mono">{row.b}</td>
                      <td className={`py-1.5 px-3 border border-indigo-100 font-mono ${res === 1 ? 'text-[#5B4BCE] font-bold' : 'text-slate-500'}`}>
                        {res}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
          <p className="mt-2 text-[11px] text-slate-500 text-center">
            Click switches A and B above to see the active combination highlight automatically.
          </p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 3: OS PROCESS LIFECYCLE ANIMATOR
// ==========================================
export function OperatingSystemLayersVisual() {
  const [activeState, setActiveState] = useState<'NEW' | 'READY' | 'RUNNING' | 'WAITING' | 'TERMINATED'>('RUNNING');
  const [isAutoStepping, setIsAutoStepping] = useState(true);

  useEffect(() => {
    if (!isAutoStepping) return;
    const sequence: ('NEW' | 'READY' | 'RUNNING' | 'WAITING' | 'READY' | 'RUNNING' | 'TERMINATED')[] = [
      'NEW', 'READY', 'RUNNING', 'WAITING', 'READY', 'RUNNING', 'TERMINATED'
    ];
    let idx = 0;
    const timer = setInterval(() => {
      idx = (idx + 1) % sequence.length;
      setActiveState(sequence[idx] as any);
    }, 2200);
    return () => clearInterval(timer);
  }, [isAutoStepping]);

  const stateDetails = {
    NEW: { title: 'New State', desc: 'Process is currently being created by fork() / exec() and allocated memory in RAM.' },
    READY: { title: 'Ready State', desc: 'Process is queued in main memory, waiting for the Short-Term CPU Scheduler to dispatch it.' },
    RUNNING: { title: 'Running State', desc: 'Process instructions are actively executing on the CPU core registers and ALU.' },
    WAITING: { title: 'Waiting / Blocked State', desc: 'Process paused waiting for an I/O event (disk read, network socket, user keystroke).' },
    TERMINATED: { title: 'Terminated State', desc: 'Process finished execution; exit() called, memory deallocated, PCB removed from OS tables.' },
  };

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#5B4BCE] px-2 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider">
              Process Lifecycle Animator
            </span>
            <h4 className="text-sm font-bold text-slate-900">Operating System 5-State Process Model</h4>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">Live simulation of Process Control Block (PCB) transitions under OS CPU Scheduling</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <button
            onClick={() => setIsAutoStepping(!isAutoStepping)}
            className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-slate-700 hover:bg-indigo-50 shadow-xs"
          >
            {isAutoStepping ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
            <span>{isAutoStepping ? 'Pause' : 'Play'}</span>
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
        {/* Animated Process Graph */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-[#5B4BCE] mb-2 uppercase tracking-wide">Interactive State Transition Diagram</p>
          <div className="flex flex-wrap justify-center gap-2 mb-3">
            {(['NEW', 'READY', 'RUNNING', 'WAITING', 'TERMINATED'] as const).map((st) => (
              <button
                key={st}
                onClick={() => {
                  setActiveState(st);
                  setIsAutoStepping(false);
                }}
                className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                  activeState === st
                    ? 'bg-[#5B4BCE] text-white shadow-xs ring-2 ring-indigo-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 340 210" className="w-full h-auto text-xs font-sans">
            <defs>
              <marker id="proc-arr2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#5B4BCE" />
              </marker>
            </defs>

            {/* States Circles */}
            <circle cx="45" cy="50" r="28" fill={activeState === 'NEW' ? '#E0E7FF' : '#F8FAFC'} stroke="#5B4BCE" strokeWidth={activeState === 'NEW' ? '3' : '1.5'} />
            <text x="45" y="54" textAnchor="middle" fontWeight="bold" fill={activeState === 'NEW' ? '#40359B' : '#64748B'} fontSize="10">NEW</text>

            <circle cx="160" cy="50" r="28" fill={activeState === 'READY' ? '#E0E7FF' : '#F8FAFC'} stroke="#5B4BCE" strokeWidth={activeState === 'READY' ? '3' : '1.5'} />
            <text x="160" y="54" textAnchor="middle" fontWeight="bold" fill={activeState === 'READY' ? '#40359B' : '#64748B'} fontSize="10">READY</text>

            <circle cx="275" cy="50" r="28" fill={activeState === 'RUNNING' ? '#FEF3C7' : '#F8FAFC'} stroke="#D97706" strokeWidth={activeState === 'RUNNING' ? '3' : '1.5'} />
            <text x="275" y="54" textAnchor="middle" fontWeight="bold" fill={activeState === 'RUNNING' ? '#B45309' : '#64748B'} fontSize="10">RUNNING</text>

            <circle cx="275" cy="155" r="26" fill={activeState === 'TERMINATED' ? '#F1F5F9' : '#F8FAFC'} stroke="#64748B" strokeWidth={activeState === 'TERMINATED' ? '3' : '1.5'} />
            <text x="275" y="159" textAnchor="middle" fontWeight="bold" fill={activeState === 'TERMINATED' ? '#0F172A' : '#94A3B8'} fontSize="8.5">TERMINATED</text>

            <circle cx="160" cy="155" r="28" fill={activeState === 'WAITING' ? '#FFE4E6' : '#F8FAFC'} stroke="#E11D48" strokeWidth={activeState === 'WAITING' ? '3' : '1.5'} />
            <text x="160" y="159" textAnchor="middle" fontWeight="bold" fill={activeState === 'WAITING' ? '#BE123C' : '#64748B'} fontSize="9.5">WAITING</text>

            {/* Connecting lines */}
            <line x1="73" y1="50" x2="130" y2="50" stroke="#5B4BCE" strokeWidth="1.5" markerEnd="url(#proc-arr2)" />
            <text x="100" y="42" textAnchor="middle" fontSize="8" fill="#64748B">Admitted</text>

            <line x1="188" y1="45" x2="245" y2="45" stroke="#5B4BCE" strokeWidth="1.5" markerEnd="url(#proc-arr2)" />
            <text x="217" y="38" textAnchor="middle" fontSize="8" fill="#5B4BCE">Scheduled</text>

            <line x1="245" y1="58" x2="188" y2="58" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#proc-arr2)" />
            <text x="217" y="70" textAnchor="middle" fontSize="8" fill="#64748B">Preempted</text>

            <line x1="275" y1="78" x2="275" y2="128" stroke="#5B4BCE" strokeWidth="1.5" markerEnd="url(#proc-arr2)" />
            <text x="285" y="103" fontSize="8" fill="#64748B">Exit</text>

            <line x1="253" y1="67" x2="184" y2="138" stroke="#E11D48" strokeWidth="1.5" markerEnd="url(#proc-arr2)" />
            <text x="235" y="118" fontSize="8" fill="#BE123C">I/O Wait</text>

            <line x1="160" y1="127" x2="160" y2="80" stroke="#059669" strokeWidth="1.5" markerEnd="url(#proc-arr2)" />
            <text x="140" y="105" fontSize="8" fill="#059669">I/O Done</text>
          </svg>
        </div>

        {/* State Explanation Card */}
        <div className="rounded-xl border border-indigo-100 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#5B4BCE] animate-pulse" />
            <h5 className="text-sm font-bold text-slate-900">{stateDetails[activeState].title}</h5>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">{stateDetails[activeState].desc}</p>

          <div className="border-t border-indigo-50 pt-3 space-y-2">
            <span className="text-[11px] font-bold text-[#40359B] uppercase tracking-wider">Process Control Block (PCB) Fields:</span>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="p-2 rounded bg-indigo-50/60 border border-indigo-100">PID: 1042</div>
              <div className="p-2 rounded bg-indigo-50/60 border border-indigo-100">State: {activeState}</div>
              <div className="p-2 rounded bg-indigo-50/60 border border-indigo-100">PC: 0x00401A20</div>
              <div className="p-2 rounded bg-indigo-50/60 border border-indigo-100">Priority: Normal (0)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 4: INTERACTIVE SPREADSHEET CALCULATOR
// ==========================================
export function SpreadsheetCalculatorVisual() {
  const [marks, setMarks] = useState({
    nepali: 78,
    english: 82,
    physics: 74,
    chemistry: 80,
    computer: 92,
  });

  const total = marks.nepali + marks.english + marks.physics + marks.chemistry + marks.computer;
  const percentage = (total / 500) * 100;
  const grade = percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B+' : percentage >= 60 ? 'B' : 'C';

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#5B4BCE] px-2 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider">
              Interactive Sheet
            </span>
            <h4 className="text-sm font-bold text-slate-900">Spreadsheet Live Formula & Cell Reference Engine</h4>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">Edit subject scores to witness live formula evaluations: =SUM(C2:C6), =AVERAGE(C2:C6), and nested =IF()</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Mini Spreadsheet Grid */}
        <div className="lg:col-span-2 rounded-xl border border-indigo-200 bg-white shadow-xs overflow-hidden">
          <div className="bg-slate-100 px-3 py-1.5 border-b border-slate-200 flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-400 font-bold">fx</span>
            <span className="text-indigo-900 bg-white px-2 py-0.5 rounded border border-slate-300 flex-1">
              =SUM(C2:C6)
            </span>
          </div>

          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-mono text-[11px] border-b border-slate-200">
                <th className="py-1 px-3 border-r border-slate-200 text-center w-8">#</th>
                <th className="py-1.5 px-3 border-r border-slate-200">A (Subject Code)</th>
                <th className="py-1.5 px-3 border-r border-slate-200">B (Subject Title)</th>
                <th className="py-1.5 px-3 text-right">C (Score / 100)</th>
              </tr>
            </thead>
            <tbody>
              {[
                { row: 2, code: 'NEP11', name: 'Compulsory Nepali', key: 'nepali', val: marks.nepali },
                { row: 3, code: 'ENG11', name: 'Compulsory English', key: 'english', val: marks.english },
                { row: 4, code: 'PHY11', name: 'Physics / Accounting', key: 'physics', val: marks.physics },
                { row: 5, code: 'CHE11', name: 'Chemistry / Economics', key: 'chemistry', val: marks.chemistry },
                { row: 6, code: 'COM11', name: 'Computer Science', key: 'computer', val: marks.computer },
              ].map((item) => (
                <tr key={item.row} className="border-b border-slate-100 hover:bg-indigo-50/30">
                  <td className="py-1.5 px-3 border-r border-slate-200 text-center font-mono text-slate-400">{item.row}</td>
                  <td className="py-1.5 px-3 border-r border-slate-200 font-mono font-bold text-slate-700">{item.code}</td>
                  <td className="py-1.5 px-3 border-r border-slate-200 text-slate-800">{item.name}</td>
                  <td className="py-1 px-3 text-right">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={item.val}
                      onChange={(e) => {
                        const val = Math.max(0, Math.min(100, Number(e.target.value) || 0));
                        setMarks({ ...marks, [item.key]: val });
                      }}
                      className="w-16 rounded border border-indigo-200 px-2 py-1 text-right font-mono font-bold text-[#5B4BCE] focus:outline-hidden focus:ring-1 focus:ring-[#5B4BCE]"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Calculated Results Panel */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4 space-y-3">
          <p className="text-xs font-bold text-[#5B4BCE] uppercase tracking-wide">Live Evaluated Formulas</p>

          <div className="rounded-lg bg-indigo-50 p-3 space-y-1">
            <span className="text-[11px] font-mono text-slate-600">=SUM(C2:C6)</span>
            <div className="text-lg font-bold text-[#40359B]">{total} <span className="text-xs font-normal text-slate-500">/ 500</span></div>
          </div>

          <div className="rounded-lg bg-sky-50 p-3 space-y-1">
            <span className="text-[11px] font-mono text-slate-600">=AVERAGE(C2:C6)</span>
            <div className="text-lg font-bold text-sky-900">{percentage.toFixed(2)}%</div>
          </div>

          <div className="rounded-lg bg-emerald-50 p-3 space-y-1">
            <span className="text-[11px] font-mono text-slate-600">=IF(C8&gt;=90, &quot;A+&quot;, IF(...))</span>
            <div className="text-lg font-bold text-emerald-800">Grade {grade}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 5: C LOOP & EXECUTION TRACER
// ==========================================
export function FlowchartCompilationVisual() {
  const [loopStep, setLoopStep] = useState(1);
  const [runningSum, setRunningSum] = useState(1);

  const handleNext = () => {
    if (loopStep < 5) {
      const nextStep = loopStep + 1;
      setLoopStep(nextStep);
      setRunningSum((prev) => prev + nextStep);
    } else {
      setLoopStep(1);
      setRunningSum(1);
    }
  };

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#5B4BCE] px-2 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider">
              Step-by-Step Tracer
            </span>
            <h4 className="text-sm font-bold text-slate-900">C Language Iteration Engine: for loop Variable Watcher</h4>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">Trace memory state and execution pointer across loop iterations: sum += i</p>
        </div>

        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 rounded-lg bg-[#5B4BCE] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#40359B] transition"
        >
          <span>{loopStep < 5 ? `Step Iteration (${loopStep} → ${loopStep + 1})` : 'Reset Loop'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* C Code with Active Pointer */}
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-xs font-mono text-slate-200">
          <div className="text-slate-500 mb-2">{'// C Program: Sum of First 5 Natural Numbers'}</div>
          <div className="space-y-1">
            <div>#include &lt;stdio.h&gt;</div>
            <div>int main() &#123;</div>
            <div className="pl-4">int i, sum = 0;</div>
            <div className={`pl-4 py-1 rounded transition ${loopStep <= 5 ? 'bg-indigo-600/40 text-amber-300 font-bold' : ''}`}>
              → for (i = 1; i &lt;= 5; i++) &#123;
            </div>
            <div className="pl-8 py-0.5 text-emerald-400 font-bold">
              sum = sum + i; <span className="text-slate-400 font-normal">{'// Active step'}</span>
            </div>
            <div className="pl-4">&#125;</div>
            <div className="pl-4">printf(&quot;Sum = %d&quot;, sum);</div>
            <div className="pl-4">return 0;</div>
            <div>&#125;</div>
          </div>
        </div>

        {/* Live Variable Memory Watcher */}
        <div className="rounded-xl border border-indigo-100 bg-white p-5 space-y-4">
          <p className="text-xs font-bold text-[#5B4BCE] uppercase tracking-wide">CPU Register & Memory Watcher</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3 text-center">
              <span className="text-xs text-slate-500 font-semibold">Loop Counter (i)</span>
              <div className="text-2xl font-mono font-bold text-[#5B4BCE] mt-1">{loopStep}</div>
              <span className="text-[10px] text-slate-500">Condition: {loopStep} &lt;= 5 (TRUE)</span>
            </div>
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3 text-center">
              <span className="text-xs text-slate-500 font-semibold">Accumulator (sum)</span>
              <div className="text-2xl font-mono font-bold text-emerald-700 mt-1">{runningSum}</div>
              <span className="text-[10px] text-slate-500">Updated: sum + {loopStep}</span>
            </div>
          </div>

          <div className="border-t border-indigo-50 pt-3">
            <span className="text-xs font-bold text-slate-800">Iteration Trace Log:</span>
            <div className="mt-2 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((st) => (
                <div
                  key={st}
                  className={`flex-1 rounded-lg py-1.5 text-center text-xs font-mono font-bold transition ${
                    st <= loopStep ? 'bg-[#5B4BCE] text-white shadow-xs' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  i={st}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 6: LIVE HTML / CSS PLAYGROUND
// ==========================================
export function WebTechnologyVisual() {
  const [htmlCode, setHtmlCode] = useState(
    `<div style="text-align: center; padding: 16px;">\n  <h3 style="color: #5B4BCE; margin-bottom: 8px;">Hello NEB Nepal!</h3>\n  <p style="color: #475569; font-size: 13px;">Grade 11 Web Technology: HTML5 + Inline CSS</p>\n  <button style="background-color: #19A7B5; color: white; border: none; padding: 6px 14px; border-radius: 6px; font-weight: bold; cursor: pointer;">\n    Click Me\n  </button>\n</div>`
  );

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#5B4BCE] px-2 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider">
              Live Sandbox
            </span>
            <h4 className="text-sm font-bold text-slate-900">Interactive HTML & CSS Code Sandbox</h4>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">Modify HTML tags and CSS attributes to see instant real-time browser rendering</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Editable HTML/CSS Code Pane */}
        <div className="rounded-xl border border-slate-700 bg-slate-900 p-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <span className="text-[11px] font-mono font-bold text-slate-400">index.html</span>
            <span className="text-[10px] text-emerald-400 font-mono">Editable</span>
          </div>
          <textarea
            value={htmlCode}
            onChange={(e) => setHtmlCode(e.target.value)}
            rows={8}
            className="w-full bg-transparent font-mono text-xs text-indigo-200 outline-hidden resize-none leading-relaxed"
            aria-label="HTML code editor"
          />
        </div>

        {/* Live Browser Preview Pane */}
        <div className="rounded-xl border border-indigo-200 bg-white p-3 shadow-xs flex flex-col">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-2">
            <div className="flex gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-3 py-0.5 rounded-md flex-1 text-center">
              https://localhost:3000/preview
            </span>
          </div>
          <iframe
            sandbox="allow-scripts"
            srcDoc={htmlCode}
            className="w-full flex-1 min-h-[140px] border-0 rounded-md bg-white"
            title="Interactive HTML and CSS Preview"
          />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 7: MULTIMEDIA TIMELINE COMPOSER
// ==========================================
export function MultimediaTimelineVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [timelineSec, setTimelineSec] = useState(2);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setTimelineSec((prev) => (prev >= 6 ? 0 : prev + 1));
    }, 1200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#5B4BCE] px-2 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider">
              Timeline Animator
            </span>
            <h4 className="text-sm font-bold text-slate-900">Multimedia Multi-Track Composition Timeline</h4>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">Demonstrating synchronized streaming of 5 media elements: Text, Vector Graphics, Audio Waveform, Video Frames & Animation</p>
        </div>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-50 shadow-xs"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
          <span>{isPlaying ? 'Pause' : 'Play Timeline'}</span>
        </button>
      </div>

      {/* Multi-track Timeline Channels */}
      <div className="mt-4 rounded-xl border border-indigo-100 bg-white p-4 space-y-2.5">
        {[
          { name: 'Video Track (24 FPS)', color: 'bg-indigo-500', label: '1080p MP4 H.264 Stream' },
          { name: 'Audio Track (44.1 kHz)', color: 'bg-emerald-500', label: '16-bit Stereo WAV Audio' },
          { name: 'Vector Graphics', color: 'bg-amber-500', label: 'SVG Overlay & Titles' },
          { name: 'Text Subtitles', color: 'bg-sky-500', label: 'Timed WebVTT Captions' },
        ].map((track, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="w-36 text-[11px] font-bold text-slate-700 shrink-0">{track.name}</span>
            <div className="relative flex-1 h-7 rounded-lg bg-slate-100 overflow-hidden flex items-center px-3">
              <div
                className={`absolute left-0 top-0 bottom-0 ${track.color} opacity-20`}
                style={{ width: `${(timelineSec / 6) * 100}%` }}
              />
              <span className="relative z-10 text-[10px] font-mono text-slate-600">{track.label}</span>
            </div>
          </div>
        ))}

        <div className="pt-2 flex justify-between text-[11px] font-mono text-slate-400">
          <span>00:00:00</span>
          <span>Active Playhead: 00:00:0{timelineSec}</span>
          <span>00:00:06</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 8: PKI DIGITAL SIGNATURE ANIMATOR
// ==========================================
export function InformationSecurityVisual() {
  const [step, setStep] = useState(0);

  const steps = [
    { title: 'Step 1: Alice creates Document & Hash', desc: 'Alice writes an official document. A cryptographic hashing algorithm (SHA-256) generates a fixed 256-bit message digest.' },
    { title: 'Step 2: Sign with Private Key', desc: 'Alice encrypts the message digest using her confidential PRIVATE KEY, producing the unforgeable Digital Signature.' },
    { title: 'Step 3: Public Transmission', desc: 'The plaintext document + Alice\'s Digital Signature are transmitted across the public internet to Bob.' },
    { title: 'Step 4: Bob Verifies with Public Key', desc: 'Bob decrypts the signature using Alice\'s verified PUBLIC KEY to retrieve Hash 1, and independently computes Hash 2 of the document. Both hashes match perfectly: Authenticity & Integrity guaranteed!' },
  ];

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#5B4BCE] px-2 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider">
              Step-by-Step PKI
            </span>
            <h4 className="text-sm font-bold text-slate-900">Asymmetric Cryptography: PKI Digital Signature Protocol</h4>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">Interactive simulation of digital document signing, hashing, and public key integrity verification</p>
        </div>

        <button
          onClick={() => setStep((prev) => (prev + 1) % 4)}
          className="flex items-center gap-1.5 rounded-lg bg-[#5B4BCE] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#40359B] transition"
        >
          <span>Next Protocol Step ({step + 1} / 4)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-2">
        {steps.map((s, idx) => (
          <button
            key={idx}
            onClick={() => setStep(idx)}
            className={`rounded-xl p-3 text-left border transition-all ${
              step === idx
                ? 'border-[#5B4BCE] bg-white shadow-xs ring-2 ring-indigo-200'
                : 'border-transparent bg-white/60 hover:bg-white text-slate-600'
            }`}
          >
            <span className={`text-[11px] font-bold block ${step === idx ? 'text-[#5B4BCE]' : 'text-slate-800'}`}>
              {s.title}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-indigo-100 bg-white p-4">
        <p className="text-xs font-bold text-[#40359B]">{steps[step].title}</p>
        <p className="mt-1 text-xs text-slate-700 leading-relaxed">{steps[step].desc}</p>
      </div>
    </div>
  );
}
