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
  Factory,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  Leaf,
  Layers,
  ArrowRight
} from 'lucide-react';

/** 1. Product Development Lifecycle Stepper (8 Stages) */
export function ProductDevelopmentLifecycleVisual() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: 1,
      title: 'Idea Generation',
      icon: Lightbulb,
      color: 'sky',
      summary: 'Systematic search for new product ideas from R&D, market gaps, and customer feedback.',
      details: 'Ideas are sourced internally (chemists, sales data, patent disclosures) or externally (customer pain points, regulatory bans on older chemicals). Quantity of ideas matters most.'
    },
    {
      num: 2,
      title: 'Idea Screening',
      icon: Filter,
      color: 'indigo',
      summary: 'Filtering and dropping unfeasible, hazardous, or unprofitable concepts early.',
      details: 'Evaluates ideas against chemical feasibility, raw material supply security, existing plant capabilities, environmental regulations, and corporate mission.'
    },
    {
      num: 3,
      title: 'Concept Testing',
      icon: Users,
      color: 'blue',
      summary: 'Presenting the product concept to target customers to measure commercial appeal.',
      details: 'Prospective buyers evaluate descriptions, symbolic formulations, or mock-up packaging to test willingness to buy before expensive physical synthesis begins.'
    },
    {
      num: 4,
      title: 'Marketing Strategy',
      icon: TrendingUp,
      color: 'emerald',
      summary: 'Formulating pricing, distribution channels, branding, and advertising budgets.',
      details: 'Outlines the target market profile, planned product positioning, wholesale distributor margins, packaging sizes, and multi-year revenue goals.'
    },
    {
      num: 5,
      title: 'Business Analysis',
      icon: BarChart3,
      color: 'amber',
      summary: 'Financial evaluation of sales forecasts, CAPEX, OPEX, margins, and payback period.',
      details: 'Rigorous calculation of Break-Even Point (BEP), Return on Investment (ROI), and Net Present Value (NPV). If metrics meet the corporate hurdle rate, funding is unlocked.'
    },
    {
      num: 6,
      title: 'Product Development',
      icon: FlaskConical,
      color: 'violet',
      summary: 'Physical prototype synthesis and pilot plant scale-up trials.',
      details: 'Chemists and chemical engineers convert the paper concept into physical test batches, optimizing reaction kinetics, heat dissipation, and safety tolerances.'
    },
    {
      num: 7,
      title: 'Test Marketing',
      icon: Store,
      color: 'rose',
      summary: 'Limited geographical launch in real-world retail channels to evaluate performance.',
      details: 'Gauges customer repurchase rates, distributor responsiveness, shelf life, and packaging durability under real climatic conditions before full national rollout.'
    },
    {
      num: 8,
      title: 'Commercial Launch',
      icon: Rocket,
      color: 'teal',
      summary: 'Full-scale mass manufacturing, global supply chain activation, and marketing.',
      details: 'Commits massive capital to 24/7 commercial plant operation, bulk raw material contracts, nationwide logistics distribution, and intensive promotional campaigns.'
    }
  ];

  const current = steps[activeStep];
  const Icon = current.icon;

  return (
    <div className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Interactive Roadmap · Section 16.3
          </span>
          <h4 className="text-base font-bold text-slate-900">
            The 8 Stages of New Product Development (NPD)
          </h4>
        </div>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          Stage {activeStep + 1} of 8
        </span>
      </div>

      {/* Stepper Dots */}
      <div className="mt-4 flex items-center justify-between gap-1 overflow-x-auto py-2">
        {steps.map((s, idx) => {
          const StepIcon = s.icon;
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`flex flex-col items-center gap-1 min-w-[58px] p-1.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-sky-500 text-white font-bold shadow-xs scale-105'
                  : isPassed
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                <StepIcon className="h-4 w-4" />
              </div>
              <span className="text-[10px] truncate max-w-[54px]">{s.num}. {s.title.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Card */}
      <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/50 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-xs">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Stage {current.num}</span>
              <h5 className="text-base font-bold text-slate-900">{current.title}</h5>
            </div>
            <p className="mt-1 text-sm font-semibold text-slate-800">{current.summary}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{current.details}</p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-4 flex justify-between gap-2">
        <button
          type="button"
          disabled={activeStep === 0}
          onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50"
        >
          Previous Stage
        </button>
        <button
          type="button"
          disabled={activeStep === steps.length - 1}
          onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
          className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-40 hover:bg-sky-700 shadow-2xs"
        >
          Next Stage <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

/** 2. Cash Flow Cycle Graph Visual (Textbook Figure Interpretation) */
export function CashFlowCycleGraphVisual() {
  const [selectedPhase, setSelectedPhase] = useState<string>('introduction');

  const phases: Record<
    string,
    {
      name: string;
      sales: string;
      cashFlow: string;
      color: string;
      why: string;
      takeaway: string;
    }
  > = {
    development: {
      name: '1. Development (R&D)',
      sales: 'Zero ($0)',
      cashFlow: 'Deeply Negative (-ve)',
      color: 'stroke-rose-500 fill-rose-50',
      why: 'Product is still in laboratory formulation and engineering design; zero sales revenue while substantial capital is spent on equipment, patents, and pilot trials.',
      takeaway: 'Max negative cash burn before any revenue is generated.'
    },
    introduction: {
      name: '2. Introduction (Launch)',
      sales: 'Positive and Rising (+ve)',
      cashFlow: 'Negative (-ve)',
      color: 'stroke-amber-500 fill-amber-50',
      why: 'Initial sales have commenced, but heavy outlays on national advertising, distributor discounts, and working capital inventory outpace revenue.',
      takeaway: 'Critical answer to Textbook Question 14(b): Cash flow is negative while sales are positive!'
    },
    growth: {
      name: '3. Growth Stage',
      sales: 'Rapidly Rising (+ve)',
      cashFlow: 'Crosses to Positive (+ve)',
      color: 'stroke-emerald-500 fill-emerald-50',
      why: 'Market acceptance expands; sales volume grows exponentially, covering fixed costs and driving strong positive cash inflow.',
      takeaway: 'Break-even point is achieved; cash flow curve shows steep upward slope.'
    },
    maturity: {
      name: '4. Maturity Stage',
      sales: 'Peaks and Plateaus (+ve)',
      cashFlow: 'Maximum Positive Peak (+ve)',
      color: 'stroke-blue-500 fill-blue-50',
      why: 'Manufacturing achieves peak efficiency and economies of scale. Initial R&D investments are fully amortized, generating the highest operational cash flow.',
      takeaway: 'Cash flow is maximum at maturity compared to all other stages.'
    },
    decline: {
      name: '5. Decline Stage',
      sales: 'Falling (-ve trend)',
      cashFlow: 'Decreasing (+ve but drops)',
      color: 'stroke-slate-500 fill-slate-50',
      why: 'Market saturation, emergence of superior substitutes, and price discounting compress margins and decrease cash inflow.',
      takeaway: 'Cash flow starts to decline after maturity as sales volumes contract.'
    }
  };

  const curr = phases[selectedPhase];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Textbook p. 684 Figure Interpreter · Section 16.5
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
          <text x="125" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">Development</text>
          <text x="215" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">Introduction</text>
          <text x="320" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">Growth</text>
          <text x="445" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">Maturity</text>
          <text x="565" y="35" textAnchor="middle" fill="#64748b" fontSize="11" fontWeight="bold">Decline</text>

          {/* Sales Curve (Orange) */}
          <path
            d="M 170 180 C 200 175, 230 160, 260 140 C 310 100, 350 50, 440 50 C 490 50, 540 80, 600 120"
            fill="none"
            stroke="#f97316"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text x="605" y="125" fill="#f97316" fontSize="13" fontWeight="bold">Sales Curve</text>

          {/* Cash Flow Curve (Blue) */}
          <path
            d="M 80 180 C 110 215, 140 240, 170 245 C 210 250, 250 230, 290 180 C 330 135, 380 110, 460 105 C 510 105, 550 120, 600 150"
            fill="none"
            stroke="#2563eb"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text x="605" y="155" fill="#2563eb" fontSize="13" fontWeight="bold">Cash Flow</text>

          {/* Break Even Point Dot */}
          <circle cx="290" cy="180" r="5" fill="#10b981" />
          <text x="295" y="195" fill="#10b981" fontSize="10" fontWeight="bold">Break-Even (CF = 0)</text>

          {/* Question 14 Highlight Point (Introduction phase: Sales > 0, CF < 0) */}
          <rect x="175" y="145" width="80" height="95" fill="#fef08a" opacity="0.35" rx="6" />
          <text x="215" y="215" textAnchor="middle" fill="#854d0e" fontSize="9" fontWeight="bold">Sales &gt; 0, CF &lt; 0</text>
        </svg>
      </div>

      {/* Phase Inspector Selector */}
      <div className="mt-4 flex flex-wrap gap-2">
        {Object.keys(phases).map((key) => {
          const isSelected = selectedPhase === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedPhase(key)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {phases[key].name.split(' ')[1]}
            </button>
          );
        })}
      </div>

      {/* Selected Phase Inspector Box */}
      <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/60 p-4">
        <h5 className="text-sm font-bold text-slate-900">{curr.name}</h5>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg bg-white p-2.5 border border-slate-100">
            <span className="font-bold text-orange-600">Sales Level: </span>
            <span className="text-slate-700">{curr.sales}</span>
          </div>
          <div className="rounded-lg bg-white p-2.5 border border-slate-100">
            <span className="font-bold text-blue-600">Net Cash Flow: </span>
            <span className="text-slate-700">{curr.cashFlow}</span>
          </div>
        </div>
        <p className="mt-2 text-xs text-slate-700 leading-relaxed"><strong className="text-slate-900">Economic Drivers:</strong> {curr.why}</p>
        <p className="mt-1 text-xs text-sky-800 font-semibold"><strong className="text-sky-950">NEB Exam Key:</strong> {curr.takeaway}</p>
      </div>
    </div>
  );
}

/** 3. Batch vs Continuous Processing Visual */
export function BatchVsContinuousVisual() {
  const [activeMode, setActiveMode] = useState<'batch' | 'continuous'>('batch');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
            Operational Engineering · Section 16.8
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Batch Processing (Plant A) vs. Continuous Processing (Plant B)
          </h4>
        </div>
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setActiveMode('batch')}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
              activeMode === 'batch'
                ? 'bg-amber-500 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Plant A (Batch)
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('continuous')}
            className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
              activeMode === 'continuous'
                ? 'bg-sky-600 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Plant B (Continuous)
          </button>
        </div>
      </div>

      {/* Visual Simulation Display */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Plant Flow Diagram */}
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 flex flex-col justify-between">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            {activeMode === 'batch' ? 'Plant A: Cyclic Batch Vessel' : 'Plant B: Steady-State Tubular Train'}
          </div>

          <div className="my-6 flex items-center justify-center">
            {activeMode === 'batch' ? (
              <div className="relative flex flex-col items-center">
                <div className="h-28 w-28 rounded-2xl border-4 border-amber-400 bg-amber-100/60 flex flex-col items-center justify-center shadow-inner text-center p-2">
                  <RefreshCw className="h-7 w-7 text-amber-600 animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="mt-1 text-[11px] font-bold text-amber-900">Charge ➔ React ➔ Discharge</span>
                </div>
                <div className="mt-2 text-[10px] text-amber-700 font-semibold">Turnaround & Sanitization Downtime</div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-sky-200 px-2 py-1 text-[10px] font-bold text-sky-800">Raw Feed In</div>
                <ArrowRight className="h-4 w-4 text-sky-600" />
                <div className="h-16 w-36 rounded-xl border-2 border-sky-500 bg-sky-100 flex items-center justify-center text-center p-1 text-[11px] font-bold text-sky-950">
                  Continuous Tubular Reactor
                </div>
                <ArrowRight className="h-4 w-4 text-sky-600" />
                <div className="rounded-lg bg-emerald-200 px-2 py-1 text-[10px] font-bold text-emerald-800">Product Out</div>
              </div>
            )}
          </div>

          <div className="text-[11px] text-slate-500 text-center">
            {activeMode === 'batch'
              ? 'Intermittent flow · High turnaround overhead · Multipurpose recipe changes'
              : 'Unbroken steady flow · Zero cleaning downtime · Inflexible dedicated chemistry'}
          </div>
        </div>

        {/* Technical Attributes Table */}
        <div className="rounded-xl border border-slate-100 bg-white p-4">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Operational Attributes</h5>
          <ul className="space-y-2 text-xs">
            <li className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Volume:</span>
              <span className="font-semibold text-slate-900">{activeMode === 'batch' ? 'Low to moderate' : 'Massive bulk tonnage'}</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">CAPEX Investment:</span>
              <span className="font-semibold text-slate-900">{activeMode === 'batch' ? 'Lower initial cost' : 'Very high initial investment'}</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Recipe Flexibility:</span>
              <span className="font-semibold text-slate-900">{activeMode === 'batch' ? 'High (different products daily)' : 'Zero (single product only)'}</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Product Uniformity:</span>
              <span className="font-semibold text-slate-900">{activeMode === 'batch' ? 'Batch-to-batch variation' : 'Identical standard quality'}</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-500">Contamination Risk:</span>
              <span className="font-semibold text-slate-900">{activeMode === 'batch' ? 'Higher between batches' : 'Minimal (closed loop)'}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-slate-500">Typical Industries:</span>
              <span className="font-semibold text-slate-900">{activeMode === 'batch' ? 'Pharma, Chocolate, Dyes' : 'Ammonia, H2SO4, Refinery'}</span>
            </li>
          </ul>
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
