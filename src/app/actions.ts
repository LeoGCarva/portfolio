"use server";

import { Resend } from "resend";
import { z } from "zod";

type Field = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<Field, string>>;
  /** Sent back on error so the form keeps what the visitor typed. */
  values?: Record<Field, string>;
};

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Tell me what to call you.")
    .max(100, "Use 100 characters or fewer."),
  email: z.email("Check the email address.").max(200, "Use 200 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Write a little more (at least 10 characters).")
    .max(5000, "Use 5,000 characters or fewer."),
});

const SENT: ContactState = {
  status: "success",
  message: "Message sent. Thank you! I’ll get back to you soon.",
};

/** Contact form → email to CONTACT_TO_EMAIL through Resend. Used with useActionState. */
export async function sendMessage(_previous: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: a hidden field people never fill in. Bots do; pretend it worked.
  if (formData.get("website")) return SENT;

  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as Field;
      errors[field] ??= issue.message;
    }
    return { status: "error", message: "Check the highlighted fields.", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return {
      status: "error",
      message: "The form isn’t set up yet. For now, please email me at the address above.",
      values,
    };
  }

  const { name, email, message } = parsed.data;
  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Portfolio: message from ${name}`,
    text: `${message}\n\n— ${name} <${email}>`,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return {
      status: "error",
      message: "Your message couldn’t be sent. Try again in a moment, or email me at the address above.",
      values,
    };
  }

  return SENT;
}
