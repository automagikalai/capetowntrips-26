import { formatTripEmail, sendFormEmail } from "@/lib/send-email";
import { site } from "@/lib/site";
import { getTour } from "@/lib/tours";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const s = (key: string, max = 300) => String(body[key] ?? "").trim().slice(0, max);

  // Spam trap: bots fill the hidden field. Pretend it worked.
  if (s("website")) return Response.json({ ok: true });

  const tour = getTour(s("tourSlug", 80));
  const name = s("name", 120);
  const email = s("email", 160);
  const phone = s("phone", 40);
  const guests = Number(s("guests", 4));

  if (!tour || !name || !EMAIL.test(email) || phone.length < 6 || !(guests >= 1 && guests <= 50)) {
    return Response.json({ ok: false, error: "validation" }, { status: 400 });
  }

  const text = formatTripEmail({
    intro: `${name} has sent a tour enquiry for ${tour.title} below.`,
    sectionTitle: "Tour Enquiry Details",
    tourTitle: tour.title,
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
    closing: `Thank you for enquiring with Cape Town Trips. Nothing has been booked or charged yet — Glen or Ryan will call you ${site.responseTime} to talk through your trip.`,
  });

  return sendFormEmail({
    subject: `Enquiry: ${tour.title} (${name})`,
    text,
    replyTo: email,
    devLabel: "Enquiry",
  });
}
