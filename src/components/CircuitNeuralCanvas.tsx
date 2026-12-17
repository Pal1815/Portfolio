import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { detectSoftwareWebGL, isWebGLAvailable, readThemePalette } from '../utils/themeColors';

export type PageRoute = 'home' | 'about' | 'projects' | 'achievements' | 'resume';

interface CircuitNeuralCanvasProps {
  activePage: PageRoute;
}

interface TracePath {
  points: THREE.Vector3[];
  totalLen: number;
}

interface PulsePacket {
  traceIdx: number;
  t: number;
  speed: number;
  colorIdx: number;
}

const PAGE_CAMERA_TARGETS: Record<PageRoute, { x: number; y: number; z: number; lookY: number }> = {
  home: { x: 0, y: 5.5, z: 14.5, lookY: 0.4 },
  about: { x: -3.2, y: 6.2, z: 13.5, lookY: 0.2 },
  projects: { x: 3.4, y: 4.8, z: 12.8, lookY: 0.6 },
  achievements: { x: -2.2, y: 7.4, z: 14.0, lookY: 0.8 },
  resume: { x: 1.5, y: 8.0, z: 15.2, lookY: 0.0 },
};

const _pointer = new THREE.Vector2(0, 0);
const _dummy = new THREE.Object3D();
const _tempPos = new THREE.Vector3();

function buildCircuitTraces(isMobile: boolean): {
  lineGeo: THREE.BufferGeometry;
  paths: TracePath[];
} {
  const paths: TracePath[] = [];
  const vertices: number[] = [];

  const gridCount = isMobile ? 12 : 20;
  for (let i = 0; i < gridCount; i++) {
    const startX = -14 + (i % 5) * 6.5 + (Math.random() - 0.5) * 1.5;
    const startZ = -10 + Math.floor(i / 5) * 5.2;
    const seg1 = 2.2 + Math.random() * 2.5;
    const diag = (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 1.6);
    const seg2 = 2.5 + Math.random() * 3.5;

    const p0 = new THREE.Vector3(startX, 0, startZ);
    const p1 = new THREE.Vector3(startX + seg1, 0, startZ);
    const p2 = new THREE.Vector3(startX + seg1 + Math.abs(diag), 0, startZ + diag);
    const p3 = new THREE.Vector3(startX + seg1 + Math.abs(diag) + seg2, 0, startZ + diag);

    const pts = [p0, p1, p2, p3];
    let totalLen = 0;
    for (let k = 0; k < pts.length - 1; k++) {
      vertices.push(pts[k].x, pts[k].y, pts[k].z, pts[k + 1].x, pts[k + 1].y, pts[k + 1].z);
      totalLen += pts[k].distanceTo(pts[k + 1]);
    }
    paths.push({ points: pts, totalLen });
  }

  // Cross-bus vertical traces
  const vCount = isMobile ? 6 : 12;
  for (let i = 0; i < vCount; i++) {
    const x = -11 + i * 2.1;
    const z0 = -11 + (i % 2) * 2;
    const z1 = -2 + (i % 3) * 1.5;
    const x1 = x + (i % 2 === 0 ? 1.4 : -1.4);
    const z2 = 9;
    const pts = [
      new THREE.Vector3(x, 0, z0),
      new THREE.Vector3(x, 0, z1),
      new THREE.Vector3(x1, 0, z1 + 1.4),
      new THREE.Vector3(x1, 0, z2),
    ];
    let totalLen = 0;
    for (let k = 0; k < pts.length - 1; k++) {
      vertices.push(pts[k].x, pts[k].y, pts[k].z, pts[k + 1].x, pts[k + 1].y, pts[k + 1].z);
      totalLen += pts[k].distanceTo(pts[k + 1]);
    }
    paths.push({ points: pts, totalLen });
  }

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return { lineGeo, paths };
}

function sampleTracePoint(path: TracePath, t: number, out: THREE.Vector3) {
  let targetDist = t * path.totalLen;
  for (let i = 0; i < path.points.length - 1; i++) {
    const a = path.points[i];
    const b = path.points[i + 1];
    const d = a.distanceTo(b);
    if (targetDist <= d || i === path.points.length - 2) {
      const localT = d > 0 ? Math.min(1, Math.max(0, targetDist / d)) : 0;
      out.lerpVectors(a, b, localT);
      return;
    }
    targetDist -= d;
  }
}

export default function CircuitNeuralCanvas({ activePage }: CircuitNeuralCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef<PageRoute>(activePage);
  pageRef.current = activePage;

  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      setWebglReady(false);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const palette = readThemePalette();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color(palette.bg);
    scene.fog = new THREE.FogExp2(bgColor.getHex(), 0.036);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    const initTarget = PAGE_CAMERA_TARGETS[pageRef.current];
    camera.position.set(initTarget.x, initTarget.y, initTarget.z);
    camera.lookAt(0, initTarget.lookY, 0);

    // Midnight Silicon Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x070b14, 0.72);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xfff1e0, 1.85);
    keyLight.position.set(8, 12, 8);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(new THREE.Color(palette.secondary), 1.35);
    rimLight.position.set(-8, 6, -6);
    scene.add(rimLight);

    const primary = new THREE.Color(palette.primary);
    const secondary = new THREE.Color(palette.secondary);
    const accent = new THREE.Color(palette.accent);

    const disposables: Array<{ dispose: () => void }> = [];
    const rootGroup = new THREE.Group();
    rootGroup.rotation.x = 0.14;
    scene.add(rootGroup);

    // 1. PCB Circuit Trace Layer
    const circuitGroup = new THREE.Group();
    circuitGroup.position.y = -2.2;
    rootGroup.add(circuitGroup);

    const { lineGeo, paths } = buildCircuitTraces(isMobile);
    const traceMat = new THREE.LineBasicMaterial({
      color: secondary,
      transparent: true,
      opacity: 0.24,
    });
    const traceLines = new THREE.LineSegments(lineGeo, traceMat);
    circuitGroup.add(traceLines);
    disposables.push(lineGeo, traceMat);

    // 2. 3D IC / FPGA Silicon Packages on the PCB Plane
    const chipLocations: Array<[number, number, number]> = [
      [-6.2, 0, -2.5],
      [0.4, 0, 0.2],
      [6.5, 0, -1.8],
      [-3.5, 0, 4.2],
      [4.2, 0, 3.8],
    ];
    const chipBodyGeo = new THREE.BoxGeometry(1.5, 0.26, 1.5);
    const chipDieGeo = new THREE.BoxGeometry(0.85, 0.08, 0.85);
    const chipPinGeo = new THREE.BoxGeometry(0.1, 0.08, 0.24);
    const chipBodyMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.45,
      metalness: 0.45,
    });
    const chipDieMat = new THREE.MeshStandardMaterial({
      color: primary,
      roughness: 0.25,
      metalness: 0.82,
    });
    const chipPinMat = new THREE.MeshStandardMaterial({
      color: accent,
      roughness: 0.22,
      metalness: 0.9,
    });
    disposables.push(chipBodyGeo, chipDieGeo, chipPinGeo, chipBodyMat, chipDieMat, chipPinMat);

    chipLocations.forEach(([cx, cy, cz], idx) => {
      const chipGroup = new THREE.Group();
      chipGroup.position.set(cx, cy + 0.14, cz);
      chipGroup.rotation.y = idx * 0.4;
      const body = new THREE.Mesh(chipBodyGeo, chipBodyMat);
      const die = new THREE.Mesh(chipDieGeo, chipDieMat);
      die.position.y = 0.16;
      chipGroup.add(body, die);

      for (let p = -2; p <= 2; p++) {
        const pinA = new THREE.Mesh(chipPinGeo, chipPinMat);
        pinA.position.set(p * 0.28, -0.04, 0.84);
        const pinB = new THREE.Mesh(chipPinGeo, chipPinMat);
        pinB.position.set(p * 0.28, -0.04, -0.84);
        chipGroup.add(pinA, pinB);
      }
      circuitGroup.add(chipGroup);
    });

    // 3. Instanced Traveling Signal Pulses along Circuit Traces
    const pulseCount = isMobile ? 26 : 48;
    const pulseGeo = new THREE.BoxGeometry(0.16, 0.08, 0.16);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const pulseMesh = new THREE.InstancedMesh(pulseGeo, pulseMat, pulseCount);
    pulseMesh.frustumCulled = false;
    circuitGroup.add(pulseMesh);
    disposables.push(pulseGeo, pulseMat);

    const packets: PulsePacket[] = Array.from({ length: pulseCount }, (_, i) => ({
      traceIdx: i % paths.length,
      t: Math.random(),
      speed: 0.18 + Math.random() * 0.26,
      colorIdx: i % 3,
    }));

    packets.forEach((p, idx) => {
      const c = p.colorIdx === 0 ? primary : p.colorIdx === 1 ? secondary : accent;
      pulseMesh.setColorAt(idx, c);
    });
    if (pulseMesh.instanceColor) pulseMesh.instanceColor.needsUpdate = true;

    // 4. Floating 3D AI Neural Network Topology above the Circuit Plane
    const neuralGroup = new THREE.Group();
    neuralGroup.position.y = 1.6;
    rootGroup.add(neuralGroup);

    const layerSizes = isMobile ? [4, 5, 4] : [5, 7, 5, 3];
    const layerNodes: THREE.Vector3[][] = [];
    const allNodes: Array<{ pos: THREE.Vector3; phase: number; color: THREE.Color }> = [];

    layerSizes.forEach((count, lIdx) => {
      const x = (lIdx - (layerSizes.length - 1) / 2) * 4.4;
      const col: THREE.Vector3[] = [];
      for (let n = 0; n < count; n++) {
        const y = (n - (count - 1) / 2) * 1.45 + Math.sin(lIdx + n) * 0.35;
        const z = (Math.cos(lIdx * 1.7 + n * 1.3) - 0.5) * 3.2;
        const pos = new THREE.Vector3(x, y, z);
        col.push(pos);
        allNodes.push({
          pos,
          phase: lIdx * 0.8 + n * 0.6,
          color: (lIdx + n) % 2 === 0 ? primary : secondary,
        });
      }
      layerNodes.push(col);
    });

    // Synaptic Connections
    const synVertices: number[] = [];
    for (let l = 0; l < layerNodes.length - 1; l++) {
      const curr = layerNodes[l];
      const next = layerNodes[l + 1];
      curr.forEach((a, ai) => {
        next.forEach((b, bi) => {
          if ((ai + bi) % 2 === 0 || Math.abs(ai - bi) <= 1) {
            synVertices.push(a.x, a.y, a.z, b.x, b.y, b.z);
          }
        });
      });
    }
    const synGeo = new THREE.BufferGeometry();
    synGeo.setAttribute('position', new THREE.Float32BufferAttribute(synVertices, 3));
    const synMat = new THREE.LineBasicMaterial({
      color: primary,
      transparent: true,
      opacity: 0.16,
    });
    const synLines = new THREE.LineSegments(synGeo, synMat);
    neuralGroup.add(synLines);
    disposables.push(synGeo, synMat);

    // Neural Nodes InstancedMesh
    const nodeGeo = new THREE.OctahedronGeometry(0.19, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: secondary,
      emissiveIntensity: 0.48,
      roughness: 0.25,
      metalness: 0.7,
    });
    const nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, allNodes.length);
    allNodes.forEach((n, idx) => {
      nodeMesh.setColorAt(idx, n.color);
      _dummy.position.copy(n.pos);
      _dummy.scale.setScalar(1);
      _dummy.updateMatrix();
      nodeMesh.setMatrixAt(idx, _dummy.matrix);
    });
    if (nodeMesh.instanceColor) nodeMesh.instanceColor.needsUpdate = true;
    neuralGroup.add(nodeMesh);
    disposables.push(nodeGeo, nodeMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      _pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      _pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let lookYCurrent = initTarget.lookY;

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

    const updatePulses = (delta: number) => {
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        p.t += delta * p.speed;
        if (p.t > 1) {
          p.t -= 1;
          p.traceIdx = (p.traceIdx + 3) % paths.length;
        }
        sampleTracePoint(paths[p.traceIdx], p.t, _tempPos);
        _dummy.position.set(_tempPos.x, 0.04, _tempPos.z);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(1);
        _dummy.updateMatrix();
        pulseMesh.setMatrixAt(i, _dummy.matrix);
      }
      pulseMesh.instanceMatrix.needsUpdate = true;
    };

    if (prefersReducedMotion) {
      updatePulses(0.01);
      renderer.render(scene, camera);
    } else {
      const tick = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();

        updatePulses(delta);

        // Animate floating AI neural nodes
        for (let i = 0; i < allNodes.length; i++) {
          const n = allNodes[i];
          const bob = Math.sin(elapsed * 1.4 + n.phase) * 0.16;
          const pulseScale = 0.85 + Math.sin(elapsed * 2.3 + n.phase) * 0.25;
          _dummy.position.set(n.pos.x, n.pos.y + bob, n.pos.z);
          _dummy.rotation.set(elapsed * 0.5 + n.phase, elapsed * 0.7, 0);
          _dummy.scale.setScalar(pulseScale);
          _dummy.updateMatrix();
          nodeMesh.setMatrixAt(i, _dummy.matrix);
        }
        nodeMesh.instanceMatrix.needsUpdate = true;

        // Subtle pointer parallax on the entire circuit + neural rig
        rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, _pointer.x * 0.14, 3.2, delta);
        rootGroup.rotation.x = THREE.MathUtils.damp(
          rootGroup.rotation.x,
          0.14 - _pointer.y * 0.08,
          3.2,
          delta
        );

        // Smooth camera transitions across the 5 pages
        const camGoal = PAGE_CAMERA_TARGETS[pageRef.current];
        camera.position.x = THREE.MathUtils.damp(camera.position.x, camGoal.x, 3.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, camGoal.y, 3.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, camGoal.z, 3.5, delta);
        lookYCurrent = THREE.MathUtils.damp(lookYCurrent, camGoal.lookY, 3.5, delta);
        camera.lookAt(0, lookYCurrent, 0);

        renderer.render(scene, camera);

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglReady) {
    /* Clean static/SVG circuit schematic fallback when WebGL is unavailable */
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 opacity-35 overflow-hidden"
      >
        <svg className="w-full h-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke="var(--color-secondary)" strokeWidth="1.5" opacity="0.45">
            <path d="M0 180 H320 L380 240 H780 L840 180 H1440" />
            <path d="M0 460 H260 L320 400 H920 L980 460 H1440" />
            <path d="M0 720 H440 L500 660 H1080 L1140 720 H1440" />
          </g>
          <g fill="var(--color-primary)" opacity="0.7">
            <circle cx="380" cy="240" r="4" />
            <circle cx="840" cy="180" r="4" />
            <circle cx="320" cy="400" r="4" />
            <circle cx="980" cy="460" r="4" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-85"
    />
  );
}
