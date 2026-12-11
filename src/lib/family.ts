// The family: every address and fact the pages share, in one place. When the
// GitHub organisation is renamed, only ORG changes here.

export const ORG = 'opalehq';
export const GITHUB = `https://github.com/${ORG}`;
export const CONTACT = 'williammachecourt@gmail.com';
export const AUTHOR_SITE = 'https://william-machecourt.dev';

export type ProductId = 'sok' | 'fret';
export type ToolId = 'trueflac';
/** Anything the family releases: a product or a tool. */
export type SourceId = ProductId | ToolId;

export interface Product {
  id: ProductId;
  name: string;
  /** Its number in the family and its colour, the colour of its app. */
  no: string;
  color: string;
  repo: string;
  site: string;
  license: string;
  /** Where it runs, as the release notes say it. */
  platforms: string;
  /** How to install it, one line (HTML: the image in <b>). */
  install: string;
  /** The render of the stone turned to this colour (public/img/<render>.webp). */
  render: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'sok',
    name: 'S.O.K',
    no: '001',
    color: '#fb6048',
    repo: `${ORG}/S.O.K`,
    site: 'https://sok.opalehq.dev',
    license: 'MIT',
    platforms: 'macOS, Windows, Linux, Docker',
    install: 'image: <b>ghcr.io/opalehq/sok-server:latest</b>',
    render: 'sok',
  },
  {
    id: 'fret',
    name: 'Fret',
    no: '002',
    color: '#ffc400',
    repo: `${ORG}/fret`,
    site: 'https://fret.opalehq.dev',
    license: 'AGPL-3.0',
    platforms: 'Docker, Linux',
    install: 'docker run -d -p 8080:8080 <b>ghcr.io/opalehq/fret:latest</b>',
    render: 'fret',
  },
];

/** A tool: a smaller program published on its own, not a homelab product.
 * It has no number: a chip of the stone, in a colour of its own. */
export interface Tool {
  id: ToolId;
  name: string;
  repo: string;
  /** Its documentation, the page the site links to. */
  docs: string;
  /** Its page in the package index. */
  registry: string;
  license: string;
  /** Its colour, the blue of its logo. */
  color: string;
  /** How to install it, one line (HTML: the package in <b>). */
  install: string;
  /** Its chip: a shard broken off the white stone (public/img/<render>.webp, 3d/opale.py --shape shard). */
  render: string;
}

export const TOOLS: Tool[] = [
  {
    id: 'trueflac',
    name: 'trueflac',
    repo: `${ORG}/trueflac`,
    docs: `https://${ORG}.github.io/trueflac/`,
    registry: 'https://pypi.org/project/trueflac/',
    license: 'MIT',
    color: '#1c8ad6',
    install: 'pip install <b>trueflac</b>',
    render: 'trueflac',
  },
];

/** What the journal needs to show a release, for products and tools alike. */
export interface Source {
  id: SourceId;
  name: string;
  repo: string;
  color: string;
  site: string;
}

export const SOURCES: Source[] = [
  ...PRODUCTS.map(({ id, name, repo, color, site }) => ({ id, name, repo, color, site })),
  ...TOOLS.map(({ id, name, repo, color, docs }) => ({ id, name, repo, color, site: docs })),
];

export const product = (id: ProductId) => PRODUCTS.find((p) => p.id === id)!;
export const source = (id: SourceId) => SOURCES.find((s) => s.id === id)!;
export const isProduct = (id: SourceId): id is ProductId => PRODUCTS.some((p) => p.id === id);
export const host = (url: string) => url.replace(/^https?:\/\//, '');
