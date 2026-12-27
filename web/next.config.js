const fs = require('fs');
const path = require('path');

/**
 * Reads public [vars] from wrangler.worker.toml so Next.js inlines NEXT_PUBLIC_*
 * at build time in Cloudflare Pages Git CI as well as local builds.
 */
function loadWranglerPublicVars() {
  const vars = {};
  // These public Firebase/Turnstile values must be identical to the selected
  // Wrangler environment. Do not allow stale dashboard/build variables to
  // override NEXT_PUBLIC_FIREBASE_PROJECT_ID or the API key: doing so can make
  // the browser mint tokens for a different Firebase project than the Worker.
  const isProductionBuild = process.env.WORKERS_CI_BRANCH === 'master';
  const activeVarsSection = isProductionBuild ? '[vars]' : '[previews.vars]';
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'wrangler.worker.toml'), 'utf8');
    let inVars = false;
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      if (trimmed.startsWith('[')) {
        inVars = trimmed === activeVarsSection;
        continue;
      }
      if (!inVars) continue;
      const match = trimmed.match(/^(NEXT_PUBLIC_[A-Z0-9_]+)\s*=\s*"([^"]*)"/);
      if (match) {
        const [, key, val] = match;
        vars[key] = val;
      }
    }
  } catch {
    // Fallback to process.env if wrangler.toml is unavailable
  }
  return vars;
}

/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  output: 'standalone',
  // Keep the Python Studio preview build isolated from the normal Next/OpenNext output.
  distDir: process.env.NEBNOTES_PYTHON_STUDIO_PREVIEW === '1'
    ? '.next-python-studio-preview'
    : '.next',
  // Keep Turbopack rooted at the npm workspace root so it resolves hoisted
  // Next.js and shared curriculum packages from the repository lockfile.
  turbopack: {
    root: path.join(__dirname, '..'),
  },
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    unoptimized: true,
  },
  env: loadWranglerPublicVars(),
  async headers() {
    const scriptSrc = isProd
      ? "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://apis.google.com https://www.googletagmanager.com"
      : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://apis.google.com https://www.googletagmanager.com";

    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
          },
          {
            key: 'X-Permitted-Cross-Domain-Policies',
            value: 'none',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              scriptSrc,
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: blob: https://*.googleusercontent.com https://images.unsplash.com https://firebasestorage.googleapis.com https://*.firebasestorage.app",
              "connect-src 'self' https://challenges.cloudflare.com https://*.firebaseio.com https://*.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com https://*.supabase.co https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com",
              "frame-src 'self' https://challenges.cloudflare.com https://*.firebaseapp.com https://www.youtube-nocookie.com https://player.vimeo.com",
              "frame-ancestors 'none'",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
      {
        source: '/(admin|profile|dashboard)(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, private',
          },
        ],
      },
      {
        source: '/api/(admin|auth|contact|solver|analytics)(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, private',
          },
        ],
      },
    ];
  },
};

module.exports = async () => {
  const { initOpenNextCloudflareForDev } = await import('@opennextjs/cloudflare');
  await initOpenNextCloudflareForDev({
    configPath: path.join(__dirname, 'wrangler.worker.toml'),
    remoteBindings: false,
  });
  return nextConfig;
};
