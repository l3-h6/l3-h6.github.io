import thumbnailPrithak from "../../../assets/thumbnails/prithak.webp";
import thumbnailNagarik from "../../../assets/thumbnails/nagarik.webp";
import thumbnailDgsMedia from "../../../assets/thumbnails/dgs-media.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "Prithak Creation (Joint Venture with Smaitic Labs)",
    slug: "prithak",
    thumbnail: thumbnailPrithak,
    description: "Senior Software Engineer · 2024 – Present",
  },
  {
    title: "Nagarik Solutions",
    slug: "nagarik",
    thumbnail: thumbnailNagarik,
    description: "Software Engineer · 2023 – 2024",
  },
  {
    title: "DGS Media",
    slug: "dgs-media",
    thumbnail: thumbnailDgsMedia,
    description: "Software Engineer · 2020 – 2022",
  },
] as const satisfies ProjectPreview[];
