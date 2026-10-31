'use client';

import { useState } from 'react';

type Unit9VisualType =
  | 'hydrogen-isotopes'
  | 'oxides-classification'
  | 'ozone-chemistry'
  | 'nitrogen-chemistry'
  | 'halogen-chemistry'
  | 'carbon-allotropes'
  | 'phosphorus-phosphine'
  | 'kipps-apparatus';

interface CaptionInfo {
  title: string;
  description: string;
  caption: string;
}

const captions: Record<Unit9VisualType, CaptionInfo> = {
  'hydrogen-isotopes': {
    title: 'Isotopes of Hydrogen & Fuel Cell Electrochemistry',
    description: 'Compares Protium, Deuterium, and Tritium nuclear structures alongside the H2-O2 fuel cell continuous conversion mechanism.',
    caption: 'Protium has 0 neutrons, Deuterium has 1, Tritium has 2 (radioactive beta emitter). The H2-O2 fuel cell generates clean electrical work with pure water as the sole byproduct.'
  },
  'oxides-classification': {
    title: 'Oxide Classification Matrix & H2O2 Open-Book Geometry',
    description: 'Categorizes acidic, basic, amphoteric, neutral, peroxides, and mixed oxides with the 3D non-planar dihedral geometry of hydrogen peroxide.',
    caption: 'H2O2 possesses an open-book structure with a dihedral angle of 111.5° in the gas phase (90.2° in crystals due to hydrogen bonding).'
  },
  'ozone-chemistry': {
    title: 'Siemens Ozonizer & Stratospheric Ozone Depletion Cycle',
    description: 'Silent electric discharge conversion of O2 to O3 and catalytic destruction cycle by chlorine free radicals (CFCs).',
    caption: 'Silent discharge avoids hot spark spikes that decompose ozone. A single stratospheric chlorine radical catalytically destroys over 100,000 ozone molecules.'
  },
  'nitrogen-chemistry': {
    title: 'Ammonia Fountain Experiment & Ostwald Process for HNO3',
    description: 'Vacuum-driven blue litmus fountain demonstrating extreme solubility and basicity of NH3, alongside Ostwald catalytic oxidation of NH3 to HNO3.',
    caption: 'Water dissolves over 700 times its volume of NH3, creating a partial vacuum. Ostwald oxidation uses Pt/Rh gauze at 800°C to manufacture nitric acid.'
  },
  'halogen-chemistry': {
    title: 'Halogen Periodic Trends & Halide Ion Confirmatory Tests',
    description: 'Oxidizing power (F2 > Cl2 > Br2 > I2) and qualitative identification of chloride, bromide, and iodide with silver nitrate.',
    caption: 'AgCl is curdy white and soluble in dilute NH4OH; AgBr is pale yellow and sparingly soluble; AgI is canary yellow and completely insoluble.'
  },
  'carbon-allotropes': {
    title: 'Allotropes of Carbon: Diamond, Graphite & Fullerene C60',
    description: 'Interactive comparison between sp3 3D tetrahedral diamond, sp2 planar layered graphite, and the C60 buckyball cage (12 pentagons, 20 hexagons).',
    caption: 'Diamond is an ultra-hard insulator with localized sigma bonds; graphite has delocalized pi electrons and sliding sheets; C60 is an aromatic spherical cage.'
  },
  'phosphorus-phosphine': {
    title: 'Phosphorus Allotropes & Spontaneous Combustibility of Phosphine',
    description: 'Tetrahedral P4 with 60° bond angle strain vs red polymeric phosphorus, and vortex ring formation by diphosphine impurity in PH3.',
    caption: 'Angular strain in white P4 causes extreme reactivity. P2H4 impurity in laboratory PH3 ignites spontaneously in air, forming rotating toroidal P4O10 smoke rings.'
  },
  'kipps-apparatus': {
    title: "Kipp's Apparatus: Interactive Intermittent H2S Generation",
    description: "Automatic pressure-regulated generation of hydrogen sulphide: opening the tap allows acid to contact FeS; closing the tap builds gas pressure to push acid away.",
    caption: "Automatic intermittent supply: Gas pressure depresses the acid into the bottom and top bulbs, separating it from FeS and halting reaction without wasting reagents."
  }
};

export function ChemistryUnit9Visual({ type }: { type: Unit9VisualType }) {
  const [playing, setPlaying] = useState(true);
  const [replay, setReplay] = useState(0);

  // Interactive states for specific visuals
  const [kippsTapOpen, setKippsTapOpen] = useState(true);
  const [selectedAllotrope, setSelectedAllotrope] = useState<'diamond' | 'graphite' | 'fullerene'>('diamond');
  const [activeOxideCategory, setActiveOxideCategory] = useState<'acidic' | 'basic' | 'amphoteric' | 'peroxide'>('amphoteric');

  const info = captions[type];

  return (
    <figure
      className="my-6 min-w-0 rounded-2xl border border-sky-100 bg-[#fbfbfa] p-3 sm:p-5 shadow-sm"
      aria-label={info.title}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="inline-block rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-bold text-sky-800 uppercase tracking-wider mb-1">
            Unit 9 Interactive Science Visual
          </span>
          <h4 className="text-base font-bold text-slate-900">{info.title}</h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            aria-pressed={playing}
            className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-900 shadow-xs hover:bg-sky-50 transition-colors"
          >
            {playing ? 'Pause Animation' : 'Play Animation'}
          </button>
          <button
            type="button"
            onClick={() => {
              setReplay((v) => v + 1);
              setPlaying(true);
            }}
            className="rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-sky-900 shadow-xs hover:bg-sky-50 transition-colors"
          >
            Replay
          </button>
        </div>
      </div>

      <style>{`
        @keyframes u9-pulse { 0%, 100% { transform: scale(1); opacity: 0.9; } 50% { transform: scale(1.05); opacity: 1; } }
        @keyframes u9-flow { 0% { stroke-dashoffset: 60; } 100% { stroke-dashoffset: 0; } }
        @keyframes u9-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes u9-fountain { 0% { height: 0; opacity: 0.2; } 60% { height: 90px; opacity: 0.9; } 100% { height: 95px; opacity: 1; } }
        @keyframes u9-vortex { 0% { transform: scale(0.6) translateY(0); opacity: 1; } 100% { transform: scale(1.5) translateY(-35px); opacity: 0; } }

        .u9-pulse { animation: u9-pulse 3s ease-in-out infinite; }
        .u9-flow { animation: u9-flow 1.5s linear infinite; stroke-dasharray: 8, 4; }
        .u9-float { animation: u9-float 3s ease-in-out infinite; }
        .u9-vortex { animation: u9-vortex 2.5s ease-out infinite; transform-origin: center; }

        .u9-paused * {
          animation-play-state: paused !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .u9-pulse, .u9-flow, .u9-float, .u9-vortex {
            animation: none !important;
          }
        }
      `}</style>

      <svg
        key={replay}
        viewBox="0 0 680 290"
        role="img"
        aria-labelledby={`u9-${type}-title u9-${type}-desc`}
        className={`mx-auto mt-4 h-auto w-full max-w-3xl ${playing ? '' : 'u9-paused'}`}
      >
        <title id={`u9-${type}-title`}>{info.title}</title>
        <desc id={`u9-${type}-desc`}>{info.description}</desc>

        {/* 1. Hydrogen Isotopes & Fuel Cell */}
        {type === 'hydrogen-isotopes' && (
          <g>
            {/* Protium */}
            <g transform="translate(40, 30)">
              <rect x="0" y="0" width="160" height="210" rx="12" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="2" />
              <text x="80" y="28" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="bold">Protium (¹₁H)</text>
              <circle cx="80" cy="95" r="50" fill="none" stroke="#94a3b8" strokeDasharray="3,3" />
              <circle cx="80" cy="95" r="16" fill="#ef4444" />
              <text x="80" y="100" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">1p</text>
              <circle cx="80" cy="45" r="7" fill="#3b82f6" className="u9-pulse" />
              <text x="80" y="49" textAnchor="middle" fill="#fff" fontSize="9">e⁻</text>
              <text x="80" y="170" textAnchor="middle" fill="#334155" fontSize="12">0 Neutrons</text>
              <text x="80" y="190" textAnchor="middle" fill="#64748b" fontSize="11">99.986% Abundance</text>
            </g>

            {/* Deuterium */}
            <g transform="translate(220, 30)">
              <rect x="0" y="0" width="160" height="210" rx="12" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="2" />
              <text x="80" y="28" textAnchor="middle" fill="#1d4ed8" fontSize="14" fontWeight="bold">Deuterium (²₁H / D)</text>
              <circle cx="80" cy="95" r="50" fill="none" stroke="#94a3b8" strokeDasharray="3,3" />
              <circle cx="73" cy="95" r="15" fill="#ef4444" />
              <text x="73" y="100" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">1p</text>
              <circle cx="91" cy="95" r="15" fill="#64748b" />
              <text x="91" y="100" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">1n</text>
              <circle cx="80" cy="45" r="7" fill="#3b82f6" className="u9-pulse" />
              <text x="80" y="49" textAnchor="middle" fill="#fff" fontSize="9">e⁻</text>
              <text x="80" y="170" textAnchor="middle" fill="#334155" fontSize="12">1 Neutron (Heavy)</text>
              <text x="80" y="190" textAnchor="middle" fill="#64748b" fontSize="11">0.014% — D₂O Moderator</text>
            </g>

            {/* Tritium */}
            <g transform="translate(400, 30)">
              <rect x="0" y="0" width="160" height="210" rx="12" fill="#fef2f2" stroke="#fecaca" strokeWidth="2" />
              <text x="80" y="28" textAnchor="middle" fill="#b91c1c" fontSize="14" fontWeight="bold">Tritium (³₁H / T)</text>
              <circle cx="80" cy="95" r="50" fill="none" stroke="#94a3b8" strokeDasharray="3,3" />
              <circle cx="70" cy="88" r="14" fill="#ef4444" />
              <text x="70" y="93" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">1p</text>
              <circle cx="90" cy="88" r="14" fill="#64748b" />
              <text x="90" y="93" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">1n</text>
              <circle cx="80" cy="106" r="14" fill="#64748b" />
              <text x="80" y="111" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">1n</text>
              <circle cx="80" cy="45" r="7" fill="#3b82f6" className="u9-pulse" />
              <text x="80" y="49" textAnchor="middle" fill="#fff" fontSize="9">e⁻</text>
              <text x="80" y="170" textAnchor="middle" fill="#b91c1c" fontSize="12" fontWeight="bold">Radioactive (β⁻)</text>
              <text x="80" y="190" textAnchor="middle" fill="#64748b" fontSize="11">t½ = 12.33 Years</text>
            </g>

            {/* Right Summary Badge */}
            <g transform="translate(580, 50)">
              <rect x="0" y="0" width="85" height="170" rx="10" fill="#ecfdf5" stroke="#a7f3d0" />
              <text x="42" y="30" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="bold">Fuel Cell</text>
              <text x="42" y="60" textAnchor="middle" fill="#065f46" fontSize="11">2H₂ + O₂</text>
              <text x="42" y="80" textAnchor="middle" fill="#065f46" fontSize="11">↓</text>
              <text x="42" y="100" textAnchor="middle" fill="#065f46" fontSize="11">2H₂O + e⁻</text>
              <text x="42" y="130" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="bold">E° = +1.23V</text>
              <text x="42" y="150" textAnchor="middle" fill="#047857" fontSize="10">η ≈ 70%</text>
            </g>
          </g>
        )}

        {/* 2. Oxides Classification & H2O2 Open-Book */}
        {type === 'oxides-classification' && (
          <g>
            {/* Oxides quadrants */}
            <g transform="translate(30, 25)">
              <rect x="0" y="0" width="300" height="225" rx="14" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
              <text x="150" y="24" textAnchor="middle" fill="#1e293b" fontSize="14" fontWeight="bold">Chemical Classification of Oxides</text>

              <rect x="15" y="40" width="130" height="80" rx="8" fill="#fef2f2" stroke="#fca5a5" />
              <text x="80" y="60" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="bold">Acidic Oxides</text>
              <text x="80" y="80" textAnchor="middle" fill="#450a0a" fontSize="11">CO₂, SO₂, P₄O₁₀</text>
              <text x="80" y="102" textAnchor="middle" fill="#7f1d1d" fontSize="10">+ H₂O → Oxyacids</text>

              <rect x="155" y="40" width="130" height="80" rx="8" fill="#eff6ff" stroke="#93c5fd" />
              <text x="220" y="60" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="bold">Basic Oxides</text>
              <text x="220" y="80" textAnchor="middle" fill="#172554" fontSize="11">CaO, Na₂O, MgO</text>
              <text x="220" y="102" textAnchor="middle" fill="#1e3a8a" fontSize="10">+ Acid → Salt + H₂O</text>

              <rect x="15" y="130" width="130" height="80" rx="8" fill="#f0fdf4" stroke="#86efac" />
              <text x="80" y="150" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="bold">Amphoteric</text>
              <text x="80" y="170" textAnchor="middle" fill="#14532d" fontSize="11">ZnO, Al₂O₃, PbO</text>
              <text x="80" y="192" textAnchor="middle" fill="#15803d" fontSize="10">Reacts with both</text>

              <rect x="155" y="130" width="130" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
              <text x="220" y="150" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="bold">Neutral & Peroxides</text>
              <text x="220" y="170" textAnchor="middle" fill="#334155" fontSize="11">CO, NO (Neutral)</text>
              <text x="220" y="192" textAnchor="middle" fill="#475569" fontSize="10">H₂O₂, BaO₂ (O₂²⁻, −1)</text>
            </g>

            {/* H2O2 Open-book diagram */}
            <g transform="translate(360, 25)">
              <rect x="0" y="0" width="290" height="225" rx="14" fill="#fafaf9" stroke="#d6d3d1" strokeWidth="2" />
              <text x="145" y="24" textAnchor="middle" fill="#1c1917" fontSize="14" fontWeight="bold">H₂O₂ Open-Book Geometry</text>

              {/* Book covers isometric */}
              <polygon points="145,115 50,65 50,165 145,205" fill="#f5f5f4" stroke="#78716c" strokeWidth="1.5" />
              <polygon points="145,115 240,65 240,165 145,205" fill="#e7e5e4" stroke="#78716c" strokeWidth="1.5" />

              {/* Central O-O bond */}
              <line x1="145" y1="120" x2="145" y2="190" stroke="#ef4444" strokeWidth="4" />
              <circle cx="145" cy="120" r="10" fill="#ef4444" />
              <circle cx="145" cy="190" r="10" fill="#ef4444" />
              <text x="145" y="124" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">O</text>
              <text x="145" y="194" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">O</text>

              {/* O-H bonds on planes */}
              <line x1="145" y1="120" x2="85" y2="90" stroke="#3b82f6" strokeWidth="3" />
              <circle cx="85" cy="90" r="7" fill="#3b82f6" />
              <text x="85" y="94" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">H</text>

              <line x1="145" y1="190" x2="205" y2="140" stroke="#3b82f6" strokeWidth="3" />
              <circle cx="205" cy="140" r="7" fill="#3b82f6" />
              <text x="205" y="144" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">H</text>

              <text x="145" y="55" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="bold">Dihedral Angle: 111.5° (Gas)</text>
              <text x="145" y="70" textAnchor="middle" fill="#64748b" fontSize="10">O-O = 147.5 pm | O-H = 95.0 pm</text>
            </g>
          </g>
        )}

        {/* 3. Ozone Chemistry & CFC catalytic cycle */}
        {type === 'ozone-chemistry' && (
          <g>
            {/* Siemens Ozonizer schematic */}
            <g transform="translate(30, 30)">
              <rect x="0" y="0" width="300" height="210" rx="12" fill="#fff" stroke="#93c5fd" strokeWidth="2" />
              <text x="150" y="24" textAnchor="middle" fill="#1e3a8a" fontSize="13" fontWeight="bold">Siemens Ozonizer (Silent Discharge)</text>

              {/* Concentric tubes */}
              <rect x="25" y="50" width="250" height="70" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
              <rect x="45" y="65" width="210" height="40" rx="6" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />

              {/* Tinfoil electrodes */}
              <line x1="25" y1="50" x2="275" y2="50" stroke="#f59e0b" strokeWidth="4" />
              <line x1="45" y1="85" x2="255" y2="85" stroke="#f59e0b" strokeWidth="4" />

              {/* Spark gaps / silent discharge */}
              <path d="M55 56v8 M85 56v8 M115 56v8 M145 56v8 M175 56v8 M205 56v8 M235 56v8" stroke="#3b82f6" strokeWidth="2" className="u9-pulse" />
              <path d="M55 106v8 M85 106v8 M115 106v8 M145 106v8 M175 106v8 M205 106v8 M235 106v8" stroke="#3b82f6" strokeWidth="2" className="u9-pulse" />

              <text x="35" y="42" fill="#0284c7" fontSize="11" fontWeight="bold">Pure, Dry O₂ In →</text>
              <text x="200" y="42" fill="#7c3aed" fontSize="11" fontWeight="bold">→ O₃ + O₂ Out (15%)</text>
              <text x="150" y="160" textAnchor="middle" fill="#334155" fontSize="12">3O₂(g) ⇌ 2O₃(g),  ΔH = +284.5 kJ</text>
              <text x="150" y="185" textAnchor="middle" fill="#64748b" fontSize="10">High voltage AC (8,000–10,000 V) without sparks</text>
            </g>

            {/* Catalytic depletion cycle */}
            <g transform="translate(360, 30)">
              <rect x="0" y="0" width="290" height="210" rx="12" fill="#fdf4ff" stroke="#f0abfc" strokeWidth="2" />
              <text x="145" y="24" textAnchor="middle" fill="#86198f" fontSize="13" fontWeight="bold">CFC Stratospheric Catalytic Cycle</text>

              <circle cx="145" cy="115" r="55" fill="none" stroke="#d946ef" strokeWidth="2" strokeDasharray="6,4" className="u9-flow" />

              <rect x="110" y="50" width="70" height="24" rx="6" fill="#fff" stroke="#c026d3" />
              <text x="145" y="66" textAnchor="middle" fill="#86198f" fontSize="11" fontWeight="bold">Cl• Radical</text>

              <rect x="190" y="105" width="80" height="24" rx="6" fill="#fff" stroke="#c026d3" />
              <text x="230" y="121" textAnchor="middle" fill="#86198f" fontSize="10">+ O₃ → ClO• + O₂</text>

              <rect x="20" y="105" width="80" height="24" rx="6" fill="#fff" stroke="#c026d3" />
              <text x="60" y="121" textAnchor="middle" fill="#86198f" fontSize="10">+ O → Cl• + O₂</text>

              <text x="145" y="185" textAnchor="middle" fill="#b91c1c" fontSize="11" fontWeight="bold">Net: O₃ + O → 2O₂</text>
              <text x="145" y="200" textAnchor="middle" fill="#701a75" fontSize="10">1 Cl atom destroys &gt;100,000 O₃ molecules</text>
            </g>
          </g>
        )}

        {/* 4. Nitrogen: Ammonia Fountain & Ostwald */}
        {type === 'nitrogen-chemistry' && (
          <g>
            {/* Ammonia Fountain */}
            <g transform="translate(40, 20)">
              <rect x="0" y="0" width="270" height="230" rx="12" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
              <text x="135" y="22" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">Ammonia Fountain Experiment</text>

              {/* Inverted flask */}
              <circle cx="135" cy="80" r="45" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
              <rect x="127" y="120" width="16" height="35" fill="#e0f2fe" stroke="#0284c7" />

              {/* Fountain jet spray */}
              <line x1="135" y1="125" x2="135" y2="70" stroke="#2563eb" strokeWidth="2" />
              <path d="M135 68 Q120 50 110 70 M135 68 Q150 50 160 70 M135 65 Q135 45 135 75" stroke="#2563eb" strokeWidth="2" className="u9-pulse" />

              {/* Trough at bottom */}
              <rect x="70" y="170" width="130" height="40" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
              <text x="135" y="195" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="bold">Red Litmus Water</text>

              <text x="135" y="55" textAnchor="middle" fill="#1e40af" fontSize="10" fontWeight="bold">Blue Fountain Spray!</text>
              <text x="135" y="222" textAnchor="middle" fill="#475569" fontSize="10">Proves extreme solubility &amp; basicity</text>
            </g>

            {/* Ostwald Oxidation */}
            <g transform="translate(340, 20)">
              <rect x="0" y="0" width="310" height="230" rx="12" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
              <text x="155" y="22" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">Ostwald Process for Nitric Acid</text>

              {/* Flowchart steps */}
              <rect x="20" y="45" width="270" height="45" rx="8" fill="#ecfdf5" stroke="#10b981" />
              <text x="155" y="65" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="bold">1. Catalytic Oxidation (Pt/Rh, 800°C)</text>
              <text x="155" y="80" textAnchor="middle" fill="#047857" fontSize="10">4NH₃ + 5O₂ → 4NO + 6H₂O (ΔH = −905 kJ)</text>

              <rect x="20" y="105" width="270" height="45" rx="8" fill="#eff6ff" stroke="#3b82f6" />
              <text x="155" y="125" textAnchor="middle" fill="#1e40af" fontSize="11" fontWeight="bold">2. Oxidation Chamber (50°C)</text>
              <text x="155" y="140" textAnchor="middle" fill="#1d4ed8" fontSize="10">2NO + O₂ → 2NO₂ (Brown gas)</text>

              <rect x="20" y="165" width="270" height="45" rx="8" fill="#fdf4ff" stroke="#d946ef" />
              <text x="155" y="185" textAnchor="middle" fill="#86198f" fontSize="11" fontWeight="bold">3. Absorption Tower (Quartz packed)</text>
              <text x="155" y="200" textAnchor="middle" fill="#701a75" fontSize="10">3NO₂ + H₂O → 2HNO₃(aq) + NO↑</text>
            </g>
          </g>
        )}

        {/* 5. Halogen Chemistry & AgNO3 tests */}
        {type === 'halogen-chemistry' && (
          <g>
            {/* Periodic Trends with Visual Indicator Arrows */}
            <g transform="translate(30, 25)">
              <rect x="0" y="0" width="295" height="225" rx="12" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
              <text x="147" y="22" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">Group 17 Halogen Periodic Trends</text>

              {/* Halogen cards */}
              {['F₂ (Pale Yellow Gas)', 'Cl₂ (Greenish-Yellow Gas)', 'Br₂ (Red-Brown Liquid)', 'I₂ (Violet-Black Solid)'].map((h, i) => (
                <g key={h} transform={`translate(38, ${38 + i * 38})`}>
                  <rect x="0" y="0" width="218" height="32" rx="6" fill={['#fef9c3', '#ecfdf5', '#ffedd5', '#f3e8ff'][i]} stroke="#cbd5e1" />
                  <text x="10" y="20" fill="#1e293b" fontSize="10.5" fontWeight="bold">{h}</text>
                  <text x="208" y="20" textAnchor="end" fill="#64748b" fontSize="9.5">
                    {['E° = +2.87V', 'ΔH_eg = −349 kJ', 'Volatile liquid', 'Sublimes readily'][i]}
                  </text>
                </g>
              ))}

              {/* Left Upward Arrow: Electronegativity & Oxidizing Power */}
              <line x1="20" y1="185" x2="20" y2="45" stroke="#059669" strokeWidth="2.5" />
              <polygon points="20,38 16,48 24,48" fill="#059669" />
              <text x="12" y="115" textAnchor="middle" fill="#065f46" fontSize="8" fontWeight="bold" transform="rotate(-90 12 115)">
                ↑ Oxidizing Power &amp; Electronegativity (F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂)
              </text>

              {/* Right Downward Arrow: Atomic Radius & Density */}
              <line x1="275" y1="45" x2="275" y2="185" stroke="#0284c7" strokeWidth="2.5" />
              <polygon points="275,192 271,182 279,182" fill="#0284c7" />
              <text x="283" y="115" textAnchor="middle" fill="#0369a1" fontSize="8" fontWeight="bold" transform="rotate(90 283 115)">
                ↓ Atomic Radius &amp; Boiling Point (I₂ &gt; Br₂ &gt; Cl₂ &gt; F₂)
              </text>

              {/* Bottom Summary Bar */}
              <rect x="15" y="194" width="265" height="24" rx="5" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />
              <text x="147" y="210" textAnchor="middle" fill="#166534" fontSize="9.5" fontWeight="bold">
                EA Anomaly: Cl₂ (−349 kJ) &gt; F₂ (−333 kJ) due to 2p repulsion
              </text>
            </g>

            {/* AgNO3 Test Tubes */}
            <g transform="translate(350, 25)">
              <rect x="0" y="0" width="300" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              <text x="150" y="22" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">AgNO₃ Halide Precipitation Tests</text>

              {/* Tube 1: Cl- */}
              <g transform="translate(30, 45)">
                <rect x="0" y="0" width="55" height="120" rx="8" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                <rect x="2" y="55" width="51" height="63" rx="6" fill="#f8fafc" />
                <circle cx="27" cy="85" r="14" fill="#e2e8f0" stroke="#cbd5e1" />
                <text x="27" y="145" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">AgCl</text>
                <text x="27" y="160" textAnchor="middle" fill="#0284c7" fontSize="9">Curdy White</text>
                <text x="27" y="172" textAnchor="middle" fill="#16a34a" fontSize="9">Sol. in dil</text>
                <text x="27" y="183" textAnchor="middle" fill="#16a34a" fontSize="9">NH₄OH</text>
              </g>

              {/* Tube 2: Br- */}
              <g transform="translate(120, 45)">
                <rect x="0" y="0" width="55" height="120" rx="8" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                <rect x="2" y="55" width="51" height="63" rx="6" fill="#fef9c3" />
                <circle cx="27" cy="85" r="14" fill="#fde047" stroke="#eab308" />
                <text x="27" y="145" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">AgBr</text>
                <text x="27" y="160" textAnchor="middle" fill="#ca8a04" fontSize="9">Pale Yellow</text>
                <text x="27" y="172" textAnchor="middle" fill="#d97706" fontSize="9">Spar. sol in</text>
                <text x="27" y="183" textAnchor="middle" fill="#d97706" fontSize="9">dil NH₄OH</text>
              </g>

              {/* Tube 3: I- */}
              <g transform="translate(210, 45)">
                <rect x="0" y="0" width="55" height="120" rx="8" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
                <rect x="2" y="55" width="51" height="63" rx="6" fill="#fef08a" />
                <circle cx="27" cy="85" r="14" fill="#eab308" stroke="#ca8a04" />
                <text x="27" y="145" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">AgI</text>
                <text x="27" y="160" textAnchor="middle" fill="#a16207" fontSize="9">Bright Yellow</text>
                <text x="27" y="172" textAnchor="middle" fill="#dc2626" fontSize="9">Insoluble in</text>
                <text x="27" y="183" textAnchor="middle" fill="#dc2626" fontSize="9">NH₄OH</text>
              </g>
            </g>
          </g>
        )}

        {/* 6. Carbon Allotropes */}
        {type === 'carbon-allotropes' && (
          <g>
            {/* Diamond */}
            <g transform="translate(30, 25)">
              <rect
                x="0"
                y="0"
                width="195"
                height="225"
                rx="12"
                fill={selectedAllotrope === 'diamond' ? '#ecfdf5' : '#fff'}
                stroke={selectedAllotrope === 'diamond' ? '#059669' : '#cbd5e1'}
                strokeWidth={selectedAllotrope === 'diamond' ? '2.5' : '1.5'}
                className="cursor-pointer"
                onClick={() => setSelectedAllotrope('diamond')}
              />
              <text x="97" y="25" textAnchor="middle" fill="#065f46" fontSize="14" fontWeight="bold">Diamond (sp³)</text>
              <g transform="translate(45, 45)">
                <circle cx="50" cy="50" r="12" fill="#059669" />
                <circle cx="15" cy="15" r="9" fill="#10b981" />
                <circle cx="85" cy="15" r="9" fill="#10b981" />
                <circle cx="30" cy="95" r="9" fill="#10b981" />
                <circle cx="75" cy="95" r="9" fill="#10b981" />
                <line x1="50" y1="50" x2="15" y2="15" stroke="#047857" strokeWidth="2.5" />
                <line x1="50" y1="50" x2="85" y2="15" stroke="#047857" strokeWidth="2.5" />
                <line x1="50" y1="50" x2="30" y2="95" stroke="#047857" strokeWidth="2.5" />
                <line x1="50" y1="50" x2="75" y2="95" stroke="#047857" strokeWidth="2.5" />
              </g>
              <text x="97" y="170" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="bold">3D Tetrahedral Network</text>
              <text x="97" y="190" textAnchor="middle" fill="#475569" fontSize="10">C-C = 154 pm | 109°28′</text>
              <text x="97" y="208" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="bold">Hardest Natural Mineral</text>
            </g>

            {/* Graphite (Properly Sized & Layered) */}
            <g transform="translate(242, 25)">
              <rect
                x="0"
                y="0"
                width="195"
                height="225"
                rx="12"
                fill={selectedAllotrope === 'graphite' ? '#f0f9ff' : '#fff'}
                stroke={selectedAllotrope === 'graphite' ? '#0284c7' : '#cbd5e1'}
                strokeWidth={selectedAllotrope === 'graphite' ? '2.5' : '1.5'}
                className="cursor-pointer"
                onClick={() => setSelectedAllotrope('graphite')}
              />
              <text x="97" y="25" textAnchor="middle" fill="#0369a1" fontSize="14" fontWeight="bold">Graphite (sp²)</text>
              <g transform="translate(18, 42)">
                {/* Top Graphene Sheet (Layer 1) */}
                <polygon points="30,22 60,12 90,22 90,48 60,58 30,48" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                <polygon points="90,22 120,12 150,22 150,48 120,58 90,48" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                {/* Carbon atoms on Layer 1 */}
                <circle cx="30" cy="22" r="3.5" fill="#0369a1" />
                <circle cx="60" cy="12" r="3.5" fill="#0369a1" />
                <circle cx="90" cy="22" r="3.5" fill="#0369a1" />
                <circle cx="120" cy="12" r="3.5" fill="#0369a1" />
                <circle cx="150" cy="22" r="3.5" fill="#0369a1" />
                <circle cx="60" cy="58" r="3.5" fill="#0369a1" />
                <circle cx="120" cy="58" r="3.5" fill="#0369a1" />

                {/* Van der Waals Interlayer Bonds (Dashed lines, 340 pm spacing) */}
                <line x1="30" y1="48" x2="30" y2="88" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="60" y1="58" x2="60" y2="98" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="90" y1="48" x2="90" y2="88" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="120" y1="58" x2="120" y2="98" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="150" y1="48" x2="150" y2="88" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />

                {/* Bottom Graphene Sheet (Layer 2) */}
                <polygon points="30,68 60,58 90,68 90,94 60,104 30,94" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" opacity="0.9" />
                <polygon points="90,68 120,58 150,68 150,94 120,104 90,94" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" opacity="0.9" />
                {/* Carbon atoms on Layer 2 */}
                <circle cx="30" cy="94" r="3.5" fill="#0284c7" />
                <circle cx="60" cy="104" r="3.5" fill="#0284c7" />
                <circle cx="90" cy="94" r="3.5" fill="#0284c7" />
                <circle cx="120" cy="104" r="3.5" fill="#0284c7" />
                <circle cx="150" cy="94" r="3.5" fill="#0284c7" />

                {/* Delocalized pi electron label */}
                <text x="90" y="60" textAnchor="middle" fill="#0284c7" fontSize="8" fontWeight="bold">π-electron cloud</text>
              </g>
              <text x="97" y="168" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="bold">Hexagonal Planar Sheets</text>
              <text x="97" y="186" textAnchor="middle" fill="#475569" fontSize="9.5">C-C = 141.5 pm | Interlayer = 340 pm</text>
              <text x="97" y="206" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">Sliding Lubricant &amp; Conductor</text>
            </g>

            {/* Fullerene C60 */}
            <g transform="translate(455, 25)">
              <rect
                x="0"
                y="0"
                width="195"
                height="225"
                rx="12"
                fill={selectedAllotrope === 'fullerene' ? '#fdf4ff' : '#fff'}
                stroke={selectedAllotrope === 'fullerene' ? '#c026d3' : '#cbd5e1'}
                strokeWidth={selectedAllotrope === 'fullerene' ? '2.5' : '1.5'}
                className="cursor-pointer"
                onClick={() => setSelectedAllotrope('fullerene')}
              />
              <text x="97" y="25" textAnchor="middle" fill="#86198f" fontSize="14" fontWeight="bold">Fullerene C₆₀</text>
              <g transform="translate(45, 45)">
                <circle cx="50" cy="50" r="45" fill="#fdf4ff" stroke="#a21caf" strokeWidth="1.5" />
                <polygon points="50,25 70,40 62,65 38,65 30,40" fill="#f5d0fe" stroke="#86198f" strokeWidth="2" />
                <circle cx="50" cy="25" r="4" fill="#a21caf" />
                <circle cx="70" cy="40" r="4" fill="#a21caf" />
                <circle cx="62" cy="65" r="4" fill="#a21caf" />
                <circle cx="38" cy="65" r="4" fill="#a21caf" />
                <circle cx="30" cy="40" r="4" fill="#a21caf" />
              </g>
              <text x="97" y="170" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="bold">Truncated Icosahedron</text>
              <text x="97" y="190" textAnchor="middle" fill="#475569" fontSize="10">12 Pentagons + 20 Hexagons</text>
              <text x="97" y="208" textAnchor="middle" fill="#86198f" fontSize="10" fontWeight="bold">Aromatic Buckyball</text>
            </g>
          </g>
        )}

        {/* 7. Phosphorus & Phosphine */}
        {type === 'phosphorus-phosphine' && (
          <g>
            {/* White P4 Tetrahedron */}
            <g transform="translate(40, 25)">
              <rect x="0" y="0" width="280" height="225" rx="12" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
              <text x="140" y="24" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">White P₄ Tetrahedron (60° Ring Strain)</text>

              <g transform="translate(70, 50)">
                <polygon points="70,15 15,95 125,95" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <line x1="70" y1="15" x2="65" y2="60" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,3" />
                <line x1="15" y1="95" x2="65" y2="60" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,3" />
                <line x1="125" y1="95" x2="65" y2="60" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3,3" />

                <circle cx="70" cy="15" r="9" fill="#d97706" />
                <circle cx="15" cy="95" r="9" fill="#d97706" />
                <circle cx="125" cy="95" r="9" fill="#d97706" />
                <circle cx="65" cy="60" r="9" fill="#b45309" />
              </g>
              <text x="140" y="175" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="bold">Bond Angle = 60° (Normal 90°)</text>
              <text x="140" y="195" textAnchor="middle" fill="#dc2626" fontSize="10" fontWeight="bold">Ignites spontaneously at 30–35°C</text>
              <text x="140" y="210" textAnchor="middle" fill="#64748b" fontSize="10">Stored strictly under water</text>
            </g>

            {/* Phosphine Vortex Rings */}
            <g transform="translate(350, 25)">
              <rect x="0" y="0" width="290" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              <text x="145" y="24" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">PH₃ Vortex Rings in Air</text>

              {/* Water trough */}
              <rect x="25" y="160" width="240" height="50" rx="6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
              <line x1="45" y1="120" x2="105" y2="185" stroke="#64748b" strokeWidth="4" />
              <text x="145" y="190" textAnchor="middle" fill="#0369a1" fontSize="11">Water Delivery Tube</text>

              {/* Swirling toroidal vortex rings */}
              <ellipse cx="145" cy="120" rx="28" ry="10" fill="none" stroke="#94a3b8" strokeWidth="2.5" className="u9-vortex" />
              <ellipse cx="145" cy="85" rx="42" ry="14" fill="none" stroke="#94a3b8" strokeWidth="3" className="u9-vortex" />
              <ellipse cx="145" cy="50" rx="56" ry="18" fill="none" stroke="#64748b" strokeWidth="3.5" className="u9-vortex" />

              <text x="145" y="45" textAnchor="middle" fill="#d97706" fontSize="10" fontWeight="bold">P₄O₁₀ White Smoke Rings</text>
              <text x="145" y="222" textAnchor="middle" fill="#64748b" fontSize="10">Ignited by trace P₂H₄ impurity</text>
            </g>
          </g>
        )}

        {/* 8. Kipp's Apparatus Simulation */}
        {type === 'kipps-apparatus' && (
          <g>
            {/* Kipp's Apparatus Glass Structure */}
            <g transform="translate(140, 20)">
              {/* Top Bulb A */}
              <circle cx="100" cy="40" r="32" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
              <text x="100" y="44" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="bold">Bulb A</text>

              {/* Long central stem */}
              <rect x="94" y="68" width="12" height="150" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />

              {/* Middle Bulb B with waist */}
              <circle cx="100" cy="130" r="42" fill="#fff" stroke="#0284c7" strokeWidth="2.5" />
              <text x="100" y="112" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="bold">Bulb B (FeS)</text>

              {/* FeS lumps inside Middle Bulb B */}
              <rect x="75" y="125" width="14" height="12" rx="2" fill="#334155" />
              <rect x="92" y="122" width="16" height="14" rx="2" fill="#1e293b" />
              <rect x="112" y="126" width="13" height="11" rx="2" fill="#334155" />

              {/* Bottom Bulb C */}
              <path d="M55 210 Q100 245 145 210 Q100 175 55 210" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
              <text x="100" y="215" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="bold">Bulb C</text>

              {/* Delivery tube with Tap on Bulb B */}
              <path d="M140 125 h45 v-20" fill="none" stroke="#64748b" strokeWidth="3" />
              {/* Tap state */}
              <circle cx="185" cy="105" r="7" fill={kippsTapOpen ? '#16a34a' : '#dc2626'} />
              <text x="185" y="90" textAnchor="middle" fill={kippsTapOpen ? '#15803d' : '#b91c1c'} fontSize="10" fontWeight="bold">
                {kippsTapOpen ? 'Tap OPEN' : 'Tap CLOSED'}
              </text>

              {/* Dynamic Acid level in Bulb B */}
              {kippsTapOpen ? (
                <rect x="68" y="132" width="64" height="18" fill="#38bdf8" opacity="0.6" />
              ) : (
                <text x="100" y="152" textAnchor="middle" fill="#dc2626" fontSize="9" fontWeight="bold">
                  Acid Depressed!
                </text>
              )}
            </g>

            {/* Explanation and Status Card */}
            <g transform="translate(380, 40)">
              <rect x="0" y="0" width="270" height="190" rx="12" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
              <text x="135" y="26" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">
                Operating Mechanism
              </text>

              <g transform="translate(15, 45)">
                <rect x="0" y="0" width="240" height="60" rx="8" fill={kippsTapOpen ? '#ecfdf5' : '#fef2f2'} stroke={kippsTapOpen ? '#10b981' : '#f87171'} />
                <text x="12" y="20" fill="#1e293b" fontSize="11" fontWeight="bold">
                  {kippsTapOpen ? '1. Tap OPEN → Gas Evolving' : '2. Tap CLOSED → Reaction Halted'}
                </text>
                <text x="12" y="38" fill="#475569" fontSize="10">
                  {kippsTapOpen
                    ? 'Dilute H₂SO₄ rises into Bulb B and contacts FeS lumps. H₂S gas evolves steadily.'
                    : 'Gas accumulates, creates high pressure, and pushes acid down away from FeS into Bulb A.'}
                </text>
              </g>

              <text x="135" y="135" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">
                Reaction: FeS + H₂SO₄ → FeSO₄ + H₂S↑
              </text>
              <text x="135" y="158" textAnchor="middle" fill="#64748b" fontSize="10">
                Intermittent supply on demand with zero reagent waste
              </text>
            </g>
          </g>
        )}
      </svg>

      {/* Interactive Controls Bar for Kipp's Apparatus */}
      {type === 'kipps-apparatus' && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 rounded-xl bg-sky-50/70 p-3 border border-sky-100">
          <span className="text-xs font-bold text-slate-700">Toggle Kipp&apos;s Stopcock:</span>
          <button
            type="button"
            onClick={() => setKippsTapOpen(true)}
            className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all shadow-xs ${
              kippsTapOpen
                ? 'bg-emerald-600 text-white ring-2 ring-emerald-400'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Open Tap (Generate H₂S)
          </button>
          <button
            type="button"
            onClick={() => setKippsTapOpen(false)}
            className={`rounded-lg px-4 py-1.5 text-xs font-bold transition-all shadow-xs ${
              !kippsTapOpen
                ? 'bg-rose-600 text-white ring-2 ring-rose-400'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Close Tap (Halt Reaction)
          </button>
        </div>
      )}

      {/* Interactive Selector for Carbon Allotropes */}
      {type === 'carbon-allotropes' && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {(['diamond', 'graphite', 'fullerene'] as const).map((allotrope) => (
            <button
              key={allotrope}
              type="button"
              onClick={() => setSelectedAllotrope(allotrope)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition-all ${
                selectedAllotrope === allotrope
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {allotrope}
            </button>
          ))}
        </div>
      )}

      <figcaption className="mt-3 text-center text-xs leading-5 text-slate-600 border-t border-slate-100 pt-2">
        {info.caption}
      </figcaption>
    </figure>
  );
}
