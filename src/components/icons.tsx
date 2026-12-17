/** Line icons copied from the design. All are decorative (aria-hidden). */

export function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M3 5h10M3 8h10M6 11h7" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M3 3l8 8M11 3l-8 8" />
    </svg>
  );
}

export function ArrowDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="24" viewBox="0 0 18 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 2v19M3 15l6 6 6-6" />
    </svg>
  );
}

/**
 * The "↗" after links that open another site ("View live ↗"). Drawn instead of typed:
 * Jost has no ↗, so the character would come from a different system font on each OS.
 * Sized in em, so it follows the link's text.
 */
export function ArrowUpRightIcon() {
  return (
    <svg className="ml-[0.3em] inline-block size-[0.62em] align-[0.02em]" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 8l6-6M3.5 2H8v4.5" />
    </svg>
  );
}
