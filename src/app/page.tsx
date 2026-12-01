import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HandHeart,
  Handshake,
  MapPin,
  Microscope,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { communities, dentists, site, team } from "@/lib/site";
import { services } from "@/lib/services";
import { Button } from "@/components/ui/button";
import { HexIcon, HexPhoto } from "@/components/site/hex";
import { Honeycomb } from "@/components/site/honeycomb";
import {
  ArrowLink,
  BookButton,
  CtaBand,
  Eyebrow,
  LocationBlock,
  Prose,
  SectionHeading,
} from "@/components/site/sections";

export const metadata: Metadata = {
  title: { absolute: "Family Dentist in Beeton & New Tecumseth | Smile Hive Dental Beeton" },
  description: site.description,
  keywords: [...site.keywords],
  alternates: { canonical: "/" },
};

const philosophy: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: UserRound,
    title: "Personalized Care",
    text: "No two smiles are alike. We take the time to understand your oral health, lifestyle, concerns and expectations before developing a personalized treatment plan.",
  },
  {
    icon: HandHeart,
    title: "Comfort & Compassion",
    text: "We understand that everyone experiences dentistry differently. Our team strives to create a calm, welcoming and supportive environment where you feel comfortable and respected.",
  },
  {
    icon: BookOpen,
    title: "Prevention & Education",
    text: "We believe that maintaining a healthy smile begins with prevention. Through regular dental care and patient education, we help you develop the knowledge and habits to support lifelong oral health.",
  },
  {
    icon: Microscope,
    title: "Modern Dentistry",
    text: "We value continuing education and advancements in dental techniques and technology, thoughtfully incorporating them into our approach to patient care.",
  },
  {
    icon: Handshake,
    title: "Trust & Transparency",
    text: "We believe in open conversations, clear explanations and informed decisions. We take the time to discuss your treatment options, answer your questions and explain anticipated costs.",
  },
];

const teamBlocks = [
  {
    title: "A Warm Welcome",
    text: [
      "From the moment you walk through our doors, you will be welcomed with a friendly smile by Janna and Heidi, our dedicated administrative and reception team.",
      "Whether you are scheduling your next appointment, have questions about your dental insurance or need assistance understanding your treatment arrangements, they are here to help make your dental experience as seamless and welcoming as possible.",
    ],
  },
  {
    title: "Your Partners in Oral Health",
    text: [
      "Our wonderful dental hygienists, Jodie and Cara, have been caring for patients in our community for many years.",
      "Jodie has been part of the practice since it first opened its doors, and Cara has been a valued member of our dental team for many years.",
      "Together, they share a commitment to preventive dentistry, patient education and helping you maintain healthy teeth and gums through personalized dental hygiene care.",
      "Their longstanding relationships with our patients are a special part of what makes our practice feel like home.",
    ],
  },
  {
    title: "Comfort and Care Behind Every Smile",
    text: [
      "Our dedicated dental assisting team, Janna and Muzhgan, work closely with our dentists to help you feel comfortable and supported throughout your treatment.",
      "Behind the scenes, Angela, our sterilization assistant, plays an essential role in maintaining infection prevention and sterilization protocols, helping ensure a safe and well-prepared clinical environment.",
      "Together, our team works with care, attention to detail and a shared dedication to your well-being.",
    ],
  },
  {
    title: "The Same Familiar Faces You Know and Trust",
    text: [
      "As we begin our new chapter as Smile Hive Dental Beeton, we are delighted to continue this journey with the familiar dental team that has cared for our community over the years.",
      "We look forward to welcoming new patients, reconnecting with familiar faces and continuing to care for your family's smiles for generations to come.",
    ],
  },
];

export default function Home() {
  return (
    <>
      {/* 2. Hero */}
      <section className="overflow-hidden bg-pollen">
        <div className="container-site grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          <div>
            <Eyebrow>Welcome to Smile Hive Dental Beeton</Eyebrow>
            <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold">
              Your trusted family dentist in New Tecumseth and surrounding communities.
            </h1>
            <p className="mt-6 max-w-xl text-xl text-hive/85">
              Compassionate care. Familiar faces. Healthy smiles for the whole family.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton />
              <Button asChild size="lg" variant="outline">
                <Link href="/services">
                  Explore services <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-[0.95rem] text-hive/80">
              Prefer to talk? Call{" "}
              <a href={site.phoneHref} className="font-semibold underline decoration-honey decoration-2 underline-offset-4">
                {site.phone}
              </a>
            </p>
          </div>
          <Honeycomb className="mx-auto max-w-xl lg:max-w-none" />
        </div>
      </section>

      {/* 3. Welcome to our practice */}
      <section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Welcome to Smile Hive Dental Beeton"
            title="A new chapter. The same trusted care."
            lead="A familiar place, familiar faces and a renewed vision for your dental care."
          />
          <div className="mt-10 rounded-xl bg-hive p-8 text-white">
            <p className="font-display text-2xl leading-snug font-semibold">
              Same location. Same phone number. Same familiar dental team.
            </p>
            <p className="mt-3 text-white/80">
              {site.address.street}, {site.address.city} · {site.phone}
            </p>
          </div>
        </div>
        <div>
          <Prose
            paragraphs={[
              "Formerly the dental practice of Dr. Ian Lo, Smile Hive Dental Beeton is entering an exciting new chapter under the ownership of Dr. Heena Patel.",
              "Built upon years of trust, compassion and meaningful patient relationships, our practice continues its commitment to providing personalized dental care in a comfortable and welcoming environment.",
              "Dr. Ian Lo continues to practise alongside Dr. Heena Patel on a reduced schedule, supporting a smooth transition and continuity of care for our patients.",
              "Together with our dedicated dental team, we look forward to continuing the relationships established over the years while thoughtfully embracing advancements in modern dentistry.",
              "Whether you have been visiting our practice for generations or are looking for a new dental home, we are delighted to welcome you.",
            ]}
          />
          <ArrowLink href="/about/our-story" className="mt-8">
            Read our story
          </ArrowLink>
        </div>
      </section>

      {/* 4. Our philosophy */}
      <section className="bg-foam">
        <div className="container-site py-20 md:py-28">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <SectionHeading
              eyebrow="A more personal approach to dentistry"
              title="Caring for people, not just smiles."
            />
            <Prose
              className="text-muted-foreground"
              paragraphs={[
                "We believe that a positive dental experience begins with a genuine connection between you and your dental team.",
                "At Smile Hive Dental Beeton, our philosophy is centred around understanding you as an individual, respecting your preferences and providing dental care that reflects your unique needs and goals.",
                "We combine a thoughtful approach to modern dentistry with the warmth and personal attention of a community dental practice.",
              ]}
            />
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {philosophy.map((p) => (
              <li key={p.title}>
                <HexIcon icon={p.icon} tone="white" />
                <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-14 max-w-2xl font-display text-2xl leading-snug font-semibold">
            Our goal is to build a lasting relationship with you and your family, one visit at a
            time.
          </p>
        </div>
      </section>

      {/* 5. Services */}
      <section className="container-site py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Comprehensive family dentistry"
            title="Healthy smiles for every chapter of life."
            lead="Your dental needs evolve throughout your life, and we are here to support you along the way. From your child's first dental visit to maintaining and restoring your smile throughout adulthood, our approach focuses on comprehensive care, prevention and long-term oral health."
          />
          <Button asChild variant="outline">
            <Link href="/services">
              Explore all services <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-white p-7 transition-colors hover:border-hive hover:bg-hive hover:text-white"
              >
                <div className="flex items-start justify-between">
                  <HexIcon icon={s.icon} className="group-hover:bg-honey" />
                  <ArrowUpRight aria-hidden className="size-5 opacity-40 transition-opacity group-hover:opacity-100" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 flex-1 text-muted-foreground group-hover:text-white/80">
                  {s.homeSummary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide uppercase">
                  Learn more <ArrowRight aria-hidden className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Meet your dentists */}
      <section className="bg-hive text-white">
        <div className="container-site py-20 md:py-28">
          <SectionHeading
            light
            eyebrow="The people behind your smile"
            title="A shared philosophy. A genuine passion for care."
            lead="Get to know the dentists who are dedicated to your oral health, your comfort and the community we proudly call home."
          />
          <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-12">
            {dentists.map((d) => (
              <article key={d.id} className="flex flex-col">
                <div className="flex items-center gap-6">
                  <HexPhoto
                    src={d.photo}
                    alt={`Portrait of ${d.name}`}
                    icon={UserRound}
                    tone="honey"
                    sizes="160px"
                    className="w-28 shrink-0 md:w-36"
                  />
                  <div>
                    <h3 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold">{d.name}</h3>
                    <p className="mt-1 text-lg text-honey">{d.role}</p>
                  </div>
                </div>
                <Prose paragraphs={d.bio} className="mt-6 flex-1 text-white/85 [&_p]:text-base md:[&_p]:text-lg" />
                <Link
                  href={`/about/our-dentists#${d.id}`}
                  className="mt-8 inline-flex items-center gap-1.5 self-start font-semibold text-honey underline decoration-2 underline-offset-4 hover:text-white"
                >
                  Meet {d.name} <ArrowRight aria-hidden className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Meet our team */}
      <section className="container-site py-20 md:py-28">
        <SectionHeading
          eyebrow="The heart of our practice"
          title="Familiar faces. Warm welcomes. Genuine care."
          lead="At Smile Hive Dental Beeton, we believe that the people behind your dental care make all the difference. Our dedicated team brings together years of experience, compassion and a shared commitment to making every visit a positive and comfortable experience."
        />
        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {teamBlocks.map((b) => (
            <div key={b.title} className="border-t-2 border-hive pt-6">
              <h3 className="text-2xl font-semibold">{b.title}</h3>
              <div className="mt-3 space-y-3 text-muted-foreground">
                {b.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
        <h3 className="mt-16 text-2xl font-bold">Meet Our Dental Team</h3>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <li key={m.name} className="flex items-center gap-4 rounded-xl bg-foam p-4">
              <span
                aria-hidden
                className="hex grid w-11 shrink-0 place-items-center bg-honey font-display text-sm font-bold"
                style={{ aspectRatio: "1 / 1.1547" }}
              >
                {m.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <div>
                <p className="font-display text-lg font-semibold">{m.name}</p>
                <p className="text-[0.95rem] text-muted-foreground">{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" className="mt-10">
          <Link href="/about/our-team">
            Meet our team <ArrowRight aria-hidden />
          </Link>
        </Button>
      </section>

      {/* 8. The story behind our name */}
      <section className="bg-pollen">
        <div className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="A name with meaning"
              title="Inspired by Beeton. Built around community."
              lead="Every community has a story, and ours begins in the heart of Beeton."
            />
            <p className="mt-10 font-display text-3xl leading-tight font-semibold">
              Rooted in community. Dedicated to your smile.
            </p>
          </div>
          <div>
            <Prose
              paragraphs={[
                "The name Smile Hive Dental Beeton draws its inspiration from Beeton's rich history and longstanding connection to Canada's beekeeping heritage.",
                "A hive represents more than a place to belong. It symbolizes connection, collaboration, dedication and the strength of a community working together.",
                "These are the same values that guide our approach to dentistry.",
                "We believe that meaningful relationships between patients, dentists and our dental team are at the heart of a positive dental experience.",
                "Our name honours the heritage of the community we proudly call home while reflecting our vision for a welcoming, modern and compassionate dental practice.",
                "As we continue the tradition of care established by Dr. Ian Lo, we look forward to creating new memories, building new relationships and contributing to the community for generations to come.",
              ]}
            />
            <ArrowLink href="/about/our-story" className="mt-8">
              Discover our story
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* 9. Communities we serve */}
      <section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Local roots. Lasting relationships."
            title="More than your dentist. Your neighbour."
          />
          <Prose
            className="mt-6"
            paragraphs={[
              "At Smile Hive Dental Beeton, community is at the heart of everything we do.",
              "We believe that being a local dental practice means more than providing dental care. It means getting to know our neighbours, building meaningful relationships and caring for the families who make this community special.",
              "Having made this community her home, Dr. Heena Patel is proud to live and work among the families she serves.",
              "We look forward to being a familiar part of your community and caring for your family's smiles for years to come.",
            ]}
          />
        </div>
        <div className="h-fit rounded-xl bg-foam p-8">
          <p className="text-lg">
            Conveniently located in Beeton, we proudly welcome patients from across New Tecumseth
            and the surrounding communities, including:
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[...communities, "Surrounding communities"].map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[0.95rem] font-semibold"
              >
                <MapPin aria-hidden className="size-3.5 text-honey-deep" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. New patients */}
      <section className="bg-hive text-white">
        <div className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              light
              eyebrow="New patients are always welcome"
              title="A dental home for you and your family."
            />
            <Prose
              className="mt-6 text-white/85"
              paragraphs={[
                "Finding the right dentist is about finding a place where you feel comfortable, understood and genuinely cared for.",
                "Whether you are new to the area, looking for a family dentist or returning to dental care after some time, we would love to welcome you to Smile Hive Dental Beeton.",
                "Your first visit is an opportunity for us to get to know you, understand your oral health concerns and discuss what matters most to you.",
                "We believe in taking the time to listen, answer your questions and develop a personalized approach to your dental care.",
              ]}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="outline-light">
                <Link href="/new-patients">
                  Become a patient <ArrowRight aria-hidden />
                </Link>
              </Button>
              <BookButton variant="accent" />
            </div>
          </div>
          <aside className="h-fit rounded-xl bg-white/10 p-8">
            <UsersRound aria-hidden className="size-8 text-honey" />
            <h3 className="mt-4 text-2xl font-semibold">Already a patient of Dr. Ian Lo?</h3>
            <p className="mt-3 text-white/85">
              If you are already a patient of Dr. Ian Lo, you remain part of our dental family.
              Your existing appointments remain unchanged, and we look forward to continuing your
              care as Smile Hive Dental Beeton.
            </p>
          </aside>
        </div>
      </section>

      {/* 11. Patient comfort */}
      <section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <SectionHeading
          eyebrow="A comfortable dental experience"
          title="Your comfort. Your pace. Your peace of mind."
          lead="We recognize that visiting the dentist can bring feelings of uncertainty or anxiety for some patients."
        />
        <Prose
          paragraphs={[
            "At Smile Hive Dental Beeton, we believe that feeling comfortable and supported is an essential part of your dental care.",
            "Our team takes the time to understand your concerns, explain procedures and answer your questions so that you know what to expect throughout your visit.",
            "We encourage open communication and welcome you to share any previous dental experiences or concerns with us.",
            "Whether it has been six months or several years since your last dental appointment, we are here to support you without judgment.",
            "Our goal is to help you develop a positive relationship with your dental care, at a pace that feels right for you.",
          ]}
        />
      </section>

      {/* 12. Insurance and payment */}
      <section className="bg-foam">
        <div className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="Clarity in your dental care"
            title="Informed decisions begin with open conversations."
            lead="We understand that the financial aspects of dental care are an important consideration for individuals and families."
          />
          <div>
            <Prose
              paragraphs={[
                "Our approach is centred around transparency, helping you understand your treatment recommendations, available options and anticipated costs.",
                "Our administrative team is happy to assist you with questions about dental insurance, treatment estimates and payment options.",
                "We encourage you to ask questions and discuss any concerns before beginning treatment.",
                "Whether you have dental insurance or are paying privately, we are here to help you navigate your dental care with greater clarity and confidence.",
              ]}
            />
            <ArrowLink href="/insurance" className="mt-8">
              Learn more
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* 13. Final call to action */}
      <CtaBand
        eyebrow="Let's get to know each other"
        title="Your smile. Your health. Our commitment."
        lead="A healthy smile is part of a healthy life, and we would love to be part of yours."
      >
        <div className="mt-4 max-w-xl space-y-3 text-hive/85">
          <p>
            Whether you are looking for a new family dentist, due for a routine dental visit or
            interested in exploring treatment options, our team is here to help.
          </p>
          <p>
            Dr. Heena Patel, Dr. Ian Lo and the entire Smile Hive Dental Beeton team look forward to
            welcoming you and your family.
          </p>
          <p className="font-semibold text-hive">New and existing patients are always welcome.</p>
        </div>
      </CtaBand>

      {/* 14. Contact and location */}
      <section className="container-site py-20 md:py-28">
        <LocationBlock eyebrow="Come visit us" heading="Your neighbourhood dental practice.">
          <p className="mt-6 text-muted-foreground">
            Proudly serving Beeton, Alliston, Tottenham, New Tecumseth and surrounding communities.
          </p>
          <p className="mt-3 font-display text-lg font-semibold">
            Same location. Same phone number. Same familiar dental team.
          </p>
        </LocationBlock>
      </section>
    </>
  );
}
