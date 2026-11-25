import thumbnailPrithak from "../../../assets/thumbnails/prithak.webp";
import thumbnailNagarik from "../../../assets/thumbnails/nagarik.webp";
import thumbnailHajurbuwa from "../../../assets/thumbnails/hajurbuwa.webp";
import thumbnailDgsMedia from "../../../assets/thumbnails/dgs-media.webp";
import thumbnailAudioBee from "../../../assets/thumbnails/audiobee.webp";

import type { ProjectPreview } from "../../types";

export default [
  {
    title: "पृथक क्रिएसन (Smaitic Labs सँगको संयुक्त उद्यम)",
    slug: "prithak",
    thumbnail: thumbnailPrithak,
    description: "सिनियर सफ्टवेयर इन्जिनियर · २०२४ – हालसम्म",
  },
  {
    title: "नागरिक सोलुसन्स",
    slug: "nagarik",
    thumbnail: thumbnailNagarik,
    description: "सफ्टवेयर इन्जिनियर · २०२३ – २०२४",
  },
  {
    title: "हजुरबुवा.कम",
    slug: "hajurbuwa",
    thumbnail: thumbnailHajurbuwa,
    description: "सफ्टवेयर इन्जिनियर (करार) · २०२३",
  },
  {
    title: "डीजीएस मिडिया",
    slug: "dgs-media",
    thumbnail: thumbnailDgsMedia,
    description: "सफ्टवेयर इन्जिनियर · २०२० – २०२२",
  },
  { title: "अडियोबी", slug: "audiobee", thumbnail: thumbnailAudioBee, description: "सफ्टवेयर इन्जिनियर इन्टर्न · २०२०" },
] as const satisfies ProjectPreview[];
