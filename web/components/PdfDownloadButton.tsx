'use client';

import React, { useState } from 'react';
import { Download, FileDown, Check, Loader2 } from 'lucide-react';
import type { ChapterNote, AssignmentItem, Subject, Chapter } from '../../shared/types';
import { analyticsTracker } from '../lib/analytics/tracker';

interface PdfDownloadButtonProps {
  type: 'note' | 'assignment';
  note?: ChapterNote;
  assignment?: AssignmentItem;
  subject?: Subject;
  chapter?: Chapter;
  className?: string;
}

export const PdfDownloadButton: React.FC<PdfDownloadButtonProps> = ({
  type,
  note,
  assignment,
  subject,
  chapter,
  className = '',
}) => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloadError, setDownloadError] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError(false);
    try {
      const { exportChapterNotesToPdf, exportAssignmentToPdf } = await import('../lib/pdfGenerator');
      if (type === 'note' && note) {
        await exportChapterNotesToPdf(note, subject, chapter);
      } else if (type === 'assignment' && assignment) {
        await exportAssignmentToPdf(assignment, subject, chapter);
      }
      analyticsTracker.trackEvent('pdf_downloaded', {
        context: {
          subjectId: subject?.id ?? null,
          unitId: chapter?.id ?? null,
          lessonId: chapter?.id ?? null,
          resourceId: note?.id ?? assignment?.id ?? null,
        },
      });
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2500);
    } catch (err) {
      console.error('PDF export error:', err);
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={downloading}
      className={`inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-soft transition-all ${
        downloaded
          ? 'bg-emerald-600 text-white'
          : downloadError
            ? 'bg-rose-700 text-white'
          : 'bg-nepal-navy hover:bg-slate-800 text-white'
      } ${className}`}
      title={downloadError ? 'PDF export failed. Please try again.' : 'Download clean formatted PDF with formulas and steps'}
      aria-live="polite"
    >
      {downloading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : downloaded ? (
        <Check className="w-3.5 h-3.5" />
      ) : (
        <FileDown className="w-3.5 h-3.5" />
      )}
      <span>{downloading ? 'Generating PDF...' : downloaded ? 'Downloaded!' : downloadError ? 'PDF unavailable - try again' : 'Download PDF'}</span>
    </button>
  );
};
