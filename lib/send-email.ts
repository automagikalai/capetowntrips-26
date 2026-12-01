import { site } from "./site";

type SendFormEmailParams = {
  subject: string;
  text: string;
  replyTo: string;
  devLabel: string;
};

/**
 * Sends a form submission via Resend from `bookings@capetowntrips.com` (ENQUIRY_FROM)
 * to both `bookings@capetowntrips.com` (ENQUIRY_TO) and the person who submitted the form.
 */
export async function sendFormEmail({
  subject,
  text,
  replyTo,
  devLabel,
}: SendFormEmailParams): Promise<Response> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM ?? `Cape Town Trips <${site.email}>`;
  const to = process.env.ENQUIRY_TO ?? site.email;
  const recipients = Array.from(new Set([to, replyTo]));

  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`\n--- ${devLabel} (email not configured, not sent) ---\n${text}\n`);
      return Response.json({ ok: true, dev: true });
    }
    console.error(`${devLabel}: RESEND_API_KEY is not set.`);
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: recipients,
      reply_to: replyTo,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    console.error(`${devLabel} email failed:`, res.status, await res.text());
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}

type TripEmailDetails = {
  intro: string;
  sectionTitle: string;
  tourTitle: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  date: string;
  guests: number;
  occasion: string;
  contactMethod: string;
  callTime: string;
  message: string;
  closing: string;
};

/** Formats a clean plain-text email body for booking requests and tour enquiries. */
export function formatTripEmail(d: TripEmailDetails): string {
  return [
    "Dear Glen and Ryan,",
    "",
    d.intro,
    `Their email address is: ${d.email}`,
    "",
    "----------------------------------------",
    d.sectionTitle,
    "----------------------------------------",
    `Tour:               ${d.tourTitle}`,
    `Name:               ${d.name}`,
    `Email:              ${d.email}`,
    `Phone / WhatsApp:   ${d.phone}`,
    `Travelling from:    ${d.country || "-"}`,
    `Preferred date:     ${d.date || "-"}`,
    `Guests:             ${d.guests}`,
    `Occasion:           ${d.occasion || "-"}`,
    `Preferred contact:  ${d.contactMethod}`,
    `Best time to call:  ${d.callTime} (SAST)`,
    "",
    "Message:",
    d.message || "-",
    "----------------------------------------",
    "",
    d.closing,
  ].join("\n");
}
