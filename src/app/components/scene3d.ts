/**
 * Small 3D dioramas for the hero story, one per chapter:
 *  0 floating objects around the portrait
 *  1 a payment gateway moving messages between two banks (SmartIn)
 *  2 a converter turning a flat MT message into structured ISO 20022 blocks
 *  3 a shield and padlock (security)
 * Everything is built from simple shapes, so there are no model files to download.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** step = which explanation is active, k = 0..1 how far its animation has played */
type Update = (time: number, step: number, k: number) => void;
type Chapter = { root: THREE.Group; spin: THREE.Group; anchors: THREE.Object3D[]; update: Update };
export type Beat = { chapter: number; step: number; k: number };
/** cx, cy and size describe the clickable area of a miniature on the front page. */
export type Pin = { x: number; y: number; show: number; cx?: number; cy?: number; size?: number };

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export function createScene(canvas: HTMLCanvasElement) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null; // without WebGL the hero still works, just without the 3D objects
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 20);

  scene.add(new THREE.HemisphereLight(0xfff6e8, 0x8d7f6a, 0.9));
  const sun = new THREE.DirectionalLight(0xfff1da, 2.1);
  sun.position.set(5, 9, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10, near: 1, far: 40 });
  scene.add(sun);

  /* ---------- materials and shape helpers ---------- */
  const mat = (color: number, rough = 0.55, metal = 0.05) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  const ivory = mat(0xf2ece0), stone = mat(0xbfb29c, 0.75), ink = mat(0x2f2a24, 0.45, 0.2);
  const gold = mat(0xc29a62, 0.28, 0.75), sage = mat(0x7f9076), slate = mat(0x77879a);
  const glow = (color: number) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.4, roughness: 0.4 });
  const green = glow(0x8fbf7a), amber = glow(0xf0b860);

  const mesh = (geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, parent?: THREE.Object3D) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    parent?.add(o);
    return o;
  };
  const box = (w: number, h: number, d: number, r = 0.08) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
  const cyl = (r: number, h: number, seg = 40) => new THREE.CylinderGeometry(r, r, h, seg);

  const platform = (parent: THREE.Object3D, r: number, y: number) => {
    mesh(cyl(r, 0.32, 72), ivory, 0, y, 0, parent);
    mesh(cyl(r * 1.08, 0.22, 72), stone, 0, y - 0.27, 0, parent);
  };

  const bank = (accent: THREE.Material) => {
    const g = new THREE.Group();
    mesh(box(1.7, 0.18, 1.2), stone, 0, 0.09, 0, g);
    mesh(box(1.5, 0.14, 1.04), ivory, 0, 0.25, 0, g);
    mesh(box(1.2, 0.95, 0.55), ivory, 0, 0.8, -0.18, g);
    for (let i = 0; i < 4; i++) mesh(cyl(0.085, 0.95, 20), ivory, -0.54 + i * 0.36, 0.8, 0.34, g);
    mesh(box(1.56, 0.16, 1.1), accent, 0, 1.36, 0, g);
    const roof = new THREE.CylinderGeometry(0.92, 0.92, 1.0, 3);
    roof.rotateX(-Math.PI / 2);
    roof.scale(1, 0.46, 1);
    mesh(roof, accent, 0, 1.65, 0, g);
    mesh(new THREE.SphereGeometry(0.09, 20, 16), gold, 0, 1.62, 0.53, g);
    mesh(box(0.28, 0.45, 0.05, 0.03), ink, 0, 0.55, 0.12, g);
    return g;
  };

  const envelope = (paper: THREE.Material = ivory) => {
    const g = new THREE.Group();
    mesh(box(0.82, 0.54, 0.12, 0.05), paper, 0, 0, 0, g);
    const flap = new THREE.Shape().moveTo(-0.38, 0.24).lineTo(0, -0.05).lineTo(0.38, 0.24).lineTo(-0.38, 0.24);
    mesh(new THREE.ExtrudeGeometry(flap, { depth: 0.025, bevelEnabled: false }), stone, 0, 0, 0.062, g);
    mesh(cyl(0.075, 0.04, 24), gold, 0, -0.04, 0.1, g).rotation.x = Math.PI / 2;
    return g;
  };

  const coin = () => {
    const g = new THREE.Group();
    mesh(cyl(0.36, 0.09), gold, 0, 0, 0, g).rotation.x = Math.PI / 2;
    mesh(new THREE.TorusGeometry(0.25, 0.025, 12, 40), gold, 0, 0, 0.055, g);
    return g;
  };

  const shieldShape = (s: number) =>
    new THREE.Shape()
      .moveTo(0, 1.35 * s)
      .bezierCurveTo(0.45 * s, 1.12 * s, 0.8 * s, 1.02 * s, 1.12 * s, 1.0 * s)
      .bezierCurveTo(1.12 * s, 0.05 * s, 0.85 * s, -0.8 * s, 0, -1.35 * s)
      .bezierCurveTo(-0.85 * s, -0.8 * s, -1.12 * s, 0.05 * s, -1.12 * s, 1.0 * s)
      .bezierCurveTo(-0.8 * s, 1.02 * s, -0.45 * s, 1.12 * s, 0, 1.35 * s);

  const shield = () => {
    const g = new THREE.Group();
    const solid = (s: number, depth: number, m: THREE.Material, z: number) => {
      const geo = new THREE.ExtrudeGeometry(shieldShape(s), { depth, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4, curveSegments: 36 });
      geo.translate(0, 0, -depth / 2);
      mesh(geo, m, 0, 0, z, g);
    };
    solid(1, 0.3, gold, 0);
    solid(0.82, 0.18, ivory, 0.17);
    const path = new THREE.CurvePath<THREE.Vector3>();
    path.add(new THREE.LineCurve3(V(-0.44, 0.04, 0), V(-0.12, -0.3, 0)));
    path.add(new THREE.LineCurve3(V(-0.12, -0.3, 0), V(0.46, 0.4, 0)));
    mesh(new THREE.TubeGeometry(path, 64, 0.1, 18), sage, 0, 0, 0.4, g);
    [V(-0.44, 0.04, 0.4), V(-0.12, -0.3, 0.4), V(0.46, 0.4, 0.4)].forEach((p) => mesh(new THREE.SphereGeometry(0.1, 18, 14), sage, p.x, p.y, p.z, g));
    return g;
  };

  const padlock = () => {
    const g = new THREE.Group();
    mesh(box(0.8, 0.66, 0.34, 0.12), ink, 0, 0, 0, g);
    mesh(new THREE.TorusGeometry(0.25, 0.075, 18, 40, Math.PI), gold, 0, 0.42, 0, g);
    [-0.25, 0.25].forEach((x) => mesh(cyl(0.075, 0.14, 18), gold, x, 0.36, 0, g));
    mesh(cyl(0.08, 0.04, 24), gold, 0, 0.04, 0.18, g).rotation.x = Math.PI / 2;
    mesh(box(0.06, 0.18, 0.04, 0.02), gold, 0, -0.08, 0.18, g);
    return g;
  };

  const chapter = (build: (g: THREE.Group, pin: (x: number, y: number, z: number) => void) => Update): Chapter => {
    const root = new THREE.Group(), spin = new THREE.Group();
    const anchors: THREE.Object3D[] = [];
    root.add(spin);
    scene.add(root);
    // pins are the spots where the HTML labels are attached
    const pin = (x: number, y: number, z: number) => {
      const o = new THREE.Object3D();
      o.position.set(x, y, z);
      spin.add(o);
      anchors.push(o);
    };
    return { root, spin, anchors, update: build(spin, pin) };
  };

  const ease = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };
  /** A golden ring that marks the part being explained. */
  const marker = (parent: THREE.Object3D, r: number) => {
    const m = mesh(new THREE.TorusGeometry(r, 0.045, 12, 64), amber, 0, 0, 0, parent);
    m.rotation.x = Math.PI / 2;
    m.castShadow = false;
    return m;
  };

  /* ---------- 1: SmartIn gateway ---------- */
  const smartin = chapter((g, pin) => {
    platform(g, 3.5, -1.45);
    const core = bank(sage), network = bank(slate);
    core.position.set(-2.35, -1.29, 0.1);
    network.position.set(2.35, -1.29, 0.1);
    core.rotation.y = 0.3;
    network.rotation.y = -0.3;
    g.add(core, network);

    const rack = new THREE.Group();
    rack.position.set(0, -1.29, -0.45);
    mesh(box(1.25, 2.3, 0.9, 0.14), ink, 0, 1.15, 0, rack);
    const lights: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      mesh(box(1.02, 0.28, 0.06, 0.03), mat(0x453e35, 0.35, 0.35), 0, 0.4 + i * 0.38, 0.45, rack);
      lights.push(mesh(new THREE.SphereGeometry(0.05, 12, 10), green, -0.36, 0.4 + i * 0.38, 0.5, rack));
      mesh(box(0.42, 0.05, 0.03, 0.015), stone, 0.2, 0.4 + i * 0.38, 0.49, rack);
    }
    mesh(box(1.35, 0.1, 1.0, 0.04), gold, 0, 2.34, 0, rack);
    g.add(rack);

    // the signing module: a small vault with a padlock in front of the gateway
    const vault = new THREE.Group();
    vault.position.set(0, -1.29, 1.35);
    mesh(box(1.0, 0.45, 0.7, 0.1), stone, 0, 0.23, 0, vault);
    const lock = padlock();
    lock.scale.setScalar(0.72);
    lock.position.set(0, 0.74, 0);
    vault.add(lock);
    g.add(vault);

    const A = V(-2.25, 0.75, 0.25), IN = V(0, 1.4, 0.05), SIGN = V(0, 0.62, 1.55), B = V(2.25, 0.75, 0.25);
    const paths = [
      new THREE.QuadraticBezierCurve3(A, V(-1.3, 2.2, 0.5), IN),
      new THREE.QuadraticBezierCurve3(IN, V(0.9, 1.6, 1.3), SIGN),
      new THREE.QuadraticBezierCurve3(SIGN, V(1.5, 2.3, 1.0), B),
    ];
    [paths[0], paths[2]].forEach((c) => (mesh(new THREE.TubeGeometry(c, 60, 0.018, 8), gold, 0, 0, 0, g).castShadow = false));

    const message = envelope();
    g.add(message);
    const seal = new THREE.Group();
    mesh(cyl(0.2, 0.08, 28), gold, 0, 0, 0, seal).rotation.x = Math.PI / 2;
    mesh(new THREE.TorusGeometry(0.13, 0.025, 10, 32), amber, 0, 0, 0.05, seal);
    seal.position.set(0.28, -0.16, 0.14);
    message.add(seal);
    const ring = marker(g, 1.05);
    const spots = [V(-2.35, -1.26, 0.1), V(0, -1.26, -0.45), V(0, -1.26, 1.35), V(2.35, -1.26, 0.1)];

    pin(-2.35, 1.35, 0.1);
    pin(0, 1.75, -0.45);
    pin(0, -1.55, 2.2);
    pin(2.35, 1.35, 0.1);

    return (t, step, k) => {
      const m = ease(k * 1.5); // travel in the first two thirds, then rest
      if (step === 0) {
        message.position.set(A.x, A.y - 0.5 + ease(k * 2) * 0.5, A.z);
        message.scale.setScalar(0.85 * ease(k * 3));
        seal.scale.setScalar(0);
      } else {
        paths[step - 1].getPoint(step === 3 ? ease(k * 1.4) : m, message.position);
        message.scale.setScalar(0.85);
        seal.scale.setScalar(step === 3 ? 1 : step === 2 ? ease((k - 0.65) * 4) : 0);
      }
      message.rotation.y = Math.sin(t * 1.4) * 0.25;
      ring.position.lerpVectors(ring.position, spots[step], 0.14);
      ring.scale.setScalar(1 + Math.sin(t * 4) * 0.05);
      lights.forEach((l, i) => l.scale.setScalar(step === 1 ? 0.8 + 0.7 * Math.max(0, Math.sin(t * 7 + i * 1.3)) : 0.85));
      lock.position.y = 0.74 + (step === 2 ? Math.abs(Math.sin(t * 5)) * 0.14 : 0);
    };
  });

  /* ---------- 2: MT to MX converter ---------- */
  const converter = chapter((g, pin) => {
    platform(g, 3.5, -1.75);
    const gate = new THREE.Group();
    gate.position.x = -0.45;
    gate.rotation.y = Math.PI / 2 - 0.55;
    mesh(new THREE.TorusGeometry(1.1, 0.16, 24, 80), gold, 0, 0, 0, gate);
    const teeth = new THREE.Group();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      mesh(box(0.2, 0.28, 0.2, 0.05), ink, Math.cos(a) * 1.35, Math.sin(a) * 1.35, 0, teeth).rotation.z = a + Math.PI / 2;
    }
    gate.add(teeth);
    const lens = new THREE.MeshStandardMaterial({ color: 0xf6d79a, emissive: 0xf0b860, emissiveIntensity: 0.5, transparent: true, opacity: 0.2, side: THREE.DoubleSide });
    gate.add(new THREE.Mesh(new THREE.CircleGeometry(0.95, 48), lens));
    mesh(box(0.7, 0.5, 0.7, 0.1), stone, 0, -1.45, 0, gate);
    g.add(gate);

    const sheet = new THREE.Group();
    mesh(box(1.0, 1.32, 0.08, 0.03), ivory, 0, 0, 0, sheet);
    const textLines = [0.76, 0.55, 0.68, 0.4, 0.62].map((w, i) => mesh(box(w, 0.065, 0.03, 0.01), ink, -0.39 + w / 2, 0.4 - i * 0.2, 0.06, sheet));
    g.add(sheet);

    const tree = new THREE.Group();
    const parts: THREE.Object3D[] = [mesh(box(0.46, 0.32, 0.32), slate, -0.36, 0.52, 0, tree)];
    [0.08, -0.36].forEach((y, i) => {
      parts.push(mesh(box(0.6, 0.3, 0.32), i ? sage : gold, 0.16, y, 0, tree));
      mesh(box(0.05, 0.52 - y, 0.05, 0.02), ink, -0.47, (0.52 + y) / 2 - 0.02, 0, tree);
      mesh(box(0.34, 0.05, 0.05, 0.02), ink, -0.3, y, 0, tree);
    });
    parts.push(mesh(box(0.44, 0.26, 0.32), ivory, 0.38, -0.78, 0, tree));
    g.add(tree);

    const receiver = bank(slate);
    receiver.scale.setScalar(0.82);
    receiver.position.set(2.55, -1.59, -0.2);
    receiver.rotation.y = -0.35;
    g.add(receiver);

    pin(-2.45, 1.2, 0.5);
    pin(-0.45, 1.85, 0);
    pin(1.4, -1.2, 1.1);
    pin(2.55, 0.75, -0.2);

    return (t, step, k) => {
      teeth.rotation.z = t * (step === 1 ? 1.5 : 0.35);
      lens.opacity = step === 1 ? 0.34 + Math.sin(t * 8) * 0.14 : 0.16;
      // the sheet waits, then slides into the gate
      const enter = step === 1 ? ease(k * 1.4) : 0;
      sheet.position.set(-2.45 + enter * 2.0, 0.05 + Math.sin(t * 1.6) * 0.06, 0.5 - enter * 0.5);
      sheet.scale.setScalar(step === 0 ? ease(k * 3) : step === 1 ? 1 - ease((k - 0.45) * 2.4) : 0);
      sheet.rotation.y = 0.35 + enter * 0.5;
      textLines.forEach((l, i) => (l.scale.x = step === 0 ? 1 + Math.max(0, Math.sin(t * 3 - i)) * 0.12 : 1));
      // the tree comes out of the gate, then goes to the receiver
      const out = step === 2 ? ease(k * 1.4) : step === 3 ? 1 : 0;
      const send = step === 3 ? ease(k * 1.5) : 0;
      tree.position.set(-0.45 + out * 1.85 + send * 1.15, 0.1 + Math.sin(t * 1.4) * 0.06, out * 0.95 - send * 0.45);
      tree.scale.setScalar(step < 2 ? 0 : step === 3 ? 1 - ease((k - 0.5) * 2.4) * 0.72 : ease(k * 2));
      tree.rotation.y = -0.25;
      parts.forEach((o, i) => o.scale.setScalar(step === 2 ? ease(k * 5 - i * 0.8) : 1));
      receiver.position.y = -1.59 + (step === 3 && k > 0.6 ? Math.abs(Math.sin((k - 0.6) * 12)) * 0.12 : 0);
    };
  });

  /* ---------- 3: security layers ---------- */
  const security = chapter((g, pin) => {
    platform(g, 3.2, -2.15);
    const main = shield();
    main.scale.setScalar(1.15);
    g.add(main);

    const token = coin();
    const mail = envelope(slate);
    const database = new THREE.Group();
    [-0.24, 0.04, 0.32].forEach((y) => {
      mesh(cyl(0.42, 0.22), ink, 0, y, 0, database);
      mesh(new THREE.TorusGeometry(0.42, 0.018, 10, 48), gold, 0, y + 0.11, 0, database).rotation.x = Math.PI / 2;
    });
    // login, session, input, data
    const layers: THREE.Object3D[] = [padlock(), token, mail, database];
    const home = [V(-2.35, 0.95, 0.3), V(2.35, 0.95, 0.3), V(2.25, -1.05, 0.9), V(-2.25, -1.05, 0.9)];
    layers.forEach((o, i) => { o.position.copy(home[i]); g.add(o); });

    const links = home.map((p) => mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V(0, 0, 0), p), 1, 0.016, 8), gold, 0, 0, 0, g));
    links.forEach((l) => (l.castShadow = false));
    const threat = mesh(new THREE.IcosahedronGeometry(0.2, 0), new THREE.MeshStandardMaterial({ color: 0xb4493b, emissive: 0x7d2a20, emissiveIntensity: 0.8, flatShading: true }), 0, 0, 0, g);
    const ring = marker(g, 0.72);

    home.forEach((p, i) => pin(p.x, p.y + (i < 2 ? 0.85 : -0.75), p.z));

    return (t, step, k) => {
      main.position.y = 0.05 + Math.sin(t * 0.9) * 0.08;
      main.rotation.y = Math.sin(t * 0.5) * 0.3 + (step % 3 === 0 ? -0.22 : 0.22);
      layers.forEach((o, i) => {
        const on = i === step;
        const target = (i === 1 ? 1.05 : 0.9) * (on ? 1.4 : 0.9);
        o.scale.setScalar(o.scale.x + (target - o.scale.x) * 0.14);
        o.position.y = home[i].y + Math.sin(t * 1.2 + i * 1.6) * (on ? 0.12 : 0.05);
        o.rotation.y = on ? Math.sin(t * 2.2) * 0.55 : 0;
        links[i].visible = on;
      });
      // an attack flies in, hits the active layer and bounces away
      const dir = home[step].clone().setZ(home[step].z + 0.6);
      const dist = k < 0.45 ? 2.2 - ease(k / 0.45) * 1.05 : 1.15 + ease((k - 0.45) / 0.4) * 1.1;
      threat.position.copy(dir).multiplyScalar(dist);
      threat.scale.setScalar(k < 0.45 ? 1 : 1 - ease((k - 0.45) / 0.4));
      threat.rotation.set(t * 4, t * 3, 0);
      ring.position.copy(layers[step].position);
      ring.rotation.set(Math.PI / 2 - 1.25, 0, 0);
      ring.scale.setScalar(1 + (k > 0.4 && k < 0.7 ? Math.sin(((k - 0.4) / 0.3) * Math.PI) * 0.45 : 0));
    };
  });

  /** A small data cube that hops from station to station, one hop per step. */
  const courier = (parent: THREE.Object3D, stops: THREE.Vector3[]) => {
    const paths = stops.slice(1).map((b, i) => {
      const a = stops[i];
      return new THREE.QuadraticBezierCurve3(a, a.clone().add(b).multiplyScalar(0.5).add(V(0, 1.15, 0.25)), b);
    });
    paths.forEach((c) => (mesh(new THREE.TubeGeometry(c, 50, 0.016, 8), gold, 0, 0, 0, parent).castShadow = false));
    const cube = mesh(box(0.3, 0.3, 0.3, 0.07), amber, 0, 0, 0, parent);
    return (t: number, step: number, k: number) => {
      if (step === 0) cube.position.copy(stops[0]);
      else paths[step - 1].getPoint(ease(k * 1.5), cube.position);
      cube.scale.setScalar(step === 0 ? ease(k * 3) : 1);
      cube.rotation.set(t * 1.3, t * 1.7, 0);
    };
  };

  /* ---------- 4: Petahilirisasi.id ---------- */
  const petahilirisasi = chapter((g, pin) => {
    platform(g, 3.5, -1.55);

    const satellite = new THREE.Group();
    mesh(box(0.55, 0.5, 0.5, 0.1), ivory, 0, 0, 0, satellite);
    [-0.78, 0.78].forEach((x) => {
      mesh(box(0.85, 0.42, 0.05, 0.02), slate, x, 0, 0, satellite);
      mesh(box(0.03, 0.42, 0.07, 0.01), gold, x, 0, 0, satellite);
    });
    mesh(cyl(0.05, 0.3, 12), gold, 0, -0.35, 0, satellite);
    mesh(new THREE.SphereGeometry(0.1, 16, 12), amber, 0, -0.54, 0, satellite);
    satellite.position.set(-2.35, 1.25, 0);
    g.add(satellite);
    const beamMat = new THREE.MeshStandardMaterial({ color: 0xf6d79a, emissive: 0xf0b860, emissiveIntensity: 0.6, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.75, 2.2, 36, 1, true), beamMat);
    beam.position.set(-2.35, -0.38, 0);
    g.add(beam);
    // the patch of land being observed
    for (let i = 0; i < 9; i++) {
      const h = 0.14 + ((i * 7) % 5) * 0.07;
      mesh(box(0.34, h, 0.34, 0.04), [sage, stone, gold][(i * 2) % 3], -2.72 + (i % 3) * 0.37, -1.39 + h / 2, -0.37 + Math.floor(i / 3) * 0.37, g);
    }

    const processor = new THREE.Group();
    processor.position.set(-0.75, -1.39, 0.2);
    mesh(box(0.95, 0.95, 0.8, 0.14), ink, 0, 0.5, 0, processor);
    const gear = new THREE.Group();
    mesh(new THREE.TorusGeometry(0.24, 0.07, 14, 40), gold, 0, 0, 0, gear);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      mesh(box(0.1, 0.14, 0.09, 0.02), gold, Math.cos(a) * 0.35, Math.sin(a) * 0.35, 0, gear).rotation.z = a + Math.PI / 2;
    }
    gear.position.set(0, 0.52, 0.45);
    processor.add(gear);
    g.add(processor);

    const database = new THREE.Group();
    [0.2, 0.5, 0.8].forEach((y) => {
      mesh(cyl(0.45, 0.24), ivory, 0, y, 0, database);
      mesh(new THREE.TorusGeometry(0.45, 0.02, 10, 48), gold, 0, y + 0.12, 0, database).rotation.x = Math.PI / 2;
    });
    database.position.set(0.8, -1.39, -0.15);
    g.add(database);

    const screen = new THREE.Group();
    mesh(box(1.55, 1.15, 0.1, 0.05), ink, 0, 0.9, 0, screen);
    const tiles = Array.from({ length: 20 }, (_, i) =>
      mesh(box(0.26, 0.22, 0.06, 0.02), [sage, ivory, gold, slate][(i * 3 + Math.floor(i / 5)) % 4], -0.56 + (i % 5) * 0.28, 1.24 - Math.floor(i / 5) * 0.23, 0.07, screen));
    mesh(box(0.16, 0.36, 0.16, 0.03), stone, 0, 0.16, 0, screen);
    const marker2 = new THREE.Group();
    mesh(new THREE.SphereGeometry(0.13, 18, 14), amber, 0, 0.22, 0, marker2);
    mesh(new THREE.ConeGeometry(0.09, 0.22, 18), amber, 0, 0.05, 0, marker2).rotation.x = Math.PI;
    marker2.position.set(0.25, 1.05, 0.22);
    screen.add(marker2);
    screen.position.set(2.4, -1.39, 0.15);
    screen.rotation.y = -0.4;
    g.add(screen);

    const send = courier(g, [V(-2.35, 0.55, 0.1), V(-0.75, 0.05, 0.25), V(0.8, -0.02, -0.1), V(2.35, 0.55, 0.35)]);
    const ring = marker(g, 0.85);
    const spots = [V(-2.35, -1.36, 0), V(-0.75, -1.36, 0.2), V(0.8, -1.36, -0.15), V(2.4, -1.36, 0.15)];
    pin(-2.35, 2.0, 0);
    pin(-0.75, -1.75, 1.35);
    pin(0.8, 0.35, -0.15);
    pin(2.4, 0.5, 0.15);

    return (t, step, k) => {
      satellite.position.y = 1.25 + Math.sin(t * 1.1) * 0.1;
      satellite.rotation.y = Math.sin(t * 0.6) * 0.35;
      beamMat.opacity = step === 0 ? 0.26 + Math.sin(t * 6) * 0.14 : 0.12;
      gear.rotation.z = t * (step === 1 ? 3 : 0.4);
      database.children.forEach((o, i) => (o.position.x = step === 2 ? Math.sin(t * 5 + i) * 0.03 : 0));
      tiles.forEach((o, i) => o.scale.setScalar(step === 3 ? ease(k * 4 - i * 0.12) : 1));
      marker2.position.y = 1.05 + (step === 3 ? Math.abs(Math.sin(t * 4)) * 0.22 : 0);
      send(t, step, k);
      ring.position.lerpVectors(ring.position, spots[step], 0.14);
      ring.scale.setScalar(1 + Math.sin(t * 4) * 0.05);
    };
  });

  /* ---------- 5: GeoBee waste dashboard ---------- */
  const geobee = chapter((g, pin) => {
    platform(g, 3.5, -1.55);

    [[-2.7, 0.1, sage], [-2.25, -0.25, slate], [-1.95, 0.35, gold]].forEach(([x, z, m]) => {
      mesh(cyl(0.2, 0.62, 28), m as THREE.Material, x as number, -1.08, z as number, g);
      mesh(cyl(0.23, 0.08, 28), ink, x as number, -0.73, z as number, g);
    });

    // districts as beads that sort themselves into three groups
    const colors = [sage, gold, slate];
    const loose = Array.from({ length: 18 }, (_, i) => V(-0.75 + Math.sin(i * 12.9) * 0.62, -0.55 + Math.cos(i * 7.3) * 0.55, Math.sin(i * 3.7) * 0.45));
    const grouped = Array.from({ length: 18 }, (_, i) => {
      const c = [V(-1.25, -0.25, 0), V(-0.7, -0.95, 0.35), V(-0.15, -0.3, 0)][i % 3];
      const a = (Math.floor(i / 3) / 6) * Math.PI * 2;
      return V(c.x + Math.cos(a) * 0.23, c.y + Math.sin(a) * 0.23, c.z);
    });
    const beads = loose.map((p, i) => mesh(new THREE.SphereGeometry(0.1, 16, 12), colors[i % 3], p.x, p.y, p.z, g));

    const city = new THREE.Group();
    city.position.set(1.0, -1.39, 0.05);
    const blocks = Array.from({ length: 16 }, (_, i) => {
      const h = 0.18 + ((i * 5) % 7) * 0.07;
      const b = mesh(box(0.28, h, 0.28, 0.04), colors[(i + Math.floor(i / 4)) % 3], -0.46 + (i % 4) * 0.31, h / 2, -0.46 + Math.floor(i / 4) * 0.31, city);
      b.userData.h = h;
      return b;
    });
    const flag = new THREE.Group();
    mesh(new THREE.SphereGeometry(0.13, 18, 14), amber, 0, 0.22, 0, flag);
    mesh(new THREE.ConeGeometry(0.09, 0.22, 18), amber, 0, 0.05, 0, flag).rotation.x = Math.PI;
    city.add(flag);
    g.add(city);

    const chart = new THREE.Group();
    chart.position.set(2.55, -1.39, 0.1);
    chart.rotation.y = -0.35;
    const bars = [0.55, 0.95, 0.75, 1.3].map((h, i) => {
      const b = mesh(box(0.22, h, 0.26, 0.04), colors[i % 3], -0.42 + i * 0.28, h / 2, 0, chart);
      b.userData.h = h;
      return b;
    });
    g.add(chart);

    const send = courier(g, [V(-2.35, -0.35, 0.1), V(-0.7, 0.15, 0.2), V(1.0, -0.35, 0.2), V(2.5, 0.35, 0.2)]);
    const ring = marker(g, 0.9);
    const spots = [V(-2.3, -1.36, 0.05), V(-0.7, -1.36, 0.1), V(1.0, -1.36, 0.05), V(2.55, -1.36, 0.1)];
    pin(-2.4, 0.05, 0.1);
    pin(-0.75, 0.65, 0);
    pin(1.0, -1.75, 1.35);
    pin(2.55, 0.35, 0.1);

    return (t, step, k) => {
      const sorted = step === 0 ? 0 : step === 1 ? ease(k * 1.5) : 1;
      beads.forEach((b, i) => {
        b.position.lerpVectors(loose[i], grouped[i], sorted);
        b.position.y += Math.sin(t * 1.8 + i) * 0.035 * (1 - sorted * 0.7);
      });
      blocks.forEach((b, i) => {
        const rise = step === 2 ? 0.35 + 0.65 * ease(k * 4 - i * 0.14) : 1;
        b.scale.y = rise;
        b.position.y = (b.userData.h * rise) / 2;
      });
      flag.position.set(0.16, (step === 2 ? 0.75 + Math.abs(Math.sin(t * 4)) * 0.2 : 0.65), 0.16);
      bars.forEach((b, i) => {
        const rise = step === 3 ? 0.08 + 0.92 * ease(k * 2.4 - i * 0.3) : 1;
        b.scale.y = rise;
        b.position.y = (b.userData.h * rise) / 2;
      });
      send(t, step, k);
      ring.position.lerpVectors(ring.position, spots[step], 0.14);
      ring.scale.setScalar(1 + Math.sin(t * 4) * 0.05);
    };
  });

  /* ---------- OPICS treasury support ---------- */
  const opics = chapter((g, pin) => {
    platform(g, 3.5, -1.55);

    [[-2.75, -0.35, sage], [-1.95, 0.55, slate]].forEach(([x, z, m]) => {
      const b = bank(m as THREE.Material);
      b.scale.setScalar(0.6);
      b.position.set(x as number, -1.39, z as number);
      b.rotation.y = 0.3;
      g.add(b);
    });

    // analysis: a ledger under a magnifying glass
    const ledger = new THREE.Group();
    ledger.position.set(-0.7, -1.39, 0.05);
    mesh(box(1.15, 0.18, 0.9, 0.05), ivory, 0, 0.1, 0, ledger);
    for (let i = 0; i < 4; i++) mesh(box(0.8 - (i % 2) * 0.22, 0.025, 0.07, 0.01), ink, -(i % 2) * 0.11, 0.21, -0.27 + i * 0.18, ledger);
    const glass = new THREE.Group();
    mesh(new THREE.TorusGeometry(0.36, 0.065, 16, 48), gold, 0, 0, 0, glass);
    const lensMat = new THREE.MeshStandardMaterial({ color: 0xcfe0ea, transparent: true, opacity: 0.35, roughness: 0.1, side: THREE.DoubleSide });
    glass.add(new THREE.Mesh(new THREE.CircleGeometry(0.34, 40), lensMat));
    const handle = mesh(cyl(0.07, 0.55, 16), ink, 0.43, -0.43, 0, glass);
    handle.rotation.z = Math.PI / 4;
    ledger.add(glass);
    g.add(ledger);

    // fix: two meshing gears
    const works = new THREE.Group();
    works.position.set(0.85, -0.75, 0);
    const makeGear = (r: number, m: THREE.Material) => {
      const gearGroup = new THREE.Group();
      mesh(new THREE.TorusGeometry(r, r * 0.3, 14, 48), m, 0, 0, 0, gearGroup);
      const n = Math.round(r * 24);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        mesh(box(r * 0.26, r * 0.36, r * 0.4, 0.02), m, Math.cos(a) * r * 1.38, Math.sin(a) * r * 1.38, 0, gearGroup).rotation.z = a + Math.PI / 2;
      }
      return gearGroup;
    };
    const big = makeGear(0.42, gold), small = makeGear(0.27, ink);
    small.position.set(0.55, 0.62, 0);
    works.add(big, small);
    g.add(works);

    // documentation: a stack of reports with a check on top
    const docs = new THREE.Group();
    docs.position.set(2.45, -1.39, 0.15);
    docs.rotation.y = -0.35;
    const pages = [0, 1, 2, 3].map((i) => mesh(box(0.9, 0.12, 1.1, 0.03), i % 2 ? stone : ivory, (i % 2) * 0.05, 0.08 + i * 0.14, 0, docs));
    const seal = new THREE.Group();
    mesh(cyl(0.26, 0.09, 32), sage, 0, 0, 0, seal);
    mesh(box(0.08, 0.05, 0.2, 0.02), ivory, -0.07, 0.06, 0.03, seal).rotation.y = -0.7;
    mesh(box(0.08, 0.05, 0.32, 0.02), ivory, 0.07, 0.06, -0.01, seal).rotation.y = 0.7;
    docs.add(seal);
    g.add(docs);

    const send = courier(g, [V(-2.25, -0.2, 0.2), V(-0.7, -0.35, 0.1), V(0.85, 0.15, 0.1), V(2.45, -0.15, 0.15)]);
    const ring = marker(g, 0.9);
    const spots = [V(-2.35, -1.36, 0.1), V(-0.7, -1.36, 0.05), V(0.85, -1.36, 0), V(2.45, -1.36, 0.15)];
    pin(-2.35, 0.35, 0);
    pin(-0.7, 0.35, 0.05);
    pin(0.95, -1.75, 1.35);
    pin(2.45, 0.25, 0.15);

    return (t, step, k) => {
      glass.position.set(Math.sin(t * (step === 1 ? 2.4 : 0.8)) * 0.28, 0.75 + (step === 1 ? 0 : 0.15), Math.cos(t * (step === 1 ? 1.7 : 0.6)) * 0.12);
      glass.rotation.x = -0.35;
      const spin = t * (step === 2 ? 2.2 : 0.35);
      big.rotation.z = spin;
      small.rotation.z = -spin * 1.55 + 0.2;
      pages.forEach((page, i) => (page.position.y = 0.08 + i * 0.14 + (step === 3 ? (1 - ease(k * 3 - i * 0.4)) * 0.9 : 0)));
      seal.position.set(0, 0.68 + (step === 3 ? (1 - ease(k * 2.4 - 1)) * 0.9 : 0), 0);
      seal.scale.setScalar(step === 3 ? ease(k * 2.4 - 0.8) : 1);
      send(t, step, k);
      ring.position.lerpVectors(ring.position, spots[step], 0.14);
      ring.scale.setScalar(1 + Math.sin(t * 4) * 0.05);
    };
  });

  const chapters = [smartin, converter, security, opics, petahilirisasi, geobee]; // story positions 1 to 6
  let width = 1, height = 1, visW = 1, visH = 1;
  const anchor = { x: 0, y: 0, scale: 1 };
  // where each miniature sits on the front page
  const slots = chapters.map(() => ({ x: 0, y: 0 }));
  let miniScale = 1;
  let miniPx = 100; // on-screen width of a miniature, for its click area

  return {
    resize(w: number, h: number) {
      width = w; height = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      visW = visH * camera.aspect;
      const unit = visH / h; // world units per CSS pixel
      const narrow = w < 900;
      const cx = narrow ? 0.5 : 0.675, cy = narrow ? 0.25 : 0.49;
      const wide = narrow ? Math.min(w * 0.92, h * 0.36) : Math.min(w * 0.52, h * 0.94);
      anchor.x = (cx - 0.5) * visW;
      anchor.y = (0.5 - cy) * visH;
      anchor.scale = (wide * unit) / 7.4; // a diorama is about 7.4 units wide

      // the miniatures form an arch around the portrait (same order as the chapters)
      const spots = narrow
        ? [[0.13, 0.165], [0.375, 0.15], [0.625, 0.15], [0.87, 0.165], [0.13, 0.3], [0.87, 0.3]]
        : [[0.47, 0.235], [0.605, 0.175], [0.74, 0.175], [0.875, 0.235], [0.455, 0.54], [0.895, 0.54]];
      spots.forEach(([x, y], i) => (slots[i] = { x: (x - 0.5) * visW, y: (0.5 - y) * visH }));
      miniPx = narrow ? Math.min(w * 0.22, h * 0.11) : Math.min(w * 0.118, h * 0.23);
      miniScale = (miniPx * unit) / 7.4;
    },
    /** Draws one frame and returns where the labels of the current chapter belong on screen. */
    render(time: number, s: number, px: number, py: number, beat: Beat): Pin[] {
      const pins: Pin[] = [];
      const intro = Math.max(0, 1 - s * 1.6); // how much of the front page is left
      chapters.forEach((c, i) => {
        const k = i + 1;
        const away = k - s;
        const near = Math.max(0, 1 - Math.abs(away) * 1.25);
        const first = k === 1 && s < 1;
        const mini = s < 1 && !first ? intro : 0;
        c.root.visible = first || near > 0.001 || mini > 0.001;
        if (!c.root.visible) return;
        const grow = near * near * (3 - 2 * near);
        const bob = Math.sin(time * 0.9 + i * 2.1) * visH * 0.008;
        const turn = Math.sin(time * 0.25 + i) * 0.05;
        if (first) {
          // the first miniature flies to the middle and becomes the first chapter
          const t = ease(s);
          c.root.position.set(THREE.MathUtils.lerp(slots[0].x, anchor.x, t), THREE.MathUtils.lerp(slots[0].y + bob, anchor.y, t), 0);
          c.root.scale.setScalar(THREE.MathUtils.lerp(miniScale, anchor.scale, t));
          c.spin.rotation.set(0.27 + py * 0.2, -0.12 + px * 0.45 + turn, 0);
        } else if (mini > 0) {
          const g = ease(mini);
          // the drift follows the pointer, but only by a small share of the screen width, and never grows with the index
          c.root.position.set(slots[i].x + px * -visW * (0.012 + 0.006 * (i % 3)), slots[i].y + bob + (1 - g) * visH * 0.2 + py * -visH * 0.01, 0);
          c.root.scale.setScalar(miniScale * g);
          c.spin.rotation.set(0.3 + py * 0.25, -0.2 + px * 0.6 + turn * 3, 0);
        } else {
          c.root.position.set(anchor.x, anchor.y - away * visH * 0.55, 0);
          c.root.scale.setScalar(anchor.scale * (0.55 + 0.45 * grow));
          // the model turns as it arrives, and follows the pointer afterwards
          c.spin.rotation.set(0.27 + py * 0.2, away * 1.7 - 0.12 + px * 0.45 + turn, 0);
        }
        const active = beat.chapter === k;
        const onIntro = beat.chapter === 0;
        c.update(time, active ? beat.step : onIntro ? Math.floor(time / 3 + i) % 4 : 0, active ? beat.k : onIntro ? (time / 3 + i) % 1 : 1);
        c.root.updateWorldMatrix(true, true);
        const project = (v: THREE.Vector3, show: number) => {
          v.project(camera);
          return { x: ((v.x + 1) / 2) * width, y: ((1 - v.y) / 2) * height, show };
        };
        if (onIntro) {
          // one status tag under each miniature
          const centre = project(c.root.position.clone(), intro);
          pins[i] = { ...project(new THREE.Vector3(c.root.position.x, c.root.position.y - c.root.scale.x * 3.3, 0), intro), cx: centre.x, cy: centre.y, size: miniPx };
        } else if (active) {
          c.anchors.forEach((o) => pins.push(project(o.getWorldPosition(new THREE.Vector3()), grow)));
        }
      });
      if (width > 1 && height > 1) renderer.render(scene, camera);
      return pins;
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}

export type Scene3D = NonNullable<ReturnType<typeof createScene>>;
