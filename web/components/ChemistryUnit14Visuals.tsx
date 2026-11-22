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
  ShieldAlert,
  TestTube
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
// 1. ORBITAL STRUCTURE & BONDING INSPECTOR (BRIGHT & COLORFUL)
// =========================================================================

export function OrbitalBondingInspector() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMolecule, setSelectedMolecule] = useState<'methane' | 'ethene' | 'ethyne'>('methane');

  const moleculeData = {
    methane: {
      name: 'Methane (CH₄)',
      formula: 'CH₄',
      hybridization: 'sp³ Hybridized',
      geometry: 'Regular Tetrahedral',
      bondAngle: "109.5° (109° 28')",
      cBondLength: 'C–H: 1.09 Å (109 pm)',
      bonds: '4 σ-bonds (sp³–1s axial overlap), 0 π-bonds',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
      description: 'Carbon promotes a 2s electron to 2p and hybridizes into four equivalent sp³ orbitals pointing toward tetrahedral corners.'
    },
    ethene: {
      name: 'Ethene (CH₂=CH₂)',
      formula: 'C₂H₄',
      hybridization: 'sp² Hybridized',
      geometry: 'Trigonal Planar',
      bondAngle: '120° in molecular plane',
      cBondLength: 'C=C: 1.34 Å (134 pm), C–H: 1.08 Å',
      bonds: '1 σ-bond (sp²–sp²) + 1 π-bond (lateral 2p_z–2p_z), 4 C–H σ-bonds',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      description: 'Each carbon forms 3 coplanar sp² σ-bonds at 120°. The unhybridized parallel 2p_z orbitals overlap sideways above and below the nodal plane.'
    },
    ethyne: {
      name: 'Ethyne (CH≡CH)',
      formula: 'C₂H₂',
      hybridization: 'sp Hybridized',
      geometry: 'Linear Cylinder',
      bondAngle: '180° colinear axis',
      cBondLength: 'C≡C: 1.20 Å (120 pm), C–H: 1.06 Å',
      bonds: '1 σ-bond (sp–sp) + 2 mutually perpendicular π-bonds (2p_y, 2p_z)',
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
      description: 'Colinear sp hybrid orbitals enclose 180°. Two unhybridized pairs of 2p orbitals form a cylindrical sheath of π-electron density.'
    }
  };

  const current = moleculeData[selectedMolecule];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-teal-200/90 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 border border-teal-200">
            <Atom className="h-3 w-3 text-teal-600" />
            Orbital & Geometry Inspector
          </span>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Hydrocarbon Orbital Hybridization & Bonding Architecture</h4>
        </div>
        <div className="flex gap-1.5 sm:gap-2">
          {(
            [
              { id: 'methane', label: '1. Methane (sp³)' },
              { id: 'ethene', label: '2. Ethene (sp²)' },
              { id: 'ethyne', label: '3. Ethyne (sp)' }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedMolecule(item.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
                selectedMolecule === item.id
                  ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-teal-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center">
        {/* Molecule Diagram Card */}
        <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-2.5">
            <span className={`rounded-full px-3 py-0.5 text-xs font-bold border ${current.badgeColor}`}>
              {current.hybridization}
            </span>
            <span className="font-mono text-sm font-bold text-slate-700">{current.formula}</span>
          </div>

          {/* SVG Diagram Canvas */}
          <div className="my-4 flex justify-center py-2">
            {selectedMolecule === 'methane' && (
              <svg width="240" height="180" viewBox="0 0 240 180" className="overflow-visible">
                {/* Central Carbon */}
                <circle cx="120" cy="90" r="22" fill="#334155" stroke="#0f172a" strokeWidth="2" />
                <text x="120" y="95" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="13">C (sp³)</text>
                
                {/* 4 Hydrogens & Bonds */}
                {/* Top H */}
                <line x1="120" y1="68" x2="120" y2="30" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
                <circle cx="120" cy="22" r="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                <text x="120" y="26" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="11">H</text>

                {/* Bottom Left H (Wedge) */}
                <polygon points="110,105 56,145 64,155" fill="#f59e0b" />
                <circle cx="56" cy="150" r="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
                <text x="56" y="154" textAnchor="middle" fill="#b45309" fontWeight="bold" fontSize="11">H</text>

                {/* Bottom Right H (Dash) */}
                <line x1="130" y1="105" x2="184" y2="150" stroke="#94a3b8" strokeWidth="4" strokeDasharray="4 3" strokeLinecap="round" />
                <circle cx="184" cy="150" r="14" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" />
                <text x="184" y="154" textAnchor="middle" fill="#475569" fontWeight="bold" fontSize="11">H</text>

                {/* Left H */}
                <line x1="98" y1="90" x2="45" y2="80" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
                <circle cx="35" cy="80" r="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                <text x="35" y="84" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="11">H</text>

                {/* Bond Angle Badge */}
                <rect x="135" y="65" width="55" height="20" rx="6" fill="#fef9c3" stroke="#eab308" strokeWidth="1" />
                <text x="162" y="79" textAnchor="middle" fill="#854d0e" fontWeight="bold" fontSize="10">109.5°</text>
              </svg>
            )}

            {selectedMolecule === 'ethene' && (
              <svg width="260" height="180" viewBox="0 0 260 180" className="overflow-visible">
                {/* Two Carbons */}
                <circle cx="95" cy="90" r="20" fill="#334155" stroke="#0f172a" strokeWidth="2" />
                <text x="95" y="95" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="11">C1</text>
                
                <circle cx="165" cy="90" r="20" fill="#334155" stroke="#0f172a" strokeWidth="2" />
                <text x="165" y="95" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="11">C2</text>

                {/* Sigma Bond */}
                <line x1="115" y1="90" x2="145" y2="90" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" />
                <text x="130" y="86" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="9">σ (sp²-sp²)</text>

                {/* Pi Bond Clouds */}
                <path d="M 95 65 Q 130 38 165 65" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="4 2" />
                <text x="130" y="48" textAnchor="middle" fill="#047857" fontWeight="bold" fontSize="9">π-cloud (above)</text>

                <path d="M 95 115 Q 130 142 165 115" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="4 2" />
                <text x="130" y="137" textAnchor="middle" fill="#047857" fontWeight="bold" fontSize="9">π-cloud (below)</text>

                {/* 4 Hydrogens */}
                <line x1="80" y1="76" x2="45" y2="45" stroke="#0ea5e9" strokeWidth="3" />
                <circle cx="40" cy="40" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                <text x="40" y="44" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="10">H</text>

                <line x1="80" y1="104" x2="45" y2="135" stroke="#0ea5e9" strokeWidth="3" />
                <circle cx="40" cy="140" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                <text x="40" y="144" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="10">H</text>

                <line x1="180" y1="76" x2="215" y2="45" stroke="#0ea5e9" strokeWidth="3" />
                <circle cx="220" cy="40" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                <text x="220" y="44" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="10">H</text>

                <line x1="180" y1="104" x2="215" y2="135" stroke="#0ea5e9" strokeWidth="3" />
                <circle cx="220" cy="140" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
                <text x="220" y="144" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="10">H</text>

                {/* Angle badge */}
                <rect x="58" y="80" width="30" height="18" rx="4" fill="#fef9c3" stroke="#eab308" strokeWidth="1" />
                <text x="73" y="93" textAnchor="middle" fill="#854d0e" fontWeight="bold" fontSize="9">120°</text>
              </svg>
            )}

            {selectedMolecule === 'ethyne' && (
              <svg width="260" height="180" viewBox="0 0 260 180" className="overflow-visible">
                {/* Two Carbons */}
                <circle cx="100" cy="90" r="20" fill="#334155" stroke="#0f172a" strokeWidth="2" />
                <text x="100" y="95" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="11">C1</text>

                <circle cx="160" cy="90" r="20" fill="#334155" stroke="#0f172a" strokeWidth="2" />
                <text x="160" y="95" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="11">C2</text>

                {/* Central Triple Bond Representation */}
                <line x1="120" y1="90" x2="140" y2="90" stroke="#0ea5e9" strokeWidth="4" />
                <line x1="118" y1="83" x2="142" y2="83" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="3 2" />
                <line x1="118" y1="97" x2="142" y2="97" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="3 2" />

                {/* Cylindrical Pi cloud sheath */}
                <ellipse cx="130" cy="90" rx="30" ry="38" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 3" opacity="0.6" />
                <text x="130" y="44" textAnchor="middle" fill="#be123c" fontWeight="bold" fontSize="9">2 Perpendicular π-clouds</text>

                {/* Hydrogens along 180° axis */}
                <line x1="80" y1="90" x2="45" y2="90" stroke="#0ea5e9" strokeWidth="4" />
                <circle cx="35" cy="90" r="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                <text x="35" y="94" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="11">H</text>

                <line x1="180" y1="90" x2="215" y2="90" stroke="#0ea5e9" strokeWidth="4" />
                <circle cx="225" cy="90" r="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                <text x="225" y="94" textAnchor="middle" fill="#0369a1" fontWeight="bold" fontSize="11">H</text>

                {/* Angle badge */}
                <rect x="58" y="105" width="38" height="18" rx="4" fill="#fef9c3" stroke="#eab308" strokeWidth="1" />
                <text x="77" y="118" textAnchor="middle" fill="#854d0e" fontWeight="bold" fontSize="9">180° Linear</text>
              </svg>
            )}
          </div>

          <p className="text-xs text-slate-600 leading-relaxed text-left bg-slate-50 p-3 rounded-xl border border-slate-200">
            {current.description}
          </p>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-left text-xs">
            <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
              <span className="font-bold text-slate-500 text-[10px] uppercase block">Bond Geometry</span>
              <span className="font-semibold text-slate-800">{current.geometry}</span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
              <span className="font-bold text-slate-500 text-[10px] uppercase block">Bond Angle</span>
              <span className="font-semibold text-slate-800">{current.bondAngle}</span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
              <span className="font-bold text-slate-500 text-[10px] uppercase block">Bond Length</span>
              <span className="font-semibold text-slate-800">{current.cBondLength}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 2. MARKOVNIKOV VS. PEROXIDE EFFECT MECHANISM SIMULATOR
// =========================================================================

export function MarkovnikovPeroxideSimulator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePathway, setActivePathway] = useState<'markovnikov' | 'peroxide' | 'thermodynamic'>('markovnikov');

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-teal-200/90 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 border border-teal-200">
            <Zap className="h-3 w-3 text-teal-600" />
            Regioselective Addition Simulator
          </span>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Markovnikov vs. Anti-Markovnikov (Kharasch Peroxide Effect)</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {(
            [
              { id: 'markovnikov', label: '1. Markovnikov (Ionic)' },
              { id: 'peroxide', label: '2. Peroxide (Radical)' },
              { id: 'thermodynamic', label: '3. Why ONLY HBr?' }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePathway(item.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
                activePathway === item.id
                  ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-teal-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center">
        {activePathway === 'markovnikov' && (
          <div className="w-full max-w-xl rounded-2xl border border-sky-200 bg-white p-5 text-center shadow-sm">
            <div className="flex items-center justify-between border-b border-sky-100 pb-2">
              <span className="rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold text-sky-800 border border-sky-200">
                Electrophilic Ionic Pathway: Propene + HBr (No Peroxide)
              </span>
              <span className="text-xs font-bold text-sky-700">Major: 2-Bromopropane</span>
            </div>
            <div className="my-4 font-mono text-base font-bold text-slate-900 bg-sky-50/60 p-3 rounded-xl border border-sky-100">
              CH₃–CH=CH₂ + HBr ──&gt; <span className="text-sky-700">CH₃–CH(Br)–CH₃</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs">
              <div className="rounded-xl bg-emerald-50/70 p-3 border border-emerald-200">
                <span className="font-bold text-emerald-800">Favoured Pathway (2° Carbocation):</span>
                <p className="mt-1 font-mono text-slate-800 font-semibold">CH₃–C⁺H–CH₃</p>
                <p className="text-[11px] text-emerald-700 mt-1">Stabilized by two +I methyl groups and 6 hyperconjugative α-hydrogens. Bromide (Br⁻) attacks C2.</p>
              </div>
              <div className="rounded-xl bg-rose-50/70 p-3 border border-rose-200 opacity-75">
                <span className="font-bold text-rose-800">Disadvantaged Pathway (1° Carbocation):</span>
                <p className="mt-1 font-mono text-slate-800 font-semibold">CH₃–CH₂–C⁺H₂</p>
                <p className="text-[11px] text-rose-700 mt-1">Only one +I ethyl group and 2 α-hydrogens; higher activation energy barrier.</p>
              </div>
            </div>
          </div>
        )}

        {activePathway === 'peroxide' && (
          <div className="w-full max-w-xl rounded-2xl border border-amber-200 bg-white p-5 text-center shadow-sm">
            <div className="flex items-center justify-between border-b border-amber-100 pb-2">
              <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-800 border border-amber-200">
                Free-Radical Kharasch Pathway: Propene + HBr + Organic Peroxide
              </span>
              <span className="text-xs font-bold text-amber-700">Major: 1-Bromopropane</span>
            </div>
            <div className="my-4 font-mono text-base font-bold text-slate-900 bg-amber-50/60 p-3 rounded-xl border border-amber-100">
              CH₃–CH=CH₂ + HBr ──(Peroxide)──&gt; <span className="text-amber-800">CH₃–CH₂–CH₂–Br</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs">
              <div className="rounded-xl bg-amber-50/70 p-3 border border-amber-200">
                <span className="font-bold text-amber-900">Step 1: Bromine Radical Attack</span>
                <p className="mt-1 text-slate-700">Br• attacks C1 to generate the more stable <strong>2° carbon radical</strong>: CH₃–•CH–CH₂Br.</p>
              </div>
              <div className="rounded-xl bg-amber-50/70 p-3 border border-amber-200">
                <span className="font-bold text-amber-900">Step 2: Hydrogen Abstraction</span>
                <p className="mt-1 text-slate-700">The 2° radical abstracts H• from another HBr, forming <strong>1-bromopropane</strong> and regenerating Br•.</p>
              </div>
            </div>
          </div>
        )}

        {activePathway === 'thermodynamic' && (
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
            <h5 className="font-bold text-slate-900 text-sm">Thermodynamic Proof: Why Kharasch Effect is Strictly HBr Only</h5>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left text-xs">
              <div className="rounded-xl bg-rose-50 p-3 border border-rose-200">
                <span className="font-bold text-rose-800">Hydrogen Chloride (HCl)</span>
                <p className="mt-1 text-[11px] text-slate-700">H–Cl bond is too strong (431 kJ/mol). Homolytic cleavage by RO• is endothermic. <strong>Fails.</strong></p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-200 shadow-xs">
                <span className="font-bold text-emerald-800">Hydrogen Bromide (HBr)</span>
                <p className="mt-1 text-[11px] text-slate-700">H–Br bond (366 kJ/mol) is just right. Both radical propagation steps are <strong>exothermic! Works!</strong></p>
              </div>
              <div className="rounded-xl bg-rose-50 p-3 border border-rose-200">
                <span className="font-bold text-rose-800">Hydrogen Iodide (HI)</span>
                <p className="mt-1 text-[11px] text-slate-700">H–I bond is weak (297 kJ/mol), but I• radicals dimerize into I₂ instead of attacking alkene. <strong>Fails.</strong></p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 3. OZONOLYSIS MOLECULAR CLEAVAGE SIMULATOR (BRIGHT & COLORFUL)
// =========================================================================

export function OzonolysisCleavageSimulator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedAlkene, setSelectedAlkene] = useState<number>(1);

  const ozonolysisData = [
    {
      name: 'Ethene (CH₂=CH₂)',
      reactant: 'CH₂=CH₂',
      ozonide: 'Ethylene Ozonide (5-membered ring)',
      products: '2 molecules of Methanal (Formaldehyde, HCHO)',
      balanced: 'CH₂=CH₂ + O₃ ──(Zn / H₂O)──> 2 HCHO + ZnO'
    },
    {
      name: 'Propene (CH₃CH=CH₂)',
      reactant: 'CH₃–CH=CH₂',
      ozonide: 'Propylene Ozonide',
      products: 'Ethanal (CH₃CHO) + Methanal (HCHO)',
      balanced: 'CH₃–CH=CH₂ + O₃ ──(Zn / H₂O)──> CH₃CHO + HCHO + ZnO'
    },
    {
      name: 'But-2-ene (CH₃CH=CHCH₃)',
      reactant: 'CH₃–CH=CH–CH₃',
      ozonide: 'But-2-ene Symmetrical Ozonide',
      products: '2 molecules of Ethanal (Acetaldehyde, CH₃CHO)',
      balanced: 'CH₃–CH=CH–CH₃ + O₃ ──(Zn / H₂O)──> 2 CH₃CHO + ZnO'
    },
    {
      name: '2-Methylbut-2-ene [(CH₃)₂C=CHCH₃]',
      reactant: '(CH₃)₂C=CH–CH₃',
      ozonide: 'Branched Alkene Ozonide',
      products: 'Propan-2-one (Acetone, CH₃COCH₃) + Ethanal (CH₃CHO)',
      balanced: '(CH₃)₂C=CH–CH₃ + O₃ ──(Zn / H₂O)──> (CH₃)₂C=O + CH₃CHO + ZnO'
    }
  ];

  const current = ozonolysisData[selectedAlkene];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-teal-200/90 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 border border-teal-200">
            <Sparkles className="h-3 w-3 text-teal-600" />
            Ozone Cleavage Engine
          </span>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Alkene Ozonolysis & Retrosynthetic Double-Bond Locator</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ozonolysisData.map((d, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedAlkene(idx)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all shadow-xs ${
                selectedAlkene === idx
                  ? 'bg-teal-600 text-white ring-2 ring-teal-300'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50'
              }`}
            >
              {d.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center">
        <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-teal-800">{current.name}</span>
            <span className="font-mono text-xs text-slate-500 font-semibold">O₃ + Zn / H₂O</span>
          </div>

          {/* Cleavage Process Visual */}
          <div className="my-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-3 font-mono text-sm font-bold">
              <span className="rounded-xl bg-teal-50 px-3 py-2 border border-teal-200 text-teal-900">{current.reactant}</span>
              <span className="text-slate-400">+ O₃ ──&gt;</span>
              <span className="rounded-xl bg-purple-50 px-3 py-2 border border-purple-200 text-purple-900">Cyclic Ozonide</span>
            </div>
            <div className="text-xs text-slate-400">↓ (reductive cleavage with Zn / H₂O to prevent H₂O₂ over-oxidation)</div>
            <div className="rounded-xl bg-amber-50 px-4 py-2.5 border border-amber-200 font-mono text-sm font-bold text-amber-950">
              {current.products}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 text-xs font-mono text-slate-800 text-left border border-slate-200">
            {current.balanced}
          </div>

          <p className="mt-2 text-[11px] text-slate-500 italic text-left">
            ★ <strong>Retrosynthetic Rule:</strong> To find the original alkene, align the two carbonyl products with their oxygen atoms facing each other, erase the oxygens, and fuse the carbons with a double bond.
          </p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 4. TEST TUBE UNSATURATION & TERMINAL ALKYNE LAB (BRIGHT & COLORFUL)
// =========================================================================

export function TestTubeUnsaturationLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedTest, setSelectedTest] = useState<'bromine' | 'baeyer' | 'tollens' | 'cuprous'>('bromine');

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-teal-200/90 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 border border-teal-200">
            <TestTube className="h-3 w-3 text-teal-600" />
            Educational Laboratory Bench
          </span>
          <h4 className="mt-1 text-lg font-bold text-slate-900">Unsaturation Tests & Terminal Alkyne Differentiation</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {(
            [
              { id: 'bromine', label: '1. Bromine Water' },
              { id: 'baeyer', label: "2. Baeyer's Test" },
              { id: 'tollens', label: '3. Ammoniacal AgNO₃' },
              { id: 'cuprous', label: '4. Ammoniacal Cu₂Cl₂' }
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedTest(item.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-xs ${
                selectedTest === item.id
                  ? 'bg-teal-600 text-white shadow-sm ring-2 ring-teal-300'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-teal-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center">
        {selectedTest === 'bromine' && (
          <div className="w-full max-w-xl rounded-2xl border border-amber-200 bg-white p-5 text-center shadow-sm">
            <h5 className="font-bold text-slate-900 text-sm">Bromine Water / Br₂ in CCl₄ Test for Unsaturation</h5>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                <div className="mx-auto h-12 w-6 rounded-full bg-amber-500 border border-amber-700 mb-2 shadow-xs"></div>
                <span className="font-bold text-amber-900 block">Alkane (e.g., Octane)</span>
                <p className="mt-1 text-slate-600">No reaction in the dark. <strong>Reddish-brown colour persists indefinitely.</strong></p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="mx-auto h-12 w-6 rounded-full bg-white border-2 border-slate-300 mb-2 shadow-xs"></div>
                <span className="font-bold text-emerald-900 block">Alkene / Alkyne (Ethene / Ethyne)</span>
                <p className="mt-1 text-slate-600">Rapid electrophilic addition. <strong>Reddish-brown colour is discharged completely to colourless!</strong></p>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-800 text-left border border-slate-200">
              CH₂=CH₂ + Br₂ (brown) ──(CCl₄)──&gt; CH₂Br–CH₂Br (colourless)
            </div>
          </div>
        )}

        {selectedTest === 'baeyer' && (
          <div className="w-full max-w-xl rounded-2xl border border-purple-200 bg-white p-5 text-center shadow-sm">
            <h5 className="font-bold text-slate-900 text-sm">Baeyer&apos;s Reagent Test (Cold Alkaline 1% KMnO₄)</h5>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4">
                <div className="mx-auto h-12 w-6 rounded-full bg-purple-600 border border-purple-800 mb-2 shadow-xs"></div>
                <span className="font-bold text-purple-900 block">Alkane (Saturated)</span>
                <p className="mt-1 text-slate-600">No oxidation occurs. <strong>Deep pink / purple colour remains unchanged.</strong></p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                <div className="mx-auto h-12 w-6 rounded-full bg-amber-900 border border-amber-950 mb-2 shadow-xs"></div>
                <span className="font-bold text-amber-950 block">Alkene / Alkyne (Unsaturated)</span>
                <p className="mt-1 text-slate-600">Purple color discharged; fine <strong>brown precipitate of MnO₂ settles down!</strong></p>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-800 text-left border border-slate-200">
              CH₂=CH₂ + H₂O + [O] ──(alk. KMnO₄)──&gt; CH₂(OH)–CH₂(OH) + MnO₂↓ (brown)
            </div>
          </div>
        )}

        {selectedTest === 'tollens' && (
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
            <h5 className="font-bold text-slate-900 text-sm">Tollens&apos; Test: Differentiating Ethyne from Ethene</h5>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mx-auto h-12 w-6 rounded-full bg-sky-50 border border-sky-200 mb-2"></div>
                <span className="font-bold text-slate-800 block">Ethene (Alkene, CH₂=CH₂)</span>
                <p className="mt-1 text-slate-600">Lacks acidic acetylenic hydrogen. <strong>No reaction; solution remains clear.</strong></p>
              </div>
              <div className="rounded-2xl border border-slate-300 bg-white p-4 shadow-xs">
                <div className="mx-auto h-12 w-6 rounded-full bg-slate-100 border-2 border-slate-400 mb-2 shadow-inner"></div>
                <span className="font-bold text-slate-900 block">Ethyne (Alkyne, CH≡CH)</span>
                <p className="mt-1 text-slate-600">Acidic terminal H forms a heavy <strong>WHITE precipitate of silver acetylide (Ag₂C₂↓)!</strong></p>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-800 text-left border border-slate-200">
              CH≡CH + 2 [Ag(NH₃)₂]OH ──&gt; AgC≡CAg↓ (white ppt) + 4 NH₃ + 2 H₂O
            </div>
          </div>
        )}

        {selectedTest === 'cuprous' && (
          <div className="w-full max-w-xl rounded-2xl border border-rose-200 bg-white p-5 text-center shadow-sm">
            <h5 className="font-bold text-slate-900 text-sm">Ammoniacal Cuprous Chloride Test for Terminal Alkynes</h5>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="mx-auto h-12 w-6 rounded-full bg-blue-50 border border-blue-200 mb-2"></div>
                <span className="font-bold text-slate-800 block">Ethene / But-2-yne</span>
                <p className="mt-1 text-slate-600">No terminal acidic hydrogen. <strong>No reaction.</strong></p>
              </div>
              <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4">
                <div className="mx-auto h-12 w-6 rounded-full bg-rose-700 border border-rose-900 mb-2 shadow-xs"></div>
                <span className="font-bold text-rose-900 block">Ethyne / But-1-yne</span>
                <p className="mt-1 text-slate-600">Forms a distinctive <strong>CHOCOLATE-RED precipitate of cuprous acetylide (Cu₂C₂↓)!</strong></p>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-800 text-left border border-slate-200">
              CH≡CH + 2 [Cu(NH₃)₂]Cl ──&gt; CuC≡CCu↓ (red ppt) + 2 NH₄Cl + 2 NH₃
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

export type Unit14VisualType =
  | 'orbital-bonding-inspector'
  | 'markovnikov-peroxide-simulator'
  | 'ozonolysis-cleavage-simulator'
  | 'test-tube-unsaturation-lab';

export function ChemistryUnit14Visual({ type }: { type: Unit14VisualType }) {
  switch (type) {
    case 'orbital-bonding-inspector':
      return <OrbitalBondingInspector />;
    case 'markovnikov-peroxide-simulator':
      return <MarkovnikovPeroxideSimulator />;
    case 'ozonolysis-cleavage-simulator':
      return <OzonolysisCleavageSimulator />;
    case 'test-tube-unsaturation-lab':
      return <TestTubeUnsaturationLab />;
    default:
      return null;
  }
}
