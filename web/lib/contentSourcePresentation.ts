export type PaperSourceKind =
  | 'institution_document'
  | 'institution_page'
  | 'institution_portal'
  | 'third_party'
  | 'possible_textbook'
  | 'site_file'
  | 'missing';

export interface PaperSourcePresentation {
  kind: PaperSourceKind;
  label: string;
  description: string;
  host?: string;
  url?: string;
}

const isInstitutionHost = (hostname: string) => {
  const host = hostname.toLowerCase();
  return host === 'gov.np'
    || host.endsWith('.gov.np')
    || host === 'tu.edu.np'
    || host.endsWith('.tu.edu.np');
};

export function getPaperSourcePresentation(sourceUrl?: string, sourceContext = ''): PaperSourcePresentation {
  if (!sourceUrl?.trim()) {
    return {
      kind: 'missing',
      label: 'Source link not recorded',
      description: 'No source link is recorded for this paper. Its issuing source has not been established here.',
    };
  }

  let url: URL;
  try {
    url = new URL(sourceUrl, 'https://nebnotes.pages.dev');
  } catch {
    return {
      kind: 'missing',
      label: 'Source link could not be checked',
      description: 'The recorded source address is not a valid web link.',
    };
  }

  if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) {
    return {
      kind: 'missing',
      label: 'Source link could not be checked',
      description: 'Only ordinary HTTP or HTTPS source links can be opened from this resource record.',
    };
  }

  const filename = (() => {
    try {
      return decodeURIComponent(url.pathname.split('/').pop() || '');
    } catch {
      return url.pathname.split('/').pop() || '';
    }
  })();
  if (
    /(^|[-_\s])(textbook|text-book|book)(?=$|[-_.\s])/i.test(filename)
    || /\btextbook\b/i.test(sourceContext)
  ) {
    return {
      kind: 'possible_textbook',
      label: 'Possible textbook link — review required',
      description: 'The file name or accompanying paper notes point to a textbook or book reference rather than a clearly identified model question paper. This does not establish the paper’s official origin, so the link is withheld from this listing until the source is reviewed.',
      host: url.hostname,
    };
  }

  if (url.hostname === 'nebnotes.pages.dev') {
    return {
      kind: 'site_file',
      label: 'NEB Notes-hosted file',
      description: 'This file is hosted by NEB Notes Nepal. The hosting location alone does not establish who originally created or owns the material.',
      host: url.hostname,
      url: url.toString(),
    };
  }

  const host = url.hostname.toLowerCase();
  if (isInstitutionHost(host)) {
    const isPortal = (url.pathname === '/' || url.pathname === '') && !url.search;
    if (isPortal) {
      return {
        kind: 'institution_portal',
        label: 'Official portal only — not the exact paper',
        description: 'This opens a general government or university portal, not the specific paper. It cannot independently verify this paper.',
        host,
        url: url.toString(),
      };
    }

    const isPdf = url.pathname.toLowerCase().endsWith('.pdf')
      || url.searchParams.get('ext')?.toLowerCase() === 'pdf';
    if (isPdf) {
      return {
        kind: 'institution_document',
        label: 'Government / university document link',
        description: 'This link is on a government or university domain. Check the document itself for its title, issuing body and date; the link does not grant permission to reproduce it.',
        host,
        url: url.toString(),
      };
    }

    return {
      kind: 'institution_page',
      label: 'Government / university page',
      description: 'This is an institutional webpage, not necessarily the exact paper. Verify that the specific document is available on the linked page.',
      host,
      url: url.toString(),
    };
  }

  return {
    kind: 'third_party',
    label: 'Third-party source',
    description: 'This is an external source, not by itself evidence that an examination authority issued the material. Its filename or page title does not establish official origin or permission to reproduce the material.',
    host,
    url: url.toString(),
  };
}

export function getPaperTypeLabel(
  examinationType: 'neb_official_sample' | 'neb_past_paper' | 'practice_model_set',
): string {
  switch (examinationType) {
    case 'neb_official_sample':
      return 'Sample / model paper';
    case 'neb_past_paper':
      return 'Past-paper practice';
    default:
      return 'Practice model set';
  }
}

export function getPaperDisplayTitle(title: string, _source: PaperSourcePresentation): string {
  // The source URL alone does not prove the issuing institution printed on the document.
  // Keep the subject and grade while avoiding unsupported issuer or "official" wording.
  return title
    .replace(/\b(?:NEB|CDC)\b/gi, ' ')
    .replace(/\bofficial\b/gi, ' ')
    .replace(/\bboard\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+—\s+/g, ' — ')
    .trim();
}
