const longDate = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

/** "2026-11-30T19:00:37Z" → "30 de novembro de 2026" (Brasília time). */
export function formatLongDate(iso: string) {
  return longDate.format(new Date(iso));
}

/** "2026-11-30T19:00:37Z" → "2026-11-30", for <time dateTime>. */
export function isoDay(iso: string) {
  return iso.slice(0, 10);
}
