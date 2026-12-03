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
    .min(2, "Diga como posso te chamar.")
    .max(100, "Use no máximo 100 caracteres."),
  email: z.email("Confira o e-mail.").max(200, "Use no máximo 200 caracteres."),
  message: z
    .string()
    .trim()
    .min(10, "Escreva um pouco mais (mínimo de 10 caracteres).")
    .max(5000, "Use no máximo 5.000 caracteres."),
});

const SENT: ContactState = {
  status: "success",
  message: "Mensagem enviada. Obrigado! Respondo em breve.",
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
    return { status: "error", message: "Confira os campos destacados.", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return {
      status: "error",
      message: "O formulário ainda não está configurado. Por enquanto, escreva direto para o e-mail acima.",
      values,
    };
  }

  const { name, email, message } = parsed.data;
  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `Portfolio: mensagem de ${name}`,
    text: `${message}\n\n— ${name} <${email}>`,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return {
      status: "error",
      message: "Não consegui enviar agora. Tente de novo em instantes ou escreva direto para o e-mail acima.",
      values,
    };
  }

  return SENT;
}
