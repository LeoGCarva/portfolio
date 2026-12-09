"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";
import { primaryButtonClass } from "../Section";

const initialState: ContactState = { status: "idle", message: "" };

const labelClass = "text-sm text-muted";
const fieldClass =
  "box-border w-full rounded-none border-0 border-b border-line bg-transparent py-3.5 text-lg text-ivory focus:border-ivory focus:outline-none aria-invalid:border-error";
/** One line (text-sm = 20px) is always reserved under each field, so an error fills it
 * instead of pushing the fields and the button down. */
const errorClass = "min-h-5 text-sm text-error";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initialState);
  const { errors, values } = state;

  return (
    <form
      action={formAction}
      className="mt-[clamp(24px,3vw,56px)] flex w-full max-w-[760px] flex-col gap-1.5 text-left"
    >
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="ct-website">Não preencha este campo</label>
        <input id="ct-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Gaps are 6px: each field already ends with its 20px error line (6 + 20 + 6 = the old 32px). */}
      <div className="flex flex-wrap gap-x-10 gap-y-1.5">
        <div className="flex flex-[1_1_280px] flex-col gap-1.5">
          <label htmlFor="ct-name" className={labelClass}>
            Nome
          </label>
          <input
            id="ct-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Como posso te chamar?"
            defaultValue={values?.name}
            aria-invalid={Boolean(errors?.name)}
            aria-describedby={errors?.name ? "ct-name-error" : undefined}
            className={fieldClass}
          />
          <p id="ct-name-error" className={errorClass}>
            {errors?.name}
          </p>
        </div>

        <div className="flex flex-[1_1_280px] flex-col gap-1.5">
          <label htmlFor="ct-email" className={labelClass}>
            E-mail
          </label>
          <input
            id="ct-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder="voce@exemplo.com"
            defaultValue={values?.email}
            aria-invalid={Boolean(errors?.email)}
            aria-describedby={errors?.email ? "ct-email-error" : undefined}
            className={fieldClass}
          />
          <p id="ct-email-error" className={errorClass}>
            {errors?.email}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="ct-message" className={labelClass}>
          Mensagem
        </label>
        <textarea
          id="ct-message"
          name="message"
          rows={4}
          required
          maxLength={5000}
          placeholder="Conte um pouco sobre o projeto ou a vaga."
          defaultValue={values?.message}
          aria-invalid={Boolean(errors?.message)}
          aria-describedby={errors?.message ? "ct-message-error" : undefined}
          className={`${fieldClass} resize-y leading-[1.6]`}
        />
        <p id="ct-message-error" className={errorClass}>
          {errors?.message}
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <button type="submit" disabled={pending} className={primaryButtonClass}>
          {/* Both labels share one grid cell, so the button keeps the longer label's width.
              The hidden one (visibility: hidden) is also left out of the button's name. */}
          <span className="inline-grid justify-items-center">
            <span className={`col-start-1 row-start-1 ${pending ? "invisible" : ""}`}>Enviar mensagem</span>
            <span className={`col-start-1 row-start-1 ${pending ? "" : "invisible"}`}>Enviando…</span>
          </span>
        </button>
        {/* Two lines reserved: the longer messages wrap to two lines on phones. */}
        <p
          role="status"
          className={`min-h-[3em] text-center text-[15px] ${state.status === "error" ? "text-error" : "text-soft"}`}
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
