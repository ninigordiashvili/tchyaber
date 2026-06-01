import { works, designs, type Work, type Design } from "@/lib/data";

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function workSlug(w: Work): string {
  const seen = new Set<string>();
  for (const item of works) {
    const s = slugify(item.title);
    if (seen.has(s) && item.id === w.id) return `${s}-${w.id}`;
    seen.add(s);
  }
  return slugify(w.title);
}

export function designSlug(d: Design): string {
  const seen = new Set<string>();
  for (const item of designs) {
    const s = slugify(item.title);
    if (seen.has(s) && item.id === d.id) return `${s}-${d.id}`;
    seen.add(s);
  }
  return slugify(d.title);
}

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((w) => workSlug(w) === slug);
}

export function getDesignBySlug(slug: string): Design | undefined {
  return designs.find((d) => designSlug(d) === slug);
}

export function getWorkDescription(work: Work, lang: string): string {
  if (lang === "ka") {
    return `${work.year} წლის შეხორცებული ტატუ ჩაიბერისგან, თბილისიდან. ერთი კლიენტისთვის შექმნილი მორგებული ნამუშევარი — ბლექვორქი და მკვეთრი ლაინვორქი დამოუკიდებელი სტუდიის ხელწერით. ყოველი ნამუშევარი უნიკალურია და არასოდეს მეორდება.`;
  }
  return `A ${work.year} healed tattoo by Tchyaber, documented at the independent studio in Tbilisi, Georgia. A custom piece drawn for a single client — blackwork and bold linework in the studio's signature style. Every work is one-of-one and never reused.`;
}

const SIZE_EN: Record<string, string> = {
  XS: "extra-small",
  S: "small",
  M: "medium-sized",
  L: "large",
  XL: "extra-large",
};

const STATUS_EN: Record<Design["status"], string> = {
  available: "available for booking",
  reserved: "reserved",
  "one-of-one": "one-of-one — already drawn for a single client",
};

const STATUS_KA: Record<Design["status"], string> = {
  available: "ხელმისაწვდომი დასაჯავშნად",
  reserved: "დაჯავშნული",
  "one-of-one": "უნიკალური — უკვე ერთი კლიენტისთვის გადაცემული",
};

export function getDesignDescription(design: Design, lang: string): string {
  if (lang === "ka") {
    return `${design.style} ტატუ დიზაინი ${design.placement}-ისთვის, ${design.size} ზომის, ჩაიბერისგან — დამოუკიდებელი ტატუ სტუდია თბილისში. ერთჯერადი ფლეში: დაჯავშნის შემდეგ აღარასოდეს მეორდება. სტატუსი: ${STATUS_KA[design.status]}.`;
  }
  const sizeWord = SIZE_EN[design.size] ?? design.size;
  return `A ${sizeWord} ${design.style.toLowerCase()} tattoo design for the ${design.placement.toLowerCase()}, by Tchyaber's independent studio in Tbilisi. Custom-drawn flash — once booked into a single client, it never repeats. Status: ${STATUS_EN[design.status]}.`;
}
