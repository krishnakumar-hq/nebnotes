#!/usr/bin/env node
/**
 * Creates a current curriculum catalogue for the local universal Notes editor.
 * The catalogue is written to the user's profile, not into the repository.
 */
import { writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { GRADES, SUBJECTS, CHAPTERS } from '../shared/data/curriculum';

const payload = {
  grades: GRADES,
  subjects: SUBJECTS,
  chapters: CHAPTERS,
  generatedAt: new Date().toISOString(),
};
const destination = join(homedir(), '.nebnotes-notes-editor-catalog.json');
writeFileSync(destination, JSON.stringify(payload), 'utf8');
process.stdout.write(`Notes editor catalogue written: ${destination}\n`);
