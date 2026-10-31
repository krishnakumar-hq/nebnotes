import { Chapter } from '../types';

export type PhysicsChapterContentStatus = 'complete' | 'planned';

export type PhysicsLearningAreaKey =
  | 'mechanics'
  | 'heat-thermodynamics'
  | 'wave-optics'
  | 'electricity-magnetism'
  | 'modern-physics';

export interface Grade11PhysicsChapter {
  number: number;
  id: string;
  title: string;
  nepaliTitle?: string;
  summary: string;
  area: PhysicsLearningAreaKey;
  status: PhysicsChapterContentStatus;
  route?: string;
  statusLabel: string;
  resourceDescription: string;
  iconName: string;
}

export interface PhysicsLearningArea {
  key: PhysicsLearningAreaKey;
  label: string;
  range: string;
  description: string;
  colorScheme: {
    bg: string;
    border: string;
    badge: string;
    accent: string;
  };
}

export const GRADE11_PHYSICS_AREAS: PhysicsLearningArea[] = [
  {
    key: 'mechanics',
    label: 'Mechanics',
    range: 'Chapters 1–8',
    description: 'Physical quantities, vectors, kinematics, dynamics, work-energy, circular motion, gravitation, and elasticity.',
    colorScheme: {
      bg: 'bg-sky-50/50',
      border: 'border-sky-200',
      badge: 'bg-sky-100 text-sky-900 border-sky-200',
      accent: 'text-sky-700',
    },
  },
  {
    key: 'heat-thermodynamics',
    label: 'Heat and Thermodynamics',
    range: 'Chapters 9–13',
    description: 'Thermal physics, thermometry, thermal expansion, calorimetry, heat transfer modes, and kinetic theory of ideal gases.',
    colorScheme: {
      bg: 'bg-amber-50/50',
      border: 'border-amber-200',
      badge: 'bg-amber-100 text-amber-900 border-amber-200',
      accent: 'text-amber-700',
    },
  },
  {
    key: 'wave-optics',
    label: 'Wave and Optics',
    range: 'Chapters 14–18',
    description: 'Reflection at curved mirrors, refraction at plane surfaces, prisms, lenses, dispersion, and optical phenomena.',
    colorScheme: {
      bg: 'bg-teal-50/50',
      border: 'border-teal-200',
      badge: 'bg-teal-100 text-teal-900 border-teal-200',
      accent: 'text-teal-700',
    },
  },
  {
    key: 'electricity-magnetism',
    label: 'Electricity and Magnetism',
    range: 'Chapters 19–23',
    description: 'Electrostatics, electric fields, potential and energy, capacitance, and direct current circuits.',
    colorScheme: {
      bg: 'bg-indigo-50/50',
      border: 'border-indigo-200',
      badge: 'bg-indigo-100 text-indigo-900 border-indigo-200',
      accent: 'text-indigo-700',
    },
  },
  {
    key: 'modern-physics',
    label: 'Modern Physics',
    range: 'Chapters 24–26',
    description: 'Nuclear structure and radioactivity, atomic energy levels, and solid state physics.',
    colorScheme: {
      bg: 'bg-violet-50/50',
      border: 'border-violet-200',
      badge: 'bg-violet-100 text-violet-900 border-violet-200',
      accent: 'text-violet-700',
    },
  },
];

/**
 * Complete Grade 11 Physics 26-Chapter Curriculum.
 * Conforms strictly to the official Curriculum Development Centre (CDC) 2024 First Edition textbook.
 * Note: Textbook page numbers are deliberately omitted in accordance with site display rules.
 */
export const GRADE11_PHYSICS_CHAPTERS: Grade11PhysicsChapter[] = [
  // ==========================================
  // MECHANICS (Chapters 1–8)
  // ==========================================
  {
    number: 1,
    id: 'g11-phy-c01',
    title: 'Physical Quantities',
    summary: 'Measurement, SI base and supplementary units, accuracy vs precision, significant figures, dimensional formulas and equations, and applications of dimensional analysis.',
    area: 'mechanics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c01',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Complete textbook notes, worked examples, interactive exercises with MCQs, diagram analysis, and curriculum revision.',
    iconName: 'Ruler',
  },
  {
    number: 2,
    id: 'g11-phy-c02',
    title: 'Vectors',
    summary: 'Scalar and vector quantities, triangle and parallelogram laws of addition, resolution into components, scalar dot product, and vector cross product.',
    area: 'mechanics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c02',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Complete textbook notes, derivations of vector laws, 18 interactive MCQs, 18 structured and numerical problems, Project Work 2.1, and curriculum revision.',
    iconName: 'Compass',
  },
  {
    number: 3,
    id: 'g11-phy-c03',
    title: 'Kinematics',
    summary: 'Equations of motion under uniform acceleration, relative velocity in one and two dimensions, graphical motion analysis, and projectile trajectory.',
    area: 'mechanics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c03',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Complete textbook notes, graphical equations of motion derivations, 18 interactive MCQs, 22 structured and numerical problems, Project Work 3.1, and curriculum revision.',
    iconName: 'Activity',
  },
  {
    number: 4,
    id: 'g11-phy-c04',
    title: 'Dynamics',
    summary: 'Newton laws of motion, momentum, impulse, conservation of linear momentum, friction (static and kinetic), and angle of repose.',
    area: 'mechanics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c04',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Complete textbook notes, 9 worked examples, 18 interactive MCQs, 25 structured and numerical problems, Project Work 4, and curriculum revision.',
    iconName: 'Zap',
  },
  {
    number: 5,
    id: 'g11-phy-c05',
    title: 'Work, Energy & Power',
    summary: 'Work done by constant and variable forces, work-energy theorem, kinetic and potential energy, conservation of mechanical energy, and power efficiency.',
    area: 'mechanics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c05',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Complete textbook notes, 10 worked examples, 12 interactive MCQs, 26 structured and numerical problems, Project Work 5, and curriculum revision.',
    iconName: 'Gauge',
  },
  {
    number: 6,
    id: 'g11-phy-c06',
    title: 'Circular Motion',
    summary: 'Angular displacement, velocity, acceleration, centripetal acceleration and force, conical pendulum, vertical circle motion, and banked tracks.',
    area: 'mechanics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c06',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Complete textbook notes, 12 worked examples, 18 interactive MCQs, 21 structured and numerical problems, Project Work 5.1, and curriculum revision.',
    iconName: 'RotateCw',
  },
  {
    number: 7,
    id: 'g11-phy-c07',
    title: 'Gravitation',
    summary: 'Newton law of universal gravitation, gravitational field strength and potential, variation of g with altitude and depth, escape velocity, and satellite motion.',
    area: 'mechanics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c07',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Complete textbook notes, 8 worked examples, 15 interactive MCQs, 20 structured and numerical problems, Projects 6.1 & 6.2, and curriculum revision.',
    iconName: 'Globe',
  },
  {
    number: 8,
    id: 'g11-phy-c08',
    title: 'Elasticity',
    summary: 'Stress, strain, Hooke law, elastic moduli (Young, bulk, shear), Poisson ratio, and elastic potential energy stored in stretched wires.',
    area: 'mechanics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c08',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Stress-strain curves, modulus calculations, energy density proofs, and numerical problems planned for Phase 2.',
    iconName: 'Maximize2',
  },

  // ==========================================
  // HEAT AND THERMODYNAMICS (Chapters 9–13)
  // ==========================================
  {
    number: 9,
    id: 'g11-phy-c09',
    title: 'Heat and Temperature',
    summary: 'Concept of heat and internal energy, temperature scales (Celsius, Fahrenheit, Kelvin), thermometry, and liquid-in-glass and resistance thermometers.',
    area: 'heat-thermodynamics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c09',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Thermometric properties, fixed points, temperature conversion equations, and practice exercises planned for Phase 2.',
    iconName: 'Thermometer',
  },
  {
    number: 10,
    id: 'g11-phy-c10',
    title: 'Thermal Expansion',
    summary: 'Linear, superficial, and cubical expansion of solids, relation between coefficients, anomalous expansion of water, and real/apparent expansion of liquids.',
    area: 'heat-thermodynamics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c10',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Expansion formulas, thermal stress in clamped rods, bimetallic strips, and worked numericals planned for Phase 2.',
    iconName: 'TrendingUp',
  },
  {
    number: 11,
    id: 'g11-phy-c11',
    title: 'Quantity of Heat',
    summary: 'Specific heat capacity, heat capacity, principle of calorimetry, change of state, latent heat of fusion and vaporization, and Newton law of cooling.',
    area: 'heat-thermodynamics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c11',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Method of mixtures, phase change graphs, cooling curve experiments, and numerical solutions planned for Phase 2.',
    iconName: 'Flame',
  },
  {
    number: 12,
    id: 'g11-phy-c12',
    title: 'Rate of Heat Flow',
    summary: 'Thermal conduction, coefficient of thermal conductivity, temperature gradient, convection, radiation, blackbody radiation, and Stefan-Boltzmann law.',
    area: 'heat-thermodynamics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c12',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Heat flow across composite slabs, radiation laws, emissivity, and thermal conductance numericals planned for Phase 2.',
    iconName: 'Wind',
  },
  {
    number: 13,
    id: 'g11-phy-c13',
    title: 'Ideal Gas',
    summary: 'Gas laws (Boyle, Charles, Avogadro), equation of state PV = nRT, kinetic theory of gases, pressure of an ideal gas, and root-mean-square speed.',
    area: 'heat-thermodynamics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c13',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Kinetic theory derivations, molecular kinetic energy, RMS speed relations, and gas law numericals planned for Phase 2.',
    iconName: 'Boxes',
  },

  // ==========================================
  // WAVE AND OPTICS (Chapters 14–18)
  // ==========================================
  {
    number: 14,
    id: 'g11-phy-c14',
    title: 'Reflection at Curved Mirror',
    summary: 'Concave and convex spherical mirrors, mirror formula 1/f = 1/u + 1/v, linear magnification, and ray tracing for real and virtual images.',
    area: 'wave-optics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c14',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Ray diagrams, sign conventions, mirror formula proofs, and optical geometry numericals planned for Phase 2.',
    iconName: 'Disc',
  },
  {
    number: 15,
    id: 'g11-phy-c15',
    title: 'Refraction at Plane Surfaces',
    summary: 'Laws of refraction, Snell law, refractive index, lateral displacement, critical angle, total internal reflection, and optical fibres.',
    area: 'wave-optics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c15',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Apparent depth calculations, TIR critical conditions, optical fiber light guides, and exercises planned for Phase 2.',
    iconName: 'Sliders',
  },
  {
    number: 16,
    id: 'g11-phy-c16',
    title: 'Refraction Through Prisms',
    summary: 'Refraction through a triangular glass prism, angle of deviation, condition of minimum deviation, and determination of refractive index.',
    area: 'wave-optics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c16',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Prism ray diagrams, minimum deviation derivations, thin prism approximations, and numericals planned for Phase 2.',
    iconName: 'Triangle',
  },
  {
    number: 17,
    id: 'g11-phy-c17',
    title: 'Lens',
    summary: 'Thin spherical lenses, Lens Maker formula, thin lens equation, lateral magnification, power of a lens in dioptres, and combination of lenses.',
    area: 'wave-optics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c17',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Lens Maker formula derivation, image formation ray diagrams, power calculations, and optical problems planned for Phase 2.',
    iconName: 'Glasses',
  },
  {
    number: 18,
    id: 'g11-phy-c18',
    title: 'Dispersion',
    summary: 'Dispersion of white light, angular dispersion, dispersive power of prism materials, chromatic aberration in lenses, and achromatic combinations.',
    area: 'wave-optics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c18',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Spectral dispersion equations, condition for achromatism, lens aberration diagrams, and review questions planned for Phase 2.',
    iconName: 'Sun',
  },

  // ==========================================
  // ELECTRICITY AND MAGNETISM (Chapters 19–23)
  // ==========================================
  {
    number: 19,
    id: 'g11-phy-c19',
    title: 'Electric Charges',
    summary: 'Electric charge properties, quantization and conservation of charge, Coulomb law in vector form, permitivity of free space, and dielectric constant.',
    area: 'electricity-magnetism',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c19',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Coulomb force calculations, superposition principle, electroscope principles, and numerical exercises planned for Phase 2.',
    iconName: 'Sparkles',
  },
  {
    number: 20,
    id: 'g11-phy-c20',
    title: 'Electric Field',
    summary: 'Electric field intensity, electric field lines, electric dipole and dipole moment, electric flux, and Gauss law with electrostatic applications.',
    area: 'electricity-magnetism',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c20',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Field intensity derivations for point charges, dipole field calculations, Gauss theorem proofs, and problems planned for Phase 2.',
    iconName: 'Radio',
  },
  {
    number: 21,
    id: 'g11-phy-c21',
    title: 'Electric Potential, Potential Difference and Potential Energy',
    summary: 'Electric potential due to a point charge, potential difference, relation between field and potential gradient E = -dV/dr, and electrostatic energy.',
    area: 'electricity-magnetism',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c21',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Potential derivations, equipotential surfaces, energy of point charge systems, and worked examples planned for Phase 2.',
    iconName: 'BatteryCharging',
  },
  {
    number: 22,
    id: 'g11-phy-c22',
    title: 'Capacitors',
    summary: 'Capacitance of a conductor, parallel-plate capacitor with and without dielectric, series and parallel combinations, and energy stored in a capacitor.',
    area: 'electricity-magnetism',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c22',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Capacitance derivations, dielectric boundary effects, equivalent capacitance calculations, and exercises planned for Phase 2.',
    iconName: 'Cpu',
  },
  {
    number: 23,
    id: 'g11-phy-c23',
    title: 'D.C. Circuits',
    summary: 'Electric current, drift velocity, Ohm law, resistivity, temperature coefficient of resistance, EMF and internal resistance, and Kirchhoff laws.',
    area: 'electricity-magnetism',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c23',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Drift velocity derivation, circuit loop analysis using Kirchhoff rules, terminal potential difference, and numericals planned for Phase 2.',
    iconName: 'GitBranch',
  },

  // ==========================================
  // MODERN PHYSICS (Chapters 24–26)
  // ==========================================
  {
    number: 24,
    id: 'g11-phy-c24',
    title: 'Nuclear Physics',
    summary: 'Nuclear composition, mass defect, nuclear binding energy, nuclear stability curve, radioactive decay law, half-life, and mean life.',
    area: 'modern-physics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c24',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Radioactive decay equations, half-life problem solving, binding energy calculations, and exam questions planned for Phase 2.',
    iconName: 'Atom',
  },
  {
    number: 25,
    id: 'g11-phy-c25',
    title: 'Energy Levels',
    summary: 'Bohr atomic model, quantization of angular momentum, hydrogen atom energy levels, spectral series (Lyman, Balmer, Paschen), and excitation/ionization.',
    area: 'modern-physics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c25',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Hydrogen radius and energy derivations, spectral transitions, photon energy calculations, and exercises planned for Phase 2.',
    iconName: 'Layers',
  },
  {
    number: 26,
    id: 'g11-phy-c26',
    title: 'Solids',
    summary: 'Crystalline and amorphous solids, energy band theory in solids (valence, conduction, forbidden band), conductors, insulators, and intrinsic/extrinsic semiconductors.',
    area: 'modern-physics',
    status: 'complete',
    route: '/subjects/g11-sci-physics/chapters/g11-phy-c26',
    statusLabel: 'Four learning modules',
    resourceDescription: 'Band gap diagrams, semiconductor physics, carrier transport principles, and modern physics revision planned for Phase 2.',
    iconName: 'Box',
  },
];

export const GRADE11_PHYSICS_CURRICULUM_CHAPTERS: Chapter[] = GRADE11_PHYSICS_CHAPTERS.map((ch) => {
  const area = GRADE11_PHYSICS_AREAS.find((a) => a.key === ch.area);
  return {
    id: ch.id,
    subjectId: 'g11-sci-physics',
    number: ch.number,
    title: ch.title,
    nepaliTitle: ch.nepaliTitle || ch.title,
    description: ch.summary,
    topics: [ch.title],
    section: area?.label,
    unitTitle: area?.label,
    categoryTitle: area?.label,
    estimatedStudyTimeMinutes: 60,
    examWeightageMarks: 4,
  };
});
