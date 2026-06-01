const TG_API = (token: string) => `https://api.telegram.org/bot${token}`;
const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_BRIEF = 2000;
const MIN_BRIEF = 20;

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function POST(request: Request): Promise<Response> {
  const BOT = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT = process.env.TELEGRAM_CHAT_ID;
  if (!BOT || !CHAT) {
    return Response.json(
      { error: "Form is not configured. Please contact us on Telegram directly." },
      { status: 503 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid form data" }, { status: 400 });
  }

  if (String(form.get("company") ?? "").trim() !== "") {
    return Response.json({ ok: true });
  }

  const name = String(form.get("name") ?? "").trim();
  const channel = String(form.get("channel") ?? "").trim();
  const handle = String(form.get("handle") ?? "").trim();
  const brief = String(form.get("brief") ?? "").trim();
  const placement = String(form.get("placement") ?? "").trim();
  const size = String(form.get("size") ?? "").trim();
  const urls = String(form.get("urls") ?? "").trim();
  const lang = String(form.get("lang") ?? "en").trim();

  if (!name || !channel || !handle || !brief || !placement || !size) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (name.length > 100 || handle.length > 100 || placement.length > 100) {
    return Response.json({ error: "One of the fields is too long." }, { status: 400 });
  }
  if (brief.length < MIN_BRIEF) {
    return Response.json(
      { error: `Tell us a bit more — at least ${MIN_BRIEF} characters.` },
      { status: 400 },
    );
  }
  if (brief.length > MAX_BRIEF) {
    return Response.json({ error: "Brief is too long." }, { status: 400 });
  }

  const files = form
    .getAll("files")
    .filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) {
    return Response.json({ error: `Maximum ${MAX_FILES} reference images.` }, { status: 400 });
  }
  for (const f of files) {
    if (f.size > MAX_FILE_BYTES) {
      return Response.json(
        { error: `"${f.name}" exceeds 10 MB.` },
        { status: 400 },
      );
    }
    if (!f.type.startsWith("image/")) {
      return Response.json(
        { error: `"${f.name}" is not an image.` },
        { status: 400 },
      );
    }
  }

  const text = [
    `<b>NEW BOOKING BRIEF</b>`,
    ``,
    `<b>Name:</b> ${escapeHtml(name)}`,
    `<b>Contact:</b> ${escapeHtml(channel)} — ${escapeHtml(handle)}`,
    `<b>Placement:</b> ${escapeHtml(placement)}`,
    `<b>Size:</b> ${escapeHtml(size)}`,
    `<b>Language:</b> ${escapeHtml(lang)}`,
    ``,
    `<b>Brief:</b>`,
    escapeHtml(brief),
    urls ? `\n<b>References:</b>\n${escapeHtml(urls)}` : "",
    files.length ? `\n<i>${files.length} image${files.length === 1 ? "" : "s"} attached below.</i>` : "",
  ]
    .filter((line) => line !== "")
    .join("\n");

  const msgRes = await fetch(`${TG_API(BOT)}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: CHAT, text, parse_mode: "HTML" }),
  });
  if (!msgRes.ok) {
    return Response.json(
      { error: "Could not deliver the brief. Try messaging on Telegram." },
      { status: 502 },
    );
  }

  for (const file of files) {
    const fd = new FormData();
    fd.append("chat_id", CHAT);
    fd.append("photo", file, file.name);
    fd.append("caption", `Reference from ${name}`);
    await fetch(`${TG_API(BOT)}/sendPhoto`, { method: "POST", body: fd });
  }

  return Response.json({ ok: true });
}
