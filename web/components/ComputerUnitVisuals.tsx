'use client';

import React, { useState } from 'react';

// ==========================================
// UNIT 1: VON NEUMANN ARCHITECTURE VISUAL
// ==========================================
export function VonNeumannArchitectureVisual() {
  const [activeBus, setActiveBus] = useState<'all' | 'data' | 'address' | 'control'>('all');

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-100 pb-3">
        <div>
          <h4 className="text-sm font-bold text-slate-900">von Neumann Computer Architecture & System Bus</h4>
          <p className="text-xs text-slate-600">Stored-Program Concept (1945): CPU, Memory, and Tri-Bus Interconnect</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <span className="text-slate-500 mr-1">Highlight:</span>
          <button
            onClick={() => setActiveBus('all')}
            className={`rounded-lg px-2.5 py-1 transition ${activeBus === 'all' ? 'bg-[#5B4BCE] text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-indigo-50'}`}
          >
            All Buses
          </button>
          <button
            onClick={() => setActiveBus('data')}
            className={`rounded-lg px-2.5 py-1 transition ${activeBus === 'data' ? 'bg-amber-600 text-white' : 'bg-white text-slate-700 hover:bg-amber-50'}`}
          >
            Data Bus
          </button>
          <button
            onClick={() => setActiveBus('address')}
            className={`rounded-lg px-2.5 py-1 transition ${activeBus === 'address' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-blue-50'}`}
          >
            Address Bus
          </button>
          <button
            onClick={() => setActiveBus('control')}
            className={`rounded-lg px-2.5 py-1 transition ${activeBus === 'control' ? 'bg-rose-600 text-white' : 'bg-white text-slate-700 hover:bg-rose-50'}`}
          >
            Control Bus
          </button>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <svg viewBox="0 0 740 360" className="mx-auto w-full max-w-[720px] select-none text-xs font-sans">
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
          </defs>

          {/* Central Processing Unit (CPU) Container */}
          <rect x="20" y="20" width="310" height="230" rx="12" fill="#FFFFFF" stroke="#5B4BCE" strokeWidth="2" strokeDasharray="6 3" />
          <text x="35" y="42" fill="#5B4BCE" fontWeight="bold" fontSize="13">CENTRAL PROCESSING UNIT (CPU)</text>

          {/* Control Unit */}
          <rect x="35" y="60" width="130" height="70" rx="8" fill="#F0EDFF" stroke="#5B4BCE" strokeWidth="1.5" />
          <text x="100" y="88" textAnchor="middle" fill="#40359B" fontWeight="bold" fontSize="11">CONTROL UNIT</text>
          <text x="100" y="104" textAnchor="middle" fill="#64748B" fontSize="9">(CU - Clock & Control)</text>

          {/* Registers */}
          <rect x="180" y="60" width="135" height="70" rx="8" fill="#F0EDFF" stroke="#5B4BCE" strokeWidth="1.5" />
          <text x="247" y="85" textAnchor="middle" fill="#40359B" fontWeight="bold" fontSize="11">REGISTERS</text>
          <text x="247" y="100" textAnchor="middle" fill="#64748B" fontSize="9">PC, IR, MAR, MBR</text>
          <text x="247" y="114" textAnchor="middle" fill="#64748B" fontSize="9">Accumulator (AC)</text>

          {/* ALU */}
          <rect x="35" y="150" width="280" height="85" rx="8" fill="#EEF2FF" stroke="#4338CA" strokeWidth="1.5" />
          <text x="175" y="180" textAnchor="middle" fill="#312E81" fontWeight="bold" fontSize="12">ARITHMETIC LOGIC UNIT (ALU)</text>
          <text x="175" y="198" textAnchor="middle" fill="#6366F1" fontSize="10">Arithmetic (+, -, *, /) & Logical (AND, OR, NOT, Compare)</text>

          {/* Primary Memory Unit */}
          <rect x="375" y="20" width="160" height="230" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <text x="455" y="45" textAnchor="middle" fill="#0284C7" fontWeight="bold" fontSize="13">PRIMARY MEMORY</text>
          <rect x="390" y="60" width="130" height="75" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1" />
          <text x="455" y="92" textAnchor="middle" fill="#0369A1" fontWeight="bold" fontSize="11">RAM (Volatile)</text>
          <text x="455" y="108" textAnchor="middle" fill="#64748B" fontSize="9">Active Code & Data</text>

          <rect x="390" y="150" width="130" height="85" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1" />
          <text x="455" y="182" textAnchor="middle" fill="#0369A1" fontWeight="bold" fontSize="11">ROM (Non-Volatile)</text>
          <text x="455" y="198" textAnchor="middle" fill="#64748B" fontSize="9">BIOS / UEFI Firmware</text>

          {/* I/O Unit */}
          <rect x="580" y="20" width="140" height="230" rx="12" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="650" y="45" textAnchor="middle" fill="#059669" fontWeight="bold" fontSize="13">I/O SUBSYSTEM</text>
          <rect x="592" y="60" width="116" height="75" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1" />
          <text x="650" y="92" textAnchor="middle" fill="#065F46" fontWeight="bold" fontSize="11">Input Devices</text>
          <text x="650" y="108" textAnchor="middle" fill="#64748B" fontSize="9">Keyboard, Mouse, Mic</text>

          <rect x="592" y="150" width="116" height="85" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1" />
          <text x="650" y="182" textAnchor="middle" fill="#065F46" fontWeight="bold" fontSize="11">Output Devices</text>
          <text x="650" y="198" textAnchor="middle" fill="#64748B" fontSize="9">Monitor, Printer, Audio</text>

          {/* System Bus Lines */}
          {/* Data Bus */}
          <g opacity={activeBus === 'all' || activeBus === 'data' ? 1 : 0.2}>
            <rect x="20" y="275" width="700" height="14" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <text x="35" y="286" fill="#92400E" fontWeight="bold" fontSize="9.5">DATA BUS (Bidirectional - Carries instructions and data values)</text>
            <line x1="175" y1="235" x2="175" y2="275" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" markerStart="url(#arrow-amber)" />
            <line x1="455" y1="235" x2="455" y2="275" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" markerStart="url(#arrow-amber)" />
            <line x1="650" y1="235" x2="650" y2="275" stroke="#D97706" strokeWidth="2" markerEnd="url(#arrow-amber)" markerStart="url(#arrow-amber)" />
          </g>

          {/* Address Bus */}
          <g opacity={activeBus === 'all' || activeBus === 'address' ? 1 : 0.2}>
            <rect x="20" y="300" width="700" height="14" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
            <text x="35" y="311" fill="#1E40AF" fontWeight="bold" fontSize="9.5">ADDRESS BUS (Unidirectional - CPU outputs memory/port addresses)</text>
            <line x1="200" y1="235" x2="200" y2="300" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />
            <line x1="430" y1="300" x2="430" y2="235" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />
            <line x1="630" y1="300" x2="630" y2="235" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />
          </g>

          {/* Control Bus */}
          <g opacity={activeBus === 'all' || activeBus === 'control' ? 1 : 0.2}>
            <rect x="20" y="325" width="700" height="14" rx="4" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.5" />
            <text x="35" y="336" fill="#9F1239" fontWeight="bold" fontSize="9.5">CONTROL BUS (Multidirectional - Read/Write, Clock Pulses, Interrupts)</text>
            <line x1="100" y1="130" x2="100" y2="325" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrow-rose)" />
            <line x1="480" y1="325" x2="480" y2="235" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrow-rose)" />
            <line x1="670" y1="325" x2="670" y2="235" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrow-rose)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 2: ALL 7 LOGIC GATES VISUAL
// ==========================================
export function LogicGatesVisual() {
  const [selectedGate, setSelectedGate] = useState<'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'>('AND');

  const GATE_DATA = {
    AND: {
      title: 'AND Gate (Logical Conjunction)',
      expr: 'Y = A · B',
      desc: 'Output Y is HIGH (1) if and only if both input A and input B are HIGH (1).',
      table: [
        { a: 0, b: 0, y: 0 },
        { a: 0, b: 1, y: 0 },
        { a: 1, b: 0, y: 0 },
        { a: 1, b: 1, y: 1 },
      ],
      symbolD: 'M 30,25 L 60,25 A 25,25 0 0,1 60,75 L 30,75 Z',
    },
    OR: {
      title: 'OR Gate (Logical Disjunction)',
      expr: 'Y = A + B',
      desc: 'Output Y is HIGH (1) if at least one input (A or B) is HIGH (1).',
      table: [
        { a: 0, b: 0, y: 0 },
        { a: 0, b: 1, y: 1 },
        { a: 1, b: 0, y: 1 },
        { a: 1, b: 1, y: 1 },
      ],
      symbolD: 'M 25,25 Q 45,50 25,75 Q 65,75 80,50 Q 65,25 25,25 Z',
    },
    NOT: {
      title: 'NOT Gate (Inverter)',
      expr: 'Y = A\' or ¬A',
      desc: 'Output Y is the exact logical complement of single input A.',
      table: [
        { a: 0, b: '-', y: 1 },
        { a: 1, b: '-', y: 0 },
      ],
      symbolD: 'M 30,25 L 70,50 L 30,75 Z',
    },
    NAND: {
      title: 'NAND Gate (Universal Gate: NOT-AND)',
      expr: 'Y = (A · B)\'',
      desc: 'Output Y is LOW (0) only when both inputs are HIGH (1). All other inputs produce HIGH (1).',
      table: [
        { a: 0, b: 0, y: 1 },
        { a: 0, b: 1, y: 1 },
        { a: 1, b: 0, y: 1 },
        { a: 1, b: 1, y: 0 },
      ],
      symbolD: 'M 30,25 L 60,25 A 25,25 0 0,1 60,75 L 30,75 Z',
    },
    NOR: {
      title: 'NOR Gate (Universal Gate: NOT-OR)',
      expr: 'Y = (A + B)\'',
      desc: 'Output Y is HIGH (1) only when both inputs are LOW (0).',
      table: [
        { a: 0, b: 0, y: 1 },
        { a: 0, b: 1, y: 0 },
        { a: 1, b: 0, y: 0 },
        { a: 1, b: 1, y: 0 },
      ],
      symbolD: 'M 25,25 Q 45,50 25,75 Q 65,75 80,50 Q 65,25 25,25 Z',
    },
    XOR: {
      title: 'XOR Gate (Exclusive-OR)',
      expr: 'Y = A ⊕ B = A\'B + AB\'',
      desc: 'Output Y is HIGH (1) when inputs are different (odd parity). Output is LOW (0) when inputs are identical.',
      table: [
        { a: 0, b: 0, y: 0 },
        { a: 0, b: 1, y: 1 },
        { a: 1, b: 0, y: 1 },
        { a: 1, b: 1, y: 0 },
      ],
      symbolD: 'M 32,25 Q 52,50 32,75 Q 72,75 87,50 Q 72,25 32,25 Z',
    },
    XNOR: {
      title: 'XNOR Gate (Equivalence / Coincidence)',
      expr: 'Y = (A ⊕ B)\' = AB + A\'B\'',
      desc: 'Output Y is HIGH (1) when inputs are identical (even parity). Output is LOW (0) when inputs differ.',
      table: [
        { a: 0, b: 0, y: 1 },
        { a: 0, b: 1, y: 0 },
        { a: 1, b: 0, y: 0 },
        { a: 1, b: 1, y: 1 },
      ],
      symbolD: 'M 32,25 Q 52,50 32,75 Q 72,75 87,50 Q 72,25 32,25 Z',
    },
  };

  const current = GATE_DATA[selectedGate];

  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <div className="border-b border-indigo-100 pb-3">
        <h4 className="text-sm font-bold text-slate-900">Digital Logic Gates & Complete Truth Tables</h4>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {(Object.keys(GATE_DATA) as (keyof typeof GATE_DATA)[]).map((gate) => (
            <button
              key={gate}
              onClick={() => setSelectedGate(gate)}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition ${selectedGate === gate ? 'bg-[#5B4BCE] text-white shadow-xs' : 'bg-white text-slate-700 hover:bg-indigo-50 border border-indigo-100'}`}
            >
              {gate} Gate
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        {/* Gate Graphic */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4 text-center">
          <p className="text-xs font-bold text-[#5B4BCE] uppercase tracking-wide">{current.title}</p>
          <p className="mt-1 text-sm font-mono font-bold text-slate-900">{current.expr}</p>

          <div className="my-3 flex justify-center">
            <svg viewBox="0 0 160 100" className="w-48 h-28">
              {/* Inputs */}
              <line x1="5" y1="38" x2="30" y2="38" stroke="#475569" strokeWidth="2.5" />
              <text x="2" y="35" fontSize="10" fontWeight="bold" fill="#334155">A</text>

              {selectedGate !== 'NOT' && (
                <>
                  <line x1="5" y1="62" x2="30" y2="62" stroke="#475569" strokeWidth="2.5" />
                  <text x="2" y="68" fontSize="10" fontWeight="bold" fill="#334155">B</text>
                </>
              )}

              {/* Extra arc for XOR / XNOR */}
              {(selectedGate === 'XOR' || selectedGate === 'XNOR') && (
                <path d="M 24,25 Q 44,50 24,75" fill="none" stroke="#5B4BCE" strokeWidth="2.5" />
              )}

              {/* Main Body */}
              <path d={current.symbolD} fill="#F0EDFF" stroke="#5B4BCE" strokeWidth="2.5" />

              {/* Inversion Bubble for NOT, NAND, NOR, XNOR */}
              {(selectedGate === 'NOT' || selectedGate === 'NAND' || selectedGate === 'NOR' || selectedGate === 'XNOR') && (
                <circle
                  cx={selectedGate === 'NOT' ? 74 : selectedGate === 'NAND' ? 88 : 88}
                  cy="50"
                  r="4"
                  fill="#FFFFFF"
                  stroke="#5B4BCE"
                  strokeWidth="2"
                />
              )}

              {/* Output */}
              <line
                x1={selectedGate === 'NOT' ? 78 : selectedGate === 'NAND' || selectedGate === 'NOR' || selectedGate === 'XNOR' ? 92 : 82}
                y1="50"
                x2="135"
                y2="50"
                stroke="#475569"
                strokeWidth="2.5"
              />
              <text x="140" y="54" fontSize="11" fontWeight="bold" fill="#5B4BCE">Y</text>
            </svg>
          </div>
          <p className="text-xs text-slate-600 italic px-2">{current.desc}</p>
        </div>

        {/* Truth Table */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-slate-700 mb-2">Truth Table Verification</p>
          <table className="w-full text-center text-xs border-collapse">
            <thead>
              <tr className="bg-[#F0EDFF] text-[#40359B]">
                <th className="py-1.5 px-3 border border-indigo-100 font-bold">Input A</th>
                {selectedGate !== 'NOT' && <th className="py-1.5 px-3 border border-indigo-100 font-bold">Input B</th>}
                <th className="py-1.5 px-3 border border-indigo-100 font-bold">Output Y</th>
              </tr>
            </thead>
            <tbody>
              {current.table.map((row, idx) => (
                <tr key={idx} className={row.y === 1 ? 'bg-indigo-50/60 font-semibold' : ''}>
                  <td className="py-1.5 px-3 border border-indigo-100 font-mono">{row.a}</td>
                  {selectedGate !== 'NOT' && <td className="py-1.5 px-3 border border-indigo-100 font-mono">{row.b}</td>}
                  <td className={`py-1.5 px-3 border border-indigo-100 font-mono font-bold ${row.y === 1 ? 'text-[#5B4BCE]' : 'text-slate-500'}`}>
                    {row.y}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 3: OPERATING SYSTEM LAYERS VISUAL
// ==========================================
export function OperatingSystemLayersVisual() {
  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <h4 className="text-sm font-bold text-slate-900 border-b border-indigo-100 pb-2">Operating System Layered Architecture & Process States</h4>
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Layered Hierarchy */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-[#5B4BCE] mb-3 uppercase tracking-wide">Layered System Architecture</p>
          <div className="space-y-2 text-center text-xs">
            <div className="rounded-lg bg-indigo-50 border border-indigo-200 py-2.5 font-bold text-[#40359B]">
              Users (End Users, Operators, Developers)
            </div>
            <div className="rounded-lg bg-sky-50 border border-sky-200 py-2.5 font-bold text-sky-900">
              User Interface & Applications (CLI, GUI Shell, Word, Browsers)
            </div>
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 py-2 font-semibold text-emerald-900">
              System Call Interface (open, read, fork, write)
            </div>
            <div className="rounded-lg bg-amber-50 border border-amber-200 py-3 font-bold text-amber-950">
              OS KERNEL (Process, Memory, File, & Device Managers)
            </div>
            <div className="rounded-lg bg-slate-800 text-white py-3 font-mono font-bold">
              COMPUTER HARDWARE (CPU, RAM, Disks, Network, Devices)
            </div>
          </div>
        </div>

        {/* Process Lifecycle */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-[#5B4BCE] mb-3 uppercase tracking-wide">Process State Transition Model (5 States)</p>
          <svg viewBox="0 0 320 200" className="w-full h-auto text-xs font-sans">
            <defs>
              <marker id="proc-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#5B4BCE" />
              </marker>
            </defs>
            {/* New */}
            <circle cx="45" cy="50" r="28" fill="#F0EDFF" stroke="#5B4BCE" strokeWidth="2" />
            <text x="45" y="54" textAnchor="middle" fontWeight="bold" fill="#40359B" fontSize="11">NEW</text>

            {/* Ready */}
            <circle cx="160" cy="50" r="28" fill="#F0EDFF" stroke="#5B4BCE" strokeWidth="2" />
            <text x="160" y="54" textAnchor="middle" fontWeight="bold" fill="#40359B" fontSize="11">READY</text>

            {/* Running */}
            <circle cx="275" cy="50" r="28" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="275" y="54" textAnchor="middle" fontWeight="bold" fill="#B45309" fontSize="11">RUNNING</text>

            {/* Terminated */}
            <circle cx="275" cy="150" r="26" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
            <text x="275" y="154" textAnchor="middle" fontWeight="bold" fill="#334155" fontSize="9">TERMINATED</text>

            {/* Waiting / Blocked */}
            <circle cx="160" cy="150" r="28" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
            <text x="160" y="154" textAnchor="middle" fontWeight="bold" fill="#BE123C" fontSize="10">WAITING</text>

            {/* Transitions */}
            {/* New to Ready */}
            <line x1="73" y1="50" x2="130" y2="50" stroke="#5B4BCE" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
            <text x="100" y="42" textAnchor="middle" fontSize="8" fill="#64748B">Admitted</text>

            {/* Ready to Running */}
            <line x1="188" y1="45" x2="245" y2="45" stroke="#5B4BCE" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
            <text x="217" y="38" textAnchor="middle" fontSize="8" fill="#5B4BCE">Scheduled</text>

            {/* Running to Ready (Preemption) */}
            <line x1="245" y1="58" x2="188" y2="58" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
            <text x="217" y="70" textAnchor="middle" fontSize="8" fill="#64748B">Interrupt</text>

            {/* Running to Terminated */}
            <line x1="275" y1="78" x2="275" y2="122" stroke="#5B4BCE" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
            <text x="285" y="103" fontSize="8" fill="#64748B">Exit</text>

            {/* Running to Waiting */}
            <line x1="253" y1="67" x2="184" y2="133" stroke="#E11D48" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
            <text x="235" y="115" fontSize="8" fill="#BE123C">I/O Wait</text>

            {/* Waiting to Ready */}
            <line x1="160" y1="122" x2="160" y2="80" stroke="#059669" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
            <text x="140" y="105" fontSize="8" fill="#059669">I/O Done</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 5: C PROGRAMMING FLOWCHART & PIPELINE
// ==========================================
export function FlowchartCompilationVisual() {
  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <h4 className="text-sm font-bold text-slate-900 border-b border-indigo-100 pb-2">Flowchart Standard Symbols & The C Compilation Pipeline</h4>
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Flowchart Symbols */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-[#5B4BCE] mb-3 uppercase tracking-wide">Standard ANSI Flowchart Symbols</p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-indigo-50/50 border border-indigo-100">
              <span className="w-10 h-6 rounded-full border-2 border-indigo-600 bg-white inline-block shrink-0"></span>
              <div>
                <p className="font-bold text-slate-800">Oval / Capsule</p>
                <p className="text-[10px] text-slate-500">Start / Stop Terminal</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-indigo-50/50 border border-indigo-100">
              <span className="w-9 h-6 skew-x-[-15deg] border-2 border-indigo-600 bg-white inline-block shrink-0"></span>
              <div>
                <p className="font-bold text-slate-800">Parallelogram</p>
                <p className="text-[10px] text-slate-500">Input / Output Operation</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-indigo-50/50 border border-indigo-100">
              <span className="w-9 h-6 border-2 border-indigo-600 bg-white inline-block shrink-0"></span>
              <div>
                <p className="font-bold text-slate-800">Rectangle</p>
                <p className="text-[10px] text-slate-500">Process / Computation</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-indigo-50/50 border border-indigo-100">
              <span className="w-6 h-6 rotate-45 border-2 border-indigo-600 bg-white inline-block shrink-0 ml-1"></span>
              <div>
                <p className="font-bold text-slate-800">Diamond (Rhombus)</p>
                <p className="text-[10px] text-slate-500">Decision / Branching</p>
              </div>
            </div>
          </div>
        </div>

        {/* C Compilation Pipeline */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-[#5B4BCE] mb-3 uppercase tracking-wide">C Compilation & Linking Pipeline</p>
          <div className="flex flex-col gap-1.5 text-xs">
            <div className="flex items-center justify-between rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5">
              <span className="font-mono font-bold text-slate-800">program.c</span>
              <span className="text-[10px] text-slate-500">Source Code</span>
            </div>
            <div className="text-center text-indigo-600 font-bold text-[10px]">↓ Preprocessor (expands #include, #define)</div>
            <div className="flex items-center justify-between rounded-lg bg-indigo-50 border border-indigo-200 px-3 py-1.5">
              <span className="font-mono font-bold text-indigo-900">program.i</span>
              <span className="text-[10px] text-indigo-700">Preprocessed Code</span>
            </div>
            <div className="text-center text-indigo-600 font-bold text-[10px]">↓ Compiler (syntax verification & translation)</div>
            <div className="flex items-center justify-between rounded-lg bg-sky-50 border border-sky-200 px-3 py-1.5">
              <span className="font-mono font-bold text-sky-900">program.s / .asm</span>
              <span className="text-[10px] text-sky-700">Assembly Code</span>
            </div>
            <div className="text-center text-indigo-600 font-bold text-[10px]">↓ Assembler (translates to machine binary)</div>
            <div className="flex items-center justify-between rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5">
              <span className="font-mono font-bold text-emerald-900">program.o / .obj</span>
              <span className="text-[10px] text-emerald-700">Object Code + C Standard Library</span>
            </div>
            <div className="text-center text-indigo-600 font-bold text-[10px]">↓ Linker (resolves external symbols & runtime)</div>
            <div className="flex items-center justify-between rounded-lg bg-[#5B4BCE] text-white px-3 py-2">
              <span className="font-mono font-bold">program.exe / a.out</span>
              <span className="text-[10px] text-indigo-100">Executable Binary</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 6: WEB TECHNOLOGY & CSS BOX MODEL
// ==========================================
export function WebTechnologyVisual() {
  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <h4 className="text-sm font-bold text-slate-900 border-b border-indigo-100 pb-2">Web Client-Server Protocol & The CSS Box Model</h4>
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
        {/* Client-Server HTTP cycle */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-[#5B4BCE] mb-3 uppercase tracking-wide">Client-Server HTTP Request-Response Cycle</p>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="rounded-xl border-2 border-indigo-600 bg-indigo-50/50 p-3 text-center flex-1">
                <p className="font-bold text-indigo-950 text-xs">WEB BROWSER</p>
                <p className="text-[10px] text-slate-600">(Chrome, Firefox, Safari)</p>
              </div>
              <div className="flex-1 text-center text-[10px] font-bold">
                <div className="text-emerald-700 bg-emerald-50 rounded px-1.5 py-0.5 border border-emerald-200 mb-1">
                  GET /index.html →
                </div>
                <div className="text-indigo-700 bg-indigo-50 rounded px-1.5 py-0.5 border border-indigo-200">
                  ← 200 OK (HTML/CSS)
                </div>
              </div>
              <div className="rounded-xl border-2 border-slate-800 bg-slate-900 text-white p-3 text-center flex-1">
                <p className="font-bold text-xs">WEB SERVER</p>
                <p className="text-[10px] text-slate-300">(Apache, Nginx, Node)</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 italic text-center">
              Browser parses HTML into DOM tree, styles with CSSOM, and renders pages at 60 FPS.
            </p>
          </div>
        </div>

        {/* CSS Box Model */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-[#5B4BCE] mb-2 uppercase tracking-wide">The CSS Box Model Architecture</p>
          <div className="border border-dashed border-amber-500 bg-amber-50/70 p-3 rounded-lg text-center text-xs">
            <span className="font-bold text-amber-800 text-[10px]">MARGIN (Transparent spacing outside border)</span>
            <div className="border-2 border-indigo-500 bg-indigo-100/60 p-3 rounded-md mt-1">
              <span className="font-bold text-indigo-900 text-[10px]">BORDER (Visible bounding boundary)</span>
              <div className="border border-emerald-400 bg-emerald-50 p-3 rounded mt-1">
                <span className="font-bold text-emerald-800 text-[10px]">PADDING (Space between content and border)</span>
                <div className="bg-[#5B4BCE] text-white font-bold py-2 rounded mt-1 shadow-xs">
                  CONTENT (Text, Image, Video)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// UNIT 8: INFORMATION SECURITY & PKI VISUAL
// ==========================================
export function InformationSecurityVisual() {
  return (
    <div className="my-6 rounded-2xl border border-indigo-100 bg-[#F7F5FF] p-5 shadow-sm">
      <h4 className="text-sm font-bold text-slate-900 border-b border-indigo-100 pb-2">The CIA Triad & Public Key Digital Signature Workflow</h4>
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
        {/* CIA Triad */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4 text-center">
          <p className="text-xs font-bold text-[#5B4BCE] mb-2 uppercase tracking-wide">The CIA Triad of Information Security</p>
          <div className="relative mx-auto my-3 w-56 h-44">
            <svg viewBox="0 0 200 160" className="w-full h-full">
              <polygon points="100,15 25,145 175,145" fill="#F0EDFF" stroke="#5B4BCE" strokeWidth="2.5" />
              <text x="100" y="95" textAnchor="middle" fontWeight="bold" fill="#40359B" fontSize="12">SECURITY</text>

              {/* Vertices */}
              <circle cx="100" cy="20" r="18" fill="#5B4BCE" />
              <text x="100" y="24" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="10">C</text>

              <circle cx="30" cy="140" r="18" fill="#0284C7" />
              <text x="30" y="144" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="10">I</text>

              <circle cx="170" cy="140" r="18" fill="#059669" />
              <text x="170" y="144" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="10">A</text>
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-1 text-[11px] font-bold">
            <span className="text-[#5B4BCE]">Confidentiality</span>
            <span className="text-sky-700">Integrity</span>
            <span className="text-emerald-700">Availability</span>
          </div>
        </div>

        {/* Digital Signature PKI */}
        <div className="rounded-xl border border-indigo-100 bg-white p-4">
          <p className="text-xs font-bold text-[#5B4BCE] mb-2 uppercase tracking-wide">PKI Digital Signature Verification Protocol</p>
          <div className="space-y-2 text-xs">
            <div className="rounded-lg bg-indigo-50 border border-indigo-100 p-2">
              <p className="font-bold text-[#40359B]">1. Sender (Alice) Signs:</p>
              <p className="text-[11px] text-slate-600">
                Hash = SHA-256(Document) → Signature = Encrypt(Hash, Alice's <span className="font-bold text-rose-600">Private Key</span>)
              </p>
            </div>
            <div className="rounded-lg bg-sky-50 border border-sky-100 p-2">
              <p className="font-bold text-sky-950">2. Transmission:</p>
              <p className="text-[11px] text-slate-600">Document + Attached Digital Signature transmitted across public network.</p>
            </div>
            <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-2">
              <p className="font-bold text-emerald-950">3. Recipient (Bob) Verifies:</p>
              <p className="text-[11px] text-slate-600">
                Recovered Hash = Decrypt(Signature, Alice's <span className="font-bold text-blue-600">Public Key</span>). If Recovered Hash === Fresh SHA-256(Document), the signature is authentic and unaltered!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
