import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";

import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { PageHero, Prose } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Dental Insurance & Payment Information | Smile Hive Dental Beeton" },
  description:
    "Learn about dental insurance, treatment estimates and payment information at Smile Hive Dental Beeton. Contact our team for assistance.",
  alternates: { canonical: "/insurance" },
};

const topics = [
  {
    title: "Understanding Your Dental Insurance",
    text: [
      "Dental insurance plans vary in their coverage, limitations, deductibles and reimbursement policies.",
      "We encourage patients to become familiar with their individual insurance benefits.",
      "Our team can assist you with questions regarding your treatment estimates and available insurance information.",
    ],
  },
  {
    title: "Treatment Estimates",
    text: [
      "Before proceeding with recommended treatment, we aim to provide information about anticipated costs and discuss available treatment options.",
      "Actual costs may vary if clinical circumstances change or additional treatment becomes necessary.",
    ],
  },
  {
    title: "Insurance Predeterminations",
    text: [
      "In certain circumstances, a treatment estimate may be submitted to your insurance provider for an assessment of anticipated coverage.",
      "A predetermination does not guarantee payment, as final coverage is determined by your insurance provider.",
    ],
  },
  {
    title: "Canadian Dental Care Plan",
    text: [
      "If you have questions regarding the Canadian Dental Care Plan (CDCP), please contact our administrative team to discuss current arrangements and applicable requirements.",
    ],
  },
  {
    title: "Patients Without Dental Insurance",
    text: [
      "We welcome patients with and without dental insurance.",
      "Our team encourages open conversations about treatment priorities, anticipated costs and available options.",
    ],
  },
];

export default function Insurance() {
  return (
    <>
      <PageHero
        eyebrow="Transparency. Understanding. Confidence."
        title="Making informed decisions about your dental care."
        lead="We believe that understanding the financial aspects of dental treatment is an important part of your overall dental experience."
      />

      <section className="container-site py-16 md:py-24">
        <Prose
          paragraphs={[
            "Our administrative team is here to help you navigate treatment estimates, insurance questions and payment arrangements.",
          ]}
          className="font-display font-semibold [&_p]:text-2xl [&_p]:leading-snug"
        />
        <dl className="mt-14 grid gap-x-12 border-t-2 border-hive md:grid-cols-2">
          {topics.map((t) => (
            <div key={t.title} className="border-b border-border py-8">
              <dt className="font-display text-2xl font-semibold">{t.title}</dt>
              <dd className="mt-3 space-y-3 text-muted-foreground">
                {t.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-honey">
        <div className="container-site flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center md:py-16">
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-bold">Have Questions?</h2>
            <p className="mt-2 text-lg text-hive/85">
              We are happy to help you better understand the financial aspects of your dental care.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={site.phoneHref}>
                <Phone aria-hidden /> Call {site.phone}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${site.email}`}>
                <Mail aria-hidden /> Email {site.email}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
