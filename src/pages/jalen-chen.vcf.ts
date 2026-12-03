// The "Save contact" file behind the business card: /jalen-chen.vcf
import type { APIRoute } from "astro";
import { site } from "../site.config";

// vCard text values escape backslashes, commas, semicolons and newlines.
const esc = (value: string) => value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");

export const GET: APIRoute = () => {
  const [first, ...rest] = site.name.split(" ");
  const last = rest.join(" ");
  const { card } = site;

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(last)};${esc(first)};;;`,
    `FN:${esc(site.name)}`,
    card.org && `ORG:${esc(card.org)}`,
    card.title && `TITLE:${esc(card.title)}`,
    site.email && `EMAIL;TYPE=INTERNET,PREF:${site.email}`,
    card.phone && `TEL;TYPE=CELL:${card.phone}`,
    `URL;TYPE=PREF:${site.url}`,
    // itemN labels show up as "LinkedIn" / "GitHub" in Apple Contacts; other apps keep the plain URLs.
    site.linkedin && `item1.URL:${site.linkedin}`,
    site.linkedin && "item1.X-ABLabel:LinkedIn",
    `item2.URL:${site.github}`,
    "item2.X-ABLabel:GitHub",
    card.subline && `NOTE:${esc(card.subline)}`,
    "END:VCARD",
  ].filter(Boolean);

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  });
};
