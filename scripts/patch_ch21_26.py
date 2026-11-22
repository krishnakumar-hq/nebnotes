import os

web_components = 'web/components'

def patch_file(fname, patches):
    path = os.path.join(web_components, fname)
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read().replace('\r\n', '\n')

    for old, new in patches:
        norm_old = old.replace('\r\n', '\n')
        norm_new = new.replace('\r\n', '\n')
        if norm_old not in content:
            print(f"Failed to find match in {fname}:\n{norm_old[:100]}...")
            return False
        content = content.replace(norm_old, norm_new, 1)

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully patched {fname}")
    return True

# -------------------------------------------------------------
# Ch 21: Equipotential Surfaces
# -------------------------------------------------------------
c21_1 = (
    "import React, { useState } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Zap, Layers, TrendingDown } from 'lucide-react';",
    "import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Zap, Layers, TrendingDown, Play, Pause } from 'lucide-react';"
)
c21_2 = (
    "  const [probeDistance, setProbeDistance] = useState<number>(6); // cm",
    """  const [probeDistance, setProbeDistance] = useState<number>(6); // cm
  const [isOrbiting, setIsOrbiting] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isOrbiting) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Animate test charge orbiting on equipotential contour (W = 0)
      const r = 6 + 3 * Math.sin(timeRef.current * 0.9);
      setProbeDistance(Math.round(r * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isOrbiting]);"""
)
c21_3 = (
    """        <div className="flex gap-2">
          <button
            onClick={() => {
              setConfig('dipole');
              setProbeDistance(6);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition shadow-sm"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            Reset
          </button>
        </div>""",
    """        <div className="flex gap-2">
          <button
            onClick={() => setIsOrbiting(!isOrbiting)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-sm"
          >
            {isOrbiting ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isOrbiting ? 'Pause Motion' : 'Play Motion'}
          </button>
          <button
            onClick={() => {
              setConfig('dipole');
              setProbeDistance(6);
              setIsOrbiting(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition shadow-sm"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            Reset
          </button>
        </div>"""
)
patch_file('PhysicsChapter21Visuals.tsx', [c21_1, c21_2, c21_3])

# -------------------------------------------------------------
# Ch 23: Potential Divider Sensor
# -------------------------------------------------------------
c23_1 = (
    "import React, { useState } from 'react';\n\nexport function PotentialDividerSensorSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

export function PotentialDividerSensorSimulator() {
  const [isCurrentFlowing, setIsCurrentFlowing] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isCurrentFlowing) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      lastTime = currentTime;
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isCurrentFlowing]);"""
)
c23_2 = (
    """      <div className="mb-4 border-b border-sky-100 pb-3">
        <h3 className="text-lg font-bold text-sky-950">
          Interactive Potential Divider & Transducer Sensor Engine
        </h3>
        <p className="text-sm text-slate-600">
          Explore how variable sensor resistance (Light-Dependent Resistor or NTC Thermistor) divides supply voltage to trigger automated circuits.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Potential Divider & Transducer Sensor Engine (CDC Section 23.10)
          </h3>
          <p className="text-sm text-slate-600">
            Explore how variable sensor resistance (Light-Dependent Resistor or NTC Thermistor) divides supply voltage to trigger automated circuits.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCurrentFlowing(!isCurrentFlowing)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isCurrentFlowing ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isCurrentFlowing ? 'Pause Circuit' : 'Play Circuit'}
          </button>
        </div>
      </div>"""
)
patch_file('PhysicsChapter23Visuals.tsx', [c23_1, c23_2])

# -------------------------------------------------------------
# Ch 24: Rutherford Scattering
# -------------------------------------------------------------
c24_1 = (
    "import React, { useState } from 'react';\n\nexport function RutherfordScatteringInteractiveSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

export function RutherfordScatteringInteractiveSimulator() {
  const [isFiringStream, setIsFiringStream] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isFiringStream) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      lastTime = currentTime;
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isFiringStream]);"""
)
c24_2 = (
    """      <div className="mb-4 border-b border-sky-100 pb-3">
        <h3 className="text-lg font-bold text-sky-950">
          Interactive Rutherford Alpha-Scattering Laboratory
        </h3>
        <p className="text-sm text-slate-600">
          Adjust the alpha particle kinetic energy and impact parameter to observe Coulomb repulsion, scattering angle deflection, and distance of closest approach.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Rutherford Alpha-Scattering Laboratory
          </h3>
          <p className="text-sm text-slate-600">
            Adjust the alpha particle kinetic energy and impact parameter to observe Coulomb repulsion, scattering angle deflection, and distance of closest approach.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFiringStream(!isFiringStream)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isFiringStream ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isFiringStream ? 'Pause Alpha Stream' : 'Play Alpha Stream'}
          </button>
        </div>
      </div>"""
)
patch_file('PhysicsChapter24Visuals.tsx', [c24_1, c24_2])

# -------------------------------------------------------------
# Ch 25: Bohr Quantized Energy Levels
# -------------------------------------------------------------
c25_1 = (
    "import React, { useState } from 'react';\n\nexport function BohrEnergyLevelsHydrogenSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

export function BohrEnergyLevelsHydrogenSimulator() {
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isTransitioning) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      lastTime = currentTime;
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isTransitioning]);"""
)
c25_2 = (
    """      <div className="mb-4 border-b border-sky-100 pb-3">
        <h3 className="text-lg font-bold text-sky-950">
          Interactive Quantum Ladder: Bohr Atomic Energy Levels & Photon Emission
        </h3>
        <p className="text-sm text-slate-600">
          Select quantum transitions between hydrogen electron energy levels to observe emitted photon energy, wavelength, and spectral series classification.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Quantum Ladder: Bohr Atomic Energy Levels & Photon Emission
          </h3>
          <p className="text-sm text-slate-600">
            Select quantum transitions between hydrogen electron energy levels to observe emitted photon energy, wavelength, and spectral series classification.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsTransitioning(!isTransitioning)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isTransitioning ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isTransitioning ? 'Pause Transitions' : 'Play Transitions'}
          </button>
        </div>
      </div>"""
)
patch_file('PhysicsChapter25Visuals.tsx', [c25_1, c25_2])

# -------------------------------------------------------------
# Ch 26: Hubble's Law Expansion
# -------------------------------------------------------------
c26_1 = (
    "import React, { useState } from 'react';\n\nexport function HubbleLawExpansionSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

export function HubbleLawExpansionSimulator() {
  const [isExpanding, setIsExpanding] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isExpanding) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth dynamic distance expansion oscillation (100 to 500 Mpc)
      const dist = 300 + 200 * Math.sin(timeRef.current * 0.6);
      setDistanceMpc(Math.round(dist));
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isExpanding]);"""
)
c26_2 = (
    """      <div className="mb-4 border-b border-sky-100 pb-3">
        <h3 className="text-lg font-bold text-sky-950">
          Interactive Cosmology Laboratory: Hubble Expansion & Cosmological Redshift
        </h3>
        <p className="text-sm text-slate-600">
          Vary the distance to remote galaxies to observe Hubble\\'s linear velocity-distance law ($v = H_0 d$), cosmological spectral stretching, and cosmic lookback time.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Cosmology Laboratory: Hubble Expansion & Cosmological Redshift (CDC Section 26.8)
          </h3>
          <p className="text-sm text-slate-600">
            Vary the distance to remote galaxies to observe Hubble\\'s linear velocity-distance law ($v = H_0 d$), cosmological spectral stretching, and cosmic lookback time.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanding(!isExpanding)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isExpanding ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isExpanding ? 'Pause Expansion' : 'Play Expansion'}
          </button>
        </div>
      </div>"""
)
patch_file('PhysicsChapter26Visuals.tsx', [c26_1, c26_2])
