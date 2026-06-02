import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PrivacyContent from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy — Tchyaber",
  description: "How we handle visitor information at tchyaber.com.",
  alternates: {
    canonical: "/en/privacy",
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main>
        <PrivacyContent />
      </main>
      <Footer />
    </>
  );
}
