import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://internet-cepat.id/sitemap.xml",
    host: "https://internet-cepat.id",
  };
}
