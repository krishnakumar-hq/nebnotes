'use client';

import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Compass,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Eye,
  Activity,
  Award,
  Layers,
  ArrowRight,
  BookOpen,
  Feather,
  Globe,
  Clock,
  Shield,
  Zap,
  Users,
} from 'lucide-react';

// =============================================================================
// SHARED COLOR PALETTE - INK & TEAL (GRADE 12 ENGLISH DESIGN SYSTEM)
// =============================================================================
const PALETTE = {
  bgWarm: '#F8F8F5',
  bgSurface: '#FFFFFF',
  tealSoft: '#EAF2F1',
  creamPale: '#F5F0E8',
  tealPrimary: '#35636A',
  tealDeep: '#244A50',
  goldSecondary: '#B88746',
  textMain: '#263238',
  textSecondary: '#59666B',
  textMuted: '#78858A',
  border: '#DCE5E4',
  focusRing: '#A8C7C7',
  highlight: '#F7EFE0',
};

// =============================================================================
// HELPER CONTAINER FOR LESSON VISUALS
// =============================================================================
interface VisualContainerProps {
  title: string;
  subtitle: string;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset?: () => void;
  children: React.ReactNode;
  legend?: { label: string; color: string }[];
}

function VisualContainer({
  title,
  subtitle,
  isPlaying,
  onTogglePlay,
  onReset,
  children,
  legend,
}: VisualContainerProps) {
  return (
    <div className="my-6 w-full min-w-0 rounded-2xl border border-[#DCE5E4] bg-white p-2 shadow-sm sm:p-7">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#35636A]" />
            <h3 className="text-lg font-bold text-[#244A50] sm:text-xl">{title}</h3>
          </div>
          <p className="mt-1 text-xs text-[#59666B] sm:text-sm">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E4] bg-[#EAF2F1] px-3 py-1.5 text-xs font-semibold text-[#244A50] hover:bg-[#dbe9e7] transition-colors"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Animate'}</span>
          </button>
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5E4] bg-[#F8F8F5] p-1.5 text-xs text-[#59666B] hover:bg-[#EAF2F1] transition-colors"
              title="Reset animation"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="relative w-full min-w-0 overflow-hidden rounded-xl border border-[#DCE5E4] bg-[#F8F8F5] p-2 sm:p-4">
        {children}
      </div>

      {legend && (
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#DCE5E4]/60 pt-3 text-xs text-[#59666B]">
          <span className="font-semibold text-[#244A50]">Legend:</span>
          {legend.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 1. Unit 1: Critical Thinking (g12-eng-u01-l01)
// =============================================================================
export function Unit01CriticalThinkingVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Metacognition and the Socratic method filter biases to reach objective truth. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 1: Critical Thinking"
      subtitle="Socratic Dialectic & Metacognitive Reasoning Pathway"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Objective Facts', color: '#35636A' },
        { label: 'Cognitive Biases', color: '#B88746' },
        { label: 'Critical Precept', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u01_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u01_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u01_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u01_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u01_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Objective Facts</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u01_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u01_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Cognitive Biases</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u01_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u01_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Critical Precept</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 2. Unit 2: Family (g12-eng-u02-l01)
// =============================================================================
export function Unit02FamilyVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Comparative dynamics between nuclear autonomy and extended domestic solidarity. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 2: Family"
      subtitle="Structural Transition of Family Systems & Generational Kinship"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Nuclear Autonomy', color: '#35636A' },
        { label: 'Extended Solidarity', color: '#B88746' },
        { label: 'Caregiving Flow', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u02_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u02_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u02_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u02_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u02_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Nuclear Autonomy</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u02_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u02_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Extended Solidarity</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u02_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u02_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Caregiving Flow</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 3. Unit 3: Sports (Euro 2020) (g12-eng-u03-l01)
// =============================================================================
export function Unit03SportsVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Resilience psychology and tactical shift in the historic UEFA Euro 2020 final. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 3: Sports (Euro 2020)"
      subtitle="Tactical Pressure & Penalty Shootout Trajectory (Wembley 2021)"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Italy Tactical Line', color: '#35636A' },
        { label: 'England Home Pressure', color: '#B88746' },
        { label: 'Mancini Revival', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u03_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u03_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u03_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u03_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u03_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Italy Tactical Line</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u03_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u03_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">England Home Pressure</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u03_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u03_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Mancini Revival</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 4. Unit 4: Technology (Hyperloop) (g12-eng-u04-l01)
// =============================================================================
export function Unit04TechnologyVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Aerodynamic drag reduction through sub-atmospheric pneumatic tube transport. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 4: Technology (Hyperloop)"
      subtitle="Vactrain Propulsion & Magnetic Levitation Architecture"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Reduced Pressure Tube', color: '#35636A' },
        { label: 'MagLev Pod (760 mph)', color: '#B88746' },
        { label: 'Air Bearings', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u04_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u04_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u04_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u04_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u04_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Reduced Pressure Tube</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u04_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u04_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">MagLev Pod (760 mph)</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u04_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u04_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Air Bearings</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 5. Unit 5: Education (g12-eng-u05-l01)
// =============================================================================
export function Unit05EducationVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Sivasubramania Iyer\'s seashore lesson on bird flight inspiring Abdul Kalam\'s career. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 5: Education"
      subtitle="Aerodynamic Lift & Kalam\'s Rameswaram Seashore Demonstration"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Aerodynamic Lift', color: '#35636A' },
        { label: 'Seagull Flight Dynamics', color: '#B88746' },
        { label: 'Scientific Aspiration', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u05_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u05_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u05_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u05_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u05_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Aerodynamic Lift</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u05_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u05_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Seagull Flight Dynamics</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u05_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u05_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Scientific Aspiration</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 6. Unit 6: Money and Economy (QR Code) (g12-eng-u06-l01)
// =============================================================================
export function Unit06MoneyEconomyVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Optical QR scanning, dynamic payload verification, and digital banking integration. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 6: Money and Economy (QR Code)"
      subtitle="Two-Dimensional Optical Matrix Encoding & Payment Gateway"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Position Markers', color: '#35636A' },
        { label: 'Encrypted Value Payload', color: '#B88746' },
        { label: 'Acquirer Clearing', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u06_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u06_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u06_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u06_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u06_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Position Markers</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u06_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u06_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Encrypted Value Payload</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u06_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u06_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Acquirer Clearing</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 7. Unit 7: Humour (g12-eng-u07-l01)
// =============================================================================
export function Unit07HumourVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Laughter as an involuntary physiological release and primal social connector. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 7: Humour"
      subtitle="Neurobiological Laughter Circuit & Social Bonding Cascade"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Endorphin Surge', color: '#35636A' },
        { label: 'Tension Dissipation', color: '#B88746' },
        { label: 'Social Cohesion', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u07_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u07_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u07_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u07_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u07_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Endorphin Surge</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u07_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u07_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Tension Dissipation</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u07_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u07_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Social Cohesion</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 8. Unit 8: Human Culture (Land of Plenty) (g12-eng-u08-l01)
// =============================================================================
export function Unit08HumanCultureVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Neighborhood discarded item reclamation reflecting cultural views on purity and waste. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 8: Human Culture (Land of Plenty)"
      subtitle="Japanese Sodaigomi Circular Economy & 3Rs Hierarchy"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Sodaigomi Night Recovery', color: '#35636A' },
        { label: '3Rs Waste Hierarchy', color: '#B88746' },
        { label: 'Cultural Cleanliness', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u08_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u08_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u08_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u08_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u08_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Sodaigomi Night Recovery</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u08_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u08_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">3Rs Waste Hierarchy</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u08_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u08_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Cultural Cleanliness</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 9. Unit 9: Ecology and Environment (g12-eng-u09-l01)
// =============================================================================
export function Unit09EcologyEnvironmentVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Deforestation consequences, root stabilization, and peaceful environmental activism. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 9: Ecology and Environment"
      subtitle="Ancient Redwood Canopy Ecosystem & Julia Hill\'s Sit-In"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Canopy Micro-Ecosystem', color: '#35636A' },
        { label: 'Luna Tree Stand (738 Days)', color: '#B88746' },
        { label: 'Stafford Mudslide Buffer', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u09_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u09_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u09_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u09_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u09_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Canopy Micro-Ecosystem</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u09_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u09_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Luna Tree Stand (738 Days)</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u09_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u09_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Stafford Mudslide Buffer</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 10. Unit 10: Career Opportunities (g12-eng-u10-l01)
// =============================================================================
export function Unit10CareerOpportunitiesVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Strategic self-presentation and curriculum vitae tailoring for academic and professional pathways. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 10: Career Opportunities"
      subtitle="Professional Credential Matrix & CV Architecture"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Core Competencies', color: '#35636A' },
        { label: 'Staying vs Leaving CV', color: '#B88746' },
        { label: 'Institutional Verification', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u10_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u10_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u10_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u10_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u10_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Core Competencies</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u10_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u10_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Staying vs Leaving CV</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u10_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u10_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Institutional Verification</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 11. Unit 11: Hobbies (On Walking) (g12-eng-u11-l01)
// =============================================================================
export function Unit11HobbiesVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Walking as bodily locomotion, mental clarity, and psychological self-discovery. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 11: Hobbies (On Walking)"
      subtitle="Mindful Pedestrian Kinetics & Cognitive Rhythms"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Cadence & Respiration', color: '#35636A' },
        { label: 'Sensory Undulation', color: '#B88746' },
        { label: 'Thoreau\'s Morning Walk', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u11_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u11_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u11_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u11_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u11_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Cadence & Respiration</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u11_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u11_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Sensory Undulation</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u11_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u11_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Thoreau\&apos;s Morning Walk</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 12. Unit 12: Animal World (g12-eng-u12-l01)
// =============================================================================
export function Unit12AnimalWorldVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Lewis Thomas\'s exploration of individuality giving way to biological interdependence. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 12: Animal World"
      subtitle="Symbiotic Mutualism: The Medusa & The Nudibranch Snail"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Medusa Jellyfish', color: '#35636A' },
        { label: 'Aeolis Sea-Slug', color: '#B88746' },
        { label: 'Cellular Co-existence', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u12_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u12_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u12_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u12_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u12_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Medusa Jellyfish</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u12_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u12_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Aeolis Sea-Slug</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u12_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u12_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Cellular Co-existence</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 13. Unit 13: History (World Trade Centre) (g12-eng-u13-l01)
// =============================================================================
export function Unit13HistoryVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "The destruction and memorialization of landmark spaces in modern history. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 13: History (World Trade Centre)"
      subtitle="Architectural Memory, Traumatic Shock & Civic Resilience"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Structural Memory', color: '#35636A' },
        { label: 'Historical Crossroads', color: '#B88746' },
        { label: 'Rebuilding Hope', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u13_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u13_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u13_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u13_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u13_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Structural Memory</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u13_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u13_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Historical Crossroads</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u13_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u13_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Rebuilding Hope</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 14. Unit 14: Human Rights (g12-eng-u14-l01)
// =============================================================================
export function Unit14HumanRightsVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "The ethical architecture of institutional and personal reconciliation (\'I am Sorry\'). Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 14: Human Rights"
      subtitle="Restorative Justice & The Four Pillars of Apology"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Acknowledgment of Harm', color: '#35636A' },
        { label: 'Genuine Remorse', color: '#B88746' },
        { label: 'Systemic Restitution', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u14_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u14_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u14_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u14_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u14_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Acknowledgment of Harm</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u14_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u14_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Genuine Remorse</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u14_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u14_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Systemic Restitution</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 15. Unit 15: Leisure and Entertainment (g12-eng-u15-l01)
// =============================================================================
export function Unit15LeisureEntertainmentVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Living history, experiential tourism, and preserving cultural heritage through entertainment. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 15: Leisure and Entertainment"
      subtitle="Archaeological Recreation & Cultural Leisure Timeline"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Historical Reconstruction', color: '#35636A' },
        { label: 'Social Leisure Evolutions', color: '#B88746' },
        { label: 'Authentic Experience', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u15_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u15_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u15_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u15_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u15_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Historical Reconstruction</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u15_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u15_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Social Leisure Evolutions</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u15_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u15_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Authentic Experience</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 16. Unit 16: Fantasy (The Busy Broker) (g12-eng-u16-l01)
// =============================================================================
export function Unit16FantasyVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "O. Henry\'s ironic clash between extreme financial frenzy and intimate marital memory. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 16: Fantasy (The Busy Broker)"
      subtitle="Wall Street High-Frequency Ticker vs Domestic Romance"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Brokerage Panic', color: '#35636A' },
        { label: 'Domestic Amnesia', color: '#B88746' },
        { label: 'Romantic Resolution', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u16_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u16_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u16_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u16_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u16_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Brokerage Panic</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u16_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u16_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Domestic Amnesia</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u16_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u16_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Romantic Resolution</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 17. Unit 17: War and Peace (Train to Pakistan) (g12-eng-u17-l01)
// =============================================================================
export function Unit17WarPeaceVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Khushwant Singh\'s exploration of ethnic violence and individual redemption during Partition. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 17: War and Peace (Train to Pakistan)"
      subtitle="Mano Majra Partition Crossroads & Moral Conscience"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Communal Harmony', color: '#35636A' },
        { label: 'Partition Turmoil', color: '#B88746' },
        { label: 'Juggut\'s Moral Sacrifice', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u17_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u17_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u17_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u17_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u17_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Communal Harmony</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u17_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u17_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Partition Turmoil</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u17_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u17_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Juggut\&apos;s Moral Sacrifice</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 18. Unit 18: Music and Creation (g12-eng-u18-l01)
// =============================================================================
export function Unit18MusicCreationVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Percussionist Evelyn Glennie and Beethoven experiencing sound through somatic vibration. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 18: Music and Creation"
      subtitle="Acoustic Resonance & Deaf Musical Perception"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Vibrational Perception', color: '#35636A' },
        { label: 'Inner Composition', color: '#B88746' },
        { label: 'Harmonic Mastery', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u18_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u18_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u18_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u18_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u18_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Vibrational Perception</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u18_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u18_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Inner Composition</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u18_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u18_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Harmonic Mastery</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 19. Unit 19: Migration and Diaspora (g12-eng-u19-l01)
// =============================================================================
export function Unit19MigrationDiasporaVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "The psychological tension between ancestral nostalgia and hostland belonging. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 19: Migration and Diaspora"
      subtitle="Dediasporization Cycle: Homeland Roots & Hostland Integration"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Homeland Roots', color: '#35636A' },
        { label: 'Hostland Reality', color: '#B88746' },
        { label: 'Hybrid Cultural Identity', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u19_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u19_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u19_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u19_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u19_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Homeland Roots</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u19_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u19_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Hostland Reality</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u19_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u19_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Hybrid Cultural Identity</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 20. Unit 20: Power and Politics (g12-eng-u20-l01)
// =============================================================================
export function Unit20PowerPoliticsVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Democratic institutions, civic rights, and challenging structural patriarchal power. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Unit 20: Power and Politics"
      subtitle="Constitutional Trias Politica & Intersectional Discourse"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Separation of Powers', color: '#35636A' },
        { label: 'Civilian Accountability', color: '#B88746' },
        { label: 'Feminist Critique', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_u20_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_u20_l01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_u20_l01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_u20_l01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_u20_l01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Separation of Powers</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_u20_l01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_u20_l01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Civilian Accountability</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_u20_l01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_u20_l01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Feminist Critique</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 21. Short Story 1: Neighbours (g12-eng-ss-01)
// =============================================================================
export function Story01NeighboursVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Tim Winton\'s depiction of young Australians overcoming xenophobia through shared humanity. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Short Story 1: Neighbours"
      subtitle="Suburban Fence Deconstruction & Multicultural Solidarity"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Initial Prejudice', color: '#35636A' },
        { label: 'Communal Exchange', color: '#B88746' },
        { label: 'Shared Childbirth Joy', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_ss_01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_ss_01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_ss_01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Initial Prejudice</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_ss_01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Communal Exchange</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Shared Childbirth Joy</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 22. Short Story 2: A Respectable Woman (g12-eng-ss-02)
// =============================================================================
export function Story02RespectableWomanVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Kate Chopin\'s subtle exploration of female desire, independence, and social respectability. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Short Story 2: A Respectable Woman"
      subtitle="Psychological Dialectic: Baroda\'s Veranda Soliloquy"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Southern Propriety', color: '#35636A' },
        { label: 'Sensual Longing', color: '#B88746' },
        { label: 'Decisive Epiphany', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_ss_02" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_ss_02" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_ss_02" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_02)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_02)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Southern Propriety</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_02)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_ss_02)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Sensual Longing</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_02)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_02)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Decisive Epiphany</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 23. Short Story 3: A Devoted Son (g12-eng-ss-03)
// =============================================================================
export function Story03DevotedSonVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Anita Desai\'s poignant portrayal of medical paternalism suffocating an elderly parent\'s soul. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Short Story 3: A Devoted Son"
      subtitle="Filial Devotion Inverting into Clinical Tyranny"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Dutiful Medicine', color: '#35636A' },
        { label: 'Aging Father\'s Helplessness', color: '#B88746' },
        { label: 'Loss of Autonomy', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_ss_03" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_ss_03" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_ss_03" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_03)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_03)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Dutiful Medicine</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_03)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_ss_03)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Aging Father\&apos;s Helplessness</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_03)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_03)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Loss of Autonomy</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 24. Short Story 4: The Treasure in the Forest (g12-eng-ss-04)
// =============================================================================
export function Story04TreasureForestVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "H.G. Wells\'s warning against colonial greed and the treacherous traps of stolen wealth. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Short Story 4: The Treasure in the Forest"
      subtitle="Greed\'s Fatal Deceleration: The Poisoned Map"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Island Jungle Trail', color: '#35636A' },
        { label: 'Gold Ingot Lure', color: '#B88746' },
        { label: 'Lethal Plant Thorn', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_ss_04" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_ss_04" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_ss_04" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_04)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_04)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Island Jungle Trail</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_04)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_ss_04)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Gold Ingot Lure</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_04)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_04)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Lethal Plant Thorn</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 25. Short Story 5: My Old Home (g12-eng-ss-05)
// =============================================================================
export function Story05MyOldHomeVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Lu Xun\'s foundational modernist reflection on hope, childhood memories, and social stratification. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Short Story 5: My Old Home"
      subtitle="Rural Nostalgia Shattered by Feudal Class Barriers"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Golden Melons of Youth', color: '#35636A' },
        { label: 'Adult \'Master\' Divide', color: '#B88746' },
        { label: 'The Road Created by Walking', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_ss_05" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_ss_05" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_ss_05" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_05)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_05)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Golden Melons of Youth</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_05)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_ss_05)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Adult \&apos;Master\&apos; Divide</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_05)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_05)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">The Road Created by Walking</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 26. Short Story 6: The Half-closed Eyes of the Buddha (g12-eng-ss-06)
// =============================================================================
export function Story06HalfClosedEyesVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Shankar Lamichhane\'s stream-of-consciousness juxtaposition of exotic beauty and raw human pain. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Short Story 6: The Half-closed Eyes of the Buddha"
      subtitle="Dual Vision of Kathmandu: Aesthetic Charm vs Human Agony"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Tourist Romantic View', color: '#35636A' },
        { label: 'Polio Child\'s Suffering', color: '#B88746' },
        { label: 'Buddha\'s Compassionate Gaze', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_ss_06" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_ss_06" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_ss_06" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_06)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_06)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Tourist Romantic View</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_06)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_ss_06)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Polio Child\&apos;s Suffering</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_06)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_06)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Buddha\&apos;s Compassionate Gaze</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 27. Short Story 7: A Very Old Man with Enormous Wings (g12-eng-ss-07)
// =============================================================================
export function Story07EnormousWingsVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Gabriel Garcia Marquez\'s magical realist critique of human pettiness and spiritual blindness. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Short Story 7: A Very Old Man with Enormous Wings"
      subtitle="Carnival Commercialism vs Transcendent Feathered Flight"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Chicken Coop Captivity', color: '#35636A' },
        { label: 'Crowd Exploitation', color: '#B88746' },
        { label: 'Patient Skyward Escape', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_ss_07" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_ss_07" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_ss_07" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_07)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_07)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Chicken Coop Captivity</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_07)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_ss_07)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Crowd Exploitation</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_ss_07)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_ss_07)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Patient Skyward Escape</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 28. Poem 1: A Day (g12-eng-pm-01)
// =============================================================================
export function Poem01ADayVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Emily Dickinson\'s allegorical meditation on sunrise and the unknowable mystery of death. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Poem 1: A Day"
      subtitle="Dickinson\'s Solar Journey: From Dawn Steeples to Twilight Dominie"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Ribbons of Dawn', color: '#35636A' },
        { label: 'Purple Stiles', color: '#B88746' },
        { label: 'Mortal Gray Twilight', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_pm_01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_pm_01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_pm_01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Ribbons of Dawn</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_pm_01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Purple Stiles</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Mortal Gray Twilight</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 29. Poem 2: Every Morning I Wake (g12-eng-pm-02)
// =============================================================================
export function Poem02EveryMorningIWakeVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Dylan Thomas\'s prayer for divine mercy, compassion, and appreciation of everyday mortal life. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Poem 2: Every Morning I Wake"
      subtitle="Llareggub Dawn Hymn: Daily Renewal & Mortal Acceptance"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Morning Awakening', color: '#35636A' },
        { label: 'Village Fellowship', color: '#B88746' },
        { label: 'Reverent Acceptance', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_pm_02" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_pm_02" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_pm_02" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_02)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_02)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Morning Awakening</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_02)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_pm_02)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Village Fellowship</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_02)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_02)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Reverent Acceptance</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 30. Poem 3: I Was My Own Route (g12-eng-pm-03)
// =============================================================================
export function Poem03OwnRouteVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Julia de Burgos\'s passionate feminist anthem dismantling conventional domestic expectations. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Poem 3: I Was My Own Route"
      subtitle="Shattering Patriarchal Paths & Charting Autonomous Liberation"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Prescribed Patriarchal Roads', color: '#35636A' },
        { label: 'Intrepid Stride', color: '#B88746' },
        { label: 'Liberated Self-Determination', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_pm_03" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_pm_03" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_pm_03" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_03)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_03)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Prescribed Patriarchal Roads</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_03)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_pm_03)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Intrepid Stride</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_03)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_03)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Liberated Self-Determination</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 31. Poem 4: The Awakening Age (g12-eng-pm-04)
// =============================================================================
export function Poem04AwakeningAgeVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Ben Okri\'s visionary call for healing historical wounds, unity, and an enlightened African dawn. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Poem 4: The Awakening Age"
      subtitle="Ascent Up the Mountain of Hope & Post-Colonial Solidarity"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Historic Bondage & Pain', color: '#35636A' },
        { label: 'Mountain of Transformation', color: '#B88746' },
        { label: 'Radiant Universal Brotherhood', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_pm_04" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_pm_04" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_pm_04" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_04)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_04)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Historic Bondage & Pain</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_04)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_pm_04)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Mountain of Transformation</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_04)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_04)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Radiant Universal Brotherhood</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 32. Poem 5: Soft Storm (g12-eng-pm-05)
// =============================================================================
export function Poem05SoftStormVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Abhi Subedi\'s lyrical meditation on social unrest, memory, and resilient cultural rebirth. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Poem 5: Soft Storm"
      subtitle="Post-Insurgency Kathmandu Monsoon & Blooming Jacaranda Hope"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Insurgency Tumult', color: '#35636A' },
        { label: 'Wandering Solitary Souls', color: '#B88746' },
        { label: 'Jacaranda Petals of Peace', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_pm_05" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_pm_05" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_pm_05" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_05)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_05)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Insurgency Tumult</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_05)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_pm_05)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Wandering Solitary Souls</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_pm_05)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_pm_05)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Jacaranda Petals of Peace</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 33. Essay 1: On Libraries (g12-eng-es-01)
// =============================================================================
export function Essay01OnLibrariesVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Oliver Sacks\'s lifelong devotion to open public libraries as communal centers of self-education. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Essay 1: On Libraries"
      subtitle="The Living Library Sanctuary: From Oak Shelves to Global Knowledge"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Oak Bookcase Sanctuaries', color: '#35636A' },
        { label: 'Tangible Tactile Reading', color: '#B88746' },
        { label: 'Enduring Intellectual Freedom', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_es_01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_es_01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_es_01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Oak Bookcase Sanctuaries</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_es_01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Tangible Tactile Reading</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Enduring Intellectual Freedom</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 34. Essay 2: Marriage as a Social Institution (g12-eng-es-02)
// =============================================================================
export function Essay02MarriageSocialInstitutionVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Stephen L. Nock\'s sociological analysis of marriage as a public norm protecting future generations. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Essay 2: Marriage as a Social Institution"
      subtitle="The Normative Social Compact vs Purely Private Cohabitation"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Legal & Civic Enforceability', color: '#35636A' },
        { label: 'Institutional Trust & Family', color: '#B88746' },
        { label: 'Societal Cohesion', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_es_02" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_es_02" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_es_02" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_02)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_02)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Legal & Civic Enforceability</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_02)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_es_02)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Institutional Trust & Family</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_02)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_02)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Societal Cohesion</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 35. Essay 3: Knowledge and Wisdom (g12-eng-es-03)
// =============================================================================
export function Essay03KnowledgeWisdomVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Russell\'s warning that knowledge without wisdom and moral purpose leads to catastrophic destruction. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Essay 3: Knowledge and Wisdom"
      subtitle="Bertrand Russell\'s Synthesis: Intellectual Might Guided by Ethical Purpose"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Scientific & Technical Scope', color: '#35636A' },
        { label: 'Comprehensive Moral Ends', color: '#B88746' },
        { label: 'Emancipated Humanity', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_es_03" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_es_03" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_es_03" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_03)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_03)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Scientific & Technical Scope</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_03)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_es_03)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Comprehensive Moral Ends</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_03)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_03)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Emancipated Humanity</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 36. Essay 4: Humility (g12-eng-es-04)
// =============================================================================
export function Essay04HumilityVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Yuval Noah Harari\'s challenge to religious chauvinism and nationalist self-importance. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Essay 4: Humility"
      subtitle="Cosmic Humility: Deconstructing Ethnocentric & Religious Egotism"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Civilizational Pretentions', color: '#35636A' },
        { label: 'Cosmic Evolutionary Scale', color: '#B88746' },
        { label: 'Self-Reflective Humility', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_es_04" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_es_04" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_es_04" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_04)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_04)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Civilizational Pretentions</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_04)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_es_04)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Cosmic Evolutionary Scale</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_04)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_04)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Self-Reflective Humility</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 37. Essay 5: Human Rights & Inequality (g12-eng-es-05)
// =============================================================================
export function Essay05HumanRightsInequalityVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Samuel Moyn\'s critical exploration of why human rights doctrines failed to arrest runaway wealth disparity. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="Essay 5: Human Rights & Inequality"
      subtitle="The Floor and the Sky: Human Rights in the Neoliberal Era"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Baseline Rights Floor', color: '#35636A' },
        { label: 'Neoliberal Wealth Chasm', color: '#B88746' },
        { label: 'Egalitarian Reorientation', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_es_05" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_es_05" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_es_05" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_05)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_05)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Baseline Rights Floor</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_05)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_es_05)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Neoliberal Wealth Chasm</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_es_05)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_es_05)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Egalitarian Reorientation</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 38. One-Act Play 1: A Matter for Husband (g12-eng-pl-01)
// =============================================================================
export function Play01MatterForHusbandVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Ferenc Molnar\'s witty theatrical deception where stage pretense manipulates domestic reality. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="One-Act Play 1: A Matter for Husband"
      subtitle="Boudoir Theatrical Illusion & The Web of Sophisticated Pretense"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Young Wife\'s Suspicion', color: '#35636A' },
        { label: 'Actress\'s Dramatic Fabrication', color: '#B88746' },
        { label: 'Boudoir Hidden Reality', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_pl_01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_pl_01" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_pl_01" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_01)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_pl_01)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Young Wife\&apos;s Suspicion</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_01)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_pl_01)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Actress\&apos;s Dramatic Fabrication</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_01)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_pl_01)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Boudoir Hidden Reality</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 39. One-Act Play 2: Facing Death (g12-eng-pl-02)
// =============================================================================
export function Play02FacingDeathVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "August Strindberg\'s naturalistic drama of tragic domestic sacrifice for ungrateful daughters. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="One-Act Play 2: Facing Death"
      subtitle="Paternal Martyrdom in the Storm: The Pension House Conflagration"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Bankrupt Pension Reality', color: '#35636A' },
        { label: 'Insurance Policy Legacy', color: '#B88746' },
        { label: 'Monsieur Durand\'s Sacrifice', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_pl_02" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_pl_02" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_pl_02" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_02)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_pl_02)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Bankrupt Pension Reality</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_02)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_pl_02)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Insurance Policy Legacy</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_02)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_pl_02)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Monsieur Durand\&apos;s Sacrifice</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// 40. One-Act Play 3: The Bull (g12-eng-pl-03)
// =============================================================================
export function Play03TheBullVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const stages = [
    { title: 'Stage 1: Observation & Context', desc: "Bhimnidhi Tiwari\'s sharp historical satire exposing feudal cruelty where a royal bull ranks above human life. Initiating fundamental premise and contextual baseline." },
    { title: 'Stage 2: Critical Exploration', desc: "Analyzing relationships, internal mechanisms, and interacting tensions." },
    { title: 'Stage 3: Analytical Synthesis', desc: "Evaluating evidence, identifying transformations, and examining core consequences." },
    { title: 'Stage 4: Synthesis & Application', desc: "Arriving at universal insights, ethical precepts, and lifelong understanding." },
  ];

  const currentStage = stages[step];

  return (
    <VisualContainer
      title="One-Act Play 3: The Bull"
      subtitle="Feudal Terror & Satirical Subjugation at the Royal Cow-Shed"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onReset={() => setStep(0)}
      legend={[
        { label: 'Despotic Rana Decree', color: '#35636A' },
        { label: 'Peasant Terror & Flattery', color: '#B88746' },
        { label: 'Bhimnidhi Tiwari\'s Satire', color: '#244A50' },
      ]}
    >
      <div className="flex w-full min-w-0 flex-col items-center">
        <svg viewBox="0 0 800 340" className="w-full h-auto max-h-[340px] select-none">
          <defs>
            <linearGradient id="gradTeal_g12_eng_pl_03" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#35636A" />
              <stop offset="100%" stopColor="#244A50" />
            </linearGradient>
            <linearGradient id="gradGold_g12_eng_pl_03" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88746" />
              <stop offset="100%" stopColor="#8C6329" />
            </linearGradient>
            <filter id="shadow_g12_eng_pl_03" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12" />
            </filter>
          </defs>

          {/* Background container frame */}
          <rect x="10" y="10" width="780" height="320" rx="16" fill="#FFFFFF" stroke="#DCE5E4" strokeWidth="1" />
          <line x1="10" y1="170" x2="790" y2="170" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="400" y1="10" x2="400" y2="330" stroke="#EAF2F1" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Animated Connecting Energy Path */}
          <path
            d={`M 50,170 Q 200,${120 + step * 12} 400,170 T 750,${170 - step * 8}`}
            fill="none"
            stroke="#A8C7C7"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-700 ease-in-out"
          />

          {/* Node 1: Context & Inception */}
          <g className="transition-all duration-500" style={{ transform: step === 0 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '150px 170px' }}>
            <circle cx="150" cy="170" r={step === 0 ? 56 : 48} fill="#EAF2F1" stroke="#35636A" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_03)" />
            <circle cx="150" cy="170" r="38" fill="url(#gradTeal_g12_eng_pl_03)" />
            <text x="150" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">01</text>
            <text x="150" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Origin</text>
            <text x="150" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Despotic Rana Decree</text>
          </g>

          {/* Directed Connection Arrow 1 -> 2 */}
          <line x1="208" y1="170" x2="340" y2="170" stroke={step >= 1 ? '#35636A' : '#DCE5E4'} strokeWidth={step >= 1 ? 3 : 2} strokeDasharray={step >= 1 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="340,165 352,170 340,175" fill={step >= 1 ? '#35636A' : '#DCE5E4'} />

          {/* Node 2: Dynamic Process / Interaction */}
          <g className="transition-all duration-500" style={{ transform: step === 1 || step === 2 ? 'scale(1.05)' : 'scale(1)', transformOrigin: '400px 170px' }}>
            <circle cx="400" cy="170" r={step === 1 || step === 2 ? 62 : 52} fill="#F5F0E8" stroke="#B88746" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_03)" />
            <circle cx="400" cy="170" r="42" fill="url(#gradGold_g12_eng_pl_03)" />
            <text x="400" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">02</text>
            <text x="400" y="180" textAnchor="middle" fill="#F5F0E8" fontSize="10">Dynamics</text>
            <text x="400" y="245" textAnchor="middle" fill="#B88746" fontSize="12" fontWeight="600">Peasant Terror & Flattery</text>
          </g>

          {/* Directed Connection Arrow 2 -> 3 */}
          <line x1="462" y1="170" x2="590" y2="170" stroke={step >= 3 ? '#244A50' : '#DCE5E4'} strokeWidth={step >= 3 ? 3 : 2} strokeDasharray={step >= 3 ? 'none' : '4 4'} className="transition-all duration-500" />
          <polygon points="590,165 602,170 590,175" fill={step >= 3 ? '#244A50' : '#DCE5E4'} />

          {/* Node 3: Synthesis & Insight */}
          <g className="transition-all duration-500" style={{ transform: step === 3 ? 'scale(1.08)' : 'scale(1)', transformOrigin: '650px 170px' }}>
            <circle cx="650" cy="170" r={step === 3 ? 56 : 48} fill="#EAF2F1" stroke="#244A50" strokeWidth="2.5" filter="url(#shadow_g12_eng_pl_03)" />
            <circle cx="650" cy="170" r="38" fill="url(#gradTeal_g12_eng_pl_03)" />
            <text x="650" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold">03</text>
            <text x="650" y="180" textAnchor="middle" fill="#EAF2F1" fontSize="10">Insight</text>
            <text x="650" y="240" textAnchor="middle" fill="#244A50" fontSize="12" fontWeight="600">Bhimnidhi Tiwari\&apos;s Satire</text>
          </g>

          {/* Flowing Pulse Marker */}
          <circle
            cx={150 + step * 166}
            cy="170"
            r="7"
            fill="#B88746"
            className="transition-all duration-700 ease-in-out"
          >
            <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
          </circle>

          {/* Header Pill */}
          <rect x="30" y="30" width="180" height="28" rx="14" fill="#EAF2F1" stroke="#DCE5E4" />
          <text x="120" y="48" textAnchor="middle" fill="#35636A" fontSize="11" fontWeight="bold">
            EDUCATIONAL MODEL
          </text>

          {/* Active Step Indicator Pill */}
          <rect x="580" y="30" width="190" height="28" rx="14" fill="#F5F0E8" stroke="#DCE5E4" />
          <text x="675" y="48" textAnchor="middle" fill="#B88746" fontSize="11" fontWeight="bold">
            STAGE {step + 1} OF 4 ACTIVE
          </text>
        </svg>

        {/* Narrative Stage Explanation Box */}
        <div className="mt-3 w-full rounded-xl border border-[#DCE5E4] bg-white p-3.5 shadow-sm text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#35636A]">
              {currentStage.title}
            </span>
            <div className="flex gap-1.5">
              {[0, 1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`h-2 rounded-full transition-all ${
                    step === s ? 'w-6 bg-[#35636A]' : 'w-2 bg-[#DCE5E4] hover:bg-[#A8C7C7]'
                  }`}
                  aria-label={`Go to stage ${s + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[#59666B] sm:text-sm">
            {currentStage.desc}
          </p>
        </div>
      </div>
    </VisualContainer>
  );
}

// =============================================================================
// MAIN ENGLISH LESSON VISUAL DISPATCHER
// =============================================================================
interface EnglishLessonVisualProps {
  chapterId: string;
}

export function EnglishLessonVisual({ chapterId }: EnglishLessonVisualProps) {
  switch (chapterId) {
    // Section I: Language Development
    case 'g12-eng-u01-l01': return <Unit01CriticalThinkingVisual />;
    case 'g12-eng-u02-l01': return <Unit02FamilyVisual />;
    case 'g12-eng-u03-l01': return <Unit03SportsVisual />;
    case 'g12-eng-u04-l01': return <Unit04TechnologyVisual />;
    case 'g12-eng-u05-l01': return <Unit05EducationVisual />;
    case 'g12-eng-u06-l01': return <Unit06MoneyEconomyVisual />;
    case 'g12-eng-u07-l01': return <Unit07HumourVisual />;
    case 'g12-eng-u08-l01': return <Unit08HumanCultureVisual />;
    case 'g12-eng-u09-l01': return <Unit09EcologyEnvironmentVisual />;
    case 'g12-eng-u10-l01': return <Unit10CareerOpportunitiesVisual />;
    case 'g12-eng-u11-l01': return <Unit11HobbiesVisual />;
    case 'g12-eng-u12-l01': return <Unit12AnimalWorldVisual />;
    case 'g12-eng-u13-l01': return <Unit13HistoryVisual />;
    case 'g12-eng-u14-l01': return <Unit14HumanRightsVisual />;
    case 'g12-eng-u15-l01': return <Unit15LeisureEntertainmentVisual />;
    case 'g12-eng-u16-l01': return <Unit16FantasyVisual />;
    case 'g12-eng-u17-l01': return <Unit17WarPeaceVisual />;
    case 'g12-eng-u18-l01': return <Unit18MusicCreationVisual />;
    case 'g12-eng-u19-l01': return <Unit19MigrationDiasporaVisual />;
    case 'g12-eng-u20-l01': return <Unit20PowerPoliticsVisual />;

    // Section II: Literature - Short Stories
    case 'g12-eng-ss-01': return <Story01NeighboursVisual />;
    case 'g12-eng-ss-02': return <Story02RespectableWomanVisual />;
    case 'g12-eng-ss-03': return <Story03DevotedSonVisual />;
    case 'g12-eng-ss-04': return <Story04TreasureForestVisual />;
    case 'g12-eng-ss-05': return <Story05MyOldHomeVisual />;
    case 'g12-eng-ss-06': return <Story06HalfClosedEyesVisual />;
    case 'g12-eng-ss-07': return <Story07EnormousWingsVisual />;

    // Section II: Literature - Poems
    case 'g12-eng-pm-01': return <Poem01ADayVisual />;
    case 'g12-eng-pm-02': return <Poem02EveryMorningIWakeVisual />;
    case 'g12-eng-pm-03': return <Poem03OwnRouteVisual />;
    case 'g12-eng-pm-04': return <Poem04AwakeningAgeVisual />;
    case 'g12-eng-pm-05': return <Poem05SoftStormVisual />;

    // Section II: Literature - Essays
    case 'g12-eng-es-01': return <Essay01OnLibrariesVisual />;
    case 'g12-eng-es-02': return <Essay02MarriageSocialInstitutionVisual />;
    case 'g12-eng-es-03': return <Essay03KnowledgeWisdomVisual />;
    case 'g12-eng-es-04': return <Essay04HumilityVisual />;
    case 'g12-eng-es-05': return <Essay05HumanRightsInequalityVisual />;

    // Section II: Literature - One-Act Plays
    case 'g12-eng-pl-01': return <Play01MatterForHusbandVisual />;
    case 'g12-eng-pl-02': return <Play02FacingDeathVisual />;
    case 'g12-eng-pl-03': return <Play03TheBullVisual />;

    default:
      return (
        <div className="rounded-xl border border-[#DCE5E4] bg-white p-6 text-center text-[#59666B]">
          <BookOpen className="mx-auto h-8 w-8 text-[#35636A] mb-2" />
          <p className="font-semibold text-[#244A50]">Comprehensive Concept Visual</p>
          <p className="text-xs text-[#78858A] mt-1">Interactive animation and educational diagram for Grade 12 English.</p>
        </div>
      );
  }
}
