import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  email?: string;
  organisation?: string;
  category?: string;
  message?: string;
  website?: string; // honeypot field
}

const VALID_CATEGORIES = [
  "Partnerships",
  "Technology & Research",
  "General Enquiries",
];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot spam check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Submission rejected." },
        { status: 400 }
      );
    }

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const organisation = body.organisation?.trim() ?? "";
    const category = body.category?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!VALID_CATEGORIES.includes(category)) {
      return NextResponse.json(
        { error: "Please select a valid enquiry category." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: "Please enter a message between 10 and 3000 characters." },
        { status: 400 }
      );
    }

    const destination = process.env.CONTACT_EMAIL || null;

    // Log enquiry server-side; integrate with your email provider (e.g. Resend, SendGrid, SES)
    // using process.env.CONTACT_EMAIL when configured.
    console.info("[ADDEK Contact Enquiry]", {
      destination: destination ?? "not-configured",
      fullName,
      email,
      organisation,
      category,
      messageLength: message.length,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you. Your enquiry has been received.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
