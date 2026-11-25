import type { ProjectContent } from "../../types";

export default {
  title: "हजुरबुवा.कम",
  theme: "dark",
  tags: ["react", "next", "typescript"],
  live: "https://www.hajurbuwa.com",
  description: "सफ्टवेयर इन्जिनियर (३ महिने करार) · मार्च २०२३ – मे २०२३",
  components: [
    {
      type: "list",
      props: {
        title: "मैले गरेका काम",
        items: [
          "React, Next.js, TypeScript र Tailwind CSS प्रयोग गरी B2B भेन्डर पोर्टल र एडमिन ड्यासबोर्ड निर्माण",
          "भेन्डर अनबोर्डिङ, क्याटलग, इन्भेन्टरी र अर्डर व्यवस्थापनका इन्टरफेस विकास",
          "लजिस्टिक्स, भुक्तानी, कर र प्लेटफर्म सञ्चालनका लागि RBAC सहितको एडमिन ड्यासबोर्ड निर्माण",
          "भुक्तानी, इन्भेन्टरी, अर्डर र लजिस्टिक्स ट्र्याकिङका REST API इन्टिग्रेसन",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
