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
  BarChart3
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
// 1. HÜCKEL'S (4n+2)π RULE CALCULATOR & MOLECULAR INSPECTOR
// =========================================================================

export function HuckelRuleCalculatorVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMolecule, setSelectedMolecule] = useState<string>('benzene');

  const moleculeData: Record<
    string,
    {
      name: string;
      formula: string;
      ringType: string;
      piElectrons: number;
      isCyclic: boolean;
      isPlanar: boolean;
      isConjugated: boolean;
      nValue: number | null;
      status: 'Aromatic' | 'Anti-Aromatic' | 'Non-Aromatic';
      statusColor: string;
      badgeColor: string;
      reason: string;
    }
  > = {
    benzene: {
      name: 'Benzene',
      formula: 'C₆H₆',
      ringType: '6-Membered Monocycle',
      piElectrons: 6,
      isCyclic: true,
      isPlanar: true,
      isConjugated: true,
      nValue: 1,
      status: 'Aromatic',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-300',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      reason: 'Planar, cyclic, continuous cyclic conjugation with 6 π-electrons. (4n+2) = 6 ⇒ n = 1 (integer). Exhibits high resonance energy (150.6 kJ/mol).'
    },
    naphthalene: {
      name: 'Naphthalene',
      formula: 'C₁₀H₈',
      ringType: 'Fused Bicyclic System',
      piElectrons: 10,
      isCyclic: true,
      isPlanar: true,
      isConjugated: true,
      nValue: 2,
      status: 'Aromatic',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-300',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      reason: 'Planar fused system with 10 π-electrons. (4n+2) = 10 ⇒ n = 2. Resonance energy is 255 kJ/mol.'
    },
    anthracene: {
      name: 'Anthracene',
      formula: 'C₁₄H₁₀',
      ringType: 'Linearly Fused Tricyclic',
      piElectrons: 14,
      isCyclic: true,
      isPlanar: true,
      isConjugated: true,
      nValue: 3,
      status: 'Aromatic',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-300',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      reason: 'Linearly fused 3-ring system with 14 π-electrons. (4n+2) = 14 ⇒ n = 3. Aromatic with high stabilization.'
    },
    cyclopentadienyl_anion: {
      name: 'Cyclopentadienyl Anion',
      formula: 'C₅H₅⁻',
      ringType: '5-Membered Non-Benzenoid Ring',
      piElectrons: 6,
      isCyclic: true,
      isPlanar: true,
      isConjugated: true,
      nValue: 1,
      status: 'Aromatic',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-300',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      reason: '4 π-electrons from 2 double bonds + 2 π-electrons from the carbanion lone pair = 6 π-electrons. n = 1. Aromatic ion.'
    },
    tropylium_cation: {
      name: 'Tropylium Cation',
      formula: 'C₇H₇⁺',
      ringType: '7-Membered Non-Benzenoid Ring',
      piElectrons: 6,
      isCyclic: true,
      isPlanar: true,
      isConjugated: true,
      nValue: 1,
      status: 'Aromatic',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-300',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      reason: '6 π-electrons distributed over 7 carbon atoms with an empty p-orbital at C7. n = 1. Exceptionally stable carbocation.'
    },
    cyclobutadiene: {
      name: 'Cyclobutadiene',
      formula: 'C₄H₄',
      ringType: '4-Membered Planar Ring',
      piElectrons: 4,
      isCyclic: true,
      isPlanar: true,
      isConjugated: true,
      nValue: null,
      status: 'Anti-Aromatic',
      statusColor: 'text-rose-700 bg-rose-50 border-rose-300',
      badgeColor: 'bg-rose-100 text-rose-800',
      reason: 'Planar cyclic conjugated system with 4 π-electrons (4n with n = 1). Anti-aromatic: highly destabilized and dimerizes instantly.'
    },
    cyclooctatetraene: {
      name: 'Cyclooctatetraene (COT)',
      formula: 'C₈H₈',
      ringType: '8-Membered Tub Ring',
      piElectrons: 8,
      isCyclic: true,
      isPlanar: false,
      isConjugated: false,
      nValue: null,
      status: 'Non-Aromatic',
      statusColor: 'text-amber-700 bg-amber-50 border-amber-300',
      badgeColor: 'bg-amber-100 text-amber-800',
      reason: 'Has 8 π-electrons (4n). To avoid anti-aromatic destabilization, it adopts a non-planar tub conformation. Lack of planarity breaks continuous cyclic conjugation.'
    },
    pyridine: {
      name: 'Pyridine',
      formula: 'C₅H₅N',
      ringType: '6-Membered Heterocycle',
      piElectrons: 6,
      isCyclic: true,
      isPlanar: true,
      isConjugated: true,
      nValue: 1,
      status: 'Aromatic',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-300',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      reason: 'The nitrogen lone pair is in an sp² hybrid orbital perpendicular to the π-system. The 6 π-electrons satisfy (4n+2) with n = 1.'
    }
  };

  const current = moleculeData[selectedMolecule];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-sky-200 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-sky-800 border border-sky-200">
            <Atom className="h-3 w-3 text-sky-600" />
            Hückel (4n+2)π Rule Inspector
          </span>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900">
            Aromaticity, Anti-Aromaticity &amp; Non-Aromaticity Evaluator
          </h3>
        </div>
        <div className={`rounded-xl border px-3 py-1 text-xs font-bold ${current.statusColor}`}>
          Verdict: {current.status}
        </div>
      </div>

      {/* Molecule Selection Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {Object.entries(moleculeData).map(([key, m]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedMolecule(key)}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              selectedMolecule === key
                ? 'bg-sky-800 text-white shadow-xs scale-105'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      {/* Main Analysis Card */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Criteria Checklist */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
          <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
            Hückel Criteria Checklist
          </span>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
              <span className="font-semibold text-slate-700">1. Cyclic Structure:</span>
              <span className={`font-bold ${current.isCyclic ? 'text-emerald-700' : 'text-rose-700'}`}>
                {current.isCyclic ? 'Yes (Closed Ring)' : 'No'}
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
              <span className="font-semibold text-slate-700">2. Planar Geometry:</span>
              <span className={`font-bold ${current.isPlanar ? 'text-emerald-700' : 'text-amber-700'}`}>
                {current.isPlanar ? 'Yes (Flat Sp² plane)' : 'No (Non-planar Tub)'}
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
              <span className="font-semibold text-slate-700">3. Complete Conjugation:</span>
              <span className={`font-bold ${current.isConjugated ? 'text-emerald-700' : 'text-rose-700'}`}>
                {current.isConjugated ? 'Yes (Unbroken p-system)' : 'No'}
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
              <span className="font-semibold text-slate-700">4. Delocalized π-Electrons:</span>
              <span className="font-extrabold text-sky-800">
                {current.piElectrons} π-electrons
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-sky-50/60 border border-sky-100">
              <span className="font-semibold text-sky-950">Hückel Equation (4n+2):</span>
              <span className="font-bold text-sky-900 font-mono">
                {current.nValue !== null ? `4(${current.nValue}) + 2 = ${current.piElectrons} (n = ${current.nValue})` : 'Fails 4n+2 (Fits 4n)'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Chemical Explanation */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-700 uppercase">{current.name} ({current.formula})</span>
              <span className="text-[11px] text-slate-500 font-medium">{current.ringType}</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed mt-2">
              {current.reason}
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/40 p-3 text-xs text-sky-950">
            <strong>Key Concept:</strong> Aromatic compounds possess exceptional thermodynamic stability. Anti-aromatic compounds are destabilized by cyclic conjugation. Non-aromatic compounds possess localized open-chain polyene stability.
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 2. BENZENE ORBITAL ARCHITECTURE & RESONANCE HYBRID VISUAL
// =========================================================================

export function BenzeneOrbitalResonanceVisual() {
  const [view, setView] = useState<'kekule' | 'resonance' | 'orbital'>('resonance');

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-sky-800 border border-sky-200">
            <Atom className="h-3 w-3 text-sky-600" />
            Benzene Molecular Architecture
          </span>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900">
            Kekulé Oscillations, Resonance Hybrid &amp; Delocalized π-Cloud
          </h3>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setView('kekule')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              view === 'kekule' ? 'bg-sky-800 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            Kekulé Structures
          </button>
          <button
            type="button"
            onClick={() => setView('resonance')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              view === 'resonance' ? 'bg-sky-800 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            Resonance Hybrid
          </button>
          <button
            type="button"
            onClick={() => setView('orbital')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              view === 'orbital' ? 'bg-sky-800 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            Orbital Torus
          </button>
        </div>
      </div>

      {/* Graphic Display Area */}
      <div className="my-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-white border border-slate-200 min-h-[220px]">
        {view === 'kekule' && (
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="text-center">
              <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto" role="img" aria-label="Kekule structure 1">
                <polygon points="60,10 103,35 103,85 60,110 17,85 17,35" fill="none" stroke="#0284c7" strokeWidth="2.5" />
                <line x1="60" y1="18" x2="97" y2="39" stroke="#0284c7" strokeWidth="2.5" />
                <line x1="97" y1="81" x2="60" y2="102" stroke="#0284c7" strokeWidth="2.5" />
                <line x1="23" y1="41" x2="23" y2="79" stroke="#0284c7" strokeWidth="2.5" />
              </svg>
              <span className="mt-2 block text-xs font-bold text-slate-600">Kekulé Structure I</span>
            </div>
            <div className="text-lg font-bold text-slate-400">⟷</div>
            <div className="text-center">
              <svg viewBox="0 0 120 120" className="w-24 h-24 mx-auto" role="img" aria-label="Kekule structure 2">
                <polygon points="60,10 103,35 103,85 60,110 17,85 17,35" fill="none" stroke="#0284c7" strokeWidth="2.5" />
                <line x1="97" y1="39" x2="97" y2="81" stroke="#0284c7" strokeWidth="2.5" />
                <line x1="60" y1="102" x2="23" y2="81" stroke="#0284c7" strokeWidth="2.5" />
                <line x1="23" y1="39" x2="60" y2="18" stroke="#0284c7" strokeWidth="2.5" />
              </svg>
              <span className="mt-2 block text-xs font-bold text-slate-600">Kekulé Structure II</span>
            </div>
          </div>
        )}

        {view === 'resonance' && (
          <div className="text-center">
            <svg viewBox="0 0 140 140" className="w-32 h-32 mx-auto" role="img" aria-label="Benzene resonance hybrid">
              <polygon points="70,12 120,41 120,99 70,128 20,99 20,41" fill="#f0f9ff" stroke="#0369a1" strokeWidth="3" />
              <circle cx="70" cy="70" r="32" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 4" />
            </svg>
            <span className="mt-2 block text-sm font-extrabold text-sky-950">Benzene Resonance Hybrid</span>
            <span className="text-xs text-slate-500 font-medium">All 6 C–C bonds are identical: 1.39 Å (139 pm)</span>
          </div>
        )}

        {view === 'orbital' && (
          <div className="text-center max-w-md">
            <svg viewBox="0 0 200 130" className="w-52 h-auto mx-auto" role="img" aria-label="Delocalized pi-electron cloud">
              {/* Lower torus */}
              <ellipse cx="100" cy="85" rx="55" ry="18" fill="rgba(2, 132, 199, 0.25)" stroke="#0284c7" strokeWidth="1.5" />
              {/* Hexagon planar ring */}
              <polygon points="100,50 140,62 140,78 100,90 60,78 60,62" fill="none" stroke="#334155" strokeWidth="2" />
              {/* Upper torus */}
              <ellipse cx="100" cy="55" rx="55" ry="18" fill="rgba(2, 132, 199, 0.35)" stroke="#0284c7" strokeWidth="1.5" />
            </svg>
            <span className="mt-2 block text-xs font-extrabold text-sky-950">Continuous Toroidal π-Cloud</span>
            <span className="text-[11px] text-slate-600">Six parallel 2p_z orbitals overlap sideways forming continuous electron clouds above and below the planar sp² ring.</span>
          </div>
        )}
      </div>

      {/* Thermodynamic Metrics Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <span className="text-slate-500 block font-semibold">Resonance Energy:</span>
          <strong className="text-sm font-extrabold text-emerald-800">150.6 kJ/mol (36 kcal)</strong>
        </div>
        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <span className="text-slate-500 block font-semibold">C–C Bond Length:</span>
          <strong className="text-sm font-extrabold text-sky-800">1.39 Å (Intermediate)</strong>
        </div>
        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <span className="text-slate-500 block font-semibold">C–C–C Bond Angle:</span>
          <strong className="text-sm font-extrabold text-slate-900">120° (Planar Hexagon)</strong>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 3. ELECTROPHILIC AROMATIC SUBSTITUTION (SEAr) MECHANISM SIMULATOR
// =========================================================================

export function ElectrophilicSubstitutionMechanismVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useViewportAutoplay(containerRef, () => setIsPlaying(true));

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev >= 3 ? 1 : prev + 1));
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stepDetails = [
    {
      step: 1,
      title: 'Step 1: Generation of the Electrophile (E⁺)',
      reaction: 'HNO₃ + 2 H₂SO₄ ⇌ NO₂⁺ + H₃O⁺ + 2 HSO₄⁻',
      description: 'Strong sulphuric acid protonates nitric acid, liberating water and producing the linear, electron-deficient nitronium ion (NO₂⁺) which acts as the active electrophile.',
      speed: 'Rapid / Equilibrium'
    },
    {
      step: 2,
      title: 'Step 2: Attack of Electrophile & Formation of Arenium Ion (σ-Complex)',
      reaction: 'C₆H₆ + NO₂⁺ → [C₆H₆–NO₂]⁺ (Arenium Ion / Wheland Complex)',
      description: 'The electrophile attacks the π-electron cloud. One carbon atom shifts from sp² to sp³ hybridization to form a C–NO₂ bond. The positive charge delocalizes over the two ortho and one para positions. Aromaticity is temporarily disrupted.',
      speed: 'Slow / Rate-Determining Step (RDS)'
    },
    {
      step: 3,
      title: 'Step 3: Loss of Proton & Restoration of Aromaticity',
      reaction: '[C₆H₆–NO₂]⁺ + HSO₄⁻ → C₆H₅NO₂ + H₂SO₄',
      description: 'The conjugate base (HSO₄⁻) abstracts the proton from the sp³ carbon. The electron pair returns to the ring, fully regenerating the aromatic sextet and releasing 150.6 kJ/mol stabilization energy.',
      speed: 'Fast / Highly Exothermic'
    }
  ];

  const info = stepDetails[currentStep - 1];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-sky-200 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-sky-800 border border-sky-200">
            <Zap className="h-3 w-3 text-sky-600" />
            Reaction Mechanism Simulator
          </span>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900">
            3-Stage Electrophilic Aromatic Substitution (SEAr)
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            {isPlaying ? <Pause className="h-3 w-3 text-amber-600" /> : <Play className="h-3 w-3 text-emerald-600" />}
            {isPlaying ? 'Pause' : 'Autoplay'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep(1);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Step Navigator Bar */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[1, 2, 3].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setCurrentStep(num);
            }}
            className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
              currentStep === num
                ? 'border-sky-500 bg-white ring-2 ring-sky-400 font-bold shadow-xs'
                : 'border-slate-200 bg-white/70 text-slate-600 hover:bg-white'
            }`}
          >
            <span className="block text-[10px] text-slate-400 uppercase">Stage {num}</span>
            <span className="truncate block font-extrabold text-slate-800">
              {num === 1 ? 'Electrophile Gen' : num === 2 ? 'Arenium Ion (RDS)' : 'Deprotonation'}
            </span>
          </button>
        ))}
      </div>

      {/* Visual Mechanism Stage Card */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-xs font-bold text-sky-800 uppercase tracking-wide">{info.title}</span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
            {info.speed}
          </span>
        </div>

        {/* Reaction Equation Box */}
        <div className="my-4 rounded-xl bg-sky-50/60 border border-sky-100 p-3 text-center font-mono text-sm font-bold text-sky-950">
          {info.reaction}
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {info.description}
        </p>

        {currentStep === 2 && (
          <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
            <strong>Key Insight (Arenium Ion Stability):</strong> The positive charge is not fixed on one carbon; resonance delocalizes it across carbons 2, 4, and 6 (ortho and para positions). This stability explains why activating substituents direct electrophiles to ortho and para positions.
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 4. BENZENE DERIVATIVE ORIENTATION & DIRECTIVE INFLUENCE VISUAL
// =========================================================================

export function BenzeneDerivativeOrientationVisual() {
  const [selectedGroup, setSelectedGroup] = useState<'OH' | 'NO2' | 'Cl'>('OH');

  const groupInfo = {
    OH: {
      name: 'Phenol (–OH Group)',
      effect: '+M (Resonance Donation) > –I',
      activity: 'Strongly Activating (Faster than benzene)',
      direction: 'Ortho / Para Directing',
      color: 'border-emerald-300 bg-emerald-50 text-emerald-950',
      description: 'The oxygen lone pair enters the π-system by resonance (+M effect). Negative partial charges (δ⁻) develop specifically at ortho (2, 6) and para (4) carbons, directing the electrophile to those electron-rich positions.'
    },
    NO2: {
      name: 'Nitrobenzene (–NO₂ Group)',
      effect: '–M (Resonance Withdrawal) & –I',
      activity: 'Strongly Deactivating (Slower than benzene)',
      direction: 'Meta Directing',
      color: 'border-rose-300 bg-rose-50 text-rose-950',
      description: 'The electronegative nitrogen withdraws electrons from the ring (–M effect). Positive partial charges (δ⁺) develop at the ortho and para positions, rendering them severely electron-deficient. The meta position (3, 5) escapes positive charge and is the relatively preferred site.'
    },
    Cl: {
      name: 'Chlorobenzene (–Cl Group)',
      effect: '–I (Inductive Withdrawal) > +M (Resonance Donation)',
      activity: 'Deactivating (Slower than benzene)',
      direction: 'Ortho / Para Directing (Anomalous Pair)',
      color: 'border-amber-300 bg-amber-50 text-amber-950',
      description: 'Due to high electronegativity, chlorine inductively withdraws electrons (–I), deactivating the ring. However, resonance donation (+M) stabilizes the carbocation when attack occurs at ortho and para positions. Hence, halogens are deactivating yet ortho/para-directing.'
    }
  };

  const current = groupInfo[selectedGroup];

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-sky-800 border border-sky-200">
            <Atom className="h-3 w-3 text-sky-600" />
            Directive Influence &amp; Orientation
          </span>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900">
            Substituent Electronic Effects: Activating vs. Deactivating
          </h3>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedGroup('OH')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              selectedGroup === 'OH' ? 'bg-sky-800 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            –OH (Activating o/p)
          </button>
          <button
            type="button"
            onClick={() => setSelectedGroup('NO2')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              selectedGroup === 'NO2' ? 'bg-sky-800 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            –NO₂ (Deactivating m)
          </button>
          <button
            type="button"
            onClick={() => setSelectedGroup('Cl')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
              selectedGroup === 'Cl' ? 'bg-sky-800 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            –Cl (Halogen Anomaly)
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Ring Orientation Diagram */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col items-center justify-center min-h-[180px]">
          <svg viewBox="0 0 160 160" className="w-36 h-36" role="img" aria-label="Benzene ring positions">
            {/* Hexagon */}
            <polygon points="80,35 120,58 120,104 80,127 40,104 40,58" fill="#f8fafc" stroke="#64748b" strokeWidth="2.5" />
            <circle cx="80" cy="81" r="24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
            {/* Substituent top */}
            <line x1="80" y1="35" x2="80" y2="15" stroke="#0f172a" strokeWidth="2.5" />
            <text x="80" y="12" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0284c7">
              –{selectedGroup}
            </text>
            {/* Position Labels */}
            <text x="128" y="58" fontSize="9" fontWeight="700" fill={selectedGroup === 'NO2' ? '#e11d48' : '#059669'}>
              ortho {selectedGroup === 'NO2' ? '(δ⁺)' : '(δ⁻)'}
            </text>
            <text x="32" y="58" textAnchor="end" fontSize="9" fontWeight="700" fill={selectedGroup === 'NO2' ? '#e11d48' : '#059669'}>
              ortho {selectedGroup === 'NO2' ? '(δ⁺)' : '(δ⁻)'}
            </text>
            <text x="128" y="106" fontSize="9" fontWeight="700" fill={selectedGroup === 'NO2' ? '#059669' : '#64748b'}>
              meta
            </text>
            <text x="32" y="106" textAnchor="end" fontSize="9" fontWeight="700" fill={selectedGroup === 'NO2' ? '#059669' : '#64748b'}>
              meta
            </text>
            <text x="80" y="145" textAnchor="middle" fontSize="9" fontWeight="700" fill={selectedGroup === 'NO2' ? '#e11d48' : '#059669'}>
              para {selectedGroup === 'NO2' ? '(δ⁺)' : '(δ⁻)'}
            </text>
          </svg>
        </div>

        {/* Group Details */}
        <div className={`rounded-xl border p-4 ${current.color} flex flex-col justify-between`}>
          <div>
            <span className="text-xs font-extrabold uppercase">{current.name}</span>
            <div className="mt-2 space-y-1 text-xs">
              <div><strong>Electronic Effect:</strong> {current.effect}</div>
              <div><strong>Ring Reactivity:</strong> {current.activity}</div>
              <div><strong>Directive Orientation:</strong> {current.direction}</div>
            </div>
            <p className="mt-3 text-xs leading-relaxed opacity-95">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 5. HISTOGRAM MOLECULE EXPLORER (LONG ANSWER QUESTION 1)
// =========================================================================

export function HistogramMoleculeExplorer() {
  const [selectedBar, setSelectedBar] = useState<'A' | 'B' | 'C' | 'D'>('A');

  const compounds = {
    A: {
      code: 'A',
      name: 'Benzene',
      formula: 'C₆H₆',
      mass: 78,
      isomers: 'None (Monocyclic parent)',
      nitration: 'Nitrobenzene (C₆H₅NO₂)',
      oxidation: 'Resists alkaline KMnO₄ oxidation'
    },
    B: {
      code: 'B',
      name: 'Methylbenzene (Toluene)',
      formula: 'C₇H₈',
      mass: 92,
      isomers: 'None (Single monosubstituted isomer)',
      nitration: 'o-Nitrotoluene (58%) and p-Nitrotoluene (38%)',
      oxidation: 'Benzoic acid (C₆H₅COOH)'
    },
    C: {
      code: 'C',
      name: 'Ethylbenzene & Xylenes',
      formula: 'C₈H₁₀',
      mass: 106,
      isomers: '4 Isomers: Ethylbenzene, o-xylene, m-xylene, p-xylene',
      nitration: 'Ring nitration governed by alkyl groups (o/p directing)',
      oxidation: 'Ethylbenzene → Benzoic acid; o-Xylene → Phthalic acid; m-Xylene → Isophthalic acid; p-Xylene → Terephthalic acid'
    },
    D: {
      code: 'D',
      name: 'Propylbenzenes & Trimethylbenzenes',
      formula: 'C₉H₁₂',
      mass: 120,
      isomers: '8 Isomers: n-propylbenzene, cumene, 3 ethyltoluenes, 3 trimethylbenzenes (mesitylene, etc.)',
      nitration: 'Controlled nitration on available ortho/para positions',
      oxidation: 'Alkyl groups with benzylic H oxidize to polycarboxylic acids; n-propylbenzene & cumene oxidize to Benzoic acid'
    }
  };

  const activeComp = compounds[selectedBar];

  return (
    <div className="my-6 rounded-2xl border border-sky-200 bg-[#FFFDF8] p-4 sm:p-6 text-slate-800 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-sky-800 border border-sky-200">
            <BarChart3 className="h-3 w-3 text-sky-600" />
            Textbook Histogram Problem Explorer
          </span>
          <h3 className="mt-1 text-lg font-extrabold text-slate-900">
            Alkylbenzene Homologous Series (Molar Masses: 78, 92, 106, 120)
          </h3>
        </div>
        <span className="text-xs font-bold text-slate-500">Textbook pp. 661–662 Long Q1</span>
      </div>

      {/* SVG Bar Chart */}
      <div className="my-4 flex justify-center">
        <svg
          viewBox="0 0 380 180"
          className="w-full max-w-md h-auto"
          role="img"
          aria-label="Histogram of alkylbenzenes: A=78, B=92, C=106, D=120 g/mol"
        >
          {/* Grid lines */}
          <line x1="50" y1="20" x2="350" y2="20" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="50" y1="55" x2="350" y2="55" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="50" y1="90" x2="350" y2="90" stroke="#e2e8f0" strokeDasharray="3 3" />
          <line x1="50" y1="125" x2="350" y2="125" stroke="#e2e8f0" strokeDasharray="3 3" />

          {/* Axes */}
          <line x1="50" y1="150" x2="350" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="50" y1="20" x2="50" y2="150" stroke="#94a3b8" strokeWidth="1.5" />

          {/* Y-axis labels */}
          <text x="42" y="24" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">140</text>
          <text x="42" y="59" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">105</text>
          <text x="42" y="94" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">70</text>
          <text x="42" y="129" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">35</text>
          <text x="42" y="153" textAnchor="end" fontSize="10" fill="#64748b" fontWeight="600">0</text>

          {/* Bar A: mass = 78 -> height = 78/140 * 130 = 72.4, y = 150 - 72.4 = 77.6 */}
          <rect
            x="70"
            y="77.6"
            width="45"
            height="72.4"
            rx="4"
            fill={selectedBar === 'A' ? '#0284c7' : '#94a3b8'}
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedBar('A')}
          />
          <text x="92.5" y="71" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">78</text>
          <text x="92.5" y="165" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">A (C₆H₆)</text>

          {/* Bar B: mass = 92 -> height = 92/140 * 130 = 85.4, y = 150 - 85.4 = 64.6 */}
          <rect
            x="145"
            y="64.6"
            width="45"
            height="85.4"
            rx="4"
            fill={selectedBar === 'B' ? '#0d9488' : '#94a3b8'}
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedBar('B')}
          />
          <text x="167.5" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">92</text>
          <text x="167.5" y="165" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">B (C₇H₈)</text>

          {/* Bar C: mass = 106 -> height = 106/140 * 130 = 98.4, y = 150 - 98.4 = 51.6 */}
          <rect
            x="220"
            y="51.6"
            width="45"
            height="98.4"
            rx="4"
            fill={selectedBar === 'C' ? '#6366f1' : '#94a3b8'}
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedBar('C')}
          />
          <text x="242.5" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4338ca">106</text>
          <text x="242.5" y="165" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">C (C₈H₁₀)</text>

          {/* Bar D: mass = 120 -> height = 120/140 * 130 = 111.4, y = 150 - 111.4 = 38.6 */}
          <rect
            x="295"
            y="38.6"
            width="45"
            height="111.4"
            rx="4"
            fill={selectedBar === 'D' ? '#d97706' : '#94a3b8'}
            className="cursor-pointer transition-colors"
            onClick={() => setSelectedBar('D')}
          />
          <text x="317.5" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">120</text>
          <text x="317.5" y="165" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">D (C₉H₁₂)</text>

          {/* Step annotations */}
          <text x="127" y="85" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">+14</text>
          <text x="202" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">+14</text>
          <text x="277" y="55" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b">+14</text>
        </svg>
      </div>

      {/* Selected Molecule Details Box */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-2">
          <span className="text-xs font-bold text-sky-800 uppercase">
            Compound {activeComp.code}: {activeComp.name} ({activeComp.formula})
          </span>
          <span className="text-xs font-bold text-slate-500">Molar Mass: {activeComp.mass} g/mol</span>
        </div>
        <div className="mt-3 space-y-1.5 text-xs text-slate-700">
          <div><strong>Structural Isomers:</strong> {activeComp.isomers}</div>
          <div><strong>Mononitration Product:</strong> {activeComp.nitration}</div>
          <div><strong>Alkaline KMnO₄ Oxidation:</strong> {activeComp.oxidation}</div>
        </div>
      </div>
    </div>
  );
}

// Master dispatch component for Unit 15 visuals
export function ChemistryUnit15Visual({
  type
}: {
  type: 'huckel-rule' | 'resonance' | 'mechanism' | 'orientation' | 'histogram';
}) {
  switch (type) {
    case 'huckel-rule':
      return <HuckelRuleCalculatorVisual />;
    case 'resonance':
      return <BenzeneOrbitalResonanceVisual />;
    case 'mechanism':
      return <ElectrophilicSubstitutionMechanismVisual />;
    case 'orientation':
      return <BenzeneDerivativeOrientationVisual />;
    case 'histogram':
      return <HistogramMoleculeExplorer />;
    default:
      return null;
  }
}
