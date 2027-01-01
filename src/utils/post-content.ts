// Nitro's build does a plain-text replace of `process.env.NODE_ENV`, even inside string
// literals, which breaks the bundle when a post's code sample contains it. Posts are
// stored with a placeholder (see content-collections.ts) and restored before rendering.
const PLACEHOLDER = '__PROCESS_ENV__';
const PROCESS_ENV = ['process', 'env'].join('.');

export const escapePostContent = (content: string) => content.replaceAll(PROCESS_ENV, PLACEHOLDER);
export const restorePostContent = (content: string) => content.replaceAll(PLACEHOLDER, PROCESS_ENV);
