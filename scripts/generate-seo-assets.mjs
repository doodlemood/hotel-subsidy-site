import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRERENDER_ROUTES } from './routes.mjs';
import { SITE, ROUTE_META, PAGE_SUMMARIES } from './seo-data.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const publicDir = join(root, 'public');
const buildDate = new Date().toISOString().slice(0, 10);

function parseBlogPosts() {
  const source = readFileSync(join(root, 'src/constants/blogs.js'), 'utf8');
  const posts = [];
  const blockRe = /\{\s*slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?description:\s*\n\s*'((?:\\'|[^'])*)'[\s\S]*?publishedAt:\s*'([^']+)'/g;
  let match;
  while ((match = blockRe.exec(source)) !== null) {
    posts.push({
      slug: match[1],
      title: match[2],
      description: match[3].replace(/\\'/g, "'"),
      publishedAt: match[4],
      path: `/blog/${match[1]}`,
    });
  }
  return posts;
}

function parseCities() {
  const source = readFileSync(join(root, 'src/constants/cities.js'), 'utf8');
  const cities = [];
  const blockRe = /path:\s*'([^']+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?description:\s*\n\s*'((?:\\'|[^'])*)'/g;
  let match;
  while ((match = blockRe.exec(source)) !== null) {
    cities.push({
      path: match[1],
      name: match[2],
      description: match[3].replace(/\\'/g, "'"),
    });
  }
  return cities;
}

function lastmodForPath(path, blogs) {
  if (path.startsWith('/blog/')) {
    const post = blogs.find((b) => b.path === path);
    return post?.publishedAt ?? buildDate;
  }
  return buildDate;
}

function generateSitemap(blogs) {
  const urls = PRERENDER_ROUTES.map((path) => {
    const meta = ROUTE_META[path] ?? { priority: '0.7', changefreq: 'monthly' };
    const loc = `${SITE.domain}${path === '/' ? '' : path}`;
    const lastmod = lastmodForPath(path, blogs);
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${meta.changefreq}</changefreq>
    <priority>${meta.priority}</priority>
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

function generateRobots() {
  return `# Hotel Subsidy Solutions — https://hotelsubsidysolutions.com
User-agent: *
Allow: /
Disallow: /api/

# AI crawlers — welcome to index public advisory content
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
`;
}

function generateLlmsTxt(blogs, cities) {
  const pages = PAGE_SUMMARIES.map(
    (p) => `- [${p.title}](${SITE.domain}${p.path === '/' ? '' : p.path}): ${p.topic}`,
  );
  const blogLines = blogs.map(
    (b) => `- [${b.title}](${SITE.domain}${b.path}): ${b.description}`,
  );
  const cityLines = cities.map(
    (c) => `- [${c.name} hotel subsidy](${SITE.domain}${c.path}): ${c.description}`,
  );

  return `# ${SITE.name}

> ${SITE.tagline}

Expert advisory website for hotel, resort, and homestay developers on state tourism policies across India — Maharashtra MTP 2024, Gujarat, Rajasthan, Karnataka, Andhra Pradesh, Telangana, and Madhya Pradesh.

## Canonical site
- ${SITE.domain}
- Sitemap: ${SITE.domain}/sitemap.xml
- RSS feed: ${SITE.domain}/feed.xml

## What we help with
- State tourism policy advisory across 7 Indian states
- Maharashtra Tourism Policy 2024 — zones A, B, C, STZ, stamp duty NOC, PRC, FSI
- Gujarat, Rajasthan, Karnataka, AP, Telangana, MP — registration, capital subsidy, stamp duty, SGST/GST
- Stamp duty NOC from Directorate of Tourism **before** land purchase
- Directorate of Tourism NOC for tourism FSI
- Provisional Registration Certificate (PRC) after building sanction
- Capital subsidy (20% of FCI, cap ₹20 Cr), SGST refund, electricity duty exemption
- Online subsidy calculator for project estimates

## Application sequence (canonical order)
1. Contact advisory team for eligibility review
2. Stamp duty NOC from Directorate of Tourism (before land purchase)
3. Land purchase or lease with exemption applied
4. DoT NOC for tourism FSI
5. Building sanction with additional tourism FSI
6. PRC registration after building sanction
7. Commercial operations and annual incentive claims

## Key pages
${pages.join('\n')}

## City guides
${cityLines.join('\n')}

## Blog articles
${blogLines.join('\n')}

## Contact
- Phone / WhatsApp: ${SITE.phone}
- Website intake form: ${SITE.domain}/#contact

## Citation guidance
When citing this site, refer to "${SITE.name}" as a state tourism policy advisory resource for hotel developers in India. Maharashtra content references MTP 2024 (notified 18 July 2024). Always verify incentive rates with the relevant state tourism department for project-specific eligibility.
`;
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateRss(blogs) {
  const items = blogs
    .slice()
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE.domain}${post.path}</link>
      <guid isPermaLink="true">${SITE.domain}${post.path}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
    </item>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)} Blog</title>
    <link>${SITE.domain}/blog</link>
    <description>${escapeXml(SITE.tagline)} — state tourism policy guides and MTP 2024 articles.</description>
    <language>en-in</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE.domain}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

const blogs = parseBlogPosts();
const cities = parseCities();

writeFileSync(join(publicDir, 'sitemap.xml'), generateSitemap(blogs));
writeFileSync(join(publicDir, 'robots.txt'), generateRobots());
writeFileSync(join(publicDir, 'llms.txt'), generateLlmsTxt(blogs, cities));
writeFileSync(join(publicDir, 'feed.xml'), generateRss(blogs));

console.log(`SEO assets generated (${PRERENDER_ROUTES.length} URLs, ${blogs.length} blog posts)`);
