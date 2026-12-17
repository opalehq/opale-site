// The image sequences rendered at night by 3d/render-sequences.sh, played by
// the scroll on the home page. A sequence is used only once it is complete
// in public/img/seq/<name>[-light]/; until then the page keeps its stills.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const SEQUENCES = { revele: 90, tourne: 120, silice: 90 } as const;
export type SequenceName = keyof typeof SEQUENCES;

export interface Sequence {
  dark: string;
  /** The folder lit for the light theme, when it exists. */
  light: string | null;
  /** The same frames 2880 px wide, for a screen where the sequence shows wider than the
   *  1280 px frames (only the silica, which fills the screen), when they exist. */
  large: string | null;
  count: number;
}

function complete(folder: string, count: number): boolean {
  // The build runs from the root of the project (pnpm build).
  const dir = join(process.cwd(), 'public/img/seq', folder);
  if (!existsSync(dir)) return false;
  return readdirSync(dir).filter((f) => f.endsWith('.webp')).length >= count;
}

/** The sequence, if its frames are all there. */
export function sequence(name: SequenceName): Sequence | null {
  const count = SEQUENCES[name];
  if (!complete(name, count)) return null;
  const folder = (suffix: string) => (complete(`${name}${suffix}`, count) ? `/img/seq/${name}${suffix}` : null);
  return { dark: `/img/seq/${name}`, light: folder('-light'), large: folder('-large'), count };
}
