import { copyFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const distDir = resolve(process.cwd(), 'dist');
const indexPath = resolve(distDir, 'index.html');

// GitHub Pages serves 404.html for unknown paths and keeps the requested URL,
// so client routes such as /AgriGuard/scheduler can load the SPA.
copyFileSync(indexPath, resolve(distDir, '404.html'));

// Skip Jekyll so hashed assets are published as-is.
writeFileSync(resolve(distDir, '.nojekyll'), '');
