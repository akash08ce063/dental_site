import type { Metadata } from "next";
import { MapPin, Phone, Siren } from "lucide-react";

import { fullAddress, site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Hours } from "@/components/site/hours";
import { directionsUrl, PageHero } from "@/components/site/sections";
import { RequestForm } from "@/components/site/request-form";

export const metadata: Metadata = {
  title: { absolute: "Contact & Book a Dental Appointment | Smile Hive Dental Beeton" },
  description:
    "Book a dental appointment with Dr. Heena Patel or Dr. Ian Lo at Smile Hive Dental Beeton, 9–50 Main Street East. Call 905-729-2222.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const a = site.address;
  return (
    <>
      <PageHero
        eyebrow="We look forward to meeting you"
        title="Your next smile begins here."
        lead="Whether you are booking a routine dental appointment, exploring treatment options or looking for a new dental home for your family, our team is here to help."
      />

      <section className="container-site grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_24rem]">
        <div id="request" className="max-w-2xl scroll-mt-36">
          <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-bold">Request an Appointment</h2>
          <div className="mt-8">
            <RequestForm />
          </div>
        </div>

        <aside className="h-fit space-y-6">
          <div className="flex gap-4 rounded-xl bg-hive p-6 text-white">
            <Siren aria-hidden className="mt-1 size-6 shrink-0 text-honey" />
            <div>
              <h2 className="text-xl font-bold">Experiencing a Dental Emergency?</h2>
              <p className="mt-2 text-white/85">
                Please call our practice directly at{" "}
                <a href={site.phoneHref} className="font-semibold text-honey underline underline-offset-4">
                  {site.phone}
                </a>{" "}
                rather than relying on the online appointment request form.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-foam p-8">
            <h2 className="text-2xl font-bold">Visit Our Practice</h2>
            <address className="mt-4 space-y-1 not-italic">
              <p className="font-semibold">{site.name}</p>
              <p>{a.street}</p>
              <p>
                {a.city}, {a.region} {a.postalCode}
              </p>
              <p>{a.countryName}</p>
              <p className="pt-3">
                Phone:{" "}
                <a href={site.phoneHref} className="font-semibold underline decoration-honey decoration-2 underline-offset-4">
                  {site.phone}
                </a>
              </p>
              <p>
                Email:{" "}
                <a href={`mailto:${site.email}`} className="underline decoration-honey decoration-2 underline-offset-4">
                  {site.email}
                </a>
              </p>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <a href={directionsUrl()} target="_blank" rel="noreferrer">
                  <MapPin aria-hidden /> Get directions
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={site.phoneHref}>
                  <Phone aria-hidden /> Call
                </a>
              </Button>
            </div>
            <h3 className="mt-8 mb-3 text-lg font-semibold">Hours</h3>
            <Hours />
          </div>
        </aside>
      </section>

      <section className="bg-pollen">
        <div className="container-site grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-bold">Conveniently Located in Beeton</h2>
            <p className="mt-4 max-w-[62ch] text-lg text-hive/85">
              Our practice welcomes patients from communities throughout New Tecumseth, South
              Simcoe County and neighbouring areas, including Alliston, Tottenham, Cookstown, Bond
              Head, Bradford, Schomberg, Loretto, Everett, Colgan, Hockley and surrounding rural
              communities.
            </p>
          </div>
          {site.mapEmbedUrl ? (
            <iframe
              src={site.mapEmbedUrl}
              title={`Map showing ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-72 w-full rounded-xl border-0"
            />
          ) : (
            <div className="flex items-center gap-4 rounded-xl bg-white p-6">
              <div className="hex grid w-16 shrink-0 place-items-center bg-honey" style={{ aspectRatio: "1 / 1.1547" }}>
                <MapPin aria-hidden className="size-6" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold">{site.name}</p>
                <p className="text-muted-foreground">{fullAddress()}</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
