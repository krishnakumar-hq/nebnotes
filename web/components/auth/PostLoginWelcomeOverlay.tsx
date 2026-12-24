'use client';

import React, { useEffect, useState } from 'react';
import { GraduationCap, ShieldCheck } from 'lucide-react';

interface PostLoginWelcomeOverlayProps {
  visible: boolean;
  variant: 'student' | 'admin';
  userName?: string | null;
}

export function PostLoginWelcomeOverlay({
  visible,
  variant,
  userName,
}: PostLoginWelcomeOverlayProps) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!visible) {
      setEntered(false);
      return;
    }
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  if (!visible) return null;

  const isAdmin = variant === 'admin';
  const cleanName = userName?.trim();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white/95 backdrop-blur-sm px-4 transition-opacity duration-300 motion-reduce:transition-none ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`max-w-sm w-full text-center space-y-5 transition-all duration-500 motion-reduce:transition-none motion-reduce:transform-none ${
          entered ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0'
        }`}
      >
        {/* NEB Notes Nepal Brand Mark */}
        <div className="flex flex-col items-center space-y-3">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border ${
              isAdmin
                ? 'bg-[#0F172A] border-slate-800 text-emerald-400'
                : 'bg-[#2E7D32] border-[#246628] text-white'
            }`}
          >
            {isAdmin ? (
              <ShieldCheck className="w-8 h-8" />
            ) : (
              <GraduationCap className="w-8 h-8" />
            )}
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
            NEB Notes Nepal
          </span>
        </div>

        {/* Welcome Message */}
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            {isAdmin
              ? 'Welcome to NEB Notes Nepal Administration'
              : cleanName
              ? `Welcome Back, ${cleanName.split(' ')[0]}!`
              : 'Welcome Back!'}
          </h2>
          <p className="text-xs text-slate-500">
            {isAdmin
              ? 'Preparing your role-verified administration workspace...'
              : 'Opening your student learning workspace...'}
          </p>
        </div>

        {/* Subtle Progress Bar */}
        <div className="w-40 h-1 mx-auto rounded-full bg-slate-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out motion-reduce:transition-none ${
              isAdmin ? 'bg-emerald-600' : 'bg-[#0071E3]'
            } ${entered ? 'w-full' : 'w-1/4'}`}
          />
        </div>
      </div>
    </div>
  );
}
