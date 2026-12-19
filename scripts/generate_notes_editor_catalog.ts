#!/usr/bin/env node
/**
 * Creates a current curriculum catalogue for the local universal Notes editor.
 * The catalogue is written to the user's profile, not into the repository.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { GRADES, SUBJECTS, CHAPTERS } from '../shared/data/curriculum';

const payload = {
  grades: GRADES,
  subjects: SUBJECTS,
  chapters: CHAPTERS,
  generatedAt: new Date().toISOString(),
};
const destination = resolve(process.env.NEBNOTES_EDITOR_CATALOG_PATH || join(homedir(), '.nebnotes-notes-editor-catalog.json'));
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, JSON.stringify(payload), 'utf8');
process.stdout.write(`Notes editor catalogue written: ${destination}\n`);
