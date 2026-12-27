import type { ProjectContent } from "../../types";

export default {
  title: "Nagarik Solutions",
  theme: "dark",
  tags: ["node", "mongodb", "postgresql"],
  live: "https://nagariksolution.com",
  description: "Software Engineer · Nov 2023 – Nov 2024",
  seoDescription:
    "Pratik Neupane led a backend team at Nagarik Solutions, building Node.js and MongoDB health-reporting APIs for 200+ health posts across Nepal.",
  components: [
    {
      type: "list",
      props: {
        title: "What I did",
        items: [
          "Led a backend team of 4–5 developers, mentored juniors and coordinated multi-repo development through a monorepo architecture",
          "Designed production-grade REST APIs with Node.js and Express.js serving 200+ health posts across 50+ municipalities",
          "Built MongoDB aggregation pipelines for healthcare reporting and automated ministry-mandated disease, demographic and case reports",
          "Integrated DHIS2 for automated data submission to the Government of Nepal",
          "Developed clinical modules for OPD, IMNCI, Safe Motherhood, NCD and STI management",
          "Optimised MongoDB and PostgreSQL performance through indexing strategies",
          "Maintained production Linux hosts, Nginx reverse proxies and Docker containers; managed CI/CD with GitLab CI",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
