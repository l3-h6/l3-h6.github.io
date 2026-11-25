import type { ProjectContent } from "../../types";

export default {
  title: "Hajurbuwa.com",
  theme: "dark",
  tags: ["react", "next", "typescript"],
  live: "https://www.hajurbuwa.com",
  description: "Software Engineer (3-month contract) · Mar 2023 – May 2023",
  components: [
    {
      type: "list",
      props: {
        title: "What I did",
        items: [
          "Built a B2B vendor portal and admin dashboard with React, Next.js, TypeScript and Tailwind CSS",
          "Developed vendor onboarding, catalogue, inventory and order management interfaces",
          "Created an RBAC-enabled admin dashboard for logistics, payments, taxes and platform operations",
          "Integrated REST APIs for payments, inventory, orders and logistics tracking",
        ],
      },
    },
  ],
} as const satisfies ProjectContent;
