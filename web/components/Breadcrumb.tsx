'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="site-breadcrumb flex items-center space-x-1.5 text-xs text-[#6E6E73] py-2 overflow-x-auto whitespace-nowrap">
      <Link
        href="/"
        className="site-breadcrumb__link hover:text-[#1D1D1F] transition-colors"
      >
        Home
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight aria-hidden="true" className="site-breadcrumb__separator w-3 h-3 text-[#C7C7CC] shrink-0" />
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="site-breadcrumb__link hover:text-[#1D1D1F] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current={isLast ? 'page' : undefined} className={`site-breadcrumb__current font-semibold ${isLast ? 'text-[#1D1D1F]' : 'text-[#6E6E73]'}`}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
