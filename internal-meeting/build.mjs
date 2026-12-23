import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const reveal = fileURLToPath(new URL('../kickoff/node_modules/reveal.js/', import.meta.url));
const dist = join(root, 'dist');
const site = join(dist, 'site');
const read = path => readFileSync(path, 'utf8');

rmSync(dist, { recursive: true, force: true });
mkdirSync(join(site, 'vendor'), { recursive: true });
for (const name of ['reveal.css', 'reveal.js']) {
  copyFileSync(join(reveal, 'dist', name), join(site, 'vendor', name));
}
copyFileSync(join(reveal, 'LICENSE'), join(site, 'vendor', 'LICENSE.txt'));
copyFileSync(join(root, 'theme.css'), join(site, 'theme.css'));
const html = read(join(root, 'index.html'));
writeFileSync(join(site, 'index.html'), html);

const inline = html
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, file) =>
    '<style>' + read(join(site, file)) + '</style>')
  .replace(/<script src="([^"]+)"><\/script>/g, (_, file) =>
    '<script>' + read(join(site, file)).replace(/<\/script/gi, '<\\/script') + '</script>');
const license = read(join(reveal, 'LICENSE'));
writeFileSync(join(dist, 'internal-meeting.html'), inline + '\n<!--\n' + license + '\n-->\n');
