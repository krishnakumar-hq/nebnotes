# Grade 11 Physics Chapter 23: D.C. Circuits — Implementation Inventory

## 1. Metadata and Curriculum Alignment
- **Chapter Number:** 23
- **Chapter Title:** D.C. Circuits
- **Unit / Group:** Group C — Electricity and Magnetism (Final Chapter of Group C)
- **Source Range:** CDC Grade 11 Physics Textbook, pp. 431–458
- **Route:** `/subjects/physics/chapters/dc-circuits`

## 2. Content Inventory
- **Theory Sections:** 7 comprehensive sections
  1. Electric Current and Microscopic Drift Velocity ($I = n A v_d q$, microscopic derivation)
  2. Electromotive Force (EMF) and Potential Difference (p.d.) ($V = \varepsilon - Ir$)
  3. Ohm's Law and Non-Ohmic Electrical Characteristics (metallic conductors, filament lamp, diode, thermistor, LDR)
  4. Resistivity and Temperature Coefficient of Resistance ($R = \rho L / A$, $R_T = R_0(1 + \alpha \Delta T)$)
  5. Resistors in Series and Parallel Combinations ($R_s = R_1 + R_2$, $1/R_p = 1/R_1 + 1/R_2$)
  6. Potential Divider Circuits and Sensor Applications ($V_{\text{out}} = \frac{R_2}{R_1 + R_2} V_{\text{in}}$, LDR/thermistor transducers)
  7. Electrical Energy, Power, and Joule Heating ($P = VI = I^2 R = V^2/R$, $H = I^2 R t$, maximum power transfer $R = r$)
- **Worked Examples:** 5 complete step-by-step solved problems
  1. Drift Velocity in Tungsten Filament ($v_d \approx 80\text{ mm/s}$) vs Copper Leads ($v_d \approx 0.048\text{ mm/s}$)
  2. Potential Difference of Electric Kettle ($W = 540\text{ kJ}, I = 12.5\text{ A}, t = 3\text{ min} \implies V = 240\text{ V}$)
  3. Resistivity and Resistance of Nichrome Wire ($L = 2.5\text{ m}, A = 0.50\text{ mm}^2 \implies R = 5.5\ \Omega$)
  4. Light-Sensor Potential Divider Output ($9\text{ V}$ supply: daylight $0.43\text{ V}$ to dark $7.2\text{ V}$)
  5. Cell EMF and Internal Resistance from Two Load Resistors ($r = 1.14\ \Omega, \varepsilon = 4.11\text{ V}$)
- **Practice MCQs:** 11 official curriculum MCQs
  - MCQ 1: Four resistors ratio $I_0 / I_1$ $\implies$ Option D ($10$)
  - MCQ 2: Lamp efficiency comparison $\implies$ Option D (LED lamp, lowest power 6W)
  - MCQ 3: Battery energy conversion $\implies$ Option C ($\text{EMF} = E/Q, I = Q/t$)
  - MCQ 4: Lightning strike electron count $\implies$ Option A ($n = I t / e$)
  - MCQ 5: Parallel resistor derivation premise $\implies$ Option B (potential difference across each is the same)
  - MCQ 6: Terminal p.d. expression $\implies$ Option D ($V = \varepsilon - I r$)
  - MCQ 7: Motor lift efficiency $\implies$ Option D ($\eta = \frac{m g h}{V I t}$)
  - MCQ 8: $V$ vs $I$ graph analysis $\implies$ Option D ($\varepsilon = \text{y-intercept}, r = -\text{gradient}$)
  - MCQ 9: Increased internal resistance effect $\implies$ Option C (both ammeter and voltmeter decrease)
  - MCQ 10: Four lamps parallel brightness $\implies$ Option C (normal brightness)
  - MCQ 11: Nichrome resistivity calculation $\implies$ Option C ($5.0 \times 10^{-7}\ \Omega\cdot\text{m}$)
- **Written Exercises:** 6 questions (Q12–Q17 with all lettered subparts and numerical solutions)
  - Q12: Household copper wiring ($v_d = 0.24\text{ mm/s}$) and $\text{CuSO}_4$ electrolyte ion drift ($v_d = 0.016\text{ mm/s}$)
  - Q13: Incandescent tungsten lamp filament drift velocity ($v_d = 1.5\text{ mm/s}$)
  - Q14: Narrow copper wire drift speed ($v_d = 0.055\text{ mm/s}$)
  - Q15: Transport equation terms and semiconductor ribbon drift velocity ($v \approx 0.30\text{ m/s}$)
  - Q16: LDR twilight circuit design ($R_1 = 26\text{ k}\Omega$ for $V_{\text{out}} \le 2.5\text{ V}$ at $200\text{ lux}$)
  - Q17: Network resistance $R = 116\ \Omega$ and current change upon disconnecting $R$ ($220\text{ mA} \to 160\text{ mA}$)

## 3. Visuals and Interactive Simulations
- `PotentialDividerSensorSimulator`: Interactive potential divider simulator supporting LDR and NTC thermistor sensor transducers with stimulus sliders, displaying live branch resistances, divider current, output voltage, and relay trigger status.
- `TerminalVoltageInternalResistanceGraphSVG`: Clean SVG diagram illustrating the $V$ vs $I$ characteristic line, showing the EMF $y$-intercept, short-circuit current, negative gradient $-r$, and the shaded lost volts ($Ir$) triangle.
- `DriftVelocityConductorSVG`: Microscopic diagram of electron transport in a conductor showing positive lattice ions, chaotic scattering paths, and net drift against the electric field vector.

## 4. Test Verification
- All tests passing 100% via `scripts/verify-physics-chapter23.mjs`.
