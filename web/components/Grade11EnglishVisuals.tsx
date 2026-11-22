'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Sparkles,
  Layers,
  CheckCircle2,
  Lightbulb,
  ArrowRight,
  Shield,
  Zap,
  Clock,
  Compass,
  Feather,
  Globe,
  Award,
  Eye,
  Activity,
  Heart,
  Scale,
  TreePine,
  HelpCircle,
} from 'lucide-react';

// =============================================================================
// MAUVE & COPPER DESIGN SYSTEM TOKENS (GRADE 11 COMPULSORY ENGLISH)
// =============================================================================
const PALETTE = {
  bgMain: '#FAF8F8',
  bgSurface: '#FFFFFF',
  mauveSoft: '#F2ECF1',
  warmPale: '#F7F0E8',
  mauvePrimary: '#795D73',
  mauveDeep: '#554052',
  copperAccent: '#B77B58',
  textMain: '#302A30',
  textSecondary: '#625A62',
  textMuted: '#817882',
  border: '#E6DDE4',
  focus: '#C7ACBE',
  highlight: '#F4E9E5',
  lavender: '#F6F1F5',
};

// =============================================================================
// REUSABLE VISUAL CONTAINER WITH WORKING ANIMATION CONTROLS
// =============================================================================
interface Grade11VisualContainerProps {
  title: string;
  subtitle: string;
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onReset: () => void;
  onSelectStep: (step: number) => void;
  stepLabels?: string[];
  legend?: { label: string; color: string }[];
  children: React.ReactNode;
}

function Grade11VisualContainer({
  title,
  subtitle,
  currentStep,
  totalSteps,
  isPlaying,
  onTogglePlay,
  onPrevStep,
  onNextStep,
  onReset,
  onSelectStep,
  stepLabels,
  legend,
  children,
}: Grade11VisualContainerProps) {
  return (
    <div className="my-6 rounded-2xl border border-[#E6DDE4] bg-[#FFFFFF] p-5 shadow-xs sm:p-7 transition-all hover:border-[#C7ACBE]">
      {/* Header and Controls */}
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#B77B58]" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#795D73] bg-[#F2ECF1] px-2.5 py-0.5 rounded-full border border-[#E6DDE4]">
              Educational Animation
            </span>
          </div>
          <h3 className="text-lg font-bold text-[#554052] sm:text-xl mt-1">{title}</h3>
          <p className="mt-0.5 text-xs text-[#625A62] sm:text-sm">{subtitle}</p>
        </div>

        {/* Interactive Animation Control Bar */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={onPrevStep}
            disabled={currentStep === 0}
            className="inline-flex items-center justify-center rounded-lg border border-[#E6DDE4] bg-[#FAF8F8] p-1.5 text-xs text-[#554052] hover:bg-[#F2ECF1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Previous step"
            aria-label="Previous step"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDE4] bg-[#F2ECF1] px-3 py-1.5 text-xs font-semibold text-[#554052] hover:bg-[#ebdce9] transition-colors"
            title={isPlaying ? 'Pause animation' : 'Play animation'}
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-[#B77B58]" /> : <Play className="h-3.5 w-3.5 text-[#B77B58]" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={onNextStep}
            disabled={currentStep === totalSteps - 1}
            className="inline-flex items-center justify-center rounded-lg border border-[#E6DDE4] bg-[#FAF8F8] p-1.5 text-xs text-[#554052] hover:bg-[#F2ECF1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            title="Next step"
            aria-label="Next step"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E6DDE4] bg-[#FAF8F8] p-1.5 text-xs text-[#625A62] hover:bg-[#F2ECF1] transition-colors"
            title="Reset animation"
            aria-label="Reset animation"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Step Indicator Progress Tabs */}
      {stepLabels && stepLabels.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {stepLabels.map((lbl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-all ${
                currentStep === idx
                  ? 'bg-[#554052] text-white border-[#554052] shadow-xs'
                  : 'bg-[#FAF8F8] text-[#625A62] border-[#E6DDE4] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              <span className="font-bold mr-1">{idx + 1}.</span>
              {lbl}
            </button>
          ))}
        </div>
      )}

      {/* Main Canvas / Graphic Stage */}
      <div className="relative overflow-hidden rounded-xl border border-[#E6DDE4] bg-[#FAF8F8] p-4 sm:p-5">
        {children}
      </div>

      {/* Legend */}
      {legend && (
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#E6DDE4] pt-3 text-xs text-[#625A62]">
          <span className="font-bold text-[#554052]">Visual Legend:</span>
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
// Unit01EducationHumanityVisual (g11-eng-u01-l01)
// =============================================================================
export function Unit01EducationHumanityVisual() {
  const stepsData = [{"title": "Step 1: Malala's Historic Declaration", "desc": "Examining the declaration: 'One child, one teacher, one pen and one book can change the world.'", "items": [{"word": "One", "cat": "Determiner / Numeral", "role": "Quantifies singular noun", "color": "#B77B58"}, {"word": "child", "cat": "Noun (Countable)", "role": "Subject / Agent of change", "color": "#795D73"}, {"word": "can", "cat": "Modal Auxiliary", "role": "Expresses transformative capacity", "color": "#554052"}, {"word": "change", "cat": "Main Verb (Transitive)", "role": "Action impacting the object", "color": "#795D73"}, {"word": "world", "cat": "Noun (Singular)", "role": "Direct object of transformation", "color": "#795D73"}], "takeaway": "Word classes determine how words interlock to create persuasive rhetoric in humanitarian speeches."}, {"title": "Step 2: The 8 Canonical Parts of Speech", "desc": "Categorization of content words (lexical) versus grammatical structure words.", "items": [{"word": "Nouns & Pronouns", "cat": "Naming & Substitution", "role": "Entities: Malala, brothers, humanity, freedom", "color": "#795D73"}, {"word": "Verbs & Auxiliaries", "cat": "Actions & Modality", "role": "Agency: fight, empower, learn, must, should", "color": "#554052"}, {"word": "Adjectives & Adverbs", "cat": "Modification & Manner", "role": "Modifiers: peaceful, passionately, brutal, bravely", "color": "#B77B58"}, {"word": "Prepositions & Conjunctions", "cat": "Relators", "role": "Connectors: against, in, but, because, although", "color": "#817882"}], "takeaway": "Open word classes (nouns, verbs, adjectives, adverbs) readily admit new words; closed classes remain stable."}, {"title": "Step 3: Morphological and Functional Shifts", "desc": "How a single root word changes class through zero-derivation or affixes in English.", "items": [{"word": "Round (Adj)", "cat": "Adjective", "role": "'The delegates sat at a round table'", "color": "#B77B58"}, {"word": "Round (Noun)", "cat": "Noun", "role": "'The committee began the second round of talks'", "color": "#795D73"}, {"word": "Round (Verb)", "cat": "Verb", "role": "'The patrol vehicles round the bend'", "color": "#554052"}, {"word": "Round (Prep)", "cat": "Preposition", "role": "'Peacekeepers traveled round the nation'", "color": "#817882"}], "takeaway": "A word's syntactic category in English is determined by its grammatical function in the sentence, not just its dictionary entry."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Word Classes in Malala's UN Speech"
      subtitle="Interactive Syntax & Morphological Classification in Context"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Speech Excerpt Analysis", "The 8 Word Classes", "Functional Shifts"]}
      legend={[{"label": "Major Classes (Noun/Verb)", "color": "#795D73"}, {"label": "Modifiers (Adj/Adv)", "color": "#B77B58"}, {"label": "Structure Words", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit02CommunicationFreewritingVisual (g11-eng-u02-l01)
// =============================================================================
export function Unit02CommunicationFreewritingVisual() {
  const stepsData = [{"title": "Step 1: The Generative Freewriting Phase", "desc": "Writing non-stop for 10-15 minutes without lifting the pen or backspacing.", "items": [{"word": "Turn Off Inner Critic", "cat": "Psychological Freedom", "role": "Prevent premature editing from choking ideas", "color": "#795D73"}, {"word": "Continuous Physical Flow", "cat": "Motor Synergy", "role": "Keep writing even when brain feels empty", "color": "#B77B58"}, {"word": "Organic Idea Discovery", "cat": "Voice Activation", "role": "Subconscious connections surface onto paper", "color": "#554052"}], "takeaway": "Freewriting separates the creative muscle from the critical editing muscle to overcome writer's block."}, {"title": "Step 2: The Critical Editing Filter", "desc": "Switching perspectives to evaluate clarity, coherence, and grammar.", "items": [{"word": "Selection & Pruning", "cat": "Focus Extraction", "role": "Underline diamond phrases; discard repetitive filler", "color": "#B77B58"}, {"word": "Structural Organization", "cat": "Logical Reordering", "role": "Assemble fragments into coherent paragraphs", "color": "#795D73"}, {"word": "Grammatical Polish", "cat": "Mechanics", "role": "Correct sentence boundaries and syntax", "color": "#554052"}], "takeaway": "Writing is not a single linear act; it alternates between liberal expression and disciplined refinement."}, {"title": "Step 3: Syntax Mechanics \u2014 Adverb Positioning", "desc": "The three standard positions of English adverbs: Front, Mid, and End position.", "items": [{"word": "Front Position", "cat": "Sentence Adverbs / Time", "role": "'Suddenly, the inspiration struck the writer.'", "color": "#795D73"}, {"word": "Mid Position", "cat": "Frequency / Degree", "role": "'He often freewrites before breakfast.'", "color": "#B77B58"}, {"word": "End Position", "cat": "Manner / Place / Time", "role": "'She scribbled rapidly in her journal.'", "color": "#554052"}], "takeaway": "Adverbs of manner take end position, frequency adverbs occupy mid position, and transitional adverbs sit in front position."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Freewriting Process & Adverb Placement"
      subtitle="Peter Elbow's Generative Loop vs. Critical Editing"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Uncensored Generation", "Analytical Editing Loop", "Adverb Position Rules"]}
      legend={[{"label": "Freewriting Flow", "color": "#795D73"}, {"label": "Editing Scrutiny", "color": "#B77B58"}, {"label": "Adverb Positions", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit03MediaSocietyVisual (g11-eng-u03-l01)
// =============================================================================
export function Unit03MediaSocietyVisual() {
  const stepsData = [{"title": "Step 1: Vectors of Direction (To vs Toward)", "desc": "Distinguishing between reaching a terminal destination and moving along a directional trajectory.", "items": [{"word": "To", "cat": "Terminal Destination", "role": "'The journalist went to the studio.' (Destination achieved)", "color": "#795D73"}, {"word": "Toward / Towards", "cat": "Directional Heading", "role": "'The camera operator moved toward the podium.' (Orientation)", "color": "#B77B58"}, {"word": "Past", "cat": "Transiting Landmark", "role": "'The broadcast van drove past the monument.'", "color": "#554052"}], "takeaway": "'To' indicates completion of travel to a goal; 'toward' indicates orientation without implying arrival."}, {"title": "Step 2: Dimensional Movement (Into, Through, Across)", "desc": "How spatial dimensions dictate preposition selection.", "items": [{"word": "Into (3D Entry)", "cat": "Volumetric Enclosure", "role": "'She walked into the editing booth.'", "color": "#795D73"}, {"word": "Through (3D Passage)", "cat": "Volumetric Traversal", "role": "'Data packets travel through fiber-optic cables.'", "color": "#B77B58"}, {"word": "Across (2D Surface)", "cat": "Planar Traversal", "role": "'Radio signals radiated across the valley.'", "color": "#554052"}], "takeaway": "Use 'into' and 'through' for 3D containers and tunnels; use 'across' for 2D planes, bridges, and borders."}, {"title": "Step 3: Media Information Dissemination Flow", "desc": "Tracing the dynamic path of breaking news in democratic society.", "items": [{"word": "Origin to Newsroom", "cat": "Out of / Into", "role": "Eyewitness reports flow out of field into editorial desks", "color": "#795D73"}, {"word": "Through Verification", "cat": "Through Filters", "role": "Claims pass through rigorous fact-checking filters", "color": "#B77B58"}, {"word": "Across the Public", "cat": "Across Channels", "role": "Verified insights broadcast across television, radio, and mobile feeds", "color": "#554052"}], "takeaway": "Directional prepositions structure spatial reality and conceptual data flows with grammatical clarity."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Prepositions of Direction in Spatial Navigation"
      subtitle="Vectors of Physical and Digital Media Movement"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Directional Vectors", "2D Surface vs 3D Space", "Media Flow Mapping"]}
      legend={[{"label": "Arrival / Vector", "color": "#795D73"}, {"label": "3D Penetration", "color": "#B77B58"}, {"label": "Linear Transit", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit04HistoryCultureVisual (g11-eng-u04-l01)
// =============================================================================
export function Unit04HistoryCultureVisual() {
  const stepsData = [{"title": "Step 1: The Three Core Past Tense Aspects", "desc": "How Past Simple, Past Continuous, and Past Perfect structure narrative history.", "items": [{"word": "Past Simple (V2)", "cat": "Completed Historical Fact", "role": "'King Tribhuvan returned to Nepal in 1951.'", "color": "#795D73"}, {"word": "Past Continuous (was/were + V-ing)", "cat": "Ongoing Past Action", "role": "'Citizens were protesting throughout the capital.'", "color": "#554052"}, {"word": "Past Perfect (had + V3)", "cat": "Earlier of Two Past Actions", "role": "'The Qin had subdued rival states before unifying China.'", "color": "#B77B58"}], "takeaway": "Past Perfect establishes temporal priority, anchoring events that occurred prior to another past milestone."}, {"title": "Step 2: Ancient Chinese Chronology (Unit 4 Text)", "desc": "The historical sequence of the Qin and Zhou Dynasties.", "items": [{"word": "1046\u2013256 BCE", "cat": "Zhou Dynasty Period", "role": "Longest dynastic reign in Chinese antiquity", "color": "#795D73"}, {"word": "426\u2013221 BCE", "cat": "Warring States Period", "role": "Fierce military rivalry among seven major states", "color": "#B77B58"}, {"word": "221 BCE", "cat": "Unification under Qin", "role": "Qin Shi Huangdi forged the first unified Chinese Empire", "color": "#554052"}, {"word": "210 BCE", "cat": "Death of First Emperor", "role": "Collapse followed shortly after Shi Huangdi's demise", "color": "#817882"}], "takeaway": "Historical prose relies on precise temporal markers paired with past tense verbs to depict causality."}, {"title": "Step 3: Modern Nepali Democratic Evolution", "desc": "Chronological progression of key political movements in Nepal.", "items": [{"word": "1951 (2007 BS)", "cat": "End of Rana Regime", "role": "Establishment of democracy and popular sovereignty", "color": "#795D73"}, {"word": "1959 (2015 BS)", "cat": "First General Election", "role": "Formation of the first elected democratic parliament", "color": "#B77B58"}, {"word": "1990 (2046 BS)", "cat": "People's Movement I", "role": "Restoration of multiparty democracy and constitutional monarchy", "color": "#554052"}, {"word": "2006 (2062/63 BS)", "cat": "People's Movement II", "role": "Abolition of monarchy and transition to Federal Democratic Republic", "color": "#817882"}], "takeaway": "Using accurate past forms preserves the exact developmental sequence of national institutions."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Past Tense Aspects & Historical Chronology"
      subtitle="Qin Unification & Modern Nepali Democratic Milestones"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Past Tense Aspects", "Ancient Dynastic Timeline", "Modern Democratic Milestones"]}
      legend={[{"label": "Completed Event (Simple)", "color": "#795D73"}, {"label": "Prior Past (Perfect)", "color": "#B77B58"}, {"label": "Ongoing Past (Continuous)", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit05LifeLoveVisual (g11-eng-u05-l01)
// =============================================================================
export function Unit05LifeLoveVisual() {
  const stepsData = [{"title": "Step 1: The Core Communicative Functions", "desc": "How language accomplishes real-world social outcomes beyond mere information transfer.", "items": [{"word": "Expressing Sympathy", "cat": "Empathetic Bonding", "role": "'I am deeply saddened to hear of your loss.'", "color": "#795D73"}, {"word": "Expressing Intentions", "cat": "Future Commitment", "role": "'I intend to visit my grandparents this weekend.'", "color": "#B77B58"}, {"word": "Making Polite Requests", "cat": "Social Cooperation", "role": "'Would you mind passing the document?'", "color": "#554052"}], "takeaway": "Language functions define what an utterance does socially\u2014comforting, committing, requesting, or reassuring."}, {"title": "Step 2: The Politeness & Directness Continuum", "desc": "Grading communicative formulations from blunt imperative to highly deferential.", "items": [{"word": "Level 1: Direct Imperative", "cat": "Blunt / Urgent", "role": "'Help me.' (Reserved for emergencies)", "color": "#817882"}, {"word": "Level 2: Standard Polite", "cat": "Socially Neutral", "role": "'Can you help me, please?' (Standard informal courtesy)", "color": "#795D73"}, {"word": "Level 3: Deferential Modal", "cat": "Formal & Respectful", "role": "'Would you be kind enough to help me?' (Professional & academic)", "color": "#B77B58"}], "takeaway": "Modals like 'would', 'could', and negative question frames soften face-threatening acts in formal English."}, {"title": "Step 3: Empathetic Resonances in Life & Love", "desc": "Appropriate communicative formulations for condolences and encouragement.", "items": [{"word": "Acknowledging Grief", "cat": "Emotional Validation", "role": "'Words cannot express how sorrowful I feel for your tragedy.'", "color": "#795D73"}, {"word": "Offering Active Support", "cat": "Practical Solidarity", "role": "'Please let me know if there is anything I can do to help.'", "color": "#B77B58"}, {"word": "Closing Affirmation", "cat": "Lasting Warmth", "role": "'You and your loved ones are in my thoughts and prayers.'", "color": "#554052"}], "takeaway": "Effective human communication balances grammatical accuracy with genuine emotional intelligence."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Pragmatic Language Functions in Social Interaction"
      subtitle="Politeness Registers, Intentions, and Empathetic Discourse"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Speech Act Classification", "Politeness Scale", "Expressing Sympathy"]}
      legend={[{"label": "Empathy & Sympathy", "color": "#795D73"}, {"label": "Future Intentions", "color": "#B77B58"}, {"label": "Polite Requests", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit06HealthExerciseVisual (g11-eng-u06-l01)
// =============================================================================
export function Unit06HealthExerciseVisual() {
  const stepsData = [{"title": "Step 1: The Core Grammatical Balance", "desc": "Singular subjects require singular verbs (-s/-es in Present Simple); plural subjects take base forms.", "items": [{"word": "Regular Exercise (Singular)", "cat": "Subject", "role": "Singular abstract concept", "color": "#795D73"}, {"word": "improves (Singular Verb)", "cat": "Predicate", "role": "Requires 3rd person singular '-s'", "color": "#795D73"}, {"word": "Fresh vegetables (Plural)", "cat": "Subject", "role": "Plural countable noun", "color": "#B77B58"}, {"word": "provide (Plural Verb)", "cat": "Predicate", "role": "Requires base form without '-s'", "color": "#B77B58"}], "takeaway": "Subject-verb agreement requires grammatical number harmony regardless of intervening prepositional phrases."}, {"title": "Step 2: Compound Subjects & Either/Or Proximity", "desc": "Rules governing conjunctions: 'and' creates plurals; correlatives follow the nearest subject.", "items": [{"word": "Diet AND Exercise", "cat": "Compound with 'AND'", "role": "Two entities joined by 'and' take plural verb: 'are essential'", "color": "#B77B58"}, {"word": "Either the doctor OR the nurses", "cat": "Proximity Rule", "role": "Nearest subject 'nurses' is plural -> 'are on duty'", "color": "#554052"}, {"word": "Either the nurses OR the doctor", "cat": "Proximity Rule", "role": "Nearest subject 'doctor' is singular -> 'is on duty'", "color": "#795D73"}], "takeaway": "With 'either... or' and 'neither... nor', the verb agrees in number and person with the closest subject component."}, {"title": "Step 3: Indefinite Pronouns & Collective Fitness Terms", "desc": "Indefinite pronouns ending in -one, -body, -thing always take singular verbs.", "items": [{"word": "Everyone / Each", "cat": "Indefinite Singular", "role": "'Everyone has the potential to improve their physical stamina.'", "color": "#795D73"}, {"word": "None of the advice", "cat": "Uncountable Concord", "role": "'Advice' is uncountable -> takes singular verb: 'was followed'", "color": "#B77B58"}, {"word": "The team of athletes", "cat": "Head Noun Agreement", "role": "Head noun 'team' is singular -> 'trains daily' (not athletes)", "color": "#554052"}], "takeaway": "Never let intervening prepositional modifiers ('of athletes') distract from the true syntactic head noun."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Subject-Verb Agreement Concord Scale"
      subtitle="Balancing Number, Person, and Compound Subjects in Health Contexts"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Core Concord Balance", "Compound & Correlative Subjects", "Indefinite & Collective Nouns"]}
      legend={[{"label": "Singular Subject & Verb", "color": "#795D73"}, {"label": "Plural Subject & Verb", "color": "#B77B58"}, {"label": "Proximity Principle", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit07EcologyDevelopmentVisual (g11-eng-u07-l01)
// =============================================================================
export function Unit07EcologyDevelopmentVisual() {
  const stepsData = [{"title": "Step 1: Transitive Verbs (Action Transferred to Object)", "desc": "Verbs that require a direct grammatical object to complete their meaning.", "items": [{"word": "The rural women (Subject)", "cat": "Agent", "role": "Instigators of ecological action", "color": "#795D73"}, {"word": "planted (Transitive Verb)", "cat": "Action Vector", "role": "Transfers force onto direct object", "color": "#554052"}, {"word": "thirty million seedlings (Object)", "cat": "Direct Object", "role": "Entity receiving the action", "color": "#B77B58"}], "takeaway": "Transitive verbs can be converted into passive voice because they possess an object that can become the new subject."}, {"title": "Step 2: Intransitive Verbs (Complete Without an Object)", "desc": "Verbs describing states or movements that do not transfer action to an external receiver.", "items": [{"word": "The native saplings (Subject)", "cat": "Subject", "role": "Entity experiencing the natural state", "color": "#795D73"}, {"word": "flourished (Intransitive Verb)", "cat": "Predicate", "role": "Complete action without requiring an object", "color": "#B77B58"}, {"word": "in the degraded soil (Prepositional Phrase)", "cat": "Adverbial of Place", "role": "Modifies circumstance, not a direct object", "color": "#817882"}], "takeaway": "Intransitive verbs cannot form genuine passive sentences because there is no direct object to promote."}, {"title": "Step 3: Ergative Verbs in Environmental Science", "desc": "Verbs whose object when transitive can become the subject when intransitive.", "items": [{"word": "Transitive: 'Climate change melts the glaciers.'", "cat": "Causative Role", "role": "Climate change is the external agent", "color": "#795D73"}, {"word": "Intransitive: 'The glaciers melt rapidly.'", "cat": "Ergative Role", "role": "The object has become the spontaneous subject", "color": "#B77B58"}, {"word": "Other Examples: break, grow, open, sink", "cat": "Dual Valency", "role": "'Farmers grow crops' vs 'Crops grow well'", "color": "#554052"}], "takeaway": "Ergative verbs allow scientific writers to focus on the change occurring in the physical entity itself."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Kinds of Verbs & The Green Belt Movement"
      subtitle="Transitivity, Intransitivity, and Ergative Verbs in Forestry"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Transitive vs Intransitive", "Ergative Verb Shifts", "Ecology System Dynamics"]}
      legend={[{"label": "Transitive (Direct Object)", "color": "#795D73"}, {"label": "Intransitive (No Object)", "color": "#B77B58"}, {"label": "Ergative (Dual Valency)", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit08HumourSatireVisual (g11-eng-u08-l01)
// =============================================================================
export function Unit08HumourSatireVisual() {
  const stepsData = [{"title": "Step 1: Habitual Folly vs. Immediate Absurdity", "desc": "Present Simple expresses perpetual universal traits; Continuous highlights temporary immediate actions.", "items": [{"word": "The bureaucrat always delays paperwork.", "cat": "Present Simple", "role": "Habitual, institutionalized social critique", "color": "#795D73"}, {"word": "He is currently pretending to work hard.", "cat": "Present Continuous", "role": "Temporary, observable immediate hypocrisy", "color": "#B77B58"}, {"word": "Satirical Impact", "cat": "Irony", "role": "Exposes the gap between claimed duty and actual conduct", "color": "#554052"}], "takeaway": "Present Simple characterizes identity; Present Continuous captures ongoing behavior under satirical observation."}, {"title": "Step 2: Stative Verbs and Continuous Exceptions", "desc": "Verbs of thought, feeling, and possession normally resist continuous aspects except for comic effect.", "items": [{"word": "I understand your excuse. (Stative)", "cat": "Mental State", "role": "Correct standard English (no continuous aspect)", "color": "#795D73"}, {"word": "I am understanding... (Incorrect)", "cat": "Error in standard grammar", "role": "Stative verbs do not describe dynamic actions", "color": "#817882"}, {"word": "He is being foolish today. (Dynamic)", "cat": "Temporary Behavior", "role": "Using 'being' signals temporary deliberate posturing", "color": "#B77B58"}], "takeaway": "Using 'be' in the continuous ('he is being silly') shifts meaning from permanent trait to temporary acting."}, {"title": "Step 3: The Satirical Present Contrast", "desc": "How comedic writers juxtapose tenses to expose societal pretensions.", "items": [{"word": "Universal Claim (Simple)", "cat": "Pretense", "role": "'Politicians promise integrity during elections.'", "color": "#795D73"}, {"word": "Contradictory Reality (Continuous)", "cat": "Observation", "role": "'Yet right now, they are quarreling over ministerial perks.'", "color": "#B77B58"}, {"word": "Resolution (Simple)", "cat": "Cynical Truth", "role": "'Voters shake their heads in disbelief.'", "color": "#554052"}], "takeaway": "Tense alternation creates temporal friction, heightening satirical irony in English essays."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Present Simple vs. Present Continuous in Satire"
      subtitle="Contrasting Permanent Human Follies with Immediate Absurdities"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Habitual Truth vs Ongoing Event", "Stative vs Dynamic Verbs", "Satirical Contrast Matrix"]}
      legend={[{"label": "Present Simple (Habitual)", "color": "#795D73"}, {"label": "Present Continuous (Ongoing)", "color": "#B77B58"}, {"label": "Satirical Irony", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit09DemocracyHumanRightsVisual (g11-eng-u09-l01)
// =============================================================================
export function Unit09DemocracyHumanRightsVisual() {
  const stepsData = [{"title": "Step 1: The Obligation Spectrum", "desc": "Ranking deontic modality from advisory recommendations to non-negotiable human rights duties.", "items": [{"word": "Should", "cat": "Advisory / Prudence", "role": "'Citizens should participate actively in civic assemblies.'", "color": "#795D73"}, {"word": "Ought to", "cat": "Moral / Ethical Expectation", "role": "'Society ought to care for its vulnerable elders and orphans.'", "color": "#B77B58"}, {"word": "Must", "cat": "Absolute Constitutional Duty", "role": "'The state must guarantee equality before the law for all.'", "color": "#554052"}], "takeaway": "Modal auxiliaries modulate authority and urgency in human rights declarations and legal frameworks."}, {"title": "Step 2: Nelson Mandela's Vision of Reconciliation", "desc": "How Mandela balanced justice with forgiveness to unite post-apartheid South Africa.", "items": [{"word": "Acknowledge Past Wrongs", "cat": "Truth Commission", "role": "Reconciliation requires honest confrontation with apartheid atrocities", "color": "#795D73"}, {"word": "Transcend Retribution", "cat": "Forgiveness", "role": "Refusing revenge broke the endless cycle of ethnic violence", "color": "#B77B58"}, {"word": "Rainbow Nation Constitutionalism", "cat": "Democratic Unity", "role": "Forged a multi-racial democracy founded on shared dignity", "color": "#554052"}], "takeaway": "Mandela proved that moral courage and constitutional reconciliation build enduring peace over retaliation."}, {"title": "Step 3: Phonetic Rules for Plural Suffixes (Unit 9 Grammar)", "desc": "The pronunciation of regular plural '-s/-es' determined by preceding voicing environment.", "items": [{"word": "/s/ Voiceless Sound", "cat": "After /p, t, k, f, \u03b8/", "role": "Examples: cats, books, rights, cliffs", "color": "#795D73"}, {"word": "/z/ Voiced Sound", "cat": "After vowels & voiced consonants", "role": "Examples: dogs, laws, citizens, boys, leaders", "color": "#B77B58"}, {"word": "/\u026az/ Sibilant Sound", "cat": "After /s, z, \u0283, t\u0283, d\u0292/", "role": "Examples: judges, houses, churches, bridges, races", "color": "#554052"}], "takeaway": "The plural suffix assimilates phonetically to the voicing status of the preceding segment in spoken English."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Modal Auxiliary Spectrum in Democratic Discourse"
      subtitle="Nelson Mandela's Ethical Mandates: Advice, Moral Duty & Absolute Obligation"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Degrees of Obligation", "Mandela's Reconciliatory Ethics", "Phonetic Plural Suffix Rules"]}
      legend={[{"label": "Recommendation (Should)", "color": "#795D73"}, {"label": "Moral Duty (Ought to)", "color": "#B77B58"}, {"label": "Absolute Mandate (Must)", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit10HomeLifeFamilyVisual (g11-eng-u10-l01)
// =============================================================================
export function Unit10HomeLifeFamilyVisual() {
  const stepsData = [{"title": "Step 1: The Four Core Logical Relations", "desc": "Connectives organize interpersonal dialogue into clear semantic pathways.", "items": [{"word": "Addition", "cat": "Expanding Ideas", "role": "Furthermore, moreover, not only... but also, in addition", "color": "#795D73"}, {"word": "Contrast & Concession", "cat": "Nuance & Friction", "role": "However, although, nevertheless, on the other hand", "color": "#B77B58"}, {"word": "Cause & Reason", "cat": "Motivation", "role": "Because, since, due to the fact that, owing to", "color": "#554052"}, {"word": "Result & Consequence", "cat": "Outcome", "role": "Therefore, consequently, as a result, thus", "color": "#817882"}], "takeaway": "Discourse connectives act as intellectual road signs, steering the listener through logical relationships."}, {"title": "Step 2: Syntactic Architecture (FANBOYS vs Subordinators)", "desc": "Punctuation and clause hierarchy differ between coordinating and subordinating links.", "items": [{"word": "Coordinating (FANBOYS)", "cat": "Equal Clauses", "role": "'Family members disagree, BUT they remain supportive.' (Comma before)", "color": "#795D73"}, {"word": "Subordinating (Although/Because)", "cat": "Dependent Clause", "role": "'ALTHOUGH they face hardships, the family thrives.' (Comma after subordinate)", "color": "#B77B58"}, {"word": "Conjunctive Adverb (However)", "cat": "Independent Transition", "role": "'Opinions differed; HOWEVER, respect prevailed.' (Semicolon & comma)", "color": "#554052"}], "takeaway": "Punctuation depends strictly on connective class: subordinators create dependent clauses; conjunctive adverbs transition between sentences."}, {"title": "Step 3: Resolving Conflict in Family Narratives", "desc": "Connecting differing generations through balanced rhetorical links.", "items": [{"word": "Generational Friction", "cat": "Premise", "role": "Grandparents value tradition, whereas teenagers seek autonomy.", "color": "#795D73"}, {"word": "Concessive Bridge", "cat": "Synthesis", "role": "Despite differing perspectives, mutual love establishes consensus.", "color": "#B77B58"}, {"word": "Harmonious Outcome", "cat": "Resolution", "role": "Therefore, active communication preserves domestic tranquility.", "color": "#554052"}], "takeaway": "Complex human narratives require precise subordinating and concessive connectives to depict emotional depth."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Logical Connectives & Discourse Cohesion"
      subtitle="Synthesizing Complex Relationships through Conjunctions"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Connective Categories", "Coordinating vs Subordinating", "Cohesion in Family Discourse"]}
      legend={[{"label": "Addition & Harmony", "color": "#795D73"}, {"label": "Contrast & Concession", "color": "#B77B58"}, {"label": "Cause & Result", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit11ArtsCreationsVisual (g11-eng-u11-l01)
// =============================================================================
export function Unit11ArtsCreationsVisual() {
  const stepsData = [{"title": "Step 1: Defining Relative Clauses (Essential Information)", "desc": "Clauses essential to identify which specific person, artwork, or object is meant. Never enclosed in commas.", "items": [{"word": "The painter WHO lived in poverty created masterpieces.", "cat": "Defining Clause", "role": "'Who lived in poverty' identifies which painter is meant", "color": "#795D73"}, {"word": "The sculpture THAT won the prize was carved from marble.", "cat": "Defining Clause", "role": "'That won the prize' distinguishes it from other sculptures", "color": "#554052"}, {"word": "Rule: No Commas Allowed", "cat": "Syntax Rule", "role": "Removing the clause destroys the essential identifying reference", "color": "#B77B58"}], "takeaway": "Defining relative clauses narrow down identity; omitting them renders the main proposition ambiguous."}, {"title": "Step 2: Non-Defining Relative Clauses (Supplementary Detail)", "desc": "Clauses providing extra parenthetical information about an already identified entity. Always bounded by commas.", "items": [{"word": "Leonardo da Vinci, WHO painted the Mona Lisa, was also an engineer.", "cat": "Non-Defining", "role": "Leonardo is already uniquely identified; the clause adds extra context", "color": "#795D73"}, {"word": "Kathmandu, WHICH is rich in temple arts, attracts global tourists.", "cat": "Non-Defining", "role": "Proper noun needs no further identification", "color": "#B77B58"}, {"word": "Rule: 'That' Cannot Be Used", "cat": "Syntax Rule", "role": "Never use 'that' in non-defining clauses; use 'who' or 'which'", "color": "#554052"}], "takeaway": "Non-defining clauses require commas and provide bonus biographical background without altering identification."}, {"title": "Step 3: Relative Pronoun Decision Matrix", "desc": "Matching the correct relative pronoun with antecedent and grammatical case.", "items": [{"word": "Who (Subject, People)", "cat": "Human Subject", "role": "'The artisan WHO sculpted the deity.'", "color": "#795D73"}, {"word": "Whom (Object, People)", "cat": "Human Object", "role": "'The mentor WHOM the young apprentice revered.'", "color": "#B77B58"}, {"word": "Whose (Possessive, All)", "cat": "Possession", "role": "'The poet WHOSE verses ignited cultural renaissance.'", "color": "#554052"}, {"word": "Which / That (Things)", "cat": "Inanimate / Animal", "role": "'The bronze bell WHICH hangs at the temple gateway.'", "color": "#817882"}], "takeaway": "Art critics wield precise relative pronouns to weave technical provenance and aesthetic evaluation seamlessly."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Defining vs. Non-Defining Relative Clauses"
      subtitle="Relative Pronouns in Biographical & Aesthetic Art Criticism"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Essential Identification", "Parenthetical Commentary", "Relative Pronoun Selection"]}
      legend={[{"label": "Defining (No Commas)", "color": "#795D73"}, {"label": "Non-Defining (Commas)", "color": "#B77B58"}, {"label": "Relative Pronouns", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit12FantasyVisual (g11-eng-u12-l01)
// =============================================================================
export function Unit12FantasyVisual() {
  const stepsData = [{"title": "Step 1: Characterizing Legendary Artifacts", "desc": "Using relative clauses to bestow history and supernatural qualities onto fictional relics.", "items": [{"word": "The obsidian dagger (Noun Phrase)", "cat": "Artifact", "role": "Physical anchor of magical narrative", "color": "#795D73"}, {"word": "WHICH was forged in dragonfire (Non-defining Clause)", "cat": "Lore / Heritage", "role": "Explains legendary mythic origin", "color": "#B77B58"}, {"word": "glowed whenever danger approached (Main Predicate)", "cat": "Supernatural Effect", "role": "Drives immediate plot tension", "color": "#554052"}], "takeaway": "Relative clauses enrich world-building by embedding thousands of years of fictional lore into a single sentence."}, {"title": "Step 2: Classifying Mythological Entities", "desc": "Distinguishing between friendly guardians and catastrophic monsters.", "items": [{"word": "The winged griffin, WHOSE golden talons guarded the portal, shrieked.", "cat": "Possessive Lore", "role": "Highlights distinct physical iconography", "color": "#795D73"}, {"word": "The wanderer WHO carries the runestone shall break the curse.", "cat": "Prophetic Condition", "role": "Defining clause specifies the exact hero of destiny", "color": "#B77B58"}, {"word": "The cavern WHERE the dragon sleeps is lined with molten gems.", "cat": "Spatial Relative", "role": "'Where' locates the mythical environment", "color": "#554052"}], "takeaway": "Fantasy fiction leverages defining clauses for ancient prophecies and non-defining clauses for atmospheric lore."}, {"title": "Step 3: Narrative Layering in Fantastic Quests", "desc": "Combining multiple relative structures to build complex epic quests.", "items": [{"word": "Antecedent Anchor", "cat": "Core Subject", "role": "The kingdom that forgotten kings ruled...", "color": "#795D73"}, {"word": "Secondary Attribute", "cat": "Embedded Lore", "role": "...which fell to darkness when the eclipse struck...", "color": "#B77B58"}, {"word": "Culminating Action", "cat": "Climactic Verb", "role": "...now awaits the traveler whose courage never falters.", "color": "#554052"}], "takeaway": "Mastering relative clause nesting gives students the syntactic power to craft imaginative speculative fiction."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="World-Building with Relative Clauses in Fantasy"
      subtitle="Synthesizing Mythological Creatures, Artifacts, and Quests"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Mythic Artifact Characterization", "Creature Attributes", "Narrative Layering"]}
      legend={[{"label": "Artifact Attributes", "color": "#795D73"}, {"label": "Beast & Hero Clauses", "color": "#B77B58"}, {"label": "World Logic", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit13CareerEntrepreneurshipVisual (g11-eng-u13-l01)
// =============================================================================
export function Unit13CareerEntrepreneurshipVisual() {
  const stepsData = [{"title": "Step 1: The Four Core Future Forms in Commerce", "desc": "Selecting future verb forms based on certainty, scheduling, and strategic planning.", "items": [{"word": "Will + Base (Spontaneous / Prediction)", "cat": "Sudden Decision / Forecast", "role": "'We will invest in renewable solar startups.'", "color": "#795D73"}, {"word": "Be Going to + Base (Prior Intention)", "cat": "Pre-planned Venture", "role": "'The founders are going to pitch to angel investors next month.'", "color": "#B77B58"}, {"word": "Present Continuous (Fixed Arrangement)", "cat": "Scheduled Business Meeting", "role": "'The CEO is meeting the trade delegation on Tuesday.'", "color": "#554052"}, {"word": "Future Perfect (will have + V3)", "cat": "Target Completed Before Deadline", "role": "'By December, the company will have launched its mobile app.'", "color": "#817882"}], "takeaway": "Business communications require precise future forms to convey intent versus confirmed commitments."}, {"title": "Step 2: Entrepreneurial Roadmap Timeline", "desc": "Tracking an organic agribusiness startup from inception to profitability.", "items": [{"word": "Q1 (Will launch)", "cat": "Initiative", "role": "Team will register brand and complete farmer onboarding", "color": "#795D73"}, {"word": "Q2 (Are going to expand)", "cat": "Strategic Intention", "role": "Founders are going to install drip-irrigation infrastructure", "color": "#B77B58"}, {"word": "Q3 (Are exporting)", "cat": "Fixed Contracts", "role": "Company is exporting premium orthodox tea to Europe", "color": "#554052"}, {"word": "Q4 (Will have achieved)", "cat": "Deadline Target", "role": "The venture will have achieved financial breakeven by year-end", "color": "#817882"}], "takeaway": "Future Perfect is essential in business proposals to define quantifiable performance targets."}, {"title": "Step 3: Subtle Distinctions (Will vs. Going to)", "desc": "Resolving the most frequent student error in English professional writing.", "items": [{"word": "Spontaneous: 'The client called; I will respond right now.'", "cat": "Instant Decision", "role": "Decided at the exact moment of speech (use 'will')", "color": "#795D73"}, {"word": "Premeditated: 'I am going to register my patent next week.'", "cat": "Prior Plan", "role": "Conceived before the moment of speech (use 'going to')", "color": "#B77B58"}, {"word": "Objective Evidence: 'Look at the stock market crash; prices are going to fall.'", "cat": "Present Clue", "role": "Visible current evidence pointing to inevitable future outcome", "color": "#554052"}], "takeaway": "Use 'going to' when anchored to present evidence or prior decisions; use 'will' for spontaneous resolutions."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Future Tense Spectrum for Business & Career"
      subtitle="Mapping Decisions, Plans, Timetables, and Target Deadlines"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The 4 Future Aspects", "Entrepreneurial Milestone Roadmap", "Decision vs Intention"]}
      legend={[{"label": "Spontaneous / Promise (Will)", "color": "#795D73"}, {"label": "Premeditated (Going to)", "color": "#B77B58"}, {"label": "Target Milestone (Future Perf)", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit14PowerPoliticsVisual (g11-eng-u14-l01)
// =============================================================================
export function Unit14PowerPoliticsVisual() {
  const stepsData = [{"title": "Step 1: The Canonical OSASCOMP Formula", "desc": "Native English syntax mandates a strict hierarchical sequence when multiple adjectives precede a noun.", "items": [{"word": "O - Opinion", "cat": "Subjective Value", "role": "magnificent, splendid, corrupt, prestigious", "color": "#795D73"}, {"word": "S - Size", "cat": "Physical Dimension", "role": "massive, small, towering, microscopic", "color": "#795D73"}, {"word": "A - Age", "cat": "Temporal Era", "role": "ancient, modern, medieval, youthful", "color": "#B77B58"}, {"word": "S - Shape", "cat": "Geometry", "role": "round, square, hexagonal, circular", "color": "#B77B58"}, {"word": "C - Color", "cat": "Visual Hue", "role": "crimson, golden, azure, charcoal", "color": "#554052"}, {"word": "O - Origin", "cat": "Geography / Culture", "role": "Nepali, British, Himalayan, Asian", "color": "#554052"}, {"word": "M - Material", "cat": "Substance", "role": "wooden, bronze, marble, metallic", "color": "#817882"}, {"word": "P - Purpose", "cat": "Function (+ Noun)", "role": "diplomatic, conference, treaty (table)", "color": "#817882"}], "takeaway": "Adjective ordering progresses from subjective impressions (opinion) to immutable inherent qualities (material/purpose)."}, {"title": "Step 2: The Diplomatic Treaty Table in Action", "desc": "Applying the eight categories to describe a historic peace summit in Nepal.", "items": [{"word": "1. Magnificent (Opinion)", "cat": "First Modifier", "role": "Subjective evaluation of prestige", "color": "#795D73"}, {"word": "2. Large (Size) & 3. Ancient (Age)", "cat": "Physical Attributes", "role": "Describes scale and historical heritage", "color": "#B77B58"}, {"word": "4. Round (Shape)", "cat": "Geometry", "role": "Symbolizes democratic equality among all delegates", "color": "#B77B58"}, {"word": "5. Nepali (Origin) & 6. Wooden (Material)", "cat": "Material Anchor", "role": "Locates cultural and physical composition", "color": "#554052"}, {"word": "7. Diplomatic (Purpose) + TABLE (Head Noun)", "cat": "Head Compound", "role": "Specifies formal institutional function", "color": "#817882"}], "takeaway": "Full phrase: 'A magnificent, large, ancient, round, Nepali wooden diplomatic conference table.'"}, {"title": "Step 3: Diagnosing and Correcting Adjective Errors", "desc": "Examining textbook common mistakes to ensure exam mastery.", "items": [{"word": "Incorrect: 'A Nepali large treaty table'", "cat": "Error", "role": "Puts origin before size (violates OSASCOMP)", "color": "#817882"}, {"word": "Correct: 'A large Nepali treaty table'", "cat": "Standard English", "role": "Size (large) correctly precedes origin (Nepali)", "color": "#795D73"}, {"word": "Incorrect: 'A wooden ancient round chair'", "cat": "Error", "role": "Puts material before age and shape", "color": "#817882"}, {"word": "Correct: 'An ancient round wooden chair'", "cat": "Standard English", "role": "Age -> Shape -> Material", "color": "#B77B58"}], "takeaway": "Remember: Adjectives closer to the noun represent more permanent and fundamental properties of the entity."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Royal Order of Adjectives (OSASCOMP Hierarchy)"
      subtitle="Synthesizing Multiple Modifiers in Diplomatic and Ceremonial Prose"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The OSASCOMP Formula", "Diplomatic Treaty Table Example", "Common Misplacement Errors"]}
      legend={[{"label": "Opinion & Size", "color": "#795D73"}, {"label": "Age & Shape", "color": "#B77B58"}, {"label": "Origin & Purpose", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit15WarPeaceVisual (g11-eng-u15-l01)
// =============================================================================
export function Unit15WarPeaceVisual() {
  const stepsData = [{"title": "Step 1: The Four Functional Sentence Modes", "desc": "How sentences fulfill illocutionary forces: stating, questioning, demanding, or exclaiming.", "items": [{"word": "Declarative (Statement)", "cat": "Asserts Proposition", "role": "'War inflicts catastrophic devastation upon civilians.'", "color": "#795D73"}, {"word": "Interrogative (Question)", "cat": "Inquires / Rhetorical Probe", "role": "'Shall there be peace or endless devastation?'", "color": "#B77B58"}, {"word": "Imperative (Command / Directive)", "cat": "Issues Mandate", "role": "'Cease all hostilities immediately and disarm.'", "color": "#554052"}, {"word": "Exclamatory (Emphatic Outcry)", "cat": "Expresses Deep Emotion", "role": "'How precious human reconciliation truly is!'", "color": "#817882"}], "takeaway": "Rhetorical power in political literature relies on deliberate variation between sentence functions."}, {"title": "Step 2: Sentence Functions in Diplomatic Treaties", "desc": "How each sentence type serves a specific statecraft function.", "items": [{"word": "Preamble (Declarative)", "cat": "Establishes Facts", "role": "Affirms baseline truth of sovereignty and territorial integrity", "color": "#795D73"}, {"word": "Key Articles (Imperative / Deontic)", "cat": "Enforces Obligations", "role": "Binds states to specific terms: 'Both parties shall withdraw forces'", "color": "#554052"}, {"word": "Closing Solemnity (Exclamatory / Declarative)", "cat": "Memorializes Accord", "role": "Affirms lasting commitment to future generations", "color": "#B77B58"}], "takeaway": "Legal and diplomatic documents utilize declarative assertions and performative mandates to construct binding treaties."}, {"title": "Step 3: Transforming Sentence Functions (Unit 15 Grammar)", "desc": "Syntactic operations converting statements into inquiries and imperatives.", "items": [{"word": "Base Statement: 'You listen to the terms.'", "cat": "Declarative", "role": "Simple subject-verb assertion", "color": "#795D73"}, {"word": "Interrogative Shift: 'Will you listen to the terms?'", "cat": "Auxiliary Inversion", "role": "Inverts auxiliary 'will' to front position to ask", "color": "#B77B58"}, {"word": "Imperative Shift: 'Listen to the terms!'", "cat": "Subject Ellipsis", "role": "Omits subject 'you', placing base verb first to command", "color": "#554052"}], "takeaway": "Mastery of functional sentence transformation enables versatile and persuasive writing."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Rhetorical Sentence Functions in Peace Treaties"
      subtitle="Analyzing 'Shall there Be Peace?' Through Sentence Types"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The 4 Sentence Functions", "Rhetorical Impact in Treaties", "Syntactic Transformations"]}
      legend={[{"label": "Declarative (Truth)", "color": "#795D73"}, {"label": "Interrogative (Inquiry)", "color": "#B77B58"}, {"label": "Imperative (Mandate)", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit16CriticalThinkingVisual (g11-eng-u16-l01)
// =============================================================================
export function Unit16CriticalThinkingVisual() {
  const stepsData = [{"title": "Step 1: The Core Distinction (States vs Actions)", "desc": "'Used to' handles both past states and past repeated habits; 'would' only handles repeated dynamic actions.", "items": [{"word": "Past State: 'Ancient thinkers USED TO believe the soul was breath.'", "cat": "Mental State", "role": "'Believe' is stative -> only 'used to' is grammatical ('would believe' is incorrect)", "color": "#795D73"}, {"word": "Past Action: 'Philosophers WOULD debate / USED TO debate in the agora.'", "cat": "Repeated Action", "role": "'Debate' is a dynamic activity -> both 'would' and 'used to' are correct", "color": "#B77B58"}, {"word": "Present Status: 'Modern science now explores neurobiology.'", "cat": "Discontinued", "role": "Crucial implication: the past belief is completely discontinued today", "color": "#554052"}], "takeaway": "'Used to' implies a sharp contrast between past truth and present reality; 'would' simply evokes nostalgic repeated routines."}, {"title": "Step 2: Syntactic Constraints (Stative Verbs)", "desc": "Testing verb categories to prevent grammatical errors in exam essays.", "items": [{"word": "Belong: 'This library used to belong to my grandfather.'", "cat": "Stative (Correct)", "role": "Cannot say 'would belong' for ownership", "color": "#795D73"}, {"word": "Have: 'I used to have long hair.'", "cat": "Stative (Correct)", "role": "Cannot say 'would have' for physical appearance", "color": "#795D73"}, {"word": "Stroll: 'Every evening we would stroll by the riverside.'", "cat": "Dynamic (Correct)", "role": "Both 'would stroll' and 'used to stroll' are natural", "color": "#B77B58"}], "takeaway": "Never use 'would' with stative verbs of existence, ownership, mental cognition, or physical state."}, {"title": "Step 3: Critical Thinking Paradigm Shifts", "desc": "Applying habitual past to chart humanity's evolving understanding of consciousness.", "items": [{"word": "Mythic Era (Used to)", "cat": "Animism", "role": "Humans used to explain natural thunder through divine wrath.", "color": "#795D73"}, {"word": "Transitional Debate (Would)", "cat": "Dialectic", "role": "Scholars would assemble to argue between metaphysics and empiricism.", "color": "#B77B58"}, {"word": "Empirical Era (Present)", "cat": "Neuroscience", "role": "Today, cognitive researchers investigate neural synapses directly.", "color": "#554052"}], "takeaway": "Using 'used to' establishes historical contrast, showing how critical thinking displaces superstition."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Habitual Past: 'Used to' vs 'Would'"
      subtitle="Philosophical Inquiry: 'What Is the Soul?' and Past Discontinued States"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Used to vs Would Rules", "State vs Action Distinction", "Philosophical Evolution"]}
      legend={[{"label": "Discontinued States (Used to)", "color": "#795D73"}, {"label": "Repeated Actions (Would/Used to)", "color": "#B77B58"}, {"label": "Present State (Now)", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit17GlobalisationDiasporaVisual (g11-eng-u17-l01)
// =============================================================================
export function Unit17GlobalisationDiasporaVisual() {
  const stepsData = [{"title": "Step 1: The Principle of Verb Complementation", "desc": "Certain English verbs require an infinitive (to + verb), while others mandate a gerund (verb-ing).", "items": [{"word": "Verbs + Infinitive (to do)", "cat": "Forward-Looking / Volition", "role": "decide, hope, promise, plan, refuse, intend, agree", "color": "#795D73"}, {"word": "Verbs + Gerund (-ing)", "cat": "Experience / Ongoing State", "role": "enjoy, avoid, consider, risk, admit, suggest, mind", "color": "#B77B58"}, {"word": "Diaspora Example: 'Immigrants HOPE TO preserve their heritage.'", "cat": "Infinitive Pattern", "role": "'Hope' selects 'to preserve' (prospective goal)", "color": "#554052"}], "takeaway": "Infinitives generally express prospective goals, potential, or decisions; gerunds express actualized activities or real experiences."}, {"title": "Step 2: Prepositional Complements Mandate Gerunds", "desc": "Any verb placed directly after a preposition MUST take the gerund form without exception.", "items": [{"word": "Interested IN learning new languages", "cat": "Prep + Gerund", "role": "Preposition 'in' forces gerund 'learning'", "color": "#795D73"}, {"word": "Afraid OF losing cultural identity", "cat": "Prep + Gerund", "role": "Preposition 'of' forces gerund 'losing'", "color": "#B77B58"}, {"word": "Look forward TO meeting relatives", "cat": "Prep 'To' + Gerund", "role": "'To' here is a preposition, hence 'meeting' (not meet)", "color": "#554052"}], "takeaway": "When 'to' is a preposition (as in 'look forward to', 'used to'), it must be followed by a gerund, not an infinitive."}, {"title": "Step 3: Verbs with Semantic Meaning Shifts", "desc": "Verbs like remember, forget, stop, and regret change meaning based on complement type.", "items": [{"word": "Remember TO visit (Infinitive)", "cat": "Future Duty", "role": "Remember the task beforehand and then perform it", "color": "#795D73"}, {"word": "Remember VISITING (Gerund)", "cat": "Past Memory", "role": "Recall a past memory or event after it happened", "color": "#B77B58"}, {"word": "Stop TO speak vs Stop SPEAKING", "cat": "Purpose vs Cessation", "role": "'Halted in order to talk' vs 'Quit talking altogether'", "color": "#554052"}], "takeaway": "Mastering complementation shifts prevents critical misinterpretations in literary reading."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Verb Complementation: Infinitive vs. Gerund"
      subtitle="Navigating 'What Lost Identity?' Through Syntactic Complements"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Infinitive Selection", "Gerund Selection", "Dual Complementation Shifts"]}
      legend={[{"label": "Infinitives (Future / Goal)", "color": "#795D73"}, {"label": "Gerunds (Activity / Fact)", "color": "#B77B58"}, {"label": "Meaning Shift", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit18ImmigrationIdentityVisual (g11-eng-u18-l01)
// =============================================================================
export function Unit18ImmigrationIdentityVisual() {
  const stepsData = [{"title": "Step 1: The Systematic Tense Backshift", "desc": "When the reporting verb is in the past ('said', 'stated'), verbs in direct speech shift back one temporal step.", "items": [{"word": "Present Simple -> Past Simple", "cat": "Tense Shift", "role": "'I miss my homeland' -> He said that he MISSED his homeland.", "color": "#795D73"}, {"word": "Present Continuous -> Past Continuous", "cat": "Tense Shift", "role": "'We are adapting' -> They stated that they WERE ADAPTING.", "color": "#B77B58"}, {"word": "Present Perfect / Past Simple -> Past Perfect", "cat": "Tense Shift", "role": "'I arrived yesterday' -> She explained that she HAD ARRIVED the day before.", "color": "#554052"}, {"word": "Will / Can -> Would / Could", "cat": "Modal Shift", "role": "'I will return' -> He promised that he WOULD return.", "color": "#817882"}], "takeaway": "Backshifting mirrors the temporal distance between the original utterance and the reporting moment."}, {"title": "Step 2: Pronoun & Deictic Time/Place Adjustments", "desc": "Shifting personal and spatial perspectives from the speaker's vantage to the reporter's context.", "items": [{"word": "Pronouns: I / We -> He / She / They", "cat": "Person Shift", "role": "Aligns reference with the third-person report", "color": "#795D73"}, {"word": "Time: Now -> Then / Today -> That day", "cat": "Temporal Deixis", "role": "Yesterday -> the previous day; Tomorrow -> the following day", "color": "#B77B58"}, {"word": "Place: Here -> There / This -> That", "cat": "Spatial Deixis", "role": "Relocates deictic center to the current reporting environment", "color": "#554052"}], "takeaway": "Reporting speech requires simultaneous coordination of grammatical tense, pronoun reference, and deictic markers."}, {"title": "Step 3: Advanced Reporting Verbs in Identity Discourse", "desc": "Replacing bland 'said' with descriptive reporting verbs that encapsulate attitude.", "items": [{"word": "Acknowledged", "cat": "Concession", "role": "The migrant acknowledged that adjusting had proved difficult.", "color": "#795D73"}, {"word": "Emphasized", "cat": "Assertion", "role": "She emphasized that cultural identity remained indomitable.", "color": "#B77B58"}, {"word": "Inquired / Demanded", "cat": "Questions", "role": "The officer inquired whether he possessed a valid passport.", "color": "#554052"}], "takeaway": "Sophisticated reporting verbs convey tone and rhetorical intent far beyond generic speech markers."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Reported Speech Transformation Engine"
      subtitle="Backshifting Tenses & Deictic Adjustments in Migrant Testimonies"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Tense Backshift Rules", "Pronoun & Deictic Changes", "Reporting Verb Nuances"]}
      legend={[{"label": "Direct Speech (Present)", "color": "#795D73"}, {"label": "Indirect Speech (Past)", "color": "#B77B58"}, {"label": "Deictic Anchors", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit19TravelTourismVisual (g11-eng-u19-l01)
// =============================================================================
export function Unit19TravelTourismVisual() {
  const stepsData = [{"title": "Step 1: The Voice Inversion Mechanism", "desc": "Converting an active clause into passive voice by promoting the direct object to grammatical subject.", "items": [{"word": "Active: 'Ancient Malla kings built these stone temples.'", "cat": "Agent Focus", "role": "Subject = Kings (Agents) | Object = Temples (Patient)", "color": "#795D73"}, {"word": "Passive: 'These stone temples WERE BUILT by ancient Malla kings.'", "cat": "Monument Focus", "role": "Subject = Temples (Now fronted) | Verb = be + V3", "color": "#B77B58"}, {"word": "Formula: Object + Be + Past Participle (V3) [+ by Agent]", "cat": "Syntax Template", "role": "Tense of 'be' matches original active verb tense", "color": "#554052"}], "takeaway": "Passive voice inverts grammatical focus, promoting what is acted upon to the place of honor."}, {"title": "Step 2: Why Travel Writing Favors the Passive Voice", "desc": "Tourism expository prose elevates landscapes, monuments, and cultural traditions above unnamed tourists.", "items": [{"word": "Destination Prominence", "cat": "Rhetorical Choice", "role": "'Rara Lake is surrounded by fragrant coniferous forests.'", "color": "#795D73"}, {"word": "Agent Is Obvious / Irrelevant", "cat": "Agent Ellipsis", "role": "'Traditional Newari delicacies are served at local homestays.' (No need to say 'by cooks')", "color": "#B77B58"}, {"word": "Historical Legacy", "cat": "Heritage Focus", "role": "'Sinja Valley was declared a UNESCO cultural heritage site.'", "color": "#554052"}], "takeaway": "Omit the 'by-agent' phrase when the agent is unknown, self-evident, or irrelevant to the descriptive goal."}, {"title": "Step 3: Mastering Tense Consistency Across Voices", "desc": "Ensuring the auxiliary 'be' strictly preserves original active tense.", "items": [{"word": "Present Simple: preserve -> is/are preserved", "cat": "Tense Concord", "role": "'Local communities preserve rituals' -> 'Rituals are preserved'", "color": "#795D73"}, {"word": "Present Continuous: are restoring -> is/are being restored", "cat": "Continuous Passive", "role": "'The ancient durbar is being restored by craftsmen'", "color": "#B77B58"}, {"word": "Present Perfect: have renovated -> has/have been renovated", "cat": "Perfect Passive", "role": "'The trekking lodges have been renovated for travelers'", "color": "#554052"}], "takeaway": "The aspectual identity of a sentence remains constant through passive transformation; only the topical focus shifts."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Voice Inversion: Active vs. Passive in Travel Writing"
      subtitle="Discovering West Nepal: Shifting Focus from Agents to Destinations"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Active vs Passive Mechanics", "Agent Suppression & Focus", "Travel Exposition Register"]}
      legend={[{"label": "Active (Agent Focused)", "color": "#795D73"}, {"label": "Passive (Monument Focused)", "color": "#B77B58"}, {"label": "By-Agent Phrase", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Unit20ScienceTechnologyVisual (g11-eng-u20-l01)
// =============================================================================
export function Unit20ScienceTechnologyVisual() {
  const stepsData = [{"title": "Step 1: The Three-Branch Decision Algorithm", "desc": "Navigating from noun type (countable vs uncountable) and specificity (known vs first mention).", "items": [{"word": "1. Is the noun specific to listener?", "cat": "Definiteness Check", "role": "YES -> Use 'THE' ('The algorithm we tested yesterday proved fast')", "color": "#B77B58"}, {"word": "2. If non-specific, is it singular countable?", "cat": "Countability Check", "role": "YES -> Use 'A' or 'AN' ('An algorithm requires precise logic')", "color": "#795D73"}, {"word": "3. If non-specific plural or uncountable?", "cat": "Generalization Check", "role": "YES -> Use ZERO ARTICLE ('\u00d8 Technology transforms human societies')", "color": "#554052"}], "takeaway": "Articles signal whether a noun refers to a unique identifiable token ('the') or a general type ('a' / 'zero article')."}, {"title": "Step 2: Phonetic Sound vs Letter Spelling (A vs An)", "desc": "'A' precedes consonant sounds (/j, w, b, k/); 'An' precedes vowel sounds (/\u0252, a\u028a, e, \u026a/), regardless of spelling.", "items": [{"word": "A university / A European (Consonant /j/)", "cat": "Initial /j/ Sound", "role": "Begins with vowel letter 'u/e', but sound is consonant /j/ -> use 'A'", "color": "#795D73"}, {"word": "An hour / An honest man (Silent 'h')", "cat": "Initial Vowel Sound", "role": "Begins with consonant letter 'h', but sound is vowel /a\u028a, \u0252/ -> use 'AN'", "color": "#B77B58"}, {"word": "An MBBS student / An MBA", "cat": "Acronym Sound", "role": "Letter 'M' is pronounced /em/ (vowel onset) -> use 'AN'", "color": "#554052"}], "takeaway": "Always let the acoustic sound of the spoken onset determine article selection, never the written letter."}, {"title": "Step 3: Zero Article Mandatory Rules in Science", "desc": "Specific contexts where inserting 'the' is an ungrammatical error.", "items": [{"word": "Abstract Disciplines", "cat": "Zero Article", "role": "'Physics explores quantum states.' (Not 'The physics')", "color": "#795D73"}, {"word": "Uncountable Materials Generically", "cat": "Zero Article", "role": "'Silicon conducts electricity under specific conditions.'", "color": "#B77B58"}, {"word": "Individual Mountains & Lakes", "cat": "Zero Article", "role": "'Mount Everest, Lake Tilicho' (Zero article vs mountain ranges 'The Himalayas')", "color": "#554052"}], "takeaway": "Academic precision requires knowing when to omit articles just as much as knowing when to insert them."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Article Determiner Decision Tree"
      subtitle="Definite, Indefinite, and Zero Articles in Academic Prose"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Article Decision Tree", "Phonetic Sound Rules (A vs An)", "Zero Article in Science"]}
      legend={[{"label": "Indefinite (A / An)", "color": "#795D73"}, {"label": "Definite (The)", "color": "#B77B58"}, {"label": "Zero Article (\u00d8)", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Story01SelfishGiantVisual (g11-eng-ss-01)
// =============================================================================
export function Story01SelfishGiantVisual() {
  const stepsData = [{"title": "Step 1: The Barren Winter of Solitary Exclusion", "desc": "Returning from Cornwall, the Giant builds a wall: 'My garden is my own garden.' Nature punishes him.", "items": [{"word": "High Perimeter Wall", "cat": "Ego & Isolation", "role": "Physical barrier isolating the Giant's soul from human fellowship", "color": "#817882"}, {"word": "Permanent Invaders", "cat": "Winter Forces", "role": "The Snow, Frost, North Wind, and Hail reign unchallenged", "color": "#554052"}, {"word": "Spring's Refusal", "cat": "Moral Rejection", "role": "Nature withholds flowers because children are banished", "color": "#795D73"}], "takeaway": "The garden directly externalizes the Giant's soul: emotional selfishness produces spiritual barrenness."}, {"title": "Step 2: The Breakthrough of Grace & Blossoming Peach Trees", "desc": "Children sneak through a breach; the trees bloom. In the corner, a weeping boy cannot reach the boughs.", "items": [{"word": "Children in the Boughs", "cat": "Innocence Returns", "role": "Trees burst into pink blossoms as soon as children climb them", "color": "#795D73"}, {"word": "The Crying Tiny Boy", "cat": "Emblem of Vulnerability", "role": "Too small to reach the branches of the frozen corner tree", "color": "#B77B58"}, {"word": "The Melting Heart & Axe", "cat": "Remorseful Conversion", "role": "Giant lifts the child, tears down the stone wall with an axe", "color": "#554052"}], "takeaway": "Active compassion and humility dismantle the psychological barriers that isolate humanity from grace."}, {"title": "Step 3: The Wounds of Love and Ascension to Paradise", "desc": "Years later, the Christ Child reappears bearing nail prints on hands and feet to escort the Giant home.", "items": [{"word": "The Stigmata Wounds", "cat": "Christian Allegory", "role": "'These are the wounds of Love'\u2014revealing the Christ Child", "color": "#B77B58"}, {"word": "Invitation to Paradise", "cat": "Redemption", "role": "'You let me play in your garden; today you shall come with me to mine'", "color": "#795D73"}, {"word": "The Giant's Peaceful End", "cat": "Grace Fulfilled", "role": "Found dead under the tree, covered with miraculous white blossoms", "color": "#554052"}], "takeaway": "Wilde's fairy tale affirms that what is done for the vulnerable child is done for the divine."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Allegorical Garden Metamorphosis in 'The Selfish Giant'"
      subtitle="Oscar Wilde's Christian Allegory of Redemption, Charity & Paradise"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Perpetual Winter of Selfishness", "Epiphany & Tree Blossoming", "The Stigmata & Divine Paradise"]}
      legend={[{"label": "Selfish Winter / Exclusion", "color": "#817882"}, {"label": "Spring of Innocence", "color": "#795D73"}, {"label": "Divine Grace & Paradise", "color": "#B77B58"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Story02OvalPortraitVisual (g11-eng-ss-02)
// =============================================================================
export function Story02OvalPortraitVisual() {
  const stepsData = [{"title": "Step 1: The Wounded Narrator & The Gothic Ch\u00e2teau", "desc": "An injured officer takes refuge in an abandoned Apennine ch\u00e2teau, discovering a hypnotic oval portrait.", "items": [{"word": "Gothic Setting", "cat": "Atmospheric Framing", "role": "Dark tapestry-hung turret filled with bizarre paintings", "color": "#554052"}, {"word": "The Small Oval Portrait", "cat": "Aesthetic Object", "role": "Portrays a maiden of surpassing beauty with startling lifelikeness", "color": "#B77B58"}, {"word": "The Bedside Candelabrum", "cat": "Illumination", "role": "Moving the candle reveals the unsettling, terrifying realism of the face", "color": "#795D73"}], "takeaway": "Poe uses a framed narrative to examine how art can exert an almost supernatural hold over the observer."}, {"title": "Step 2: The Artist's Monomaniacal Obsession", "desc": "The backstory: A brilliant painter weds a vibrant maiden, but his true, jealous mistress is Art.", "items": [{"word": "The Bride's Rival: The Palette", "cat": "Aesthetic Jealousy", "role": "The young bride hates only the Art that deprives her of her groom", "color": "#795D73"}, {"word": "Dark Turret Prison", "cat": "Obsessive Isolation", "role": "The artist paints for weeks, refusing to look upon anything but canvas", "color": "#554052"}, {"word": "The Vitality Transfer", "cat": "Vampiric Transference", "role": "As the colors deepen on the canvas, the bride's cheek pales and withers", "color": "#B77B58"}], "takeaway": "The painter's monomania blinds him to physical reality: he worships the representation while starving the original."}, {"title": "Step 3: The Fatal Culmination: 'This Is Indeed Life Itself!'", "desc": "Applying the final tint of color onto the lips, the painter stands transfixed\u2014then turns to find his bride dead.", "items": [{"word": "The Final Brushstroke", "cat": "Consummation of Art", "role": "A single tint upon the lip and a tint upon the eye complete the portrait", "color": "#B77B58"}, {"word": "Egotistical Rapture", "cat": "Hubris", "role": "The painter cries: 'This is indeed Life itself!'", "color": "#795D73"}, {"word": "Physical Demise", "cat": "Ultimate Tragedy", "role": "He turns to gaze upon his beloved\u2014she has expired in the high chair", "color": "#554052"}], "takeaway": "Poe's fable warns that extreme aesthetic idolatry destroys the living soul it seeks to immortalize."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Vampiric Aesthetic Creation in 'The Oval Portrait'"
      subtitle="Edgar Allan Poe's Gothic Allegory: When Obsessive Art Devours Human Life"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Gothic Turret & Double Frame", "The Brushstroke Vitality Drain", "The Tragic Climax: 'Life Itself!'"]}
      legend={[{"label": "Living Bride (Vitality)", "color": "#795D73"}, {"label": "Obsessive Canvas (Art)", "color": "#B77B58"}, {"label": "Gothic Ruin & Death", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Story03GodSeesTruthVisual (g11-eng-ss-03)
// =============================================================================
export function Story03GodSeesTruthVisual() {
  const stepsData = [{"title": "Step 1: The Trap of Circumstantial Injustice", "desc": "A vibrant merchant sets off for Nizhny fair; a bloodstained knife is planted in his bag, condemning him to Siberia.", "items": [{"word": "Wife's Premonitory Dream", "cat": "Foreshadowing", "role": "Dreamt he returned with gray hair; foreshadows lifetime in prison", "color": "#795D73"}, {"word": "Flawed Human Justice", "cat": "Circumstantial Condemnation", "role": "Even his wife doubts his innocence; Aksionov turns solely to God", "color": "#554052"}, {"word": "26 Years in the Mines", "cat": "Spiritual Metamorphosis", "role": "Hair turns snow-white; becomes known as 'Grandfather' and a saintly mediator", "color": "#B77B58"}], "takeaway": "When earthly systems fail, Aksionov surrenders his grievance to divine providence, conquering bitterness."}, {"title": "Step 2: The Dramatic Confrontation with Makar", "desc": "Makar Semyonich arrives; Aksionov realizes this is the actual murderer who framed him decades ago.", "items": [{"word": "Recognition of the Culprit", "cat": "Crisis of Faith", "role": "Terrible grief and desire for vengeance resurface in Aksionov's heart", "color": "#795D73"}, {"word": "The Escape Tunnel", "cat": "Moral Dilemma", "role": "Aksionov discovers Makar digging an escape tunnel under the prison wall", "color": "#B77B58"}, {"word": "Refusal to Inform", "cat": "Supreme Mercy", "role": "When questioned by the Governor, Aksionov declares: 'It is not God's will that I should tell'", "color": "#554052"}], "takeaway": "True Christian forgiveness is demonstrated not in words, but in shielding an enemy when retribution is within grasp."}, {"title": "Step 3: Makar's Sobbing Confession and Aksionov's Transcendent Death", "desc": "Overcome by Aksionov's mercy, Makar weeps, confesses his crime, and begs for forgiveness.", "items": [{"word": "Makar's Midnight Repentance", "cat": "Conscience Awakened", "role": "Falls on knees sobbing: 'Ivan Dmitrich, forgive me!'", "color": "#B77B58"}, {"word": "Unconditional Absolution", "cat": "Transcendent Grace", "role": "'God will forgive you; maybe I am a hundred times worse than you'", "color": "#795D73"}, {"word": "Liberation Beyond Earth", "cat": "Eternal Release", "role": "When pardon orders arrive from the Tsar, Aksionov has already died peacefully", "color": "#554052"}], "takeaway": "Aksionov no longer desired home or earthly freedom; his ultimate release was spiritual redemption."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Aksionov's 26-Year Spiritual Pilgrimage"
      subtitle="Tolstoy's Masterpiece on Wrongful Suffering, Mercy & Transcendent Peace"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Wrongful Arrest & Siberia", "The Arrival of Makar Semyonich", "Mercy, Confession & Redemption"]}
      legend={[{"label": "Aksionov (Patience/Piety)", "color": "#795D73"}, {"label": "Makar (Guilt/Confession)", "color": "#B77B58"}, {"label": "Divine Justice", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Story04TheWishVisual (g11-eng-ss-04)
// =============================================================================
export function Story04TheWishVisual() {
  const stepsData = [{"title": "Step 1: The Scab and the Grand Imaginative Bargain", "desc": "A lonely boy picks a scab from his knee and invents a high-stakes psychological game on the living room carpet.", "items": [{"word": "The Elbow Scab", "cat": "Physical Focus", "role": "Meticulously examines and picks the crust, channeling nervous energy", "color": "#795D73"}, {"word": "The Living Room Carpet", "cat": "Imaginary Crucible", "role": "Massive expanse of intricate red, yellow, and black woven patterns", "color": "#B77B58"}, {"word": "The Ultimate Stake", "cat": "The Wish", "role": "If he can cross the entire room without touching red or black, he will get a puppy for his birthday", "color": "#554052"}], "takeaway": "Children invent perilous challenges to exert agency and win deeply craved emotional rewards."}, {"title": "Step 2: The Rules of Survival across the Floor", "desc": "Transforming household decor into a treacherous landscape of fire and poison.", "items": [{"word": "Yellow Patterns (Safe Havens)", "cat": "Permitted Islands", "role": "Narrow paths where shoes may tread without penalty", "color": "#795D73"}, {"word": "Red Coals (Scorching Danger)", "cat": "Burning Death", "role": "Touch red and you will be burned alive in agony", "color": "#B77B58"}, {"word": "Black Swirls (Poisonous Vipers)", "cat": "Deadly Venom", "role": "Twisting snakes waiting to bite and kill instantly", "color": "#554052"}], "takeaway": "Dahl masterfully blurs the boundary between playful fantasy and genuine childhood terror."}, {"title": "Step 3: The Fatal Overextension and the Chilling Scream", "desc": "Stranded in the center of the room, one foot perched on a yellow island, the boy overbalances.", "items": [{"word": "The Wide Yellow Chasm", "cat": "Impossible Leap", "role": "Reaches a point where safe yellow islands are spaced too far apart", "color": "#795D73"}, {"word": "Loss of Equilibrium", "cat": "Physical Collapse", "role": "Arms windmilling helplessly; foot slips toward a thick black coiled snake", "color": "#B77B58"}, {"word": "Mother Looking Out Window", "cat": "Tragic Irony", "role": "Mother gazes serenely into the sunshine while her child screams in unseen terror", "color": "#554052"}], "takeaway": "The chilling ending highlights the terrifying psychological vulnerability hidden within solitary childhood games."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Childhood Imagination & The Perilous Carpet"
      subtitle="Roald Dahl's Psychological Tension: Red Coals, Black Snakes & The Puppy Reward"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Scab & The Puppy Wish", "The Perilous Carpet Geography", "The Traumatic Precipice"]}
      legend={[{"label": "Safe Yellow Paths", "color": "#795D73"}, {"label": "Lethal Red Coals", "color": "#B77B58"}, {"label": "Venomous Black Snakes", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Story05CivilPeaceVisual (g11-eng-ss-05)
// =============================================================================
export function Story05CivilPeaceVisual() {
  const stepsData = [{"title": "Step 1: Counting the Five Incalculable Blessings", "desc": "Emerging from the brutal Nigerian Civil War, Jonathan considers himself extraordinarily blessed.", "items": [{"word": "Five Heads Survived", "cat": "Human Treasure", "role": "His own head, his wife Maria's head, and three out of four children survived intact", "color": "#795D73"}, {"word": "The Miracle Bicycle", "cat": "Economic Asset", "role": "Buried in a graveyard during the war; exhumed in working order", "color": "#B77B58"}, {"word": "Zinc House Standing", "cat": "Shelter", "role": "His modest mud-and-zinc house in Enugu survived with only minor roof damage", "color": "#554052"}], "takeaway": "True gratitude focuses on human survival rather than material destruction following national catastrophe."}, {"title": "Step 2: Family Enterprise and the 20-Pound Ex-Gratia", "desc": "Jonathan puts his assets to immediate industrious use to reconstruct their livelihood.", "items": [{"word": "Bicycle Taxi Enterprise", "cat": "Transport", "role": "Ferries camp officials to earn initial capital", "color": "#795D73"}, {"word": "Family Hustle", "cat": "Commerce", "role": "Maria makes bean cakes; children pick mangoes; Jonathan opens a palm-wine bar", "color": "#B77B58"}, {"word": "20 Pounds 'Egg-rasher'", "cat": "Windfall Reward", "role": "Treasury pays ex-gratia relief for surrendered rebel currency", "color": "#554052"}], "takeaway": "Jonathan exemplifies how grassroots entrepreneurial grit restores economic dignity in post-war chaos."}, {"title": "Step 3: The Armed Robbery and the Morning After", "desc": "Thieves demand 100 pounds; Jonathan gives his 20 pounds. At sunrise, the family is already back at work.", "items": [{"word": "Midnight Knock & Mockery", "cat": "Threat", "role": "Armed gang laughs at police helplessness: 'Civil war done finish, now na civil peace!'", "color": "#554052"}, {"word": "Surrendering the Money", "cat": "Pragmatic Peace", "role": "Jonathan hands over his 20 pounds willingly to protect his family's lives", "color": "#B77B58"}, {"word": "'Nothing Puzzles God'", "cat": "Unshakable Motto", "role": "Morning finds him strapping palm-wine jugs to his bike; money was a windfall that came and went", "color": "#795D73"}], "takeaway": "Jonathan's motto affirms that material loss cannot crush a spirit anchored in divine trust and hard work."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Jonathan Iwegbu's Resilience: 'Nothing Puzzles God'"
      subtitle="Chinua Achebe's Tale of Post-War Survival, Industry & Unshakable Optimism"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Five Invaluable Blessings", "Enterprising Reconstruction", "The Midnight Heist & Resilience"]}
      legend={[{"label": "Saved Blessings", "color": "#795D73"}, {"label": "Enterprise & Industry", "color": "#B77B58"}, {"label": "Spiritual Equanimity", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Story06TwoLittleSoldiersVisual (g11-eng-ss-06)
// =============================================================================
export function Story06TwoLittleSoldiersVisual() {
  const stepsData = [{"title": "Step 1: The Peaceful Sunday Sanctuary", "desc": "Two Breton conscripts, Luc and Jean, escape Parisian barracks every Sunday to rest in Courbevoie woods.", "items": [{"word": "Nostalgic Brotherhood", "cat": "Shared Heritage", "role": "Reminds them of their native Breton countryside; they eat bread in contented silence", "color": "#795D73"}, {"word": "The Ch\u00e2taigniers Glade", "cat": "Sanctuary", "role": "A peaceful clearing away from military drills and harsh sergeants", "color": "#B77B58"}, {"word": "Unspoken Communion", "cat": "Deep Bond", "role": "Hardly speaking a word, their shared silence embodies deep rustic companionship", "color": "#554052"}], "takeaway": "Maupassant portrays pure, unpretentious camaraderie anchored in mutual comfort and rural memory."}, {"title": "Step 2: The Milkmaid's Disruptive Presence", "desc": "A village girl leading a cow stops by; Luc secretly courts her on Tuesdays, shutting Jean out completely.", "items": [{"word": "The Milkmaid", "cat": "Catalyst of Change", "role": "Brings sweet cow milk, smiles, and awakens competitive desires", "color": "#B77B58"}, {"word": "Luc's Secret Tuesdays", "cat": "Covert Betrayal", "role": "Luc borrows money from Jean without revealing he is using it to woo the girl", "color": "#554052"}, {"word": "Jean's Bewildered Heartbreak", "cat": "Alienation", "role": "Watches them embrace in the bushes; stunned into paralyzed, suffocating grief", "color": "#795D73"}], "takeaway": "Romantic desire shatters the fragile equilibrium of fraternal devotion when candor is replaced by deception."}, {"title": "Step 3: The Fatal Crossing of the Bezons Bridge", "desc": "Walking back to barracks, Jean leans over the railing to gaze into the swirling Seine, and falls to his death.", "items": [{"word": "The Seine River Torrent", "cat": "Cold Oblivion", "role": "The deep, dark river reflects Jean's overwhelming inner emptiness", "color": "#554052"}, {"word": "The Leaning Over the Railing", "cat": "The Fall", "role": "Jean leans too far; his cap falls, and he plunges into the murky currents", "color": "#B77B58"}, {"word": "Luc's Helpless Bewilderment", "cat": "Guilt & Loss", "role": "Cries 'Jean! Jean!' in vain; must bear the weight of his friend's silent suicide", "color": "#795D73"}], "takeaway": "Maupassant exposes how unarticulated heartbreak can extinguish a gentle life in solitary silence."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="The Sunday Woods & Triadic Betrayal"
      subtitle="Guy de Maupassant's Tale of Quiet Friendship, Romantic Alienation & Tragedy"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Sunday Courbevoie Ritual", "The Milkmaid's Intrusion", "The Bezons Bridge Tragedy"]}
      legend={[{"label": "Soldier Friendship (Luc & Jean)", "color": "#795D73"}, {"label": "Romantic Rivalry", "color": "#B77B58"}, {"label": "Tragic Despair", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Story07AstrologersDayVisual (g11-eng-ss-07)
// =============================================================================
export function Story07AstrologersDayVisual() {
  const stepsData = [{"title": "Step 1: The Astrologer's Shrewd Paraphernalia", "desc": "Operating under a tamarind tree in Malgudi, he uses cowrie shells, saffron, and keen psychology to earn his bread.", "items": [{"word": "Cosmetic Mystique", "cat": "Visual Disguise", "role": "Sacred ash, vermilion forehead, and saffron turban create an aura of wisdom", "color": "#795D73"}, {"word": "Astute Psychology", "cat": "Human Insight", "role": "Lets the client speak for 10 minutes, gathering clues before offering universal advice", "color": "#B77B58"}, {"word": "The Fled Past", "cat": "Hidden Secret", "role": "Left his ancestral village without warning because of an undisclosed youthful crime", "color": "#554052"}], "takeaway": "Survival in the competitive bazaar requires quick wit, keen observation, and resourceful self-reinvention."}, {"title": "Step 2: The Matchlight and the Face of Guru Nayak", "desc": "Packing up in the dark, a hostile stranger lights a cheroot; the match flame reveals the man he thought he murdered.", "items": [{"word": "The Aggressive Challenge", "cat": "Crisis", "role": "Stranger wagers an anna, demanding answers to a secret quest for vengeance", "color": "#554052"}, {"word": "The Matchlight Flash", "cat": "Horror & Recognition", "role": "The brief spark illuminates Guru Nayak\u2014the very youth he stabbed and threw down a well!", "color": "#B77B58"}, {"word": "Calling Him by Name", "cat": "Astrological Climax", "role": "Astrologer calls him 'Guru Nayak', revealing the knife, the well, and claiming his attacker died under a lorry", "color": "#795D73"}], "takeaway": "Using his intimate knowledge of the crime, the astrologer neutralizes the vengeful quest forever."}, {"title": "Step 3: The Midnight Confession to His Wife", "desc": "Returning home with the coins, he stretches on the pyol and reveals the crushing burden lifted from his conscience.", "items": [{"word": "Counting the Copper Coins", "cat": "Domestic Reality", "role": "Gives his wife twelve and a half annas to buy jaggery and coconut for sweets", "color": "#795D73"}, {"word": "Lifting of the 30-Year Nightmare", "cat": "Psychological Peace", "role": "'A great load is gone from me today. I thought I had the blood of a man on my hands.'", "color": "#B77B58"}, {"word": "Peaceful Sleep", "cat": "Ultimate Resolution", "role": "He yawns, stretches peacefully, and sleeps without the ghost of murder haunting him", "color": "#554052"}], "takeaway": "Narayan's classic irony transforms a fraudulent fortune-teller into a redeemed, relieved soul."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Marketplace Mystery & The Matchlight Revelation"
      subtitle="R.K. Narayan's Ironic Masterpiece: Deception, Guilt & Unexpected Absolution"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Marketplace Mystique", "Guru Nayak's Challenge", "Midnight Domestic Epiphany"]}
      legend={[{"label": "Professional Paraphernalia", "color": "#795D73"}, {"label": "Dangerous Past (Guru Nayak)", "color": "#B77B58"}, {"label": "Psychological Release", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Poem01CoronaSaysVisual (g11-eng-pm-01)
// =============================================================================
export function Poem01CoronaSaysVisual() {
  const stepsData = [{"title": "Step 1: The Indictment of Human Exploitation", "desc": "The virus speaks personified, rejecting the accusation that it is an arbitrary, unprovoked killer.", "items": [{"word": "Claimed Master of the Earth", "cat": "Human Arrogance", "role": "Humanity views the planet as exclusive property, slaughtering species at will", "color": "#B77B58"}, {"word": "Deforestation & Toxic Pollution", "cat": "Ecological Crime", "role": "Choking oceans, burning ancient forests, and poisoning clear mountain skies", "color": "#554052"}, {"word": "Manufactured Wars & Nukes", "cat": "Cruelty", "role": "Humans kill thousands with advanced weapons yet cry when struck by a microbe", "color": "#795D73"}], "takeaway": "Rai forces the reader to confront human anthropocentrism\u2014the illusion that nature exists solely for human greed."}, {"title": "Step 2: Nature's Spontaneous Recuperation", "desc": "While humanity retreats indoors during lockdown, the Earth begins to heal itself.", "items": [{"word": "Skies Clear of Smog", "cat": "Atmospheric Rebirth", "role": "Himalayan peaks become visible from distant plains for the first time in decades", "color": "#795D73"}, {"word": "Birds Reclaim the Canopy", "cat": "Faunal Liberation", "role": "Animals roam quiet urban centers; birds sing without traffic roar", "color": "#B77B58"}, {"word": "Rivers Flow Crystalline", "cat": "Hydrological Cleansing", "role": "Industrial effluents cease, allowing aquatic ecosystems to breathe", "color": "#554052"}], "takeaway": "The pause in human activity reveals how rapidly Mother Nature can regenerate when spared relentless exploitation."}, {"title": "Step 3: The Solemn Warning for Tomorrow", "desc": "The virus warns: 'I will depart, but if you do not change your ways, worse cataclysms await.'", "items": [{"word": "Temporary Scourge", "cat": "Microbial Truce", "role": "The speaker will eventually vanish as immunity and science prevail", "color": "#795D73"}, {"word": "The Looming Alternative", "cat": "Ecological Collapse", "role": "Continued hubris will summon greater famines, climate fires, and ruin", "color": "#B77B58"}, {"word": "Call for Coexistence", "cat": "Harmonious Future", "role": "Learn humility and revere other living beings as equal citizens of Earth", "color": "#554052"}], "takeaway": "Corona functions as a severe ecological corrective, urging humanity to adopt ecological stewardship."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Anthropocentrism Rebalanced in 'Corona Says'"
      subtitle="Vishnu S. Rai's Ecological Warning: Nature's Recuperation vs Human Arrogance"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Human Ecological Hubris", "The Pandemic Mirror", "The Ultimatum to Humanity"]}
      legend={[{"label": "Nature's Restoration", "color": "#795D73"}, {"label": "Human Arrogance & War", "color": "#B77B58"}, {"label": "The Warning / Verdict", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Poem02RedRedRoseVisual (g11-eng-pm-02)
// =============================================================================
export function Poem02RedRedRoseVisual() {
  const stepsData = [{"title": "Step 1: Fresh Sensory Botanical Imagery", "desc": "Burns introduces the beloved through vibrant similes appealing to sight and hearing.", "items": [{"word": "Newly Sprung June Rose", "cat": "Visual Simile", "role": "'O my Luve is like a red, red rose / That's newly sprung in June'", "color": "#795D73"}, {"word": "Sweetly Played Melodie", "cat": "Auditory Simile", "role": "'O my Luve is like the melodie / That's sweetly played in tune'", "color": "#B77B58"}, {"word": "Youth & Harmony", "cat": "Aesthetic Resonance", "role": "Captures the peak freshness, fragrance, and musical perfection of early romance", "color": "#554052"}], "takeaway": "Initial similes celebrate the immediate youthful freshness and harmonic perfection of his beloved."}, {"title": "Step 2: Cosmic Geological Hyperboles", "desc": "The poem pivots from fragile, transient flowers to eternal geological landmarks to measure constancy.", "items": [{"word": "Till All the Seas Gang Dry", "cat": "Hydrological Hyperbole", "role": "Love will endure until the oceans evaporate into empty basins", "color": "#795D73"}, {"word": "Till Rocks Melt Wi' the Sun", "cat": "Geological Hyperbole", "role": "Love will persist until solar heat dissolves granite mountains", "color": "#B77B58"}, {"word": "While Sands o' Life Shall Run", "cat": "Hourglass of Mortality", "role": "Enduring through every granule of mortal existence and beyond", "color": "#554052"}], "takeaway": "By anchoring affection to cosmic cataclysms, Burns asserts that genuine spiritual love defies physical mortality."}, {"title": "Step 3: The Ten-Thousand-Mile Promise of Return", "desc": "The lover departs across physical space, but the parting is sanctified by an indomitable vow.", "items": [{"word": "Fond Fareweel", "cat": "Physical Parting", "role": "'And fare thee weel, my-only Luve! / And fare thee weel a while!'", "color": "#795D73"}, {"word": "Defying Vast Distance", "cat": "Spatial Hyperbole", "role": "'And I will come again, my Luve, / Tho' it were ten thousand mile'", "color": "#B77B58"}, {"word": "Unshakable Fidelity", "cat": "Eternal Triump", "role": "Distance cannot sever the metaphysical bond uniting true lovers", "color": "#554052"}], "takeaway": "Burns' immortal ballad proves that hyperbolic lyricism expresses emotional truths deeper than literal reality."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Hyperbolic Metaphors in 'A Red, Red Rose'"
      subtitle="Robert Burns' Lyrical Celebration of Everlasting and Immutable Love"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Sensory Spring Imagery", "Cosmic Geological Hyperbole", "The Ten-Thousand-Mile Promise"]}
      legend={[{"label": "Fresh Botanical Beauty", "color": "#795D73"}, {"label": "Cosmic Geological Durability", "color": "#B77B58"}, {"label": "Unbroken Vow", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Poem03AllWorldsStageVisual (g11-eng-pm-03)
// =============================================================================
export function Poem03AllWorldsStageVisual() {
  const stepsData = [{"title": "Step 1: The Early Acts (Infant, Schoolboy, Lover)", "desc": "Jaques recites life's progression from helpless infancy through reluctant learning to passionate folly.", "items": [{"word": "1. The Infant", "cat": "First Age", "role": "Mewling and puking in the nurse's arms; absolute physical dependence", "color": "#795D73"}, {"word": "2. Whining Schoolboy", "cat": "Second Age", "role": "Satchel and shining morning face, creeping like snail unwillingly to school", "color": "#B77B58"}, {"word": "3. The Lover", "cat": "Third Age", "role": "Sighing like furnace, with a woeful ballad made to his mistress' eyebrow", "color": "#554052"}], "takeaway": "Youth progresses through comical helplessness, reluctant social education, and irrational emotional intensity."}, {"title": "Step 2: Maturity and Authority (Soldier & Justice)", "desc": "Entering the public arena: chasing ephemeral military glory followed by dignified civic respectability.", "items": [{"word": "4. The Soldier", "cat": "Fourth Age", "role": "Full of strange oaths, bearded like the pard, seeking bubble reputation even in cannon's mouth", "color": "#795D73"}, {"word": "5. The Justice", "cat": "Fifth Age", "role": "Fair round belly with good capon lined, severe eyes, formal beard, full of wise saws and modern instances", "color": "#B77B58"}, {"word": "Social Elevation", "cat": "Civic Stature", "role": "Reaches peak wealth, social authority, and self-satisfaction in middle age", "color": "#554052"}], "takeaway": "Shakespeare satirizes middle age: reckless ambition for 'bubble reputation' yields to comfortable, pompous conservatism."}, {"title": "Step 3: The Circular Finale (Pantaloon & Second Childishness)", "desc": "The shrinking body and final return to complete helplessness: sans everything.", "items": [{"word": "6. Slippered Pantaloon", "cat": "Sixth Age", "role": "Spectacles on nose, pouch on side, youthful hose a world too wide for his shrunk shank; voice turning to childish treble", "color": "#B77B58"}, {"word": "7. Second Childishness", "cat": "Seventh Age", "role": "Mere oblivion: sans teeth, sans eyes, sans taste, sans everything", "color": "#554052"}, {"word": "The Inevitable Exit", "cat": "Universal Equalizer", "role": "Life completes its tragic circle: returning to the exact total dependence where it began", "color": "#795D73"}], "takeaway": "The monologues' famous conclusion, 'sans everything', highlights death as the ultimate democratic equalizer."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="The Seven Ages of Man Theatrical Carousel"
      subtitle="Shakespeare's Jacobean Masterpiece on the Inevitable Circularity of Human Mortality"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Youth & Ambition (1-3)", "Maturity & Authority (4-5)", "Decline & Oblivion (6-7)"]}
      legend={[{"label": "Ascent & Vitality", "color": "#795D73"}, {"label": "Civic Dignity & Status", "color": "#B77B58"}, {"label": "Physical Decay & Oblivion", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Poem04WhoAreYouLittleIVisual (g11-eng-pm-04)
// =============================================================================
export function Poem04WhoAreYouLittleIVisual() {
  const stepsData = [{"title": "Step 1: The Radical Lowercase 'little i'", "desc": "Cummings uses uncapitalized typography to represent the humility, innocence, and vulnerability of a five-year-old.", "items": [{"word": "Lowercase 'i'", "cat": "Typographical Symbolism", "role": "Rejects the boastful adult capital 'I'; honors childlike modesty", "color": "#795D73"}, {"word": "Five Years Old", "cat": "Tender Age", "role": "Captures the precise moment when imagination and natural wonder blossom", "color": "#B77B58"}, {"word": "The Enquiring Persona", "cat": "Introspective Dialogue", "role": "The grown poet peers into his psychological mirror, recognizing his younger soul", "color": "#554052"}], "takeaway": "The uncapitalized 'i' is an artistic emblem of pure innocence uncorrupted by societal egotism."}, {"title": "Step 2: Peering Through the High Window at Dusk", "desc": "A specific childhood sensory memory: standing on tiptoes looking out at a late autumn twilight.", "items": [{"word": "High Window Sills", "cat": "Child Perspective", "role": "The child must look up and stretch to glimpse the expansive universe", "color": "#795D73"}, {"word": "November Sunset", "cat": "Seasonal Atmosphere", "role": "Cold, golden-purple twilight marking the transition from day to night", "color": "#B77B58"}, {"word": "Welcoming the Night", "cat": "Spiritual Wonder", "role": "Gazing without fear as the great darkness gathers peacefully over the earth", "color": "#554052"}], "takeaway": "Contemplating a November sunset captures the melancholy beauty of passing time and growing up."}, {"title": "Step 3: The Reintegration of Divided Identity", "desc": "The adult poet realizes that the little five-year-old boy still breathes within his creative soul.", "items": [{"word": "Preserving the Gaze", "cat": "Artistic Continuity", "role": "The poet's ability to create poetry springs directly from that child's eyes", "color": "#795D73"}, {"word": "Reassurance Against Cynicism", "cat": "Emotional Anchor", "role": "Remembering his child self rescues the adult from modern alienation", "color": "#B77B58"}, {"word": "Unity of Self", "cat": "Transcendent Wholeness", "role": "Past memory and present identity merge in quiet aesthetic gratitude", "color": "#554052"}], "takeaway": "Cummings affirms that preserving childhood wonder is the greatest antidote to spiritual exhaustion."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Sunset Window Nostalgia in 'Who Are You, Little i'"
      subtitle="E.E. Cummings' Lyric of Childhood Wonder, Memory & Identity Reconnection"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Lowercase 'i' & Innocence", "The November Dusk Window", "Reconnecting Past & Present"]}
      legend={[{"label": "Childhood Self (little i)", "color": "#795D73"}, {"label": "November Sunset Horizon", "color": "#B77B58"}, {"label": "Adult Self (Unified)", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Poem05GiftInWartimeVisual (g11-eng-pm-05)
// =============================================================================
export function Poem05GiftInWartimeVisual() {
  const stepsData = [{"title": "Step 1: The Bitter Offerings Bestowed by War", "desc": "The soldier sends back cold, official tokens of death from the battlefield to his beloved.", "items": [{"word": "The Shrapnel Relics", "cat": "Battlefield Token", "role": "War gifts her jagged metal, medals, and yellow star ribbons", "color": "#817882"}, {"word": "The Wooden Casket", "cat": "Mortal Shell", "role": "The groom returns not as a triumphant husband, but sealed inside cold pine", "color": "#554052"}, {"word": "Senseless Glory", "cat": "Anti-War Critique", "role": "Military decorations cannot dry the tears or substitute for a living heartbeat", "color": "#795D73"}], "takeaway": "The poem bitterly subverts the concept of 'gifts', exposing medals as mocking compensations for butchered youth."}, {"title": "Step 2: The Beloved's Reciprocal Offerings of Grief", "desc": "In return for war's grim tokens, she offers her unlived youth, tears, and devastated beauty.", "items": [{"word": "Her Youth & Beauty", "cat": "Sorrowful Offering", "role": "'I offer you my youth... my cloud-like hair in mourning'", "color": "#795D73"}, {"word": "Sleepless Nights of Weeping", "cat": "Tears", "role": "Eyes that weep oceans of grief for dreams extinguished in mortar fire", "color": "#B77B58"}, {"word": "Unbloomed Springtime", "cat": "Lost Future", "role": "Weddings that will never be held and children who will never be born", "color": "#554052"}], "takeaway": "Women and civilian survivors pay the heaviest psychic price, offering their lifelong happiness to war's altar."}, {"title": "Step 3: The Cold Tomb and the Final Promise", "desc": "She pledges to meet him in the afterlife where earthly conflicts and gunfire can never separate them again.", "items": [{"word": "The Damp Grass Tomb", "cat": "Eternal Rest", "role": "Kneeling in the cemetery, draping the grave with her sorrowful love", "color": "#795D73"}, {"word": "Universal Anti-War Message", "cat": "Humanist Ethic", "role": "Grief transcends nationality: Vietnamese, American, and global mourners share identical pain", "color": "#B77B58"}, {"word": "Final Reunion in Eternity", "cat": "Peace Beyond War", "role": "Promising to join him where war cannot reach, finding peace in the beyond", "color": "#554052"}], "takeaway": "Tu's poignant masterpiece remains a timeless lament against the senseless waste of human warfare."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="The Bitter Irony of Offerings in 'The Gift in Wartime'"
      subtitle="Tran Mong Tu's Anti-War Elegy: Contrasting Military Relics with Unlived Love"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Ironical Offerings of War", "Gifts of Grief & Lost Youth", "Transcendent Tomb Reconciliation"]}
      legend={[{"label": "War's Brutal Tokens", "color": "#817882"}, {"label": "Lover's Tragic Offerings", "color": "#795D73"}, {"label": "The Final Shroud", "color": "#B77B58"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Essay01SharingTraditionVisual (g11-eng-es-01)
// =============================================================================
export function Essay01SharingTraditionVisual() {
  const stepsData = [{"title": "Step 1: The Triad of Oral Transmission", "desc": "Cultural memory survives not on dead printed pages, but through dynamic, breathing oral storytelling.", "items": [{"word": "1. The Teller (Elder)", "cat": "Custodian of Memory", "role": "Possesses sacred songs, botanical medicines, origin myths, and tribal history", "color": "#795D73"}, {"word": "2. The Listener (Youth)", "cat": "Apprentice Vessel", "role": "Must cultivate reverent silence, deep attention, and moral readiness to receive", "color": "#B77B58"}, {"word": "3. The Occasion (Ceremony)", "cat": "Sacred Space", "role": "Fireside winter nights and rituals where tradition becomes visceral experience", "color": "#554052"}], "takeaway": "Oral tradition is an interactive living process requiring reciprocal discipline between storyteller and listener."}, {"title": "Step 2: Active Listening as a Moral Discipline", "desc": "LaPena emphasizes that one must 'listen with the whole body'\u2014ears, heart, and spirit.", "items": [{"word": "Reverence for Elders", "cat": "Cultural Humility", "role": "Recognizing that elderly people embody irreplaceable repositories of wisdom", "color": "#795D73"}, {"word": "Repetition & Memorization", "cat": "Oral Retention", "role": "Stories are heard countless times until their cadences live within the bloodstream", "color": "#B77B58"}, {"word": "Living the Values", "cat": "Action", "role": "Understanding a story means embodying its ecological and communal ethics daily", "color": "#554052"}], "takeaway": "Hearing is passive biology; listening is an active spiritual and cultural commitment to preserve heritage."}, {"title": "Step 3: The Danger of the Severed Chain", "desc": "When an elder passes without an apprentice, an entire library of ancient knowledge perishes forever.", "items": [{"word": "Modern Digital Distraction", "cat": "Alienating Factor", "role": "Youth drawn away by screens lose touch with grandparents and oral history", "color": "#817882"}, {"word": "The Fragile Chain of Memory", "cat": "Cultural Peril", "role": "Each generation is a single link; if one link snaps, millennia of wisdom vanish", "color": "#B77B58"}, {"word": "Urgent Renaissance", "cat": "Preservation", "role": "Documenting, reciting, and practicing traditions to pass the flame forward", "color": "#795D73"}], "takeaway": "LaPena urges students to sit with their elders, listen deeply, and become active guardians of living culture."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Oral Wisdom Chain in 'Sharing Tradition'"
      subtitle="Frank LaPena's Exposition on Native Elders, Active Listening & Cultural Transmission"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Triad of Oral Tradition", "The Elder-Youth Sacred Bond", "Living Knowledge vs Static Print"]}
      legend={[{"label": "Elder Custodian (Speaking)", "color": "#795D73"}, {"label": "Youth Apprentice (Listening)", "color": "#B77B58"}, {"label": "Living Cultural Memory", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Essay02LiveBeforeYouDieVisual (g11-eng-es-02)
// =============================================================================
export function Essay02LiveBeforeYouDieVisual() {
  const stepsData = [{"title": "Step 1: Connecting the Dots (Stanford Commencement)", "desc": "Dropping out of Reed College freed Jobs to drop in on calligraphy, which later birthed typography in the Mac.", "items": [{"word": "Dropping Out to Drop In", "cat": "Courageous Nonconformity", "role": "Followed curiosity instead of conventional degree curriculum", "color": "#795D73"}, {"word": "The Calligraphy Class", "cat": "Aesthetic Training", "role": "Learned serif, sans-serif, and variable letter spacing with no practical hope of utility", "color": "#B77B58"}, {"word": "The 10-Year Retroactive Link", "cat": "Connecting Dots Backwards", "role": "Designed the first computer with beautiful typography ten years later", "color": "#554052"}], "takeaway": "You cannot connect the dots looking forward; you can only connect them looking backward. Trust your instincts."}, {"title": "Step 2: Love and Loss (Getting Fired at Age 30)", "desc": "Publicly ousted from the company he co-founded, Jobs turned catastrophe into his most creative era.", "items": [{"word": "The Public Humiliation", "cat": "Devastating Loss", "role": "Fired from Apple at 30 after a boardroom clash with the CEO", "color": "#817882"}, {"word": "Lightness of Being a Beginner Again", "cat": "Liberation", "role": "Heavy burden of success replaced by the playful freedom of beginner's mind", "color": "#795D73"}, {"word": "Founding NeXT and Pixar", "cat": "Golden Era", "role": "Created Toy Story, revolutionary software, and returned to revitalize Apple", "color": "#B77B58"}], "takeaway": "Sometimes life hits you in the head with a brick. Don't lose faith. The only way to do great work is to love what you do."}, {"title": "Step 3: Death as the Supreme Change Agent", "desc": "Confronting a cancer diagnosis taught Jobs that remembering you are going to die is the ultimate decision filter.", "items": [{"word": "The Mirror Test", "cat": "Daily Discipline", "role": "'If today were the last day of my life, would I want to do what I am about to do today?'", "color": "#795D73"}, {"word": "Stripping Away False Ego", "cat": "Mortality Filter", "role": "All pride, fear of failure, and embarrassment fall away in the face of death", "color": "#B77B58"}, {"word": "'Stay Hungry, Stay Foolish'", "cat": "Final Valediction", "role": "Closing motto from The Whole Earth Catalog urging lifelong exploration", "color": "#554052"}], "takeaway": "Your time is limited; don't waste it living someone else's life. Have the courage to follow your heart and intuition."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Steve Jobs' Three Life Turning Points"
      subtitle="Connecting the Dots, Love & Loss, and Death as Life's Greatest Change Agent"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Connecting the Dots", "Love & Loss (Fired from Apple)", "Mortality: 'Stay Hungry, Stay Foolish'"]}
      legend={[{"label": "Serendipitous Dots", "color": "#795D73"}, {"label": "Resilience & Passion", "color": "#B77B58"}, {"label": "Clarity of Mortality", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Essay03WhatIRequireFromLifeVisual (g11-eng-es-03)
// =============================================================================
export function Essay03WhatIRequireFromLifeVisual() {
  const stepsData = [{"title": "Step 1: The Four Indispensable Human Needs", "desc": "Haldane strips away aristocratic luxury to identify the four pillars necessary for human happiness.", "items": [{"word": "1. Sound Physical Health", "cat": "Biological Basis", "role": "Free from preventable disease, malnutrition, and debilitating ailments", "color": "#795D73"}, {"word": "2. Work with Freedom", "cat": "Vocational Dignity", "role": "Meaningful labor that fulfills personal passion and serves society at decent wages", "color": "#B77B58"}, {"word": "3. Economic Security", "cat": "Freedom from Want", "role": "Protection against sudden unemployment, illness, starvation, and destitute old age", "color": "#554052"}, {"word": "4. Fraternal Comradeship", "cat": "Social Fellowship", "role": "Working alongside colleagues as equals without class or caste divisions", "color": "#817882"}], "takeaway": "Human happiness requires fulfilling bodily health, purposeful labor, financial security, and brotherly camaraderie."}, {"title": "Step 2: Democratic Governance as Essential Precondition", "desc": "None of the four requirements can survive under autocratic tyranny or predatory capitalism.", "items": [{"word": "Free Speech & Open Debate", "cat": "Liberty", "role": "Citizens must be permitted to criticize leadership without fear of police arrest", "color": "#795D73"}, {"word": "Universal Suffrage", "cat": "Sovereignty", "role": "Every worker possesses an equal vote in shaping national policy and wealth distribution", "color": "#B77B58"}, {"word": "Scientific Rationality", "cat": "Enlightenment", "role": "Decisions guided by empirical evidence rather than superstition or dogma", "color": "#554052"}], "takeaway": "Genuine human flourishing requires democratic institutions that empower working people."}, {"title": "Step 3: A Taste for Risk, Adventure, and Peace", "desc": "Haldane rejects boring stagnation; he craves creative exploration paired with universal brotherhood.", "items": [{"word": "Calculated Adventure", "cat": "Exploration", "role": "Willingness to explore deep scientific frontiers and challenging landscapes", "color": "#795D73"}, {"word": "International Peace", "cat": "Anti-Imperialism", "role": "A world where nations cooperate rather than waste lives in imperialistic conquests", "color": "#B77B58"}, {"word": "Equality for All", "cat": "Socialist Ideal", "role": "Demanding that the benefits he enjoys be made accessible to every man and woman on earth", "color": "#554052"}], "takeaway": "Haldane refuses to demand any privilege for himself that cannot be granted equally to all humanity."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Haldane's Quad-Requirement Pillar System"
      subtitle="J.B.S. Haldane's Democratic Socialist Framework for Authentic Human Flourishing"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Four Fundamental Desires", "Democratic Prerequisite", "Adventure, Peace & Equality"]}
      legend={[{"label": "Individual Well-being", "color": "#795D73"}, {"label": "Creative Agency & Labor", "color": "#B77B58"}, {"label": "Democratic Solidarity", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Essay04WhatIsPovertyVisual (g11-eng-es-04)
// =============================================================================
export function Essay04WhatIsPovertyVisual() {
  const stepsData = [{"title": "Step 1: The Sensory Assault of Extreme Poverty", "desc": "Parker assaults middle-class complacency by detailing the overwhelming sensory reality of deprivation.", "items": [{"word": "The Smell of Poverty", "cat": "Olfactory Assault", "role": "Sour clothes, unwashed bodies, rotting mattresses, and persistent cabbage odors", "color": "#795D73"}, {"word": "The Sound of Poverty", "cat": "Auditory Pain", "role": "The relentless crying of hungry children whose bellies gnaw from empty cornbread", "color": "#B77B58"}, {"word": "The Touch of Poverty", "cat": "Tactile Chill", "role": "Chapped hands scrubbed in freezing well-water without soap; drafty shattered windows", "color": "#554052"}], "takeaway": "Poverty is not a polite abstract statistic in an economic ledger; it is an agonizing, smelly physical reality."}, {"title": "Step 2: The Psychological Degradation & Bureaucracy", "desc": "The grinding loss of dignity when forced to beg indifferent case workers for assistance.", "items": [{"word": "Surrendering Privacy", "cat": "Humiliation", "role": "Explaining intimate family distress to skeptical bureaucrats behind counters", "color": "#795D73"}, {"word": "The Absence of Health Care", "cat": "Physical Torment", "role": "Ignoring chronic tooth decay and illnesses because a doctor's visit costs next week's food", "color": "#B77B58"}, {"word": "Erosion of Pride", "cat": "Spiritual Wear", "role": "Dressing children in mismatched ragged hand-me-downs that invite playground mockery", "color": "#554052"}], "takeaway": "The cruelty of poverty lies in stripping human beings of their privacy, self-respect, and moral agency."}, {"title": "Step 3: The Claustrophobic Cyclical Trap", "desc": "Exposing the cruel paradoxes that prevent the impoverished from escaping their condition.", "items": [{"word": "Cannot Afford Transportation", "cat": "Mobility Barrier", "role": "Cannot get to a job interview across town without car fare or a functioning vehicle", "color": "#795D73"}, {"word": "Cannot Afford Childcare", "cat": "Family Barrier", "role": "Leaving young children alone invites tragedy; paying for care exceeds minimum wage earnings", "color": "#B77B58"}, {"word": "The Direct Confrontation", "cat": "Moral Verdict", "role": "'Now can you look upon me with understanding, or will you turn away in disgust?'", "color": "#554052"}], "takeaway": "Parker dismantles the myth of lazy poverty, proving that structural barriers lock impoverished mothers in despair."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Sensory Reality Spiral of Economic Hardship"
      subtitle="Jo Goodwin Parker's Visceral Rhetoric: Beyond Dry Statistics to Human Dignity"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Sensory Indictment (Smell, Sight, Touch)", "The Humiliation Bureaucracy", "The Imprisoning Poverty Cycle"]}
      legend={[{"label": "Sensory Reality (Physical)", "color": "#795D73"}, {"label": "Psychological Humiliation", "color": "#B77B58"}, {"label": "Structural Trap", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Essay05ScientificResearchVisual (g11-eng-es-05)
// =============================================================================
export function Essay05ScientificResearchVisual() {
  const stepsData = [{"title": "Step 1: The Geneva Test-Ban Moratorium Deadlock", "desc": "At the height of the Cold War, the USA, USSR, and UK wanted a nuclear test ban, but politicians deadlocked.", "items": [{"word": "Threat of Nuclear Annihilation", "cat": "Existential Danger", "role": "Superpowers possessed enough warheads to obliterate all civilization multiple times", "color": "#817882"}, {"word": "The Verification Dilemma", "cat": "Diplomatic Impasse", "role": "How can nations verify that a rival is not secretly detonating underground warheads?", "color": "#554052"}, {"word": "Summoning the Scientists", "cat": "Scientific Turning Point", "role": "Diplomats turned to geophysicists in Geneva to provide technical detection methods", "color": "#795D73"}], "takeaway": "When political ideologies deadlock in suspicion, rigorous scientific method provides the sole objective common ground."}, {"title": "Step 2: Deciphering Seismic Waves (Earthquakes vs Explosions)", "desc": "Keilis-Borok and international peers mathematically distinguished natural tremors from underground blasts.", "items": [{"word": "Natural Earthquakes", "cat": "Tectonic Slip", "role": "Complex shear waves (S-waves) with gradual fault rupture patterns", "color": "#795D73"}, {"word": "Underground Nuclear Tests", "cat": "Symmetric Blast", "role": "Sharp, sudden primary pressure waves (P-waves) radiating symmetrically from a single point", "color": "#B77B58"}, {"word": "Universal Scientific Language", "cat": "Global Collaboration", "role": "Soviet and American physicists worked as comrades, sharing mathematical algorithms openly", "color": "#554052"}], "takeaway": "Mathematical seismology provided verifiable technical surveillance, allowing diplomats to draft binding treaties."}, {"title": "Step 3: Science as Humanity's Invaluable Shield", "desc": "Keilis-Borok reflects on why fundamental research is indispensable for the survival of the species.", "items": [{"word": "Shield Against Existential Threats", "cat": "Survival Function", "role": "Predicting earthquakes, pandemics, environmental degradation, and nuclear fallout", "color": "#795D73"}, {"word": "The Thrill of Discovery", "cat": "Intellectual Reward", "role": "Unraveling nature's deepest secrets provides joy and camaraderie unmatched by wealth", "color": "#B77B58"}, {"word": "Humankind's Token", "cat": "Philosophical Synthesis", "role": "Basic scientific inquiry remains our most reliable insurance policy for collective survival", "color": "#554052"}], "takeaway": "Basic scientific research is not an ivory-tower luxury; it is the ultimate foundation of human survival and peace."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Cold War Seismology & Nuclear Test Ban Detection"
      subtitle="V.I. Keilis-Borok's Memoir: How Basic Science Transcended Iron Curtain Politics"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Cold War Nuclear Deadlock", "Seismological Discrimination", "Science as Global Guardian"]}
      legend={[{"label": "Diplomatic Impasse", "color": "#817882"}, {"label": "Seismological Signal Analysis", "color": "#795D73"}, {"label": "International Peace Accord", "color": "#B77B58"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Play01TriflesVisual (g11-eng-pl-01)
// =============================================================================
export function Play01TriflesVisual() {
  const stepsData = [{"title": "Step 1: The Arrogance of Male Legal Authority", "desc": "County Attorney, Sheriff, and neighbor search the farmhouse for John Wright's murder, mocking women's concerns.", "items": [{"word": "Searching for Brutal Weapons", "cat": "Male Presumption", "role": "Men search barn and bedroom for ropes and physical violence, dismissing the kitchen", "color": "#817882"}, {"word": "Mocking 'Women's Trifles'", "cat": "Patriarchal Blindness", "role": "Deride Mrs. Wright's anxiety over bursting cherry preserve jars and quilt patterns", "color": "#554052"}, {"word": "Leaving Women in the Kitchen", "cat": "Forensic Irony", "role": "Leave Mrs. Hale and Mrs. Peters in the very room containing the crucial psychological motive", "color": "#795D73"}], "takeaway": "Glaspell demonstrates how patriarchal condescension blinds male investigators to subtle emotional reality."}, {"title": "Step 2: Piecing Together the Domestic Tapestry of Abuse", "desc": "Mrs. Hale and Mrs. Peters read the kitchen artifacts like a book: erratic stitching and a broken cage.", "items": [{"word": "The Burst Fruit Preserves", "cat": "Frozen Hardship", "role": "Cold winter cracked jars; mirrors how cold emotional neglect shattered Minnie's spirit", "color": "#795D73"}, {"word": "The Erratic Quilt Stitching", "cat": "Psychological Distress", "role": "Neat sewing suddenly turns wild and trembling, recording the exact moment of emotional terror", "color": "#B77B58"}, {"word": "The Broken Birdcage", "cat": "Violence Unveiled", "role": "Hinge pulled violently apart; someone tore the cage door open with cruel force", "color": "#554052"}], "takeaway": "The women reconstruct the murder motive entirely through meticulous reading of domestic artifacts."}, {"title": "Step 3: The Strangled Canary & The Compact of Mercy", "desc": "Discovering the dead canary wrapped in silk with its neck wrung by John Wright, the women conceal the evidence.", "items": [{"word": "The Dead Canary in Sewing Box", "cat": "Smoking Gun", "role": "John Wright strangled the singing bird\u2014the last joy in lonely, childless Minnie's life", "color": "#795D73"}, {"word": "Retributive Parallel", "cat": "The Motive", "role": "Minnie strangled her husband in bed with a rope, mirroring his strangulation of her bird", "color": "#B77B58"}, {"word": "Concealing the Box in the Pocket", "cat": "Feminist Rebellion", "role": "Mrs. Peters slips the box into her coat; the women acquit Minnie in their peer tribunal", "color": "#554052"}], "takeaway": "The women choose empathetic sisterhood and justice over a blind legal system that condones domestic tyranny."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Domestic Evidence Web in 'Trifles'"
      subtitle="Susan Glaspell's Feminist Forensic Masterpiece: Decoding Mrs. Wright's Silent Despair"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Male Blindness vs Female Observation", "The Domestic Evidence Trail", "The Dead Canary & Moral Rebellion"]}
      legend={[{"label": "Blind Male Authority", "color": "#817882"}, {"label": "Domestic Clues (Trifles)", "color": "#795D73"}, {"label": "Empathetic Solidarity", "color": "#B77B58"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Play02SunnyMorningVisual (g11-eng-pl-02)
// =============================================================================
export function Play02SunnyMorningVisual() {
  const stepsData = [{"title": "Step 1: Grumpy Encounter on the Madrid Bench", "desc": "An elderly Do\u00f1a Laura feeds breadcrumbs to pigeons; an irritable Don Gonzalo arrives complaining about occupied benches.", "items": [{"word": "Do\u00f1a Laura's Pigeon Feeding", "cat": "Serene Morning", "role": "Feeds three sparrows and pigeons under the sunny autumnal trees of Retiro Park", "color": "#795D73"}, {"word": "Don Gonzalo's Grumbling Entrance", "cat": "Comic Irritation", "role": "Complains about priests sitting on his favorite bench; scares away the birds", "color": "#B77B58"}, {"word": "The Pinch of Snuff Reconciliation", "cat": "Peace Offering", "role": "Gonzalo offers a pinch of snuff; simultaneous sneezes three times break the tension", "color": "#554052"}], "takeaway": "A pinch of snuff establishes a bridge of mutual amusement between two formerly quarrelsome octogenarians."}, {"title": "Step 2: Shocking Mutual Silent Recognition", "desc": "Quoting Spanish romantic poetry, they suddenly realize they are the fabled young lovers of Maricela from 50 years ago.", "items": [{"word": "Quoting Espronceda & Zorrilla", "cat": "Poetic Resonance", "role": "Reciting love poetry rekindles memories of their passionate youthful affair in Valencia", "color": "#795D73"}, {"word": "Laura's Inner Revelation", "cat": "Silent Realization", "role": "'Merciful heavens! It is he!'\u2014she recognizes her handsome horseman in this limping gouty elder", "color": "#795D73"}, {"word": "Gonzalo's Inner Revelation", "cat": "Silent Realization", "role": "'Good heavens! Can this be Laura?'\u2014he recognizes the fabled 'Silver Maiden' in this wrinkled lady", "color": "#B77B58"}], "takeaway": "Both realize the truth, but both tacitly agree to preserve their youthful, idealized romantic memories."}, {"title": "Step 3: The Elaborate Web of Romantic White Lies", "desc": "Instead of revealing themselves, each invents an exaggerated, tragic death for their younger self.", "items": [{"word": "Laura's Legend (Washed by Waves)", "cat": "Mythic Suicide", "role": "Claims the maiden sat weeping on sea rocks, carved his name, and was swept away by a wave", "color": "#795D73"}, {"word": "Gonzalo's Legend (Heroic Trench Death)", "cat": "Chivalric Demise", "role": "Claims the cavalier fled to Africa, fought in trenches, and died holding her flag to his chest", "color": "#B77B58"}, {"word": "The Parting Glance of Affection", "cat": "Tender Epilogue", "role": "They smile, promising to return to the bench tomorrow, picking up a violet dropped on the ground", "color": "#554052"}], "takeaway": "The Quinteros show that fond illusions and playful white lies can sustain love with delicate dignity."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Retiro Park Bench & Romantic Disguise Dynamics"
      subtitle="The Quintero Brothers' Gentle Comedy: Snuff, Pigeons & Mythical Romantic Deaths"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["Snuff & Grumpy Encounters", "Dual Recognition of Former Lovers", "The Fabricated Romantic Legends"]}
      legend={[{"label": "Do\u00f1a Laura (Silver Maiden)", "color": "#795D73"}, {"label": "Don Gonzalo (Gallant Cavalier)", "color": "#B77B58"}, {"label": "Shared Nostalgia / Snuff", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// Play03RefundVisual (g11-eng-pl-03)
// =============================================================================
export function Play03RefundVisual() {
  const stepsData = [{"title": "Step 1: Wasserkopf's Absurd Ultimatum", "desc": "Unemployed at 40, Wasserkopf storms into his former high school demanding all his tuition fees returned in cash.", "items": [{"word": "Leader's Advice", "cat": "Genesis of Demand", "role": "His friend Lederer joked: 'Go back and ask for your money back since you learned nothing'", "color": "#795D73"}, {"word": "The Outrageous Claim", "cat": "Education Critique", "role": "Argues that 18 years of schooling yielded zero marketable skills or job security", "color": "#B77B58"}, {"word": "Demanding Immediate Cash", "cat": "Audacious Challenge", "role": "Threatens legal exposure and scandal unless Principal writes a check on the spot", "color": "#554052"}], "takeaway": "Karinthy satirizes the failure of rote institutional schooling to prepare graduates for real economic survival."}, {"title": "Step 2: The Faculty Conspiracy to Pass Him at All Costs", "desc": "The Mathematics Master devises a brilliant plot: examine Wasserkopf orally and declare every insult a genius answer.", "items": [{"word": "The Academic Reputation Crisis", "cat": "Institutional Panic", "role": "If he fails and gets a refund, hundreds of disgruntled alumni will demand refunds too", "color": "#795D73"}, {"word": "History Master's Twist", "cat": "Absurd Rationalization", "role": "Wasserkopf answers: 'How long did the 30 Years War last? Exactly 7 meters!' -> Master declares it a modern Einstein relativity answer!", "color": "#B77B58"}, {"word": "Physics & Geography Trickery", "cat": "Pedagogical Gymnastics", "role": "His vulgar abuses are praised as revolutionary insights into optics and linguistics", "color": "#554052"}], "takeaway": "Institutions will twist logic, ethics, and truth inside out to protect their financial reputation."}, {"title": "Step 3: The Mathematics Master's Checkmate Trap", "desc": "The Maths Master poses an impossible trick question: a simple arithmetic query followed by a trap.", "items": [{"word": "Question 1 (The Easy Bait)", "cat": "Calculated Trap", "role": "Maths master asks a simple question; Wasserkopf deliberately answers wrong; Master agrees: 'You failed!'", "color": "#795D73"}, {"word": "Wasserkopf's Premature Triumph", "cat": "Hubris", "role": "Wasserkopf gloats: 'Aha! I failed! Now refund my tuition down to the last penny!'", "color": "#B77B58"}, {"word": "Question 2 (The Master Stroke)", "cat": "Checkmate", "role": "Master asks him to calculate the exact refund down to the farthing. Wasserkopf calculates it flawlessly! Master cries: 'GENIUS! Passed with distinction!' and kicks him out!", "color": "#554052"}], "takeaway": "Karinthy's brilliant climax proves that clever institutional cunning outmaneuvers vulgar impudence every time."}];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying, stepsData.length]);

  const active = stepsData[currentStep];

  return (
    <Grade11VisualContainer
      title="Satirical Examination Duel in 'Refund'"
      subtitle="Fritz Karinthy's Absurd Satire: Wasserkopf vs. The Corrupt Academic Faculty"
      currentStep={currentStep}
      totalSteps={stepsData.length}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying(!isPlaying)}
      onPrevStep={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
      onNextStep={() => setCurrentStep((prev) => Math.min(stepsData.length - 1, prev + 1))}
      onReset={() => { setCurrentStep(0); setIsPlaying(false); }}
      onSelectStep={(s) => { setCurrentStep(s); setIsPlaying(false); }}
      stepLabels={["The Tuition Refund Demand", "The Faculty Conspiracy", "The Mathematical Trap"]}
      legend={[{"label": "Wasserkopf (Insolence/Greed)", "color": "#795D73"}, {"label": "Mathematics Master (Cunning)", "color": "#B77B58"}, {"label": "Academic Farce", "color": "#554052"}]}
    >
      <div className="space-y-4">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDE4] pb-2">
          <span className="text-sm font-bold text-[#554052]">{active.title}</span>
          <span className="text-xs font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
            Phase {currentStep + 1} of {stepsData.length}
          </span>
        </div>

        <p className="text-xs text-[#625A62] leading-relaxed sm:text-sm">
          {active.desc}
        </p>

        {/* Visual Item Cards / Diagrams */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {active.items.map((item: any, idx: number) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6DDE4] bg-white p-3 shadow-2xs transition-all hover:border-[#C7ACBE]"
              style={{ borderLeftWidth: '4px', borderLeftColor: item.color }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-[#302A30]">{item.word}</span>
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: '#F2ECF1', color: item.color }}
                >
                  {item.cat}
                </span>
              </div>
              <p className="text-xs text-[#625A62] leading-snug">{item.role}</p>
            </div>
          ))}
        </div>

        {/* Pedagogical Key Takeaway */}
        <div className="rounded-xl border border-[#E6DDE4] bg-[#F7F0E8]/70 p-3.5 flex items-start gap-2.5 mt-2">
          <Lightbulb className="w-4 h-4 text-[#B77B58] shrink-0 mt-0.5" />
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B77B58] block">
              Core Pedagogical Takeaway
            </span>
            <p className="text-xs text-[#554052] font-medium leading-relaxed mt-0.5">
              {active.takeaway}
            </p>
          </div>
        </div>
      </div>
    </Grade11VisualContainer>
  );
}

// =============================================================================
// MAIN GRADE 11 LESSON VISUAL DISPATCHER
// =============================================================================
export function Grade11EnglishLessonVisual({ chapterId }: { chapterId: string }) {
  switch (chapterId) {
    // Section I: Language Development (Units 1-20)
    case 'g11-eng-u01-l01': return <Unit01EducationHumanityVisual />;
    case 'g11-eng-u02-l01': return <Unit02CommunicationFreewritingVisual />;
    case 'g11-eng-u03-l01': return <Unit03MediaSocietyVisual />;
    case 'g11-eng-u04-l01': return <Unit04HistoryCultureVisual />;
    case 'g11-eng-u05-l01': return <Unit05LifeLoveVisual />;
    case 'g11-eng-u06-l01': return <Unit06HealthExerciseVisual />;
    case 'g11-eng-u07-l01': return <Unit07EcologyDevelopmentVisual />;
    case 'g11-eng-u08-l01': return <Unit08HumourSatireVisual />;
    case 'g11-eng-u09-l01': return <Unit09DemocracyHumanRightsVisual />;
    case 'g11-eng-u10-l01': return <Unit10HomeLifeFamilyVisual />;
    case 'g11-eng-u11-l01': return <Unit11ArtsCreationsVisual />;
    case 'g11-eng-u12-l01': return <Unit12FantasyVisual />;
    case 'g11-eng-u13-l01': return <Unit13CareerEntrepreneurshipVisual />;
    case 'g11-eng-u14-l01': return <Unit14PowerPoliticsVisual />;
    case 'g11-eng-u15-l01': return <Unit15WarPeaceVisual />;
    case 'g11-eng-u16-l01': return <Unit16CriticalThinkingVisual />;
    case 'g11-eng-u17-l01': return <Unit17GlobalisationDiasporaVisual />;
    case 'g11-eng-u18-l01': return <Unit18ImmigrationIdentityVisual />;
    case 'g11-eng-u19-l01': return <Unit19TravelTourismVisual />;
    case 'g11-eng-u20-l01': return <Unit20ScienceTechnologyVisual />;

    // Section II: Literature - Short Stories (1-7)
    case 'g11-eng-ss-01': return <Story01SelfishGiantVisual />;
    case 'g11-eng-ss-02': return <Story02OvalPortraitVisual />;
    case 'g11-eng-ss-03': return <Story03GodSeesTruthVisual />;
    case 'g11-eng-ss-04': return <Story04TheWishVisual />;
    case 'g11-eng-ss-05': return <Story05CivilPeaceVisual />;
    case 'g11-eng-ss-06': return <Story06TwoLittleSoldiersVisual />;
    case 'g11-eng-ss-07': return <Story07AstrologersDayVisual />;

    // Section II: Literature - Poems (1-5)
    case 'g11-eng-pm-01': return <Poem01CoronaSaysVisual />;
    case 'g11-eng-pm-02': return <Poem02RedRedRoseVisual />;
    case 'g11-eng-pm-03': return <Poem03AllWorldsStageVisual />;
    case 'g11-eng-pm-04': return <Poem04WhoAreYouLittleIVisual />;
    case 'g11-eng-pm-05': return <Poem05GiftInWartimeVisual />;

    // Section II: Literature - Essays (1-5)
    case 'g11-eng-es-01': return <Essay01SharingTraditionVisual />;
    case 'g11-eng-es-02': return <Essay02LiveBeforeYouDieVisual />;
    case 'g11-eng-es-03': return <Essay03WhatIRequireFromLifeVisual />;
    case 'g11-eng-es-04': return <Essay04WhatIsPovertyVisual />;
    case 'g11-eng-es-05': return <Essay05ScientificResearchVisual />;

    // Section II: Literature - One-Act Plays (1-3)
    case 'g11-eng-pl-01': return <Play01TriflesVisual />;
    case 'g11-eng-pl-02': return <Play02SunnyMorningVisual />;
    case 'g11-eng-pl-03': return <Play03RefundVisual />;

    default:
      return null;
  }
}
