import type { APIRoute } from 'astro';
import data from '../../bian/data.json';
import engine from '../../bian/engine.js?raw';
import template from '../../bian/template.html?raw';

// The BiAn practice page carries its own styles, script and data in one file, outside the site layout.
export const GET: APIRoute = () =>
  new Response(
    template
      // Functions, because "$" in a replacement string has a meaning of its own.
      .replace('/*DATA*/', () => `const DATA=${JSON.stringify(data).replace(/<\//g, '<\\/')};`)
      .replace('/*ENGINE*/', () => engine),
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
