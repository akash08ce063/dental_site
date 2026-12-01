import type { Metadata } from "next";

import { site } from "@/lib/site";
import { PageHero, Prose } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Smile Hive Dental Beeton" },
  description: `How ${site.name} handles personal information shared through this website.`,
  alternates: { canonical: "/privacy" },
};

/*
  TODO: replace with the practice's full privacy policy before launch.
  This short statement only covers what the website itself collects.
*/
export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy Policy" title="Your privacy matters to us." />
      <section className="container-site py-16 md:py-24">
        <Prose
          paragraphs={[
            `${site.name} respects your privacy and is committed to protecting the personal information you share with us.`,
            "Information submitted through our appointment request form, such as your name, phone number, email address and appointment preferences, is used only to respond to your request and contact you about your appointment.",
            "Please do not include confidential medical information in online forms. Our team will discuss your health history with you directly.",
            `If you have questions about how we collect, use or protect your personal information, or would like a copy of our full privacy policy, please contact us at ${site.phone} or ${site.email}.`,
          ]}
        />
      </section>
    </>
  );
}
