const fs = require('fs');
const path = require('path');

const webDir = path.join(__dirname, '..', 'web', 'components');

function patchFile(fileName, transforms) {
  const filePath = path.join(webDir, fileName);
  if (!fs.existsSync(filePath)) {
    console.error(`File ${fileName} not found`);
    return false;
  }
  let content = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
  for (const [target, replacement] of transforms) {
    const normTarget = target.replace(/\r\n/g, '\n');
    const normReplacement = replacement.replace(/\r\n/g, '\n');
    if (!content.includes(normTarget)) {
      console.error(`In ${fileName}: Target snippet not found:\n${normTarget.substring(0, 80)}...`);
      return false;
    }
    content = content.replace(normTarget, normReplacement);
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully patched ${fileName}`);
  return true;
}

// -----------------------------------------------------------------------------
// Ch 11: CalorimetryMixtureAnimation in PhysicsChapter11Visuals.tsx
// -----------------------------------------------------------------------------
patchFile('PhysicsChapter11Visuals.tsx', [
  [
    `import React, { useState } from 'react';\nimport { RotateCcw, Info, Flame, Droplets } from 'lucide-react';`,
    `import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Flame, Droplets, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function CalorimetryMixtureAnimation() {\n  const [iceGrams, setIceGrams] = useState<number>(20);\n  const [waterTempC, setWaterTempC] = useState<number>(60);`,
    `export function CalorimetryMixtureAnimation() {\n  const [iceGrams, setIceGrams] = useState<number>(20);\n  const [waterTempC, setWaterTempC] = useState<number>(60);\n  const [isSimulating, setIsSimulating] = useState<boolean>(true);\n  const [simStep, setSimStep] = useState<number>(0);\n  const animRef = useRef<number | null>(null);\n\n  useEffect(() => {\n    if (!isSimulating) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    }\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      setSimStep((s) => (s + dt * 2) % 100);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isSimulating]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => {\n              setIceGrams(20);\n              setWaterTempC(60);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsSimulating(!isSimulating)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"\n          >\n            {isSimulating ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}\n            {isSimulating ? 'Pause Exchange' : 'Play Exchange'}\n          </button>\n          <button\n            onClick={() => {\n              setIceGrams(20);\n              setWaterTempC(60);\n              setSimStep(0);\n              setIsSimulating(true);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`
  ]
]);

// -----------------------------------------------------------------------------
// Ch 12: ThermalConductionSlabAnimation in PhysicsChapter12Visuals.tsx
// -----------------------------------------------------------------------------
patchFile('PhysicsChapter12Visuals.tsx', [
  [
    `import React, { useState } from 'react';\nimport { RotateCcw, Info, ArrowRight } from 'lucide-react';`,
    `import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, ArrowRight, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function ThermalConductionSlabAnimation() {\n  const [k1, setK1] = useState<number>(385); // Copper (hot layer)`,
    `export function ThermalConductionSlabAnimation() {\n  const [k1, setK1] = useState<number>(385); // Copper (hot layer)\n  const [isFlowing, setIsFlowing] = useState<boolean>(true);\n  const [fluxOffset, setFluxOffset] = useState<number>(0);\n  const animRef = useRef<number | null>(null);\n\n  useEffect(() => {\n    if (!isFlowing) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    }\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      setFluxOffset((prev) => (prev + dt * 45) % 100);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isFlowing]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => {\n              setK1(385);\n              setK2(50);\n              setTempHot(100);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsFlowing(!isFlowing)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"\n          >\n            {isFlowing ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}\n            {isFlowing ? 'Pause Flux' : 'Play Flux'}\n          </button>\n          <button\n            onClick={() => {\n              setK1(385);\n              setK2(50);\n              setTempHot(100);\n              setIsFlowing(true);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`
  ]
]);

// -----------------------------------------------------------------------------
// Ch 14: SphericalMirrorRayOpticsAnimation in PhysicsChapter14Visuals.tsx
// -----------------------------------------------------------------------------
patchFile('PhysicsChapter14Visuals.tsx', [
  [
    `import React, { useState } from 'react';\nimport { RotateCcw, Info, Compass, Eye } from 'lucide-react';`,
    `import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Eye, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function SphericalMirrorRayOpticsAnimation() {\n  const [mirrorType, setMirrorType] = useState<'concave' | 'convex'>('concave');\n  const [objectDistance, setObjectDistance] = useState<number>(35);`,
    `export function SphericalMirrorRayOpticsAnimation() {\n  const [mirrorType, setMirrorType] = useState<'concave' | 'convex'>('concave');\n  const [objectDistance, setObjectDistance] = useState<number>(35);\n  const [isAnimating, setIsAnimating] = useState<boolean>(true);\n  const animRef = useRef<number | null>(null);\n  const timeRef = useRef<number>(0);\n\n  useEffect(() => {\n    if (!isAnimating) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    }\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      timeRef.current += dt;\n      // Smooth continuous sweep of object distance between 15 cm and 55 cm\n      const u = 35 + 20 * Math.sin(timeRef.current * 0.7);\n      setObjectDistance(Math.round(u * 10) / 10);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isAnimating]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => {\n              setMirrorType('concave');\n              setObjectDistance(35);\n              setObjectHeight(20);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsAnimating(!isAnimating)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"\n          >\n            {isAnimating ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}\n            {isAnimating ? 'Pause Motion' : 'Play Motion'}\n          </button>\n          <button\n            onClick={() => {\n              setMirrorType('concave');\n              setObjectDistance(35);\n              setObjectHeight(20);\n              setIsAnimating(false);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`
  ]
]);

// -----------------------------------------------------------------------------
// Ch 15: RefractionAndSnellsLawAnimation in PhysicsChapter15Visuals.tsx
// -----------------------------------------------------------------------------
patchFile('PhysicsChapter15Visuals.tsx', [
  [
    `import React, { useState } from 'react';\nimport { RotateCcw, Info, Compass, ShieldAlert, Sparkles } from 'lucide-react';`,
    `import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, ShieldAlert, Sparkles, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function RefractionAndSnellsLawAnimation() {\n  const [medium1Idx, setMedium1Idx] = useState<number>(2); // Glass (1.5)\n  const [medium2Idx, setMedium2Idx] = useState<number>(0); // Air (1.0)\n  const [angleIncidence, setAngleIncidence] = useState<number>(30);`,
    `export function RefractionAndSnellsLawAnimation() {\n  const [medium1Idx, setMedium1Idx] = useState<number>(2); // Glass (1.5)\n  const [medium2Idx, setMedium2Idx] = useState<number>(0); // Air (1.0)\n  const [angleIncidence, setAngleIncidence] = useState<number>(30);\n  const [isSweeping, setIsSweeping] = useState<boolean>(true);\n  const animRef = useRef<number | null>(null);\n  const timeRef = useRef<number>(0);\n\n  useEffect(() => {\n    if (!isSweeping) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    }\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      timeRef.current += dt;\n      // Smooth continuous sweep between 10 deg and 70 deg crossing critical angle\n      const angle = 40 + 30 * Math.sin(timeRef.current * 0.7);\n      setAngleIncidence(Math.round(angle * 10) / 10);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isSweeping]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => {\n              setMedium1Idx(2);\n              setMedium2Idx(0);\n              setAngleIncidence(30);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsSweeping(!isSweeping)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"\n          >\n            {isSweeping ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}\n            {isSweeping ? 'Pause Sweep' : 'Play Sweep'}\n          </button>\n          <button\n            onClick={() => {\n              setMedium1Idx(2);\n              setMedium2Idx(0);\n              setAngleIncidence(30);\n              setIsSweeping(false);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`
  ]
]);

// -----------------------------------------------------------------------------
// Ch 16: PrismRefractionAndDeviationAnimation in PhysicsChapter16Visuals.tsx
// -----------------------------------------------------------------------------
patchFile('PhysicsChapter16Visuals.tsx', [
  [
    `import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, TrendingDown } from 'lucide-react';`,
    `import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, TrendingDown, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function PrismRefractionAndDeviationAnimation() {\n  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°\n  const [refractiveIndex, setRefractiveIndex] = useState<number>(1.5); // 1.33 to 1.8\n  const [angleIncidence, setAngleIncidence] = useState<number>(48.6);`,
    `export function PrismRefractionAndDeviationAnimation() {\n  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°\n  const [refractiveIndex, setRefractiveIndex] = useState<number>(1.5); // 1.33 to 1.8\n  const [angleIncidence, setAngleIncidence] = useState<number>(48.6);\n  const [isScanning, setIsScanning] = useState<boolean>(true);\n  const animRef = useRef<number | null>(null);\n  const timeRef = useRef<number>(0);\n\n  useEffect(() => {\n    if (!isScanning) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    }\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      timeRef.current += dt;\n      // Smooth scan through incidence angles 35° to 65° tracing minimum deviation curve\n      const angle = 49 + 14 * Math.sin(timeRef.current * 0.8);\n      setAngleIncidence(Math.round(angle * 10) / 10);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isScanning]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => {\n              setPrismAngle(60);\n              setRefractiveIndex(1.5);\n              setAngleIncidence(48.6);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsScanning(!isScanning)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"\n          >\n            {isScanning ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}\n            {isScanning ? 'Pause Scan' : 'Play Scan'}\n          </button>\n          <button\n            onClick={() => {\n              setPrismAngle(60);\n              setRefractiveIndex(1.5);\n              setAngleIncidence(48.6);\n              setIsScanning(false);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`
  ]
]);

// -----------------------------------------------------------------------------
// Ch 17: ConvexLensRayOpticsSimulation in PhysicsChapter17Visuals.tsx
// -----------------------------------------------------------------------------
patchFile('PhysicsChapter17Visuals.tsx', [
  [
    `import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Eye, Maximize2 } from 'lucide-react';`,
    `import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Eye, Maximize2, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function ConvexLensRayOpticsSimulation() {\n  const [focalLength, setFocalLength] = useState<number>(10); // cm\n  const [objectDist, setObjectDist] = useState<number>(18);`,
    `export function ConvexLensRayOpticsSimulation() {\n  const [focalLength, setFocalLength] = useState<number>(10); // cm\n  const [objectDist, setObjectDist] = useState<number>(18);\n  const [isRayMotion, setIsRayMotion] = useState<boolean>(true);\n  const animRef = useRef<number | null>(null);\n  const timeRef = useRef<number>(0);\n\n  useEffect(() => {\n    if (!isRayMotion) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    }\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      timeRef.current += dt;\n      // Smooth continuous sweep between u = 14 cm and 26 cm\n      const u = 20 + 6 * Math.sin(timeRef.current * 0.7);\n      setObjectDist(Math.round(u * 10) / 10);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isRayMotion]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => {\n              setFocalLength(10);\n              setObjectDist(18);\n              setObjectHeight(3.5);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset Default\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsRayMotion(!isRayMotion)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"\n          >\n            {isRayMotion ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}\n            {isRayMotion ? 'Pause Motion' : 'Play Motion'}\n          </button>\n          <button\n            onClick={() => {\n              setFocalLength(10);\n              setObjectDist(18);\n              setObjectHeight(3.5);\n              setIsRayMotion(false);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset Default\n          </button>\n        </div>`
  ]
]);

// -----------------------------------------------------------------------------
// Ch 18: DispersionSpectrumAnimation in PhysicsChapter18Visuals.tsx
// -----------------------------------------------------------------------------
patchFile('PhysicsChapter18Visuals.tsx', [
  [
    `import React, { useState, useMemo } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Eye, Layers } from 'lucide-react';`,
    `import React, { useState, useMemo, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Compass, Sparkles, Eye, Layers, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function DispersionSpectrumAnimation() {\n  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°\n  const [glassType, setGlassType] = useState<'crown' | 'flint'>('crown');`,
    `export function DispersionSpectrumAnimation() {\n  const [prismAngle, setPrismAngle] = useState<number>(60); // 30° to 75°\n  const [glassType, setGlassType] = useState<'crown' | 'flint'>('crown');\n  const [isDispersing, setIsDispersing] = useState<boolean>(true);\n  const [waveOffset, setWaveOffset] = useState<number>(0);\n  const animRef = useRef<number | null>(null);\n\n  useEffect(() => {\n    if (!isDispersing) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    }\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      setWaveOffset((prev) => (prev + dt * 60) % 100);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isDispersing]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => {\n              setPrismAngle(60);\n              setGlassType('crown');\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset (Crown, 60°)\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsDispersing(!isDispersing)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"\n          >\n            {isDispersing ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}\n            {isDispersing ? 'Pause Spectrum' : 'Play Spectrum'}\n          </button>\n          <button\n            onClick={() => {\n              setPrismAngle(60);\n              setGlassType('crown');\n              setIsDispersing(true);\n            }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset\n          </button>\n        </div>`
  ]
]);
