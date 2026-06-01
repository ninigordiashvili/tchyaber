import type { MetadataRoute } from "next";
import { works, designs } from "@/lib/data";
import { workSlug, designSlug } from "@/lib/slug";

const BASE = "https://tchyaber.com";
const LOCALES = ["en", "ka"] as const;

const HERO_IMAGES = [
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

const BOOK_ALTERNATES = {
  languages: {
    en: `${BASE}/en/book`,
    ka: `${BASE}/ka/book`,
    "x-default": `${BASE}/en/book`,
  },
};

const FAQ_ALTERNATES = {
  languages: {
    en: `${BASE}/en/faq`,
    ka: `${BASE}/ka/faq`,
    "x-default": `${BASE}/en/faq`,
  },
};

function workAlternates(slug: string) {
  return {
    languages: {
      en: `${BASE}/en/works/${slug}`,
      ka: `${BASE}/ka/works/${slug}`,
      "x-default": `${BASE}/en/works/${slug}`,
    },
  };
}

function designAlternates(slug: string) {
  return {
    languages: {
      en: `${BASE}/en/designs/${slug}`,
      ka: `${BASE}/ka/designs/${slug}`,
      "x-default": `${BASE}/en/designs/${slug}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const corePages: MetadataRoute.Sitemap = [
    { url: `${BASE}/en`, lastModified: now, changeFrequency: "weekly", priority: 1.0, alternates: LANG_ALTERNATES, images: HERO_IMAGES },
    { url: `${BASE}/ka`, lastModified: now, changeFrequency: "weekly", priority: 0.9, alternates: LANG_ALTERNATES, images: HERO_IMAGES },
    { url: `${BASE}/en/book`, lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates: BOOK_ALTERNATES },
    { url: `${BASE}/ka/book`, lastModified: now, changeFrequency: "monthly", priority: 0.7, alternates: BOOK_ALTERNATES },
    { url: `${BASE}/en/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7, alternates: FAQ_ALTERNATES },
    { url: `${BASE}/ka/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.6, alternates: FAQ_ALTERNATES },
  ];

  const workPages: MetadataRoute.Sitemap = LOCALES.flatMap((lang) =>
    works.map((w) => {
      const slug = workSlug(w);
      return {
        url: `${BASE}/${lang}/works/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: lang === "en" ? 0.7 : 0.6,
        alternates: workAlternates(slug),
        images: w.image ? [`${BASE}${w.image}`] : undefined,
      };
    }),
  );

  const designPages: MetadataRoute.Sitemap = LOCALES.flatMap((lang) =>
    designs.map((d) => {
      const slug = designSlug(d);
      return {
        url: `${BASE}/${lang}/designs/${slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: lang === "en" ? 0.6 : 0.5,
        alternates: designAlternates(slug),
        images: [`${BASE}/designs/mockup.png`],
      };
    }),
  );

  return [...corePages, ...workPages, ...designPages];
}
