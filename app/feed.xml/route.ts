import { getAllArticles } from '@/lib/content';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const siteUrl = 'https://growthstackguide.com';
  const articles = getAllArticles();

  const itemsXml = articles
    .map((article) => {
      const link = `${siteUrl}/blog/${article.slug}/`;
      const pubDate = new Date(article.frontmatter.date).toUTCString();
      return `    <item>
      <title>${escapeXml(article.frontmatter.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(article.frontmatter.category)}</category>
      <description>${escapeXml(article.frontmatter.description)}</description>
    </item>`;
    })
    .join('\n');

  const lastBuildDate =
    articles.length > 0
      ? new Date(articles[0].frontmatter.updated || articles[0].frontmatter.date).toUTCString()
      : new Date('2026-12-20').toUTCString();

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Growth Stack Guide</title>
    <link>${siteUrl}/</link>
    <description>Independent coverage of newly launched AI tools, free utilities, open-source AI projects, GitHub repositories, AI agents, Claude Code workflows, and practical automation.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
