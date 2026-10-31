'use client';

import React, { useState } from 'react';
import { MathRenderer } from './MathRenderer';
import {
  RotateCcw,
  Layers,
  ArrowRight,
  Flame,
  Wind,
  CheckCircle2,
  Zap,
  Sprout,
  Droplets,
  Building2,
  Atom,
  RefreshCw,
  Box
} from 'lucide-react';

/** 1. Haber Ammonia Process Interactive SVG Flowsheet */
export function HaberProcessFlowsheetVisual() {
  const [activeUnit, setActiveUnit] = useState<string>('all');

  return (
    <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Industrial Flowsheet · Section 17.1.1 &amp; MCQ 2
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Manufacture of Ammonia by Haber-Bosch Process
          </h4>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = -92.4 kJ)
        </span>
      </div>

      {/* SVG Flowsheet Canvas */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3 overflow-x-auto">
        <svg viewBox="0 0 820 380" className="w-full h-auto min-w-[720px] max-h-[360px] overflow-visible">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7" />
            </marker>
            <marker id="recycle-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669" />
            </marker>
          </defs>

          {/* Top Return Recycle Pipe: Unreacted N2 + H2 from top of Condenser back to Compressor */}
          <path
            d="M 680 145 L 680 45 L 205 45 L 205 135"
            fill="none"
            stroke="#059669"
            strokeWidth="3"
            strokeDasharray="6 4"
            markerEnd="url(#recycle-arrow)"
          />
          <rect x="360" y="30" width="220" height="30" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
          <text x="470" y="50" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">
            Recycle Loop: Unreacted N₂ &amp; H₂ (80–85%)
          </text>

          {/* 1. Reactant Inflow Box (Feed X) */}
          <g transform="translate(30, 140)">
            <rect width="110" height="75" rx="10" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
            <text x="55" y="24" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="bold">INLET FEED (X)</text>
            <text x="55" y="44" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900">N₂ + 3H₂</text>
            <text x="55" y="62" textAnchor="middle" fill="#64748b" fontSize="9">1:3 Volume Ratio</text>
          </g>

          {/* Arrow: Feed to Compressor */}
          <line x1="140" y1="177" x2="165" y2="177" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow)" />

          {/* 2. Compressor */}
          <g transform="translate(170, 135)">
            <rect width="90" height="85" rx="10" fill="#ffffff" stroke="#475569" strokeWidth="2" />
            <text x="45" y="24" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">COMPRESSOR</text>
            <text x="45" y="46" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">200–900 atm</text>
            <text x="45" y="62" textAnchor="middle" fill="#64748b" fontSize="9">20–90 MPa</text>
            <text x="45" y="74" textAnchor="middle" fill="#0284c7" fontSize="8" fontWeight="bold">+ Recycle Blend</text>
          </g>

          {/* Arrow: Compressor to Purifier */}
          <line x1="260" y1="177" x2="285" y2="177" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow)" />

          {/* 3. Purifier & Guard */}
          <g transform="translate(290, 140)">
            <rect width="95" height="75" rx="10" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x="47" y="24" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="bold">PURIFIER</text>
            <text x="47" y="44" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">Gas Guard</text>
            <text x="47" y="60" textAnchor="middle" fill="#64748b" fontSize="8">Removes CO, H₂O</text>
          </g>

          {/* Arrow: Purifier to Catalyst Converter */}
          <line x1="385" y1="177" x2="415" y2="177" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow)" />

          {/* 4. Catalytic Chamber */}
          <g transform="translate(420, 120)">
            <rect width="140" height="115" rx="12" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
            <text x="70" y="24" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="bold">CATALYST CHAMBER</text>
            <text x="70" y="46" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="900">Fe + Al₂O₃ / K₂O</text>
            <text x="70" y="66" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="bold">450–500 °C</text>
            <text x="70" y="86" textAnchor="middle" fill="#92400e" fontSize="9">Exothermic Synthesis</text>
            <text x="70" y="102" textAnchor="middle" fill="#475569" fontSize="8">Single pass: ~15–20% NH₃</text>
          </g>

          {/* Arrow: Converter to Condenser */}
          <line x1="560" y1="177" x2="595" y2="177" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow)" />

          {/* 5. Condenser & Separator (Unit Y) */}
          <g transform="translate(600, 125)">
            <rect width="130" height="105" rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
            <text x="65" y="24" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="bold">CONDENSER (Y)</text>
            <path d="M 30 40 Q 65 30 100 40 Q 65 55 30 70 Q 65 85 100 70" fill="none" stroke="#3b82f6" strokeWidth="2" />
            <text x="65" y="86" textAnchor="middle" fill="#1e40af" fontSize="10" fontWeight="bold">Cooling Coil (-33 °C)</text>
            <text x="65" y="98" textAnchor="middle" fill="#64748b" fontSize="8">Gas-Liquid Separation</text>
          </g>

          {/* Downward Arrow to Receiver */}
          <line x1="665" y1="230" x2="665" y2="265" stroke="#059669" strokeWidth="2.5" markerEnd="url(#recycle-arrow)" />

          {/* 6. Liquid Ammonia Receiver (Unit Z) */}
          <g transform="translate(600, 270)">
            <rect width="130" height="75" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="65" y="24" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="bold">RECEIVER (Z)</text>
            <text x="65" y="44" textAnchor="middle" fill="#064e3b" fontSize="12" fontWeight="900">Liquid NH₃</text>
            <text x="65" y="62" textAnchor="middle" fill="#065f46" fontSize="9">Anhydrous Commercial Product</text>
          </g>
        </svg>
      </div>

      {/* MCQ 2 Diagram Key */}
      <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-xs text-slate-700">
        <strong className="text-slate-900">Textbook Diagram Identification Key:</strong>{' '}
        <span className="font-mono text-sky-800 font-bold">X = Nitrogen/Hydrogen gas feed</span>,{' '}
        <span className="font-mono text-blue-800 font-bold">Y = Condenser (cooling &amp; liquefaction unit)</span>,{' '}
        <span className="font-mono text-emerald-800 font-bold">Z = Liquid ammonia receiver tank</span>.
        <div className="mt-1 text-[11px] text-slate-600">
          <MathRenderer content="*Recycle Principle:* Unreacted $\\mathrm{N_2}$ and $\\mathrm{H_2}$ vapors exit from the top of the condenser separator (not the liquid receiver) and are pumped back to the compressor, pushing cumulative plant yield beyond $98\\%$." />
        </div>
      </div>
    </div>
  );
}

/** 2. Ostwald Nitric Acid Interactive SVG Flowsheet */
export function OstwaldProcessFlowsheetVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Industrial Flowsheet · Section 17.1.2
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Manufacture of Nitric Acid by Ostwald’s Process
          </h4>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          Pt-Rh Gauze Catalyst at 800–850 °C
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3 overflow-x-auto">
        <svg viewBox="0 0 820 280" className="w-full h-auto min-w-[700px] max-h-[260px] overflow-visible">
          <defs>
            <marker id="ostwald-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7" />
            </marker>
          </defs>

          {/* Unit 1: Converter */}
          <g transform="translate(30, 40)">
            <rect width="170" height="190" rx="12" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
            <text x="85" y="26" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="bold">STAGE 1: CONVERTER</text>
            <text x="85" y="50" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="bold">Pt-Rh Gauze (850 °C)</text>
            <line x1="30" y1="70" x2="140" y2="70" stroke="#f59e0b" strokeWidth="4" strokeDasharray="3 3" />
            <text x="85" y="90" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">4NH₃ + 5O₂ → 4NO + 6H₂O</text>
            <text x="85" y="112" textAnchor="middle" fill="#b45309" fontSize="9">ΔH = -906 kJ (Exothermic)</text>
            <text x="85" y="132" textAnchor="middle" fill="#475569" fontSize="9">Contact time: &lt;0.001 sec</text>
            <text x="85" y="152" textAnchor="middle" fill="#0284c7" fontSize="9" fontWeight="bold">Yield: 95–98% NO</text>
            <text x="85" y="174" textAnchor="middle" fill="#64748b" fontSize="8">NH3 : Air = 1 : 10 feed</text>
          </g>

          <line x1="200" y1="135" x2="235" y2="135" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#ostwald-arr)" />

          {/* Unit 2: Cooler / Heat Exchanger */}
          <g transform="translate(240, 65)">
            <rect width="115" height="140" rx="10" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x="57" y="24" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">COOLER</text>
            <text x="57" y="48" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">Heat Exchanger</text>
            <path d="M 25 70 Q 57 55 90 70 Q 57 85 25 100 Q 57 115 90 100" fill="none" stroke="#3b82f6" strokeWidth="2" />
            <text x="57" y="125" textAnchor="middle" fill="#64748b" fontSize="9">Cools gas to &lt;50 °C</text>
          </g>

          <line x1="355" y1="135" x2="390" y2="135" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#ostwald-arr)" />

          {/* Unit 3: Oxidation Chamber */}
          <g transform="translate(395, 40)">
            <rect width="165" height="190" rx="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x="82" y="26" textAnchor="middle" fill="#be123c" fontSize="10" fontWeight="bold">STAGE 2: OXIDATION TOWER</text>
            <text x="82" y="52" textAnchor="middle" fill="#881337" fontSize="11" fontWeight="bold">NO Oxidation to NO₂</text>
            <text x="82" y="80" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">2NO + O₂ ⇌ 2NO₂</text>
            <text x="82" y="104" textAnchor="middle" fill="#be123c" fontSize="9">Dense Brown Toxic Gas</text>
            <text x="82" y="128" textAnchor="middle" fill="#475569" fontSize="9">Exothermic reaction</text>
            <text x="82" y="150" textAnchor="middle" fill="#64748b" fontSize="9">Low temp (&lt;50 °C) favors NO₂</text>
          </g>

          <line x1="560" y1="135" x2="595" y2="135" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#ostwald-arr)" />

          {/* Unit 4: Absorption Tower */}
          <g transform="translate(600, 25)">
            <rect width="180" height="220" rx="12" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
            <text x="90" y="24" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="bold">STAGE 3: ABSORPTION TOWER</text>
            <text x="90" y="44" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">Water Spray ↓</text>
            <rect x="25" y="55" width="130" height="65" rx="6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1" />
            <text x="90" y="78" textAnchor="middle" fill="#0369a1" fontSize="9" fontWeight="bold">Acid-Proof Quartz Packing</text>
            <text x="90" y="94" textAnchor="middle" fill="#0f172a" fontSize="9">Counter-current absorption</text>
            <text x="90" y="110" textAnchor="middle" fill="#0369a1" fontSize="9 font-mono">3NO₂ + H₂O → 2HNO₃ + NO</text>
            <rect x="25" y="130" width="130" height="50" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1" />
            <text x="90" y="150" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">68% Commercial HNO₃</text>
            <text x="90" y="168" textAnchor="middle" fill="#047857" fontSize="9">Azeotropic Bottom Runoff</text>
            <text x="90" y="200" textAnchor="middle" fill="#64748b" fontSize="8">NO gas recycled to oxidation</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="rounded-lg bg-amber-50 p-2.5 border border-amber-200">
          <strong className="text-amber-950">1. Converter:</strong> Pt-Rh gauze (850 °C) converts $NH_3$ to $NO$ in milliseconds.
        </div>
        <div className="rounded-lg bg-rose-50 p-2.5 border border-rose-200">
          <strong className="text-rose-950">2. Oxidation:</strong> Cooled $NO$ reacts with excess $O_2$ into brown $NO_2$ gas.
        </div>
        <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-200">
          <strong className="text-sky-950">3. Absorption:</strong> Quartz tower trickles water counter-currently to yield $68\%$ $HNO_3$.
        </div>
      </div>
    </div>
  );
}

/** 3. Contact Sulphuric Acid Interactive SVG Flowsheet */
export function ContactProcessFlowsheetVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Industrial Flowsheet · Section 17.1.3
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Manufacture of Sulphuric Acid by Contact Process (DCDA)
          </h4>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          V₂O₅ Catalyst at 450 °C · 98% H₂SO₄
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3 overflow-x-auto">
        <svg viewBox="0 0 840 280" className="w-full h-auto min-w-[720px] max-h-[260px] overflow-visible">
          <defs>
            <marker id="contact-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7" />
            </marker>
          </defs>

          {/* Unit 1: Sulphur Burner */}
          <g transform="translate(20, 60)">
            <rect width="95" height="150" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
            <text x="47" y="24" textAnchor="middle" fill="#b45309" fontSize="9" fontWeight="bold">1. BURNER</text>
            <text x="47" y="48" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="bold">S / FeS₂</text>
            <Flame className="h-6 w-6 text-amber-500 mx-auto" x="35" y="60" />
            <text x="47" y="105" textAnchor="middle" fill="#0f172a" fontSize="9" fontWeight="bold">S + O₂ → SO₂</text>
            <text x="47" y="125" textAnchor="middle" fill="#64748b" fontSize="8">Air combustion</text>
          </g>

          <line x1="115" y1="135" x2="135" y2="135" stroke="#0284c7" strokeWidth="2" markerEnd="url(#contact-arr)" />

          {/* Unit 2: Dust Catcher */}
          <g transform="translate(140, 75)">
            <rect width="80" height="120" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x="40" y="20" textAnchor="middle" fill="#475569" fontSize="8" fontWeight="bold">2. DUST</text>
            <text x="40" y="36" textAnchor="middle" fill="#0f172a" fontSize="9" fontWeight="bold">Catcher</text>
            <text x="40" y="65" textAnchor="middle" fill="#64748b" fontSize="8">Steam jets</text>
            <text x="40" y="85" textAnchor="middle" fill="#64748b" fontSize="8">Precipitates ash</text>
          </g>

          <line x1="220" y1="135" x2="235" y2="135" stroke="#0284c7" strokeWidth="2" markerEnd="url(#contact-arr)" />

          {/* Unit 3: Scrubber & Dryer */}
          <g transform="translate(240, 60)">
            <rect width="90" height="150" rx="8" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.5" />
            <text x="45" y="20" textAnchor="middle" fill="#0369a1" fontSize="8" fontWeight="bold">3. SCRUBBER</text>
            <text x="45" y="36" textAnchor="middle" fill="#0f172a" fontSize="9" fontWeight="bold">&amp; DRYER</text>
            <text x="45" y="65" textAnchor="middle" fill="#0284c7" fontSize="8">Water wash</text>
            <text x="45" y="85" textAnchor="middle" fill="#0f172a" fontSize="8 font-bold">+ Conc. H₂SO₄</text>
            <text x="45" y="105" textAnchor="middle" fill="#64748b" fontSize="8">Dehydrates gas</text>
          </g>

          <line x1="330" y1="135" x2="345" y2="135" stroke="#0284c7" strokeWidth="2" markerEnd="url(#contact-arr)" />

          {/* Unit 4: Arsenic Purifier & Test Box */}
          <g transform="translate(350, 75)">
            <rect width="90" height="120" rx="8" fill="#fdf2f8" stroke="#db2777" strokeWidth="1.5" />
            <text x="45" y="20" textAnchor="middle" fill="#be185d" fontSize="8" fontWeight="bold">4. PURIFIER</text>
            <text x="45" y="38" textAnchor="middle" fill="#831843" fontSize="8" fontWeight="bold">Fe(OH)₃ Gel</text>
            <text x="45" y="65" textAnchor="middle" fill="#be185d" fontSize="8">Traps As₂O₃</text>
            <text x="45" y="85" textAnchor="middle" fill="#0f172a" fontSize="8 font-bold">Testing Box</text>
            <text x="45" y="102" textAnchor="middle" fill="#64748b" fontSize="7">Tyndall check</text>
          </g>

          <line x1="440" y1="135" x2="460" y2="135" stroke="#0284c7" strokeWidth="2" markerEnd="url(#contact-arr)" />

          {/* Unit 5: Contact Converter */}
          <g transform="translate(465, 45)">
            <rect width="150" height="180" rx="12" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
            <text x="75" y="24" textAnchor="middle" fill="#b45309" fontSize="9" fontWeight="bold">5. CONTACT CHAMBER</text>
            <text x="75" y="46" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="bold">V₂O₅ Catalyst (450 °C)</text>
            <line x1="25" y1="65" x2="125" y2="65" stroke="#f59e0b" strokeWidth="3" strokeDasharray="3 3" />
            <text x="75" y="85" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">2SO₂ + O₂ ⇌ 2SO₃</text>
            <text x="75" y="105" textAnchor="middle" fill="#b45309" fontSize="9">ΔH = -196.6 kJ</text>
            <text x="75" y="125" textAnchor="middle" fill="#475569" fontSize="9">1.5–2 atm pressure</text>
            <text x="75" y="145" textAnchor="middle" fill="#0284c7" fontSize="9 font-bold">Conversion &gt;98%</text>
          </g>

          <line x1="615" y1="135" x2="635" y2="135" stroke="#0284c7" strokeWidth="2" markerEnd="url(#contact-arr)" />

          {/* Unit 6: Oleum Absorption Tower & Dilution */}
          <g transform="translate(640, 45)">
            <rect width="175" height="180" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
            <text x="87" y="24" textAnchor="middle" fill="#047857" fontSize="9" fontWeight="bold">6. ABSORPTION &amp; DILUTION</text>
            <text x="87" y="46" textAnchor="middle" fill="#064e3b" fontSize="10" fontWeight="bold">Oleum Absorption Tower</text>
            <text x="87" y="70" textAnchor="middle" fill="#0f172a" fontSize="9 font-bold">SO₃ + H₂SO₄ → H₂S₂O₇</text>
            <text x="87" y="90" textAnchor="middle" fill="#065f46" fontSize="8 font-semibold">Oleum (H₂S₂O₇)</text>
            <line x1="25" y1="105" x2="150" y2="105" stroke="#10b981" strokeWidth="1" />
            <text x="87" y="122" textAnchor="middle" fill="#064e3b" fontSize="9 font-bold">Dilution Tank (+ H₂O):</text>
            <text x="87" y="138" textAnchor="middle" fill="#0f172a" fontSize="8 font-bold">H₂S₂O₇ + H₂O → 2H₂SO₄</text>
            <rect x="25" y="148" width="125" height="24" rx="5" fill="#10b981" />
            <text x="87" y="164" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">98% Pure H₂SO₄ Product</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 rounded-xl border border-amber-100 bg-amber-50/50 p-2.5 text-xs text-amber-900 leading-relaxed">
        <strong>Why Dissolve SO3 in 98% H2SO4 instead of water?</strong> Dissolving $SO_3$ directly in water generates extreme heat of hydration that immediately turns water into steam, producing an uncontainable acid fog mist that escapes into the atmosphere. Absorbing in $98\%\ H_2SO_4$ produces Oleum smoothly, which is then safely diluted.
      </div>
    </div>
  );
}

/** 4. Chlor-Alkali Diaphragm Cell Interactive SVG Diagram (Section 17.1.4) */
export function DiaphragmCellVisual() {
  return (
    <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Industrial Cell Cross-Section · Section 17.1.4
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Manufacture of Caustic Soda (NaOH) by Chlor-Alkali Diaphragm Cell
          </h4>
        </div>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
          DSA Ti Anode · Asbestos Diaphragm · Steel Cathode
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3 overflow-x-auto">
        <svg viewBox="0 0 760 340" className="w-full h-auto min-w-[650px] max-h-[300px] overflow-visible">
          {/* Outer Cell Tank */}
          <rect x="120" y="50" width="520" height="240" rx="16" fill="#ffffff" stroke="#334155" strokeWidth="3" />

          {/* Anode Compartment (Center) */}
          <rect x="280" y="70" width="200" height="200" fill="#f0f9ff" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 2" />

          {/* Titanium Anode (DSA) */}
          <rect x="360" y="85" width="40" height="150" rx="4" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
          <text x="380" y="165" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" transform="rotate(-90 380 165)">
            DSA Ti (+) Anode
          </text>

          {/* Porous Diaphragm (Left & Right Layers) */}
          <rect x="270" y="75" width="16" height="175" fill="#fcd34d" stroke="#d97706" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="474" y="75" width="16" height="175" fill="#fcd34d" stroke="#d97706" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Perforated Steel Cathode (Left & Right) */}
          <rect x="250" y="75" width="18" height="175" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
          <rect x="492" y="75" width="18" height="175" fill="#64748b" stroke="#334155" strokeWidth="1.5" />

          {/* Inlets & Outlets */}
          {/* 1. Saturated Brine Feed */}
          <line x1="380" y1="20" x2="380" y2="70" stroke="#0284c7" strokeWidth="3" />
          <text x="380" y="15" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="bold">Saturated Brine Inlet (NaCl)</text>

          {/* 2. Chlorine Gas Outlet (Anode Top) */}
          <line x1="330" y1="70" x2="330" y2="35" stroke="#16a34a" strokeWidth="3" />
          <text x="330" y="28" textAnchor="middle" fill="#15803d" fontSize="10" fontWeight="bold">Cl2 Gas Outlet ↑</text>

          {/* 3. Hydrogen Gas Outlet (Cathode Top) */}
          <line x1="530" y1="70" x2="530" y2="35" stroke="#dc2626" strokeWidth="3" />
          <text x="530" y="28" textAnchor="middle" fill="#b91c1c" fontSize="10" fontWeight="bold">H2 Gas Outlet ↑</text>

          {/* 4. Cell Liquor Runoff (Bottom Cathode) */}
          <line x1="530" y1="270" x2="530" y2="315" stroke="#0284c7" strokeWidth="3" />
          <text x="530" y="330" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="bold">NaOH + NaCl Liquor Outlet ↓</text>

          {/* Labels inside cell */}
          <g transform="translate(140, 110)">
            <text x="0" y="0" fill="#0284c7" fontSize="10" fontWeight="bold">Cathode Compartment</text>
            <text x="0" y="20" fill="#475569" fontSize="9">Perforated Steel (-)</text>
            <text x="0" y="40" fill="#b91c1c" fontSize="9 font-mono">2H2O + 2e- ➔</text>
            <text x="0" y="55" fill="#b91c1c" fontSize="9 font-mono">H2 ↑ + 2OH-</text>
          </g>

          <g transform="translate(520, 110)">
            <text x="0" y="0" fill="#0284c7" fontSize="10" fontWeight="bold">Cathode Compartment</text>
            <text x="0" y="20" fill="#475569" fontSize="9">Perforated Steel (-)</text>
            <text x="0" y="40" fill="#15803d" fontSize="9 font-mono">Na+ + OH- ➔ NaOH</text>
            <text x="0" y="55" fill="#475569" fontSize="8">(10–12% solution)</text>
          </g>

          {/* Anode Half-Reaction Label */}
          <rect x="300" y="225" width="160" height="30" rx="5" fill="#ffffff" stroke="#0284c7" strokeWidth="1" />
          <text x="380" y="244" textAnchor="middle" fill="#0369a1" fontSize="9 font-mono" fontWeight="bold">
            2Cl- ➔ Cl2 ↑ + 2e- (Oxidation)
          </text>
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-200">
          <strong className="text-sky-950">1. Titanium Anode (DSA):</strong> Coated with $RuO_2$, selectively oxidizes $Cl^-$ to $Cl_2$ gas with zero corrosion.
        </div>
        <div className="rounded-lg bg-amber-50 p-2.5 border border-amber-200">
          <strong className="text-amber-950">2. Porous Diaphragm:</strong> Prevents explosive mixing of $Cl_2$ and $H_2$ and prevents $OH^-$ back-migration.
        </div>
        <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-200">
          <strong className="text-slate-950">3. Steel Cathode:</strong> Reduces water to pure $H_2$ gas and produces $12\%\ NaOH$ liquor for evaporation.
        </div>
      </div>
    </div>
  );
}

/** 5. Solvay Process Flowsheet Visual with Interactive Inspector (Section 17.1.5) */
export function SolvayProcessFlowsheetVisual() {
  const [highlight, setHighlight] = useState<'A' | 'B' | 'C' | 'D' | 'E' | 'all'>('all');

  const components = {
    A: { name: 'Brine Inlet (NaCl)', desc: 'Saturated 28% NaCl brine fed into top of ammonia absorber tower.' },
    B: { name: 'Brine Pump', desc: 'Forces ammoniated brine under pressure to top of the carbonation tower.' },
    C: { name: 'Lime Kiln', desc: 'Calcines limestone (CaCO₃ → CaO + CO₂ at 1000 °C). CO2 feeds carbonation tower; CaO goes to slaker.' },
    D: { name: 'Ammonia Recovery Tower (Still)', desc: 'Treats NH4Cl filtrate with slaked lime [Ca(OH)2] under steam to regenerate NH3 for recycling; yields CaCl2 byproduct.' },
    E: { name: 'Rotary Vacuum Filter', desc: 'Separates solid precipitated NaHCO3 crystals from dissolved NH4Cl mother liquor.' }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Interactive Solvay Flowsheet · Section 17.1.5 &amp; Question 10
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Manufacture of Sodium Carbonate (Solvay Ammonia-Soda Process)
          </h4>
        </div>
        <span className="text-xs text-slate-500 font-semibold">Unit Operation Inspector</span>
      </div>

      {/* Component Buttons */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(['all', 'A', 'B', 'C', 'D', 'E'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setHighlight(key)}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
              highlight === key
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {key === 'all' ? 'All Units' : `Unit ${key}: ${components[key].name.split(' ')[0]}`}
          </button>
        ))}
      </div>

      {/* Flowsheet Block Diagram */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        {/* Ammonia Absorber & Pump */}
        <div className={`rounded-xl border p-3 transition-all ${highlight === 'A' || highlight === 'B' ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-300' : 'border-slate-200 bg-white'}`}>
          <div className="flex justify-between items-center">
            <span className="font-extrabold text-sky-800 uppercase text-[10px]">Absorber &amp; Pump</span>
            <span className="rounded bg-sky-100 px-1.5 py-0.5 font-bold text-sky-900">A &amp; B</span>
          </div>
          <div className="mt-2 font-bold text-slate-900">Unit A: Brine Feed (NaCl)</div>
          <div className="text-slate-600 mt-1">Brine absorbs NH3 in absorber tower.</div>
          <div className="mt-2 font-bold text-slate-900">Unit B: Brine Pump</div>
          <div className="text-slate-600 mt-1">Forces ammoniated brine into carbonation tower.</div>
        </div>

        {/* Carbonation Tower & Filter */}
        <div className={`rounded-xl border p-3 transition-all ${highlight === 'E' ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-300' : 'border-slate-200 bg-white'}`}>
          <div className="flex justify-between items-center">
            <span className="font-extrabold text-emerald-800 uppercase text-[10px]">Precipitation &amp; Filter</span>
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-900">E</span>
          </div>
          <div className="mt-2 font-bold text-slate-900">Carbonation Tower (30 °C)</div>
          <div className="text-slate-600 mt-1">NaCl + NH₄HCO₃ → NaHCO₃↓ + NH₄Cl</div>
          <div className="mt-2 font-bold text-slate-900">Unit E: Rotary Vacuum Filter</div>
          <div className="text-slate-600 mt-1">Filters out solid NaHCO₃ for calcination to Na₂CO₃.</div>
        </div>

        {/* Lime Kiln & Recovery Tower */}
        <div className={`rounded-xl border p-3 transition-all ${highlight === 'C' || highlight === 'D' ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-300' : 'border-slate-200 bg-white'}`}>
          <div className="flex justify-between items-center">
            <span className="font-extrabold text-amber-800 uppercase text-[10px]">Kiln &amp; Recovery</span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-900">C &amp; D</span>
          </div>
          <div className="mt-2 font-bold text-slate-900">Unit C: Lime Kiln</div>
          <div className="text-slate-600 mt-1">CaCO₃ → CaO + CO₂ (CO2 recycled to tower).</div>
          <div className="mt-2 font-bold text-slate-900">Unit D: Ammonia Recovery Tower</div>
          <div className="text-slate-600 mt-1">2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃↑ + 2H₂O.</div>
        </div>
      </div>
    </div>
  );
}

/** 6. Chemical Fertilizers Classification & Nutrient Visual (Section 17.2) */
export function FertilizerClassificationVisual() {
  const [activeTab, setActiveTab] = useState<'all' | 'N' | 'P' | 'K' | 'NPK'>('all');

  const fertilizerData = [
    {
      category: 'N',
      name: 'Urea (Carbamide)',
      formula: 'NH₂CONH₂',
      grade: '46.7% N',
      role: 'Vegetative vigor, rapid tillering, green leaf chlorophyll synthesis.',
      badge: 'bg-emerald-100 text-emerald-800'
    },
    {
      category: 'N',
      name: 'Ammonium Sulphate',
      formula: '(NH₄)₂SO₄',
      grade: '21% N + 24% S',
      role: 'Nitrogen nutrition with sulphur for oilseed crops.',
      badge: 'bg-emerald-100 text-emerald-800'
    },
    {
      category: 'N',
      name: 'Ammonium Nitrate',
      formula: 'NH₄NO₃',
      grade: '35% N',
      role: 'Rapid direct nitrate absorption + sustained ammonium uptake.',
      badge: 'bg-emerald-100 text-emerald-800'
    },
    {
      category: 'P',
      name: 'Single Superphosphate (SSP)',
      formula: 'Ca(H₂PO₄)₂ + 2CaSO₄',
      grade: '16–18% P₂O₅',
      role: 'Root establishment, early seedling vigor, flowering.',
      badge: 'bg-amber-100 text-amber-800'
    },
    {
      category: 'P',
      name: 'Triple Superphosphate (TSP)',
      formula: '3Ca(H₂PO₄)₂',
      grade: '46–48% P₂O₅',
      role: 'High-potency concentrated phosphate without gypsum diluent.',
      badge: 'bg-amber-100 text-amber-800'
    },
    {
      category: 'K',
      name: 'Muriate of Potash (MOP)',
      formula: 'KCl',
      grade: '60% K₂O',
      role: 'Stomatal water regulation, drought tolerance, disease resistance.',
      badge: 'bg-rose-100 text-rose-800'
    },
    {
      category: 'K',
      name: 'Potassium Sulphate (SOP)',
      formula: 'K₂SO₄',
      grade: '50% K₂O + 18% S',
      role: 'Chloride-sensitive crops (tobacco, potato, fruits).',
      badge: 'bg-rose-100 text-rose-800'
    },
    {
      category: 'NPK',
      name: 'Diammonium Phosphate (DAP)',
      formula: '(NH₄)₂HPO₄',
      grade: '18% N : 46% P₂O₅',
      role: 'Universal basal dressing providing dual nitrogen and phosphorus.',
      badge: 'bg-indigo-100 text-indigo-800'
    }
  ];

  const filtered = activeTab === 'all' ? fertilizerData : fertilizerData.filter((f) => f.category === activeTab);

  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
            Nutrient Taxonomy · Section 17.2
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Classification of Chemical Fertilizers &amp; NPK Nutrient Matrix
          </h4>
        </div>
        <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
          {(['all', 'N', 'P', 'K', 'NPK'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-2.5 py-1 font-bold transition-all ${
                activeTab === tab
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'all' ? 'All (8)' : `${tab} Types`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Fertilizers */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {filtered.map((item) => (
          <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-3 hover:border-emerald-300 transition-all shadow-2xs">
            <div className="flex items-center justify-between gap-1">
              <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${item.badge}`}>
                {item.grade}
              </span>
              <span className="text-[10px] font-mono text-slate-500 font-bold">{item.formula}</span>
            </div>
            <h5 className="mt-2 text-xs font-bold text-slate-900 leading-snug">{item.name}</h5>
            <p className="mt-1.5 text-[11px] text-slate-600 leading-relaxed">{item.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 7. Urea Industrial Synthesis & Prilling Tower SVG Flowsheet (Section 17.3) */
export function UreaPlantFlowsheetVisual() {
  return (
    <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Industrial Flowsheet · Section 17.3
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Manufacture of Urea (Carbamide) &amp; Prilling Tower Operations
          </h4>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          46.67% N · Biuret &lt;1.0%
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3 overflow-x-auto">
        <svg viewBox="0 0 840 320" className="w-full h-auto min-w-[720px] max-h-[300px] overflow-visible">
          <defs>
            <marker id="urea-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7" />
            </marker>
          </defs>

          {/* Unit 1: Feed Injection & High-Pressure Autoclave */}
          <g transform="translate(25, 45)">
            <rect width="170" height="230" rx="14" fill="#fffbeb" stroke="#d97706" strokeWidth="2" />
            <text x="85" y="24" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="bold">AUTOCLAVE REACTOR</text>
            <text x="85" y="44" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="bold">180–200 °C · 150–200 atm</text>

            <rect x="15" y="55" width="140" height="40" rx="6" fill="#ffffff" stroke="#f59e0b" strokeWidth="1" />
            <text x="85" y="72" textAnchor="middle" fill="#92400e" fontSize="8" fontWeight="bold">Step 1: Exothermic</text>
            <text x="85" y="86" textAnchor="middle" fill="#0f172a" fontSize="8 font-mono">2NH₃ + CO₂ ⇌ NH₂COONH₄</text>

            <rect x="15" y="105" width="140" height="40" rx="6" fill="#ffffff" stroke="#f59e0b" strokeWidth="1" />
            <text x="85" y="122" textAnchor="middle" fill="#92400e" fontSize="8" fontWeight="bold">Step 2: Endothermic</text>
            <text x="85" y="136" textAnchor="middle" fill="#0f172a" fontSize="8 font-mono">NH₂COONH₄ ⇌ NH₂CONH₂ + H₂O</text>

            <text x="85" y="165" textAnchor="middle" fill="#475569" fontSize="9">Single-pass: ~60–70%</text>
            <text x="85" y="185" textAnchor="middle" fill="#0284c7" fontSize="9" fontWeight="bold">Liquid Effluent Stream</text>
            <text x="85" y="205" textAnchor="middle" fill="#64748b" fontSize="8">NH₃ &amp; CO₂ recycle loop</text>
          </g>

          <line x1="195" y1="160" x2="230" y2="160" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#urea-arr)" />

          {/* Unit 2: Stripper & Flash Drum */}
          <g transform="translate(235, 75)">
            <rect width="135" height="170" rx="10" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
            <text x="67" y="24" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="bold">DECOMPOSER</text>
            <text x="67" y="44" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">Stripper &amp; Flash</text>
            <text x="67" y="70" textAnchor="middle" fill="#64748b" fontSize="9">Depressurizes mixture</text>
            <text x="67" y="90" textAnchor="middle" fill="#059669" fontSize="9 font-semibold">Vaporizes NH₃ &amp; CO₂</text>
            <text x="67" y="110" textAnchor="middle" fill="#64748b" fontSize="8">(Recycled to autoclave)</text>
            <text x="67" y="140" textAnchor="middle" fill="#0284c7" fontSize="9 font-bold">75% Aqueous Urea</text>
          </g>

          <line x1="370" y1="160" x2="400" y2="160" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#urea-arr)" />

          {/* Unit 3: Vacuum Evaporator */}
          <g transform="translate(405, 75)">
            <rect width="145" height="170" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="72" y="24" textAnchor="middle" fill="#1d4ed8" fontSize="9" fontWeight="bold">CONCENTRATOR</text>
            <text x="72" y="44" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">Vacuum Evaporator</text>
            <text x="72" y="70" textAnchor="middle" fill="#1e40af" fontSize="9">130–135 °C under vacuum</text>
            <text x="72" y="90" textAnchor="middle" fill="#64748b" fontSize="9">Avoids Biuret formation</text>
            <rect x="15" y="110" width="115" height="40" rx="6" fill="#1d4ed8" />
            <text x="72" y="128" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">99.7% Molten Melt</text>
            <text x="72" y="142" textAnchor="middle" fill="#bfdbfe" fontSize="8">Hot Liquid Urea</text>
          </g>

          <line x1="550" y1="160" x2="585" y2="160" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#urea-arr)" />

          {/* Unit 4: Prilling Tower */}
          <g transform="translate(590, 20)">
            <rect width="215" height="280" rx="14" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2" />
            <text x="107" y="24" textAnchor="middle" fill="#15803d" fontSize="10" fontWeight="bold">PRILLING TOWER (60–80m)</text>
            <text x="107" y="44" textAnchor="middle" fill="#14532d" fontSize="10" fontWeight="bold">Rotating Shower Nozzles ↓</text>

            {/* Droplets descending */}
            <circle cx="70" cy="70" r="3" fill="#16a34a" />
            <circle cx="107" cy="85" r="3" fill="#16a34a" />
            <circle cx="140" cy="70" r="3" fill="#16a34a" />
            <circle cx="85" cy="115" r="3" fill="#16a34a" />
            <circle cx="125" cy="115" r="3" fill="#16a34a" />
            <circle cx="70" cy="155" r="3" fill="#16a34a" />
            <circle cx="107" cy="165" r="3" fill="#16a34a" />
            <circle cx="145" cy="155" r="3" fill="#16a34a" />

            <text x="107" y="135" textAnchor="middle" fill="#047857" fontSize="9" fontWeight="bold">Freefalling Droplets Freeze</text>

            {/* Upward Air Draft */}
            <line x1="45" y1="210" x2="45" y2="70" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
            <line x1="170" y1="210" x2="170" y2="70" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
            <text x="107" y="195" textAnchor="middle" fill="#0284c7" fontSize="9 font-semibold">↑ Ascending Cool Ambient Air ↑</text>

            {/* Bottom Prill Collection */}
            <rect x="25" y="215" width="165" height="50" rx="8" fill="#15803d" />
            <text x="107" y="235" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">Spherical Prills (1–2 mm)</text>
            <text x="107" y="252" textAnchor="middle" fill="#dcfce7" fontSize="9 font-medium">Free-flowing &amp; Bagged (50 kg)</text>
          </g>
        </svg>
      </div>

      {/* 5-Step Operational Summary */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs text-center">
        <div className="rounded-lg bg-sky-50 p-2 border border-sky-200">
          <strong className="text-sky-950 block">1. Concentration</strong>
          <span className="text-[10px] text-slate-600">Vacuum evaporators to 99.7%</span>
        </div>
        <div className="rounded-lg bg-blue-50 p-2 border border-blue-200">
          <strong className="text-blue-950 block">2. Molten Melt</strong>
          <span className="text-[10px] text-slate-600">Steam-traced pipes to tower top</span>
        </div>
        <div className="rounded-lg bg-amber-50 p-2 border border-amber-200">
          <strong className="text-amber-950 block">3. Spraying</strong>
          <span className="text-[10px] text-slate-600">Rotating acoustic showerheads</span>
        </div>
        <div className="rounded-lg bg-emerald-50 p-2 border border-emerald-200">
          <strong className="text-emerald-950 block">4. Solidification</strong>
          <span className="text-[10px] text-slate-600">Cool air freezes falling beads</span>
        </div>
        <div className="rounded-lg bg-slate-50 p-2 border border-slate-200">
          <strong className="text-slate-950 block">5. Collection</strong>
          <span className="text-[10px] text-slate-600">Rotary screening &amp; 50 kg bagging</span>
        </div>
      </div>
    </div>
  );
}

/** 8. Master Visual Dispatcher for Unit 17 */
export function ChemistryUnit17Visual({ type }: { type: string }) {
  switch (type) {
    case 'haber_flowsheet':
      return <HaberProcessFlowsheetVisual />;
    case 'ostwald_flowsheet':
      return <OstwaldProcessFlowsheetVisual />;
    case 'contact_flowsheet':
      return <ContactProcessFlowsheetVisual />;
    case 'diaphragm_cell':
      return <DiaphragmCellVisual />;
    case 'solvay_flowsheet':
      return <SolvayProcessFlowsheetVisual />;
    case 'fertilizer_classification':
      return <FertilizerClassificationVisual />;
    case 'urea_plant':
      return <UreaPlantFlowsheetVisual />;
    default:
      return null;
  }
}
