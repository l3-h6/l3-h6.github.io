import type { ProjectContent } from "../../types";

export default {
  title: "नागरिक सोलुसन्स",
  theme: "dark",
  tags: ["node", "mongodb", "postgresql"],
  live: "https://nagariksolution.com",
  description: "सफ्टवेयर इन्जिनियर · नोभेम्बर २०२३ – नोभेम्बर २०२४",
  components: [
    {
      type: "list",
      props: {
        title: "मैले गरेका काम",
        items: [
          "४–५ जना डेभलपरको ब्याकएन्ड टोलीको नेतृत्व, जुनियरहरूलाई मार्गदर्शन र मोनोरिपो आर्किटेक्चरमार्फत बहु-रिपो विकासको समन्वय",
          "५०+ नगरपालिकाका २००+ स्वास्थ्य चौकीलाई सेवा दिने Node.js र Express.js का प्रोडक्सन-स्तरका REST API डिजाइन",
          "स्वास्थ्य रिपोर्टिङका लागि MongoDB एग्रिगेसन पाइपलाइन निर्माण र मन्त्रालयले तोकेका रोग, जनसांख्यिकी र केस रिपोर्ट स्वचालित",
          "नेपाल सरकारलाई स्वचालित डाटा पठाउन DHIS2 इन्टिग्रेसन",
          "OPD, IMNCI, सुरक्षित मातृत्व, NCD र STI व्यवस्थापनका क्लिनिकल मोड्युल विकास",
          "इन्डेक्सिङ रणनीतिमार्फत MongoDB र PostgreSQL को कार्यसम्पादन सुधार",
          "प्रोडक्सन Linux होस्ट, Nginx रिभर्स प्रोक्सी र Docker कन्टेनर सञ्चालन; GitLab CI मार्फत CI/CD व्यवस्थापन",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
