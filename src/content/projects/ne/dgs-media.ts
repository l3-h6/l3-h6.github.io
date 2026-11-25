import type { ProjectContent } from "../../types";

export default {
  title: "डीजीएस मिडिया",
  theme: "dark",
  tags: ["node", "react", "next", "aws"],
  description: "सफ्टवेयर इन्जिनियर · अगस्ट २०२० – अगस्ट २०२२",
  components: [
    {
      type: "list",
      props: {
        title: "मैले गरेका काम",
        items: [
          "ग्राहकका लागि ७ वटा वेब एप विकास र मर्मत, जसमध्ये ५ वटा फुल-स्ट्याक एप सुरुदेखि नै निर्माण",
          "Node.js, Express.js र MongoDB; React, Next.js र TypeScript; तथा CMS का लागि PHP/WordPress प्रयोग",
          "प्रोजेक्ट डेलिभरीको नेतृत्व, ४–५ डेभलपरका Agile टोलीको समन्वय र समयसीमा तथा सरोकारवाला व्यवस्थापन",
          "AWS (EC2, S3, RDS) र DigitalOcean मा एप डिप्लोय र व्यवस्थापन",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
