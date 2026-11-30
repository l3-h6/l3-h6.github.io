import { BufferAttribute } from "three";

import type { SkinnedMesh } from "three";

// Clothing colors (sRGB-ish, multiplied with the white matcap).
const JACKET = [0.14, 0.14, 0.16];
const SWEATER = [1, 1, 1];
const DENIM = [0.33, 0.49, 0.72];
const SHOE = [0.12, 0.12, 0.13];

type Look = { color: number[]; inflate: number; open?: boolean } | null;

// The avatar is merged per matcap color ("black", "gray", "skin", "white"), so each vertex is
// classified by its mesh + dominant bone. Bone/height splits were measured from avatar.glb.
const lookFor = (mesh: string, bone: string): Look => {
  const isFoot = /Foot|Toe/.test(bone);
  const isLowerLeg = /LegBone/.test(bone) && !/UpLeg/.test(bone);
  const isHand = /Hand|bone-right-hand/.test(bone);
  const jeans = { color: DENIM, inflate: 0.06 };

  if (mesh === "black") return jeans; // pants
  if (mesh === "gray") {
    if (isFoot) return { color: SHOE, inflate: 0 };
    if (isLowerLeg) return jeans; // old rolled-up cuff
    const isTorso = bone === "spine2Bone" || bone === "hipsBone";
    return { color: JACKET, inflate: 0.02, open: isTorso }; // t-shirt -> jacket (torso front is unzipped in the shader)
  }
  if (mesh === "skin") {
    if (isHand) return null;
    if (bone === "spine2Bone") return { color: SWEATER, inflate: 0.03 }; // neck -> high neck
    if (isLowerLeg || isFoot) return jeans; // bare shins
    return { color: JACKET, inflate: 0.02 }; // bare arms -> long sleeves
  }
  if (mesh === "white") {
    if (isLowerLeg) return jeans; // socks hidden under the jeans
    return null; // white soles stay white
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
  const inflate = new Float32Array(position.count);
  const open = new Float32Array(position.count);

  for (let i = 0; i < position.count; i++) {
    let best = 0;
    for (let k = 1; k < 4; k++) if (weights.getComponent(i, k) > weights.getComponent(i, best)) best = k;
    const bone = bones[joints.getComponent(i, best)]?.name ?? "";

    const look = lookFor(child.name, bone);
    if (!look) continue;
    tint.set([...look.color, 1], i * 4);
    inflate[i] = look.inflate;
    open[i] = look.open ? 1 : 0;
  }

  geometry.setAttribute("aTint", new BufferAttribute(tint, 4));
  geometry.setAttribute("aInflate", new BufferAttribute(inflate, 1));
  geometry.setAttribute("aOpen", new BufferAttribute(open, 1));
};
