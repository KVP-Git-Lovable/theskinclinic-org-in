import { z } from "zod";
import { CLINIC } from "@/lib/clinic";

/**
 * Emails a new contact-form enquiry to the clinic through Resend (https://resend.com).
 * The enquiry is saved to the database first by the contact page, so a failed email never loses a lead.
 *
 * Server secrets:
 *   RESEND_API_KEY  required
 *   ENQUIRY_TO      optional, defaults to theskinclinic30@gmail.com
 *   ENQUIRY_FROM    optional, defaults to The Skin Clinic <contact@theskinclinic.org.in>
 * The sender domain must be verified in Resend before delivery.
 */
const enquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().min(5).max(30),
  email: z.string().trim().email().max(200),
  interest: z.string().trim().max(100).nullish(),
  source: z.string().trim().max(100).nullish(),
  message: z.string().trim().max(2000).nullish(),
});

// A cap per running server instance, so a script can't flood the clinic's inbox.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;
let recent: number[] = [];

const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

function whatsappLink(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  return `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`;
}

const reply = (status: number, sent: boolean) => Response.json({ sent }, { status });

export async function handleEnquiry(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  const ownHosts = [new URL(request.url).host, request.headers.get("host"), request.headers.get("x-forwarded-host")];
  if (origin && !ownHosts.some((host) => host && origin.endsWith(`//${host}`))) return reply(403, false);

  const parsed = enquirySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return reply(400, false);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[enquiry] RESEND_API_KEY is not set, so no email was sent");
    return reply(503, false);
  }

  const now = Date.now();
  recent = recent.filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return reply(429, false);
  recent.push(now);

  const e = parsed.data;
  const text = [
    "New appointment request from the website",
    "",
    `Name: ${oneLine(e.name)}`,
    `Phone: ${oneLine(e.phone)}`,
    `WhatsApp: ${whatsappLink(e.phone)}`,
    `Email: ${e.email}`,
    `Interested in: ${e.interest || "Not given"}`,
    `Found us through: ${e.source || "Not given"}`,
    "",
    "Message:",
    e.message || "None",
    "",
    `Received: ${new Date(now).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} (India time)`,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM || "The Skin Clinic <contact@theskinclinic.org.in>",
      to: [process.env.ENQUIRY_TO || CLINIC.email],
      reply_to: e.email,
      subject: `Appointment request: ${oneLine(e.name)} (${oneLine(e.phone)})`,
      text,
    }),
  });

  if (!response.ok) {
    console.error("[enquiry] email not sent", response.status, await response.text());
    return reply(502, false);
  }
  return reply(200, true);
}
