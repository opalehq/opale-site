// The texts of a page in its language: t(lang).home.title, fill() for the
// {values} of a text, rich() for a text with links of the site.

import { DEFAULT_LANG, localize, type Lang } from './config';
import en, { type Dict } from './ui/en';

const dictionaries = import.meta.glob<{ default: Dict }>('./ui/*.ts', { eager: true });

/** The texts of a language. Every language is complete (scripts/check-i18n.mjs). */
export function t(lang: Lang): Dict {
  if (lang === DEFAULT_LANG) return en;
  return dictionaries[`./ui/${lang}.ts`].default;
}

/** Put values in the {placeholders} of a text. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (whole, name) => (name in values ? String(values[name]) : whole));
}

/** A text with links, ready for set:html: each link of the site goes to the page of the language. */
export function rich(html: string, lang: Lang): string {
  return html.replace(/<a href="(\/[^"]*)">/g, (_, href: string) => `<a href="${localize(href, lang)}">`);
}

export { localize };
