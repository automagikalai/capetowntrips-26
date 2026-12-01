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

  const firstName = s("firstName", 80);
  const surname = s("surname", 80);
  const email = s("email", 160);
  const message = s("message", 2000);
  const consent = s("consent");

  if (!firstName || !surname || !EMAIL.test(email) || !message || !consent) {
    return Response.json({ ok: false, error: "validation" }, { status: 400 });
  }

  const text = [
    `New contact message from: ${firstName} ${surname}`,
    "",
    `Email: ${email}`,
    `POPIA consent: Yes`,
    "",
    "Message:",
    message,
  ].join("\n");

  return sendFormEmail({
    subject: `Contact message from ${firstName} ${surname}`,
    text,
    replyTo: email,
    devLabel: "Contact message",
  });
}
