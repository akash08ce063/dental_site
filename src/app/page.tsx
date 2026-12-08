import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, UserRound } from "lucide-react";

import { dentists, site, transitionText } from "@/lib/site";
import { services } from "@/lib/services";
import { Button } from "@/components/ui/button";
import { HexIcon, HexPhoto } from "@/components/site/hex";
import { Honeycomb } from "@/components/site/honeycomb";
import {
  ArrowLink,
  BookButton,
  Eyebrow,
  LocationBlock,
  Prose,
  SectionHeading,
} from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Family Dentist in Beeton & New Tecumseth | Smile Hive Dental Beeton" },
  description: site.description,
  keywords: [...site.keywords],
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-pollen">
        <div className="container-site grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          <div>
            <Eyebrow>Family dentistry · Beeton, Ontario</Eyebrow>
            <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
              Your family dentist in Beeton.
            </h1>
            <p className="mt-6 max-w-xl text-xl text-hive/85">
              Compassionate dental care for every generation of your family.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton />
              <Button asChild size="lg" variant="outline">
                <Link href="/services">
                  Explore services <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
          <Honeycomb className="mx-auto max-w-xl lg:max-w-none" />
        </div>
      </section>

      {/* A new chapter */}
      <section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <SectionHeading title="A new chapter. The same trusted care." />
        <div>
          <Prose paragraphs={[transitionText]} />
          <ArrowLink href="/about/our-story" className="mt-8">
            Discover our story
          </ArrowLink>
        </div>
      </section>

      {/* Services */}
      <section className="bg-foam">
        <div className="container-site py-20 md:py-28">
          <SectionHeading title="Care for every stage of life." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border bg-white p-7 transition-colors hover:border-hive hover:bg-hive hover:text-white"
                >
                  <div className="flex items-start justify-between">
                    <HexIcon icon={s.icon} className="group-hover:bg-honey" />
                    <ArrowUpRight aria-hidden className="size-5 opacity-40 transition-opacity group-hover:opacity-100" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground group-hover:text-white/80">
                    {s.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide uppercase">
                    Learn more <ArrowRight aria-hidden className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Meet your dentists */}
      <section className="container-site py-20 md:py-28">
        <SectionHeading title="Meet your dentists" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:max-w-4xl">
          {dentists.map((d, i) => (
            <article key={d.id} className="flex items-center gap-6 rounded-xl border border-border p-6">
              <HexPhoto
                src={d.photo}
                alt={`Portrait of ${d.name}`}
                icon={UserRound}
                tone={i % 2 ? "foam" : "honey"}
                sizes="160px"
                className="w-24 shrink-0 md:w-28"
              />
              <div>
                <h3 className="text-2xl font-bold">{d.name}</h3>
                <p className="mt-1 text-muted-foreground">{d.role}</p>
                <ArrowLink href={`/about/our-dentists#${d.id}`} className="mt-3">
                  Read biography
                </ArrowLink>
              </div>
            </article>
          ))}
        </div>
        <ArrowLink href="/about/our-team" className="mt-10">
          Meet our dental team
        </ArrowLink>
      </section>

      {/* New patients */}
      <section className="bg-hive text-white">
        <div className="container-site py-20 md:py-28">
          <SectionHeading
            light
            title="A dental home for your family."
            lead="We welcome new and existing patients. We listen, explain your options and plan care around your needs."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton variant="accent" />
            <Button asChild size="lg" variant="outline-light">
              <Link href="/new-patients">
                Your first visit <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="container-site py-20 md:py-28">
        <LocationBlock heading="Visit us in Beeton" />
      </section>
    </>
  );
}
