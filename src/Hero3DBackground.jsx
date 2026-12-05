import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from './useTheme';

/**
 * Interactive Three.js 3D geometric centerpiece and particle field
 * rendered behind the Hero section, adapting to Dark/Light theme and cursor parallax.
 */
export const Hero3DBackground = () => {
  const containerRef = useRef(null);
  const { isDark } = useTheme();
  const colorsRef = useRef({ isDark });

  useEffect(() => {
    colorsRef.current.isDark = isDark;
  }, [isDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / (container.clientHeight || 1), 0.1, 100);
    camera.position.z = 7.5;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Main floating 3D group positioned slightly right on desktop
    const mainGroup = new THREE.Group();
    const updateGroupOffset = (width) => {
      mainGroup.position.x = width >= 768 ? 1.8 : 0;
      mainGroup.position.y = width >= 768 ? 0.1 : -0.3;
    };
    updateGroupOffset(container.clientWidth);
    scene.add(mainGroup);

    const initialDark = colorsRef.current.isDark;

    // Outer wireframe icosahedron
    const outerGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: initialDark ? 0xa5d7e8 : 0x19376d,
      wireframe: true,
      transparent: true,
      opacity: initialDark ? 0.18 : 0.14,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    mainGroup.add(outerMesh);

    // Inner rotating torus knot
    const innerGeo = new THREE.TorusKnotGeometry(0.95, 0.24, 96, 16);
    const innerMat = new THREE.MeshBasicMaterial({
      color: initialDark ? 0x60a5fa : 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: initialDark ? 0.22 : 0.16,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    mainGroup.add(innerMesh);

    // Orbital ring
    const ringGeo = new THREE.TorusGeometry(2.7, 0.015, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: initialDark ? 0xa5d7e8 : 0x1d4ed8,
      transparent: true,
      opacity: initialDark ? 0.24 : 0.15,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 8;
    mainGroup.add(ringMesh);

    // Floating 3D particles across the hero canvas
    const particleCount = 90;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: initialDark ? 0xa5d7e8 : 0x19376d,
      size: 0.055,
      transparent: true,
      opacity: initialDark ? 0.45 : 0.35,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse parallax target
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Handle container resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width === 0 || height === 0) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        updateGroupOffset(width);
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let lastDark = colorsRef.current.isDark;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      const elapsed = clock.getElapsedTime();

      // Sync theme colors smoothly when toggled
      const currentDark = colorsRef.current.isDark;
      if (currentDark !== lastDark) {
        lastDark = currentDark;
        outerMat.color.setHex(currentDark ? 0xa5d7e8 : 0x19376d);
        outerMat.opacity = currentDark ? 0.18 : 0.14;
        innerMat.color.setHex(currentDark ? 0x60a5fa : 0x2563eb);
        innerMat.opacity = currentDark ? 0.22 : 0.16;
        ringMat.color.setHex(currentDark ? 0xa5d7e8 : 0x1d4ed8);
        ringMat.opacity = currentDark ? 0.24 : 0.15;
        particleMat.color.setHex(currentDark ? 0xa5d7e8 : 0x19376d);
        particleMat.opacity = currentDark ? 0.45 : 0.35;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      if (!prefersReducedMotion) {
        outerMesh.rotation.y = elapsed * 0.18 + pointer.x * 0.45;
        outerMesh.rotation.x = elapsed * 0.1 + pointer.y * 0.3;

        innerMesh.rotation.y = -elapsed * 0.28 + pointer.x * 0.35;
        innerMesh.rotation.z = elapsed * 0.15;

        ringMesh.rotation.z = elapsed * 0.12;
        mainGroup.position.y = (container.clientWidth >= 768 ? 0.1 : -0.3) + Math.sin(elapsed * 0.9) * 0.14;

        particles.rotation.y = elapsed * 0.03 + pointer.x * 0.12;
        particles.rotation.x = pointer.y * 0.08;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true" />;
};
