import React from 'react';
import { GlossaryBrowser } from '../../components/GlossaryBrowser';
import { CURRICULUM_GLOSSARY_ENTRIES } from '../../lib/curriculumGlossary';

export default function GlossaryPage() {
  return <GlossaryBrowser entries={CURRICULUM_GLOSSARY_ENTRIES} />;
}
