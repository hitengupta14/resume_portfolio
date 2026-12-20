// Writes the rendered page into dist/index.html so content is readable before
// (and without) JavaScript, then removes the temporary server bundle.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('Prerender marker missing from dist/index.html');
await writeFile(file, html.replace('<!--app-->', () => render()));
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true });
console.log('Prerendered dist/index.html');
