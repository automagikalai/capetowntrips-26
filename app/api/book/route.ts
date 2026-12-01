import { formatTripEmail, sendFormEmail } from "@/lib/send-email";
import { site } from "@/lib/site";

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

  const text = formatTripEmail({
    intro: `${name} has submitted a booking request for ${tourName} below.`,
    sectionTitle: "Booking Request Details",
    tourTitle: tourName,
    name,
    email,
    phone,
    country: s("country", 80),
    date: s("date", 20),
    guests,
    occasion: s("occasion", 40),
    contactMethod: s("contactMethod", 20),
    callTime: s("callTime", 20),
    message: s("message", 1500),
    closing: `Thank you for your booking request with Cape Town Trips. Nothing has been booked or charged yet — Glen or Ryan will call you ${site.responseTime} to plan everything together.`,
  });

  return sendFormEmail({
    subject: `Booking request: ${tourName} (${name})`,
    text,
    replyTo: email,
    devLabel: "Booking request",
  });
}
