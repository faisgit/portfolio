"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.25, 6.2);

    // Lighting — warm editorial studio look
    const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0x227d89, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    keyLight.position.set(4.5, 5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x227d89, 1.8);
    rimLight.position.set(-5, -2.5, -3);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xe8784b, 3.2, 14);
    warmFill.position.set(2.4, -1.8, 3);
    scene.add(warmFill);

    // Root sculptural group
    const root = new THREE.Group();
    scene.add(root);

    // 1. Center sculpted icosahedron core
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8784b,
      roughness: 0.28,
      metalness: 0.16,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      flatShading: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    root.add(core);

    // 2. Crisp charcoal wireframe geodesic shell
    const cageGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x27272a,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    root.add(cage);

    // 3. Brushed deep teal orbital torus ring
    const ring1Geo = new THREE.TorusGeometry(1.92, 0.042, 24, 96);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x227d89,
      roughness: 0.3,
      metalness: 0.65,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.12;
    root.add(ring1);

    // 4. Thin warm brass orbital torus ring
    const ring2Geo = new THREE.TorusGeometry(2.26, 0.022, 16, 100);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xd9a45b,
      roughness: 0.25,
      metalness: 0.78,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    root.add(ring2);

    // 5. Orbiting satellite polyhedra
    const satGroup = new THREE.Group();
    root.add(satGroup);

    const satSpecs = [
      {
        geo: new THREE.OctahedronGeometry(0.28, 0),
        mat: new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          roughness: 0.12,
          metalness: 0.05,
          transmission: 0.65,
          thickness: 0.6,
          ior: 1.45,
        }),
        radius: 1.92,
        speed: 0.75,
        offset: 0,
        yAmp: 0.28,
      },
      {
        geo: new THREE.DodecahedronGeometry(0.22, 0),
        mat: new THREE.MeshStandardMaterial({
          color: 0x227d89,
          roughness: 0.26,
          metalness: 0.48,
        }),
        radius: 2.26,
        speed: -0.52,
        offset: Math.PI * 0.8,
        yAmp: 0.42,
      },
      {
        geo: new THREE.BoxGeometry(0.26, 0.26, 0.26),
        mat: new THREE.MeshStandardMaterial({
          color: 0x27272a,
          roughness: 0.35,
          metalness: 0.6,
        }),
        radius: 2.08,
        speed: 0.62,
        offset: Math.PI * 1.45,
        yAmp: -0.35,
      },
      {
        geo: new THREE.SphereGeometry(0.14, 24, 24),
        mat: new THREE.MeshStandardMaterial({
          color: 0xd9a45b,
          roughness: 0.22,
          metalness: 0.82,
        }),
        radius: 1.68,
        speed: -0.9,
        offset: Math.PI * 0.35,
        yAmp: 0.5,
      },
    ];

    const satellites = satSpecs.map((spec) => {
      const mesh = new THREE.Mesh(spec.geo, spec.mat);
      satGroup.add(mesh);
      return { mesh, ...spec };
    });

    // 6. Floating dust / spark particles
    const particleCount = 68;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.9 + Math.random() * 1.75;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0xb65332,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    root.add(particles);

    // Interactive drag + inertia + hover parallax
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let targetRotX = 0.18;
    let targetRotY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const canvas = renderer.domElement;
    canvas.style.cursor = "grab";

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.008;
      targetRotY += velY;
      targetRotX += velX;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      canvas.style.cursor = "grab";
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        if (!prefersReducedMotion) {
          targetRotY += 0.0032;
        }
        targetRotY += velY;
        targetRotX += velX;
        velX *= 0.94;
        velY *= 0.94;
      }

      root.rotation.y += (targetRotY - root.rotation.y) * 0.09;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.09;

      if (!prefersReducedMotion) {
        root.position.y = Math.sin(t * 0.9) * 0.14;
        core.rotation.y = t * 0.22;
        core.rotation.x = t * 0.14;
        cage.rotation.y = -t * 0.12;
        cage.rotation.z = t * 0.09;
        ring1.rotation.z = t * 0.2;
        ring2.rotation.y = -t * 0.18;
        particles.rotation.y = t * 0.04;

        satellites.forEach((s) => {
          const angle = t * s.speed + s.offset;
          s.mesh.position.x = Math.cos(angle) * s.radius;
          s.mesh.position.z = Math.sin(angle) * s.radius;
          s.mesh.position.y = Math.sin(angle * 1.4) * s.yAmp;
          s.mesh.rotation.x = t * 0.8;
          s.mesh.rotation.y = t * 0.6;
        });
      }

      camera.position.x += (pointerX * 0.45 - camera.position.x) * 0.05;
      camera.position.y += (-pointerY * 0.35 + 0.25 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satSpecs.forEach((s) => {
        s.geo.dispose();
        s.mat.dispose();
      });
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="relative flex h-[320px] w-full items-center justify-center rounded-[2rem] border border-zinc-900/10 bg-[#fffaf2]/70 backdrop-blur sm:h-[380px]">
        <div className="size-40 rounded-full bg-gradient-to-tr from-[#e8784b] via-[#d9a45b] to-[#227d89] opacity-80 blur-sm" />
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-[2rem] border border-zinc-900/10 bg-[#fffaf2]/55 shadow-sm backdrop-blur-sm">
      <div
        ref={containerRef}
        className="h-[310px] w-full touch-none sm:h-[370px] lg:h-[400px]"
        aria-label="Interactive 3D geometric sculpture. Drag to rotate."
      />
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-zinc-900/10 bg-[#fffaf2]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600 shadow-xs backdrop-blur">
        Drag to spin in 3D
      </div>
    </div>
  );
}
