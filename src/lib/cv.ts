import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content/site";

/**
 * Whether public/resume.pdf exists. Checked once, when the page is prerendered
 * (synchronous I/O is allowed in the static shell), so rebuild after adding the PDF.
 * Server only (node:fs): client components get it as a prop (SiteHeader).
 */
export const hasCv = existsSync(join(process.cwd(), "public", site.cvPdf));
