import type { MarkdownInstance } from 'astro';

const files = import.meta.glob<MarkdownInstance<{ title: string }>>('./posts/*.md', { eager: true });

export const posts = Object.entries(files).sort(([a], [b]) => b.localeCompare(a)).map(([path, file]) => {
  const match = path.match(/\/(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
  if (!match) throw new Error('Expected YYYY-MM-DD-slug.md for ' + path);
  const [, date, slug] = match;
  const route = date.replaceAll('-', '/') + '/' + slug;
  return {
    route,
    url: '/' + route + '.html',
    date,
    label: new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
    }),
    title: file.frontmatter.title,
    file,
  };
});
