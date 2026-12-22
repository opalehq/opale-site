// Checks that every release of the family has its note in the journal
// (journal.notes), and lists the ones without. It reads the releases on GitHub,
// so it needs the network; the build does not run it. The English file is
// enough: scripts/check-i18n.mjs checks that the other languages follow it.
// Give the releases about to come out to check them before they do:
// node scripts/check-journal.mjs [sok-1.8.0 …]

const { SOURCES } = await import('../src/lib/family.ts');
const { notes } = (await import('../src/i18n/ui/en.ts')).default.journal;

const token = process.env.GITHUB_TOKEN;
const headers = { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };

async function published({ id, repo }) {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers });
  if (!res.ok) throw new Error(`GitHub API responded ${res.status} for ${repo}`);
  const releases = await res.json();
  return releases.filter((r) => !r.draft && !r.prerelease).map((r) => `${id}-${r.tag_name.replace(/^v/, '')}`);
}

let keys;
try {
  keys = (await Promise.all(SOURCES.map(published))).flat();
} catch (err) {
  console.error(`Could not read the releases: ${err.message}`);
  process.exit(2);
}

const all = [...new Set([...process.argv.slice(2), ...keys])];
const missing = all.filter((key) => !notes[key]);
console.log(
  missing.length
    ? missing.map((key) => `no note for ${key} (journal.notes in src/i18n/ui/*.ts)`).join('\n')
    : `All ${all.length} releases have their note in the journal.`,
);
process.exit(missing.length ? 1 : 0);
