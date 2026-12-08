import type { Metadata } from "next";

import { faqs } from "@/lib/faqs";
import { site } from "@/lib/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowLink, CtaBand, PageHero } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Dental Patient FAQs | Smile Hive Dental Beeton, Formerly Dr. Ian Lo & Associates" },
  description:
    "Answers about the change of ownership, new patients, dental anxiety and insurance at Smile Hive Dental Beeton.",
  alternates: { canonical: "/faq" },
};

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a ?? `${f.link?.label}: ${site.url}${f.link?.href}`,
      },
    })),
  };

  return (
    <>
      <PageHero title="Frequently asked questions" />

      <section className="container-site py-16 md:py-24">
        <Accordion type="multiple" className="max-w-3xl border-t border-border">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>
                {f.a}
                {f.link && <ArrowLink href={f.link.href}>{f.link.label}</ArrowLink>}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <CtaBand />
    </>
  );
}
