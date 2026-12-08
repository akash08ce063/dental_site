import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { services } from "@/lib/services";
import { HexIcon } from "@/components/site/hex";
import { CtaBand, PageHero } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Family Dental Services in Beeton & New Tecumseth | Smile Hive Dental Beeton" },
  description:
    "Explore preventive, restorative, cosmetic, children's, gum health and emergency dental care at Smile Hive Dental Beeton.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero title="Comprehensive family dentistry" />

      <section className="container-site py-16 md:py-24">
        <ul className="divide-y divide-border border-y border-border">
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
                    Learn more
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
