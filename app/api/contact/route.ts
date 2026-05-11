import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

// Rate limiting
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW = 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

// Spam patterns
const spamPatterns = [
  /https?:\/\//i,           // URLs in names
  /<a\s/i,                   // HTML links
  /\[url=/i,                 // BBCode links
  /viagra|cialis|casino|porn|xxx/i, // Common spam words
  /[A-Za-z0-9]{30,}/,       // Gibberish strings
  /\b(buy|sell|click|offer|discount|free|win)\b.*\b(now|here|today)\b/i, // Marketing phrases
];

function isSpam(text: string): boolean {
  return spamPatterns.some((pattern) => pattern.test(text));
}

// Zod schema with honeypot
const contactSchema = z.object({
  firstName: z.string().min(2).max(50).trim(),
  lastName: z.string().min(2).max(50).trim(),
  email: z.string().email().max(100).trim().toLowerCase(),
  phone: z.string().max(15).optional().default(""),
  subject: z.string().min(1).max(100).trim(),
  message: z.string().min(10).max(5000).trim(),
  website: z.string().max(0).optional().default(""), // HONEYPOT — must be empty
  timestamp: z.number().optional(), // Timing check
});

function sanitize(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

export async function POST(request: NextRequest) {
  try {
    // Origin check
    const origin = request.headers.get("origin") || "";
    const host = request.headers.get("host") || "";
    const allowedOrigins = [
      `https://${host}`,
      `http://${host}`,
      "http://localhost:3000",
      "https://localhost:3000",
    ];

    if (origin && !allowedOrigins.includes(origin)) {
      console.warn(`🚫 Blocked cross-origin request from: ${origin}`);
      return NextResponse.json(
        { message: "Mesajul a fost trimis cu succes." },
        { status: 200 }
      );
    }

    // IP
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    // Rate limit
    if (!checkRateLimit(ip)) {
      console.warn(`⏱️ Rate limit hit for IP: ${ip}`);
      return NextResponse.json(
        { message: "Mesajul a fost trimis cu succes." },
        { status: 200 }
      );
    }

    const body = await request.json();

    // Timing check — reject if submitted in < 3 seconds
    const now = Date.now();
    if (body.timestamp && now - body.timestamp < 3000) {
      console.warn(`⚡ Too fast submission from IP: ${ip} (${now - body.timestamp}ms)`);
      return NextResponse.json(
        { message: "Mesajul a fost trimis cu succes." },
        { status: 200 }
      );
    }

    // Validate
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      console.warn(`📋 Validation failed from IP: ${ip}`);
      return NextResponse.json(
        { message: "Mesajul a fost trimis cu succes." },
        { status: 200 }
      );
    }

    const { firstName, lastName, email, phone, subject, message, website } = parsed.data;

    // Honeypot check — if filled, silently reject
    if (website && website.length > 0) {
      console.warn(`🍯 Honeypot triggered from IP: ${ip}`);
      return NextResponse.json(
        { message: "Mesajul a fost trimis cu succes." },
        { status: 200 }
      );
    }

    // Spam check on name and message
    const fullName = `${firstName} ${lastName}`;
    if (isSpam(fullName) || isSpam(message) || isSpam(subject)) {
      console.warn(`🚫 Spam detected from IP: ${ip}`);
      return NextResponse.json(
        { message: "Mesajul a fost trimis cu succes." },
        { status: 200 }
      );
    }

    // Sanitize
    const safeFirstName = sanitize(firstName);
    const safeLastName = sanitize(lastName);
    const safeEmail = sanitize(email);
    const safePhone = sanitize(phone);
    const safeSubject = sanitize(subject);
    const safeMessage = sanitize(message);

    // Send email
    await resend.emails.send({
      from: "Liceul Anghel Saligny <onboarding@resend.dev>",
      to: "catalinmocanuro1112@gmail.com",
      replyTo: email,
      subject: `Formular contact: ${safeSubject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #991b1b;">Mesaj nou din formularul de contact</h2>
          <p><strong>Nume:</strong> ${safeFirstName} ${safeLastName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Telefon:</strong> ${safePhone || "Nespecificat"}</p>
          <p><strong>Subiect:</strong> ${safeSubject}</p>
          <hr style="border: 1px solid #e5e7eb;" />
          <p><strong>Mesaj:</strong></p>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
          <hr style="border: 1px solid #e5e7eb; margin-top: 20px;" />
          <p style="color: #6b7280; font-size: 12px;">Trimis prin formularul de contact — Liceul Teoretic Anghel Saligny</p>
        </div>
      `,
    });

    console.log(`✅ Email sent from: ${safeEmail} (${firstName} ${lastName})`);

    return NextResponse.json(
      { message: "Mesajul a fost trimis cu succes." },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Contact form error:", error);
    return NextResponse.json(
      { message: "Mesajul a fost trimis cu succes." },
      { status: 200 }
    );
  }
}