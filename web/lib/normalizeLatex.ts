/**
 * Normalizes over-escaped LaTeX copied through JSON / Markdown pipelines.
 * A single backslash is canonical. Double backslashes are retained only for
 * TeX row breaks (before a newline or a numeric spacing option such as [8pt]).
 */
export function normalizeLatexBackslashes(input: string): string {
  let output = '';
  for (let i = 0; i < input.length;) {
    if (input[i] !== '\\') {
      output += input[i++];
      continue;
    }
    let end = i;
    while (end < input.length && input[end] === '\\') end++;
    const count = end - i;
    const next = input.slice(end);
    const rowBreak = next.startsWith('\n') || next.startsWith('\r')
      || /^\[[0-9.]+(?:pt|em|px|ex|mm|cm)\]/.test(next);
    output += count === 1 ? '\\' : (rowBreak ? '\\\\' : '\\');
    i = end;
  }
  return output;
}
/**
 * Brace unambiguous plain-text integer superscripts before passing a math expression to KaTeX.
 * Existing braced exponents and LaTeX commands are preserved.
 */
export function normalizePlainMathExponents(input: string): string {
  return input.replace(/([A-Za-z0-9])\s*\^\s*([+-]?\d+)(?![\w}])/g, '$1^{$2}');
}
