'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Layers,
  ChevronRight,
  Flame,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Info,
  Atom,
  Eye,
  Beaker,
  Check
} from 'lucide-react';

function useViewportAutoplay(ref: React.RefObject<HTMLDivElement | null>, onTrigger: () => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let triggered = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered) {
            triggered = true;
            onTrigger();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, onTrigger]);
}

// =========================================================================
// 1. IUPAC NOMENCLATURE DECOMPOSITION INTERACTIVE VISUAL (BRIGHT & COLORFUL)
// =========================================================================

export function IupacNomenclatureVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMolecule, setSelectedMolecule] = useState<number>(0);
  const [activeHighlight, setActiveHighlight] = useState<'all' | 'prefix' | 'root' | 'primary' | 'secondary'>('all');

  const molecules = [
    {
      name: '5-methylhex-3-en-2-ol',
      prefix: { text: '5-methyl-', desc: 'Substituent at C5: Methyl radical (-CH₃)', color: 'bg-amber-100 text-amber-900 border-amber-300 ring-amber-400' },
      root: { text: 'hex', desc: 'Longest Continuous Chain: 6 Carbon atoms', color: 'bg-sky-100 text-sky-900 border-sky-300 ring-sky-400' },
      primary: { text: '-3-en-', desc: 'Degree of Unsaturation: Double bond at C3–C4', color: 'bg-emerald-100 text-emerald-900 border-emerald-300 ring-emerald-400' },
      secondary: { text: '-2-ol', desc: 'Principal Functional Group: Alcohol (-OH) at C2', color: 'bg-rose-100 text-rose-900 border-rose-300 ring-rose-400' },
      formula: 'CH₃–CH(OH)–CH=CH–CH(CH₃)–CH₃',
      summary: 'Numbering starts from the right-hand C2 to give the principal -OH functional group the lowest locant 2.'
    },
    {
      name: '3-chloro-2-hydroxybutanoic acid',
      prefix: { text: '3-chloro-2-hydroxy-', desc: 'Subsidiary Groups: Chloro at C3, Hydroxy at C2', color: 'bg-amber-100 text-amber-900 border-amber-300 ring-amber-400' },
      root: { text: 'butan', desc: 'Longest Chain: 4 Carbon atoms', color: 'bg-sky-100 text-sky-900 border-sky-300 ring-sky-400' },
      primary: { text: '-e', desc: 'Saturation: All single C–C bonds (terminal "e" elided before "o")', color: 'bg-emerald-100 text-emerald-900 border-emerald-300 ring-emerald-400' },
      secondary: { text: '-oic acid', desc: 'Principal Group: Carboxylic Acid (-COOH) at C1', color: 'bg-rose-100 text-rose-900 border-rose-300 ring-rose-400' },
      formula: 'CH₃–CH(Cl)–CH(OH)–COOH',
      summary: 'Principal group -COOH defines C1. Chloro and hydroxy are cited in strict alphabetical order.'
    },
    {
      name: 'buta-1,3-diene',
      prefix: { text: '—', desc: 'No external substituents on parent skeleton', color: 'bg-slate-100 text-slate-500 border-slate-200 ring-slate-300' },
      root: { text: 'buta', desc: 'Parent Chain: 4 Carbons (with extra "a" before consonant "d")', color: 'bg-sky-100 text-sky-900 border-sky-300 ring-sky-400' },
      primary: { text: '-1,3-diene', desc: 'Two conjugated double bonds at positions 1 and 3', color: 'bg-emerald-100 text-emerald-900 border-emerald-300 ring-emerald-400' },
      secondary: { text: '—', desc: 'Pure hydrocarbon (no secondary functional suffix)', color: 'bg-slate-100 text-slate-500 border-slate-200 ring-slate-300' },
      formula: 'CH₂=CH–CH=CH₂',
      summary: 'Euphonic letter "a" is added to the word root because the primary suffix begins with consonant "d".'
    }
  ];

  const current = molecules[selectedMolecule];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-teal-200/90 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 border border-teal-200">
            <Sparkles className="h-3 w-3 text-teal-600" />
            Interactive Nomenclature Deconstructor
          </span>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Deconstructing Systematic IUPAC Architecture</h4>
        </div>
        <div className="flex gap-1.5 sm:gap-2">
          {molecules.map((m, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSelectedMolecule(idx);
                setActiveHighlight('all');
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
                selectedMolecule === idx
                  ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-teal-900'
              }`}
            >
              Ex {idx + 1}: {m.name.split('-')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main interactive area */}
      <div className="mt-5 flex flex-col items-center">
        <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 px-4 py-2 text-center">
          <span className="text-xs font-semibold text-amber-800">Condensed Structural Formula:</span>
          <p className="font-mono text-base font-bold text-slate-900 sm:text-lg">{current.formula}</p>
        </div>

        {/* 4 Colored Blocks for IUPAC Name */}
        <div className="my-5 flex flex-wrap justify-center gap-2 font-mono text-sm sm:text-base font-bold">
          <button
            type="button"
            onClick={() => setActiveHighlight('prefix')}
            className={`cursor-pointer rounded-xl border px-3.5 py-2.5 transition-all shadow-xs hover:scale-105 ${current.prefix.color} ${
              activeHighlight === 'prefix' ? 'ring-2 shadow-md scale-105' : ''
            }`}
          >
            <span className="block text-[10px] font-sans font-bold uppercase tracking-wider text-amber-700">Prefix</span>
            {current.prefix.text}
          </button>
          <button
            type="button"
            onClick={() => setActiveHighlight('root')}
            className={`cursor-pointer rounded-xl border px-3.5 py-2.5 transition-all shadow-xs hover:scale-105 ${current.root.color} ${
              activeHighlight === 'root' ? 'ring-2 shadow-md scale-105' : ''
            }`}
          >
            <span className="block text-[10px] font-sans font-bold uppercase tracking-wider text-sky-700">Word Root</span>
            {current.root.text}
          </button>
          <button
            type="button"
            onClick={() => setActiveHighlight('primary')}
            className={`cursor-pointer rounded-xl border px-3.5 py-2.5 transition-all shadow-xs hover:scale-105 ${current.primary.color} ${
              activeHighlight === 'primary' ? 'ring-2 shadow-md scale-105' : ''
            }`}
          >
            <span className="block text-[10px] font-sans font-bold uppercase tracking-wider text-emerald-700">Primary Suffix</span>
            {current.primary.text}
          </button>
          <button
            type="button"
            onClick={() => setActiveHighlight('secondary')}
            className={`cursor-pointer rounded-xl border px-3.5 py-2.5 transition-all shadow-xs hover:scale-105 ${current.secondary.color} ${
              activeHighlight === 'secondary' ? 'ring-2 shadow-md scale-105' : ''
            }`}
          >
            <span className="block text-[10px] font-sans font-bold uppercase tracking-wider text-rose-700">Secondary Suffix</span>
            {current.secondary.text}
          </button>
        </div>

        {/* Explanatory Info Card */}
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="rounded-xl border border-amber-200 bg-white p-3 shadow-xs">
            <span className="font-bold text-amber-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
              1. Prefix (Substituents)
            </span>
            <p className="mt-1.5 text-slate-600 leading-relaxed">{current.prefix.desc}</p>
          </div>
          <div className="rounded-xl border border-sky-200 bg-white p-3 shadow-xs">
            <span className="font-bold text-sky-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-sky-500"></span>
              2. Word Root (Chain Length)
            </span>
            <p className="mt-1.5 text-slate-600 leading-relaxed">{current.root.desc}</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-white p-3 shadow-xs">
            <span className="font-bold text-emerald-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              3. Primary Suffix (Saturation)
            </span>
            <p className="mt-1.5 text-slate-600 leading-relaxed">{current.primary.desc}</p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-white p-3 shadow-xs">
            <span className="font-bold text-rose-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-500"></span>
              4. Secondary Suffix (Function)
            </span>
            <p className="mt-1.5 text-slate-600 leading-relaxed">{current.secondary.desc}</p>
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-slate-500">
          💡 <strong>Naming Insight:</strong> {current.summary}
        </p>
      </div>
    </div>
  );
}

// =========================================================================
// 2. LASSAIGNE'S TEST QUALITATIVE ANALYSIS FLOWCHART (BRIGHT & COLORFUL)
// =========================================================================

export function LassaignesTestVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTest, setActiveTest] = useState<'prep' | 'nitrogen' | 'sulphur' | 'halogen'>('prep');

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-teal-200/90 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 border border-teal-200">
            <Beaker className="h-3 w-3 text-teal-600" />
            Qualitative Analysis Simulator
          </span>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Lassaigne&apos;s Sodium Fusion Elemental Detection</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {(
            [
              { id: 'prep', label: '1. Fusion Extract' },
              { id: 'nitrogen', label: '2. Nitrogen (N)' },
              { id: 'sulphur', label: '3. Sulphur (S)' },
              { id: 'halogen', label: '4. Halogens (X)' }
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTest(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
                activeTest === t.id
                  ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-teal-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Visual Stage Screen */}
      <div className="mt-5 flex flex-col items-center">
        {activeTest === 'prep' && (
          <div className="w-full max-w-xl rounded-2xl border border-amber-200 bg-white p-5 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 mb-3 border border-amber-200">
              <Flame className="h-7 w-7 text-amber-600 animate-bounce" />
            </div>
            <h5 className="font-bold text-slate-900 text-base">Stage 1: Sodium Fusion & Extraction Principle</h5>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 text-left">
              Hetero-elements (N, S, X) are bonded by <strong>covalent bonds</strong> that do not ionize in water. Heating with metallic sodium in an ignition tube until red-hot breaks these covalent bonds, forming water-soluble, highly ionizable ionic sodium salts:
            </p>
            <div className="my-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 font-mono text-xs text-slate-800">
              <div className="rounded-xl bg-sky-50 p-2.5 border border-sky-200 shadow-xs">
                <span className="block text-[10px] font-sans font-bold text-sky-800">Nitrogen</span>
                Na + C + N → <strong>NaCN</strong>
              </div>
              <div className="rounded-xl bg-purple-50 p-2.5 border border-purple-200 shadow-xs">
                <span className="block text-[10px] font-sans font-bold text-purple-800">Sulphur</span>
                2Na + S → <strong>Na₂S</strong>
              </div>
              <div className="rounded-xl bg-emerald-50 p-2.5 border border-emerald-200 shadow-xs">
                <span className="block text-[10px] font-sans font-bold text-emerald-800">Halogens</span>
                Na + X → <strong>NaX</strong>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 text-left italic">
              When plunged into distilled water, the red-hot tube shatters, leaching the ionic salts into solution to form Lassaigne&apos;s Filtrate.
            </p>
          </div>
        )}

        {activeTest === 'nitrogen' && (
          <div className="w-full max-w-xl rounded-2xl border border-sky-200 bg-white p-5 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 mb-3 border border-blue-200">
              <div className="h-7 w-7 rounded-full bg-blue-700 border-2 border-white shadow-sm"></div>
            </div>
            <h5 className="font-bold text-slate-900 text-base">Prussian Blue Nitrogen Confirmatory Test</h5>
            <p className="mt-1 text-xs text-slate-600 text-left">
              Extract + FeSO₄ + NaOH (boiled & cooled) + FeCl₃ + conc. HCl → <strong>Prussian Blue Precipitate</strong>
            </p>
            <div className="mt-3 rounded-xl bg-blue-50 p-3 text-xs text-blue-950 font-mono text-left border border-blue-200">
              3Na₄[Fe(CN)₆] + 4FeCl₃ → <strong>Fe₄[Fe(CN)₆]₃↓ (Ferric ferrocyanide, Prussian Blue)</strong> + 12NaCl
            </div>
            <div className="mt-3 rounded-xl bg-amber-50 p-2.5 text-[11px] text-amber-900 text-left border border-amber-200">
              ★ <strong>Function of conc. HCl:</strong> Dissolves green Fe(OH)₂ which would otherwise obscure the distinctive Prussian blue precipitate.
            </div>
          </div>
        )}

        {activeTest === 'sulphur' && (
          <div className="w-full max-w-xl rounded-2xl border border-purple-200 bg-white p-5 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-700 mb-3 border border-purple-200">
              <div className="h-7 w-7 rounded-full bg-purple-700 border-2 border-white shadow-sm"></div>
            </div>
            <h5 className="font-bold text-slate-900 text-base">Two Confirmatory Tests for Sulphur</h5>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs">
              <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-3.5 shadow-xs">
                <span className="font-bold text-purple-900">1. Nitroprusside Test:</span>
                <p className="mt-1 font-mono text-[11px] text-purple-950">Na₂S + Na₂[Fe(CN)₅NO] → <strong>Na₄[Fe(CN)₅NOS]</strong></p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-purple-200 px-2 py-0.5 font-bold text-purple-900 text-[11px]">
                  <span className="h-2 w-2 rounded-full bg-purple-600"></span>
                  Brilliant Violet Coloration
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 shadow-xs">
                <span className="font-bold text-slate-900">2. Lead Acetate Test:</span>
                <p className="mt-1 font-mono text-[11px] text-slate-900">Na₂S + (CH₃COO)₂Pb → <strong>PbS↓</strong> + 2CH₃COONa</p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-0.5 font-bold text-white text-[11px]">
                  <span className="h-2 w-2 rounded-full bg-white"></span>
                  Dense Black Precipitate
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTest === 'halogen' && (
          <div className="w-full max-w-xl rounded-2xl border border-emerald-200 bg-white p-5 text-center shadow-sm">
            <h5 className="font-bold text-slate-900 text-base">Silver Halide Precipitation Scheme (AgNO₃ + dil. HNO₃)</h5>
            <p className="mt-1 text-xs text-slate-600 text-left">
              ★ <strong>Boiling with dil. HNO₃:</strong> Mandatory first step to expel interfering cyanide (HCN↑) and sulphide (H₂S↑) gases.
            </p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-left">
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-3 shadow-xs">
                <span className="font-bold text-slate-900">Chlorine (Cl)</span>
                <p className="mt-1 font-mono text-[11px] text-slate-700 font-semibold">AgCl↓ Curdy White</p>
                <span className="mt-2 block text-[10px] text-emerald-700 font-bold bg-emerald-100 rounded px-1.5 py-0.5">Completely soluble in NH₄OH</span>
              </div>
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 shadow-xs">
                <span className="font-bold text-amber-900">Bromine (Br)</span>
                <p className="mt-1 font-mono text-[11px] text-amber-800 font-semibold">AgBr↓ Pale Yellow</p>
                <span className="mt-2 block text-[10px] text-amber-800 font-bold bg-amber-100 rounded px-1.5 py-0.5">Sparingly soluble in NH₄OH</span>
              </div>
              <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-3 shadow-xs">
                <span className="font-bold text-yellow-900">Iodine (I)</span>
                <p className="mt-1 font-mono text-[11px] text-yellow-800 font-semibold">AgI↓ Canary Yellow</p>
                <span className="mt-2 block text-[10px] text-rose-700 font-bold bg-rose-100 rounded px-1.5 py-0.5">Insoluble in NH₄OH</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 3. ISOMERISM TAXONOMY & STEREOISOMERISM VISUAL (BRIGHT & COLORFUL)
// =========================================================================

export function IsomerismClassificationVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeBranch, setActiveBranch] = useState<'cis-trans' | 'optical'>('cis-trans');

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-teal-200/90 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 border border-teal-200">
            <Atom className="h-3 w-3 text-teal-600" />
            Stereoisomerism Simulator
          </span>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Geometrical (C=C) vs. Optical (Chiral Carbon) Isomerism</h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveBranch('cis-trans')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
              activeBranch === 'cis-trans'
                ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-teal-900'
            }`}
          >
            Geometrical (Cis/Trans)
          </button>
          <button
            type="button"
            onClick={() => setActiveBranch('optical')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
              activeBranch === 'optical'
                ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-teal-900'
            }`}
          >
            Optical (Enantiomers)
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center">
        {activeBranch === 'cis-trans' ? (
          <div className="w-full max-w-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Cis Isomer */}
              <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 text-center shadow-xs">
                <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800 border border-rose-200">cis-But-2-ene</span>
                <div className="my-4 font-mono text-sm leading-tight text-slate-800 font-bold">
                  <span className="text-rose-600">CH₃</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <span className="text-rose-600">CH₃</span><br />
                  &nbsp; \ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; /<br />
                  &nbsp;&nbsp; C = C<br />
                  &nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \<br />
                  <span className="text-slate-500">H</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <span className="text-slate-500">H</span>
                </div>
                <p className="text-xs text-rose-700 font-bold">Same groups on SAME side</p>
                <div className="mt-2 rounded-xl bg-white p-2 text-[11px] text-slate-600 border border-rose-100 shadow-2xs">
                  Dipole moment: <strong>μ = 0.33 D</strong> (Polar)<br />
                  Boiling point: <strong>3.7 °C</strong>
                </div>
              </div>

              {/* Trans Isomer */}
              <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-4 text-center shadow-xs">
                <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800 border border-teal-200">trans-But-2-ene</span>
                <div className="my-4 font-mono text-sm leading-tight text-slate-800 font-bold">
                  <span className="text-teal-600">CH₃</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <span className="text-slate-500">H</span><br />
                  &nbsp; \ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; /<br />
                  &nbsp;&nbsp; C = C<br />
                  &nbsp; / &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \<br />
                  <span className="text-slate-500">H</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <span className="text-teal-600">CH₃</span>
                </div>
                <p className="text-xs text-teal-700 font-bold">Same groups on OPPOSITE sides</p>
                <div className="mt-2 rounded-xl bg-white p-2 text-[11px] text-slate-600 border border-teal-100 shadow-2xs">
                  Dipole moment: <strong>μ = 0 D</strong> (Non-polar)<br />
                  Melting point: <strong>-106 °C</strong> (Higher m.p.)
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">
              🔒 <strong>Restricted rotation:</strong> Sideways π-bond overlap prevents rotation around the C=C double bond without breaking the bond (~260 kJ/mol).
            </p>
          </div>
        ) : (
          <div className="w-full max-w-xl">
            <div className="rounded-2xl border border-amber-200 bg-white p-5 text-center shadow-sm">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 border border-amber-200">
                Lactic Acid [CH₃–C*H(OH)–COOH] Non-Superimposable Mirror Images
              </span>
              <div className="my-4 flex items-center justify-center gap-6 font-mono text-sm">
                <div className="rounded-xl bg-amber-50/60 p-3.5 border border-amber-200 shadow-xs">
                  <span className="text-xs font-bold text-amber-800 block mb-1">(+)-Dextrorotatory</span>
                  <p className="text-slate-800 font-bold leading-snug">
                    COOH<br />|<br />H—<span className="text-rose-600">C*</span>—OH<br />|<br />CH₃
                  </p>
                  <span className="text-[10px] text-amber-700 font-semibold mt-1 block">Rotates light Clockwise (+)</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-20 w-0.5 border-r-2 border-dashed border-teal-400"></div>
                  <span className="text-[10px] font-bold text-teal-700 mt-1 uppercase tracking-wider">Mirror Plane</span>
                </div>
                <div className="rounded-xl bg-teal-50/60 p-3.5 border border-teal-200 shadow-xs">
                  <span className="text-xs font-bold text-teal-800 block mb-1">(-)-Laevorotatory</span>
                  <p className="text-slate-800 font-bold leading-snug">
                    COOH<br />|<br />HO—<span className="text-rose-600">C*</span>—H<br />|<br />CH₃
                  </p>
                  <span className="text-[10px] text-teal-700 font-semibold mt-1 block">Rotates light Anticlockwise (-)</span>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                The central carbon (C*) is <strong>chiral (asymmetric)</strong> because it is bonded to four completely different groups (–H, –OH, –CH₃, –COOH).
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 4. BOND FISSION & ELECTRONIC EFFECTS MASTER VISUAL (BRIGHT & COLORFUL)
// =========================================================================

export function BondFissionMechanismVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fissionType, setFissionType] = useState<'homolytic' | 'heterolytic'>('homolytic');

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-teal-200/90 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 border border-teal-200">
            <Zap className="h-3 w-3 text-teal-600" />
            Reaction Mechanism Engine
          </span>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Homolytic vs. Heterolytic Covalent Bond Fission</h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFissionType('homolytic')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
              fissionType === 'homolytic'
                ? 'bg-rose-500 text-white shadow-sm ring-2 ring-rose-200'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-rose-50 hover:text-rose-900'
            }`}
          >
            Homolytic (Free Radicals)
          </button>
          <button
            type="button"
            onClick={() => setFissionType('heterolytic')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
              fissionType === 'heterolytic'
                ? 'bg-sky-600 text-white shadow-sm ring-2 ring-sky-200'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-sky-50 hover:text-sky-900'
            }`}
          >
            Heterolytic (Carbocation & Anion)
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center">
        {fissionType === 'homolytic' ? (
          <div className="w-full max-w-xl rounded-2xl border border-rose-200 bg-white p-5 text-center shadow-sm">
            <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800 border border-rose-200">
              Symmetrical Cleavage: Fishhook Arrow (⇀) Notation
            </span>
            <div className="my-4 font-mono text-base text-slate-900 font-bold bg-rose-50/50 py-3 rounded-xl border border-rose-100">
              A ╌╌╌╌ B &nbsp;&nbsp;
              <span className="text-amber-700">──( UV Light / Δ )──&gt;</span>
              &nbsp;&nbsp; A• + B• &nbsp; <span className="text-rose-700">(Free Radicals)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left">
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 shadow-xs">
                <span className="font-bold text-rose-700">Chlorine Cleavage:</span>
                <p className="mt-1 font-mono text-slate-800 font-semibold">Cl : Cl ──(hν)──&gt; 2 Cl•</p>
                <span className="text-[11px] text-slate-500 mt-1 block">Each fragment retains 1 bonding electron.</span>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 shadow-xs">
                <span className="font-bold text-rose-700">Radical Geometry:</span>
                <p className="mt-1 text-slate-700">Carbon radical (•CH₃) is <strong>sp² hybridized</strong>, trigonal planar with odd electron in 2p orbital.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-xl rounded-2xl border border-sky-200 bg-white p-5 text-center shadow-sm">
            <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 border border-sky-200">
              Unsymmetrical Cleavage: Curved Arrow (↷) Notation
            </span>
            <div className="my-4 font-mono text-base text-slate-900 font-bold bg-sky-50/50 py-3 rounded-xl border border-sky-100">
              CH₃–CH₂ ↷ Cl &nbsp;&nbsp;
              <span className="text-sky-700">──( Polar Medium )──&gt;</span>
              &nbsp;&nbsp; CH₃–CH₂⁺ + :Cl⁻
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left">
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 shadow-xs">
                <span className="font-bold text-sky-700">Carbocation (CH₃–CH₂⁺):</span>
                <p className="mt-1 text-slate-700">Positively charged, 6 valence electrons, <strong>sp² planar</strong> (Stability: 3° &gt; 2° &gt; 1° &gt; CH₃⁺).</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 shadow-xs">
                <span className="font-bold text-amber-700">Chloride Anion (:Cl⁻):</span>
                <p className="mt-1 text-slate-700">Takes both bonding electrons, completing a stable, hydrated octet.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 5. MASTER DISPATCHER COMPONENT
// =========================================================================

export type Unit13VisualType =
  | 'iupac-nomenclature'
  | 'lassaigne-test'
  | 'isomerism-taxonomy'
  | 'bond-fission';

export function ChemistryUnit13Visual({ type }: { type: Unit13VisualType }) {
  switch (type) {
    case 'iupac-nomenclature':
      return <IupacNomenclatureVisual />;
    case 'lassaigne-test':
      return <LassaignesTestVisual />;
    case 'isomerism-taxonomy':
      return <IsomerismClassificationVisual />;
    case 'bond-fission':
      return <BondFissionMechanismVisual />;
    default:
      return null;
  }
}
