'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, ChevronRight, ChevronLeft, Info, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';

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

// ==========================================
// 1. ANIMATED NA+/K+-ATPASE PUMP VISUAL
// ==========================================
export function NaKATPasePumpVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useViewportAutoplay(containerRef, () => setIsPlaying(true));

  const steps = [
    {
      title: 'State 1 (E₁ Conformation): Cytosolic Na⁺ & ATP Binding',
      description: 'In the cytosol-facing E₁ state, the enzyme has high affinity for Na⁺. Three intracellular Na⁺ ions and 1 molecule of ATP bind to the catalytic α-subunit.',
      naPos: 'inside',
      kPos: 'outside',
      conformation: 'open-inside',
      atpState: 'bound'
    },
    {
      title: 'State 2: Phosphorylation (E₁-P Formation)',
      description: 'ATP is hydrolyzed to ADP. The terminal γ-phosphate is transferred to a conserved Asp residue (Asp-369), forming a high-energy acyl-phosphate intermediate E₁-P.',
      naPos: 'inside-bound',
      kPos: 'outside',
      conformation: 'occluded',
      atpState: 'hydrolyzed'
    },
    {
      title: 'State 3 (E₂-P Conformation): Extracellular Na⁺ Release',
      description: 'Phosphorylation drives a major structural shift to E₂-P. The binding pocket opens to the extracellular fluid; affinity for Na⁺ drops sharply, releasing 3 Na⁺ ions.',
      naPos: 'outside',
      kPos: 'outside',
      conformation: 'open-outside',
      atpState: 'phosphate-only'
    },
    {
      title: 'State 4: Extracellular K⁺ Binding',
      description: 'In the open E₂-P state, the pocket develops high affinity for K⁺. Two extracellular K⁺ ions bind tightly to the transporter.',
      naPos: 'outside',
      kPos: 'outside-bound',
      conformation: 'open-outside',
      atpState: 'phosphate-only'
    },
    {
      title: 'State 5: Dephosphorylation (Pᵢ Release)',
      description: 'Binding of K⁺ stimulates spontaneous hydrolysis of the aspartyl-phosphate bond, releasing inorganic phosphate (Pᵢ) into the cytosol.',
      naPos: 'outside',
      kPos: 'occluded',
      conformation: 'occluded',
      atpState: 'free'
    },
    {
      title: 'State 6: Return to E₁ & Cytosolic K⁺ Release',
      description: 'Dephosphorylation triggers the pump to snap back to the cytosolic E₁ state. Affinity for K⁺ plummets, releasing 2 K⁺ ions into the cell. The pump resets.',
      naPos: 'inside',
      kPos: 'inside',
      conformation: 'open-inside',
      atpState: 'free'
    }
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setStep((s) => (s + 1) % steps.length);
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const current = steps[step];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-900 uppercase tracking-wide">
            Interactive Primary Active Transport
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Sodium-Potassium Pump (Na⁺/K⁺-ATPase) Catalytic Cycle
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-800 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-sky-900 transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Auto Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStep(0);
            }}
            className="rounded-xl border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 transition-colors"
            title="Reset Cycle"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* SVG Diagram Canvas */}
      <div className="mt-6 flex justify-center">
        <svg
          viewBox="0 0 680 340"
          className="w-full max-w-2xl rounded-xl border border-slate-100 bg-slate-50/60 shadow-inner"
          aria-label="Na+/K+-ATPase interactive diagram"
        >
          <defs>
            <linearGradient id="membraneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#fef9c3" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
            <linearGradient id="pumpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>

          {/* Zones */}
          <rect x="0" y="0" width="680" height="110" fill="#f0f9ff" opacity="0.6" />
          <text x="20" y="30" fill="#0369a1" fontSize="12" fontWeight="bold">EXTRACELLULAR FLUID (High [Na⁺] ~145 mM, Low [K⁺] ~4 mM)</text>

          <rect x="0" y="230" width="680" height="110" fill="#ecfdf5" opacity="0.6" />
          <text x="20" y="320" fill="#065f46" fontSize="12" fontWeight="bold">CYTOSOL / INTRACELLULAR (High [K⁺] ~140 mM, Low [Na⁺] ~12 mM)</text>

          {/* Phospholipid Bilayer */}
          <rect x="0" y="110" width="680" height="120" fill="url(#membraneGrad)" opacity="0.7" />
          <line x1="0" y1="110" x2="680" y2="110" stroke="#ca8a04" strokeWidth="2" strokeDasharray="6 4" />
          <line x1="0" y1="230" x2="680" y2="230" stroke="#ca8a04" strokeWidth="2" strokeDasharray="6 4" />
          <text x="20" y="175" fill="#854d0e" fontSize="11" fontWeight="bold">LIPID BILAYER</text>

          {/* Central Transporter Protein */}
          <g transform="translate(240, 95)">
            {/* Pump Body */}
            <path
              d={
                current.conformation === 'open-inside'
                  ? 'M 20 20 Q 50 0 100 0 Q 150 0 180 20 Q 200 80 180 150 L 140 150 L 130 90 L 70 90 L 60 150 L 20 150 Q 0 80 20 20 Z'
                  : current.conformation === 'open-outside'
                  ? 'M 20 20 L 60 20 L 70 70 L 130 70 L 140 20 L 180 20 Q 200 80 180 150 Q 150 160 100 160 Q 50 160 20 150 Q 0 80 20 20 Z'
                  : 'M 20 20 Q 50 0 100 0 Q 150 0 180 20 Q 200 80 180 150 Q 150 160 100 160 Q 50 160 20 150 Q 0 80 20 20 Z'
              }
              fill="url(#pumpGrad)"
              stroke="#075985"
              strokeWidth="2.5"
            />
            <text x="100" y="125" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
              Na⁺/K⁺-ATPase
            </text>

            {/* Phosphate attachment */}
            {(current.atpState === 'hydrolyzed' || current.atpState === 'phosphate-only') && (
              <g transform="translate(145, 120)">
                <circle cx="0" cy="0" r="14" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">~P</text>
              </g>
            )}
          </g>

          {/* ATP / ADP Graphic */}
          <g transform="translate(460, 260)">
            {current.atpState === 'bound' && (
              <g>
                <rect x="0" y="0" width="90" height="30" rx="8" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
                <text x="45" y="19" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">ATP Bound</text>
              </g>
            )}
            {current.atpState === 'hydrolyzed' && (
              <g>
                <rect x="0" y="0" width="140" height="30" rx="8" fill="#10b981" stroke="#047857" strokeWidth="1.5" />
                <text x="70" y="19" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">ADP + Pᵢ released</text>
              </g>
            )}
          </g>

          {/* 3 Na+ Ions */}
          <g>
            {/* Ion 1 */}
            <circle
              cx={current.naPos === 'inside' ? 290 : current.naPos === 'inside-bound' ? 320 : 310}
              cy={current.naPos === 'inside' ? 265 : current.naPos === 'inside-bound' ? 180 : 55}
              r="13"
              fill="#38bdf8"
              stroke="#0284c7"
              strokeWidth="2"
            />
            <text
              x={current.naPos === 'inside' ? 290 : current.naPos === 'inside-bound' ? 320 : 310}
              y={current.naPos === 'inside' ? 269 : current.naPos === 'inside-bound' ? 184 : 59}
              textAnchor="middle"
              fill="#082f49"
              fontSize="10"
              fontWeight="bold"
            >
              Na⁺
            </text>

            {/* Ion 2 */}
            <circle
              cx={current.naPos === 'inside' ? 335 : current.naPos === 'inside-bound' ? 340 : 345}
              cy={current.naPos === 'inside' ? 265 : current.naPos === 'inside-bound' ? 150 : 45}
              r="13"
              fill="#38bdf8"
              stroke="#0284c7"
              strokeWidth="2"
            />
            <text
              x={current.naPos === 'inside' ? 335 : current.naPos === 'inside-bound' ? 340 : 345}
              y={current.naPos === 'inside' ? 269 : current.naPos === 'inside-bound' ? 154 : 49}
              textAnchor="middle"
              fill="#082f49"
              fontSize="10"
              fontWeight="bold"
            >
              Na⁺
            </text>

            {/* Ion 3 */}
            <circle
              cx={current.naPos === 'inside' ? 380 : current.naPos === 'inside-bound' ? 360 : 380}
              cy={current.naPos === 'inside' ? 265 : current.naPos === 'inside-bound' ? 180 : 55}
              r="13"
              fill="#38bdf8"
              stroke="#0284c7"
              strokeWidth="2"
            />
            <text
              x={current.naPos === 'inside' ? 380 : current.naPos === 'inside-bound' ? 360 : 380}
              y={current.naPos === 'inside' ? 269 : current.naPos === 'inside-bound' ? 184 : 59}
              textAnchor="middle"
              fill="#082f49"
              fontSize="10"
              fontWeight="bold"
            >
              Na⁺
            </text>
          </g>

          {/* 2 K+ Ions */}
          <g>
            {/* K+ Ion 1 */}
            <circle
              cx={current.kPos === 'outside' ? 260 : current.kPos === 'outside-bound' ? 325 : current.kPos === 'occluded' ? 325 : 325}
              cy={current.kPos === 'outside' ? 65 : current.kPos === 'outside-bound' ? 135 : current.kPos === 'occluded' ? 160 : 265}
              r="14"
              fill="#f472b6"
              stroke="#db2777"
              strokeWidth="2"
            />
            <text
              x={current.kPos === 'outside' ? 260 : current.kPos === 'outside-bound' ? 325 : current.kPos === 'occluded' ? 325 : 325}
              y={current.kPos === 'outside' ? 69 : current.kPos === 'outside-bound' ? 139 : current.kPos === 'occluded' ? 164 : 269}
              textAnchor="middle"
              fill="#831843"
              fontSize="11"
              fontWeight="bold"
            >
              K⁺
            </text>

            {/* K+ Ion 2 */}
            <circle
              cx={current.kPos === 'outside' ? 420 : current.kPos === 'outside-bound' ? 360 : current.kPos === 'occluded' ? 360 : 365}
              cy={current.kPos === 'outside' ? 65 : current.kPos === 'outside-bound' ? 135 : current.kPos === 'occluded' ? 160 : 265}
              r="14"
              fill="#f472b6"
              stroke="#db2777"
              strokeWidth="2"
            />
            <text
              x={current.kPos === 'outside' ? 420 : current.kPos === 'outside-bound' ? 360 : current.kPos === 'occluded' ? 360 : 365}
              y={current.kPos === 'outside' ? 69 : current.kPos === 'outside-bound' ? 139 : current.kPos === 'occluded' ? 164 : 269}
              textAnchor="middle"
              fill="#831843"
              fontSize="11"
              fontWeight="bold"
            >
              K⁺
            </text>
          </g>
        </svg>
      </div>

      {/* State Progress Indicators & Description */}
      <div className="mt-5 rounded-xl border border-sky-100 bg-sky-50/50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sky-950 text-sm">
            Step {step + 1} of {steps.length}: {current.title}
          </span>
          <div className="flex gap-1.5">
            {steps.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStep(i);
                }}
                className={`h-2.5 w-6 rounded-full transition-all ${
                  i === step ? 'bg-sky-700 w-9' : 'bg-slate-200 hover:bg-slate-300'
                }`}
                title={`Go to step ${i + 1}`}
              />
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs leading-5 text-slate-700 sm:text-sm">
          {current.description}
        </p>

        {/* Manual Step Buttons */}
        <div className="mt-3 flex items-center justify-between pt-2 border-t border-sky-100/60">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStep((s) => (s === 0 ? steps.length - 1 : s - 1));
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-800 hover:text-sky-950"
          >
            <ChevronLeft className="h-4 w-4" /> Previous State
          </button>
          <span className="text-[11px] font-medium text-slate-500">
            Stoichiometry: 3 Na⁺ Out : 2 K⁺ In : 1 ATP hydrolyzed
          </span>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStep((s) => (s + 1) % steps.length);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-800 hover:text-sky-950"
          >
            Next State <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. SODIUM-GLUCOSE COTRANSPORTER (SGLT)
// ==========================================
export function SodiumGlucoseCotransportVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeHighlight, setActiveHighlight] = useState<'all' | 'apical' | 'basolateral' | 'circuit'>('all');
  const [isPlaying, setIsPlaying] = useState(false);

  useViewportAutoplay(containerRef, () => setIsPlaying(true));

  useEffect(() => {
    if (!isPlaying) return;
    const stages: ('all' | 'apical' | 'basolateral' | 'circuit')[] = ['all', 'apical', 'basolateral', 'circuit'];
    const timer = setInterval(() => {
      setActiveHighlight((curr) => {
        const nextIdx = (stages.indexOf(curr) + 1) % stages.length;
        return stages[nextIdx];
      });
    }, 3500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-emerald-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900 uppercase tracking-wide">
            Secondary Active Transport Symport
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Transepithelial Sodium-Glucose Cotransport (SGLT & GLUT2)
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-900 transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Auto Flow'}
          </button>
          <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveHighlight('all')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
              activeHighlight === 'all' ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Entire Circuit
          </button>
          <button
            type="button"
            onClick={() => setActiveHighlight('apical')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
              activeHighlight === 'apical' ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            1. Apical SGLT Symport
          </button>
          <button
            type="button"
            onClick={() => setActiveHighlight('basolateral')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
              activeHighlight === 'basolateral' ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2. Basolateral Exit & Pump
          </button>
        </div>
      </div>
    </div>

      <div className="mt-6 flex justify-center">
        <svg
          viewBox="0 0 720 360"
          className="w-full max-w-2xl rounded-xl border border-slate-100 bg-slate-50/60 shadow-inner"
          aria-label="Sodium-Glucose Cotransporter diagram"
        >
          {/* Compartments */}
          {/* 1. Lumen */}
          <rect x="0" y="0" width="220" height="360" fill="#fef3c7" opacity="0.5" />
          <text x="20" y="30" fill="#b45309" fontSize="12" fontWeight="bold">INTESTINAL LUMEN / FILTRATE</text>
          <text x="20" y="50" fill="#92400e" fontSize="10">High [Na⁺] ~140 mM | Low [Glucose]</text>

          {/* 2. Enterocyte Cytoplasm */}
          <rect x="240" y="20" width="240" height="320" rx="16" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2.5" />
          <text x="360" y="45" textAnchor="middle" fill="#15803d" fontSize="13" fontWeight="bold">
            ENTEROCYTE CYTOPLASM
          </text>
          <text x="360" y="65" textAnchor="middle" fill="#166534" fontSize="10">
            Low [Na⁺] ~12 mM | High [Glucose] ~5 mM
          </text>

          {/* 3. Bloodstream / Interstitial */}
          <rect x="500" y="0" width="220" height="360" fill="#fee2e2" opacity="0.5" />
          <text x="520" y="30" fill="#b91c1c" fontSize="12" fontWeight="bold">CAPILLARY BLOODSTREAM</text>
          <text x="520" y="50" fill="#991b1b" fontSize="10">Delivers Glucose to Systemic Circulation</text>

          {/* Apical SGLT Transporter */}
          <g
            transform="translate(225, 120)"
            opacity={activeHighlight === 'basolateral' ? 0.3 : 1}
            className="transition-opacity"
          >
            <rect x="0" y="0" width="30" height="80" rx="8" fill="#10b981" stroke="#047857" strokeWidth="2" />
            <text x="15" y="45" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" transform="rotate(-90 15 45)">
              SGLT1/2
            </text>

            {/* Arrows moving into cell */}
            <path d="M -40 20 L 0 20" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />
            <circle cx="-50" cy="20" r="10" fill="#38bdf8" />
            <text x="-50" y="24" textAnchor="middle" fill="#082f49" fontSize="8" fontWeight="bold">2Na⁺</text>

            <path d="M -40 60 L 0 60" stroke="#f59e0b" strokeWidth="2.5" />
            <polygon points="-65,52 -45,52 -40,60 -45,68 -65,68 -60,60" fill="#fbbf24" stroke="#d97706" />
            <text x="-52" y="63" textAnchor="middle" fill="#78350f" fontSize="8" fontWeight="bold">Gluc</text>

            <path d="M 30 40 L 60 40" stroke="#059669" strokeWidth="2.5" strokeDasharray="3 3" />
          </g>

          {/* Basolateral Na+/K+ Pump */}
          <g
            transform="translate(465, 90)"
            opacity={activeHighlight === 'apical' ? 0.3 : 1}
            className="transition-opacity"
          >
            <rect x="0" y="0" width="30" height="70" rx="8" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
            <text x="15" y="40" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold" transform="rotate(90 15 40)">
              Na⁺/K⁺ Pump
            </text>

            {/* 3 Na+ Out */}
            <path d="M 0 20 L 50 20" stroke="#0284c7" strokeWidth="2" />
            <circle cx="65" cy="20" r="10" fill="#38bdf8" />
            <text x="65" y="24" textAnchor="middle" fill="#082f49" fontSize="8" fontWeight="bold">3Na⁺</text>

            {/* 2 K+ In */}
            <path d="M 50 50 L 0 50" stroke="#db2777" strokeWidth="2" />
            <circle cx="65" cy="50" r="10" fill="#f472b6" />
            <text x="65" y="54" textAnchor="middle" fill="#831843" fontSize="8" fontWeight="bold">2K⁺</text>

            {/* ATP annotation */}
            <text x="-25" y="75" textAnchor="middle" fill="#b45309" fontSize="9" fontWeight="bold">ATP ──► ADP</text>
          </g>

          {/* Basolateral GLUT2 Transporter */}
          <g
            transform="translate(465, 210)"
            opacity={activeHighlight === 'apical' ? 0.3 : 1}
            className="transition-opacity"
          >
            <rect x="0" y="0" width="30" height="70" rx="8" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
            <text x="15" y="40" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" transform="rotate(90 15 40)">
              GLUT2
            </text>

            {/* Facilitated Diffusion Arrow */}
            <path d="M 0 35 L 55 35" stroke="#f59e0b" strokeWidth="3" />
            <polygon points="65,27 85,27 90,35 85,43 65,43 70,35" fill="#fbbf24" stroke="#d97706" />
            <text x="77" y="38" textAnchor="middle" fill="#78350f" fontSize="8" fontWeight="bold">Glucose</text>
            <text x="77" y="55" textAnchor="middle" fill="#92400e" fontSize="8">Facilitated Diffusion</text>
          </g>

          {/* Intracellular glucose accumulation arrow */}
          <path
            d="M 270 160 Q 360 210 450 240"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeDasharray="5 3"
          />
          <text x="360" y="195" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="bold">
            Uphill Intracellular Accumulation
          </text>
        </svg>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
          <p className="font-bold text-emerald-950">1. Secondary Active Symport</p>
          <p className="mt-1 text-slate-600">
            Apical SGLT binds 2 Na⁺ down their steep gradient, dragging 1 D-glucose molecule uphill into the cytoplasm against its concentration gradient.
          </p>
        </div>
        <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3">
          <p className="font-bold text-sky-950">2. Basolateral Gradient Engine</p>
          <p className="mt-1 text-slate-600">
            The basolateral Na⁺/K⁺-ATPase constantly expels incoming Na⁺ using ATP, maintaining the low intracellular sodium gradient required to sustain symport.
          </p>
        </div>
        <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3">
          <p className="font-bold text-amber-950">3. Facilitated Basolateral Exit</p>
          <p className="mt-1 text-slate-600">
            Accumulated intracellular glucose leaves the enterocyte down its concentration gradient through GLUT2 uniporters into capillary blood.
          </p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. DIETARY MACRONUTRIENT DISTRIBUTION
// ==========================================
export function NutrientDistributionVisual() {
  const [selectedNutrient, setSelectedNutrient] = useState<'carbs' | 'proteins' | 'fats'>('carbs');

  const data = {
    carbs: {
      name: 'Carbohydrates',
      range: '45–65% of Total Caloric Intake',
      caloricDensity: '4 kcal/g (16.7 kJ/g)',
      sources: 'Rice, wheat flatbread (roti), maize, potatoes, oats, pulses, and fruits',
      biochemicalRole: 'Primary biological substrate for glycolysis and Krebs cycle; synthesizes ATP; provides ribose/deoxyribose backbones for RNA/DNA.',
      color: 'bg-amber-500',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300'
    },
    proteins: {
      name: 'Proteins',
      range: '20–35% of Total Caloric Intake',
      caloricDensity: '4 kcal/g (16.7 kJ/g)',
      sources: 'Lentils (dal), soybeans, chickpeas, dairy (curd, paneer, milk), eggs, fish, meat',
      biochemicalRole: 'Essential polymers of 20 amino acids; synthesize all metabolic enzymes, structural actin/myosin muscles, collagen, immunoglobulins, and peptide hormones.',
      color: 'bg-emerald-600',
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300'
    },
    fats: {
      name: 'Fats / Lipids',
      range: '10–35% of Total Caloric Intake',
      caloricDensity: '9 kcal/g (37.7 kJ/g)',
      sources: 'Mustard oil, sunflower oil, ghee, butter, walnuts, almonds, flaxseeds',
      biochemicalRole: 'Concentrated long-term energy reserves; structural phospholipid bilayers of all cellular membranes; thermal insulation and solvent for fat-soluble vitamins (A, D, E, K).',
      color: 'bg-rose-500',
      badgeColor: 'bg-rose-100 text-rose-900 border-rose-300'
    }
  };

  const current = data[selectedNutrient];

  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 uppercase tracking-wide">
            CDC & WHO Recommended Daily Balance
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Macronutrient Daily Caloric Energy Distribution
          </h4>
        </div>
        <span className="text-xs font-medium text-slate-500">
          Click any segment to view detailed metabolic profile
        </span>
      </div>

      {/* Horizontal Proportional Bar */}
      <div className="mt-6">
        <div className="flex h-11 w-full overflow-hidden rounded-xl border border-slate-200 shadow-inner">
          <button
            type="button"
            onClick={() => setSelectedNutrient('carbs')}
            style={{ width: '55%' }}
            className="flex items-center justify-center bg-amber-500 text-xs font-bold text-white transition-opacity hover:opacity-90 focus:outline-hidden"
            title="Carbohydrates (45–65%)"
          >
            Carbohydrates (45–65%)
          </button>
          <button
            type="button"
            onClick={() => setSelectedNutrient('proteins')}
            style={{ width: '25%' }}
            className="flex items-center justify-center bg-emerald-600 text-xs font-bold text-white transition-opacity hover:opacity-90 focus:outline-hidden"
            title="Proteins (20–35%)"
          >
            Proteins (20–35%)
          </button>
          <button
            type="button"
            onClick={() => setSelectedNutrient('fats')}
            style={{ width: '20%' }}
            className="flex items-center justify-center bg-rose-500 text-xs font-bold text-white transition-opacity hover:opacity-90 focus:outline-hidden"
            title="Fats (10–35%)"
          >
            Fats (10–35%)
          </button>
        </div>

        {/* Legend buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(['carbs', 'proteins', 'fats'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedNutrient(key)}
              className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-all ${
                selectedNutrient === key
                  ? `${data[key].badgeColor} shadow-xs`
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {data[key].name} ({data[key].range})
            </button>
          ))}
        </div>
      </div>

      {/* Selected Nutrient Deep-Dive Card */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
          <div className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-full ${current.color}`} />
            <h5 className="text-base font-bold text-slate-950 sm:text-lg">{current.name}</h5>
          </div>
          <span className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-slate-700 border border-slate-200">
            Energy: {current.caloricDensity}
          </span>
        </div>

        <div className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
          <p>
            <strong className="text-slate-900">Recommended Daily Caloric Share:</strong> {current.range}
          </p>
          <p>
            <strong className="text-slate-900">Common Dietary Sources:</strong> {current.sources}
          </p>
          <p>
            <strong className="text-slate-900">Biological & Physiological Function:</strong> {current.biochemicalRole}
          </p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. ESSENTIAL METAL IONS EXPLORER
// ==========================================
export function MetalIonRolesVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMetal, setSelectedMetal] = useState<string>('Fe');
  const [isPlaying, setIsPlaying] = useState(false);

  useViewportAutoplay(containerRef, () => setIsPlaying(true));

  useEffect(() => {
    if (!isPlaying) return;
    const ionKeys = ['Na', 'K', 'Mg', 'Ca', 'Fe', 'Cu', 'Zn', 'Ni', 'Co', 'Cr'];
    const timer = setInterval(() => {
      setSelectedMetal((curr) => {
        const nextIdx = (ionKeys.indexOf(curr) + 1) % ionKeys.length;
        return ionKeys[nextIdx];
      });
    }, 3500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const metals: Record<
    string,
    {
      name: string;
      ion: string;
      type: 'Major Cation' | 'Essential Trace Metal';
      location: string;
      primaryEnzymes: string;
      physiologicalRole: string;
      deficiency: string;
      excess: string;
    }
  > = {
    Na: {
      name: 'Sodium',
      ion: 'Na⁺',
      type: 'Major Cation',
      location: 'Principal extracellular fluid cation (plasma [Na⁺] 135–145 mM)',
      primaryEnzymes: 'Activates Na⁺/K⁺-ATPase, Na⁺/H⁺ exchangers',
      physiologicalRole: 'Regulates extracellular osmotic volume, generates depolarization phase of action potentials, and drives secondary active cotransport (SGLT).',
      deficiency: 'Hyponatremia: confusion, muscle spasms, cerebral edema, hypotension.',
      excess: 'Hypernatremia: hypertension, fluid retention, cellular dehydration.'
    },
    K: {
      name: 'Potassium',
      ion: 'K⁺',
      type: 'Major Cation',
      location: 'Principal intracellular fluid cation ([K⁺] 140–150 mM)',
      primaryEnzymes: 'Pyruvate kinase, protein translation machinery',
      physiologicalRole: 'Establishes resting membrane potential (-70 mV), mediates repolarization of heart/nerve action potentials, controls cell volume.',
      deficiency: 'Hypokalemia: muscle weakness, paralytic ileus, fatal cardiac arrhythmias.',
      excess: 'Hyperkalemia: peaked T-waves, ventricular fibrillation, cardiac arrest.'
    },
    Mg: {
      name: 'Magnesium',
      ion: 'Mg²⁺',
      type: 'Major Cation',
      location: 'Intracellular organelles, bones, and chloroplasts',
      primaryEnzymes: 'All kinases, ATPases, DNA/RNA polymerases (as Mg-ATP²⁻ chelate)',
      physiologicalRole: 'Chelates ATP to enable enzymatic phosphate transfer; central metal of chlorophyll; stabilizes ribosomal subunits (30S + 50S) and DNA double helix.',
      deficiency: 'Hypomagnesemia: neuromuscular hyper-excitability, tetany, muscle tremors.',
      excess: 'Hypermagnesemia: hypotension, depressed reflexes, respiratory depression.'
    },
    Ca: {
      name: 'Calcium',
      ion: 'Ca²⁺',
      type: 'Major Cation',
      location: 'Bones (hydroxyapatite), teeth, blood plasma (9–11 mg/dL)',
      primaryEnzymes: 'Calmodulin, Factor IV in blood clotting, troponin C',
      physiologicalRole: 'Forms bone hydroxyapatite lattice; acts as intracellular second messenger triggering muscle contraction and neurotransmitter release; plant middle lamella (calcium pectate).',
      deficiency: 'Hypocalcemia: rickets in children, osteomalacia/osteoporosis in adults, tetany.',
      excess: 'Hypercalcemia: nephrolithiasis (kidney stones), bone pain, cardiac calcification.'
    },
    Fe: {
      name: 'Iron',
      ion: 'Fe²⁺ / Fe³⁺',
      type: 'Essential Trace Metal',
      location: 'Erythrocytes (haemoglobin), muscle (myoglobin), liver (ferritin)',
      primaryEnzymes: 'Cytochromes a/b/c, catalase, peroxidase, ribonucleotide reductase',
      physiologicalRole: 'Reversible O₂ transport and storage; shuttles electrons in mitochondrial respiratory chain; essential for bacterial nitrogenase.',
      deficiency: 'Microcytic hypochromic anemia, fatigue, pallor, impaired cognition.',
      excess: 'Hemochromatosis: bronze diabetes, liver cirrhosis, cardiomyopathy.'
    },
    Cu: {
      name: 'Copper',
      ion: 'Cu⁺ / Cu²⁺',
      type: 'Essential Trace Metal',
      location: 'Liver, brain, ceruloplasmin in plasma',
      primaryEnzymes: 'Cytochrome c oxidase (Complex IV), Cu,Zn-SOD, tyrosinase, lysyl oxidase',
      physiologicalRole: 'Terminal electron transfer reducing O₂ to H₂O; melanin pigment synthesis; collagen/elastin crosslinking; free radical scavenging.',
      deficiency: 'Menkes disease, microcytic anemia, arterial aneurysm rupture.',
      excess: "Wilson's disease: copper accumulation in liver and basal ganglia, Kayser-Fleischer rings."
    },
    Zn: {
      name: 'Zinc',
      ion: 'Zn²⁺',
      type: 'Essential Trace Metal',
      location: 'Prostate, bones, muscle, pancreas (insulin storage granules)',
      primaryEnzymes: 'Carbonic anhydrase, alcohol dehydrogenase, carboxypeptidase, zinc fingers',
      physiologicalRole: 'Catalyzes CO₂/HCO₃⁻ hydration; stabilizes DNA transcription factors via zinc-finger domains; stabilizes insulin hexamers; epithelial wound healing.',
      deficiency: 'Acrodermatitis enteropathica, severe growth retardation, hypogonadism, alopecia.',
      excess: 'Nausea, vomiting, competitive inhibition of copper and iron absorption.'
    },
    Ni: {
      name: 'Nickel',
      ion: 'Ni²⁺',
      type: 'Essential Trace Metal',
      location: 'Trace amounts in tissues and intestinal mucosa',
      primaryEnzymes: 'Urease (plants/bacteria), hydrogenases, carbon monoxide dehydrogenase',
      physiologicalRole: 'Hydrolyzes urea to ammonia and carbamate; assists in dietary iron absorption and stabilizes RNA conformation.',
      deficiency: 'Impaired iron absorption, abnormal liver metabolism in experimental models.',
      excess: 'Potent contact dermatitis (nickel allergy); nickel carbonyl is a lung carcinogen.'
    },
    Co: {
      name: 'Cobalt',
      ion: 'Co²⁺',
      type: 'Essential Trace Metal',
      location: 'Central coordinated metal of Vitamin B₁₂ (cobalamin)',
      primaryEnzymes: 'Methionine synthase, methylmalonyl-CoA mutase',
      physiologicalRole: 'Forms the cobalt-carbon bond in coenzyme B₁₂; essential for erythropoiesis (RBC maturation) and myelin sheath maintenance in neurons.',
      deficiency: 'Pernicious anemia (megaloblastic anemia), subacute combined spinal cord degeneration.',
      excess: 'Polycythemia (excessive RBC production), cardiomyopathy, goitre.'
    },
    Cr: {
      name: 'Chromium',
      ion: 'Cr³⁺',
      type: 'Essential Trace Metal',
      location: 'Tissues bound in the Glucose Tolerance Factor (GTF)',
      primaryEnzymes: 'Potentiates insulin receptor tyrosine kinase activity',
      physiologicalRole: 'Enhances cellular sensitivity to insulin, promoting glucose uptake, glycogen synthesis, and fatty acid metabolism.',
      deficiency: 'Impaired glucose tolerance, insulin resistance, peripheral neuropathy.',
      excess: 'Hexavalent Cr(VI) (chromates) is a severe mutagen and carcinogen.'
    }
  };

  const curr = metals[selectedMetal];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-900 uppercase tracking-wide">
            Biochemical Matrix & Metalloenzymes
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Ten Essential Metal Ions in Biological Systems
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-800 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-indigo-900 transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Auto Cycle'}
          </button>
          <span className="hidden sm:inline text-xs font-semibold text-slate-500">
            Click an element symbol to inspect biological roles
          </span>
        </div>
      </div>

      {/* Element Selector Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {Object.entries(metals).map(([sym, item]) => (
          <button
            key={sym}
            type="button"
            onClick={() => setSelectedMetal(sym)}
            className={`rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
              selectedMetal === sym
                ? 'bg-indigo-800 text-white shadow-xs border-indigo-900'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50'
            }`}
          >
            {item.name} ({item.ion})
          </button>
        ))}
      </div>

      {/* Selected Metal Detailed Dossier */}
      <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/30 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-3">
          <div>
            <span className="rounded-md bg-indigo-200/70 px-2.5 py-0.5 text-[11px] font-bold text-indigo-950">
              {curr.type}
            </span>
            <h5 className="mt-1 text-xl font-bold text-slate-950">
              {curr.name} ({curr.ion})
            </h5>
          </div>
          <span className="text-xs text-slate-600 font-medium">{curr.location}</span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
          <div className="rounded-xl border border-indigo-100 bg-white p-4">
            <p className="font-bold text-indigo-950 mb-1">Key Metalloenzymes & Coordination Complexes:</p>
            <p className="text-slate-700 leading-relaxed">{curr.primaryEnzymes}</p>
          </div>
          <div className="rounded-xl border border-indigo-100 bg-white p-4">
            <p className="font-bold text-indigo-950 mb-1">Primary Biological & Physiological Roles:</p>
            <p className="text-slate-700 leading-relaxed">{curr.physiologicalRole}</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <p className="font-bold text-amber-950 mb-1">Deficiency Disorders:</p>
            <p className="text-amber-900 leading-relaxed">{curr.deficiency}</p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
            <p className="font-bold text-rose-950 mb-1">Excess / Toxicity Manifestations:</p>
            <p className="text-rose-900 leading-relaxed">{curr.excess}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. HEAVY METAL TOXICITY MECHANISMS
// ==========================================
export function HeavyMetalToxicityVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedToxicMetal, setSelectedToxicMetal] = useState<'As' | 'Hg' | 'Pb' | 'Cd' | 'Fe'>('Hg');
  const [isPlaying, setIsPlaying] = useState(false);

  useViewportAutoplay(containerRef, () => setIsPlaying(true));

  useEffect(() => {
    if (!isPlaying) return;
    const metals: ('As' | 'Hg' | 'Pb' | 'Cd' | 'Fe')[] = ['Hg', 'Pb', 'Cd', 'As', 'Fe'];
    const timer = setInterval(() => {
      setSelectedToxicMetal((curr) => {
        const nextIdx = (metals.indexOf(curr) + 1) % metals.length;
        return metals[nextIdx];
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const toxicMetals = {
    Hg: {
      name: 'Mercury (Hg)',
      form: 'Methylmercury (CH₃Hg⁺), Elemental Hg⁰',
      target: 'Brain, Cerebellum, Central Nervous System',
      disease: 'Minamata Disease & Congenital Neuropathy',
      mechanism: 'Methylmercury mimics methionine, crosses the blood-brain barrier via LAT1 transporters, binds to cysteine -SH groups, and causes widespread neuronal apoptosis, visual constriction, and sensory ataxia.',
      color: 'border-purple-300 bg-purple-50'
    },
    Pb: {
      name: 'Lead (Pb)',
      form: 'Plumbous cation (Pb²⁺)',
      target: 'Bone marrow (erythropoiesis), Peripheral Nerves, Brain',
      disease: 'Saturnism, Radial Nerve Wrist Drop, Anemia',
      mechanism: 'Inactivates sulfhydryl-containing enzymes of heme biosynthesis (ALAD and ferrochelatase), causing microcytic sideroblastic anemia with basophilic stippling; demyelinates motor nerves causing bilateral wrist drop; impairs pediatric IQ.',
      color: 'border-slate-300 bg-slate-100'
    },
    Cd: {
      name: 'Cadmium (Cd)',
      form: 'Cadmium cation (Cd²⁺)',
      target: 'Renal Proximal Tubules, Skeletal Bones, Lungs',
      disease: 'Itai-Itai Disease & Acute Respiratory Distress (ARDS)',
      mechanism: 'Accumulates in renal cortex bound to metallothionein, destroying proximal tubule reabsorption (calcium wasting) and blocking Vitamin D 1-α-hydroxylation, producing painful osteomalacia, multiple fractures, and emphysema.',
      color: 'border-amber-300 bg-amber-50'
    },
    As: {
      name: 'Arsenic (As)',
      form: 'Trivalent Arsenite (As³⁺), Arsenate (As⁵⁺)',
      target: 'Cellular Aerobic Metabolism, Skin, Peripheral Vessels',
      disease: 'Arsenicosis, Hyperkeratosis, Blackfoot Disease',
      mechanism: 'As³⁺ binds vicinal dithiols of dihydrolipoic acid, permanently inactivating pyruvate dehydrogenase and shutting down cellular respiration; As⁵⁺ uncouples oxidative phosphorylation (arsenolysis); causes gangrene and visceral cancers.',
      color: 'border-rose-300 bg-rose-50'
    },
    Fe: {
      name: 'Iron (Fe)',
      form: 'Unbound Ferrous cation (Fe²⁺)',
      target: 'Liver parenchyma, Heart, Pancreas, GI Tract',
      disease: 'Hemochromatosis (Bronze Diabetes) & Fenton ROS',
      mechanism: 'Free iron catalyzes the Fenton reaction (Fe²⁺ + H₂O₂ ──► Fe³⁺ + OH• + OH⁻), generating cytotoxic hydroxyl radicals that peroxidize cellular lipid membranes, triggering hepatic cirrhosis, heart failure, and diabetes.',
      color: 'border-orange-300 bg-orange-50'
    }
  };

  const current = toxicMetals[selectedToxicMetal];

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-rose-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="rounded-md bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-900 uppercase tracking-wide">
            Cellular Toxicology & Environmental Hazards
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-slate-950 sm:text-xl">
            Mechanisms of Heavy Metal Poisoning
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-800 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-rose-900 transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Auto Cycle'}
          </button>
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-rose-800 font-bold">
            <ShieldAlert className="h-4 w-4" />
            High-Yield NEB Toxicology
          </div>
        </div>
      </div>

      {/* Toxic Metal Buttons */}
      <div className="mt-5 flex flex-wrap gap-2">
        {(['Hg', 'Pb', 'Cd', 'As', 'Fe'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedToxicMetal(key)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
              selectedToxicMetal === key
                ? 'bg-rose-800 text-white shadow-xs border-rose-900'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-rose-50'
            }`}
          >
            {toxicMetals[key].name}
          </button>
        ))}
      </div>

      {/* Active Toxic Profile */}
      <div className={`mt-6 rounded-2xl border p-5 sm:p-6 ${current.color}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-900">
              Major Clinical Condition:
            </span>
            <h5 className="text-xl font-bold text-slate-950 mt-0.5">{current.disease}</h5>
          </div>
          <span className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-slate-700 border border-slate-200">
            Active Chemical Form: {current.form}
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-bold text-slate-950 mb-1">Primary Target Tissues & Organs:</p>
            <p className="text-slate-700">{current.target}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-bold text-slate-950 mb-1">Biochemical Mechanism of Toxicity:</p>
            <p className="text-slate-700 leading-relaxed">{current.mechanism}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MASTER DISPATCHER WRAPPER COMPONENT
// ==========================================
export function ChemistryUnit11Visual({ type }: { type?: string }) {
  switch (type) {
    case 'nak-pump':
      return <NaKATPasePumpVisual />;
    case 'sglt-cotransport':
      return <SodiumGlucoseCotransportVisual />;
    case 'macronutrients':
      return <NutrientDistributionVisual />;
    case 'metal-roles':
      return <MetalIonRolesVisual />;
    case 'heavy-metals':
      return <HeavyMetalToxicityVisual />;
    default:
      return null;
  }
}
