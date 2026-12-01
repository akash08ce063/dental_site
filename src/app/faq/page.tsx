import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { faqGroups } from "@/lib/faqs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Dental Patient FAQs | Smile Hive Dental Beeton, Formerly Dr. Ian Lo’s Practice" },
  description:
    "Find answers about dental appointments, Dr. Ian Lo, Dr. Heena Patel, new patients, children's dentistry and dental care in Beeton.",
  alternates: { canonical: "/faq" },
};

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a },
      })),
    ),
  };

  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Your questions. Thoughtful answers."
      />

      <section className="container-site space-y-16 py-16 md:py-24">
        {faqGroups.map((group) => (
          <div key={group.title} className="grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-16">
            <h2 className="text-3xl font-bold">{group.title}</h2>
            <Accordion type="multiple" className="border-t border-border">
              {group.items.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="bg-honey">
        <div className="container-site flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center md:py-16">
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-bold">Still Have Questions?</h2>
            <p className="mt-2 text-lg text-hive/85">Our team would love to hear from you.</p>
          </div>
          <Button asChild size="lg">
            <Link href="/contact">
              Contact us <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
