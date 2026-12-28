import type { APIRoute } from 'astro';
import barlow400 from '@fontsource/barlow/400.css?raw';
import barlow600 from '@fontsource/barlow/600.css?raw';
import condensed600 from '@fontsource/barlow-condensed/600.css?raw';
import xanhMono from '@fontsource/xanh-mono/400.css?raw';
import data from '../../bian/data.json';
import engine from '../../bian/engine.js?raw';
import { NAV, OG_IMAGE, REPO } from '../../data/site';
import template from '../../bian/template.html?raw';

const files = import.meta.glob<string>(
  [
    '/node_modules/@fontsource/barlow/files/*-{400,600}-normal.woff*',
    '/node_modules/@fontsource/barlow-condensed/files/*-600-normal.woff*',
    '/node_modules/@fontsource/xanh-mono/files/*-400-normal.woff*',
  ],
  { query: '?url', import: 'default', eager: true },
);
const urls = new Map(Object.entries(files).map(([path, url]) => [path.split('/').pop(), url]));
const fonts = [barlow400, barlow600, condensed600, xanhMono].join('\n').replace(/\.\/files\/([\w.-]+)/g, (_, name: string) => {
  const url = urls.get(name);
  if (!url) throw new Error(`Font file not found: ${name}`);
  return url;
});

// Same keys as src/components/SiteHeader.astro.
const menu = [...NAV, { href: REPO, label: 'GitHub' }]
  .map(({ href, label }) => `<li><a href="${href}"${href === '/bian/' ? ' aria-current="page"' : ''}>${label}</a></li>`)
  .join('');

// The BiAn practice page carries its own styles, script and data in one file, outside the site layout.
// It borrows the site menu and the site fonts.
export const GET: APIRoute = () =>
  new Response(
    template
      .replace('/__OG_IMAGE__', () => OG_IMAGE)
      // Functions, because "$" in a replacement string has a meaning of its own.
      .replace('/*FONTS*/', () => fonts)
      .replace('<!--MENU-->', () => menu)
      .replace('/*DATA*/', () => `const DATA=${JSON.stringify(data).replace(/<\//g, '<\\/')};`)
      .replace('/*ENGINE*/', () => engine),
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
