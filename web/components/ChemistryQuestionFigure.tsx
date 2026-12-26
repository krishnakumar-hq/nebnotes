'use client';

import { ChemistrySourceFigure } from './ChemistryGasQuestionFigure';
import { NaKATPasePumpVisual } from './ChemistryUnit11Visuals';
import { HaberProcessFlowsheetVisual } from './ChemistryUnit17Visuals';

export function ChemistryQuestionFigure({ figureId, unavailable }: { figureId?: string; unavailable?: boolean }) {
  if (unavailable) return <p className="text-sm text-amber-800">The source diagram is unavailable. Review the explanation for the stated assumptions.</p>;
  if (!figureId) return null;
  if (figureId === 'sodium-potassium-pump') return <NaKATPasePumpVisual />;
  if (figureId === 'haber-process') return <HaberProcessFlowsheetVisual />;
  if (figureId === 'alkane-masses') return <figure className="rounded-xl border border-slate-200 p-3">
    <table className="w-full text-sm"><caption className="text-left font-semibold">Masses shown in the source diagram</caption>
      <thead><tr><th scope="col">Alkane</th><th scope="col">Mass</th></tr></thead>
      <tbody>{[['A', 16], ['B', 30], ['C', 44]].map(([label, mass]) => <tr key={label}><th scope="row">{label}</th><td>{mass}</td></tr>)}</tbody>
    </table></figure>;
  return figureId.startsWith('gas-') ? <ChemistrySourceFigure figureId={figureId} /> : null;
}

export function ChemistryFigureForPrompt({ unit, question, figureId, unavailable }: { unit: number; question: string; figureId?: string; unavailable?: boolean }) {
  if (figureId || unavailable) return <ChemistryQuestionFigure figureId={figureId} unavailable={unavailable} />;
  if (unit === 17 && /Haber process diagram/i.test(question)) return <ChemistryQuestionFigure figureId="haber-process" />;
  if ((unit === 5 && /source diagram/i.test(question)) || (unit === 6 && /figure’s/i.test(question))) {
    return <ChemistryQuestionFigure unavailable />;
  }
  if (unit === 11 && /ATP-dependent expulsion of 3 Na/i.test(question)) {
    return <ChemistryQuestionFigure figureId="sodium-potassium-pump" />;
  }
  if (unit === 14 && /bar diagram.*consecutive unbranched alkanes/i.test(question)) {
    return <ChemistryQuestionFigure figureId="alkane-masses" />;
  }
  return null;
}
