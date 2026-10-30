'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { PERIODIC_ELEMENTS, PeriodicElement } from '../../shared/data/chemistryUnit4Elements';

export interface PeriodicFilters { group: string; period: string; block: string; category: string }
export const familyColors: Record<string, string> = {
  'alkali metal': '#e8ad63', 'alkaline earth metal': '#f2d17b',
  'transition metal': '#84b8a1', 'post-transition metal': '#8eb5da',
  metalloid: '#9cc77f', nonmetal: '#b3c7e8', halogen: '#bea7db',
  'noble gas': '#e0a8aa', lanthanide: '#76c6bd', actinide: '#d697a5',
};
const colorFor = (e: PeriodicElement) => familyColors[e.category] ?? '#c9c8c3';

function cellGridPosition(e: PeriodicElement) {
  if (e.group != null) return { col: e.group, row: e.period };
  const start = e.period === 6 ? 58 : 90;
  return { col: 4 + e.number - start, row: e.period === 6 ? 8 : 9 };
}

function matches(e: PeriodicElement, f: PeriodicFilters) {
  return (!f.group || String(e.group ?? '') === f.group)
    && (!f.period || String(e.period) === f.period)
    && (!f.block || e.block === f.block)
    && (!f.category || e.category === f.category);
}

function tileTexture(element: PeriodicElement) {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 224;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(28, 43, 38, 0.82)';
  ctx.font = '600 34px system-ui, sans-serif';
  ctx.textAlign = 'left'; ctx.fillText(String(element.number), 16, 40);
  ctx.textAlign = 'center'; ctx.font = '700 92px system-ui, sans-serif';
  ctx.fillText(element.symbol, 128, 150);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function PeriodicTable3D({ selectedNumber, onSelect, filters }: {
  selectedNumber: number; onSelect: (number: number) => void; filters: PeriodicFilters;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rootRef = useRef<THREE.Group | null>(null);
  const meshesRef = useRef<Map<number, THREE.Mesh>>(new Map());
  const selectedRef = useRef(selectedNumber);
  const filtersRef = useRef(filters);
  const onSelectRef = useRef(onSelect);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');

  selectedRef.current = selectedNumber;
  filtersRef.current = filters;
  onSelectRef.current = onSelect;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      setStatus('fallback');
      return;
    }
    rendererRef.current = renderer;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.className = 'block h-full w-full touch-none';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
    cameraRef.current = camera;
    const setCameraDistance = () => {
      const w = Math.max(host.clientWidth, 280);
      const h = Math.max(host.clientHeight, 280);
      camera.aspect = w / h;
      camera.position.set(0, 0, Math.max(17, 30 / camera.aspect));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.render(scene, camera);
    };

    scene.add(new THREE.AmbientLight(0xffffff, 2.0));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(-5, 8, 14); scene.add(keyLight);
    const root = new THREE.Group();
    root.rotation.set(-0.12, 0.12, 0);
    scene.add(root); rootRef.current = root;
    const meshes = new Map<number, THREE.Mesh>();
    const geometry = new THREE.BoxGeometry(0.86, 0.74, 0.28);
    for (const element of PERIODIC_ELEMENTS) {
      const { col, row } = cellGridPosition(element);
      const material = new THREE.MeshStandardMaterial({
        color: colorFor(element), roughness: 0.48, metalness: 0.08,
        transparent: true, opacity: 1,
      });
      const tile = new THREE.Mesh(geometry, material);
      tile.position.set((col - 9.5) * 1.03, (4.5 - row) * 0.91, 0);
      tile.userData.atomicNumber = element.number;
      const texture = tileTexture(element);
      if (texture) {
        const label = new THREE.Mesh(
          new THREE.PlaneGeometry(0.76, 0.66),
          new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
        );
        label.position.z = 0.151;
        tile.add(label);
      }
      root.add(tile); meshes.set(element.number, tile);
    }
    meshesRef.current = meshes;

    const resize = new ResizeObserver(setCameraDistance);
    resize.observe(host); setCameraDistance(); setStatus('ready');
    let pointer: { id: number; x: number; y: number; moved: boolean } | null = null;
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const canvas = renderer.domElement;
    const down = (event: PointerEvent) => {
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
      canvas.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) pointer.moved = true;
      if (pointer.moved && rootRef.current) {
        rootRef.current.rotation.y += dx * 0.006;
        rootRef.current.rotation.x = THREE.MathUtils.clamp(rootRef.current.rotation.x + dy * 0.004, -0.62, 0.62);
        renderer.render(scene, camera);
      }
      pointer.x = event.clientX; pointer.y = event.clientY;
    };
    const up = (event: PointerEvent) => {
      if (!pointer || pointer.id !== event.pointerId) return;
      const wasClick = !pointer.moved;
      pointer = null;
      if (!wasClick) return;
      const rect = canvas.getBoundingClientRect();
      pointerNdc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointerNdc, camera);
      const hit = raycaster.intersectObjects(Array.from(meshes.values()), true)[0];
      let node: THREE.Object3D | null = hit?.object ?? null;
      while (node && typeof node.userData.atomicNumber !== 'number') node = node.parent;
      if (node && typeof node.userData.atomicNumber === 'number') {
        const element = PERIODIC_ELEMENTS[node.userData.atomicNumber - 1];
        if (matches(element, filtersRef.current)) onSelectRef.current(element.number);
      }
    };
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      camera.position.z = THREE.MathUtils.clamp(camera.position.z + event.deltaY * 0.012, 14, 52);
      renderer.render(scene, camera);
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('wheel', wheel, { passive: false });

    const reset = () => { root.rotation.set(-0.12, 0.12, 0); setCameraDistance(); };
    host.dataset.resetCamera = 'ready';
    (host as HTMLDivElement & { resetCamera?: () => void }).resetCamera = reset;
    return () => {
      resize.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      canvas.removeEventListener('wheel', wheel);
      meshes.forEach((mesh) => {
        mesh.traverse((obj: THREE.Object3D) => {
          const item = obj as THREE.Mesh;
          if (item.geometry && item.geometry !== geometry) item.geometry.dispose();
          const mat = item.material as THREE.Material | THREE.Material[] | undefined;
          const materials = Array.isArray(mat) ? mat : mat ? [mat] : [];
          materials.forEach((material) => {
            const textured = material as THREE.Material & { map?: THREE.Texture | null };
            if (textured.map) textured.map.dispose();
            material.dispose();
          });
        });
      });
      geometry.dispose(); renderer.dispose();
      if (host.contains(canvas)) host.removeChild(canvas);
      rendererRef.current = null; rootRef.current = null; sceneRef.current = null; cameraRef.current = null; meshesRef.current.clear();
    };
  }, []);

  useEffect(() => {
    PERIODIC_ELEMENTS.forEach((element) => {
      const tile = meshesRef.current.get(element.number);
      if (!tile) return;
      const visible = matches(element, filters);
      const material = tile.material as THREE.MeshStandardMaterial;
      material.opacity = visible ? 1 : 0.12;
      material.emissive.set(element.number === selectedNumber ? '#fff3c1' : '#000000');
      material.emissiveIntensity = element.number === selectedNumber ? 0.55 : 0;
    });
    const renderer = rendererRef.current, root = rootRef.current;
    if (renderer && sceneRef.current && cameraRef.current && root) renderer.render(sceneRef.current, cameraRef.current);
  }, [selectedNumber, filters]);

  const activeCount = useMemo(() => PERIODIC_ELEMENTS.filter((e) => matches(e, filters)).length, [filters]);
  const resetCamera = () => {
    const host = hostRef.current as (HTMLDivElement & { resetCamera?: () => void }) | null;
    host?.resetCamera?.();
  };
  const zoom = (amount: number) => {
    const camera = cameraRef.current, renderer = rendererRef.current;
    if (camera && renderer && sceneRef.current) {
      camera.position.z = THREE.MathUtils.clamp(camera.position.z + amount, 14, 52);
      renderer.render(sceneRef.current, camera);
    }
  };

  return <section aria-label="Interactive periodic table">
    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
      <p aria-live="polite">{status === 'loading' ? 'Preparing the 3D table…' : status === 'ready' ? `3D table ready · ${activeCount} elements match the filters` : 'WebGL is unavailable; use the keyboard-accessible table below.'}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => zoom(-3)} className="rounded-lg border border-emerald-200 bg-white px-3 py-2 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700">Zoom in</button>
        <button type="button" onClick={() => zoom(3)} className="rounded-lg border border-emerald-200 bg-white px-3 py-2 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700">Zoom out</button>
        <button type="button" onClick={resetCamera} className="rounded-lg border border-emerald-200 bg-white px-3 py-2 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700">Reset view</button>
      </div>
    </div>
    <div ref={hostRef} className={`mt-2 h-[340px] w-full overflow-hidden rounded-2xl border border-emerald-100 bg-[radial-gradient(ellipse_at_50%_35%,#f8fcf8_0%,#eaf3ed_75%,#e1eee6_100%)] sm:h-[430px] ${status === 'fallback' ? 'hidden' : ''}`}>
      {status === 'loading' && <div className="grid h-full place-items-center text-sm text-emerald-900">Loading interactive table…</div>}
    </div>
    <p className="mt-2 text-xs leading-5 text-slate-600">Drag to rotate; use the wheel or controls to zoom. Tap/click an element to inspect it. No automatic motion is used.</p>
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2" aria-label="Keyboard-accessible periodic table; scroll within this area on small screens">
      <div className="grid min-w-[1050px] grid-cols-[repeat(18,minmax(0,1fr))] gap-1">
        {Array.from({ length: 18 }, (_, i) => <div key={`g${i + 1}`} className="py-1 text-center text-[10px] font-bold text-slate-500">{i + 1}</div>)}
        {Array.from({ length: 7 }, (_, periodIndex) => {
          const period = periodIndex + 1;
          return Array.from({ length: 18 }, (_, columnIndex) => {
            const group = columnIndex + 1;
            const element = PERIODIC_ELEMENTS.find((e) => e.period === period && e.group === group);
            return element ? <ElementButton key={element.number} element={element} selected={selectedNumber === element.number} onSelect={onSelect} filters={filters}/> : <span key={`empty-${period}-${group}`} aria-hidden="true" className="min-h-14"/>;
          });
        })}
        {Array.from({ length: 18 }, (_, i) => {
          const element = PERIODIC_ELEMENTS.find((e) => e.group == null && e.period === 6 && cellGridPosition(e).col === i + 1);
          return element ? <ElementButton key={element.number} element={element} selected={selectedNumber === element.number} onSelect={onSelect} filters={filters}/> : <span key={`empty-l-${i}`} aria-hidden="true" className="min-h-14"/>;
        })}
        {Array.from({ length: 18 }, (_, i) => {
          const element = PERIODIC_ELEMENTS.find((e) => e.group == null && e.period === 7 && cellGridPosition(e).col === i + 1);
          return element ? <ElementButton key={element.number} element={element} selected={selectedNumber === element.number} onSelect={onSelect} filters={filters}/> : <span key={`empty-a-${i}`} aria-hidden="true" className="min-h-14"/>;
        })}
      </div>
    </div>
  </section>;
}

function ElementButton({ element, selected, onSelect, filters }: {
  element: PeriodicElement; selected: boolean; onSelect: (z: number) => void; filters: PeriodicFilters;
}) {
  const ok = matches(element, filters);
  return <button type="button" disabled={!ok} aria-label={`${element.number}, ${element.name}, ${element.symbol}, Period ${element.period}, ${element.group ? `Group ${element.group}` : 'f-block series'}, ${element.block}-block, ${element.category}${ok ? '' : ', dimmed by filters'}`}
    aria-pressed={selected} onClick={() => onSelect(element.number)}
    className={`flex min-h-14 flex-col items-center justify-center rounded-lg border px-1 text-center transition-colors focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-800 ${selected ? 'ring-2 ring-emerald-800 ring-offset-1' : ''} ${ok ? 'opacity-100' : 'opacity-25'}`}
    style={{ backgroundColor: `${colorFor(element)}55`, borderColor: `${colorFor(element)}aa` }}>
    <span className="w-full text-left text-[9px] leading-3 text-slate-600">{element.number}</span>
    <span className="text-sm font-extrabold text-slate-950">{element.symbol}</span>
  </button>;
}
