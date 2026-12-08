import type { Metadata } from "next";

import { transitionText } from "@/lib/site";
import { CtaBand, PageHero, Prose } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Our Story | Smile Hive Dental Beeton, Formerly Dr. Ian Lo & Associates" },
  description:
    "Discover the story of Smile Hive Dental Beeton, formerly Dr. Ian Lo & Associates, and our continued commitment to families in Beeton and neighbouring communities.",
  alternates: { canonical: "/about/our-story" },
};

const chapters = [
  {
    title: "Inspired by Beeton",
    text: "Our name celebrates the community’s beekeeping heritage. A hive symbolizes belonging, cooperation and dedication — values that shape how we care for families.",
  },
  {
    title: "Our approach",
    text: "We focus on prevention, patient education, individual treatment planning, comfort, ongoing professional learning and clear conversations about care.",
  },
];

export default function OurStory() {
  return (
    <>
      <PageHero
        title="Honouring our legacy. Building our future."
        back={{ href: "/about/our-dentists", label: "Meet our dentists" }}
      />

      <section className="container-site py-16 md:py-24">
        <Prose
          className="max-w-3xl"
          paragraphs={[
            transitionText,
            "Dr. Lo’s longstanding relationships form the foundation of our practice. We welcome families from Beeton, Alliston, Tottenham and neighbouring communities.",
          ]}
        />

        <div className="mt-16 grid gap-x-14 gap-y-12 md:grid-cols-2">
          {chapters.map((c) => (
            <div key={c.title} className="border-t-2 border-hive pt-6">
              <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold">{c.title}</h2>
              <Prose paragraphs={[c.text]} className="mt-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
