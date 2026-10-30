const graphClass = 'h-auto w-full max-w-full';

export function GasLawGraphs() {
  return (
    <section aria-labelledby="gas-law-graphs-title" className="grid gap-4 sm:grid-cols-2">
      <h2 id="gas-law-graphs-title" className="sr-only">Graphs for Boyle’s and Charles’s laws</h2>

      <figure className="min-w-0 rounded-2xl border border-[#E5E5EA] bg-[#FAFCFB] p-4 sm:p-5">
        <svg className={graphClass} viewBox="0 0 340 230" role="img" aria-labelledby="boyle-graph-title boyle-graph-desc">
          <title id="boyle-graph-title">Boyle’s law: volume against pressure</title>
          <desc id="boyle-graph-desc">At constant temperature, volume decreases along a curved inverse relationship as pressure increases.</desc>
          <path d="M58 22V174H314" fill="none" stroke="#64748B" strokeWidth="2" />
          <path d="M74 38 C108 77 151 111 211 137 C247 153 279 160 302 164" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          <path d="M58 174H314" stroke="#64748B" strokeWidth="2" />
          <text x="25" y="31" fill="#334155" fontSize="15" fontWeight="600">V</text>
          <text x="215" y="201" fill="#334155" fontSize="14" fontWeight="600">Pressure, P</text>
          <text x="105" y="61" fill="#0F766E" fontSize="13" fontWeight="600">T constant</text>
          <text x="183" y="222" textAnchor="middle" fill="#64748B" fontSize="12">Volume falls as pressure rises</text>
        </svg>
        <figcaption className="mt-2 text-sm font-semibold text-slate-800">Boyle’s law: inverse V–P curve</figcaption>
      </figure>

      <figure className="min-w-0 rounded-2xl border border-[#E5E5EA] bg-[#FAFCFB] p-4 sm:p-5">
        <svg className={graphClass} viewBox="0 0 340 230" role="img" aria-labelledby="boyle-reciprocal-title boyle-reciprocal-desc">
          <title id="boyle-reciprocal-title">Boyle’s law: volume against reciprocal pressure</title>
          <desc id="boyle-reciprocal-desc">At constant temperature, volume is directly proportional to the reciprocal of pressure, giving a straight line through the origin.</desc>
          <path d="M58 22V174H314" fill="none" stroke="#64748B" strokeWidth="2" />
          <path d="M58 174L300 34" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="58" cy="174" r="4" fill="#D97706" />
          <text x="25" y="31" fill="#334155" fontSize="15" fontWeight="600">V</text>
          <text x="190" y="201" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="600">Reciprocal pressure, 1/P</text>
          <text x="183" y="222" textAnchor="middle" fill="#64748B" fontSize="12">Straight line through the origin</text>
        </svg>
        <figcaption className="mt-2 text-sm font-semibold text-slate-800">Boyle’s law: V against 1/P is linear</figcaption>
      </figure>

      <figure className="min-w-0 rounded-2xl border border-[#E5E5EA] bg-[#FAFCFB] p-4 sm:p-5">
        <svg className={graphClass} viewBox="0 0 340 230" role="img" aria-labelledby="boyle-product-title boyle-product-desc">
          <title id="boyle-product-title">Boyle’s law: pressure–volume product against pressure</title>
          <desc id="boyle-product-desc">For a fixed amount of gas at constant temperature, the product pressure times volume stays constant as pressure changes.</desc>
          <path d="M58 22V174H314" fill="none" stroke="#64748B" strokeWidth="2" />
          <path d="M68 92H302" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          <text x="25" y="31" fill="#334155" fontSize="15" fontWeight="600">PV</text>
          <text x="215" y="201" fill="#334155" fontSize="14" fontWeight="600">Pressure, P</text>
          <text x="183" y="222" textAnchor="middle" fill="#64748B" fontSize="12">PV remains constant on an isotherm</text>
        </svg>
        <figcaption className="mt-2 text-sm font-semibold text-slate-800">Boyle’s law: PV stays constant</figcaption>
      </figure>

      <figure className="min-w-0 rounded-2xl border border-[#E5E5EA] bg-[#FAFCFB] p-4 sm:p-5">
        <svg className={graphClass} viewBox="0 0 340 230" role="img" aria-labelledby="charles-k-title charles-k-desc">
          <title id="charles-k-title">Charles’s law: volume against kelvin temperature</title>
          <desc id="charles-k-desc">At constant pressure, volume is directly proportional to absolute temperature. The ideal-gas line extrapolates to zero volume at zero kelvin.</desc>
          <path d="M58 22V174H314" fill="none" stroke="#64748B" strokeWidth="2" />
          <path d="M58 174L300 38" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="58" cy="174" r="4" fill="#D97706" />
          <text x="25" y="31" fill="#334155" fontSize="15" fontWeight="600">V</text>
          <text x="173" y="201" fill="#334155" fontSize="14" fontWeight="600">Temperature, T (K)</text>
          <text x="82" y="151" fill="#B45309" fontSize="12" fontWeight="600">0 K</text>
          <text x="183" y="222" textAnchor="middle" fill="#64748B" fontSize="12">Pressure and amount of gas constant</text>
        </svg>
        <figcaption className="mt-2 text-sm font-semibold text-slate-800">Charles’s law: V is proportional to T in kelvin</figcaption>
      </figure>

      <figure className="min-w-0 rounded-2xl border border-[#E5E5EA] bg-[#FAFCFB] p-4 sm:p-5 sm:col-span-2">
        <svg className={graphClass} viewBox="0 0 680 230" role="img" aria-labelledby="charles-c-title charles-c-desc">
          <title id="charles-c-title">Charles’s law plotted against Celsius temperature</title>
          <desc id="charles-c-desc">The straight-line volume trend crosses the temperature axis at minus 273.15 degrees Celsius when extrapolated for an ideal gas. Actual gases liquefy before reaching this limit.</desc>
          <path d="M52 28V170H635" fill="none" stroke="#64748B" strokeWidth="2" />
          <path d="M75 170L330 108" fill="none" stroke="#D97706" strokeWidth="3" strokeDasharray="8 7" />
          <path d="M330 108L610 40" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          <path d="M330 102V176" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="330" cy="108" r="4" fill="#0F766E" />
          <text x="21" y="36" fill="#334155" fontSize="15" fontWeight="600">V</text>
          <text x="502" y="202" fill="#334155" fontSize="14" fontWeight="600">Temperature, t (°C)</text>
          <text x="75" y="193" fill="#B45309" fontSize="12" fontWeight="600">−273.15 °C (extrapolated)</text>
          <text x="330" y="193" textAnchor="middle" fill="#334155" fontSize="12">0 °C</text>
          <text x="390" y="222" textAnchor="middle" fill="#64748B" fontSize="12">Extrapolated zero-volume point is an ideal-gas limit, not an attainable gas state</text>
        </svg>
        <figcaption className="mt-2 text-sm font-semibold text-slate-800">Celsius plot: the line extrapolates to absolute zero</figcaption>
      </figure>
    </section>
  );
}
