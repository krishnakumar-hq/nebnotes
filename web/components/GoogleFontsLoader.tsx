'use client';

import { useEffect } from 'react';

const GOOGLE_FONTS_STYLESHEET = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Noto+Serif+Devanagari:wght@400;600;700&display=optional';

/** Load Devanagari fonts after the first paint so they cannot block the homepage's LCP text. */
export function GoogleFontsLoader() {
  useEffect(() => {
    if (document.querySelector('link[data-neb-google-fonts]')) return;
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = GOOGLE_FONTS_STYLESHEET;
    stylesheet.dataset.nebGoogleFonts = 'true';
    document.head.appendChild(stylesheet);
  }, []);

  return null;
}
