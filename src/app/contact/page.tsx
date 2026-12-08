import type { Metadata } from "next";
import { MapPin, Phone, Siren } from "lucide-react";

import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Hours } from "@/components/site/hours";
import { directionsUrl, PageHero } from "@/components/site/sections";
import { RequestForm } from "@/components/site/request-form";

export const metadata: Metadata = {
  title: { absolute: "Contact & Book a Dental Appointment | Smile Hive Dental Beeton" },
  description:
    "Book a dental appointment at Smile Hive Dental Beeton, Jackson Plaza, 9–50 Main Street East, Beeton. Call 905-729-2222.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const a = site.address;
  return (
    <>
      <PageHero
        title="Contact & appointments"
        lead="Visit us at Jackson Plaza in Beeton."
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
            <h2 className="text-2xl font-bold">{site.name}</h2>
            <address className="mt-4 space-y-1 not-italic">
              <p>{a.building}</p>
              <p>{a.street}</p>
              <p>
                {a.city}, {a.region} {a.postalCode}
              </p>
              <p className="pt-3">
                <a href={site.phoneHref} className="font-semibold underline decoration-honey decoration-2 underline-offset-4">
                  {site.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="underline decoration-honey decoration-2 underline-offset-4">
                  {site.email}
                </a>
              </p>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <a href={site.phoneHref}>
                  <Phone aria-hidden /> Call to book
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={directionsUrl()} target="_blank" rel="noreferrer">
                  <MapPin aria-hidden /> Directions
                </a>
              </Button>
            </div>
            <h3 className="mt-8 mb-3 text-lg font-semibold">Office hours</h3>
            <Hours />
          </div>
        </aside>
      </section>

      {site.mapEmbedUrl && (
        <section className="container-site pb-16 md:pb-24">
          <iframe
            src={site.mapEmbedUrl}
            title={`Map showing ${site.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="min-h-80 w-full rounded-xl border-0"
          />
        </section>
      )}
    </>
  );
}
