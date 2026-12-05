import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..', '..');
const ROUTES_FILE = resolve(ROOT, 'src/app/app.routes.ts');
const CASE_STUDIES_FILE = resolve(ROOT, 'src/app/data/case-studies.data.ts');
const SITEMAP_FILE = resolve(ROOT, 'public/sitemap.xml');
const ROBOTS_FILE = resolve(ROOT, 'public/robots.txt');
const BASE_URL = 'https://stefaniefluin.com';
const EXCLUDED_PATHS = new Set(['unlock']);

const isCheckMode = process.argv.includes('--check');

function readText(path) {
  return readFileSync(path, 'utf8');
}

function getLastModifiedDate() {
  try {
    return execSync(
      `git --no-pager log -1 --date=short --format=%cd -- "${ROUTES_FILE}" "${CASE_STUDIES_FILE}"`,
      { cwd: ROOT, encoding: 'utf8' }
    ).trim();
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function extractStaticPaths(routesSource) {
  const allPathMatches = [...routesSource.matchAll(/path:\s*'([^']*)'/g)].map((match) => match[1]);

  return allPathMatches
    .filter((path) => path !== '**' && !path.includes(':') && !EXCLUDED_PATHS.has(path))
    .filter((value, index, list) => list.indexOf(value) === index);
}

function extractCaseStudySlugs(caseStudiesSource) {
  return [...caseStudiesSource.matchAll(/slug:\s*'([^']+)'/g)]
    .map((match) => match[1])
    .filter((value, index, list) => list.indexOf(value) === index);
}

function toUrl(path) {
  return path === '' ? `${BASE_URL}/` : `${BASE_URL}/${path}`;
}

function toSitemapEntry(url, options = {}) {
  const { lastmod, changefreq, priority } = options;
  return [
    '  <url>',
    `    <loc>${url}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
    ''
  ].join('\n');
}

function buildSitemapXml({ staticPaths, caseStudySlugs, lastModified }) {
  const staticEntries = staticPaths.map((path) => {
    const url = toUrl(path);
    if (path === '') {
      return toSitemapEntry(url, { lastmod: lastModified, changefreq: 'weekly', priority: '1.0' });
    }

    if (path === 'newsletter') {
      return toSitemapEntry(url, { lastmod: lastModified, changefreq: 'monthly', priority: '0.7' });
    }

    const priority = path === 'writing' ? '0.8' : '0.9';
    return toSitemapEntry(url, { lastmod: lastModified, changefreq: 'monthly', priority });
  });

  const caseStudyEntries = caseStudySlugs.map((slug) =>
    toSitemapEntry(`${BASE_URL}/work/${slug}`, {
      lastmod: lastModified,
      changefreq: 'yearly',
      priority: '0.8'
    })
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '',
    ...staticEntries,
    ...caseStudyEntries,
    '</urlset>',
    ''
  ].join('\n');
}

function checkRobots() {
  const robots = readText(ROBOTS_FILE);
  const requiredLines = ['User-agent: *', 'Allow: /', `Sitemap: ${BASE_URL}/sitemap.xml`];

  const missing = requiredLines.filter((line) => !robots.includes(line));
  if (missing.length > 0) {
    throw new Error(
      `robots.txt is missing required lines:\n${missing.map((line) => `- ${line}`).join('\n')}`
    );
  }
}

function run() {
  const routesSource = readText(ROUTES_FILE);
  const caseStudiesSource = readText(CASE_STUDIES_FILE);
  const lastModified = getLastModifiedDate();
  const staticPaths = extractStaticPaths(routesSource);
  const caseStudySlugs = extractCaseStudySlugs(caseStudiesSource);
  const expectedSitemap = buildSitemapXml({ staticPaths, caseStudySlugs, lastModified });

  if (isCheckMode) {
    const currentSitemap = readText(SITEMAP_FILE);
    if (currentSitemap !== expectedSitemap) {
      throw new Error('sitemap.xml is out of date. Run: npm run seo:generate');
    }

    checkRobots();
    console.log('SEO check passed: sitemap.xml and robots.txt are up to date.');
    return;
  }

  writeFileSync(SITEMAP_FILE, expectedSitemap, 'utf8');
  checkRobots();
  console.log('Updated public/sitemap.xml from routes and case-study data.');
}

try {
  run();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
