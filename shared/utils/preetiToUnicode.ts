/**
 * Preeti to Unicode Devanagari Normalization Utility
 *
 * Designed for legacy CDC / NEB examination papers, curriculum specifications,
 * and past question archives originally published in Preeti ASCII font.
 */

// Mapping of multi-character Preeti sequences
const MULTI_PREETI_MAP: [string, string][] = [
  // Compound vowels
  ['cf}', 'औ'],
  ['cf]', 'ओ'],
  ['cf', 'आ'],
  ['O{', 'ई'],
  ['L{', 'ीर्'],
  ['pm', 'ऊ'],
  ['P}', 'ऐ'],
  ['c+', 'अं'],
  ['c', 'अ'],
  ['O', 'इ'],
  ['p', 'उ'],
  ['P', 'ए'],

  // Special conjuncts & ligatures
  ['qm', 'फ'],
  ['km', 'फ'],
  ['em', 'झ'],
  ['If', 'क्ष'],
  ['q', 'त्र'],
  ['1', 'ज्ञ'],
  ['4', 'द्ध'],
  ['2', 'द्व'],
  ['B', 'द्य'],
  ['¿', 'द्य'],
  ['≈', 'द्व'],
  ['¥', 'ध्य'],
  ['µ', 'ष्ट'],
  ['§', 'ष्ठ'],
  ['>', 'श्र'],
];

// Single Preeti characters to Unicode
const SINGLE_PREETI_MAP: Record<string, string> = {
  // Consonants (full)
  's': 'क',
  'v': 'ख',
  'u': 'ग',
  '3': 'घ',
  'ª': 'ङ',
  'r': 'च',
  '5': 'छ',
  'h': 'ज',
  '~': 'ञ',
  '6': 'ट',
  '7': 'ठ',
  '8': 'ड',
  '9': 'ढ',
  '0': 'ण',
  't': 'त',
  'y': 'थ',
  'b': 'द',
  'w': 'ध',
  'g': 'न',
  'k': 'प',
  'a': 'ब',
  'e': 'भ',
  'd': 'म',
  'o': 'य',
  '/': 'र',
  'n': 'ल',
  'j': 'व',
  'z': 'श',
  'if': 'ष',
  ';': 'स',
  'x': 'ह',

  // Half Consonants (with halanta)
  'S': 'क्',
  'V': 'ख्',
  'U': 'ग्',
  'R': 'च्',
  'H': 'ज्',
  'T': 'त्',
  'Y': 'थ्',
  'W': 'ध्',
  'G': 'न्',
  'K': 'प्',
  'A': 'ब्',
  'E': 'भ्',
  'D': 'म्',
  'N': 'ल्',
  'Z': 'श्',
  'i': 'ष्',
  ':': 'स्',
  'X': 'ह्',

  // Matras
  'f': 'ा',
  'L': 'ी',
  "'": 'ु',
  '"': 'ू',
  ']': 'े',
  '}': 'ै',
  '[': 'ृ',
  '|': '्र',
  '«': '्र',
  '+': 'ं',
  'F': 'ँ',
  'M': 'ः',

  // Digits
  '!': '१',
  '@': '२',
  '#': '३',
  '$': '४',
  '%': '५',
  '^': '६',
  '&': '७',
  '*': '८',
  '(': '९',
  ')': '०',

  // Punctuation
  '.': '।',
  '\\': '्',
};

/**
 * Converts text encoded in legacy Preeti ASCII font into standard UTF-8 Devanagari Unicode.
 */
export function preetiToUnicode(text: string): string {
  if (!text) return '';

  let converted = text;

  // Step 1: Pre-process special complex ligatures
  converted = converted.replace(/I{f/g, 'र्क्ष');
  converted = converted.replace(/I\+/g, 'ं');

  // Replace multi-char matches first
  for (const [preeti, unicode] of MULTI_PREETI_MAP) {
    converted = converted.split(preeti).join(unicode);
  }

  // Step 2: Fix 'l' (chhoti i matra 'ि').
  // In Preeti, 'l' precedes the consonant/cluster it attaches to (e.g., 'ls' -> 'कि')
  // We match 'l' followed by an optional half consonant and a consonant, and swap them.
  // Preeti consonant chars: [s,v,u,3,ª,r,5,h,~,6,7,8,9,0,t,y,b,w,g,k,a,e,d,o,/,n,j,z,x,q,1,4,2,B,>,क-ह]
  const halantCluster = '([SVRHTYWGKAEEDLZi:X]|[\u0915-\u0939]्)?([svu3ªr5h~67890tybwgkaedojn/zxq142B>]|[\u0915-\u0939])';
  const reI = new RegExp('l' + halantCluster, 'g');
  converted = converted.replace(reI, '$1$2l');

  // Step 3: Map individual characters
  let charArray = Array.from(converted);
  let mapped = '';
  for (let i = 0; i < charArray.length; i++) {
    const ch = charArray[i];
    if (ch === 'l') {
      mapped += 'ि';
    } else if (SINGLE_PREETI_MAP[ch] !== undefined) {
      mapped += SINGLE_PREETI_MAP[ch];
    } else {
      mapped += ch;
    }
  }
  converted = mapped;

  // Step 4: Fix Reph '{'.
  // In Preeti, '{' comes after the consonant/matra, but in Unicode it is 'र्' BEFORE the base consonant.
  // Match: (Base Consonant + optional matra) followed by '{'
  // Unicode consonants: \u0915-\u0939, matras: \u093E-\u094C\u0902\u0901
  const devanagariConsonants = '[\u0915-\u0939]';
  const devanagariMatras = '[\u093E-\u094C\u0901\u0902\u0903\u094D]';
  const reReph = new RegExp(`(${devanagariConsonants}(?:्${devanagariConsonants})*(?:${devanagariMatras})*)\\{`, 'g');
  converted = converted.replace(reReph, 'र्$1');

  // Step 5: Clean up double dandas
  converted = converted.replace(/।।/g, '॥');

  return converted;
}

/**
 * Checks if a string contains typical Preeti font sequences
 */
export function isLikelyPreeti(text: string): boolean {
  if (!text || text.length < 3) return false;
  // If it already contains Devanagari Unicode, it's not raw Preeti
  if (/[\u0900-\u097F]/.test(text)) return false;
  // Check for signature Preeti patterns: e.g. 's]Gb|', 'g]kfn', 'lks', 'cf]', 'c+'
  return /[s|v|u|r|k|d|n|g][\]\}][Gb|fn|f]/.test(text) || /l[svukdn]/.test(text) || /cf[\]\}]/.test(text);
}
