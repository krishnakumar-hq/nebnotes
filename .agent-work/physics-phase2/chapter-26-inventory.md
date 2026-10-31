# Grade 11 Physics Chapter 26: Solids & Recent Advances in Physics — Implementation Inventory

## 1. Metadata and Curriculum Alignment
- **Chapter Number:** 26
- **Chapter Title:** Solids & Recent Advances in Physics
- **Unit / Group:** Group D — Modern Physics (Final Chapter of Curriculum)
- **Source Range:** CDC Grade 11 Physics Textbook, pp. 496–516
- **Route:** `/subjects/physics/chapters/solids`

## 2. Content Inventory
- **Theory Sections:** 7 comprehensive sections
  1. Particles and Antiparticles (Dirac theory, mass-spin equality, opposite charges, pair annihilation $e^- + e^+ \to 2\gamma$)
  2. The Standard Model: Leptons, Quarks, and Fundamental Forces (6 quarks, 6 leptons, gauge bosons: gluons, photons, W/Z, gravitons)
  3. Hadrons: Baryons and Mesons (confinement, Baryons $qqq$, Mesons $q\bar{q}$, proton $uud$, neutron $udd$, pion $u\bar{d}$, kaon $u\bar{s}$)
  4. Cosmology and the Cosmological Principle (large-scale homogeneity and isotropy, Olbers' paradox resolution)
  5. The Expanding Universe and Hubble's Law ($v = H_0 d$, cosmological redshift $z = \Delta\lambda/\lambda_0 \approx v/c$, Hubble age $T = 1/H_0 \approx 13.8\text{ Gyr}$)
  6. The Big Bang and Cosmic Microwave Background Radiation (CMBR $2.725\text{ K}$ blackbody spectrum, primordial nucleosynthesis $75\%\text{ H} / 25\%\text{ He}$)
  7. Dark Matter, Dark Energy, and Black Holes (flat galactic rotation curves, accelerating cosmic expansion, Schwarzschild radius $R_s = \frac{2GM}{c^2}$, gravitational waves)
- **Worked Examples:** 4 complete step-by-step solved problems
  1. Quark Charge Composition for Protons and Neutrons ($uud = +1e$, $udd = 0$)
  2. Galactic Recessional Velocity from Hubble's Law ($d = 1.6 \times 10^8\text{ ly} \implies v = 3.5 \times 10^6\text{ m/s}$)
  3. Cosmic Redshift and Wavelength Shift of Hydrogen Spectrum ($\lambda_0 = 486\text{ nm} \implies \Delta\lambda = +5.6\text{ nm}, \lambda_{\text{obs}} = 492\text{ nm}$)
  4. Schwarzschild Radius of a 3 Solar Mass Black Hole ($R_s = 8.9\text{ km}$)
- **Practice MCQs:** 4 official curriculum MCQs
  - MCQ 1: Non-fundamental particle $\implies$ Option B (Proton)
  - MCQ 2: Quark combination for proton $\implies$ Option B ($u u d$)
  - MCQ 3: Baryon and Meson quark structure $\implies$ Option D (Baryon $u c d$, Meson $c \bar{u}$)
  - MCQ 7: Sodium atom subatomic composition $\implies$ Option A ($23$ hadrons, $23$ baryons, $0$ mesons, $11$ leptons)
- **Written Exercises:** 11 questions (Q4–Q15 with all lettered subparts, quark charge deductions, and cosmological proofs)
  - Q4: Hadron definition, meson/baryon quark counts, antiproton charge ($-1e$) and structure ($\bar{u}\bar{u}\bar{d}$)
  - Q5: Lepton, hadron, meson, and baryon classifications
  - Q6: Hadron property table ($\pi^+$, neutron, $K^+$), antibaryon example, electron vs positron
  - Q8: Explicit charges on electron, neutrino, up quark ($+2/3e$), positron, down quark ($-1/3e$), strange quark
  - Q9: Universal similarity and difference between particle and antiparticle
  - Q10: Why quarks are fundamental while nucleons are composite
  - Q11: Subatomic taxonomy for proton, pion, muon, photon, neutron
  - Q12: Precise physical distinction between fundamental quarks and composite neutrons
  - Q13: Simultaneous algebraic proof of fractional quark charges from proton and neutron net charges
  - Q14: Hubble velocity calculation ($v = 3.5 \times 10^6\text{ m/s}$) and spectral line redshift ($\lambda = 492\text{ nm}$)
  - Q15: Formal statement of Hubble's law, Doppler redshift principles, and observational evidence for expanding universe and Big Bang

## 3. Visuals and Interactive Simulations
- `HubbleLawExpansionSimulator`: Interactive cosmology simulator with distance slider ($10$ to $500\text{ Mpc}$), displaying live recessional velocity $v$, redshift parameter $z$, spectral absorption line shift across the visible rainbow, and cosmic lookback time.
- `StandardModelParticleTableSVG`: High-clarity 3-column reference chart illustrating the 6 Quarks, 6 Leptons, 4 Vector Gauge Bosons, and the Higgs Boson with charges and mass generations.
- `BlackHoleEventHorizonSVG`: Relativistic diagram illustrating the Schwarzschild event horizon $R_s = \frac{2GM}{c^2}$, accretion disc, curved spacetime geodesics, and trapped photon paths.

## 4. Test Verification
- All tests passing 100% via `scripts/verify-physics-chapter26.mjs`.
