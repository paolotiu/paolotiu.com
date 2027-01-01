import { createFileRoute, redirect } from '@tanstack/react-router';

// Posts briefly lived at /writing/<slug>; they're back at their original /blog/<slug>.
export const Route = createFileRoute('/writing/$slug')({
  ssr: true,
  beforeLoad: ({ params }) => {
    throw redirect({ to: '/blog/$slug', params, statusCode: 301 });
  },
});
