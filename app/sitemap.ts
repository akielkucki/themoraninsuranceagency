import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/coverage",
    "/about",
    "/reviews",
    "/clients",
    "/contact",
    "/privacy",
  ].map((path) => ({ url: `${site.url}${path}` }));
}
