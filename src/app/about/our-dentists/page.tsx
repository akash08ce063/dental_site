import type { Metadata } from "next";
import { UserRound } from "lucide-react";

import { dentists, site } from "@/lib/site";
import { HexPhoto } from "@/components/site/hex";
import { CtaBand, PageHero, Prose } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Our Dentists, Dr. Heena Patel & Dr. Ian Lo | Smile Hive Dental Beeton" },
  description: `Meet Dr. Heena Patel and Dr. Ian Lo, the dentists at ${site.name}, formerly Dr. Ian Lo’s dental practice in Beeton.`,
  alternates: { canonical: "/about/our-dentists" },
};

export default function OurDentists() {
  return (
    <>
      <PageHero
        eyebrow="The people behind your smile"
        title="A shared philosophy. A genuine passion for care."
        lead="Get to know the dentists who are dedicated to your oral health, your comfort and the community we proudly call home."
        back={{ href: "/about/our-story", label: "Our story" }}
      />

      {dentists.map((d, i) => (
        <section
          key={d.id}
          id={d.id}
          className={i % 2 ? "scroll-mt-32 bg-foam" : "scroll-mt-32"}
        >
          <div className="container-site grid gap-12 py-16 md:py-24 lg:grid-cols-[18rem_1fr] lg:gap-16">
            <HexPhoto
              src={d.photo}
              alt={`Portrait of ${d.name}`}
              icon={UserRound}
              tone={i % 2 ? "white" : "honey"}
              sizes="288px"
              className="mx-auto w-full max-w-[18rem]"
            />
            <div>
              <h2 className="text-[clamp(2rem,4.2vw,3rem)] font-bold">{d.name}</h2>
              <p className="mt-2 text-lg font-semibold text-honey-deep">{d.role}</p>
              <Prose paragraphs={d.bio} className="mt-6" />
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title="We look forward to welcoming you."
        lead="Book with Dr. Heena Patel or Dr. Ian Lo. New and existing patients are always welcome."
      />
    </>
  );
}
