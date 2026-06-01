import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export async function generateMetadata(
  { params }: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await params;
  const isKa = lang === "ka";
  const title = isKa
    ? "ხშირად დასმული კითხვები — ჩაიბერი ტატუ თბილისი"
    : "FAQ · Tattoo Booking, Pricing & Aftercare — Tchyaber Tbilisi";
  const description = isKa
    ? "პასუხები ხშირად დასმულ კითხვებზე ტატუს ჯავშანზე, ფასებზე, სესიებზე, სტერილურობასა და მოვლაზე ჩაიბერ სტუდიაში თბილისში."
    : "Answers to common questions about tattoo booking, pricing, sessions, sterility, aftercare, and styles at the Tchyaber studio in Tbilisi.";
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}/faq`,
      languages: {
        en: "/en/faq",
        ka: "/ka/faq",
        "x-default": "/en/faq",
      },
    },
    openGraph: {
      type: "website",
      url: `https://tchyaber.com/${lang}/faq`,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function FaqPage() {
  return (
    <>
      <Nav />
      <main>
        <Faq />
      </main>
      <Footer />
    </>
  );
}
