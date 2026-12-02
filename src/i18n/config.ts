// The languages of the site, the eight of the family. English is at the root
// (/colors), the others under their code (/fr/colors); pt is European
// Portuguese (pt-PT). A language is listed here, in the sitemap
// (astro.config.mjs) and in vercel.json.

export const LANGUAGES = ['en', 'fr', 'de', 'es', 'it', 'pl', 'pt', 'ru'] as const;
export type Lang = (typeof LANGUAGES)[number];
export const DEFAULT_LANG: Lang = 'en';
/** The languages with a prefix in their addresses. */
export const OTHER_LANGUAGES = LANGUAGES.filter((lang) => lang !== DEFAULT_LANG);

/** The name of each language, written in that language. */
export const LANGUAGE_NAMES: Record<Lang, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
  it: 'Italiano',
  pl: 'Polski',
  pt: 'Português',
  ru: 'Русский',
};

/** The tag of each language, for Open Graph, hreflang and the dates. */
export const LOCALES: Record<Lang, string> = {
  en: 'en-US',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  it: 'it-IT',
  pl: 'pl-PL',
  pt: 'pt-PT',
  ru: 'ru-RU',
};

/** The tag of each language in lang and hreflang: its code, but pt-PT for pt. */
export const htmlLang = (lang: Lang): string => (lang === 'pt' ? 'pt-PT' : lang);

export function isLang(value: string | undefined): value is Lang {
  return LANGUAGES.includes(value as Lang);
}

/** The language of an address: /fr/colors is French, /colors English. */
export function langOf(pathname: string): Lang {
  const first = pathname.split('/')[1];
  return isLang(first) ? first : DEFAULT_LANG;
}

/** An address without its language: /fr/colors → /colors. */
export function unlocalize(pathname: string): string {
  const lang = langOf(pathname);
  if (lang === DEFAULT_LANG) return pathname;
  return pathname.slice(lang.length + 1) || '/';
}

/** The address of a page of the site in a language: /colors → /fr/colors. */
export function localize(path: string, lang: Lang): string {
  if (!path.startsWith('/') || lang === DEFAULT_LANG) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}
