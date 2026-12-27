import {
  BoxGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  ShaderMaterial,
  Shape,
  TorusGeometry,
} from "three";
import { resources } from "../../../utils/resources";
import { createMatcapMaterial } from "../../common/materials";
import { room } from ".";
import glowVertexShader from "../../shaders/rgb-glow/vertex.glsl";
import glowFragmentShader from "../../shaders/rgb-glow/fragment.glsl";

import type { BufferGeometry, Material, Object3D, Texture } from "three";

// The back wall is the plane x ≈ -2.69 (where the baked frame/blackboard hang); posters face +x.
const WALL_X = -2.66;

const disposables: { dispose: () => void }[] = [];
const added: Object3D[] = [];
const addToRoom = (object: Object3D) => {
  added.push(object);
  room.group.add(object);
};
const track = <T extends { dispose: () => void }>(item: T): T => {
  disposables.push(item);
  return item;
};

const matcap = (name: string, color?: number): Material => {
  const material = track(createMatcapMaterial(name, color));
  track(material.matcap!);
  return material;
};

const addPoster = (texture: string, z: number, y: number, height: number, width = height * (512 / 704), x = WALL_X) => {
  const map: Texture = resources.items[texture];
  const mesh = new Mesh(track(new PlaneGeometry(width, height)), track(new MeshBasicMaterial({ map })));
  mesh.position.set(x, y, z);
  mesh.rotation.y = Math.PI / 2;
  addToRoom(mesh);
};

const bodyShape = () => {
  // Double-cutaway electric body, y runs toward the neck.
  const s = new Shape();
  s.moveTo(0, -0.32);
  s.bezierCurveTo(0.2, -0.32, 0.32, -0.2, 0.32, -0.05);
  s.bezierCurveTo(0.32, 0.1, 0.2, 0.12, 0.2, 0.2);
  s.bezierCurveTo(0.2, 0.3, 0.3, 0.5, 0.22, 0.55);
  s.bezierCurveTo(0.16, 0.58, 0.1, 0.42, 0.06, 0.38);
  s.lineTo(-0.06, 0.38);
  s.bezierCurveTo(-0.1, 0.45, -0.14, 0.64, -0.2, 0.62);
  s.bezierCurveTo(-0.28, 0.58, -0.2, 0.3, -0.22, 0.2);
  s.bezierCurveTo(-0.22, 0.1, -0.32, 0.1, -0.32, -0.05);
  s.bezierCurveTo(-0.32, -0.2, -0.2, -0.32, 0, -0.32);
  return s;
};

const createGuitar = () => {
  const black = matcap("matcap-black");
  const white = matcap("matcap-white");
  const rosewood = matcap("matcap-white", 0x4a2f22);
  const metal = matcap("matcap-gray", 0xdddddd);

  const guitar = new Group();
  const add = (geometry: BufferGeometry, material: Material, x: number, y: number, z: number) => {
    const mesh = new Mesh(track(geometry), material);
    mesh.position.set(x, y, z);
    guitar.add(mesh);
    return mesh;
  };

  const depth = 0.09;
  add(new ExtrudeGeometry(bodyShape(), { depth, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 3 }), black, 0, 0, 0);

  const front = depth + 0.016;
  add(new BoxGeometry(0.26, 0.42, 0.006), white, -0.05, 0.02, front); // pickguard
  add(new BoxGeometry(0.09, 0.04, 0.012), black, 0, 0.22, front + 0.006); // neck pickup
  add(new BoxGeometry(0.09, 0.04, 0.012), black, 0, 0.06, front + 0.006); // bridge pickup
  add(new BoxGeometry(0.1, 0.03, 0.014), metal, 0, -0.1, front + 0.006); // bridge
  for (const [x, y] of [[0.14, -0.08], [0.17, -0.17], [0.12, -0.22]] as const) {
    add(new CylinderGeometry(0.022, 0.022, 0.025, 16), white, x, y, front + 0.012).rotation.x = Math.PI / 2;
  }

  add(new BoxGeometry(0.08, 0.86, 0.04), rosewood, 0, 0.81, front - 0.01); // neck + fretboard
  add(new BoxGeometry(0.11, 0.24, 0.035), black, 0, 1.35, front - 0.015); // headstock
  for (let i = 0; i < 3; i++) {
    for (const side of [-1, 1]) {
      add(new CylinderGeometry(0.012, 0.012, 0.05, 8), metal, side * 0.075, 1.28 + i * 0.07, front - 0.015).rotation.z =
        Math.PI / 2;
    }
  }
  for (let i = 0; i < 6; i++) {
    add(new BoxGeometry(0.003, 1.33, 0.003), metal, (i - 2.5) * 0.011, 0.57, front + 0.015); // strings
  }

  return guitar;
};

// Two copies of the book on the shelf. The texture holds the cover (left 390px) and the spine (right 122px).
const addBooks = () => {
  const map: Texture = resources.items["book-ddia-texture"];
  const print = track(new MeshBasicMaterial({ map }));
  const pages = matcap("matcap-white", 0xf3ead8);
  const addBook = (depth: number, width: number, z: number, x: number, u0: number, u1: number) => {
    const geometry = track(new BoxGeometry(depth, 0.84, width));
    const uv = geometry.getAttribute("uv");
    for (let i = 0; i < 4; i++) uv.setX(i, u0 + uv.getX(i) * (u1 - u0)); // first 4 vertices = the +x face
    const book = new Mesh(geometry, [print, pages, pages, pages, pages, pages]);
    book.position.set(x, 4.46, z);
    addToRoom(book);
  };
  addBook(0.2, 0.64, 3.76, -2.02, 0, 390 / 512); // cover facing the room
  addBook(0.64, 0.2, 4.21, -2.24, 390 / 512, 1); // spine facing the room
};

const NEON = [0x2dd4bf, 0x22d3ee, 0x38a3f5];

const addPcTower = () => {
  const shell = matcap("matcap-black");
  const glass = track(new MeshBasicMaterial({ color: 0x15172a }));
  const tower = new Group();
  const add = (geometry: BufferGeometry, material: Material, x: number, y: number) => {
    const mesh = new Mesh(track(geometry), material);
    mesh.position.set(x, y, 0);
    tower.add(mesh);
    return mesh;
  };
  add(new BoxGeometry(0.95, 1.14, 0.56), shell, 0, 0.57);
  add(new BoxGeometry(0.02, 1.04, 0.46), glass, 0.475, 0.57);
  NEON.forEach((color, i) => {
    const light = track(new MeshBasicMaterial({ color }));
    const y = 0.9 - i * 0.33;
    add(new TorusGeometry(0.125, 0.02, 8, 32), light, 0.49, y).rotation.y = Math.PI / 2;
    for (let blade = 0; blade < 3; blade++) {
      add(new BoxGeometry(0.01, 0.2, 0.025), light, 0.488, y).rotation.x = (blade * Math.PI) / 3;
    }
  });
  tower.position.set(-1.05, 0, -1.1); // on the floor under the right side of the desk
  addToRoom(tower);
};

const addHeadset = () => {
  const black = matcap("matcap-black");
  const headset = new Group();
  headset.add(new Mesh(track(new TorusGeometry(0.2, 0.028, 10, 32, Math.PI)), black));
  const cup = track(new CylinderGeometry(0.105, 0.105, 0.08, 24));
  const ring = track(new TorusGeometry(0.075, 0.014, 8, 24));
  const light = track(new MeshBasicMaterial({ color: NEON[0] }));
  for (const side of [-1, 1]) {
    const ear = new Mesh(cup, black);
    ear.position.set(side * 0.2, -0.04, 0);
    ear.rotation.z = Math.PI / 2;
    const glow = new Mesh(ring, light);
    glow.position.set(side * 0.243, -0.04, 0);
    glow.rotation.y = Math.PI / 2;
    headset.add(ear, glow);
  }
  headset.position.set(0.6, 1.655, 1.95); // front left of the desk, clear of the penguin
  headset.rotation.y = 2.1;
  addToRoom(headset);
};

const addWallGlow = () => {
  const material = track(
    new ShaderMaterial({
      vertexShader: glowVertexShader,
      fragmentShader: glowFragmentShader,
      transparent: true,
      depthWrite: false,
    }),
  );
  const glow = new Mesh(track(new PlaneGeometry(7, 3.4)), material);
  glow.position.set(WALL_X - 0.02, 2.5, 0.6);
  glow.rotation.y = Math.PI / 2;
  addToRoom(glow);
};

const init = () => {
  // Side by side on the open wall left of the shelf.
  addPoster("poster-zeppelin-texture", 5.6, 3.7, 2.0);
  addPoster("poster-gnr-texture", 7.25, 3.7, 2.0);

  // Inside the baked whiteboard and picture frames.
  addPoster("whiteboard-texture", 0.345, 4.479, 1.84, 3.16, -2.6);
  addPoster("chelsea-crest-texture", -2.89, 3.265, 1.02, 1.18, -2.6);

  addBooks();
  addPcTower();
  addHeadset();
  addWallGlow();

  // Standing on the rug, leaning back against the left end of the desk, front facing the room.
  const guitar = createGuitar();
  guitar.rotation.y = Math.PI / 2;
  guitar.scale.setScalar(1.15);
  const stand = new Group();
  stand.add(guitar);
  stand.position.set(0.95, 0.42, 3.3);
  stand.rotation.z = 0.45;
  addToRoom(stand);
};

const destroy = () => {
  added.forEach((object) => room.group.remove(object));
  added.length = 0;
  disposables.forEach((item) => item.dispose());
  disposables.length = 0;
};

export const decor = { init, destroy };
