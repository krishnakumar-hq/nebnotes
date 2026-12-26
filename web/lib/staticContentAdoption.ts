export function staticContentBody(record: Record<string, unknown>, type: string): string {
  if (typeof record.body === 'string') return record.body;
  if (type === 'note') {
    if (typeof record.lessonText === 'string' && record.lessonText) return record.lessonText;
    const parts = [String(record.introduction || '')];
    const appendSections = (sections: unknown) => {
      if (!Array.isArray(sections)) return;
      for (const value of sections) {
        if (!value || typeof value !== 'object') continue;
        const section = value as Record<string, unknown>;
        parts.push(`## ${String(section.heading || section.title || '')}\n\n${String(section.content || '')}`);
        appendSections(section.subsections);
      }
    };
    appendSections(record.sections);
    return parts.filter(Boolean).join('\n\n');
  }
  if (type === 'question') {
    const options = Array.isArray(record.options) ? record.options.map((option) => {
      if (typeof option === 'string') return option;
      if (option && typeof option === 'object') {
        const value = option as Record<string, unknown>;
        return `${String(value.key || '')}. ${String(value.text || '')}`;
      }
      return '';
    }).filter(Boolean).join('\n') : '';
    return [
      `## Question\n\n${String(record.questionText || '')}`,
      options ? `## Options\n\n${options}` : '',
      Array.isArray(record.givenData) && record.givenData.length ? `## Given\n\n${record.givenData.map(String).join('\n')}` : '',
      typeof record.toCalculateOrProve === 'string' && record.toCalculateOrProve ? `## To calculate or prove\n\n${record.toCalculateOrProve}` : '',
      typeof record.relevantFormula === 'string' && record.relevantFormula ? `## Formula\n\n${record.relevantFormula}` : '',
      Array.isArray(record.intermediateSteps) && record.intermediateSteps.length ? `## Solution\n\n${record.intermediateSteps.map(String).join('\n\n')}` : '',
      typeof record.finalAnswer === 'string' && record.finalAnswer ? `## Final answer\n\n${record.finalAnswer}` : '',
      typeof record.correctOptionKey === 'string' ? `## Correct option\n\n${record.correctOptionKey}` : '',
      typeof record.mcqExplanation === 'string' ? `## Explanation\n\n${record.mcqExplanation}` : '',
    ].filter(Boolean).join('\n\n');
  }
  return typeof record.content === 'string' ? record.content : '';
}
