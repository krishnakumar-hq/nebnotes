'use client';

import React, { useEffect, useRef, useState } from 'react';
import type * as ThreeTypes from 'three';

export const Hero3DScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [renderReady, setRenderReady] = useState(false);
  const [renderState, setRenderState] = useState<'pending' | 'loading' | 'static' | 'ready'>('pending');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isSmallScreen = window.matchMedia('(max-width: 767px)').matches;
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Touch and reduced-motion clients keep the lightweight static illustration.
    // Three.js is not downloaded at all for those users.
    if (motionPreference.matches || isSmallScreen || !supportsHover) {
      setRenderState('static');
      return;
    }

    setRenderState('loading');
    let disposed = false;
    let disposeRenderer: (() => void) | null = null;

    void import('three')
      .then((THREE) => {
        if (disposed) return;

        // Three.js logs to the browser console before throwing when WebGL2 is
        // disabled (common on hardened/headless Firefox runners). Probe first so
        // unsupported clients retain the SVG fallback without an app-console error.
        const canvas = document.createElement('canvas');
        let context: WebGL2RenderingContext | null = null;
        try {
          context = canvas.getContext('webgl2', {
            alpha: true,
            antialias: true,
            powerPreference: 'low-power',
          });
        } catch {
          context = null;
        }
        if (!context) {
          if (!disposed) setRenderState('static');
          return;
        }

        let renderer: ThreeTypes.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            context,
            alpha: true,
            antialias: true,
            powerPreference: 'low-power',
          });
        } catch {
          // WebGL is optional: keep the static illustration visible.
          try {
            context.getExtension('WEBGL_lose_context')?.loseContext();
          } catch {
            // Ignore a failed best-effort context release.
          }
          if (!disposed) setRenderState('static');
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.domElement.setAttribute('aria-hidden', 'true');
        renderer.domElement.style.position = 'absolute';
        renderer.domElement.style.inset = '0';
        renderer.domElement.style.zIndex = '1';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.pointerEvents = 'none';

        const scene = new THREE.Scene();
        const width = Math.max(1, container.clientWidth);
        const height = Math.max(1, container.clientHeight);
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
        camera.position.set(0, 2.35, 6.8);
        camera.lookAt(0, 0, 0);

        const geometries = new Set<ThreeTypes.BufferGeometry>();
        const materials = new Set<ThreeTypes.Material>();
        const addMesh = (
          geometry: ThreeTypes.BufferGeometry,
          material: ThreeTypes.Material,
          parent: ThreeTypes.Object3D,
          position: [number, number, number] = [0, 0, 0],
          rotation: [number, number, number] = [0, 0, 0],
        ) => {
          geometries.add(geometry);
          materials.add(material);
          const mesh = new THREE.Mesh(geometry, material);
          mesh.position.set(...position);
          mesh.rotation.set(...rotation);
          parent.add(mesh);
          return mesh;
        };

        scene.add(new THREE.AmbientLight(0xffffff, 1.35));

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
        keyLight.position.set(-3.5, 6, 5);
        scene.add(keyLight);

        const greenRimLight = new THREE.PointLight(0x2e7d32, 1.6, 10);
        greenRimLight.position.set(3.4, 1.2, -1.2);
        scene.add(greenRimLight);

        const coverMaterial = new THREE.MeshStandardMaterial({
          color: 0x235f35,
          roughness: 0.48,
          metalness: 0.04,
        });
        const pageMaterial = new THREE.MeshStandardMaterial({
          color: 0xfafcf9,
          roughness: 0.88,
          metalness: 0,
        });
        const spineMaterial = new THREE.MeshStandardMaterial({
          color: 0x173f27,
          roughness: 0.55,
        });
        const goldMaterial = new THREE.MeshStandardMaterial({
          color: 0xc5a45a,
          roughness: 0.38,
          metalness: 0.38,
        });
        const lineMaterial = new THREE.MeshStandardMaterial({
          color: 0xa9c3ad,
          roughness: 1,
          transparent: true,
          opacity: 0.72,
        });
        const glassMaterial = new THREE.MeshPhysicalMaterial({
          color: 0x8eae96,
          roughness: 0.18,
          metalness: 0.12,
          transparent: true,
          opacity: 0.68,
          clearcoat: 0.7,
          clearcoatRoughness: 0.2,
        });

        const bookGroup = new THREE.Group();
        bookGroup.position.y = -0.12;
        bookGroup.rotation.x = -0.28;
        bookGroup.rotation.z = 0.025;
        bookGroup.scale.setScalar(0.96);
        scene.add(bookGroup);

        const coverGeometry = new THREE.BoxGeometry(1.25, 0.075, 1.68);
        addMesh(coverGeometry, coverMaterial, bookGroup, [-0.64, -0.075, 0], [0, 0, 0.025]);
        addMesh(coverGeometry, coverMaterial, bookGroup, [0.64, -0.075, 0], [0, 0, -0.025]);

        const spineGeometry = new THREE.BoxGeometry(0.14, 0.12, 1.72);
        addMesh(spineGeometry, spineMaterial, bookGroup, [0, -0.035, 0]);

        const pageGeometry = new THREE.BoxGeometry(1.19, 0.085, 1.58);
        const lineGeometry = new THREE.BoxGeometry(0.76, 0.009, 0.012);
        const leftPage = new THREE.Group();
        const rightPage = new THREE.Group();
        leftPage.position.x = -0.63;
        rightPage.position.x = 0.63;
        leftPage.rotation.z = 0.018;
        rightPage.rotation.z = -0.018;
        bookGroup.add(leftPage, rightPage);
        addMesh(pageGeometry, pageMaterial, leftPage, [0, 0.015, 0]);
        addMesh(pageGeometry, pageMaterial, rightPage, [0, 0.015, 0]);

        for (let row = 0; row < 5; row += 1) {
          const z = -0.42 + row * 0.2;
          addMesh(lineGeometry, lineMaterial, leftPage, [0, 0.064, z]);
          addMesh(lineGeometry, lineMaterial, rightPage, [0, 0.064, z]);
        }

        const ribbonGeometry = new THREE.BoxGeometry(0.075, 0.018, 0.76);
        addMesh(ribbonGeometry, goldMaterial, bookGroup, [0.11, 0.085, 0.28]);

        const orbitGroup = new THREE.Group();
        orbitGroup.rotation.set(1.08, 0.18, -0.16);
        scene.add(orbitGroup);
        const orbitGeometry = new THREE.TorusGeometry(1.95, 0.012, 8, 88);
        const orbitMaterial = new THREE.MeshStandardMaterial({
          color: 0x8eae96,
          roughness: 0.35,
          metalness: 0.2,
          transparent: true,
          opacity: 0.8,
        });
        addMesh(orbitGeometry, orbitMaterial, orbitGroup);

        const studyMarkerGeometry = new THREE.IcosahedronGeometry(0.24, 1);
        const studyMarker = addMesh(
          studyMarkerGeometry,
          glassMaterial,
          orbitGroup,
          [1.65, 0.58, 0.16],
          [0.2, 0.3, 0.1],
        );

        const goldNodeGeometry = new THREE.SphereGeometry(0.075, 16, 12);
        addMesh(goldNodeGeometry, goldMaterial, orbitGroup, [-1.55, -0.75, 0.18]);

        container.appendChild(renderer.domElement);

        let pointerX = 0;
        let pointerY = 0;
        let targetX = 0;
        let targetY = 0;
        let frameId: number | null = null;
        let inViewport = true;
        let rendererDisposed = false;
        const clock = new THREE.Clock();

        const stopAnimation = () => {
          if (frameId !== null) {
            window.cancelAnimationFrame(frameId);
            frameId = null;
          }
        };

        const renderFrame = () => {
          frameId = null;
          if (disposed || rendererDisposed || document.hidden || !inViewport) return;
          if (motionPreference.matches) {
            renderer.render(scene, camera);
            return;
          }

          const elapsed = clock.getElapsedTime();
          targetX += (pointerX * 0.22 - targetX) * 0.055;
          targetY += (-pointerY * 0.16 - targetY) * 0.055;

          camera.position.x = targetX;
          camera.position.y = 2.35 + targetY;
          camera.lookAt(0, 0, 0);

          bookGroup.position.y = -0.12 + Math.sin(elapsed * 0.72) * 0.045;
          bookGroup.rotation.y = targetX * 0.2 + Math.sin(elapsed * 0.32) * 0.018;
          bookGroup.rotation.x = -0.28 + targetY * 0.12;
          orbitGroup.rotation.y = 0.18 + elapsed * 0.055;
          studyMarker.rotation.x = elapsed * 0.16;
          studyMarker.rotation.y = elapsed * 0.2;

          renderer.render(scene, camera);
          frameId = window.requestAnimationFrame(renderFrame);
        };

        const syncAnimation = () => {
          if (disposed || rendererDisposed || document.hidden || !inViewport) {
            stopAnimation();
          } else if (motionPreference.matches) {
            stopAnimation();
            renderer.render(scene, camera);
          } else if (frameId === null) {
            frameId = window.requestAnimationFrame(renderFrame);
          }
        };

        const handlePointerMove = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          const rect = container.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
          pointerY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
        };

        const handlePointerLeave = () => {
          pointerX = 0;
          pointerY = 0;
        };

        const resize = () => {
          const nextWidth = Math.max(1, container.clientWidth);
          const nextHeight = Math.max(1, container.clientHeight);
          camera.aspect = nextWidth / nextHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(nextWidth, nextHeight, false);
          if (motionPreference.matches) renderer.render(scene, camera);
        };

        const handleVisibilityChange = () => syncAnimation();
        const handleMotionPreferenceChange = () => syncAnimation();

        container.addEventListener('pointermove', handlePointerMove, { passive: true });
        container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
        document.addEventListener('visibilitychange', handleVisibilityChange);
        motionPreference.addEventListener('change', handleMotionPreferenceChange);

        let resizeObserver: ResizeObserver | null = null;
        if (typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(resize);
          resizeObserver.observe(container);
        } else {
          window.addEventListener('resize', resize, { passive: true });
        }

        let intersectionObserver: IntersectionObserver | null = null;
        if (typeof IntersectionObserver !== 'undefined') {
          intersectionObserver = new IntersectionObserver(
            (entries) => {
              inViewport = entries.some((entry) => entry.isIntersecting);
              syncAnimation();
            },
            { rootMargin: '80px' },
          );
          intersectionObserver.observe(container);
        }

        const dispose = () => {
          if (rendererDisposed) return;
          rendererDisposed = true;
          stopAnimation();
          container.removeEventListener('pointermove', handlePointerMove);
          container.removeEventListener('pointerleave', handlePointerLeave);
          document.removeEventListener('visibilitychange', handleVisibilityChange);
          motionPreference.removeEventListener('change', handleMotionPreferenceChange);
          resizeObserver?.disconnect();
          intersectionObserver?.disconnect();
          if (typeof ResizeObserver === 'undefined') {
            window.removeEventListener('resize', resize);
          }

          geometries.forEach((geometry) => geometry.dispose());
          materials.forEach((material) => material.dispose());
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };

        disposeRenderer = dispose;
        resize();
        renderer.render(scene, camera);
        setRenderReady(true);
        setRenderState('ready');
        syncAnimation();
        if (disposed) dispose();
      })
      .catch(() => {
        // Scroll and 3D effects are progressive enhancement; the static hero remains visible.
        if (!disposed) setRenderState('static');
      });

    return () => {
      disposed = true;
      disposeRenderer?.();
    };
  }, []);

  const fallbackClass = 'absolute inset-0 z-0 h-full w-full transition-opacity duration-200 ' +
    (renderReady ? 'opacity-0' : 'opacity-100');

  return (
    <div
      id="homepage-hero-scene"
      data-hero-render-state={renderState}
      ref={containerRef}
      className="relative h-[300px] w-full touch-pan-y sm:h-[380px] lg:h-[440px]"
      aria-hidden="true"
    >
      <svg
        data-hero-static-fallback
        className={fallbackClass}
        viewBox="0 0 320 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="160" cy="121" rx="137" ry="49" stroke="#8EAE96" strokeWidth="1.5" opacity=".7" transform="rotate(-16 160 121)" />
        <path d="M160 84C124 59 83 54 43 67V158C86 145 125 151 160 174C195 151 234 145 277 158V67C237 54 196 59 160 84Z" fill="#FFFFFF" stroke="#2E7D32" strokeWidth="4" strokeLinejoin="round" />
        <path d="M160 84V174" stroke="#235F35" strokeWidth="4" strokeLinecap="round" />
        <path d="M66 88C93 83 119 89 140 101M66 109C94 104 119 110 140 122M66 130C94 125 119 131 140 143M180 101C202 89 227 83 254 88M180 122C201 110 226 104 254 109M180 143C201 131 226 125 254 130" stroke="#A9C3AD" strokeWidth="3" strokeLinecap="round" />
        <path d="M157 175L169 191L181 175" fill="#C5A45A" />
        <circle cx="265" cy="62" r="7" fill="#C5A45A" />
      </svg>
    </div>
  );
};
