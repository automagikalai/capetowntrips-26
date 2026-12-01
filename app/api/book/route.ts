import { sendFormEmail } from "@/lib/send-email";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const s = (key: string, max = 300) => String(body[key] ?? "").trim().slice(0, max);

  // Spam trap
  if (s("website")) return Response.json({ ok: true });

  const tourName = s("tourName", 120);
  const name = s("name", 120);
  const email = s("email", 160);
  const phone = s("phone", 40);
  const guests = Number(s("guests", 4));

  if (!tourName || !name || !EMAIL.test(email) || phone.length < 6 || !(guests >= 1 && guests <= 50)) {
    return Response.json({ ok: false, error: "validation" }, { status: 400 });
  }

  const text = [
    `New booking request: ${tourName}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Travelling from: ${s("country", 80) || "-"}`,
    `Preferred date: ${s("date", 20) || "-"}`,
    `Guests: ${guests}`,
    `Occasion: ${s("occasion", 40) || "-"}`,
    `Contact by: ${s("contactMethod", 20)}`,
    `Best time to call (SAST): ${s("callTime", 20)}`,
    "",
    "Message:",
    s("message", 1500) || "-",
  ].join("\n");

  return sendFormEmail({
    subject: `Booking request: ${tourName} (${name})`,
    text,
    replyTo: email,
    devLabel: "Booking request",
  });
}
