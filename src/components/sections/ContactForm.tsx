"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";
import { buttonClass, buttonLooks } from "../buttons";

const initialState: ContactState = { status: "idle", message: "" };

const groupClass = "flex flex-col gap-2";
const labelClass = "text-base leading-[1.4] font-medium";
/** An invalid field gets a thicker border and 1px less padding, so nothing in it moves. */
const fieldClass =
  "min-h-[54px] w-full rounded-[10px] border border-night-line bg-night-field px-4 py-3.5 text-[17px] transition-[border-color] duration-[160ms] focus-visible:rounded-[10px] focus-visible:border-white focus-visible:outline-offset-2 aria-invalid:border-2 aria-invalid:border-white aria-invalid:px-[15px] aria-invalid:py-[13px]";
/** One line is always reserved under each field, so an error fills it instead of pushing
 * the fields and the button down. */
const errorClass = "min-h-[1.4em] text-base leading-[1.4] font-semibold";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, initialState);
  const { errors, values } = state;

  return (
    <form
      action={formAction}
      data-reveal
      className="flex min-w-0 flex-[6_1_420px] flex-col gap-3"
    >
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="ct-website">Leave this field empty</label>
        <input id="ct-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={groupClass}>
        <label htmlFor="ct-name" className={labelClass}>
          Name
        </label>
        <input
          id="ct-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          placeholder="What should I call you?"
          defaultValue={values?.name}
          aria-invalid={Boolean(errors?.name)}
          aria-describedby={errors?.name ? "ct-name-error" : undefined}
          className={`${fieldClass} leading-[1.4]`}
        />
        <p id="ct-name-error" className={errorClass}>
          {errors?.name}
        </p>
      </div>

      <div className={groupClass}>
        <label htmlFor="ct-email" className={labelClass}>
          Email
        </label>
        <input
          id="ct-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={200}
          placeholder="you@example.com"
          defaultValue={values?.email}
          aria-invalid={Boolean(errors?.email)}
          aria-describedby={errors?.email ? "ct-email-error" : undefined}
          className={`${fieldClass} leading-[1.4]`}
        />
        <p id="ct-email-error" className={errorClass}>
          {errors?.email}
        </p>
      </div>

      <div className={groupClass}>
        <label htmlFor="ct-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="ct-message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          placeholder="Tell me a little about the project or the role."
          defaultValue={values?.message}
          aria-invalid={Boolean(errors?.message)}
          aria-describedby={errors?.message ? "ct-message-error" : undefined}
          className={`${fieldClass} block resize-y leading-[1.6]`}
        />
        <p id="ct-message-error" className={errorClass}>
          {errors?.message}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3.5">
        <button type="submit" disabled={pending} className={`${buttonClass} ${buttonLooks.white}`}>
          {/* Both labels share one grid cell, so the button keeps the longer label's width.
              The hidden one (visibility: hidden) is also left out of the button's name. */}
          <span className="inline-grid justify-items-center">
            <span className={`col-start-1 row-start-1 ${pending ? "invisible" : ""}`}>Send message</span>
            <span className={`col-start-1 row-start-1 ${pending ? "" : "invisible"}`}>Sending…</span>
          </span>
        </button>
        {/* Two lines reserved: the longer messages wrap, and on phones they sit below the button. */}
        <p role="status" className="flex min-h-[3em] flex-[1_1_240px] items-center text-[17px] leading-[1.5]">
          {state.message}
        </p>
      </div>
    </form>
  );
}
