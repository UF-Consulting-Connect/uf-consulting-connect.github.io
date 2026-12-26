import { site } from './content';
import { href } from './links';

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/**
 * Turns [words](link) into links. Everything else is treated as plain text.
 * A link that has not been provided yet shows as plain words.
 */
export function richText(text: string): string {
  return escapeHtml(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, words, target) => {
    const link = target === '@hirewarrington' ? escapeHtml(site.hireWarrington.link) : target;
    if (!/^(https?:\/\/|\/|mailto:)/.test(link)) return words;
    return `<a href="${href(link)}">${words}</a>`;
  });
}
