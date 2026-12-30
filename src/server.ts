import { createStartHandler, defaultStreamHandler } from '@tanstack/react-start/server';
import { createRouter } from './router';

const startHandler = createStartHandler({ createRouter })(defaultStreamHandler);

// TanStack Router reads a literal `$name` path segment (e.g. `/users/$userId`) as a
// param placeholder and answers with a redirect to itself, so crawlers that picked
// up route patterns get stuck in a loop. No real URL on this site has one.
const hasParamPlaceholder = (pathname: string) => {
  try {
    pathname = decodeURIComponent(pathname);
  } catch {}
  return pathname.split('/').some((segment) => segment.startsWith('$'));
};

export default async function handler(ctx: { request: Request }) {
  if (hasParamPlaceholder(new URL(ctx.request.url).pathname)) {
    return new Response(
      '<!doctype html><title>Page not found</title><p>The page you are looking for does not exist. <a href="/">Go home</a></p>',
      { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    );
  }
  return startHandler(ctx);
}
