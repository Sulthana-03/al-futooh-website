import { openSync, readSync, closeSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The real width and height of a .webp picture in public/, read from the file when the site is built.
 * Giving them to the <img> lets the browser keep the picture's space before it has loaded, so the page has its
 * full height from the first moment (otherwise it grows as pictures arrive, and a restored scroll position
 * can land short after the Back button).
 */
export function pictureSize(src: string): { width: number; height: number } | Record<string, never> {
  const fd = openSync(join(process.cwd(), 'public', src), 'r');
  try {
    const b = Buffer.alloc(32);
    readSync(fd, b, 0, 32, 0);
    if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return {};
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    if (kind === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (kind === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    return {};
  } finally {
    closeSync(fd);
  }
}
