import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export async function generateMetadata(
  { params }: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await params;
  const isKa = lang === "ka";
  const title = isKa
    ? "დაჯავშნე ტატუ კონსულტაცია · ჩაიბერი თბილისი"
    : "Book a Tattoo Consultation · Tchyaber Tbilisi";
  const description = isKa
    ? "დაჯავშნე მორგებული ტატუ კონსულტაცია ჩაიბერთან თბილისში. გამოაგზავნე იდეა, რეფერენსები და სასურველი განთავსება — პასუხი 24 საათში."
    : "Book a custom tattoo consultation with Tchyaber in Tbilisi. Send your idea, references, and preferred placement — get a reply within 24 hours.";
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}/book`,
      languages: {
        en: "/en/book",
        ka: "/ka/book",
        "x-default": "/en/book",
      },
    },
    openGraph: {
      type: "website",
      url: `https://tchyaber.com/${lang}/book`,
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

export default function BookPage() {
  return (
    <>
      <Nav />
      <main>
        <Booking />
      </main>
      <Footer />
    </>
  );
}
