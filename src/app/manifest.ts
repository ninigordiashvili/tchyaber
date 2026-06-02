import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tchyaber — Tattoo Studio Tbilisi",
    short_name: "Tchyaber",
    description: "Custom blackwork, fine line, and ornamental tattoos by Tchyaber. Independent tattoo studio in Tbilisi, Georgia.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0A0F12",
    theme_color: "#5DD0D5",
    categories: ["lifestyle", "art", "business"],
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
