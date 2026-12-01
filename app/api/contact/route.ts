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
    "Dear Glen and Ryan,",
    "",
    `${firstName} ${surname} has asked for contact about the form submission below.`,
    `Their email address is: ${email}`,
    "",
    "----------------------------------------",
    "Contact Details",
    "----------------------------------------",
    `Name:          ${firstName} ${surname}`,
    `Email:         ${email}`,
    "POPIA Consent: Yes",
    "",
    "Message:",
    message,
    "----------------------------------------",
    "",
    "Thank you for getting in touch with Cape Town Trips. We’ll get back to you soon.",
  ].join("\n");

  return sendFormEmail({
    subject: `Contact message from ${firstName} ${surname}`,
    text,
    replyTo: email,
    devLabel: "Contact message",
  });
}
