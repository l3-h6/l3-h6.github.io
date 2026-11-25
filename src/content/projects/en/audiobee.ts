import type { ProjectContent } from "../../types";

export default {
  title: "AudioBee",
  theme: "dark",
  tags: ["html", "css", "javascript"],
  description: "Software Engineer Intern · Mar 2020 – Aug 2020",
  components: [
    {
      type: "list",
      props: {
        title: "What I did",
        items: [
          "Built web pages and UI with HTML, CSS, JavaScript and jQuery",
          "Assisted with bug fixes and Agile workflows",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
