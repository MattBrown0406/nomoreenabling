/**
 * Sitemap Generator
 * 
 * Auto-generates sitemap.xml at build time from:
 * - Static routes defined below
 * - All blog post slugs from blogPosts data
 * 
 * Run: npx tsx scripts/generate-sitemap.ts
 * Also runs automatically at build time via Vite plugin.
 */

const DOMAIN = "https://nomoreenabling.com";

// Derived from the same data the router and prerenderer use, so a new answer
// or glossary entry can never be prerendered yet missing from the sitemap.
import { answerDetailPaths, glossaryTermPaths } from "../src/data/aeoAnswers";
import { metroPagePaths, westernStatePaths } from "../src/data/westernInterventions";

export interface SitemapArticle {
  slug: string;
  date?: string;
}

export interface SitemapInput {
  articles: SitemapArticle[];
  categories?: string[];
  topicHubs?: string[];
  supportOffers?: string[];
  lastmods?: Record<string, string>;
}

// Static pages with their priorities and change frequencies
export const staticPages: { path: string; priority: string; changefreq: string }[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/start-here", priority: "0.95", changefreq: "monthly" },
  { path: "/next-step", priority: "0.8", changefreq: "monthly" },
  { path: "/two-households", priority: "0.9", changefreq: "monthly" },
  { path: "/the-mirror", priority: "0.9", changefreq: "monthly" },
  { path: "/work-with-matt", priority: "0.95", changefreq: "monthly" },
  { path: "/enabling-answer-center", priority: "0.95", changefreq: "monthly" },
  { path: "/intervention-services", priority: "0.95", changefreq: "monthly" },
  ...westernStatePaths().map((path) => ({ path, priority: "0.9", changefreq: "monthly" })),
  { path: "/family-addiction-help", priority: "0.95", changefreq: "monthly" },
  ...metroPagePaths().map((path) => ({ path, priority: "0.85", changefreq: "monthly" })),
  { path: "/help-for-parents", priority: "0.95", changefreq: "monthly" },
  { path: "/intervention-help", priority: "0.95", changefreq: "monthly" },
  { path: "/family-addiction-coaching", priority: "0.95", changefreq: "monthly" },
  { path: "/addiction-intervention-for-adult-child", priority: "0.95", changefreq: "monthly" },
  { path: "/alcohol-intervention-help", priority: "0.95", changefreq: "monthly" },
  { path: "/what-to-do-when-they-refuse-treatment", priority: "0.95", changefreq: "monthly" },
  { path: "/family-addiction-consultation", priority: "0.95", changefreq: "monthly" },
  { path: "/family-situation-assessment", priority: "0.95", changefreq: "monthly" },
  { path: "/articles", priority: "0.9", changefreq: "weekly" },
  { path: "/topic-hubs", priority: "0.85", changefreq: "monthly" },
  { path: "/answers", priority: "0.95", changefreq: "monthly" },
  ...answerDetailPaths.map((path) => ({ path, priority: "0.85", changefreq: "monthly" })),
  { path: "/glossary", priority: "0.85", changefreq: "monthly" },
  ...glossaryTermPaths.map((path) => ({ path, priority: "0.8", changefreq: "monthly" })),
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/advertise", priority: "0.7", changefreq: "monthly" },
  { path: "/advertise/media-kit", priority: "0.7", changefreq: "monthly" },
  { path: "/boundaries-course", priority: "0.8", changefreq: "monthly" },
  { path: "/family-support-guide", priority: "0.8", changefreq: "monthly" },
  { path: "/helping-or-enabling", priority: "0.8", changefreq: "monthly" },
  { path: "/professional-guidance-signs", priority: "0.8", changefreq: "monthly" },
  { path: "/why-families-need-support", priority: "0.8", changefreq: "monthly" },
  { path: "/grounding-reminder", priority: "0.7", changefreq: "monthly" },
  { path: "/family-system-notes", priority: "0.7", changefreq: "monthly" },
  { path: "/trusted-tools", priority: "0.75", changefreq: "monthly" },
  { path: "/enabling-cost-calculator", priority: "0.8", changefreq: "monthly" },
  { path: "/tools", priority: "0.8", changefreq: "monthly" },
  { path: "/press", priority: "0.6", changefreq: "monthly" },
  { path: "/privacy", priority: "0.5", changefreq: "monthly" },
  { path: "/terms", priority: "0.5", changefreq: "monthly" },
  { path: "/cookies", priority: "0.5", changefreq: "monthly" },
];

const toLastMod = (date?: string) => {
  if (!date) return null;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().slice(0, 10);
};

// XML text escaping preserves the actual route (including literal ampersands).
// URL encoding or changing category slugs here would point at different pages.
const escapeXmlText = (value: string) => value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&apos;");

const formatUrl = ({
  loc,
  changefreq,
  priority,
  lastmod,
}: {
  loc: string;
  changefreq: string;
  priority: string;
  lastmod?: string | null;
}) => `  <url>
    <loc>${escapeXmlText(loc)}</loc>
${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

export function generateSitemapXml(input: SitemapInput | string[]): string {
  const normalizedInput: SitemapInput = Array.isArray(input)
    ? { articles: input.map((slug) => ({ slug })) }
    : input;

  const urls: string[] = [];

  for (const page of staticPages) {
    urls.push(formatUrl({
      loc: `${DOMAIN}${page.path}`,
      changefreq: page.changefreq,
      priority: page.priority,
      lastmod: toLastMod(normalizedInput.lastmods?.[page.path]),
    }));
  }

  for (const category of normalizedInput.categories ?? []) {
    const route = `/category/${category}`;
    urls.push(formatUrl({
      loc: `${DOMAIN}${route}`,
      changefreq: "weekly",
      priority: "0.75",
      lastmod: toLastMod(normalizedInput.lastmods?.[route]),
    }));
  }

  for (const hub of normalizedInput.topicHubs ?? []) {
    const route = `/topic-hubs/${hub}`;
    urls.push(formatUrl({
      loc: `${DOMAIN}${route}`,
      changefreq: "monthly",
      priority: "0.8",
      lastmod: toLastMod(normalizedInput.lastmods?.[route]),
    }));
  }

  for (const offer of normalizedInput.supportOffers ?? []) {
    const route = `/support/${offer}`;
    urls.push(formatUrl({
      loc: `${DOMAIN}${route}`,
      changefreq: "monthly",
      priority: "0.75",
      lastmod: toLastMod(normalizedInput.lastmods?.[route]),
    }));
  }

  for (const article of normalizedInput.articles) {
    const route = `/articles/${article.slug}`;
    urls.push(formatUrl({
      loc: `${DOMAIN}${route}`,
      lastmod: toLastMod(normalizedInput.lastmods?.[route] || article.date),
      changefreq: "monthly",
      priority: "0.7",
    }));
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}
