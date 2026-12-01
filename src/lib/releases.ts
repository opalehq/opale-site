// The releases of the family, read from GitHub at build time: the journal,
// its feed and the versions shown on the pages all come from here. A new
// release appears with the next build of the site. When GitHub does not
// answer, the last known list below is used, so the build never fails and
// never makes up a version.

import { GITHUB, PRODUCTS, type ProductId } from './family';

export type Kind = 'major' | 'minor' | 'patch';

export interface Release {
  product: ProductId;
  version: string;
  /** The day of publication, YYYY-MM-DD. */
  date: string;
  kind: Kind;
  url: string;
  /** The first line of the summary on GitHub ("## Fret 1.0: …"), in English, when there is one. */
  headline: string | null;
}

/** The releases known when this file was last updated (2026-12-01), newest first. */
const KNOWN: [ProductId, string, string][] = [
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

const repoOf = (id: ProductId) => PRODUCTS.find((p) => p.id === id)!.repo;
const tagUrl = (id: ProductId, version: string) => `https://github.com/${repoOf(id)}/releases/tag/v${version}`;

/** "## S.O.K 1.6: a new look, …" → "a new look, …". */
function headlineOf(body: string | null): string | null {
  const first = (body ?? '').split(/\r?\n/)[0];
  const match = first.match(/^##\s+[^:]+?\d+\.\d+(?:\.\d+)?:\s*(.+)$/);
  return match ? match[1].trim() : null;
}

async function fromGitHub(id: ProductId): Promise<Release[]> {
  const res = await fetch(`https://api.github.com/repos/${repoOf(id)}/releases?per_page=100`, { headers: HEADERS });
  if (!res.ok) throw new Error(`GitHub API responded ${res.status} for ${repoOf(id)}`);
  const data: { tag_name: string; published_at: string; draft: boolean; prerelease: boolean; html_url: string; body: string | null }[] =
    await res.json();
  return data
    .filter((r) => !r.draft && !r.prerelease)
    .map((r) => {
      const version = r.tag_name.replace(/^v/, '');
      return { product: id, version, date: r.published_at.slice(0, 10), kind: kindOf(version), url: r.html_url, headline: headlineOf(r.body) };
    });
}

function fallback(): Release[] {
  return KNOWN.map(([product, version, date]) => ({ product, version, date, kind: kindOf(version), url: tagUrl(product, version), headline: null }));
}

let all: Promise<Release[]> | undefined;

/** Every release of the family, newest first. Asked once per build. */
export function getReleases(): Promise<Release[]> {
  all ??= (async () => {
    try {
      const lists = await Promise.all(PRODUCTS.map((p) => fromGitHub(p.id)));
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

/** The latest version of each product. */
export async function latestVersions(): Promise<Record<ProductId, string>> {
  const releases = await getReleases();
  const out = {} as Record<ProductId, string>;
  for (const p of PRODUCTS) out[p.id] = releases.find((r) => r.product === p.id)?.version ?? '—';
  return out;
}

/** The key of a release in the texts (journal.notes): "sok-1.6.0". */
export const noteKey = (r: Release) => `${r.product}-${r.version}`;

export { GITHUB };
