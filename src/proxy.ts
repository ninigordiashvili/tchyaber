import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["en", "ka"] as const;
type Locale = (typeof LOCALES)[number];
const DEFAULT_LOCALE: Locale = "en";

function sniffLocale(accept: string): Locale {
  for (const part of accept.split(",")) {
    const tag = part.split(";")[0].trim().toLowerCase();
    if (tag === "ka" || tag.startsWith("ka-")) return "ka";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }
  return DEFAULT_LOCALE;
}

function pickLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get("lang")?.value;
  if (cookie === "en" || cookie === "ka") return cookie;
  return sniffLocale(req.headers.get("accept-language") ?? "");
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
