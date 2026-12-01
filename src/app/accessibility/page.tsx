import type { Metadata } from "next";

import { site } from "@/lib/site";
import { PageHero, Prose } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Accessibility | Smile Hive Dental Beeton" },
  description: `${site.name} is committed to providing an accessible experience for every patient.`,
  alternates: { canonical: "/accessibility" },
};

/* TODO: confirm this statement with the practice before launch. */
export default function Accessibility() {
  return (
    <>
      <PageHero eyebrow="Accessibility" title="Welcoming every patient." />
      <section className="container-site py-16 md:py-24">
        <Prose
          paragraphs={[
            `${site.name} is committed to providing care and information in a way that respects the dignity and independence of every patient.`,
            "We aim to make this website easy to use for everyone, including people who use assistive technologies such as screen readers or keyboard navigation.",
            `If you have difficulty accessing any part of this website, need information in a different format, or would like to let us know about an accommodation that would make your visit more comfortable, please contact us at ${site.phone} or ${site.email}. We will be happy to help.`,
          ]}
        />
      </section>
    </>
  );
}
