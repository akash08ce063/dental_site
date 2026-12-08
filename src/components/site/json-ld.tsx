import { dentists, site } from "@/lib/site";

const dayMap: Record<string, string> = {
  Monday: "Mo", Tuesday: "Tu", Wednesday: "We", Thursday: "Th",
  Friday: "Fr", Saturday: "Sa", Sunday: "Su",
};

function to24(t: string) {
  const [time, period] = t.split(" ");
  const [h, m] = time.split(":").map(Number);
  const hour = (h % 12) + (period === "PM" ? 12 : 0);
  return `${String(hour).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

const areaServed = [
  "Beeton", "Alliston", "Tottenham", "New Tecumseth", "Cookstown", "Bond Head",
  "Bradford", "Schomberg", "Loretto", "Everett", "Hockley", "Adjala-Tosorontio",
];

/* Structured data so search engines show hours, phone and address. */
export function DentistJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: site.name,
    alternateName: "Dr. Ian Lo & Associates",
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.building}, ${site.address.street}`,
      addressLocality: site.address.city,
      addressRegion: site.address.regionCode,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: areaServed.map((name) => ({ "@type": "Place", name })),
    openingHours: site.hours
      .filter((h) => h.open && h.close)
      .map((h) => `${dayMap[h.day]} ${to24(h.open!)}-${to24(h.close!)}`),
    founder: { "@type": "Person", name: dentists[0].name, jobTitle: "Dentist" },
    employee: dentists.map((d) => ({ "@type": "Person", name: d.name, jobTitle: d.role })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
