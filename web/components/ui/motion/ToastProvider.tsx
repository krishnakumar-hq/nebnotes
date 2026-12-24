'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';
import { AnimatedCheckmark } from './AnimatedPrimitives';

type ToastVariant = 'success' | 'error' | 'info';
type ToastEntry = { id: number; message: string; variant: ToastVariant };

type ToastContextValue = (message: string, variant?: ToastVariant) => void;
const ToastContext = createContext<ToastContextValue | null>(null);

function ToastItem({ toast, onDismiss }: { toast: ToastEntry; onDismiss: (id: number) => void }) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => onDismiss(toast.id), 3800);
    return () => window.clearTimeout(timer);
  }, [toast.id, onDismiss, paused]);

  return (
    <motion.div
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96, height: 0, marginTop: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.2, 0.7, 0.2, 1] }}
      role={toast.variant === 'error' ? 'alert' : 'status'}
      aria-live={toast.variant === 'error' ? 'assertive' : 'polite'}
      className={`motion-toast motion-toast--${toast.variant}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <span className="motion-toast__icon">
        {toast.variant === 'success' ? <AnimatedCheckmark size={21} /> : <AlertCircle className="h-5 w-5" aria-hidden="true" />}
      </span>
      <p className="min-w-0 flex-1 text-sm font-semibold">{toast.message}</p>
      <button type="button" onClick={() => onDismiss(toast.id)} aria-label="Dismiss notification" className="motion-toast__dismiss">
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </motion.div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback<ToastContextValue>((message, variant = 'success') => {
    const id = nextId.current++;
    setToasts((current) => [...current, { id, message, variant }].slice(-4));
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className="motion-toast-stack" aria-label="Notifications">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />)}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider.');
  return context;
}
