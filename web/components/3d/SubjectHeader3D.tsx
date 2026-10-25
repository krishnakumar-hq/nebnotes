'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface SubjectHeader3DProps {
  subjectName: string;
  grade: string;
  className?: string;
}

export const SubjectHeader3D: React.FC<SubjectHeader3DProps> = ({
  subjectName,
  grade,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);

  // Determine discipline
  const lowerName = subjectName.toLowerCase();
  const category = lowerName.includes('math')
    ? 'math'
    : lowerName.includes('physics')
    ? 'physics'
    : lowerName.includes('chemist')
    ? 'chemistry'
    : lowerName.includes('comput')
    ? 'computing'
    : lowerName.includes('account') || lowerName.includes('econom') || lowerName.includes('busin')
    ? 'accounting'
    : lowerName.includes('bio')
    ? 'biology'
    : 'language'; // English, Nepali, Social, etc.

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    const width = container.clientWidth || 280;
    const height = container.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(3, 4, 3);
    scene.add(dirLight);

    const subjectGroup = new THREE.Group();

    // Subject-Specific 3D Geometry
    if (category === 'math') {
      // Mathematical Wireframe Polyhedron & Coordinate Ring
      const polyGeo = new THREE.IcosahedronGeometry(0.85, 0);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x0071e3,
        transparent: true,
        opacity: 0.6,
        roughness: 0.1,
        metalness: 0.2,
      });
      const polyMesh = new THREE.Mesh(polyGeo, glassMat);
      subjectGroup.add(polyMesh);

      const wireMat = new THREE.MeshBasicMaterial({ color: 0x0071e3, wireframe: true });
      const wireMesh = new THREE.Mesh(polyGeo, wireMat);
      subjectGroup.add(wireMesh);

      const torusGeo = new THREE.TorusGeometry(1.2, 0.02, 12, 48);
      const torusMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8 });
      const torus = new THREE.Mesh(torusGeo, torusMat);
      torus.rotation.x = Math.PI * 0.4;
      subjectGroup.add(torus);
    } else if (category === 'physics') {
      // Orbiting Atomic Structure
      const ringGeo = new THREE.TorusGeometry(0.9, 0.02, 12, 48);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x0071e3, metalness: 0.8 });
      const r1 = new THREE.Mesh(ringGeo, ringMat);
      r1.rotation.x = Math.PI * 0.35;
      subjectGroup.add(r1);

      const r2 = new THREE.Mesh(ringGeo, ringMat);
      r2.rotation.y = Math.PI * 0.45;
      subjectGroup.add(r2);

      const nucleusGeo = new THREE.SphereGeometry(0.24, 16, 16);
      const nucleusMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.2 });
      const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
      subjectGroup.add(nucleus);

      // Orbital electron
      const electronGeo = new THREE.SphereGeometry(0.06, 12, 12);
      const electronMat = new THREE.MeshBasicMaterial({ color: 0x0071e3 });
      const electron = new THREE.Mesh(electronGeo, electronMat);
      electron.position.set(0.9, 0, 0);
      subjectGroup.add(electron);
    } else if (category === 'chemistry') {
      // Molecular Lattice Structure
      const nodeGeo = new THREE.SphereGeometry(0.2, 16, 16);
      const nodeMat1 = new THREE.MeshStandardMaterial({ color: 0x0071e3, metalness: 0.5, roughness: 0.2 });
      const nodeMat2 = new THREE.MeshStandardMaterial({ color: 0xe06666, metalness: 0.5, roughness: 0.2 });
      const nodeMat3 = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.2 });

      const n1 = new THREE.Mesh(nodeGeo, nodeMat1);
      n1.position.set(0, 0, 0);
      subjectGroup.add(n1);

      const n2 = new THREE.Mesh(nodeGeo, nodeMat2);
      n2.position.set(0.7, 0.6, 0.2);
      subjectGroup.add(n2);

      const n3 = new THREE.Mesh(nodeGeo, nodeMat3);
      n3.position.set(-0.7, -0.4, 0.3);
      subjectGroup.add(n3);

      const bondGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.9, 8);
      const bondMat = new THREE.MeshStandardMaterial({ color: 0xd2d2d7, metalness: 0.3 });
      const b1 = new THREE.Mesh(bondGeo, bondMat);
      b1.position.set(0.35, 0.3, 0.1);
      b1.rotation.z = -0.7;
      subjectGroup.add(b1);
    } else if (category === 'computing') {
      // Digital Isometric Matrix Cubes
      const cubeGeo = new THREE.BoxGeometry(0.35, 0.35, 0.35);
      const cubeMat = new THREE.MeshStandardMaterial({ color: 0x0071e3, metalness: 0.4, roughness: 0.2 });
      const positions = [
        [0, 0, 0],
        [0.45, 0.45, 0],
        [-0.45, -0.45, 0],
        [-0.45, 0.45, 0.2],
        [0.45, -0.45, -0.2],
      ];
      positions.forEach(([x, y, z]) => {
        const c = new THREE.Mesh(cubeGeo, cubeMat);
        c.position.set(x, y, z);
        subjectGroup.add(c);
      });
      subjectGroup.rotation.x = 0.5;
      subjectGroup.rotation.y = 0.5;
    } else if (category === 'accounting') {
      // 3D Financial Bar Graph Columns
      const colMat = new THREE.MeshStandardMaterial({ color: 0x0071e3, metalness: 0.4, roughness: 0.2 });
      const heights = [0.4, 0.7, 1.1, 0.9];
      heights.forEach((h, i) => {
        const colGeo = new THREE.BoxGeometry(0.2, h, 0.2);
        const col = new THREE.Mesh(colGeo, colMat);
        col.position.set((i - 1.5) * 0.32, h / 2 - 0.5, 0);
        subjectGroup.add(col);
      });
      subjectGroup.rotation.y = 0.3;
    } else {
      // Language / General: Floating Open Book
      const coverMat = new THREE.MeshStandardMaterial({ color: 0x004b99, roughness: 0.4 });
      const pageMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f7, roughness: 0.7 });
      const leftPage = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.05, 0.9), pageMat);
      leftPage.position.set(-0.34, 0, 0);
      leftPage.rotation.z = 0.15;
      subjectGroup.add(leftPage);

      const rightPage = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.05, 0.9), pageMat);
      rightPage.position.set(0.34, 0, 0);
      rightPage.rotation.z = -0.15;
      subjectGroup.add(rightPage);

      const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 12), coverMat);
      spine.position.set(0, -0.04, 0);
      subjectGroup.add(spine);

      subjectGroup.rotation.x = 0.5;
      subjectGroup.rotation.y = -0.2;
    }

    scene.add(subjectGroup);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        subjectGroup.rotation.y += 0.008;
        subjectGroup.position.y = Math.sin(elapsed * 1.5) * 0.06;

        // Subtle mouse tracking
        subjectGroup.rotation.x = 0.2 + mouseY * 0.2;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      renderer.dispose();
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [category]);

  if (!webglSupported) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`w-40 h-32 sm:w-56 sm:h-44 pointer-events-none select-none relative ${className}`}
      aria-hidden="true"
    />
  );
};
