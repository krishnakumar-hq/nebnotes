'use client';

import React from 'react';
import { Facebook, Instagram, Mail } from 'lucide-react';

export interface SocialLinksProps {
  variant?: 'footer' | 'compact' | 'contact';
  className?: string;
  showLabels?: boolean;
}

/**
 * Universal official TikTok icon SVG component.
 */
export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.69 6.34 6.34 0 0 0 9.35 22a6.33 6.33 0 0 0 6.33-6.31V9.5a8.16 8.16 0 0 0 4.91 1.63v-3.44a4.85 4.85 0 0 1-1-.98z" />
  </svg>
);

export const OFFICIAL_SOCIAL_ACCOUNTS = [
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Facebook',
    fullLabel: 'Facebook Page',
    url: 'https://www.facebook.com/share/14oKZmyumpr/',
    ariaLabel: 'Visit official NEB Notes Nepal on Facebook',
    icon: Facebook,
    isExternal: true,
    brandHover: 'hover:text-[#1877F2] hover:border-[#1877F2]/30 hover:bg-[#1877F2]/5',
    accentBg: 'bg-transparent text-[#1877F2]',
    description: 'Updates, curriculum notices, and community discussions',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@nebnotesnepal',
    fullLabel: 'Instagram (@nebnotesnepal)',
    url: 'https://www.instagram.com/nebnotesnepal/',
    ariaLabel: 'Follow @nebnotesnepal on Instagram',
    icon: Instagram,
    isExternal: true,
    brandHover: 'hover:text-[#E4405F] hover:border-[#E4405F]/30 hover:bg-[#E4405F]/5',
    accentBg: 'bg-transparent text-[#E4405F]',
    description: 'Visual study bites, exam tips, and motivational reels',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@nebnotesnepal',
    fullLabel: 'TikTok (@nebnotesnepal)',
    url: 'https://www.tiktok.com/@nebnotesnepal?_r=1&_t=ZS-9AqOcCDX5gA',
    ariaLabel: 'Watch @nebnotesnepal on TikTok',
    icon: TikTokIcon,
    isExternal: true,
    brandHover: 'hover:text-[#000000] hover:border-black/30 hover:bg-black/5',
    accentBg: 'bg-transparent text-[#1D1D1F]',
    description: 'Quick formula recaps, 60-second numericals, and exam hacks',
  },
  {
    id: 'email',
    name: 'Official Email',
    handle: 'nebnotes1@gmail.com',
    fullLabel: 'nebnotes1@gmail.com',
    url: 'mailto:nebnotes1@gmail.com',
    ariaLabel: 'Send email to nebnotes1@gmail.com',
    icon: Mail,
    isExternal: false,
    brandHover: 'hover:text-[#0071E3] hover:border-[#0071E3]/30 hover:bg-[#0071E3]/5',
    accentBg: 'bg-transparent text-[#0071E3]',
    description: 'Official inquiries, editorial feedback, and student queries',
  },
] as const;

export const SocialLinks: React.FC<SocialLinksProps> = ({
  variant = 'footer',
  className = '',
  showLabels = true,
}) => {
  // 1. Compact icon-only row (suitable for navbar or subtle toolbars)
  if (variant === 'compact') {
    return (
      <div className={`flex items-center space-x-1.5 ${className}`}>
        {OFFICIAL_SOCIAL_ACCOUNTS.map((account) => {
          const Icon = account.icon;
          return (
            <a
              key={account.id}
              href={account.url}
              target={account.isExternal ? '_blank' : undefined}
              rel={account.isExternal ? 'noopener noreferrer' : undefined}
              aria-label={account.ariaLabel}
              title={account.fullLabel}
              data-social-account={account.id}
              className={`social-link social-link--compact p-2 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-all focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 ${account.brandHover}`}
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        })}
      </div>
    );
  }

  // 2. Contact page rich cards
  if (variant === 'contact') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 ${className}`}>
        {OFFICIAL_SOCIAL_ACCOUNTS.map((account) => {
          const Icon = account.icon;
          return (
            <a
              key={account.id}
              href={account.url}
              target={account.isExternal ? '_blank' : undefined}
              rel={account.isExternal ? 'noopener noreferrer' : undefined}
              aria-label={account.ariaLabel}
              data-social-account={account.id}
              className={`social-link social-link--contact group flex items-start space-x-3.5 p-4 rounded-2xl bg-white border border-[#E5E5EA] transition-all shadow-apple-sm hover:shadow-apple-elevated ${account.brandHover}`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${account.accentBg}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#86868B] uppercase tracking-wider">
                    {account.name}
                  </span>
                  <span className="text-[11px] font-medium text-[#0071E3] opacity-0 group-hover:opacity-100 transition-opacity">
                    Open ↗
                  </span>
                </div>
                <div className="text-[14px] font-bold text-[#1D1D1F] group-hover:text-[#0071E3] truncate transition-colors">
                  {account.handle}
                </div>
                <p className="text-[12px] text-[#6E6E73] mt-0.5 line-clamp-1">
                  {account.description}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    );
  }

  // 3. Main Footer layout (accessible pills with icons + handles where space permits)
  return (
    <div className={`space-y-3 ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {OFFICIAL_SOCIAL_ACCOUNTS.map((account) => {
          const Icon = account.icon;
          return (
            <a
              key={account.id}
              href={account.url}
              target={account.isExternal ? '_blank' : undefined}
              rel={account.isExternal ? 'noopener noreferrer' : undefined}
              aria-label={account.ariaLabel}
              title={account.fullLabel}
              data-social-account={account.id}
              className={`social-link social-link--footer flex items-center space-x-2.5 px-3 py-2 rounded-xl bg-transparent hover:bg-transparent border border-transparent text-[#1D1D1F] transition-all group ${account.brandHover}`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${account.accentBg}`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              {showLabels && (
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider leading-none">
                    {account.name}
                  </div>
                  <div className="text-[13px] font-medium text-[#1D1D1F] group-hover:text-[#0071E3] truncate transition-colors leading-snug">
                    {account.handle}
                  </div>
                </div>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
};
