'use client';

import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathRendererProps {
  content: string;
  className?: string;
  block?: boolean;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ content, className = '', block = false }) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (block) {
      try {
        katex.render(content, containerRef.current, {
          displayMode: true,
          throwOnError: false,
        });
      } catch {
        containerRef.current.textContent = content;
      }
      return;
    }

    // Process mixed markdown and LaTeX: parse $$...$$ for block and $...$ for inline
    const parts: Array<{ type: 'text' | 'inline' | 'block'; text: string }> = [];
    let remaining = content;

    while (remaining.length > 0) {
      const blockStart = remaining.indexOf('$$');
      const inlineStart = remaining.indexOf('$');

      if (blockStart !== -1 && (inlineStart === -1 || blockStart <= inlineStart)) {
        // Block math found
        if (blockStart > 0) {
          parts.push({ type: 'text', text: remaining.substring(0, blockStart) });
        }
        const blockEnd = remaining.indexOf('$$', blockStart + 2);
        if (blockEnd !== -1) {
          parts.push({ type: 'block', text: remaining.substring(blockStart + 2, blockEnd) });
          remaining = remaining.substring(blockEnd + 2);
        } else {
          parts.push({ type: 'text', text: remaining.substring(blockStart) });
          break;
        }
      } else if (inlineStart !== -1) {
        // Inline math found
        if (inlineStart > 0) {
          parts.push({ type: 'text', text: remaining.substring(0, inlineStart) });
        }
        const inlineEnd = remaining.indexOf('$', inlineStart + 1);
        if (inlineEnd !== -1) {
          parts.push({ type: 'inline', text: remaining.substring(inlineStart + 1, inlineEnd) });
          remaining = remaining.substring(inlineEnd + 1);
        } else {
          parts.push({ type: 'text', text: remaining.substring(inlineStart) });
          break;
        }
      } else {
        parts.push({ type: 'text', text: remaining });
        break;
      }
    }

    // Render into container
    containerRef.current.innerHTML = '';
    parts.forEach((part) => {
      if (part.type === 'text') {
        const span = document.createElement('span');
        span.textContent = part.text;
        containerRef.current?.appendChild(span);
      } else {
        const mathSpan = document.createElement('span');
        try {
          katex.render(part.text, mathSpan, {
            displayMode: part.type === 'block',
            throwOnError: false,
          });
        } catch {
          mathSpan.textContent = part.text;
        }
        containerRef.current?.appendChild(mathSpan);
      }
    });
  }, [content, block]);

  return <span ref={containerRef} className={`math-content ${className}`} />;
};
