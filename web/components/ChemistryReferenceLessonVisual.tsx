type ChemistryReferenceLessonVisualProps = {
  variant: 'english' | 'nepali';
  grade: string;
  chapterId: string;
  lessonTitle: string;
  sectionLabel: string;
  topics?: string[];
  hasReadingText?: boolean;
  hasSummary?: boolean;
  questionCount?: number;
  importantQuestionCount?: number;
  exerciseCount?: number;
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
  if (chapterId.includes('-pl-')) return 'drama';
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

const BLOCK_COPY: Record<VisualFamily, {
  english: [string, string, string, string, string];
  nepali: [string, string, string, string, string];
}> = {
  language: {
    english: ['Lesson hero', 'Core language', 'Grammar patterns', 'Practice and answers', 'Revision recap'],
    nepali: ['पाठ परिचय', 'मुख्य भाषा', 'व्याकरण संरचना', 'अभ्यास र उत्तर', 'पुनरावृत्ति'],
  },
  poem: {
    english: ['Poem hero', 'Poetic core', 'Image and structure', 'Practice and answers', 'Revision recap'],
    nepali: ['कविता परिचय', 'काव्यकोर', 'बिम्ब र संरचना', 'अभ्यास र उत्तर', 'पुनरावृत्ति'],
  },
  story: {
    english: ['Story hero', 'Story core', 'Characters and plot', 'Practice and answers', 'Revision recap'],
    nepali: ['कथा परिचय', 'कथाको मूल', 'पात्र र घटनाक्रम', 'अभ्यास र उत्तर', 'पुनरावृत्ति'],
  },
  essay: {
    english: ['Essay hero', 'Central argument', 'Ideas and structure', 'Practice and answers', 'Revision recap'],
    nepali: ['निबन्ध परिचय', 'मुख्य विचार', 'विचार र संरचना', 'अभ्यास र उत्तर', 'पुनरावृत्ति'],
  },
  drama: {
    english: ['Drama hero', 'Drama core', 'Stage and conflict', 'Practice and answers', 'Revision recap'],
    nepali: ['नाटक परिचय', 'नाटकको मूल', 'मञ्च र द्वन्द्व', 'अभ्यास र उत्तर', 'पुनरावृत्ति'],
  },
  nepali: {
    english: ['Lesson hero', 'Core lesson', 'Language and meaning', 'Practice and answers', 'Revision recap'],
    nepali: ['पाठ परिचय', 'मुख्य पाठ', 'भाषा र भाव', 'अभ्यास र उत्तर', 'पुनरावृत्ति'],
  },
};

function BlockVisual({ index, family }: { index: number; family: VisualFamily }) {
  const accent = index % 2 === 0 ? 'chemistry-reference-block-accent' : 'chemistry-reference-block-accent-alt';
  return (
    <svg className={`chemistry-reference-block-visual ${accent}`} viewBox="0 0 96 48" aria-hidden="true">
      {index === 0 && <path className="chemistry-reference-block-stroke" d="M8 36 C22 8 38 8 48 27 S74 40 88 12" />}
      {index === 1 && <path className="chemistry-reference-block-stroke" d="M8 36 H28 V20 H48 V30 H68 V12 H88" />}
      {index === 2 && (
        <>
          <circle className="chemistry-reference-block-ring" cx="48" cy="24" r="13" />
          <path className="chemistry-reference-block-stroke" d="M48 5 V43 M29 24 H67" />
        </>
      )}
      {index === 3 && (
        <>
          <rect className="chemistry-reference-block-shape" x="12" y="12" width="22" height="24" rx="5" />
          <rect className="chemistry-reference-block-shape" x="62" y="12" width="22" height="24" rx="5" />
          <path className="chemistry-reference-block-stroke" d="M38 24 H58" />
        </>
      )}
      {index === 4 && (
        <>
          <path className="chemistry-reference-block-stroke" d="M10 34 L30 14 L49 30 L68 10 L86 24" />
          <circle className="chemistry-reference-block-dot" cx="30" cy="14" r="4" />
          <circle className="chemistry-reference-block-dot" cx="68" cy="10" r="4" />
        </>
      )}
      <title>{family} learning block {index + 1}</title>
    </svg>
  );
}

export function ChemistryReferenceLessonVisual({
  variant,
  grade,
  chapterId,
  lessonTitle,
  sectionLabel,
  topics = [],
  hasReadingText = false,
  hasSummary = false,
  questionCount = 0,
  importantQuestionCount = 0,
  exerciseCount = 0,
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
      <div className="chemistry-reference-learning-blocks" aria-label={isNepali ? 'पाँच अध्ययन खण्ड' : 'Five learning blocks'}>
        {BLOCK_COPY[family][variant].map((title, index) => {
          const blockAnchors = ['learning-block-1', 'learning-block-2', 'learning-block-3', 'learning-block-4', 'learning-block-5'];
          const availability = [
            hasReadingText,
            hasSummary,
            topics.length > 0,
            questionCount > 0 || importantQuestionCount > 0,
            topics.length > 0 || questionCount > 0,
          ][index];
          const detail = [
            hasReadingText ? (isNepali ? 'मूल पाठ उपलब्ध' : 'Reading text available') : (isNepali ? 'पाठ परिचय' : 'Lesson introduction'),
            hasSummary ? (isNepali ? 'सारांश र मुख्य विचार' : 'Summary and key ideas') : (isNepali ? 'मुख्य पाठ सामग्री' : 'Core lesson material'),
            topics.length > 0 ? topics.slice(0, 2).join(' · ') : (isNepali ? 'पाठका मुख्य बुँदाहरू' : 'Lesson key points'),
            `${questionCount + importantQuestionCount} ${isNepali ? 'प्रश्न' : 'questions'} · ${exerciseCount} ${isNepali ? 'अभ्यास' : 'exercises'}`,
            isNepali ? 'परीक्षा तयारीका लागि पुनरावृत्ति' : 'Review the lesson before practice',
          ][index];
          return (
            <section key={title} id={blockAnchors[index]} className={`chemistry-reference-learning-block chemistry-reference-learning-block-${index + 1}`}>
              <BlockVisual index={index} family={family} />
              <div>
                <span className="chemistry-reference-learning-block-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
              <span className={`chemistry-reference-learning-block-status ${availability ? 'is-available' : ''}`}>
                {availability ? (isNepali ? 'उपलब्ध' : 'Available') : (isNepali ? 'पाठसँग जोडिएको' : 'Lesson-linked')}
              </span>
            </section>
          );
        })}
      </div>
    </section>
  );
}
