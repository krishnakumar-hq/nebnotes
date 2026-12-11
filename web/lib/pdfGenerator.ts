import { jsPDF } from 'jspdf';
import { ChapterNote, AssignmentItem, Subject, Chapter } from '../../shared';

const DEVANAGARI_FONT_FAMILY = 'Mukta';
const DEVANAGARI_REGULAR_FONT_FILE = 'Mukta-Regular.ttf';
const DEVANAGARI_BOLD_FONT_FILE = 'Mukta-Bold.ttf';
const fontDataCache = new Map<string, Promise<string>>();

function containsDevanagari(text: string): boolean {
  return /[\u0900-\u097F]/.test(text);
}

function loadFontData(filename: string): Promise<string> {
  const cached = fontDataCache.get(filename);
  if (cached) return cached;

  const fontData = fetch(`/fonts/${filename}`)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Could not load the PDF font ${filename}: ${response.status}.`);
      }

      const bytes = new Uint8Array(await response.arrayBuffer());
      let binary = '';
      for (let offset = 0; offset < bytes.length; offset += 0x8000) {
        const chunk = Array.from(bytes.subarray(offset, Math.min(offset + 0x8000, bytes.length)));
        binary += String.fromCharCode(...chunk);
      }
      return btoa(binary);
    })
    .catch((error: unknown) => {
      fontDataCache.delete(filename);
      throw error;
    });

  fontDataCache.set(filename, fontData);
  return fontData;
}

async function registerDevanagariFonts(doc: jsPDF, text: string): Promise<boolean> {
  if (!containsDevanagari(text)) return false;

  const [regularFont, boldFont] = await Promise.all([
    loadFontData(DEVANAGARI_REGULAR_FONT_FILE),
    loadFontData(DEVANAGARI_BOLD_FONT_FILE),
  ]);
  doc.addFileToVFS(DEVANAGARI_REGULAR_FONT_FILE, regularFont);
  doc.addFont(DEVANAGARI_REGULAR_FONT_FILE, DEVANAGARI_FONT_FAMILY, 'normal');
  doc.addFileToVFS(DEVANAGARI_BOLD_FONT_FILE, boldFont);
  doc.addFont(DEVANAGARI_BOLD_FONT_FILE, DEVANAGARI_FONT_FAMILY, 'bold');
  return true;
}

function setFontForText(
  doc: jsPDF,
  text: string | string[],
  fallbackFont: string,
  fallbackStyle: 'normal' | 'bold' | 'italic',
  hasDevanagariFont: boolean
): void {
  const content = Array.isArray(text) ? text.join('\n') : text;
  if (hasDevanagariFont && containsDevanagari(content)) {
    doc.setFont(
      DEVANAGARI_FONT_FAMILY,
      fallbackStyle === 'bold' ? 'bold' : 'normal'
    );
    return;
  }

  doc.setFont(fallbackFont, fallbackStyle);
}

function writePaginatedLines(
  doc: jsPDF,
  lines: string[],
  x: number,
  y: number,
  pageHeight: number,
  margin: number,
  lineHeight: number,
  font: string,
  fontStyle: 'normal' | 'bold' | 'italic',
  fontSize: number,
  color: [number, number, number],
  hasDevanagariFont: boolean
): number {
  const bottomY = pageHeight - margin - 10;
  let lineIndex = 0;
  let currentY = y;

  while (lineIndex < lines.length) {
    if (currentY > bottomY) {
      doc.addPage();
      currentY = margin;
    }

    const linesOnPage = Math.max(1, Math.floor((bottomY - currentY) / lineHeight) + 1);
    const pageLines = lines.slice(lineIndex, lineIndex + linesOnPage);
    setFontForText(doc, pageLines, font, fontStyle, hasDevanagariFont);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    doc.text(pageLines, x, currentY);
    lineIndex += pageLines.length;
    currentY += pageLines.length * lineHeight;

    if (lineIndex < lines.length) {
      doc.addPage();
      currentY = margin;
    }
  }

  return currentY;
}

export async function exportChapterNotesToPdf(note: ChapterNote, subject?: Subject, chapter?: Chapter) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });
  const hasDevanagariFont = await registerDevanagariFonts(doc, JSON.stringify({ note, subject, chapter }) ?? '');
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Header banner
  doc.setFillColor(13, 148, 136); // Nepal Teal #0D9488
  doc.rect(margin, y, contentWidth, 24, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('NEB NOTES NEPAL', margin + 6, y + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Your Complete Study Companion for Nepal Curriculum (Grades 6-12)', margin + 6, y + 16);

  const gradeStream = `${subject?.grade ? `Class ${subject.grade}` : 'Class 12'} ${subject?.stream ? `• ${subject.stream.toUpperCase()}` : ''}`;
  setFontForText(doc, gradeStream, 'helvetica', 'normal', hasDevanagariFont);
  doc.text(gradeStream, pageWidth - margin - 6, y + 12, { align: 'right' });

  y += 32;

  // Title section
  doc.setTextColor(15, 23, 42); // Navy
  setFontForText(doc, note.title, 'helvetica', 'bold', hasDevanagariFont);
  doc.setFontSize(16);
  const titleLines = doc.splitTextToSize(note.title, contentWidth);
  y = writePaginatedLines(doc, titleLines, margin, y, pageHeight, margin, 7, 'helvetica', 'bold', 16, [15, 23, 42], hasDevanagariFont) + 4;

  // Metadata pill
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  const metaText = `Subject: ${subject?.name || 'Subject'} (${subject?.code || ''}) | Chapter ${chapter?.number || 1}: ${chapter?.title || ''} | Verified Status: Verified`;
  setFontForText(doc, metaText, 'helvetica', 'normal', hasDevanagariFont);
  doc.text(metaText, margin, y);
  y += 8;

  // Horizontal divider
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  // Chapter Summary Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(13, 148, 136);
  doc.roundedRect(margin, y, contentWidth, 26, 2, 2, 'FD');

  doc.setTextColor(13, 148, 136);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('CHAPTER SUMMARY & CORE OBJECTIVES', margin + 4, y + 6);

  doc.setTextColor(51, 65, 85);
  setFontForText(doc, note.summary, 'helvetica', 'normal', hasDevanagariFont);
  doc.setFontSize(8.5);
  const summaryLines = doc.splitTextToSize(note.summary, contentWidth - 8);
  setFontForText(doc, summaryLines, 'helvetica', 'normal', hasDevanagariFont);
  doc.text(summaryLines, margin + 4, y + 12);
  y += 34;

  // Introduction
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('1. Chapter Introduction & Conceptual Overview', margin, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const intro = note.introduction.replace(/\$/g, '');
  setFontForText(doc, intro, 'helvetica', 'normal', hasDevanagariFont);
  const introLines = doc.splitTextToSize(intro, contentWidth);
  y = writePaginatedLines(doc, introLines, margin, y, pageHeight, margin, 4.5, 'helvetica', 'normal', 9, [51, 65, 85], hasDevanagariFont) + 8;

  // Key Definitions
  if (note.definitions && note.definitions.length > 0) {
    if (y > pageHeight - 50) {
      doc.addPage();
      y = margin;
    }

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('2. Key Definitions & Terminology', margin, y);
    y += 6;

    note.definitions.slice(0, 4).forEach((d) => {
      const definitionLabel = `${d.term} ${d.nepaliTerm ? `(${d.nepaliTerm})` : ''}:`;
      setFontForText(doc, `• ${definitionLabel}`, 'helvetica', 'bold', hasDevanagariFont);
      doc.setFontSize(9);
      doc.setTextColor(13, 148, 136);
      doc.text(`• ${definitionLabel}`, margin + 2, y);
      y += 4.5;

      const definition = d.definition.replace(/\$/g, '');
      setFontForText(doc, definition, 'helvetica', 'normal', hasDevanagariFont);
      doc.setTextColor(51, 65, 85);
      const defLines = doc.splitTextToSize(definition, contentWidth - 6);
      setFontForText(doc, defLines, 'helvetica', 'normal', hasDevanagariFont);
      doc.text(defLines, margin + 6, y);
      y += defLines.length * 4.2 + 3;
    });
    y += 4;
  }

  // Key Formulas
  if (note.formulas && note.formulas.length > 0) {
    if (y > pageHeight - 50) {
      doc.addPage();
      y = margin;
    }

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('3. Essential Formulas & Mathematical Relations', margin, y);
    y += 6;

    note.formulas.slice(0, 4).forEach((f) => {
      setFontForText(doc, f.name, 'helvetica', 'bold', hasDevanagariFont);
      doc.setFontSize(9);
      doc.setTextColor(180, 83, 9); // Amber
      doc.text(`[ ${f.name} ]`, margin + 2, y);
      y += 4.5;

      doc.setFont('courier', 'bold');
      doc.setTextColor(15, 23, 42);
      const cleanLatex = f.latex.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)').replace(/\\[a-zA-Z]+/g, ' ');
      setFontForText(doc, cleanLatex, 'courier', 'bold', hasDevanagariFont);
      doc.text(`Formula: ${cleanLatex}`, margin + 6, y);
      y += 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      const explanation = f.explanation.replace(/\$/g, '');
      setFontForText(doc, explanation, 'helvetica', 'normal', hasDevanagariFont);
      const expLines = doc.splitTextToSize(explanation, contentWidth - 8);
      setFontForText(doc, expLines, 'helvetica', 'normal', hasDevanagariFont);
      doc.text(expLines, margin + 6, y);
      y += expLines.length * 4.2 + 3;
    });
    y += 4;
  }

  // Footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(`NEB Notes Nepal | www.nebnotesnepal.org | Verified Curriculum Study Resource`, margin, pageHeight - 10);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
  }

  // Save PDF
  const filename = `${subject?.code || 'NEB'}_Ch${chapter?.number || 1}_Notes.pdf`;
  doc.save(filename);
}

export async function exportAssignmentToPdf(asg: AssignmentItem, subject?: Subject, chapter?: Chapter) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });
  const hasDevanagariFont = await registerDevanagariFonts(doc, JSON.stringify({ asg, subject, chapter }) ?? '');
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Header banner
  doc.setFillColor(15, 23, 42); // Navy
  doc.rect(margin, y, contentWidth, 22, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('NEB NOTES NEPAL — OFFICIAL ASSIGNMENT SOLUTION', margin + 6, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  const assignmentMeta = `Subject: ${subject?.name || 'Class Subject'} | Total Marks: ${asg.totalMarks} | Time: ${asg.suggestedDurationMinutes} Mins`;
  setFontForText(doc, assignmentMeta, 'helvetica', 'normal', hasDevanagariFont);
  doc.text(assignmentMeta, margin + 6, y + 15);

  y += 30;

  // Title
  doc.setTextColor(15, 23, 42);
  setFontForText(doc, asg.title, 'helvetica', 'bold', hasDevanagariFont);
  doc.setFontSize(14);
  const titleLines = doc.splitTextToSize(asg.title, contentWidth);
  y = writePaginatedLines(doc, titleLines, margin, y, pageHeight, margin, 6, 'helvetica', 'bold', 14, [15, 23, 42], hasDevanagariFont) + 4;

  // Instructions
  const instructionText = `Instructions: ${asg.instructions}`;
  setFontForText(doc, instructionText, 'helvetica', 'italic', hasDevanagariFont);
  const instructionLines = doc.splitTextToSize(instructionText, contentWidth);
  y = writePaginatedLines(doc, instructionLines, margin, y, pageHeight, margin, 4.2, 'helvetica', 'italic', 8.5, [100, 116, 139], hasDevanagariFont) + 10;

  // Questions and solutions
  asg.subQuestions.forEach((sq, idx) => {
    if (y > pageHeight - 60) {
      doc.addPage();
      y = margin;
    }

    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y, contentWidth, 7, 'F');
    doc.setTextColor(13, 148, 136);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(`Question ${sq.number} (${sq.marks} Marks)`, margin + 4, y + 5);
    y += 11;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    const questionText = sq.question.replace(/\$/g, '');
    setFontForText(doc, questionText, 'helvetica', 'bold', hasDevanagariFont);
    const qLines = doc.splitTextToSize(questionText, contentWidth - 4);
    y = writePaginatedLines(doc, qLines, margin + 2, y, pageHeight, margin, 4.5, 'helvetica', 'bold', 9, [15, 23, 42], hasDevanagariFont) + 4;

    const solution = sq.fullSolution.replace(/\$/g, '');
    setFontForText(doc, solution, 'helvetica', 'normal', hasDevanagariFont);
    const solLines = doc.splitTextToSize(solution, contentWidth - 4);
    y = writePaginatedLines(doc, solLines, margin + 4, y, pageHeight, margin, 4.2, 'helvetica', 'normal', 8.5, [51, 65, 85], hasDevanagariFont) + 8;
  });

  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(`NEB Notes Nepal | Complete Assignment Solutions | Verified Curriculum Reference`, margin, pageHeight - 10);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
  }

  doc.save(`Assignment_${asg.assignmentNumber}_${subject?.code || 'NEB'}.pdf`);
}
