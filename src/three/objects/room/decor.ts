import {
  BoxGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshMatcapMaterial,
  PlaneGeometry,
  Shape,
  SRGBColorSpace,
} from "three";
import { resources } from "../../../utils/resources";
import { room } from ".";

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

const matcap = (name: string, color = 0xffffff): Material => {
  // Matcaps are tagged linear for the avatar shaders; MeshMatcapMaterial needs them as sRGB.
  const texture: Texture = track(resources.items[name].clone());
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return track(new MeshMatcapMaterial({ matcap: texture, color }));
};

const addPoster = (texture: string, z: number, y: number, height: number) => {
  const map: Texture = resources.items[texture];
  const width = height * (512 / 704);
  const mesh = new Mesh(track(new PlaneGeometry(width, height)), track(new MeshBasicMaterial({ map })));
  mesh.position.set(WALL_X, y, z);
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

const init = () => {
  // Side by side on the open wall left of the shelf.
  addPoster("poster-zeppelin-texture", 5.6, 3.7, 2.0);
  addPoster("poster-gnr-texture", 7.25, 3.7, 2.0);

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
