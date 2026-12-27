export const social = [
  { url: "mailto:pratikneupane@proton.me", name: "mail" },
  { url: "https://github.com/l3-h6", name: "github" },
  { url: "https://www.linkedin.com/in/pratikneupane-dev/", name: "linkedin" },
  { url: "https://x.com/pratiiik17", name: "x" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
