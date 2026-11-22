const fs = require('fs');
const path = require('path');

const webDir = path.join(__dirname, '..', 'web', 'components');

function patchFile(fileName, transforms) {
  const filePath = path.join(webDir, fileName);
  if (!fs.existsSync(filePath)) {
    console.error(`File ${fileName} not found`);
    return;
  }
  let content = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
  for (const [target, replacement] of transforms) {
    const normTarget = target.replace(/\r\n/g, '\n');
    const normReplacement = replacement.replace(/\r\n/g, '\n');
    if (!content.includes(normTarget)) {
      console.error(`In ${fileName}: Target snippet not found:\n${normTarget.substring(0, 100)}...`);
      return false;
    }
    content = content.replace(normTarget, normReplacement);
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Successfully patched animations in ${fileName}`);
  return true;
}

// ----------------------------------------------------------------------------------
// Chapter 9: TemperatureScaleConverterAnimation
// ----------------------------------------------------------------------------------
patchFile('PhysicsChapter9Visuals.tsx', [
  [
    `import React, { useState } from 'react';\nimport { RotateCcw, Info, Thermometer } from 'lucide-react';`,
    `import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Thermometer, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function TemperatureScaleConverterAnimation() {\n  const [celsius, setCelsius] = useState<number>(37); // Default: Human body temperature`,
    `export function TemperatureScaleConverterAnimation() {\n  const [celsius, setCelsius] = useState<number>(37); // Default: Human body temperature\n  const [isAutoCycling, setIsAutoCycling] = useState<boolean>(true);\n  const animRef = useRef<number | null>(null);\n  const timeRef = useRef<number>(0);\n\n  useEffect(() => {\n    if (!isAutoCycling) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    };\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      timeRef.current += dt;\n      // Smooth cyclic oscillation between 0 °C and 100 °C over 10 seconds\n      const oscTemp = 50 + 50 * Math.sin(timeRef.current * 0.6);\n      setCelsius(Math.round(oscTemp * 10) / 10);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isAutoCycling]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setCelsius(37)}\n            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset (37 °C)\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsAutoCycling(!isAutoCycling)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100"\n          >\n            {isAutoCycling ? <Pause className="h-3 w-3 text-amber-700" /> : <Play className="h-3 w-3 text-amber-700" />}\n            {isAutoCycling ? 'Pause Cycle' : 'Play Cycle'}\n          </button>\n          <button\n            onClick={() => { setCelsius(37); setIsAutoCycling(false); }}\n            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-700 hover:bg-amber-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset (37 °C)\n          </button>\n        </div>`
  ]
]);

// ----------------------------------------------------------------------------------
// Chapter 10: BimetallicThermostatAnimation
// ----------------------------------------------------------------------------------
patchFile('PhysicsChapter10Visuals.tsx', [
  [
    `import React, { useState } from 'react';\nimport { RotateCcw, Info, Zap } from 'lucide-react';`,
    `import React, { useState, useEffect, useRef } from 'react';\nimport { RotateCcw, Info, Zap, Play, Pause } from 'lucide-react';`
  ],
  [
    `export function BimetallicThermostatAnimation() {\n  const [tempC, setTempC] = useState<number>(20); // Default: Room temperature 20 °C`,
    `export function BimetallicThermostatAnimation() {\n  const [tempC, setTempC] = useState<number>(20); // Default: Room temperature 20 °C\n  const [isThermostatCycling, setIsThermostatCycling] = useState<boolean>(true);\n  const animRef = useRef<number | null>(null);\n  const timeRef = useRef<number>(0);\n\n  useEffect(() => {\n    if (!isThermostatCycling) {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n      return;\n    }\n    let lastTime = performance.now();\n    const loop = (currentTime: number) => {\n      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);\n      lastTime = currentTime;\n      timeRef.current += dt;\n      // Dynamic temperature oscillation simulating thermostat cycling (45 °C to 95 °C)\n      const temp = 70 + 25 * Math.sin(timeRef.current * 0.8);\n      setTempC(Math.round(temp * 10) / 10);\n      animRef.current = requestAnimationFrame(loop);\n    };\n    animRef.current = requestAnimationFrame(loop);\n    return () => {\n      if (animRef.current) cancelAnimationFrame(animRef.current);\n    };\n  }, [isThermostatCycling]);`
  ],
  [
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setTempC(20)}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset (20 °C)\n          </button>\n        </div>`,
    `        <div className="flex items-center gap-2">\n          <button\n            onClick={() => setIsThermostatCycling(!isThermostatCycling)}\n            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"\n          >\n            {isThermostatCycling ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}\n            {isThermostatCycling ? 'Pause Cycle' : 'Play Cycle'}\n          </button>\n          <button\n            onClick={() => { setTempC(20); setIsThermostatCycling(false); }}\n            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"\n          >\n            <RotateCcw className="h-3 w-3" /> Reset (20 °C)\n          </button>\n        </div>`
  ]
]);
