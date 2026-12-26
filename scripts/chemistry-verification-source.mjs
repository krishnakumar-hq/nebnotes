import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Source verification covers both the public lesson data and its server-only MCQ bank.
export function readChemistryLearning(path) {
  const filename = path instanceof URL ? fileURLToPath(path) : path;
  const source = readFileSync(filename, 'utf8');
  const bank = filename.replace(/chemistryUnit(\d+)Learning\.ts$/, 'chemistryUnit$1Mcqs.server.ts');
  return bank !== filename && existsSync(bank) ? source + '\n' + readFileSync(bank, 'utf8') : source;
}
