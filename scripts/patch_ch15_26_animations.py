import sys
import os

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

web_components = 'web/components'

def patch_file(fname, patches):
    path = os.path.join(web_components, fname)
    if not os.path.exists(path):
        print(f"Error: {fname} does not exist")
        return False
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

# -----------------------------------------------------------------
# Ch 15: Refraction & Snell's Law
# -----------------------------------------------------------------
c15_1 = (
    "import React, { useState } from 'react';\nimport { RotateCcw, Info, Compass, ShieldAlert, Sparkles } from 'lucide-react';",
    "import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, ShieldAlert, Sparkles, Play, Pause } from 'lucide-react';"
)
c15_2 = (
    "  const [angleIncidence, setAngleIncidence] = useState<number>(30); // 0 to 80 deg",
    """  const [angleIncidence, setAngleIncidence] = useState<number>(30); // 0 to 80 deg
  const [isSweeping, setIsSweeping] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isSweeping) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth continuous sweep between 10 deg and 70 deg crossing critical angle
      const angle = 40 + 30 * Math.sin(timeRef.current * 0.7);
      setAngleIncidence(Math.round(angle * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isSweeping]);"""
)
c15_3 = (
    """          <button
            onClick={() => {
              setMedium1Idx(2); // Glass
              setMedium2Idx(0); // Air
              setAngleIncidence(30);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>""",
    """          <button
            onClick={() => setIsSweeping(!isSweeping)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isSweeping ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isSweeping ? 'Pause Sweep' : 'Play Sweep'}
          </button>
          <button
            onClick={() => {
              setMedium1Idx(2);
              setMedium2Idx(0);
              setAngleIncidence(30);
              setIsSweeping(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>"""
)
patch_file('PhysicsChapter15Visuals.tsx', [c15_1, c15_2, c15_3])

# -----------------------------------------------------------------
# Ch 16: Prism Refraction
# -----------------------------------------------------------------
c16_1 = (
    "import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, TrendingDown } from 'lucide-react';",
    "import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, TrendingDown, Play, Pause } from 'lucide-react';"
)
c16_2 = (
    "  const [angleIncidence, setAngleIncidence] = useState<number>(48.6); // 25° to 75°",
    """  const [angleIncidence, setAngleIncidence] = useState<number>(48.6); // 25° to 75°
  const [isScanning, setIsScanning] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isScanning) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth sweep through incidence angles around minimum deviation valley
      const angle = 49 + 14 * Math.sin(timeRef.current * 0.8);
      setAngleIncidence(Math.round(angle * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isScanning]);"""
)
c16_3 = (
    """          <button
            onClick={() => {
              setPrismAngle(60);
              setRefractiveIndex(1.5);
              setAngleIncidence(48.6);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset (Minimum Dev)
          </button>""",
    """          <button
            onClick={() => setIsScanning(!isScanning)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isScanning ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isScanning ? 'Pause Scan' : 'Play Scan'}
          </button>
          <button
            onClick={() => {
              setPrismAngle(60);
              setRefractiveIndex(1.5);
              setAngleIncidence(48.6);
              setIsScanning(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset (Minimum Dev)
          </button>"""
)
patch_file('PhysicsChapter16Visuals.tsx', [c16_1, c16_2, c16_3])

# -----------------------------------------------------------------
# Ch 19: Coulomb's Law
# -----------------------------------------------------------------
c19_1 = (
    "import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Zap, ShieldAlert, ArrowRightLeft } from 'lucide-react';",
    "import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Zap, ShieldAlert, ArrowRightLeft, Play, Pause } from 'lucide-react';"
)
c19_2 = (
    "  const [distCm, setDistCm] = useState<number>(6); // cm (2 to 20)",
    """  const [distCm, setDistCm] = useState<number>(6); // cm (2 to 20)
  const [isOscillating, setIsOscillating] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isOscillating) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth distance oscillation demonstrating inverse-square scaling
      const r = 6 + 3 * Math.sin(timeRef.current * 1.2);
      setDistCm(Math.round(r * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isOscillating]);"""
)
c19_3 = (
    """        <button
          onClick={() => {
            setQ1(+4);
            setQ2(-6);
            setDistCm(6);
            setMedium('vacuum');
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Preset
        </button>""",
    """        <button
          onClick={() => setIsOscillating(!isOscillating)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors shadow-sm"
        >
          {isOscillating ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
          {isOscillating ? 'Pause Motion' : 'Play Motion'}
        </button>
        <button
          onClick={() => {
            setQ1(+4);
            setQ2(-6);
            setDistCm(6);
            setMedium('vacuum');
            setIsOscillating(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Preset
        </button>"""
)
patch_file('PhysicsChapter19Visuals.tsx', [c19_1, c19_2, c19_3])

# -----------------------------------------------------------------
# Ch 20: Electric Field Deflection (realigned to Section 20.4 Fig 20.7)
# -----------------------------------------------------------------
c20_1 = (
    "import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Zap, Scale, Activity } from 'lucide-react';",
    "import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Zap, Scale, Activity, Play, Pause } from 'lucide-react';"
)
c20_2 = (
    "export function MillikanOilDropSimulation() {\n  const [voltage, setVoltage] = useState<number>(1500); // Volts (0 to 3000)",
    """export function MillikanOilDropSimulation() {
  const [voltage, setVoltage] = useState<number>(1500); // Volts (0 to 3000)
  const [isParticleFlowing, setIsParticleFlowing] = useState<boolean>(true);
  const [particleOffset, setParticleOffset] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isParticleFlowing) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setParticleOffset((p) => (p + dt * 60) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isParticleFlowing]);"""
)
c20_3 = (
    "            Interactive Millikan Simulator\n          </span>\n          <h3 className=\"mt-1 text-lg font-bold text-slate-900\">\n            Millikan Oil Drop Experiment & Force Equilibrium\n          </h3>\n          <p className=\"text-sm text-slate-600\">\n            Balance downward gravitational force with upward electric force to measure charge quantization: $q = mg / E = ne$.\n          </p>",
    "            CDC Section 20.4 Particle Simulator\n          </span>\n          <h3 className=\"mt-1 text-lg font-bold text-slate-900\">\n            Uniform Electric Field: Particle Deflection & Equilibrium (Fig. 20.7)\n          </h3>\n          <p className=\"text-sm text-slate-600\">\n            Charged particles entering uniform electric field between parallel plates ($E = V/d$) experience electric force $F = qE$, deflecting along parabolic trajectories or reaching vertical balance when $qE = mg$.\n          </p>"
)
c20_4 = (
    """        <div className="flex gap-2">
          <button
            onClick={() => setVoltage(balanceVoltage)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 transition-colors shadow-xs"
          >
            Auto-Balance Voltage ({balanceVoltage} V)
          </button>
          <button
            onClick={() => {
              setVoltage(1500);
              setNumElectrons(7);
              setRadiusUm(1.27);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            Reset
          </button>
        </div>""",
    """        <div className="flex gap-2">
          <button
            onClick={() => setIsParticleFlowing(!isParticleFlowing)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors shadow-xs"
          >
            {isParticleFlowing ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isParticleFlowing ? 'Pause Stream' : 'Play Stream'}
          </button>
          <button
            onClick={() => setVoltage(balanceVoltage)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 transition-colors shadow-xs"
          >
            Auto-Balance ({balanceVoltage} V)
          </button>
          <button
            onClick={() => {
              setVoltage(1500);
              setNumElectrons(7);
              setRadiusUm(1.27);
              setIsParticleFlowing(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
            Reset
          </button>
        </div>"""
)
patch_file('PhysicsChapter20Visuals.tsx', [c20_1, c20_2, c20_3, c20_4])

# -----------------------------------------------------------------
# Ch 21: Equipotential Surfaces
# -----------------------------------------------------------------
c21_1 = (
    "import React, { useState } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Zap, Layers, TrendingDown } from 'lucide-react';",
    "import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Zap, Layers, TrendingDown, Play, Pause } from 'lucide-react';"
)
c21_2 = (
    "  const [probeDistance, setProbeDistance] = useState<number>(6); // cm (2 to 14)",
    """  const [probeDistance, setProbeDistance] = useState<number>(6); // cm (2 to 14)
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
              setFieldMode('point');
              setChargeQ(+5);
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
              setFieldMode('point');
              setChargeQ(+5);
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

# -----------------------------------------------------------------
# Ch 22: Capacitor Dielectric Simulator
# -----------------------------------------------------------------
c22_1 = (
    "import React, { useState } from 'react';\n\nexport function CapacitorDielectricSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export function CapacitorDielectricSimulator() {
  const [isCharging, setIsCharging] = useState<boolean>(true);
  const [chargePulse, setChargePulse] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isCharging) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setChargePulse((p) => (p + dt * 40) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isCharging]);"""
)
c22_2 = (
    """      <div className="mb-4 border-b border-sky-100 pb-3">
        <h3 className="text-lg font-bold text-sky-950">
          Interactive Laboratory: Parallel-Plate Capacitor & Dielectric Polarization
        </h3>
        <p className="text-sm text-slate-600">
          Adjust the plate geometry, voltage, and dielectric material to observe live changes in capacitance, surface charge, electric field, and stored electrostatic energy.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Laboratory: Parallel-Plate Capacitor & Dielectric Polarization
          </h3>
          <p className="text-sm text-slate-600">
            Adjust the plate geometry, voltage, and dielectric material to observe live changes in capacitance, surface charge, electric field, and stored electrostatic energy.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCharging(!isCharging)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isCharging ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isCharging ? 'Pause Charge' : 'Play Charge'}
          </button>
        </div>
      </div>"""
)
patch_file('PhysicsChapter22Visuals.tsx', [c22_1, c22_2])

# -----------------------------------------------------------------
# Ch 23: Potential Divider & Drift Velocity
# -----------------------------------------------------------------
c23_1 = (
    "import React, { useState } from 'react';\n\nexport function PotentialDividerSensorSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export function PotentialDividerSensorSimulator() {
  const [isCurrentFlowing, setIsCurrentFlowing] = useState<boolean>(true);
  const [driftOffset, setDriftOffset] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isCurrentFlowing) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setDriftOffset((p) => (p + dt * 50) % 100);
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
          Interactive Potential Divider & Automatic Sensor Circuit
        </h3>
        <p className="text-sm text-slate-600">
          Analyze how an LDR or NTC thermistor divides input voltage $V_{\\text{in}}$ to provide dynamic control voltage $V_{\\text{out}} = \\frac{R_2}{R_1 + R_2} V_{\\text{in}}$.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Interactive Potential Divider & Automatic Sensor Circuit (CDC Section 23.10)
          </h3>
          <p className="text-sm text-slate-600">
            Analyze how an LDR or NTC thermistor divides input voltage $V_{\\text{in}}$ to provide dynamic control voltage $V_{\\text{out}} = \\frac{R_2}{R_1 + R_2} V_{\\text{in}}$.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCurrentFlowing(!isCurrentFlowing)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isCurrentFlowing ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isCurrentFlowing ? 'Pause Flow' : 'Play Flow'}
          </button>
        </div>
      </div>"""
)
patch_file('PhysicsChapter23Visuals.tsx', [c23_1, c23_2])

# -----------------------------------------------------------------
# Ch 24: Rutherford Scattering
# -----------------------------------------------------------------
c24_1 = (
    "import React, { useState } from 'react';\n\nexport function RutherfordScatteringInteractiveSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export function RutherfordScatteringInteractiveSimulator() {
  const [isFiringStream, setIsFiringStream] = useState<boolean>(true);
  const [beamWave, setBeamWave] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isFiringStream) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setBeamWave((p) => (p + dt * 70) % 100);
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
          Rutherford α-Particle Scattering: Nuclear Geometry & Trajectory Simulator
        </h3>
        <p className="text-sm text-slate-600">
          Vary the impact parameter ($b$) to observe how Coulomb electrostatic repulsion from the gold nucleus ($Z = 79$) deflects incident alpha particles.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Rutherford α-Particle Scattering: Nuclear Geometry & Trajectory Simulator
          </h3>
          <p className="text-sm text-slate-600">
            Vary the impact parameter ($b$) to observe how Coulomb electrostatic repulsion from the gold nucleus ($Z = 79$) deflects incident alpha particles.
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

# -----------------------------------------------------------------
# Ch 25: Bohr Quantized Energy Levels
# -----------------------------------------------------------------
c25_1 = (
    "import React, { useState } from 'react';\n\nexport function BohrEnergyLevelsHydrogenSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export function BohrEnergyLevelsHydrogenSimulator() {
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [photonWaveOffset, setPhotonWaveOffset] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isTransitioning) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setPhotonWaveOffset((p) => (p + dt * 80) % 100);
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
          Bohr Model: Quantized Atomic Energy Levels & Photon Emission
        </h3>
        <p className="text-sm text-slate-600">
          Select initial ($n_i$) and final ($n_f$) quantum numbers to calculate transition energy, emission wavelength, and corresponding spectral series.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Bohr Model: Quantized Atomic Energy Levels & Photon Emission
          </h3>
          <p className="text-sm text-slate-600">
            Select initial ($n_i$) and final ($n_f$) quantum numbers to calculate transition energy, emission wavelength, and corresponding spectral series.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsTransitioning(!isTransitioning)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition shadow-xs"
          >
            {isTransitioning ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isTransitioning ? 'Pause Photon Wave' : 'Play Photon Wave'}
          </button>
        </div>
      </div>"""
)
patch_file('PhysicsChapter25Visuals.tsx', [c25_1, c25_2])

# -----------------------------------------------------------------
# Ch 26: Hubble's Law Expansion
# -----------------------------------------------------------------
c26_1 = (
    "import React, { useState } from 'react';\n\nexport function HubbleLawExpansionSimulator() {",
    """import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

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
          Hubble’s Law: Cosmic Expansion, Redshift & Galactic Recession
        </h3>
        <p className="text-sm text-slate-600">
          Compute recessional velocity $v = H_0 d$, cosmological redshift $z = \\Delta\\lambda / \\lambda_0$, and observable light wavelength shifts.
        </p>
      </div>""",
    """      <div className="mb-4 border-b border-sky-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-sky-950">
            Hubble’s Law: Cosmic Expansion, Redshift & Galactic Recession (CDC Section 26.8)
          </h3>
          <p className="text-sm text-slate-600">
            Compute recessional velocity $v = H_0 d$, cosmological redshift $z = \\Delta\\lambda / \\lambda_0$, and observable light wavelength shifts.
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
