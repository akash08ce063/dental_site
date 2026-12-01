import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { services } from "@/lib/services";
import { HexIcon } from "@/components/site/hex";
import { BookButton, CtaBand, PageHero, Prose, SectionHeading } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Family Dental Services in Beeton & New Tecumseth | Smile Hive Dental Beeton" },
  description:
    "Explore personalized preventive, restorative, cosmetic, children's and emergency dental care at Smile Hive Dental Beeton.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Personalized care for every stage of life"
        title="Comprehensive dentistry. A personal approach."
        lead="At Smile Hive Dental Beeton, we understand that every smile has its own story."
      />

      <section className="container-site py-16 md:py-24">
        <Prose
          paragraphs={[
            "Your oral health needs, personal preferences and treatment goals are unique to you. Our approach to dentistry begins with understanding those needs and working together to develop a personalized plan for your care.",
            "Whether you are maintaining a healthy smile, addressing a dental concern or exploring ways to enhance your smile, we are here to help you make informed decisions.",
          ]}
        />

        <ul className="mt-14 divide-y divide-border border-y border-border">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid items-center gap-5 py-8 transition-colors hover:bg-muted md:grid-cols-[auto_1fr_1.4fr] md:gap-10 md:px-4"
              >
                <HexIcon icon={s.icon} className="group-hover:bg-honey" />
                <h2 className="text-2xl font-semibold md:text-3xl">{s.title}</h2>
                <div>
                  <p className="text-muted-foreground">{s.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide uppercase">
                    {s.exploreLabel}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-foam">
        <div className="container-site grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHeading title="Your care begins with a conversation" />
          <div>
            <Prose
              paragraphs={[
                "We believe that understanding your treatment options is an important part of your dental experience.",
                "Our dentists take the time to discuss your oral health, explain their recommendations and answer your questions before proceeding with treatment.",
              ]}
            />
            <BookButton className="mt-8" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
