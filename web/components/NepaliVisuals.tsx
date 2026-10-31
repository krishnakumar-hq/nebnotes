'use client';

import React, { useState, useEffect } from 'react';
import {
  Play,
  MapPin,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Compass,
  Heart,
  Sparkles,
  Mountain,
  Sun,
  Shield,
  FileText,
  Clock,
  Layers,
  CheckCircle2,
  Activity,
  Award,
} from 'lucide-react';

// =============================================================================
// SHARED COLOR TOKENS FOR NEPALI VISUAL SYSTEM
// =============================================================================
const PALETTE = {
  bgWarm: '#FFFCF8',
  bgSurface: '#FFFFFF',
  warmCream: '#FFF6EA',
  softRose: '#FFF0F1',
  crimsonPrimary: '#B42332',
  crimsonDeep: '#891C2B',
  saffronAccent: '#D69A35',
  textMain: '#29252A',
  textSecondary: '#625A5D',
  border: '#E9DDDF',
  borderLight: '#F3EAEA',
  highlight: '#F9E7E9',
};

// =============================================================================
// LESSON 1: VEER PURKHA (वीर पुर्खा — कविता)
// Animation: Greater Nepal March & Fortress Exploration
// =============================================================================
export function VeerPurkhaVisual() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  const STOPS = [
    {
      title: 'काठमाडौँ / गोर्खा',
      label: 'अभियानको प्रारम्भ',
      desc: 'पृथ्वीनारायण शाहद्वारा थालिएको राष्ट्रिय एकीकरण अभियानको मूल केन्द्र ।',
      coords: { x: 340, y: 150 },
    },
    {
      title: 'पूर्व : टिस्टा नदी',
      label: 'पूर्वी सीमा',
      desc: '“पूर्व टिस्टा तिमीलाई सम्झी अझै रुन्छ होला” — दार्जिलिङ-सिक्किम पारि टिस्टासम्म नेपाली वीरताको फैलावट ।',
      coords: { x: 540, y: 180 },
    },
    {
      title: 'पश्चिम : काँगडा र रावी',
      label: 'पश्चिमी सिमाना',
      desc: '“पश्चिम गङ्गा र रावीको तीर तिम्रै गीत गाउँछ होला” — अमरसिंह थापा र गोर्खाली सेनाको अदम्य शौर्य ।',
      coords: { x: 120, y: 110 },
    },
    {
      title: 'नालापानी (कलङ्गा किल्ला)',
      label: 'ऐतिहासिक रणभूमि',
      desc: '“काँगडा र कलङ्गाको ढुङ्गा माटो बोल्छ होला” — बलभद्र कुँवरको नेतृत्वमा बेलायती फौजविरुद्ध अचम्मको प्रतिरोध ।',
      coords: { x: 190, y: 125 },
    },
    {
      title: 'उत्तर : डिगर्चा (तिब्बत)',
      label: 'हिमालयपार वीरता',
      desc: '“डिगर्चामा डोब तिम्रो चिसो हिउँभित्र होला” — हिमाल नाघेर तिब्बतसम्म पुगेको पुर्खाको स्वाभिमानी पदचाप ।',
      coords: { x: 380, y: 65 },
    },
    {
      title: 'वेत्रावती किनार',
      label: 'कूटनीतिक सन्तुलन',
      desc: '“वेत्रावतीको किनारले पौरख तिम्रो पोख्छ होला” — युद्ध र मितेरी सम्बन्धको ऐतिहासिक स्थल ।',
      coords: { x: 310, y: 135 },
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % STOPS.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isPlaying, STOPS.length]);

  const active = STOPS[currentStep];

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 shadow-xs transition-all">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DDDF] pb-3.5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-2.5 py-0.5 text-xs font-bold text-[#B42332]">
            <Compass className="h-3.5 w-3.5" />
            <span>ऐतिहासिक मानचित्र तथा रणभूमि पदचाप</span>
          </span>
          <h3 className="mt-1 text-base sm:text-lg font-bold text-[#29252A]">
            विशाल नेपाल एकीकरण तथा वीर पुर्खाको सीमा यात्रा
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E9DDDF] bg-white px-2.5 py-1 text-xs font-semibold text-[#29252A] hover:bg-[#FFF6EA]"
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-[#B42332]" /> : <Play className="h-3.5 w-3.5 text-emerald-600" />}
            <span>{isPlaying ? 'रोक्नुहोस्' : 'चलाउनुहोस्'}</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(0)}
            className="rounded-lg border border-[#E9DDDF] bg-white p-1 text-[#625A5D] hover:bg-[#FFF6EA]"
            title="पुनः सुरु गर्नुहोस्"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Map SVG Graphic */}
      <div className="relative mt-4 overflow-hidden rounded-xl border border-[#E9DDDF] bg-[#FFFBF5]">
        <svg viewBox="0 0 640 240" className="w-full h-auto max-h-[260px]" aria-label="Greater Nepal Map">
          <defs>
            <linearGradient id="nepalTerritoryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2D6" />
              <stop offset="100%" stopColor="#FFE0E4" />
            </linearGradient>
            <radialGradient id="fortressGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B42332" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#B42332" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Himalayan range backdrop lines */}
          <path d="M40 80 Q 140 30 240 70 T 440 40 T 600 70" fill="none" stroke="#E6D3B8" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M80 100 Q 180 55 280 90 T 480 60 T 620 90" fill="none" stroke="#ECDDC7" strokeWidth="1.5" />

          {/* Greater Nepal territory contour */}
          <path
            d="M 100 110 C 130 95, 200 110, 260 120 C 330 110, 420 130, 490 150 C 530 160, 560 180, 550 190 C 500 195, 420 180, 360 175 C 300 170, 220 165, 150 150 C 110 140, 90 125, 100 110 Z"
            fill="url(#nepalTerritoryGrad)"
            stroke="#D69A35"
            strokeWidth="2"
          />

          {/* Connection march lines */}
          <polyline
            points="340,150 540,180 340,150 190,125 120,110 190,125 310,135 380,65"
            fill="none"
            stroke="#B42332"
            strokeWidth="1.8"
            strokeDasharray="4 3"
            strokeOpacity="0.45"
          />

          {/* Stop markers */}
          {STOPS.map((stop, idx) => {
            const isCurrent = idx === currentStep;
            return (
              <g
                key={stop.title}
                transform={`translate(${stop.coords.x}, ${stop.coords.y})`}
                className="cursor-pointer transition-all duration-300"
                onClick={() => {
                  setCurrentStep(idx);
                  setIsPlaying(false);
                }}
              >
                {isCurrent && <circle r="18" fill="url(#fortressGlow)" className="animate-ping" />}
                <circle
                  r={isCurrent ? '8' : '5'}
                  fill={isCurrent ? '#B42332' : '#891C2B'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  y={stop.coords.y < 90 ? -12 : 18}
                  textAnchor="middle"
                  fontSize={isCurrent ? '11' : '9.5'}
                  fontWeight={isCurrent ? 'bold' : 'normal'}
                  fill={isCurrent ? '#891C2B' : '#625A5D'}
                  className="font-nepali select-none"
                >
                  {stop.title}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Live step description card */}
        <div className="border-t border-[#E9DDDF] bg-white p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#B42332] uppercase tracking-wider font-nepali">
              चरण {currentStep + 1} / {STOPS.length} : {active.label}
            </span>
            <span className="text-xs text-[#81777A]">स्थान: {active.title}</span>
          </div>
          <p className="mt-1 text-sm font-medium text-[#29252A] font-nepali leading-relaxed">
            {active.desc}
          </p>
        </div>
      </div>

      {/* Step Navigation Dots */}
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {STOPS.map((s, idx) => (
          <button
            key={s.title}
            onClick={() => {
              setCurrentStep(idx);
              setIsPlaying(false);
            }}
            className={`h-2 rounded-full transition-all ${
              idx === currentStep ? 'w-6 bg-[#B42332]' : 'w-2 bg-[#E9DDDF] hover:bg-[#D69A35]'
            }`}
            title={s.title}
            aria-label={`Go to step ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// LESSON 2: GAUN KO MAYA (गाउँको माया — कथा)
// Animation: Agrarian Social Transformation & Unity
// =============================================================================
export function GaunKoMayaVisual() {
  const [stage, setStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const STAGES = [
    {
      title: 'सामन्ती शोषण र गरिबी',
      desc: 'तराईको गाउँमा किसानहरूले दिनरात पसिना बगाए पनि उब्जनी जमिन्दारको भकारीमा जान्थ्यो । विपन्नता र ऋणले गाउँ जकडिएको थियो ।',
      color: '#B42332',
    },
    {
      title: 'वर्गीय चेतनाको जागरण',
      desc: 'पढेलेखेका युवा र सचेत किसानहरूबीच आफ्ना अधिकार, श्रमको मूल्य र अन्यायविरुद्ध सचेतना फैलन थाल्यो ।',
      color: '#D69A35',
    },
    {
      title: 'सामूहिक एकता र श्रम',
      desc: 'किसानहरू मिलेर सामूहिक खेती, कुलो-पैनी मर्मत र एकअर्काको सुखदुःखमा साथ दिन थाले । शोषणको जालो कमजोर बन्यो ।',
      color: '#2563EB',
    },
    {
      title: 'गाउँको पुनर्जीवन र आत्मीयता',
      desc: '“गाउँको माया” मा श्रमजीवी वर्गको स्वाभिमान, सामाजिक सौहार्द र स्वावलम्बी गाउँको नयाँ बिहानी उदायो ।',
      color: '#16A34A',
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setStage((prev) => (prev + 1) % STAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying, STAGES.length]);

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DDDF] pb-3.5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6EA] px-2.5 py-0.5 text-xs font-bold text-[#D69A35]">
            <Heart className="h-3.5 w-3.5 text-[#B42332]" />
            <span>ग्रामीण परिवेश तथा वर्गीय रूपान्तरण</span>
          </span>
          <h3 className="mt-1 text-base sm:text-lg font-bold text-[#29252A]">
            तराईको कृषि जीवन र सामाजिक चेतनाको विकास
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="inline-flex items-center gap-1 rounded-lg border border-[#E9DDDF] bg-white px-2.5 py-1 text-xs font-semibold text-[#29252A] hover:bg-[#FFF6EA]"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5 text-[#B42332]" /> : <Play className="h-3.5 w-3.5 text-emerald-600" />}
          <span>{isPlaying ? 'रोक्नुहोस्' : 'चलाउनुहोस्'}</span>
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
        {STAGES.map((s, idx) => {
          const isActive = idx === stage;
          return (
            <div
              key={s.title}
              onClick={() => {
                setStage(idx);
                setIsPlaying(false);
              }}
              className={`cursor-pointer rounded-xl border p-3 transition-all ${
                isActive
                  ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs ring-1 ring-[#B42332]/30'
                  : 'border-[#E9DDDF] bg-white hover:border-[#D69A35]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#891C2B] font-nepali">चरण {idx + 1}</span>
                {isActive && <span className="h-2 w-2 rounded-full bg-[#B42332] animate-pulse" />}
              </div>
              <h4 className="mt-1 text-xs font-bold text-[#29252A] font-nepali">{s.title}</h4>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-[#E9DDDF] bg-white p-4">
        <h4 className="text-sm font-bold text-[#B42332] font-nepali">
          {STAGES[stage].title} :
        </h4>
        <p className="mt-1 text-sm text-[#29252A] font-nepali leading-relaxed">
          {STAGES[stage].desc}
        </p>
      </div>
    </div>
  );
}

// =============================================================================
// LESSON 3: SANSKRITIKO NAYA YATRA (संस्कृतिको नयाँ यात्रा — निबन्ध)
// Animation: Progressive Cultural Journey
// =============================================================================
export function SanskritiVisual() {
  const [step, setStep] = useState(0);

  const PILLARS = [
    { title: 'रूढिवादी संस्कारको खण्डन', desc: 'अन्धविश्वास, बोक्सी प्रथा र दाइजो जस्ता अमानवीय कुरीतिहरूको अन्त्य ।' },
    { title: 'लैङ्गिक समानताको स्थापना', desc: 'महिला र पुरुषबीच विभेदरहित सामाजिक, आर्थिक र सांस्कृतिक अधिकार ।' },
    { title: 'जातीय विभेदमुक्त समाज', desc: 'छुवाछूतको पूर्ण उन्मूलन र सम्पूर्ण मानव समुदायको साझा मर्यादा ।' },
    { title: 'वैज्ञानिक र गतिशील संस्कृति', desc: 'परम्पराका असल पक्षको संरक्षण गर्दै नयाँ युग सुहाउँदो संस्कृतिको रचना ।' },
  ];

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#D69A35]" />
          <h3 className="text-base font-bold text-[#29252A]">संस्कृतिको नयाँ यात्राका ४ स्तम्भहरू</h3>
        </div>
        <span className="text-xs font-semibold text-[#891C2B]">प्रा. डा. सुधा त्रिपाठी</span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PILLARS.map((p, idx) => (
          <div
            key={p.title}
            onClick={() => setStep(idx)}
            className={`cursor-pointer rounded-xl border p-4 transition-all ${
              step === idx
                ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs'
                : 'border-[#E9DDDF] bg-white hover:bg-[#FFFBF5]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#B42332] text-xs font-bold text-white">
                {idx + 1}
              </span>
              <h4 className="text-sm font-bold text-[#29252A] font-nepali">{p.title}</h4>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-[#625A5D] font-nepali leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// LESSON 4: YOGMAYA (योगमाया — जीवनी)
// Animation: Historical Reform & Jal Samadhi Timeline
// =============================================================================
export function YogmayaVisual() {
  const [currentEvent, setCurrentEvent] = useState(0);

  const TIMELINE = [
    { year: 'वि.सं. १९२४', title: 'जन्म र बाल्यकाल', desc: 'भोजपुरको मझुवाबेंसी (सिमले) मा जन्म; बालविवाह र अल्पायुमै वैधव्यको बज्रपात ।' },
    { year: 'वि.सं. १९६० को दशक', title: 'तपस्या र समाज सुधार', desc: 'अरुण नदी किनारमा कठोर साधना; सामाजिक विकृति, छुवाछूत र सती प्रथाविरुद्ध विगुल ।' },
    { year: 'वि.सं. १९९३', title: 'धर्मराज्यको माग', desc: 'राणा प्रधानमन्त्री जुद्धशमशेरसँग सत्य, धर्म र न्यायपूर्ण राज्यको लिखित माग ।' },
    { year: 'वि.सं. १९९८ असार', title: 'ऐतिहासिक जलसमाधि', desc: 'माग पूरा नभएपछि ६८ जना अनुयायीसहित अरुण नदीमा ऐतिहासिक जलसमाधि लिएर विद्रोह ।' },
  ];

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-3">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-[#B42332]" />
          <h3 className="text-base font-bold text-[#29252A]">क्रान्तिकारी योगमायाको ऐतिहासिक जीवनरेखा</h3>
        </div>
        <span className="text-xs text-[#D69A35] font-bold">१९२४ — १९९८ वि.सं.</span>
      </div>

      <div className="mt-4 relative pl-6 border-l-2 border-[#B42332]/40 space-y-4">
        {TIMELINE.map((item, idx) => {
          const isSelected = idx === currentEvent;
          return (
            <div
              key={item.year}
              onClick={() => setCurrentEvent(idx)}
              className={`cursor-pointer rounded-xl p-3 border transition-all ${
                isSelected
                  ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs'
                  : 'border-[#E9DDDF] bg-white hover:bg-[#FFFBF5]'
              }`}
            >
              <span className="text-xs font-bold text-[#B42332]">{item.year}</span>
              <h4 className="text-sm font-bold text-[#29252A] font-nepali">{item.title}</h4>
              <p className="mt-1 text-xs sm:text-sm text-[#625A5D] font-nepali leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// =============================================================================
// LESSON 5: SATHILAI CHITHI (साथीलाई चिठी — पत्र लेखन)
// Animation: Anatomy of 6 Parts of Letter Writing
// =============================================================================
export function SathilaiChithiVisual() {
  const [activePart, setActivePart] = useState(0);

  const PARTS = [
    { num: '१', name: 'स्थान र मिति', sample: 'काठमाडौँ, नेपाल\nमिति: २०८१/०७/१५', tip: 'पत्रको माथिल्लो दायाँ भागमा प्रेषक रहेको स्थान र पत्र लेखिएको मिति लेखिन्छ ।' },
    { num: '२', name: 'सम्बोधन', sample: 'प्यारो साथी सुरेश,\nसप्रेम नमस्कार ।', tip: 'नाता र सम्बन्धअनुसार आदरार्थी शब्दको प्रयोग (जस्तै: पूज्य बुबा, आदरणीय दाजु, प्रिय भाइ) ।' },
    { num: '३', name: 'कुशलता र शिष्टाचार', sample: 'यहाँ म सञ्चै छु र त्यहाँ तपाईंको पनि कुशलताको कामना गर्दछु ।', tip: 'पत्रको सुरुमा औपचारिक शिष्टाचार र हालखबर सोध्ने काम गरिन्छ ।' },
    { num: '४', name: 'मूल विषयवस्तु', sample: 'वैदेशिक रोजगारीका दुःख र आफ्नै देशमा पसिना बगाउने अठोट...', tip: 'पत्र लेख्नुको मुख्य उद्देश्य, भावना र सन्देश यस अनुच्छेदमा विस्तार गरिन्छ ।' },
    { num: '५', name: 'समापन / टुङ्ग्याउनी', sample: 'घरका सबैलाई मेरो यथायोग्य सम्झना सुनाइदिनू । बाँकी भेटमा...', tip: 'आत्मीय सद्भाव प्रकट गर्दै पत्रको स्वाभाविक अन्त्य गरिन्छ ।' },
    { num: '६', name: 'पत्र लेखकको नाम र हस्ताक्षर', sample: 'तिम्रो अभिन्न मित्र,\nमनोज शर्मा', tip: 'पत्रको पुछारमा दायाँतर्फ आफ्नो नाम र सम्बन्ध उल्लेख गरिन्छ ।' },
  ];

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#B42332]" />
          <h3 className="text-base font-bold text-[#29252A]">व्यक्तिगत चिठीका ६ आधारभूत अङ्गहरू</h3>
        </div>
        <span className="text-xs text-[#81777A]">मानक पत्र ढाँचा</span>
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
        {PARTS.map((p, idx) => (
          <button
            key={p.name}
            type="button"
            onClick={() => setActivePart(idx)}
            className={`rounded-xl border p-2.5 text-left transition-all ${
              activePart === idx
                ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs font-bold'
                : 'border-[#E9DDDF] bg-white hover:bg-[#FFF6EA]'
            }`}
          >
            <span className="text-xs text-[#B42332] block font-nepali">अङ्ग {p.num}</span>
            <span className="text-xs text-[#29252A] font-nepali">{p.name}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-[#E9DDDF] bg-white p-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-[#B42332] font-nepali">
            अङ्ग {PARTS[activePart].num}: {PARTS[activePart].name}
          </h4>
          <span className="text-xs text-[#81777A]">नमुना ढाँचा</span>
        </div>
        <pre className="mt-2 rounded-lg bg-[#FFF9EB] p-3 text-xs font-nepali text-[#29252A] border border-[#FFE8A3] whitespace-pre-wrap">
          {PARTS[activePart].sample}
        </pre>
        <p className="mt-2 text-xs text-[#625A5D] font-nepali">
          💡 <strong>नियम:</strong> {PARTS[activePart].tip}
        </p>
      </div>
    </div>
  );
}

// =============================================================================
// LESSON 6: TYO FERI FARKALA ? (त्यो फेरि फर्कला ? — कथा)
// Animation: Psychological Stream of Consciousness
// =============================================================================
export function TyoFeriFarkalaVisual() {
  const [activeCycle, setActiveCycle] = useState(0);

  const PHASES = [
    { title: 'अपरिचित यात्रीको आगमन', desc: 'रेल स्टेशनको प्रतीक्षालयमा एउटा अपरिचित युवकको क्षणिक तर गहिरो उपस्थिति ।' },
    { title: 'अवचेतन प्रेम र आकर्षण', desc: 'कुनै संवाद नभए पनि आँखाको भाषा र मौन भावनाले अन्तर्मनमा सिर्जना गरेको कम्पन ।' },
    { title: 'यात्रीको प्रस्थान र शून्यता', desc: 'रेलको सिट्टीसँगै यात्री ओझेल पर्नु र युवतीको जीवनमा अनन्त शून्यता छाउनु ।' },
    { title: 'जीवनभरको मौन प्रतीक्षा', desc: 'वर्षौँ बिते पनि “त्यो फेरि फर्कला ?” भन्ने एकतर्फी अतृप्त आशामा जीवन बित्नु ।' },
  ];

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#B42332]" />
          <h3 className="text-base font-bold text-[#29252A]">भवानी भिक्षुको मनोवैज्ञानिक कथा प्रवाह</h3>
        </div>
        <span className="text-xs text-[#81777A]">मनोवैज्ञानिक यथार्थवाद</span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
        {PHASES.map((p, idx) => (
          <div
            key={p.title}
            onClick={() => setActiveCycle(idx)}
            className={`cursor-pointer rounded-xl border p-3 transition-all ${
              activeCycle === idx
                ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs'
                : 'border-[#E9DDDF] bg-white hover:bg-[#FFFBF5]'
            }`}
          >
            <span className="text-xs font-bold text-[#891C2B]">तह {idx + 1}</span>
            <h4 className="mt-1 text-xs font-bold text-[#29252A] font-nepali">{p.title}</h4>
            <p className="mt-1 text-xs text-[#625A5D] font-nepali line-clamp-3">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// LESSON 7: PARYAPARYATAN (पर्यापर्यटनका सम्भावना र आयाम — निबन्ध)
// Animation: 5-Storey Himalayan Biosphere Model (पाँचतले घर)
// =============================================================================
export function ParyaparyatanVisual() {
  const [level, setLevel] = useState(2);

  const STOREYS = [
    { name: 'पाँचौँ तला: हिमालपार क्षेत्र (Trans-Himalaya)', alt: '४००० मिटरभन्दा माथि', features: 'मुस्ताङ, मनाङ, चिसो मरुभूमि, हिमाली संस्कृति र दुर्लभ जैविक विविधता ।' },
    { name: 'चौथो तला: उच्च हिमाली क्षेत्र (Alpine Zone)', alt: '३००० — ५००० मिटर', features: 'सगरमाथा, अन्नपूर्ण, हिमनदी, याक, कस्तुरी र साहसिक पर्वतारोहण ।' },
    { name: 'तेस्रो तला: मध्यपहाडी क्षेत्र (Mid-Hills)', alt: '१००० — ३००० मिटर', features: 'काठमाडौँ/पोखरा उपत्यका, गुराँसको वन, पदयात्रा र ग्रामीण सामुदायिक होमस्टे ।' },
    { name: 'दोस्रो तला: महाभारत पर्वत शृङ्खला', alt: '५०० — १५०० मिटर', features: 'शीतोष्ण हावापानी, नागबेली नदीहरू र जलपर्यटन (र्‍याफ्टिङ) ।' },
    { name: 'पहिलो तला: चुरे तथा तराई (Terai & Siwaliks)', alt: '६० — ५०० मिटर', features: 'चितवन/बर्दिया राष्ट्रिय निकुञ्ज, एकसिङ्गे गैँडा, पाटेबाघ र उष्ण जङ्गल सफारी ।' },
  ];

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-3">
        <div className="flex items-center gap-2">
          <Mountain className="h-4 w-4 text-emerald-700" />
          <h3 className="text-base font-bold text-[#29252A]">नेपाल: प्रकृतिको पाँचतले घर (डा. तीर्थबहादुर श्रेष्ठ)</h3>
        </div>
        <span className="text-xs text-emerald-800 font-bold">जैविक विविधता</span>
      </div>

      <div className="mt-4 space-y-2">
        {STOREYS.map((s, idx) => {
          const isSelected = level === idx;
          return (
            <div
              key={s.name}
              onClick={() => setLevel(idx)}
              className={`cursor-pointer rounded-xl border p-3 transition-all ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50 shadow-xs ring-1 ring-emerald-500/30'
                  : 'border-[#E9DDDF] bg-white hover:bg-[#FFF6EA]'
              }`}
            >
              <div className="flex items-center justify-between">
                <h4 className="text-xs sm:text-sm font-bold text-[#29252A] font-nepali">{s.name}</h4>
                <span className="text-xs text-emerald-800 font-semibold">{s.alt}</span>
              </div>
              <p className="mt-1 text-xs text-[#625A5D] font-nepali">{s.features}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// =============================================================================
// LESSON 8: LAU AAYO TAJA KHABAR (लौ आयो ताजा खबर — लघुनाटक)
// Animation: Anti-Drug Social Awakening Progression
// =============================================================================
export function LauAayoTajaKhabarVisual() {
  const [scene, setScene] = useState(0);

  const SCENES = [
    { title: 'दृश्य १: कुलतको जालो', desc: 'साथीभाइको गलत संगत र अभिभावकको बेवास्ताका कारण युवाहरू लागुऔषधको दुर्व्यसनमा फस्नु ।' },
    { title: 'दृश्य २: पारिवारिक संकट', desc: 'चोरी, मानसिक विचलन र परिवारमा अशान्ति फैलिनु; भविष्य अन्धकार बन्दै जानु ।' },
    { title: 'दृश्य ३: ताजा खबरको उद्घोष', desc: 'सचेत नागरिक र युवाहरूले सडक नाटक र प्रभातफेरीमार्फत दुर्व्यसनविरुद्ध सचेतना फैलाउनु ।' },
    { title: 'दृश्य ४: सामूहिक अभियान र पुनर्जीवन', desc: 'उपचार, पुनर्स्थापना केन्द्र र समाजको मायाले युवाहरू सामान्य जीवनमा फर्कनु र नयाँ बिहानी आउनु ।' },
  ];

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#B42332]" />
          <h3 className="text-base font-bold text-[#29252A]">लागुपदार्थ दुर्व्यसनविरुद्ध सामाजिक लघुनाटक</h3>
        </div>
        <span className="text-xs text-[#B42332] font-bold">नाट्य चरण</span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-4 gap-2">
        {SCENES.map((s, idx) => (
          <div
            key={s.title}
            onClick={() => setScene(idx)}
            className={`cursor-pointer rounded-xl border p-3 transition-all ${
              scene === idx
                ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs'
                : 'border-[#E9DDDF] bg-white hover:bg-[#FFFBF5]'
            }`}
          >
            <span className="text-xs font-bold text-[#891C2B]">दृश्य {idx + 1}</span>
            <h4 className="mt-1 text-xs font-bold text-[#29252A] font-nepali">{s.title}</h4>
            <p className="mt-1 text-xs text-[#625A5D] font-nepali line-clamp-3">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// LESSON 9: SAFALTA KO KATHA (सफलताको कथा — रिपोर्ताजमूलक रचना)
// ANIMATION: Ashtanga Yoga Journey & Sunder's Resilience Progression
// =============================================================================
export function SafaltaKoKathaVisual() {
  const [mode, setMode] = useState<'ashtanga' | 'sunder'>('ashtanga');
  const [ashtangaStep, setAshtangaStep] = useState(0);
  const [sunderStep, setSunderStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const ASHTANGA_LIMBS = [
    {
      limb: '१. यम (Yama)',
      nepali: 'सामाजिक नैतिक अनुशासन',
      meaning: 'अहिंसा, सत्य, अस्तेय (चोरी नगर्नु), ब्रह्मचर्य र अपरिग्रह (अनावश्यक सङ्ग्रह नगर्नु) ।',
      benefit: 'समाजसँग सौहार्दपूर्ण सम्बन्ध र बाह्य द्वन्द्वबाट मुक्ति ।',
    },
    {
      limb: '२. नियम (Niyama)',
      nepali: 'व्यक्तिगत आचरण र शुद्धि',
      meaning: 'शौच (शरीर र मनको शुद्धि), सन्तोष, तप, स्वाध्याय र ईश्वरप्रणिधान ।',
      benefit: 'आत्मअनुशासन, मानसिक सन्तुष्टि र सकारात्मक ऊर्जाको विकास ।',
    },
    {
      limb: '३. आसन (Asana)',
      nepali: 'शारीरिक स्थिरता र सुखद मुद्रा',
      meaning: 'शरीरलाई लचिलो, स्वस्थ र रोगमुक्त राख्न गरिने वैज्ञानिक शारीरिक मुद्रा ।',
      benefit: 'शारीरिक स्फूर्ति, मेरुदण्डको बलियोपन र तनाव निवारण ।',
    },
    {
      limb: '४. प्राणायाम (Pranayama)',
      nepali: 'श्वास–प्रश्वासको सन्तुलन',
      meaning: 'श्वासको गतिलाई लयबद्ध गरी प्राणवायुको सन्तुलित प्रवाह गराउने योगिक क्रिया ।',
      benefit: 'फोक्सोको क्षमता वृद्धि, स्नायु प्रणाली शान्त र रक्तसञ्चार सुधार ।',
    },
    {
      limb: '५. प्रत्याहार (Pratyahara)',
      nepali: 'इन्द्रियहरूको अन्तर्मुखीकरण',
      meaning: 'बाहिरी संसारका चञ्चल विषय, प्रलोभन र तनावबाट इन्द्रियहरूलाई भित्र फर्काउनु ।',
      benefit: 'मानसिक विचलनको अन्त्य र चित्त एकाग्र गर्ने तयारी ।',
    },
    {
      limb: '६. धारणा (Dharana)',
      nepali: 'चित्तको एकाग्रता',
      meaning: 'मनलाई कुनै एक निश्चित शुभ लक्ष्य, विन्दु वा विचारमा स्थिर राख्ने अभ्यास ।',
      benefit: 'लक्ष्यप्रतिको स्पष्टता, स्मरणशक्ति वृद्धि र दृढ संकल्प ।',
    },
    {
      limb: '७. ध्यान (Dhyana)',
      nepali: 'निरन्तर आत्मचिन्तन र लय',
      meaning: 'चित्त पूर्ण रूपमा विकाररहित बनी विचारशून्य शान्तिको अवस्थामा लीन हुनु ।',
      benefit: 'गहिरो आन्तरिक शान्ति, चिन्ता र डिप्रेसनको पूर्ण निवारण ।',
    },
    {
      limb: '८. समाधि (Samadhi)',
      nepali: 'परमानन्द र आत्मसाक्षात्कार',
      meaning: 'जीवात्मा र परमात्माको एकाकार भई ब्रह्म चिन्तनमा लीन हुने सर्वोच्च अवस्था ।',
      benefit: 'जीवनको परम सत्यको बोध र तनावमुक्त परमानन्दको अनुभूति ।',
    },
  ];

  const SUNDER_JOURNEY = [
    {
      title: 'सुखद प्रारम्भ र उच्च शिक्षा',
      desc: 'म्याग्दीमा जन्मिएका सुन्दरले काठमाडौँबाट एसएलसी र विज्ञानमा १२ उत्तीर्ण गरी सिभिल इन्जिनियरिङमा स्नातक पूरा गरे ।',
      badge: 'सुरुवाती सफलता',
    },
    {
      title: 'पारिवारिक बज्रपात र ऋण',
      desc: 'बुबाको अचानक हृदयघातबाट निधन भयो र लगत्तै आमालाई क्यान्सर देखियो । दिल्लीमा महँगो उपचारले परिवार ऋणमा फस्यो ।',
      badge: 'चरम संकट',
    },
    {
      title: 'डिप्रेसन र मानसिक विचलन',
      desc: 'ऋणको दबाब र बेरोजगारीले सुन्दर चरम मानसिक तनाव (डिप्रेशन) मा पुगे । परिस्थितिसँग सम्झौता गर्न नसक्दा विक्षिप्त बने ।',
      badge: 'मानसिक निराशा',
    },
    {
      title: 'डा. युगेन्द्र झा र योग साधना',
      desc: 'आमाछोरा नयाँ बानेश्वरस्थित प्राकृतिक चिकित्सा केन्द्र पुगे । डा. झाको सल्लाहमा अष्टाङ्ग योग र ध्यानको अभ्यास सुरु भयो ।',
      badge: 'कायापलट',
    },
    {
      title: 'इन्जिनियरिङ अधिकृतमा पूर्ण सफलता',
      desc: 'मनको विकार हट्यो, बाँच्ने नयाँ इच्छाशक्ति जाग्यो । पहाडको जग्गा बेचेर आधा ऋण तिरे र लोकसेवाबाट इन्जिनियरिङ अधिकृत बने !',
      badge: 'विजय र सफलता',
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      if (mode === 'ashtanga') {
        setAshtangaStep((prev) => (prev + 1) % ASHTANGA_LIMBS.length);
      } else {
        setSunderStep((prev) => (prev + 1) % SUNDER_JOURNEY.length);
      }
    }, 3800);
    return () => clearInterval(interval);
  }, [isPlaying, mode, ASHTANGA_LIMBS.length, SUNDER_JOURNEY.length]);

  return (
    <div className="rounded-3xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 sm:p-6 shadow-xs">
      {/* Header with Mode Switcher and Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9DDDF] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3 py-1 text-xs font-bold text-[#B42332]">
            <Sparkles className="h-3.5 w-3.5 text-[#D69A35]" />
            <span>अन्तरक्रियात्मक शैक्षिक मोडल तथा रूपान्तरण चक्र</span>
          </span>
          <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#29252A]">
            {mode === 'ashtanga' ? 'पतञ्जलि अष्टाङ्ग योग साधना चक्र' : 'सुन्दर छन्त्यालको तनावदेखि सफलतासम्मको यात्रा'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Switcher */}
          <div className="inline-flex rounded-xl border border-[#E9DDDF] bg-white p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => {
                setMode('ashtanga');
                setIsPlaying(true);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                mode === 'ashtanga' ? 'bg-[#B42332] text-white shadow-xs' : 'text-[#625A5D] hover:text-[#B42332]'
              }`}
            >
              अष्टाङ्ग योगका ८ अङ्ग
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('sunder');
                setIsPlaying(true);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${
                mode === 'sunder' ? 'bg-[#B42332] text-white shadow-xs' : 'text-[#625A5D] hover:text-[#B42332]'
              }`}
            >
              सुन्दरको जीवन यात्रा
            </button>
          </div>

          {/* Play/Pause */}
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#E9DDDF] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#29252A] hover:bg-[#FFF6EA]"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 text-[#B42332]" /> : <Play className="h-3.5 w-3.5 text-emerald-600" />}
            <span className="hidden sm:inline">{isPlaying ? 'रोक्नुहोस्' : 'चलाउनुहोस्'}</span>
          </button>
        </div>
      </div>

      {/* MODE 1: ASHTANGA YOGA 8 LIMBS ANIMATION */}
      {mode === 'ashtanga' && (
        <div className="mt-5 space-y-4">
          {/* 8-Limb Step Indicator Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
            {ASHTANGA_LIMBS.map((item, idx) => {
              const isActive = idx === ashtangaStep;
              return (
                <button
                  key={item.limb}
                  type="button"
                  onClick={() => {
                    setAshtangaStep(idx);
                    setIsPlaying(false);
                  }}
                  className={`rounded-xl border p-2 text-center transition-all ${
                    isActive
                      ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs ring-1 ring-[#B42332]/30 font-bold'
                      : 'border-[#E9DDDF] bg-white hover:bg-[#FFFBF5]'
                  }`}
                >
                  <span className={`block text-[11px] font-bold ${isActive ? 'text-[#B42332]' : 'text-[#81777A]'}`}>
                    {idx + 1}
                  </span>
                  <span className="block text-xs text-[#29252A] font-nepali truncate">
                    {item.limb.split(' ')[1]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Limb Display Card */}
          <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 sm:p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9DDDF] pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#D69A35]">
                  चरण {ashtangaStep + 1} / ८
                </span>
                <h4 className="text-lg sm:text-xl font-bold text-[#891C2B] font-nepali">
                  {ASHTANGA_LIMBS[ashtangaStep].limb}
                </h4>
              </div>
              <span className="rounded-full bg-[#FFF6EA] px-3 py-1 text-xs font-bold text-[#D69A35] border border-[#F3EAEA]">
                {ASHTANGA_LIMBS[ashtangaStep].nepali}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFDFC] p-4">
                <span className="text-xs font-bold text-[#B42332] block">पारिभाषिक स्वरूप र नियम :</span>
                <p className="mt-1.5 text-sm text-[#29252A] font-nepali leading-relaxed">
                  {ASHTANGA_LIMBS[ashtangaStep].meaning}
                </p>
              </div>
              <div className="rounded-xl border border-[#E9DDDF] bg-[#FFF6EA] p-4">
                <span className="text-xs font-bold text-[#D69A35] block">मानसिक तथा स्वास्थ्य लाभ :</span>
                <p className="mt-1.5 text-sm text-[#29252A] font-nepali leading-relaxed">
                  {ASHTANGA_LIMBS[ashtangaStep].benefit}
                </p>
              </div>
            </div>

            {/* Step Controls */}
            <div className="mt-4 flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  setAshtangaStep((prev) => (prev > 0 ? prev - 1 : ASHTANGA_LIMBS.length - 1));
                  setIsPlaying(false);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#B42332] hover:underline"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>अघिल्लो अङ्ग</span>
              </button>
              <span className="text-xs text-[#81777A]">पतञ्जलि योगदर्शन</span>
              <button
                type="button"
                onClick={() => {
                  setAshtangaStep((prev) => (prev + 1) % ASHTANGA_LIMBS.length);
                  setIsPlaying(false);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#B42332] hover:underline"
              >
                <span>पछिल्लो अङ्ग</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: SUNDER CHHANTYAL RESILIENCE JOURNEY */}
      {mode === 'sunder' && (
        <div className="mt-5 space-y-4">
          {/* Stepper Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {SUNDER_JOURNEY.map((st, idx) => {
              const isSelected = idx === sunderStep;
              return (
                <div
                  key={st.title}
                  onClick={() => {
                    setSunderStep(idx);
                    setIsPlaying(false);
                  }}
                  className={`cursor-pointer rounded-xl border p-3 transition-all ${
                    isSelected
                      ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs ring-1 ring-[#B42332]/30'
                      : 'border-[#E9DDDF] bg-white hover:bg-[#FFFBF5]'
                  }`}
                >
                  <span className="text-xs font-bold text-[#891C2B] block">चरण {idx + 1}</span>
                  <h5 className="mt-1 text-xs font-bold text-[#29252A] font-nepali line-clamp-1">{st.title}</h5>
                  <span className="mt-1 inline-block rounded-md bg-[#FFF6EA] px-1.5 py-0.5 text-[10px] font-semibold text-[#D69A35]">
                    {st.badge}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Active Sunder Card */}
          <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-3">
              <span className="text-xs font-bold text-[#B42332] uppercase">
                चरण {sunderStep + 1} : {SUNDER_JOURNEY[sunderStep].badge}
              </span>
              <span className="rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold">
                {sunderStep === 4 ? 'सफलताको शिखर' : 'जीवन संघर्ष'}
              </span>
            </div>

            <h4 className="mt-3 text-lg font-bold text-[#29252A] font-nepali">
              {SUNDER_JOURNEY[sunderStep].title}
            </h4>
            <p className="mt-2 text-sm sm:text-base text-[#625A5D] font-nepali leading-relaxed">
              {SUNDER_JOURNEY[sunderStep].desc}
            </p>

            <div className="mt-4 rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3.5">
              <span className="text-xs font-bold text-[#891C2B] block">💡 पाठको मुख्य सन्देश :</span>
              <p className="mt-1 text-xs sm:text-sm text-[#29252A] font-nepali">
                “हजारौँ माइलको यात्रा एक सानो पाइलाबाट सुरु हुन्छ ।” जस्तोसुकै कठिन परिस्थितिमा पनि मनलाई एकाग्र र शान्त पारी अघि बढे असम्भव केही छैन ।
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// MAIN DISPATCHER: RENDER VISUAL ACCORDING TO LESSON NUMBER (1 TO 9)
// =============================================================================

// =============================================================================
// LESSON 10: KRISHISHALA MA EK DIN (कृषिशालामा एक दिन — संवाद)
// Interactive 5-Tier Farming Model & Mulching Soil Health Simulator
// =============================================================================
export function KrishishalaVisual() {
  const [activeTab, setActiveTab] = useState<'fiveTier' | 'soilMulch'>('fiveTier');
  const [tierStep, setTierStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const TIERS = [
    {
      level: 'तह १ (जमिनमुनि)',
      name: 'जरा बाली (Underground Root Crops)',
      crops: 'अदुवा, बेसार, पिँडालु, मुला, गाजर',
      height: '० मिटर (माटोभित्र १०-३० से.मी.)',
      benefit: 'माटो खुकुलो बनाउने, जमिनमुनिको स्थान सदुपयोग, उच्च औषधीय तथा आर्थिक मूल्य ।',
      color: '#8B5A2B',
      bgColor: '#FDF6EE',
    },
    {
      level: 'तह २ (भूइँ सतह)',
      name: 'सतह बाली (Ground Cover / Herbs)',
      crops: 'भुइँकटहर, स्ट्रबेरी, पालुङ्गो, धनियाँ',
      height: '०.१ देखि ०.५ मिटर',
      benefit: 'माटोको चिस्यान जोगाउने, घामको सोझो ताप रोक्ने र जमिनको सतप्रतिशत सदुपयोग ।',
      color: '#2E7D32',
      bgColor: '#E8F5E9',
    },
    {
      level: 'तह ३ (मझौला झाडी)',
      name: 'झाडी बाली (Shrub Layer)',
      crops: 'कागती, कफी, खुर्सानी, भ्यान्टा, चिया',
      height: '१ देखि २ मिटर',
      benefit: 'छहारीमा राम्रो फल्ने, बाह्रै महिना फल वा दाना दिने, किरा नियन्त्रणमा सघाउने ।',
      color: '#D69A35',
      bgColor: '#FFF8E1',
    },
    {
      level: 'तह ४ (मध्यम रुख)',
      name: 'फलफूल रुख (Medium Canopy)',
      crops: 'सुन्तला, अम्बा, अनार, कागती, मेवा',
      height: '३ देखि ५ मिटर',
      benefit: 'मध्यम उचाइमा सूर्यको प्रकाश उपयोग गरी रसिलो फल दिने र तलका बालीलाई सितल छहारी दिने ।',
      color: '#B42332',
      bgColor: '#FFF0F1',
    },
    {
      level: 'तह ५ (अग्ला रुख)',
      name: 'अग्ला रुखहरू (Tall Canopy Layer)',
      crops: 'सुपारी, नरिवल, कटहर, दालचिनी वा काठ-रुख',
      height: '६ देखि १५ मिटर',
      benefit: 'तीव्र हावाहुरीबाट साना बाली जोगाउने, माथिल्लो प्रकाश उपयोग गर्ने र बहुवर्षीय काठ-फल दिने ।',
      color: '#4A148C',
      bgColor: '#F3E5F5',
    },
  ];

  useEffect(() => {
    if (!isPlaying || activeTab !== 'fiveTier') return;
    const timer = setInterval(() => {
      setTierStep((prev) => (prev + 1) % TIERS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPlaying, activeTab, TIERS.length]);

  const activeTier = TIERS[tierStep];

  return (
    <div className="rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 sm:p-6 shadow-xs transition-all font-nepali">
      {/* Visual Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E9DDDF] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3 py-1 text-xs font-bold text-[#B42332]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>पाठ १० शैक्षिक दृश्यावलोकन तथा संवाद विश्लेषण</span>
          </span>
          <h3 className="mt-2 text-xl font-bold text-[#29252A]">
            पञ्चस्तरीय जैविक खेती ढाँचा र माटो स्वास्थ्य प्रविधि
          </h3>
          <p className="text-xs sm:text-sm text-[#625A5D]">
            बद्री विश्वकर्माको कृषिशाला: परम्परागत ज्ञान र आधुनिक जैविक प्रविधिको अन्तरक्रियात्मक नमुना
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-1.5 bg-[#FFF6EA] p-1 rounded-xl border border-[#E9DDDF]/80">
          <button
            onClick={() => setActiveTab('fiveTier')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'fiveTier'
                ? 'bg-white text-[#B42332] shadow-xs'
                : 'text-[#625A5D] hover:text-[#29252A]'
            }`}
          >
            पञ्चस्तरीय ढाँचा
          </button>
          <button
            onClick={() => setActiveTab('soilMulch')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'soilMulch'
                ? 'bg-white text-[#B42332] shadow-xs'
                : 'text-[#625A5D] hover:text-[#29252A]'
            }`}
          >
            आच्छादन र माटो
          </button>
        </div>
      </div>

      {activeTab === 'fiveTier' && (
        <div className="mt-5 space-y-5">
          {/* Controls Bar */}
          <div className="flex items-center justify-between bg-white rounded-xl border border-[#E9DDDF] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-1.5 rounded-lg bg-[#B42332] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#891C2B] transition-all"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'रोक्नुहोस्' : 'सुरु गर्नुहोस्'}</span>
              </button>
              <button
                onClick={() => {
                  setTierStep(0);
                  setIsPlaying(false);
                }}
                className="rounded-lg border border-[#E9DDDF] bg-white p-1.5 text-[#625A5D] hover:text-[#29252A] transition-all"
                title="सुरुमा फर्कनुहोस्"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-xs font-bold text-[#891C2B]">
              तह {tierStep + 1} / ५ : {activeTier.level}
            </span>
          </div>

          {/* Interactive SVG Diagram representing 5 Tiers */}
          <div className="rounded-2xl border border-[#E9DDDF] bg-gradient-to-b from-sky-50 via-amber-50/30 to-[#F5ECE0] p-4 relative overflow-hidden">
            <svg viewBox="0 0 700 320" className="w-full h-auto max-h-[300px]">
              {/* Sun & Sky */}
              <circle cx="620" cy="50" r="30" fill="#FDB813" opacity="0.9" />
              <line x1="580" y1="50" x2="560" y2="50" stroke="#FDB813" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="620" y1="90" x2="620" y2="110" stroke="#FDB813" strokeWidth="2" strokeDasharray="3,3" />
              <line x1="600" y1="70" x2="575" y2="85" stroke="#FDB813" strokeWidth="2" strokeDasharray="3,3" />

              {/* Tier 5: Tall Canopy (Left Tree) */}
              <g
                className="cursor-pointer transition-all"
                onClick={() => {
                  setTierStep(4);
                  setIsPlaying(false);
                }}
              >
                <rect x="85" y="60" width="16" height="180" fill="#795548" rx="3" />
                <circle cx="93" cy="70" r="50" fill={tierStep === 4 ? '#2E7D32' : '#388E3C'} opacity={tierStep === 4 ? '1' : '0.85'} />
                <circle cx="65" cy="80" r="35" fill="#43A047" opacity="0.85" />
                <circle cx="120" cy="75" r="35" fill="#4CAF50" opacity="0.85" />
                <text x="93" y="75" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">
                  तह ५: अग्ला रुख
                </text>
              </g>

              {/* Tier 4: Medium Tree (Center-Left) */}
              <g
                className="cursor-pointer transition-all"
                onClick={() => {
                  setTierStep(3);
                  setIsPlaying(false);
                }}
              >
                <rect x="220" y="110" width="14" height="130" fill="#8D6E63" rx="2" />
                <circle cx="227" cy="115" r="42" fill={tierStep === 3 ? '#B42332' : '#66BB6A'} opacity={tierStep === 3 ? '0.95' : '0.85'} />
                <circle cx="205" cy="125" r="28" fill="#81C784" opacity="0.85" />
                <circle cx="250" cy="120" r="28" fill="#A5D6A7" opacity="0.85" />
                <text x="227" y="118" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">
                  तह ४: मध्यम फलफूल
                </text>
              </g>

              {/* Tier 3: Shrub Layer (Center-Right) */}
              <g
                className="cursor-pointer transition-all"
                onClick={() => {
                  setTierStep(2);
                  setIsPlaying(false);
                }}
              >
                <rect x="355" y="165" width="10" height="75" fill="#A1887F" />
                <ellipse cx="360" cy="165" rx="35" ry="30" fill={tierStep === 2 ? '#D69A35' : '#8BC34A'} opacity="0.9" />
                <text x="360" y="168" fill={tierStep === 2 ? 'white' : '#1B5E20'} fontSize="10" fontWeight="bold" textAnchor="middle">
                  तह ३: झाडी बाली
                </text>
              </g>

              {/* Tier 2: Ground Layer (Right) */}
              <g
                className="cursor-pointer transition-all"
                onClick={() => {
                  setTierStep(1);
                  setIsPlaying(false);
                }}
              >
                <ellipse cx="490" cy="225" rx="45" ry="18" fill={tierStep === 1 ? '#00796B' : '#9CCC65'} opacity="0.9" />
                <ellipse cx="460" cy="228" rx="20" ry="12" fill="#AED581" />
                <ellipse cx="520" cy="228" rx="20" ry="12" fill="#C5E1A5" />
                <text x="490" y="228" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">
                  तह २: भूइँ सतह
                </text>
              </g>

              {/* Ground & Soil Line */}
              <rect x="0" y="240" width="700" height="80" fill="#6D4C41" opacity="0.95" />
              <line x1="0" y1="240" x2="700" y2="240" stroke="#4E342E" strokeWidth="4" />

              {/* Mulch Layer on top of Soil */}
              <rect x="0" y="236" width="700" height="7" fill="#D7CCC8" opacity="0.85" stroke="#BCAAA4" strokeDasharray="4,2" />
              <text x="640" y="233" fill="#5D4037" fontSize="9" fontWeight="bold">
                आच्छादन तह (Mulch)
              </text>

              {/* Tier 1: Underground Roots (Beneath Ground) */}
              <g
                className="cursor-pointer transition-all"
                onClick={() => {
                  setTierStep(0);
                  setIsPlaying(false);
                }}
              >
                {/* Underground Tubers */}
                <ellipse cx="360" cy="275" rx="28" ry="16" fill={tierStep === 0 ? '#E65100' : '#A0522D'} stroke="#FFE0B2" strokeWidth="1.5" />
                <ellipse cx="225" cy="280" rx="22" ry="14" fill="#8D6E63" stroke="#D7CCC8" strokeWidth="1" />
                <ellipse cx="490" cy="278" rx="24" ry="13" fill="#D84315" stroke="#FFCCBC" strokeWidth="1" />
                <text x="360" y="278" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">
                  तह १: जरा बाली (अदुवा/बेसार)
                </text>
              </g>

              {/* Sub-soil beneficial organisms indicator */}
              <circle cx="120" cy="275" r="3" fill="#FFAB91" />
              <circle cx="135" cy="285" r="2.5" fill="#FFAB91" />
              <circle cx="580" cy="270" r="3" fill="#FFAB91" />
              <text x="635" y="285" fill="#D7CCC8" fontSize="8">
                गड्यौला र सूक्ष्म जीव
              </text>
            </svg>
          </div>

          {/* 5-Tiers Selection Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {TIERS.map((tier, idx) => {
              const isSelected = idx === tierStep;
              return (
                <button
                  key={tier.level}
                  onClick={() => {
                    setTierStep(idx);
                    setIsPlaying(false);
                  }}
                  className={`rounded-xl border p-2.5 text-left transition-all ${
                    isSelected
                      ? 'border-[#B42332] bg-[#FFF0F1] ring-1 ring-[#B42332]/40 shadow-xs'
                      : 'border-[#E9DDDF] bg-white hover:bg-[#FFFBF5]'
                  }`}
                >
                  <span className="text-[11px] font-bold text-[#891C2B] block">{tier.level}</span>
                  <span className="text-xs font-bold text-[#29252A] block mt-0.5 line-clamp-1">{tier.name}</span>
                  <span className="text-[10px] text-[#625A5D] block mt-1 line-clamp-1">{tier.crops}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tier Information Card */}
          <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#E9DDDF] pb-2.5">
              <span className="text-xs font-bold text-[#B42332] uppercase">
                {activeTier.level} : {activeTier.name}
              </span>
              <span className="rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold">
                उचाइ : {activeTier.height}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3">
                <span className="font-bold text-[#891C2B] block">मुख्य बालीहरू :</span>
                <span className="text-[#29252A] mt-0.5 block">{activeTier.crops}</span>
              </div>
              <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3">
                <span className="font-bold text-[#891C2B] block">वैज्ञानिक तथा आर्थिक लाभ :</span>
                <span className="text-[#29252A] mt-0.5 block">{activeTier.benefit}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'soilMulch' && (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Box 1: Mulching Technology */}
            <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 border-b border-[#E9DDDF] pb-2.5">
                <span className="rounded-full bg-amber-100 p-1 text-amber-800">
                  <Layers className="w-4 h-4" />
                </span>
                <h4 className="text-base font-bold text-[#29252A]">आच्छादन (Mulching) प्रविधि</h4>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-[#625A5D] leading-relaxed">
                बिउ छरेपछि वा बिरुवा रोपेपछि वरपरको नाङ्गो माटोलाई पराल, सुकेका झारपात वा छवालीले छोप्ने विधिलाई <strong>आच्छादन</strong> भनिन्छ ।
              </p>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#29252A]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>चिस्यान संरक्षण :</strong> घामको सोझो तापले पानी वाष्पीकरण हुन नपाई सिँचाइको खपत ७०% घट्छ ।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>झारपात नियन्त्रण :</strong> प्रकाश नपाएर खेतबारीमा अनावश्यक झारपात उम्रिन पाउँदैन ।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>जैविक मलमा रूपान्तरण :</strong> समय क्रममा ती पातपतिङ्गर कुहिएर माटोमा बहुमूल्य ‘ह्युमस’ बन्छ ।</span>
                </li>
              </ul>
            </div>

            {/* Box 2: Living Soil vs Chemical Damage */}
            <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 border-b border-[#E9DDDF] pb-2.5">
                <span className="rounded-full bg-emerald-100 p-1 text-emerald-800">
                  <Activity className="w-4 h-4" />
                </span>
                <h4 className="text-base font-bold text-[#29252A]">जीवन्त माटो र सूक्ष्म जीवाणु</h4>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-[#625A5D] leading-relaxed">
                माटो केवल माटो मात्र होइन; १ ग्राम स्वस्थ माटोमा <strong>१ अर्बभन्दा बढी</strong> मित्र जीवाणु र गड्यौलाहरू हुन्छन् ।
              </p>
              <div className="mt-3 space-y-2">
                <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-900">
                  <strong>⚠️ रासायनिक विषादीको दुष्प्रभाव :</strong> युरिया र विषले मित्र जीवाणु मार्छ, माटो कडा र अम्लीय बनाउँछ र क्यान्सर जस्ता रोग निम्त्याउँछ ।
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-900">
                  <strong>🌱 जैविक मलको अमृत :</strong> गड्यौला मल, कम्पोस्ट र गहुँतले माटोलाई जीवित राख्छ र अन्नलाई औषधितुल्य बनाउँछ ।
                </div>
              </div>
            </div>
          </div>

          {/* Core Quotes Banner */}
          <div className="rounded-2xl border border-[#D69A35] bg-gradient-to-r from-[#FFF6EA] to-[#FFF0F1] p-4 sm:p-5">
            <h5 className="text-xs font-bold text-[#891C2B] uppercase">💡 पाठ १० का अमर वैचारिक उद्गार :</h5>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-bold text-[#29252A]">
              <div className="rounded-xl bg-white/80 p-3 border border-[#E9DDDF]">
                “हामीलाई अन्य पेसा गर्ने छुट भए पनि कृषिकर्म नगर्ने छुट छैन ।”
                <span className="block text-xs font-normal text-[#625A5D] mt-1">— बद्री विश्वकर्मा</span>
              </div>
              <div className="rounded-xl bg-white/80 p-3 border border-[#E9DDDF]">
                “रोग लागेपछि उपचार गर्नुभन्दा रोगै लाग्न नदिनु राम्रो हो, त्यसैले खाद्यपदार्थ नै औषधि बन्नुपर्छ ।”
                <span className="block text-xs font-normal text-[#625A5D] mt-1">— डोल्मा गुरुमा</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// LESSON 11: रारा भ्रमण (विधा: दैनिकी) — यात्राक्रम तथा रारा ताल दृश्यावलोकन
// =============================================================================
export function RaraBhramanVisual() {
  const [activeDay, setActiveDay] = useState(0);
  const [timeOfDay, setTimeOfDay] = useState<'morning' | 'noon' | 'evening'>('morning');
  const [isPlaying, setIsPlaying] = useState(false);

  const itinerary = [
    {
      dayNum: 'पहिलो दिन',
      date: '२०६६ जेठ २३ गते (शुक्रबार)',
      routeTitle: 'गुल्मी (तल्लाफाँट) → सुर्खेत उपत्यका',
      fullRoute: 'गुल्मी (तल्लाफाँट) → रिडी → पाल्पा (तानसेन) → बुटवल → कोहलपुर → सुर्खेत',
      distance: 'करिब ३२० कि.मी. सडक यात्रा',
      altitude: '१,२०० मि. (गुल्मी) बाट १५० मि. (बुटवल) हुँदै ७०० मि. (सुर्खेत)',
      highlights: 'बिहानै जीप चढेर यात्राको शुभारम्भ । पहाडबाट तराईको पूर्व-पश्चिम राजमार्ग हुँदै मध्यपश्चिमको राजधानी सुर्खेतमा पहिलो रात विश्राम ।',
      diaryTheme: 'यात्राको कौतूहल, नयाँ ठाउँको जिज्ञासा र साथीहरूसँगको रमाइलो यात्रा ।',
      stops: ['गुल्मी (सुरुवात)', 'पाल्पा', 'बुटवल', 'कोहलपुर', 'सुर्खेत (बास)'],
      color: '#D97706',
    },
    {
      dayNum: 'दोस्रो दिन',
      date: '२०६६ जेठ २४ गते (शनिबार)',
      routeTitle: 'सुर्खेत → सिँजा उपत्यका → रारा ताल',
      fullRoute: 'सुर्खेत → दैलेख → कालिकोट (जितेगाढ, मान्म) → जुम्ला (सिँजा) → घुच्ची लेक → मुगु (सल्लेरी) → रारा',
      distance: 'करिब २५० कि.मी. कडा चट्टानी तथा पहाडी मार्ग',
      altitude: '७०० मि. बाट २,४०० मि. (सिँजा) हुँदै ३,२०० मि. (घुच्ची लेक) र २,८७२ मि. (रारा)',
      highlights: 'कर्णाली राजमार्गको भीर र चट्टानी बाटो । नेपाली भाषा र खस सभ्यताको उद्गमस्थल ऐतिहासिक सिँजा उपत्यका अवलोकन । घुच्ची लेकको सघन सल्लाघारी छिचोल्दै साँझ रारा आगमन ।',
      diaryTheme: 'कठिन यात्रा, इतिहास र भाषाप्रतिको गौरव, र साँझ पहिलो पटक रारा तालको सम्मुख पुग्दाको हर्ष ।',
      stops: ['सुर्खेत', 'कालिकोट (मान्म)', 'सिँजा उपत्यका', 'घुच्ची लेक', 'रारा ताल (गन्तव्य)'],
      color: '#059669',
    },
    {
      dayNum: 'तेस्रो दिन',
      date: '२०६६ जेठ २५ गते (आइतबार)',
      routeTitle: 'रारा ताल वरिपरि, मुर्माटप र मिलिचौर',
      fullRoute: 'रारा ताल किनार → ५ कि.मी. पदयात्रा → मुर्माटप (३,६३० मि.) → मिलिचौर → बिदाइ',
      distance: 'ताल वरिपरि करिब ५ कि.मी. पैदल दृश्यावलोकन',
      altitude: '२,८७२ मि. (ताल सतह) बाट ३,६३० मि. (मुर्माटप डाँडा)',
      highlights: 'बिहानीपख तालको नीलो कञ्चन जल र रङ्ग परिवर्तन । सल्ला, देवदार र धुपीका वनहरूको बास्ना । मुर्माटपबाट सिङ्गो ताल र हिमालको विहङ्गम दृश्य । स्थानीय जनजीवनसँग साक्षात्कार ।',
      diaryTheme: 'धर्तीमा झरेको स्वर्गको आभास, आत्मिक शान्ति र जीवनमा फेरि भेट्न आउने वाचासहितको बिदाइ ।',
      stops: ['रारा किनार', 'सल्लेरी वन', 'मुर्माटप', 'मिलिचौर', 'बिदाइको सङ्कल्प'],
      color: '#2563EB',
    },
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveDay((prev) => (prev + 1) % itinerary.length);
      }, 4000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, itinerary.length]);

  const current = itinerary[activeDay];

  const lakeShades = {
    morning: {
      label: 'बिहानी किरण (हल्का बैजनी र निर्मल)',
      desc: 'बिहान सूर्योदयसँगै तालको सतह हल्का बैजनी र स्निग्ध देखिन्छ, उत्तरका हिउँचुलीहरूको प्रतिविम्ब ऐनाजस्तै कञ्चन पानीमा पर्दछ ।',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      waterClass: 'from-indigo-600 via-sky-500 to-teal-400',
    },
    noon: {
      label: 'मध्याह्न (गाढा कञ्चन नीलो)',
      desc: 'मध्याह्नको तीव्र घाम र चल्ने मन्द बतासका कारण तालमा लहरहरू उठ्छन् र पानीको रङ्ग गाढा नीलो (Deep Azure) मा रूपान्तरण हुन्छ ।',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
      waterClass: 'from-blue-700 via-blue-600 to-indigo-900',
    },
    evening: {
      label: 'साँझपख (सुनौलो आभा र शान्त छटा)',
      desc: 'सूर्यास्तको समयमा पश्चिमी आकाशको सुनौलो किरण तालको पानीमा पोखिन्छ, सल्लाको सुगन्ध फैलिन्छ र ताल शान्त मौनतामा डुब्छ ।',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      waterClass: 'from-amber-600 via-purple-700 to-slate-900',
    },
  };

  return (
    <div className="rounded-3xl border border-[#E9DDDF] bg-[#FFFCF8] p-5 sm:p-8 shadow-xs space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E9DDDF] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FFF0F1] grid place-items-center text-[#B42332]">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#29252A]">
              रारा भ्रमण (दैनिकी) : तीनदिने यात्राक्रम, ऐतिहासिक मार्ग र तालको सौन्दर्य
            </h3>
            <p className="text-xs sm:text-sm text-[#625A5D]">
              वि.सं. २०६६ जेठ २३ देखि २५ सम्मको कालक्रमिक यात्रा, सिँजा उपत्यका र रारा तालको भौगोलिक वैशिष्ट्य
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E9DDDF] bg-white text-xs font-bold text-[#29252A] hover:border-[#B42332] hover:text-[#B42332] transition-colors shadow-2xs"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
          <span>{isPlaying ? 'यात्रा रोक्नुहोस्' : 'यात्रा एनिमेसन सुरु गर्नुहोस्'}</span>
        </button>
      </div>

      {/* 1. Day Selector Tabs */}
      <div className="space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-[#891C2B]">
          भ्रमण तालिका (मिति अनुसार चयन गर्नुहोस्) :
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {itinerary.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveDay(idx);
                setIsPlaying(false);
              }}
              className={`text-left p-3.5 rounded-2xl border transition-all ${
                activeDay === idx
                  ? 'border-[#B42332] bg-[#FFF0F1] shadow-xs'
                  : 'border-[#E9DDDF] bg-white hover:border-[#D69A35] hover:bg-[#FFFDFB]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-black uppercase ${activeDay === idx ? 'text-[#B42332]' : 'text-[#625A5D]'}`}>
                  {item.dayNum}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-[#E9DDDF] text-[#29252A] font-semibold">
                  दिन {idx + 1}
                </span>
              </div>
              <div className="text-sm font-bold text-[#29252A] mt-1 line-clamp-1">
                {item.date.split(' ')[0]} {item.date.split(' ')[1]} {item.date.split(' ')[2]}
              </div>
              <div className="text-xs text-[#625A5D] mt-0.5 line-clamp-1">
                {item.routeTitle}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Active Day Journey Card */}
      <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 sm:p-6 space-y-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E9DDDF] pb-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#FFF0F1] text-[#B42332] text-xs font-extrabold mb-1">
              {current.dayNum} — {current.date}
            </span>
            <h4 className="text-base sm:text-lg font-bold text-[#29252A]">
              {current.routeTitle}
            </h4>
          </div>
          <div className="text-xs text-[#625A5D] sm:text-right">
            <div><strong className="text-[#29252A]">दूरी:</strong> {current.distance}</div>
            <div><strong className="text-[#29252A]">उचाइ:</strong> {current.altitude}</div>
          </div>
        </div>

        {/* Route progression visual */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-[#891C2B]">
            मार्गक्रम (यात्राका मुख्य बिसौनीहरू) :
          </div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1">
            {current.stops.map((stop, sIdx) => (
              <React.Fragment key={sIdx}>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E9DDDF] bg-[#FFFCF8] text-xs font-bold text-[#29252A] shadow-2xs">
                  <span className="w-4 h-4 rounded-full bg-[#B42332] text-white text-[10px] grid place-items-center">
                    {sIdx + 1}
                  </span>
                  {stop}
                </span>
                {sIdx < current.stops.length - 1 && (
                  <span className="text-[#D69A35] font-black text-sm px-0.5">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3.5 space-y-1">
            <span className="text-xs font-extrabold text-[#891C2B] block">
              मुख्य अवलोकन तथा घटनाक्रम :
            </span>
            <p className="text-xs sm:text-sm text-[#29252A] leading-relaxed">
              {current.highlights}
            </p>
          </div>

          <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3.5 space-y-1">
            <span className="text-xs font-extrabold text-[#D69A35] block">
              दैनिकीको आन्तरिक भाव तथा संवेग :
            </span>
            <p className="text-xs sm:text-sm text-[#29252A] leading-relaxed">
              {current.diaryTheme}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Interactive Rara Lake Wonder & Water Color Change */}
      <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 sm:p-6 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E9DDDF] pb-3">
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-amber-500" />
            <h4 className="text-sm sm:text-base font-bold text-[#29252A]">
              रारा तालको पानीको जादुमयी रङ्ग परिवर्तन (समय अनुसार छटा हेर्नुहोस्)
            </h4>
          </div>
          <div className="inline-flex rounded-xl border border-[#E9DDDF] bg-[#FFFCF8] p-1 gap-1">
            {(['morning', 'noon', 'evening'] as const).map((shade) => (
              <button
                key={shade}
                type="button"
                onClick={() => setTimeOfDay(shade)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  timeOfDay === shade
                    ? 'bg-[#B42332] text-white shadow-xs'
                    : 'text-[#625A5D] hover:text-[#29252A]'
                }`}
              >
                {shade === 'morning' ? 'बिहान' : shade === 'noon' ? 'मध्याह्न' : 'साँझ'}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Water Container */}
        <div className={`h-36 sm:h-44 rounded-2xl bg-gradient-to-r ${lakeShades[timeOfDay].waterClass} p-4 sm:p-6 flex flex-col justify-between text-white shadow-inner relative overflow-hidden transition-all duration-700`}>
          {/* Decorative mountain silhouettes and wave lines */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
              <path d="M0,80 C50,60 100,90 150,70 C200,50 250,85 300,65 C350,45 400,75 400,80 L400,100 L0,100 Z" fill="#FFFFFF" />
              <path d="M0,50 L40,30 L80,50 L120,25 L170,55 L220,20 L270,50 L320,15 L370,45 L400,30 L400,100 L0,100 Z" fill="#FFFFFF" opacity="0.3" />
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-xs text-xs font-bold border border-white/20">
              {lakeShades[timeOfDay].label}
            </span>
            <span className="text-xs font-medium tracking-wide bg-white/20 px-2.5 py-0.5 rounded-md backdrop-blur-xs">
              उचाइ: २,८७२ मिटर (९,४२२ फिट)
            </span>
          </div>

          <div className="relative z-10 space-y-1">
            <div className="text-xs sm:text-sm font-semibold max-w-2xl text-white/95 drop-shadow-xs">
              {lakeShades[timeOfDay].desc}
            </div>
          </div>
        </div>

        {/* Rara Lake Facts Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3 text-center">
            <div className="text-[11px] font-bold text-[#625A5D]">कुल क्षेत्रफल</div>
            <div className="text-base sm:text-lg font-black text-[#891C2B] mt-0.5">१०.८ वर्ग कि.मी.</div>
          </div>
          <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3 text-center">
            <div className="text-[11px] font-bold text-[#625A5D]">तालको लम्बाइ</div>
            <div className="text-base sm:text-lg font-black text-[#891C2B] mt-0.5">५ किलोमिटर</div>
          </div>
          <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3 text-center">
            <div className="text-[11px] font-bold text-[#625A5D]">अधिकतम चौडाइ</div>
            <div className="text-base sm:text-lg font-black text-[#891C2B] mt-0.5">३.२ किलोमिटर</div>
          </div>
          <div className="rounded-xl border border-[#E9DDDF] bg-[#FFFBF5] p-3 text-center">
            <div className="text-[11px] font-bold text-[#625A5D]">अधिकतम गहिराइ</div>
            <div className="text-base sm:text-lg font-black text-[#891C2B] mt-0.5">१६७ मिटर</div>
          </div>
        </div>
      </div>

      {/* 4. Diary Writing Structure Infographic */}
      <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 sm:p-6 space-y-4 shadow-2xs">
        <div className="flex items-center gap-2 border-b border-[#E9DDDF] pb-3 text-[#891C2B]">
          <FileText className="w-5 h-5 text-[#B42332]" />
          <h4 className="text-sm sm:text-base font-bold text-[#29252A]">
            दैनिकी लेखनका ५ अनिवार्य स्तम्भहरू (Grade 11 विधागत संरचना)
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
          <div className="p-3.5 rounded-xl border border-[#E9DDDF] bg-[#FFFCF8] space-y-1">
            <div className="w-6 h-6 rounded-md bg-[#FFF0F1] text-[#B42332] grid place-items-center text-xs font-bold">१</div>
            <div className="text-xs font-bold text-[#29252A]">मिति र बार</div>
            <p className="text-[11px] text-[#625A5D]">कुनै पनि दैनिकीको सुरुआत स्पष्ट मिति र बारबाट हुनुपर्छ ।</p>
          </div>
          <div className="p-3.5 rounded-xl border border-[#E9DDDF] bg-[#FFFCF8] space-y-1">
            <div className="w-6 h-6 rounded-md bg-[#FFF6EA] text-[#D69A35] grid place-items-center text-xs font-bold">२</div>
            <div className="text-xs font-bold text-[#29252A]">समय र स्थान</div>
            <p className="text-[11px] text-[#625A5D]">घटना घटेको वा डायरी लेखिएको निश्चित समय र ठाउँ खुलाउने ।</p>
          </div>
          <div className="p-3.5 rounded-xl border border-[#E9DDDF] bg-[#FFFCF8] space-y-1">
            <div className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-800 grid place-items-center text-xs font-bold">३</div>
            <div className="text-xs font-bold text-[#29252A]">घटनाको क्रम</div>
            <p className="text-[11px] text-[#625A5D]">बिहानदेखि साँझसम्मका मुख्य क्रियाकलाप कालक्रमिक लेख्ने ।</p>
          </div>
          <div className="p-3.5 rounded-xl border border-[#E9DDDF] bg-[#FFFCF8] space-y-1">
            <div className="w-6 h-6 rounded-md bg-sky-50 text-sky-800 grid place-items-center text-xs font-bold">४</div>
            <div className="text-xs font-bold text-[#29252A]">प्रत्यक्ष अवलोकन</div>
            <p className="text-[11px] text-[#625A5D]">देखेका दृश्य, भूगोल, परिवेश र पात्रहरूको स्वाभाविक वर्णन ।</p>
          </div>
          <div className="p-3.5 rounded-xl border border-[#E9DDDF] bg-[#FFFCF8] space-y-1">
            <div className="w-6 h-6 rounded-md bg-purple-50 text-purple-800 grid place-items-center text-xs font-bold">५</div>
            <div className="text-xs font-bold text-[#29252A]">आत्मिक अनुभूति</div>
            <p className="text-[11px] text-[#625A5D]">देखेका कुराबाट मनमा उब्जिएको व्यक्तिगत हर्ष, सन्तोष वा भाव ।</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NepaliLessonVisual({ lessonNumber }: { lessonNumber: number }) {
  switch (lessonNumber) {
    case 1:
      return <VeerPurkhaVisual />;
    case 2:
      return <GaunKoMayaVisual />;
    case 3:
      return <SanskritiVisual />;
    case 4:
      return <YogmayaVisual />;
    case 5:
      return <SathilaiChithiVisual />;
    case 6:
      return <TyoFeriFarkalaVisual />;
    case 7:
      return <ParyaparyatanVisual />;
    case 8:
      return <LauAayoTajaKhabarVisual />;
    case 9:
      return <SafaltaKoKathaVisual />;
    case 10:
      return <KrishishalaVisual />;
    case 11:
      return <RaraBhramanVisual />;
    default:
      return <RaraBhramanVisual />;
  }
}
