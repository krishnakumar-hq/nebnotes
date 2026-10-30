import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
const requireWeb = createRequire(new URL('../web/package.json', import.meta.url));
const ts = requireWeb('typescript');
const katex = requireWeb('katex');
const units = [...Array.from({ length: 7 }, (_, index) => `../shared/data/chemistryUnit${index + 1}Learning.ts`), '../shared/data/chemistryUnit8Learning.ts'];
const compileData = (relativePath) => {
  const source = readFileSync(new URL(relativePath, import.meta.url), 'utf8');
  const javascript = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 });
  const module = { exports: {} };
  const evaluate = runInNewContext(`(function(exports, require, module) { ${javascript}\n})`, { require: requireWeb });
  evaluate(module.exports, requireWeb, module);
  return module.exports;
};

const examples = [
  String.raw`\frac{a}{b}`,
  String.raw`\sqrt{\frac{a}{b}}`,
  String.raw`x\times y`,
  String.raw`10^{-3}`,
  String.raw`\mathrm{CO_2}`,
  String.raw`\mathrm{SO_4^{2-}}`,
  String.raw`r_A/r_B=\sqrt{M_B/M_A}`,
  String.raw`P_T=\sum_i P_i`,
  String.raw`\Delta H_{vap}`,
  String.raw`\mathrm{CuSO_4\cdot5H_2O}`,
];
for (const expression of examples) {
  assert.doesNotThrow(() => katex.renderToString(expression, { throwOnError: true, strict: 'error', output: 'htmlAndMathml' }), `KaTeX renders ${expression}`);
}

function walk(value, path, strings) {
  if (typeof value === 'string') strings.push({ value, path });
  else if (Array.isArray(value)) value.forEach((item, index) => walk(item, `${path}[${index}]`, strings));
  else if (value && typeof value === 'object') Object.entries(value).forEach(([key, item]) => walk(item, `${path}.${key}`, strings));
}

let expressionCount = 0;
const errors = [];
for (const [unitIndex, modulePath] of units.entries()) {
  const data = compileData(modulePath);
  const strings = [];
  walk(data, `Unit ${unitIndex + 1}`, strings);
  for (const { value, path } of strings) {
    if (!value.includes('$')) continue;
    const badEscape = /[\u0008\u0009\u000b\u000c\r]/.exec(value);
    if (badEscape) errors.push(`${path} contains a JavaScript escape control character near ${JSON.stringify(value.slice(Math.max(0, badEscape.index - 24), badEscape.index + 40))}`);
    const pattern = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)|\$\$([\s\S]*?)\$\$|\$([^$\n]+?)\$/g;
    for (const match of value.matchAll(pattern)) {
      const expression = match[1] ?? match[2] ?? match[3] ?? match[4];
      const lostCommand = /(?:^|[^\\A-Za-z])(?:imes|sqrt|frac|mathrm|text|propto|rightarrow|cdot|Delta|approx|pm|neq|leq|geq|infty)(?=\s*(?:[{\\]|[A-Za-z0-9]))/i.exec(expression);
      if (lostCommand) errors.push(`${path}: likely lost LaTeX command escape near ${JSON.stringify(expression.slice(Math.max(0, lostCommand.index - 20), lostCommand.index + 36))}`);
      const lostSum = /(?:^|[^\\A-Za-z])sum\s+[A-Z](?:[A-Za-z_]|\b)/.exec(expression);
      if (lostSum) errors.push(`${path}: likely lost LaTeX summation command escape near ${JSON.stringify(expression.slice(Math.max(0, lostSum.index - 20), lostSum.index + 36))}`);
      try {
        katex.renderToString(expression, { throwOnError: true, strict: 'error', output: 'htmlAndMathml' });
        expressionCount += 1;
      } catch (error) {
        errors.push(`${path}: ${error.message}; expression=${JSON.stringify(expression)}`);
      }
    }
  }
}
assert.deepEqual(errors, [], errors.join('\n'));
assert.ok(expressionCount > 100, `expected a broad Chemistry expression audit, saw ${expressionCount}`);
console.log(`Chemistry math rendering verification passed: ${examples.length} renderer fixtures and ${expressionCount} expressions from Units 1–8 rendered without malformed commands or lost JavaScript escapes.`);
