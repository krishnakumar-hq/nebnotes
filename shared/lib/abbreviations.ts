export interface GlossaryTerm {
  term: string;
  definition: string;
  nepaliTerm?: string;
}

function cleanText(value: string): string {
  return String(value || "")
    .replace(/[*_\u0060]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[;,:]\s*$/, "");
}

export function isAbbreviationTerm(term: string): boolean {
  const value = cleanText(term);
  return (
    value.length >= 2 &&
    value.length <= 14 &&
    /[A-Z]/.test(value) &&
    value === value.toUpperCase() &&
    /^[A-Z0-9][A-Z0-9/&.+-]*$/.test(value)
  );
}

export function mergeGlossaryTerms(entries: readonly GlossaryTerm[]): GlossaryTerm[] {
  const unique = new Map<string, GlossaryTerm>();
  for (const entry of entries) {
    const term = cleanText(entry.term);
    const definition = cleanText(entry.definition);
    if (!term || !definition) continue;
    const key = term.toLocaleLowerCase() + "::" + definition.toLocaleLowerCase();
    if (!unique.has(key)) {
      unique.set(key, {
        term,
        definition,
        ...(entry.nepaliTerm ? { nepaliTerm: cleanText(entry.nepaliTerm) } : {}),
      });
    }
  }

  const result: GlossaryTerm[] = [];
  unique.forEach((entry) => result.push(entry));
  return result.sort((a, b) => {
    const abbreviationOrder = Number(isAbbreviationTerm(b.term)) - Number(isAbbreviationTerm(a.term));
    return abbreviationOrder || a.term.localeCompare(b.term);
  });
}

/**
 * Extracts only explicit full-form patterns already present in authored lesson text.
 * This is deterministic parsing; it does not generate or guess expansions.
 */
export function extractAbbreviationsFromText(text: string): GlossaryTerm[] {
  const source = String(text || "");
  const found: GlossaryTerm[] = [];

  const add = (termValue: string, definitionValue: string) => {
    const term = cleanText(termValue).toUpperCase();
    const definition = cleanText(definitionValue).replace(/^(?:the|an|a)\s+/i, '');
    if (!isAbbreviationTerm(term) || !definition || definition.length > 160) return;
    if (!/[a-z]/.test(definition) || isAbbreviationTerm(definition)) return;
    // "Graphics Card" describes a device, not the expansion of GPU.
    if (term === 'GPU' && /^graphics card$/i.test(definition)) return;
    found.push({ term, definition });
  };

  const termBeforeExpansion = /\b([A-Z][A-Z0-9/&.+-]{1,11})\s*\(([^()\n]{3,120})\)/g;
  let match: RegExpExecArray | null;
  while ((match = termBeforeExpansion.exec(source)) !== null) add(match[1], match[2]);

  const expansionBeforeTerm = /\b([A-Za-z][A-Za-z0-9 /&,-]{4,90})\s*\(([A-Z][A-Z0-9/&.+-]{1,11})\)/g;
  match = null;
  while ((match = expansionBeforeTerm.exec(source)) !== null) add(match[2], match[1]);

  const standFor = /\b([A-Z][A-Z0-9/&.+-]{1,11})\s+(?:stands?|stand)\s+for\s+([^.;\n]{3,140})/gi;
  match = null;
  while ((match = standFor.exec(source)) !== null) add(match[1], match[2]);

  const abbreviationFor = /\b([A-Z][A-Z0-9/&.+-]{1,11})\s+is\s+(?:an?\s+)?(?:abbreviation|acronym)\s+for\s+([^.;\n]{3,140})/gi;
  match = null;
  while ((match = abbreviationFor.exec(source)) !== null) add(match[1], match[2]);

  const shortFor = /\b([A-Z][A-Z0-9/&.+-]{1,11})\s+is\s+short\s+for\s+([^.;\n]{3,140})/gi;
  match = null;
  while ((match = shortFor.exec(source)) !== null) add(match[1], match[2]);

  return mergeGlossaryTerms(found);
}
