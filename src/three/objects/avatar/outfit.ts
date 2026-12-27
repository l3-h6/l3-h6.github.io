import { BufferAttribute } from "three";

import type { SkinnedMesh } from "three";

// Clothing colors (sRGB-ish, multiplied with the white matcap).
const JERSEY = [0.1, 0.27, 0.72];
const TROUSERS = [0.17, 0.16, 0.17];
const SHOE = [0.62, 0.63, 0.66];

type Look = { color: number[]; jersey?: boolean } | null;

// The avatar is merged per matcap color ("black", "gray", "skin", "white"), so each vertex is
// classified by its mesh + dominant bone. null keeps the mesh's own matcap.
const lookFor = (mesh: string, bone: string): Look => {
  if (mesh === "black") return /Leg|hips/.test(bone) ? { color: TROUSERS } : null; // rest: hair, watch
  if (mesh === "gray") {
    if (/Foot|Toe/.test(bone)) return { color: SHOE };
    if (/ForeArm/.test(bone)) return null; // watch dial
    return { color: JERSEY, jersey: bone === "spine2Bone" || bone === "hipsBone" }; // torso carries the print
  }
  return null;
};

export const applyOutfit = (child: SkinnedMesh) => {
  const geometry = child.geometry;
  if (geometry.getAttribute("aTint")) return; // geometry is shared with the loaded resource

  const position = geometry.getAttribute("position");
  const joints = geometry.getAttribute("skinIndex");
  const weights = geometry.getAttribute("skinWeight");
  const bones = child.skeleton.bones;

  const tint = new Float32Array(position.count * 4);
  const jersey = new Float32Array(position.count);

  for (let i = 0; i < position.count; i++) {
    let best = 0;
    for (let k = 1; k < 4; k++) if (weights.getComponent(i, k) > weights.getComponent(i, best)) best = k;
    const bone = bones[joints.getComponent(i, best)]?.name ?? "";

    const look = lookFor(child.name, bone);
    if (!look) continue;
    tint.set([...look.color, 1], i * 4);
    jersey[i] = look.jersey ? 1 : 0;
  }

  geometry.setAttribute("aTint", new BufferAttribute(tint, 4));
  geometry.setAttribute("aJersey", new BufferAttribute(jersey, 1));
};
