import { MeshBasicMaterial, MeshMatcapMaterial, ShaderMaterial, SRGBColorSpace } from "three";
import { contactTint, roomTint } from "./colors";
import { resources } from "../../utils/resources";
import shadowVertexShader from "../shaders/shadow-catcher/vertex.glsl";
import shadowFragmentShader from "../shaders/shadow-catcher/fragment.glsl";

import type { Material, Texture } from "three";

let roomMaterial: Material | null = null;
let contactMaterial: Material | null = null;
let shadowMaterial: ShaderMaterial | null = null;

export const getRoomMaterial = (): Material => {
  if (roomMaterial) return roomMaterial;
  const texture = resources.items["room-texture"];
  texture.flipY = false;

  roomMaterial = new MeshBasicMaterial({ map: texture, color: roomTint });

  return roomMaterial;
};

export const getContactMaterial = (): Material => {
  if (contactMaterial) return contactMaterial;
  const texture = resources.items["contact-texture"];
  texture.flipY = false;

  contactMaterial = new MeshBasicMaterial({ map: texture, color: contactTint });

  return contactMaterial;
};

export const createMatcapMaterial = (name: string, color = 0xffffff): MeshMatcapMaterial => {
  // Matcaps are tagged linear for the avatar shaders; MeshMatcapMaterial needs them as sRGB.
  const matcap: Texture = resources.items[name].clone();
  matcap.colorSpace = SRGBColorSpace;
  matcap.needsUpdate = true;
  return new MeshMatcapMaterial({ matcap, color });
};

export const getShadowMaterial = (): ShaderMaterial => {
  if (shadowMaterial) return shadowMaterial;

  shadowMaterial = new ShaderMaterial({
    vertexShader: shadowVertexShader,
    fragmentShader: shadowFragmentShader,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uTexture: { value: null },
      uColorBackground: { value: null },
      uColorShadow: { value: null },
    },
  });

  return shadowMaterial;
};
