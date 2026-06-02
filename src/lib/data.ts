export type Design = {
  id: string;
  code: string;
  title: string;
  style: string;
  size: string;
  placement: string;
  status: "available" | "reserved" | "one-of-one";
};

export const designs: Design[] = [
  { id: "d-001", code: "TCH-001", title: "Neural Chrome", style: "Cybersigil", size: "M", placement: "Forearm", status: "available" },
  { id: "d-002", code: "TCH-002", title: "Ghost Protocol", style: "Linework", size: "S", placement: "Hand", status: "one-of-one" },
  { id: "d-003", code: "TCH-003", title: "Voidwalker", style: "Blackwork", size: "L", placement: "Back", status: "available" },
  { id: "d-004", code: "TCH-004", title: "Static Bloom", style: "Glitch", size: "M", placement: "Shoulder", status: "available" },
  { id: "d-005", code: "TCH-005", title: "Iron Lotus", style: "Neo-trad", size: "M", placement: "Calf", status: "reserved" },
  { id: "d-006", code: "TCH-006", title: "Signal Lost", style: "Cybersigil", size: "S", placement: "Neck", status: "available" },
  { id: "d-007", code: "TCH-007", title: "Mecha Saint", style: "Surrealism", size: "L", placement: "Chest", status: "one-of-one" },
  { id: "d-008", code: "TCH-008", title: "Datastream", style: "Linework", size: "S", placement: "Ribs", status: "available" },
];

export type Work = {
  id: string;
  index: string;
  title: string;
  year: string;
  span: "tall" | "wide" | "square";
  image?: string;
  video?: string;
  focal?: string;
};

export const works: Work[] = [
  { id: "w-01", index: "001", title: "Backpiece / Subject A", year: "2025", span: "tall", image: "/portfolio/01.avif", video: "/portfolio/01.mp4", focal: "50% 30%" },
  { id: "w-02", index: "002", title: "Sleeves / Subject K", year: "2025", span: "wide", image: "/portfolio/02.avif", focal: "50% 45%" },
  { id: "w-03", index: "003", title: "Backpiece / Subject M", year: "2024", span: "square", image: "/portfolio/03.avif", focal: "50% 30%" },
  { id: "w-04", index: "004", title: "Backpiece / Subject R", year: "2024", span: "tall", image: "/portfolio/04.avif", focal: "50% 30%" },
  { id: "w-05", index: "005", title: "Forearm / Subject N", year: "2024", span: "square" },
  { id: "w-06", index: "006", title: "Neck / Subject Y", year: "2023", span: "wide" },
];

export type ProcessStep = {
  step: string;
  title: string;
  duration: string;
  body: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Initial signal",
    duration: "~ 24h response",
    body: "Send a brief via Instagram or Telegram. Include reference material, placement, approximate size and any allergies. Expect a reply within one working day.",
  },
  {
    step: "02",
    title: "Consultation",
    duration: "30–45 min · in studio or remote",
    body: "We talk through concept, style, and feasibility. You'll leave with a confirmed direction, sizing notes and a price range.",
  },
  {
    step: "03",
    title: "Deposit · Lock-in",
    duration: "30% non-refundable",
    body: "The deposit secures your date and covers design time. Payable via card, cash or bank transfer. Date is held for 14 days while design finalises.",
  },
  {
    step: "04",
    title: "Design pass",
    duration: "5–10 days before session",
    body: "You receive the stencil draft. One round of revisions is included. We agree on placement before you arrive.",
  },
  {
    step: "05",
    title: "Session",
    duration: "2–8 hours",
    body: "Sleep well, eat before, wear something you don't mind getting ink on. Aftercare instructions are issued at the end of the session.",
  },
];

export type Social = {
  label: string;
  handle: string;
  href: string;
  meta: string;
};

export const socials: Social[] = [
  { label: "Instagram", handle: "@tchyaber", href: "https://instagram.com/tchyaber", meta: "Primary feed · DM open" },
  { label: "TikTok", handle: "@tchyaber", href: "https://tiktok.com/@tchyaber", meta: "Process · timelapse" },
  { label: "Facebook", handle: "tchyaber", href: "https://facebook.com/tchyaber", meta: "Studio updates" },
  { label: "WhatsApp", handle: "+995 5XX XX XX XX", href: "https://wa.me/9955XXXXXXXX", meta: "Voice notes welcome" },
  { label: "Telegram", handle: "@tchyaber", href: "https://t.me/tchyaber", meta: "Fastest reply channel" },
  { label: "Email", handle: "ink@tchyaber.com", href: "mailto:ink@tchyaber.com", meta: "Briefs · press · collab" },
];
