/**
 * Unified Physics Verification Suite
 * Executes verification scripts for all 26 Grade 11 Physics chapters:
 * - Chapter 1: Physical Quantities
 * - Chapter 2: Vectors
 * - Chapter 3: Kinematics
 * - Chapter 4: Dynamics
 * - Chapter 5: Work, Energy and Power
 * - Chapter 6: Circular Motion
 * - Chapter 7: Gravitation
 * - Chapter 8: Elasticity
 * - Chapter 9: Heat and Temperature
 * - Chapter 10: Thermal Expansion
 * - Chapter 11: Quantity of Heat
 * - Chapter 12: Rate of Heat Flow
 * - Chapter 13: Ideal Gas
 * - Chapter 14: Reflection at Curved Mirrors
 * - Chapter 15: Refraction at Plane Surfaces
 * - Chapter 16: Refraction Through Prisms
 * - Chapter 17: Lenses
 * - Chapter 18: Dispersion and Optical Phenomena
 * - Chapter 19: Electric Charges and Coulomb's Law
 * - Chapter 20: Electric Field and Potential
 * - Chapter 21: Potential, Capacitance and DC Circuits
 * - Chapter 22: Capacitors
 * - Chapter 23: Direct Current Circuits
 * - Chapter 24: Nuclear Physics and Radioactivity
 * - Chapter 25: Photons, Atoms and Nuclei (Energy Levels)
 * - Chapter 26: Electron, Solids and Semiconductor Devices
 */

import { spawnSync } from 'child_process';
import path from 'path';

const root = process.cwd();

const scripts = Array.from({ length: 26 }, (_, i) => `scripts/verify-physics-chapter${i + 1}.mjs`);

console.log('====================================================');
console.log('STARTING COMPLETE GRADE 11 PHYSICS (CH 1–26) SUITE');
console.log('====================================================\n');

for (const script of scripts) {
  const fullPath = path.join(root, script);
  console.log(`\n>>> RUNNING: ${script}`);
  const result = spawnSync(process.execPath, [fullPath], {
    stdio: 'inherit',
    cwd: root,
  });

  if (result.status !== 0) {
    console.error(`\n❌ FAILED: ${script} exited with status ${result.status}`);
    process.exit(result.status || 1);
  }
}

console.log('\n====================================================');
console.log('🎉 ALL 26 PHYSICS CHAPTER VERIFICATION SUITES PASSED! (Chapters 1 to 26)');
console.log('====================================================\n');
