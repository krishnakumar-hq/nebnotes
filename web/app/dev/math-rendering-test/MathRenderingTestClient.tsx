'use client';

import React, { useState } from 'react';
import { MathRenderer } from '../../../components/MathRenderer';
import { preetiToUnicode, isLikelyPreeti } from '../../../../shared';

export default function MathRenderingTestPage() {
  const [testPreetiInput, setTestPreetiInput] = useState('s]Gb| g]kfn sIff !@');
  const [customMathInput, setCustomMathInput] = useState('\\int_{0}^{\\pi} \\sin(x) dx = 2');

  // Test Case 1: Quadratic formula with full radical overbar & stacked fraction
  const quadraticLatex = 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}';
  const quadraticExplanation =
    'For any quadratic equation **$ax^2 + bx + c = 0$** (where $a \\neq 0$), the roots are given by the standard quadratic formula:';

  // Test Case 2: Thermodynamics Adiabatic Gas Law
  const adiabaticLatex = 'PV^\\gamma = \\text{constant} \\quad \\text{or} \\quad T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}';
  const adiabaticExplanation =
    'In a reversible adiabatic process where no heat enters or leaves the system ($dQ = 0$), the relation between pressure $P$, volume $V$, and specific heat ratio $\\gamma = \\frac{C_p}{C_v}$ is:';

  // Test Case 3: 3x3 Determinant Matrix
  const determinantLatex =
    '\\det(A) = \\begin{vmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{vmatrix} = a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{12}(a_{21}a_{33} - a_{23}a_{31}) + a_{13}(a_{21}a_{32} - a_{22}a_{31})';
  const determinantExplanation =
    'Expansion of a **$3 \\times 3$ matrix determinant** by minors along the first row:';

  // Test Case 4: Formatted Accounting Journal Entry (Class 12 Principles of Accounting)
  const journalEntries = [
    {
      date: '2080/01/15',
      particulars: 'Bank A/C',
      isDebit: true,
      lf: '01',
      debit: '3,00,000',
      credit: '',
      narration: '',
    },
    {
      date: '',
      particulars: 'To Share Allotment A/C',
      isDebit: false,
      lf: '',
      debit: '',
      credit: '3,00,000',
      narration: '(Being allotment money received on 10,000 equity shares @ Rs. 30 per share)',
    },
    {
      date: '2080/02/01',
      particulars: 'Share First & Final Call A/C',
      isDebit: true,
      lf: '02',
      debit: '2,00,000',
      credit: '',
      narration: '',
    },
    {
      date: '',
      particulars: 'To Share Capital A/C',
      isDebit: false,
      lf: '',
      debit: '',
      credit: '2,00,000',
      narration: '(Being share call money due on 10,000 shares @ Rs. 20 per share as per Board Resolution No. 4)',
    },
  ];

  return (
    <div className="min-h-screen bg-cream-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Banner */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-3">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                KaTeX & Typography Engine QA Test
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy tracking-tight">
                Typesetting, KaTeX & Unicode Verification
              </h1>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
                Validation suite for textbook-quality mathematical formulas, Devanagari Unicode
                normalization, radical overbars, matrix determinants, and accounting journal tables.
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5 text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="font-semibold text-nepal-teal-dark">KaTeX CSS: Loaded</span>
              <span>Spec: NCF 2076 / NEB 2083</span>
              <span>Radicals: Fully Covered</span>
            </div>
          </div>
        </div>

        {/* Test Case 1: Quadratic Formula */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm font-black border border-teal-200">
                1
              </span>
              Quadratic Formula (Radical Overbar & Stacked Fraction)
            </h2>
            <span className="text-xs font-medium px-2.5 py-1 bg-teal-50 text-teal-700 rounded-md border border-teal-200">
              Grade 10 SEE & Grade 11 Math
            </span>
          </div>

          <div className="text-sm text-slate-700 mb-4">
            <MathRenderer content={quadraticExplanation} />
          </div>

          <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200">
            <MathRenderer content={quadraticLatex} block />
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-200">
              <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Horizontal radical overbar completely covers $b^2 - 4ac$ radicand</span>
            </div>
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-200">
              <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Stacked fraction cleanly divides numerator by denominator $2a$</span>
            </div>
          </div>
        </div>

        {/* Test Case 2: Adiabatic Equation */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm font-black border border-teal-200">
                2
              </span>
              Adiabatic Process Equation (Greek Letters & Exponents)
            </h2>
            <span className="text-xs font-medium px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md border border-blue-200">
              Grade 11 & 12 Physics (Thermodynamics)
            </span>
          </div>

          <div className="text-sm text-slate-700 mb-4">
            <MathRenderer content={adiabaticExplanation} />
          </div>

          <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200">
            <MathRenderer content={adiabaticLatex} block />
          </div>

          <div className="mt-4 flex items-center gap-2 bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-200 text-xs">
            <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Greek character $\gamma$ (gamma) renders with crisp serif math glyphs and correct superscript elevation</span>
          </div>
        </div>

        {/* Test Case 3: 3x3 Determinant */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm font-black border border-teal-200">
                3
              </span>
              $3 \times 3$ Determinant Matrix
            </h2>
            <span className="text-xs font-medium px-2.5 py-1 bg-purple-50 text-purple-700 rounded-md border border-purple-200">
              Grade 11 & 12 Mathematics & Business Math
            </span>
          </div>

          <div className="text-sm text-slate-700 mb-4">
            <MathRenderer content={determinantExplanation} />
          </div>

          <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200 overflow-x-auto">
            <MathRenderer content={determinantLatex} block />
          </div>

          <div className="mt-4 flex items-center gap-2 bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-200 text-xs">
            <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Vertical determinant bars `|` encompass all 3 rows symmetrically without clipping or wrapping</span>
          </div>
        </div>

        {/* Test Case 4: Formatted Journal Entry Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm font-black border border-teal-200">
                4
              </span>
              Formatted Accounting Journal Table (Nepal NEB Board Format)
            </h2>
            <span className="text-xs font-medium px-2.5 py-1 bg-amber-50 text-amber-700 rounded-md border border-amber-200">
              Grade 12 Principles of Accounting
            </span>
          </div>

          <p className="text-sm text-slate-600 mb-4">
            Standard examination ledger template required by NEB for Share Capital issue entries with
            indentation, L.F. references, and explanatory narrations:
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="accounting-table w-full text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="py-2.5 px-3 border border-slate-300 w-28">Date</th>
                  <th className="py-2.5 px-4 border border-slate-300">Particulars</th>
                  <th className="py-2.5 px-2 border border-slate-300 text-center w-14">L.F.</th>
                  <th className="py-2.5 px-4 border border-slate-300 text-right w-36">Debit (Rs.)</th>
                  <th className="py-2.5 px-4 border border-slate-300 text-right w-36">Credit (Rs.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {journalEntries.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-2 px-3 border border-slate-200 text-slate-600 text-xs align-top">
                      {row.date}
                    </td>
                    <td className="py-2 px-4 border border-slate-200">
                      <div className={row.isDebit ? 'font-medium text-slate-800' : 'pl-6 text-slate-700'}>
                        {row.particulars}
                        {row.isDebit && <span className="float-right text-xs text-slate-500 font-mono">Dr.</span>}
                      </div>
                      {row.narration && (
                        <div className="narration text-xs text-slate-500 italic mt-1 pl-4">
                          {row.narration}
                        </div>
                      )}
                    </td>
                    <td className="py-2 px-2 border border-slate-200 text-center text-xs text-slate-500">
                      {row.lf}
                    </td>
                    <td className="py-2 px-4 border border-slate-200 text-right font-mono text-slate-800">
                      {row.debit}
                    </td>
                    <td className="py-2 px-4 border border-slate-200 text-right font-mono text-slate-800">
                      {row.credit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Test Case 5: Preeti-to-Unicode Interactive Normalizer */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm font-black border border-teal-200">
                5
              </span>
              Legacy Preeti-to-Unicode Normalization Utility
            </h2>
            <span className="text-xs font-medium px-2.5 py-1 bg-rose-50 text-rose-700 rounded-md border border-rose-200">
              CDC / NEB PDF Ingestion
            </span>
          </div>

          <p className="text-sm text-slate-600 mb-4">
            Converts legacy CDC / NEB ASCII Preeti font text copied from past government PDFs into standard
            searchable UTF-8 Devanagari Unicode:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Input Preeti Text (e.g. from legacy CDC PDF):
              </label>
              <textarea
                value={testPreetiInput}
                onChange={(e) => setTestPreetiInput(e.target.value)}
                rows={3}
                className="w-full p-2.5 text-sm font-mono border border-slate-300 rounded-lg focus:ring-2 focus:ring-nepal-teal focus:outline-none"
              />
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setTestPreetiInput('s]Gb| g]kfn sIff !@')}
                  className="text-xs px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-700"
                >
                  Preset 1 (केन्द्र नेपाल कक्षा १२)
                </button>
                <button
                  type="button"
                  onClick={() => setTestPreetiInput('ljBfyL{sf] nflu clgjfo{ ljifo')}
                  className="text-xs px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-700"
                >
                  Preset 2 (विद्यार्थीको लागि अनिवार्य विषय)
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold text-slate-600">Normalized Unicode Devanagari:</span>
                <span className="text-xs text-emerald-600 font-medium">
                  {isLikelyPreeti(testPreetiInput) ? '✓ Preeti Detected' : 'Unicode Output'}
                </span>
              </div>
              <div className="w-full min-h-[96px] p-3 text-base font-sans bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-medium">
                {preetiToUnicode(testPreetiInput) || <span className="text-slate-400">Converted text will appear here...</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Test Case 6: Live Custom KaTeX Playground */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm font-black border border-teal-200">
                6
              </span>
              Live LaTeX & Markdown Formula Playground
            </h2>
            <span className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md border border-slate-200">
              Interactive Tester
            </span>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={customMathInput}
              onChange={(e) => setCustomMathInput(e.target.value)}
              placeholder="Enter LaTeX formula here (e.g. \sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6})"
              className="w-full p-2.5 text-sm font-mono border border-slate-300 rounded-lg focus:ring-2 focus:ring-nepal-teal focus:outline-none"
            />
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 min-h-[70px] flex items-center justify-center">
              <MathRenderer content={customMathInput} block />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
