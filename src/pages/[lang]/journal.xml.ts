import type { APIRoute } from 'astro';
import { OTHER_LANGUAGES, type Lang } from '../../i18n/config';
import { journalFeed } from '../../lib/feed';

export function getStaticPaths() {
  return OTHER_LANGUAGES.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = ({ params, site }) => journalFeed(params.lang as Lang, site!);
