import type { MetadataRoute } from "next";

import { site } from "@/lib/site";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about/our-story",
    "/about/our-dentists",
    "/about/our-team",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/new-patients",
    "/insurance",
    "/faq",
    "/contact",
    "/privacy",
    "/accessibility",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" }));
}
