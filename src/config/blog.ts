// Helpers shared by the blog list and the article pages.

export const isoDate = (d: Date): string => d.toISOString().slice(0, 10);

export const longDate = (d: Date): string =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Article text without Markdown, for excerpts and word counts. */
export const plainText = (md = ''): string =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export const excerpt = (md = '', n = 155): string => {
  const t = plainText(md);
  return t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t;
};

export const postUrl = (p: { id: string; data: { category: string } }): string => `/${p.data.category}/${p.id}`;
