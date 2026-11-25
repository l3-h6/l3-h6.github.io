import thumbnailPrithak from "../../../assets/thumbnails/prithak.webp";
import thumbnailNagarik from "../../../assets/thumbnails/nagarik.webp";
import thumbnailHajurbuwa from "../../../assets/thumbnails/hajurbuwa.webp";
import thumbnailDgsMedia from "../../../assets/thumbnails/dgs-media.webp";
import thumbnailAudioBee from "../../../assets/thumbnails/audiobee.webp";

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
    title: "Hajurbuwa.com",
    slug: "hajurbuwa",
    thumbnail: thumbnailHajurbuwa,
    description: "Software Engineer (contract) · 2023",
  },
  {
    title: "DGS Media",
    slug: "dgs-media",
    thumbnail: thumbnailDgsMedia,
    description: "Software Engineer · 2020 – 2022",
  },
  { title: "AudioBee", slug: "audiobee", thumbnail: thumbnailAudioBee, description: "Software Engineer Intern · 2020" },
] as const satisfies ProjectPreview[];
