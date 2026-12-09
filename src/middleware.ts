import { defineMiddleware } from 'astro:middleware';
import { translateHtml } from './i18n/translate';
// FR pages render the English branch, then English strings are swapped for French at build time.
export const onRequest = defineMiddleware(async (ctx, next) => {
  const m = ctx.url.pathname.match(/\/(fr)\//);
  const res = await next();
  if (!m || !(res.headers.get('content-type') ?? 'text/html').includes('html')) return res;
  const html = await res.text();
  return new Response(translateHtml(html, 'fr'), { status: res.status, headers: res.headers });
});
