import type { APIRoute } from 'astro';
import { posts } from '../posts';

function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export const GET: APIRoute = async ({ site }) => {
  const entries = await Promise.all(posts.map(async post => {
    const html = await post.file.compiledContent();
    return `<entry>
    <title>${escapeXml(post.title)}</title>
    <link href="${new URL(post.url, site)}" />
    <updated>${post.date}T00:00:00Z</updated>
    <id>http://themldude.com/${escapeXml(post.route)}</id>
    <content type="html">${escapeXml(html)}</content>
  </entry>`;
  }));
  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>The ML Dude</title>
  <link href="${new URL('/atom.xml', site)}" rel="self" />
  <link href="${site}" />
  <updated>${new Date().toISOString()}</updated>
  <id>http://themldude.com/</id>
  <author><name>The ML Dude</name><email>pushkar@cc.gatech.edu</email></author>
  ${entries.join('\n  ')}
</feed>`, { headers: { 'Content-Type': 'application/atom+xml' } });
};
