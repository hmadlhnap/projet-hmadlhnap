import type { MetadataRoute } from "next";

import { getActivitySlugs } from "@/data/activities";
import { getBlogSitemapEntries } from "@/lib/blogs";
import { getDayTripSitemapEntries } from "@/lib/daytrips";
import { getTourSitemapEntries } from "@/lib/tours";

const SITE_URL = "https://marrakechpackage.com";

/* Change this date when the text of a main page or an activity changes. */
const PAGES_UPDATED = new Date("2026-12-29");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const activitySlugs = getActivitySlugs();

  const [blogEntries, dayTripEntries, tourEntries] = await Promise.all([
    getBlogSitemapEntries(),
    getDayTripSitemapEntries(),
    getTourSitemapEntries(),
  ]);

  /* =========================================================
     STATIC PAGES
  ========================================================= */

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/marrakech-tours`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/destinations`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/shared-group-tours`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/day-trips`,
      lastModified: PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/cancellation-policy`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  /* =========================================================
     TOUR PAGES
  ========================================================= */

  const tourPages: MetadataRoute.Sitemap = tourEntries.map(({ slug, lastModified }) => ({
    url: `${SITE_URL}/tours/${slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  /* =========================================================
     DAY TRIP PAGES
  ========================================================= */

  const dayTripPages: MetadataRoute.Sitemap = dayTripEntries.map(({ slug, lastModified }) => ({
    url: `${SITE_URL}/day-trips/${slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  /* =========================================================
     BLOG POSTS
  ========================================================= */

  const blogPages: MetadataRoute.Sitemap = blogEntries.map(({ slug, lastModified }) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  /* =========================================================
     ACTIVITY PAGES
  ========================================================= */

  const activityPages: MetadataRoute.Sitemap = activitySlugs.map((slug) => ({
    url: `${SITE_URL}/activities/${slug}`,
    lastModified: PAGES_UPDATED,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  /* =========================================================
     FINAL SITEMAP
  ========================================================= */

  return [
    ...staticPages,
    ...tourPages,
    ...dayTripPages,
    ...activityPages,
    ...blogPages,
  ];
}
