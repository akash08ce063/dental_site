import type { Metadata } from "next";
import { ClipboardCheck, HeartHandshake, MessagesSquare, UsersRound } from "lucide-react";

import { HexIcon } from "@/components/site/hex";
import { BookButton, CtaBand, PageHero, Prose, SectionHeading } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "New Patients Welcome | Smile Hive Dental Beeton, Formerly Dr. Ian Lo’s Practice" },
  description:
    "Looking for a new family dentist near Beeton, Alliston, Tottenham or Cookstown? Discover what to expect at your first visit to Smile Hive Dental Beeton.",
  alternates: { canonical: "/new-patients" },
};

const bring = [
  "Your medical and dental history",
  "A current list of medications",
  "Information about allergies or medical conditions",
  "Dental insurance information",
  "Previous dental records or X-rays, if available",
  "Any questions or concerns you would like to discuss",
];

const blocks = [
  {
    icon: ClipboardCheck,
    title: "What to Expect",
    text: [
      "Your first appointment may include a discussion of your medical and dental history, an assessment of your oral health and any clinically indicated diagnostic procedures.",
      "We take the time to understand your concerns, explain our findings and discuss appropriate treatment recommendations.",
    ],
  },
  {
    icon: MessagesSquare,
    title: "Personalized Treatment Planning",
    text: [
      "Your treatment plan is developed according to your oral health needs, personal preferences and priorities.",
      "We encourage you to ask questions and participate in decisions about your care.",
    ],
  },
  {
    icon: HeartHandshake,
    title: "Returning to Dentistry After Some Time?",
    text: [
      "We understand that life can sometimes make regular dental visits difficult.",
      "Regardless of how long it has been since your last appointment, we welcome you without judgment and look forward to supporting your oral health.",
    ],
  },
  {
    icon: UsersRound,
    title: "Existing Patients of Dr. Ian Lo",
    text: [
      "If you are already a patient of Dr. Ian Lo, you remain part of our dental family.",
      "Your existing appointments remain unchanged, and we look forward to continuing your care as Smile Hive Dental Beeton.",
    ],
  },
];

export default function NewPatients() {
  return (
    <>
      <PageHero
        eyebrow="Your first step towards a healthier smile"
        title="Welcome to your new dental home."
        lead="We are delighted that you are considering Smile Hive Dental Beeton for your dental care."
      >
        <BookButton label="Book your first visit" className="mt-8" />
      </PageHero>

      <section className="container-site grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <Prose
            paragraphs={[
              "Whether you have recently moved to the area, are looking for a family dentist or are returning to dental care after some time, our team looks forward to getting to know you.",
            ]}
          />
          <SectionHeading title="Before Your First Visit" className="mt-12" />
          <p className="mt-4 text-lg text-muted-foreground">
            Our administrative team can assist you with scheduling your appointment and
            understanding what to bring.
          </p>
        </div>
        <div className="h-fit rounded-xl bg-pollen p-8">
          <h3 className="text-xl font-semibold">
            Please have the following information available, where applicable:
          </h3>
          <ul className="mt-5 space-y-3">
            {bring.map((b) => (
              <li key={b} className="flex gap-3">
                <span aria-hidden className="hex mt-1.5 w-3 shrink-0 bg-honey-deep" style={{ aspectRatio: "1 / 1.1547", height: "fit-content" }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-foam">
        <div className="container-site grid gap-x-12 gap-y-14 py-16 md:grid-cols-2 md:py-24">
          {blocks.map((b) => (
            <div key={b.title}>
              <HexIcon icon={b.icon} tone="white" />
              <h2 className="mt-5 text-[clamp(1.6rem,2.6vw,2rem)] font-bold">{b.title}</h2>
              <Prose paragraphs={b.text} className="mt-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Become Part of Our Dental Family"
        lead="We welcome individuals and families from Beeton, New Tecumseth, Alliston, Tottenham, Cookstown, Bond Head, Loretto, Everett, Colgan and surrounding communities."
      />
    </>
  );
}
