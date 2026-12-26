// Files from public/ referenced in JavaScript need the deploy base path
// (for example /foryou-store/ on GitHub Pages); Vite does not rewrite them.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
