import type { Metadata } from "next";
import Image from "next/image";
import { UserRound, UsersRound } from "lucide-react";

import { site, team } from "@/lib/site";
import { HexPhoto } from "@/components/site/hex";
import { ArrowLink, CtaBand, PageHero, Prose } from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Our Dental Team | Smile Hive Dental Beeton" },
  description: `Meet the familiar faces at ${site.name}: our administrative, hygiene, assisting and sterilization team in Beeton.`,
  alternates: { canonical: "/about/our-team" },
};

/* People without a photo yet go last, keeping everyone else in order. */
const withPhotosFirst = [...team].sort((a, b) => Number(!a.photo) - Number(!b.photo));

export default function OurTeam() {
  return (
    <>
      <PageHero
        title="Our dedicated dental team"
        back={{ href: "/about/our-dentists", label: "Our dentists" }}
      />

      <section className="container-site grid gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
        <Prose
          paragraphs={[
            "Our friendly team works alongside Dr. Heena Patel and Dr. Ian Lo to make your visits welcoming and comfortable, continuing the familiar service and thoughtful care our community knows.",
          ]}
          className="font-display font-semibold [&_p]:text-[clamp(1.4rem,2.4vw,1.9rem)] [&_p]:leading-snug"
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
        <div className="container-site py-16 md:py-24">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {withPhotosFirst.map((m) => (
              <li key={m.name} className="overflow-hidden rounded-xl bg-white">
                <div className="relative grid aspect-square place-items-center bg-honey/30 text-hive">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={`Portrait of ${m.name}`}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover object-[50%_25%]"
                    />
                  ) : (
                    <UserRound aria-hidden strokeWidth={1.25} className="size-1/4 opacity-60" />
                  )}
                </div>
                <div className="p-5">
                  <p className="font-display text-xl font-semibold">{m.name}</p>
                  <p className="text-muted-foreground">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
          <ArrowLink href="/about/our-dentists" className="mt-10">
            Meet our dentists
          </ArrowLink>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
