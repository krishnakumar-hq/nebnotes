import re
import os

web_components = 'web/components'

def patch_file(fname, patches):
    path = os.path.join(web_components, fname)
    if not os.path.exists(path):
        print(f"Error: {fname} does not exist")
        return False
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    for old, new in patches:
        if old not in content:
            print(f"Failed to find match in {fname}:\n{old[:100]}...")
            return False
        content = content.replace(old, new, 1)

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully patched {fname}")
    return True

# -------------------------------------------------------------
# CHAPTER 14
# -------------------------------------------------------------
p14_1 = (
    "import React, { useState } from 'react';\nimport { RotateCcw, Info, Compass, Eye } from 'lucide-react';",
    "import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Eye, Play, Pause } from 'lucide-react';"
)
p14_2 = (
    "export function SphericalMirrorRayOpticsAnimation() {\n  const [mirrorType, setMirrorType] = useState<'concave' | 'convex'>('concave');\n  const [objectDistance, setObjectDistance] = useState<number>(35);",
    """export function SphericalMirrorRayOpticsAnimation() {
  const [mirrorType, setMirrorType] = useState<'concave' | 'convex'>('concave');
  const [objectDistance, setObjectDistance] = useState<number>(35);
  const [isAnimating, setIsAnimating] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isAnimating) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth continuous sweep between 15 cm and 55 cm
      const u = 35 + 20 * Math.sin(timeRef.current * 0.7);
      setObjectDistance(Math.round(u * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isAnimating]);"""
)
p14_3 = (
    """          <button
            onClick={() => {
              setObjectDistance(35);
              setObjectHeight(20);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>""",
    """          <button
            onClick={() => setIsAnimating(!isAnimating)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isAnimating ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
            {isAnimating ? 'Pause Motion' : 'Play Motion'}
          </button>
          <button
            onClick={() => {
              setObjectDistance(35);
              setObjectHeight(20);
              setIsAnimating(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>"""
)
patch_file('PhysicsChapter14Visuals.tsx', [p14_1, p14_2, p14_3])

# -------------------------------------------------------------
# CHAPTER 15
# -------------------------------------------------------------
p15_1 = (
    "import React, { useState } from 'react';\nimport { RotateCcw, Info, Compass, ShieldAlert, Sparkles } from 'lucide-react';",
    "import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, ShieldAlert, Sparkles, Play, Pause } from 'lucide-react';"
)
p15_2 = (
    "export function RefractionAndSnellsLawAnimation() {\n  const [medium1Idx, setMedium1Idx] = useState<number>(2); // Glass (1.5)\n  const [medium2Idx, setMedium2Idx] = useState<number>(0); // Air (1.0)\n  const [angleIncidence, setAngleIncidence] = useState<number>(30);",
    """export function RefractionAndSnellsLawAnimation() {
  const [medium1Idx, setMedium1Idx] = useState<number>(2); // Glass (1.5)
  const [medium2Idx, setMedium2Idx] = useState<number>(0); // Air (1.0)
  const [angleIncidence, setAngleIncidence] = useState<number>(30);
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
      // Smooth continuous sweep between 10° and 70° crossing critical angle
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
p15_3 = (
    """          <button
            onClick={() => {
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
              setAngleIncidence(30);
              setIsSweeping(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>"""
)
patch_file('PhysicsChapter15Visuals.tsx', [p15_1, p15_2, p15_3])

# -------------------------------------------------------------
# CHAPTER 16
# -------------------------------------------------------------
p16_1 = (
    "import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, TrendingDown } from 'lucide-react';",
    "import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, TrendingDown, Play, Pause } from 'lucide-react';"
)
p16_2 = (
    "export function PrismRefractionAndDeviationAnimation() {\n  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°\n  const [refractiveIndex, setRefractiveIndex] = useState<number>(1.5); // 1.33 to 1.8\n  const [angleIncidence, setAngleIncidence] = useState<number>(48.6);",
    """export function PrismRefractionAndDeviationAnimation() {
  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°
  const [refractiveIndex, setRefractiveIndex] = useState<number>(1.5); // 1.33 to 1.8
  const [angleIncidence, setAngleIncidence] = useState<number>(48.6);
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
      // Smooth scan through incidence angles 35° to 65° tracing minimum deviation curve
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
p16_3 = (
    """          <button
            onClick={() => {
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
              setAngleIncidence(48.6);
              setIsScanning(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset (Minimum Dev)
          </button>"""
)
patch_file('PhysicsChapter16Visuals.tsx', [p16_1, p16_2, p16_3])

# -------------------------------------------------------------
# CHAPTER 17
# -------------------------------------------------------------
p17_1 = (
    "import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Eye, Maximize2 } from 'lucide-react';",
    "import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Eye, Maximize2, Play, Pause } from 'lucide-react';"
)
p17_2 = (
    "export function ConvexLensRayOpticsSimulation() {\n  const [focalLength, setFocalLength] = useState<number>(10); // cm\n  const [objectDist, setObjectDist] = useState<number>(18);",
    """export function ConvexLensRayOpticsSimulation() {
  const [focalLength, setFocalLength] = useState<number>(10); // cm
  const [objectDist, setObjectDist] = useState<number>(18);
  const [isRayMotion, setIsRayMotion] = useState<boolean>(true);
  const animRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (!isRayMotion) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Smooth continuous sweep between u = 14 cm and 26 cm
      const u = 20 + 6 * Math.sin(timeRef.current * 0.7);
      setObjectDist(Math.round(u * 10) / 10);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isRayMotion]);"""
)
p17_3 = (
    """        <button
          onClick={() => {
            setFocalLength(10);
            setObjectDist(18);
            setObjectHeight(3.5);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Preset
        </button>""",
    """        <button
          onClick={() => setIsRayMotion(!isRayMotion)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors shadow-sm"
        >
          {isRayMotion ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
          {isRayMotion ? 'Pause Motion' : 'Play Motion'}
        </button>
        <button
          onClick={() => {
            setFocalLength(10);
            setObjectDist(18);
            setObjectHeight(3.5);
            setIsRayMotion(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Preset
        </button>"""
)
patch_file('PhysicsChapter17Visuals.tsx', [p17_1, p17_2, p17_3])

# -------------------------------------------------------------
# CHAPTER 18
# -------------------------------------------------------------
p18_1 = (
    "import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Eye, Layers } from 'lucide-react';",
    "import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Eye, Layers, Play, Pause } from 'lucide-react';"
)
p18_2 = (
    "export function DispersionSpectrumAnimation() {\n  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°\n  const [glassType, setGlassType] = useState<'crown' | 'flint'>('crown');",
    """export function DispersionSpectrumAnimation() {
  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°
  const [glassType, setGlassType] = useState<'crown' | 'flint'>('crown');
  const [isDispersing, setIsDispersing] = useState<boolean>(true);
  const [waveOffset, setWaveOffset] = useState<number>(0);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isDispersing) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      setWaveOffset((prev) => (prev + dt * 60) % 100);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isDispersing]);"""
)
p18_3 = (
    """        <button
          onClick={() => {
            setPrismAngle(60);
            setGlassType('crown');
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Defaults
        </button>""",
    """        <button
          onClick={() => setIsDispersing(!isDispersing)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors shadow-sm"
        >
          {isDispersing ? <Pause className="h-3.5 w-3.5 text-sky-700" /> : <Play className="h-3.5 w-3.5 text-sky-700" />}
          {isDispersing ? 'Pause Spectrum' : 'Play Spectrum'}
        </button>
        <button
          onClick={() => {
            setPrismAngle(60);
            setGlassType('crown');
            setIsDispersing(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" />
          Reset Defaults
        </button>"""
)
patch_file('PhysicsChapter18Visuals.tsx', [p18_1, p18_2, p18_3])
