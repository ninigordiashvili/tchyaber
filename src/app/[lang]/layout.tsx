import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, JetBrains_Mono, Inter, Noto_Sans_Georgian } from "next/font/google";
import "../globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider, type Lang } from "@/lib/i18n";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-display-google",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body-google",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-google",
  display: "swap",
});

const georgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "700"],
  variable: "--font-georgian",
  display: "swap",
});

const SUPPORTED: readonly Lang[] = ["en", "ka"];

export function generateStaticParams() {
  return SUPPORTED.map((lang) => ({ lang }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await params;
  const isKa = lang === "ka";

  const title = isKa
    ? "ჩაიბერი — კიბერნეტიკული ტატუ მხატვარი · თბილისი"
    : "Tchyaber — Cybernetic Tattoo Artist · Tbilisi";
  const description = isKa
    ? "მორგებული კიბერსიგილური, ბლექვორქი და უნიკალური ტატუ ჩაიბერისგან. მიწისქვეშა სტუდია თბილისში."
    : "Custom cybersigil, blackwork and one-of-one tattoos by Tchyaber. Underground studio in Tbilisi, Georgia. Booking open.";

  return {
    metadataBase: new URL("https://tchyaber.com"),
    title: { default: title, template: "%s · Tchyaber" },
    description,
    keywords: [
      "tattoo Tbilisi",
      "tattoo artist Georgia",
      "blackwork tattoo",
      "cybersigil tattoo",
      "custom tattoo Tbilisi",
      "ტატუ თბილისი",
      "tchyaber",
    ],
    applicationName: "Tchyaber",
    authors: [{ name: "Tchyaber" }],
    creator: "Tchyaber",
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: "/en",
        ka: "/ka",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      url: `https://tchyaber.com/${lang}`,
      siteName: "Tchyaber",
      title,
      description,
      locale: isKa ? "ka_GE" : "en_US",
      alternateLocale: [isKa ? "en_US" : "ka_GE"],
      images: [
        {
          url: "/hero/portrait.png",
          width: 1200,
          height: 630,
          alt: isKa ? "ჩაიბერი — ტატუ სტუდია, თბილისი" : "Tchyaber tattoo studio, Tbilisi",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/hero/portrait.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: { icon: "/logo.svg" },
    category: "Tattoo studio",
  };
}

export default async function RootLayout({
  children,
  params,
}: { params: Promise<{ lang: string }>; children: React.ReactNode }) {
  const { lang } = await params;
  if (!SUPPORTED.includes(lang as Lang)) notFound();

  const isKa = lang === "ka";
  const description = isKa
    ? "მორგებული კიბერსიგილური, ბლექვორქი და უნიკალური ტატუ ჩაიბერისგან. მიწისქვეშა სტუდია თბილისში."
    : "Custom cybersigil, blackwork and one-of-one tattoos by Tchyaber. Underground studio in Tbilisi, Georgia.";

  return (
    <html
      lang={lang}
      className={`${display.variable} ${body.variable} ${mono.variable} ${georgian.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TattooParlor",
              name: "Tchyaber",
              alternateName: "TCHYABER",
              url: `https://tchyaber.com/${lang}`,
              image: "https://tchyaber.com/hero/portrait.png",
              logo: "https://tchyaber.com/logo.svg",
              email: "ink@tchyaber.com",
              description,
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Tbilisi",
                addressCountry: "GE",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 41.7151,
                longitude: 44.8271,
              },
              areaServed: { "@type": "City", name: "Tbilisi" },
              founder: { "@type": "Person", name: "Tchyaber" },
              foundingDate: "2020",
              sameAs: [
                "https://instagram.com/tchyaber",
                "https://tiktok.com/@tchyaber",
                "https://t.me/tchyaber",
              ],
            }),
          }}
        />
        <LanguageProvider initialLang={lang as Lang}>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
