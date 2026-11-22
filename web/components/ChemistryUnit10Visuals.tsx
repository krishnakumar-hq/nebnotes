'use client';

import { useState } from 'react';

export type Unit10VisualType =
  | 'downs-cell'
  | 'blast-furnace'
  | 'reverberatory-furnace'
  | 'froth-floatation'
  | 'poling-process'
  | 'cation-polarization'
  | 'metallurgy-flowchart';

interface CaptionInfo {
  title: string;
  description: string;
  caption: string;
}

const captions: Record<Unit10VisualType, CaptionInfo> = {
  'metallurgy-flowchart': {
    title: 'General Metallurgical Extraction Flow Sheet',
    description: 'Systematic sequential stages: Mining → Crushing & Pulverization → Ore Concentration → Calcination/Roasting → Smelting/Reduction → Refining.',
    caption: 'Every commercial metal extraction follows these rigorous stages to progressively eliminate rocky gangue, convert minerals into easily reducible oxides, isolate crude metal, and electro-refine to >99.99% purity.'
  },
  'downs-cell': {
    title: "Down's Cell: Industrial Extraction of Sodium & Chlorine",
    description: "Electrolysis of fused NaCl + CaCl₂ (580–600 °C) with central graphite anode, circular iron cathode, and wire gauze partition.",
    caption: "The wire gauze diaphragm prevents liberated molten sodium from diffusing back to the anode to recombine with chlorine. CaCl₂ lowers the operating melting point from 801 °C to 580 °C, preventing sodium vaporization."
  },
  'blast-furnace': {
    title: 'Blast Furnace: Continuous Smelting of Iron Ore',
    description: 'High-temperature counter-current reactor with combustion, reduction, and slag-forming thermal zones (400 °C to 1900 °C).',
    caption: 'Rising CO gas reduces descending iron oxide to molten pig iron, while basic lime flux (CaO) fuses with acidic silica gangue (SiO₂) to form buoyant calcium silicate slag (CaSiO₃) tapped separately.'
  },
  'reverberatory-furnace': {
    title: 'Reverberatory Furnace: Calcination and Roasting',
    description: 'Separation of fuel from ore hearth, with heat reflected downwards by a concave roof onto the roasting bed.',
    caption: 'The ore is placed on the shallow hearth and heated purely by downward reverberating flames and hot gases, preventing solid ash or carbon impurities from contaminating the ore.'
  },
  'froth-floatation': {
    title: 'Froth Floatation Cell: Sulphide Ore Beneficiation',
    description: 'Differential wetting of hydrophobic sulphide minerals by pine oil collectors vs hydrophilic gangue by polar water.',
    caption: 'Agitated air bubbles carry oil-wetted sulphide particles (ZnS, CuFeS2) to the skimming froth, while heavy water-wetted gangue sinks to the bottom tailing discharge.'
  },
  'poling-process': {
    title: 'Poling Refining of Blister Copper',
    description: 'Stirring molten blister copper with green wooden poles to reduce dissolved cuprous oxide (Cu₂O) back to pure copper.',
    caption: 'Green wood undergoes pyrolysis in molten copper, liberating methane and reducing hydrocarbons: 3Cu₂O + CH₄ → 6Cu + CO + 2H₂O.'
  },
  'cation-polarization': {
    title: "Cation Polarizing Power & Carbonate Thermal Stability (Fajan's Rule)",
    description: 'Comparison of small, high-charge Be²⁺/Mg²⁺ polarizing large CO₃²⁻ clouds vs large Ba²⁺ with minimal deformation.',
    caption: "Small cations have intense charge density (z/r+), pulling electron density from carbonate C-O bonds and triggering low-temperature decomposition (BeCO₃ at 25 °C vs BaCO₃ at 1360 °C)."
  }
};

export function ChemistryUnit10Visual({ type }: { type: Unit10VisualType }) {
  const [playing, setPlaying] = useState(true);
  const [replay, setReplay] = useState(0);

  // Interactive state
  const [activeThermalZone, setActiveThermalZone] = useState<'combustion' | 'slag' | 'reduction'>('reduction');
  const [activeFajanCation, setActiveFajanCation] = useState<'Be' | 'Mg' | 'Ca' | 'Ba'>('Be');
  const [activeFlowStage, setActiveFlowStage] = useState<number>(1);

  const info = captions[type];

  return (
    <figure
      className="my-6 min-w-0 rounded-2xl border border-emerald-100 bg-[#fbfbfa] p-3 sm:p-5 shadow-sm"
      aria-label={info.title}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-1">
            Unit 10 Interactive Metallurgical Visual
          </span>
          <h4 className="text-base font-bold text-slate-900">{info.title}</h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            aria-pressed={playing}
            className="rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 shadow-xs hover:bg-emerald-50 transition-colors"
          >
            {playing ? 'Pause Animation' : 'Play Animation'}
          </button>
          <button
            type="button"
            onClick={() => {
              setReplay((v) => v + 1);
              setPlaying(true);
            }}
            className="rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 shadow-xs hover:bg-emerald-50 transition-colors"
          >
            Replay
          </button>
        </div>
      </div>

      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
        {info.description}
      </p>

      {/* SVG Canvas Container */}
      <div className="relative mt-4 flex items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-900/95 p-2 sm:p-4 text-white">
        {type === 'downs-cell' && (
          <svg
            key={replay}
            viewBox="0 0 600 380"
            className="w-full max-w-2xl h-auto select-none"
            role="img"
            aria-label="Downs Cell Diagram"
          >
            <defs>
              <linearGradient id="dcMelt" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#d97706" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="dcSodium" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>

            {/* Cell Walls & Lining */}
            <rect x="80" y="60" width="440" height="280" rx="12" fill="#1e293b" stroke="#475569" strokeWidth="4" />
            <rect x="100" y="80" width="400" height="240" rx="6" fill="#0f172a" />

            {/* Molten Electrolyte Bath (NaCl + CaCl₂ at 580°C) */}
            <rect x="100" y="120" width="400" height="200" fill="url(#dcMelt)" />
            <text x="110" y="140" fill="#fef3c7" fontSize="11" fontWeight="bold">Molten NaCl + CaCl₂ (580°C)</text>

            {/* Central Graphite Anode */}
            <rect x="270" y="100" width="60" height="240" rx="4" fill="#334155" stroke="#64748b" strokeWidth="2" />
            <text x="300" y="325" fill="#f8fafc" fontSize="12" fontWeight="bold" textAnchor="middle">Graphite Anode (+)</text>

            {/* Circular Steel Cathode (Left and Right cross-sections) */}
            <rect x="140" y="150" width="40" height="150" rx="4" fill="#64748b" stroke="#cbd5e1" strokeWidth="2" />
            <text x="160" y="290" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Cathode (-)</text>

            <rect x="420" y="150" width="40" height="150" rx="4" fill="#64748b" stroke="#cbd5e1" strokeWidth="2" />
            <text x="440" y="290" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Cathode (-)</text>

            {/* Wire Gauze Diaphragm (Dotted mesh preventing Na diffusion) */}
            <line x1="220" y1="110" x2="220" y2="310" stroke="#facc15" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="380" y1="110" x2="380" y2="310" stroke="#facc15" strokeWidth="2" strokeDasharray="4 4" />
            <text x="220" y="100" fill="#fef08a" fontSize="10" textAnchor="middle">Wire Gauze Screen</text>

            {/* Inverted Iron Dome for Chlorine gas */}
            <path d="M 240,110 Q 300,40 360,110 Z" fill="#047857" stroke="#10b981" strokeWidth="2" />
            <rect x="290" y="20" width="20" height="30" fill="#047857" stroke="#10b981" strokeWidth="2" />
            <text x="300" y="15" fill="#34d399" fontSize="11" fontWeight="bold" textAnchor="middle">Cl₂ Gas Exit ↑</text>

            {/* Sodium Collection Risers above Cathodes */}
            <path d="M 140,150 L 140,70 L 60,50 L 60,80 L 140,100" fill="url(#dcSodium)" stroke="#cbd5e1" strokeWidth="2" />
            <text x="50" y="40" fill="#cbd5e1" fontSize="11" fontWeight="bold">Molten Na (l) Exit</text>

            {/* Animated Ions migration */}
            {playing && (
              <g className="transition-all motion-reduce:hidden">
                {/* Cl- migrating to anode */}
                <circle cx="250" cy="200" r="6" fill="#10b981">
                  <animate attributeName="cx" values="250;270;250" dur="2s" repeatCount="indefinite" />
                </circle>
                <text x="250" y="204" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">Cl⁻</text>

                <circle cx="350" cy="220" r="6" fill="#10b981">
                  <animate attributeName="cx" values="350;330;350" dur="2.2s" repeatCount="indefinite" />
                </circle>
                <text x="350" y="224" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">Cl⁻</text>

                {/* Na+ migrating to cathode */}
                <circle cx="200" cy="220" r="6" fill="#38bdf8">
                  <animate attributeName="cx" values="200;180;200" dur="2.1s" repeatCount="indefinite" />
                </circle>
                <text x="200" y="224" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">Na⁺</text>

                <circle cx="400" cy="200" r="6" fill="#38bdf8">
                  <animate attributeName="cx" values="400;420;400" dur="1.9s" repeatCount="indefinite" />
                </circle>
                <text x="400" y="204" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle">Na⁺</text>
              </g>
            )}

            {/* Electrode Reaction Badges */}
            <g transform="translate(110, 340)">
              <rect width="170" height="26" rx="6" fill="#0284c7" opacity="0.9" />
              <text x="85" y="17" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">Cathode: Na⁺ + e⁻ → Na (l)</text>
            </g>
            <g transform="translate(320, 340)">
              <rect width="170" height="26" rx="6" fill="#059669" opacity="0.9" />
              <text x="85" y="17" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">Anode: 2Cl⁻ → Cl₂ + 2e⁻</text>
            </g>
          </svg>
        )}

        {type === 'metallurgy-flowchart' && (
          <div className="w-full flex flex-col items-center py-2">
            {/* Stage Selector Pills */}
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-4 w-full">
              {[
                { id: 1, label: '1. Crushing', short: 'Jaw / Ball Mill' },
                { id: 2, label: '2. Concentration', short: 'Gravity/Floatation' },
                { id: 3, label: '3. Calcination/Roasting', short: 'Oxide Conversion' },
                { id: 4, label: '4. Smelting/Reduction', short: 'Blast Furnace / Red' },
                { id: 5, label: '5. Refining', short: 'Electrolytic >99.9%' }
              ].map((stg) => (
                <button
                  key={stg.id}
                  type="button"
                  onClick={() => setActiveFlowStage(stg.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                    activeFlowStage === stg.id
                      ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-amber-300'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {stg.label}
                </button>
              ))}
            </div>

            {/* SVG Flowchart representation */}
            <svg
              key={replay}
              viewBox="0 0 760 260"
              className="w-full max-w-4xl h-auto select-none"
              role="img"
              aria-label="Comprehensive Metallurgical Extraction Flowchart"
            >
              <defs>
                <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <marker id="fArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M 0 0 L 6 3 L 0 6 z" fill="#38bdf8" />
                </marker>
              </defs>

              {/* Connecting Flow Pipe */}
              <line x1="70" y1="80" x2="690" y2="80" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
              <line x1="70" y1="80" x2="690" y2="80" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 6" />

              {/* 5 Stages Nodes */}
              {[
                { num: 1, title: 'Raw Ore Comminution', sub: 'Jaw Crusher → Ball Mill', x: 80 },
                { num: 2, title: 'Beneficiation / Dressing', sub: 'Froth Floatation / Gravity', x: 230 },
                { num: 3, title: 'Conversion to Oxide', sub: 'Calcination vs Roasting', x: 380 },
                { num: 4, title: 'Pyrometallurgical Smelting', sub: 'Blast Furnace Reduction', x: 530 },
                { num: 5, title: 'Electrolytic Refining', sub: 'Pure Metal (>99.99%)', x: 680 }
              ].map((node) => {
                const isActive = activeFlowStage === node.num;
                return (
                  <g
                    key={node.num}
                    transform={`translate(${node.x}, 80)`}
                    className="cursor-pointer transition-transform duration-200"
                    onClick={() => setActiveFlowStage(node.num)}
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r={isActive ? "32" : "26"}
                      fill={isActive ? "#f59e0b" : "#1e293b"}
                      stroke={isActive ? "#fef3c7" : "#475569"}
                      strokeWidth={isActive ? "4" : "2"}
                      className="transition-all"
                    />
                    <text
                      x="0"
                      y="5"
                      fill={isActive ? "#0f172a" : "#f8fafc"}
                      fontSize={isActive ? "16" : "14"}
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {node.num}
                    </text>
                    <text
                      x="0"
                      y={node.num % 2 === 0 ? "55" : "-42"}
                      fill={isActive ? "#fef08a" : "#cbd5e1"}
                      fontSize="11"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {node.title}
                    </text>
                    <text
                      x="0"
                      y={node.num % 2 === 0 ? "70" : "-28"}
                      fill="#94a3b8"
                      fontSize="9"
                      textAnchor="middle"
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}

              {/* Bottom Details Box */}
              <g transform="translate(60, 175)">
                <rect width="640" height="70" rx="10" fill="#0b1329" stroke="#1e293b" strokeWidth="1.5" />
                {activeFlowStage === 1 && (
                  <>
                    <text x="20" y="26" fill="#f59e0b" fontSize="12" fontWeight="bold">Stage 1: Comminution & Pulverization</text>
                    <text x="20" y="46" fill="#cbd5e1" fontSize="11">Jaw crushers crush giant mined rock boulders into walnut sizes; pulverizers or stamp mills grind them into fine powder.</text>
                    <text x="20" y="62" fill="#38bdf8" fontSize="10">Objective: Enormously maximize surface area to expose mineral particles for efficient separation.</text>
                  </>
                )}
                {activeFlowStage === 2 && (
                  <>
                    <text x="20" y="26" fill="#f59e0b" fontSize="12" fontWeight="bold">Stage 2: Dressing / Concentration (Beneficiation)</text>
                    <text x="20" y="46" fill="#cbd5e1" fontSize="11">Gravity Separation (washing dense oxides like Fe₂O₃, SnO₂) | Froth Floatation (pine oil for sulphide minerals like ZnS, CuFeS₂)</text>
                    <text x="20" y="62" fill="#38bdf8" fontSize="10">Magnetic separation for magnetic tinstone impurities; Chemical leaching (Bayer&apos;s NaOH for bauxite, NaCN for gold/silver).</text>
                  </>
                )}
                {activeFlowStage === 3 && (
                  <>
                    <text x="20" y="26" fill="#f59e0b" fontSize="12" fontWeight="bold">Stage 3: Thermal Conversion to Metal Oxide</text>
                    <text x="20" y="46" fill="#cbd5e1" fontSize="11">Calcination (heating in absence/limited air to expel CO₂ and H₂O from carbonates/hydrates: CaCO₃ → CaO + CO₂↑)</text>
                    <text x="20" y="62" fill="#38bdf8" fontSize="10">Roasting (heating in excess air below melting point in reverberatory furnace: 2ZnS + 3O₂ → 2ZnO + 2SO₂↑).</text>
                  </>
                )}
                {activeFlowStage === 4 && (
                  <>
                    <text x="20" y="26" fill="#f59e0b" fontSize="12" fontWeight="bold">Stage 4: Reduction / Smelting of Oxide to Free Metal</text>
                    <text x="20" y="46" fill="#cbd5e1" fontSize="11">Smelting in Blast Furnace: Ore + Coke (reducing agent) + Flux (CaO basic flux fuses with SiO₂ acidic gangue → CaSiO₃ slag).</text>
                    <text x="20" y="62" fill="#38bdf8" fontSize="10">Auto-reduction (2Cu₂O + Cu₂S → 6Cu + SO₂); Thermite (Cr₂O₃ + 2Al → 2Cr + Al₂O₃); Fused salt electrolysis for reactive Na/Mg/Al.</text>
                  </>
                )}
                {activeFlowStage === 5 && (
                  <>
                    <text x="20" y="26" fill="#f59e0b" fontSize="12" fontWeight="bold">Stage 5: Metal Refining / Purification</text>
                    <text x="20" y="46" fill="#cbd5e1" fontSize="11">Electrolytic Refining: Impure blister copper as anode, pure copper foil as cathode in CuSO₄ + H₂SO₄ bath (&gt;99.99% pure).</text>
                    <text x="20" y="62" fill="#38bdf8" fontSize="10">Liquation for low-melting Bi/Sn; Distillation for volatile Zn/Cd/Hg; Poling with green wood poles to reduce Cu₂O in blister copper.</text>
                  </>
                )}
              </g>
            </svg>
          </div>
        )}

        {type === 'blast-furnace' && (
          <div className="w-full flex flex-col items-center">
            {/* Interactive thermal zone selector */}
            <div className="flex gap-2 mb-3">
              {(['reduction', 'slag', 'combustion'] as const).map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => setActiveThermalZone(zone)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold capitalize transition-colors ${
                    activeThermalZone === zone ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {zone === 'reduction' ? 'Zone of Reduction (400–900°C)' : zone === 'slag' ? 'Zone of Slag (900–1200°C)' : 'Zone of Combustion (1500–1900°C)'}
                </button>
              ))}
            </div>

            <svg
              key={replay}
              viewBox="0 0 600 400"
              className="w-full max-w-2xl h-auto select-none"
              role="img"
              aria-label="Blast Furnace Diagram"
            >
              {/* Furnace Profile: Stack, Bosh, Hearth */}
              <path
                d="M 240,60 L 360,60 L 410,220 L 380,310 L 380,360 L 220,360 L 220,310 L 190,220 Z"
                fill="#1e293b"
                stroke="#64748b"
                strokeWidth="4"
              />

              {/* Tuyères (Hot air blast pipes) */}
              <rect x="170" y="300" width="50" height="15" fill="#f97316" rx="3" />
              <text x="140" y="312" fill="#fdba74" fontSize="10" fontWeight="bold">Hot Blast (800°C)</text>
              <rect x="380" y="300" width="50" height="15" fill="#f97316" rx="3" />

              {/* Double Cup and Bell Charging Top */}
              <polygon points="270,40 330,40 300,60" fill="#94a3b8" />
              <text x="300" y="30" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle">Charge: Ore + Coke + Limestone ↓</text>

              {/* Molten Pig Iron and Slag layers */}
              <rect x="220" y="335" width="160" height="25" fill="#e11d48" />
              <text x="300" y="352" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">Molten Pig Iron (~1500°C)</text>
              <rect x="220" y="315" width="160" height="20" fill="#ca8a04" opacity="0.85" />
              <text x="300" y="330" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">Molten Slag (CaSiO₃)</text>

              {/* Tapping Holes */}
              <line x1="380" y1="325" x2="430" y2="325" stroke="#facc15" strokeWidth="4" />
              <text x="440" y="328" fill="#fde047" fontSize="10" fontWeight="bold">Slag Tap →</text>
              <line x1="380" y1="350" x2="430" y2="350" stroke="#f43f5e" strokeWidth="4" />
              <text x="440" y="354" fill="#fda4af" fontSize="10" fontWeight="bold">Iron Tap →</text>

              {/* Highlight Active Zone */}
              {activeThermalZone === 'reduction' && (
                <g>
                  <rect x="230" y="90" width="140" height="110" fill="#0284c7" opacity="0.3" rx="8" />
                  <text x="300" y="115" fill="#7dd3fc" fontSize="11" fontWeight="bold" textAnchor="middle">Zone of Reduction (400–900°C)</text>
                  <text x="300" y="135" fill="#ffffff" fontSize="10" textAnchor="middle">Fe₂O₃ + 3CO → 2Fe + 3CO₂</text>
                  <text x="300" y="155" fill="#ffffff" fontSize="10" textAnchor="middle">FeO + CO → Fe + CO₂</text>
                </g>
              )}
              {activeThermalZone === 'slag' && (
                <g>
                  <rect x="210" y="210" width="180" height="85" fill="#ca8a04" opacity="0.3" rx="8" />
                  <text x="300" y="235" fill="#fde047" fontSize="11" fontWeight="bold" textAnchor="middle">Zone of Slag Formation (900–1200°C)</text>
                  <text x="300" y="255" fill="#ffffff" fontSize="10" textAnchor="middle">CaCO₃ → CaO + CO₂</text>
                  <text x="300" y="275" fill="#ffffff" fontSize="10" textAnchor="middle">CaO + SiO₂ → CaSiO₃ (slag)</text>
                </g>
              )}
              {activeThermalZone === 'combustion' && (
                <g>
                  <rect x="220" y="295" width="160" height="25" fill="#ea580c" opacity="0.4" rx="4" />
                  <text x="300" y="308" fill="#ffedd5" fontSize="10" fontWeight="bold" textAnchor="middle">C + O₂ → CO₂ (1900°C, ΔH = -393.5 kJ)</text>
                </g>
              )}
            </svg>
          </div>
        )}

        {type === 'reverberatory-furnace' && (
          <svg
            key={replay}
            viewBox="0 0 600 340"
            className="w-full max-w-2xl h-auto select-none"
            role="img"
            aria-label="Reverberatory Furnace Diagram"
          >
            {/* Outer Refractory Shell */}
            <path
              d="M 60,260 L 60,100 L 160,80 Q 300,50 480,100 L 540,60 L 540,260 Z"
              fill="#1e293b"
              stroke="#64748b"
              strokeWidth="4"
            />

            {/* Fireplace / Grate */}
            <rect x="80" y="180" width="80" height="70" fill="#b45309" stroke="#d97706" strokeWidth="2" />
            <text x="120" y="220" fill="#fef3c7" fontSize="11" fontWeight="bold" textAnchor="middle">Fireplace (Fuel)</text>

            {/* Fire Bridge (Partition wall) */}
            <rect x="170" y="150" width="25" height="100" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
            <text x="182" y="140" fill="#cbd5e1" fontSize="10" textAnchor="middle">Fire Bridge</text>

            {/* Shallow Ore Hearth */}
            <path d="M 205,230 L 480,240 L 470,250 L 205,250 Z" fill="#0f172a" stroke="#475569" strokeWidth="2" />
            <rect x="220" y="210" width="240" height="20" fill="#d97706" rx="4" opacity="0.8" />
            <text x="340" y="225" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle">Ore Bed (Calcination / Roasting)</text>

            {/* Curved Reflecting Roof (Reverberation) */}
            <path d="M 160,80 Q 300,50 480,100" fill="none" stroke="#ef4444" strokeWidth="5" />
            <text x="310" y="80" fill="#fca5a5" fontSize="11" fontWeight="bold" textAnchor="middle">Curved Roof (Heat Reverberated Down ↓)</text>

            {/* Flue Gas Exit Chimney */}
            <rect x="480" y="60" width="50" height="60" fill="#334155" stroke="#64748b" strokeWidth="2" />
            <text x="505" y="50" fill="#94a3b8" fontSize="10" fontWeight="bold" textAnchor="middle">Flue Gas ↑</text>

            {/* Flame Flow Dynamics */}
            {playing && (
              <g className="motion-reduce:hidden">
                <path d="M 150,160 Q 220,100 340,120 T 480,110" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 4">
                  <animate attributeName="stroke-dashoffset" values="30;0" dur="1.5s" repeatCount="indefinite" />
                </path>
              </g>
            )}
          </svg>
        )}

        {type === 'froth-floatation' && (
          <svg
            key={replay}
            viewBox="0 0 600 350"
            className="w-full max-w-2xl h-auto select-none"
            role="img"
            aria-label="Froth Floatation Cell Diagram"
          >
            {/* Tank Shell */}
            <rect x="120" y="60" width="360" height="250" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="4" />

            {/* Pulp Water Layer */}
            <rect x="125" y="130" width="350" height="175" fill="#0369a1" opacity="0.4" />
            <text x="140" y="210" fill="#bae6fd" fontSize="11" fontWeight="bold">Water + Ore Pulp</text>

            {/* Froth Layer on top */}
            <rect x="125" y="85" width="350" height="45" fill="#ca8a04" opacity="0.6" />
            <text x="300" y="112" fill="#fef08a" fontSize="12" fontWeight="bold" textAnchor="middle">Mineral-Rich Pine Oil Froth (Skimmed Off)</text>

            {/* Central Rotating Shaft & Impeller */}
            <rect x="290" y="40" width="20" height="230" fill="#64748b" />
            <rect x="260" y="260" width="80" height="15" rx="4" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
            <text x="300" y="295" fill="#cbd5e1" fontSize="10" textAnchor="middle">Rotating Agitator / Impeller</text>

            {/* Compressed Air Inlet Pipe */}
            <line x1="300" y1="20" x2="300" y2="40" stroke="#38bdf8" strokeWidth="4" />
            <text x="300" y="15" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle">Compressed Air In ↓</text>

            {/* Gangue settling at bottom */}
            <path d="M 130,290 Q 300,310 470,290 L 470,305 L 130,305 Z" fill="#78350f" />
            <text x="300" y="325" fill="#fcd34d" fontSize="10" fontWeight="bold" textAnchor="middle">Hydrophilic Gangue Settles at Bottom ↓</text>

            {/* Animated Air & Ore Bubbles Rising */}
            {playing && (
              <g className="motion-reduce:hidden">
                {[180, 220, 260, 340, 380, 420].map((x, i) => (
                  <circle key={x} cx={x} cy={230} r={5 + (i % 3)} fill="#fde047" opacity="0.8">
                    <animate attributeName="cy" values="250;95" dur={`${1.6 + (i * 0.2)}s`} repeatCount="indefinite" />
                  </circle>
                ))}
              </g>
            )}
          </svg>
        )}

        {type === 'poling-process' && (
          <svg
            key={replay}
            viewBox="0 0 600 330"
            className="w-full max-w-2xl h-auto select-none"
            role="img"
            aria-label="Poling Process Diagram"
          >
            {/* Furnace Hearth */}
            <rect x="100" y="120" width="400" height="160" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="4" />

            {/* Molten Copper Bath */}
            <rect x="110" y="150" width="380" height="120" fill="#b45309" opacity="0.85" />
            <text x="300" y="240" fill="#ffedd5" fontSize="12" fontWeight="bold" textAnchor="middle">Molten Blister Copper (with dissolved Cu₂O)</text>

            {/* Slag / Dross film on surface */}
            <rect x="110" y="145" width="380" height="12" fill="#78350f" opacity="0.9" />

            {/* Green Wooden Pole inserted at angle */}
            <line x1="220" y1="230" x2="480" y2="40" stroke="#15803d" strokeWidth="16" strokeLinecap="round" />
            <text x="440" y="30" fill="#4ade80" fontSize="12" fontWeight="bold">Green Wooden Pole (Freshly Cut)</text>

            {/* Reaction Annotation */}
            <g transform="translate(140, 60)">
              <rect width="250" height="46" rx="8" fill="#0f172a" stroke="#22c55e" strokeWidth="1.5" />
              <text x="125" y="20" fill="#86efac" fontSize="11" fontWeight="bold" textAnchor="middle">Wood Pyrolysis: Liberates CH₄</text>
              <text x="125" y="36" fill="#ffffff" fontSize="10" textAnchor="middle">3Cu₂O + CH₄ → 6Cu + CO↑ + 2H₂O↑</text>
            </g>

            {/* Animated Gas Bubbles */}
            {playing && (
              <g className="motion-reduce:hidden">
                <circle cx="250" cy="210" r="6" fill="#86efac" opacity="0.8">
                  <animate attributeName="cy" values="210;145" dur="1.2s" repeatCount="indefinite" />
                </circle>
                <circle cx="280" cy="225" r="8" fill="#86efac" opacity="0.8">
                  <animate attributeName="cy" values="225;145" dur="1.4s" repeatCount="indefinite" />
                </circle>
                <circle cx="210" cy="200" r="5" fill="#86efac" opacity="0.8">
                  <animate attributeName="cy" values="200;145" dur="1.1s" repeatCount="indefinite" />
                </circle>
              </g>
            )}
          </svg>
        )}

        {type === 'cation-polarization' && (
          <div className="w-full flex flex-col items-center">
            {/* Cation toggle buttons */}
            <div className="flex gap-2 mb-3">
              {(['Be', 'Mg', 'Ca', 'Ba'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFajanCation(cat)}
                  className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                    activeFajanCation === cat ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat}²⁺ ({cat === 'Be' ? '25°C' : cat === 'Mg' ? '540°C' : cat === 'Ca' ? '900°C' : '1360°C'})
                </button>
              ))}
            </div>

            <svg
              key={replay}
              viewBox="0 0 600 280"
              className="w-full max-w-2xl h-auto select-none"
              role="img"
              aria-label="Cation Polarization Diagram"
            >
              {/* Left: Cation representation */}
              {activeFajanCation === 'Be' && (
                <g transform="translate(180, 140)">
                  <circle cx="0" cy="0" r="22" fill="#0284c7" stroke="#38bdf8" strokeWidth="3" />
                  <text x="0" y="4" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Be²⁺</text>
                  <text x="0" y="45" fill="#7dd3fc" fontSize="10" textAnchor="middle">r = 31 pm (Tiny, Huge Charge Density)</text>
                </g>
              )}
              {activeFajanCation === 'Mg' && (
                <g transform="translate(170, 140)">
                  <circle cx="0" cy="0" r="34" fill="#0284c7" stroke="#38bdf8" strokeWidth="3" />
                  <text x="0" y="5" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Mg²⁺</text>
                  <text x="0" y="55" fill="#7dd3fc" fontSize="10" textAnchor="middle">r = 72 pm</text>
                </g>
              )}
              {activeFajanCation === 'Ca' && (
                <g transform="translate(160, 140)">
                  <circle cx="0" cy="0" r="44" fill="#0284c7" stroke="#38bdf8" strokeWidth="3" />
                  <text x="0" y="5" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">Ca²⁺</text>
                  <text x="0" y="65" fill="#7dd3fc" fontSize="10" textAnchor="middle">r = 100 pm</text>
                </g>
              )}
              {activeFajanCation === 'Ba' && (
                <g transform="translate(150, 140)">
                  <circle cx="0" cy="0" r="56" fill="#0284c7" stroke="#38bdf8" strokeWidth="3" />
                  <text x="0" y="5" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle">Ba²⁺</text>
                  <text x="0" y="75" fill="#7dd3fc" fontSize="10" textAnchor="middle">r = 135 pm (Large, Low Charge Density)</text>
                </g>
              )}

              {/* Right: Carbonate Anion representation with distortion */}
              <g transform="translate(390, 140)">
                {activeFajanCation === 'Be' ? (
                  // Severely distorted ellipse
                  <ellipse cx="-20" cy="0" rx="75" ry="48" fill="#e11d48" opacity="0.6" stroke="#f43f5e" strokeWidth="3" />
                ) : activeFajanCation === 'Mg' ? (
                  // Moderately distorted
                  <ellipse cx="-10" cy="0" rx="68" ry="52" fill="#ea580c" opacity="0.6" stroke="#fb923c" strokeWidth="3" />
                ) : activeFajanCation === 'Ca' ? (
                  // Slightly distorted
                  <ellipse cx="-5" cy="0" rx="62" ry="56" fill="#ca8a04" opacity="0.6" stroke="#facc15" strokeWidth="3" />
                ) : (
                  // Perfect symmetric circle (undistorted)
                  <circle cx="0" cy="0" r="58" fill="#16a34a" opacity="0.6" stroke="#4ade80" strokeWidth="3" />
                )}
                <text x="0" y="4" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">CO₃²⁻</text>
                <text x="0" y="75" fill="#fecdd3" fontSize="10" textAnchor="middle">
                  {activeFajanCation === 'Be'
                    ? 'Severely Polarized Electron Cloud (Weak C-O Bond)'
                    : activeFajanCation === 'Ba'
                    ? 'Symmetric Electron Cloud (Unpolarized, Highly Stable)'
                    : 'Polarized Electron Cloud'}
                </text>
              </g>

              {/* Polarization arrow pointing to cation */}
              <line x1="320" y1="140" x2="250" y2="140" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
              <text x="285" y="125" fill="#f43f5e" fontSize="10" fontWeight="bold" textAnchor="middle">Polarizing Pull (φ = z/r)</text>

              {/* Thermal Decomposition Temperature Tag */}
              <g transform="translate(170, 230)">
                <rect width="260" height="30" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
                <text x="130" y="19" fill="#38bdf8" fontSize="11" fontWeight="bold" textAnchor="middle">
                  {activeFajanCation === 'Be' && 'BeCO₃ Decomposes at 25°C (Room Temp)'}
                  {activeFajanCation === 'Mg' && 'MgCO₃ Decomposes at 540°C'}
                  {activeFajanCation === 'Ca' && 'CaCO₃ Decomposes at 900°C'}
                  {activeFajanCation === 'Ba' && 'BaCO₃ Stable up to 1360°C'}
                </text>
              </g>
            </svg>
          </div>
        )}
      </div>

      <figcaption className="mt-3 text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
        <span className="font-bold text-slate-900">Key Scientific Takeaway: </span>
        {info.caption}
      </figcaption>
    </figure>
  );
}
