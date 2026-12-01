"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Minimalist monochrome Three.js guitar harmonic sculpture.
 * Renders silver-grey contour lines, 6 gently oscillating strings,
 * and one restrained crimson center string with subtle pointer parallax.
 */
export default function Guitar3DCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.z = -0.22;
    rootGroup.rotation.y = -0.18;
    scene.add(rootGroup);

    // Guitar body contour in subtle silver-white
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(0, -2.05);
    bodyShape.bezierCurveTo(1.35, -2.05, 1.72, -1.25, 1.48, -0.58);
    bodyShape.bezierCurveTo(1.32, -0.14, 0.92, 0.04, 0.94, 0.36);
    bodyShape.bezierCurveTo(0.97, 0.72, 1.32, 1.05, 1.18, 1.54);
    bodyShape.bezierCurveTo(1.06, 1.96, 0.55, 2.18, 0, 2.18);
    bodyShape.bezierCurveTo(-0.55, 2.18, -1.06, 1.96, -1.18, 1.54);
    bodyShape.bezierCurveTo(-1.32, 1.05, -0.97, 0.72, -0.94, 0.36);
    bodyShape.bezierCurveTo(-0.92, 0.04, -1.32, -0.14, -1.48, -0.58);
    bodyShape.bezierCurveTo(-1.72, -1.25, -1.35, -2.05, 0, -2.05);

    const bodyPoints = bodyShape.getPoints(110);
    const bodyGeo = new THREE.BufferGeometry().setFromPoints(
      bodyPoints.map((p) => new THREE.Vector3(p.x, p.y - 0.55, 0))
    );
    const silverLineMat = new THREE.LineBasicMaterial({
      color: 0xf3f1ef,
      transparent: true,
      opacity: 0.24,
    });
    const outerContour = new THREE.LineLoop(bodyGeo, silverLineMat);
    rootGroup.add(outerContour);

    const innerContour = outerContour.clone();
    innerContour.scale.set(0.92, 0.92, 1);
    innerContour.position.z = -0.16;
    innerContour.material = new THREE.LineBasicMaterial({
      color: 0x888888,
      transparent: true,
      opacity: 0.16,
    });
    rootGroup.add(innerContour);

    // Soundhole concentric rings
    const ringRadii = [0.46, 0.58, 0.72];
    const rings = [];
    ringRadii.forEach((radius, idx) => {
      const ringGeo = new THREE.RingGeometry(radius - 0.006, radius, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: idx === 0 ? 0xf3f1ef : 0x888888,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: idx === 0 ? 0.28 : idx === 1 ? 0.16 : 0.09,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.set(0, 0.05, 0.04 * (idx + 1));
      rootGroup.add(ringMesh);
      rings.push(ringMesh);
    });

    // Neck rails
    const neckMat = new THREE.LineBasicMaterial({
      color: 0x888888,
      transparent: true,
      opacity: 0.22,
    });
    [-0.24, 0.24].forEach((xPos) => {
      const neckGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(xPos, 0.5, 0.02),
        new THREE.Vector3(xPos * 0.82, 3.65, 0.02),
      ]);
      rootGroup.add(new THREE.Line(neckGeo, neckMat));
    });

    // Fret markers
    const fretMat = new THREE.LineBasicMaterial({
      color: 0xf3f1ef,
      transparent: true,
      opacity: 0.12,
    });
    for (let i = 0; i < 8; i++) {
      const y = 0.9 + i * 0.34;
      const halfW = 0.23 - i * 0.005;
      const fretGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-halfW, y, 0.02),
        new THREE.Vector3(halfW, y, 0.02),
      ]);
      rootGroup.add(new THREE.Line(fretGeo, fretMat));
    }

    // 6 oscillating guitar strings (one subtle #B5122A accent string)
    const stringCount = 6;
    const stringSegments = 36;
    const stringData = [];

    for (let s = 0; s < stringCount; s++) {
      const xBase = -0.15 + (s / (stringCount - 1)) * 0.3;
      const positions = new Float32Array((stringSegments + 1) * 3);
      for (let i = 0; i <= stringSegments; i++) {
        const t = i / stringSegments;
        positions[i * 3] = xBase;
        positions[i * 3 + 1] = -1.65 + t * 5.25;
        positions[i * 3 + 2] = 0.08;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const isAccent = s === 2;
      const mat = new THREE.LineBasicMaterial({
        color: isAccent ? 0xb5122a : 0xf3f1ef,
        transparent: true,
        opacity: isAccent ? 0.65 : 0.26 + s * 0.03,
      });
      const line = new THREE.Line(geo, mat);
      rootGroup.add(line);
      stringData.push({
        geo,
        xBase,
        phase: s * 0.85,
        freq: 2.6 + s * 0.55,
      });
    }

    // Subtle monochrome studio motes
    const particleCount = 45;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 9;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xf3f1ef,
      size: 0.028,
      transparent: true,
      opacity: 0.25,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, energy: 0.22 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.x = Math.max(-1, Math.min(1, nx));
      pointer.y = Math.max(-1, Math.min(1, ny));
      pointer.energy = 0.9;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      pointer.energy = THREE.MathUtils.lerp(pointer.energy, 0.2, 0.03);

      if (!prefersReducedMotion) {
        rootGroup.rotation.y = THREE.MathUtils.lerp(
          rootGroup.rotation.y,
          -0.18 + pointer.x * 0.2 + Math.sin(t * 0.4) * 0.05,
          0.05
        );
        rootGroup.rotation.x = THREE.MathUtils.lerp(
          rootGroup.rotation.x,
          pointer.y * 0.14 + Math.cos(t * 0.35) * 0.035,
          0.05
        );
        rootGroup.position.y = Math.sin(t * 0.75) * 0.1;

        stringData.forEach((str) => {
          const posAttr = str.geo.attributes.position;
          for (let i = 0; i <= stringSegments; i++) {
            const norm = i / stringSegments;
            const envelope = Math.sin(norm * Math.PI);
            const wave =
              Math.sin(t * str.freq + str.phase + norm * 4.5) *
              0.018 *
              pointer.energy *
              envelope;
            posAttr.setX(i, str.xBase + wave);
          }
          posAttr.needsUpdate = true;
        });

        rings.forEach((ring, idx) => {
          const scale = 1 + Math.sin(t * 1.2 - idx * 0.6) * 0.02;
          ring.scale.set(scale, scale, 1);
        });

        particles.rotation.y = t * 0.03;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
