'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  depth?: number;
  glare?: boolean;
  style?: React.CSSProperties;
}

export const Card3D: React.FC<Card3DProps> = ({
  children,
  className = '',
  maxTilt = 8,
  depth = 12,
  glare = true,
  style = {},
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState<number>(0);
  const [rotateY, setRotateY] = useState<number>(0);
  const [glarePos, setGlarePos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();
  const motionDisabled = isTouchDevice || Boolean(prefersReducedMotion);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (motionDisabled) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Calculate rotation (-maxTilt to +maxTilt)
    const tiltX = (0.5 - y) * maxTilt * 2;
    const tiltY = (x - 0.5) * maxTilt * 2;

    setRotateX(tiltX);
    setRotateY(tiltY);
    setGlarePos({ x: x * 100, y: y * 100 });
  };

  const handleMouseEnter = () => {
    if (motionDisabled) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (motionDisabled) return;
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  // Dynamic 3D transform style
  const transformStyle: React.CSSProperties = motionDisabled
    ? {}
    : {
        transformStyle: 'preserve-3d',
        transform: isHovered
          ? `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(${depth}px) scale3d(1.015, 1.015, 1.015)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)',
        transition: isHovered
          ? 'transform 0.12s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease'
          : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease',
        boxShadow: isHovered
          ? `${-rotateY * 1.5}px ${rotateX * 1.5 + 14}px 32px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04)`
          : '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.02)',
      };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`card-3d-motion relative rounded-3xl overflow-hidden will-change-transform ${className}`}
      style={{
        ...transformStyle,
        ...style,
      }}
    >
      {/* 3D Content Container */}
      <div
        style={motionDisabled ? {} : { transformStyle: 'preserve-3d' }}
        className="relative z-10 w-full h-full"
      >
        {children}
      </div>

      {/* Subtle Specular Glare / Light Reflection */}
      {glare && isHovered && !motionDisabled && (
        <div
          className="absolute inset-0 pointer-events-none rounded-3xl z-20 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.05) 45%, transparent 70%)`,
            mixBlendMode: 'overlay',
          }}
        />
      )}
    </div>
  );
};

// 3D Internal Layer that floats forward in Z-space relative to card body
export const Card3DLayer: React.FC<{
  children: React.ReactNode;
  depth?: number;
  className?: string;
}> = ({ children, depth = 24, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`card-3d-layer transition-transform duration-200 ${className}`}
      style={prefersReducedMotion ? {} : {
        transform: `translateZ(${depth}px)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </div>
  );
};
