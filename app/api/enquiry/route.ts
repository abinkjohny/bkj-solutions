import { NextResponse } from "next/server";
import { PROJECT_TYPES } from "@/lib/utils/enquiry/project-types";

type Payload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  projectType?: unknown;
  areaSqm?: unknown;
  message?: unknown;
};

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/**
 * Stubbed enquiry endpoint. It validates the same rules the form does — a form
 * that only checks in the browser is not checked — and returns a reference the
 * confirmation shows back to the sender. Wire this to email or a CRM later.
 */
export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, errors: { form: "We could not read that. Please try again." } },
      { status: 400 },
    );
  }

  const name = str(body.name);
  const phone = str(body.phone);
  const email = str(body.email);
  const projectType = str(body.projectType);
  const areaSqm = str(body.areaSqm);
  const message = str(body.message);

  const errors: Record<string, string> = {};

  if (name.length < 2) errors.name = "Tell us who we are speaking to.";

  // 10 digits, optionally with +91 and any spacing the sender likes.
  const digits = phone.replace(/[^\d]/g, "");
  if (!/^(91)?\d{10}$/.test(digits)) {
    errors.phone = "Enter a phone number we can reach you on.";
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "That email address is missing something.";
  }

  if (!(PROJECT_TYPES as readonly string[]).includes(projectType)) {
    errors.projectType = "Pick the closest match — we can correct it on the call.";
  }

  if (areaSqm) {
    const n = Number(areaSqm);
    if (!Number.isFinite(n) || n <= 0 || n > 20000) {
      errors.areaSqm = "Give the area in square metres, as a number.";
    }
  }

  if (message.length > 4000) {
    errors.message = "That is longer than we can accept. Please shorten it.";
  }

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const reference = `BKJ-E-${new Date().getFullYear()}-${String(
    Math.floor(Math.random() * 9000) + 1000,
  )}`;

  return NextResponse.json({ ok: true, reference });
}
