import { defineCollection, defineConfig } from '@content-collections/core';
import { z } from 'zod';
import { escapePostContent } from './src/utils/post-content';

const posts = defineCollection({
  name: 'posts',
  directory: 'content/posts',
  include: '**/*.mdx',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.string(),
    tags: z.string(),
    image: z.string().optional(),
  }),
  transform: (post) => ({
    ...post,
    content: escapePostContent(post.content),
  }),
});

export default defineConfig({
  collections: [posts],
});
