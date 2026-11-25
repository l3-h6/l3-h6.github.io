import type { ProjectContent } from "../../types";

export default {
  title: "अडियोबी",
  theme: "dark",
  tags: ["html", "css", "javascript"],
  description: "सफ्टवेयर इन्जिनियर इन्टर्न · मार्च २०२० – अगस्ट २०२०",
  components: [
    {
      type: "list",
      props: {
        title: "मैले गरेका काम",
        items: ["HTML, CSS, JavaScript र jQuery प्रयोग गरी वेब पेज र UI निर्माण", "बग फिक्स र Agile वर्कफ्लोमा सहयोग"],
      },
    },
  ],
} as const satisfies ProjectContent;
