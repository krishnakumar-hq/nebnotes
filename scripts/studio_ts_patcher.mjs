#!/usr/bin/env node
/**
 * AST-safe TypeScript static array patcher for NEB Notes Python Studio.
 * Uses the repository's TypeScript Compiler API (no fragile regex replacements).
 *
 * Usage:
 *   node scripts/studio_ts_patcher.mjs <filePath> <mode: update|insert|inspect> [recordJsonPath]
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
function loadTypeScript() {
  const candidates = [
    path.resolve('web/node_modules/typescript'),
    path.resolve('node_modules/typescript'),
    path.resolve('../EduAPP/web/node_modules/typescript'),
    path.resolve('../EduAPP/node_modules/typescript'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return require(c);
  }
  throw new Error('TypeScript compiler package not found in web/node_modules.');
}

function getPropName(ts, nameNode) {
  if (!nameNode) return '';
  if (ts.isIdentifier(nameNode) || ts.isStringLiteral(nameNode) || ts.isNumericLiteral(nameNode)) {
    return String(nameNode.text);
  }
  return '';
}

function findExportedArrays(ts, sourceFile) {
  const arrays = [];
  for (const stmt of sourceFile.statements) {
    if (!ts.isVariableStatement(stmt)) continue;
    const isExported = stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (!isExported) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (decl.initializer && ts.isArrayLiteralExpression(decl.initializer)) {
        arrays.push({ name: decl.name.getText(sourceFile), node: decl.initializer });
      }
    }
  }
  return arrays;
}

function formatValue(val, indent = 4) {
  const json = JSON.stringify(val, null, 2);
  const pad = ' '.repeat(indent);
  return json
    .split('\n')
    .map((line, idx) => (idx === 0 ? line : `${pad}${line}`))
    .join('\n');
}

function main() {
  const [, , filePathArg, mode = 'inspect', recordJsonPath] = process.argv;
  if (!filePathArg) {
    console.log(JSON.stringify({ ok: false, readOnly: true, reason: 'Missing target TypeScript file path.' }));
    process.exit(1);
  }

  const ts = loadTypeScript();
  const absPath = path.resolve(filePathArg);
  const sourceText = fs.readFileSync(absPath, 'utf8');
  const sf = ts.createSourceFile(absPath, sourceText, ts.ScriptTarget.Latest, true);
  const arrays = findExportedArrays(ts, sf);

  if (arrays.length === 0) {
    console.log(JSON.stringify({ ok: false, readOnly: true, reason: 'No top-level exported array literal found in module.' }));
    process.exit(mode === 'inspect' ? 0 : 2);
  }

  const targetArray = arrays[0];
  const ids = [];
  const objById = new Map();
  let hasSpread = false;

  for (const el of targetArray.node.elements) {
    if (ts.isSpreadElement(el)) {
      hasSpread = true;
      continue;
    }
    if (!ts.isObjectLiteralExpression(el)) continue;
    for (const prop of el.properties) {
      if (ts.isPropertyAssignment(prop) && getPropName(ts, prop.name) === 'id' && ts.isStringLiteral(prop.initializer)) {
        const idVal = prop.initializer.text;
        ids.push(idVal);
        objById.set(idVal, el);
        break;
      }
    }
  }

  if (mode === 'inspect') {
    console.log(JSON.stringify({ ok: true, exportName: targetArray.name, count: ids.length, hasSpread, readOnly: hasSpread && ids.length === 0 }));
    return;
  }

  if (!recordJsonPath) {
    console.log(JSON.stringify({ ok: false, readOnly: true, reason: 'Missing record JSON path.' }));
    process.exit(1);
  }
  const record = JSON.parse(fs.readFileSync(path.resolve(recordJsonPath), 'utf8'));
  const recordId = String(record.id || '').trim();
  if (!recordId) {
    console.log(JSON.stringify({ ok: false, readOnly: true, reason: 'Record must have a non-empty id.' }));
    process.exit(1);
  }

  if (mode === 'insert') {
    if (objById.has(recordId)) {
      console.log(JSON.stringify({ ok: false, readOnly: false, reason: `Duplicate record ID '${recordId}' already exists in ${targetArray.name}.` }));
      process.exit(1);
    }
    const closeBracketPos = targetArray.node.getEnd() - 1;
    const hasElements = targetArray.node.elements.length > 0;
    const prefix = hasElements ? ',\n  ' : '\n  ';
    const insertion = `${prefix}${formatValue(record, 2)}\n`;
    const nextText = sourceText.slice(0, closeBracketPos) + insertion + sourceText.slice(closeBracketPos);
    fs.writeFileSync(absPath, nextText, 'utf8');
    console.log(JSON.stringify({ ok: true, action: 'inserted', exportName: targetArray.name, id: recordId }));
    return;
  }

  if (mode === 'update') {
    const existingNode = objById.get(recordId);
    if (!existingNode) {
      console.log(JSON.stringify({ ok: false, readOnly: true, reason: `Record '${recordId}' was not found as a static object literal in ${targetArray.name}.` }));
      process.exit(2);
    }
    const start = existingNode.getStart(sf);
    const end = existingNode.getEnd();
    const nextText = sourceText.slice(0, start) + formatValue(record, 2) + sourceText.slice(end);
    fs.writeFileSync(absPath, nextText, 'utf8');
    console.log(JSON.stringify({ ok: true, action: 'updated', exportName: targetArray.name, id: recordId }));
    return;
  }

  console.log(JSON.stringify({ ok: false, readOnly: true, reason: `Unknown mode '${mode}'.` }));
  process.exit(1);
}

main();
