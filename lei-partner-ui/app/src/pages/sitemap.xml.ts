import { GetServerSideProps } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://leipartner.com";

// Define priority levels for different types of pages
const PRIORITIES = {
  HOME: "1.0",
  BLOG: "0.8",
  LEGAL: "0.6",
  NEWS: "0.7",
  DEFAULT: "0.5"
};

// Define change frequencies
const CHANGE_FREQ = {
  DAILY: "daily",
  WEEKLY: "weekly",
  MONTHLY: "monthly"
};

function generateSiteMap(posts: { loc: string; lastmod: string }[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
                http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  <!-- Home pages -->
  <url>
    <loc>${BASE_URL}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.HOME}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/et-ee</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.HOME}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-ee</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.HOME}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-dk</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.HOME}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-lu</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.HOME}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-ie</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.HOME}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-nl</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.HOME}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-ng</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.HOME}</priority>
  </url>

  <!-- Blog pages -->
  <url>
    <loc>${BASE_URL}/en-gb/blog</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.BLOG}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-ee/blog</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.BLOG}</priority>
  </url>

  <!-- Legal pages -->
  <url>
    <loc>${BASE_URL}/et-ee/muugitingimused</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/et-ee/privaatsuspoliitika</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-ee/terms-conditions</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-gb/terms-conditions</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-ee/privacy-policy</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-gb/privacy-policy</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-dk/terms-conditions</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-dk/privacy-policy</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-lu/terms-conditions</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-lu/privacy-policy</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-ie/terms-conditions</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-ie/privacy-policy</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-nl/terms-conditions</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>
  <url>
    <loc>${BASE_URL}/en-nl/privacy-policy</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${CHANGE_FREQ.WEEKLY}</changefreq>
    <priority>${PRIORITIES.LEGAL}</priority>
  </url>

  ${posts
    .map((post) => {
      return `
  <url>
    <loc>${post.loc}</loc>
    <lastmod>${post.lastmod}</lastmod>
    <changefreq>${CHANGE_FREQ.DAILY}</changefreq>
    <priority>${PRIORITIES.NEWS}</priority>
  </url>`;
    })
    .join("")}
</urlset>`;
}

/**
 * This component never renders on the client since the XML is written directly.
 */
function SiteMap() {
  return null;
}

/**
 * Use getServerSideProps to ensure the response object (res) is available.
 */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const response = await fetch(
      (process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://lei-partner-api.onrender.com") +
        `/v1/news/slugs`
    );
    const data = response.ok ? await response.json() : [];

    // Map the fetched data to locale-specific URLs.
    const posts = data.flatMap(({ slug, updatedAt, locale }: any) => {
      if (locale === "en") {
        return [
          { loc: `${BASE_URL}/en-et/${slug}`, lastmod: updatedAt },
          { loc: `${BASE_URL}/en-gb/${slug}`, lastmod: updatedAt },
          { loc: `${BASE_URL}/en-ie/${slug}`, lastmod: updatedAt },
          { loc: `${BASE_URL}/en-dk/${slug}`, lastmod: updatedAt },
          { loc: `${BASE_URL}/en-lu/${slug}`, lastmod: updatedAt },
          { loc: `${BASE_URL}/en-nl/${slug}`, lastmod: updatedAt },
        ];
      } else if (locale === "ee") {
        return [{ loc: `${BASE_URL}/ee-et/${slug}`, lastmod: updatedAt }];
      }
      return [];
    });

    // Generate the XML sitemap.
    const sitemap = generateSiteMap(posts);

    // Set response headers and send the XML to the client.
    res.setHeader("Content-Type", "text/xml");
    res.write(sitemap);
    res.end();
  } catch (error) {
    console.error("Error generating sitemap", error);
    if (res) {
      res.statusCode = 500;
      res.end();
    }
  }

  return {
    props: {},
  };
};

export default SiteMap;
