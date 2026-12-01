// The journal as an RSS 2.0 feed: one item per release, newest first.
import { LOCALES, localize, type Lang } from '../i18n/config';
import { t } from '../i18n';
import { product } from './family';
import { getReleases, noteKey } from './releases';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (html: string) => html.replace(/<[^>]+>/g, '');

export async function journalFeed(lang: Lang, site: URL): Promise<Response> {
  const text = t(lang).journal;
  const releases = await getReleases();
  const page = new URL(localize('/journal', lang), site).href;
  const self = new URL(localize('/journal.xml', lang), site).href;
  const items = releases.map((r) => {
    const name = `${product(r.product).name} ${r.version}`;
    const note = plain(text.notes[noteKey(r)] ?? r.headline ?? '');
    return `    <item>
      <title>${esc(name)}</title>
      <link>${esc(r.url)}</link>
      <guid isPermaLink="false">${esc(`${r.product}-${r.version}`)}</guid>
      <pubDate>${new Date(`${r.date}T12:00:00Z`).toUTCString()}</pubDate>
      <category>${esc(text.kinds[r.kind])}</category>
      <description>${esc(note)}</description>
    </item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(text.feed.title)}</title>
    <link>${esc(page)}</link>
    <description>${esc(text.feed.description)}</description>
    <language>${LOCALES[lang]}</language>
    <atom:link href="${esc(self)}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
