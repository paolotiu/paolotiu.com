# paolotiu.com

My personal website and portfolio — [paolotiu.com](https://paolotiu.com).

Built with [TanStack Start](https://tanstack.com/start) (TanStack Router + Vite),
React 19, and Tailwind CSS v4.

## Tech stack

- **[TanStack Start](https://tanstack.com/start)** — full-stack React framework with file-based routing
- **[React 19](https://react.dev)**
- **[Vite 6](https://vite.dev)** — dev server and bundler
- **[Tailwind CSS v4](https://tailwindcss.com)** — styling
- **[Motion](https://motion.dev)** — animations
- **[Content Collections](https://www.content-collections.dev)** + **[Zod](https://zod.dev)** — type-safe MDX blog posts
- **TypeScript**

## Development

Install dependencies and start the dev server (runs on [http://localhost:3000](http://localhost:3000)):

```sh
pnpm install
pnpm dev
```

## Scripts

| Command      | Description                              |
| ------------ | ---------------------------------------- |
| `pnpm dev`   | Start the dev server on port 3000        |
| `pnpm build` | Build for production and type-check      |
| `pnpm start` | Run the production server from `.output` |

## Project structure

```
content/posts/      MDX blog posts (validated by content-collections.ts)
archived-posts/     Unpublished / shelved posts
src/
  routes/           File-based routes (TanStack Router)
  sections/index/   Homepage sections (projects, writing, contact)
  components/       Shared UI (navbar, animations, error boundaries)
  styles/           Global CSS and fonts
  assets/           Images and logos
public/             Static assets
```

## Writing

Blog posts live in `content/posts/` as `.mdx` files. Each post needs frontmatter
matching the schema in `content-collections.ts`:

```mdx
---
title: My Post Title
summary: A short description.
publishedAt: 2024-01-01
tags: react, typescript
---

Post content goes here.
```

Posts are rendered at `/writing/$slug`.

## Deployment

Deployed on [Netlify](https://netlify.com).
