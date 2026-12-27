import thumbnailLlmAgentSafety from "../assets/thumbnails/llm-agent-safety.webp";

import type { WritingContent } from "./types";

// Newest first. Also feeds the home page's JSON-LD at build time (vite.config.ts).
export const writing: WritingContent[] = [
  {
    type: "case-study",
    title: "Letting an LLM Act on a System of Record Without Letting It Decide",
    description:
      "How a state machine, a policy engine and one well-placed question keep an AI agent safe around real records.",
    date: "2026-12-24",
    url: "https://smaitic.com/company/resources/llm-agent-safety-act-without-deciding",
    mediumUrl:
      "https://medium.com/@pratikneupane/letting-an-llm-act-on-a-system-of-record-without-letting-it-decide-7cddcf9d0d3b",
    thumbnail: thumbnailLlmAgentSafety,
  },
];
