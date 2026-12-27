import {
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createMatcapMaterial } from "../../common/materials";

import type { BufferGeometry, Material } from "three";

// Moving or resizing a rack or the desk also needs its soft shadow repainted in contact-shadow.webp.
const RACKS = [
  { x: 3.35, z: -3, height: 1.75, rotation: 0.12 },
  { x: 4.6, z: -3.3, height: 2.6, rotation: 0 },
  { x: 5.85, z: -3.1, height: 2.2, rotation: -0.12 },
];
const RACK_WIDTH = 1.15;
const RACK_DEPTH = 1.05;
const UNIT_HEIGHT = 0.21;
const VENTS = 6;
const LEDS = 3;
const LED_COLORS = [0x34e0a1, 0x22d3ee, 0x34e0a1, 0x38a3f5];
const LED_WARNING = 0xffb43a;

const createRacks = () => {
  const racks = new Group();
  const shell = createMatcapMaterial("matcap-white", 0x2c303c);
  const inside = new MeshBasicMaterial({ color: 0x171a26 });

  const units: Matrix4[] = [];
  const vents: Matrix4[] = [];
  const leds: Matrix4[] = [];

  RACKS.forEach(({ x, z, height, rotation }) => {
    const rack = new Group();
    rack.position.set(x, 0, z);
    rack.rotation.y = rotation;
    rack.updateMatrix();

    const body = new Mesh(new RoundedBoxGeometry(RACK_WIDTH, height, RACK_DEPTH, 3, 0.05), shell);
    body.position.y = height / 2;
    const panel = new Mesh(new PlaneGeometry(0.98, height - 0.2), inside);
    panel.position.set(0, height / 2, RACK_DEPTH / 2 + 0.002);
    rack.add(body, panel);
    racks.add(rack);

    const place = (list: Matrix4[], px: number, py: number, pz: number) =>
      list.push(new Matrix4().makeTranslation(px, py, pz).premultiply(rack.matrix));

    const count = Math.floor((height - 0.2) / UNIT_HEIGHT);
    const bottom = (height - (count - 1) * UNIT_HEIGHT) / 2;
    for (let i = 0; i < count; i++) {
      const y = bottom + i * UNIT_HEIGHT;
      place(units, 0, y, RACK_DEPTH / 2 + 0.02);
      for (let k = 0; k < VENTS; k++) place(vents, -0.38 + k * 0.075, y, RACK_DEPTH / 2 + 0.041);
      for (let k = 0; k < LEDS; k++) place(leds, 0.38 - k * 0.07, y, RACK_DEPTH / 2 + 0.042);
    }
  });

  const addInstances = (
    geometry: BufferGeometry,
    material: Material,
    matrices: Matrix4[],
    color: (i: number) => number,
  ) => {
    const instances = new InstancedMesh(geometry, material, matrices.length);
    matrices.forEach((matrix, i) => {
      instances.setMatrixAt(i, matrix);
      instances.setColorAt(i, new Color(color(i)));
    });
    racks.add(instances);
  };

  addInstances(new RoundedBoxGeometry(0.92, 0.17, 0.04, 2, 0.015), createMatcapMaterial("matcap-white"), units, (i) =>
    i % 5 === 2 ? 0x4a5a86 : 0x434958,
  );
  addInstances(new PlaneGeometry(0.045, 0.08), new MeshBasicMaterial(), vents, () => 0x23262f);
  addInstances(new CircleGeometry(0.021, 12), new MeshBasicMaterial(), leds, (i) =>
    i % 13 === 5 ? LED_WARNING : LED_COLORS[(i + Math.floor(i / LEDS)) % LED_COLORS.length]!,
  );

  return racks;
};

const createScreenTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 304;
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#141826";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.font = "bold 54px monospace";
  context.fillStyle = "#e6ebf5";
  context.fillText("$ uptime", 36, 90);
  context.fillStyle = "#34e0a1";
  context.fillText("all systems up", 36, 170);
  context.fillText("_", 36, 240);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
};

const createLaptop = () => {
  const desk = new Group();
  const wood = createMatcapMaterial("matcap-white", 0xb8895e);
  const metal = createMatcapMaterial("matcap-white", 0x9aa3b2);

  const crate = new Mesh(new RoundedBoxGeometry(1.1, 0.55, 0.8, 3, 0.05), wood);
  crate.position.y = 0.275;
  const base = new Mesh(new RoundedBoxGeometry(0.85, 0.04, 0.55, 2, 0.018), metal);
  base.position.set(0, 0.57, 0.08);
  const keys = new Mesh(new BoxGeometry(0.72, 0.004, 0.26), new MeshBasicMaterial({ color: 0x3a4152 }));
  keys.position.set(0, 0.591, 0.0);

  const lid = new Group();
  lid.position.set(0, 0.585, -0.19);
  lid.rotation.x = -0.25;
  const cover = new Mesh(new RoundedBoxGeometry(0.85, 0.55, 0.035, 2, 0.016), metal);
  cover.position.y = 0.275;
  const screen = new Mesh(new PlaneGeometry(0.78, 0.463), new MeshBasicMaterial({ map: createScreenTexture() }));
  screen.position.set(0, 0.28, 0.019);
  lid.add(cover, screen);

  desk.add(crate, base, keys, lid);
  desk.position.set(3.4, 0, 0.7);
  desk.rotation.y = -0.35;
  return desk;
};

const createCable = (color: number, offset: number) => {
  const curve = new CatmullRomCurve3([
    new Vector3(3.3 + offset, 0.35, -2.43),
    new Vector3(3.15 + offset, 0.04, -2),
    new Vector3(3.05 + offset * 2, 0.04, -1.1),
    new Vector3(3.3 + offset, 0.04, -0.2),
    new Vector3(3.35 + offset, 0.3, 0.27),
    new Vector3(3.4 + offset, 0.57, 0.42),
  ]);
  return new Mesh(new TubeGeometry(curve, 48, 0.025, 8), createMatcapMaterial("matcap-white", color));
};

export const createServerRacks = () => {
  const group = new Group();
  group.add(createRacks(), createLaptop(), createCable(0x22a6d8, 0), createCable(0xe0ab3a, 0.12));

  // Laid out facing the camera; this undoes the contact group's own offset and turn.
  group.position.set(-1, 0, 0).applyAxisAngle(new Vector3(0, 1, 0), 0.8);
  group.rotation.y = 0.8;
  return group;
};
