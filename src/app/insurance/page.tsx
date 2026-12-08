import type { Metadata } from "next";

import { CtaBand, PageHero } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Dental Insurance & Payment Information | Smile Hive Dental Beeton" },
  description:
    "Learn about dental insurance, treatment estimates and payment information at Smile Hive Dental Beeton. Contact our team for assistance.",
  alternates: { canonical: "/insurance" },
};

export default function Insurance() {
  return (
    <>
      <PageHero
        title="Insurance & payment"
        lead="Our administrative team can help you understand treatment estimates, insurance questions and payment options. We encourage you to discuss anticipated costs before treatment."
      />
      <CtaBand />
    </>
  );
}
