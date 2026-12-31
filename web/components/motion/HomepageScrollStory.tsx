'use client';

import { useEffect } from 'react';

export function HomepageScrollStory() {
  useEffect(() => {
    let cancelled = false;
    let revert = () => {};

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([gsapModule, scrollTriggerModule]) => {
        if (cancelled) return;

        const gsap = gsapModule.gsap;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        if (!gsap || !ScrollTrigger) return;

        gsap.registerPlugin(ScrollTrigger);
        const scope = document.querySelector<HTMLElement>('.site-home');
        if (!scope) return;

        const media = gsap.matchMedia(scope);
        media.add('(prefers-reduced-motion: no-preference)', () => {
          const sections = Array.from(
            scope.querySelectorAll<HTMLElement>('[data-scroll-story]'),
          );

          sections.forEach((section) => {
            const storyItems = Array.from(
              section.querySelectorAll<HTMLElement>('[data-scroll-story-item]'),
            );
            const targets = storyItems.length > 0 ? storyItems : [section];

            gsap.fromTo(
              targets,
              { y: 12, autoAlpha: 0.94 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.48,
                ease: 'power2.out',
                stagger: 0.055,
                immediateRender: false,
                overwrite: 'auto',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 88%',
                  once: true,
                  fastScrollEnd: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          });
        });

        revert = () => media.revert();
      })
      .catch(() => {
        // Scroll motion is progressive enhancement; the complete page stays visible.
      });

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return null;
}
