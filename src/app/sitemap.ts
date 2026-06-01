import type { MetadataRoute } from "next";

const BASE = "https://tchyaber.com";

const IMAGES = [
  `${BASE}/hero/portrait.png`,
  `${BASE}/hero/01.png`,
  `${BASE}/hero/02.png`,
  `${BASE}/hero/03.png`,
  `${BASE}/hero/04.png`,
  `${BASE}/portfolio/01.png`,
  `${BASE}/portfolio/02.png`,
  `${BASE}/portfolio/03.png`,
  `${BASE}/portfolio/04.png`,
];

const LANG_ALTERNATES = {
  languages: {
    en: `${BASE}/en`,
    ka: `${BASE}/ka`,
    "x-default": `${BASE}/en`,
  },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${BASE}/en`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: LANG_ALTERNATES,
      images: IMAGES,
    },
    {
      url: `${BASE}/ka`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: LANG_ALTERNATES,
      images: IMAGES,
    },
  ];
}
