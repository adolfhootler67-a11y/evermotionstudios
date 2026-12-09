import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://evermotionstudios.com",
      lastModified: new Date(),
      priority: 1,
    },
  ];
}
