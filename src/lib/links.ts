/** Helpers for links, so the site works at any address (sub-folder or domain). */

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Adds the site's base folder to internal links; leaves other links alone. */
export const href = (link: string) => (link.startsWith('/') ? base + link : link);

export const isExternal = (link: string) => /^https?:/.test(link);

export const slugify = (text: string) =>
  text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
