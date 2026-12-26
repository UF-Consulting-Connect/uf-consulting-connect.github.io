/**
 * Checks the built site: every internal link, image, and #section must exist.
 * Run after "npm run build". Set BASE_PATH if the site was built with --base.
 */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const pages = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith('.html'));
const html = (file) => readFileSync(join(dist, file), 'utf8');
const problems = [];

for (const page of pages) {
  for (const [, raw] of html(page).matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const link = raw.replaceAll('&amp;', '&');
    if (/^(https?:|mailto:|data:)/.test(link)) continue;
    const [path, hash] = link.split('#');
    let target = page;
    if (path) {
      if (!path.startsWith(`${base}/`)) { problems.push(`${page}: "${link}" is outside the site`); continue; }
      target = decodeURI(path.slice(base.length + 1));
      if (target === '' || target.endsWith('/')) target += 'index.html';
    }
    const file = join(dist, target);
    if (!existsSync(file) || !statSync(file).isFile()) problems.push(`${page}: "${link}" does not exist`);
    else if (hash && !html(target).includes(`id="${hash}"`)) problems.push(`${page}: no section "${hash}" in ${target}`);
  }
}

if (problems.length) {
  console.error(`Broken links:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`Checked ${pages.length} pages: all internal links work.`);
