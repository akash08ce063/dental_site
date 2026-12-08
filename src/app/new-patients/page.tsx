import type { Metadata } from "next";
import { HeartHandshake, UsersRound } from "lucide-react";

import { HexIcon } from "@/components/site/hex";
import { CtaBand, PageHero, Prose } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "New Patients Welcome | Smile Hive Dental Beeton, Formerly Dr. Ian Lo & Associates" },
  description:
    "Looking for a new family dentist near Beeton, Alliston, Tottenham or Cookstown? Discover what to expect at your first visit to Smile Hive Dental Beeton.",
  alternates: { canonical: "/new-patients" },
};

const blocks = [
  {
    icon: UsersRound,
    title: "Existing patients",
    text: "If you were a patient of Dr. Lo, you remain part of our practice. Existing appointments continue as planned.",
  },
  {
    icon: HeartHandshake,
    title: "Dental anxiety",
    text: "Tell us about any concerns or past experiences. We aim to provide a supportive, judgement-free visit at a comfortable pace.",
  },
];

export default function NewPatients() {
  return (
    <>
      <PageHero
        title="Welcome to our dental family"
        lead="Your first visit starts with a conversation about your health history, concerns and goals. We explain our findings and discuss next steps together."
      />

      <section className="bg-foam">
        <div className="container-site grid gap-x-12 gap-y-14 py-16 md:grid-cols-2 md:py-24">
          {blocks.map((b) => (
            <div key={b.title}>
              <HexIcon icon={b.icon} tone="white" />
              <h2 className="mt-5 text-[clamp(1.6rem,2.6vw,2rem)] font-bold">{b.title}</h2>
              <Prose paragraphs={[b.text]} className="mt-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
