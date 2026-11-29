// Fails when the built site's search and LLM surface disagrees with its sources: a sitemap.xml or
// llms.txt URL with no README.md page behind it, a source page missing from either, a robots.txt
// that does not point at the sitemap, an llms.txt that breaks the llmstxt.org shape, or a page
// whose title or description repeats another's or whose canonical and Open Graph tags are missing
// or wrong. Reads only the repository and _site/. Run after `node scripts/build.mjs`.
//
//   node scripts/check-seo.mjs
//
// Exit 3: the check ran and found problems. Exit 1: the script could not run.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const SITE = path.join(ROOT, '_site');
const SKIPPED = new Set([
  '.git',
  '.github',
  '_site',
  'node_modules',
  'templates',
  'scripts',
  'assets',
]);

if (!existsSync(SITE) || !existsSync(path.join(ROOT, 'CNAME'))) {
  console.error('check-seo: _site/ or CNAME is missing; run the build first');
  process.exit(1);
}
const BASE = `https://${readFileSync(path.join(ROOT, 'CNAME'), 'utf8').trim()}`;

/** Every directory that holds a README.md, as a page path ('' is the home page). */
const sourcePages = (dir = ROOT, rel = '') => [
  ...(existsSync(path.join(dir, 'README.md')) ? [rel] : []),
  ...readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() && !SKIPPED.has(entry.name)
      ? sourcePages(
          path.join(dir, entry.name),
          rel ? `${rel}/${entry.name}` : entry.name,
        )
      : [],
  ),
];

const sources = new Set(sourcePages());
const urlOf = (page) => `${BASE}/${page ? `${page}/` : ''}`;
const problems = [];
let checked = 0;

/** The page path a same-host URL names, or null for another host; flags a URL with no source page. */
const pageOf = (url, where) => {
  if (!url.startsWith(`${BASE}/`)) return null;
  checked += 1;
  const rest = url.slice(BASE.length + 1);
  const page = rest.replace(/\/$/, '');
  if (rest !== '' && !rest.endsWith('/'))
    problems.push(`${where}: ${url} does not end in a slash`);
  else if (!sources.has(page))
    problems.push(
      `${where}: ${url} has no source page (${page || '.'}/README.md)`,
    );
  else if (!existsSync(path.join(SITE, page, 'index.html')))
    problems.push(`${where}: ${url} is not built into _site/`);
  return page;
};

const covers = (listed, where) => {
  for (const page of sources)
    if (!listed.includes(page))
      problems.push(`${where}: does not list ${urlOf(page)}`);
  checked += sources.size;
};

// sitemap.xml: exactly the source pages, once each.
const sitemap = readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
const inSitemap = locs.map((loc) => pageOf(loc, 'sitemap.xml'));
if (new Set(locs).size !== locs.length)
  problems.push('sitemap.xml: lists a URL twice');
for (const loc of locs)
  if (!loc.startsWith(`${BASE}/`))
    problems.push(`sitemap.xml: ${loc} is on another host`);
covers(inSitemap, 'sitemap.xml');

// robots.txt: open to crawlers and pointing at the sitemap.
const robots = readFileSync(path.join(SITE, 'robots.txt'), 'utf8');
if (!robots.split('\n').includes(`Sitemap: ${BASE}/sitemap.xml`))
  problems.push(`robots.txt: no "Sitemap: ${BASE}/sitemap.xml" line`);
if (/^Disallow:\s*\/\s*$/im.test(robots))
  problems.push('robots.txt: disallows the whole site');
checked += 1;

// llms.txt: llmstxt.org shape, every source page linked with a description, no link without a source.
const llmsText = readFileSync(path.join(SITE, 'llms.txt'), 'utf8');
const lines = llmsText.split('\n');
const h1 = lines.filter((line) => /^# /.test(line));
if (h1.length !== 1 || !lines[0].startsWith('# '))
  problems.push(
    `llms.txt: expected one H1 on the first line, found ${h1.length}`,
  );
if (!(lines.find((line, i) => i > 0 && line.trim()) ?? '').startsWith('> '))
  problems.push('llms.txt: the H1 is not followed by a ">" summary');
if (!lines.some((line) => /^## /.test(line)))
  problems.push('llms.txt: no "##" section');
if (/\{\{\w+\}\}/.test(llmsText))
  problems.push('llms.txt: an unfilled {{placeholder}}');
const inLlms = [];
for (const line of lines) {
  const link = line.match(
    /^- \[([^\]]+)\]\((https?:\/\/[^)\s]+)\)(?::\s*(.*))?$/,
  );
  if (!link) continue;
  const page = pageOf(link[2], 'llms.txt');
  if (page === null) continue;
  inLlms.push(page);
  if (!link[3]?.trim())
    problems.push(`llms.txt: ${link[2]} has no description`);
}
if (new Set(inLlms).size !== inLlms.length)
  problems.push('llms.txt: lists a page twice');
covers(inLlms, 'llms.txt');

// The llms.txt source is the template the build fills: one {{pages}}, and no page link of its own.
const template = readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
if (template.split('{{pages}}').length !== 2)
  problems.push('llms.txt (source): expected exactly one {{pages}}');
for (const match of template.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g))
  pageOf(match[1], 'llms.txt (source)');

// Every built page: a unique title and description, canonical and Open Graph tags.
const titles = new Map();
const descriptions = new Map();
const tag = (html, pattern) => html.match(pattern)?.[1] ?? '';
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? entry.name === 'assets'
        ? []
        : walk(path.join(dir, entry.name))
      : entry.name.endsWith('.html')
        ? [path.join(dir, entry.name)]
        : [],
  );
for (const file of walk(SITE)) {
  const rel = path.relative(SITE, file);
  const html = readFileSync(file, 'utf8');
  const canonical = tag(html, /<link rel="canonical" href="([^"]*)"/);
  if (/<meta http-equiv="refresh"/i.test(html)) {
    checked += 1;
    if (!canonical.startsWith('https://'))
      problems.push(
        `${rel}: redirect stub canonical is not absolute: "${canonical}"`,
      );
    continue;
  }
  const page =
    rel === '404.html' ? null : rel.replace(/(?:^|\/)index\.html$/, '');
  const title = tag(html, /<title>([^<]*)<\/title>/);
  const description = tag(html, /<meta name="description" content="([^"]*)"/);
  checked += 1;
  if (!title) problems.push(`${rel}: no title`);
  if (!description) problems.push(`${rel}: no description`);
  if (page !== null) {
    titles.set(title, [...(titles.get(title) ?? []), rel]);
    descriptions.set(description, [
      ...(descriptions.get(description) ?? []),
      rel,
    ]);
  }
  const expected = page === null ? `${BASE}/404.html` : urlOf(page);
  if (canonical !== expected)
    problems.push(`${rel}: canonical is "${canonical}", expected ${expected}`);
  for (const [property, want] of [
    ['og:url', expected],
    ['og:title', title],
    ['og:description', description],
  ]) {
    const got = tag(
      html,
      new RegExp(`<meta property="${property}" content="([^"]*)"`),
    );
    if (got !== want)
      problems.push(`${rel}: ${property} is "${got}", expected "${want}"`);
  }
  if (!tag(html, /<meta property="og:image" content="(https:\/\/[^"]*)"/))
    problems.push(`${rel}: no absolute og:image`);
}
for (const [label, seen] of [
  ['title', titles],
  ['description', descriptions],
]) {
  for (const [text, files] of seen)
    if (text && files.length > 1)
      problems.push(
        `${label} "${text.slice(0, 70)}" repeats on ${files.join(', ')}`,
      );
}

if (sources.size === 0 || locs.length === 0 || inLlms.length === 0)
  problems.push(
    `read nothing: ${sources.size} source page(s), ${locs.length} sitemap URL(s), ${inLlms.length} llms.txt page link(s)`,
  );
if (problems.length) {
  console.error(`check-seo: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(3);
}
console.log(
  `check-seo: ${sources.size} source page(s), ${locs.length} sitemap URL(s), ${inLlms.length} llms.txt page link(s), ${checked} check(s), all agree`,
);
