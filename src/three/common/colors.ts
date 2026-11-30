import { Color } from "three";

// Wall colors baked into room.webp / contact.webp; used only to compute the tints below.
const bakedLight = new Color("#f5efe6");
const bakedDark = new Color("rgb(233, 222, 208)");

export const colors = {
  slateDark: new Color("#dde3ea"),
  slateLight: new Color("#eef1f5"),
};

// Multiplying the baked texture by target/baked makes its walls match the CSS background.
const tint = (target: Color, baked: Color) => new Color(target.r / baked.r, target.g / baked.g, target.b / baked.b);
export const roomTint = tint(colors.slateLight, bakedLight);
export const contactTint = tint(colors.slateDark, bakedDark);
