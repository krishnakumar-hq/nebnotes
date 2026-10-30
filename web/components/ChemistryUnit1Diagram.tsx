import React from 'react';

/** Original particle models for the Grade 11 chemistry fundamentals lesson. */
export function ChemistryUnit1Diagram() {
  return (
    <figure className="my-6 rounded-2xl border border-emerald-100 bg-gradient-to-br from-[#f5faf6] to-white p-4 sm:p-6">
      <figcaption className="mb-4 text-sm font-semibold text-slate-800">
        Four ways to represent the particles in substances
      </figcaption>
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="rounded-xl border border-slate-100 bg-white p-2 text-center sm:p-3">
          <svg viewBox="0 0 180 100" role="img" aria-label="One carbon atom" className="mx-auto h-24 w-full">
            <circle cx="90" cy="48" r="31" fill="#d9eee0" stroke="#25814f" strokeWidth="2" />
            <text x="90" y="55" textAnchor="middle" fontSize="20" fontWeight="700" fill="#14532d">C</text>
          </svg>
          <p className="text-sm font-bold text-slate-800">Atom</p>
          <p className="text-xs text-slate-600">one carbon atom</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-white p-2 text-center sm:p-3">
          <svg viewBox="0 0 180 100" role="img" aria-label="A hydrogen molecule made of two bonded hydrogen atoms" className="mx-auto h-24 w-full">
            <line x1="76" y1="48" x2="104" y2="48" stroke="#64748b" strokeWidth="4" />
            <circle cx="68" cy="48" r="25" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <circle cx="112" cy="48" r="25" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <text x="68" y="54" textAnchor="middle" fontSize="16" fontWeight="700" fill="#075985">H</text>
            <text x="112" y="54" textAnchor="middle" fontSize="16" fontWeight="700" fill="#075985">H</text>
          </svg>
          <p className="text-sm font-bold text-slate-800">Molecule</p>
          <p className="text-xs text-slate-600">H₂ · one element</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-white p-2 text-center sm:p-3">
          <svg viewBox="0 0 180 100" role="img" aria-label="A water molecule with one oxygen atom bonded to two hydrogen atoms" className="mx-auto h-24 w-full">
            <line x1="78" y1="48" x2="113" y2="27" stroke="#64748b" strokeWidth="4" />
            <line x1="78" y1="48" x2="113" y2="69" stroke="#64748b" strokeWidth="4" />
            <circle cx="73" cy="48" r="27" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
            <circle cx="124" cy="23" r="19" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <circle cx="124" cy="73" r="19" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <text x="73" y="54" textAnchor="middle" fontSize="16" fontWeight="700" fill="#991b1b">O</text>
            <text x="124" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="#075985">H</text>
            <text x="124" y="78" textAnchor="middle" fontSize="14" fontWeight="700" fill="#075985">H</text>
          </svg>
          <p className="text-sm font-bold text-slate-800">Compound molecule</p>
          <p className="text-xs text-slate-600">H₂O · two elements</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-white p-2 text-center sm:p-3">
          <svg viewBox="0 0 180 100" role="img" aria-label="Alternating positive sodium and negative chloride ions in a sodium chloride lattice" className="mx-auto h-24 w-full">
            <circle cx="48" cy="34" r="19" fill="#d9eee0" stroke="#25814f" strokeWidth="2" />
            <circle cx="90" cy="34" r="19" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <circle cx="132" cy="34" r="19" fill="#d9eee0" stroke="#25814f" strokeWidth="2" />
            <circle cx="48" cy="76" r="19" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <circle cx="90" cy="76" r="19" fill="#d9eee0" stroke="#25814f" strokeWidth="2" />
            <circle cx="132" cy="76" r="19" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <text x="48" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="#14532d">Na⁺</text>
            <text x="90" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">Cl⁻</text>
            <text x="132" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="#14532d">Na⁺</text>
            <text x="48" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">Cl⁻</text>
            <text x="90" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#14532d">Na⁺</text>
            <text x="132" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">Cl⁻</text>
          </svg>
          <p className="text-sm font-bold text-slate-800">Ionic solid</p>
          <p className="text-xs text-slate-600">NaCl · formula units</p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-600">
        A molecule is a discrete bonded particle. Ionic solids such as sodium chloride form a repeating lattice, so NaCl describes a formula unit rather than a molecule.
      </p>
    </figure>
  );
}
