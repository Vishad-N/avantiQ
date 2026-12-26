// Next's static export writes some prefetch files into nested folders on Windows,
// while the browser asks for dotted names (__next.about.__PAGE__.txt). Add the dotted copies.
import { copyFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = join(dir, e.name);
    if (!e.name.startsWith('__next.')) { walk(full); continue; }
    for (const f of readdirSync(full, { recursive: true, withFileTypes: true })) {
      if (!f.isFile()) continue;
      const file = join(f.parentPath, f.name);
      copyFileSync(file, join(dir, relative(dir, file).split(sep).join('.')));
    }
  }
}
walk('out');
