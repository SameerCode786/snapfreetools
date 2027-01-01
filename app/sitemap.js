import { ALL_TOOLS } from "@/features/tools-hub/constants/allToolsRegistry";
import { BLOG_ARTICLES } from "@/features/blog/data/articles";
import { BLOG_CATEGORIES } from "@/features/blog/data/categories";

export default async function sitemap() {
  const baseUrl = "https://www.snapfreetools.com";
  
  // Extract dynamic routes from the registry where status is 'live' and not future
  const toolRoutes = ALL_TOOLS
    .filter(tool => tool.status === "live" && !tool.future)
    .map(tool => `/${tool.slug}`);

  // Need to ensure unique routes just in case
  const coreRoutes = Array.from(new Set([
    "",
    "/tools",
    // "/ai-tools" excluded while placeholder/coming-soon
    "/about",
    "/contact",
    "/calculators",
    "/nust",
    "/us-gpa",
    "/uk-grade",
    "/pdf-tools",
    "/blog",
    ...toolRoutes
  ]));

  // Dedicated academic guides and grading scale documentation
  const academicGuideRoutes = [
    "/how-to-calculate-gpa",
    "/what-is-gpa",
    "/what-is-a-good-gpa",
    "/gpa-vs-cgpa",
    "/cgpa-to-percentage-formula"
  ];

  // Pre-rendered university-specific calculator scale pages
  const universityCalculatorRoutes = [
    "/gpa-calculator/fast",
    "/gpa-calculator/nust",
    "/gpa-calculator/comsats",
    "/gpa-calculator/uet",
    "/gpa-calculator/lums",
    "/gpa-calculator/pakistan",
    "/merit-calculator/fast",
    "/merit-calculator/comsats",
    "/merit-calculator/uet"
  ];

  // Key educational and comparative resource hubs
  const resourceHubRoutes = [
    "/guides",
    "/guides/how-to-find-college-credits",
    "/faqs",
    "/comparisons"
  ];

  const blogArticleRoutes = BLOG_ARTICLES.map(article => ({
    route: `/blog/${article.slug}`,
    lastModified: article.updatedAt || article.publishedAt || null
  }));
  const blogCategoryRoutes = []; // Excluded empty/single-post category archives from sitemap

  const legalRoutes = [
    "/privacy-policy",
    "/terms",
    "/cookie-policy",
    "/disclaimer",
    "/advertising-disclosure",
    "/dmca",
    "/accessibility"
  ];

  const NUST_LAST_MODIFIED = {
    "/nust": "2026-12-03",
    "/nust/aggregate-calculator": "2026-12-03",
    "/nust/ibcc-equivalence-calculator": "2026-12-04",
    "/gpa-calculator/nust": "2026-12-05",
    "/us-gpa": "2026-12-06",
    "/us-gpa/high-school-gpa-calculator": "2026-12-06",
    "/us-gpa/uc-gpa-calculator": "2026-12-06",
    "/us-gpa/cumulative-gpa-calculator": "2026-12-06",
    "/uk-grade": "2026-12-08",
    "/uk-grade/ucas-points-calculator": "2026-12-08",
    "/uk-grade/degree-classification-calculator": "2026-12-08",
  };

  const sitemapEntries = [
    ...coreRoutes.map(route => ({
      url: `${baseUrl}${route}`,
      ...(NUST_LAST_MODIFIED[route] ? { lastModified: NUST_LAST_MODIFIED[route] } : {}),
      changeFrequency: "weekly",
      priority: route === "" ? 1.0 : 0.8
    })),
    ...academicGuideRoutes.map(route => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "weekly",
      priority: 0.8
    })),
    ...universityCalculatorRoutes.map(route => ({
      url: `${baseUrl}${route}`,
      ...(NUST_LAST_MODIFIED[route] ? { lastModified: NUST_LAST_MODIFIED[route] } : {}),
      changeFrequency: "weekly",
      priority: 0.8
    })),
    ...resourceHubRoutes.map(route => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "weekly",
      priority: 0.7
    })),
    ...blogArticleRoutes.map(({ route, lastModified }) => ({
      url: `${baseUrl}${route}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly",
      priority: 0.7
    })),
    ...blogCategoryRoutes.map(route => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "monthly",
      priority: 0.6
    })),
    ...legalRoutes.map(route => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "monthly",
      priority: 0.5
    }))
  ];

  const uniqueEntries = new Map();
  for (const entry of sitemapEntries) {
    const existing = uniqueEntries.get(entry.url);
    if (!existing) {
      uniqueEntries.set(entry.url, entry);
    } else if (!existing.lastModified && entry.lastModified) {
      uniqueEntries.set(entry.url, { ...existing, lastModified: entry.lastModified });
    }
  }

  return Array.from(uniqueEntries.values());
}
