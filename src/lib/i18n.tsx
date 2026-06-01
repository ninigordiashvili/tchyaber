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
    faq: "FAQ",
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
    seoTitle: "Custom tattoo studio · Tbilisi, Georgia",
    subject: "SUBJECT",
    name: "TCHYABER",
    id: "// 0001 · TBS",
    lede:
      "Independent tattoo studio in Tbilisi, Georgia. Tchyaber designs custom blackwork, fine line, geometric and ornamental pieces — every tattoo drawn for a single client, never reused. Booking by consultation, replies within 24 hours.",
    ctaBook: "Book a tattoo consultation",
    ctaView: "See healed tattoos",
    scroll: "SCROLL",
  },
  catalogue: {
    eyebrow: "02 / Catalogue",
    title: "Tattoo portfolio · Available flash designs",
    lede:
      "A working archive of healed tattoos and available flash designs. Healed pieces show how the work settles after 6–12 months. Flash designs are one-of-one drawings ready to be booked into a single client.",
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
  faq: {
    eyebrow: "01 / FAQ",
    title: "Common questions",
    lede:
      "Quick answers on booking, sessions, and aftercare. Anything else — message on Telegram and you'll hear back within a day.",
    items: [
      {
        q: "How do I book a tattoo session in Tbilisi?",
        a: "Send a brief via Instagram or Telegram with reference images, approximate size, and placement. You'll get a reply within one working day. Walk-ins are not accepted — every tattoo at the Tchyaber studio is by appointment only.",
      },
      {
        q: "How much does a tattoo cost in Tbilisi?",
        a: "Pricing is by piece, not by hour, and depends on style, size, placement, and the number of sessions needed. A short consultation gives you a confirmed range before any commitment.",
      },
      {
        q: "What is the deposit policy at Tchyaber?",
        a: "A 30% non-refundable deposit secures your date and covers design time. The remaining balance is settled at the session in cash, card, or bank transfer.",
      },
      {
        q: "How long is a typical tattoo session?",
        a: "Anywhere from 2 to 8 hours. Larger pieces are split across multiple visits with intervals that allow proper healing between sessions.",
      },
      {
        q: "What aftercare is needed after a tattoo?",
        a: "Written aftercare instructions are issued at the end of every session. The first 14 days are the critical window — keep the area clean, moisturised, and out of direct sun for the cleanest healed result.",
      },
      {
        q: "Do you do cover-up tattoos?",
        a: "Yes, depending on the existing piece. Bring a high-resolution photo to the consultation so we can plan the design and discuss feasibility together.",
      },
      {
        q: "Is getting a tattoo painful?",
        a: "Pain depends on placement, your tolerance, and session length. Rib, hand, and ankle areas are more sensitive; forearm, thigh, and outer arm are easier. Most clients describe it as a sharp scratching sensation rather than a deep pain.",
      },
      {
        q: "Is the studio licensed and sterile?",
        a: "Yes. The Tchyaber studio follows full sterile protocol — single-use needles, autoclaved equipment, fresh barrier film on every surface. Documentation is available on request.",
      },
      {
        q: "Do you tattoo first-time clients?",
        a: "Most weeks include first-time clients. The consultation walks you through what to expect, how to prepare, and what aftercare looks like. Smaller placements and shorter sessions are often a good start.",
      },
      {
        q: "What tattoo styles does Tchyaber specialize in?",
        a: "Custom blackwork, fine line, ornamental, geometric, and bold linework. Cover-ups are taken case by case. Tchyaber does not do realism, watercolour, or color portraits.",
      },
    ],
  },
  process: {
    eyebrow: "03 / Process",
    title: "Booking process · what to expect",
    lede:
      "Every tattoo at the Tchyaber studio in Tbilisi starts as a conversation — we discuss the concept, draft the design, then schedule the session. Here's what to expect from your first message to your healed result.",
    steps: [
      {
        title: "First contact · brief submission",
        duration: "~ 24h response",
        body:
          "Send a brief via Instagram or Telegram. Include reference material, placement, approximate size, and any allergies. Expect a reply within one working day.",
      },
      {
        title: "Tattoo consultation",
        duration: "30–45 min · in studio or remote",
        body:
          "We talk through concept, style, and feasibility. You'll leave with a confirmed direction, sizing notes, and a price range.",
      },
      {
        title: "Deposit · date confirmation",
        duration: "30% non-refundable",
        body:
          "The deposit secures your tattoo date and covers design time. Payable via card, cash, or bank transfer. Date is held for 14 days while the design finalises.",
      },
      {
        title: "Stencil draft & review",
        duration: "5–10 days before session",
        body:
          "You receive the stencil draft for review. One round of revisions is included. Placement is agreed before you arrive at the studio.",
      },
      {
        title: "Tattoo session",
        duration: "2–8 hours",
        body:
          "Sleep well, eat before the session, wear something you don't mind getting ink on. Written aftercare instructions are issued at the end of every tattoo session.",
      },
    ],
  },
  booking: {
    eyebrow: "01 / Booking",
    title: "Send a brief",
    lede:
      "The fastest path to a real reply. Fill the brief, attach references if you have them, pick the channel you want us to respond on.",
    fields: {
      name: "Your name",
      channel: "Reply channel",
      handle: "Handle / email",
      placement: "Placement",
      placementHint: "e.g. right forearm, back, ribs",
      size: "Size",
      sizePlaceholder: "Select size",
      brief: "Tattoo brief",
      briefHint: "Style, mood, references, anything we should know. 1–3 short paragraphs is perfect.",
      urls: "Reference links",
      urlsHint: "Instagram / Pinterest / Drive links, one per line. Optional.",
      files: "Reference images",
      filesHint: "Up to 5, max 10 MB each. Optional.",
      filesBtn: "Choose images",
    },
    submit: "Send your tattoo brief",
    submitting: "Sending…",
    reply: "Reply within 24 hours",
    success: {
      title: "Brief received.",
      body:
        "We'll get back to you within 24 hours on the channel you picked. Check spam if you chose email.",
      again: "Send another brief",
    },
    errors: {
      generic: "Something went wrong. Try again or message us on Telegram.",
      network: "Network error. Check your connection and try again.",
      notImage: "\"{name}\" is not an image.",
      tooLarge: "\"{name}\" exceeds 10 MB. Compress it and try again.",
      maxFiles: "Maximum {n} images.",
    },
  },
  contact: {
    eyebrow: "04 / Contact",
    titleA: "Open",
    titleB: "channels",
    lede:
      "Pick a channel below and send a brief. Telegram is the fastest, Instagram is best for visual references, email is reserved for press and collabs. Tchyaber is an independent tattoo studio in Tbilisi — custom blackwork, fine line, geometric and ornamental work, including cover-ups.",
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
    cols: {
      studio: "Studio",
      signal: "Signal",
    },
    studio: {
      line1: "Tbilisi · Georgia",
      line2: "By appointment only",
      line3: "Open Wed — Sun",
    },
    signal: {
      online: "System online",
      version: "tchyaber.os v3.1",
      sync: "last sync",
    },
    rights: "All rights reserved",
  },
};

const ka: Dict = {
  nav: {
    process: "პროცესი",
    about: "შესახებ",
    designs: "დიზაინები",
    portfolio: "პორტფოლიო",
    contact: "კონტაქტი",
    faq: "FAQ",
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
    seoTitle: "მორგებული ტატუ სტუდია · თბილისი, საქართველო",
    subject: "სუბიექტი",
    name: "TCHYABER",
    id: "// 0001 · TBS",
    lede:
      "დამოუკიდებელი ტატუ სტუდია თბილისში, საქართველოში. ჩაიბერი ქმნის მორგებულ ბლექვორქს, fine line-ს, გეომეტრიულ და ორნამენტულ ნამუშევრებს — ყოველი ტატუ ერთი კლიენტისთვის იხატება, არასოდეს მეორდება. ჯავშანი კონსულტაციით, პასუხი 24 საათში.",
    ctaBook: "დაჯავშნე ტატუ კონსულტაცია",
    ctaView: "ნახე შეხორცებული ტატუები",
    scroll: "გადახედე",
  },
  catalogue: {
    eyebrow: "02 / კატალოგი",
    title: "ტატუ პორტფოლიო · ხელმისაწვდომი ფლეშ დიზაინები",
    lede:
      "სამუშაო არქივი შეხორცებული ტატუებისა და ხელმისაწვდომი ფლეშ დიზაინების. შეხორცებული ნამუშევრები აჩვენებს, როგორ ჯდება ტატუ 6–12 თვის შემდეგ. ფლეშ დიზაინები არის უნიკალური ნახატები, რომლებიც მზადაა ერთი კლიენტისთვის დასაჯავშნად.",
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
  faq: {
    eyebrow: "01 / FAQ",
    title: "ხშირად დასმული კითხვები",
    lede:
      "მოკლე პასუხები ჯავშნის, სესიის და მოვლის შესახებ. სხვა კითხვისთვის — დაუკავშირდი Telegram-ზე, პასუხს მიიღებ ერთ დღეში.",
    items: [
      {
        q: "როგორ დავჯავშნო ტატუ სესია თბილისში?",
        a: "გამოაგზავნე ბრიფი Instagram-ით ან Telegram-ით სარეფერენსო სურათებით, მიახლოებითი ზომით და განთავსების ადგილით. პასუხს მიიღებ ერთ სამუშაო დღეში. Walk-in-ები არ მიიღება — ჩაიბერი სტუდიაში ყოველი ტატუ მხოლოდ წინასწარი ჯავშნით კეთდება.",
      },
      {
        q: "რა ღირს ტატუ თბილისში?",
        a: "ფასი იცვლება ნამუშევრის მიხედვით და არა საათობრივად — დამოკიდებულია სტილზე, ზომაზე, განთავსებაზე და სესიების რაოდენობაზე. მოკლე კონსულტაცია იძლევა ფასის დადასტურებულ დიაპაზონს ვალდებულების გარეშე.",
      },
      {
        q: "რა არის დეპოზიტის პოლიტიკა ჩაიბერთან?",
        a: "30% უკან დაუბრუნებელი დეპოზიტი იცავს თარიღს და ფარავს დიზაინის დროს. დარჩენილი თანხა იხდება სესიის დროს — ნაღდი, ბარათი ან გადარიცხვა.",
      },
      {
        q: "რამდენ ხანს გრძელდება ტატუ სესია?",
        a: "2-დან 8 საათამდე. დიდი ნამუშევრები იყოფა რამდენიმე ვიზიტად სათანადო შეხორცებისთვის სესიებს შორის.",
      },
      {
        q: "რა მოვლა სჭირდება ტატუს?",
        a: "მოვლის წერილობითი ინსტრუქცია გადმოგეცემა ყოველი სესიის ბოლოს. პირველი 14 დღე კრიტიკულია — შეინახე ადგილი სუფთად, დაატენიანე და მოარიდე პირდაპირ მზეს სუფთა შეხორცებული შედეგისთვის.",
      },
      {
        q: "აკეთებთ Cover-up ტატუებს?",
        a: "დიახ, არსებული ნამუშევრის მიხედვით. მოიტანე მაღალი ხარისხის ფოტო კონსულტაციაზე, რომ ერთად დავგეგმოთ დიზაინი და განვიხილოთ შესაძლებლობა.",
      },
      {
        q: "მტკივა ტატუს გაკეთება?",
        a: "ტკივილი დამოკიდებულია განთავსებაზე, შენს ტოლერანტობაზე და სესიის ხანგრძლივობაზე. ნეკნი, ხელის გული და კოჭი უფრო მგრძნობიარეა; წინამხარი, ბარძაყი და გარეთა მხარი — უფრო ადვილი. კლიენტების უმეტესობა აღწერს ამას როგორც ბასრ ნაკაწრის შეგრძნებას და არა ღრმა ტკივილს.",
      },
      {
        q: "სტუდია ლიცენზირებული და სტერილურია?",
        a: "დიახ. ჩაიბერი სტუდია იცავს სრულ სტერილურ პროტოკოლს — ერთჯერადი ნემსები, ავტოკლავირებული აღჭურვილობა, ახალი ბარიერული ფირი ყოველ ზედაპირზე. დოკუმენტაცია მოთხოვნით ხელმისაწვდომია.",
      },
      {
        q: "აკეთებთ ტატუს პირველი კლიენტებისთვის?",
        a: "კვირაში თითქმის ყოველთვის გვყავს პირველი კლიენტები. კონსულტაცია გადაგიყვანს ყველაფერში — რას უნდა ელოდო, როგორ მოემზადო, რა მოვლა იქნება საჭირო. პატარა ნაწილები და მოკლე სესიები კარგი დასაწყისია.",
      },
      {
        q: "რა სტილებში მუშაობს ჩაიბერი?",
        a: "მორგებული ბლექვორქი, fine line, ორნამენტული, გეომეტრიული და მკვეთრი ლაინვორქი. Cover-up-ები განიხილება ცალკ-ცალკე. ჩაიბერი არ აკეთებს რეალიზმს, აკვარელს ან ფერად პორტრეტებს.",
      },
    ],
  },
  process: {
    eyebrow: "03 / პროცესი",
    title: "ჯავშნის პროცესი · რას უნდა ელოდო",
    lede:
      "ყოველი ტატუ ჩაიბერ სტუდიაში თბილისში იწყება საუბრით — განვიხილავთ კონცეფციას, ვხატავთ დიზაინს, შემდეგ ვნიშნავთ სესიას. აი რას უნდა ელოდო პირველი მესიჯიდან შეხორცებულ შედეგამდე.",
    steps: [
      {
        title: "პირველი კონტაქტი · ბრიფის გამოგზავნა",
        duration: "~ 24 სთ პასუხი",
        body:
          "გამოაგზავნე ბრიფი Instagram-ით ან Telegram-ით. დაამატე რეფერენსები, განთავსების ადგილი, სავარაუდო ზომა და ალერგიები. პასუხი ერთ სამუშაო დღეში.",
      },
      {
        title: "ტატუ კონსულტაცია",
        duration: "30–45 წთ · სტუდიაში ან დისტანციურად",
        body:
          "ვსაუბრობთ კონცეფციაზე, სტილზე და შესაძლებლობებზე. გასვლისას გაქვს დადასტურებული მიმართულება, ზომები და ფასის დიაპაზონი.",
      },
      {
        title: "დეპოზიტი · თარიღის დადასტურება",
        duration: "30% არადაბრუნებადი",
        body:
          "დეპოზიტი ფიქსავს ტატუს თარიღს და ფარავს დიზაინზე მუშაობას. გადახდა ბარათით, ნაღდი ან გადარიცხვით. თარიღი ფიქსირდება 14 დღით, სანამ დიზაინი დასრულდება.",
      },
      {
        title: "სტენსილის დრაფტი · გადახედვა",
        duration: "5–10 დღით ადრე სესიამდე",
        body:
          "გიგზავნი სტენსილის დრაფტს გადასახედად. შედის ერთი რაუნდი რევიზიის. განთავსებაზე ვთანხმდებით, სანამ სტუდიაში მოხვალ.",
      },
      {
        title: "ტატუ სესია",
        duration: "2–8 საათი",
        body:
          "კარგად დაიძინე, ჭამე სესიამდე, ჩაიცვი ის, რასაც არ ენაცვალები მელნისგან. წერილობითი მოვლის ინსტრუქცია გადმოგეცემა ყოველი ტატუ სესიის ბოლოს.",
      },
    ],
  },
  booking: {
    eyebrow: "01 / ჯავშანი",
    title: "გამოაგზავნე ბრიფი",
    lede:
      "ყველაზე სწრაფი გზა რეალური პასუხისთვის. შეავსე ბრიფი, ატვირთე რეფერენსები თუ გაქვს, აირჩიე არხი სადაც გინდა პასუხი მიიღო.",
    fields: {
      name: "შენი სახელი",
      channel: "პასუხის არხი",
      handle: "Handle / ელ. ფოსტა",
      placement: "განთავსება",
      placementHint: "მაგ. მარჯვენა წინამხარი, ზურგი, ნეკნები",
      size: "ზომა",
      sizePlaceholder: "აირჩიე ზომა",
      brief: "ტატუს ბრიფი",
      briefHint: "სტილი, განწყობა, რეფერენსები, ნებისმიერი დეტალი. 1–3 მოკლე აბზაცი იდეალურია.",
      urls: "რეფერენს ბმულები",
      urlsHint: "Instagram / Pinterest / Drive ბმულები, თითო ხაზზე. არასავალდებულო.",
      files: "რეფერენს სურათები",
      filesHint: "მაქს. 5, თითო მაქს. 10 MB. არასავალდებულო.",
      filesBtn: "აირჩიე სურათები",
    },
    submit: "გაგზავნე შენი ტატუ ბრიფი",
    submitting: "იგზავნება…",
    reply: "პასუხი 24 საათში",
    success: {
      title: "ბრიფი მიღებულია.",
      body:
        "გიპასუხებთ 24 საათში არჩეულ არხზე. თუ აირჩიე ელ. ფოსტა — შეამოწმე სპამიც.",
      again: "გამოაგზავნე კიდევ ერთი ბრიფი",
    },
    errors: {
      generic: "რაღაც შეცდომა მოხდა. სცადე ხელახლა ან მოგვწერე Telegram-ზე.",
      network: "ქსელის შეცდომა. შეამოწმე კავშირი და სცადე ხელახლა.",
      notImage: "\"{name}\" სურათი არ არის.",
      tooLarge: "\"{name}\" აღემატება 10 MB-ს. შეკუმშე და სცადე ხელახლა.",
      maxFiles: "მაქსიმუმ {n} სურათი.",
    },
  },
  contact: {
    eyebrow: "04 / კონტაქტი",
    titleA: "ღია",
    titleB: "არხები",
    lede:
      "აირჩიე არხი და მოგვწერე ბრიფი. Telegram ყველაზე სწრაფია, Instagram — ვიზუალური რეფერენსებისთვის, ელ. ფოსტა — პრესისთვის და კოლაბორაციებისთვის. ჩაიბერი არის დამოუკიდებელი ტატუ სტუდია თბილისში — მორგებული ბლექვორქი, fine line, გეომეტრიული და ორნამენტული ნამუშევრები, მათ შორის cover-up-ები.",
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
    cols: {
      studio: "სტუდია",
      signal: "სიგნალი",
    },
    studio: {
      line1: "თბილისი · საქართველო",
      line2: "მხოლოდ წინასწარი ჯავშნით",
      line3: "ღიაა ოთხ. — კვ.",
    },
    signal: {
      online: "სისტემა ხაზზე",
      version: "tchyaber.os v3.1",
      sync: "ბოლო სინქი",
    },
    rights: "ყველა უფლება დაცულია",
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
