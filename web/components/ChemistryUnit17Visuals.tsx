'use client';

import React, { useState } from 'react';
import {
  Factory,
  Flame,
  Droplets,
  Layers,
  ArrowRight,
  RotateCcw,
  Zap,
  Activity,
  Wind,
  CheckCircle2,
  AlertTriangle,
  Beaker,
  Thermometer
} from 'lucide-react';

/** 1. Haber Ammonia Process Interactive Flowsheet */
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
            Manufacture of Ammonia by Haber’s Process
          </h4>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          N2 + 3H2 ⇌ 2NH3 (ΔH = -92.4 kJ)
        </span>
      </div>

      {/* Flowsheet Canvas / Schematic */}
      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4 overflow-x-auto">
        <div className="min-w-[620px] flex flex-col gap-4">
          {/* Top Main Stream */}
          <div className="flex items-center justify-between gap-2">
            {/* Reactant Inflow */}
            <div className="flex flex-col gap-1.5 rounded-xl border border-sky-200 bg-sky-50 p-3 min-w-[110px] text-center shadow-2xs">
              <span className="text-[10px] font-bold uppercase text-sky-700">Inlet (X)</span>
              <div className="text-xs font-extrabold text-slate-900">N2 + 3H2</div>
              <span className="text-[9px] text-slate-500">1:3 Volume Ratio</span>
            </div>

            <ArrowRight className="h-4 w-4 text-sky-500 shrink-0" />

            {/* Compressor */}
            <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white p-3 min-w-[110px] text-center shadow-2xs">
              <span className="text-[10px] font-bold uppercase text-slate-500">Compressor</span>
              <div className="text-xs font-bold text-slate-900">200–900 atm</div>
              <span className="text-[9px] text-slate-500">20–90 MPa</span>
            </div>

            <ArrowRight className="h-4 w-4 text-sky-500 shrink-0" />

            {/* Catalyst Chamber */}
            <div className="flex flex-col gap-1.5 rounded-xl border border-amber-300 bg-amber-50 p-3 min-w-[130px] text-center shadow-2xs">
              <span className="text-[10px] font-bold uppercase text-amber-700">Catalyst Converter</span>
              <div className="text-xs font-extrabold text-amber-950">Fe + Al2O3 / K2O</div>
              <span className="text-[9px] text-amber-800 font-semibold">450–500 °C</span>
            </div>

            <ArrowRight className="h-4 w-4 text-sky-500 shrink-0" />

            {/* Condenser (Y) */}
            <div className="flex flex-col gap-1.5 rounded-xl border border-blue-300 bg-blue-50 p-3 min-w-[120px] text-center shadow-2xs">
              <span className="text-[10px] font-bold uppercase text-blue-700">Condenser (Y)</span>
              <div className="text-xs font-extrabold text-blue-950">Cooling Coil</div>
              <span className="text-[9px] text-blue-800 font-semibold">-33.3 °C (Liquefaction)</span>
            </div>

            <ArrowRight className="h-4 w-4 text-sky-500 shrink-0" />

            {/* Liquid NH3 Receiver (Z) */}
            <div className="flex flex-col gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 p-3 min-w-[110px] text-center shadow-2xs">
              <span className="text-[10px] font-bold uppercase text-emerald-700">Receiver (Z)</span>
              <div className="text-xs font-extrabold text-emerald-950">Liquid NH3</div>
              <span className="text-[9px] text-emerald-800 font-semibold">Pure Anhydrous</span>
            </div>
          </div>

          {/* Recirculation Loop Return Line */}
          <div className="flex items-center justify-between rounded-xl border border-dashed border-sky-300 bg-sky-100/40 p-2.5 px-4 text-xs">
            <span className="font-bold text-sky-900 flex items-center gap-1.5">
              <RotateCcw className="h-4 w-4 text-sky-700 animate-spin" style={{ animationDuration: '8s' }} />
              Recirculation Loop (Recycle Pump):
            </span>
            <span className="text-sky-800 font-semibold">
              Unreacted N2 &amp; H2 (80–85%) are continuously pumped back to compressor ➔ Overall yield &gt;98%
            </span>
          </div>
        </div>
      </div>

      {/* Textbook Question 2 Match Legend */}
      <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-700">
        <strong className="text-slate-900">Textbook MCQ 2 Diagram Key:</strong>{' '}
        <span className="font-mono text-sky-800 font-bold">X = Nitrogen gas (feed)</span>,{' '}
        <span className="font-mono text-blue-800 font-bold">Y = Condenser (cooling chamber)</span>,{' '}
        <span className="font-mono text-emerald-800 font-bold">Z = Liquid ammonia (product)</span>.
      </div>
    </div>
  );
}

/** 2. Ostwald Nitric Acid Flowsheet Visual */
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
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          3-Stage Catalytic Oxidation
        </span>
      </div>

      {/* 3 Sequential Towers */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Stage 1 */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">Stage 1: Converter</div>
          <h5 className="mt-1 text-sm font-bold text-slate-900">Catalytic Oxidation of NH3</h5>
          <div className="mt-2 text-xs font-mono text-amber-950 font-bold bg-white/70 p-1.5 rounded-lg border border-amber-100">
            4NH3 + 5O2 ➔ 4NO + 6H2O
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Pt-Rh wire gauze at 800 °C. Contact time: 0.001 s to prevent NO decomposition.
          </p>
        </div>

        {/* Stage 2 */}
        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-rose-800">Stage 2: Oxidation Tower</div>
          <h5 className="mt-1 text-sm font-bold text-slate-900">Oxidation to NO2</h5>
          <div className="mt-2 text-xs font-mono text-rose-950 font-bold bg-white/70 p-1.5 rounded-lg border border-rose-100">
            2NO + O2 ⇌ 2NO2 (Dense Brown)
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Exothermic reaction. Gas is cooled below 50 °C to push equilibrium towards NO2.
          </p>
        </div>

        {/* Stage 3 */}
        <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-800">Stage 3: Absorption Tower</div>
          <h5 className="mt-1 text-sm font-bold text-slate-900">Counter-Current Hydration</h5>
          <div className="mt-2 text-xs font-mono text-sky-950 font-bold bg-white/70 p-1.5 rounded-lg border border-sky-100">
            3NO2 + H2O ➔ 2HNO3 + NO ↑
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Tower packed with acid-proof quartz stones. Water trickles down yielding 68% HNO3.
          </p>
        </div>
      </div>
    </div>
  );
}

/** 3. Contact Sulphuric Acid Flowsheet Visual */
export function ContactProcessFlowsheetVisual() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Industrial Flowsheet · Section 17.1.3
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Manufacture of Sulphuric Acid by Contact Process
          </h4>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          V2O5 Catalyst at 450 °C
        </span>
      </div>

      {/* Sequential Unit Train */}
      <div className="mt-4 flex flex-col gap-3">
        {/* Purification Train */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            Gas Purification Train (Dust, Moisture &amp; Poison Removal):
          </span>
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
            <div className="rounded-lg bg-white p-2 border border-slate-200">
              <div className="font-bold text-slate-900">Dust Catcher</div>
              <div className="text-[10px] text-slate-500">Steam/precipitator</div>
            </div>
            <div className="rounded-lg bg-white p-2 border border-slate-200">
              <div className="font-bold text-slate-900">Scrubber</div>
              <div className="text-[10px] text-slate-500">Water wash</div>
            </div>
            <div className="rounded-lg bg-white p-2 border border-slate-200">
              <div className="font-bold text-slate-900">Drying Tower</div>
              <div className="text-[10px] text-slate-500">Conc. H2SO4 spray</div>
            </div>
            <div className="rounded-lg bg-white p-2 border border-slate-200">
              <div className="font-bold text-slate-900">Arsenic Purifier</div>
              <div className="text-[10px] text-slate-500">Fe(OH)3 absorbs As2O3</div>
            </div>
            <div className="rounded-lg bg-white p-2 border border-slate-200">
              <div className="font-bold text-slate-900">Testing Box</div>
              <div className="text-[10px] text-slate-500">Tyndall beam check</div>
            </div>
          </div>
        </div>

        {/* Reaction & Absorption */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5">
            <span className="text-xs font-bold text-amber-900 uppercase">Contact Chamber (V2O5)</span>
            <div className="mt-1 text-xs font-mono font-bold text-slate-900">2SO2 + O2 ⇌ 2SO3 (ΔH = -196.6 kJ)</div>
            <p className="mt-1.5 text-xs text-slate-600">
              450 °C, 1.5–2 atm. Porous V2O5 catalyst converts &gt;98% SO2 to SO3.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
            <span className="text-xs font-bold text-emerald-900 uppercase">Oleum Absorption &amp; Dilution</span>
            <div className="mt-1 text-xs font-mono font-bold text-slate-900">SO3 + H2SO4 ➔ H2S2O7 (Oleum)</div>
            <p className="mt-1.5 text-xs text-slate-600">
              Dissolving directly in water produces uncontainable acid fog. Oleum is diluted to 98% pure H2SO4.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 4. Solvay Process Flowsheet Visual with Interactive Highlight of A, B, C, D, E */
export function SolvayProcessFlowsheetVisual() {
  const [highlight, setHighlight] = useState<'A' | 'B' | 'C' | 'D' | 'E' | 'all'>('all');

  const components = {
    A: { name: 'Brine Inlet (NaCl)', desc: 'Saturated NaCl brine fed into top of ammonia absorber tower.' },
    B: { name: 'Brine Pump', desc: 'Pumps ammoniated brine to top of the carbonation tower.' },
    C: { name: 'Lime Kiln', desc: 'Calcines limestone (CaCO3 ➔ CaO + CO2). CO2 feeds carbonation tower; CaO goes to slaker.' },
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
        <span className="text-xs text-slate-500">Textbook Q10 Inspector</span>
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
          <div className="text-slate-600 mt-1">NaCl + NH4HCO3 ➔ NaHCO3 ↓ + NH4Cl</div>
          <div className="mt-2 font-bold text-slate-900">Unit E: Rotary Vacuum Filter</div>
          <div className="text-slate-600 mt-1">Filters out solid NaHCO3 for calcination to Na2CO3.</div>
        </div>

        {/* Lime Kiln & Recovery Tower */}
        <div className={`rounded-xl border p-3 transition-all ${highlight === 'C' || highlight === 'D' ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-300' : 'border-slate-200 bg-white'}`}>
          <div className="flex justify-between items-center">
            <span className="font-extrabold text-amber-800 uppercase text-[10px]">Kiln &amp; Recovery</span>
            <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-900">C &amp; D</span>
          </div>
          <div className="mt-2 font-bold text-slate-900">Unit C: Lime Kiln</div>
          <div className="text-slate-600 mt-1">CaCO3 ➔ CaO + CO2 (CO2 recycled to tower).</div>
          <div className="mt-2 font-bold text-slate-900">Unit D: Ammonia Recovery Tower</div>
          <div className="text-slate-600 mt-1">2NH4Cl + Ca(OH)2 ➔ CaCl2 + 2NH3 ↑ + 2H2O.</div>
        </div>
      </div>
    </div>
  );
}

/** 5. Master Visual Dispatcher for Unit 17 */
export function ChemistryUnit17Visual({ type }: { type: string }) {
  switch (type) {
    case 'haber_flowsheet':
      return <HaberProcessFlowsheetVisual />;
    case 'ostwald_flowsheet':
      return <OstwaldProcessFlowsheetVisual />;
    case 'contact_flowsheet':
      return <ContactProcessFlowsheetVisual />;
    case 'solvay_flowsheet':
      return <SolvayProcessFlowsheetVisual />;
    default:
      return null;
  }
}
