import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { asset } from './asset';

export interface ResolvedMedia {
  url: string;
  kind: 'image' | 'video';
}

// Checked in this order when no file name is given.
const COVER_FILES = ['cover.mp4', 'cover.webp', 'cover.png', 'cover.jpg', 'cover.gif'];

/**
 * Find a visual for a project in public/media/<slug>/ at build time.
 * Returns null when the file does not exist, so nothing is rendered.
 */
export function resolveMedia(slug: string, file?: string): ResolvedMedia | null {
  const candidates = file ? [file] : COVER_FILES;
  for (const name of candidates) {
    const rel = `media/${slug}/${name}`;
    if (existsSync(join(process.cwd(), 'public', rel))) {
      return { url: asset(rel), kind: name.toLowerCase().endsWith('.mp4') ? 'video' : 'image' };
    }
  }
  return null;
}
