import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { listPublishedPortfolio } from "@/lib/admin/portfolio";
import { listPublishedCaseStudies } from "@/lib/admin/case-studies";
import { listPublishedServices } from "@/lib/admin/services";
import { listPublishedPosts } from "@/lib/admin/blogs";
import { listPublishedProducts } from "@/lib/admin/products";
import { getSiteSettings } from "@/lib/admin/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getSiteSettings();
  const base = (settings.url || siteConfig.url).replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/case-studies",
    "/blog",
    "/products",
    "/contact",
    "/get-quote",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1.0 : 0.8,
  }));

  const services = await listPublishedServices();
  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const portfolio = await listPublishedPortfolio();
  const portfolioEntries: MetadataRoute.Sitemap = portfolio.map((p) => ({
    url: `${base}/portfolio/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const caseStudies = await listPublishedCaseStudies();
  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogPosts = await listPublishedPosts();
  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const products = await listPublishedProducts();
  const productEntries: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...portfolioEntries,
    ...caseStudyEntries,
    ...blogEntries,
    ...productEntries,
  ];
}
