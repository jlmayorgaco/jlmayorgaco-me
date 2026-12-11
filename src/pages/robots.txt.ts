import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => new Response(
  `# JLMT LAB - Robots.txt

User-agent: *
Allow: /

# Disallow admin/private
Disallow: /api/
Disallow: /_/

# Crawl-delay (optional)
Crawl-delay: 1

# Specific crawlers
User-agent: Googlebot
Allow: /
Crawl-delay: 1

User-agent: GPTBot
Allow: /
Disallow: /api/

User-agent: ClaudeBot
Allow: /
Disallow: /api/

User-agent: Bytespider
Disallow: /

Sitemap: ` + new URL('/sitemap-index.xml', site).href + '\n',
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
