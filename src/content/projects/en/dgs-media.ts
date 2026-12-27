import type { ProjectContent } from "../../types";

export default {
  title: "DGS Media",
  theme: "dark",
  tags: ["node", "react", "next", "aws"],
  description: "Software Engineer · Aug 2020 – Aug 2022",
  seoDescription:
    "Pratik Neupane built and maintained 7 client web apps at DGS Media with Node.js, React, Next.js and TypeScript, deployed on AWS and DigitalOcean.",
  components: [
    {
      type: "list",
      props: {
        title: "What I did",
        items: [
          "Developed and maintained 7 client-facing web apps, building 5 full-stack apps from scratch",
          "Used Node.js, Express.js and MongoDB; React, Next.js and TypeScript; and PHP/WordPress for CMS",
          "Led project delivery, coordinated Agile teams of 4–5 developers and managed timelines and stakeholders",
          "Deployed and managed apps on AWS (EC2, S3, RDS) and DigitalOcean",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
