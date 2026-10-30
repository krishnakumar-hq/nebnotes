type ChemistryReferenceLessonVisualProps = {
  variant: 'english' | 'nepali';
  lessonTitle: string;
  sectionLabel: string;
};

const ENGLISH_TOPICS = ['Read closely', 'Notice form', 'Build meaning', 'Write clearly'];
const NEPALI_TOPICS = ['पाठ बुझौँ', 'शब्द चिनौँ', 'भाव टिपौँ', 'उत्तर लेखौँ'];

const EnglishVisual = () => (
  <div className="chemistry-reference-visual" aria-label="Lesson study visual">
    <div className="chemistry-reference-visual-grid">
      {[
        ['R', 'Reading', 'Follow the text'],
        ['F', 'Form', 'Notice structure'],
        ['M', 'Meaning', 'Connect ideas'],
        ['W', 'Writing', 'Express clearly'],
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

const NepaliVisual = () => (
  <div className="chemistry-reference-visual chemistry-reference-visual-nepali" aria-label="पाठ अध्ययन दृश्य">
    <div className="chemistry-reference-visual-grid">
      {[
        ['प', 'पाठ', 'अर्थ बुझौँ'],
        ['श', 'शब्द', 'भाषा चिनौँ'],
        ['भा', 'भाव', 'विचार टिपौँ'],
        ['उ', 'उत्तर', 'अभिव्यक्त गरौँ'],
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
    <p className="chemistry-reference-visual-caption">यस पाठलाई पढ्ने चार तरिका</p>
  </div>
);

export function ChemistryReferenceLessonVisual({
  variant,
  lessonTitle,
  sectionLabel,
}: ChemistryReferenceLessonVisualProps) {
  const isNepali = variant === 'nepali';
  const topics = isNepali ? NEPALI_TOPICS : ENGLISH_TOPICS;

  return (
    <section className="chemistry-reference-hero">
      <div className="chemistry-reference-hero-glow" aria-hidden="true" />
      <div className="chemistry-reference-hero-copy">
        <div className="chemistry-reference-badges">
          <span>Grade 11 {isNepali ? 'Nepali' : 'English'}</span>
          <span>{sectionLabel}</span>
        </div>
        <h2>{lessonTitle}</h2>
        <p>
          {isNepali
            ? 'पाठका मुख्य विचार, भाषा र अभ्यासलाई एउटै अध्ययन प्रवाहमा जोडेर बुझौँ।'
            : 'Read the lesson, notice its craft, connect its ideas, and turn understanding into clear answers.'}
        </p>
        <div className="chemistry-reference-topic-list">
          {topics.map((topic) => <span key={topic}>{topic}</span>)}
        </div>
        <div className="chemistry-reference-stats">
          <span>{isNepali ? '४ अध्ययन खण्ड' : '4 study sections'}</span>
          <span>{isNepali ? 'प्रश्न र उत्तर' : 'Questions & answers'}</span>
          <span>{isNepali ? 'परीक्षा तयारी' : 'Exam preparation'}</span>
        </div>
      </div>
      {isNepali
        ? <NepaliVisual />
        : <EnglishVisual />}
    </section>
  );
}
