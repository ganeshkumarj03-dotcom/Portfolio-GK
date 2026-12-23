import { build } from 'esbuild';
import { mkdir, copyFile, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', splitting: true, outdir: 'dist', target: 'es2020' });
await copyFile('ganeshkumar_portfolio.html', 'dist/index.html');
await copyFile('src/style.css', 'dist/style.css');
