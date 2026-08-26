import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://kundaliniaura.com/sitemap.xml",
    host: "https://kundaliniaura.com",
  };
}
