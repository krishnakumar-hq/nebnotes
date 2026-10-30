type LessonContentVisualProps = {
  kind: 'reading' | 'summary' | 'vocabulary' | 'comprehension' | 'critical-thinking' | 'grammar' | 'writing' | 'revision';
  nepali?: boolean;
  label?: string;
};

const COPY = {
  reading: { en: 'Read the passage', ne: 'पाठ पढौँ' },
  summary: { en: 'Connect the main ideas', ne: 'मुख्य विचार जोडौँ' },
  vocabulary: { en: 'Build vocabulary', ne: 'शब्दभण्डार बनाऔँ' },
  comprehension: { en: 'Find evidence in the text', ne: 'पाठबाट प्रमाण खोजौँ' },
  'critical-thinking': { en: 'Think beyond recall', ne: 'गहिरो सोचौँ' },
  grammar: { en: 'Notice the language pattern', ne: 'भाषिक संरचना चिनौँ' },
  writing: { en: 'Shape a clear response', ne: 'स्पष्ट उत्तर लेखौँ' },
  revision: { en: 'Review and retrieve', ne: 'पुनरावृत्ति गरौँ' },
} as const;

function VisualMark({ kind }: Pick<LessonContentVisualProps, 'kind'>) {
  if (kind === 'reading') {
    return (
      <svg viewBox="0 0 120 64" className="lesson-content-visual-mark" aria-hidden="true">
        <path className="lesson-content-visual-stroke" d="M12 16 H52 Q60 16 60 24 V52 Q52 44 12 48 Z M108 16 H68 Q60 16 60 24 V52 Q68 44 108 48 Z" />
        <path className="lesson-content-visual-stroke lesson-content-visual-stroke-alt" d="M22 28 H48 M72 28 H98 M22 36 H45 M75 36 H98" />
      </svg>
    );
  }
  if (kind === 'summary' || kind === 'critical-thinking') {
    return (
      <svg viewBox="0 0 120 64" className="lesson-content-visual-mark" aria-hidden="true">
        <circle className="lesson-content-visual-node" cx="60" cy="32" r="10" />
        <circle className="lesson-content-visual-node lesson-content-visual-node-alt" cx="22" cy="14" r="7" />
        <circle className="lesson-content-visual-node lesson-content-visual-node-alt" cx="98" cy="14" r="7" />
        <circle className="lesson-content-visual-node lesson-content-visual-node-alt" cx="22" cy="50" r="7" />
        <circle className="lesson-content-visual-node lesson-content-visual-node-alt" cx="98" cy="50" r="7" />
        <path className="lesson-content-visual-stroke" d="M52 27 L28 17 M68 27 L92 17 M52 37 L28 47 M68 37 L92 47" />
      </svg>
    );
  }
  if (kind === 'grammar' || kind === 'writing') {
    return (
      <svg viewBox="0 0 120 64" className="lesson-content-visual-mark" aria-hidden="true">
        <path className="lesson-content-visual-stroke" d="M12 20 H42 M12 32 H54 M12 44 H36" />
        <path className="lesson-content-visual-stroke lesson-content-visual-stroke-alt" d="M72 20 L84 32 L108 12 M72 44 H108" />
        <circle className="lesson-content-visual-node" cx="60" cy="32" r="5" />
      </svg>
    );
  }
  if (kind === 'revision') {
    return (
      <svg viewBox="0 0 120 64" className="lesson-content-visual-mark" aria-hidden="true">
        <path className="lesson-content-visual-stroke" d="M26 42 A24 24 0 1 1 92 25" />
        <path className="lesson-content-visual-stroke lesson-content-visual-stroke-alt" d="M92 25 V12 M92 25 H78" />
        <circle className="lesson-content-visual-node" cx="26" cy="42" r="5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 64" className="lesson-content-visual-mark" aria-hidden="true">
      <path className="lesson-content-visual-stroke" d="M14 44 L34 20 L56 38 L80 14 L106 34" />
      <circle className="lesson-content-visual-node" cx="34" cy="20" r="6" />
      <circle className="lesson-content-visual-node lesson-content-visual-node-alt" cx="80" cy="14" r="6" />
    </svg>
  );
}

export function LessonContentVisual({ kind, nepali = false, label }: LessonContentVisualProps) {
  const text = COPY[kind][nepali ? 'ne' : 'en'];
  return (
    <div className={`lesson-content-visual lesson-content-visual-${kind}`} aria-label={text}>
      <VisualMark kind={kind} />
      <div>
        <span className="lesson-content-visual-kicker">{label || (nepali ? 'अध्ययन खण्ड' : 'Study section')}</span>
        <strong>{text}</strong>
      </div>
    </div>
  );
}
