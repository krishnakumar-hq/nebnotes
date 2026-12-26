import katex from 'katex';
import { cleanMath } from './cleanMath';

export type EditorMathIssue = { offset: number; message: string };

/** Validate explicitly delimited math without changing the author's source. */
export function editorMathIssues(source: string): EditorMathIssue[] {
  const issues: EditorMathIssue[] = [];
  const delimiters = /(?<!\\)(\$\$|\$|\\\(|\\\[)/g;
  // Markdown code is literal and must not be interpreted as mathematics.
  const masked = source.replace(/```[\s\S]*?(?:```|$)|`[^`\n]*`/g, (part) => ' '.repeat(part.length));
  let match: RegExpExecArray | null;
  while ((match = delimiters.exec(masked))) {
    const open = match[0];
    const close = open === '\\(' ? '\\)' : open === '\\[' ? '\\]' : open;
    const start = delimiters.lastIndex;
    let end = masked.indexOf(close, start);
    while (end >= 0 && masked[end - 1] === '\\' && close.startsWith('$')) end = masked.indexOf(close, end + close.length);
    if (end < 0 || (open === '$' && masked.slice(start, end).includes('\n'))) {
      // A dollar amount without a closing math delimiter is ordinary prose.
      if (open === '$' && /^\d+(?:\.\d{2})?(?![\w\\^_])/.test(masked.slice(start))) continue;
      issues.push({ offset: match.index, message: 'Missing closing delimiter ' + close + '.' });
      continue;
    }
    const formula = source.slice(start, end);
    try {
      katex.renderToString(cleanMath(formula), { displayMode: open === '$$' || open === '\\[', throwOnError: true, strict: false, trust: false, maxSize: 500, maxExpand: 1000 });
    } catch (error) {
      issues.push({ offset: match.index, message: error instanceof Error ? error.message : 'Formula could not be rendered.' });
    }
    delimiters.lastIndex = end + close.length;
  }
  return issues;
}
