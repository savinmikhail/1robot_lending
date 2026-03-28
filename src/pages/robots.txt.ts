import type { APIRoute } from "astro";

import { site } from "../data/site";

const sitemapUrl = new URL("/sitemap.xml", site.siteUrl).toString();

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
