import type { Metadata } from "next";
import { ClipboardList, ShieldCheck, Sparkles, Stethoscope, UsersRound } from "lucide-react";

import { site, team } from "@/lib/site";
import { HexIcon, HexPhoto } from "@/components/site/hex";
import { ArrowLink, CtaBand, PageHero, Prose, SectionHeading } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Our Dental Team | Smile Hive Dental Beeton" },
  description: `Meet the familiar faces at ${site.name}: our administrative, hygiene, assisting and sterilization team in Beeton.`,
  alternates: { canonical: "/about/our-team" },
};

const blocks = [
  {
    icon: ClipboardList,
    title: "A Warm Welcome",
    text: [
      "From the moment you walk through our doors, you will be welcomed with a friendly smile by Janna and Heidi, our dedicated administrative and reception team.",
      "Whether you are scheduling your next appointment, have questions about your dental insurance or need assistance understanding your treatment arrangements, they are here to help make your dental experience as seamless and welcoming as possible.",
    ],
  },
  {
    icon: Sparkles,
    title: "Your Partners in Oral Health",
    text: [
      "Our wonderful dental hygienists, Jodie and Cara, have been caring for patients in our community for many years.",
      "Jodie has been part of the practice since it first opened its doors, and Cara has been a valued member of our dental team for many years.",
      "Together, they share a commitment to preventive dentistry, patient education and helping you maintain healthy teeth and gums through personalized dental hygiene care.",
      "Their longstanding relationships with our patients are a special part of what makes our practice feel like home.",
    ],
  },
  {
    icon: Stethoscope,
    title: "Comfort and Care Behind Every Smile",
    text: [
      "Our dedicated dental assisting team, Janna and Muzhgan, work closely with our dentists to help you feel comfortable and supported throughout your treatment.",
      "Behind the scenes, Angela, our sterilization assistant, plays an essential role in maintaining infection prevention and sterilization protocols, helping ensure a safe and well-prepared clinical environment.",
      "Together, our team works with care, attention to detail and a shared dedication to your well-being.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "The Same Familiar Faces You Know and Trust",
    text: [
      "As we begin our new chapter as Smile Hive Dental Beeton, we are delighted to continue this journey with the familiar dental team that has cared for our community over the years.",
      "We look forward to welcoming new patients, reconnecting with familiar faces and continuing to care for your family's smiles for generations to come.",
    ],
  },
];

export default function OurTeam() {
  return (
    <>
      <PageHero
        eyebrow="The heart of our practice"
        title="Familiar faces. Warm welcomes. Genuine care."
        lead="At Smile Hive Dental Beeton, we believe that the people behind your dental care make all the difference."
        back={{ href: "/about/our-dentists", label: "Our dentists" }}
      />

      <section className="container-site grid gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
        <Prose
          paragraphs={[
            "Our dedicated team brings together years of experience, compassion and a shared commitment to making every visit a positive and comfortable experience.",
          ]}
          className="font-display text-2xl leading-snug font-semibold [&_p]:text-[clamp(1.4rem,2.4vw,1.9rem)]"
        />
        <HexPhoto
          src={site.photos.team}
          alt="The Smile Hive Dental Beeton team"
          icon={UsersRound}
          tone="foam"
          sizes="(min-width: 1024px) 30vw, 70vw"
          className="mx-auto w-full max-w-xs"
        />
      </section>

      <section className="bg-foam">
        <div className="container-site grid gap-x-12 gap-y-14 py-16 md:grid-cols-2 md:py-24">
          {blocks.map((b) => (
            <div key={b.title}>
              <HexIcon icon={b.icon} tone="honey" />
              <h2 className="mt-5 text-[clamp(1.6rem,2.6vw,2rem)] font-bold">{b.title}</h2>
              <Prose paragraphs={b.text} className="mt-4 text-muted-foreground [&_p]:text-base md:[&_p]:text-lg" />
            </div>
          ))}
        </div>
      </section>

      <section className="container-site py-16 md:py-24">
        <SectionHeading title="Meet Our Dental Team" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <li key={m.name} className="flex items-center gap-5 rounded-xl border border-border p-5">
              <span
                aria-hidden
                className="hex grid w-14 shrink-0 place-items-center bg-honey font-display font-bold"
                style={{ aspectRatio: "1 / 1.1547" }}
              >
                {m.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <div>
                <p className="font-display text-xl font-semibold">{m.name}</p>
                <p className="text-muted-foreground">{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
        <ArrowLink href="/about/our-dentists" className="mt-10">
          Meet our dentists
        </ArrowLink>
      </section>

      <CtaBand />
    </>
  );
}
