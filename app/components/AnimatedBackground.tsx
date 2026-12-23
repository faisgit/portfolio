"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function AnimatedBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.z = 12;

    const group = new THREE.Group();
    scene.add(group);

    // Subtle wireframe floating polyhedra in deep background
    const shapes: {
      mesh: THREE.Mesh;
      speedX: number;
      speedY: number;
      baseY: number;
    }[] = [];

    const geoPool = [
      new THREE.IcosahedronGeometry(1.4, 0),
      new THREE.OctahedronGeometry(1.0, 0),
      new THREE.TorusGeometry(1.1, 0.03, 12, 48),
      new THREE.TetrahedronGeometry(1.1, 0),
    ];

    const matTerracotta = new THREE.MeshBasicMaterial({
      color: 0xe8784b,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const matTeal = new THREE.MeshBasicMaterial({
      color: 0x227d89,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
    });

    const placements = [
      { x: -7.8, y: 3.4, z: -4, geo: 0, teal: true, scale: 1.1 },
      { x: 8.2, y: -2.2, z: -6, geo: 2, teal: false, scale: 1.5 },
      { x: -6.4, y: -5.4, z: -3, geo: 1, teal: false, scale: 0.85 },
      { x: 7.4, y: 4.5, z: -7, geo: 3, teal: true, scale: 1.25 },
      { x: 0.5, y: -8.5, z: -5, geo: 0, teal: true, scale: 1.3 },
    ];

    placements.forEach((p, idx) => {
      const mesh = new THREE.Mesh(geoPool[p.geo], p.teal ? matTeal : matTerracotta);
      mesh.position.set(p.x, p.y, p.z);
      mesh.scale.setScalar(p.scale);
      group.add(mesh);
      shapes.push({
        mesh,
        speedX: (idx % 2 === 0 ? 1 : -1) * 0.0018,
        speedY: 0.0022 + idx * 0.0004,
        baseY: p.y,
      });
    });

    // Subtle ambient particles
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = -Math.random() * 14;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x3f3f46,
      size: 0.06,
      transparent: true,
      opacity: 0.22,
    });
    const points = new THREE.Points(pGeo, pMat);
    group.add(points);

    let scrollY = window.scrollY;
    let mouseX = 0;
    let mouseY = 0;

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const scrollOffset = scrollY * 0.0045;
      group.position.y += (scrollOffset - group.position.y) * 0.06;

      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.35 - camera.position.y) * 0.04;

      if (!prefersReducedMotion) {
        shapes.forEach((s, i) => {
          s.mesh.rotation.x += s.speedX;
          s.mesh.rotation.y += s.speedY;
          s.mesh.position.y = s.baseY + Math.sin(t * 0.45 + i) * 0.35;
        });
        points.rotation.y = t * 0.012;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);

      geoPool.forEach((g) => g.dispose());
      matTerracotta.dispose();
      matTeal.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#f7f3ed]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(39,39,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(39,39,42,0.04)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_12%,rgba(231,122,80,0.18),transparent_30%),radial-gradient(circle_at_78%_10%,rgba(34,125,137,0.15),transparent_28%),linear-gradient(to_bottom,rgba(247,243,237,0.65),rgba(247,243,237,0.92)_68%)]" />
      <div ref={mountRef} className="pointer-events-none absolute inset-0" />
    </div>
  );
}
