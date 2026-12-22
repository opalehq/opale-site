// The releases of the family, read from GitHub at build time: the journal,
// its feed and the versions shown on the pages all come from here. A new
// release appears with the next build of the site. When GitHub does not
// answer, the last known list below is used, so the build never fails and
// never makes up a version.

import { t } from '../i18n';
import { DEFAULT_LANG, type Lang } from '../i18n/config';
import { GITHUB, SOURCES, type SourceId } from './family';

export type Kind = 'major' | 'minor' | 'patch';

export interface Release {
  /** The product or tool it is a release of. */
  source: SourceId;
  version: string;
  /** The day of publication, YYYY-MM-DD. */
  date: string;
  kind: Kind;
  url: string;
  /** The first line of the summary on GitHub ("## Fret 1.0: …"), in English, when there is one. */
  headline: string | null;
}

/** The releases known when this file was last updated (2026-12-22), newest first. */
const KNOWN: [SourceId, string, string][] = [
  ['fret', '1.1.0', '2026-12-22'],
  ['fret', '1.0.1', '2026-12-21'],
  ['trueflac', '0.2.0', '2026-12-20'],
  ['sok', '1.7.0', '2026-12-12'],
  ['trueflac', '0.1.2', '2026-12-07'],
  ['trueflac', '0.1.1', '2026-12-05'],
  ['trueflac', '0.1.0', '2026-12-05'],
  ['sok', '1.6.1', '2026-12-02'],
  ['fret', '1.0.0', '2026-11-30'],
  ['sok', '1.6.0', '2026-11-28'],
  ['sok', '1.5.0', '2026-10-25'],
  ['sok', '1.4.0', '2026-10-21'],
  ['sok', '1.3.1', '2026-10-16'],
  ['sok', '1.3.0', '2026-10-16'],
  ['sok', '1.2.0', '2026-09-26'],
  ['sok', '1.1.0', '2026-06-02'],
  ['sok', '1.0.1', '2026-05-05'],
  ['sok', '1.0.0', '2026-01-04'],
];

const TOKEN = process.env.GITHUB_TOKEN;
const HEADERS = { Accept: 'application/vnd.github+json', ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) };

export function kindOf(version: string): Kind {
  const [, minor, patch] = version.split('.').map(Number);
  return patch ? 'patch' : minor ? 'minor' : 'major';
}

const repoOf = (id: SourceId) => SOURCES.find((s) => s.id === id)!.repo;
const tagUrl = (id: SourceId, version: string) => `https://github.com/${repoOf(id)}/releases/tag/v${version}`;

/** "## S.O.K 1.6: a new look, …" → "a new look, …". */
function headlineOf(body: string | null): string | null {
  const first = (body ?? '').split(/\r?\n/)[0];
  const match = first.match(/^##\s+[^:]+?\d+\.\d+(?:\.\d+)?:\s*(.+)$/);
  return match ? match[1].trim() : null;
}

async function fromGitHub(id: SourceId): Promise<Release[]> {
  const res = await fetch(`https://api.github.com/repos/${repoOf(id)}/releases?per_page=100`, { headers: HEADERS });
  if (!res.ok) throw new Error(`GitHub API responded ${res.status} for ${repoOf(id)}`);
  const data: { tag_name: string; published_at: string; draft: boolean; prerelease: boolean; html_url: string; body: string | null }[] =
    await res.json();
  return data
    .filter((r) => !r.draft && !r.prerelease)
    .map((r) => {
      const version = r.tag_name.replace(/^v/, '');
      return { source: id, version, date: r.published_at.slice(0, 10), kind: kindOf(version), url: r.html_url, headline: headlineOf(r.body) };
    });
}

function fallback(): Release[] {
  return KNOWN.map(([source, version, date]) => ({ source, version, date, kind: kindOf(version), url: tagUrl(source, version), headline: null }));
}

let all: Promise<Release[]> | undefined;

/** Every release of the family, newest first. Asked once per build. */
export function getReleases(): Promise<Release[]> {
  all ??= (async () => {
    try {
      const lists = await Promise.all(SOURCES.map((s) => fromGitHub(s.id)));
      return lists.flat().sort((a, b) => b.date.localeCompare(a.date) || compareVersions(b.version, a.version));
    } catch (err) {
      console.warn(`[releases] Using the last known list: ${(err as Error).message}`);
      return fallback();
    }
  })();
  return all;
}

function compareVersions(a: string, b: string): number {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
}

/** The latest version of each product and tool. */
export async function latestVersions(): Promise<Record<SourceId, string>> {
  const releases = await getReleases();
  const out = {} as Record<SourceId, string>;
  for (const s of SOURCES) out[s.id] = releases.find((r) => r.source === s.id)?.version ?? '—';
  return out;
}

/** The key of a release in the texts (journal.notes): "sok-1.6.0". */
export const noteKey = (r: Release) => `${r.source}-${r.version}`;

/** The note of a release in a language. Without one, English shows the headline of GitHub and the
 * other languages show nothing: a translated page never shows an English text. */
export function noteOf(r: Release, lang: Lang): string {
  return t(lang).journal.notes[noteKey(r)] ?? (lang === DEFAULT_LANG ? r.headline : null) ?? '';
}

export { GITHUB };
