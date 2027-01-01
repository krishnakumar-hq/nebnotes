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
  Zap,
  Mic,
  Volume2,
  Droplets,
  Bell,
  Users,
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
    <div className="krishishala-visual rounded-2xl border border-[#E9DDDF] bg-[#FFFDFC] p-5 sm:p-6 shadow-xs transition-all font-nepali">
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


// =============================================================================
// LESSON 12: जलस्रोत र ऊर्जा (वक्तृत्व)
// =============================================================================
export function JalsrotVisual() {
  const [activeTab, setActiveTab] = useState<'hydropower' | 'speech' | 'matrix'>('hydropower');

  // Hydropower Simulation State
  const [hydroStage, setHydroStage] = useState(0);
  const [isHydroPlaying, setIsHydroPlaying] = useState(false);

  // Speech Competition Simulation State
  const [activeSpeaker, setActiveSpeaker] = useState<'mina' | 'roshan'>('mina');
  const [speechTimer, setSpeechTimer] = useState(0);
  const [isSpeechPlaying, setIsSpeechPlaying] = useState(false);

  // Matrix State
  const [matrixView, setMatrixView] = useState<'potential' | 'plant_type' | 'consumption'>('potential');

  // Auto-play for Hydropower simulation
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isHydroPlaying) {
      interval = setInterval(() => {
        setHydroStage((prev) => (prev + 1) % 6);
      }, 3500);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isHydroPlaying]);

  // Speech timer simulation
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isSpeechPlaying) {
      timer = setInterval(() => {
        setSpeechTimer((prev) => {
          if (prev >= 240) {
            setIsSpeechPlaying(false);
            return 240;
          }
          return prev + 1;
        });
      }, 100);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isSpeechPlaying]);

  const hydroStages = [
    {
      num: 1,
      title: 'बाँध तथा जलाशय (Dam / Reservoir)',
      nepaliSub: 'पानीको सञ्चय र स्थितिज ऊर्जा (Potential Energy)',
      energy: 'स्थितिज ऊर्जा (Potential Energy)',
      color: '#0284C7',
      desc: 'हिमालबाट बग्ने नदीको तीव्र बहावलाई बाँध बनाएर अग्लो स्थानमा जलाशय वा इनटेक पोखरीमा सङ्कलन गरिन्छ । यस चरणमा पानीमा अत्यधिक स्थितिज ऊर्जा (PE = mgh) सञ्चित हुन्छ ।',
      highlights: 'नेपालका ६,००० भन्दा बढी नदीनालाहरू हिमालबाट भिरालो धरातल हुँदै तीव्र गतिमा बग्छन् ।',
      fact: 'नेपालमा करिब २,२५,००० मिलियन क्युबिक मिटर वार्षिक जलप्रवाह हुन्छ ।',
    },
    {
      num: 2,
      title: 'पेनस्टक पाइप (Penstock Pipe)',
      nepaliSub: 'तीव्र ढलान र गतिज ऊर्जा (Kinetic Energy)',
      energy: 'स्थितिज ऊर्जा → गतिज ऊर्जा (Kinetic Energy)',
      color: '#2563EB',
      desc: 'जलाशयबाट उच्च चाप सहन सक्ने बलियो फलामे पेनस्टक पाइपमार्फत पानीलाई तीव्र गतिमा तल टर्बाइन कक्षतर्फ खसालिन्छ । पानीको उचाइ गतिमा रूपान्तरित हुँदै ठूलो जलचाप (Water Pressure) बन्छ ।',
      highlights: 'भिरालो भूगोलका कारण नेपालमा थोरै दूरीमै उच्च हेड (High Head) प्राप्त गर्न सकिन्छ ।',
      fact: 'पानीको बहाव जति तीव्र हुन्छ, टर्बाइन घुमाउने यान्त्रिक शक्ति त्यति नै गुणा बढ्छ ।',
    },
    {
      num: 3,
      title: 'टर्बाइन हल (Turbine Room)',
      nepaliSub: 'जलचापबाट टर्बाइनको परिक्रमा (Mechanical Work)',
      energy: 'गतिज ऊर्जा → यान्त्रिक ऊर्जा (Mechanical Energy)',
      color: '#7C3AED',
      desc: 'पेनस्टक पाइपको नोभलबाट निस्किएको तीव्र पानीको धारले टर्बाइनका ब्लेडहरूलाई प्रतिमिनेट सयौँ/हजारौँ पटक तीव्र गतिमा घुमाउँछ । यसले पानीको गतिज ऊर्जालाई पूर्ण यान्त्रिक ऊर्जामा परिणत गर्दछ ।',
      highlights: 'पेल्टन (Pelton), फ्रान्सिस (Francis) वा काप्लान (Kaplan) प्रकारका टर्बाइन प्रयोग हुन्छन् ।',
      fact: 'नेपालका अधिकांश उच्च हेड आयोजनामा पेल्टन र मध्यम हेडमा फ्रान्सिस टर्बाइन उपयोगी छन् ।',
    },
    {
      num: 4,
      title: 'जेनेरेटर (Electric Generator)',
      nepaliSub: 'विद्युत् चुम्बकीय प्रेरणबाट बिजुली उत्पादन',
      energy: 'यान्त्रिक ऊर्जा → विद्युत् ऊर्जा (Electrical Energy)',
      color: '#D97706',
      desc: 'टर्बाइनको साफ्ट सिधै जेनेरेटरको रोटरसँग जोडिएको हुन्छ । रोटर चुम्बकीय क्षेत्रभित्र घुम्दा माइकल फराडेको विद्युत् चुम्बकीय प्रेरणको नियमअनुसार स्टाटरका कुण्डलीहरूमा स्वच्छ विद्युत् ऊर्जा (बिजुली) उत्पन्न हुन्छ ।',
      highlights: 'वातावरण प्रदूषणरहित हरित ऊर्जा (Zero Emission Green Energy) उत्पादन हुन्छ ।',
      fact: 'उत्पादित बिजुली सामान्यतया ११ kV वा ३३ kV को भोल्टेजमा तयार गरिन्छ ।',
    },
    {
      num: 5,
      title: 'स्टेप-अप ट्रान्सफर्मर र प्रसारण लाइन (Grid)',
      nepaliSub: 'उच्च भोल्टेजमा प्रसारण र राष्ट्रिय ग्रिड वितरण',
      energy: 'विद्युत् ऊर्जाको सुरक्षित प्रसारण (१३२ kV / २२० kV / ४०० kV)',
      color: '#B42332',
      desc: 'उत्पादित बिजुलीलाई ट्रान्सफर्मरमार्फत १३२ केभी, २२० केभी वा ४०० केभीमा स्टेप-अप गरी उच्च क्षमताका प्रसारण लाइनमार्फत राष्ट्रिय ग्रिड हुँदै शहर, गाउँ र कलकारखानामा पुर्‍याइन्छ ।',
      highlights: 'प्रसारण लाइन अभावले बिजुली खेर जाने समस्या रोशन दानीको मुख्य चिन्ता थियो ।',
      fact: 'नेपालमा पूर्व-पश्चिम प्रसारण लाइन र अन्तरदेशीय प्रसारण लाइन (ढल्केबर-मुजफ्फरपुर) सञ्चालित छन् ।',
    },
    {
      num: 6,
      title: 'टेलरेस र बहुआयामिक सिँचाइ उपयोग (Tailrace & Multi-use)',
      nepaliSub: 'नदीमा जल विसर्जन र कृषि सिँचाइमा सदुपयोग',
      energy: 'पर्यावरणीय पुनर्चक्रण र कृषि-औद्योगिक समृद्धि',
      color: '#059669',
      desc: 'टर्बाइन घुमाएर निस्किएको पानीलाई टेलरेसमार्फत सुरक्षित रूपमा बाहिर निकाली नहर र पैनीमार्फत खेतबारीमा सिँचाइका लागि उपयोग गरिन्छ । यसले अन्न उत्पादन बढाउनुका साथै जलपर्यटन र मत्स्यपालनलाई टेवा पुर्‍याउँछ ।',
      highlights: 'मीना ऐरको तर्क: जलस्रोतको उपयोग केवल बत्ती बाल्न मात्र नभई अन्न फलाउन र रोजगारी सिर्जना गर्न हो ।',
      fact: 'नेपालका प्रमुख बहुउद्देश्यीय आयोजनाहरूले बिजुली र सिँचाइ दुवै एकसाथ प्रदान गर्छन् ।',
    },
  ];

  const speechExcerpts = {
    mina: {
      speakerName: 'मीना ऐर',
      house: 'सगरमाथा सदन, कक्षा ११',
      role: 'प्रथम वक्ता (६ अनुच्छेद)',
      stance: 'प्रचुर सम्भावना र आर्थिक समृद्धिका अवसरहरूको उजागर',
      keyQuote: '“हाम्रो देशको भिरालो धरातलीय स्वरूप र हिमालबाट निरन्तर बग्ने नदीहरूका कारण ८३ हजार मेगावाट जलविद्युत् उत्पादन गर्ने सैद्धान्तिक क्षमता छ । यो अपार क्षमतालाई सही रूपमा उपयोग गर्न सके नेपाल विश्वकै समृद्ध राष्ट्र बन्न सक्छ ।”',
      points: [
        '६,००० भन्दा बढी नदीनाला र ८३,००० मे.वा. सैद्धान्तिक क्षमता (४२,००० मे.वा. आर्थिक सम्भाव्य) ।',
        'वर्षैभरि बाह्रै महिना सिँचाइ सुविधा उपलब्ध गराएर खाद्यान्नमा पूर्ण आत्मनिर्भरता ।',
        'पेट्रोलियम पदार्थको आयात विस्थापन गरी वार्षिक खर्बौँ रुपैयाँको व्यापार घाटा न्यूनीकरण ।',
        'र्‍याफ्टिङ, बोटिङ र जलपर्यटनमार्फत लाखौँ युवाहरूलाई स्वदेशमै आकर्षक रोजगारी ।',
        '‘समृद्ध नेपाल, सुखी नेपाली’ को राष्ट्रिय आकाङ्क्षा पूरा गर्ने मूल आधार जलसम्पदा नै हो ।',
      ],
      tone: 'उत्साहजनक, आशावादी, अवसरकेन्द्रित र देशभक्तिपूर्ण',
    },
    roshan: {
      speakerName: 'रोशन दानी',
      house: 'कञ्चनजङ्घा सदन, कक्षा ११',
      role: 'द्वितीय वक्ता (८ अनुच्छेद)',
      stance: 'यथार्थपरक धरातल, ऊर्जा सुरक्षा र संरचनात्मक चुनौतीहरूको विश्लेषण',
      keyQuote: '“हामी वर्षौँदेखि ८३ हजार मेगावाटकै गीत गाइरहेका छौँ, तर आजपर्यन्त हाम्रो जडित क्षमता करिब ३ हजार मेगावाट मात्र छ । हिउँदमा भारतबाट बिजुली आयात गर्नुपर्ने विडम्बना नहटेसम्म समृद्धि केवल खोक्रो नारा बन्नेछ ।”',
      points: [
        'हालको वास्तविक उत्पादन क्षमता ३ हजार मे.वा. को हाराहारीमा मात्र सीमित रहेको कटु यथार्थ ।',
        'नदी प्रवाही (Run of River) आयोजनाको सीमा — हिउँदमा पानी घट्दा उत्पादन ७०% सम्म घट्ने ।',
        'बुढीगण्डकी, पश्चिम सेतीजस्ता ठूला जलाशययुक्त (Storage) आयोजनाहरूको रणनीतिक खाँचो ।',
        'प्रसारण लाइनको अभावमा धेरै आयोजनाको बिजुली खेर गइरहेको गम्भीर प्राविधिक समस्या ।',
        'कच्चा बिजुली विदेश बेच्नुभन्दा देशभित्रै इन्डक्सन, विद्युतीय सवारी र उद्योगमा आन्तरिक खपत बढाउनुपर्ने ।',
      ],
      tone: 'यथार्थवादी, आलोचनात्मक, विश्लेषणात्मक र दूरदर्शी',
    },
  };

  const currentHydro = hydroStages[hydroStage];
  const curSpeech = speechExcerpts[activeSpeaker];

  return (
    <div className="my-8 rounded-2xl border border-[#E9DDDF] bg-[#FFFCF8] p-4 sm:p-6 shadow-sm overflow-hidden font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E9DDDF] pb-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B42332]/10 text-[#B42332] text-xs font-semibold mb-1.5">
            <Zap className="w-3.5 h-3.5" />
            <span>पाठ १२: शैक्षिक भिजुअल तथा अन्तरक्रियात्मक प्रयोगशाला</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#29252A] tracking-tight">
            जलस्रोत र ऊर्जा — बहुआयामिक प्राविधिक तथा विधागत दिग्दर्शन
          </h3>
          <p className="text-xs sm:text-sm text-[#625A5D] mt-0.5">
            जलविद्युत् उत्पादन चक्र, वक्तृत्व मञ्च संवाद सिमुलेसन तथा नेपालको ऊर्जा सम्भाव्यता म्याट्रिक्स
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 bg-[#F4EBE2] p-1 rounded-xl self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('hydropower')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'hydropower'
                ? 'bg-[#B42332] text-white shadow-sm'
                : 'text-[#625A5D] hover:text-[#29252A]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>जलविद्युत् चक्र</span>
          </button>
          <button
            onClick={() => setActiveTab('speech')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'speech'
                ? 'bg-[#B42332] text-white shadow-sm'
                : 'text-[#625A5D] hover:text-[#29252A]'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>वक्तृत्व मञ्च सिमुलेसन</span>
          </button>
          <button
            onClick={() => setActiveTab('matrix')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'matrix'
                ? 'bg-[#B42332] text-white shadow-sm'
                : 'text-[#625A5D] hover:text-[#29252A]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>ऊर्जा म्याट्रिक्स</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          TAB 1: HYDROPOWER GENERATION ANIMATED PROCESS
      ========================================================================= */}
      {activeTab === 'hydropower' && (
        <div className="space-y-6">
          {/* Animated Interactive SVG Diagram */}
          <div className="relative rounded-2xl border border-[#E9DDDF] bg-gradient-to-b from-[#F0F9FF] via-[#E0F2FE] to-[#F8FAFC] p-4 sm:p-6 overflow-hidden">
            {/* Top Stage Indicators */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider bg-white px-2.5 py-1 rounded-md border border-[#BAE6FD] shadow-xs">
                  चरण {hydroStage + 1} / ६
                </span>
                <span className="text-sm font-bold text-[#0C4A6E]">{currentHydro.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsHydroPlaying(!isHydroPlaying)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#BAE6FD] text-[#0284C7] hover:bg-[#E0F2FE] text-xs font-semibold flex items-center gap-1.5 shadow-xs transition"
                >
                  {isHydroPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isHydroPlaying ? 'रोक्नुहोस् (Pause)' : 'चलाउनुहोस् (Auto Flow)'}</span>
                </button>
                <button
                  onClick={() => {
                    setIsHydroPlaying(false);
                    setHydroStage(0);
                  }}
                  className="p-1.5 rounded-lg bg-white border border-[#BAE6FD] text-[#0284C7] hover:bg-[#E0F2FE] shadow-xs transition"
                  title="पुनः सुरु गर्नुहोस्"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* SVG Illustration of Hydropower Plant */}
            <div className="w-full overflow-x-auto pb-2">
              <svg viewBox="0 0 900 360" className="w-full min-w-[700px] h-auto drop-shadow-sm select-none">
                <defs>
                  {/* Gradients */}
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#64748B" />
                    <stop offset="100%" stopColor="#334155" />
                  </linearGradient>
                  <linearGradient id="waterGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0284C7" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                  <linearGradient id="penstockGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="100%" stopColor="#1E293B" />
                  </linearGradient>
                  <linearGradient id="powerGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#EF4444" />
                  </linearGradient>
                  <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4ADE80" />
                    <stop offset="100%" stopColor="#15803D" />
                  </linearGradient>
                </defs>

                {/* Sky & Background Mountains */}
                <rect x="0" y="0" width="900" height="360" fill="url(#skyGrad)" />
                <path d="M0 160 L90 70 L180 160 L280 50 L380 160 L500 80 L620 170 L750 90 L900 170 L900 360 L0 360 Z" fill="#CBD5E1" opacity="0.4" />
                <path d="M0 190 L110 110 L230 190 L340 100 L460 200 L600 120 L720 210 L840 130 L900 180 L900 360 L0 360 Z" fill="#94A3B8" opacity="0.5" />

                {/* High Himalayan Peaks with Snow */}
                <polygon points="60,70 90,30 120,70" fill="#FFFFFF" />
                <polygon points="250,50 280,15 310,50" fill="#FFFFFF" />
                <polygon points="470,80 500,40 530,80" fill="#FFFFFF" />
                <polygon points="720,90 750,50 780,90" fill="#FFFFFF" />

                {/* 1. RESERVOIR & DAM (X: 20 - 220) */}
                <g
                  className="cursor-pointer transition-transform hover:opacity-95"
                  onClick={() => setHydroStage(0)}
                >
                  {/* Mountain slope behind dam */}
                  <path d="M0 140 Q80 140 150 160 L150 320 L0 320 Z" fill="#64748B" />
                  {/* Water in Dam */}
                  <rect x="10" y="150" width="140" height="150" rx="4" fill="url(#waterGrad)" opacity="0.85" />
                  {/* Water ripples */}
                  <path d="M15 165 Q45 160 75 165 T135 165" stroke="#BAE6FD" strokeWidth="2.5" fill="none" />
                  <path d="M20 185 Q50 180 80 185 T140 185" stroke="#BAE6FD" strokeWidth="2" fill="none" opacity="0.7" />
                  <path d="M15 210 Q45 205 75 210 T135 210" stroke="#BAE6FD" strokeWidth="2" fill="none" opacity="0.5" />

                  {/* Concrete Dam Wall */}
                  <polygon points="145,140 175,140 195,310 145,310" fill="#475569" stroke="#334155" strokeWidth="2" />
                  {/* Intake Structure / Trash Rack */}
                  <rect x="140" y="240" width="22" height="35" fill="#1E293B" rx="2" />
                  <line x1="145" y1="240" x2="145" y2="275" stroke="#94A3B8" strokeWidth="1.5" />
                  <line x1="151" y1="240" x2="151" y2="275" stroke="#94A3B8" strokeWidth="1.5" />
                  <line x1="157" y1="240" x2="157" y2="275" stroke="#94A3B8" strokeWidth="1.5" />

                  {/* Stage 1 highlight ring */}
                  <circle cx="100" cy="220" r={hydroStage === 0 ? "26" : "20"} fill={hydroStage === 0 ? "#0284C7" : "#0284C788"} stroke="#FFFFFF" strokeWidth="3" className="transition-all" />
                  <text x="100" y="226" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="16">१</text>
                  <text x="90" y="130" textAnchor="middle" fill="#0C4A6E" fontWeight="bold" fontSize="13">जलाशय / बाँध</text>
                </g>

                {/* 2. PENSTOCK PIPE (X: 160 - 410, sloping down) */}
                <g
                  className="cursor-pointer transition-transform hover:opacity-95"
                  onClick={() => setHydroStage(1)}
                >
                  {/* Steep Mountain Slope */}
                  <polygon points="175,140 400,290 400,320 195,320" fill="#475569" opacity="0.25" />
                  {/* Penstock Pipe Outline */}
                  <path d="M162 255 L385 295 L385 315 L162 275 Z" fill="url(#penstockGrad)" stroke="#0F172A" strokeWidth="2" />
                  {/* Water flow line inside pipe */}
                  <path d="M164 265 L385 305" stroke="#38BDF8" strokeWidth="6" strokeDasharray="8 6" className={isHydroPlaying || hydroStage === 1 ? 'animate-pulse' : ''} />

                  {/* Stage 2 highlight ring */}
                  <circle cx="270" cy="275" r={hydroStage === 1 ? "26" : "20"} fill={hydroStage === 1 ? "#2563EB" : "#2563EB88"} stroke="#FFFFFF" strokeWidth="3" className="transition-all" />
                  <text x="270" y="281" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="16">२</text>
                  <text x="270" y="235" textAnchor="middle" fill="#1E3A8A" fontWeight="bold" fontSize="13">पेनस्टक पाइप (ढलान)</text>
                </g>

                {/* 3. TURBINE ROOM (Powerhouse) (X: 380 - 470) */}
                <g
                  className="cursor-pointer transition-transform hover:opacity-95"
                  onClick={() => setHydroStage(2)}
                >
                  {/* Powerhouse Building */}
                  <rect x="385" y="220" width="105" height="95" fill="#E2E8F0" stroke="#475569" strokeWidth="2" rx="4" />
                  <polygon points="380,220 440,185 500,220" fill="#B42332" stroke="#891C2B" strokeWidth="2" />
                  {/* Turbine chamber */}
                  <circle cx="435" cy="275" r="24" fill="#334155" stroke="#0284C7" strokeWidth="3" />
                  {/* Turbine blades */}
                  <g transform={`rotate(${isHydroPlaying || hydroStage === 2 ? 45 : 0} 435 275)`}>
                    <line x1="435" y1="255" x2="435" y2="295" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
                    <line x1="415" y1="275" x2="455" y2="275" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="435" cy="275" r="8" fill="#F59E0B" />
                  </g>

                  {/* Stage 3 highlight ring */}
                  <circle cx="435" cy="155" r={hydroStage === 2 ? "26" : "20"} fill={hydroStage === 2 ? "#7C3AED" : "#7C3AED88"} stroke="#FFFFFF" strokeWidth="3" className="transition-all" />
                  <text x="435" y="161" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="16">३</text>
                  <text x="435" y="125" textAnchor="middle" fill="#581C87" fontWeight="bold" fontSize="13">टर्बाइन हल</text>
                </g>

                {/* 4. GENERATOR (Upper powerhouse) (X: 435 - 530) */}
                <g
                  className="cursor-pointer transition-transform hover:opacity-95"
                  onClick={() => setHydroStage(3)}
                >
                  {/* Generator housing */}
                  <rect x="420" y="235" width="30" height="22" fill="#D97706" rx="2" stroke="#92400E" strokeWidth="1.5" />
                  {/* Shaft connecting turbine to generator */}
                  <line x1="435" y1="257" x2="435" y2="251" stroke="#FFFFFF" strokeWidth="3" />

                  {/* Sparks/Energy symbol */}
                  <path d="M435 228 L438 233 L433 234 L436 240" stroke="#FDE047" strokeWidth="2.5" fill="none" />

                  {/* Stage 4 highlight ring */}
                  <circle cx="510" cy="245" r={hydroStage === 3 ? "26" : "20"} fill={hydroStage === 3 ? "#D97706" : "#D9770688"} stroke="#FFFFFF" strokeWidth="3" className="transition-all" />
                  <text x="510" y="251" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="16">४</text>
                  <text x="510" y="215" textAnchor="middle" fill="#92400E" fontWeight="bold" fontSize="13">जेनेरेटर (विद्युत्)</text>
                </g>

                {/* 5. TRANSFORMER & TRANSMISSION PYLON (X: 540 - 720) */}
                <g
                  className="cursor-pointer transition-transform hover:opacity-95"
                  onClick={() => setHydroStage(4)}
                >
                  {/* Step-up Transformer */}
                  <rect x="545" y="260" width="35" height="40" fill="#334155" stroke="#1E293B" strokeWidth="1.5" rx="3" />
                  <rect x="552" y="250" width="6" height="10" fill="#94A3B8" />
                  <rect x="566" y="250" width="6" height="10" fill="#94A3B8" />
                  <path d="M555 250 Q562 245 569 250" stroke="#F59E0B" strokeWidth="2" fill="none" />

                  {/* Transmission Pylon 1 */}
                  <g transform="translate(640, 150)">
                    <line x1="25" y1="0" x2="5" y2="150" stroke="#334155" strokeWidth="2" />
                    <line x1="25" y1="0" x2="45" y2="150" stroke="#334155" strokeWidth="2" />
                    <line x1="0" y1="40" x2="50" y2="40" stroke="#334155" strokeWidth="2" />
                    <line x1="5" y1="75" x2="45" y2="75" stroke="#334155" strokeWidth="2" />
                    <line x1="10" y1="110" x2="40" y2="110" stroke="#334155" strokeWidth="1.5" />
                    {/* Cross braces */}
                    <line x1="12" y1="40" x2="38" y2="75" stroke="#64748B" strokeWidth="1" />
                    <line x1="38" y1="40" x2="12" y2="75" stroke="#64748B" strokeWidth="1" />
                  </g>

                  {/* Transmission Pylon 2 */}
                  <g transform="translate(760, 160)">
                    <line x1="20" y1="0" x2="5" y2="140" stroke="#334155" strokeWidth="2" />
                    <line x1="20" y1="0" x2="35" y2="140" stroke="#334155" strokeWidth="2" />
                    <line x1="0" y1="35" x2="40" y2="35" stroke="#334155" strokeWidth="2" />
                    <line x1="5" y1="70" x2="35" y2="70" stroke="#334155" strokeWidth="2" />
                  </g>

                  {/* Power lines with glowing dash */}
                  <path d="M570 250 Q600 210 640 190" stroke="#EF4444" strokeWidth="2" fill="none" />
                  <path d="M640 190 Q700 205 760 195" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="6 4" fill="none" className={isHydroPlaying || hydroStage === 4 ? 'animate-pulse' : ''} />
                  <path d="M665 190 Q725 205 780 195" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 4" fill="none" />
                  <path d="M780 195 Q830 200 880 205" stroke="#EF4444" strokeWidth="2" fill="none" />

                  {/* Stage 5 highlight ring */}
                  <circle cx="665" cy="115" r={hydroStage === 4 ? "26" : "20"} fill={hydroStage === 4 ? "#B42332" : "#B4233288"} stroke="#FFFFFF" strokeWidth="3" className="transition-all" />
                  <text x="665" y="121" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="16">५</text>
                  <text x="665" y="85" textAnchor="middle" fill="#891C2B" fontWeight="bold" fontSize="13">प्रसारण लाइन (ग्रिड)</text>
                </g>

                {/* 6. TAILRACE & IRRIGATION / RIVER (X: 480 - 900 bottom) */}
                <g
                  className="cursor-pointer transition-transform hover:opacity-95"
                  onClick={() => setHydroStage(5)}
                >
                  {/* Tailrace outlet from powerhouse */}
                  <path d="M480 305 Q520 305 560 315 L900 315 L900 360 L480 360 Z" fill="url(#waterGrad)" opacity="0.9" />
                  {/* Water current arrows in river */}
                  <path d="M540 330 L580 330" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />
                  <path d="M630 335 L680 335" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="5 4" />
                  <path d="M730 330 L780 330" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />

                  {/* Green Irrigated agricultural farm */}
                  <polygon points="680,265 890,265 890,310 640,310" fill="url(#grassGrad)" stroke="#166534" strokeWidth="1" />
                  {/* Farm irrigation canals */}
                  <line x1="710" y1="270" x2="710" y2="305" stroke="#38BDF8" strokeWidth="2.5" />
                  <line x1="760" y1="270" x2="760" y2="305" stroke="#38BDF8" strokeWidth="2.5" />
                  <line x1="810" y1="270" x2="810" y2="305" stroke="#38BDF8" strokeWidth="2.5" />
                  <line x1="860" y1="270" x2="860" y2="305" stroke="#38BDF8" strokeWidth="2.5" />

                  {/* Stage 6 highlight ring */}
                  <circle cx="820" cy="275" r={hydroStage === 5 ? "26" : "20"} fill={hydroStage === 5 ? "#059669" : "#05966988"} stroke="#FFFFFF" strokeWidth="3" className="transition-all" />
                  <text x="820" y="281" textAnchor="middle" fill="#FFFFFF" fontWeight="bold" fontSize="16">६</text>
                  <text x="820" y="245" textAnchor="middle" fill="#065F46" fontWeight="bold" fontSize="13">टेलरेस र सिँचाइ</text>
                </g>
              </svg>
            </div>

            {/* Stage Selector Buttons (1 to 6) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-4 pt-4 border-t border-[#BAE6FD]">
              {hydroStages.map((stg, idx) => (
                <button
                  key={stg.num}
                  onClick={() => {
                    setIsHydroPlaying(false);
                    setHydroStage(idx);
                  }}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    hydroStage === idx
                      ? 'bg-white border-[#0284C7] shadow-sm ring-2 ring-[#0284C7]/20'
                      : 'bg-white/70 border-slate-200 hover:bg-white text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                      style={{ backgroundColor: stg.color }}
                    >
                      {stg.num}
                    </span>
                    <span className="text-[11px] font-bold text-[#0C4A6E] line-clamp-1">{stg.title.split(' ')[0]}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">{stg.energy.split('→')[0]}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Detailed Stage Information Card */}
          <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="px-2.5 py-1 rounded-md text-white text-xs font-bold"
                    style={{ backgroundColor: currentHydro.color }}
                  >
                    चरण {currentHydro.num}
                  </span>
                  <h4 className="text-lg font-bold text-[#29252A]">{currentHydro.title}</h4>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200">
                    {currentHydro.nepaliSub}
                  </span>
                </div>

                <p className="text-sm text-[#4A4447] leading-relaxed">{currentHydro.desc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                    <div className="text-xs font-bold text-[#0C4A6E] flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>ऊर्जा रूपान्तरण (Energy Conversion)</span>
                    </div>
                    <div className="text-xs text-slate-700 font-medium">{currentHydro.energy}</div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A]">
                    <div className="text-xs font-bold text-[#92400E] flex items-center gap-1.5 mb-1">
                      <Award className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>पाठ सन्दर्भ तथा तथ्याङ्क</span>
                    </div>
                    <div className="text-xs text-[#78350F]">{currentHydro.fact}</div>
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex md:flex-col items-center gap-2 self-end md:self-center shrink-0">
                <button
                  onClick={() => setHydroStage((prev) => (prev > 0 ? prev - 1 : hydroStages.length - 1))}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 border border-slate-200 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>अघिल्लो चरण</span>
                </button>
                <button
                  onClick={() => setHydroStage((prev) => (prev < hydroStages.length - 1 ? prev + 1 : 0))}
                  className="px-3 py-2 rounded-xl bg-[#B42332] hover:bg-[#891C2B] text-white text-xs font-semibold flex items-center gap-1 shadow-xs transition"
                >
                  <span>पछिल्लो चरण</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: SPEECH COMPETITION STAGE SIMULATION
      ========================================================================= */}
      {activeTab === 'speech' && (
        <div className="space-y-6">
          {/* Stage Visual Representation */}
          <div className="rounded-2xl border border-[#E9DDDF] bg-gradient-to-b from-[#2D1517] via-[#3B1D20] to-[#1F0D0E] p-5 sm:p-6 text-white shadow-md">
            {/* Stage Banner */}
            <div className="text-center pb-5 border-b border-[#B42332]/40">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FBBF24] bg-[#B42332]/40 px-3 py-1 rounded-full border border-[#F59E0B]/30">
                श्री सरस्वती माध्यमिक विद्यालय — वार्षिक वक्तृत्व प्रतियोगिता
              </span>
              <h4 className="text-xl sm:text-2xl font-extrabold text-[#FFF6EA] mt-2">
                विषय: “समृद्धिको आधार जलसम्पदा”
              </h4>
              <p className="text-xs text-[#E9DDDF]/80 mt-1">
                मञ्चासीन व्यक्तित्वहरू: सभाध्यक्ष महोदय • निर्णायक मण्डल (३ जना) • समयपालक • उद्घोषक
              </p>
            </div>

            {/* Podium and Speakers Arena */}
            <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Stage Left: Seated Dignitaries */}
              <div className="space-y-3 w-full md:w-auto">
                <div className="p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#D69A35] flex items-center justify-center font-bold text-xs text-[#1F0D0E]">
                    सभ
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#FDE68A]">मञ्चासीन सभापति</div>
                    <div className="text-[11px] text-white/70">सभा सञ्चालन तथा अन्तिम घोषणा</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#38BDF8] flex items-center justify-center font-bold text-xs text-[#0C4A6E]">
                    निर्ण
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#BAE6FD]">निर्णायक मण्डल (३ जना)</div>
                    <div className="text-[11px] text-white/70">तथ्य (४०%), भाषा (२०%), प्रस्तुति (२०%), समय (१०%), शिष्टाचार (१०%)</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#EF4444] flex items-center justify-center font-bold text-xs text-white">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#FCA5A5]">समयपालक (Timekeeper)</div>
                    <div className="text-[11px] text-white/70">३ मिनेटमा पहिलो घन्टी 🔔 • ४ मिनेटमा अन्तिम घन्टी 🔔🔔</div>
                  </div>
                </div>
              </div>

              {/* Center Podium with Active Speaker */}
              <div className="flex flex-col items-center text-center px-4 py-2">
                {/* Speaker Avatar / Badge */}
                <div className="relative mb-3">
                  <div className={`w-24 h-24 rounded-full border-4 flex items-center justify-center text-2xl font-bold shadow-lg transition-transform ${
                    activeSpeaker === 'mina'
                      ? 'border-[#38BDF8] bg-gradient-to-tr from-[#0284C7] to-[#38BDF8] text-white scale-105'
                      : 'border-[#F59E0B] bg-gradient-to-tr from-[#D97706] to-[#FBBF24] text-[#1F0D0E] scale-105'
                  }`}>
                    {activeSpeaker === 'mina' ? 'मीना' : 'रोशन'}
                  </div>
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-white text-[#1F0D0E] text-[10px] font-extrabold shadow-sm">
                    {curSpeech.house.split(',')[0]}
                  </span>
                </div>

                <div className="text-lg font-bold text-white">{curSpeech.speakerName}</div>
                <div className="text-xs text-[#FBBF24] font-medium">{curSpeech.role}</div>

                {/* Simulated Microphone on Podium */}
                <div className="mt-3 w-32 h-16 bg-gradient-to-b from-[#64748B] to-[#334155] rounded-t-lg border-t-2 border-white/40 flex flex-col items-center justify-start pt-1.5 shadow-inner">
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1E293B] text-[10px] text-white/90">
                    <Mic className="w-3 h-3 text-[#38BDF8] animate-pulse" />
                    <span>पोडियम माइक</span>
                  </div>
                </div>
              </div>

              {/* Stage Right: Speaker Toggle & Timer */}
              <div className="w-full md:w-72 space-y-3">
                <div className="p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs">
                  <div className="text-xs font-bold text-white/90 mb-2 flex items-center justify-between">
                    <span>वक्ता छनोट गर्नुहोस्:</span>
                    <span className="text-[10px] text-[#FBBF24]">२ जना वक्ता</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setActiveSpeaker('mina');
                        setSpeechTimer(0);
                        setIsSpeechPlaying(false);
                      }}
                      className={`p-2.5 rounded-lg text-xs font-bold transition flex flex-col items-center gap-1 ${
                        activeSpeaker === 'mina'
                          ? 'bg-[#0284C7] text-white shadow-sm ring-2 ring-white/50'
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      <span>मीना ऐर</span>
                      <span className="text-[10px] font-normal opacity-80">सगरमाथा सदन</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveSpeaker('roshan');
                        setSpeechTimer(0);
                        setIsSpeechPlaying(false);
                      }}
                      className={`p-2.5 rounded-lg text-xs font-bold transition flex flex-col items-center gap-1 ${
                        activeSpeaker === 'roshan'
                          ? 'bg-[#D97706] text-white shadow-sm ring-2 ring-white/50'
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      <span>रोशन दानी</span>
                      <span className="text-[10px] font-normal opacity-80">कञ्चनजङ्घा सदन</span>
                    </button>
                  </div>
                </div>

                {/* Speech Timer & Bell Controls */}
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs">
                  <div className="flex items-center justify-between text-xs text-white/80 mb-1.5">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#FBBF24]" />
                      <span>भाषण समय:</span>
                    </span>
                    <span className="font-mono font-bold text-sm text-[#FDE68A]">
                      {Math.floor(speechTimer / 60)}:{(speechTimer % 60).toString().padStart(2, '0')} / ४:००
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden mb-3">
                    <div
                      className={`h-full transition-all duration-300 ${
                        speechTimer >= 240
                          ? 'bg-[#EF4444]'
                          : speechTimer >= 180
                          ? 'bg-[#F59E0B]'
                          : 'bg-[#10B981]'
                      }`}
                      style={{ width: `${Math.min(100, (speechTimer / 240) * 100)}%` }}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsSpeechPlaying(!isSpeechPlaying)}
                      className="flex-1 py-1.5 rounded-lg bg-white text-[#1F0D0E] hover:bg-[#FDFBF7] text-xs font-bold flex items-center justify-center gap-1.5 transition"
                    >
                      {isSpeechPlaying ? <Pause className="w-3.5 h-3.5 text-[#B42332]" /> : <Play className="w-3.5 h-3.5 text-[#B42332]" />}
                      <span>{isSpeechPlaying ? 'रोक्नुहोस्' : 'भाषण सुन्नुहोस्'}</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsSpeechPlaying(false);
                        setSpeechTimer(0);
                      }}
                      className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition"
                      title="समय रिसेट गर्नुहोस्"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Active Speaker Argument Breakdown */}
          <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E9DDDF] pb-3">
              <div>
                <span className="text-xs font-bold text-[#B42332] uppercase tracking-wider">
                  {curSpeech.role} • {curSpeech.stance}
                </span>
                <h4 className="text-lg font-bold text-[#29252A] mt-0.5">
                  {curSpeech.speakerName}का प्रमुख तर्क तथा वैचारिक दृष्टिकोण
                </h4>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#FFF0F1] text-[#B42332] text-xs font-semibold border border-[#E9DDDF] self-start sm:self-auto">
                शैली: {curSpeech.tone}
              </span>
            </div>

            {/* Verbatim Excerpt */}
            <blockquote className="p-4 rounded-xl bg-[#FFF6EA] border-l-4 border-[#D69A35] text-sm text-[#78350F] italic leading-relaxed">
              {curSpeech.keyQuote}
            </blockquote>

            {/* Argument Points */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#29252A] uppercase tracking-wider">वक्तृताका मुख्य बुँदाहरू :</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {curSpeech.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FDFBF7] border border-[#E9DDDF]">
                    <div className="w-5 h-5 rounded-md bg-[#B42332]/10 text-[#B42332] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <p className="text-xs text-[#4A4447] leading-relaxed">{pt}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Both Speakers Comparison Matrix */}
            <div className="mt-4 pt-4 border-t border-[#E9DDDF]">
              <div className="text-xs font-bold text-[#29252A] uppercase tracking-wider mb-2.5">
                दुवै वक्ताका दृष्टिकोणको तुलनात्मक तालिकीकरण :
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse border border-[#E9DDDF]">
                  <thead>
                    <tr className="bg-[#F4EBE2] text-[#29252A]">
                      <th className="p-2.5 border border-[#E9DDDF] font-bold">तुलनाको आधार</th>
                      <th className="p-2.5 border border-[#E9DDDF] font-bold text-[#0284C7]">प्रथम वक्ता: मीना ऐर</th>
                      <th className="p-2.5 border border-[#E9DDDF] font-bold text-[#D97706]">द्वितीय वक्ता: रोशन दानी</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9DDDF]">
                    <tr>
                      <td className="p-2.5 border border-[#E9DDDF] font-bold bg-[#FDFBF7]">१. मुख्य ध्यानकेन्द्र</td>
                      <td className="p-2.5 border border-[#E9DDDF] text-slate-700">जलस्रोतको अपार क्षमता र समृद्धिका अवसरहरू</td>
                      <td className="p-2.5 border border-[#E9DDDF] text-slate-700">वर्तमान यथार्थ, उत्पादन अभाव र संरचनागत चुनौती</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 border border-[#E9DDDF] font-bold bg-[#FDFBF7]">२. तथ्याङ्कीय जोड</td>
                      <td className="p-2.5 border border-[#E9DDDF] text-slate-700">८३,००० मे.वा. क्षमता र ६,००० नदीनालाको सम्भावना</td>
                      <td className="p-2.5 border border-[#E9DDDF] text-slate-700">हालको जम्मा ३,००० मे.वा. उत्पादन र हिउँदको आयात</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 border border-[#E9DDDF] font-bold bg-[#FDFBF7]">३. आयोजना प्रकृति</td>
                      <td className="p-2.5 border border-[#E9DDDF] text-slate-700">जलविद्युत् विकास र कृषिमा बाह्रै महिना सिँचाइ सुविधा</td>
                      <td className="p-2.5 border border-[#E9DDDF] text-slate-700">रन अफ रिभरको सीमा र ठूला जलाशययुक्त (Storage) आयोजना</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 border border-[#E9DDDF] font-bold bg-[#FDFBF7]">४. व्यापार रणनीति</td>
                      <td className="p-2.5 border border-[#E9DDDF] text-slate-700">विद्युत् बेचेर र पेट्रोलियम प्रतिस्थापन गरी धनी बन्ने</td>
                      <td className="p-2.5 border border-[#E9DDDF] text-slate-700">कच्चा बिजुली निर्यातभन्दा देशभित्रै आन्तरिक खपत प्राथमिकता</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: WATER RESOURCES & ENERGY MATRIX OF NEPAL
      ========================================================================= */}
      {activeTab === 'matrix' && (
        <div className="space-y-6">
          {/* Sub-view switcher */}
          <div className="flex items-center gap-2 bg-[#F4EBE2] p-1.5 rounded-xl">
            <button
              onClick={() => setMatrixView('potential')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                matrixView === 'potential'
                  ? 'bg-white text-[#B42332] shadow-xs'
                  : 'text-[#625A5D] hover:text-[#29252A]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>क्षमता र सम्भाव्यता (८३,००० MW)</span>
            </button>
            <button
              onClick={() => setMatrixView('plant_type')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                matrixView === 'plant_type'
                  ? 'bg-white text-[#B42332] shadow-xs'
                  : 'text-[#625A5D] hover:text-[#29252A]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>प्रवाही (ROR) vs जलाशययुक्त</span>
            </button>
            <button
              onClick={() => setMatrixView('consumption')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                matrixView === 'consumption'
                  ? 'bg-white text-[#B42332] shadow-xs'
                  : 'text-[#625A5D] hover:text-[#29252A]'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>आन्तरिक खपत र ऊर्जा सुरक्षा</span>
            </button>
          </div>

          {/* Sub-view 1: Potential Breakdown */}
          {matrixView === 'potential' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl border border-[#BAE6FD] bg-gradient-to-b from-[#F0F9FF] to-white space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">सैद्धान्तिक क्षमता</span>
                  <span className="p-1 rounded-md bg-[#E0F2FE] text-[#0284C7]"><Zap className="w-4 h-4" /></span>
                </div>
                <div className="text-3xl font-extrabold text-[#0C4A6E]">८३,००० <span className="text-base font-normal text-slate-500">मे.वा.</span></div>
                <p className="text-xs text-[#0369A1] leading-relaxed">
                  नेपालका सम्पूर्ण ६ हजार नदीनालाको कुल जलप्रवाह र भिरालो भूगोलका आधारमा निकालिएको अधिकतम सैद्धान्तिक क्षमता ।
                </p>
                <div className="text-[11px] text-slate-500 pt-2 border-t border-[#BAE6FD]">
                  स्रोत: डा. हरिमान श्रेष्ठ (१९६६ को विद्यावारिधि अनुसन्धान)
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-[#FDE68A] bg-gradient-to-b from-[#FFFBEB] to-white space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#D97706] uppercase tracking-wider">आर्थिक-प्राविधिक क्षमता</span>
                  <span className="p-1 rounded-md bg-[#FEF3C7] text-[#D97706]"><Award className="w-4 h-4" /></span>
                </div>
                <div className="text-3xl font-extrabold text-[#78350F]">४२,००० <span className="text-base font-normal text-slate-500">मे.वा.</span></div>
                <p className="text-xs text-[#92400E] leading-relaxed">
                  हालको प्राविधिक विकास र आर्थिक लगानीको सम्भाव्यताका आधारमा नाफामूलक ढङ्गले उत्पादन गर्न सकिने यथार्थपरक क्षमता ।
                </p>
                <div className="text-[11px] text-slate-500 pt-2 border-t border-[#FDE68A]">
                  पाठ सन्दर्भ: मीना ऐरद्वारा उल्लिखित मुख्य प्राविधिक आँकडा
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-[#FECDD3] bg-gradient-to-b from-[#FFF1F2] to-white space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E11D48] uppercase tracking-wider">हालको जडित क्षमता</span>
                  <span className="p-1 rounded-md bg-[#FFE4E6] text-[#E11D48]"><Activity className="w-4 h-4" /></span>
                </div>
                <div className="text-3xl font-extrabold text-[#881337]">~३,००० <span className="text-base font-normal text-slate-500">मे.वा.</span></div>
                <p className="text-xs text-[#9F1239] leading-relaxed">
                  हालसम्म राष्ट्रिय प्रसारण ग्रिडमा जोडिएको कुल वास्तविक उत्पादन क्षमता, जसमा अधिकांश नदी प्रवाही (ROR) छन् ।
                </p>
                <div className="text-[11px] text-slate-500 pt-2 border-t border-[#FECDD3]">
                  पाठ सन्दर्भ: रोशन दानीद्वारा प्रस्तुत यथार्थवादी चुनौती
                </div>
              </div>
            </div>
          )}

          {/* Sub-view 2: Run-of-River vs Reservoir */}
          {matrixView === 'plant_type' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-[#BAE6FD] bg-white space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#0284C7] text-white flex items-center justify-center font-bold text-xs">ROR</span>
                  <h4 className="text-base font-bold text-[#0C4A6E]">नदी प्रवाही आयोजना (Run-of-River)</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  नदीको पानीलाई नरोकी सिधै सुरुङ वा पेनस्टकमार्फत टर्बाइनमा खसालेर बिजुली निकाल्ने प्रविधि । नेपालका ९०% भन्दा बढी आयोजना यसै प्रकारका छन् ।
                </p>
                <div className="space-y-1.5 text-xs">
                  <div className="p-2 rounded-lg bg-[#F0F9FF] text-[#0369A1]">
                    <strong>सबल पक्ष:</strong> निर्माण लागत सस्तो, कम समयमा बन्ने र विस्थापनको वातावरणीय समस्या कम हुने ।
                  </div>
                  <div className="p-2 rounded-lg bg-[#FEF2F2] text-[#991B1B]">
                    <strong>सीमा/दुर्बलता:</strong> हिउँदमा हिमनदी सुक्दा उत्पादन ६०-७०% सम्म घटेर ऊर्जा सङ्कट निम्तिने ।
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-[#FED7AA] bg-white space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#EA580C] text-white flex items-center justify-center font-bold text-xs">RES</span>
                  <h4 className="text-base font-bold text-[#7C2D12]">जलाशययुक्त आयोजना (Reservoir / Storage)</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  अग्लो बाँध बनाएर वर्षायामको पानी विशाल तालमा जम्मा गरी हिउँदमा आवश्यकताअनुसार टर्बाइन चलाउने बहुउद्देश्यीय प्रविधि ।
                </p>
                <div className="space-y-1.5 text-xs">
                  <div className="p-2 rounded-lg bg-[#FFF7ED] text-[#9A3412]">
                    <strong>सबल पक्ष:</strong> बाह्रै महिना स्थिर बिजुली, बाढी नियन्त्रण, वर्षैभरि सिँचाइ र ऊर्जा सुरक्षाको प्रत्याभूति ।
                  </div>
                  <div className="p-2 rounded-lg bg-[#FEF2F2] text-[#991B1B]">
                    <strong>सीमा/दुर्बलता:</strong> अत्यधिक वित्तीय लगानी, बस्ती डुबान र पुनर्वासको ठूलो चुनौती (जस्तै: बुढीगण्डकी) ।
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sub-view 3: Consumption Breakdown */}
          {matrixView === 'consumption' && (
            <div className="rounded-2xl border border-[#E9DDDF] bg-white p-5 space-y-4">
              <h4 className="text-base font-bold text-[#29252A]">
                रोशन दानीको अवधारणा: कच्चा बिजुली निर्यातभन्दा आन्तरिक खपत प्राथमिकता
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-[#FDFBF7] border border-[#E9DDDF] space-y-1">
                  <div className="text-xs font-bold text-[#B42332] flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5" />
                    <span>भान्सामा स्वच्छ ऊर्जा</span>
                  </div>
                  <p className="text-[11px] text-[#625A5D] leading-relaxed">
                    एलपीजी ग्यास सिलिन्डर विस्थापन गरी इन्डक्सन चुलो अनिवार्य गर्दा खर्बौँ रुपैयाँको ग्यास आयात रोकिन्छ ।
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FDFBF7] border border-[#E9DDDF] space-y-1">
                  <div className="text-xs font-bold text-[#B42332] flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    <span>विद्युतीय यातायात (EVs)</span>
                  </div>
                  <p className="text-[11px] text-[#625A5D] leading-relaxed">
                    सार्वजनिक तथा निजी सवारी साधनहरूलाई बिजुलीबाट सञ्चालन गर्दा पेट्रोल-डिजेलको परनिर्भरता सदाका लागि अन्त्य हुन्छ ।
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FDFBF7] border border-[#E9DDDF] space-y-1">
                  <div className="text-xs font-bold text-[#B42332] flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    <span>औद्योगिक क्रान्ति र रोजगारी</span>
                  </div>
                  <p className="text-[11px] text-[#625A5D] leading-relaxed">
                    सिमेन्ट, रासायनिक मल र फलाम उद्योगलाई सस्तो बिजुली दिई स्वदेशमै वस्तु उत्पादन र मूल्यअभिवृद्धि (Value Addition) गर्न सकिन्छ ।
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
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
    case 12:
      return <JalsrotVisual />;
    default:
      return <JalsrotVisual />;
  }
}
