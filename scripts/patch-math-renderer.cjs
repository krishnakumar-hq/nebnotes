const fs = require('fs');
const path = 'web/components/MathRenderer.tsx';
let code = fs.readFileSync(path, 'utf8');

const oldBlock = "  const isInlineFormula = inline && !rawText.includes('$');\r\n  const normalizedContent = isInlineFormula ? ('$' + rawText + '$') : rawText;";
const oldBlockLF = "  const isInlineFormula = inline && !rawText.includes('$');\n  const normalizedContent = isInlineFormula ? ('$' + rawText + '$') : rawText;";

const newBlock = "  // Only auto-wrap in dollar delimiters if math formula was explicitly provided without delimiters via math prop\r\n  const isExplicitMathOnly = !content && Boolean(math) && !rawText.includes('$') && !rawText.includes('\\\\(');\r\n  const normalizedContent = isExplicitMathOnly ? ('$' + rawText + '$') : rawText;";
const newBlockLF = "  // Only auto-wrap in dollar delimiters if math formula was explicitly provided without delimiters via math prop\n  const isExplicitMathOnly = !content && Boolean(math) && !rawText.includes('$') && !rawText.includes('\\\\(');\n  const normalizedContent = isExplicitMathOnly ? ('$' + rawText + '$') : rawText;";

if (code.includes(oldBlock)) {
  code = code.replace(oldBlock, () => newBlock);
  fs.writeFileSync(path, code, 'utf8');
  console.log('MathRenderer patched successfully (CRLF).');
} else if (code.includes(oldBlockLF)) {
  code = code.replace(oldBlockLF, () => newBlockLF);
  fs.writeFileSync(path, code, 'utf8');
  console.log('MathRenderer patched successfully (LF).');
} else {
  console.error('Target not found!');
  process.exit(1);
}
