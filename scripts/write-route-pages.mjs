// GitHub Pages serves a missing path as a real 404. Emit files for known
// deep links. Impact Stories also get visible HTML and unique metadata before JS.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'vite';
import { APPLICANT_STORY, IMPACT_INDEX, SITE_URL, impactStoryPath } from '../src/data/impactRoutes.js';

const ROUTES = ['fellowship', 'volunteer', 'volunteer/onboarding', 'workshops', 'research', 'apps', 'partner', 'impact-model', 'give', 'give/thank-you', 'privacy', 'cookies', 'ai-policy'];
const data = JSON.parse(readFileSync('src/data/impactnarratives.json', 'utf8'));
const impactPaths = [IMPACT_INDEX, APPLICANT_STORY, ...data.stories.map(({ slug }) => impactStoryPath(slug))];
const shell = readFileSync('dist/index.html', 'utf8');
const impactShell = shell
  .replace(/\s*<title>[^<]*<\/title>/, '')
  .replace(/\s*<meta (?:data-rh="true" )?(?:name="(?:description|twitter:[^"]*)"|property="og:(?!site_name)[^"]*")[^>]*>/g, '');
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
try {
  const { renderImpactPage } = await vite.ssrLoadModule('/scripts/render-impact-pages.jsx');
  // Other pages keep a client-rendered body, with their own title and summary.
  for (const route of ROUTES) {
    const { head } = renderImpactPage(`/${route}/`);
    const dir = join('dist', route);
    mkdirSync(dir, { recursive: true });
    // The legal pages set no tags of their own, so they keep the default shell.
    writeFileSync(join(dir, 'index.html'), head.includes('name="description"')
      ? impactShell.replace('</head>', () => `${head}\n  </head>`)
      : shell);
  }
  for (const path of impactPaths) {
    const { head, markup } = renderImpactPage(path);
    const dir = join('dist', path.slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), impactShell
      .replace('</head>', () => `${head}\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root" data-impact-static>${markup}</div>`));
  }
} finally {
  await vite.close();
}

const sitemapPath = 'dist/sitemap.xml';
const sitemap = readFileSync(sitemapPath, 'utf8');
const articles = impactPaths.slice(1).map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n');
writeFileSync(sitemapPath, sitemap.replace('</urlset>', `${articles}\n</urlset>`));
console.log(`Wrote static route pages: ${[...ROUTES, ...impactPaths].join(', ')}`);
