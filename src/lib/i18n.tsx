"use client";

import { createContext, useContext, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

export type Lang = "en" | "ka";

type DictNode = string | DictNode[] | { [k: string]: DictNode };
type Dict = { [k: string]: DictNode };

const en: Dict = {
  nav: {
    process: "Process",
    about: "About",
    designs: "Designs",
    portfolio: "Portfolio",
    contact: "Contact",
    location: "TBILISI",
    switch: "ქა",
    switchLabel: "Switch to Georgian",
  },
  hero: {
    meta: { est: "EST", loc: "LOC", sys: "SYS" },
    status: "STATUS · BOOKING OPEN",
    next: "NEXT SLOT · 06 / 26",
    titleL1: { glitch: "TRANSFORM", tail: "YOUR BODY" },
    titleL2: { head: "INTO", glitch: "ART" },
    seoTitle: "Custom blackwork and cybersigil tattoo artist in Tbilisi, Georgia",
    subject: "SUBJECT",
    name: "TCHYABER",
    id: "// 0001 · TBS",
    lede:
      "Underground tattoo practice from Tbilisi. Custom cybersigil work, blackwork, and one-of-one designs forged at the intersection of ritual ink and digital aesthetics.",
    ctaBook: "Book Consultation",
    ctaView: "View Works",
    scroll: "SCROLL",
  },
  catalogue: {
    eyebrow: "02 / Catalogue",
    title: "Completed works · Available designs",
    lede:
      "A live archive split in two: healed pieces from past sessions on top, ready-to-book flash on the bottom. Tap a card for details.",
    worksTitle: "Completed works",
    archived: "archived",
    designsTitle: "Available designs",
    live: "live",
    featured: "FEATURED",
    yearLabel: "Year",
    status: {
      healed: "healed",
      available: "available",
      reserved: "reserved",
      "one-of-one": "one-of-one",
    },
    lb: {
      year: "Year",
      format: "Format",
      edition: "Edition",
      oneOfOne: "One-of-one",
      style: "Style",
      size: "Size",
      placement: "Placement",
      status: "Status",
      bookBtn: "Book a call",
      bookHint: "Reply within 24h",
    },
  },
  process: {
    eyebrow: "04 / Process",
    title: "Booking protocol",
    lede:
      "This is not a checkout flow. Every booking is a conversation — we plan, we agree, we ink. Here is what to expect from first message to last stroke.",
    termRun: "run booking.protocol",
    termOk: "OK",
    termSteps: "steps available:",
    termComment: "# follow each step in order — skipping breaks the flow",
    steps: [
      {
        title: "Initial signal",
        duration: "~ 24h response",
        body:
          "Send a brief via Instagram or Telegram. Include reference material, placement, approximate size and any allergies. Expect a reply within one working day.",
      },
      {
        title: "Consultation",
        duration: "30–45 min · in studio or remote",
        body:
          "We talk through concept, style, and feasibility. You'll leave with a confirmed direction, sizing notes and a price range.",
      },
      {
        title: "Deposit · Lock-in",
        duration: "30% non-refundable",
        body:
          "The deposit secures your date and covers design time. Payable via card, cash or bank transfer. Date is held for 14 days while design finalises.",
      },
      {
        title: "Design pass",
        duration: "5–10 days before session",
        body:
          "You receive the stencil draft. One round of revisions is included. We agree on placement before you arrive.",
      },
      {
        title: "Session",
        duration: "2–8 hours",
        body:
          "Sleep well, eat before, wear something you don't mind getting ink on. Aftercare instructions are issued at the end of the session.",
      },
    ],
    prepTitle: "Prep checklist",
    prep: [
      "Sleep 7+ hours the night before",
      "Eat a full meal within 2 hours of the session",
      "No alcohol or blood thinners 24h prior",
      "Hydrate generously · bring water and snacks",
      "Wear something you don't mind getting ink on",
    ],
  },
  contact: {
    eyebrow: "05 / Contact",
    titleA: "Open",
    titleB: "channels",
    lede:
      "Pick a channel and reach out. Telegram is the fastest, Instagram is best for visual briefs, email is reserved for press and collabs.",
    socialMeta: {
      Instagram: "Primary feed · DM open",
      TikTok: "Process · timelapse",
      Telegram: "Fastest reply channel",
      Email: "Briefs · press · collab",
    },
    ctaEyebrow: "Ready to get inked?",
    ctaText: "Send a DM with reference and placement —\nexpect a reply within 24 hours.",
    ctaBtn: "Open Telegram",
  },
  footer: {
    quote: "The body remembers what the mind tries to forget.",
    cols: {
      studio: "Studio",
      navigate: "Navigate",
      channels: "Channels",
      signal: "Signal",
    },
    studio: {
      line1: "Tbilisi · Georgia",
      line2: "By appointment only",
      line3: "Open Wed — Sun",
    },
    nav: {
      top: "Top",
      portfolio: "Portfolio",
      designs: "Designs",
      process: "Process",
      contact: "Contact",
    },
    channels: {
      instagram: "Instagram",
      tiktok: "TikTok",
      telegram: "Telegram",
      email: "Email",
    },
    signal: {
      online: "System online",
      version: "tchyaber.os v3.1",
      sync: "last sync",
    },
    rights: "All rights reserved",
    tag: "FOR THOSE WHO MARK · NOT FOR THE CROWD",
  },
};

const ka: Dict = {
  nav: {
    process: "პროცესი",
    about: "შესახებ",
    designs: "დიზაინები",
    portfolio: "პორტფოლიო",
    contact: "კონტაქტი",
    location: "თბილისი",
    switch: "EN",
    switchLabel: "Switch to English",
  },
  hero: {
    meta: { est: "EST", loc: "LOC", sys: "SYS" },
    status: "სტატუსი · ჯავშანი ღიაა",
    next: "მომდევნო თარიღი · 06 / 26",
    titleL1: { glitch: "გადააქციე", tail: "შენი სხეული" },
    titleL2: { head: "", glitch: "ხელოვნებად" },
    seoTitle: "მორგებული ბლექვორქ და კიბერსიგილური ტატუ თბილისში",
    subject: "სუბიექტი",
    name: "TCHYABER",
    id: "// 0001 · TBS",
    lede:
      "ანდერგრაუნდ ტატუ პრაქტიკა თბილისიდან. კასტომი კიბერსიგილური ნამუშევრები, ბლექვორქი და უნიკალური დიზაინები რიტუალური მელნისა და ციფრული ესთეტიკის გადაკვეთაზე.",
    ctaBook: "ჯავშნა",
    ctaView: "ნამუშევრები",
    scroll: "გადახედე",
  },
  catalogue: {
    eyebrow: "02 / კატალოგი",
    title: "დასრულებული ნამუშევრები · ხელმისაწვდომი დიზაინები",
    lede:
      "ცოცხალი არქივი ორ ნაწილად: ზემოთ — ჩაშუშული ნამუშევრები წინა სესიებიდან, ქვემოთ — ჯავშნისთვის მზად ფლეში. ბარათზე დაჭერით ნახავ დეტალებს.",
    worksTitle: "დასრულებული ნამუშევრები",
    archived: "არქივში",
    designsTitle: "ხელმისაწვდომი დიზაინები",
    live: "აქტიური",
    featured: "გამორჩეული",
    yearLabel: "წელი",
    status: {
      healed: "შეხორცებული",
      available: "ხელმისაწვდომი",
      reserved: "დაჯავშნული",
      "one-of-one": "უნიკალური",
    },
    lb: {
      year: "წელი",
      format: "ფორმატი",
      edition: "გამოცემა",
      oneOfOne: "უნიკალური",
      style: "სტილი",
      size: "ზომა",
      placement: "განთავსება",
      status: "სტატუსი",
      bookBtn: "დაჯავშნე ზარი",
      bookHint: "პასუხი 24 სთ-ში",
    },
  },
  process: {
    eyebrow: "04 / პროცესი",
    title: "ჯავშნის პროტოკოლი",
    lede:
      "ეს არ არის ჩექაუთის ფლოუ. ყოველი ჯავშანი არის საუბარი — ვგეგმავთ, ვთანხმდებით, ვაკეთებთ. აი რას უნდა ელოდო პირველი მესიჯიდან ბოლო შტრიხამდე.",
    termRun: "run booking.protocol",
    termOk: "OK",
    termSteps: "ხელმისაწვდომი ეტაპები:",
    termComment: "# გადი ეტაპებზე თანმიმდევრობით — გამოტოვება არღვევს ფლოუს",
    steps: [
      {
        title: "პირველი სიგნალი",
        duration: "~ 24 სთ პასუხი",
        body:
          "გამოაგზავნე ბრიფი Instagram-ით ან Telegram-ით. დაამატე რეფერენსები, განთავსების ადგილი, სავარაუდო ზომა და ალერგიები. პასუხი ერთ სამუშაო დღეში.",
      },
      {
        title: "კონსულტაცია",
        duration: "30–45 წთ · სტუდიაში ან დისტანციურად",
        body:
          "ვსაუბრობთ კონცეფციაზე, სტილზე და შესაძლებლობებზე. გასვლისას გაქვს დადასტურებული მიმართულება, ზომები და ფასის დიაპაზონი.",
      },
      {
        title: "დეპოზიტი · ფიქსაცია",
        duration: "30% არადაბრუნებადი",
        body:
          "დეპოზიტი ფიქსავს თარიღს და ფარავს დიზაინზე მუშაობას. გადახდა ბარათით, ნაღდი ან გადარიცხვით. თარიღი ფიქსირდება 14 დღით სანამ დიზაინი დასრულდება.",
      },
      {
        title: "დიზაინის ეტაპი",
        duration: "5–10 დღით ადრე სესიამდე",
        body:
          "გიგზავნი სტენსილის დრაფტს. შედის ერთი რაუნდი რევიზიის. განთავსებაზე ვთანხმდებით სანამ მოხვალ.",
      },
      {
        title: "სესია",
        duration: "2–8 საათი",
        body:
          "კარგად დაიძინე, ჭამე ჯერ, ჩაიცვი ის რასაც არ ენაცვალები მელნისგან. დაცვის ინსტრუქცია სესიის ბოლოს.",
      },
    ],
    prepTitle: "მზადება",
    prep: [
      "ღამე გადარჩი მინიმუმ 7 საათი",
      "ჭამე საფუძვლიანი საკვები სესიამდე 2 საათში",
      "სესიამდე 24 სთ — ალკოჰოლის და სისხლის გამათხელებლების გარეშე",
      "მოიწოდე წყალი · წამოიღე წყალი და სნექი",
      "ჩაიცვი ის რასაც არ ენაცვალები მელნისგან",
    ],
  },
  contact: {
    eyebrow: "05 / კონტაქტი",
    titleA: "ღია",
    titleB: "არხები",
    lede:
      "აირჩიე არხი და მოგვწერე. Telegram ყველაზე სწრაფია, Instagram — ვიზუალური ბრიფისთვის, ელ. ფოსტა — პრესისთვის და კოლაბორაციებისთვის.",
    socialMeta: {
      Instagram: "მთავარი ფიდი · DM ღია",
      TikTok: "პროცესი · ვიდეო",
      Telegram: "ყველაზე სწრაფი არხი",
      Email: "ბრიფი · პრესა · კოლაბი",
    },
    ctaEyebrow: "მზად ხარ ტატუსთვის?",
    ctaText: "გამოგვიგზავნე DM რეფერენსით და განთავსებით —\nპასუხს მიიღებ 24 საათში.",
    ctaBtn: "გახსენი Telegram",
  },
  footer: {
    quote: "სხეული ახსოვს, რასაც გონება ცდილობს დაივიწყოს.",
    cols: {
      studio: "სტუდია",
      navigate: "ნავიგაცია",
      channels: "არხები",
      signal: "სიგნალი",
    },
    studio: {
      line1: "თბილისი · საქართველო",
      line2: "მხოლოდ წინასწარი ჯავშნით",
      line3: "ღიაა ოთხ. — კვ.",
    },
    nav: {
      top: "ზემოთ",
      portfolio: "პორტფოლიო",
      designs: "დიზაინები",
      process: "პროცესი",
      contact: "კონტაქტი",
    },
    channels: {
      instagram: "Instagram",
      tiktok: "TikTok",
      telegram: "Telegram",
      email: "Email",
    },
    signal: {
      online: "სისტემა ხაზზე",
      version: "tchyaber.os v3.1",
      sync: "ბოლო სინქი",
    },
    rights: "ყველა უფლება დაცულია",
    tag: "მათთვის ვინც აღნიშნავს · არა მასებისთვის",
  },
};

const dicts: Record<Lang, Dict> = { en, ka };

function lookup(d: DictNode, path: string): string {
  const parts = path.split(".");
  let cur: DictNode = d;
  for (const p of parts) {
    if (typeof cur !== "object" || cur === null) return path;
    cur = (cur as Dict)[p];
    if (cur === undefined) return path;
  }
  return typeof cur === "string" ? cur : path;
}

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  tArr: (key: string) => string[];
  tObj: <T = unknown>(key: string) => T;
};

const I18nCtx = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
  tArr: () => [],
  tObj: () => ({} as never),
});

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: React.ReactNode;
}) {
  const lang = initialLang;
  const router = useRouter();
  const pathname = usePathname();

  const setLang = useCallback(
    (l: Lang) => {
      if (l === lang) return;
      document.cookie = `lang=${l}; path=/; max-age=31536000; SameSite=Lax`;
      const next = pathname.replace(/^\/(en|ka)(?=\/|$)/, `/${l}`);
      router.push(next || `/${l}`);
    },
    [lang, pathname, router],
  );

  const t = useCallback(
    (key: string) => lookup(dicts[lang], key),
    [lang],
  );

  const tArr = useCallback(
    (key: string) => {
      const parts = key.split(".");
      let cur: DictNode = dicts[lang];
      for (const p of parts) {
        if (typeof cur !== "object" || cur === null) return [];
        cur = (cur as Dict)[p];
        if (cur === undefined) return [];
      }
      return Array.isArray(cur) ? (cur as string[]) : [];
    },
    [lang],
  );

  const tObj = useCallback(
    <T,>(key: string): T => {
      const parts = key.split(".");
      let cur: DictNode = dicts[lang];
      for (const p of parts) {
        if (typeof cur !== "object" || cur === null) return {} as T;
        cur = (cur as Dict)[p];
        if (cur === undefined) return {} as T;
      }
      return cur as unknown as T;
    },
    [lang],
  );

  return (
    <I18nCtx.Provider value={{ lang, setLang, t, tArr, tObj }}>
      {children}
    </I18nCtx.Provider>
  );
}

export function useT() {
  return useContext(I18nCtx);
}
