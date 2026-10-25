'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const Hero3DScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Check WebGL availability
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;
    const isMobile = window.innerWidth < 768;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // 2. Lighting - Soft Apple/Samsung studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const blueRimLight = new THREE.PointLight(0x0071e3, 2.5, 12);
    blueRimLight.position.set(-3, 2, 2);
    scene.add(blueRimLight);

    const warmAccentLight = new THREE.PointLight(0xffaa44, 1.2, 10);
    warmAccentLight.position.set(3, -2, 2);
    scene.add(warmAccentLight);

    // 3. Materials
    const bookCoverMaterial = new THREE.MeshStandardMaterial({
      color: 0x004b99, // Royal educational navy
      roughness: 0.35,
      metalness: 0.15,
    });

    const pageMaterial = new THREE.MeshStandardMaterial({
      color: 0xfbfbfe, // Premium soft white paper
      roughness: 0.65,
      metalness: 0.05,
    });

    const goldAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Elegant gold
      roughness: 0.25,
      metalness: 0.85,
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0071e3,
      transparent: true,
      opacity: 0.65,
      roughness: 0.1,
      metalness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    // 4. Central Hero Object: Floating Open Book
    const bookGroup = new THREE.Group();

    // Spine
    const spineGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.8, 16, 1, false, Math.PI * 0.5, Math.PI);
    const spineMesh = new THREE.Mesh(spineGeo, bookCoverMaterial);
    spineMesh.rotation.z = Math.PI * 0.5;
    spineMesh.rotation.y = Math.PI * 0.5;
    bookGroup.add(spineMesh);

    // Left & Right Book Covers
    const coverGeo = new THREE.BoxGeometry(1.25, 0.04, 1.8);
    const leftCover = new THREE.Mesh(coverGeo, bookCoverMaterial);
    leftCover.position.set(-0.64, -0.08, 0);
    leftCover.rotation.z = 0.12;
    bookGroup.add(leftCover);

    const rightCover = new THREE.Mesh(coverGeo, bookCoverMaterial);
    rightCover.position.set(0.64, -0.08, 0);
    rightCover.rotation.z = -0.12;
    bookGroup.add(rightCover);

    // Curved Left and Right Pages Block
    const createCurvedPageBlock = (isLeft: boolean) => {
      const pageShape = new THREE.BoxGeometry(1.18, 0.12, 1.72);
      const pageMesh = new THREE.Mesh(pageShape, pageMaterial);
      pageMesh.position.set(isLeft ? -0.62 : 0.62, 0.02, 0);
      pageMesh.rotation.z = isLeft ? 0.09 : -0.09;
      return pageMesh;
    };
    const leftPages = createCurvedPageBlock(true);
    const rightPages = createCurvedPageBlock(false);
    bookGroup.add(leftPages);
    bookGroup.add(rightPages);

    // Ribbon bookmark
    const ribbonGeo = new THREE.BoxGeometry(0.08, 0.01, 1.2);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, goldAccentMaterial);
    ribbonMesh.position.set(0, 0.09, 0.4);
    ribbonMesh.rotation.x = 0.2;
    bookGroup.add(ribbonMesh);

    bookGroup.position.set(0, 0.1, 0);
    bookGroup.rotation.x = 0.35;
    bookGroup.rotation.y = -0.15;
    scene.add(bookGroup);

    // 5. Orbiting Educational Objects
    // A. Graduation Cap (Mortarboard)
    const capGroup = new THREE.Group();
    const capTopGeo = new THREE.BoxGeometry(0.7, 0.03, 0.7);
    const capTopMesh = new THREE.Mesh(capTopGeo, bookCoverMaterial);
    capGroup.add(capTopMesh);

    const capBaseGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.22, 16);
    const capBaseMesh = new THREE.Mesh(capBaseGeo, bookCoverMaterial);
    capBaseMesh.position.y = -0.12;
    capGroup.add(capBaseMesh);

    const tasselButtonGeo = new THREE.SphereGeometry(0.03, 8, 8);
    const tasselButton = new THREE.Mesh(tasselButtonGeo, goldAccentMaterial);
    tasselButton.position.y = 0.025;
    capGroup.add(tasselButton);

    const tasselCordGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.35, 8);
    const tasselCord = new THREE.Mesh(tasselCordGeo, goldAccentMaterial);
    tasselCord.position.set(0.18, -0.12, 0.18);
    tasselCord.rotation.z = -0.4;
    capGroup.add(tasselCord);

    capGroup.position.set(-1.8, 1.1, 0.3);
    capGroup.rotation.set(0.4, 0.3, -0.2);
    capGroup.scale.setScalar(0.9);
    scene.add(capGroup);

    // B. Precision 3D Pencil
    const pencilGroup = new THREE.Group();
    // Body (hexagonal prism)
    const bodyGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.9, 6);
    const pencilBodyMat = new THREE.MeshStandardMaterial({ color: 0xffb800, roughness: 0.3 });
    const pencilBody = new THREE.Mesh(bodyGeo, pencilBodyMat);
    pencilGroup.add(pencilBody);

    // Wood cone
    const coneGeo = new THREE.ConeGeometry(0.05, 0.2, 6);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xdfbe99, roughness: 0.6 });
    const cone = new THREE.Mesh(coneGeo, woodMat);
    cone.position.y = 0.55;
    pencilGroup.add(cone);

    // Lead tip
    const tipGeo = new THREE.ConeGeometry(0.018, 0.07, 6);
    const tipMat = new THREE.MeshStandardMaterial({ color: 0x222225, roughness: 0.2 });
    const tip = new THREE.Mesh(tipGeo, tipMat);
    tip.position.y = 0.63;
    pencilGroup.add(tip);

    // Metal ferrule
    const ferruleGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.1, 12);
    const ferrule = new THREE.Mesh(ferruleGeo, goldAccentMaterial);
    ferrule.position.y = -0.48;
    pencilGroup.add(ferrule);

    // Eraser
    const eraserGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.12, 12);
    const eraserMat = new THREE.MeshStandardMaterial({ color: 0xe06666, roughness: 0.6 });
    const eraser = new THREE.Mesh(eraserGeo, eraserMat);
    eraser.position.y = -0.58;
    pencilGroup.add(eraser);

    pencilGroup.position.set(1.9, 0.9, 0.4);
    pencilGroup.rotation.set(0.6, -0.4, -0.7);
    pencilGroup.scale.setScalar(0.95);
    scene.add(pencilGroup);

    // C. Mathematical Polyhedron (Icosahedron representing geometry & math)
    const polyGeo = new THREE.IcosahedronGeometry(0.38, 0);
    const polyMesh = new THREE.Mesh(polyGeo, glassMaterial);
    polyMesh.position.set(1.8, -1.1, 0.6);
    scene.add(polyMesh);

    // Wireframe overlay for math poly
    const wireframeMat = new THREE.MeshBasicMaterial({ color: 0x0071e3, wireframe: true, transparent: true, opacity: 0.4 });
    const polyWire = new THREE.Mesh(polyGeo, wireframeMat);
    polyWire.position.copy(polyMesh.position);
    scene.add(polyWire);

    // D. Science Orbital Ring (Physics & Chemistry)
    const orbitGroup = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(0.48, 0.016, 12, 48);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x0071e3, roughness: 0.2, metalness: 0.7 });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI * 0.35;
    orbitGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI * 0.45;
    orbitGroup.add(ring2);

    const nucleusGeo = new THREE.SphereGeometry(0.09, 16, 16);
    const nucleus = new THREE.Mesh(nucleusGeo, goldAccentMaterial);
    orbitGroup.add(nucleus);

    orbitGroup.position.set(-1.9, -1.0, 0.5);
    scene.add(orbitGroup);

    // 6. Subtle Floating Particles
    const particleCount = isMobile ? 40 : 80;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 7;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      particleScales[i] = Math.random() * 0.035 + 0.015;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x0071e3,
      size: isMobile ? 0.04 : 0.05,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 7. Cursor Parallax Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      mouseX = (x - 0.5) * 2;
      mouseY = (y - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // 8. Smooth Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Smooth mouse damping
        targetX += (mouseX * 0.35 - targetX) * 0.04;
        targetY += (-mouseY * 0.25 - targetY) * 0.04;

        camera.position.x = targetX;
        camera.position.y = 0.5 + targetY;
        camera.lookAt(0, 0, 0);

        // Gentle floating for central book
        bookGroup.position.y = 0.1 + Math.sin(elapsedTime * 1.2) * 0.08;
        bookGroup.rotation.y = -0.15 + Math.sin(elapsedTime * 0.6) * 0.05 + targetX * 0.4;
        bookGroup.rotation.x = 0.35 + Math.cos(elapsedTime * 0.8) * 0.03 + targetY * 0.3;

        // Cap animation
        capGroup.position.y = 1.1 + Math.sin(elapsedTime * 1.1 + 1.2) * 0.09;
        capGroup.rotation.y = 0.3 + Math.sin(elapsedTime * 0.5) * 0.12;
        capGroup.rotation.z = -0.2 + Math.cos(elapsedTime * 0.7) * 0.06;

        // Pencil animation
        pencilGroup.position.y = 0.9 + Math.sin(elapsedTime * 1.4 + 2.0) * 0.07;
        pencilGroup.rotation.z = -0.7 + Math.sin(elapsedTime * 0.8) * 0.1;
        pencilGroup.rotation.x = 0.6 + Math.cos(elapsedTime * 0.9) * 0.08;

        // Polyhedron animation
        polyMesh.rotation.x = elapsedTime * 0.35;
        polyMesh.rotation.y = elapsedTime * 0.45;
        polyMesh.position.y = -1.1 + Math.sin(elapsedTime * 1.0 + 3.0) * 0.08;
        polyWire.rotation.copy(polyMesh.rotation);
        polyWire.position.copy(polyMesh.position);

        // Science orbit animation
        orbitGroup.rotation.x = elapsedTime * 0.6;
        orbitGroup.rotation.y = elapsedTime * 0.75;
        orbitGroup.position.y = -1.0 + Math.sin(elapsedTime * 1.3 + 0.5) * 0.07;

        // Particles gentle drift
        particles.rotation.y = elapsedTime * 0.03;
        particles.rotation.x = Math.sin(elapsedTime * 0.05) * 0.02;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      // Dispose geometries
      spineGeo.dispose();
      coverGeo.dispose();
      ribbonGeo.dispose();
      capTopGeo.dispose();
      capBaseGeo.dispose();
      tasselButtonGeo.dispose();
      tasselCordGeo.dispose();
      bodyGeo.dispose();
      coneGeo.dispose();
      tipGeo.dispose();
      ferruleGeo.dispose();
      eraserGeo.dispose();
      polyGeo.dispose();
      ringGeo.dispose();
      nucleusGeo.dispose();
      particleGeo.dispose();

      // Dispose materials
      bookCoverMaterial.dispose();
      pageMaterial.dispose();
      goldAccentMaterial.dispose();
      glassMaterial.dispose();
      wireframeMat.dispose();
      particleMat.dispose();

      // Dispose renderer
      renderer.dispose();
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglSupported) {
    // Elegant CSS 3D fallback if device doesn't support WebGL
    return (
      <div className="w-full h-full flex items-center justify-center pointer-events-none select-none">
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#0071E3]/10 blur-2xl animate-pulse" />
          <div className="relative text-6xl sm:text-7xl">📖</div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-[360px] sm:h-[440px] lg:h-[500px] flex items-center justify-center relative touch-none pointer-events-none select-none"
      aria-hidden="true"
    />
  );
};
