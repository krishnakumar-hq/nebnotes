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
  Info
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
// 1. TETRACOVALENCY & HYBRIDIZATION INTERACTIVE VISUAL
// =========================================================================

export function TetracovalencyVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'ground' | 'excited' | 'sp3' | 'sp2' | 'sp'>('ground');
  const [isPlaying, setIsPlaying] = useState(false);

  useViewportAutoplay(containerRef, () => setIsPlaying(true));

  useEffect(() => {
    if (!isPlaying) return;
    const modes: ('ground' | 'excited' | 'sp3' | 'sp2' | 'sp')[] = ['ground', 'excited', 'sp3', 'sp2', 'sp'];
    const timer = setInterval(() => {
      setMode((curr) => {
        const nextIdx = (modes.indexOf(curr) + 1) % modes.length;
        return modes[nextIdx];
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-900 uppercase tracking-wide">
            Atomic Orbitals & Stereochemistry
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Carbon Tetracovalency & Orbital Hybridization
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-800 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-sky-900 transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Auto Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode('ground');
            }}
            className="rounded-xl border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Reset to Ground State"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mode Selector Buttons */}
      <div className="mt-4 flex flex-wrap gap-2">
        {[
          { key: 'ground', label: '1. Ground State (1s² 2s² 2p²)' },
          { key: 'excited', label: '2. Excited State (1s² 2s¹ 2p³)' },
          { key: 'sp3', label: '3. sp³ Tetrahedral (CH₄, 109.5°)' },
          { key: 'sp2', label: '4. sp² Trigonal Planar (C₂H₄, 120°)' },
          { key: 'sp', label: '5. sp Linear (C₂H₂, 180°)' }
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode(item.key as typeof mode);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              mode === item.key
                ? 'bg-sky-800 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* SVG Orbital Canvas */}
      <div className="mt-6 flex justify-center">
        <svg
          viewBox="0 0 720 300"
          className="w-full max-w-3xl rounded-xl border border-slate-100 bg-slate-900 p-2 text-white shadow-inner"
          role="img"
          aria-label="Orbital Hybridization Diagram"
        >
          {/* Orbital Box Diagram */}
          {(mode === 'ground' || mode === 'excited') && (
            <g transform="translate(60, 40)">
              {/* 2s orbital box */}
              <rect x="50" y="100" width="60" height="60" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" rx="4" />
              <text x="80" y="185" fill="#cbd5e1" fontSize="13" fontWeight="bold" textAnchor="middle">2s</text>
              {/* 2s electrons */}
              {mode === 'ground' ? (
                <>
                  <line x1="72" y1="145" x2="72" y2="115" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrowUp)" />
                  <line x1="88" y1="115" x2="88" y2="145" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrowDown)" />
                </>
              ) : (
                <line x1="80" y1="145" x2="80" y2="115" stroke="#38bdf8" strokeWidth="3" markerEnd="url(#arrowUp)" />
              )}

              {/* Excitation Arrow */}
              {mode === 'excited' && (
                <path
                  d="M 95,95 Q 190,30 360,95"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                  markerEnd="url(#yellowArrow)"
                />
              )}
              {mode === 'excited' && (
                <text x="230" y="55" fill="#fef08a" fontSize="11" fontWeight="bold" textAnchor="middle">
                  Electron Promotion (ΔE ≈ 400 kJ/mol)
                </text>
              )}

              {/* 2p orbital boxes */}
              <g transform="translate(200, 100)">
                <rect x="0" y="0" width="60" height="60" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" rx="4" />
                <rect x="60" y="0" width="60" height="60" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" rx="4" />
                <rect x="120" y="0" width="60" height="60" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" rx="4" />

                <text x="30" y="85" fill="#cbd5e1" fontSize="12" fontWeight="bold" textAnchor="middle">2pₓ</text>
                <text x="90" y="85" fill="#cbd5e1" fontSize="12" fontWeight="bold" textAnchor="middle">2pᵧ</text>
                <text x="150" y="85" fill="#cbd5e1" fontSize="12" fontWeight="bold" textAnchor="middle">2p_z</text>

                {/* 2p electrons */}
                <line x1="30" y1="45" x2="30" y2="15" stroke="#38bdf8" strokeWidth="3" />
                <line x1="90" y1="45" x2="90" y2="15" stroke="#38bdf8" strokeWidth="3" />
                {mode === 'excited' && (
                  <line x1="150" y1="45" x2="150" y2="15" stroke="#facc15" strokeWidth="3" />
                )}
              </g>

              {/* Explanation Text */}
              <g transform="translate(420, 90)">
                <rect width="210" height="90" rx="8" fill="#0f172a" stroke="#334155" />
                <text x="15" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">
                  {mode === 'ground' ? 'Ground State C (Divalent)' : 'Excited State C* (Tetravalent)'}
                </text>
                <text x="15" y="48" fill="#e2e8f0" fontSize="11">
                  {mode === 'ground'
                    ? 'Only 2 unpaired electrons (2pₓ, 2pᵧ).'
                    : '4 unpaired electrons across 2s & 2p.'}
                </text>
                <text x="15" y="68" fill="#94a3b8" fontSize="10">
                  {mode === 'ground'
                    ? 'Predicted valency = 2 (inadequate).'
                    : 'Achieves 4 covalent bonds!'}
                </text>
              </g>
            </g>
          )}

          {/* 3D Geometry: sp3 Tetrahedral */}
          {mode === 'sp3' && (
            <g transform="translate(360, 150)">
              {/* Central Carbon */}
              <circle cx="0" cy="0" r="28" fill="#0284c7" stroke="#38bdf8" strokeWidth="3" />
              <text x="0" y="5" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle">C</text>

              {/* 4 Tetrahedral bonds to Hydrogens */}
              <line x1="0" y1="-28" x2="0" y2="-90" stroke="#94a3b8" strokeWidth="4" />
              <circle cx="0" cy="-105" r="16" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="0" y="-100" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle">H</text>

              <line x1="24" y1="14" x2="85" y2="60" stroke="#94a3b8" strokeWidth="4" />
              <circle cx="98" cy="70" r="16" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="98" y="75" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle">H</text>

              {/* Wedge and Dash bonds */}
              <polygon points="0,20 -60,85 -45,95" fill="#38bdf8" />
              <circle cx="-62" cy="100" r="16" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="-62" y="105" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle">H</text>

              <line x1="-20" y1="0" x2="-80" y2="-20" stroke="#94a3b8" strokeWidth="3" strokeDasharray="3 3" />
              <circle cx="-95" cy="-24" r="16" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="-95" y="-19" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle">H</text>

              {/* Angle Tag */}
              <path d="M 0,-45 A 45 45 0 0 1 40,25" fill="none" stroke="#facc15" strokeWidth="2" strokeDasharray="3 3" />
              <text x="45" y="-15" fill="#fef08a" fontSize="12" fontWeight="bold">109.5°</text>

              {/* Description */}
              <text x="0" y="130" fill="#38bdf8" fontSize="13" fontWeight="bold" textAnchor="middle">
                Methane (CH₄): sp³ Hybridization · Regular Tetrahedron · 4σ Bonds
              </text>
            </g>
          )}

          {/* 3D Geometry: sp2 Trigonal Planar */}
          {mode === 'sp2' && (
            <g transform="translate(360, 150)">
              {/* Double Bond Carbons */}
              <line x1="-70" y1="-5" x2="70" y2="-5" stroke="#38bdf8" strokeWidth="4" />
              <line x1="-70" y1="5" x2="70" y2="5" stroke="#f43f5e" strokeWidth="3" />

              <circle cx="-70" cy="0" r="26" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
              <text x="-70" y="5" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">C</text>

              <circle cx="70" cy="0" r="26" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
              <text x="70" y="5" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">C</text>

              {/* Hydrogens */}
              <line x1="-90" y1="-15" x2="-140" y2="-60" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="-150" cy="-70" r="14" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="-150" y="-66" fill="#ffffff" fontSize="10" textAnchor="middle">H</text>

              <line x1="-90" y1="15" x2="-140" y2="60" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="-150" cy="70" r="14" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="-150" y="74" fill="#ffffff" fontSize="10" textAnchor="middle">H</text>

              <line x1="90" y1="-15" x2="140" y2="-60" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="150" cy="-70" r="14" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="150" y="-66" fill="#ffffff" fontSize="10" textAnchor="middle">H</text>

              <line x1="90" y1="15" x2="140" y2="60" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="150" cy="70" r="14" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="150" y="74" fill="#ffffff" fontSize="10" textAnchor="middle">H</text>

              <text x="0" y="-20" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">σ bond (sp²-sp²)</text>
              <text x="0" y="25" fill="#f43f5e" fontSize="10" fontWeight="bold" textAnchor="middle">π bond (lateral 2p-2p)</text>

              <text x="0" y="125" fill="#38bdf8" fontSize="13" fontWeight="bold" textAnchor="middle">
                Ethene (C₂H₄): sp² Hybridization · Trigonal Planar · 120° Angles · 5σ + 1π
              </text>
            </g>
          )}

          {/* 3D Geometry: sp Linear */}
          {mode === 'sp' && (
            <g transform="translate(360, 150)">
              {/* Triple Bond Carbons */}
              <line x1="-60" y1="-6" x2="60" y2="-6" stroke="#f43f5e" strokeWidth="2.5" />
              <line x1="-60" y1="0" x2="60" y2="0" stroke="#38bdf8" strokeWidth="4" />
              <line x1="-60" y1="6" x2="60" y2="6" stroke="#f43f5e" strokeWidth="2.5" />

              <circle cx="-60" cy="0" r="26" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
              <text x="-60" y="5" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">C</text>

              <circle cx="60" cy="0" r="26" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
              <text x="60" y="5" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">C</text>

              {/* Collinear Hydrogens */}
              <line x1="-86" y1="0" x2="-150" y2="0" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="-165" cy="0" r="15" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="-165" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">H</text>

              <line x1="86" y1="0" x2="150" y2="0" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="165" cy="0" r="15" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
              <text x="165" y="4" fill="#ffffff" fontSize="11" textAnchor="middle">H</text>

              <text x="0" y="-18" fill="#f43f5e" fontSize="9" fontWeight="bold" textAnchor="middle">π bond (2pᵧ)</text>
              <text x="0" y="26" fill="#f43f5e" fontSize="9" fontWeight="bold" textAnchor="middle">π bond (2p_z)</text>

              <text x="0" y="125" fill="#38bdf8" fontSize="13" fontWeight="bold" textAnchor="middle">
                Ethyne (C₂H₂): sp Hybridization · Strictly Linear · 180° Angle · 3σ + 2π
              </text>
            </g>
          )}
        </svg>
      </div>

      <p className="mt-4 text-xs text-slate-600 sm:text-sm leading-relaxed">
        <strong>Key Scientific Concept:</strong> Carbon satisfies its octet by forming 4 covalent bonds. Unhybridized p-orbitals participate exclusively in lateral π-bonding, creating directional unsaturation in alkenes and alkynes.
      </p>
    </div>
  );
}

// =========================================================================
// 2. CLASSIFICATION FLOWCHART INTERACTIVE VISUAL
// =========================================================================

export function ClassificationFlowchartVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<string>('aliphatic');

  const nodeData: Record<string, { title: string; category: string; description: string; example: string; formula: string }> = {
    aliphatic: {
      title: 'Open-Chain (Aliphatic / Acyclic)',
      category: 'Saturated & Unsaturated',
      description: 'Molecules with open carbon frameworks (straight or branched). Terminals are not joined.',
      example: 'n-Butane, Isobutane, Propene',
      formula: 'CH₃—CH₂—CH₂—CH₃'
    },
    homocyclic: {
      title: 'Homocyclic (Carbocyclic)',
      category: 'All-Carbon Closed Rings',
      description: 'Closed cyclic rings composed exclusively of carbon atoms.',
      example: 'Cyclohexane, Benzene, Toluene',
      formula: 'C₆H₁₂ (alicyclic), C₆H₆ (aromatic)'
    },
    alicyclic: {
      title: 'Alicyclic Hydrocarbons',
      category: 'Aliphatic-like Rings',
      description: 'Ring compounds resembling aliphatic alkanes/alkenes in chemical behavior.',
      example: 'Cyclopropane, Cyclopentane, Cyclohexane',
      formula: '(CH₂)₅ or regular pentagon'
    },
    aromatic: {
      title: 'Aromatic (Benzenoid & Non-Benzenoid)',
      category: 'Hückel (4n+2)π Conjugated Rings',
      description: 'Planar conjugated cyclic systems with exceptional resonance stability energy (150.7 kJ/mol).',
      example: 'Benzene, Toluene, Naphthalene, Tropolone',
      formula: 'C₆H₆ with delocalized π-sextet'
    },
    heterocyclic: {
      title: 'Heterocyclic Compounds',
      category: 'Rings Containing Heteroatoms',
      description: 'Rings containing at least one heteroatom (O, N, S). Can be alicyclic or aromatic.',
      example: 'Furan (O), Thiophene (S), Pyridine (N), Pyrrole (NH)',
      formula: 'C₄H₄O (Furan), C₅H₅N (Pyridine)'
    }
  };

  const curr = nodeData[selectedNode];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-900 uppercase tracking-wide">
            Structural Taxonomy
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Interactive Classification of Organic Compounds
          </h4>
        </div>
        <span className="text-xs font-semibold text-slate-500">
          Click any branch to inspect structural properties
        </span>
      </div>

      {/* Interactive Flow Tree Buttons */}
      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {Object.entries(nodeData).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedNode(key)}
            className={`rounded-xl border p-3 text-left transition-all ${
              selectedNode === key
                ? 'border-indigo-600 bg-indigo-50 shadow-xs ring-2 ring-indigo-400'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">{item.category}</p>
            <h5 className="mt-1 text-xs font-bold text-slate-900">{item.title}</h5>
          </button>
        ))}
      </div>

      {/* Selected Node Details Card */}
      <div className="mt-5 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50/60 to-sky-50/60 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-3">
          <h5 className="text-base font-bold text-indigo-950 sm:text-lg">{curr.title}</h5>
          <span className="rounded-md bg-indigo-200 px-2.5 py-0.5 text-xs font-bold text-indigo-900">
            {curr.category}
          </span>
        </div>
        <p className="mt-3 text-xs sm:text-sm text-slate-700 leading-relaxed">{curr.description}</p>
        <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-slate-800">
          <span><strong className="text-indigo-900">Textbook Examples:</strong> {curr.example}</span>
          <span><strong className="text-indigo-900">Structural Formula:</strong> <code>{curr.formula}</code></span>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 3. SEVENTEEN FUNCTIONAL GROUPS MATRIX
// =========================================================================

export function FunctionalGroupMatrixVisual() {
  const [filter, setFilter] = useState<'all' | 'oxygen' | 'nitrogen' | 'other'>('all');
  const [selectedGroup, setSelectedGroup] = useState<number>(2);

  const groups = [
    { id: 1, name: 'Haloalkane', symbol: '—X (F, Cl, Br, I)', class: 'other', iupac: 'Halo-', eg: 'CH₃CH₂Cl', egName: 'Chloroethane' },
    { id: 2, name: 'Alcohol / Phenol', symbol: '—OH', class: 'oxygen', iupac: '-ol', eg: 'CH₃CH₂OH', egName: 'Ethanol' },
    { id: 3, name: 'Ether', symbol: '—O—', class: 'oxygen', iupac: 'Alkoxy-', eg: 'CH₃—O—CH₃', egName: 'Methoxymethane' },
    { id: 4, name: 'Aldehyde', symbol: '—CHO', class: 'oxygen', iupac: '-al', eg: 'CH₃CHO', egName: 'Ethanal' },
    { id: 5, name: 'Ketone', symbol: '>C=O', class: 'oxygen', iupac: '-one', eg: 'CH₃COCH₃', egName: 'Propan-2-one' },
    { id: 6, name: 'Carboxylic Acid', symbol: '—COOH', class: 'oxygen', iupac: '-oic acid', eg: 'CH₃COOH', egName: 'Ethanoic acid' },
    { id: 7, name: 'Acyl Halide', symbol: '—COX', class: 'oxygen', iupac: '-oyl halide', eg: 'CH₃COCl', egName: 'Ethanoyl chloride' },
    { id: 8, name: 'Amide', symbol: '—CONH₂', class: 'oxygen', iupac: '-amide', eg: 'CH₃CONH₂', egName: 'Ethanamide' },
    { id: 9, name: 'Acid Anhydride', symbol: '—CO—O—CO—', class: 'oxygen', iupac: '-oic anhydride', eg: '(CH₃CO)₂O', egName: 'Ethanoic anhydride' },
    { id: 10, name: 'Ester', symbol: '—COOR', class: 'oxygen', iupac: 'Alkyl -oate', eg: 'CH₃COOCH₃', egName: 'Methyl ethanoate' },
    { id: 11, name: 'Azo Compound', symbol: '—N=N—', class: 'nitrogen', iupac: 'Azo-', eg: 'C₆H₅—N=N—C₆H₅', egName: 'Azobenzene' },
    { id: 12, name: 'Nitro Compound', symbol: '—NO₂', class: 'nitrogen', iupac: 'Nitro-', eg: 'CH₃CH₂NO₂', egName: 'Nitroethane' },
    { id: 13, name: 'Amine', symbol: '—NH₂', class: 'nitrogen', iupac: '-amine', eg: 'CH₃CH₂NH₂', egName: 'Ethanamine' },
    { id: 14, name: 'Nitroso Compound', symbol: '—NO', class: 'nitrogen', iupac: 'Nitroso-', eg: 'C₆H₅NO', egName: 'Nitrosobenzene' },
    { id: 15, name: 'Sulphonic Acid', symbol: '—SO₃H', class: 'other', iupac: '-sulphonic acid', eg: 'C₆H₅SO₃H', egName: 'Benzenesulphonic acid' },
    { id: 16, name: 'Nitrile (Cyano)', symbol: '—C≡N', class: 'nitrogen', iupac: '-nitrile', eg: 'CH₃CN', egName: 'Ethanenitrile' },
    { id: 17, name: 'Thiocyanate', symbol: '—SCN', class: 'other', iupac: 'Thiocyanato-', eg: 'C₂H₅SCN', egName: 'Ethyl thiocyanate' }
  ];

  const filtered = filter === 'all' ? groups : groups.filter((g) => g.class === filter);
  const current = groups.find((g) => g.id === selectedGroup) || groups[1];

  return (
    <div className="my-6 rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900 uppercase tracking-wide">
            CDC Grade 11 Syllabus Reference
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Seventeen Major Functional Groups Matrix
          </h4>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'oxygen', 'nitrogen', 'other'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold capitalize transition-colors ${
                filter === key ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {key === 'other' ? 'Halogen & Sulphur' : key}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Groups */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-6">
        {filtered.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setSelectedGroup(g.id)}
            className={`rounded-xl border p-2.5 text-center transition-all ${
              selectedGroup === g.id
                ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-400 font-bold'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <p className="font-mono text-sm font-bold text-emerald-800">{g.symbol}</p>
            <p className="mt-1 text-[11px] font-semibold text-slate-800 truncate">{g.name}</p>
          </button>
        ))}
      </div>

      {/* Details Banner */}
      <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200 pb-2.5">
          <h5 className="text-base font-bold text-slate-950 sm:text-lg">
            {current.name} (Functional Group: <code className="text-emerald-900">{current.symbol}</code>)
          </h5>
          <span className="rounded-md bg-emerald-200 px-2 py-0.5 text-xs font-bold text-emerald-950">
            IUPAC Suffix/Prefix: {current.iupac}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs sm:text-sm text-slate-800">
          <p><strong>Representative Chemical Compound:</strong> {current.egName}</p>
          <p><strong>Condensed Formula:</strong> <code>{current.eg}</code></p>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 4. CRACKING & REFORMING ANIMATED SIMULATOR
// =========================================================================

export function CrackingReformingVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [process, setProcess] = useState<'cracking' | 'reforming'>('cracking');
  const [isPlaying, setIsPlaying] = useState(false);

  useViewportAutoplay(containerRef, () => setIsPlaying(true));

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-amber-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 uppercase tracking-wide">
            Petroleum Refining Technology
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            {process === 'cracking'
              ? 'Catalytic Cracking (Decane → Pentane + Pentene)'
              : 'Catalytic Reforming / Platforming (n-Hexane → Benzene + 4H₂)'}
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setProcess(process === 'cracking' ? 'reforming' : 'cracking')}
            className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-colors"
          >
            Switch to {process === 'cracking' ? 'Reforming (Platforming)' : 'Cracking (Pyrolysis)'}
          </button>
        </div>
      </div>

      {/* SVG Animation Canvas */}
      <div className="mt-6 flex justify-center">
        <svg
          viewBox="0 0 720 260"
          className="w-full max-w-3xl rounded-xl border border-slate-100 bg-slate-900 p-2 text-white shadow-inner"
          role="img"
          aria-label="Cracking and Reforming visual"
        >
          {process === 'cracking' ? (
            <g transform="translate(60, 50)">
              {/* Reactant: Decane */}
              <rect x="0" y="30" width="180" height="60" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              <text x="90" y="55" fill="#f8fafc" fontSize="13" fontWeight="bold" textAnchor="middle">Decane (C₁₀H₂₂)</text>
              <text x="90" y="75" fill="#94a3b8" fontSize="10" textAnchor="middle">Long-chain Heavy Fraction</text>

              {/* Cleavage Arrow through Catalyst */}
              <path d="M 190,60 L 320,60" stroke="#f59e0b" strokeWidth="4" markerEnd="url(#amberArrow)" />
              <g transform="translate(255, 30)">
                <circle cx="0" cy="0" r="22" fill="#d97706" />
                <text x="0" y="4" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">SiO₂/Al₂O₃</text>
                <text x="0" y="38" fill="#fef08a" fontSize="10" fontWeight="bold" textAnchor="middle">450°C</text>
              </g>

              {/* Products: Pentane + Pentene */}
              <g transform="translate(340, 0)">
                <rect x="0" y="10" width="160" height="45" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                <text x="80" y="30" fill="#34d399" fontSize="11" fontWeight="bold" textAnchor="middle">Pentane (C₅H₁₂)</text>
                <text x="80" y="46" fill="#cbd5e1" fontSize="9" textAnchor="middle">High-octane Gasoline fraction</text>

                <text x="80" y="75" fill="#f59e0b" fontSize="16" fontWeight="bold" textAnchor="middle">+</text>

                <rect x="0" y="85" width="160" height="45" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                <text x="80" y="105" fill="#34d399" fontSize="11" fontWeight="bold" textAnchor="middle">Pentene (C₅H₁₀)</text>
                <text x="80" y="121" fill="#cbd5e1" fontSize="9" textAnchor="middle">Valuable Petrochemical Alkene</text>
              </g>

              <text x="300" y="180" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">
                Homolytic Cleavage of C—C Single Bonds: Long chains → Shorter motor fuels
              </text>
            </g>
          ) : (
            <g transform="translate(60, 50)">
              {/* Reactant: n-Hexane */}
              <rect x="0" y="30" width="180" height="60" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              <text x="90" y="55" fill="#f8fafc" fontSize="13" fontWeight="bold" textAnchor="middle">n-Hexane (C₆H₁₄)</text>
              <text x="90" y="75" fill="#f87171" fontSize="10" textAnchor="middle">Straight-chain (Octane rating ≈ 25)</text>

              {/* Platforming Arrow */}
              <path d="M 190,60 L 320,60" stroke="#f59e0b" strokeWidth="4" />
              <g transform="translate(255, 30)">
                <circle cx="0" cy="0" r="22" fill="#b45309" />
                <text x="0" y="4" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">Pt / Al₂O₃</text>
                <text x="0" y="38" fill="#fef08a" fontSize="10" fontWeight="bold" textAnchor="middle">670 K (400°C)</text>
              </g>

              {/* Products: Benzene + 4H2 */}
              <g transform="translate(340, 15)">
                {/* Benzene Ring */}
                <polygon points="60,0 100,22 100,68 60,90 20,68 20,22" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
                <circle cx="60" cy="45" r="20" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 2" />
                <text x="60" y="49" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle">Benzene</text>
                <text x="60" y="112" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle">C₆H₆ (Octane = 106)</text>

                <text x="140" y="55" fill="#f59e0b" fontSize="20" fontWeight="bold">+</text>

                <g transform="translate(180, 25)">
                  <rect width="80" height="45" rx="6" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                  <text x="40" y="24" fill="#34d399" fontSize="12" fontWeight="bold" textAnchor="middle">4 H₂ ↑</text>
                  <text x="40" y="38" fill="#94a3b8" fontSize="9" textAnchor="middle">Clean Hydrogen</text>
                </g>
              </g>

              <text x="300" y="180" fill="#38bdf8" fontSize="12" fontWeight="bold" textAnchor="middle">
                Cyclization + Dehydrogenative Aromatization: Converts low-octane feed into 106-octane aromatic gasoline
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-xs sm:text-sm text-slate-800">
        <strong>Industrial Significance:</strong> Cracking provides the liquid volume required for automotive transportation from crude petroleum, while Reforming (Platforming) upgrades octane ratings without requiring hazardous organolead additives.
      </div>
    </div>
  );
}

// =========================================================================
// 5. OCTANE & CETANE ENGINE KNOCKING SIMULATOR
// =========================================================================

export function OctaneCetaneSimulator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fuelQuality, setFuelQuality] = useState<'low-octane' | 'high-octane' | 'diesel'>('high-octane');
  const [rpm, setRpm] = useState<number>(3000);

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-rose-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-900 uppercase tracking-wide">
            Combustion Thermodynamics
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Internal Combustion Engine Knocking Simulator
          </h4>
        </div>
        {/* Fuel Quality Selectors */}
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'low-octane', label: '0 Octane (n-Heptane · Severe Knock)' },
            { key: 'high-octane', label: '100 Octane (Iso-octane · Smooth)' },
            { key: 'diesel', label: 'Diesel (Cetane 50 Scale)' }
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFuelQuality(item.key as typeof fuelQuality)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                fuelQuality === item.key
                  ? 'bg-rose-800 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Engine Cylinder Graphic */}
      <div className="mt-6 flex flex-col items-center">
        <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white text-center">
          <div className="flex justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
            <span>Engine: 4-Stroke Spark/Compression Ignition</span>
            <span>RPM: {rpm}</span>
          </div>

          <div className="my-6 flex flex-col items-center">
            {/* Cylinder Chamber */}
            <div className="relative w-48 h-56 rounded-t-2xl border-4 border-slate-600 bg-slate-950 overflow-hidden">
              {/* Spark plug at top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-6 bg-amber-400 rounded-b-md flex items-center justify-center">
                <Zap className="h-4 w-4 text-slate-900 animate-pulse" />
              </div>

              {/* Flame Chamber */}
              {fuelQuality === 'low-octane' ? (
                <div className="absolute inset-x-0 top-6 h-28 bg-red-600/80 flex flex-col items-center justify-center animate-bounce">
                  <Flame className="h-10 w-10 text-yellow-300 animate-spin" />
                  <span className="text-[11px] font-extrabold uppercase text-white bg-black/60 px-2 py-0.5 rounded mt-1">
                    Premature Knocking Detonation!
                  </span>
                </div>
              ) : fuelQuality === 'high-octane' ? (
                <div className="absolute inset-x-0 top-6 h-24 bg-sky-500/70 flex flex-col items-center justify-center">
                  <Flame className="h-8 w-8 text-cyan-200" />
                  <span className="text-[10px] font-bold text-white bg-black/40 px-2 py-0.5 rounded mt-1">
                    Controlled Smooth Flame Front
                  </span>
                </div>
              ) : (
                <div className="absolute inset-x-0 top-6 h-24 bg-amber-600/70 flex flex-col items-center justify-center">
                  <Flame className="h-8 w-8 text-amber-200" />
                  <span className="text-[10px] font-bold text-white bg-black/40 px-2 py-0.5 rounded mt-1">
                    Rapid Compression Auto-Ignition
                  </span>
                </div>
              )}

              {/* Moving Piston Head */}
              <div
                className={`absolute inset-x-2 h-16 rounded-t-lg border-2 border-slate-400 bg-slate-700 transition-all ${
                  fuelQuality === 'low-octane' ? 'bottom-2 ring-4 ring-red-500' : 'bottom-6'
                }`}
              >
                <div className="flex h-full items-center justify-center text-[10px] font-bold text-slate-300">
                  Piston Face
                </div>
              </div>
            </div>
          </div>

          {/* Diagnostic Banner */}
          <div
            className={`rounded-xl p-3 text-xs font-bold ${
              fuelQuality === 'low-octane'
                ? 'bg-red-950 text-red-200 border border-red-800'
                : fuelQuality === 'high-octane'
                ? 'bg-sky-950 text-sky-200 border border-sky-800'
                : 'bg-amber-950 text-amber-200 border border-amber-800'
            }`}
          >
            {fuelQuality === 'low-octane' && (
              <p>⚠️ Violent pre-ignition shockwaves hammer piston face. Causes overheating, mechanical fatigue, and metallic rattling sound.</p>
            )}
            {fuelQuality === 'high-octane' && (
              <p>✓ Fuel burns smoothly upon electrical spark discharge. 100% thermodynamic efficiency without destructive shockwaves.</p>
            )}
            {fuelQuality === 'diesel' && (
              <p>✓ Diesel ignites rapidly upon compression injection. High cetane rating minimizes ignition delay and cold-start smoke.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// MAIN DISPATCHER COMPONENT
// =========================================================================

export function ChemistryUnit12Visual({ type }: { type?: string }) {
  switch (type) {
    case 'tetracovalency-hybridization':
    case 'tetracovalency':
      return <TetracovalencyVisual />;
    case 'classification-chart':
    case 'classification':
      return <ClassificationFlowchartVisual />;
    case 'functional-groups':
      return <FunctionalGroupMatrixVisual />;
    case 'cracking-reforming':
      return <CrackingReformingVisual />;
    case 'octane-cetane':
      return <OctaneCetaneSimulator />;
    default:
      return <ClassificationFlowchartVisual />;
  }
}
