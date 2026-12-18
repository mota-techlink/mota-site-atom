import en from "./locale/en.json";
import zh from "./locale/zh.json";

export const SECTION_IDS = [
  "s-hero", "s-problem", "s-open-source", "s-system", "s-interaction",
  "s-model", "s-cost", "s-commercial", "s-risks", "s-cta",
] as const;
export type SectionId = (typeof SECTION_IDS)[number];
export const LOCALES = ["en", "zh"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE = "en";
export const LOCALE_LABELS: Record<string, string> = { en: "EN", zh: "中文" };
export const contentMap = { en, zh };
export type ContentType = typeof en;
