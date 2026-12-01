// The languages of the site. English is at the root (/colors), the others
// under their code (/fr/colors). The family promise is eight languages
// (en, fr, de, es, it, pl, pt-PT, ru): a language joins this list, the
// sitemap (astro.config.mjs) and vercel.json once its file in ui/ is complete.

export const LANGUAGES = ['en', 'fr'] as const;
export type Lang = (typeof LANGUAGES)[number];
export const DEFAULT_LANG: Lang = 'en';
/** The languages with a prefix in their addresses. */
export const OTHER_LANGUAGES = LANGUAGES.filter((lang) => lang !== DEFAULT_LANG);

/** The name of each language, written in that language. */
export const LANGUAGE_NAMES: Record<Lang, string> = {
  en: 'English',
  fr: 'Français',
};

/** The tag of each language, for Open Graph, hreflang and the dates. */
export const LOCALES: Record<Lang, string> = {
  en: 'en-US',
  fr: 'fr-FR',
};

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
