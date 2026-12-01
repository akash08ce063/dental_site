import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Phone, TriangleAlert } from "lucide-react";

import { bookHref, fullAddress, site } from "@/lib/site";
import { getService, services } from "@/lib/services";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HexIcon } from "@/components/site/hex";
import { CtaBand, PageHero, Prose } from "@/components/site/sections";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: { absolute: service.seoTitle },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);
  const emergency = service.slug === "emergencies";

  const faqJsonLd = service.faqs.length > 0 && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.heading}
        back={{ href: "/services", label: "All services" }}
      >
        <p className="mt-5 text-lg font-semibold text-honey-deep">{service.title}</p>
        {emergency && (
          <Button asChild size="lg" className="mt-8">
            <a href={site.phoneHref}>
              <Phone aria-hidden /> Call {site.phone}
            </a>
          </Button>
        )}
      </PageHero>

      <section className="container-site grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_22rem]">
        <div>
          <Prose paragraphs={service.intro} />

          {service.list && (
            <div className="mt-12">
              <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold">{service.list.title}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.list.items.map((item) => (
                  <li key={item} className="flex gap-3 rounded-lg bg-foam px-4 py-3">
                    <span aria-hidden className="hex mt-1.5 w-3 shrink-0 bg-honey-deep" style={{ aspectRatio: "1 / 1.1547", height: "fit-content" }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <dl className="mt-12 grid gap-x-10 sm:grid-cols-2">
            {service.treatments.map((t) => (
              <div key={t.name} className="border-t border-border py-6">
                <dt className="font-display text-xl font-semibold">{t.name}</dt>
                <dd className="mt-2 space-y-2 text-muted-foreground">
                  {t.detail.map((d) => (
                    <p key={d}>{d}</p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="h-fit space-y-6 lg:sticky lg:top-36">
          {emergency ? (
            <div className="rounded-xl bg-hive p-8 text-white">
              <h2 className="text-2xl font-bold">Contact Us</h2>
              <p className="mt-4 font-semibold">{site.name}</p>
              <p className="text-white/85">{fullAddress()}</p>
              <Button asChild variant="accent" size="lg" className="mt-6 w-full">
                <a href={site.phoneHref}>
                  <Phone aria-hidden /> {service.ctaLabel}
                </a>
              </Button>
              <p className="mt-6 text-[0.95rem] text-white/80">{service.closing}</p>
            </div>
          ) : (
            <div className="rounded-xl bg-pollen p-8">
              <p className="font-display text-2xl leading-snug font-bold">{service.closing}</p>
              <Button asChild className="mt-6 w-full">
                <Link href={bookHref}>
                  {service.ctaLabel} <ArrowUpRight aria-hidden />
                </Link>
              </Button>
              <p className="mt-4 text-center text-[0.95rem] text-muted-foreground">
                or call{" "}
                <a href={site.phoneHref} className="font-semibold text-hive underline decoration-honey decoration-2 underline-offset-4">
                  {site.phone}
                </a>
              </p>
            </div>
          )}
          {emergency && (
            <div className="flex gap-3 rounded-xl border-2 border-destructive/40 p-5 text-[0.95rem]">
              <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
              <p>
                Difficulty breathing or swallowing, rapidly spreading facial or neck swelling, or
                uncontrolled bleeding? Seek immediate emergency medical care.
              </p>
            </div>
          )}
        </aside>
      </section>

      {service.faqs.length > 0 && (
        <section className="container-site grid gap-6 pb-16 md:pb-24 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
          <Accordion type="multiple" className="border-t border-border">
            {service.faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      )}

      <section className="bg-foam">
        <div className="container-site py-16">
          <h2 className="text-2xl font-bold">Other services</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="flex items-center gap-3 rounded-full bg-white py-2 pr-5 pl-2 font-semibold hover:bg-hive hover:text-white"
                >
                  <HexIcon icon={s.icon} className="w-9 [&_svg]:size-4" />
                  <span>{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <CtaBand />
    </>
  );
}
