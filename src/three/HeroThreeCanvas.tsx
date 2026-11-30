import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function buildSculptureOrb(
  primaryHex: number,
  ringHex: number,
  accentHex: number,
  radius: number
): THREE.Group {
  const group = new THREE.Group();

  // 1. Primary core sphere with satin ceramic sheen
  const coreGeo = new THREE.IcosahedronGeometry(radius, 3);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: primaryHex,
    roughness: 0.22,
    metalness: 0.12,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // 2. Sculpted metallic orbital ring
  const ringGeo = new THREE.TorusGeometry(radius * 1.48, radius * 0.085, 20, 64);
  const ringMat = new THREE.MeshPhysicalMaterial({
    color: ringHex,
    roughness: 0.18,
    metalness: 0.78,
    clearcoat: 0.6,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.34;
  ring.rotation.y = Math.PI * 0.18;
  group.add(ring);

  // 3. Secondary fine accent halo
  const haloGeo = new THREE.TorusGeometry(radius * 1.76, radius * 0.032, 12, 56);
  const haloMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    roughness: 0.45,
    metalness: 0.3,
  });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.rotation.x = -Math.PI * 0.26;
  halo.rotation.z = Math.PI * 0.22;
  group.add(halo);

  // 4. Orbiting accent bead
  const beadGeo = new THREE.OctahedronGeometry(radius * 0.24, 0);
  const beadMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.15,
    metalness: 0.82,
  });
  const bead = new THREE.Mesh(beadGeo, beadMat);
  bead.position.set(radius * 1.48, 0.12, 0.1);
  group.add(bead);

  group.userData = { ring, halo, bead };
  return group;
}

function buildCrystalPrism(primaryHex: number, trimHex: number, scale: number): THREE.Group {
  const group = new THREE.Group();

  const prismGeo = new THREE.OctahedronGeometry(0.68 * scale, 0);
  const prismMat = new THREE.MeshPhysicalMaterial({
    color: primaryHex,
    roughness: 0.16,
    metalness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const prism = new THREE.Mesh(prismGeo, prismMat);
  prism.scale.set(0.86, 1.32, 0.86);
  group.add(prism);

  const collarGeo = new THREE.TorusGeometry(0.62 * scale, 0.045 * scale, 16, 48);
  const collarMat = new THREE.MeshStandardMaterial({
    color: trimHex,
    roughness: 0.2,
    metalness: 0.85,
  });
  const collar = new THREE.Mesh(collarGeo, collarMat);
  collar.rotation.x = Math.PI / 2;
  group.add(collar);

  const capGeo = new THREE.CylinderGeometry(0.08 * scale, 0.22 * scale, 0.24 * scale, 12);
  const capTop = new THREE.Mesh(capGeo, collarMat);
  capTop.position.y = 0.84 * scale;
  group.add(capTop);

  const capBottom = new THREE.Mesh(capGeo, collarMat);
  capBottom.rotation.z = Math.PI;
  capBottom.position.y = -0.84 * scale;
  group.add(capBottom);

  group.userData = { collar };
  return group;
}

export function HeroThreeCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported) {
      setWebglFallback(true);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    let envTex: THREE.Texture | null = null;
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmremGenerator.dispose();
    } catch {
      envTex = null;
    }

    const camera = new THREE.PerspectiveCamera(42, width / Math.max(height, 1), 0.1, 100);
    camera.position.set(0, 0.2, 10.5);

    // Cinematic dark studio 3-point lighting with dramatic crimson rim contrast
    const hemiLight = new THREE.HemisphereLight(0x2a2f45, 0x090a10, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1f2, 1.15);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe50914, 1.9);
    rimLight.position.set(-7, -2, 5);
    scene.add(rimLight);

    const crimsonFill = new THREE.PointLight(0xe50914, 2.2, 26);
    crimsonFill.position.set(3.8, -1.5, 4);
    scene.add(crimsonFill);

    // Sleek cinema 3D orbital architecture behind the right portrait — leaving headline & episode row 100% crisp
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const sculptures: {
      obj: THREE.Group;
      basePos: THREE.Vector3;
      phase: number;
      speed: number;
      amp: number;
    }[] = [];

    // Subtle crimson prism hovering far top-right behind portrait
    const prismRuby = buildCrystalPrism(0x991b1b, 0xe50914, 0.42);
    prismRuby.position.set(6.4, 2.75, -3.6);
    worldGroup.add(prismRuby);
    sculptures.push({
      obj: prismRuby,
      basePos: prismRuby.position.clone(),
      phase: 1.4,
      speed: 0.65,
      amp: 0.22,
    });

    // Large sweeping crimson orbital halo framing the right-side portrait zone in 3D space
    const sweepRingGeo = new THREE.TorusGeometry(2.85, 0.028, 18, 96);
    const sweepRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xe50914,
      roughness: 0.24,
      metalness: 0.72,
      transparent: true,
      opacity: 0.34,
    });
    const sweepRing = new THREE.Mesh(sweepRingGeo, sweepRingMat);
    sweepRing.position.set(2.95, 0.45, -3.6);
    sweepRing.rotation.x = 0.45;
    sweepRing.rotation.y = -0.35;
    worldGroup.add(sweepRing);

    const sweepRingOuterGeo = new THREE.TorusGeometry(3.45, 0.016, 16, 96);
    const sweepRingOuterMat = new THREE.MeshStandardMaterial({
      color: 0x6b7280,
      roughness: 0.32,
      metalness: 0.7,
      transparent: true,
      opacity: 0.2,
    });
    const sweepRingOuter = new THREE.Mesh(sweepRingOuterGeo, sweepRingOuterMat);
    sweepRingOuter.position.set(2.95, 0.45, -4.0);
    sweepRingOuter.rotation.x = -0.3;
    sweepRingOuter.rotation.y = 0.55;
    worldGroup.add(sweepRingOuter);

    // Subtle distant ember dust instanced particles (never competing with foreground copy)
    const particleCount = 34;
    const particleGeo = new THREE.IcosahedronGeometry(0.032, 1);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.35,
      transparent: true,
      opacity: 0.55,
    });
    const particleMesh = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particleMesh.frustumCulled = false;

    const palette = [
      new THREE.Color(0xe50914),
      new THREE.Color(0xb81d24),
      new THREE.Color(0x9ca3af),
      new THREE.Color(0x4b5563),
    ];

    const dummy = new THREE.Object3D();
    const particleSeeds: { x: number; y: number; z: number; scale: number; phase: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + (i % 7) * 0.37;
      const radius = 4.4 + (i % 6) * 0.55;
      const x = 1.6 + Math.cos(angle) * radius * 1.1;
      const y = Math.sin(angle) * (radius * 0.55) + ((i % 5) - 2) * 0.28;
      const z = -3.8 - (i % 5) * 0.85;
      const scale = 0.5 + (i % 4) * 0.16;
      particleSeeds.push({ x, y, z, scale, phase: i * 0.51 });
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      particleMesh.setMatrixAt(i, dummy.matrix);
      particleMesh.setColorAt(i, palette[i % palette.length]);
    }
    particleMesh.instanceMatrix.needsUpdate = true;
    if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;
    particleMesh.computeBoundingSphere();
    worldGroup.add(particleMesh);

    // Pointer tracking
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.y = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !reducedMotion && !frameActive) {
          scheduleNext();
        }
      },
      { rootMargin: '180px 0px' }
    );
    observer.observe(container);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      const isNarrow = camera.aspect < 0.85;
      camera.fov = isNarrow ? 54 : 42;
      // On narrow mobile screens, shift 3D accents down toward the portrait area so top headline copy stays crystal clear
      worldGroup.position.set(isNarrow ? 0 : 0, isNarrow ? -2.9 : 0, isNarrow ? -2.2 : 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.render(scene, camera);
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    let disposed = false;
    let frameId = 0;
    let frameActive = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function renderStep(now: number) {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      elapsed += dt;

      // Damped mouse-responsive camera parallax
      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.65, 3.2, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.2 + pointer.y * 0.42, 3.2, dt);
      camera.lookAt(0, 0, 0);

      for (const item of sculptures) {
        item.obj.position.y = item.basePos.y + Math.sin(elapsed * item.speed + item.phase) * item.amp;
        item.obj.rotation.y += dt * 0.34;
        item.obj.rotation.x = Math.sin(elapsed * 0.55 + item.phase) * 0.24;
        const ring = item.obj.userData.ring as THREE.Mesh | undefined;
        if (ring) ring.rotation.z += dt * 0.48;
      }

      sweepRing.rotation.z = elapsed * 0.16;
      sweepRingOuter.rotation.z = -elapsed * 0.12;

      for (let i = 0; i < particleCount; i++) {
        const seed = particleSeeds[i];
        dummy.position.set(
          seed.x + Math.sin(elapsed * 0.42 + seed.phase) * 0.22,
          seed.y + Math.cos(elapsed * 0.5 + seed.phase) * 0.24,
          seed.z
        );
        dummy.rotation.set(elapsed * 0.5 + seed.phase, elapsed * 0.4, 0);
        dummy.scale.setScalar(seed.scale);
        dummy.updateMatrix();
        particleMesh.setMatrixAt(i, dummy.matrix);
      }
      particleMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (!isVisible || reducedMotion) {
        frameActive = false;
        return;
      }

      if (isSoftwareGl) {
        afterDraw(() => renderStep(performance.now()));
      } else {
        frameId = requestAnimationFrame(renderStep);
      }
    }

    function scheduleNext() {
      if (disposed || frameActive) return;
      frameActive = true;
      lastTime = performance.now();
      frameId = requestAnimationFrame(renderStep);
    }

    // Initial paint immediately
    renderer.render(scene, camera);
    if (!reducedMotion) {
      scheduleNext();
    }

    return () => {
      disposed = true;
      frameActive = false;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', handleResize);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      envTex?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFallback) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
        data-testid="hero-3d-fallback"
      >
        <div className="anim-orb-a absolute -left-16 top-20 h-72 w-72 rounded-full bg-[#E50914]/15 blur-3xl" />
        <div className="anim-orb-b absolute right-10 top-16 h-80 w-80 rounded-full bg-[#B81D24]/25 blur-3xl" />
        <div className="anim-orb-a absolute bottom-12 right-1/3 h-64 w-64 rounded-full bg-[#E50914]/15 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
      data-testid="hero-three-canvas"
    />
  );
}
