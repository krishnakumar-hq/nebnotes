type ChemistryReferenceLessonVisualProps = {
  variant: 'english' | 'nepali';
  grade: string;
  chapterId: string;
  lessonTitle: string;
  sectionLabel: string;
  topics?: string[];
};

type VisualFamily = 'language' | 'poem' | 'story' | 'essay' | 'drama' | 'nepali';

const FAMILY_COPY: Record<VisualFamily, {
  english: [string, string, string, string];
  nepali: [string, string, string, string];
}> = {
  language: {
    english: ['Read closely', 'Notice form', 'Build meaning', 'Write clearly'],
    nepali: ['पाठ बुझौँ', 'शब्द चिनौँ', 'भाव टिपौँ', 'उत्तर लेखौँ'],
  },
  poem: {
    english: ['Image', 'Voice', 'Rhythm', 'Meaning'],
    nepali: ['बिम्ब', 'स्वर', 'लय', 'भाव'],
  },
  story: {
    english: ['Character', 'Conflict', 'Sequence', 'Insight'],
    nepali: ['पात्र', 'द्वन्द्व', 'घटनाक्रम', 'अन्तर्दृष्टि'],
  },
  essay: {
    english: ['Claim', 'Evidence', 'Context', 'Reflection'],
    nepali: ['विचार', 'प्रमाण', 'सन्दर्भ', 'मनन'],
  },
  drama: {
    english: ['Voice', 'Stage', 'Action', 'Message'],
    nepali: ['संवाद', 'मञ्च', 'अभिनय', 'सन्देश'],
  },
  nepali: {
    english: ['Read', 'Language', 'Interpret', 'Respond'],
    nepali: ['पठन', 'भाषा', 'व्याख्या', 'अभिव्यक्ति'],
  },
};

function getVisualFamily(chapterId: string, sectionLabel: string, variant: 'english' | 'nepali'): VisualFamily {
  if (variant === 'nepali') return 'nepali';
  if (chapterId.includes('-ss-')) return 'story';
  if (chapterId.includes('-es-')) return 'essay';
  if (chapterId.includes('-oap-')) return 'drama';
  if (chapterId.includes('-pm-')) return 'poem';
  if (sectionLabel.toLowerCase().includes('poem')) return 'poem';
  if (sectionLabel.toLowerCase().includes('short stor')) return 'story';
  if (sectionLabel.toLowerCase().includes('essay')) return 'essay';
  if (sectionLabel.toLowerCase().includes('play')) return 'drama';
  return 'language';
}

function FamilyMark({ family }: { family: VisualFamily }) {
  if (family === 'poem') {
    return (
      <svg className="chemistry-reference-family-mark" viewBox="0 0 160 80" role="img" aria-label="Poetry visual">
        <path className="chemistry-reference-mark-line" d="M12 58 C38 12 62 12 82 44 S126 72 148 20" />
        <circle className="chemistry-reference-mark-dot" cx="38" cy="27" r="7" />
        <circle className="chemistry-reference-mark-dot chemistry-reference-mark-dot-alt" cx="116" cy="54" r="6" />
      </svg>
    );
  }
  if (family === 'story') {
    return (
      <svg className="chemistry-reference-family-mark" viewBox="0 0 160 80" role="img" aria-label="Story visual">
        <path className="chemistry-reference-mark-line" d="M14 62 H48 V30 H82 V52 H116 V18 H148" />
        <circle className="chemistry-reference-mark-dot" cx="48" cy="30" r="6" />
        <circle className="chemistry-reference-mark-dot chemistry-reference-mark-dot-alt" cx="116" cy="18" r="6" />
      </svg>
    );
  }
  if (family === 'essay') {
    return (
      <svg className="chemistry-reference-family-mark" viewBox="0 0 160 80" role="img" aria-label="Essay visual">
        <circle className="chemistry-reference-mark-ring" cx="80" cy="40" r="24" />
        <path className="chemistry-reference-mark-line" d="M80 16 V64 M56 40 H104 M34 22 L56 32 M126 58 L104 48" />
      </svg>
    );
  }
  if (family === 'drama') {
    return (
      <svg className="chemistry-reference-family-mark" viewBox="0 0 160 80" role="img" aria-label="Drama visual">
        <path className="chemistry-reference-mark-line" d="M18 62 Q80 8 142 62 M34 62 V26 M126 62 V26" />
        <path className="chemistry-reference-mark-line chemistry-reference-mark-line-alt" d="M50 46 Q80 26 110 46" />
      </svg>
    );
  }
  return (
    <svg className="chemistry-reference-family-mark" viewBox="0 0 160 80" role="img" aria-label="Study visual">
      <path className="chemistry-reference-mark-line" d="M20 58 L52 24 L84 50 L116 18 L144 42" />
      <circle className="chemistry-reference-mark-dot" cx="52" cy="24" r="6" />
      <circle className="chemistry-reference-mark-dot chemistry-reference-mark-dot-alt" cx="116" cy="18" r="6" />
    </svg>
  );
}

const LessonVisual = ({
  family,
  variant,
}: {
  family: VisualFamily;
  variant: 'english' | 'nepali';
}) => (
  <div className="chemistry-reference-visual" aria-label="Lesson study visual">
    <FamilyMark family={family} />
    <div className="chemistry-reference-visual-grid">
      {[
        ['01', FAMILY_COPY[family][variant][0], 'Start with the text'],
        ['02', FAMILY_COPY[family][variant][1], 'Notice the pattern'],
        ['03', FAMILY_COPY[family][variant][2], 'Connect the ideas'],
        ['04', FAMILY_COPY[family][variant][3], 'Express your answer'],
      ].map(([symbol, title, caption], index) => (
        <div
          key={title}
          className={`chemistry-reference-node chemistry-reference-node-${index}`}
        >
          <span>{symbol}</span>
          <strong>{title}</strong>
          <small>{caption}</small>
        </div>
      ))}
    </div>
    <div className="chemistry-reference-connection" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
    <p className="chemistry-reference-visual-caption">Four ways to work through this lesson</p>
  </div>
);

export function ChemistryReferenceLessonVisual({
  variant,
  grade,
  chapterId,
  lessonTitle,
  sectionLabel,
  topics = [],
}: ChemistryReferenceLessonVisualProps) {
  const isNepali = variant === 'nepali';
  const family = getVisualFamily(chapterId, sectionLabel, variant);
  const familyTopics = FAMILY_COPY[family][variant];
  const topicPills = topics.length > 0
    ? topics.slice(0, 4)
    : familyTopics;

  return (
    <section className={`chemistry-reference-hero chemistry-reference-family-${family}`}>
      <div className="chemistry-reference-hero-glow" aria-hidden="true" />
      <div className="chemistry-reference-hero-copy">
        <div className="chemistry-reference-badges">
          <span>Grade {grade} {isNepali ? 'Nepali' : 'English'}</span>
          <span>{sectionLabel}</span>
        </div>
        <h2>{lessonTitle}</h2>
        <p>
          {isNepali
            ? 'पाठका मुख्य विचार, भाषा र अभ्यासलाई एउटै अध्ययन प्रवाहमा जोडेर बुझौँ।'
            : 'Read the lesson, notice its craft, connect its ideas, and turn understanding into clear answers.'}
        </p>
        <div className="chemistry-reference-topic-list">
          {topicPills.map((topic) => <span key={topic}>{topic}</span>)}
        </div>
        <div className="chemistry-reference-stats">
          <span>{isNepali ? 'अध्ययन खण्ड' : 'Study sections'}</span>
          <span>{isNepali ? 'प्रश्न र उत्तर' : 'Questions & answers'}</span>
          <span>{isNepali ? 'परीक्षा तयारी' : 'Exam preparation'}</span>
        </div>
      </div>
      <LessonVisual family={family} variant={variant} />
    </section>
  );
}
