'use client';

import React, { useState } from 'react';
import {
  Lightbulb,
  Filter,
  Users,
  TrendingUp,
  BarChart3,
  FlaskConical,
  Store,
  Rocket,
  CheckCircle2,
  DollarSign,
  Cpu,
  Layers,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

/** 1. Product Development Lifecycle (8 Stages in Strict Vertical Sequential Timeline) */
export function ProductDevelopmentLifecycleVisual() {
  const [activeStage, setActiveStage] = useState<number | null>(null);

  const stages = [
    {
      num: 1,
      title: 'Idea Generation',
      subtitle: 'Systematic Discovery & Brainstorming',
      icon: Lightbulb,
      color: 'border-sky-300 bg-sky-50 text-sky-800',
      badgeColor: 'bg-sky-600 text-white',
      summary: 'Systematic search for new chemical product ideas from R&D chemists, patent databases, and customer pain points.',
      details: 'Ideas are sourced internally (scientists, sales reports, lab curiosity discoveries) or externally (customer demands, competitor gaps, regulatory bans on obsolete toxic chemicals). Focus is on generating maximum idea volume.'
    },
    {
      num: 2,
      title: 'Idea Screening',
      subtitle: 'Critical Filtering & Feasibility Evaluation',
      icon: Filter,
      color: 'border-indigo-300 bg-indigo-50 text-indigo-800',
      badgeColor: 'bg-indigo-600 text-white',
      summary: 'Filtering out unfeasible, unprofitable, hazardous, or non-compliant chemical concepts at the earliest stage.',
      details: 'Evaluates ideas against technical chemical feasibility, raw material availability, compatibility with existing manufacturing plants, and strict environmental safety regulations.'
    },
    {
      num: 3,
      title: 'Concept Development and Testing',
      subtitle: 'Consumer Perception & Value Validation',
      icon: Users,
      color: 'border-blue-300 bg-blue-50 text-blue-800',
      badgeColor: 'bg-blue-600 text-white',
      summary: 'Translating the surviving idea into a detailed product concept and testing commercial appeal with target consumers.',
      details: 'Prospective industrial or retail buyers evaluate detailed technical descriptions, formulations, and benefit propositions to gauge genuine willingness to buy before costly physical synthesis.'
    },
    {
      num: 4,
      title: 'Marketing Strategy Development',
      subtitle: 'Commercial Strategy & Market Positioning',
      icon: TrendingUp,
      color: 'border-emerald-300 bg-emerald-50 text-emerald-800',
      badgeColor: 'bg-emerald-600 text-white',
      summary: 'Formulating pricing structures, distribution channels, branding, and multi-year promotional budgets.',
      details: 'Defines target market segments, competitive value proposition, planned product positioning, wholesale distributor margins, and sales volume targets.'
    },
    {
      num: 5,
      title: 'Business Analysis',
      subtitle: 'Quantitative Financial & Margin Evaluation',
      icon: BarChart3,
      color: 'border-amber-300 bg-amber-50 text-amber-800',
      badgeColor: 'bg-amber-600 text-white',
      summary: 'Rigorous financial review of sales forecasts, CAPEX, OPEX, margins, break-even timeline, and ROI.',
      details: 'Calculates Break-Even Point (BEP), Return on Investment (ROI), and Net Present Value (NPV). Only projects exceeding the corporate financial hurdle rate receive capital expenditure clearance.'
    },
    {
      num: 6,
      title: 'Product Development & Pilot Plant Scale-up',
      subtitle: 'Physical Prototype Synthesis & Reaction Engineering',
      icon: FlaskConical,
      color: 'border-violet-300 bg-violet-50 text-violet-800',
      badgeColor: 'bg-violet-600 text-white',
      summary: 'Physical conversion of paper concepts into laboratory prototypes and small-scale pilot plant production.',
      details: 'Chemical engineers determine mass balances, reaction stoichiometry, heat-transfer dissipation, catalytic lifetimes, and process safety envelopes prior to commercial facility fabrication.'
    },
    {
      num: 7,
      title: 'Test Marketing',
      subtitle: 'Controlled Regional Market Rollout',
      icon: Store,
      color: 'border-rose-300 bg-rose-50 text-rose-800',
      badgeColor: 'bg-rose-600 text-white',
      summary: 'Launching the finished chemical product in a limited, realistic geographical test market.',
      details: 'Validates customer repurchase rates, packaging integrity under transport, product shelf stability across varied climates, and distributor responsiveness before committing to full nationwide launch.'
    },
    {
      num: 8,
      title: 'Commercialization (Full-Scale Launch)',
      subtitle: 'Continuous Mass Manufacturing & Nationwide Distribution',
      icon: Rocket,
      color: 'border-teal-300 bg-teal-50 text-teal-800',
      badgeColor: 'bg-teal-600 text-white',
      summary: 'Committing full capital to 24/7 commercial plant operations, bulk supply contracts, and nationwide rollout.',
      details: 'Executes mass raw material procurement, continuous plant production scheduling, nationwide supply chain logistics, and aggressive multi-channel marketing campaigns.'
    }
  ];

  return (
    <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      {/* Header */}
      <div className="border-b border-slate-100 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
              Ordered Sequential Timeline · Section 16.3
            </span>
            <h4 className="text-base font-bold text-slate-900">
              The 8 Stages of Industrial New Product Development (NPD)
            </h4>
          </div>
          <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Strict Sequence: 1 ➔ 8
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-600 leading-relaxed">
          <strong>Context:</strong> Transforming a laboratory curiosity into a marketable chemical product requires systematic progression through eight rigorous, chronological stages:
        </p>
      </div>

      {/* Vertical Sequential Timeline Container */}
      <div className="mt-5 space-y-3">
        {stages.map((stage, idx) => {
          const StageIcon = stage.icon;
          const isSelected = activeStage === idx;
          const isLast = idx === stages.length - 1;

          return (
            <div key={stage.num} className="relative flex items-start gap-3">
              {/* Vertical connector line */}
              {!isLast && (
                <div className="absolute left-4 top-9 bottom-[-14px] w-0.5 bg-slate-200" />
              )}

              {/* Numbered Badge */}
              <div
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black shadow-xs ${
                  isSelected ? 'bg-sky-600 text-white ring-4 ring-sky-100' : stage.badgeColor
                }`}
              >
                {stage.num}
              </div>

              {/* Stage Card */}
              <div
                onClick={() => setActiveStage(isSelected ? null : idx)}
                className={`flex-1 cursor-pointer rounded-xl border p-3 transition-all ${
                  isSelected
                    ? 'border-sky-400 bg-sky-50/70 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <StageIcon className="h-4 w-4 text-sky-700 shrink-0" />
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-800">
                        Stage {stage.num}
                      </span>
                      <h5 className="text-sm font-bold text-slate-900 leading-snug">
                        {stage.title}
                      </h5>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-slate-400 hover:text-slate-600 p-1"
                    aria-label={isSelected ? 'Collapse details' : 'Expand details'}
                  >
                    {isSelected ? (
                      <ChevronUp className="h-4 w-4 text-sky-700" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    )}
                  </button>
                </div>

                <p className="mt-1.5 text-xs text-slate-700 font-medium">
                  {stage.summary}
                </p>

                {/* Expanded Details */}
                {isSelected && (
                  <div className="mt-2.5 rounded-lg border border-sky-200 bg-white p-2.5 text-xs text-slate-600 leading-relaxed animate-in fade-in duration-150">
                    <strong className="text-slate-800">Operational Focus: </strong>
                    {stage.details}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Helpful Hint Footer */}
      <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/40 p-2.5 text-[11px] text-sky-900 text-center font-medium">
        💡 <em>Note: Click on any stage card above to inspect in-depth engineering and commercialization protocols.</em>
      </div>
    </div>
  );
}

/** 2. Cash Flow Cycle Graph Visual (Strictly Ordered 5 Lifecycle Stages) */
export function CashFlowCycleGraphVisual() {
  const [selectedPhase, setSelectedPhase] = useState<string>('introduction');

  const phasesList = [
    {
      id: 'development',
      num: 1,
      name: 'Development Stage (R&D)',
      sales: 'Zero ($0)',
      cashFlow: 'Deeply Negative (-ve)',
      color: 'stroke-rose-500 fill-rose-50',
      badge: 'bg-rose-100 text-rose-800 border-rose-200',
      why: 'Product is still in laboratory formulation and engineering design; zero sales revenue while substantial capital is spent on equipment, patents, and pilot trials.',
      takeaway: 'Max negative cash burn before any revenue is generated.'
    },
    {
      id: 'introduction',
      num: 2,
      name: 'Introduction (Launch) Stage',
      sales: 'Positive and Rising (+ve)',
      cashFlow: 'Negative (-ve)',
      color: 'stroke-amber-500 fill-amber-50',
      badge: 'bg-amber-100 text-amber-800 border-amber-200',
      why: 'Initial sales have commenced, but heavy outlays on national advertising, distributor discounts, and working capital inventory outpace revenue.',
      takeaway: 'Critical answer to Question 14(b): Cash flow is negative while sales are positive!'
    },
    {
      id: 'growth',
      num: 3,
      name: 'Growth Stage',
      sales: 'Rapidly Rising (+ve)',
      cashFlow: 'Crosses to Positive (+ve)',
      color: 'stroke-emerald-500 fill-emerald-50',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      why: 'Market acceptance expands; sales volume grows exponentially, covering fixed costs and driving strong positive cash inflow.',
      takeaway: 'Break-even point is achieved; cash flow curve shows steep upward slope.'
    },
    {
      id: 'maturity',
      num: 4,
      name: 'Maturity Stage',
      sales: 'Peaks and Plateaus (+ve)',
      cashFlow: 'Maximum Positive Peak (+ve)',
      color: 'stroke-blue-500 fill-blue-50',
      badge: 'bg-blue-100 text-blue-800 border-blue-200',
      why: 'Manufacturing achieves peak efficiency and economies of scale. Initial R&D investments are fully amortized, generating the highest operational cash flow.',
      takeaway: 'Cash flow is maximum at maturity compared to all other stages.'
    },
    {
      id: 'decline',
      num: 5,
      name: 'Decline Stage',
      sales: 'Falling (-ve trend)',
      cashFlow: 'Decreasing (+ve but drops)',
      color: 'stroke-slate-500 fill-slate-50',
      badge: 'bg-slate-100 text-slate-800 border-slate-200',
      why: 'Market saturation, emergence of superior substitutes, and price discounting compress margins and decrease cash inflow.',
      takeaway: 'Cash flow starts to decline after maturity as sales volumes contract.'
    }
  ];

  const curr = phasesList.find((p) => p.id === selectedPhase) || phasesList[1];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Figure Interpreter · Section 16.5
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Product Life Cycle: Sales vs. Cash Flow Curves
          </h4>
        </div>
        <span className="text-xs text-slate-500">Interactive SVG Plot</span>
      </div>

      {/* SVG Canvas */}
      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/60 p-3">
        <svg viewBox="0 0 650 300" className="w-full h-auto max-h-[260px] overflow-visible">
          {/* Grid Lines */}
          <line x1="80" y1="20" x2="80" y2="260" stroke="#94a3b8" strokeWidth="2" />
          <line x1="80" y1="180" x2="620" y2="180" stroke="#475569" strokeWidth="2.5" />

          {/* Zero Axis Label */}
          <text x="50" y="185" fill="#64748b" fontSize="12" fontWeight="bold">0 (Axis)</text>
          <text x="40" y="70" fill="#0369a1" fontSize="12" fontWeight="bold">+ve</text>
          <text x="40" y="240" fill="#e11d48" fontSize="12" fontWeight="bold">-ve</text>

          {/* Phase Divider Vertical Lines */}
          <line x1="170" y1="20" x2="170" y2="260" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="260" y1="20" x2="260" y2="260" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="380" y1="20" x2="380" y2="260" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="510" y1="20" x2="510" y2="260" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Phase Column Labels */}
          <text x="125" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">1. Development</text>
          <text x="215" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">2. Introduction</text>
          <text x="320" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">3. Growth</text>
          <text x="445" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">4. Maturity</text>
          <text x="565" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">5. Decline</text>

          {/* Sales Curve (Orange/Amber) */}
          <path
            d="M 170 180 Q 215 170 260 140 T 380 60 T 510 50 Q 565 70 610 130"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="3.5"
          />

          {/* Cash Flow Curve (Emerald/Teal) */}
          <path
            d="M 80 180 Q 125 250 170 240 Q 215 220 260 180 Q 320 120 380 90 T 510 80 Q 565 110 610 150"
            fill="none"
            stroke="#059669"
            strokeWidth="3.5"
          />

          {/* Critical Highlight Marker for Introduction Stage (Question 14b) */}
          <circle cx="215" cy="155" r="5" fill="#f59e0b" />
          <circle cx="215" cy="225" r="5" fill="#059669" />
          <line x1="215" y1="155" x2="215" y2="225" stroke="#e11d48" strokeDasharray="2 2" strokeWidth="1.5" />

          {/* Legend */}
          <g transform="translate(100, 275)">
            <line x1="0" y1="0" x2="30" y2="0" stroke="#f59e0b" strokeWidth="3" />
            <text x="35" y="4" fill="#78350f" fontSize="11" fontWeight="bold">Sales Curve (Positive throughout commercialization)</text>

            <line x1="330" y1="0" x2="360" y2="0" stroke="#059669" strokeWidth="3" />
            <text x="365" y="4" fill="#065f46" fontSize="11" fontWeight="bold">Cash Flow Curve (Negative in Development &amp; Introduction)</text>
          </g>
        </svg>
      </div>

      {/* Strictly Ordered 5 Lifecycle Stage Selector */}
      <div className="mt-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Select Lifecycle Stage (Sequential 1 to 5):
        </span>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-5 gap-1.5">
          {phasesList.map((phase) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => setSelectedPhase(phase.id)}
              className={`rounded-xl border p-2 text-center transition-all ${
                selectedPhase === phase.id
                  ? 'border-sky-500 bg-sky-500 text-white font-bold shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="text-[10px] uppercase font-bold opacity-80">Stage {phase.num}</div>
              <div className="text-xs truncate font-semibold">{phase.name.split(' ')[0]}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Phase Explanation Card */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
          <h5 className="text-sm font-bold text-slate-900">{curr.name}</h5>
          <div className="flex gap-2">
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
              Sales: {curr.sales}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                curr.cashFlow.includes('Negative')
                  ? 'bg-rose-100 text-rose-900'
                  : 'bg-emerald-100 text-emerald-900'
              }`}
            >
              Cash Flow: {curr.cashFlow}
            </span>
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-700 leading-relaxed">
          <strong>Economic Explanation:</strong> {curr.why}
        </p>

        <div className="mt-2 text-xs text-sky-900 font-semibold bg-sky-100/60 p-2 rounded-lg border border-sky-200">
          📌 {curr.takeaway}
        </div>
      </div>
    </div>
  );
}

/** 3. Batch vs. Continuous Processing Comparator Visual */
export function BatchVsContinuousVisual() {
  const [activeMode, setActiveMode] = useState<'batch' | 'continuous'>('batch');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Industrial Engineering Comparator · Section 16.7
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Batch Processing vs. Continuous Processing
          </h4>
        </div>
        <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
          <button
            type="button"
            onClick={() => setActiveMode('batch')}
            className={`rounded-md px-3 py-1 text-xs font-bold transition-all ${
              activeMode === 'batch'
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Batch Mode
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('continuous')}
            className={`rounded-md px-3 py-1 text-xs font-bold transition-all ${
              activeMode === 'continuous'
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Continuous Mode
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Schematic Card */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {activeMode === 'batch' ? 'Batch Reactor Cycle' : 'Continuous Steady-State Stream'}
          </h5>

          {activeMode === 'batch' ? (
            <div className="mt-3 space-y-2 text-xs">
              <div className="rounded-lg bg-white p-2.5 border border-slate-200 flex items-center justify-between">
                <span className="font-bold text-slate-800">1. Charging:</span>
                <span className="text-slate-600">Load fixed reactants into reactor</span>
              </div>
              <div className="rounded-lg bg-sky-50 p-2.5 border border-sky-200 flex items-center justify-between">
                <span className="font-bold text-sky-900">2. Reaction Cycle:</span>
                <span className="text-sky-800 font-mono font-semibold">Agitate &amp; Heat for t hours</span>
              </div>
              <div className="rounded-lg bg-white p-2.5 border border-slate-200 flex items-center justify-between">
                <span className="font-bold text-slate-800">3. Discharging:</span>
                <span className="text-slate-600">Drain entire product batch</span>
              </div>
              <div className="rounded-lg bg-amber-50 p-2.5 border border-amber-200 flex items-center justify-between">
                <span className="font-bold text-amber-900">4. Turnaround Downtime:</span>
                <span className="text-amber-800">Cleaning, sanitizing, inspection</span>
              </div>
            </div>
          ) : (
            <div className="mt-3 space-y-2 text-xs">
              <div className="rounded-lg bg-emerald-50 p-2.5 border border-emerald-200 flex items-center justify-between">
                <span className="font-bold text-emerald-900">Inlet Feed:</span>
                <span className="text-emerald-800 font-mono font-semibold">Constant flow (kg/hr) ➔</span>
              </div>
              <div className="rounded-lg bg-blue-50 p-2.5 border border-blue-200 flex items-center justify-between">
                <span className="font-bold text-blue-900">Steady-State Reaction:</span>
                <span className="text-blue-800 font-semibold">DCS automated 24/7 invariant run</span>
              </div>
              <div className="rounded-lg bg-emerald-50 p-2.5 border border-emerald-200 flex items-center justify-between">
                <span className="font-bold text-emerald-900">Outlet Stream:</span>
                <span className="text-emerald-800 font-mono font-semibold">➔ Uninterrupted product harvest</span>
              </div>
              <div className="rounded-lg bg-white p-2.5 border border-slate-200 flex items-center justify-between">
                <span className="font-bold text-slate-800">Downtime:</span>
                <span className="text-slate-600">Zero routine downtime; annual overhaul only</span>
              </div>
            </div>
          )}
        </div>

        {/* Feature Highlights */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs space-y-2.5">
          <h5 className="font-bold text-slate-900 uppercase tracking-wide text-xs">Key Trade-offs</h5>
          <div className="flex justify-between border-b border-slate-100 pb-1.5">
            <span className="text-slate-500 font-medium">Capital Investment (CAPEX):</span>
            <span className="font-bold text-slate-800">
              {activeMode === 'batch' ? 'Lower (Standard Vessels)' : 'Massive (Piping & Automation)'}
            </span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-1.5">
            <span className="text-slate-500 font-medium">Operational Flexibility:</span>
            <span className="font-bold text-slate-800">
              {activeMode === 'batch' ? 'Extremely High (Multiple recipes)' : 'Inflexible (Single reaction)'}
            </span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-1.5">
            <span className="text-slate-500 font-medium">Product Consistency:</span>
            <span className="font-bold text-slate-800">
              {activeMode === 'batch' ? 'Minor batch-to-batch variation' : 'Uniform & Perfectly Identical'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">Representative Industries:</span>
            <span className="font-bold text-sky-800">
              {activeMode === 'batch' ? 'Pharma, Chocolates, Specialty Dyes' : 'Ammonia, Urea, Sulphuric Acid'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 4. Master Visual Dispatcher for Unit 16 */
export function ChemistryUnit16Visual({ type }: { type: string }) {
  switch (type) {
    case 'product_lifecycle':
      return <ProductDevelopmentLifecycleVisual />;
    case 'cash_flow_cycle':
      return <CashFlowCycleGraphVisual />;
    case 'batch_vs_continuous':
      return <BatchVsContinuousVisual />;
    default:
      return null;
  }
}
