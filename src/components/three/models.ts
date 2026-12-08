import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PointLight,
  Points,
  ShaderMaterial,
  RingGeometry,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  MathUtils,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { seededRandom } from "@/utils/mission";

export type ModelKind = "flower" | "gift";
export type ModelFrame = {
  time: number;
  delta: number;
  value: number;
  rotation: number;
  immediate: boolean;
};
type Model = { root: Group; update: (frame: ModelFrame) => void };

function softMaterial(color: number, roughness = 0.65, metalness = 0.03) {
  return new MeshStandardMaterial({
    color,
    roughness,
    metalness,
    side: DoubleSide,
  });
}

function solid(
  geometry: BufferGeometry,
  material: MeshStandardMaterial | MeshBasicMaterial,
  x = 0,
  y = 0,
  z = 0,
) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  return mesh;
}

type BladeStyle = {
  length: number;
  width: number;
  curl: number;
  variant: number;
  leaf?: boolean;
};

function botanicalBlade({
  length,
  width,
  curl,
  variant,
  leaf = false,
}: BladeStyle) {
  const vertices: number[] = [];
  const colors: number[] = [];
  const triangles: number[] = [];
  const uSegments = 24;
  const vSegments = 10;
  const base = new Color(leaf ? 0x344c24 : 0xcc6512);
  const middle = new Color(leaf ? 0x618941 : 0xfcb427);
  const edgeColor = new Color(leaf ? 0xb1ba6b : 0xffd867);
  const vein = new Color(leaf ? 0x9ba856 : 0xffe080);
  const painted = new Color();
  const asymmetry = Math.sin(variant * 4.17);
  for (let i = 0; i <= uSegments; i++) {
    const u = i / uSegments;
    const envelope = Math.max(
      0.009,
      Math.sin(Math.PI * u ** (leaf ? 0.8 : 1.14)) ** (leaf ? 0.83 : 0.78),
    );
    for (let j = 0; j <= vSegments; j++) {
      const v = (j / vSegments) * 2 - 1;
      const serration = leaf
        ? 1 + 0.065 * Math.sin(u * 144 + v * 1.5) * v ** 4
        : 1;
      const ripple = Math.sin(u * 27 + variant * 2 + v * 3) * v ** 4;
      const cross = width * envelope * v * serration;
      const bend = u ** 1.6 * width * asymmetry * 0.45;
      const relief = Math.cos(v * 16 + u * 4.3) * 0.018;
      vertices.push(
        u * length,
        cross + bend,
        curl *
          (Math.sin(u * Math.PI) * 0.46 -
            u ** 2 * (0.7 + asymmetry * 0.2) +
            v ** 2 * envelope * 0.56 +
            ripple * 0.1 +
            relief * envelope),
      );

      const ribs = Math.max(
        0,
        Math.cos(leaf ? u * 69 - Math.abs(v) * 7 : v * 28 + u * 4.5),
      );
      painted.lerpColors(base, middle, MathUtils.smoothstep(u, 0.02, 0.48));
      painted.lerp(
        edgeColor,
        MathUtils.smoothstep(u, 0.58, 1) * 0.46 + Math.abs(v) ** 3 * 0.19,
      );
      painted.lerp(vein, ribs ** 7 * envelope * (leaf ? 0.32 : 0.13));
      if (leaf) painted.lerp(vein, Math.max(0, 1 - Math.abs(v) * 8) * 0.46);
      painted.multiplyScalar(0.94 + 0.09 * Math.cos(v * 4 + u * 7 + variant));
      colors.push(painted.r, painted.g, painted.b);

      if (i === uSegments || j === vSegments) continue;
      const a = i * (vSegments + 1) + j;
      const b = a + vSegments + 1;
      triangles.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  return geometry;
}

function makeHead(scale = 1) {
  const root = new Group();
  const firstPetal = new MeshStandardMaterial({
    vertexColors: true,
    side: DoubleSide,
    roughness: 0.62,
  });
  const rearPetal = firstPetal.clone();
  rearPetal.color.set(0xe4a95c);
  const small = scale < 0.8;
  const variants = [0, 1, 2, 3, 4];
  const outerShapes = variants.map((variant) =>
    botanicalBlade({
      length: 0.85 + Math.sin(variant * 2.5) * 0.055,
      width: 0.111 + Math.cos(variant * 3.26) * 0.019,
      curl: 0.23 + variant * 0.023,
      variant,
    }),
  );
  const innerShapes = variants.map((variant) =>
    botanicalBlade({
      length: 0.67 + Math.cos(variant * 1.77) * 0.052,
      width: 0.107 + Math.sin(variant * 2.44) * 0.015,
      curl: 0.24 + variant * 0.019,
      variant: variant + 5,
    }),
  );
  const random = seededRandom(8726);
  const petals: {
    hinge: Group;
    delay: number;
    inner: boolean;
    angle: number;
  }[] = [];

  for (const inner of [false, true]) {
    const count = inner ? (small ? 12 : 18) : small ? 16 : 22;
    for (let i = 0; i < count; i++) {
      const angle =
        ((i + random() * 0.33) * Math.PI * 2) / count + (inner ? 0.16 : 0);
      const hinge = new Group();
      const swivel = new Group();
      swivel.rotation.z = angle;
      swivel.position.z = inner ? 0.055 : -0.075;
      const shape = solid(
        (inner ? innerShapes : outerShapes)[i % variants.length],
        inner ? firstPetal : rearPetal,
        0.205,
      );
      shape.scale.set(0.91 + random() * 0.18, 0.84 + random() * 0.23, 1);
      hinge.add(shape);
      swivel.add(hinge);
      root.add(swivel);
      const delay =
        (inner ? 0.16 : 0.01) + (i / count) * 0.15 + random() * 0.12;
      petals.push({ hinge, delay, inner, angle });
    }
  }

  const disk = solid(
    new SphereGeometry(0.362, 36, 22),
    softMaterial(0x4e2c17, 0.89),
    0,
    0,
    0.067,
  );
  disk.scale.z = 0.48;
  root.add(disk);

  if (!small) {
    const sepal = botanicalBlade({
      length: 0.41,
      width: 0.085,
      curl: 0.17,
      variant: 9,
      leaf: true,
    });
    const calyx = new MeshStandardMaterial({
      vertexColors: true,
      side: DoubleSide,
      roughness: 0.84,
    });
    for (let i = 0; i < 8; i++) {
      const group = new Group();
      group.rotation.set(0, 0, (i * Math.PI) / 4);
      const blade = solid(sepal, calyx, 0.06, 0, -0.14);
      blade.rotation.y = 0.45;
      group.add(blade);
      root.add(group);
    }
  }

  const colors = [0x7e441e, 0xbd783c, 0xe3a43b, 0xf7c865].map(
    (value) => new Color(value),
  );
  const seeds = new InstancedMesh(
    new SphereGeometry(0.016, 6, 5),
    softMaterial(0xffffff, 0.7),
    small ? 137 : 284,
  );
  const marker = new Object3D();
  for (let i = 0; i < seeds.count; i++) {
    const radius = Math.sqrt(i / seeds.count) * 0.347;
    const angle = i * 2.3999632;
    marker.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      0.238 - radius ** 2 * 1.02,
    );
    marker.rotation.z = angle - 0.55;
    marker.scale.set(
      0.89 + random() * 0.45,
      0.47 + random() * 0.2,
      0.44 + (i / seeds.count) * 0.46,
    );
    marker.updateMatrix();
    seeds.setMatrixAt(i, marker.matrix);
    const tint = Math.floor(random() * (i / seeds.count > 0.73 ? 4 : 3));
    seeds.setColorAt(i, colors[tint]);
  }
  root.add(seeds);
  root.scale.setScalar(scale);

  return {
    root,
    unfold(amount: number, time = 0) {
      for (const { hinge, delay, inner, angle } of petals) {
        const open = MathUtils.smoothstep(amount, delay, delay + 0.55);
        const breath = 0.043 * open * Math.sin(time * 1.1 + angle * 2.4);
        hinge.rotation.y =
          -1.57 * (1 - open) +
          (inner ? -0.12 : 0.1 * Math.sin(angle * 3)) +
          breath;
        hinge.rotation.x = Math.sin(angle * 2.7) * (0.24 + open * 0.13);
        hinge.rotation.z = (1 - open) * 0.18 * Math.sin(angle);
        hinge.scale.setScalar(0.18 + 0.82 * open);
      }
    },
  };
}

function makePollen(
  count: number,
  radius: number,
  height: number,
  tint: number,
) {
  const random = seededRandom(729);
  const geometry = new BufferGeometry();
  const position = new Float32BufferAttribute(new Float32Array(count * 3), 3);
  const life = new Float32BufferAttribute(new Float32Array(count), 1);
  const source = Array.from({ length: count }, () => ({
    angle: random() * Math.PI * 2,
    radius: (0.2 + random() ** 0.8 * 0.8) * radius,
    height: random(),
    speed: 0.035 + random() * 0.052,
    scale: 0.45 + random() ** 2 * 1.5,
  }));
  geometry.setAttribute("position", position);
  geometry.setAttribute("aLife", life);
  geometry.setAttribute(
    "aSize",
    new Float32BufferAttribute(
      source.map((grain) => grain.scale),
      1,
    ),
  );
  const material = new ShaderMaterial({
    uniforms: { uTint: { value: new Color(tint) }, uStrength: { value: 0 } },
    vertexShader: `
      attribute float aLife;
      attribute float aSize;
      varying float vLife;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = max(1.3, 14.0 * aSize / -eye.z);
        vLife = aLife;
      }
    `,
    fragmentShader: `
      uniform vec3 uTint;
      uniform float uStrength;
      varying float vLife;
      void main() {
        float radius = length(gl_PointCoord * 2.0 - 1.0);
        float softEdge = 1.0 - smoothstep(0.0, 1.0, radius);
        float core = 1.0 - smoothstep(0.0, 0.37, radius);
        gl_FragColor = vec4(mix(uTint, vec3(1.0, 0.93, 0.72), core), (softEdge * 0.47 + core * 0.53) * vLife * uStrength);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const root = new Points(geometry, material);
  root.frustumCulled = false;
  return {
    root,
    update(time: number, strength: number, lift = 0) {
      material.uniforms.uStrength.value = 0.96 * strength;
      root.visible = strength > 0.035;
      if (!root.visible) return;
      source.forEach((grain, i) => {
        const orbit = grain.angle + time * (0.17 + grain.speed);
        const y = (grain.height + time * grain.speed) % 1;
        const r =
          grain.radius *
          (0.82 + Math.sin(y * 4 + grain.angle) * 0.27 + lift * 0.38);
        position.setXYZ(
          i,
          Math.cos(orbit) * r,
          y * height,
          Math.sin(orbit) * r,
        );
        life.setX(
          i,
          Math.sin(y * Math.PI) *
            (0.57 + Math.sin(time * 1.6 + grain.angle) * 0.39),
        );
      });
      position.needsUpdate = true;
      life.needsUpdate = true;
    },
  };
}

function platform(radius: number, color: number) {
  const group = new Group();
  const surface = solid(
    new CylinderGeometry(radius * 0.95, radius, 0.14, 55),
    softMaterial(color, 0.72, 0.24),
    0,
    -0.08,
  );
  surface.receiveShadow = true;
  const ring = new Mesh(
    new RingGeometry(radius * 1.03, radius * 1.042, 70),
    new MeshBasicMaterial({
      color: 0xdeae57,
      side: DoubleSide,
      transparent: true,
      opacity: 0.65,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -0.015;
  group.add(surface, ring);
  return group;
}

function plantingBed() {
  const root = new Group();
  const ground = new SphereGeometry(1, 38, 14);
  const position = ground.getAttribute("position");
  const colors: number[] = [];
  const soil = new Color(0x302a24);
  const clay = new Color(0x4f4531);
  const tint = new Color();
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i);
    const ripple =
      1 +
      0.041 * Math.sin(x * 7.4 + z * 9.1) +
      0.027 * Math.sin(z * 11.2 - x * 3.1);
    position.setXYZ(i, x * ripple * 1.04, (y - 1) * 0.101, z * ripple * 0.74);
    tint.lerpColors(
      soil,
      clay,
      0.5 + 0.23 * Math.sin(x * 13) * Math.cos(z * 15),
    );
    colors.push(tint.r, tint.g, tint.b);
  }
  ground.setAttribute("color", new Float32BufferAttribute(colors, 3));
  ground.computeVertexNormals();
  const earth = solid(
    ground,
    new MeshStandardMaterial({ vertexColors: true, roughness: 0.96 }),
  );
  earth.receiveShadow = true;
  root.add(earth);
  const random = seededRandom(432);
  const grit = new InstancedMesh(
    new SphereGeometry(0.03, 5, 4),
    softMaterial(0x76694d, 0.89),
    47,
  );
  const pebble = new Object3D();
  const tones = [0xa39675, 0x544832, 0x7c6c52].map((color) => new Color(color));
  for (let i = 0; i < grit.count; i++) {
    const radius = Math.sqrt(random()) * 0.98;
    const theta = random() * Math.PI * 2;
    pebble.position.set(
      radius * Math.cos(theta),
      (Math.sqrt(1 - radius * radius) - 1) * 0.101,
      radius * Math.sin(theta) * 0.74,
    );
    pebble.rotation.set(random(), random() * 6, random());
    const scale = 0.19 + random() ** 1.6 * 0.56;
    pebble.scale.set(scale * 1.5, scale * 0.62, scale);
    pebble.updateMatrix();
    grit.setMatrixAt(i, pebble.matrix);
    grit.setColorAt(i, tones[i % tones.length]);
  }
  root.add(grit);
  return root;
}

function makeFlower(count: number, initial: number): Model {
  const root = new Group();
  root.add(plantingBed());
  const plant = new Group();
  root.add(plant);

  const stalkPath = new CatmullRomCurve3([
    new Vector3(0, 0, 0),
    new Vector3(-0.09, 0.66, 0.055),
    new Vector3(0.08, 1.31, 0),
    new Vector3(0.03, 1.92, 0.025),
    new Vector3(0, 2.33, 0.018),
  ]);
  plant.add(
    solid(
      new TubeGeometry(stalkPath, 39, 0.045, 9, false),
      softMaterial(0x6e9149),
    ),
  );
  const leaves = [
    { x: -0.06, y: 0.64, turn: 2.52, twist: 0.8, size: 0.8 },
    { x: 0.05, y: 0.96, turn: 0.41, twist: -0.53, size: 1.03 },
    { x: 0.07, y: 1.34, turn: 2.73, twist: -0.55, size: 0.92 },
    { x: 0.055, y: 1.65, turn: 0.52, twist: 0.64, size: 0.68 },
  ].map(({ x, y, turn, twist, size }, index) => {
    const group = new Group();
    group.position.set(x, y, 0.035);
    group.rotation.set(twist, -0.16 + index * 0.1, turn);
    const shape = solid(
      botanicalBlade({
        length: size,
        width: 0.31 * size,
        curl: 0.39,
        variant: index + 2,
        leaf: true,
      }),
      new MeshStandardMaterial({
        vertexColors: true,
        side: DoubleSide,
        roughness: 0.76,
      }),
    );
    group.add(shape);
    plant.add(group);
    return { group, turn, twist };
  });

  const bud = solid(
    new SphereGeometry(0.235, 20, 13),
    softMaterial(0x8d8133),
    0.015,
    2.34,
    0.04,
  );
  bud.scale.set(0.8, 1.05, 0.78);
  plant.add(bud);

  const head = makeHead();
  head.root.position.set(0, 2.32, 0.075);
  head.root.rotation.x = -0.1;
  plant.add(head.root);

  const seed = new Group();
  const shell = solid(
    new SphereGeometry(0.19, 26, 16),
    softMaterial(0xa0662a, 0.42, 0.16),
  );
  shell.scale.set(0.61, 1.37, 0.49);
  seed.add(shell);
  for (const sign of [-1, 1]) {
    const groove = new CatmullRomCurve3([
      new Vector3(0, -0.24, 0.03),
      new Vector3(0.055 * sign, -0.11, 0.084),
      new Vector3(0.061 * sign, 0.07, 0.078),
      new Vector3(0, 0.244, 0.036),
    ]);
    seed.add(
      solid(
        new TubeGeometry(groove, 15, 0.012, 6, false),
        softMaterial(0xe2b05a),
      ),
    );
  }
  root.add(seed);
  const pollen = makePollen(count, 1.42, 3.32, 0xffbf56);
  const dew = makePollen(
    Math.max(13, Math.round(count * 0.48)),
    0.71,
    2.35,
    0x92c9ff,
  );
  root.add(pollen.root, dew.root);
  let growth = initial;

  return {
    root,
    update({ time, delta, value, rotation, immediate }) {
      growth = immediate
        ? value
        : MathUtils.damp(growth, value, value === 1 ? 3.7 : 3.25, delta);
      const stem = MathUtils.clamp(
        MathUtils.mapLinear(growth, 0.19, 3, 0, 1),
        0.001,
        1,
      );
      plant.visible = growth > 0.17;
      plant.scale.y = stem;
      plant.rotation.z = Math.sin(time * 0.91) * 0.037 * stem;
      plant.rotation.y = rotation;
      leaves.forEach(({ group, turn, twist }, index) => {
        const unfurl = MathUtils.smoothstep(
          growth,
          0.68 + index * 0.18,
          1.7 + index * 0.18,
        );
        group.scale.set(
          Math.max(0.001, unfurl),
          Math.max(0.001, unfurl ** 1.6),
          unfurl,
        );
        group.rotation.z =
          turn + (1 - unfurl) * 0.42 + Math.sin(time * 0.82 + index) * 0.053;
        group.rotation.x = twist + Math.sin(time + index) * 0.065;
      });
      bud.visible = growth > 1.1 && growth < 2.59;
      const bloom = MathUtils.smoothstep(growth, 2.02, 2.89);
      head.root.visible = bloom > 0.01;
      head.root.scale.setScalar(0.23 + 0.77 * bloom);
      head.unfold(bloom, time);
      seed.visible = growth < 0.87;
      seed.position.y =
        1.42 +
        Math.sin(time * 2.1) * 0.105 -
        MathUtils.smoothstep(growth, 0, 0.79) * 1.37;
      seed.rotation.set(-0.14, time * 0.64 + rotation, -0.31);
      seed.scale.setScalar(1 - MathUtils.smoothstep(growth, 0.26, 0.86) * 0.87);
      const water =
        MathUtils.smoothstep(growth, 1.02, 1.39) *
        (1 - MathUtils.smoothstep(growth, 1.63, 2.04));
      dew.update(time * 2.2, water * 0.7);
      pollen.update(time, 0.12 + bloom * 0.83, bloom);
    },
  };
}

function releaseRibbon(side: number, material: MeshStandardMaterial) {
  const tied = new CatmullRomCurve3([
    new Vector3(0, 0.018, 0),
    new Vector3(side * 0.26, 0.3, -0.06),
    new Vector3(side * 0.52, 0.36, 0.05),
    new Vector3(side * 0.68, 0.23, 0.14),
    new Vector3(side * 0.47, 0.09, 0.16),
    new Vector3(side * 0.04, 0.032, 0.13),
    new Vector3(side * 0.55, -0.03, 0.58),
  ]);
  const loose = new CatmullRomCurve3([
    new Vector3(side * 0.24, 0.02, 0),
    new Vector3(side * 0.59, 0.08, 0.17),
    new Vector3(side * 0.94, 0.29, 0.19),
    new Vector3(side * 1.18, 0.22, 0.34),
    new Vector3(side * 1.32, -0.045, 0.42),
    new Vector3(side * 1.42, -0.28, 0.22),
    new Vector3(side * 1.62, -0.57, 0.39),
  ]);
  const samples = 36;
  const bands = 5;
  const center = new Vector3();
  const lateral = new Vector3();
  const tangent = new Vector3();
  const guide = new Vector3(0, 0, 1);
  const normal = new Vector3();
  const vertex = new Vector3();
  function strip(path: CatmullRomCurve3, opened: boolean) {
    const values: number[] = [];
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      path.getPoint(t, center);
      path.getTangent(t, tangent).normalize();
      lateral.crossVectors(guide, tangent).normalize();
      lateral.applyAxisAngle(
        tangent,
        side * (opened ? 1.85 : 0.63) * Math.sin(t * 5),
      );
      normal.crossVectors(lateral, tangent).normalize();
      for (let j = 0; j <= bands; j++) {
        const lane = (j / bands) * 2 - 1;
        const fold = Math.cos(lane * Math.PI * 0.48) * (opened ? 0.02 : 0.015);
        const tip =
          MathUtils.smoothstep(t, 0.89, 1) * (1 - Math.abs(lane)) * 0.08;
        vertex
          .copy(center)
          .addScaledVector(
            lateral,
            lane * (0.087 + Math.sin(t * Math.PI) * 0.035),
          )
          .addScaledVector(normal, fold)
          .addScaledVector(tangent, -tip);
        values.push(vertex.x, vertex.y, vertex.z);
      }
    }
    return values;
  }

  const resting = strip(tied, false);
  const released = strip(loose, true);
  const geometry = new BufferGeometry();
  const position = new Float32BufferAttribute(resting, 3);
  const indices: number[] = [];
  for (let i = 0; i < samples; i++) {
    for (let j = 0; j < bands; j++) {
      const a = i * (bands + 1) + j;
      const b = a + bands + 1;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  geometry.setAttribute("position", position);
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = solid(geometry, material, 0, 0.141, 0.825);
  mesh.frustumCulled = false;
  let previous = 0;
  return {
    mesh,
    untie(amount: number) {
      if (amount === previous) return;
      previous = amount;
      for (let i = 0; i < resting.length; i++) {
        position.array[i] = MathUtils.lerp(resting[i], released[i], amount);
      }
      position.needsUpdate = true;
      geometry.computeVertexNormals();
    },
  };
}

function makeGift(count: number, initial: number): Model {
  const root = new Group();
  root.add(platform(1.3, 0x101b2a));
  const body = new Group();
  const blue = new MeshStandardMaterial({
    color: 0x203a65,
    roughness: 0.37,
    metalness: 0.34,
    emissive: 0x0c1525,
    emissiveIntensity: 0.13,
  });
  const insetBlue = softMaterial(0x12213f, 0.9, 0.04);
  const ribbon = softMaterial(0xeab656, 0.32, 0.44);
  const gold = softMaterial(0xc99844, 0.3, 0.65);
  const portrait = softMaterial(0x936835, 0.34, 0.58);
  const hingedLining = softMaterial(0x25324f, 0.82, 0.13);
  const bodyHeight = 1.07;
  const side = 1.62;

  body.add(
    solid(new RoundedBoxGeometry(1.65, 0.17, 1.65, 2, 0.031), blue, 0, 0.083),
  );
  body.add(solid(new BoxGeometry(1.61, 0.012, 1.61), gold, 0, 0.125));
  for (const direction of [-1, 1]) {
    body.add(
      solid(
        new RoundedBoxGeometry(side, bodyHeight, 0.105, 1, 0.018),
        blue,
        0,
        0.63,
        direction * 0.755,
      ),
      solid(
        new RoundedBoxGeometry(0.105, bodyHeight, 1.48, 1, 0.018),
        blue,
        direction * 0.755,
        0.63,
        0,
      ),
      solid(
        new BoxGeometry(side - 0.025, 0.021, 0.068),
        gold,
        0,
        1.142,
        direction * 0.756,
      ),
      solid(
        new BoxGeometry(0.068, 0.021, side - 0.025),
        gold,
        direction * 0.756,
        1.142,
        0,
      ),
      solid(
        new RoundedBoxGeometry(0.19, bodyHeight, 0.017, 1, 0.006),
        ribbon,
        0,
        0.63,
        direction * 0.813,
      ),
      solid(
        new RoundedBoxGeometry(0.017, bodyHeight, 0.19, 1, 0.006),
        ribbon,
        direction * 0.813,
        0.63,
        0,
      ),
    );
    for (const x of [-0.375, 0.375]) {
      body.add(
        solid(
          new BoxGeometry(0.423, 0.761, 0.006),
          insetBlue,
          x,
          0.632,
          direction * 0.809,
        ),
      );
    }
  }
  const medal = new Group();
  medal.position.set(0.433, 0.65, 0.816);
  const disc = solid(new CylinderGeometry(0.127, 0.127, 0.011, 26), portrait);
  disc.rotation.x = Math.PI / 2;
  medal.add(
    disc,
    solid(new TorusGeometry(0.112, 0.009, 4, 25), gold, 0, 0, 0.006),
  );
  const reliefLeaves = new InstancedMesh(
    new SphereGeometry(0.024, 7, 5),
    gold,
    12,
  );
  const petal = new Object3D();
  for (let i = 0; i < reliefLeaves.count; i++) {
    const angle = (i * Math.PI * 2) / reliefLeaves.count;
    petal.position.set(Math.cos(angle) * 0.061, Math.sin(angle) * 0.061, 0.009);
    petal.rotation.z = angle;
    petal.scale.set(1.34, 0.57, 0.34);
    petal.updateMatrix();
    reliefLeaves.setMatrixAt(i, petal.matrix);
  }
  medal.add(
    reliefLeaves,
    solid(new SphereGeometry(0.034, 12, 7), gold, 0, 0, 0.006),
  );
  body.add(medal);

  const hinge = new Group();
  hinge.position.set(0, 1.17, -0.825);
  hinge.add(
    solid(
      new RoundedBoxGeometry(1.75, 0.205, 1.75, 2, 0.039),
      blue,
      0,
      0.015,
      0.825,
    ),
    solid(
      new RoundedBoxGeometry(1.759, 0.025, 1.759, 1, 0.012),
      gold,
      0,
      -0.055,
      0.825,
    ),
    solid(
      new RoundedBoxGeometry(1.64, 0.026, 1.64, 1, 0.012),
      hingedLining,
      0,
      -0.096,
      0.825,
    ),
    solid(
      new RoundedBoxGeometry(1.72, 0.018, 0.203, 1, 0.007),
      ribbon,
      0,
      0.122,
      0.825,
    ),
    solid(
      new RoundedBoxGeometry(0.203, 0.019, 1.72, 1, 0.007),
      ribbon,
      0,
      0.124,
      0.825,
    ),
  );

  const ribbons = [-1, 1].map((side) => releaseRibbon(side, ribbon));
  for (const satin of ribbons) hinge.add(satin.mesh);
  const knot = solid(new SphereGeometry(0.135, 14, 9), ribbon, 0, 0.171, 0.825);
  knot.scale.set(0.72, 0.55, 0.82);
  hinge.add(knot);
  body.add(hinge);

  const lining = solid(
    new BoxGeometry(1.48, 0.02, 1.48),
    insetBlue,
    0,
    0.37,
    0,
  );
  const inlay = solid(
    new RoundedBoxGeometry(1.39, 0.014, 1.39, 1, 0.007),
    new MeshBasicMaterial({ color: 0xffd48f, transparent: true, opacity: 0 }),
    0,
    0.398,
    0,
  );
  const glow = new PointLight(0xffc46c, 0, 2.8, 1.8);
  glow.position.set(0, 1.02, 0.08);
  body.add(lining, inlay, glow);

  const bloom = makeHead(0.52);
  bloom.root.position.z = 0.29;
  body.add(bloom.root);
  root.add(body);
  const sparks = makePollen(count, 1.43, 2.8, 0xffc879);
  root.add(sparks.root);
  let open = initial;

  return {
    root,
    update({ time, delta, value, immediate }) {
      const travel = Math.min(Math.abs(value - open), delta / 1.85);
      open = immediate ? value : open + Math.sign(value - open) * travel;
      body.rotation.y = 0.48 + Math.sin(time * 0.43) * 0.095 - open * 0.14;
      const release = MathUtils.smoothstep(open, 0.02, 0.46);
      const lift = MathUtils.smoothstep(open, 0.29, 0.86);
      const light = MathUtils.smoothstep(open, 0.37, 0.64);
      const emergence = MathUtils.smoothstep(open, 0.44, 0.98);
      hinge.rotation.x = -lift * 1.21;
      ribbons.forEach((ribbon, i) => {
        ribbon.untie(release);
        ribbon.mesh.rotation.z =
          Math.sin(release * Math.PI) * (i ? -0.24 : 0.24);
      });
      knot.scale.set(
        0.72 * (1 - release * 0.72),
        0.55 * (1 - release * 0.86),
        0.82 * (1 - release * 0.65),
      );
      bloom.root.visible = emergence > 0.015;
      bloom.root.position.y =
        0.83 + emergence * 0.91 + Math.sin(time * 1.25) * emergence * 0.042;
      bloom.root.rotation.y = -body.rotation.y * emergence;
      bloom.root.scale.setScalar(0.12 + emergence * 0.43);
      bloom.unfold(emergence, time);
      inlay.material.opacity = light * 0.88;
      glow.intensity = light * 5.7;
      sparks.update(time + emergence * 1.4, 0.13 + light * 0.79, light);
    },
  };
}

export function makeModel(kind: ModelKind, count: number, initial: number) {
  return kind === "flower"
    ? makeFlower(count, initial)
    : makeGift(count, initial);
}
