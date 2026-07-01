import type { Locale } from "@/i18n/routing";

export type LocalizedString = {
  en: string;
  ar: string;
};

export type LocalizedList = {
  en: string[];
  ar: string[];
};

export function t(
  value: LocalizedString | LocalizedList,
  locale: string
): string | string[] {
  const key = locale as Locale;
  return value[key] ?? value.en;
}

export function tString(value: LocalizedString, locale: string): string {
  return value[locale as Locale] ?? value.en;
}

export function tArray(value: LocalizedList, locale: string): string[] {
  return value[locale as Locale] ?? value.en;
}

export function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
