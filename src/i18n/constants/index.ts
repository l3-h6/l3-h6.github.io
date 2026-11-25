export const LOCALES = {
  en: {
    iso: "en-US",
    name: "English",
  },
  ne: {
    iso: "ne-NP",
    name: "नेपाली",
  },
} as const satisfies Record<
  string,
  {
    name: string;
    iso: string;
  }
>;

export const LOCALE_DEFAULT: keyof typeof LOCALES = "en";
