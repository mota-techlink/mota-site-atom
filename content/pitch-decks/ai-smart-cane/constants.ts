import en from "./locale/en.json";
import zh from "./locale/zh.json";

export const SECTION_IDS = [
  "s-hero", "s-problem", "s-vision", "s-system", "s-interaction", "s-open-source",
  "s-model", "s-safety", "s-data", "s-training", "s-cost", "s-differentiation",
  "s-commercial", "s-risks", "s-roadmap", "s-cta",
] as const;
export type SectionId = (typeof SECTION_IDS)[number];
export const LOCALES = ["en", "zh"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE = "en";
export const LOCALE_LABELS: Record<string, string> = { en: "EN", zh: "中文" };
export const contentMap = { en, zh };
export type ContentType = typeof en;
