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
  Beaker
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
// 1. IUPAC NOMENCLATURE DECOMPOSITION INTERACTIVE VISUAL
// =========================================================================

export function IupacNomenclatureVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMolecule, setSelectedMolecule] = useState<number>(0);
  const [activeHighlight, setActiveHighlight] = useState<'all' | 'prefix' | 'root' | 'primary' | 'secondary'>('all');

  const molecules = [
    {
      name: '5-methylhex-3-en-2-ol',
      prefix: { text: '5-methyl-', desc: 'Substituent at C5: Methyl radical (-CH₃)', color: 'bg-amber-500 text-slate-950' },
      root: { text: 'hex', desc: 'Longest Continuous Chain: 6 Carbon atoms', color: 'bg-sky-500 text-slate-950' },
      primary: { text: '-3-en-', desc: 'Degree of Unsaturation: Double bond at C3-C4', color: 'bg-emerald-500 text-slate-950' },
      secondary: { text: '-2-ol', desc: 'Principal Functional Group: Alcohol (-OH) at C2', color: 'bg-purple-500 text-slate-950' },
      formula: 'CH₃-CH(OH)-CH=CH-CH(CH₃)-CH₃'
    },
    {
      name: '3-chloro-2-hydroxybutanoic acid',
      prefix: { text: '3-chloro-2-hydroxy-', desc: 'Subsidiary Groups: Chloro at C3, Hydroxy at C2', color: 'bg-amber-500 text-slate-950' },
      root: { text: 'butan', desc: 'Longest Chain: 4 Carbon atoms', color: 'bg-sky-500 text-slate-950' },
      primary: { text: '-e', desc: 'Saturation: All single C-C bonds (elided)', color: 'bg-emerald-500 text-slate-950' },
      secondary: { text: '-oic acid', desc: 'Principal Group: Highest priority Carboxylic Acid (-COOH) at C1', color: 'bg-purple-500 text-slate-950' },
      formula: 'CH₃-CH(Cl)-CH(OH)-COOH'
    },
    {
      name: 'buta-1,3-diene',
      prefix: { text: '—', desc: 'No external substituents on parent skeleton', color: 'bg-slate-700 text-slate-300' },
      root: { text: 'buta', desc: 'Parent Chain: 4 Carbons (with extra \'a\' for euphonic transition to consonant)', color: 'bg-sky-500 text-slate-950' },
      primary: { text: '-1,3-diene', desc: 'Two double bonds located at positions 1 and 3', color: 'bg-emerald-500 text-slate-950' },
      secondary: { text: '—', desc: 'Pure hydrocarbon (no secondary functional suffix)', color: 'bg-slate-700 text-slate-300' },
      formula: 'CH₂=CH-CH=CH₂'
    }
  ];

  const current = molecules[selectedMolecule];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-slate-200 bg-slate-950 p-4 sm:p-6 text-white shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Interactive Nomenclature Analyzer</span>
          <h4 className="text-lg font-bold text-slate-100">Deconstructing Systematic IUPAC Architecture</h4>
        </div>
        <div className="flex gap-2">
          {molecules.map((m, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedMolecule(idx)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                selectedMolecule === idx ? 'bg-amber-400 text-slate-950 shadow-sm' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Ex {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Molecule Breakdown Cards */}
      <div className="mt-5 flex flex-col items-center">
        <div className="mb-2 text-center">
          <span className="text-xs text-slate-400">Condensed Structural Formula:</span>
          <p className="font-mono text-base font-bold text-amber-300 sm:text-lg">{current.formula}</p>
        </div>

        {/* 4 Colored Blocks for IUPAC Name */}
        <div className="my-4 flex flex-wrap justify-center gap-2 font-mono text-sm sm:text-base font-bold">
          <span
            onClick={() => setActiveHighlight('prefix')}
            className={`cursor-pointer rounded-lg px-3 py-2 transition-transform hover:scale-105 ${current.prefix.color} ${activeHighlight === 'prefix' ? 'ring-2 ring-white' : ''}`}
          >
            {current.prefix.text}
          </span>
          <span
            onClick={() => setActiveHighlight('root')}
            className={`cursor-pointer rounded-lg px-3 py-2 transition-transform hover:scale-105 ${current.root.color} ${activeHighlight === 'root' ? 'ring-2 ring-white' : ''}`}
          >
            {current.root.text}
          </span>
          <span
            onClick={() => setActiveHighlight('primary')}
            className={`cursor-pointer rounded-lg px-3 py-2 transition-transform hover:scale-105 ${current.primary.color} ${activeHighlight === 'primary' ? 'ring-2 ring-white' : ''}`}
          >
            {current.primary.text}
          </span>
          <span
            onClick={() => setActiveHighlight('secondary')}
            className={`cursor-pointer rounded-lg px-3 py-2 transition-transform hover:scale-105 ${current.secondary.color} ${activeHighlight === 'secondary' ? 'ring-2 ring-white' : ''}`}
          >
            {current.secondary.text}
          </span>
        </div>

        {/* Explanatory Info Card */}
        <div className="mt-4 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/30 p-3">
            <span className="font-bold text-amber-400">1. Prefix (Substituents)</span>
            <p className="mt-1 text-slate-300">{current.prefix.desc}</p>
          </div>
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/30 p-3">
            <span className="font-bold text-sky-400">2. Word Root (Chain)</span>
            <p className="mt-1 text-slate-300">{current.root.desc}</p>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3">
            <span className="font-bold text-emerald-400">3. Primary Suffix (Bonds)</span>
            <p className="mt-1 text-slate-300">{current.primary.desc}</p>
          </div>
          <div className="rounded-xl border border-purple-500/30 bg-purple-950/30 p-3">
            <span className="font-bold text-purple-400">4. Secondary Suffix (Family)</span>
            <p className="mt-1 text-slate-300">{current.secondary.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 2. LASSAIGNE'S TEST QUALITATIVE ANALYSIS FLOWCHART VISUAL
// =========================================================================

export function LassaignesTestVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTest, setActiveTest] = useState<'prep' | 'nitrogen' | 'sulphur' | 'halogen'>('prep');

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-slate-200 bg-slate-950 p-4 sm:p-6 text-white shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Qualitative Analysis Simulator</span>
          <h4 className="text-lg font-bold text-slate-100">Lassaigne's Sodium Fusion Elemental Detection</h4>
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
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                activeTest === t.id ? 'bg-emerald-400 text-slate-950 shadow-md ring-2 ring-emerald-300' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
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
          <div className="w-full max-w-xl rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 mb-3">
              <Flame className="h-8 w-8 animate-pulse text-amber-400" />
            </div>
            <h5 className="font-bold text-slate-100 text-base">Stage 1: Sodium Fusion & Extraction Principle</h5>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 text-left">
              Organic compounds possess covalent bonds that do not ionize in aqueous solution. When strongly heated with metallic sodium in an ignition tube until red-hot and plunged into distilled water, the covalent bonds cleave, converting hetero-elements into water-soluble, highly ionizable sodium salts:
            </p>
            <div className="my-3 grid grid-cols-1 gap-2 sm:grid-cols-3 font-mono text-[11px] text-slate-200">
              <div className="rounded-lg bg-slate-800 p-2 border border-slate-700">Na + C + N → <strong>NaCN</strong> (aq)</div>
              <div className="rounded-lg bg-slate-800 p-2 border border-slate-700">2Na + S → <strong>Na₂S</strong> (aq)</div>
              <div className="rounded-lg bg-slate-800 p-2 border border-slate-700">Na + X → <strong>NaX</strong> (aq)</div>
            </div>
          </div>
        )}

        {activeTest === 'nitrogen' && (
          <div className="w-full max-w-xl rounded-xl border border-sky-800 bg-sky-950/30 p-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/20 text-blue-400 mb-3">
              <div className="h-10 w-10 rounded-full bg-blue-700 border-2 border-blue-400 shadow-md"></div>
            </div>
            <h5 className="font-bold text-sky-200 text-base">Prussian Blue Nitrogen Confirmatory Test</h5>
            <p className="mt-1 text-xs text-slate-300 text-left">
              Extract + FeSO₄ + NaOH (boil) → Na₄[Fe(CN)₆] + FeCl₃ + conc. HCl → <strong>Prussian Blue Precipitate</strong>
            </p>
            <div className="mt-3 rounded-lg bg-blue-900/40 p-2.5 text-xs text-blue-100 font-mono text-left border border-blue-700/50">
              3Na₄[Fe(CN)₆] + 4FeCl₃ → <strong>Fe₄[Fe(CN)₆]₃↓ (Ferric ferrocyanide, Prussian Blue)</strong> + 12NaCl
            </div>
            <p className="mt-2 text-[11px] text-slate-400 text-left">
              ★ <em>Conc. HCl dissolves excess Fe(OH)₂/Fe(OH)₃ which would otherwise produce a muddy green-yellow haze masking the blue pigment.</em>
            </p>
          </div>
        )}

        {activeTest === 'sulphur' && (
          <div className="w-full max-w-xl rounded-xl border border-purple-800 bg-purple-950/30 p-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/20 text-purple-400 mb-3">
              <div className="h-10 w-10 rounded-full bg-purple-700 border-2 border-purple-300 shadow-md"></div>
            </div>
            <h5 className="font-bold text-purple-200 text-base">Sodium Nitroprusside & Lead Acetate Tests for Sulphur</h5>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs">
              <div className="rounded-xl border border-purple-700/50 bg-slate-900 p-3">
                <span className="font-bold text-purple-300">1. Nitroprusside Test:</span>
                <p className="mt-1 text-slate-300">Na₂S + Na₂[Fe(CN)₅NO] → <strong>Na₄[Fe(CN)₅NOS]</strong></p>
                <span className="mt-2 inline-block rounded bg-purple-950 px-2 py-0.5 font-bold text-purple-300 border border-purple-500">
                  Brilliant Violet / Purple Coloration
                </span>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-900 p-3">
                <span className="font-bold text-slate-200">2. Lead Acetate Test:</span>
                <p className="mt-1 text-slate-300">Na₂S + (CH₃COO)₂Pb → <strong>PbS↓</strong> + 2CH₃COONa</p>
                <span className="mt-2 inline-block rounded bg-black px-2 py-0.5 font-bold text-white border border-slate-600">
                  Dense Black Precipitate
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTest === 'halogen' && (
          <div className="w-full max-w-xl rounded-xl border border-amber-800 bg-amber-950/30 p-4 text-center">
            <h5 className="font-bold text-amber-200 text-base">Silver Halide Precipitation Scheme (AgNO₃ + dil. HNO₃)</h5>
            <p className="mt-1 text-xs text-slate-300 text-left">
              ★ <em>Extract is boiled with dil. HNO₃ first to expel interfering HCN and H₂S gases which would otherwise form white AgCN or black Ag₂S precipitates.</em>
            </p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-left">
              <div className="rounded-xl border border-slate-300/40 bg-slate-900 p-3">
                <span className="font-bold text-white">Chlorine (Cl)</span>
                <p className="mt-1 font-mono text-[11px] text-slate-300">AgCl↓ Curdy White</p>
                <span className="mt-2 block text-[10px] text-emerald-400 font-semibold">Completely soluble in NH₄OH</span>
              </div>
              <div className="rounded-xl border border-amber-300/40 bg-slate-900 p-3">
                <span className="font-bold text-amber-200">Bromine (Br)</span>
                <p className="mt-1 font-mono text-[11px] text-amber-300">AgBr↓ Pale Yellow</p>
                <span className="mt-2 block text-[10px] text-amber-400 font-semibold">Sparingly soluble in NH₄OH</span>
              </div>
              <div className="rounded-xl border border-yellow-400/40 bg-slate-900 p-3">
                <span className="font-bold text-yellow-300">Iodine (I)</span>
                <p className="mt-1 font-mono text-[11px] text-yellow-300">AgI↓ Canary Yellow</p>
                <span className="mt-2 block text-[10px] text-rose-400 font-semibold">Insoluble in NH₄OH</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 3. ISOMERISM TAXONOMY & STEREOISOMERISM VISUAL
// =========================================================================

export function IsomerismClassificationVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeBranch, setActiveBranch] = useState<'cis-trans' | 'optical'>('cis-trans');

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-slate-200 bg-slate-950 p-4 sm:p-6 text-white shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-400">Stereoisomerism Simulator</span>
          <h4 className="text-lg font-bold text-slate-100">Geometrical (C=C) vs. Optical (Chiral Carbon) Isomerism</h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveBranch('cis-trans')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              activeBranch === 'cis-trans' ? 'bg-purple-400 text-slate-950 ring-2 ring-purple-300' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Geometrical (Cis/Trans)
          </button>
          <button
            type="button"
            onClick={() => setActiveBranch('optical')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              activeBranch === 'optical' ? 'bg-purple-400 text-slate-950 ring-2 ring-purple-300' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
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
              <div className="rounded-xl border border-purple-800 bg-purple-950/20 p-4 text-center">
                <span className="rounded bg-purple-900/60 px-2 py-0.5 text-xs font-bold text-purple-200">cis-But-2-ene</span>
                <div className="my-3 font-mono text-sm leading-tight text-slate-200">
                  CH₃ &nbsp;&nbsp;&nbsp;&nbsp; CH₃<br />
                  &nbsp; \\ &nbsp;&nbsp;&nbsp; /<br />
                  &nbsp;&nbsp; C = C<br />
                  &nbsp; / &nbsp;&nbsp;&nbsp; \\<br />
                  &nbsp;H &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; H
                </div>
                <p className="text-xs text-purple-300 font-semibold">Same groups on SAME side</p>
                <div className="mt-2 text-[11px] text-slate-400">
                  Dipole moment: μ = 0.33 D (Polar)<br />
                  Boiling point: 3.7 °C
                </div>
              </div>

              {/* Trans Isomer */}
              <div className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-center">
                <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-bold text-slate-300">trans-But-2-ene</span>
                <div className="my-3 font-mono text-sm leading-tight text-slate-200">
                  CH₃ &nbsp;&nbsp;&nbsp;&nbsp; H<br />
                  &nbsp; \\ &nbsp;&nbsp;&nbsp; /<br />
                  &nbsp;&nbsp; C = C<br />
                  &nbsp; / &nbsp;&nbsp;&nbsp; \\<br />
                  &nbsp;H &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; CH₃
                </div>
                <p className="text-xs text-emerald-400 font-semibold">Same groups on OPPOSITE sides</p>
                <div className="mt-2 text-[11px] text-slate-400">
                  Dipole moment: μ = 0 D (Non-polar)<br />
                  Melting point: -106 °C (Higher m.p.)
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              ★ <em>Restricted rotation: Pi-bond overlap prevents rotation without breaking the bond (~260 kJ/mol).</em>
            </p>
          </div>
        ) : (
          <div className="w-full max-w-xl">
            <div className="rounded-xl border border-indigo-800 bg-indigo-950/20 p-4 text-center">
              <span className="rounded bg-indigo-900/60 px-2 py-0.5 text-xs font-bold text-indigo-200">
                Lactic Acid (CH₃-C*H(OH)-COOH) Non-Superimposable Mirror Images
              </span>
              <div className="my-4 flex items-center justify-center gap-6 font-mono text-sm">
                <div className="rounded-lg bg-slate-900 p-3 border border-indigo-500/30">
                  <span className="text-xs font-bold text-indigo-400">(+)-Dextrorotatory</span>
                  <p className="mt-1 text-slate-200">COOH<br />|<br />H—C*—OH<br />|<br />CH₃</p>
                  <span className="text-[10px] text-slate-400">Rotates light Clockwise (+)</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="h-16 w-0.5 bg-dashed bg-slate-600 border-r-2 border-dashed border-amber-400"></div>
                  <span className="text-[10px] text-amber-300 mt-1">Mirror Plane</span>
                </div>
                <div className="rounded-lg bg-slate-900 p-3 border border-indigo-500/30">
                  <span className="text-xs font-bold text-indigo-400">(-)-Laevorotatory</span>
                  <p className="mt-1 text-slate-200">COOH<br />|<br />HO—C*—H<br />|<br />CH₃</p>
                  <span className="text-[10px] text-slate-400">Rotates light Anticlockwise (-)</span>
                </div>
              </div>
              <p className="text-xs text-slate-300">
                The central carbon is <strong>chiral</strong> because it is bonded to four distinct groups (-H, -OH, -CH₃, -COOH).
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 4. BOND FISSION & ELECTRONIC EFFECTS MASTER VISUAL
// =========================================================================

export function BondFissionMechanismVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fissionType, setFissionType] = useState<'homolytic' | 'heterolytic'>('homolytic');

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-slate-200 bg-slate-950 p-4 sm:p-6 text-white shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-rose-400">Reaction Mechanism Engine</span>
          <h4 className="text-lg font-bold text-slate-100">Homolytic vs. Heterolytic Covalent Bond Fission</h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFissionType('homolytic')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              fissionType === 'homolytic' ? 'bg-rose-400 text-slate-950 ring-2 ring-rose-300' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Homolytic (Free Radicals)
          </button>
          <button
            type="button"
            onClick={() => setFissionType('heterolytic')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              fissionType === 'heterolytic' ? 'bg-rose-400 text-slate-950 ring-2 ring-rose-300' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Heterolytic (Ions)
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center">
        {fissionType === 'homolytic' ? (
          <div className="w-full max-w-xl rounded-xl border border-rose-800/40 bg-rose-950/20 p-4 text-center">
            <span className="rounded bg-rose-900/60 px-2.5 py-0.5 text-xs font-bold text-rose-300">
              Symmetrical Cleavage: Fishhook Arrow (⇀) Notation
            </span>
            <div className="my-4 font-mono text-base text-slate-100">
              A ╌╌╌╌ B &nbsp;&nbsp;
              <span className="text-amber-400">──( UV Light / Δ )──&gt;</span>
              &nbsp;&nbsp; A• + B• &nbsp; (Free Radicals)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left">
              <div className="rounded-lg bg-slate-900 p-3 border border-slate-800">
                <span className="font-bold text-rose-400">Chlorine Cleavage:</span>
                <p className="mt-1 font-mono text-slate-300">Cl : Cl ──(hν)──&gt; 2 Cl•</p>
                <span className="text-[11px] text-slate-400">Each atom keeps 1 bonding electron</span>
              </div>
              <div className="rounded-lg bg-slate-900 p-3 border border-slate-800">
                <span className="font-bold text-rose-400">Radical Geometry:</span>
                <p className="mt-1 text-slate-300">Carbon radical (•CH₃) is <strong>sp² hybridized</strong>, trigonal planar with unpaired electron in 2p orbital.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-xl rounded-xl border border-sky-800/40 bg-sky-950/20 p-4 text-center">
            <span className="rounded bg-sky-900/60 px-2.5 py-0.5 text-xs font-bold text-sky-300">
              Unsymmetrical Cleavage: Curved Arrow (↷) Notation
            </span>
            <div className="my-4 font-mono text-base text-slate-100">
              CH₃-CH₂ ↷ Cl &nbsp;&nbsp;
              <span className="text-sky-400">──( Polar Medium )──&gt;</span>
              &nbsp;&nbsp; CH₃-CH₂⁺ + :Cl⁻
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left">
              <div className="rounded-lg bg-slate-900 p-3 border border-slate-800">
                <span className="font-bold text-sky-400">Carbocation (CH₃-CH₂⁺):</span>
                <p className="mt-1 text-slate-300">Positively charged, 6 valence electrons, <strong>sp² planar</strong> (Stability: 3° &gt; 2° &gt; 1° &gt; CH₃⁺).</p>
              </div>
              <div className="rounded-lg bg-slate-900 p-3 border border-slate-800">
                <span className="font-bold text-amber-400">Chloride Anion (:Cl⁻):</span>
                <p className="mt-1 text-slate-300">Takes both bonding electrons, completing stable octet.</p>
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
