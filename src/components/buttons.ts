/** Pill button from 11.1c: 52px tall, shrinks a little while pressed. Add one of `buttonLooks`. */
export const buttonClass =
  "inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full border px-[26px] text-[17px] leading-none font-medium whitespace-nowrap no-underline transition-[scale] duration-[160ms] ease-out-quint focus-visible:rounded-full active:scale-[0.97] disabled:cursor-wait disabled:opacity-60";

export const buttonLooks = {
  black: "border-black bg-black text-white",
  white: "border-white bg-white text-black",
  /** Takes the color of the text around it. */
  outline: "border-current",
};

/** Underlined text link ("View code", "See all on GitHub"…), 44px tall to be easy to tap. */
export const textLinkClass =
  "inline-flex min-h-11 items-center gap-2 text-[17px] font-medium underline decoration-1 underline-offset-[6px]";
