// Checks that every language of the site has the texts of English: the same
// keys, the same number of items in the lists, the same {placeholders}, the
// same tags and the same links. The languages come from src/i18n/config.ts.
// node scripts/check-i18n.mjs (TypeScript files are read by Node 22.18+).

const { LANGUAGES, DEFAULT_LANG } = await import('../src/i18n/config.ts');
const en = (await import('../src/i18n/ui/en.ts')).default;
const problems = [];

const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
const tags = (text) => [...text.matchAll(/<(\/?(?:a|b|br|code|em|i|span|strong))[\s>]/g)].map((m) => m[1]).sort().join(',');
const links = (text) => [...text.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).join(',');

function compare(base, other, path, lang) {
  if (other === undefined) return problems.push(`${lang}: missing ${path}`);
  if (Array.isArray(base)) {
    if (!Array.isArray(other) || other.length !== base.length) {
      return problems.push(`${lang}: ${path} has ${other?.length} items, not ${base.length}`);
    }
    base.forEach((item, i) => compare(item, other[i], `${path}[${i}]`, lang));
  } else if (typeof base === 'object') {
    for (const key of Object.keys(base)) compare(base[key], other[key], `${path}.${key}`, lang);
    for (const key of Object.keys(other)) if (!(key in base)) problems.push(`${lang}: unknown ${path}.${key}`);
  } else if (typeof base === 'string') {
    if (typeof other !== 'string' || !other.trim()) return problems.push(`${lang}: empty ${path}`);
    if (placeholders(base) !== placeholders(other)) problems.push(`${lang}: placeholders of ${path}`);
    if (tags(base) !== tags(other)) problems.push(`${lang}: tags of ${path}`);
    if (links(base) !== links(other)) problems.push(`${lang}: links of ${path}`);
  }
}

const others = LANGUAGES.filter((lang) => lang !== DEFAULT_LANG);
for (const lang of others) {
  compare(en, (await import(`../src/i18n/ui/${lang}.ts`)).default, 'text', lang);
}

console.log(problems.length ? problems.join('\n') : `All ${others.length} other languages have every text of English.`);
process.exit(problems.length ? 1 : 0);
