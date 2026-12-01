// Runs after "npm run build". On Windows, Next.js writes the files it preloads between pages into
// folders (about/__next.about/__PAGE__.txt) but the browser asks for dotted names
// (about/__next.about.__PAGE__.txt). This adds the dotted copies. Elsewhere it finds nothing to do.
import { copyFileSync, readdirSync, rmSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

let copied = 0;

function visit(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(folder, entry.name);
    if (!entry.name.startsWith('__next.')) {
      visit(path);
      continue;
    }
    for (const file of readdirSync(path, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      const from = join(file.parentPath, file.name);
      copyFileSync(from, join(folder, `${entry.name}.${relative(path, from).split(sep).join('.')}`));
      copied++;
    }
    rmSync(path, { recursive: true });
  }
}

visit('out');
console.log(`fix-export: ${copied} preload files renamed`);
