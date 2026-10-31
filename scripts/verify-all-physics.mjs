/**
 * Unified Physics Verification Suite
 * Executes verification scripts for all implemented Physics chapters:
 * - Chapter 1: Physical Quantities (Measurement, Dimensions, Sig Figs)
 * - Chapter 2: Vectors (Vector Laws, Dot/Cross Products, Numericals)
 * - Chapter 3: Kinematics (Equations of Motion, Projectiles, Free Fall, Numericals)
 * - Chapter 4: Dynamics (Newton's Laws, Momentum, Impulse, Torque, Equilibrium, Friction)
 * - Chapter 5: Work, Energy and Power (Work, Kinetic & Potential Energy, Conservation, Collisions)
 * - Chapter 6: Circular Motion (Angular Kinematics, Centripetal Force, Conical Pendulum, Vertical Circle, Banking)
 * - Chapter 7: Gravitation (Universal Law, Field & Potential, Variation of g, Satellites, Escape Velocity, GPS)
 */

import { spawnSync } from 'child_process';
import path from 'path';

const root = process.cwd();

const scripts = [
  'scripts/verify-physics-chapter1.mjs',
  'scripts/verify-physics-chapter2.mjs',
  'scripts/verify-physics-chapter3.mjs',
  'scripts/verify-physics-chapter4.mjs',
  'scripts/verify-physics-chapter5.mjs',
  'scripts/verify-physics-chapter6.mjs',
  'scripts/verify-physics-chapter7.mjs',
];

console.log('====================================================');
console.log('STARTING COMPLETE GRADE 11 PHYSICS VERIFICATION SUITE');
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
console.log('🎉 ALL PHYSICS CHAPTER VERIFICATION SUITES PASSED! (Chapters 1, 2, 3, 4, 5, 6, and 7)');
console.log('====================================================\n');
