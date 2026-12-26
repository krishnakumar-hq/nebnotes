const TEX_COMMANDS =
  "(?:left|right|frac|dfrac|tfrac|sqrt|text|textbf|mathrm|mathbf|mathit|mathbb|mathcal|boxed|overline|underline|vec|hat|widehat|widetilde|sin|cos|tan|sec|csc|cot|log|ln|sum|int|prod|lim|cdot|times|div|rightarrow|leftarrow|Rightarrow|Leftrightarrow|leftrightarrow|neq|ne|leq|le|geq|ge|infty|pi|theta|alpha|beta|gamma|Delta|forall|exists|in|notin|subset|subseteq|cup|cap|circ|bullet|begin|end|quad|qquad|iff|implies|approx|equiv|propto|pm|mp|partial|nabla|operatorname)";

function normalizeMathSegment(segment: string): string {
  let value = segment;
  value = value.replace(/\\\\(?=\[(?![0-9.]+(?:pt|em|px|ex|mm|cm)\]))/g, "\\");
  value = value.replace(/\\\\(?=[\]\(\){}])/g, "\\");
  value = value.replace(/\\\\(?=(?:left|right|frac|dfrac|tfrac|sqrt|text|textbf|mathrm|mathbf|mathit|mathbb|mathcal|boxed|overline|underline|vec|hat|widehat|widetilde|sin|cos|tan|sec|csc|cot|log|ln|sum|int|prod|lim|cdot|times|div|rightarrow|leftarrow|Rightarrow|Leftrightarrow|leftrightarrow|neq|ne|leq|le|geq|ge|infty|pi|theta|alpha|beta|gamma|Delta|forall|exists|in|notin|subset|subseteq|cup|cap|circ|bullet|begin|end|quad|qquad|iff|implies|approx|equiv|propto|pm|mp|partial|nabla|operatorname)\b)/g, "\\");
  return value;
}

/**
 * Converts legacy escaped line separators to real newlines while preserving TeX commands
 * whose names begin with the characters "\\n".
 */
export function normalizeLegacyEscapedNewlines(content: string): string {
  return content.replace(
    /\\n(?!(?:eq|u|abla|otin|ot|ewline|oindent|ormalsize)\b)/g,
    '\n'
  );
}

/**
 * Repairs double-escaped TeX delimiters and known commands from JSON content.
 * Fenced and inline code spans are left unchanged.
 */
export function normalizeStoredLatex(content: string): string {
  if (!content) return "";
  const lines = content.split(/(\r?\n)/);
  let inFence = false;
  let fenceChar = "";
  let fenceLength = 0;

  return lines.map((line) => {
    if (line === "\n" || line === "\r\n" || line === "\r") return line;
    const fence = line.match(/^\s*(\x60{3,}|~{3,})/);
    if (fence) {
      const marker = fence[1];
      if (!inFence) {
        inFence = true;
        fenceChar = marker[0];
        fenceLength = marker.length;
      } else if (marker[0] === fenceChar && marker.length >= fenceLength) {
        inFence = false;
        fenceChar = "";
        fenceLength = 0;
      }
      return line;
    }
    if (inFence) return line;
    const parts = line.split(/(\x60+[^\x60]*\x60+)/g);
    return parts.map((part, index) => index % 2 === 0 ? normalizeMathSegment(part) : part).join("");
  }).join("");
}
