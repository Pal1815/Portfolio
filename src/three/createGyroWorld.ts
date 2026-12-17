import * as THREE from 'three';
import type { PageRoute } from '../components/CircuitNeuralCanvas';
import type { ThemePalette } from '../utils/themeColors';

export type GyroRouteId = Exclude<PageRoute, 'home'>;

export interface GyroRouteSpec {
  id: GyroRouteId;
  indexLabel: string;
  label: string;
  subtitle: string;
  offset: [number, number, number];
  ctrlOffset: [number, number, number];
  kind: 'primary' | 'secondary' | 'accent';
}

export const GYRO_ROUTES: GyroRouteSpec[] = [
  {
    id: 'about',
    indexLabel: '01',
    label: 'About Me',
    subtitle: 'Professional Profile · Technical Expertise · Education',
    offset: [-2.35, 2.2, 1.75],
    ctrlOffset: [-1.1, 2.0, 0.7],
    kind: 'primary',
  },
  {
    id: 'projects',
    indexLabel: '02',
    label: 'Featured Projects',
    subtitle: 'AI/ML · Software Development · FPGA · Embedded Systems',
    offset: [3.2, 2.0, 0.9],
    ctrlOffset: [2.1, 1.8, 0.2],
    kind: 'secondary',
  },
  {
    id: 'achievements',
    indexLabel: '03',
    label: 'Achievements & Recognition',
    subtitle: 'SIH 2025 Finalist · 450+ DSA Problems · District Chess Winner',
    offset: [2.95, -1.95, 1.6],
    ctrlOffset: [1.95, -1.6, 0.7],
    kind: 'accent',
  },
  {
    id: 'resume',
    indexLabel: '04',
    label: 'View My Resume',
    subtitle: 'Education · Skills · Projects · Downloadable PDF',
    offset: [-2.1, -2.0, 1.9],
    ctrlOffset: [-1.0, -1.65, 0.9],
    kind: 'secondary',
  },
];

export interface GyroWorldResult {
  stageGroup: THREE.Group;
  engineGroup: THREE.Group;
  clickTargets: THREE.Object3D[];
  lockOrb: THREE.Mesh;
  getCurvePoint: (id: GyroRouteId, t: number, out: THREE.Vector3) => void;
  getPrismWorldPos: (id: GyroRouteId, out: THREE.Vector3) => void;
  revealRoute: (id: GyroRouteId, t: number) => void;
  updateAnimations: (
    elapsed: number,
    delta: number,
    highlightedRoute: GyroRouteId | null,
    isLocked: boolean
  ) => void;
  disposables: Array<{ dispose: () => void }>;
}

export function createGyroWorld(palette: ThemePalette): GyroWorldResult {
  const stageGroup = new THREE.Group();
  const engineGroup = new THREE.Group();
  stageGroup.add(engineGroup);

  const clickTargets: THREE.Object3D[] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const primary = new THREE.Color(palette.primary);
  const secondary = new THREE.Color(palette.secondary);
  const accent = new THREE.Color(palette.accent);

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.25,
    metalness: 0.85,
  });
  const copperMat = new THREE.MeshStandardMaterial({
    color: primary,
    emissive: primary,
    emissiveIntensity: 0.45,
    roughness: 0.22,
    metalness: 0.78,
  });
  const sapphireMat = new THREE.MeshStandardMaterial({
    color: secondary,
    emissive: secondary,
    emissiveIntensity: 0.55,
    roughness: 0.2,
    metalness: 0.6,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 0.75,
    roughness: 0.18,
    metalness: 0.85,
  });
  disposables.push(titaniumMat, copperMat, sapphireMat, goldMat);

  // 1. Atmospheric Photonic Field (Deep Space Nodes)
  const particleCount = 340;
  const pGeo = new THREE.SphereGeometry(0.036, 8, 8);
  const pMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 });
  const particles = new THREE.InstancedMesh(pGeo, pMat, particleCount);
  particles.frustumCulled = false;
  const pDummy = new THREE.Object3D();
  const pData: Array<{ x: number; y: number; z: number; phase: number; speed: number }> = [];
  for (let i = 0; i < particleCount; i++) {
    const x = (Math.random() - 0.5) * 34;
    const y = (Math.random() - 0.5) * 20;
    const z = -18 + Math.random() * 24;
    pData.push({ x, y, z, phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random() * 0.7 });
    particles.setColorAt(i, i % 3 === 0 ? primary : secondary);
    pDummy.position.set(x, y, z);
    pDummy.updateMatrix();
    particles.setMatrixAt(i, pDummy.matrix);
  }
  if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
  stageGroup.add(particles);
  disposables.push(pGeo, pMat);

  // 2. Hero Engine: Neural-Silicon Gyroscope
  // Inner Silicon Core Octahedron
  const dieGeo = new THREE.OctahedronGeometry(0.72, 0);
  const dieMesh = new THREE.Mesh(dieGeo, goldMat);
  engineGroup.add(dieMesh);
  disposables.push(dieGeo);

  // Neural Icosahedron Wireframe + Vertex Synaptic Nodes
  const icoBaseGeo = new THREE.IcosahedronGeometry(1.42, 1);
  const icoEdgesGeo = new THREE.EdgesGeometry(icoBaseGeo);
  const icoEdgeMat = new THREE.LineBasicMaterial({
    color: secondary,
    transparent: true,
    opacity: 0.42,
  });
  const neuralLattice = new THREE.LineSegments(icoEdgesGeo, icoEdgeMat);
  engineGroup.add(neuralLattice);

  // Extract unique vertices for luminous synaptic beads
  const posAttr = icoBaseGeo.attributes.position;
  const uniqueVerts: THREE.Vector3[] = [];
  for (let i = 0; i < posAttr.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
    if (!uniqueVerts.some((u) => u.distanceToSquared(v) < 0.001)) {
      uniqueVerts.push(v);
    }
  }
  const synBeadGeo = new THREE.SphereGeometry(0.055, 10, 10);
  const synBeadMesh = new THREE.InstancedMesh(synBeadGeo, sapphireMat, uniqueVerts.length);
  uniqueVerts.forEach((v, idx) => {
    pDummy.position.copy(v);
    pDummy.scale.setScalar(1);
    pDummy.updateMatrix();
    synBeadMesh.setMatrixAt(idx, pDummy.matrix);
  });
  neuralLattice.add(synBeadMesh);
  disposables.push(icoBaseGeo, icoEdgesGeo, icoEdgeMat, synBeadGeo);

  // 3 Counter-Rotating Precision Hardware Gimbal Rings
  const ring1Geo = new THREE.TorusGeometry(2.05, 0.036, 12, 84);
  const ring2Geo = new THREE.TorusGeometry(2.58, 0.042, 12, 96);
  const ring3Geo = new THREE.TorusGeometry(3.12, 0.028, 12, 108);
  const nodeGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  disposables.push(ring1Geo, ring2Geo, ring3Geo, nodeGeo);

  const gimbal1 = new THREE.Group();
  gimbal1.add(new THREE.Mesh(ring1Geo, titaniumMat));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pin = new THREE.Mesh(nodeGeo, goldMat);
    pin.position.set(Math.cos(a) * 2.05, Math.sin(a) * 2.05, 0);
    pin.rotation.z = a;
    gimbal1.add(pin);
  }
  gimbal1.rotation.set(0.45, 0.3, 0);

  const gimbal2 = new THREE.Group();
  gimbal2.add(new THREE.Mesh(ring2Geo, copperMat));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const cap = new THREE.Mesh(nodeGeo, sapphireMat);
    cap.scale.set(0.9, 1.3, 0.9);
    cap.position.set(Math.cos(a) * 2.58, Math.sin(a) * 2.58, 0);
    cap.rotation.z = a;
    gimbal2.add(cap);
  }
  gimbal2.rotation.set(-0.55, 0.85, 0.25);

  const gimbal3 = new THREE.Group();
  gimbal3.add(new THREE.Mesh(ring3Geo, sapphireMat));
  gimbal3.rotation.set(0.95, -0.4, 0.35);

  engineGroup.add(gimbal1, gimbal2, gimbal3);

  // Live 3D Harmonic Oscilloscope Wave Halo
  const waveSegments = 128;
  const wavePositions = new Float32Array(waveSegments * 3);
  const waveGeo = new THREE.BufferGeometry();
  waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
  const waveMat = new THREE.LineBasicMaterial({
    color: primary,
    transparent: true,
    opacity: 0.52,
  });
  const waveLoop = new THREE.LineLoop(waveGeo, waveMat);
  waveLoop.rotation.x = 0.22;
  engineGroup.add(waveLoop);
  disposables.push(waveGeo, waveMat);

  // 3. Data-Lock Orb (travels along curved conduit & stops firmly inside target prism)
  const lockOrbGeo = new THREE.SphereGeometry(0.16, 18, 18);
  const lockOrbMat = new THREE.MeshBasicMaterial({ color: accent });
  const lockOrb = new THREE.Mesh(lockOrbGeo, lockOrbMat);
  lockOrb.visible = false;
  engineGroup.add(lockOrb);
  disposables.push(lockOrbGeo, lockOrbMat);

  // 4. 4 Curved Optical Conduits & Kinetic Orbiting Route Prisms
  interface RouteNodes {
    curve: THREE.CatmullRomCurve3;
    tubeGeo: THREE.TubeGeometry;
    tubeMat: THREE.MeshBasicMaterial;
    totalIndices: number;
    prismGroup: THREE.Group;
    innerCrystal: THREE.Mesh;
    outerRing: THREE.Mesh;
    pulseBeads: THREE.Mesh[];
    pulseTs: number[];
    baseOffset: THREE.Vector3;
  }
  const routeMap = {} as Record<GyroRouteId, RouteNodes>;

  const beadGeo = new THREE.SphereGeometry(0.065, 10, 10);
  const haloRingGeo = new THREE.TorusGeometry(0.68, 0.025, 10, 40);
  disposables.push(beadGeo, haloRingGeo);

  GYRO_ROUTES.forEach((route) => {
    const routeColor =
      route.kind === 'primary' ? primary : route.kind === 'secondary' ? secondary : accent;
    const routeMat =
      route.kind === 'primary' ? copperMat : route.kind === 'secondary' ? sapphireMat : goldMat;

    const p0 = new THREE.Vector3(0, 0, 0);
    const p1 = new THREE.Vector3(...route.ctrlOffset);
    const p2 = new THREE.Vector3(...route.offset);
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);

    const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.024, 8, false);
    const totalIndices = tubeGeo.index ? tubeGeo.index.count : 0;
    tubeGeo.setDrawRange(0, 0);

    const tubeMat = new THREE.MeshBasicMaterial({
      color: routeColor,
      transparent: true,
      opacity: 0.28,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    engineGroup.add(tubeMesh);
    disposables.push(tubeGeo, tubeMat);

    const prismGroup = new THREE.Group();
    prismGroup.position.copy(p2);
    prismGroup.scale.setScalar(0.001);
    prismGroup.visible = false;

    const crystalGeo =
      route.id === 'about'
        ? new THREE.OctahedronGeometry(0.42, 0)
        : route.id === 'projects'
        ? new THREE.IcosahedronGeometry(0.42, 0)
        : route.id === 'achievements'
        ? new THREE.OctahedronGeometry(0.46, 0)
        : new THREE.DodecahedronGeometry(0.4, 0);
    const innerCrystal = new THREE.Mesh(crystalGeo, routeMat);
    const outerRing = new THREE.Mesh(haloRingGeo, routeMat);
    outerRing.rotation.x = Math.PI / 2.4;

    const hitGeo = new THREE.SphereGeometry(1.05, 12, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData.routeId = route.id;
    innerCrystal.userData.routeId = route.id;

    prismGroup.add(innerCrystal, outerRing, hitMesh);
    engineGroup.add(prismGroup);
    clickTargets.push(hitMesh, innerCrystal);
    disposables.push(crystalGeo, hitGeo, hitMat);

    // 3 photonic signal beads streaming along curve
    const pulseBeads: THREE.Mesh[] = [];
    const pulseTs = [0.1, 0.45, 0.78];
    const beadMat = new THREE.MeshBasicMaterial({ color: routeColor });
    disposables.push(beadMat);
    pulseTs.forEach(() => {
      const b = new THREE.Mesh(beadGeo, beadMat);
      b.visible = false;
      engineGroup.add(b);
      pulseBeads.push(b);
    });

    routeMap[route.id] = {
      curve,
      tubeGeo,
      tubeMat,
      totalIndices,
      prismGroup,
      innerCrystal,
      outerRing,
      pulseBeads,
      pulseTs,
      baseOffset: p2.clone(),
    };
  });

  const revealRoute = (id: GyroRouteId, t: number) => {
    const r = routeMap[id];
    const clamped = Math.max(0, Math.min(1, t));
    const drawT = Math.min(1, clamped / 0.65);
    const drawCount = Math.floor((r.totalIndices * drawT) / 3) * 3;
    r.tubeGeo.setDrawRange(0, drawCount);

    const orbT = Math.max(0, Math.min(1, (clamped - 0.35) / 0.65));
    if (orbT > 0.01) {
      r.prismGroup.visible = true;
      const ease = 1 - Math.pow(1 - orbT, 3);
      r.prismGroup.scale.setScalar(ease);
      r.pulseBeads.forEach((b) => {
        b.visible = clamped >= 0.85;
      });
    } else {
      r.prismGroup.visible = false;
      r.pulseBeads.forEach((b) => {
        b.visible = false;
      });
    }
  };

  const getCurvePoint = (id: GyroRouteId, t: number, out: THREE.Vector3) => {
    routeMap[id].curve.getPointAt(Math.max(0, Math.min(1, t)), out);
  };

  const getPrismWorldPos = (id: GyroRouteId, out: THREE.Vector3) => {
    routeMap[id].prismGroup.getWorldPosition(out);
  };

  const updateAnimations = (
    elapsed: number,
    delta: number,
    highlightedRoute: GyroRouteId | null,
    isLocked: boolean
  ) => {
    // Photonic Space Drift
    for (let i = 0; i < particleCount; i++) {
      const pd = pData[i];
      pDummy.position.set(
        pd.x,
        pd.y + Math.sin(elapsed * pd.speed + pd.phase) * 0.25,
        pd.z
      );
      pDummy.scale.setScalar(0.75 + Math.sin(elapsed * 2 + pd.phase) * 0.3);
      pDummy.updateMatrix();
      particles.setMatrixAt(i, pDummy.matrix);
    }
    particles.instanceMatrix.needsUpdate = true;

    // Core Silicon & Neural Gyroscope Spin
    dieMesh.rotation.y += delta * 0.85;
    dieMesh.rotation.x += delta * 0.45;
    const corePulse = 1 + Math.sin(elapsed * 2.6) * 0.06;
    dieMesh.scale.setScalar(corePulse);

    neuralLattice.rotation.y -= delta * 0.35;
    neuralLattice.rotation.z += delta * 0.2;

    const speedBoost = highlightedRoute ? 1.55 : 1.0;
    gimbal1.rotation.z += delta * 0.55 * speedBoost;
    gimbal1.rotation.y += delta * 0.22;
    gimbal2.rotation.z -= delta * 0.42 * speedBoost;
    gimbal2.rotation.x += delta * 0.18;
    gimbal3.rotation.y += delta * 0.3 * speedBoost;

    // Live Oscilloscope Fourier Waveform Halo
    const pos = waveGeo.attributes.position as THREE.BufferAttribute;
    const amp = highlightedRoute ? 0.28 : 0.14;
    const baseRadius = 3.72;
    for (let i = 0; i < waveSegments; i++) {
      const theta = (i / waveSegments) * Math.PI * 2;
      const harmonic =
        Math.sin(theta * 8 + elapsed * 3.8) * amp +
        Math.cos(theta * 14 - elapsed * 2.4) * (amp * 0.45);
      const r = baseRadius + harmonic;
      pos.setXYZ(i, Math.cos(theta) * r, harmonic * 0.8, Math.sin(theta) * r);
    }
    pos.needsUpdate = true;

    // Route Prisms & Signal Beads
    GYRO_ROUTES.forEach((route, idx) => {
      const node = routeMap[route.id];
      const hot = highlightedRoute === route.id;
      node.innerCrystal.rotation.y += delta * (hot ? 2.2 : 0.7);
      node.innerCrystal.rotation.x += delta * (hot ? 1.1 : 0.35);
      node.outerRing.rotation.z += delta * (hot ? 2.4 : 0.85);

      // Gentle float on prism
      const bob = Math.sin(elapsed * 1.4 + idx * 1.3) * 0.12;
      node.prismGroup.position.set(
        node.baseOffset.x,
        node.baseOffset.y + bob,
        node.baseOffset.z
      );

      if (node.prismGroup.visible) {
        const targetScale = hot ? (isLocked ? 1.34 : 1.24) : 1.0;
        const s = THREE.MathUtils.damp(node.prismGroup.scale.x, targetScale, 8, delta);
        node.prismGroup.scale.setScalar(s);
      }

      node.tubeMat.opacity = THREE.MathUtils.damp(node.tubeMat.opacity, hot ? 0.92 : 0.28, 8, delta);

      const beadSpeed = hot ? 0.82 : 0.28;
      node.pulseBeads.forEach((b, bi) => {
        if (!b.visible) return;
        node.pulseTs[bi] = (node.pulseTs[bi] + delta * beadSpeed) % 1;
        node.curve.getPointAt(node.pulseTs[bi], b.position);
        b.scale.setScalar(hot ? 1.45 : 0.9);
      });
    });
  };

  return {
    stageGroup,
    engineGroup,
    clickTargets,
    lockOrb,
    getCurvePoint,
    getPrismWorldPos,
    revealRoute,
    updateAnimations,
    disposables,
  };
}
