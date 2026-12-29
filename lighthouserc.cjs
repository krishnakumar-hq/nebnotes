const formFactor = process.env.LHCI_FORM_FACTOR || 'mobile';
if (formFactor !== 'mobile' && formFactor !== 'desktop') {
  throw new Error('LHCI_FORM_FACTOR must be mobile or desktop.');
}

const mobile = formFactor === 'mobile';
const origin = process.env.LHCI_BASE_URL || 'http://127.0.0.1:3000';

module.exports = {
  ci: {
    collect: {
      url: [
        `${origin}/`,
        `${origin}/grades/12`,
        `${origin}/subjects/g12-sci-chem`,
        `${origin}/subjects`,
        `${origin}/solutions`,
        `${origin}/important-questions`,
        `${origin}/model-papers`,
        `${origin}/assignments`,
        `${origin}/notices`,
        `${origin}/calendar`,
      ],
      numberOfRuns: 3,
      settings: {
        formFactor,
        throttlingMethod: mobile ? 'simulate' : 'provided',
        screenEmulation: mobile
          ? { mobile: true, width: 390, height: 844, deviceScaleFactor: 2, disabled: false }
          : { mobile: false, width: 1365, height: 768, deviceScaleFactor: 1, disabled: true },
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.65 }],
        'categories:accessibility': ['error', { minScore: 0.90 }],
        'categories:best-practices': ['warn', { minScore: 0.90 }],
        'categories:seo': ['error', { minScore: 0.90 }],
        'largest-contentful-paint': ['warn', { maxNumericValue: 6500 }],
        'cumulative-layout-shift': ['warn', { maxNumericValue: 0.25 }],
        'total-blocking-time': ['warn', { maxNumericValue: 700 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: `artifacts/lighthouse-${formFactor}`,
      reportFilenamePattern: `${formFactor}-%%PATHNAME%%-%%DATETIME%%.report.%%EXTENSION%%`,
    },
  },
};
