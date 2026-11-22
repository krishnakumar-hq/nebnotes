const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'web', 'components', 'PhysicsChapter8Visuals.tsx');
let content = fs.readFileSync(file, 'utf8');

const target1 = `export function HookesLawSpringAnimation() {
  const [loadKg, setLoadKg] = useState<number>(4);
  const [isOscillating, setIsOscillating] = useState<boolean>(false);
  const k = 200; // N/m spring constant
  const g = 9.8;
  const forceN = loadKg * g;
  const extensionM = forceN / k;
  const extensionCm = extensionM * 100;
  const storedEnergyJ = 0.5 * k * Math.pow(extensionM, 2);

  // Pixel scaling: 1 cm extension = 3 pixels
  const baseSpringLength = 120;
  const currentSpringHeight = baseSpringLength + extensionCm * 3;
  const maxSafeLoadKg = 10;
  const isOverload = loadKg > maxSafeLoadKg;`;

const replacement1 = `export function HookesLawSpringAnimation() {
  const [loadKg, setLoadKg] = useState<number>(4);
  const [isOscillating, setIsOscillating] = useState<boolean>(true);
  const [oscillationOffset, setOscillationOffset] = useState<number>(0);
  const animRef = React.useRef<number | null>(null);
  const timeRef = React.useRef<number>(0);

  const k = 200; // N/m spring constant
  const g = 9.8;
  const forceN = loadKg * g;
  const extensionM = forceN / k;
  const extensionCm = extensionM * 100;
  const storedEnergyJ = 0.5 * k * Math.pow(extensionM, 2);

  React.useEffect(() => {
    if (!isOscillating) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      setOscillationOffset(0);
      return;
    }
    const omega = Math.sqrt(200 / Math.max(0.5, loadKg));
    let lastTime = performance.now();
    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;
      timeRef.current += dt;
      // Damped harmonic oscillation offset in pixels
      const offset = 18 * Math.sin(omega * timeRef.current);
      setOscillationOffset(offset);
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isOscillating, loadKg]);

  // Pixel scaling: 1 cm extension = 3 pixels
  const baseSpringLength = 120;
  const currentSpringHeight = baseSpringLength + extensionCm * 3 + oscillationOffset;
  const maxSafeLoadKg = 10;
  const isOverload = loadKg > maxSafeLoadKg;`;

const target2 = `        <div className="flex items-center gap-2">
          <button
            onClick={() => setLoadKg(4)}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>`;

const replacement2 = `        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOscillating(!isOscillating)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            {isOscillating ? <Pause className="h-3 w-3 text-sky-700" /> : <Play className="h-3 w-3 text-sky-700" />}
            {isOscillating ? 'Pause Motion' : 'Play Motion'}
          </button>
          <button
            onClick={() => { setLoadKg(4); setIsOscillating(true); }}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-300 bg-white px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>`;

const normalize = s => s.replace(/\r\n/g, '\n');
content = normalize(content);
if (content.includes(normalize(target1)) && content.includes(normalize(target2))) {
  content = content.replace(normalize(target1), normalize(replacement1));
  content = content.replace(normalize(target2), normalize(replacement2));
  fs.writeFileSync(file, content, 'utf8');
  console.log('Successfully patched Chapter 8 Animation with RAF');
} else {
  console.error('Target not found in Chapter 8 Visuals');
  process.exit(1);
}
