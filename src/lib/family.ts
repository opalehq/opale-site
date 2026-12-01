// The family: every address and fact the pages share, in one place. When the
// GitHub organisation is renamed, only ORG changes here.

export const ORG = 'opalehq';
export const GITHUB = `https://github.com/${ORG}`;
export const CONTACT = 'williammachecourt@gmail.com';
export const AUTHOR_SITE = 'https://william-machecourt.dev';

export type ProductId = 'sok' | 'fret';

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
    site: 'https://sokfromsokteam.vercel.app',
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
    site: 'https://fretfromsokteam.vercel.app',
    license: 'AGPL-3.0',
    platforms: 'Docker, Linux',
    install: 'docker run -d -p 8080:8080 <b>ghcr.io/opalehq/fret:latest</b>',
    render: 'fret',
  },
];

export const product = (id: ProductId) => PRODUCTS.find((p) => p.id === id)!;
export const host = (url: string) => url.replace(/^https?:\/\//, '');
