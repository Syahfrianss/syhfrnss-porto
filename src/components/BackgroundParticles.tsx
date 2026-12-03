import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface BackgroundParticlesProps {
  theme: 'dark' | 'light';
}

function createParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(192, 132, 252, 0.85)');
    grad.addColorStop(0.7, 'rgba(124, 58, 237, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function BackgroundParticles({ theme }: BackgroundParticlesProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRefs = useRef<{
    scene?: THREE.Scene;
    particleMat?: THREE.PointsMaterial;
    outerRingMat?: THREE.MeshBasicMaterial;
    innerRingMat?: THREE.MeshBasicMaterial;
    cageMat?: THREE.MeshBasicMaterial;
    coreMat?: THREE.MeshStandardMaterial;
  }>({});

  useEffect(() => {
    const refs = themeRefs.current;
    const isDark = theme === 'dark';

    if (refs.scene) {
      refs.scene.fog = new THREE.FogExp2(isDark ? 0x06040c : 0xf6f3fc, isDark ? 0.045 : 0.03);
    }
    if (refs.particleMat) {
      refs.particleMat.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
      refs.particleMat.opacity = isDark ? 0.72 : 0.42;
      refs.particleMat.needsUpdate = true;
    }
    if (refs.outerRingMat) {
      refs.outerRingMat.color.setHex(isDark ? 0xa855f7 : 0x7c3aed);
      refs.outerRingMat.opacity = isDark ? 0.28 : 0.16;
    }
    if (refs.innerRingMat) {
      refs.innerRingMat.color.setHex(isDark ? 0xc084fc : 0x6d28d9);
      refs.innerRingMat.opacity = isDark ? 0.18 : 0.12;
    }
    if (refs.cageMat) {
      refs.cageMat.color.setHex(isDark ? 0xe9d5ff : 0x6d28d9);
      refs.cageMat.opacity = isDark ? 0.32 : 0.22;
    }
    if (refs.coreMat) {
      refs.coreMat.emissiveIntensity = isDark ? 0.9 : 0.45;
    }
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const initialDark = theme === 'dark';

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(initialDark ? 0x06040c : 0xf6f3fc, initialDark ? 0.045 : 0.03);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 9);

    const hemiLight = new THREE.HemisphereLight(0xc084fc, 0x0d081c, 0.85);
    scene.add(hemiLight);

    const violetLight = new THREE.PointLight(0xa855f7, 4.5, 22);
    violetLight.position.set(-4, 3, 4);
    scene.add(violetLight);

    const indigoLight = new THREE.PointLight(0x7c3aed, 3.5, 22);
    indigoLight.position.set(4, -2, 3);
    scene.add(indigoLight);

    // 1. Starfield / Light Orbs Particle Cloud
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xc084fc),
      new THREE.Color(0xa855f7),
      new THREE.Color(0x7c3aed),
      new THREE.Color(0x94a3b8),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTex = createParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: initialDark ? 0.72 : 0.42,
      depthWrite: false,
      blending: initialDark ? THREE.AdditiveBlending : THREE.NormalBlending,
    });

    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    // 2. Luxury Halo Assembly behind Hero Focus
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 0.25, -2.2);
    scene.add(haloGroup);

    const outerRingGeo = new THREE.TorusGeometry(2.85, 0.014, 16, 120);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: initialDark ? 0xa855f7 : 0x7c3aed,
      transparent: true,
      opacity: initialDark ? 0.28 : 0.16,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = 0.35;
    haloGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(2.2, 0.009, 16, 100);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: initialDark ? 0xc084fc : 0x6d28d9,
      transparent: true,
      opacity: initialDark ? 0.18 : 0.12,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = -0.45;
    innerRing.rotation.y = 0.28;
    haloGroup.add(innerRing);

    // 3. Composite Floating Crystal Orb Accent
    const orbGroup = new THREE.Group();
    orbGroup.position.set(3.4, -1.4, -0.8);
    scene.add(orbGroup);

    const coreGeo = new THREE.IcosahedronGeometry(0.32, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x7c3aed,
      emissiveIntensity: initialDark ? 0.9 : 0.45,
      roughness: 0.2,
      metalness: 0.65,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    orbGroup.add(coreMesh);

    const cageGeo = new THREE.IcosahedronGeometry(0.46, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: initialDark ? 0xe9d5ff : 0x6d28d9,
      wireframe: true,
      transparent: true,
      opacity: initialDark ? 0.32 : 0.22,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    orbGroup.add(cageMesh);

    themeRefs.current = {
      scene,
      particleMat,
      outerRingMat,
      innerRingMat,
      cageMat,
      coreMat,
    };

    const pointer = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    let scrollRatio = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      pointer.y = -((e.clientY / (window.innerHeight || 1)) * 2 - 1);
    };

    const onScroll = () => {
      const maxH = Math.max(window.innerHeight, 1);
      scrollRatio = Math.min(window.scrollY / maxH, 1.5);
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        smooth.x = THREE.MathUtils.damp(smooth.x, pointer.x, 4.5, delta);
        smooth.y = THREE.MathUtils.damp(smooth.y, pointer.y, 4.5, delta);

        particleCloud.rotation.y = elapsed * 0.025 + smooth.x * 0.1;
        particleCloud.rotation.x = smooth.y * 0.06 - scrollRatio * 0.12;

        haloGroup.rotation.z = elapsed * 0.08;
        haloGroup.rotation.y = smooth.x * 0.18;
        haloGroup.rotation.x = smooth.y * 0.14;
        haloGroup.position.y = 0.25 - scrollRatio * 1.1;

        const haloScale = Math.max(0.75, 1 - scrollRatio * 0.18);
        haloGroup.scale.setScalar(haloScale);

        orbGroup.position.x = 3.4 + Math.sin(elapsed * 0.65) * 0.25 + smooth.x * 0.35;
        orbGroup.position.y = -1.4 + Math.cos(elapsed * 0.85) * 0.22 + smooth.y * 0.25 - scrollRatio * 0.8;
        coreMesh.rotation.y += delta * 0.55;
        coreMesh.rotation.x += delta * 0.3;
        cageMesh.rotation.y -= delta * 0.35;
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }
    };

    tick();

    return () => {
      disposed = true;
      themeRefs.current = {};
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      particleGeo.dispose();
      particleMat.dispose();
      particleTex.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
