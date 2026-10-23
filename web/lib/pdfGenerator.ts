import { jsPDF } from 'jspdf';
import { ChapterNote, AssignmentItem, Subject, Chapter } from '../../shared';

export function exportChapterNotesToPdf(note: ChapterNote, subject?: Subject, chapter?: Chapter) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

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
  doc.text(gradeStream, pageWidth - margin - 6, y + 12, { align: 'right' });

  y += 32;

  // Title section
  doc.setTextColor(15, 23, 42); // Navy
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  const titleLines = doc.splitTextToSize(note.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 4;

  // Metadata pill
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  const metaText = `Subject: ${subject?.name || 'Subject'} (${subject?.code || ''}) | Chapter ${chapter?.number || 1}: ${chapter?.title || ''} | Verified Status: Verified`;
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
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  const summaryLines = doc.splitTextToSize(note.summary, contentWidth - 8);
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
  const introLines = doc.splitTextToSize(note.introduction.replace(/\$/g, ''), contentWidth);
  doc.text(introLines, margin, y);
  y += introLines.length * 4.5 + 8;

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
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(13, 148, 136);
      doc.text(`• ${d.term} ${d.nepaliTerm ? `(${d.nepaliTerm})` : ''}:`, margin + 2, y);
      y += 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      const defLines = doc.splitTextToSize(d.definition.replace(/\$/g, ''), contentWidth - 6);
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
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(180, 83, 9); // Amber
      doc.text(`[ ${f.name} ]`, margin + 2, y);
      y += 4.5;

      doc.setFont('courier', 'bold');
      doc.setTextColor(15, 23, 42);
      const cleanLatex = f.latex.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)').replace(/\\[a-zA-Z]+/g, ' ');
      doc.text(`Formula: ${cleanLatex}`, margin + 6, y);
      y += 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      const expLines = doc.splitTextToSize(f.explanation.replace(/\$/g, ''), contentWidth - 8);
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

export function exportAssignmentToPdf(asg: AssignmentItem, subject?: Subject, chapter?: Chapter) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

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
  doc.text(`Subject: ${subject?.name || 'Class Subject'} | Total Marks: ${asg.totalMarks} | Time: ${asg.suggestedDurationMinutes} Mins`, margin + 6, y + 15);

  y += 30;

  // Title
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  const titleLines = doc.splitTextToSize(asg.title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 6 + 4;

  // Instructions
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`Instructions: ${asg.instructions}`, margin, y);
  y += 10;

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
    const qLines = doc.splitTextToSize(sq.question.replace(/\$/g, ''), contentWidth - 4);
    doc.text(qLines, margin + 2, y);
    y += qLines.length * 4.5 + 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    const solLines = doc.splitTextToSize(sq.fullSolution.replace(/\$/g, '').slice(0, 900), contentWidth - 4);
    doc.text(solLines, margin + 4, y);
    y += solLines.length * 4.2 + 8;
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
