export type BookingContext = {
  kind: "work" | "design";
  title: string;
  url: string;
};

export function buildReference(ctx: BookingContext): string {
  return `${ctx.title} — ${ctx.url}`;
}

export function buildMessage(ctx: BookingContext): string {
  return `Hi Tchyaber, I'd like to book this piece:\n${ctx.title}\n${ctx.url}`;
}

export function buildSocialHref(
  channel: string,
  baseHref: string,
  ctx: BookingContext,
): string {
  const encoded = encodeURIComponent(buildMessage(ctx));
  switch (channel) {
    case "Email": {
      const subject = encodeURIComponent(`Booking: ${ctx.title}`);
      const sep = baseHref.includes("?") ? "&" : "?";
      return `${baseHref}${sep}subject=${subject}&body=${encoded}`;
    }
    case "WhatsApp":
    case "Telegram": {
      const sep = baseHref.includes("?") ? "&" : "?";
      return `${baseHref}${sep}text=${encoded}`;
    }
    default:
      return baseHref;
  }
}
