import type { ReactNode } from "react";
import { site } from "@/content/site";

/**
 * Download link to the CV (site.cvPdf). Until public/resume.pdf exists (`available`
 * comes from lib/cv.ts), it renders as a dimmed, inert span that screen readers hear as
 * "(coming soon)", so there is never a link to a missing file.
 * No hooks: works in server and client components.
 */
export function CvLink({
  available,
  className,
  children,
}: {
  available: boolean;
  className: string;
  children: ReactNode;
}) {
  if (available) {
    return (
      <a href={site.cvPdf} download className={className}>
        {children}
      </a>
    );
  }
  return (
    <span aria-disabled="true" className={`${className} pointer-events-none opacity-60`}>
      {children}
      <span className="sr-only"> (coming soon)</span>
    </span>
  );
}
