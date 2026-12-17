import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createGyroWorld,
  GYRO_ROUTES,
  type GyroRouteId,
} from '../three/createGyroWorld';
import { soundFx } from '../utils/soundFx';
import { detectSoftwareWebGL, isWebGLAvailable, readThemePalette } from '../utils/themeColors';

export interface RouteCommand {
  targetRoute: GyroRouteId;
  openOnLock: boolean;
}

interface GyroWorld3DProps {
  highQuality: boolean;
  lockedRoute: GyroRouteId | null;
  hoveredRoute: GyroRouteId | null;
  routeCommandRef: React.MutableRefObject<RouteCommand | null>;
  onRevealStageChange: (revealedCount: number) => void;
  onHoverRouteChange: (id: GyroRouteId | null) => void;
  onLockRoute: (id: GyroRouteId | null) => void;
  onOpenRoute: (id: GyroRouteId) => void;
  onWebGLUnavailable: () => void;
}

const _raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();
const _tempPos = new THREE.Vector3();

export default function GyroWorld3D({
  highQuality,
  lockedRoute,
  hoveredRoute,
  routeCommandRef,
  onRevealStageChange,
  onHoverRouteChange,
  onLockRoute,
  onOpenRoute,
  onWebGLUnavailable,
}: GyroWorld3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const lockedRef = useRef<GyroRouteId | null>(lockedRoute);
  lockedRef.current = lockedRoute;
  const hoveredRef = useRef<GyroRouteId | null>(hoveredRoute);
  hoveredRef.current = hoveredRoute;

  const callbacksRef = useRef({
    onRevealStageChange,
    onHoverRouteChange,
    onLockRoute,
    onOpenRoute,
    onWebGLUnavailable,
  });
  callbacksRef.current = {
    onRevealStageChange,
    onHoverRouteChange,
    onLockRoute,
    onOpenRoute,
    onWebGLUnavailable,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      callbacksRef.current.onWebGLUnavailable();
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const palette = readThemePalette();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: highQuality && !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      callbacksRef.current.onWebGLUnavailable();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, highQuality ? 2 : 1.25)
    );
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D Neural-Silicon Gyroscope Portfolio for Pal Dhruv.'
    );
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(palette.bg);
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2(bgColor.getHex(), 0.022);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.2,
      100
    );
    camera.position.set(0, 0.4, 10.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI / 3.2;
    controls.maxPolarAngle = Math.PI / 1.65;
    controls.target.set(0, 0, 0);

    // Studio Lighting Rig
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x070b14, 0.75);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff1e0, 2.2);
    key.position.set(10, 12, 10);
    scene.add(key);
    const rim = new THREE.DirectionalLight(new THREE.Color(palette.secondary), 1.6);
    rim.position.set(-10, -4, -8);
    scene.add(rim);

    const world = createGyroWorld(palette);
    scene.add(world.stageGroup);

    // Responsive stage placement: keep engine clearly right of text on desktop so name is 100% unobstructed
    const updateEngineLayout = () => {
      const isDesktop = window.innerWidth >= 1024;
      const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
      if (isDesktop) {
        world.engineGroup.position.set(3.45, 0.05, 0);
        world.engineGroup.scale.setScalar(0.95);
      } else if (isTablet) {
        world.engineGroup.position.set(2.1, 0.2, -1.6);
        world.engineGroup.scale.setScalar(0.76);
      } else {
        world.engineGroup.position.set(0.7, 1.45, -3.4);
        world.engineGroup.scale.setScalar(0.62);
      }
    };
    updateEngineLayout();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Choreographed 3-Act Intro Timeline:
    // Act 1 (0.0 -> 1.3s): 3D Gyroscope Engine unfolds dramatically from core
    // Act 2 (1.0 -> 2.1s): Crisp Display Name & Headline appear cleanly in negative space
    // Act 3 (1.9 -> 4.0s): Curved 3D optical conduits draw outward & 4 orbiting prisms reveal one by one
    let introElapsed = prefersReducedMotion ? 5.0 : 0;
    const INTRO_COMPLETE = 4.1;
    let lastNotifiedStage = prefersReducedMotion ? 4 : 0;
    if (prefersReducedMotion) {
      GYRO_ROUTES.forEach((r) => world.revealRoute(r.id, 1));
      callbacksRef.current.onRevealStageChange(4);
    }

    type CarrierState =
      | { mode: 'idle' }
      | { mode: 'routing'; toRoute: GyroRouteId; progress: number; openOnLock: boolean }
      | { mode: 'locked'; routeId: GyroRouteId };

    let carrier: CarrierState = { mode: 'idle' };
    let openDelayTimer: number | null = null;
    const pointerParallax = { x: 0, y: 0 };

    const startRoutingTo = (routeId: GyroRouteId, openOnLock: boolean) => {
      if (introElapsed < INTRO_COMPLETE) {
        introElapsed = INTRO_COMPLETE;
        GYRO_ROUTES.forEach((r) => world.revealRoute(r.id, 1));
        if (lastNotifiedStage < 4) {
          lastNotifiedStage = 4;
          callbacksRef.current.onRevealStageChange(4);
        }
      }

      if (openDelayTimer !== null) {
        window.clearTimeout(openDelayTimer);
        openDelayTimer = null;
      }

      if (carrier.mode === 'locked' && carrier.routeId === routeId) {
        if (openOnLock) {
          soundFx.playSelect();
          callbacksRef.current.onOpenRoute(routeId);
        }
        return;
      }

      soundFx.playSelect();
      callbacksRef.current.onLockRoute(null);
      world.lockOrb.visible = true;
      carrier = { mode: 'routing', toRoute: routeId, progress: 0, openOnLock };
    };

    const resetToCore = () => {
      if (openDelayTimer !== null) {
        window.clearTimeout(openDelayTimer);
        openDelayTimer = null;
      }
      carrier = { mode: 'idle' };
      world.lockOrb.visible = false;
      callbacksRef.current.onLockRoute(null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.code) {
        case 'Digit1':
          startRoutingTo('about', false);
          break;
        case 'Digit2':
          startRoutingTo('projects', false);
          break;
        case 'Digit3':
          startRoutingTo('achievements', false);
          break;
        case 'Digit4':
          startRoutingTo('resume', false);
          break;
        case 'Escape':
          resetToCore();
          break;
        case 'Enter':
        case 'Space':
          if (carrier.mode === 'locked') {
            e.preventDefault();
            soundFx.playSelect();
            callbacksRef.current.onOpenRoute(carrier.routeId);
          }
          break;
      }
    };

    let downPos = { x: 0, y: 0 };
    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      _ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
      _ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerParallax.x = _ndc.x;
      pointerParallax.y = _ndc.y;

      _raycaster.setFromCamera(_ndc, camera);
      const hits = _raycaster.intersectObjects(world.clickTargets, false);
      const hitId = hits.length > 0 ? (hits[0].object.userData.routeId as GyroRouteId) : null;
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
      if (hitId !== hoveredRef.current) {
        if (hitId) soundFx.playHover();
        callbacksRef.current.onHoverRouteChange(hitId);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (moved > 6) return;
      _ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
      _ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      _raycaster.setFromCamera(_ndc, camera);
      const hits = _raycaster.intersectObjects(world.clickTargets, false);
      if (hits.length > 0) {
        const routeId = hits[0].object.userData.routeId as GyroRouteId | undefined;
        if (routeId) startRoutingTo(routeId, true);
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateEngineLayout();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      callbacksRef.current.onWebGLUnavailable();
    };

    window.addEventListener('keydown', onKeyDown);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 85);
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
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (routeCommandRef.current) {
        const cmd = routeCommandRef.current;
        routeCommandRef.current = null;
        startRoutingTo(cmd.targetRoute, cmd.openOnLock);
      }

      // 1. 3-Act Opening Reveal
      if (introElapsed < INTRO_COMPLETE) {
        introElapsed = Math.min(INTRO_COMPLETE, introElapsed + delta);

        // Act 1: Gyroscope unfolds cleanly (0.0 -> 1.25s)
        const act1 = Math.min(1, introElapsed / 1.25);
        const e1 = 1 - Math.pow(1 - act1, 3);
        const targetBaseScale =
          window.innerWidth >= 1024 ? 0.95 : window.innerWidth >= 640 ? 0.76 : 0.62;
        world.engineGroup.scale.setScalar(Math.max(0.01, targetBaseScale * e1));

        // Act 3: Slowly draw curved optical conduits & pop in the 4 orbiting route prisms
        let revealed = 0;
        GYRO_ROUTES.forEach((r, idx) => {
          const rStart = 1.9 + idx * 0.45;
          const rProg = Math.max(0, Math.min(1, (introElapsed - rStart) / 0.85));
          world.revealRoute(r.id, rProg);
          if (rProg > 0.35) revealed += 1;
        });

        if (revealed !== lastNotifiedStage) {
          lastNotifiedStage = revealed;
          callbacksRef.current.onRevealStageChange(revealed);
        }
      }

      // 2. Smooth Conduit Routing & Stop-and-Lock
      let isLocked = false;
      if (carrier.mode === 'routing') {
        const { toRoute, openOnLock } = carrier;
        carrier.progress = Math.min(1, carrier.progress + delta * 1.9);
        const ease = 1 - Math.pow(1 - carrier.progress, 2.2);
        world.getCurvePoint(toRoute, ease, _tempPos);
        world.lockOrb.position.copy(_tempPos);
        world.lockOrb.scale.setScalar(1.15);

        if (carrier.progress >= 1) {
          carrier = { mode: 'locked', routeId: toRoute };
          callbacksRef.current.onLockRoute(toRoute);
          if (openOnLock) {
            openDelayTimer = window.setTimeout(() => {
              callbacksRef.current.onOpenRoute(toRoute);
            }, 340);
          }
        }
      } else if (carrier.mode === 'locked') {
        isLocked = true;
        const lockedId = carrier.routeId;
        world.getCurvePoint(lockedId, 1, _tempPos);
        world.lockOrb.position.copy(_tempPos);
        world.lockOrb.scale.setScalar(1.4);
      }

      // 3. Animations & Subtle Parallax Tilt toward hovered/locked node
      const activeRoute =
        hoveredRef.current ||
        (carrier.mode === 'routing'
          ? carrier.toRoute
          : carrier.mode === 'locked'
          ? carrier.routeId
          : null);

      if (!prefersReducedMotion) {
        world.updateAnimations(elapsed, delta, activeRoute, isLocked);
        const targetRotY = pointerParallax.x * 0.14;
        const targetRotX = -pointerParallax.y * 0.1;
        world.engineGroup.rotation.y = THREE.MathUtils.damp(
          world.engineGroup.rotation.y,
          targetRotY,
          3.5,
          delta
        );
        world.engineGroup.rotation.x = THREE.MathUtils.damp(
          world.engineGroup.rotation.x,
          targetRotX,
          3.5,
          delta
        );
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      if (openDelayTimer !== null) window.clearTimeout(openDelayTimer);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('keydown', onKeyDown);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      envTarget.dispose();
      world.disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [highQuality, routeCommandRef]);

  return <div ref={mountRef} className="fixed inset-0 w-full h-full z-0 select-none" />;
}
